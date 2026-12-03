import { useState, type ReactNode } from "react";
import hero from "./assets/hero-escritorio.jpg";
import sala from "./assets/sala-analise.jpg";

const logoMark = { url: "/logo-vertex-mark.png" };
const logoWordmark = { url: "/logo-vertex-wordmark.png" };
const logoFull = { url: "/logo-vertex-full.png" };

// WhatsApp Business oficial (DDI 55 + DDD 69 + número)
const WHATSAPP = "5569999938050";
const WHATSAPP_LABEL = "(69) 99993-8050";
const INSTAGRAM = "https://www.instagram.com/vertex.investigacoes/";
const LINKEDIN = "https://www.linkedin.com/company/vertex-investigacoes";
const wa = (msg: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const WA_DEFAULT = wa("Olá, gostaria de falar com um especialista da Vértex com sigilo.");

const nav = [["Quem Somos", "#quem-somos"], ["Serviços", "#servicos"], ["Metodologia", "#metodologia"], ["Contato", "#contato"]] as const;

const pilares = [
  { t: "Inteligência Empresarial & Corporativa", p: "Voltado para empresas, indústrias, transportadoras, agronegócio e escritórios jurídicos.", i: [
    ["Investigação Empresarial e Societária", "Levantamento de vínculos societários ocultos, conflito de interesses, concorrência desleal e vazamento de informações."],
    ["Due Diligence e Análise Documental", "Auditoria investigativa prévia antes de fusões, aquisições, sociedades, arrendamentos ou contratação de executivos-chave."],
    ["Investigação de Sinistros e Fraudes", "Apuração técnica de desvios de carga, fraudes internas, adulteração de documentos e sinistros securitários."],
  ] },
  { t: "Investigação Patrimonial & Cadastral", p: "Voltado para credores, advogados e processos de execução ou partilha.", i: [
    ["Rastreamento de Bens Ocultos", "Identificação de imóveis, veículos, participações empresariais e ativos financeiros ocultados em nome de terceiros (\"laranjas\")."],
    ["Buscas Cadastrais e Levantamento de Vínculos", "Mapeamento completo de histórico cadastral, endereços atualizados, telefones e conexões comerciais."],
    ["Apoio Técnico a Processos Judiciais", "Coleta lícita de elementos probatórios para ações cíveis, trabalhistas, empresariais e de execução de dívidas."],
  ] },
  { t: "Investigação Particular & Familiar", p: "Voltado para pessoas físicas que buscam clareza e segurança pessoal.", i: [
    ["Investigação Conjugal e Infidelidade", "Monitoramento discreto e levantamento de rotina com registros fotográficos e em vídeo de alta precisão."],
    ["Localização de Pessoas", "Busca técnica de pessoas desaparecidas, devedores, testemunhas ou familiares sem contato."],
    ["Investigação de Golpes e Fraudes", "Rastreamento de autoria e levantamento de dados em casos de estelionato, golpes financeiros e fraudes digitais."],
  ] },
];

const passos = [
  ["01", "Atendimento Inicial Blindado", "Você relata sua necessidade por canal criptografado (WhatsApp) ou em reunião reservada em nossa base em Porto Velho. Nenhuma informação é compartilhada."],
  ["02", "Planejamento e Viabilidade", "Avaliamos o cenário jurídico e operacional do caso para definir a estratégia mais rápida, segura e econômica, apresentando um orçamento claro."],
  ["03", "Execução Técnica e Campo", "Nossa equipe inicia o cruzamento de inteligência de dados e/ou diligências de campo com total discrição e dentro dos limites da lei."],
  ["04", "Entrega do Dossiê Conclusivo", "Você recebe um relatório técnico estruturado, cronológico e documentado, pronto para sua tomada de decisão ou para uso por seu advogado."],
];

const demandas = ["Investigação Empresarial / Due Diligence", "Investigação Patrimonial / Bens Ocultos", "Investigação Conjugal / Particular", "Localização de Pessoas / Buscas Cadastrais", "Investigação de Sinistros / Golpes e Fraudes", "Outro assunto"];

function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src={logoMark.url} alt="" width={714} height={727} className="h-9 w-auto" />
      <img src={logoWordmark.url} alt="Vértex Investigações" width={1118} height={380} className="h-[34px] w-auto" />
    </span>
  );
}
const WaIcon = ({ c = "h-5 w-5" }: { c?: string }) => (
  <svg viewBox="0 0 24 24" className={c} fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.7-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" /></svg>
);
const IgIcon = () => (<svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>);
const InIcon = () => (<svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" /></svg>);
function Social() {
  return (<div className="flex gap-2">
    <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-sm border border-border p-2 text-muted-foreground hover:border-gold hover:text-gold"><IgIcon /></a>
    <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-sm border border-border p-2 text-muted-foreground hover:border-gold hover:text-gold"><InIcon /></a>
  </div>);
}
const Eyebrow = ({ children }: { children: ReactNode }) => <p className="text-xs font-medium uppercase tracking-[0.35em] text-gold">{children}</p>;

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <a href="#inicio"><Logo /></a>
          <nav className="hidden gap-8 text-sm text-muted-foreground lg:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="hover:text-gold">{l}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={WA_DEFAULT} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"><WaIcon c="h-4 w-4" /><span className="hidden sm:inline">Atendimento Sigiloso</span></a>
            <div className="hidden md:block"><Social /></div>
          </div>
        </div>
      </header>

      <a href={WA_DEFAULT} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp" className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-lg transition-transform hover:scale-105"><WaIcon c="h-7 w-7" /></a>

      <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
        <img src={hero} alt="" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/50" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pt-28 pb-20">
          <Eyebrow>Inteligência Corporativa, Patrimonial e Particular</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">Respostas conclusivas com sigilo absoluto e rigor técnico.</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Agência especializada em investigação empresarial, rastreamento patrimonial, análise documental e casos particulares. Estrutura operacional própria em Porto Velho com atuação estratégica em todo o estado de Rondônia.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={WA_DEFAULT} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"><WaIcon /> Falar no WhatsApp Agora</a>
            <a href="#contato" className="rounded-sm border border-foreground/30 px-6 py-3 font-medium hover:border-gold hover:text-gold">Solicitar Análise Confidencial</a>
          </div>
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
            <span>🔒 Sigilo Contratual</span><span>⚖️ Conformidade com a Lei 13.432/17 e LGPD</span><span>🏢 Base Operacional em Porto Velho/RO</span>
          </div>
        </div>
      </section>

      <section id="quem-somos" className="scroll-mt-20 border-t border-border bg-card py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2">
          <div>
            <Eyebrow>Quem Somos</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Sobre a Vértex Investigações</h2>
            <div className="mt-8 space-y-5 leading-relaxed text-muted-foreground">
              <p>A Vértex Investigações nasceu para elevar o padrão da inteligência privada e corporativa em Rondônia. Assim como o vértice representa o ponto exato onde diferentes linhas se encontram, nossa metodologia consiste em cruzar dados, evidências de campo e análises documentais para revelar a verdade com precisão.</p>
              <p>Diferente da atuação amadora e informal, contamos com estrutura física, equipe multidisciplinar e tecnologia de inteligência preparadas para atender demandas de alta complexidade — desde executivos, empresas e escritórios de advocacia até clientes particulares que necessitam de respostas seguras para tomar decisões críticas.</p>
              <p>Atuamos com discrição rigorosa desde o primeiro contato, garantindo que todas as diligências respeitem a legislação brasileira vigente e gerem relatórios técnicos robustos.</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 translate-x-6 translate-y-6 border border-gold/40" />
            <img src={sala} alt="Sala de análise de inteligência da Vértex" width={1024} height={1280} loading="lazy" className="relative aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      <section id="servicos" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Nossos Serviços</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Áreas de Atuação Especializada</h2>
          <p className="mt-4 text-muted-foreground">Soluções personalizadas com inteligência de dados e operações de campo.</p>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {pilares.map((p, n) => (
              <article key={p.t} className="flex flex-col border border-border bg-card p-8 transition-colors hover:border-gold/60">
                <span className="font-display text-sm tracking-[0.3em] text-gold">PILAR {n + 1}</span>
                <h3 className="mt-3 font-display text-3xl font-semibold leading-tight">{p.t}</h3>
                <p className="mt-3 text-sm italic text-muted-foreground">{p.p}</p>
                <ul className="mt-6 flex-1 space-y-5 border-t border-border pt-6">
                  {p.i.map(([t, d]) => (<li key={t}><h4 className="font-semibold">{t}</h4><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p></li>))}
                </ul>
                <a href={wa(`Olá, gostaria de falar com um especialista da Vértex sobre ${p.t}, com sigilo.`)} target="_blank" rel="noreferrer" className="mt-8 text-sm text-gold hover:underline">Consultar especialista sobre esta área →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="metodologia" className="scroll-mt-20 bg-navy py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Nosso Trabalho</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Como Conduzimos Cada Caso</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {passos.map(([n, t, d]) => (
              <div key={n} className="border-t border-gold/40 pt-6"><div className="font-display text-5xl text-gold">{n}.</div><h3 className="mt-4 text-lg font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Contato />

      <footer className="border-t border-border bg-navy py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-center justify-between gap-8">
            <img src={logoFull.url} alt="Vértex Investigações — empresarial, patrimonial, conjugal, cadastral" width={1118} height={1335} className="h-32 w-auto" />
            <nav className="flex flex-wrap gap-6 text-sm text-muted-foreground">{nav.map(([l, h]) => <a key={h} href={h} className="hover:text-gold">{l}</a>)}</nav>
            <Social />
          </div>
          <p className="mt-10 max-w-4xl text-xs leading-relaxed text-muted-foreground">A Vértex Investigações atua em estrita conformidade com a Lei Federal nº 13.432/2017 e a Lei Geral de Proteção de Dados (LGPD). Não realizamos interceptação telefônica ilegal ou quebra de sigilo bancário/telemático sem autorização judicial.</p>
          <p className="mt-6 text-xs text-muted-foreground">© 2026 Vértex Investigações — Porto Velho, Rondônia. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

// Chave do Web3Forms (gerada em web3forms.com com o e-mail que vai receber os contatos)
const WEB3FORMS_KEY = "27a5ba1b-2563-4503-943d-251746de7f3b";

const field = "mt-1 w-full rounded-sm border border-input bg-background px-3 py-2.5 outline-hidden focus:border-gold";

function Contato() {
  const [f, setF] = useState({ nome: "", tel: "", email: "", tipo: demandas[0] ?? "", resumo: "" });
  const [status, setStatus] = useState<"idle" | "enviando" | "ok" | "erro">("idle");
  const enviar = async () => {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject: `Novo contato pelo site — ${f.tipo}`,
        from_name: "Site Vértex Investigações",
        replyto: f.email,
        Nome: f.nome,
        Telefone: f.tel,
        "E-mail": f.email,
        "Tipo de demanda": f.tipo,
        Resumo: f.resumo,
        botcheck: "",
      }),
    });
    const j = await r.json().catch(() => ({}));
    return { ok: r.ok && j.success === true };
  };
  const waMsg = `Olá, gostaria de falar com um especialista da Vértex com sigilo.\n\nNome: ${f.nome}\nRetorno: ${f.tel}\nE-mail: ${f.email}\nDemanda: ${f.tipo}\nResumo: ${f.resumo}`;
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  return (
    <section id="contato" className="scroll-mt-20 py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2">
        <div>
          <Eyebrow>Contato</Eyebrow>
          <h2 className="mt-3 font-display text-4xl font-semibold md:text-5xl">Inicie uma Conversa Confidencial</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">Sua privacidade é nossa prioridade. Entre em contato diretamente pelo nosso WhatsApp corporativo para atendimento imediato ou preencha o formulário ao lado descrevendo brevemente sua demanda. Um especialista retornará pelo canal de sua preferência.</p>
          <dl className="mt-10 space-y-6 text-sm">
            <div><dt className="text-muted-foreground">WhatsApp Corporativo</dt><dd className="mt-1 flex flex-wrap items-center gap-4 text-lg">{WHATSAPP_LABEL} <a href={WA_DEFAULT} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-sm bg-whatsapp px-4 py-2 text-sm font-medium text-primary-foreground"><WaIcon c="h-4 w-4" />Chamar no WhatsApp</a></dd></div>
            <div><dt className="text-muted-foreground">E-mail Institucional</dt><dd className="mt-1 text-lg"><a href="mailto:contato@vertexinvestigacoes.com.br" className="hover:text-gold">contato@vertexinvestigacoes.com.br</a></dd></div>
            <div><dt className="text-muted-foreground">Área de Atuação</dt><dd className="mt-1">Base em Porto Velho/RO — Atendimento presencial e remoto em todo o estado de Rondônia e Brasil.</dd></div>
            <div><dt className="text-muted-foreground">Mídias Sociais</dt><dd className="mt-2 flex items-center gap-4"><Social /><span className="text-muted-foreground">@vertex.investigacoes · Vértex Investigações</span></dd></div>
          </dl>
        </div>
        <form className="space-y-5 border border-border bg-card p-8" onSubmit={async (e) => {
          e.preventDefault();
          setStatus("enviando");
          try {
            const r = await enviar();
            setStatus(r.ok ? "ok" : "erro");
          } catch { setStatus("erro"); }
        }}>
          <label className="block text-sm">Nome ou Pseudônimo<input required value={f.nome} onChange={set("nome")} className={field} /><span className="mt-1 block text-xs text-muted-foreground">Você pode usar apenas seu primeiro nome ou apelido</span></label>
          <label className="block text-sm">Telefone / WhatsApp para retorno<input required type="tel" value={f.tel} onChange={set("tel")} className={field} /></label>
          <label className="block text-sm">E-mail<input required type="email" value={f.email} onChange={set("email")} className={field} /></label>
          <label className="block text-sm">Tipo de Demanda<select value={f.tipo} onChange={set("tipo")} className={field}>{demandas.map((d) => <option key={d}>{d}</option>)}</select></label>
          <label className="block text-sm">Resumo do caso<textarea required rows={4} value={f.resumo} onChange={set("resumo")} placeholder="Descreva brevemente sua necessidade (evite inserir dados sensíveis neste primeiro contato)." className={field} /></label>
          <label className="flex gap-3 text-sm text-muted-foreground"><input required type="checkbox" className="mt-1 accent-gold" />Li e concordo que meus dados serão tratados com sigilo absoluto conforme a LGPD.</label>
          <button disabled={status === "enviando"} className="w-full rounded-sm bg-primary py-3 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{status === "enviando" ? "Enviando..." : "Enviar Solicitação Sigilosa"}</button>
          {status === "ok" && <p role="status" className="text-sm text-gold">Solicitação enviada com sigilo. Um especialista retornará em breve.</p>}
          {status === "erro" && <p role="alert" className="text-sm text-muted-foreground">Não foi possível enviar agora. <a href={wa(waMsg)} target="_blank" rel="noreferrer" className="text-gold underline">Envie pelo WhatsApp</a>.</p>}
        </form>
      </div>
    </section>
  );
}
