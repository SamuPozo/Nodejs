const data = require('../data/personajes.data');

// GET - Obtener todos los personajes
const obtenerTodos = (req, res) => {
    res.json({
        total: data.personajes.length,
        personajes: data.personajes
    });
};

// GET - Obtener un personaje por ID
const obtenerPorId = (req, res) => {
    const id = parseInt(req.params.id);
    const personaje = data.personajes.find(p => p.id === id);

    if (!personaje) {
        return res.status(404).json({ error: 'Personaje no encontrado' });
    }

    res.json(personaje);
};

// POST - Crear un nuevo personaje
const crear = (req, res) => {
    const { nombre, cargo, periodo, descripcion } = req.body;

    if (!nombre || !cargo) {
        return res.status(400).json({ error: 'Nombre y cargo son obligatorios' });
    }

    const nuevoPersonaje = {
        id: data.nextId++,
        nombre,
        cargo,
        periodo: periodo || 'No especificado',
        descripcion: descripcion || 'Sin descripción'
    };

    data.personajes.push(nuevoPersonaje);
    res.status(201).json(nuevoPersonaje);
};

// PUT - Actualizar un personaje
const actualizar = (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.personajes.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Personaje no encontrado' });
    }

    const { nombre, cargo, periodo, descripcion } = req.body;

    data.personajes[index] = {
        id,
        nombre: nombre || data.personajes[index].nombre,
        cargo: cargo || data.personajes[index].cargo,
        periodo: periodo || data.personajes[index].periodo,
        descripcion: descripcion || data.personajes[index].descripcion
    };

    res.json(data.personajes[index]);
};

// DELETE - Eliminar un personaje
const eliminar = (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.personajes.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Personaje no encontrado' });
    }

    const eliminado = data.personajes.splice(index, 1);
    res.json({
        mensaje: 'Personaje eliminado correctamente',
        personaje: eliminado[0]
    });
};

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};