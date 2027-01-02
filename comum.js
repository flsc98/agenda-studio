import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js?v=5.28";

export const configurado = !String(firebaseConfig.apiKey).includes("COLE_AQUI");
export const app = configurado ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;

/** Tamanho de cada bloco da agenda, em minutos. */
export const G = 30;

// Configuração padrão do studio (usada até a Carol salvar os Ajustes)
const ALONG = "Alongamento", GEL = "Esmaltação em gel", TRAD = "Esmaltação tradicional", ADIC = "Adicionais", RECON = "Reconstrução", MANUT = "Manutenção";
/** Manutenção (6.40): já inclui a remoção do que a cliente está usando. */
const MAN_AL = "Manutenção de Alongamento Soft Gel", MAN_GEL = "Manutenção de esmaltação em gel";
/** Acréscimo da manutenção quando o procedimento anterior foi feito em outro lugar (6.41). É um adicional com nome começando por "Manutenção". */
const MAN_FORA = "Manutenção de procedimento feito em outro lugar";
export const ehManutFora = a => !!a?.adicional && /^manuten/i.test(a.nome || "");
/** Reconstrução de unha (16/12/2026): avulsa R$25 ou adicional R$15, por unha (até 30 min cada). */
const REC = "Reconstrução de unha", REC_AD = "Reconstrução de unha (adicional)";
/** Filtros da página da cliente, na ordem em que aparecem (as categorias + Pacotes). */
export const FILTROS = [MANUT, ALONG, GEL, TRAD, RECON, ADIC]; // 16/12/2026: pacotes não são mais vendidos na página das clientes
export const ORIENTACOES_PADRAO = `📌 *Orientações importantes*
Para que seu atendimento seja tranquilo e a agenda funcione bem para todas:

🔁 *Cancelamento e troca de horário*
Se precisar cancelar, trocar o horário ou alterar o procedimento, pedimos que avise com pelo menos *48 horas de antecedência*. Esse prazo nos ajuda a reorganizar a agenda e, quando possível, oferecer o horário a outra cliente.

💸 *Valor da reserva*
Em caso de cancelamento com menos de 48 horas de antecedência ou não comparecimento, o valor pago para reservar o horário *não será devolvido*. Como nem sempre conseguimos preencher o horário em cima da hora, esse valor ajuda a cobrir parte do impacto da reserva.

✍🏻 *Troca de procedimento*
Alterações de procedimento também devem ser solicitadas com 48 horas de antecedência. Assim conseguimos avaliar o tempo necessário sem comprometer os atendimentos seguintes. Procedimentos que precisam de mais tempo dependem da disponibilidade da agenda.
Se a alteração for para um procedimento mais rápido e de menor valor, o valor do procedimento originalmente agendado poderá ser mantido, desde que você concorde. Se não houver acordo e você não quiser realizar o procedimento agendado, o horário será cancelado e o valor da reserva não será devolvido.

👤 *Sem acompanhantes*
Para proporcionar um atendimento personalizado e confortável, pedimos que venha sem acompanhantes.

⏱️ *Atrasos e saída antes do horário*
Temos tolerância de até *10 minutos* de atraso. Se o atraso passar de 10 minutos:
• o resultado do procedimento pode ser afetado, porque o tempo fica menor;
• o horário pode ser cancelado, e o sinal *não será devolvido* (ele cobre a reserva do seu horário).
Se você preferir fazer o procedimento mesmo com o tempo reduzido, fica ciente de que o resultado *pode não ser o esperado*.
O mesmo vale se você precisar *sair antes do fim* do horário reservado.

🚪 *Chegada*
Pedimos que chegue no máximo *5 minutos antes* do horário marcado, para que possamos preparar o espaço e manter a organização dos atendimentos.

💅🏻 *Esmaltação em gel*
Nos procedimentos com esmaltação em gel — incluindo Alongamento Soft Gel e Banho de Gel — explicaremos durante o atendimento os cuidados que ajudam a prolongar o resultado.

Agradecemos a compreensão e o carinho com o nosso trabalho. Estamos preparando tudo para receber você! 🥰💅🏻`;
/** Texto da versão anterior (até a 5.92): se a Carol nunca mudou, passa a usar o novo. */
const ORIENTACOES_V3 = `📌 *Orientações importantes*
Para que seu atendimento seja tranquilo e a agenda funcione bem para todas:

🔁 *Cancelamento e troca de horário*
Se precisar cancelar, trocar o horário ou alterar o procedimento, pedimos que avise com pelo menos *48 horas de antecedência*. Esse prazo nos ajuda a reorganizar a agenda e, quando possível, oferecer o horário a outra cliente.

💸 *Valor da reserva*
Em caso de cancelamento com menos de 48 horas de antecedência ou não comparecimento, o valor pago para reservar o horário *não será devolvido*. Como nem sempre conseguimos preencher o horário em cima da hora, esse valor ajuda a cobrir parte do impacto da reserva.

✍🏻 *Troca de procedimento*
Alterações de procedimento também devem ser solicitadas com 48 horas de antecedência. Assim conseguimos avaliar o tempo necessário sem comprometer os atendimentos seguintes. Procedimentos que precisam de mais tempo dependem da disponibilidade da agenda.
Se a alteração for para um procedimento mais rápido e de menor valor, o valor do procedimento originalmente agendado poderá ser mantido, desde que você concorde. Se não houver acordo e você não quiser realizar o procedimento agendado, o horário será cancelado e o valor da reserva não será devolvido.

👤 *Sem acompanhantes*
Para proporcionar um atendimento personalizado e confortável, pedimos que venha sem acompanhantes.

⏱️ *Atrasos*
Temos tolerância de até *10 minutos* de atraso. Atrasos maiores podem reduzir o tempo do seu procedimento e afetar os atendimentos seguintes. Para evitar prejuízo às próximas clientes, o atendimento poderá ser cancelado e o valor da reserva não será devolvido.

🚪 *Chegada*
Pedimos que chegue no máximo *5 minutos antes* do horário marcado, para que possamos preparar o espaço e manter a organização dos atendimentos.

💅🏻 *Esmaltação em gel*
Nos procedimentos com esmaltação em gel — incluindo Alongamento Soft Gel e Banho de Gel — explicaremos durante o atendimento os cuidados que ajudam a prolongar o resultado.

Agradecemos a compreensão e o carinho com o nosso trabalho. Estamos preparando tudo para receber você! 🥰💅🏻`;
/** Textos das versões anteriores: se a Carol nunca mudou, passa a usar o novo. */
const ORIENTACOES_V2 = `Para que seu atendimento seja tranquilo e a agenda funcione bem para todas, seguem algumas orientações:
• Se precisar cancelar, trocar o horário ou alterar o procedimento, pedimos que avise com pelo menos 48 horas de antecedência. Esse prazo nos ajuda a reorganizar a agenda e, quando possível, oferecer o horário a outra cliente.
• Em caso de cancelamento com menos de 48 horas de antecedência ou não comparecimento, o valor pago para reservar o horário não será devolvido. Como nem sempre conseguimos preencher o horário em cima da hora, esse valor ajuda a cobrir parte do impacto da reserva.
• Alterações de procedimento também devem ser solicitadas com 48 horas de antecedência. Assim conseguimos avaliar o tempo necessário sem comprometer os atendimentos seguintes. Procedimentos que precisam de mais tempo dependem da disponibilidade da agenda.
• Se a alteração for para um procedimento mais rápido e de menor valor, o valor do procedimento originalmente agendado poderá ser mantido, desde que você concorde. Se não houver acordo e você não quiser realizar o procedimento agendado, o horário será cancelado e o valor da reserva não será devolvido.
• Para proporcionar um atendimento personalizado e confortável, pedimos que venha sem acompanhantes.
• Temos tolerância de até 10 minutos de atraso. Atrasos maiores podem reduzir o tempo do seu procedimento e afetar os atendimentos seguintes. Para evitar prejuízo às próximas clientes, o atendimento poderá ser cancelado e o valor da reserva não será devolvido.
• Pedimos que chegue no máximo 5 minutos antes do horário marcado, para que possamos preparar o espaço e manter a organização dos atendimentos.
• Nos procedimentos com esmaltação em gel — incluindo Alongamento Soft Gel e Banho de Gel — explicaremos durante o atendimento os cuidados que ajudam a prolongar o resultado.
Agradecemos a compreensão e o carinho com o nosso trabalho. Estamos preparando tudo para receber você! 🥰💅🏻`;
/** Texto da versão anterior: se a Carol nunca mudou, passa a usar o novo. */
const ORIENTACOES_V1 = `• Se acontecer algum imprevisto, pedimos que avise com pelo menos 24 horas de antecedência.
• Em caso de cancelamento com menos de 24 horas de antecedência ou não comparecimento, o valor do agendamento não será reembolsado.
• Para proporcionar uma experiência personalizada, pedimos que venha sem acompanhantes.
• Temos tolerância de até 10 minutos de atraso. Atrasos superiores podem afetar o tempo do procedimento e levar ao cancelamento do atendimento, para não prejudicar as próximas clientes. Nesses casos, o valor do agendamento não será reembolsado.
• Pedimos que não chegue com muita antecedência: o ideal é chegar no máximo 5 minutos antes do horário marcado.
• Para procedimentos de esmaltação em gel — incluindo Alongamento Soft Gel e Banho de Gel — há cuidados recomendados para prolongar o resultado. As orientações serão explicadas durante o atendimento.
Agradecemos a compreensão e esperamos você! 💅🏻🤍`;
/** "O que inclui" padrão de cada procedimento/pacote (campo desc). */
/** Texto da manutenção até a 6.42: onde ele ainda está salvo, normalizaCfg mostra o novo (6.43). Se a Carol escrever outro em Ajustes, vale o dela. */
const DESC_MAN_AL_V1 = "Inclui remoção do alongamento anterior, cuticulagem, lixamento, preparação da unha, preparação e aplicação do Soft Gel, esmalte em gel e top coat.";
export const DESC_PADRAO = {
  [MAN_AL]: DESC_MAN_AL_V1 + " O valor é maior que o do alongamento porque é preciso remover o alongamento anterior, o que exige mais trabalho e tempo.",
  "Alongamento Soft Gel": "Inclui cuticulagem, lixamento, preparação da unha, preparação e aplicação do Soft Gel, esmalte em gel e top coat.",
  "Banho de gel": "Inclui cuticulagem, lixamento, preparação da unha, aplicação do gel construtor, lixamento, esmalte em gel e top coat.",
  "Esmaltação em gel com blindagem nas mãos": "Inclui cuticulagem, lixamento, preparação da unha, blindagem com duas camadas de gel base, esmalte em gel e top coat.",
  "Esmaltação em gel com blindagem nos pés": "Inclui cuticulagem, lixamento, preparação da unha, blindagem com duas camadas de gel base, esmalte em gel e top coat.",
  "Pé": "Inclui cuticulagem, lixamento, base, esmalte e top coat.",
  "Mão": "Inclui cuticulagem, lixamento, base, esmalte e top coat.",
  [REC]: "Valor por unha (até 30 min cada). Se for fazer junto com outro procedimento, escolha a reconstrução como adicional dentro dele: sai R$ 15,00 por unha.",
  [REC_AD]: "Valor por unha (até 30 min cada), junto com outro procedimento.",
  "Pacote 4 mãos e 2 pés": "Pacote com quatro procedimentos de mão e dois de pé (esmaltação tradicional).",
  "Pacote 2 mãos e 2 pés": "Pacote com dois procedimentos de mão e dois de pé (esmaltação tradicional)."
};
/** Preenche o "O que inclui" (desc) só onde está vazio, casando pelo nome. Devolve { servicos, pacotes } ou null se não muda.
 * O app da Carol grava uma vez (migr.descricoes: true), então um texto apagado por ela não volta. */
export function migrarDescricoes(c) {
  if (c?.migr?.descricoes) return null;
  const pre = l => Array.isArray(l) ? l.map(x => x && typeof x === "object" && !x.desc && DESC_PADRAO[x.nome] ? { ...x, desc: DESC_PADRAO[x.nome] } : x) : l;
  return { servicos: pre(c?.servicos), pacotes: pre(c?.pacotes) };
}
/** Adicionais que não podem ir na esmaltação tradicional (06/12/2026). */
const SEM_TRAD = ["Acabamento cromado", "Acabamento magnético"];
/** Tira o cromado e o magnético da esmaltação tradicional (semCat), uma vez. Devolve a lista nova ou null.
 * O app da Carol grava (migr.adicTrad: true), então se ela mudar em Ajustes depois, não volta. */
export function migrarAdicTrad(c) {
  if (c?.migr?.adicTrad || !Array.isArray(c?.servicos)) return null;
  return c.servicos.map(x => x && SEM_TRAD.includes(x.nome) && !(x.semCat || []).includes(TRAD) ? { ...x, semCat: [...(x.semCat || []), TRAD] } : x);
}
/** Inclui a reconstrução de unha (avulsa e adicional) nos procedimentos salvos, uma vez. Devolve a lista nova ou null.
 * O app da Carol grava (migr.reconst: true), então se ela apagar ou mudar em Ajustes depois, não volta. */
export function migrarReconstrucao(c) {
  if (c?.migr?.reconst || !Array.isArray(c?.servicos)) return null;
  let l = [...c.servicos];
  const pad = n => CFG_PADRAO.servicos.find(x => x.nome === n);
  if (!l.some(x => x?.nome === REC)) { let i = -1; l.forEach((x, k) => { if (x?.cat === TRAD) i = k; }); const ix = i >= 0 ? i + 1 : l.findIndex(x => x?.adicional); l.splice(ix >= 0 ? ix : l.length, 0, { ...pad(REC) }); }
  if (!l.some(x => x?.nome === REC_AD)) { const i = l.findIndex(x => /^Remoção/.test(x?.nome || "")); l.splice(i >= 0 ? i : l.length, 0, { ...pad(REC_AD) }); }
  return l;
}
/** 6.40, uma vez: inclui a manutenção de alongamento (a de esmaltação em gel saiu na 6.42) no começo da lista, tira as remoções dela (já estão incluídas)
 * e passa o Alongamento Soft Gel para R$ 130 (retorno R$ 125). Devolve { servicos, precosAntes } ou null.
 * precosAntes = valor antigo, para os atendimentos marcados antes da troca não mudarem de valor (ver cfgDe no app da Carol).
 * O app da Carol grava (migr.manut: true), então o que ela mudar em Ajustes depois não volta. */
export function migrarManutencao(c) {
  if (c?.migr?.manut || !Array.isArray(c?.servicos)) return null;
  const precosAntes = [...(Array.isArray(c.precosAntes) ? c.precosAntes : [])];
  const l = c.servicos.map(x => {
    if (x?.nome === "Alongamento Soft Gel" && +x.preco !== 130) {
      precosAntes.push({ nome: x.nome, preco: +x.preco || 0, precoRet: x.precoRet ?? null, ate: Date.now(), dia: hoje() });
      return { ...x, preco: 130, precoRet: 125, diasRet: 15 };
    }
    return x?.adicional && /^Remo/i.test(x.nome || "") && !(x.semCat || []).includes(MANUT) ? { ...x, semCat: [...(x.semCat || []), MANUT] } : x;
  });
  const novos = [[MAN_AL, "Alongamento Soft Gel"]].filter(([n]) => !l.some(x => x?.nome === n)).map(([n, base]) => {
    const p = CFG_PADRAO.servicos.find(x => x.nome === n), b = l.find(x => x?.nome === base); // mesma duração do procedimento normal
    return { ...p, ...(b ? { min: b.min, max: b.max } : {}) };
  });
  return { servicos: [...novos, ...l], precosAntes };
}
/** 6.41, uma vez: inclui o acréscimo da manutenção de procedimento feito em outro lugar (R$ 20). Devolve a lista nova ou null.
 * O app da Carol grava (migr.manutFora: true); depois o valor se muda em Ajustes, e apagar o adicional tira a pergunta. */
export function migrarManutFora(c) {
  if (c?.migr?.manutFora || !Array.isArray(c?.servicos)) return null;
  const l = [...c.servicos]; if (l.some(ehManutFora)) return l;
  const i = l.findIndex(x => x?.adicional && /^Remo/i.test(x.nome || "")); l.splice(i >= 0 ? i : l.length, 0, { ...CFG_PADRAO.servicos.find(ehManutFora) });
  return l;
}
/** Procedimentos que saíram da tabela: o valor continua valendo para quem já tinha marcado (só em precos(); não aparecem para escolher). */
const SAIRAM = [{ nome: MAN_GEL, preco: 80, precoRet: 75, diasRet: 15 }];
/** 6.42, uma vez: tira a manutenção de esmaltação em gel dos procedimentos salvos. Devolve a lista nova ou null.
 * O app da Carol grava (migr.semManutGel: true), então dá para incluir de novo em Ajustes. */
export const migrarSemManutGel = c => c?.migr?.semManutGel || !Array.isArray(c?.servicos) ? null : c.servicos.filter(x => x?.nome !== MAN_GEL);
export const CFG_PADRAO = {
  nome: "Studio Carol Cardoso",
  dias: [1, 2, 3, 4, 5, 6],
  ini: "09:00", fim: "18:00",
  almIni: "12:00", almFim: "13:00",
  // preco = valor normal; precoRet = valor de retorno se a cliente fez o MESMO procedimento há até diasRet dias
  // min/max = tempo estimado em minutos (a agenda reserva o máximo); adicional = só junto com outro procedimento
  servicos: [
    { cat: MANUT, nome: MAN_AL, preco: 140, precoRet: 135, diasRet: 15, min: 180, max: 210, desc: DESC_PADRAO[MAN_AL] },
    { cat: ALONG, nome: "Alongamento Soft Gel", preco: 130, precoRet: 125, diasRet: 15, min: 180, max: 210, desc: DESC_PADRAO["Alongamento Soft Gel"] },
    { cat: GEL, nome: "Banho de gel", preco: 90, precoRet: 85, diasRet: 15, min: 120, max: 150, desc: DESC_PADRAO["Banho de gel"] },
    { cat: GEL, nome: "Esmaltação em gel com blindagem nas mãos", preco: 80, precoRet: 75, diasRet: 15, min: 120, max: 150, desc: DESC_PADRAO["Esmaltação em gel com blindagem nas mãos"] },
    { cat: GEL, nome: "Esmaltação em gel com blindagem nos pés", preco: 80, precoRet: 75, diasRet: 15, min: 120, max: 150, desc: DESC_PADRAO["Esmaltação em gel com blindagem nos pés"] },
    { cat: TRAD, nome: "Pé", preco: 50, precoRet: 45, diasRet: 7, min: 60, max: 90, desc: DESC_PADRAO["Pé"] },
    { cat: TRAD, nome: "Mão", preco: 40, precoRet: 35, diasRet: 7, min: 60, max: 90, desc: DESC_PADRAO["Mão"] },
    { cat: RECON, nome: REC, preco: 25, min: 0, max: 30, porUnha: true, desc: DESC_PADRAO[REC] },
    { cat: ADIC, nome: "Desenhos simples, traços ou francesinha", preco: 10, min: 0, max: 15, adicional: true },
    { cat: ADIC, nome: "Acabamento cromado", preco: 10, min: 0, max: 15, adicional: true, semCat: [TRAD] },
    { cat: ADIC, nome: "Acabamento magnético", preco: 15, min: 0, max: 15, adicional: true, semCat: [TRAD] },
    { cat: ADIC, nome: REC_AD, preco: 15, min: 0, max: 30, adicional: true, porUnha: true, semCat: [RECON], desc: DESC_PADRAO[REC_AD] },
    { cat: ADIC, nome: MAN_FORA, preco: 20, min: 0, max: 0, adicional: true },
    { cat: ADIC, nome: "Remoção de alongamento feito por outra profissional", preco: 30, min: 30, max: 30, adicional: true, semCat: [MANUT] },
    { cat: ADIC, nome: "Remoção de alongamento feito no Studio", preco: 20, min: 30, max: 30, adicional: true, semCat: [MANUT] },
    { cat: ADIC, nome: "Remoção de esmaltação em gel", preco: 20, min: 30, max: 30, adicional: true, semCat: [MANUT] }
  ],
  // pacotes: pagos à vista; o saldo vale por "validade" dias a partir da aprovação do pagamento
  pacotes: [
    { nome: "Pacote 4 mãos e 2 pés", preco: 230, itens: { "Mão": 4, "Pé": 2 }, validade: 30, desc: DESC_PADRAO["Pacote 4 mãos e 2 pés"] },
    { nome: "Pacote 2 mãos e 2 pés", preco: 160, itens: { "Mão": 2, "Pé": 2 }, validade: 30, desc: DESC_PADRAO["Pacote 2 mãos e 2 pés"] }
  ],
  acrescimo: 20, // por atendimento em domingo ou feriado
  sinal: 25,
  holdMin: 30, // minutos para pagar o sinal
  whatsapp: "",
  endereco: "",
  orientacoes: ORIENTACOES_PADRAO,
  pixChave: "+5547920014431", pixNome: "Caroline Ronchi Cardoso", pixCidade: "Itajai",
  diasVisiveis: 15,
  encaixe: "estrito", // horários oferecidos às clientes: estrito | sobra | livre
  acrTol: 30, sobraAntes: 150, sobraDepois: 120, livreApos: "19:00", livreDias: 2, // livreDias: no modo "inteligente", qualquer horário quando faltam até X dias // livreApos: início a partir dessa hora = qualquer horário (sem regra de encaixe); "" desliga // modo "sobra": tempo livre mínimo que pode ficar antes e depois (ou zero), em minutos
  passarSemana: {}, passarMin: 30, // períodos que podem passar um pouco do fim ({"1": ["12:00"]} = fim dos períodos) e quanto
  // taxas do cartão (%) repassadas à cliente; null = não oferece. Padrão: InfinitePay, Link de Pagamento, plano 1 dia útil (print de 05/12/2026; o link não aceita débito)
  taxasCartao: { debito: null, credito: { 1: 4.2, 2: 6.09, 3: 7.01, 4: 7.91, 5: 8.8, 6: 9.67, 7: 12.59, 8: 13.42, 9: 14.25, 10: 15.06, 11: 15.87, 12: 16.66 } }
};
/** Garante campos novos em configurações salvas por versões antigas. */
const REM_GEL_V1 = "Remoção de esmaltação em gel feita por outra profissional", REM_GEL = "Remoção de esmaltação em gel";
/** Nome antigo de procedimento → nome atual (para reservas feitas antes da troca). */
const GEL_MAO_V1 = "Esmaltação em gel com blindagem", GEL_MAO = "Esmaltação em gel com blindagem nas mãos", GEL_PES = "Esmaltação em gel com blindagem nos pés";
const RENOMEADOS = { [REM_GEL_V1]: REM_GEL, [GEL_MAO_V1]: GEL_MAO, "Esmaltação em gel nos pés": GEL_PES };
export const nomeAtual = n => RENOMEADOS[n] || n;
/** O procedimento feito dá o valor de retorno para "nome"? O mesmo procedimento sempre; na manutenção vale também o procedimento normal
 * (alongamento → manutenção do alongamento; esmaltação em gel das mãos ou dos pés → manutenção da esmaltação em gel). */
export const contaRetorno = (nome, feito) => { const n = nomeAtual(nome), f = nomeAtual(feito);
  return f === n || (n === MAN_AL && f === "Alongamento Soft Gel") || (n === MAN_GEL && (f === GEL_MAO || f === GEL_PES)); };
/** Mudanças nos procedimentos salvos (06/12/2026): renomeia a remoção de gel e o gel das mãos e inclui o gel nos pés uma vez.
 * Devolve a lista nova ou null se não precisa mudar. O app da Carol grava (config/studio.servicos + migr.gelPes). */
export function migrarServicos(c) {
  if (!Array.isArray(c?.servicos)) return null;
  let l = c.servicos.map(x => RENOMEADOS[x.nome] ? { ...x, nome: RENOMEADOS[x.nome] } : x), mudou = l.some((x, i) => x.nome !== c.servicos[i].nome);
  if (!c.migr?.gelPes && !l.some(x => x.nome === GEL_PES)) {
    // mesmo procedimento das mãos (valor, tempo e retorno iguais), só que nos pés
    const i = l.findIndex(x => x.nome === GEL_MAO), novo = i >= 0 ? { ...l[i], nome: GEL_PES } : { cat: GEL, nome: GEL_PES, preco: 80, precoRet: 75, diasRet: 15, min: 120, max: 150 };
    l = i >= 0 ? [...l.slice(0, i + 1), novo, ...l.slice(i + 1)] : [...l, novo]; mudou = true;
  }
  return mudou || !c.migr?.gelPes ? l : null;
}
export function normalizaCfg(c) {
  const cfg = { ...CFG_PADRAO, ...c };
  if (!Array.isArray(cfg.servicos) || cfg.servicos.some(x => typeof x === "string" || !("cat" in x))) cfg.servicos = CFG_PADRAO.servicos;
  if (!Array.isArray(cfg.pacotes)) cfg.pacotes = CFG_PADRAO.pacotes;
  if (!c?.migr?.reconst) { const r = migrarReconstrucao({ servicos: cfg.servicos }); if (r) cfg.servicos = r; }
  if (!c?.migr?.adicTrad) { const t = migrarAdicTrad({ servicos: cfg.servicos }); if (t) cfg.servicos = t; }
  if (!c?.migr?.descricoes) { const d = migrarDescricoes(cfg); if (Array.isArray(d.servicos)) cfg.servicos = d.servicos; if (Array.isArray(d.pacotes)) cfg.pacotes = d.pacotes; }
  if (!c?.migr?.manut) { const m = migrarManutencao({ servicos: cfg.servicos, precosAntes: cfg.precosAntes }); if (m) Object.assign(cfg, m); }
  if (!c?.migr?.manutFora) { const f = migrarManutFora({ servicos: cfg.servicos }); if (f) cfg.servicos = f; }
  cfg.servicos = cfg.servicos.map(x => x.nome === MAN_AL && x.desc === DESC_MAN_AL_V1 ? { ...x, desc: DESC_PADRAO[MAN_AL] } : x);
  if (!c?.migr?.semManutGel) cfg.servicos = migrarSemManutGel({ servicos: cfg.servicos });
  if (!cfg.taxasCartao || typeof cfg.taxasCartao !== "object") cfg.taxasCartao = { debito: null, credito: {} };
  // categorias da versão anterior
  cfg.servicos = cfg.servicos.map(x => x.cat === "Remoções" ? { ...x, cat: ADIC } : x.cat === "Procedimentos em gel" ? { ...x, cat: /alongamento/i.test(x.nome) ? ALONG : GEL } : x);
  // 06/12/2026: "Remoção de esmaltação em gel feita por outra profissional" virou "Remoção de esmaltação em gel"
  // (cobrada sempre; só não cobra quando vai fazer gel de novo E o último gel foi feito no studio)
  cfg.servicos = cfg.servicos.map(x => RENOMEADOS[x.nome] ? { ...x, nome: RENOMEADOS[x.nome] } : x);
  if (!Array.isArray(cfg.acrHoras)) cfg.acrHoras = [];
  if (!ENCAIXES[cfg.encaixe]) cfg.encaixe = "estrito";
  if (!cfg.orientacoes || [ORIENTACOES_V1, ORIENTACOES_V2, ORIENTACOES_V3].some(t => String(cfg.orientacoes).trim() === t.trim())) cfg.orientacoes = ORIENTACOES_PADRAO;
  return cfg;
}
export const categorias = cfg => { const l = [...new Set(cfg.servicos.map(s => s.cat || "Outros"))]; return l.sort((a, b) => (FILTROS.indexOf(a) + 99) % 99 - (FILTROS.indexOf(b) + 99) % 99); };

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* ---------- formato dos dados lidos ----------
 * Datas, horas, códigos e números nunca têm estes sinais; os textos (nome, observações, procedimentos) não mudam aqui. */
const SINAIS = /[<>"'`&]/g;
const CAMPOS_FMT = new Set(["dia", "hora", "ini", "fim", "de", "ate", "desde", "st", "status", "cid", "ag", "cod", "pac", "pacote", "tr", "uid", "grupo", "horarioAnterior",
  "dur", "total", "valor", "preco", "normal", "acrescimo", "acrHora", "parte", "partes", "validadeDias", "itens", "saldo", "itensPac"]);
/** Devolve os dados de um documento com esses campos no formato certo (o que já está certo fica igual). */
export function limpaDados(v, fmt = false) {
  if (typeof v === "string") return fmt ? v.replace(SINAIS, "") : v;
  if (Array.isArray(v)) return v.map(x => limpaDados(x, fmt));
  if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype)
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, limpaDados(x, fmt || CAMPOS_FMT.has(k))]));
  return v;
}
/** Lê uma coleção: [[id, dados], …], sem documentos de id inválido. */
export function lerDocs(s, op) { const l = []; s.forEach(d => { if (d.id.search(SINAIS) < 0) l.push([d.id, limpaDados(d.data(op))]); }); return l; }
export const pad = n => String(n).padStart(2, "0");
export const chave = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
export const parse = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
export const hoje = () => chave(new Date());
export const somaDias = (k, n) => { const d = parse(k); d.setDate(d.getDate() + n); return chave(d); };
export const difDias = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
export const toM = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
export const fromM = m => pad(Math.floor(m / 60)) + ":" + pad(m % 60);
export const DS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export const DL = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
export const dm = k => { const d = parse(k); return pad(d.getDate()) + "/" + pad(d.getMonth() + 1); };
export const dma = k => dm(k) + "/" + k.slice(2, 4);
export const reais = v => "R$ " + Number(v || 0).toFixed(2).replace(".", ",");
export const soDigitos = s => String(s || "").replace(/\D/g, "");
/* ---------- telefones de outros países (6.45) ----------
 * Número de fora fica gravado como "+598 99123456" (código do país, espaço, número do país); o do Brasil continua "(47) 92001-4431". */
/** [código, país, quantidade de números sem o código (0 = varia), fala espanhol] */
export const PAISES = [["55", "Brasil", 0], ["49", "Alemanha", 0], ["54", "Argentina", 11, 1], ["61", "Austrália", 9], ["591", "Bolívia", 8, 1], ["56", "Chile", 9, 1], ["57", "Colômbia", 10, 1],
  ["506", "Costa Rica", 8, 1], ["53", "Cuba", 8, 1], ["593", "Equador", 9, 1], ["503", "El Salvador", 8, 1], ["34", "Espanha", 9, 1], ["1", "Estados Unidos, Canadá", 10], ["33", "França", 9], ["502", "Guatemala", 8, 1],
  ["504", "Honduras", 8, 1], ["353", "Irlanda", 9], ["39", "Itália", 0], ["81", "Japão", 0], ["52", "México", 10, 1], ["505", "Nicarágua", 8, 1], ["31", "Países Baixos", 9], ["507", "Panamá", 8, 1], ["595", "Paraguai", 9, 1],
  ["51", "Peru", 9, 1], ["351", "Portugal", 9], ["44", "Reino Unido", 10], ["41", "Suíça", 9], ["598", "Uruguai", 8, 1], ["58", "Venezuela", 10, 1]];
const paisDe = d => PAISES.find(p => d.startsWith(p[0]));
const DDDS = new Set("11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99".split(" "));
/** Celular ou fixo do Brasil que existe de verdade (DDD válido; com 11 números, o terceiro é 9). d = só números, sem o 55. */
const brOk = d => DDDS.has(d.slice(0, 2)) && (d.length === 10 || (d.length === 11 && d[2] === "9"));
/** Números (com o código do país) → "+598 99123456". Tira o zero da frente e arruma Argentina (9 do celular) e México (1 antigo). */
function fmtFora(d) {
  const p = paisDe(d); if (!p || p[0] === "55") return "+" + d;
  let n = d.slice(p[0].length); if (p[0] !== "39") n = n.replace(/^0+/, "");
  if (p[0] === "54") { const m = n.length === 12 && n.match(/^(\d{2,4}?)15(\d+)$/); if (m) n = m[1] + m[2]; if (n.length === 10) n = "9" + n; }
  if (p[0] === "52" && n.length === 11 && n[0] === "1") n = n.slice(1);
  return ("+" + p[0] + " " + n).trim();
}
/** Número de outro país? Devolve os números com o código do país, ou "". Vale com + ou 00 na frente, e também para os que foram gravados
 * no formato do Brasil por engano antes da 6.45 (ex.: "(59) 89912-3456" = Uruguai): só códigos que não são DDD, para não confundir. */
function foraDoBrasil(s) {
  const t = String(s || "").replace(/[^\d+]/g, ""), d = soDigitos(t);
  if (/^\+/.test(t)) return d && !d.startsWith("55") ? d : "";
  if (/^00[1-9]\d{8,}$/.test(t)) return d.startsWith("0055") ? "" : d.slice(2);
  return /^(50[2-7]\d{8}|569\d{8}|59[18]\d{8}|549\d{10}|59[35]\d{9}|57[36]\d{9}|58\d{10}|52\d{10})$/.test(d) ? d : "";
}
/** Número para o link do WhatsApp: só números, com o código do país. */
export const foneWa = s => { const f = fmtFone(s), d = soDigitos(f); return f[0] !== "+" && (d.length === 10 || d.length === 11) ? "55" + d : d; };
/** Separa um telefone em { ddi, num } para o campo com a lista de países (ddi "" = país fora da lista). */
export const partesFone = s => { const f = fmtFone(s); if (f[0] !== "+" || soDigitos(f).startsWith("55")) return { ddi: "55", num: f };
  const d = soDigitos(f), p = paisDe(d); return p ? { ddi: p[0], num: d.slice(p[0].length) } : { ddi: "", num: f }; };
/** País escolhido + o que foi digitado → telefone no formato que o app grava. */
export function juntaFone(ddi, txt) {
  const t = String(txt || "").trim(), d = soDigitos(t);
  if (!d) return "";
  if (ddi === "55" || /^\s*(\+|00[1-9])/.test(t.replace(/[^\d+]/g, ""))) return fmtFone(t);
  if (!ddi) return fmtFone("+" + d);
  return fmtFone("+" + ddi + (d.startsWith(ddi) && d.length > 10 ? d.slice(ddi.length) : d)); // digitou o código de novo: não repete
}
/** O que está errado no telefone ("" = certo). */
export function erroFone(s) {
  const f = fmtFone(s), d = soDigitos(f);
  if (f[0] !== "+") return brOk(d) ? "" : "Confira o WhatsApp: coloque o DDD e o número. Se o número é de outro país, escolha o país na lista.";
  const p = paisDe(d), n = p ? d.length - p[0].length : d.length;
  return (p && p[2] ? n === p[2] : d.length >= 9 && d.length <= 15) ? "" : `Confira o WhatsApp${p ? ` (${p[1]})` : ""}: o número parece incompleto ou com números a mais.`;
}
/** Telefone de um país que fala espanhol? */
export const foneEs = s => { const f = fmtFone(s); return f[0] === "+" && !!paisDe(soDigitos(f))?.[3]; };
const dicaFone = ddi => ddi === "55" ? "(11) 91234-5678" : ddi ? "número com código de área" : "+ código do país e número";
/** Campo de WhatsApp com a lista de países (páginas das clientes). Ler com lerFone(id); ajustaFone(id) arruma o que foi digitado. */
export const campoFone = (id, fone, extra = "") => { const p = partesFone(fone);
  return `<div style="display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:8px"><select id="${id}-pais" data-pais="${id}" aria-label="País do WhatsApp">${[...PAISES, ["", "Outro país"]].map(([c, n]) =>
    `<option value="${c}" ${c === p.ddi ? "selected" : ""}>${n}${c ? ` +${c}` : ""}</option>`).join("")}</select><input id="${id}" ${extra} inputmode="tel" autocomplete="tel" maxlength="30" placeholder="${dicaFone(p.ddi)}" value="${esc(p.num)}"></div>`; };
export const lerFone = id => juntaFone(document.getElementById(id + "-pais")?.value ?? "55", document.getElementById(id)?.value);
export function ajustaFone(id) {
  const i = document.getElementById(id), s = document.getElementById(id + "-pais"); if (!i || !s) return;
  if (soDigitos(i.value)) { const p = partesFone(lerFone(id)); s.value = p.ddi; i.value = p.num; }
  i.placeholder = dicaFone(s.value);
}
/** Telefone no formato (47) 92001-4431, aceitando +55, espaços, traços e o jeito que o WhatsApp copia; se não reconhecer, deixa como veio. */
export const fmtFone = s => { const fora = foraDoBrasil(s); if (fora) return fmtFora(fora);
  const d = soDigitos(s).replace(/^55(?=\d{10,11}$)/, "").replace(/^0(?=\d{10,11}$)/, "");
  return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : String(s || "").trim(); };
/** Identificador da cliente = telefone só com números (sem o 55). De outro país: com o código do país (e 00 na frente se puder
 * ser confundido com um número do Brasil, ex.: Peru +51 9… e Porto Alegre (51) 9…). */
export const idCliente = (fone, nome = "") => {
  const fora = fmtFone(fone); if (fora[0] === "+" && !soDigitos(fora).startsWith("55")) { const x = soDigitos(fora); if (x.length >= 9) return brOk(x) ? "00" + x : x; }
  const d = soDigitos(fone).replace(/^55(?=\d{10,11}$)/, "");
  return d.length >= 10 ? d : "sem-" + String(nome).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
};
export const idHorario = (dia, hora) => dia + "_" + hora;
export const ms = t => t ? (t.toMillis ? t.toMillis() : +t) : 0;

/* ---------- procedimentos ---------- */
export const tempo = m => m < 60 ? m + "min" : Math.floor(m / 60) + "h" + (m % 60 ? pad(m % 60) : "");
export const faixa = s => +s.min === +s.max ? tempo(+s.max) : !+s.min ? "até " + tempo(+s.max) : tempo(+s.min) + " a " + tempo(+s.max);
/** Soma preço e tempo dos procedimentos escolhidos (pelos nomes). */
export function resumo(cfg, nomes = []) {
  const l = nomes.map(n => cfg.servicos.find(s => s.nome === n)).filter(Boolean);
  const r = { itens: l, preco: 0, min: 0, max: 0, principais: l.filter(s => !s.adicional).length };
  l.forEach(s => { r.preco += +s.preco || 0; r.min += +s.min || 0; r.max += +s.max || 0; });
  r.max = Math.max(G, Math.ceil(r.max / G) * G);
  return r;
}
/* ---------- adicionais por procedimento ----------
 * A cliente (ou a Carol) escolhe em qual procedimento vai cada adicional (ex.: cromado na mão e no pé).
 * adics = { "Acabamento cromado": ["Esmaltação em gel", "Pé"] }. A lista final de servs repete o adicional
 * uma vez para cada procedimento, então preço e tempo já somam certo em resumo() e precos(). */
const ehAdic = (cfg, n) => !!(cfg.servicos || []).find(s => s.nome === n)?.adicional;
/** Adicionais que podem ir num procedimento (semCat = categorias onde aquele adicional não é oferecido). */
export const adicsPara = (cfg, nome) => { const p = (cfg.servicos || []).find(s => s.nome === nome), cat = p?.cat || "Outros";
  return (cfg.servicos || []).filter(a => a.adicional && !(a.semCat || []).includes(cat) && (!ehManutFora(a) || cat === MANUT)); };
/** Observação de um adicional dentro de um procedimento (aparece no botão). */
export const notaAdic = (cfg, adNome, procNome) => {
  const cat = (cfg.servicos || []).find(s => s.nome === procNome)?.cat;
  return adNome === REM_GEL && cat === GEL ? "só se o último gel foi feito em outro lugar" : "";
};
/** Procedimentos onde o adicional n vai (sem escolha: o primeiro procedimento principal). */
export function alvosAdic(cfg, nomes = [], adics = {}, n) {
  const princ = nomes.filter(x => !ehAdic(cfg, x)), l = (adics?.[n] || []).filter(p => princ.includes(p));
  return l.length ? [...new Set(l)] : princ.slice(0, 1);
}
/** nomes escolhidos (sem repetição) → { servs: lista final, adics: onde vai cada adicional }. */
export function servsComAdics(cfg, nomes = [], adics = {}, unhas = 1) {
  const u = [...new Set(nomes)], princ = u.filter(n => !ehAdic(cfg, n)), ad = {};
  // procedimentos cobrados por unha (porUnha) entram uma vez para cada unha: preço e tempo somam certo em resumo() e precos()
  const q = n => porUnha(cfg, n) ? qtdUnhas(unhas) : 1, rep = (x, k) => Array.from({ length: k }, () => x);
  const servs = princ.flatMap(n => rep(n, q(n)));
  const nPrinc = princ.length; // com um procedimento só, não precisa dizer onde vai
  u.filter(n => ehAdic(cfg, n)).forEach(n => { const a = alvosAdic(cfg, u, adics, n), k = q(n); if (a.length && nPrinc > 1) ad[n] = a.flatMap(p => rep(p, k)); (a.length ? a : [null]).forEach(() => servs.push(...rep(n, k))); });
  return { servs, adics: ad };
}
/** Procedimento cobrado por unha (ex.: reconstrução). */
export const porUnha = (cfg, n) => !!(cfg?.servicos || []).find(s => s.nome === n)?.porUnha;
export const qtdUnhas = n => Math.min(10, Math.max(1, Math.round(+n) || 1));
/** Quantas unhas foram marcadas num atendimento salvo (pelas repetições do procedimento por unha). */
export function unhasDe(cfg, servs = [], adics) {
  const n = (servs || []).find(x => porUnha(cfg, x)); if (!n) return 1;
  const c = servs.filter(x => x === n).length, t = new Set(adics?.[n] || []).size || 1;
  return qtdUnhas(c / t);
}
/** Valor para mostrar: "R$ 25,00" ou "R$ 25,00 por unha". */
export const precoTxt = s => reais(s?.preco) + (s?.porUnha ? " por unha" : "");
/** Nome para mostrar à cliente: procedimentos da esmaltação tradicional ganham "tradicional" ("Mão tradicional").
 * Só na tela/mensagens: o nome gravado (pacotes, retorno, "agendar de novo") continua "Mão"/"Pé". */
export const exib = (cfg, n) => { const s = (cfg?.servicos || []).find(x => x.nome === n); return s && /tradicional/i.test(s.cat || "") && !/tradicional/i.test(n) ? `${n} tradicional` : n; };
export const exibTexto = (cfg, servs = [], adics) => { const ad = {}; Object.entries(adics || {}).forEach(([k, v]) => ad[k] = (v || []).map(x => exib(cfg, x))); return servTexto(servs.map(x => exib(cfg, x)), ad); };
/** Nome de cada item da lista final (o adicional ganha "· procedimento"). */
export function rotulosItens(servs = [], adics) {
  const k = {};
  return servs.map(n => { const l = adics?.[n]; if (!l || !l.length) return n; const i = k[n] = (k[n] ?? -1) + 1; return l[i] ? `${n} · ${l[i]}` : n; });
}
/** Texto dos procedimentos: "Esmaltação em gel + Pé + Acabamento cromado (Esmaltação em gel e Pé)". */
export function servTexto(servs = [], adics) {
  const c = {}; servs.forEach(n => c[n] = (c[n] || 0) + 1);
  return [...new Set(servs)].map(n => { const t = [...new Set(adics?.[n] || [])], k = c[n] / Math.max(1, t.length);
    const q = k > 1 && Number.isInteger(k) ? (/unha/i.test(n) ? ` · ${k} unhas` : ` ×${k}`) : "";
    return `${n}${q}${t.length ? ` (${t.join(" e ")})` : ""}`; }).join(" + ");
}
/** Blocos de 30 min da agenda ocupados por um atendimento. Com horário quebrado (16:15) ocupa os blocos que ele toca (16:00, 16:30…). */
export const blocosDe = (hora, dur) => { const ini = Math.floor(toM(hora) / G) * G, fim = Math.max(ini + G, Math.ceil((toM(hora) + (+dur || G)) / G) * G);
  return Array.from({ length: (fim - ini) / G }, (_, i) => fromM(ini + i * G)); };

/* ---------- agenda ---------- */
/** Minutos para pagar o sinal. */
export const prazoMin = cfg => +cfg.holdMin || 30;
/** Pendente vencido = reserva que não informou pagamento dentro do prazo. ("pago" não vence: espera a Carol.) */
export function vencido(oc, cfg, agora = Date.now()) {
  if (!oc || oc.st !== "pendente" || !oc.criado) return false;
  return agora - ms(oc.criado) > prazoMin(cfg) * 60e3;
}
/** Milissegundos que faltam para o prazo do sinal acabar. */
export const restaMs = (criado, cfg, agora = Date.now()) => ms(criado) + prazoMin(cfg) * 60e3 - agora;
/* ---------- períodos de atendimento ----------
 * Um período é a string "HH:MM-HH:MM" (o Firestore não aceita lista dentro de lista).
 * cfg.semana = { "1": ["09:00-12:00", "14:00-18:00"], ... } → horário de cada dia da semana (0 = domingo)
 * dias/{dia}.periodos = [...] → horário só daquele dia (substitui o da semana)
 */
export const lePer = p => { const m = String(p).match(/^(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/); return m ? [m[1].padStart(5, "0"), m[2].padStart(5, "0")] : null; };
/** Arruma a lista: só períodos válidos, em ordem, sem sobreposição. */
export function limpaPer(l) {
  const v = (l || []).map(lePer).filter(x => x && toM(x[1]) > toM(x[0])).sort((a, b) => toM(a[0]) - toM(b[0])), out = [];
  v.forEach(([a, b]) => { const u = out[out.length - 1]; if (u && toM(a) <= toM(u[1])) { if (toM(b) > toM(u[1])) u[1] = b; } else out.push([a, b]); });
  return out.map(([a, b]) => a + "-" + b);
}
/** Períodos a partir do horário antigo (abre, fecha e pausa). */
export function perPadrao(ini, fim, almIni, almFim) {
  if (!ini || !fim) return [];
  const a = toM(ini), b = toM(fim), la = almIni ? toM(almIni) : 0, lb = almFim ? toM(almFim) : 0;
  if (lb > la && la > a && lb < b) return [ini + "-" + almIni, almFim + "-" + fim];
  return [ini + "-" + fim];
}
/** Horário da semana para o dia (0–6), mesmo que o dia não esteja marcado como aberto. */
export function perSemana(cfg, wd) {
  const s = cfg.semana && cfg.semana[wd];
  return Array.isArray(s) && s.length ? limpaPer(s) : perPadrao(cfg.ini, cfg.fim, cfg.almIni, cfg.almFim);
}
/** Períodos de atendimento de uma data. dd = dias/{dia} (fechado, periodos, ou ini/fim das versões antigas). */
export function periodosDia(cfg, dia, dd = {}) {
  if (dd.fechado) return [];
  if (Array.isArray(dd.periodos) && dd.periodos.length) return limpaPer(dd.periodos);
  if (dd.ini && dd.fim) return perPadrao(dd.ini, dd.fim, cfg.almIni, cfg.almFim);
  const wd = parse(dia).getDay();
  return (cfg.dias || []).includes(wd) ? perSemana(cfg, wd) : [];
}
/** Horário especial do dia (diferente da semana), ou null. */
/** Fins de período (em minutos) que podem passar um pouco do horário nesta data.
 *  Data com horário próprio: dias/{dia}.passar; senão, o da semana (config.passarSemana[dia da semana]). Guarda o horário de fim ("12:00"). */
export function finsPassar(cfg, dia, dd = {}) {
  const l = perEspecial(dd) ? dd.passar : (cfg.passarSemana || {})[parse(dia).getDay()];
  return new Set((Array.isArray(l) ? l : []).map(toM));
}
export const perEspecial = dd => Array.isArray(dd?.periodos) && dd.periodos.length ? limpaPer(dd.periodos) : dd?.ini && dd?.fim ? [dd.ini + "-" + dd.fim] : null;
/** "09:00–12:00 e 14:00–18:00" */
export const textoPer = l => { const t = (l || []).map(p => p.replace("-", "–")); return t.length > 1 ? t.slice(0, -1).join(", ") + " e " + t[t.length - 1] : t[0] || "fechado"; };
/** Blocos de atendimento do dia (só dentro dos períodos). */
export function grade(cfg, dia, dd = {}) {
  const out = [];
  periodosDia(cfg, dia, dd).forEach(p => { const [a, b] = lePer(p).map(toM);
    for (let t = Math.ceil(a / G) * G; t + G <= b; t += G) out.push(fromM(t)); });
  return [...new Set(out)];
}
/**
 * Estado de cada bloco do dia: [{t, st, ini, oc, passado, expediente}]
 * st: livre | pendente | pago (cliente informou) | agendado | bloqueado
 */
export function blocosDoDia(cfg, dia, dd = {}, ocupDia = {}, agora = new Date()) {
  const g = new Set(grade(cfg, dia, dd)), todos = new Set(g);
  Object.entries(ocupDia).forEach(([t, o]) => { if (!vencido(o, cfg, agora.getTime())) todos.add(t); });
  const ehHoje = dia === chave(agora), nm = agora.getHours() * 60 + agora.getMinutes(), passouDia = dia < chave(agora);
  return [...todos].sort((x, y) => toM(x) - toM(y)).map(t => {
    const o = ocupDia[t], ativo = o && !vencido(o, cfg, agora.getTime());
    return { t, st: ativo ? o.st : "livre", ini: ativo ? (o.ini || t) : null, oc: ativo ? o : null, expediente: g.has(t), passado: passouDia || (ehHoje && toM(t) < nm) };
  });
}
/** Modos de encaixe dos horários oferecidos às clientes. */
export const ENCAIXES = {
  inteligente: { nome: "Inteligente (recomendado)", txt: "Pode começar no meio de um espaço livre, desde que o tempo que sobra antes e depois seja zero ou caiba o procedimento mais curto. Quando faltam poucos dias, libera qualquer horário onde o atendimento caiba." },
  estrito: { nome: "Estrito", txt: "Só horários colados no começo ou no fim de um espaço livre. Não sobra pedaço de tempo sem uso." },
  sobra: { nome: "No meio do período, com sobra mínima", txt: "Pode começar no meio de um espaço livre, desde que o tempo que sobra antes e depois seja zero ou pelo menos o mínimo escolhido abaixo." },
  livre: { nome: "Qualquer horário", txt: "Qualquer início onde o atendimento caiba (pode sobrar pedaço que ninguém consegue usar)." }
};
/** Menor tempo reservado por um procedimento principal (não adicional), em minutos. */
export function menorProc(cfg) {
  const l = (cfg.servicos || []).filter(s => !s.adicional && +s.max > 0).map(s => Math.max(G, Math.ceil(+s.max / G) * G));
  return l.length ? Math.min(...l) : G;
}
/**
 * Horários de início possíveis para um atendimento com a duração dada.
 * modo: "livre" (qualquer início onde caiba) | "estrito" (colado numa ponta do espaço livre) | "sobra" (o que sobrar antes/depois é 0 ou cabe o procedimento mais curto)
 */
export function iniciosLivres(cfg, dia, dd, ocupDia, dur, agora = new Date(), modo = "livre", minDur = 0) {
  const d = Math.max(G, Math.ceil(dur / G) * G), out = new Set(), sobraA = +cfg.sobraAntes || menorProc(cfg), sobraD = +cfg.sobraDepois || menorProc(cfg),
    livreDe = /^\d\d:\d\d$/.test(cfg.livreApos || "") ? toM(cfg.livreApos) : -1;
  // modo inteligente: sobra = procedimento mais curto; perto do dia (até livreDias) vira qualquer horário
  const intel = modo === "inteligente", menor = menorProc(cfg), pertoDia = intel && difDias(chave(agora), dia) <= Math.max(0, +(cfg.livreDias ?? 2));
  if (pertoDia) modo = "livre";
  // "Pode passar um pouco do fim" (marcado em cada período): vale se o tempo MÍNIMO cabe no espaço livre que termina no fim
  // desse período e o que passa (até o tempo máximo) não bate em nenhum horário ocupado e fica dentro do limite (passarMin).
  const m = minDur > 0 ? Math.max(G, Math.ceil(minDur / G) * G) : d, passa = m < d ? Math.max(G, +cfg.passarMin || 30) : 0, fins = finsPassar(cfg, dia, dd || {});
  const ocupado = t => { const o = ocupDia?.[fromM(t)]; return !!(o && !vencido(o, cfg, agora.getTime())); };
  janelasLivres(cfg, dia, dd, ocupDia, agora).forEach(j => {
    const a = toM(j.de), b = toM(j.ate);
    // espaço pequeno (não cabem este atendimento + o procedimento mais curto): a sobra fica sem uso de qualquer jeito,
    // então no modo inteligente oferece os horários colados no começo ou no fim (como no estrito). Ex.: 07–09 livre e Mão de 1h30.
    const pequeno = b - a < d + menor;
    for (let t = a; t + d <= b; t += G) {
      const antes = t - a, depois = b - (t + d);
      if (modo === "inteligente" && pequeno) { if (antes && depois) continue; out.add(t); continue; }
      if (livreDe >= 0 && t >= livreDe) { out.add(t); continue; } // fim do dia: qualquer horário onde caiba
      if (modo === "estrito" && antes && depois) continue;
      if (modo === "sobra" && ((antes && antes < sobraA) || (depois && depois < sobraD))) continue;
      if (modo === "inteligente" && ((antes && antes < menor) || (depois && depois < menor))) continue;
      out.add(t);
    }
    if (passa && fins.has(b)) for (let t = a; t + m <= b; t += G) {
      const fim = t + d, antes = t - a;
      if (fim <= b || fim - b > passa || fim > 24 * 60) continue;
      let livre = true; for (let x = b; x < fim; x += G) if (ocupado(x)) { livre = false; break; }
      if (!livre) continue;
      if (!(livreDe >= 0 && t >= livreDe)) {
        if (modo === "sobra" && antes && antes < sobraA) continue; // termina colado no fim: só olha o que sobra antes
        if (modo === "inteligente" && antes && antes < menor) continue;
      }
      out.add(t);
    }
  });
  return [...out].sort((x, y) => x - y).map(fromM);
}
/** Períodos livres seguidos do dia: [{de, ate}] */
export function janelasLivres(cfg, dia, dd, ocupDia, agora = new Date()) {
  const out = [];
  blocosDoDia(cfg, dia, dd, ocupDia, agora).forEach(b => {
    if (b.st !== "livre" || !b.expediente || b.passado) return;
    const u = out[out.length - 1];
    if (u && u.ate === b.t) u.ate = fromM(toM(b.t) + G); else out.push({ de: b.t, ate: fromM(toM(b.t) + G) });
  });
  return out;
}

/* ---------- valores: retorno, acréscimo, feriados ---------- */
function pascoa(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mes = Math.floor((h + l - 7 * m + 114) / 31), dia = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(y, mes - 1, dia);
}
const FIXOS = { "01-01": "Confraternização Universal", "04-21": "Tiradentes", "05-01": "Dia do Trabalho", "09-07": "Independência", "10-12": "Nossa Senhora Aparecida", "11-02": "Finados", "11-15": "Proclamação da República", "11-20": "Consciência Negra", "12-25": "Natal" };
/** Nome do feriado nacional, ou null. */
export function feriadoNacional(k) {
  if (FIXOS[k.slice(5)]) return FIXOS[k.slice(5)];
  const p = pascoa(+k.slice(0, 4)); p.setDate(p.getDate() - 2);
  return chave(p) === k ? "Sexta-feira Santa" : null;
}
/** "Domingo", nome do feriado, ou null. dd.feriado marca feriado local (true ou nome). */
export function diaEspecial(k, dd = {}) {
  if (dd.feriado) return dd.feriado === true ? "Feriado" : dd.feriado;
  if (parse(k).getDay() === 0) return "Domingo";
  return feriadoNacional(k);
}
export const acrescimoDia = (cfg, k, dd) => diaEspecial(k, dd) ? +cfg.acrescimo || 0 : 0;
/** Valor a mais pelo horário de início (Ajustes → "Valor a mais por horário"): cfg.acrHoras = [{ de, ate, valor }]. */
export const faixaHora = (cfg, hora) => /^\d\d:\d\d$/.test(hora || "") ? (cfg.acrHoras || []).find(f => f && +f.valor > 0 && toM(hora) >= toM(f.de) && toM(hora) < toM(f.ate)) || null : null;
export const acrescimoHora = (cfg, hora) => +faixaHora(cfg, hora)?.valor || 0;
/** Valor a mais por horário de um ATENDIMENTO: confere o início de cada procedimento principal, um depois do outro
 * (pelo tempo máximo). Ex.: Mão + Pé às 19:00 → o Pé começa às 20:30; se 20:30 cai numa faixa, cobra.
 * Vale uma vez por atendimento (a faixa de maior valor). Devolve a faixa + { inicio, proc, depois } ou null. */
export function faixaAtend(cfg, hora, nomes = [], dur = 0) {
  // Regra (07/12/2026): cobra se o atendimento COMEÇA dentro da faixa, ou se começa antes e o fim (pelo tempo máximo)
  // passa do início da faixa mais que a tolerância (cfg.acrTol, padrão 30 min). Ex.: faixa 21h, gel de 2h30 às 19:00 vai até
  // 21:30 → não cobra; às 19:05 vai até 21:35 → cobra. Uma vez por atendimento (a faixa de maior valor).
  if (!/^\d\d:\d\d$/.test(hora || "")) return null;
  const ini = toM(hora), d = +dur > 0 ? +dur : resumo(cfg, (nomes || []).map(nomeAtual)).max, fim = ini + d, tol = Math.max(0, +(cfg.acrTol ?? 30));
  let melhor = null;
  (cfg.acrHoras || []).forEach(f => { if (!f || !(+f.valor > 0) || !/^\d\d:\d\d$/.test(f.de || "")) return; const a = toM(f.de), z = toM(f.ate || "24:00");
    const dentro = ini >= a && ini < z, passa = ini < a && fim > a + tol;
    if ((dentro || passa) && (!melhor || +f.valor > +melhor.valor)) melhor = { ...f, inicio: hora, fim: fromM(Math.min(fim, 1440)), depois: !dentro, tol }; });
  return melhor;
}
export const acrescimoAtend = (cfg, hora, nomes, dur) => +faixaAtend(cfg, hora, nomes, dur)?.valor || 0;

/**
 * Preço de cada procedimento da reserva, aplicando o valor de retorno quando a cliente
 * teve o MESMO procedimento confirmado há até diasRet dias. Itens do pacote saem por R$0.
 * historico = reservas da cliente.  pac = { "Mão": 1 } itens pagos pelo pacote.
 */
export function precos(cfg, servs, dia, historico = [], ignorarId = null, pac = {}) {
  const usados = { ...pac };
  const itens = servs.map(nome => {
    const s = cfg.servicos.find(x => x.nome === nomeAtual(nome)) || SAIRAM.find(x => x.nome === nome) || { nome, preco: 0, desconhecido: true };
    if (usados[nome] > 0) { usados[nome]--; return { nome, preco: 0, pacote: true }; }
    if (s.precoRet != null && s.precoRet !== "" && s.diasRet) {
      const ant = historico.filter(r => r.id !== ignorarId && r.status === "confirmado" && r.dia < dia && (r.servs || []).some(x => contaRetorno(nome, x)) && difDias(r.dia, dia) <= s.diasRet)
        .sort((a, b) => b.dia.localeCompare(a.dia))[0];
      if (ant) return { nome, preco: +s.precoRet, normal: +s.preco, retorno: ant.dia };
    }
    return { nome, preco: +s.preco, ...(s.desconhecido ? { desconhecido: true } : {}) };
  });
  return { itens, soma: itens.reduce((t, i) => t + i.preco, 0), economia: itens.reduce((t, i) => t + (i.normal ? i.normal - i.preco : 0), 0) };
}
/** Data AAAAMMDDTHHMMSS para links do Google Agenda. */
const gcal = (dia, hhmm) => dia.replace(/-/g, "") + "T" + hhmm.replace(":", "") + "00";
export function linkAgenda({ titulo, dia, ini, fim, detalhes = "", local = "" }) {
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(titulo) + "&dates=" + gcal(dia, ini) + "/" + gcal(dia, fim) +
    "&ctz=America/Sao_Paulo&details=" + encodeURIComponent(detalhes) + (local ? "&location=" + encodeURIComponent(local) : "");
}
/**
 * Arquivo de agenda (.ics) como link: abre no iPhone (Calendário), Outlook, Samsung e outras agendas.
 * Horário de Brasília (UTC−3, sem horário de verão). alarme = minutos antes para avisar.
 */
export function linkIcs({ titulo, dia, ini, fim, detalhes = "", local = "", alarme = 0 }) {
  const utc = hm => { const [y, m, d] = dia.split("-").map(Number), [h, mi] = hm.split(":").map(Number), t = new Date(Date.UTC(y, m - 1, d, h + 3, mi));
    return t.toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z"; };
  const tx = v => String(v).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  const dobra = l => { const c = Array.from(l), out = []; for (let i = 0; i < c.length; i += 60) out.push((i ? " " : "") + c.slice(i, i + 60).join("")); return out.join("\r\n"); };
  const linhas = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Agenda do Studio//PT-BR", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
    "UID:" + utc(ini) + "-" + Math.random().toString(36).slice(2, 10) + "@agenda-studio", "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z",
    "DTSTART:" + utc(ini), "DTEND:" + utc(fim), "SUMMARY:" + tx(titulo), "DESCRIPTION:" + tx(detalhes), ...(local ? ["LOCATION:" + tx(local)] : []),
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + tx(titulo), "TRIGGER:-PT" + Math.max(0, +alarme || 0) + "M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"];
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(linhas.map(dobra).join("\r\n"));
}
/* iPhone/iPad: o Safari ignora link "download" de arquivo de agenda (nada acontece). Lá o arquivo é aberto direto
 * (o iPhone mostra "Adicionar ao Calendário"). No app instalado na tela de início o iPhone pode não abrir: mostra o que fazer. */
const ehIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
if (typeof document !== "undefined") document.addEventListener("click", ev => {
  const a = ev.target.closest?.('a[href^="data:text/calendar"]'); if (!a || !ehIOS()) return;
  ev.preventDefault();
  const txt = decodeURIComponent(a.getAttribute("href").split(",").slice(1).join(","));
  const instalado = navigator.standalone || matchMedia("(display-mode: standalone)").matches;
  // O iPhone só oferece "Adicionar ao Calendário" para um arquivo .ics de verdade (com endereço). O sw.js monta esse
  // arquivo em /evento.ics?c=… sem precisar de servidor. Fica na mesma janela (no app instalado, abrir o Safari
  // separado perde o sw.js e a página fica carregando). Sem o sw.js ativo, tenta o jeito antigo.
  let url;
  if (navigator.serviceWorker?.controller) url = new URL("evento.ics", import.meta.url).href + "?c=" + encodeURIComponent(txt);
  else { url = URL.createObjectURL(new Blob([txt], { type: "text/calendar;charset=utf-8" })); setTimeout(() => URL.revokeObjectURL(url), 60000); }
  location.href = url;
  setTimeout(() => {
    if (document.hidden || document.getElementById("ics-ajuda")) return;
    const d = document.createElement("div"); d.id = "ics-ajuda"; d.setAttribute("role", "alert");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:16px;z-index:99;background:var(--card,#fff);color:var(--ink,#222);border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;box-shadow:0 6px 24px rgb(0 0 0/.2);font-size:14px";
    d.innerHTML = `<b>O calendário não abriu?</b><br>${instalado ? "Feche o app, abra o site no <b>Safari</b> e toque de novo, ou use o botão <b>Google Agenda</b>." : "Use o botão <b>Google Agenda</b>, ou confira se o Safari pediu para \"Adicionar\" o evento."}<div style="text-align:right;margin-top:6px"><button type="button" style="border:0;background:none;color:inherit;font-weight:700;font-size:14px;padding:6px" onclick="this.closest('#ics-ajuda').remove()">Fechar</button></div>`;
    document.body.appendChild(d); setTimeout(() => d.remove(), 15000);
  }, 2500);
});
/** Texto com *negrito* do WhatsApp → HTML (para mostrar as orientações nas páginas). */
export const negrito = t => esc(t).replace(/\*([^*\n]+)\*/g, "<b>$1</b>");
/** Link do WhatsApp (api.whatsapp.com: o wa.me estraga os emojis no WhatsApp do computador). */
export const linkWa = (fone, texto) => "https://api.whatsapp.com/send?phone=" + foneWa(fone) + (texto ? "&text=" + encodeURIComponent(texto) : "");
/** Código secreto para o link do pacote. */
export const codigo = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => "abcdefghjkmnpqrstuvwxyz23456789"[b % 31]).join("");

/* ---------- Pix "copia e cola" (BR Code estático com valor) ---------- */
const semAcento = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 .@+\-]/g, "").toUpperCase();
const campo = (id, v) => id + pad(v.length) + v;
function crc16(s) {
  let c = 0xFFFF;
  for (let i = 0; i < s.length; i++) {
    c ^= s.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) c = c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1;
    c &= 0xFFFF;
  }
  return c.toString(16).toUpperCase().padStart(4, "0");
}
/** Deixa a chave Pix no formato que os bancos aceitam no copia e cola. */
export function chavePix(k) {
  const s = String(k || "").trim(), dig = s.replace(/\D/g, "");
  if (!s) return "";
  if (s.includes("@")) return s.toLowerCase();                                                // e-mail
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)) return s.toLowerCase(); // aleatória
  if (s.startsWith("+")) return "+" + dig;                                                    // celular já com +55
  if (/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(s) || /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(s)) return dig; // CPF/CNPJ com pontos
  if (/[()]/.test(s) || /^\d{2}\s9\d{4}-?\d{4}$/.test(s) || /^\d{2}\s?9\d{4}-\d{4}$/.test(s)) return "+55" + dig;              // celular digitado como (11) 91234-5678
  if (/^55\d{10,11}$/.test(dig) && dig.length === 13) return "+" + dig;                      // 5511912345678
  return /^[\d.\-\/\s]+$/.test(s) ? dig : s;                                                  // CPF/CNPJ só números
}
export function pixCopiaCola({ chave: k, nome, cidade, valor, txid = "***" }) {
  const conta = campo("00", "br.gov.bcb.pix") + campo("01", chavePix(k));
  const tx = String(txid).replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***";
  const p = campo("00", "01") + campo("26", conta) + campo("52", "0000") + campo("53", "986") +
    campo("54", Number(valor).toFixed(2)) + campo("58", "BR") +
    campo("59", semAcento(nome).slice(0, 25) || "STUDIO") + campo("60", semAcento(cidade).slice(0, 15) || "BRASIL") +
    campo("62", campo("05", tx)) + "6304";
  return p + crc16(p);
}

/* ---------- cartão com taxa repassada ---------- */
/** Valor a cobrar no cartão para o studio receber "valor" cheio depois da taxa: valor ÷ (1 − taxa). */
export const comTaxa = (valor, taxa) => Math.ceil(+valor / (1 - +taxa / 100) * 100 - 1e-6) / 100;
const taxaOk = t => t !== null && t !== "" && t !== undefined && !isNaN(+t) && +t >= 0 && +t < 50;
/** Opções de cartão configuradas em Ajustes, com o valor a cobrar de cada uma. */
export function opcoesCartao(cfg, valor) {
  const t = cfg.taxasCartao || {}, cr = t.credito || {}, l = [];
  if (taxaOk(t.debito)) l.push({ id: "debito", nome: "Débito", parcelas: 1, taxa: +t.debito, total: comTaxa(valor, t.debito) });
  for (let n = 1; n <= 12; n++) if (taxaOk(cr[n])) { const total = comTaxa(valor, cr[n]);
    l.push({ id: "c" + n, nome: n === 1 ? "Crédito à vista" : `Crédito ${n}x`, parcelas: n, taxa: +cr[n], total, parcela: Math.ceil(total / n * 100 - 1e-6) / 100 }); }
  return l;
}
