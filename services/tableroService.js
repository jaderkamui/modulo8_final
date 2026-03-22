const { Tablero, Lista, Tarjeta } = require('../models');

async function obtenerTablerosConDetalle(usuarioId) {
  return await Tablero.findAll({
    where: { usuarioId },
    include: [
      {
        model: Lista,
        include: [Tarjeta]
      }
    ],
    order: [
      ['id', 'ASC'],
      [Lista, 'posicion', 'ASC'],
      [Lista, Tarjeta, 'posicion', 'ASC']
    ]
  });
}

module.exports = {
  obtenerTablerosConDetalle
};