const { Tablero } = require('../models');
const { obtenerTablerosConDetalle } = require('../services/tableroService');

async function getTableros(req, res) {
  try {
    const tableros = await obtenerTablerosConDetalle(req.usuario.id);
    res.json(tableros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tableros.' });
  }
}

async function getTableroById(req, res) {
  try {
    const tablero = await Tablero.findOne({
      where: {
        id: req.params.id,
        usuarioId: req.usuario.id
      }
    });

    if (!tablero) {
      return res.status(404).json({ error: 'Tablero no encontrado.' });
    }

    res.json(tablero);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener tablero.' });
  }
}

async function createTablero(req, res) {
  try {
    const { nombre, descripcion } = req.body;

    if (!nombre) {
      return res.status(400).json({ error: 'El nombre es obligatorio.' });
    }

    const nuevoTablero = await Tablero.create({
      nombre,
      descripcion,
      usuarioId: req.usuario.id
    });

    res.status(201).json(nuevoTablero);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear tablero.' });
  }
}

async function updateTablero(req, res) {
  try {
    const { nombre, descripcion } = req.body;

    const tablero = await Tablero.findOne({
      where: {
        id: req.params.id,
        usuarioId: req.usuario.id
      }
    });

    if (!tablero) {
      return res.status(404).json({ error: 'Tablero no encontrado.' });
    }

    tablero.nombre = nombre ?? tablero.nombre;
    tablero.descripcion = descripcion ?? tablero.descripcion;
    await tablero.save();

    res.json(tablero);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar tablero.' });
  }
}

async function deleteTablero(req, res) {
  try {
    const filasEliminadas = await Tablero.destroy({
      where: {
        id: req.params.id,
        usuarioId: req.usuario.id
      }
    });

    if (!filasEliminadas) {
      return res.status(404).json({ error: 'Tablero no encontrado.' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar tablero.' });
  }
}

module.exports = {
  getTableros,
  getTableroById,
  createTablero,
  updateTablero,
  deleteTablero
};