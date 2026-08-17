# MIMO | Gelato & Sorveteria Artesanal 🍨

Aplicação interativa e moderna de e-commerce e catálogo para a sorveteria e gelateria artesanal **MIMO**, com experiências completas e otimizadas tanto para **Web Desktop** quanto para **Mobile App**.

---

## ✨ Funcionalidades

- **Experiência Responsiva e Fluida (Desktop & Mobile):**
  - **Desktop Web:** Cabeçalho elegante (80% da largura da tela), Hero banner dinâmico, catálogo em grade com filtros dietéticos, modal detalhado com notas sensoriais, gaveta lateral de carrinho, checkout integrado e tela de rastreamento.
  - **Mobile App:** Experiência nativa responsiva com splash screen, navegação fluida em abas, tela de detalhe com seleção de porções e fluxo de pagamento rápido.
- **Modo Escuro (Dark Mode):**
  - Tema escuro customizado e elegante com a paleta exclusiva da MIMO, alternável através de botões Sol/Lua e totalmente responsivo para todos os componentes.
- **storageMode (Persistência Local):**
  - Salvamento automático de carrinho, perfil do usuário, histórico de pedidos e preferência de tema no `localStorage` do navegador.
- **Busca Avançada com Histórico:**
  - Barra de pesquisa integrada com histórico de buscas recentes persistidas e menu suspenso (dropdown) para limpeza e seleção de buscas.
  - Ocultação inteligente do banner Hero durante buscas ativas para focar nos resultados do catálogo.
- **Rastreamento em Tempo Real:**
  - Linha do tempo animada com status da entrega, mapa ilustrativo da rota, estimativa de tempo e dados do entregador.
  - Estado vazio (*empty state*) amigável exibido quando não há entregas ativas em andamento.

---

## 🛠️ Tecnologias

- **React 18** + **TypeScript**
- **Vite**
- **Vanilla CSS & Variáveis Nativas de CSS** (estilização customizada sem Tailwind)
- **Lucide React** (Ícones)
- **Sonner** (Notificações e Toasts)

---

## 🚀 Como Executar o Projeto

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra o navegador em `http://localhost:5173`.
