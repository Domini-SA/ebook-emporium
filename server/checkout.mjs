// Endpoint de checkout do Dominipay (Stripe Connect / Express) — mesmo molde do gta-vi.
// A chamada precisa ser server-side: o `secret` do merchant autoriza cobrança e
// reembolso, então nunca pode ir para o bundle do browser.
//
// Rodar: npm run checkout   (lê o .env da raiz, se existir)
// Sem as credenciais o endpoint responde 503 e nada é cobrado.

import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';

// Node ≥ 20.12: carrega o .env sem dependência extra. Sem arquivo, segue com o ambiente do processo.
try {
  process.loadEnvFile?.('.env');
} catch {
  // sem .env
}

const PORT = Number(process.env.PORT ?? 8787);
const API = (process.env.DOMINIPAY_API_URL ?? 'https://4pag.com').replace(/\/+$/, '');
const TOKEN = process.env.DOMINIPAY_TOKEN ?? '';
const SECRET = process.env.DOMINIPAY_SECRET ?? '';
const SITE = (process.env.PUBLIC_SITE_URL ?? 'http://localhost:5206').replace(/\/+$/, '');

// Preço autoritativo: vem do mesmo catálogo que o site lê (src/content/catalog.json); o valor enviado pelo
// cliente é ignorado. O browser manda só a lista de títulos; o servidor valida e soma.
const CATALOG = JSON.parse(readFileSync(new URL('../src/content/catalog.json', import.meta.url), 'utf8'));
const PRICES = Object.fromEntries(CATALOG.titles.map((t) => [t.slug, t.price ?? CATALOG.pricePerTitle]));
const MAX_ITEMS = 50;

const send = (res, status, body) => {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
};

const readJson = (req) =>
  new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 8_192) reject(new Error('payload_too_large'));
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw || '{}'));
      } catch {
        reject(new Error('invalid_json'));
      }
    });
    req.on('error', reject);
  });

async function createCheckout(body) {
  const ref = String(body.ref ?? '').slice(0, 64);
  // Quantidade sempre 1 por título (arquivo digital): duplicados contam uma vez.
  const items = Array.isArray(body.items) ? [...new Set(body.items.map(String))] : [];

  if (!items.length || items.length > MAX_ITEMS || !items.every((s) => Object.hasOwn(PRICES, s))) {
    return { status: 400, body: { status: 'error', message: 'Invalid order.' } };
  }
  const amount = items.reduce((sum, s) => sum + PRICES[s], 0);
  if (!TOKEN || !SECRET) {
    return { status: 503, body: { status: 'error', code: 'not_configured', message: 'Checkout is not configured.' } };
  }

  const payload = {
    token: TOKEN,
    secret: SECRET,
    amount,
    method_pay: 'card',
    postback: `${SITE}/api/webhook`,
    return_url: `${SITE}/thanks?ref=${encodeURIComponent(ref)}`,
  };

  let upstream;
  try {
    upstream = await fetch(`${API}/api/wallet/deposit/payment`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (err) {
    console.error('[checkout] provedor inalcançável', API, err?.cause?.code ?? err?.name ?? err);
    // 503, não 502: o Cloudflare troca a resposta 502/504 da origem pela página de erro dele e o corpo se perde.
    return {
      status: 503,
      body: { status: 'error', code: 'provider_unreachable', message: 'Payment provider unavailable.' },
    };
  }

  const data = await upstream.json().catch(() => ({}));
  // A API devolve os campos no primeiro nível ({ status, idTransaction, checkout_url, ... }): o controller faz
  // response()->json($response['data']). Aceita também o formato embrulhado em `data`.
  const result = data?.checkout_url ? data : (data?.data ?? {});
  const checkoutUrl =
    typeof result.checkout_url === 'string' && result.checkout_url.startsWith('https://') ? result.checkout_url : null;

  if (!upstream.ok || !checkoutUrl) {
    // O motivo exato (chave errada, IP fora da allowlist, cartão não liberado, limite de valor) fica só no log:
    // docker logs ebook-oasis-checkout. Para o browser vai só o status do provedor, sem a mensagem.
    console.error(
      '[checkout] provedor recusou',
      upstream.status,
      JSON.stringify(data?.errors ?? data?.message ?? data?.error ?? data).slice(0, 500),
    );
    return {
      status: 503,
      body: {
        status: 'error',
        code: 'provider_error',
        provider_status: upstream.status,
        message: 'Payment could not be started.',
      },
    };
  }

  return { status: 200, body: { status: 'ok', idTransaction: result.idTransaction, checkout_url: checkoutUrl } };
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', SITE);

  if (req.method === 'GET' && pathname === '/api/health') {
    return send(res, 200, { status: 'ok', configured: Boolean(TOKEN && SECRET) });
  }

  if (req.method === 'POST' && pathname === '/api/checkout') {
    let body;
    try {
      body = await readJson(req);
    } catch {
      return send(res, 400, { status: 'error', message: 'Invalid request.' });
    }
    const result = await createCheckout(body);
    return send(res, result.status, result.body);
  }

  // Postback do Dominipay (payment_intent.succeeded / failed). Só reconhece o
  // recebimento por enquanto: creditar o pedido e liberar a biblioteca (/access) entra aqui.
  if (req.method === 'POST' && pathname === '/api/webhook') {
    const body = await readJson(req).catch(() => ({}));
    console.log('[webhook]', JSON.stringify(body).slice(0, 500));
    return send(res, 200, { status: 'ok' });
  }

  return send(res, 404, { status: 'error', message: 'Not found.' });
});

server.listen(PORT, () => {
  console.log(`[checkout] http://127.0.0.1:${PORT} → ${API} ${TOKEN && SECRET ? '(configured)' : '(no credentials)'}`);
});
