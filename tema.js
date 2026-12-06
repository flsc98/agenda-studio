/* Tema claro / escuro: botão ☀️/🌙 no canto de cima das páginas.
   Sem escolha salva, segue o celular (automático). A escolha fica guardada no aparelho (localStorage "tema").
   Carregado no <head> sem defer, para aplicar o tema antes de a página aparecer (sem piscar). */
(() => {
  const CHAVE = "tema", raiz = document.documentElement, mq = matchMedia("(prefers-color-scheme: dark)");
  const ler = () => { try { const t = localStorage.getItem(CHAVE); return t === "claro" || t === "escuro" ? t : ""; } catch (e) { return ""; } };
  const efetivo = () => ler() || (mq.matches ? "escuro" : "claro");
  let botao = null;

  /* Logo (<picture>) e cor da barra do celular usam "prefers-color-scheme", que segue só o celular:
     com tema escolhido, troca o media para "all" (usar) ou "not all" (não usar). */
  function ajustarMidia() {
    const t = ler();
    document.querySelectorAll('source[media*="prefers-color-scheme"], meta[name="theme-color"][media*="prefers-color-scheme"], source[data-media-orig], meta[data-media-orig]').forEach(el => {
      if (!el.dataset.mediaOrig) el.dataset.mediaOrig = el.getAttribute("media");
      const orig = el.dataset.mediaOrig, novo = !t ? orig : (t === "escuro") === /dark/.test(orig) ? "all" : "not all";
      if (el.getAttribute("media") !== novo) el.setAttribute("media", novo);
    });
  }
  function atualizarBotao() {
    if (!botao) return;
    const e = efetivo() === "escuro";
    botao.textContent = e ? "☀️" : "🌙";
    botao.setAttribute("aria-label", e ? "Mudar para o tema claro" : "Mudar para o tema escuro");
    botao.title = botao.getAttribute("aria-label");
  }
  function aplicar() {
    const t = ler();
    if (t) raiz.dataset.tema = t; else delete raiz.dataset.tema;
    ajustarMidia(); atualizarBotao();
  }

  aplicar();
  mq.addEventListener?.("change", aplicar);

  function montar() {
    const faixa = document.createElement("div");
    faixa.className = "tema-faixa";
    botao = document.createElement("button");
    botao.type = "button"; botao.className = "tema-btn";
    botao.addEventListener("click", () => {
      try { localStorage.setItem(CHAVE, efetivo() === "escuro" ? "claro" : "escuro"); } catch (e) {}
      aplicar();
    });
    faixa.appendChild(botao);
    const app = document.getElementById("app");
    if (app) app.before(faixa); else document.body.prepend(faixa);
    aplicar();
    // as páginas redesenham o conteúdo (logo novo a cada tela): reaplica nas imagens novas
    new MutationObserver(ajustarMidia).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", montar); else montar();
})();
