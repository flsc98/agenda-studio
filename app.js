/* Aplicativo instalável (PWA): registra o service worker e mostra o convite "Instalar o app".
   Android/computador (Chrome, Edge, Samsung): botão que abre a instalação do navegador.
   iPhone/iPad: explica o caminho Compartilhar → Adicionar à Tela de Início. */
(() => {
  const base = new URL("./", document.currentScript?.src || location.href); // pasta onde ficam app.js, sw.js e icones/
  if ("serviceWorker" in navigator) {
    addEventListener("load", () => navigator.serviceWorker.register(new URL("sw.js", base)).catch(() => {}));
  }

  const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  if (instalado) return;

  const admin = /\/gestao\//.test(location.pathname);
  const nome = admin ? "o Gerenciamento Studio Caroline Cardoso" : "o Agendamento Studio Caroline Cardoso";
  const CHAVE = "pwa-convite-fechado";
  const fechadoRecente = () => { try { return Date.now() - (+localStorage.getItem(CHAVE) || 0) < 7 * 864e5; } catch (e) { return false; } };
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

  let pedido = null, caixa = null;

  function fechar(lembrar) {
    if (lembrar) try { localStorage.setItem(CHAVE, String(Date.now())); } catch (e) {}
    caixa?.remove(); caixa = null;
  }

  function mostrar() {
    if (caixa || fechadoRecente()) return;
    caixa = document.createElement("div");
    caixa.setAttribute("role", "region");
    caixa.setAttribute("aria-label", "Instalar o app");
    caixa.style.cssText = "max-width:720px;margin:10px auto 0;padding:0 max(4vw,14px)";
    const texto = ios
      ? `Toque em <b>Compartilhar</b> <span aria-hidden="true">(□↑)</span> e depois em <b>Adicionar à Tela de Início</b>.`
      : `Abra a agenda direto da tela inicial, como um aplicativo.`;
    caixa.innerHTML = `<div style="display:flex;gap:12px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px">
      <img src="${new URL(`icones/${admin ? "admin" : "cliente"}-192.png`, base)}" alt="" width="44" height="44" style="border-radius:11px;flex:none">
      <div style="flex:1"><b style="color:var(--plum)">Instale ${nome}</b><div class="st" style="margin-top:2px">${texto}</div></div>
      ${ios ? "" : `<button type="button" class="btn" data-pwa="instalar" style="flex:none;min-height:42px;background:var(--acc);border-color:var(--acc);color:#fff">Instalar</button>`}
      <button type="button" data-pwa="fechar" aria-label="Agora não" style="flex:none;border:0;background:none;font-size:20px;color:var(--mut);min-width:40px;min-height:40px">✕</button>
    </div>`;
    caixa.addEventListener("click", async (ev) => {
      const b = ev.target.closest("[data-pwa]");
      if (!b) return;
      if (b.dataset.pwa === "fechar") return fechar(true);
      if (!pedido) return;
      pedido.prompt();
      const { outcome } = await pedido.userChoice.catch(() => ({}));
      pedido = null;
      fechar(outcome !== "accepted");
    });
    document.body.prepend(caixa);
  }

  addEventListener("beforeinstallprompt", (ev) => { ev.preventDefault(); pedido = ev; mostrar(); });
  addEventListener("appinstalled", () => fechar(false));
  if (ios) addEventListener("load", () => setTimeout(mostrar, 1500));
})();
