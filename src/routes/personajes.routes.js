const express = require('express');
const router = express.Router();
const controller = require('../controllers/personajes.controller');

// GET - Obtener todos los personajes
router.get('/', controller.obtenerTodos);

// GET - Obtener un personaje por ID
router.get('/:id', controller.obtenerPorId);

// POST - Crear un nuevo personaje
router.post('/', controller.crear);

// PUT - Actualizar un personaje
router.put('/:id', controller.actualizar);

// DELETE - Eliminar un personaje
router.delete('/:id', controller.eliminar);

module.exports = router;