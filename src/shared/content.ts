/*
 * Todo o texto do site (en-US). O catálogo (títulos, capítulos, departamentos) fica em src/content/catalog.json.
 * Valores marcados FICTÍCIO substituem os marcadores HIPÓTESE / PROPOSTO / A CONFIRMAR do Figma (01, 03, 09).
 */
import { PRICE_PER_TITLE } from './catalog';

export const BRAND = 'The Ebook Emporium';
export const DOMAIN = 'ebookemporiumhq.com';
/** FICTÍCIO: e-mail de suporte (07, rodapé). */
export const CONTACT = 'support@ebookemporiumhq.com';
/** FICTÍCIO: reembolso proposto (09, item 7). */
export const REFUND_DAYS = 14;
/** "$19" — sempre derivado do catálogo. */
export const PRICE = `$${PRICE_PER_TITLE}`;
export const PRICE_A11Y = `${PRICE_PER_TITLE} US dollars`;
/** FICTÍCIO: e-mail usado nas telas de demonstração. */
export const DEMO_EMAIL = 'maya@example.com';
export const FORMATS = 'PDF + EPUB';

export const nav = {
  skip: 'Skip to content',
  brand: BRAND,
  departments: 'Departments',
  counter: 'On the Counter',
  library: 'Your Library',
  search: 'Search',
  searchLabel: 'Search titles',
  searchPlaceholder: 'Search titles',
  cart: 'Cart',
  cartA11y: (n: number) => `Cart, ${n} ${n === 1 ? 'title' : 'titles'}`,
  menu: 'Menu',
  close: 'Close',
  menuDepartments: 'Departments',
};

export const common = {
  titles: (n: number) => `${n} ${n === 1 ? 'title' : 'titles'}`,
  pages: (n: number) => `${n} pages`,
  add: 'Add',
  addA11y: (title: string) => `Add ${title} to cart`,
  adding: 'Adding…',
  inCart: 'In cart',
  inCartA11y: (title: string) => `${title} is in your cart`,
  each: 'each',
  breadcrumbRoot: 'Departments',
  breadcrumb: 'Breadcrumb',
  coverAlt: (title: string, dept: string) => `Cover of ${title}, ${dept} department`,
  aisleA11y: (name: string, n: number) => `${name}, ${n} ${n === 1 ? 'title' : 'titles'}`,
};

export const toast = {
  added: 'Added.',
  view: (n: number) => `View cart (${n})`,
  dismiss: 'Dismiss',
};

export const home = {
  title: ['Every department.', 'One roof.'],
  buy: {
    label: 'One price per title',
    per: ['per', 'title'],
    body: `One payment. ${FORMATS}. ${REFUND_DAYS} days to change your mind.`,
    cta: 'Browse the departments',
  },
  mosaicLabel: 'Departments',
  fanLabel: 'A fan of ebook covers from five departments',
  counter: {
    eyebrow: "Editors' pick · November", // FICTÍCIO: seleção da loja, sem ranking (01, 09 item 8)
    title: ['On the', 'Counter'],
    body: `One title from four aisles, put out front by our editors this month. Every title is ${PRICE}, ${FORMATS}.`,
    cta: 'See every aisle',
  },
  included: {
    title: 'What comes with every title',
    formats: {
      title: FORMATS,
      body: 'Both files, no DRM. Read on a laptop, a phone, a tablet or an e-reader, and print the pages you need.',
      photoAlt: 'An e-reader showing a page of text, resting on a stack of paperbacks on the grass',
    },
    worksheets: { title: 'Worksheets inside', body: 'Checklists, plans and templates at the end of each chapter.' },
    updates: { title: 'Free updates', body: 'Revised files land in your library.' },
    weekend: { title: 'Done in a weekend', body: '60–150 pages each.' },
  },
  inside: {
    title: 'Look inside',
    body: 'Weeknight Dinners, Sorted, from the Kitchen aisle. Every title mixes short chapters with pages you actually use: lists, plans and maps you can print and stick on the fridge.',
    note: 'Every product page shows the full contents and lets you read the first chapter for free.',
    cta: 'Read a free chapter',
    slug: 'weeknight-dinners-sorted',
    sheets: ['The 20-minute pantry', 'Dinner plan', 'Leftover map', 'Shopping list by aisle'],
    sheetsLabel: 'Four printable pages from Weeknight Dinners, Sorted',
  },
  forYou: {
    eyebrow: "Who it's for",
    lines: [
      'You want one clear guide, not a course.',
      'You learn by doing: every chapter ends with a checklist.',
      `You would rather pay ${PRICE} once than subscribe.`,
    ],
  },
  price: {
    label: 'One price per title',
    per: ['per title,', 'one payment'],
    items: [
      `${FORMATS}, no DRM`,
      'Worksheets and checklists included',
      'Instant download to your library',
      'Add several titles, pay once at checkout',
      'Card payment, prices in USD',
    ],
    cta: 'Browse the departments',
  },
  refund: {
    eyebrow: 'Refund',
    title: `${REFUND_DAYS} days to change your mind.`,
    body: `Not what you needed? Email support within ${REFUND_DAYS} days of purchase and we refund the title in full, no questions asked. The refund goes back to the same card.`,
  },
  faq: {
    title: 'Questions at the counter',
    items: [
      {
        q: 'Can I buy more than one title in one order?',
        a: `Yes. Add as many titles as you like to the cart and pay once. Each title is ${PRICE}, and every file lands in your library right after payment.`,
      },
      {
        q: 'What formats do I get?',
        a: 'Every title comes as a print-ready PDF and an EPUB, with no DRM. Use the EPUB on e-readers and phones, and the PDF to print worksheets.',
      },
      {
        q: 'How do I get my files later?',
        a: 'Go to Your Library and enter the email you used at checkout. We send a sign-in link; no account or password needed.',
      },
      {
        q: 'What if it is not for me?',
        a: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase and we refund that title in full.`,
      },
      {
        q: 'How do I pay?',
        a: 'By card, in US dollars, on a secure checkout page hosted by our payment partner, 2thx. We never see or store your card number.',
      },
    ],
  },
};

export const stickyBar = {
  home: { meta: `per title · ${FORMATS}`, cta: 'Shop the aisles' },
  title: { cta: 'Add to cart', adding: 'Adding…', view: (n: number) => `View cart (${n})` },
};

export const departmentsPage = {
  eyebrow: 'Departments',
  title: 'Every aisle',
  body: `Pick a department, or look through every title below. One price per title: ${PRICE}, ${FORMATS}.`,
  allTitle: 'All titles',
  filterLabel: 'Filter by department',
  all: 'All',
};

export const department = {
  badge: (n: number) => `${n} ${n === 1 ? 'title' : 'titles'}`,
  filterLabel: 'Filter by topic',
  all: 'All',
  sortLabel: 'Sort',
  sorts: { newest: 'Newest', az: 'A–Z', shortest: 'Shortest read' } as const,
  showing: (shown: number, total: number) => `Showing ${shown} of ${total} titles`,
  more: (n: number) => `Show ${n} more ${n === 1 ? 'title' : 'titles'}`,
  otherAisles: 'Other aisles',
};

export const product = {
  addToCart: `Add to cart — ${PRICE}`,
  freeChapter: 'Read a free chapter',
  meta: (pages: number, chapters: number) => `${FORMATS} · ${pages} pages · ${chapters} chapters`,
  promises: [
    'Instant download to your library after payment',
    `${REFUND_DAYS} days to ask for a full refund`,
    'Card payment on 2thx secure checkout · USD',
  ],
  inside: "What's inside",
  pp: (n: number) => `${n} pp`,
  chapterSr: (n: number) => `Chapter ${n}: `,
  details: {
    title: 'Formats & details',
    formats: 'Formats',
    formatsValue: 'PDF (print-ready) and EPUB',
    length: 'Length',
    lengthValue: (pages: number, ch: number) => `${pages} pages, ${ch} chapters`,
    extras: 'Extras',
    reading: 'Reading time',
    readingValue: (h: number) => `About ${h} ${h === 1 ? 'hour' : 'hours'}`,
    language: 'Language',
    languageValue: 'English (US)',
    updated: 'Updated',
    delivery: 'Delivery',
    deliveryValue: 'Instant, in your library',
    price: 'Price',
    priceValue: `${PRICE}, one payment`,
  },
  fit: 'Good fit if',
  skip: 'Skip it if',
  faqTitle: 'Questions about this title',
  faq: (chapters: number, extras: string) => [
    {
      q: 'Is this the same as the free chapter?',
      a: `The free chapter is chapter 1 in full. The paid ebook adds chapters 2–${chapters} and the extras: ${extras}.`,
    },
    {
      q: 'Can I print it?',
      a: 'Yes. The PDF is print-ready, and every worksheet is laid out to fit US Letter and A4.',
    },
  ],
  more: (dept: string) => `More from ${dept}`,
};

export const search = {
  eyebrow: 'Search',
  title: 'Search the shelves',
  label: 'Search titles',
  submit: 'Search',
  results: (n: number, q: string) => `${n} ${n === 1 ? 'title' : 'titles'} for “${q}”`,
  emptyTitle: 'Nothing on the shelf for that yet.',
  emptyBody: 'Try a shorter word, or browse a department.',
  prompt: 'Type a subject, a title or a department.',
};

export const cartPage = {
  title: 'Your cart',
  count: (n: number) => `${n} ${n === 1 ? 'title' : 'titles'}`,
  qty: `${FORMATS} · Qty 1`,
  remove: 'Remove',
  removeA11y: (title: string) => `Remove ${title} from cart`,
  removed: 'Removed from your cart.',
  undo: 'Undo',
  continue: 'Continue shopping',
  summary: {
    label: 'Order summary',
    line: (n: number) => `${n} ${n === 1 ? 'title' : 'titles'} × ${PRICE}`,
    delivery: 'Delivery',
    deliveryValue: 'Instant download',
    total: 'Total (USD)',
    checkout: (total: string) => `Checkout — ${total}`,
    note: 'You pay on the secure checkout page of our payment partner, 2thx. Card only. Your files appear in your library right after payment.',
    refund: `${REFUND_DAYS} days to ask for a refund on any title.`,
  },
  empty: {
    title: 'Your cart is empty',
    body: 'Pick an aisle to start. Every title is the same price.',
  },
  others: 'From other aisles',
};

export const checkout = {
  back: '← Back to cart',
  pay: (total: string) => `Pay ${total}`,
  payTo: `Pay ${BRAND}`,
  summaryToggle: 'Show order',
  item: `Ebook · ${FORMATS} · Qty 1`,
  total: 'Total due (USD)',
  title: 'Pay with card',
  body: 'You enter your card on the next page, a secure checkout hosted by 2thx. Your receipt and library link go to the email you type there.',
  processing: 'Opening secure checkout…',
  retry: (total: string) => `Try again — Pay ${total}`,
  secure: `Secure payment by 2thx. Card details never touch ${BRAND}.`,
  terms: ['By paying you agree to the ', 'Terms', ' and ', 'Refund policy', '.'],
  declined: {
    title: 'Your card was declined.',
    body: 'No money was taken. Try another card, or ask your bank why the payment was blocked.',
  },
  unavailable: {
    title: 'Checkout is paused for a moment.',
    body: `Your card was not charged. Please try again in a few minutes, or email ${CONTACT} and we will help you finish your order.`,
  },
  invalid: {
    title: 'Something in your cart changed.',
    body: 'Your card was not charged. Remove any title that looks wrong and try again.',
  },
  network: {
    title: 'We could not reach the payment network.',
    body: 'Your card was not charged. Check your connection and try again.',
  },
  empty: {
    title: 'Nothing to pay for yet.',
    body: 'Your cart is empty. Add a title or two and come back.',
    cta: 'Browse the departments',
  },
};

export const thanks = {
  eyebrow: (id: string, total?: string) => `Order ${id}${total ? ` · Paid ${total}` : ''}`,
  title: "It's yours.",
  body: (n: number) =>
    `We emailed your receipt and a library link to the address you used at checkout. ${
      n > 0
        ? `Your ${n === 1 ? 'title is' : `${n} titles are`} ready to download now.`
        : 'Your files are ready in your library.'
    }`,
  cta: 'Open your library',
  yours: 'Your titles',
  tips: [
    {
      title: 'No email yet?',
      body: 'Check spam or promotions. You can always open Your Library and enter the email you used at checkout.',
    },
    {
      title: 'Reading on an e-reader?',
      body: 'Use the EPUB file. On phones and computers, the PDF keeps the printable pages.',
    },
    {
      title: 'Changed your mind?',
      body: `You have ${REFUND_DAYS} days. Write to ${CONTACT} for a full refund.`,
    },
  ],
  none: {
    eyebrow: 'Order',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, your receipt email has a link to your library. Nothing here means you were charged twice.',
    cta: 'Back to the store',
  },
};

export const access = {
  eyebrow: 'Your library',
  signIn: {
    lead: 'Your books are one email away.',
    title: 'Get back to your books',
    body: 'Enter the email you used at checkout. We send a sign-in link that works for 30 minutes. No account, no password.',
    label: 'Email used at checkout',
    placeholder: 'you@example.com',
    hint: 'Same address as on your 2thx receipt.',
    error: 'Enter a full email address, like name@example.com.',
    submit: 'Email me a sign-in link',
    sending: 'Sending…',
    help: `Bought before but lost the email? Write to ${CONTACT} with your order number.`,
  },
  sent: {
    title: 'Check your email',
    body: 'If that email has orders, a link is on its way. It works once, for 30 minutes.',
    demo: 'Open the demo link',
    other: 'Use another email',
  },
  expired: {
    title: 'That link has expired.',
    body: 'Sign-in links work once, for 30 minutes. Ask for a new one and you are back in.',
    cta: 'Send a new link',
  },
  pending: {
    title: 'Your payment is being confirmed.',
    body: 'This usually takes under a minute. Your titles will appear here on their own.',
    checking: 'Checking with 2thx…',
  },
  library: {
    title: 'Your library',
    signedIn: (email: string) => `Signed in as ${email}`,
    signOut: 'Sign out',
    ready: `${FORMATS} · ready`,
    preparing: 'Preparing your files…',
    preparingNote:
      'We are preparing your new files. This usually takes under a minute. Stay here: the download buttons turn on by themselves.',
    downloadPdf: (mb: string) => `Download PDF · ${mb} MB`,
    downloadEpub: (mb: string) => `Download EPUB · ${mb} MB`,
    downloadPdfA11y: (title: string) => `Download PDF of ${title}`,
    downloadEpubA11y: (title: string) => `Download EPUB of ${title}`,
    starting: 'Starting…',
    done: 'Downloaded',
    failed: 'Try again',
    failNote: `The download did not start. Check your connection and try again, or write to ${CONTACT}.`,
    next: 'Looking for the next one?',
    nextCta: 'Browse the departments',
    empty: 'No titles here yet.',
    emptyBody: 'Titles you buy with this email will show up here.',
  },
};

export const notFound = {
  eyebrow: 'Error 404',
  title: ['This aisle is', 'empty.'],
  body: 'The page moved or never existed. The books are all still here.',
  departments: 'Back to the departments',
  search: 'Search titles',
};

export const footer = {
  tagline: `Every department under one roof. Practical ebooks, ${PRICE} each, yours to keep.`,
  departments: 'Departments',
  help: {
    title: 'Help',
    links: [
      { href: '/access', label: 'Access your library' },
      { href: '/refunds', label: `${REFUND_DAYS}-day refunds` },
      { href: `mailto:${CONTACT}`, label: 'Contact support' },
      { href: '/#faq', label: 'FAQ' },
    ],
  },
  shop: {
    title: 'Shop',
    links: [
      { href: '/#counter', label: 'On the Counter' },
      { href: '/departments', label: 'All titles' },
      { href: '/cart', label: 'Cart' },
    ],
  },
  legal: [`© 2026 ${BRAND}`, 'Payments processed securely by 2thx', 'Card only, prices in USD'],
  terms: 'Terms',
  privacy: 'Privacy',
};

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 9, 2026';

// FICTÍCIO: textos legais-modelo; revisão jurídica pendente antes de publicar.
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `Each title is a digital ebook, sold individually for ${PRICE} (USD) and delivered as a PDF and an EPUB through your online library.`,
      },
      {
        h: 'Your license',
        p: 'You may read, print and keep the files for personal use on any of your devices. Please do not resell, share publicly or redistribute them.',
      },
      {
        h: 'Payment',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number. Several titles in one cart are charged as one payment.',
      },
      {
        h: 'Practical guidance, not professional advice',
        p: 'Our titles are general, educational guides. Money, health, legal and safety questions about your own situation belong with a qualified professional.',
      },
      { h: 'Contact', p: `Questions about an order: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email and the titles you bought, to deliver the files and send your receipt. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'What stays on your device',
        p: 'Your cart is saved in your browser for up to 30 days so it is still there when you come back. It never leaves your device until you check out.',
      },
      {
        h: 'Cookies and analytics',
        p: 'We use only what is needed to keep you signed in to your library. No advertising cookies.',
      },
      {
        h: 'Your choices',
        p: `Ask for a copy of your data, or for it to be deleted, at ${CONTACT}.`,
      },
    ],
  },
  '/refunds': {
    eyebrow: 'Refunds',
    title: `${REFUND_DAYS}-day refund policy`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase, from the email you used at checkout, and tell us which title.`,
      },
      {
        h: 'Per title',
        p: 'Refunds are per title: if you bought three and one is not for you, we refund that one and you keep the others.',
      },
      {
        h: 'What happens next',
        p: 'We refund the full price of the title to the same card. Banks usually show it within 5 to 10 business days.',
      },
    ],
  },
};
