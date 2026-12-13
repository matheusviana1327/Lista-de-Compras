# 🛒 Lista de Compras

Lista de compras compartilhada **em tempo real** (para usar a dois), com **histórico** das compras.
Mesma estrutura do app *Chamada*: um único `index.html`, instalável no celular (PWA), com o Firebase Firestore como base de dados e hospedado no GitHub Pages.

## O que faz

- **Adicionar itens** pelo balão verde (igual ao de nova conversa do WhatsApp), digitando ou **por voz** ("2 quilos de arroz, leite e meia dúzia de ovos"). A categoria (Hortifruti, Carnes, Limpeza…) é preenchida sozinha e o app aprende quando você corrige.
- **Tempo real**: o que um adiciona ou marca aparece no celular do outro na hora, com o nome de quem adicionou ou pegou o item.
- **Funciona sem internet** dentro do mercado: as mudanças ficam guardadas no celular e sincronizam quando o sinal volta.
- **Marcar no carrinho** → **Finalizar compra**: os itens marcados vão para o histórico (com total pago e mercado, ambos opcionais). Os não marcados continuam na lista.
- **Valor de cada produto**: ao colocar no carrinho, o app pergunta quanto custou (dá para pular, ou tocar em "+ R$" depois). A soma aparece no carrinho e já preenche o total ao finalizar.
- **Quanto durou**: quando um produto já comprado volta para a lista, o app mostra há quantos dias foi a última compra ("durou 12 dias").
- **Produtos**: custo médio, último preço, menor e maior preço, total gasto, duração média e uma lista do que "pode estar acabando".
- **Gastos** (controle financeiro do mês):
  - **Fixos**: aluguel, luz, internet, assinaturas… cadastrados uma vez, aparecem todo mês para marcar como pagos, com aviso de vencimento. Contas de valor variável pedem o valor certo na hora de pagar.
  - **Variáveis**: gasolina, farmácia, delivery… com data, categoria (escolhida sozinha pela descrição) e forma de pagamento.
  - **Mercado**: as compras finalizadas na Lista entram sozinhas.
  - Total do mês, previsto com as contas a pagar, comparação com o mês anterior e gasto por categoria.
- **Cartões**: cadastre cada cartão com dia de fechamento e vencimento. Cada compra (à vista ou parcelada) entra na fatura certa; dá para ver a previsão da fatura de cada mês, o limite usado e marcar a fatura como paga. Assinaturas no cartão entram todo mês sozinhas, e o mercado pago no cartão vai direto para a fatura.
- **Receitas**: salário de cada pessoa com adiantamento no dia 15 e restante no último dia útil (considera fins de semana e feriados nacionais). Ao receber, lance o valor exato (hora extra, descontos) e veja a diferença do previsto. Outros recebimentos (13º, férias, freela…) também entram. Mostra a sobra prevista do mês (receitas − gastos).
- **Histórico**: compras passadas, gasto por mês, itens mais comprados e o botão "Repetir itens na lista".
- **Sugestões rápidas**: os itens que vocês mais compram aparecem como botões para adicionar com um toque.
- **Backup**: exporta um arquivo `.json` (dá para salvar direto no Google Drive pelo menu de compartilhar do celular) e importa de volta.
- Tema claro/escuro, ícone na tela inicial e abertura em tela cheia.

## Onde ficam os dados

| | |
|---|---|
| **Firebase (nuvem)** | Lista e histórico, sincronizados entre os dois celulares. Plano gratuito (Spark), que sobra para esse uso. |
| **Celular** | Cópia completa no cache do app: abre e funciona offline. |
| **Google Drive** (opcional) | Backup manual em `.json`, em Ajustes → Exportar backup. |

Sem o Firebase configurado, o app funciona em **modo local**, só no aparelho, salvando no navegador.

## Como configurar (uma vez, uns 10 minutos)

### 1. Criar o Firebase
1. Acesse <https://console.firebase.google.com> → **Adicionar projeto** (ex.: `lista-de-compras`). O Google Analytics pode ficar desligado.
2. No menu, abra **Criação → Firestore Database → Criar banco de dados**. Escolha a região `southamerica-east1 (São Paulo)` e o **modo de produção**.
3. Na aba **Regras** do Firestore, cole o conteúdo do arquivo [`firestore.rules`](firestore.rules) e clique em **Publicar**.
4. Volte em **Visão geral do projeto → ícone `</>` (Web)**, dê um nome ao app e copie o objeto `firebaseConfig`.
5. No `index.html`, cole os valores em `FIREBASE_CONFIG` (perto do fim do arquivo).

### 2. Publicar no GitHub Pages
1. No repositório: **Settings → Pages → Branch: `main` / `(root)` → Save**.
2. Em ~1 minuto o app fica em `https://<seu-usuario>.github.io/lista-de-compras/`.

### 3. Usar a dois
1. Abra o link no seu celular e digite seu nome.
2. Toque no ícone de **compartilhar** (canto superior direito) e mande o link para sua esposa pelo WhatsApp.
3. Quando ela abrir pelo link, vocês passam a usar **a mesma lista**.
4. Em cada celular: **Adicionar à tela inicial** (Safari: botão compartilhar; Chrome: menu ⋮).

## Segurança
Cada lista tem um código aleatório de 12 caracteres, que vai no link. Quem tem o link abre a lista, e quem não tem não consegue achá-la, porque as regras do Firestore não permitem listar as listas. Só mande o link para quem deve usar.
