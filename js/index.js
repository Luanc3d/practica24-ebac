document.getElementById("searchForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = document.getElementById("searchInput").value.trim();
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  if (!query) return;

  try {
    const response = await axios.get(`https://api.tvmaze.com/search/shows?q=${query}`);
    const shows = response.data;

    if (shows.length === 0) {
      resultsDiv.innerHTML = "<p>No se encontraron resultados.</p>";
      return;
    }

    shows.forEach(item => {
      const show = item.show;
      const card = document.createElement("article");
      card.classList.add("show-card");

      card.innerHTML = `
        <h2>${show.name}</h2>
        ${show.image ? `<img src="${show.image.medium}" alt="${show.name}" />` : ""}
        <p>${show.summary || "Sin resumen disponible."}</p>
        <a href="show.html?id=${show.id}">Ver detalles</a>
      `;

      resultsDiv.appendChild(card);
    });
  } catch (error) {
    console.error("Error al buscar series:", error);
    resultsDiv.innerHTML = "<p>Ocurrió un error al buscar.</p>";
  }
});
