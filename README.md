# 📖 Diário Espiritual - PWA

Um aplicativo web progressivo (PWA) simples e bonito para acompanhar a caminhada com Deus.

## ✨ Funcionalidades

| Aba | Descrição |
|-----|-----------|
| **📖 Bíblia** | Os 66 livros — capítulos ACF offline (`data/bible/acf/`) e qualquer capítulo online via API HelloAO (Bíblia Portuguesa Mundial) |
| **📝 Diário** | Anotações com título, texto, versículo e data, com editar/excluir. Salvamento local (localStorage) |
| **💚 Mensagens** | Mensagem diária de encorajamento (com botão de outra mensagem) + 10 versículos para o caminho |

## 🌐 Site publicado

**https://maccasdoshtml.github.io/DiarioDeusJoao/**

## 🚀 Como usar

### 1. Ícones
Os ícones `icon-192.png` e `icon-512.png` já estão na pasta (gerados a partir de `icons.html`).

### 2. Testar localmente
```bash
# Python 3
python -m http.server 8000

# ou Node.js
npx serve .

# ou PHP
php -S localhost:8000
```
Acesse `http://localhost:8000`

### 3. Instalar no celular
- Abra no Chrome/Edge (Android) ou Safari (iOS)
- Menu → "Instalar app" / "Adicionar à tela de início"
- Funciona 100% offline após primeira visita

## 📁 Estrutura
```
├── index.html      # App principal
├── styles.css      # Estilos (tema claro/escuro)
├── app.js          # Lógica completa
├── manifest.json   # Config PWA
├── sw.js           # Service Worker (offline)
├── icon-192.png    # Ícone PWA 192x192
├── icon-512.png    # Ícone PWA 512x512
├── icons.html      # Gerador de ícones
├── data/bible/acf/ # Capítulos Almeida (ACF) offline: [abrev]/[capitulo].json
└── README.md       # Este arquivo
```

## 🎨 Personalização

### Adicionar mais versículos offline
Edite `app.js` → objeto `VERSICULOS_MEMORIA`:
```javascript
"Sl-1": [
  "Bem-aventurado o homem que não anda...",
  "Antes, o seu prazer está na lei do Senhor..."
]
```
Formato: `"Livro-Capítulo": [versículo1, versículo2, ...]`

### Adicionar mensagens de apoio
Edite array `MENSAGENS_APOIO` em `app.js`.

### Cores/Tema
Edite variáveis CSS em `styles.css` (`:root` e `[data-theme="dark"]`).

## 📱 Recursos PWA
- ✅ Funciona offline (Service Worker)
- ✅ Instalável (manifesto + ícones)
- ✅ Tema escuro/claro (salva preferência)
- ✅ Responsivo (mobile-first)
- ✅ Dados locais (localStorage)

## 🔧 Tecnologias
- HTML5, CSS3, Vanilla JS (ES6+)
- Sem dependências, sem build, sem frameworks
- localStorage para diário e preferência de tema (claro/escuro, respeita o sistema)
- Cache-first / stale-while-revalidate para assets, capítulos locais e API
- API bíblica: HelloAO `por_bsl` (Bíblia Portuguesa Mundial, domínio público)

## 💝 Para seu amigo secreto
> *"Entrega o teu caminho ao Senhor; confia nele, e o mais ele fará."*
> — **Salmo 37:5**

Feito com carinho para edificar a fé. 🙏