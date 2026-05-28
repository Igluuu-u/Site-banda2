# 🎸 Site de Cifras da Banda

Site simples para sua banda acessar cifras por tom, com links para Spotify e YouTube.

---

## 📁 Estrutura do projeto

```
banda-site/
├── index.html          ← página principal
├── css/
│   └── style.css       ← visual do site
├── js/
│   └── app.js          ← lógica do site
├── data/
│   └── musicas.js      ← ✏️ AQUI você cadastra as músicas
└── pdfs/               ← 📄 coloque os PDFs das cifras aqui
```

---

## 🚀 Como usar

### 1. Abrir no VS Code
Abra a pasta `banda-site/` no VS Code.

### 2. Instalar a extensão Live Server
- Vá em Extensões (Ctrl+Shift+X)
- Busque por **Live Server** (Ritwick Dey)
- Instale e clique em **Go Live** na barra inferior

> ⚠️ Sem o Live Server, os PDFs não carregam corretamente no navegador por restrições de segurança.

---

## ✏️ Adicionar músicas

Edite o arquivo `data/musicas.js`:

```js
{
  id: 5,                              // número único, não repita
  titulo: "Título da Música",
  artista: "Nome do Artista",
  tom: "G",                           // tom em que vocês tocam
  pdf: "pdfs/nome-do-arquivo.pdf",    // caminho para o PDF
  spotify: "https://open.spotify.com/track/...",
  youtube: "https://youtube.com/watch?v=...",
  observacoes: "Capo 2"              // opcional: afinação, capo, etc.
}
```

### Toms mais comuns
`C`, `D`, `E`, `F`, `G`, `A`, `B`, `Am`, `Em`, `Dm`, `Bm`, `F#m`

---

## 📄 Adicionar PDFs de cifras

1. Salve o arquivo PDF com um nome sem espaços (ex: `musica-legal.pdf`)
2. Coloque na pasta `pdfs/`
3. No campo `pdf` da música, coloque `"pdfs/musica-legal.pdf"`

---

## 🎨 Personalizar a banda

No início de `data/musicas.js`, altere:

```js
const bandaInfo = {
  nome: "Nome da Banda",        // aparece no topo
  subtitulo: "Cifras & Repertório",
  corPrimaria: "#e63946",       // cor dos destaques (hex)
  corSecundaria: "#1d3557"      // cor do cabeçalho (hex)
};
```

---

## 🌐 Publicar online (opcional)

Para colocar o site acessível por todos os membros da banda:

1. Crie uma conta em [netlify.com](https://netlify.com) (gratuito)
2. Arraste a pasta `banda-site/` para o painel do Netlify
3. Pronto! Você receberá um link como `sua-banda.netlify.app`

> Lembre de sempre fazer upload novamente depois de adicionar músicas/PDFs.

---

## 💡 Próximas melhorias sugeridas

- [ ] Página de admin para adicionar músicas sem editar código
- [ ] Filtro por tom
- [ ] Modo escuro/claro
- [ ] Impressão da cifra diretamente do site
- [ ] Suporte a múltiplas versões de tom (ex: versão original vs. tom da banda)
