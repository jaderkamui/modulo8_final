const { Lista, Tablero } = require('../models');

async function createLista(req, res) {
  try {
    const { tableroId } = req.params;
    const { nombre, posicion } = req.body;

    const tablero = await Tablero.findOne({
      where: {
        id: tableroId,
        usuarioId: req.usuario.id
      }
    });

    if (!tablero) {
      return res.status(404).json({ error: 'Tablero no encontrado.' });
    }

    const nuevaLista = await Lista.create({
      nombre,
      posicion: posicion || 0,
      tableroId: tablero.id
    });

    res.status(201).json(nuevaLista);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear lista.' });
  }
}

async function updateLista(req, res) {
  try {
    const lista = await Lista.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: Tablero,
          where: { usuarioId: req.usuario.id }
        }
      ]
    });

    if (!lista) {
      return res.status(404).json({ error: 'Lista no encontrada.' });
    }

    lista.nombre = req.body.nombre ?? lista.nombre;
    lista.posicion = req.body.posicion ?? lista.posicion;
    await lista.save();

    res.json(lista);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar lista.' });
  }
}

async function deleteLista(req, res) {
  try {
    const lista = await Lista.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: Tablero,
          where: { usuarioId: req.usuario.id }
        }
      ]
    });

    if (!lista) {
      return res.status(404).json({ error: 'Lista no encontrada.' });
    }

    await lista.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar lista.' });
  }
}

module.exports = {
  createLista,
  updateLista,
  deleteLista
};