// Importar dependencias
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para procesar JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Ruta POST para buscar personajes
app.post('/buscar', async (req, res) => {
  const { nombre } = req.body;

  // Validación básica
  if (!nombre || nombre.length < 2) {
    return res.status(400).json({ error: 'Ingrese al menos 2 caracteres' });
  }

  try {
    // Consumir la API de Rick and Morty
    const url = `https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(nombre)}`;
    const response = await axios.get(url);

    // Procesar resultados
    const results = response.data?.results ?? [];
    const personajes = results.map(p => ({
      id: p.id,
      name: p.name,
      status: p.status,
      species: p.species,
      origin: p.origin,
      image: p.image
    }));

    res.json(personajes);
  } catch (error) {
    if (error.response?.status === 404) {
      return res.json([]); // sin resultados
    }
    res.status(500).json({ error: 'Error al consultar la API externa' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
