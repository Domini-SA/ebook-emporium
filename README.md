# The Ebook Emporium — site (loja de ebooks)

Loja própria de ebooks práticos em vários departamentos (Money, Kitchen, Home & Garden, Work, Travel, Hobbies), vendidos
por título a US$19, com carrinho de vários títulos e um único pagamento. Direção visual **A — Aisle Blocks** (aprovada
em 2026-11-09 no 05/09). Mesmo molde e stack do `ebook-oasis`, `ebook-harbor` e `motor-page`.
Fonte do design: as telas exportadas em `figma/` (capa, 01–05, **06 Website Design**, **07 Design System**, 08, 09).

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5206
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5207)
npm run lint && npm run typecheck && npm test
python scripts/make-samples.py   # regera public/samples/<slug>.pdf a partir do catálogo
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Barlow Black Italic** na voz da loja — títulos, preços, capas; **Barlow Condensed** 400/500/700/900 no
corpo, rótulos, botões e placas de departamento).

## Telas

| Rota                             | Tela do Figma (06)          | Estados                                                                                                                                                                                                  |
| -------------------------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                              | 1 · Home (vitrine)          | herói "Every department. One roof." + bloco de compra + mosaico 2×3 + leque de capas · On the Counter (prateleira) · o que vem em todo título · Look inside · para quem é · preço + reembolso · FAQ. Mobile: barra fixa "$19 per title · Shop the aisles" |
| `/departments`                   | (sitemap 04)                | mosaico de corredores + todos os títulos com filtro por departamento                                                                                                                                     |
| `/departments/:slug`             | 2 · Departamento            | cabeçalho na cor do bloco · chips por assunto (`aria-pressed`) · ordenar Newest / A–Z / Shortest read · "Showing X of Y" · 8 cartões (4 no mobile) + "Show N more" (foco no 1º novo) · outros corredores |
| `/title/:slug`                   | 3 · Produto                 | capa sobre o bloco · Add to cart (Adding… → In cart + aviso "Added. View cart (n)") · capítulo grátis (PDF) · sumário · ficha de formatos · Good fit / Skip it · FAQ do título · mais do departamento · barra fixa no mobile |
| `/search?q=`                     | (sitemap 04)                | resultados · "Nothing on the shelf for that yet." + departamentos · sem termo: campo com foco                                                                                                            |
| `/cart`                          | 4 · Carrinho                | linhas com Remove → "Removed from your cart. Undo" por 8 s (foco no Undo) · resumo amarelo fixo · total = nº × $19 · vazio → mosaico · sugestões de outros corredores                                    |
| `/checkout`                      | 5 · Checkout 2thx           | inicial · processando (sem clique duplo) · erro de rede · recusado (`?payment=declined`) · carrinho vazio · sucesso = `/thanks`. No mobile o pedido vira "Show order · $57.00"                            |
| `/thanks`                        | 6 · /thanks                 | `?ref=` → "It's yours." + nº do pedido + total + títulos com download + 3 dicas · sem `ref` → "We couldn’t find this order."                                                                             |
| `/access`                        | 7 · /access + 8 · Biblioteca | entrada por link mágico (erro de campo com ícone + texto, foco no campo) · link enviado (mensagem neutra) · link expirado · pagamento em confirmação · biblioteca · arquivos sendo preparados · download sem conexão |
| `/terms` `/privacy` `/refunds`   | (sitemap 04)                |                                                                                                                                                                                                          |
| qualquer outra                   | 9 · 404                     | "This aisle is empty." + os seis departamentos, `noindex`                                                                                                                                                |

URLs de demonstração: `/access?token=demo`, `/access?token=expired`, `/access?order=pending`, `/access?files=preparing`,
`/access?download=fail`, `/thanks?ref=EM-DEMO`, `/checkout?payment=declined`.

## Onde mexer

- **Catálogo:** `src/content/catalog.json` — departamentos, títulos, capítulos (título, resumo, páginas), para quem é /
  não é, FAQ extra e `pricePerTitle`. Um título novo entra só aqui (08: sem CMS na v1). Páginas do título = soma dos
  capítulos; contagens dos departamentos vêm do arquivo (03: nada de número inventado). Depois rode
  `python scripts/make-samples.py`.
- Texto da interface: `src/shared/content.ts`. Helpers do catálogo (busca, ordenação): `src/shared/catalog.ts`.
- Tokens: `src/styles.css` (`@theme` copiado do 07: cores, Barlow, escala de texto com `clamp` entre 390 e 1440, raio 0,
  motion).
- Assinaturas da direção: `Cover.tsx` (Book Cover: cor + forma + rótulo por departamento, vetor próprio), `Aisle.tsx`
  (Aisle Tile e mosaico), `CoverFan.tsx` (leque de capas) e `ProductCard.tsx` (cartão + botão Add).
- Carrinho: `src/shared/cart.ts` (localStorage por 30 dias, quantidade sempre 1).
- Seções da home: `src/features/home/sections/`; loja: `src/features/catalog/`; carrinho: `src/features/cart/`.

## Motion

- Tokens do 07: instant 0, fast 120, base 240, slow 480, **fan 720 ms**; easings standard `(0.2,0,0,1)`, fan-out
  `(0.16,1,0.3,1)` e exit `(0.4,0,1,1)`. Só opacidade e transform.
- **Assinatura:** as capas abrem em leque ao carregar (720 ms, fan-out, 60 ms entre capas), uma vez.
- Seções entram com deslize de 24 px + opacidade (480 ms) ao rolar, uma vez. Hover troca o bloco de cor sem mover.
- Com "reduzir movimento": o leque já aparece aberto (−12°, −6°, 0°, 6°, 12°), seções sem deslize, FAQ e menu sem
  transição, o giro de carregamento vira três pontos fixos.

## Conteúdo fictício

Marcados `FICTÍCIO` em `src/shared/content.ts`, `src/shared/catalog.ts` e `src/features/access/session.ts` (o 09 deixa
tudo pendente com o cliente):

- **todo o catálogo** (30 títulos em 6 departamentos, capítulos, páginas, datas) — o 01/09 dizem que não existe catálogo
  real e que o catálogo BLOQUEIA o lançamento;
- preço **US$19 por título**, reembolso de 14 dias, e-mail `support@ebookemporiumhq.com`;
- a seleção "On the Counter" (critério pendente, 09 item 8) e o "Editors' pick";
- os PDFs `public/samples/*.pdf` (amostra-modelo de uma página por título, gerada por `scripts/make-samples.py`);
- tamanhos dos arquivos, biblioteca de demonstração e textos legais.

**Editor em aberto:** o 03/09 pedem um editor nomeado, mas ele não existe ainda; o site não inventa um.

## Pagamento (2thx · Dominipay / Stripe Connect) — mesmo molde do gta-vi, com carrinho

1. `/cart` → `/checkout`: **Pay $57.00** → `POST /api/checkout` com `{ items: [slugs], ref }` (ref `EM-…`).
2. `server/checkout.mjs` lê **o mesmo `src/content/catalog.json`**, valida cada título (1 a 50, duplicados contam uma vez),
   soma o preço no servidor e chama `POST {DOMINIPAY_API_URL}/api/wallet/deposit/payment` com
   `{ token, secret, amount, method_pay: 'card', postback, return_url }`; devolve o `checkout_url`.
3. O provedor devolve para `/thanks?ref=<pedido>`; o carrinho esvazia e os títulos aparecem na biblioteca. `/api/webhook`
   hoje só registra o recebimento; liberar a biblioteca de verdade entra ali.
4. Sem credenciais: `503 not_configured`, a tela mostra o erro de rede ("Your card was not charged") e nada é cobrado.

Preço autoritativo no servidor, vindo do catálogo: **mudar o preço = mudar `pricePerTitle` no JSON** (um lugar só).
Testado contra uma API Dominipay falsa local: redirect com `return_url /thanks?ref=EM-…`, `amount: 57` para 3 títulos
mesmo com `amount`/`price` adulterados no body, título repetido cobrado uma vez, título inválido ou carrinho vazio → 400,
sem credenciais → 503. A cobrança real ainda depende das credenciais no `.env`.

Produção: `dist/` no nginx (`deploy/ebook-emporium.conf`) e `server/checkout.mjs` sob systemd/supervisor em :8787 (ele
precisa do `src/content/catalog.json` ao lado).

## Diferenças conscientes em relação ao Figma

- O 08 propõe Astro + Cloudflare Pages. Aqui seguimos o molde dos outros sites: React + Framer Motion, nginx + endpoint
  Node; o catálogo continua em arquivo de conteúdo (JSON), como o 08 pede.
- Carrinho com vários títulos: o 09 (item 10) ainda precisa confirmar com a 2thx se o checkout hospedado aceita vários
  itens. O site já manda um **valor único** (a soma) para a 2thx, que é exatamente o plano B do 06; a lista de títulos fica
  no pedido do site (`ref`). Se a 2thx aceitar itens/descrição, dá para mandar "The Ebook Emporium order (3 titles)".
- O checkout do 06 desenha o formulário de cartão da 2thx. Como o cartão é digitado na página hospedada, o `/checkout`
  daqui mostra o pedido, o botão e os estados processando / erro de rede / recusado; a validação de campo (cartão
  incompleto, vencido) acontece na página do provedor.
- `/about` e `/help` (sitemap 04) não entraram: o 06 não as desenha e o editor está em aberto. "Help" virou a coluna do
  rodapé (biblioteca, reembolso, suporte por e-mail, FAQ).
- Os downloads da biblioteca e do `/thanks` são simulados (não existem arquivos). Na versão real, links assinados (08).
- O status HTTP 404 e o redirecionamento 301 de títulos renomeados (06, 404) ficam no nginx; o SPA só marca `noindex`.
- Banner de cookies (08) não foi incluído: o site não usa cookies não essenciais nem analytics ("quando contratado").
