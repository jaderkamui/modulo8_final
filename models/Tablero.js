const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Tablero = sequelize.define('Tablero', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'tableros',
  timestamps: true
});

module.exports = Tablero;