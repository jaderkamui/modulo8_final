const { Tarjeta, Lista, Tablero } = require('../models');

async function createTarjeta(req, res) {
  try {
    const { listaId } = req.params;
    const { titulo, descripcion, estado, posicion } = req.body;

    const lista = await Lista.findOne({
      where: { id: listaId },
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

    const nuevaTarjeta = await Tarjeta.create({
      titulo,
      descripcion,
      estado: estado || 'pendiente',
      posicion: posicion || 0,
      listaId: lista.id
    });

    res.status(201).json(nuevaTarjeta);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear tarjeta.' });
  }
}

async function updateTarjeta(req, res) {
  try {
    const tarjeta = await Tarjeta.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: Lista,
          include: [
            {
              model: Tablero,
              where: { usuarioId: req.usuario.id }
            }
          ]
        }
      ]
    });

    if (!tarjeta) {
      return res.status(404).json({ error: 'Tarjeta no encontrada.' });
    }

    tarjeta.titulo = req.body.titulo ?? tarjeta.titulo;
    tarjeta.descripcion = req.body.descripcion ?? tarjeta.descripcion;
    tarjeta.estado = req.body.estado ?? tarjeta.estado;
    tarjeta.posicion = req.body.posicion ?? tarjeta.posicion;

    await tarjeta.save();
    res.json(tarjeta);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar tarjeta.' });
  }
}

async function deleteTarjeta(req, res) {
  try {
    const tarjeta = await Tarjeta.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: Lista,
          include: [
            {
              model: Tablero,
              where: { usuarioId: req.usuario.id }
            }
          ]
        }
      ]
    });

    if (!tarjeta) {
      return res.status(404).json({ error: 'Tarjeta no encontrada.' });
    }

    await tarjeta.destroy();
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar tarjeta.' });
  }
}

module.exports = {
  createTarjeta,
  updateTarjeta,
  deleteTarjeta
};