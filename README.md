# 🎮 Tic-Tac-Toe Game

Um jogo da velha moderno e interativo construído com React, Vite, Tailwind CSS e animações fluidas.

![Tic-Tac-Toe Preview](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.1.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.17-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

## ✨ Funcionalidades

### 🎯 Funcionalidades Básicas
- Tabuleiro 3x3 totalmente interativo
- Alternância automática entre Player X e Player O
- Detecção inteligente de vitória (linhas, colunas e diagonais)
- Sistema de detecção de empate
- Reinício rápido de partidas

### 🚀 Funcionalidades Avançadas
- **Placar persistente** com contagem de vitórias e empates
- **Animações fluidas** em todos os elementos
- **Efeitos visuais** para destacar linha vencedora
- **Design glassmorphism** com backdrop blur moderno
- **Totalmente responsivo** para desktop, tablet e mobile
- **Contador de partidas** jogadas
- **Sistema de reset** completo do placar
- **Efeitos hover** e transições suaves
- **Gradientes dinâmicos** e sombras modernas

## 🛠️ Tecnologias Utilizadas

- **React 18.3.1** - Biblioteca para interface de usuário
- **Vite 6.1.0** - Build tool rápida e moderna
- **Tailwind CSS 3.4.17** - Framework CSS utilitário
- **Motion 11.15.0** - Biblioteca de animações para React
- **Lucide React 0.469.0** - Ícones modernos e elegantes
- **PostCSS & Autoprefixer** - Processamento CSS avançado

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (versão LTS recomendada)
- npm (vem com o Node.js)

### Verificar instalação:
```bash
node --version
npm --version
```

## 🚀 Instalação e Execução

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/tic-tac-toe.git
cd tic-tac-toe
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Execute o projeto
```bash
npm run dev
```

### 4. Abra no navegador
Acesse: `http://localhost:5173/`

## 📁 Estrutura do Projeto

```
tic-tac-toe/
├── public/
│   └── vite.svg
├── src/
│   ├── App.jsx          # Componente principal do jogo
│   ├── index.css        # Estilos globais e utilitários
│   └── main.jsx         # Ponto de entrada da aplicação
├── index.html           # Template HTML
├── tailwind.config.js   # Configuração do Tailwind
├── vite.config.js       # Configuração do Vite
├── package.json         # Dependências e scripts
└── .prettierrc          # Configuração do Prettier
```

## 🎮 Como Jogar

1. **Objetivo**: Seja o primeiro a formar uma linha de 3 símbolos (horizontal, vertical ou diagonal)
2. **Player X** sempre começa
3. Clique em qualquer quadrado vazio para fazer sua jogada
4. Os players alternam automaticamente
5. O jogo detecta automaticamente vitória ou empate
6. Use "Novo Jogo" para jogar novamente
7. Use "Reset Placar" para zerar as pontuações

## 🎨 Características Visuais

### Design Moderno
- **Tema escuro** com gradientes sofisticados
- **Glassmorphism** com efeitos de transparência
- **Animações** suaves em todos os elementos
- **Responsividade** total para todos os dispositivos

### Sistema de Cores
- **Player X**: Azul com efeito de brilho (`#3b82f6`)
- **Player O**: Vermelho com efeito de brilho (`#ef4444`)
- **Interface**: Tons de cinza com transparência
- **Destaque**: Amarelo para linha vencedora

### Animações Incluídas
- Entrada dos símbolos X e O com rotação
- Efeitos hover com escala e brilho
- Transições suaves entre estados
- Animação de vitória com destaque da linha
- Efeitos de fundo com pulso sutil

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Produção
npm run build        # Gera build para produção
npm run preview      # Preview da build de produção

# Qualidade de código
npx prettier --write .    # Formata o código
```

## 📦 Dependências Principais

### Dependências de Produção
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "motion": "^11.15.0",
  "lucide-react": "^0.469.0"
}
```

### Dependências de Desenvolvimento
```json
{
  "@vitejs/plugin-react": "^4.3.4",
  "vite": "^6.1.0",
  "tailwindcss": "^3.4.17",
  "postcss": "^8.4.49",
  "autoprefixer": "^10.4.20",
  "prettier": "^3.3.3",
  "prettier-plugin-tailwindcss": "^0.6.8"
}
```

## 🔧 Configuração Personalizada

### Tailwind CSS
O projeto inclui configurações customizadas:
- Cores personalizadas para o tema
- Animações customizadas (bounceIn, slideIn, pulseWinner)
- Utilitários personalizados para o jogo

### Prettier
Formatação automática configurada com:
- Plugin do Tailwind para ordenação de classes
- Configurações padronizadas para JavaScript/JSX

## 🚀 Deployment

### Vercel (Recomendado)
```bash
npm run build
# Faça upload da pasta 'dist' para Vercel
```

### Netlify
```bash
npm run build
# Faça deploy da pasta 'dist' no Netlify
```

### GitHub Pages
```bash
npm run build
# Configure GitHub Pages para servir a pasta 'dist'
```

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Add: MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Changelog

### v1.0.0 (Atual)
- ✅ Jogo básico funcional
- ✅ Sistema de placar
- ✅ Animações modernas
- ✅ Design responsivo
- ✅ Efeitos visuais avançados

### Próximas versões
- 🔄 Modo single-player vs IA
- 🔄 Diferentes tamanhos de tabuleiro
- 🔄 Temas personalizáveis
- 🔄 Sistema de ranking online

## 🐛 Solução de Problemas

### Erro de instalação do Motion
```bash
npm uninstall motion
npm install motion@11.15.0
```

### Tailwind não funciona
1. Verifique `tailwind.config.js`
2. Confirme `@tailwind` directives em `src/index.css`
3. Reinicie o servidor: `Ctrl+C` → `npm run dev`

### Ícones não aparecem
```bash
npm uninstall lucide-react
npm install lucide-react@0.469.0
```

## 📊 Performance

- ⚡ **Início rápido** com Vite
- 🏃 **Hot reload** instantâneo
- 📱 **Otimizado** para mobile
- 🎯 **Bundle pequeno** (~200KB gzipped)
- 🚀 **Rendering** otimizado com React

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Seu Nome**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)

## 🙏 Agradecimentos

- React Team pelo framework incrível
- Tailwind Labs pelo CSS framework
- Motion Team pelas animações
- Lucide pelo set de ícones
- Comunidade open source

---

<div align="center">
  <p>⭐ Se este projeto te ajudou, deixe uma estrela!</p>
  <p>🐛 Encontrou um bug? Abra uma issue!</p>
  <p>💡 Tem uma ideia? Contribute com o projeto!</p>
</div>

---

**Made with ❤️ and ☕ in Brazil** 🇧🇷