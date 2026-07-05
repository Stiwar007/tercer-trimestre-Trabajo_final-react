import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DetallePedido = () => {
    const [pedidos, setPedidos] = useState([]);
    const [productosTienda, setProductosTienda] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [pedidoExpandido, setPedidoExpandido] = useState(null);

    const inicializarDatos = async () => {
        try {
            setCargando(true);
            setError('');
            const token = localStorage.getItem('token');

            if (!token) {
                setError('No se encontró una sesión activa. Por favor, cierra sesión e ingresa nuevamente.');
                setCargando(false);
                return;
            }

            const resPedidos = await axios.get('http://localhost:3001/api/orders/user', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            let listaProductos = [];
            try {
                const resProductos = await axios.get('http://localhost:3001/api/products');
                listaProductos = Array.isArray(resProductos.data) ? resProductos.data : resProductos.data.products || [];
                setProductosTienda(listaProductos);
            } catch (errProd) {
                console.error("No se pudo cargar el catálogo para hacer match de imágenes:", errProd);
            }

            console.log("Datos de órdenes:", resPedidos.data);

            if (Array.isArray(resPedidos.data)) {
                setPedidos(resPedidos.data);
            } else if (resPedidos.data && Array.isArray(resPedidos.data.orders)) {
                setPedidos(resPedidos.data.orders);
            } else {
                setPedidos([]);
                setError('El formato de las órdenes no es válido.');
            }

        } catch (err) {
            console.error("Error completo:", err);
            setError(`Error al cargar el historial: ${err.response?.data?.message || err.message}`);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        inicializarDatos();
    }, []);

    const formatearFecha = (fechaString) => {
        if (!fechaString) return 'Fecha no disponible';
        const fecha = new Date(fechaString);
        return fecha.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    };

    const toggleExpandir = (id) => {
        setPedidoExpandido(pedidoExpandido === id ? null : id);
    };

    return (
        <div className="bg-slate-50 min-h-screen p-3 sm:p-6 md:p-8">
            <div className="max-w-4xl mx-auto">

                <div className="mb-6">
                    <h2 className="text-xl sm:text-2xl font-black text-slate-800 flex items-center gap-2">
                        📜 Mi Historial de Pedidos
                    </h2>
                    <p className="text-slate-400 text-xs sm:text-sm mt-1">Revisa el estado de tus compras y el desglose de tus órdenes.</p>
                </div>

                {cargando && (
                    <div className="text-center py-16 text-slate-400 font-medium animate-pulse">
                        Cargando tu historial...
                    </div>
                )}

                {error && (
                    <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-2xl text-center text-sm font-semibold mb-6">
                        {error}
                    </div>
                )}

                {!cargando && !error && (
                    pedidos.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-slate-200 p-12 sm:p-16 text-center shadow-sm">
                            <span className="text-5xl sm:text-6xl mb-4 block">📦</span>
                            <h3 className="text-base sm:text-lg font-bold text-slate-700">Aún no tienes pedidos registrados</h3>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {pedidos.map((pedido) => {
                                const esExpandido = pedidoExpandido === pedido.id;
                                const listaArticulos = pedido.products || [];

                                return (
                                    <div key={pedido.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                                        <div
                                            onClick={() => toggleExpandir(pedido.id)}
                                            className="p-4 sm:p-5 flex flex-row items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 select-none"
                                        >
                                            <div className="space-y-1 min-w-0">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="font-extrabold text-sm sm:text-base text-slate-800">Orden #{pedido.id}</span>
                                                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-amber-50 text-amber-600 border border-amber-100">
                                                        {pedido.status || 'Pendiente'}
                                                    </span>
                                                </div>
                                                <p className="text-[11px] sm:text-xs text-slate-400">Realizado el {formatearFecha(pedido.createdAt)}</p>
                                            </div>

                                            <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
                                                <div className="text-right">
                                                    <span className="text-[10px] sm:text-xs text-slate-400 block font-medium">Monto Total</span>
                                                    <span className="text-sm sm:text-base text-slate-950 font-black">${pedido.total || 0}</span>
                                                </div>
                                                <span className={`text-slate-400 text-xs transition-transform duration-200 ${esExpandido ? 'rotate-180' : ''}`}>
                                                    ▼
                                                </span>
                                            </div>
                                        </div>

                                        {esExpandido && (
                                            <div className="bg-slate-50/60 border-t border-slate-100 p-4 sm:p-5 space-y-3">
                                                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Artículos incluidos:</h4>

                                                {listaArticulos.length > 0 ? (
                                                    <div className="divide-y divide-slate-100 bg-white rounded-xl border border-slate-200/60 overflow-hidden">
                                                        {listaArticulos.map((item, index) => {
                                                            const idBuscar = item.productId || item.id || item.product?.id;
                                                            const productoEncontrado = productosTienda.find(p => String(p.id) === String(idBuscar));

                                                            const nombreProducto = productoEncontrado?.name || item.name || `Producto ID: ${idBuscar}`;
                                                            let imagenRuta = productoEncontrado?.image || item.image || null;
                                                            const precioUnitario = productoEncontrado?.price || item.price || 0;
                                                            const cantidadItem = item.quantity || item.cantidad || 1;

                                                            if (imagenRuta && !imagenRuta.startsWith('http') && !imagenRuta.startsWith('data:')) {
                                                                imagenRuta = `http://localhost:3001${imagenRuta.startsWith('/') ? '' : '/'}${imagenRuta}`;
                                                            }

                                                            return (
                                                                <div key={index} className="p-3 flex items-center justify-between gap-3 text-xs sm:text-sm">
                                                                    <div className="flex items-center gap-2.5 min-w-0">
                                                                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-slate-100 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 border">
                                                                            {imagenRuta ? (
                                                                                <img src={imagenRuta} alt="" className="w-full h-full object-cover" />
                                                                            ) : (
                                                                                <span className="text-lg sm:text-xl">📦</span>
                                                                            )}
                                                                        </div>
                                                                        <div className="min-w-0 truncate">
                                                                            <p className="font-semibold text-slate-800 capitalize truncate max-w-[150px] sm:max-w-none">{nombreProducto}</p>
                                                                            <span className="text-[11px] sm:text-xs text-slate-400">Cantidad: {cantidadItem}</span>
                                                                        </div>
                                                                    </div>
                                                                    <div className="text-right font-bold text-slate-800 flex-shrink-0">
                                                                        ${precioUnitario * cantidadItem}
                                                                    </div>
                                                                </div>
                                                            );
                                                        })}
                                                    </div>
                                                ) : (
                                                    <p className="text-xs text-slate-400 italic">No hay detalles disponibles.</p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default DetallePedido;