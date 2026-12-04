// Gera todas as páginas públicas do site como HTML estático (pré-renderizado)
// e o sitemap.xml. Roda automaticamente antes do "vite build".
// Não precisa de nenhum pacote extra: só Node.js.

import { mkdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site, servicos, faqs, artigos } from "./conteudo.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORG_ID = `${site.url}/#empresa`;

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const wa = (msg) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
const WA_PADRAO = wa("Olá, gostaria de falar com um especialista da Vértex com sigilo.");
const urlServico = (slug) => `/servicos/${slug}/`;
const urlArtigo = (slug) => `/blog/${slug}/`;
const servico = (slug) => servicos.find((s) => s.slug === slug);
const artigo = (slug) => artigos.find((a) => a.slug === slug);
const dataBR = (iso) => {
  const [a, m, d] = iso.split("-");
  const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  return `${Number(d)} de ${meses[Number(m) - 1]} de ${a}`;
};

// ---------------------------------------------------------------------------
// Dados estruturados (Schema.org) — apenas informações verdadeiras
// ---------------------------------------------------------------------------
const orgCompleta = {
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: site.nome,
  description:
    "Detetive particular em Porto Velho/RO: investigação conjugal e de infidelidade, investigação familiar, localização de pessoas e devedores, buscas cadastrais, investigação de golpes, investigação patrimonial e empresarial.",
  url: `${site.url}/`,
  logo: `${site.url}/logo-vertex-full.png`,
  image: `${site.url}/og-image.jpg`,
  telephone: site.telefoneSchema,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: site.cidade, addressRegion: site.uf, addressCountry: "BR" },
  areaServed: [
    { "@type": "City", name: "Porto Velho" },
    { "@type": "State", name: "Rondônia" },
  ],
  sameAs: [site.instagram, site.linkedin],
  knowsLanguage: "pt-BR",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de detetive particular",
    itemListElement: servicos.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.nome, url: `${site.url}${urlServico(s.slug)}` },
    })),
  },
};
const orgRef = { "@id": ORG_ID, "@type": "ProfessionalService", name: site.nome, url: `${site.url}/` };

const breadcrumb = (itens) => ({
  "@type": "BreadcrumbList",
  itemListElement: itens.map(([nome, url], i) => ({ "@type": "ListItem", position: i + 1, name: nome, item: `${site.url}${url}` })),
});
const jsonLd = (...objs) =>
  `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": objs }).replace(/</g, "\\u003c")}</script>`;

// ---------------------------------------------------------------------------
// Ícones e componentes visuais (mesmo visual do site original)
// ---------------------------------------------------------------------------
const waIcon = (c = "h-5 w-5") =>
  `<svg viewBox="0 0 24 24" class="${c}" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.7-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/></svg>`;
const igIcon = `<svg viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
const inIcon = `<svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>`;
const social = `<div class="flex gap-2">
  <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="Instagram da Vértex Investigações" class="rounded-sm border border-border p-2 text-muted-foreground hover:border-gold hover:text-gold">${igIcon}</a>
  <a href="${site.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn da Vértex Investigações" class="rounded-sm border border-border p-2 text-muted-foreground hover:border-gold hover:text-gold">${inIcon}</a>
</div>`;
const eyebrow = (t, tag = "p") => `<${tag} class="text-xs font-medium uppercase tracking-[0.35em] text-gold">${t}</${tag}>`;

const NAV = [
  ["Serviços", "/servicos/"],
  ["Perguntas Frequentes", "/perguntas-frequentes/"],
  ["Blog", "/blog/"],
  ["Contato", "/contato/"],
];

const header = `<header class="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
  <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
    <a href="/" class="flex items-center gap-3" aria-label="Vértex Investigações, página inicial">
      <img src="/img/logo-vertex-mark.webp" alt="" width="141" height="144" class="h-9 w-auto">
      <img src="/img/logo-vertex-wordmark.webp" alt="Vértex Investigações" width="400" height="136" class="h-[34px] w-auto">
    </a>
    <nav aria-label="Menu principal" class="hidden gap-8 text-sm text-muted-foreground lg:flex">
      ${NAV.map(([l, h]) => `<a href="${h}" class="hover:text-gold">${l}</a>`).join("\n      ")}
    </nav>
    <div class="flex items-center gap-3">
      <a href="${WA_PADRAO}" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">${waIcon("h-4 w-4")}<span class="hidden sm:inline">Atendimento Sigiloso</span><span class="sr-only sm:hidden">Atendimento pelo WhatsApp</span></a>
      <div class="hidden md:block">${social}</div>
      <details class="relative lg:hidden">
        <summary class="rounded-sm border border-border px-3 py-2 text-sm text-muted-foreground">Menu</summary>
        <nav aria-label="Menu" class="absolute right-0 mt-2 flex w-56 flex-col border border-border bg-card p-2 text-sm shadow-lg">
          ${NAV.map(([l, h]) => `<a href="${h}" class="px-3 py-2 hover:text-gold">${l}</a>`).join("\n          ")}
        </nav>
      </details>
    </div>
  </div>
</header>
<a href="${WA_PADRAO}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp" class="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lg transition-transform hover:scale-105">${waIcon("h-7 w-7")}</a>`;

const footer = `<footer class="border-t border-border bg-navy py-14">
  <div class="mx-auto max-w-7xl px-6">
    <div class="flex flex-wrap items-start justify-between gap-10">
      <img src="/img/logo-vertex-full.webp" alt="Vértex Investigações, detetive particular em Porto Velho" width="429" height="512" loading="lazy" decoding="async" class="h-32 w-auto">
      <nav aria-label="Serviços" class="text-sm">
        <p class="font-semibold">Serviços</p>
        <ul class="mt-3 space-y-2 text-muted-foreground">
          ${servicos.map((s) => `<li><a href="${urlServico(s.slug)}" class="hover:text-gold">${s.curto}</a></li>`).join("\n          ")}
        </ul>
      </nav>
      <nav aria-label="Institucional" class="text-sm">
        <p class="font-semibold">Vértex</p>
        <ul class="mt-3 space-y-2 text-muted-foreground">
          <li><a href="/" class="hover:text-gold">Início</a></li>
          ${NAV.map(([l, h]) => `<li><a href="${h}" class="hover:text-gold">${l}</a></li>`).join("\n          ")}
        </ul>
      </nav>
      <div class="text-sm">
        <p class="font-semibold">Atendimento</p>
        <p class="mt-3 text-muted-foreground">WhatsApp ${site.whatsappLabel}<br>Porto Velho, Rondônia</p>
        <div class="mt-4">${social}</div>
      </div>
    </div>
    <p class="mt-10 max-w-4xl text-xs leading-relaxed text-muted-foreground">A Vértex Investigações atua em estrita conformidade com a Lei Federal nº 13.432/2017 e a Lei Geral de Proteção de Dados (LGPD). Não realizamos interceptação telefônica ilegal ou quebra de sigilo bancário/telemático sem autorização judicial.</p>
    <p class="mt-6 text-xs text-muted-foreground">© 2026 Vértex Investigações. Detetive particular em Porto Velho, Rondônia. Todos os direitos reservados.</p>
  </div>
</footer>`;

// Formulário de contato: mesmos campos, mesmo envio (Web3Forms) e mesma
// alternativa pelo WhatsApp do site original. A lógica fica em src/main.ts.
const DEMANDAS = [
  "Investigação Conjugal / Infidelidade",
  "Localização de Pessoas / Devedores",
  "Buscas Cadastrais (telefone, endereço)",
  "Investigação Familiar",
  "Golpes e Fraudes",
  "Investigação Patrimonial / Bens Ocultos",
  "Investigação Empresarial / Due Diligence",
  "Outro assunto",
];
const DEMANDA_DO_SERVICO = {
  "investigacao-conjugal": DEMANDAS[0],
  "localizacao-de-pessoas": DEMANDAS[1],
  "buscas-cadastrais": DEMANDAS[2],
  "investigacao-familiar": DEMANDAS[3],
  "golpes-e-fraudes": DEMANDAS[4],
  "investigacao-patrimonial": DEMANDAS[5],
  "investigacao-empresarial": DEMANDAS[6],
};
const campo = "mt-1 w-full rounded-sm border border-input bg-background px-3 py-2.5 outline-hidden focus:border-gold";
const secaoContato = (tituloTag = "h2", demandaPadrao = DEMANDAS[0]) => `<section id="contato" class="scroll-mt-20 border-t border-border py-24">
  <div class="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
    <div>
      ${eyebrow("Contato")}
      <${tituloTag} class="mt-3 font-display text-4xl font-semibold md:text-5xl">Inicie uma Conversa Confidencial</${tituloTag}>
      <p class="mt-6 leading-relaxed text-muted-foreground">Sua privacidade é nossa prioridade. Fale direto no WhatsApp para atendimento imediato ou preencha o formulário descrevendo brevemente sua demanda. Um especialista retornará pelo canal de sua preferência.</p>
      <dl class="mt-10 space-y-6 text-sm">
        <div><dt class="text-muted-foreground">WhatsApp Corporativo</dt><dd class="mt-1 flex flex-wrap items-center gap-4 text-lg">${site.whatsappLabel} <a href="${WA_PADRAO}" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-sm bg-whatsapp px-4 py-2 text-sm font-medium text-primary-foreground">${waIcon("h-4 w-4")}Chamar no WhatsApp</a></dd></div>
        <div><dt class="text-muted-foreground">E-mail Institucional</dt><dd class="mt-1 text-lg"><a href="mailto:${site.email}" class="hover:text-gold">${site.email}</a></dd></div>
        <div><dt class="text-muted-foreground">Área de Atuação</dt><dd class="mt-1">Base em Porto Velho/RO. Atendimento presencial e remoto em todo o estado de Rondônia e Brasil.</dd></div>
        <div><dt class="text-muted-foreground">Mídias Sociais</dt><dd class="mt-2 flex items-center gap-4">${social}<span class="text-muted-foreground">@vertex.investigacoes</span></dd></div>
      </dl>
    </div>
    <form data-contato data-key="${site.web3formsKey}" data-wa="${site.whatsapp}" class="space-y-5 border border-border bg-card p-8">
      <label class="block text-sm">Nome ou Pseudônimo<input required name="nome" autocomplete="given-name" class="${campo}"><span class="mt-1 block text-xs text-muted-foreground">Você pode usar apenas seu primeiro nome ou apelido</span></label>
      <label class="block text-sm">Telefone / WhatsApp para retorno<input required type="tel" name="tel" autocomplete="tel" class="${campo}"></label>
      <label class="block text-sm">E-mail<input required type="email" name="email" autocomplete="email" class="${campo}"></label>
      <label class="block text-sm">Tipo de Demanda<select name="tipo" class="${campo}">${DEMANDAS.map((d) => `<option${d === demandaPadrao ? " selected" : ""}>${d}</option>`).join("")}</select></label>
      <label class="block text-sm">Resumo do caso<textarea required name="resumo" rows="4" placeholder="Descreva brevemente sua necessidade (evite inserir dados sensíveis neste primeiro contato)." class="${campo}"></textarea></label>
      <label class="flex gap-3 text-sm text-muted-foreground"><input required type="checkbox" class="mt-1 accent-gold">Li e concordo que meus dados serão tratados com sigilo absoluto conforme a LGPD.</label>
      <button type="submit" class="w-full rounded-sm bg-primary py-3 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">Enviar Solicitação Sigilosa</button>
      <p data-ok hidden role="status" class="text-sm text-gold">Solicitação enviada com sigilo. Um especialista retornará em breve.</p>
      <p data-erro hidden role="alert" class="text-sm text-muted-foreground">Não foi possível enviar agora. <a data-erro-wa href="${WA_PADRAO}" target="_blank" rel="noopener" class="text-gold underline">Envie pelo WhatsApp</a>.</p>
    </form>
  </div>
</section>`;

const ctaWhatsApp = (assunto) => `<div class="mt-12 border border-gold/40 bg-card p-8">
  <p class="font-display text-2xl font-semibold">Precisa de ajuda com ${esc(assunto.toLowerCase())}?</p>
  <p class="mt-2 text-muted-foreground">A conversa inicial é sigilosa e sem compromisso. Você recebe um orçamento claro antes de qualquer diligência.</p>
  <div class="mt-6 flex flex-wrap gap-4">
    <a href="${wa(`Olá, gostaria de falar com um especialista da Vértex sobre ${assunto}, com sigilo.`)}" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">${waIcon()} Falar no WhatsApp</a>
    <a href="#contato" class="rounded-sm border border-foreground/30 px-6 py-3 font-medium hover:border-gold hover:text-gold">Enviar formulário</a>
  </div>
</div>`;

const migalhas = (itens) => `<nav aria-label="Você está em" class="text-xs text-muted-foreground">
  <ol class="flex flex-wrap gap-2">
    ${itens.map(([n, u], i) => (i < itens.length - 1 ? `<li><a href="${u}" class="hover:text-gold">${n}</a> <span aria-hidden="true">/</span></li>` : `<li aria-current="page" class="text-foreground/80">${n}</li>`)).join("\n    ")}
  </ol>
</nav>`;

const cartaoServico = (s) => `<a href="${urlServico(s.slug)}" class="group block border border-border bg-card p-6 transition-colors hover:border-gold/60">
  <h3 class="font-semibold group-hover:text-gold">${s.nome}</h3>
  <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${s.resumo}</p>
  <span class="mt-4 inline-block text-sm text-gold">Saiba mais →</span>
</a>`;
const cartaoArtigo = (a, tag = "h3") => `<article class="border border-border bg-card p-6">
  <p class="text-xs text-muted-foreground"><time datetime="${a.data}">${dataBR(a.data)}</time></p>
  <${tag} class="mt-2 font-display text-2xl font-semibold leading-tight"><a href="${urlArtigo(a.slug)}" class="hover:text-gold">${a.titulo}</a></${tag}>
  <p class="mt-3 text-sm leading-relaxed text-muted-foreground">${a.resumo}</p>
  <a href="${urlArtigo(a.slug)}" class="mt-4 inline-block text-sm text-gold" aria-label="Ler o artigo: ${esc(a.titulo)}">Ler artigo →</a>
</article>`;
const faqItem = ([q, r], tag = "h3") => `<details class="group border-b border-border py-5">
  <summary class="flex items-start justify-between gap-6"><${tag} class="font-semibold">${q}</${tag}><span class="text-gold transition-transform group-open:rotate-45" aria-hidden="true">+</span></summary>
  <p class="mt-3 leading-relaxed text-muted-foreground">${r}</p>
</details>`;

// ---------------------------------------------------------------------------
// Estrutura da página (head com SEO + corpo)
// ---------------------------------------------------------------------------
function pagina({ caminho, title, description, ogType = "website", robots = "index, follow, max-image-preview:large", schema = "", corpo, preload = "" }) {
  const canonical = `${site.url}${caminho}`;
  return `<!doctype html>
<html lang="pt-BR">
<head>
  <!-- Google tag (Google Ads AW-18614119999 + contêiner GTM-TCDCBV74) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18614119999"></script>
  <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-TCDCBV74"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-18614119999');
  </script>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  ${robots.startsWith("noindex") ? "" : `<link rel="canonical" href="${canonical}">`}
  <meta name="theme-color" content="#141a28">
  <meta name="geo.region" content="BR-RO">
  <meta name="geo.placename" content="Porto Velho">
  <meta property="og:type" content="${ogType}">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${site.nome}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${site.url}/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Vértex Investigações, detetive particular em Porto Velho/RO">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${site.url}/og-image.jpg">
  <link rel="icon" href="/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/favicon.png">
  ${preload}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="/src/styles.css">
  ${schema}
</head>
<body class="min-h-screen">
${header}
${corpo}
${footer}
<script type="module" src="/src/main.ts"></script>
</body>
</html>
`;
}

// Cabeçalho das páginas internas (mesmo estilo das seções do site)
const topoInterno = (itens, h1, intro) => `<section class="border-b border-border bg-card pt-28 pb-16">
  <div class="mx-auto max-w-4xl px-6">
    ${migalhas(itens)}
    <h1 class="mt-6 font-display text-4xl font-semibold leading-tight md:text-6xl">${h1}</h1>
    ${intro ? `<p class="mt-6 text-lg leading-relaxed text-muted-foreground">${intro}</p>` : ""}
  </div>
</section>`;

// ---------------------------------------------------------------------------
// Páginas
// ---------------------------------------------------------------------------
const paginas = []; // { caminho, arquivo, html, lastmod, prioridade }
const hoje = site.atualizado; // data da última revisão geral do conteúdo (em conteudo.mjs)
const add = (caminho, html, lastmod = hoje, sitemap = true) =>
  paginas.push({ caminho, arquivo: caminho === "/404" ? "404.html" : join(caminho.slice(1), "index.html"), html, lastmod, sitemap });

// Agrupamento dos serviços na página inicial (mesmo layout de 3 pilares)
const PILARES = [
  { t: "Investigação Particular & Familiar", p: "Para pessoas que precisam de respostas rápidas, seguras e com total discrição.", s: ["investigacao-conjugal", "localizacao-de-pessoas", "buscas-cadastrais", "investigacao-familiar"] },
  { t: "Golpes, Fraudes & Patrimônio", p: "Para vítimas de golpes, credores, advogados e processos de cobrança ou partilha.", s: ["golpes-e-fraudes", "investigacao-patrimonial"] },
  { t: "Inteligência Empresarial & Corporativa", p: "Para empresas, transportadoras, agronegócio e escritórios jurídicos.", s: ["investigacao-empresarial"] },
];
const PASSOS = [
  ["01", "Atendimento Inicial Blindado", "Você relata sua necessidade pelo WhatsApp ou em reunião reservada em nossa base em Porto Velho. Nenhuma informação é compartilhada."],
  ["02", "Planejamento e Viabilidade", "Avaliamos o cenário jurídico e operacional do caso para definir a estratégia mais rápida, segura e econômica, apresentando um orçamento claro."],
  ["03", "Execução Técnica e Campo", "Nossa equipe inicia o cruzamento de dados e/ou diligências de campo com total discrição e dentro dos limites da lei."],
  ["04", "Entrega do Dossiê Conclusivo", "Você recebe um relatório técnico estruturado, cronológico e documentado, pronto para sua decisão ou para uso por seu advogado."],
];

// ----- Página inicial -----
add(
  "/",
  pagina({
    caminho: "/",
    title: "Detetive Particular em Porto Velho/RO | Vértex Investigações",
    description: "Detetive particular em Porto Velho/RO: investigação conjugal e de infidelidade, localização de pessoas e devedores, busca de endereço e telefone. Sigilo total.",
    preload: `<link rel="preload" as="image" type="image/webp" href="/img/hero-escritorio-1600.webp" imagesrcset="/img/hero-escritorio-1024.webp 1024w, /img/hero-escritorio-1600.webp 1600w, /img/hero-escritorio-1920.webp 1920w" imagesizes="(max-width: 767px) 1024px, 100vw" fetchpriority="high">`,
    schema: jsonLd(orgCompleta, { "@type": "WebSite", "@id": `${site.url}/#site`, url: `${site.url}/`, name: site.nome, inLanguage: "pt-BR", publisher: { "@id": ORG_ID } }),
    corpo: `<main>
<section id="inicio" class="relative flex min-h-screen items-center overflow-hidden">
  <img src="/img/hero-escritorio-1600.webp" srcset="/img/hero-escritorio-1024.webp 1024w, /img/hero-escritorio-1600.webp 1600w, /img/hero-escritorio-1920.webp 1920w" sizes="(max-width: 767px) 1024px, 100vw" alt="Escritório da Vértex Investigações, detetive particular em Porto Velho/RO" width="1920" height="1088" fetchpriority="high" decoding="async" class="absolute inset-0 h-full w-full object-cover">
  <div class="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/50"></div>
  <div class="relative mx-auto w-full max-w-7xl px-6 pt-28 pb-20">
    ${eyebrow("Detetive Particular em Porto Velho/RO", "h1")}
    <p class="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">Respostas conclusivas com sigilo absoluto e rigor técnico.</p>
    <p class="mt-6 max-w-2xl text-lg text-muted-foreground">Investigação conjugal, localização de pessoas e devedores, buscas cadastrais e apuração de golpes, com atendimento sigiloso e rápido. Também atendemos empresas e escritórios de advocacia. Base própria em Porto Velho, com atuação em todo o estado de Rondônia.</p>
    <div class="mt-10 flex flex-wrap gap-4">
      <a href="${WA_PADRAO}" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">${waIcon()} Falar no WhatsApp Agora</a>
      <a href="#contato" class="rounded-sm border border-foreground/30 px-6 py-3 font-medium hover:border-gold hover:text-gold">Solicitar Análise Confidencial</a>
    </div>
    <div class="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
      <span>🔒 Sigilo Contratual</span><span>⚖️ Conformidade com a Lei 13.432/17 e LGPD</span><span>🏢 Base Operacional em Porto Velho/RO</span>
    </div>
  </div>
</section>

<section id="quem-somos" class="scroll-mt-20 border-t border-border bg-card py-24">
  <div class="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
    <div>
      ${eyebrow("Quem Somos")}
      <h2 class="mt-3 font-display text-4xl font-semibold md:text-5xl">Sobre a Vértex Investigações</h2>
      <div class="mt-8 space-y-5 leading-relaxed text-muted-foreground">
        <p>A Vértex Investigações nasceu para elevar o padrão da investigação particular e corporativa em Rondônia. Assim como o vértice representa o ponto exato onde diferentes linhas se encontram, nossa metodologia cruza dados, evidências de campo e análises documentais para revelar a verdade com precisão.</p>
        <p>Diferente da atuação amadora e informal, contamos com estrutura física, equipe multidisciplinar e tecnologia preparadas para atender desde clientes particulares que precisam de respostas seguras até empresas e escritórios de advocacia.</p>
        <p>Atuamos com discrição rigorosa desde o primeiro contato, garantindo que todas as diligências respeitem a legislação brasileira e gerem relatórios técnicos robustos.</p>
      </div>
    </div>
    <div class="relative">
      <div class="absolute -inset-3 translate-x-6 translate-y-6 border border-gold/40"></div>
      <img src="/img/sala-analise-768.webp" srcset="/img/sala-analise-480.webp 480w, /img/sala-analise-768.webp 768w, /img/sala-analise-1024.webp 1024w" sizes="(max-width: 767px) 100vw, 50vw" alt="Sala de análise de informações da Vértex Investigações em Porto Velho" width="1024" height="1280" loading="lazy" decoding="async" class="relative aspect-[4/5] w-full object-cover">
    </div>
  </div>
</section>

<section id="servicos" class="scroll-mt-20 py-24">
  <div class="mx-auto max-w-7xl px-6">
    ${eyebrow("Nossos Serviços")}
    <h2 class="mt-3 font-display text-4xl font-semibold md:text-5xl">Serviços de Detetive Particular em Rondônia</h2>
    <p class="mt-4 text-muted-foreground">Soluções personalizadas com inteligência de dados e operações de campo.</p>
    <div class="mt-14 grid gap-6 lg:grid-cols-3">
      ${PILARES.map((p, n) => `<article class="flex flex-col border border-border bg-card p-8 transition-colors hover:border-gold/60">
        <span class="font-display text-sm tracking-[0.3em] text-gold">PILAR ${n + 1}</span>
        <h3 class="mt-3 font-display text-3xl font-semibold leading-tight">${p.t}</h3>
        <p class="mt-3 text-sm italic text-muted-foreground">${p.p}</p>
        <ul class="mt-6 flex-1 space-y-5 border-t border-border pt-6">
          ${p.s.map((slug) => { const s = servico(slug); return `<li><h4 class="font-semibold"><a href="${urlServico(slug)}" class="hover:text-gold">${s.nome}</a></h4><p class="mt-1 text-sm leading-relaxed text-muted-foreground">${s.resumo}</p></li>`; }).join("\n          ")}
        </ul>
        <a href="${wa(`Olá, gostaria de falar com um especialista da Vértex sobre ${p.t}, com sigilo.`)}" target="_blank" rel="noopener" class="mt-8 text-sm text-gold hover:underline">Consultar especialista sobre esta área →</a>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section id="metodologia" class="scroll-mt-20 bg-navy py-24">
  <div class="mx-auto max-w-7xl px-6">
    ${eyebrow("Nosso Trabalho")}
    <h2 class="mt-3 font-display text-4xl font-semibold md:text-5xl">Como Conduzimos Cada Caso</h2>
    <div class="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
      ${PASSOS.map(([n, t, d]) => `<div class="border-t border-gold/40 pt-6"><div class="font-display text-5xl text-gold" aria-hidden="true">${n}.</div><h3 class="mt-4 text-lg font-semibold">${t}</h3><p class="mt-2 text-sm leading-relaxed text-muted-foreground">${d}</p></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section id="perguntas" class="scroll-mt-20 py-24">
  <div class="mx-auto max-w-4xl px-6">
    ${eyebrow("Dúvidas")}
    <h2 class="mt-3 font-display text-4xl font-semibold md:text-5xl">Perguntas Frequentes</h2>
    <div class="mt-10">
      ${faqs.slice(0, 4).map((f) => faqItem(f)).join("\n      ")}
    </div>
    <a href="/perguntas-frequentes/" class="mt-8 inline-block text-gold hover:underline">Ver todas as perguntas frequentes →</a>
  </div>
</section>

<section id="blog" class="scroll-mt-20 border-t border-border bg-card py-24">
  <div class="mx-auto max-w-7xl px-6">
    ${eyebrow("Blog")}
    <h2 class="mt-3 font-display text-4xl font-semibold md:text-5xl">Orientações e Artigos</h2>
    <div class="mt-12 grid gap-6 md:grid-cols-3">
      ${artigos.slice(0, 3).map((a) => cartaoArtigo(a)).join("\n      ")}
    </div>
    <a href="/blog/" class="mt-8 inline-block text-gold hover:underline">Ver todos os artigos →</a>
  </div>
</section>
${secaoContato()}
</main>`,
  }),
);

// ----- Lista de serviços -----
add(
  "/servicos/",
  pagina({
    caminho: "/servicos/",
    title: "Serviços de Detetive Particular em Porto Velho | Vértex",
    description: "Serviços de detetive particular em Porto Velho/RO: investigação conjugal, familiar, patrimonial e empresarial, localização de pessoas e buscas cadastrais.",
    schema: jsonLd(breadcrumb([["Início", "/"], ["Serviços", "/servicos/"]]), {
      "@type": "ItemList",
      name: "Serviços de detetive particular em Porto Velho",
      itemListElement: servicos.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.nome, url: `${site.url}${urlServico(s.slug)}` })),
    }),
    corpo: `<main>
${topoInterno([["Início", "/"], ["Serviços", "/servicos/"]], "Serviços de Detetive Particular em Porto Velho", "Atendemos pessoas, famílias, advogados e empresas em Porto Velho e em todo o estado de Rondônia. Escolha o serviço para ver como funciona.")}
<section class="py-20">
  <div class="mx-auto max-w-7xl px-6">
    <h2 class="font-display text-3xl font-semibold">Escolha o serviço</h2>
    <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      ${servicos.map(cartaoServico).join("\n      ")}
    </div>
  </div>
</section>
${secaoContato()}
</main>`,
  }),
  servicos.map((s) => s.atualizado).sort().at(-1),
);

// ----- Páginas de cada serviço -----
for (const s of servicos) {
  const caminho = urlServico(s.slug);
  const itens = [["Início", "/"], ["Serviços", "/servicos/"], [s.curto, caminho]];
  const conteudo = s.secoes
    .map((sec) => {
      let h = `<h2>${sec.h2}</h2>`;
      if (sec.p) h += sec.p.map((p) => `<p>${p}</p>`).join("");
      if (sec.lista) h += `<ul>${sec.lista.map((l) => `<li>${l}</li>`).join("")}</ul>`;
      if (sec.h3) h += sec.h3.map(([t, d]) => `<h3>${t}</h3><p>${d}</p>`).join("");
      return h;
    })
    .join("\n");
  const rel = s.relacionados.map(servico);
  const arts = (s.artigos || []).map(artigo).filter(Boolean);
  add(
    caminho,
    pagina({
      caminho,
      title: s.title,
      description: s.description,
      schema: jsonLd(breadcrumb(itens), {
        "@type": "Service",
        name: s.nome,
        serviceType: s.curto,
        description: s.description,
        url: `${site.url}${caminho}`,
        provider: orgRef,
        areaServed: [{ "@type": "City", name: "Porto Velho" }, { "@type": "State", name: "Rondônia" }],
      }),
      corpo: `<main>
${topoInterno(itens, s.h1, s.intro)}
<section class="py-16">
  <div class="mx-auto max-w-4xl px-6">
    <div class="prosa">
${conteudo}
    </div>
    ${ctaWhatsApp(s.curto)}
    <div class="mt-16">
      <h2 class="font-display text-3xl font-semibold">Serviços relacionados</h2>
      <div class="mt-6 grid gap-6 md:grid-cols-3">
        ${rel.map(cartaoServico).join("\n        ")}
      </div>
    </div>
    ${arts.length ? `<div class="mt-16">
      <h2 class="font-display text-3xl font-semibold">Leia também</h2>
      <div class="mt-6 grid gap-6 md:grid-cols-2">
        ${arts.map((a) => cartaoArtigo(a)).join("\n        ")}
      </div>
    </div>` : ""}
  </div>
</section>
${secaoContato("h2", DEMANDA_DO_SERVICO[s.slug] || DEMANDAS[0])}
</main>`,
    }),
    s.atualizado,
  );
}

// ----- Perguntas frequentes -----
add(
  "/perguntas-frequentes/",
  pagina({
    caminho: "/perguntas-frequentes/",
    title: "Perguntas Frequentes sobre Detetive Particular | Vértex",
    description: "Dúvidas comuns sobre contratar detetive particular em Porto Velho: legalidade, preço, prazo, sigilo, investigação de traição e uso do relatório na Justiça.",
    schema: jsonLd(breadcrumb([["Início", "/"], ["Perguntas Frequentes", "/perguntas-frequentes/"]]), {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })),
    }),
    corpo: `<main>
${topoInterno([["Início", "/"], ["Perguntas Frequentes", "/perguntas-frequentes/"]], "Perguntas Frequentes sobre Detetive Particular", "As dúvidas mais comuns de quem procura um detetive particular em Porto Velho. Se a sua não estiver aqui, fale com a gente pelo WhatsApp.")}
<section class="py-16">
  <div class="mx-auto max-w-4xl px-6">
    ${faqs.map((f) => faqItem(f, "h2")).join("\n    ")}
    <p class="mt-10 text-muted-foreground">Veja também: <a href="/servicos/investigacao-conjugal/" class="text-gold underline">investigação conjugal</a>, <a href="/servicos/localizacao-de-pessoas/" class="text-gold underline">localização de pessoas</a> e <a href="/blog/como-contratar-detetive-particular-porto-velho/" class="text-gold underline">como contratar um detetive com segurança</a>.</p>
  </div>
</section>
${secaoContato()}
</main>`,
  }),
);

// ----- Blog (lista) -----
add(
  "/blog/",
  pagina({
    caminho: "/blog/",
    title: "Blog da Vértex Investigações | Detetive em Porto Velho",
    description: "Artigos e orientações sobre investigação particular: suspeita de traição, como localizar pessoas, golpes do PIX e como contratar um detetive em Porto Velho.",
    schema: jsonLd(breadcrumb([["Início", "/"], ["Blog", "/blog/"]]), {
      "@type": "Blog",
      name: "Blog da Vértex Investigações",
      url: `${site.url}/blog/`,
      inLanguage: "pt-BR",
      publisher: orgRef,
      blogPost: artigos.map((a) => ({ "@type": "BlogPosting", headline: a.titulo, url: `${site.url}${urlArtigo(a.slug)}`, datePublished: a.data })),
    }),
    corpo: `<main>
${topoInterno([["Início", "/"], ["Blog", "/blog/"]], "Blog: Orientações sobre Investigação Particular", "Conteúdo para ajudar você a entender sua situação e decidir com segurança.")}
<section class="py-16">
  <div class="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2">
    ${artigos.map((a) => cartaoArtigo(a, "h2")).join("\n    ")}
  </div>
</section>
${secaoContato()}
</main>`,
  }),
  artigos.map((a) => a.data).sort().at(-1),
);

// ----- Artigos -----
for (const a of artigos) {
  const caminho = urlArtigo(a.slug);
  const itens = [["Início", "/"], ["Blog", "/blog/"], [a.titulo, caminho]];
  const corpoArtigo = a.blocos
    .map(([tipo, v]) => (tipo === "ul" ? `<ul>${v.map((l) => `<li>${l}</li>`).join("")}</ul>` : `<${tipo}>${v}</${tipo}>`))
    .join("\n");
  const s = a.servico ? servico(a.servico) : null;
  const outros = artigos.filter((x) => x.slug !== a.slug).slice(0, 2);
  add(
    caminho,
    pagina({
      caminho,
      title: a.title,
      description: a.description,
      ogType: "article",
      schema: jsonLd(breadcrumb(itens), {
        "@type": "BlogPosting",
        headline: a.titulo,
        description: a.description,
        datePublished: a.data,
        dateModified: a.data,
        inLanguage: "pt-BR",
        mainEntityOfPage: `${site.url}${caminho}`,
        image: `${site.url}/og-image.jpg`,
        author: orgRef,
        publisher: { ...orgRef, logo: { "@type": "ImageObject", url: `${site.url}/logo-vertex-full.png` } },
      }),
      corpo: `<main>
<article>
${topoInterno(itens, a.titulo, "")}
<div class="mx-auto max-w-4xl px-6 py-16">
  <p class="text-sm text-muted-foreground">Publicado em <time datetime="${a.data}">${dataBR(a.data)}</time> · Vértex Investigações</p>
  <div class="prosa">
${corpoArtigo}
  </div>
  ${s ? `<div class="mt-12 border border-gold/40 bg-card p-8">
    <p class="font-display text-2xl font-semibold">Serviço relacionado: <a href="${urlServico(s.slug)}" class="text-gold hover:underline">${s.nome}</a></p>
    <p class="mt-2 text-muted-foreground">${s.resumo}</p>
  </div>` : ctaWhatsApp("investigação particular")}
</div>
</article>
<section class="border-t border-border bg-card py-16">
  <div class="mx-auto max-w-4xl px-6">
    <h2 class="font-display text-3xl font-semibold">Outros artigos</h2>
    <div class="mt-6 grid gap-6 md:grid-cols-2">
      ${outros.map((o) => cartaoArtigo(o)).join("\n      ")}
    </div>
  </div>
</section>
${secaoContato()}
</main>`,
    }),
    a.data,
  );
}

// ----- Contato -----
add(
  "/contato/",
  pagina({
    caminho: "/contato/",
    title: "Contato | Detetive Particular em Porto Velho | Vértex",
    description: "Fale com a Vértex Investigações, detetive particular em Porto Velho/RO. Atendimento sigiloso pelo WhatsApp (69) 99993-8050 ou pelo formulário.",
    schema: jsonLd(breadcrumb([["Início", "/"], ["Contato", "/contato/"]]), { "@type": "ContactPage", url: `${site.url}/contato/`, about: orgRef }),
    corpo: `<main>
${topoInterno([["Início", "/"], ["Contato", "/contato/"]], "Fale com um Detetive Particular em Porto Velho", "Atendimento sigiloso pelo WhatsApp ou pelo formulário. No primeiro contato, você pode usar apenas o primeiro nome ou um apelido.")}
${secaoContato("h2")}
<section class="border-t border-border bg-card py-16">
  <div class="mx-auto max-w-4xl px-6">
    <h2 class="font-display text-3xl font-semibold">Antes de enviar, veja também</h2>
    <ul class="prosa"><li><a href="/perguntas-frequentes/">Perguntas frequentes sobre investigação particular</a></li><li><a href="/servicos/">Todos os serviços</a></li><li><a href="/blog/como-contratar-detetive-particular-porto-velho/">Como contratar um detetive particular com segurança</a></li></ul>
  </div>
</section>
</main>`,
  }),
);

// ----- 404 -----
add(
  "/404",
  pagina({
    caminho: "/404",
    title: "Página não encontrada | Vértex Investigações",
    description: "A página que você procura não existe ou foi movida.",
    robots: "noindex, follow",
    corpo: `<main>
<section class="flex min-h-[70vh] items-center pt-28 pb-16">
  <div class="mx-auto max-w-3xl px-6 text-center">
    <p class="font-display text-7xl text-gold">404</p>
    <h1 class="mt-4 font-display text-4xl font-semibold">Página não encontrada</h1>
    <p class="mt-4 text-muted-foreground">O endereço pode ter mudado. Veja abaixo os caminhos mais procurados.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-4">
      <a href="/" class="rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90">Página inicial</a>
      <a href="/servicos/" class="rounded-sm border border-foreground/30 px-6 py-3 font-medium hover:border-gold hover:text-gold">Serviços</a>
      <a href="/contato/" class="rounded-sm border border-foreground/30 px-6 py-3 font-medium hover:border-gold hover:text-gold">Contato</a>
    </div>
  </div>
</section>
</main>`,
  }),
  hoje,
  false,
);

// ---------------------------------------------------------------------------
// Gravação dos arquivos + sitemap.xml
// ---------------------------------------------------------------------------
for (const pasta of ["servicos", "blog", "perguntas-frequentes", "contato"]) rmSync(join(RAIZ, pasta), { recursive: true, force: true });
for (const p of paginas) {
  const destino = join(RAIZ, p.arquivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, p.html);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas
  .filter((p) => p.sitemap)
  .map((p) => `  <url>\n    <loc>${site.url}${p.caminho}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`)
  .join("\n")}
</urlset>
`;
if (!existsSync(join(RAIZ, "public"))) mkdirSync(join(RAIZ, "public"));
writeFileSync(join(RAIZ, "public", "sitemap.xml"), sitemap);

console.log(`Páginas geradas: ${paginas.length} (sitemap com ${paginas.filter((p) => p.sitemap).length} URLs)`);
