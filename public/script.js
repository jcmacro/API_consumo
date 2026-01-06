document.getElementById('searchForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('characterName').value.trim();

  const res = await fetch('/buscar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre })
  });

  const data = await res.json();
  mostrarResultados(data);
});

function mostrarResultados(personajes) {
  const container = document.getElementById('results');
  container.innerHTML = '';

  if (!Array.isArray(personajes) || personajes.length === 0) {
    container.innerHTML = '<p>No se encontraron resultados.</p>';
    return;
  }

  personajes.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p><strong>Especie:</strong> ${p.species}</p>
        <p><strong>Estado:</strong> ${p.status}</p>
        <p><strong>Origen:</strong> ${p.origin?.name ?? 'Desconocido'}</p>
      </div>
    `;
  });
}
