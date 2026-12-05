# Agenda do Studio — passo a passo

São duas páginas:

- **index.html** é a página das clientes. Elas escolhem o serviço, o dia e o horário, reservam e pagam o sinal por Pix.
- **admin.html** é o app da Carol, com login. Nele ela vê a agenda, confirma os sinais, agenda manualmente, bloqueia horários e envia os horários livres.

Os dados ficam no **Firebase**, que é gratuito no plano Spark e não pede cartão. O site fica no **GitHub Pages**, também gratuito.

Leva uns 20 minutos. Faça pelo computador, que é bem mais fácil.

---

## Parte 1 — Firebase (o "banco de dados")

1. Acesse **console.firebase.google.com** e entre com a sua conta Google.
2. Clique em **Criar um projeto** (ou "Adicionar projeto"). Dê o nome `agenda-studio`. Pode **desativar o Google Analytics** e clicar em **Criar projeto**.
3. No menu da esquerda, vá em **Criação (Build) → Firestore Database → Criar banco de dados**.
   - Local: **southamerica-east1 (São Paulo)**
   - Modo: **produção**
4. Ainda no Firestore, abra a aba **Regras**. Apague tudo o que estiver lá e cole o conteúdo do arquivo `firestore.rules`.
   - O e-mail da Carol (carol.ronch@gmail.com) já está nas regras. Se mudar o e-mail de login, troque também nas regras.
   - Clique em **Publicar**.
5. No menu, vá em **Authentication → Vamos começar → E-mail/senha**. Ative e clique em **Salvar**.
   - Na aba **Usuários**, clique em **Adicionar usuário**. Coloque o e-mail da Carol (o mesmo das regras) e uma senha.
   - Na aba **Configurações → Ações do usuário**, **desmarque "Ativar criação (inscrição)"**. Assim ninguém mais consegue criar conta.
6. Clique na **engrenagem ⚙ → Configurações do projeto**. Em "Seus apps", clique no ícone **`</>` (Web)**, dê um apelido (ex.: `site`) e clique em **Registrar app**. **Não** marque o Firebase Hosting.
7. Vai aparecer um bloco `const firebaseConfig = { apiKey: "...", ... }`. Copie esses valores para o arquivo **`firebase-config.js`**, substituindo cada `COLE_AQUI`.

> É normal esses dados ficarem visíveis no site. Quem protege a agenda são as regras do passo 4.

---

## Parte 2 — GitHub Pages (o site)

1. No GitHub, clique em **+ → New repository**.
   - Nome: `agenda-studio`
   - Deixe **Public** (o GitHub Pages gratuito exige repositório público. Os dados das clientes **não** ficam no GitHub, e sim no Firebase.)
   - Clique em **Create repository**.
2. Clique em **uploading an existing file** e arraste todos os arquivos:
   `index.html`, `admin.html`, `comum.js`, `estilo.css`, `firebase-config.js` (já preenchido), `firestore.rules`, `LEIAME.md`.
   Clique em **Commit changes**.
3. Vá em **Settings → Pages**.
   - Em *Source*, escolha **Deploy from a branch**, branch **main**, pasta **/(root)**.
   - Clique em **Save**.
4. Espere 1 ou 2 minutos e atualize a página. Vai aparecer o endereço, algo como:
   `https://SEU-USUARIO.github.io/agenda-studio/`
5. Volte ao Firebase, em **Authentication → Configurações → Domínios autorizados → Adicionar domínio**, e coloque `SEU-USUARIO.github.io`.

---

## Parte 3 — Primeiro uso

1. A Carol abre **`https://SEU-USUARIO.github.io/agenda-studio/admin.html`** no celular e entra com o e-mail e a senha.
2. Em **Ajustes**, ela confere e completa:
   - o Pix já vem preenchido (chave, nome e cidade). Toque em **Testar Pix** e cole o código no app do banco para conferir o nome
   - **WhatsApp do studio** (para onde as clientes mandam o comprovante)
   - dias e horários de atendimento: cada dia pode ter um ou mais períodos (ex.: 09:00 às 12:00 e 14:00 às 18:00), com os botões **+ Período** e **✕**
   - valor do sinal e prazo para pagar

   Depois, toca em **Salvar ajustes**.
3. No celular dela: menu do navegador → **Adicionar à tela inicial**. O app fica com ícone, igual a um aplicativo.
4. O link das clientes é **`https://SEU-USUARIO.github.io/agenda-studio/`**. Coloque na bio do Instagram e use na aba **Enviar** do app.
5. **Faça um teste:** abra o link das clientes, reserve um horário e veja se ele aparece em **Pedidos** no app da Carol.

---

## Como funciona o agendamento e o sinal

1. A cliente monta a **sacolinha** com os procedimentos, escolhe o dia e o horário e confirma.
2. O horário fica guardado por **30 minutos** (dá para mudar em Ajustes). Aparecem o Pix copia e cola e o QR Code do sinal de R$25, com uma contagem regressiva.
3. A cliente paga, toca em **"Já paguei"** e envia o comprovante pelo WhatsApp. A partir daí, o horário não expira mais: fica esperando a Carol.
4. No app da Carol aparece uma **caixa de aviso no topo**, em todas as abas:
   - amarela: novo pedido, aguardando pagamento (com o tempo restante)
   - verde: a cliente informou que pagou, então é hora de conferir no banco
5. A Carol confere o Pix e toca em:
   - **Aprovar**: o horário vira Agendado, a página da cliente mostra "Agendamento confirmado" e abre a mensagem de **comprovante de agendamento** pronta para enviar no WhatsApp.
   - **Recusar**: o horário volta a ficar livre e a cliente vê "não aprovado". Se ela já tinha informado o pagamento, aparece o aviso **"Estorno a fazer"** até a Carol devolver o Pix pelo banco e tocar em "Estorno feito".
6. Se a cliente não informar o pagamento em 30 minutos, o horário volta a ficar livre sozinho.
7. Na aba **Pedidos → Lembretes de amanhã**, cada atendimento do dia seguinte tem um botão que abre o lembrete pronto no WhatsApp.

> O aviso com som ("Ativar aviso de novos pedidos") funciona com o app aberto no celular. Com o app fechado, a Carol vê os pedidos quando abrir, ou pela mensagem do comprovante que a cliente manda no WhatsApp.

## Procedimentos, valores e tempo

O catálogo completo já vem cadastrado nas categorias **Alongamento, Esmaltação em gel, Esmaltação tradicional e Adicionais** (as remoções ficam em Adicionais). Na página da cliente, um filtro no topo (Todos, Alongamento, Esmaltação em gel, Esmaltação tradicional, Pacotes, Adicionais) mostra só o tipo escolhido. A categoria de cada procedimento pode ser mudada em Ajustes. Em **Ajustes → Procedimentos** (toque em **Mostrar** para abrir a lista e em **Recolher** para fechar), cada um tem:

- **valor** e **valor de retorno**: o de retorno vale quando a cliente repete o **mesmo** procedimento dentro do prazo (15 dias no gel, 7 dias na tradicional);
- **tempo mínimo e máximo**: a agenda reserva o máximo. Os tempos de banho de gel, adicionais e remoções são estimativas, então ajuste se precisar;
- **adicional**: só pode ser escolhido junto com um procedimento principal.

O valor de retorno é calculado sozinho pelo histórico da cliente e aparece no atendimento e na mensagem de agendamento.

## Domingos e feriados

Todo atendimento em domingo ou feriado nacional (o app já sabe quais são, inclusive a Sexta-feira Santa) ganha **+ R$20**. Feriado da cidade: Agenda → Horário do dia → marcar "Feriado".

## Horário diferente numa data

Em **Ajustes → Datas com horário diferente**, toque em **📅 Escolher data e horário** e escolha a data no calendário (ou, na **Agenda**, toque em **Horário do dia**). Ali dá para colocar um ou mais períodos só para essa data (por exemplo, só à tarde, ou abrir um domingo). **Voltar ao normal** retorna ao horário da semana. Para não atender na data, marque **Não atender nesta data**. As datas alteradas aparecem em uma lista em Ajustes, com o botão **Editar**.

## Pacotes

1. A cliente escolhe o pacote no site, coloca nome e WhatsApp e paga o **valor total** por Pix. Depois toca em "Já paguei" e manda o comprovante.
2. A Carol vê a caixa **"Compra de pacote"** e aprova. O pacote fica ativo por **30 dias** a partir da aprovação, e o app monta a mensagem com o **link do pacote**, que é exclusivo da cliente.
3. Pelo link, a cliente vê o saldo (ex.: Mão: 3 · Pé: 2) e agenda usando o saldo, sem sinal. A Carol aprova o horário e o saldo diminui. Se um agendamento do pacote for cancelado, o saldo volta.
4. Na ficha da cliente aparecem os pacotes, o saldo, a validade e o botão "Reenviar link do pacote".

## Mensagem de agendamento e lembrete

Quando a Carol aprova um horário (ou toca em "Mensagem e lembrete" num atendimento), aparecem dois botões:

- **Enviar mensagem de agendamento**: abre o WhatsApp com a mensagem pronta, com data, procedimentos, valores, sinal, quanto falta pagar, endereço, link "Salvar na sua agenda" e as **orientações** do studio;
- **Criar lembrete (Google Agenda)**: cria um evento na agenda da Carol na véspera, às 10h, com o link do lembrete pronto para mandar à cliente.

As orientações também aparecem na página da cliente quando o horário é confirmado. Para editar: Ajustes → Orientações.

## Faturamento

A aba **Faturamento** mostra o mês com: total, realizado, ainda agendado, pacotes vendidos, ticket médio, valor por procedimento, faltas, sinais retidos e acréscimos de domingo e feriado. As setas trocam o mês.

## Agendamento e área da cliente (versão 5.7)

**Link do agendamento (sem login):** a mensagem de agendamento confirmado leva o link "🔎 Confira seu agendamento". Ele abre uma página só com aquele atendimento: data, horário, procedimentos, valores, endereço, "Salvar na agenda", "Cancelar ou trocar" (mostra a regra das 48 horas e abre o WhatsApp do studio com a mensagem pronta) e as orientações.

**Minha área (com login Google):** no fim da página do agendamento há o convite "Ir para minha área", explicando que é preciso entrar com a conta Google e tudo o que a cliente encontra lá: próximos horários, histórico, valores de retorno, saldo e validade do pacote, "Agendar de novo" e dados de cadastro. Ao entrar pelo link, a conta Google dela fica ligada à área; depois ela abre direto pelo botão "👤 Minha área" do site, em qualquer aparelho.
- Quem compra pacote recebe na mensagem do pacote o link "Minha área", que funciona do mesmo jeito.
- Se a cliente agendar pelo site já conectada com o Google, a área aparece sozinha depois que a Carol aprovar.
- Na ficha da cliente (aba Clientes) aparece se ela já entrou com o Google, e um botão para enviar o acesso pelo WhatsApp.
- A área não abre só com link: precisa do login. O link do agendamento mostra apenas aquele atendimento (só o primeiro nome, sem telefone).

O app da Carol monta e atualiza tudo sozinho (precisa estar aberto; leva alguns segundos depois de aprovar, cancelar ou marcar falta).

**Para ativar (uma vez só, no Firebase):**
1. **Firestore Database → Regras**: apague tudo, cole o conteúdo novo do arquivo `firestore.rules` e clique em **Publicar**.
2. **Authentication → Método de login (Sign-in method) → Adicionar novo provedor → Google**: ative, escolha o e-mail de suporte e clique em **Salvar**.
3. **Authentication → Configurações → Domínios autorizados**: confira se `flsc98.github.io` está na lista (se não estiver, adicione).

Observação: no celular da Carol, não entre com o Google na página da cliente. O login é o mesmo para todas as páginas do site, e isso tiraria a Carol do app da agenda (era só entrar de novo com e-mail e senha).

## Agendar pela Carol, enviar horários e excluir cliente

- **+ Agendar (app da Carol):** aceita qualquer data e qualquer horário livre das 06:00 às 22:30, mesmo em dia ou horário que não está nos Ajustes (ex.: um domingo ou um encaixe à noite). Os horários fora do atendimento normal aparecem marcados como "fora do horário de atendimento". Para as clientes nada muda: elas só veem os horários dos Ajustes.
- **Enviar:** escolha no calendário uma data (só "De") ou um período ("De" e "Até"), ou use os atalhos Hoje, Amanhã, Próximos 7 dias e Próximos 15 dias.
- **Excluir cliente:** na ficha da cliente (aba Clientes). Só dá para excluir quem não tem horário marcado, pacote ativo ou estorno pendente. A exclusão apaga para sempre o cadastro, o histórico (os valores saem do Faturamento), os pacotes antigos e a área da cliente.

## Cancelar um agendamento

Ao tocar em **Cancelar** num horário confirmado, o app mostra um **lembrete da regra**: quanto tempo falta e se, pelas orientações, o valor da reserva é devolvido (mais de 48 horas) ou não (menos de 48 horas). A Carol escolhe **Devolver o sinal** ou **Não devolver**.
- Devolver: aparece a caixa **"Estorno a fazer"** com o botão **"Estorno feito ✓"**. Se deixar para depois, a caixa fica no topo do app até confirmar.
- Não devolver: o sinal entra no Faturamento em "Sinais retidos".
- Em seguida, o botão **"Avisar no WhatsApp"** já traz a mensagem de cancelamento pronta.

## Lembretes em outras agendas

Além do Google Agenda, há o botão **"Outra agenda"**. Ele baixa um arquivo de agenda (.ics), que o celular abre no Calendário do iPhone, no Outlook, no Samsung e em outros, já com o alarme.

## Admin de suporte (acesso para ajudar a Carol)

Além da Carol, o e-mail **flsc98@gmail.com** também pode entrar no app da agenda (`/admin.html`) e ver ou mexer em tudo. No topo do app aparece qual conta está conectada.

**Para ativar (uma vez só):**
1. Firebase → **Authentication → Usuários → Adicionar usuário**: e-mail `flsc98@gmail.com` e uma senha sua.
2. Firebase → **Firestore Database → Regras**: cole o `firestore.rules` novo e clique em **Publicar**.

Para incluir ou tirar alguém, mude a lista de e-mails no começo do `firestore.rules` (função `ehCarol`) e publique de novo. Só vale login com **e-mail e senha**: entrar com o Google na página das clientes não dá acesso de admin. Não use o mesmo e-mail para entrar com o Google na página das clientes, porque o Firebase pode trocar o tipo de login da conta.

## Clientes e histórico

- Na aba **Clientes**: busca por nome ou telefone, cadastro (nome, WhatsApp, aniversário e observações), quantidade de atendimentos, quanto já gastou, faltas, próximo horário e o histórico completo.
- Quando a Carol confirma o sinal ou agenda manualmente, a cliente é cadastrada sozinha. A identificação é pelo número do WhatsApp.
- Se a cliente não aparecer, a Carol pode tocar no atendimento e depois em **Faltou**.

> **Atualizando de uma versão anterior?** Cole de novo o `firestore.rules` no Firebase, na aba Regras, e clique em Publicar (trocando o e-mail de novo). As regras mudaram para incluir o cadastro de clientes.

## Para mudar algo depois

Edite o arquivo no GitHub (clique no arquivo → ícone do lápis → **Commit changes**). O site atualiza em 1 ou 2 minutos.
