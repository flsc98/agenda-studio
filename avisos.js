/* AVISOS NO CELULAR DE QUEM ATENDE (Gerenciamento).
   1) mostrarAviso(): com o app aberto. Usa o service worker, porque o Android não aceita "new Notification".
   2) ligar/desligar/conferir: com o app fechado. O aparelho é registrado no Firebase Cloud Messaging e guardado pelo app em
      aparelhos/{registro}; quem envia é a função do servidor (fora deste repositório).
   Não conhece o banco: recebe { salvar(registro, dados), apagar(registro) } de quem chama.

   CHAVE_PUBLICA: chave pública do Web Push (Console do Firebase > Configurações do projeto > Cloud Messaging > Certificados push da Web).
   É pública por natureza. Vazia = a função ainda não está no ar, e nada sobre avisos com o app fechado aparece no site.
   Cada projeto do Firebase tem a sua. Ao trocar, suba o ?v= de avisos.js em gestao/index.html. */
const CHAVE_PUBLICA = "";
export const noAr = !!CHAVE_PUBLICA;

const SDK = "https://www.gstatic.com/firebasejs/13.5.1/"; // só é baixado por quem liga os avisos; não interfere no Firebase do resto do app
const GUARDA = "avisos-aparelho"; // mesmo nome em sw.js
const ls = window.loja || window.localStorage, sid = () => window.STUDIO?.sid || "";
const le = () => { try { return JSON.parse(ls.getItem(GUARDA) || "null"); } catch (e) { return null; } };
const limite = (p, seg) => Promise.race([p, new Promise((_, n) => setTimeout(() => n(new Error("sem resposta do servidor")), seg * 1000))]);
const permissao = () => window.Notification ? Notification.permission : "";

const IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (/macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const instalado = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
/** ligado | desligado | bloqueado | instalar (iPhone fora da tela inicial) | semsuporte */
export function estado() {
  if (IOS && !instalado()) return "instalar";
  if (!window.Notification || !("serviceWorker" in navigator) || !("PushManager" in window)) return "semsuporte";
  return permissao() === "denied" ? "bloqueado" : permissao() === "granted" && (!noAr || le()) ? "ligado" : "desligado";
}

/** Mostra um aviso agora (app aberto, mesmo em segundo plano). Com o aviso do servidor ligado, não repete. */
export async function mostrarAviso(tipo, id, { titulo, corpo }) {
  if (permissao() !== "granted" || (noAr && le())) return;
  const reg = await limite(navigator.serviceWorker.ready, 5);
  await reg.showNotification(titulo, { body: corpo, tag: [sid(), id, tipo].join(":"), icon: icone(), data: { sid: sid(), id } });
}
const icone = () => new URL("icones/admin-192.png", import.meta.url).href;

/* O service worker só mostra avisos do endereço anotado aqui: se o aparelho trocar de dono, o que era do outro não aparece. */
const anota = async () => (await caches.open(GUARDA)).put("/" + GUARDA, new Response(JSON.stringify({ sid: sid() })));
const anotado = async () => (await (await caches.match("/" + GUARDA, { cacheName: GUARDA }))?.json())?.sid;

let fb = null;
const firebase = () => fb = fb || (async () => {
  const [a, m, i] = await Promise.all(["app", "messaging", "installations"].map(x => import(`${SDK}firebase-${x}.js`)));
  const app = a.initializeApp(window.STUDIO.firebase, "avisos");
  return { m, i, msg: m.getMessaging(app), inst: i.getInstallations(app) };
})().catch(e => { fb = null; throw e; });
async function registra() {
  const { m, msg } = await limite(firebase(), 20), reg = await limite(navigator.serviceWorker.ready, 10);
  return limite(new Promise((ok, nao) => { m.onRegistered(msg, ok); m.register(msg, { vapidKey: CHAVE_PUBLICA, serviceWorkerRegistration: reg }).catch(nao); }), 25);
}
/** Cancela o registro deste aparelho no Firebase: o que for enviado para ele passa a ser recusado. Sem internet, tenta de novo depois. */
async function cancela() {
  ls.setItem(GUARDA + "-tirar", "1");
  const { m, i, msg, inst } = await limite(firebase(), 10);
  await limite(m.unregister(msg).catch(() => {}).then(() => i.deleteInstallations(inst)), 10);
  ls.removeItem(GUARDA + "-tirar");
}
const aparelho = () => { const u = navigator.userAgent; return (/iphone/i.test(u) ? "iPhone" : IOS ? "iPad" : /android/i.test(u) ? "Android" : /windows/i.test(u) ? "Windows" : /mac/i.test(u) ? "Mac" : "Outro") + (instalado() ? ", app instalado" : ", navegador"); };
async function guarda(banco, registro) {
  await limite(banco.salvar(registro, { nome: aparelho() }), 15);
  ls.setItem(GUARDA, JSON.stringify({ registro, em: Date.now() })); await anota();
}

/** Chamar direto do toque no botão: o navegador só pergunta se a pessoa deixa nessa hora. */
export async function ligar(banco) {
  if (await Notification.requestPermission() !== "granted") return false;
  if (!noAr) return true; // só com o app aberto: basta a permissão
  await guarda(banco, await registra());
  return true;
}
export async function desligar(banco) {
  const g = le(); ls.removeItem(GUARDA);
  await caches.delete(GUARDA).catch(() => {}); // daqui em diante o aparelho já não mostra nada
  if (!g) return;
  await Promise.allSettled([limite(banco.apagar(g.registro), 5), cancela()]);
}
/** Ao abrir o app. dono = quem entrou é dono deste endereço. Uma vez por dia confirma o registro, que o navegador pode trocar. */
export async function conferir(banco, dono) {
  if (!noAr) return;
  const g = le();
  if (ls.getItem(GUARDA + "-tirar") && !g) await cancela();
  if (!dono) return g ? desligar(banco) : undefined; // saiu da conta sem desligar
  if (!g) { const s = await anotado(); if (s && s !== sid()) { await caches.delete(GUARDA); await cancela(); } return; } // o aparelho era de outro endereço
  if (permissao() !== "granted") return desligar(banco); // a permissão foi tirada nas configurações do celular
  await anota();
  if (Date.now() - g.em < 864e5) return;
  const novo = await registra(); await guarda(banco, novo);
  if (novo !== g.registro) await limite(banco.apagar(g.registro), 5);
}
