const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Order = sequelize.define('Order', {
    userId: { type: DataTypes.INTEGER, allowNull: false },
    products: { type: DataTypes.JSON, allowNull: false },
    total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: {
        type: DataTypes.ENUM('Pendiente', 'Aprobado', 'Rechazado', 'Enviado', 'Entregado'),
        allowNull: false,
        defaultValue: 'Pendiente'
    }
});

module.exports = Order;