/* O que dispara um aviso no celular de quem atende e o que aparece escrito nele. Sem Firebase e sem tela: o site e a função do
   servidor (functions/aviso-texto.js, cópia idêntica) usam este mesmo arquivo. Mudou aqui, copie para lá e publique a função de novo.
   O aviso aparece na tela bloqueada: nunca leva telefone, valor, ficha nem observação. */

/** Áreas em que o nome da pessoa e o serviço podem aparecer. */
const MOSTRA_TUDO = new Set(["unhas", "cilios", "sobrancelha", "cabelo", "barbearia", "maquiagem", "aulas", "consultoria", "fotografia", "pet"]);
/** Áreas em que só o nome aparece. Saúde, área escrita pela pessoa e área nova ficam de fora: o aviso mostra só dia e hora. */
const SO_NOME = new Set(["estetica", "depilacao", "tatuagem"]);

const TITULOS = {
  pedido: "Novo pedido de agendamento", pago: "Cliente informou pagamento", troca: "Pedido de troca de horário",
  pacote: "Novo pedido de pacote", pacpago: "Pagamento de pacote informado"
};
const DS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
/** Texto digitado por quem agenda: uma linha só, sem caracteres de controle, curto. */
const curto = (t, n) => { const s = [...String(t ?? "").replace(/[\p{C}\s]+/gu, " ").trim()]; return s.length > n ? s.slice(0, n - 1).join("").trim() + "…" : s.join(""); };
function quando(dia, hora) {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(dia || ""); if (!m) return "";
  return `${DS[new Date(Date.UTC(+m[1], m[2] - 1, +m[3])).getUTCDay()]}, ${m[3]}/${m[2]}${/^\d\d:\d\d$/.test(hora || "") ? " às " + hora : ""}`;
}
/** tipo: pedido | pago | troca | pacote | pacpago. d: documento do pedido. nicho: área de atendimento (cfg.nicho). */
export function textoAviso(tipo, d, nicho) {
  const tudo = MOSTRA_TUDO.has(nicho), pac = tipo === "pacote" || tipo === "pacpago";
  const q = pac ? "" : quando(d.dia, d.hora);
  const corpo = [tudo || SO_NOME.has(nicho) ? curto(d.nome, 40) : "", tudo ? curto(pac ? d.tipo : d.serv, 60) : "", q && tipo === "troca" ? "para " + q : q].filter(Boolean).join(" · ");
  return { titulo: TITULOS[tipo], corpo: corpo || "Toque para ver no app." };
}

const ms = t => t?.toMillis?.() ?? 0, RECENTE = 15 * 60e3;
/** Diz se a gravação merece aviso. antes/depois: documento antes e depois (null = não existia). Devolve o tipo ou "".
 *  Só o que chega pela página de agendamento: o que o próprio dono marca já nasce confirmado, e cópia antiga não é recente. */
export function tipoDoAviso(colecao, antes, depois, sinal, agora = Date.now()) {
  if (!depois) return "";
  const novo = t => Math.abs(agora - ms(t)) < RECENTE, pagou = !!antes && !antes.pago && depois.pago === true && novo(depois.pagoEm);
  if (colecao === "reservas") {
    if (depois.status !== "pendente" || +depois.parte > 1) return ""; // pedido dividido em vários horários: um aviso só
    if (!antes) return novo(depois.criado) ? "pedido" : "";
    return pagou && +sinal > 0 ? "pago" : ""; // sem sinal, o pedido é marcado como pago sozinho logo depois de criado
  }
  if (colecao === "pacotes") {
    if (depois.status !== "aguardando") return "";
    return !antes ? (novo(depois.criado) ? "pacote" : "") : pagou ? "pacpago" : "";
  }
  if (colecao === "trocas") return depois.status === "pendente" && novo(depois.criado) && (!antes || antes.status !== "pendente") ? "troca" : "";
  return "";
}
