# Ana Flávia Rodrigues — Contabilidade

Site de portfólio profissional, responsivo e de página única, desenvolvido em HTML, CSS e JavaScript puro.

## Visual

- Branco e off-white como base.
- Roxo como cor principal.
- Dourado em detalhes pontuais.
- Grafite para contraste e áreas institucionais.
- Animações suaves de entrada conforme a rolagem da página.
- Layout adaptado para celular, tablet e desktop.

## Como visualizar

Abra o arquivo `index.html` no navegador. Para desenvolvimento local, também é possível usar a extensão **Live Server** do Visual Studio Code.

## Antes de publicar

### 1. Adicionar a foto

Coloque a foto da Ana na pasta `assets` com o nome `ana-flavia.jpg`.

O caminho esperado é `assets/ana-flavia.jpg`. Se o arquivo não estiver presente, o site mostra um espaço reservado com as iniciais AF.

### 2. Configurar o WhatsApp que receberá as mensagens

Abra `script.js` e localize a primeira configuração:

```js
const CONTACT_WHATSAPP = "";
```

Preencha com o número da Ana incluindo código do país e DDD, apenas números. Exemplo de formato (fictício):

```js
const CONTACT_WHATSAPP = "5535999999999";
```

Não publique o exemplo fictício. Use o número real que deverá receber os contatos.

**Importante:** o formulário abre o WhatsApp com uma mensagem já preenchida. A pessoa ainda precisa revisar e tocar em enviar dentro do WhatsApp. O site não armazena nem transmite os dados para um servidor.

### 3. Confirmar os serviços

Os cards de serviços são sugestões de áreas comuns da contabilidade: contabilidade empresarial, fiscal e tributário, departamento pessoal, abertura/regularização de empresas e apoio a MEI. Confirme com a Ana quais atividades ela efetivamente oferece e ajuste os textos antes da publicação.

### 4. Confirmar os dados profissionais

A formação exibida foi baseada nas informações visíveis no perfil público do LinkedIn: Ciências Contábeis, Universidade do Vale do Sapucaí (UNIVÁS), período 2022–2025. Confirme a redação, o período e demais informações com a Ana antes de publicar.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie todos os arquivos desta pasta mantendo a estrutura (`index.html`, `styles.css`, `script.js` e `assets/`).
3. No repositório, abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois salve.
6. Aguarde a publicação indicada pelo GitHub Pages e abra o endereço informado na mesma tela.

## Estrutura

```text
ana-flavia-contabilidade/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── favicon.svg
    └── README.txt
```

## Tecnologias

- HTML5 semântico
- CSS3 (Grid, Flexbox, variáveis, media queries e animações)
- JavaScript puro
- Intersection Observer API para animações ao rolar a página
