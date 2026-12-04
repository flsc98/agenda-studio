# Continuar o projeto em outro chat

## Onde paramos (04/12/2026, versão 5.3)
App de agendamento do studio de unhas da Carol: site estático no GitHub Pages + Firebase (Firestore + Auth e-mail/senha), plano gratuito.

## Arquivos
- `index.html`: página das clientes. Escolhe um ou mais procedimentos → dia/horário (só inícios onde o atendimento inteiro cabe) → nome/WhatsApp → reserva pendente → Pix copia e cola + QR do sinal (R$25) → comprovante pelo WhatsApp.
- `admin.html`: app da Carol (login). Abas: Agenda (blocos de 30 min agrupados, agendar, bloquear período, horário especial do dia, fechar dia), Pedidos (sinal pendente → "Sinal recebido"), Clientes (cadastro + histórico + estatísticas), Enviar (períodos livres + valores para o WhatsApp), Ajustes.
- `comum.js`: Firebase, datas, grade de horários (`grade`, `blocosDoDia`, `iniciosLivres`, `janelasLivres`), `resumo` dos procedimentos, `desconto` de retorno, gerador de Pix (CRC conferido com o exemplo do Banco Central) e `chavePix` (corrige chave digitada com formatação: celular vira +55…, CPF/CNPJ só números, e-mail e aleatória em minúsculas).
- `firestore.rules`: regras de segurança (trocar o e-mail da Carol). `estilo.css`, `firebase-config.js`, `LEIAME.md` (passo a passo).

## Modelo de dados (Firestore)
- `config/studio`: nome, dias, semana {"0".."6": ["09:00-12:00","14:00-18:00"]} (períodos de cada dia da semana; ini/fim/almIni/almFim só como reserva para configs antigas), servicos[{cat, nome, preco, precoRet, diasRet, min, max, adicional}], pacotes[{nome, preco, itens{Mão:4,Pé:2}, validade}], acrescimo, orientacoes, sinal, holdMin (int, minutos), endereco, pix*, whatsapp, diasVisiveis
- `dias/{AAAA-MM-DD}`: fechado, periodos ["HH:MM-HH:MM", ...] (horário só dessa data; ini/fim antigos ainda são lidos), feriado. Lógica em `comum.js`: `periodosDia`, `perSemana`, `limpaPer`, `grade`.
- `pacotes/{código secreto}`: nome, fone, cid, tipo, itens, saldo, valor, validadeDias, status (aguardando|ativo|recusado), pago, validade, ativadoEm, estorno. A cliente lê o próprio pacote pelo link ?pacote=código.
- `ocupados/{dia_HH:MM}`: um doc por bloco de 30 min → dia, hora, ini (início do atendimento), st (pendente|pago|agendado|bloqueado), criado. É público, sem nomes. A cliente só cria bloco novo, pega bloco pendente vencido ou muda pendente→pago ("Já paguei") dentro do prazo.
- `reservas/{auto}`: dia, hora, nome, fone, cid, servs[], serv, dur, total, status (pendente|confirmado|recusado|cancelado|faltou), pago/pagoEm (cliente tocou "Já paguei"), estorno (pendente|feito), sinalPago, lembrete, obs, criado. Só a Carol lê; a cliente só pode marcar pago.
- `clientes/{cid}`: cid = telefone só com números (sem 55). nome, fone, aniver, obs.

## Regras de negócio
- Catálogo completo em categorias Alongamento, Esmaltação em gel, Esmaltação tradicional e Adicionais (as remoções entram em Adicionais), com filtro na página da cliente (Todos, Alongamento, Esmaltação em gel, Esmaltação tradicional, Pacotes, Adicionais) e com valor de retorno por procedimento: o mesmo procedimento em até 15 dias (gel) ou 7 dias (tradicional). Adicionais só junto com um principal.
- +R$20 por atendimento em domingo ou feriado (nacionais automáticos; locais marcados no dia).
- Fluxo normal: sacolinha → horário → 30 min para pagar o sinal de R$25 → "Já paguei" → a Carol aprova ou recusa (recusa com pagamento gera "Estorno a fazer").
- Pacotes (4 mãos + 2 pés R$230; 2 mãos + 2 pés R$160): Pix do valor total → a Carol aprova → ativo por 30 dias → a cliente agenda pelo saldo via link (sem sinal) → a aprovação desconta o saldo.
- Ao aprovar: botão da mensagem de agendamento (WhatsApp, com orientações e link da agenda) + botão de lembrete no Google Agenda da Carol (véspera, 10h).
- Aba Faturamento do mês.
- Fase 2 (futuro): Mercado Pago + API oficial do WhatsApp, com um servidor pequeno.
- Pix já no código (`CFG_PADRAO`): chave +5547920014431 (celular), Caroline Ronchi Cardoso, Itajai. Gravado em config/studio no primeiro login da Carol; dá para mudar em Ajustes (botão "Testar Pix").
- Firebase: projeto `agenda-studio-3d387` (Firestore em São Paulo, `firebase-config.js` preenchido). Login da Carol: carol.ronch@gmail.com (já nas regras). Usuário corrigiu o cadastro de @gnail para @gmail no Authentication.

## Mudanças da 5.2
- Ajustes: lista de procedimentos recolhida por padrão (botão Mostrar/Recolher em cima e embaixo).
- Ajustes: cada dia da semana com um ou mais períodos (+ Período / ✕). Agenda → Horário do dia usa o mesmo editor, com "Voltar ao normal".

## Mudanças da 5.3
- Folha "Horário de uma data" (`abrirHoraDia`): campo de data com calendário, períodos só da data, "Não atender nesta data", feriado e "Voltar ao normal". Abre pela Agenda (Horário do dia) e por Ajustes → "Escolher data e horário", que também lista as datas futuras com horário diferente (Editar).

## Versão nos links (cache)
admin.html e index.html carregam `comum.js?v=X` e `estilo.css?v=X`, e comum.js carrega `firebase-config.js?v=X`. Ao mudar comum.js, estilo.css ou firebase-config.js, aumentar o X nos três arquivos e mandar também admin.html e index.html. Se a página ficar em "Carregando…" por 10 s, aparece um link para tentar de novo.
- O usuário prefere receber só os arquivos alterados (não o zip inteiro).

## Status
Código pronto; lógica testada em Node e telas conferidas num navegador com dados de teste. Configuração em andamento: Firestore criado, app Web registrado, Authentication ativado. Falta: colar as regras e publicar, subir no GitHub Pages, adicionar o domínio github.io em Authentication → Domínios autorizados, e o primeiro teste real (reservar como cliente e aprovar como Carol).

## Ideias para depois
Lembrete automático para a cliente, aniversariantes do mês, relatório de faturamento.
