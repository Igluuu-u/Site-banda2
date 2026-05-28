// ============================================================
//  app.js — lógica principal do site de cifras
// ============================================================

// --- Aplica dados da banda no header ---
document.getElementById("nome-banda").textContent = bandaInfo.nome;
document.getElementById("subtitulo-banda").textContent = bandaInfo.subtitulo;
document.documentElement.style.setProperty("--cor-primaria", bandaInfo.corPrimaria);
document.documentElement.style.setProperty("--cor-secundaria", bandaInfo.corSecundaria);
document.title = bandaInfo.nome + " — Cifras";

// --- Referências ao DOM ---
const conteudo = document.getElementById("conteudo");
const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalArtista = document.getElementById("modal-artista");
const modalTom = document.getElementById("modal-tom");
const modalObs = document.getElementById("modal-obs");
const linkSpotify = document.getElementById("link-spotify");
const linkYoutube = document.getElementById("link-youtube");
const linkPdfDownload = document.getElementById("link-pdf-download");
const modalPdf = document.getElementById("modal-pdf");
const pdfLoading = document.getElementById("pdf-loading");
const pdfErro = document.getElementById("pdf-erro");
const linkDownloadPdf = document.getElementById("link-download-pdf");
const buscaInput = document.getElementById("busca");

// --- Renderiza as playlists ---
function renderPlaylists(filtro = "") {
  conteudo.innerHTML = "";
  const termo = filtro.toLowerCase().trim();

  playlists.forEach(playlist => {
    const musicasFiltradas = playlist.musicas.filter(m => {
      if (!termo) return true;
      return (
        m.titulo.toLowerCase().includes(termo) ||
        m.artista.toLowerCase().includes(termo) ||
        m.tom.toLowerCase().includes(termo)
      );
    });

    // Se há busca ativa e nenhuma música bate, pula a seção
    if (termo && musicasFiltradas.length === 0) return;

    const secao = document.createElement("section");
    secao.className = "playlist-secao";
    secao.style.setProperty("--playlist-cor", playlist.cor);

    const titulo = document.createElement("h2");
    titulo.className = "playlist-titulo";
    titulo.textContent = playlist.nome;
    secao.appendChild(titulo);

    if (musicasFiltradas.length === 0) {
      const vazia = document.createElement("p");
      vazia.className = "playlist-vazia";
      vazia.textContent = "Nenhuma música ainda.";
      secao.appendChild(vazia);
    } else {
      const lista = document.createElement("div");
      lista.className = "lista-musicas";

      musicasFiltradas.forEach(musica => {
        const card = criarCard(musica, playlist.cor);
        lista.appendChild(card);
      });

      secao.appendChild(lista);
    }

    conteudo.appendChild(secao);
  });

  // Se busca ativa sem resultados
  if (termo && conteudo.innerHTML === "") {
    conteudo.innerHTML = `<p style="color: var(--cor-texto-muted); text-align:center; padding: 3rem 0;">Nenhuma música encontrada para "<strong>${filtro}</strong>"</p>`;
  }
}

// --- Cria um card de música ---
function criarCard(musica, cor) {
  const card = document.createElement("div");
  card.className = "card-musica";
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-label", `Abrir cifra de ${musica.titulo}`);
  card.style.setProperty("--playlist-cor", cor);

  card.innerHTML = `
    <div class="card-tom">${musica.tom}</div>
    <div class="card-info">
      <div class="card-titulo">${musica.titulo}</div>
      <div class="card-artista">${musica.artista}</div>
    </div>
    <div class="card-seta">›</div>
  `;

  card.addEventListener("click", () => abrirModal(musica));
  card.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") abrirModal(musica);
  });

  return card;
}

// --- Abre o modal com a música selecionada ---
function abrirModal(musica) {
  modalTitulo.textContent = musica.titulo;
  modalArtista.textContent = musica.artista;
  modalTom.textContent = musica.tom;
  modalObs.textContent = musica.observacoes || "";

  // Links externos
  linkSpotify.href = musica.spotify || "#";
  linkYoutube.href = musica.youtube || "#";

  if (!musica.spotify) linkSpotify.style.display = "none";
  else linkSpotify.style.display = "";

  if (!musica.youtube) linkYoutube.style.display = "none";
  else linkYoutube.style.display = "";

  // Botão de download do PDF
  if (musica.pdf) {
    linkPdfDownload.href = musica.pdf;
    linkPdfDownload.download = musica.titulo + ".pdf";
    linkPdfDownload.style.display = "";
  } else {
    linkPdfDownload.style.display = "none";
  }

  // PDF
  pdfLoading.classList.remove("oculto");
  modalPdf.classList.add("oculto");
  pdfErro.classList.add("oculto");

  if (musica.pdf) {
    modalPdf.src = "";
    linkDownloadPdf.href = musica.pdf;

    // Tenta carregar o PDF
    modalPdf.onload = () => {
      pdfLoading.classList.add("oculto");
      modalPdf.classList.remove("oculto");
    };

    modalPdf.onerror = () => {
      pdfLoading.classList.add("oculto");
      pdfErro.classList.remove("oculto");
    };

    // Pequeno delay para garantir que o iframe seja resetado
    setTimeout(() => {
      modalPdf.src = musica.pdf;
    }, 50);

    // Fallback: se depois de 4s ainda carregando, mostra erro
    setTimeout(() => {
      if (!modalPdf.classList.contains("oculto")) return;
      if (pdfLoading.classList.contains("oculto")) return;
      pdfLoading.classList.add("oculto");
      pdfErro.classList.remove("oculto");
    }, 4000);

  } else {
    pdfLoading.classList.add("oculto");
    pdfErro.classList.remove("oculto");
    pdfErro.innerHTML = "Nenhuma cifra em PDF cadastrada para esta música.";
  }

  modal.classList.remove("oculto");
  document.body.style.overflow = "hidden";
}

// --- Fecha o modal ---
function fecharModal() {
  modal.classList.add("oculto");
  document.body.style.overflow = "";
  modalPdf.src = "";
}

document.getElementById("btn-fechar").addEventListener("click", fecharModal);
document.getElementById("fechar-overlay").addEventListener("click", fecharModal);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") fecharModal();
});

// --- Busca em tempo real ---
buscaInput.addEventListener("input", () => {
  renderPlaylists(buscaInput.value);
});

// --- Inicializa ---
renderPlaylists();
