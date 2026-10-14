# 🔍 Perícia do Preço — Landing Page de Alta Conversão

Landing page moderna, ultrarrápida e elegante desenvolvida sob medida para tráfego vindo da **Bio do TikTok**, com o objetivo de capturar visitantes para o seu **Grupo VIP de Ofertas e Achadinhos no WhatsApp**.

---

## 🚀 Como colocar o link do seu Grupo do WhatsApp

Existem apenas **2 lugares simples** onde você coloca o link de convite do seu grupo:

### 1. No arquivo `script.js` (Recomendado)
Abra o arquivo [`script.js`](file:///Users/markssants/Documents/GitHub/Perícia%20do%20Preço/script.js) e altere a primeira linha:
```javascript
const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/SEU_LINK_AQUI";
```
*O script atualiza automaticamente todos os botões de ação (Hero, Banner e Barra Flutuante Mobile).*

### 2. No arquivo `index.html` (Fallback)
Abra [`index.html`](file:///Users/markssants/Documents/GitHub/Perícia%20do%20Preço/index.html) e substitua `https://chat.whatsapp.com/SEU_LINK_AQUI` pelo seu link real.

---

## ✨ Destaques e Estrutura da Página

1. **Design Exclusivo "Perícia & Detetive"**:
   - Paleta escura de alto padrão (*Obsidian Black & Dark Charcoal*).
   - Detalhes luminosos em **Amarelo Ouro / Dourado Néon** combinados com o logotipo oficial.
   - Botões de ação em **Verde Esmeralda WhatsApp** com brilho dinâmico (*shimmer effect*) e pulso sutil para máxima taxa de clique.

2. **Otimizado para Mobile & TikTok In-App Browser**:
   - Carregamento quase instantâneo (< 0.2s), sem frameworks pesados.
   - Tipografia moderna do Google Fonts (*Outfit* e *Plus Jakarta Sans*).
   - Ícones leves em SVG inline (0 requisições extras).

3. **Elementos Psicológicos de Alta Conversão (FOMO & Prova Social)**:
   - **Simulação Realista do WhatsApp**: Mostra exatamente como os alertas chegam (exemplo de Air Fryer com 69% OFF e cupom testado).
   - **Contador Dinâmico de Membros**: Mostra mais de 1.840 membros ativos com atualização em tempo real.
   - **Barra de Capacidade do Grupo**: Indica que 88% das vagas já foram preenchidas.
   - **Toasts Notificadores**: Avisos discretos que surgem na tela com nomes de pessoas que acabaram de entrar no grupo.
   - **Barra Fixa Inferior (Sticky Bar)**: Ao rolar a página no celular, surge uma barra no rodapé para que o usuário possa entrar no grupo a qualquer momento com um toque do polegar.
   - **Diferenciais da Perícia**: Explica o histórico de preços reais, ausência de spam e curadoria humana.
   - **FAQ com Accordion**: Tira as dúvidas mais comuns (se é grátis, se tem spam, etc.).

---

## 🌐 Como Colocar no Ar (Hospedagem 100% Gratuita)

Você pode publicar esse site em menos de 2 minutos para pegar a URL e colocar na sua Bio do TikTok:

### Opção 1: Vercel (Recomendado)
1. Acesse [vercel.com](https://vercel.com) e conecte com seu GitHub.
2. Importe este repositório `Perícia do Preço`.
3. Clique em **Deploy**. Seu site estará no ar com HTTPS gratuito e velocidade global ultrarrápida.

### Opção 2: Netlify
1. Acesse [netlify.com](https://netlify.com).
2. Arraste a pasta do projeto diretamente para a tela ou conecte via GitHub.

### Opção 3: GitHub Pages
1. No repositório do GitHub, vá em **Settings** > **Pages**.
2. Em **Branch**, selecione `main` e a pasta `/ (root)`.
3. Salve e seu link estará ativo em `https://seunome.github.io/pericia-do-preco`.

---

## 📂 Arquivos do Projeto

- [`index.html`](file:///Users/markssants/Documents/GitHub/Perícia%20do%20Preço/index.html) — Estrutura semântica e copywriting de alta conversão.
- [`styles.css`](file:///Users/markssants/Documents/GitHub/Perícia%20do%20Preço/styles.css) — Sistema de design responsivo, animações e tema dark/gold.
- [`script.js`](file:///Users/markssants/Documents/GitHub/Perícia%20do%20Preço/script.js) — Lógica de contadores, link do WhatsApp, toasts e barra sticky.
- [`img/`](file:///Users/markssants/Documents/GitHub/Perícia%20do%20Preço/img) — Logo oficial e favicons otimizados.
