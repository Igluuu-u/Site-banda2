// ============================================================
//  AQUI VOCÊ ADICIONA AS MÚSICAS DA BANDA
//  Para cada música, preencha os campos abaixo.
//  O arquivo PDF da cifra deve ficar na pasta /pdfs/
// ============================================================

const playlists = [
  {
    id: "setlist-principal",
    nome: "Setlist Principal",
    cor: "#1ab0f5",
    musicas: [
      {
        id: 1,
        titulo: "Nome da Música 1",
        artista: "Nome do Artista",
        tom: "G",
        pdf: "pdfs/musica1.pdf",
        spotify: "https://open.spotify.com/track/SEU_LINK_AQUI",
        youtube: "https://youtube.com/watch?v=SEU_LINK_AQUI",
        observacoes: "Capo 2"
      },
      {
        id: 2,
        titulo: "Nome da Música 2",
        artista: "Nome do Artista",
        tom: "D",
        pdf: "pdfs/musica2.pdf",
        spotify: "https://open.spotify.com/track/SEU_LINK_AQUI",
        youtube: "https://youtube.com/watch?v=SEU_LINK_AQUI",
        observacoes: ""
      },
      {
        id: 3,
        titulo: "Nome da Música 3",
        artista: "Nome do Artista",
        tom: "Am",
        pdf: "pdfs/musica3.pdf",
        spotify: "https://open.spotify.com/track/SEU_LINK_AQUI",
        youtube: "https://youtube.com/watch?v=SEU_LINK_AQUI",
        observacoes: "Versão acústica"
      }
    ]
  },
  {
    id: "ensaio",
    nome: "Músicas de Ensaio",
    cor: "#457b9d",
    musicas: [
      {
        id: 4,
        titulo: "Nome da Música 4",
        artista: "Nome do Artista",
        tom: "E",
        pdf: "pdfs/musica4.pdf",
        spotify: "https://open.spotify.com/track/SEU_LINK_AQUI",
        youtube: "https://youtube.com/watch?v=SEU_LINK_AQUI",
        observacoes: ""
      }
    ]
  }
];

// Nome e subtítulo da banda — altere aqui
const bandaInfo = {
  nome: "Banda 2 - THE BEST",
  subtitulo: "Cifras & Repertório da banda",
  corPrimaria: "#ffffff",
  corSecundaria: "#1d3557"
};
