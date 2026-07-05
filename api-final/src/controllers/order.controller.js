const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

exports.createOrder = async (req, res) => {
    try {
        const { products, total } = req.body;

        if (!products || products.length === 0) {
            return res.status(400).json({ message: 'No hay productos en el pedido' });
        }

        for (const item of products) {
            const idBuscar = item.id || item.productId;
            const productoDb = await Product.findByPk(idBuscar);

            if (!productoDb) {
                return res.status(404).json({ message: `El producto con ID ${idBuscar} no existe.` });
            }

            if (productoDb.stock < item.quantity) {
                return res.status(400).json({
                    message: `Stock insuficiente para "${productoDb.name}". Stock disponible: ${productoDb.stock}`
                });
            }
        }

        const order = await Order.create({
            userId: req.user.id,
            products,
            total
        });

        for (const item of products) {
            const idBuscar = item.id || item.productId;
            const productoDb = await Product.findByPk(idBuscar);

            const nuevoStock = productoDb.stock - item.quantity;

            await productoDb.update({ stock: nuevoStock });
        }

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [{
                model: User,
                attributes: ['name', 'email', 'phone', 'address']
            }],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findByPk(req.params.id, {
            include: [{
                model: User,
                attributes: ['name', 'email', 'phone', 'address']
            }]
        });

        if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByPk(req.params.id);

        if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });

        await order.update({ status });
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};