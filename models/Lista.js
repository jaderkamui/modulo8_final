const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lista = sequelize.define('Lista', {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  posicion: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  tableName: 'listas',
  timestamps: true
});

module.exports = Lista;