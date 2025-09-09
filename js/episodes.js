const params = new URLSearchParams(window.location.search);
const showId = params.get("id");
const episodeList = document.getElementById("episodeList");

async function loadEpisodes(id) {
  try {
    const response = await axios.get(`https://api.tvmaze.com/shows/${id}/episodes`);
    const episodes = response.data;

    if (episodes.length === 0) {
      episodeList.innerHTML = "<li>No hay episodios disponibles.</li>";
      return;
    }

    episodeList.innerHTML = episodes.map(ep => `
      <div class="episode-card">
        <h3>${ep.name}</h3>
        ${ep.image ? `<img src="${ep.image.medium}" alt="${ep.name}" />` : `<div class="no-image">Sin imagen</div>`}
        <p><strong>Temporada:</strong> ${ep.season} — <strong>Episodio:</strong> ${ep.number}</p>
        <p>${ep.summary || "Sin resumen disponible."}</p>
      </div>
    `).join("");
  } catch (error) {
    episodeList.innerHTML = "<li>Error al cargar los episodios.</li>";
    console.error("Error al obtener episodios:", error);
  }
}

if (showId) {
  loadEpisodes(showId);
} else {
  episodeList.innerHTML = "<li>ID de serie no encontrado.</li>";
}
