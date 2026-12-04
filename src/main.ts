// Formulário de contato: envia pelo Web3Forms para o e-mail cadastrado e,
// se falhar, oferece o envio pelo WhatsApp (mesmo comportamento do site original).

// Medição de conversões (Google Ads): cliques no WhatsApp e formulário enviado.
function evento(nome: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  if (typeof w.gtag === "function") w.gtag("event", nome, params);
}

document.addEventListener("click", (e) => {
  const link = (e.target as Element | null)?.closest?.('a[href*="wa.me/"]');
  if (link) {
    evento("contact", { method: "whatsapp", page_path: location.pathname });
    // Google Ads: conversão "Contato pelo WhatsApp"
    evento("conversion", { send_to: "AW-18614119999/RksMCLars8UdEL_c86tF" });
  }
});

type Dados = { nome: string; tel: string; email: string; tipo: string; resumo: string };

function mensagemWhatsApp(d: Dados) {
  return `Olá, gostaria de falar com um especialista da Vértex com sigilo.\n\nNome: ${d.nome}\nRetorno: ${d.tel}\nE-mail: ${d.email}\nDemanda: ${d.tipo}\nResumo: ${d.resumo}`;
}

document.querySelectorAll<HTMLFormElement>("form[data-contato]").forEach((form) => {
  const botao = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const textoBotao = botao.textContent ?? "";
  const ok = form.querySelector<HTMLElement>("[data-ok]")!;
  const erro = form.querySelector<HTMLElement>("[data-erro]")!;
  const linkWa = form.querySelector<HTMLAnchorElement>("[data-erro-wa]")!;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const d: Dados = {
      nome: String(f.get("nome") ?? ""),
      tel: String(f.get("tel") ?? ""),
      email: String(f.get("email") ?? ""),
      tipo: String(f.get("tipo") ?? ""),
      resumo: String(f.get("resumo") ?? ""),
    };

    botao.disabled = true;
    botao.textContent = "Enviando...";
    ok.hidden = true;
    erro.hidden = true;

    let enviado = false;
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: form.dataset.key,
          subject: `Novo contato pelo site — ${d.tipo}`,
          from_name: "Site Vértex Investigações",
          replyto: d.email,
          Nome: d.nome,
          Telefone: d.tel,
          "E-mail": d.email,
          "Tipo de demanda": d.tipo,
          Resumo: d.resumo,
          "Página": location.pathname,
          botcheck: "",
        }),
      });
      const j = await r.json().catch(() => ({}));
      enviado = r.ok && j.success === true;
    } catch {
      enviado = false;
    }

    botao.disabled = false;
    botao.textContent = textoBotao;
    if (enviado) {
      evento("generate_lead", { method: "formulario", form_tipo: d.tipo });
      // Google Ads: conversão "Formulário enviado"
      evento("conversion", { send_to: "AW-18614119999/OYTuCIXJr8UdEL_c86tF" });
      ok.hidden = false;
      form.reset();
    } else {
      linkWa.href = `https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(mensagemWhatsApp(d))}`;
      erro.hidden = false;
    }
  });
});
