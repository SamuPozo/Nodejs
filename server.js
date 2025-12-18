const express = require('express');
const personajesRoutes = require('./src/routes/personajes.routes');

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use('/api/personajes', personajesRoutes);

// Ruta raíz
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API REST - Personajes Históricos del Franquismo',
        endpoints: {
            'GET /api/personajes': 'Obtener todos los personajes',
            'GET /api/personajes/:id': 'Obtener un personaje por ID',
            'POST /api/personajes': 'Crear un nuevo personaje',
            'PUT /api/personajes/:id': 'Actualizar un personaje',
            'DELETE /api/personajes/:id': 'Eliminar un personaje'
        }
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});