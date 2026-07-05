import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RealizarpedidoApp = () => {
    const [carrito, setCarrito] = useState([]);
    const [procesando, setProcesando] = useState(false);
    const token = localStorage.getItem('token');

    useEffect(() => {
        const carritoGuardado = JSON.parse(localStorage.getItem('carrito')) || [];
        setCarrito(carritoGuardado);
    }, []);

    const cambiarCantidad = (id, cambio) => {
        const nuevoCarrito = carrito.map(item => {
            if (item.id === id) {
                const nuevaCantidad = item.cantidad + cambio;
                if (nuevaCantidad < 1) return item;
                if (item.stock && nuevaCantidad > item.stock) {
                    alert(`Lo sentimos, solo quedan ${item.stock} unidades.`);
                    return item;
                }
                return { ...item, cantidad: nuevaCantidad };
            }
            return item;
        });
        setCarrito(nuevoCarrito);
        localStorage.setItem('carrito', JSON.stringify(nuevoCarrito));
    };

    const eliminarDelCarrito = (id) => {
        const nuevoCarrito = carrito.filter(item => item.id !== id);
        setCarrito(nuevoCarrito);
        localStorage.setItem('carrito', JSON.stringify(nuevoCarrito));
    };

    const subtotal = carrito.reduce((acc, item) => acc + (item.price * item.cantidad), 0);
    const envio = carrito.length > 0 ? 150 : 0;
    const total = subtotal + envio;

    const gestionarPedido = async () => {
        if (carrito.length === 0) return;

        try {
            setProcesando(true);

            const itemsProcesados = carrito.map(item => ({
                id: item.id,
                productId: item.id,
                product_id: item.id,
                quantity: item.cantidad,
                cantidad: item.cantidad,
                price: item.price,
                precio: item.price
            }));

            const payload = {
                items: itemsProcesados,
                products: itemsProcesados,
                productos: itemsProcesados,
                totalPrice: total,
                total: total
            };

            await axios.post('http://localhost:3001/api/orders', payload, {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            });

            alert(' ¡Tu pedido ha sido realizado con éxito!');
            setCarrito([]);
            localStorage.removeItem('carrito');

        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || err.response?.data?.error || 'Hubo un problema al procesar tu pedido.');
        } finally {
            setProcesando(false);
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen p-3 sm:p-6 md:p-8">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-xl sm:text-2xl font-black text-slate-800 mb-6 flex items-center gap-2">
                    🛒 Tu Carrito de Compras
                </h2>

                {carrito.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-200 p-12 sm:p-16 text-center shadow-sm">
                        <span className="text-5xl sm:text-6xl mb-4 block">🛍️</span>
                        <h3 className="text-base sm:text-lg font-bold text-slate-700">Tu carrito está vacío</h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1">Regresa al catálogo para añadir artículos.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">

                        <div className="lg:col-span-2 space-y-4">
                            {carrito.map((item) => (
                                <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">

                                    <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto flex-1 min-w-0">
                                        <div className="w-16 h-16 md:w-20 md:h-20 bg-slate-50 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-1.5 border border-slate-100">
                                            {item.image ? (
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                            ) : (
                                                <span className="text-xl">📦</span>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-slate-800 text-sm sm:text-base truncate capitalize">{item.name}</h4>
                                            <p className="text-[11px] sm:text-xs text-slate-400 line-clamp-1 mt-0.5">{item.description || 'Sin descripción'}</p>
                                            <span className="text-indigo-600 font-extrabold text-xs sm:text-sm block mt-1">${item.price} c/u</span>
                                        </div>
                                    </div>

                                    <div className="flex flex-row items-center justify-between md:justify-end gap-3 sm:gap-4 w-full md:w-auto border-t md:border-none pt-3 md:pt-0">

                                        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 flex-shrink-0">
                                            <button
                                                onClick={() => cambiarCantidad(item.id, -1)}
                                                className="w-8 h-8 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm shadow-xs transition-colors cursor-pointer"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center font-bold text-sm text-slate-800">{item.cantidad}</span>
                                            <button
                                                onClick={() => cambiarCantidad(item.id, 1)}
                                                className="w-8 h-8 rounded-lg bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm shadow-xs transition-colors cursor-pointer"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div className="flex items-center gap-2 sm:gap-4 ml-auto md:ml-0">
                                            <div className="text-right min-w-[70px] sm:min-w-[90px] flex-shrink-0">
                                                <span className="text-slate-900 font-black text-sm sm:text-base md:text-lg">${item.price * item.cantidad}</span>
                                            </div>

                                            <button
                                                onClick={() => eliminarDelCarrito(item.id)}
                                                className="text-red-500 hover:text-red-600 hover:bg-red-50 p-2 rounded-xl transition-all cursor-pointer text-sm sm:text-base flex-shrink-0"
                                            >
                                                🗑️
                                            </button>
                                        </div>
                                    </div>

                                </div>
                            ))}
                        </div>

                        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-5 lg:sticky lg:top-6">
                            <h3 className="font-bold text-slate-800 text-base sm:text-lg border-b border-slate-100 pb-3">Resumen de Compra</h3>

                            <div className="space-y-3 text-xs sm:text-sm">
                                <div className="flex justify-between text-slate-500">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-slate-800">${subtotal}</span>
                                </div>
                                <div className="flex justify-between text-slate-500">
                                    <span>Costo de Envío</span>
                                    <span className="font-semibold text-slate-800">${envio}</span>
                                </div>
                                <hr className="border-slate-100" />
                                <div className="flex justify-between items-center pt-1">
                                    <span className="font-bold text-slate-800">Total a Pagar</span>
                                    <span className="font-black text-indigo-600 text-lg sm:text-xl">${total}</span>
                                </div>
                            </div>

                            <button
                                onClick={gestionarPedido}
                                disabled={procesando}
                                className="w-full py-3 sm:py-3.5 px-4 text-center text-white text-xs sm:text-sm font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400"
                            >
                                {procesando ? 'Procesando...' : '🚀 Confirmar y Realizar Pedido'}
                            </button>
                        </div>

                    </div>
                )}
            </div>
        </div>
    );
};

export default RealizarpedidoApp;