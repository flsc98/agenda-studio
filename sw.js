/* Service worker do app (clientes e Carol).
   Sempre busca a versão mais nova na internet; o que ficou guardado só é usado sem internet.
   Firebase, fontes e outros sites não passam por aqui. */
const CACHE = "agenda-studio-v5", GUARDA = "avisos-aparelho"; // GUARDA: se este aparelho recebe avisos (avisos.js)

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== GUARDA) await caches.delete(k);
    await self.clients.claim();
  })());
});

const SEM_INTERNET = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Sem internet</title><body style="font:17px/1.5 system-ui,sans-serif;background:#fbf4ef;color:#4a3030;display:grid;place-items:center;min-height:90vh;margin:0;padding:20px;text-align:center">
<div><h2 style="color:#5b252b">Sem internet</h2><p>A agenda precisa de internet para mostrar os horários.</p>
<button onclick="location.reload()" style="font:inherit;font-weight:600;min-height:48px;padding:0 22px;border-radius:12px;border:0;background:#c53f58;color:#fff">Tentar de novo</button></div>`;

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Arquivo de agenda (.ics) montado aqui: o iPhone só oferece "Adicionar ao Calendário" para um arquivo com endereço.
  if (url.pathname.endsWith("/evento.ics")) {
    const txt = url.searchParams.get("c") || "";
    if (txt.startsWith("BEGIN:VCALENDAR")) {
      e.respondWith(new Response(txt, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'inline; filename="agendamento.ics"', "Cache-Control": "no-store" } }));
      return;
    }
  }
  const chave = url.origin + url.pathname; // guarda sem ?ag=… / ?v=…, para não acumular cópias
  const navegar = req.mode === "navigate";
  e.respondWith((async () => {
    try {
      let res = await fetch(navegar ? req : new Request(req, { cache: "no-cache" }));
      if (res.ok && res.type === "basic" && !res.redirected) {
        const copia = res.clone();
        caches.open(CACHE).then((c) => c.put(chave, copia)).catch(() => {});
      }
      return res;
    } catch (err) {
      const guardado = await caches.match(chave);
      if (guardado) return guardado;
      if (navegar) return new Response(SEM_INTERNET, { headers: { "Content-Type": "text/html; charset=utf-8" } });
      throw err;
    }
  })());
});

/* ---------- avisos (avisos.js) ---------- */
// Chegou do servidor, com o app aberto ou fechado. Só mostra se os avisos estiverem ligados neste aparelho.
self.addEventListener("push", (e) => e.waitUntil((async () => {
  let d; try { d = e.data.json().data; } catch (err) { return; }
  if (!d || !d.sid || !d.titulo) return;
  const g = await caches.match("/" + GUARDA, { cacheName: GUARDA }), meu = g && (await g.json()).sid;
  if (meu !== d.sid) return;
  await self.registration.showNotification(d.titulo, { body: d.corpo || "", tag: [d.sid, d.id, d.tipo].join(":"), icon: new URL("icones/admin-192.png", self.registration.scope).href, data: { sid: d.sid, id: d.id } });
})()));

// Toque no aviso: usa a janela do Gerenciamento que já está aberta ou abre uma.
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const { sid, id } = e.notification.data || {};
  if (!sid) return;
  e.waitUntil((async () => {
    const pasta = new URL("gestao/", self.registration.scope).pathname;
    const js = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const j = js.find((c) => new URL(c.url).pathname.startsWith(pasta));
    if (j) { j.postMessage({ abrirPedido: id || "" }); try { return await j.focus(); } catch (err) { /* o navegador não deixou: abre outra */ } }
    return self.clients.openWindow(pasta + "?pedido=" + encodeURIComponent(id || ""));
  })());
});
