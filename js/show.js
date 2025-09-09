const params = new URLSearchParams(window.location.search);
const showId = params.get("id");
const showDetails = document.getElementById("showDetails");

async function loadShowDetails(id) {
  try {
    const response = await axios.get(`https://api.tvmaze.com/shows/${id}`);
    const show = response.data;

    showDetails.innerHTML = `
      <div class="image-box">
      <h2>${show.name}</h2>
         ${show.image ? `<img src="${show.image.medium}" alt="${show.name}" />` : ""}
      <p><strong>Género:</strong> ${show.genres.join(", ") || "N/A"}</p>
      <p><strong>Idioma:</strong> ${show.language}</p>
      <p><strong>Estado:</strong> ${show.status}</p>
      <p><strong>Resumen:</strong> ${show.summary || "Sin resumen disponible."}</p>
      </div>
    `;

        const episodesLink = document.createElement("a");
        episodesLink.href = `episodes.html?id=${show.id}`;
        episodesLink.textContent = "Ver episodios";
        episodesLink.classList.add("episodes-link");

        showDetails.appendChild(episodesLink);
  } catch (error) {
    showDetails.innerHTML = "<p>Error al cargar los detalles.</p>";
    console.error(error);
  }
}

if (showId) {
  loadShowDetails(showId);
} else {
  showDetails.innerHTML = "<p>ID de serie no encontrado.</p>";
}
