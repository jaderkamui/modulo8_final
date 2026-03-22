const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Tarjeta = sequelize.define('Tarjeta', {
  titulo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pendiente'
  },
  posicion: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'tarjetas',
  timestamps: true
});

module.exports = Tarjeta;