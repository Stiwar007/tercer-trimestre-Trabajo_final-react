import React, { useState, useEffect } from 'react';
import axios from 'axios';

const VerproductoApp = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [filtroBusqueda, setFiltroBusqueda] = useState('');

    const obtenerProductos = async () => {
        try {
            setCargando(true);
            setError('');
            const token = localStorage.getItem('token');

            const response = await axios.get('http://localhost:3001/api/products', {
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            });

            console.log("Datos recibidos:", response.data);

            if (Array.isArray(response.data)) {
                setProductos(response.data);
            } else if (response.data && Array.isArray(response.data.products)) {
                setProductos(response.data.products);
            } else if (response.data && Array.isArray(response.data.productos)) {
                setProductos(response.data.productos);
            } else {
                setProductos([]);
            }
        } catch (err) {
            console.error("Error en la petición:", err);
            setError('No se pudo conectar con el servidor. Verifica el puerto 3001.');
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerProductos();
    }, []);

    const productosFiltrados = productos.filter(prod =>
        prod && prod.name && prod.name.toLowerCase().includes(filtroBusqueda.toLowerCase())
    );

    const añadirAlCarrito = (producto) => {
        if (!producto) return;
        const carritoActual = JSON.parse(localStorage.getItem('carrito')) || [];
        const existe = carritoActual.find(item => item.id === producto.id);

        if (existe) {
            existe.cantidad += 1;
        } else {
            carritoActual.push({ ...producto, cantidad: 1 });
        }

        localStorage.setItem('carrito', JSON.stringify(carritoActual));
        alert(`¡"${producto.name}" se añadió al carrito!`);
    };

    return (
        <div className="bg-slate-50 min-h-screen p-4 sm:p-6">
            <div className="max-w-7xl mx-auto mb-6 md:mb-8">
                <div className="bg-gradient-to-r from-indigo-600 to-violet-700 rounded-2xl md:rounded-3xl p-5 md:p-6 text-white shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
                    <div>
                        <h1 className="text-xl md:text-2xl font-extrabold">¡Explora Nuestra Tienda!</h1>
                        <p className="text-indigo-100 text-xs md:text-sm mt-1">Encuentra los mejores productos a los mejores precios.</p>
                    </div>
                    <div className="w-full md:w-80">
                        <input
                            type="text"
                            placeholder="🔍 Buscar productos..."
                            value={filtroBusqueda}
                            onChange={(e) => setFiltroBusqueda(e.target.value)}
                            className="w-full px-4 py-2.5 md:py-2 rounded-xl bg-white/10 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white text-sm"
                        />
                    </div>
                </div>
            </div>

            {cargando && (
                <div className="text-center py-12 text-slate-400 font-medium">
                    Cargando catálogo...
                </div>
            )}

            {error && (
                <div className="max-w-md mx-auto bg-red-50 text-red-700 p-4 rounded-xl text-center text-sm font-semibold mb-6">
                    {error}
                </div>
            )}

            {!cargando && (
                <div className="max-w-7xl mx-auto">
                    {productosFiltrados.length === 0 ? (
                        <div className="bg-white rounded-2xl p-12 text-center text-slate-400 border border-slate-200">
                            No hay productos disponibles por ahora.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                            {productosFiltrados.map((prod) => (
                                <div key={prod.id || Math.random()} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col justify-between h-[380px]">
                                    <div className="h-44 bg-slate-100 w-full flex items-center justify-center p-2 relative">
                                        {prod.image ? (
                                            <img src={prod.image} alt={prod.name} className="w-full h-full object-contain" />
                                        ) : (
                                            <span className="text-4xl">📦</span>
                                        )}
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-bold text-slate-800 truncate capitalize">{prod.name}</h3>
                                            <p className="text-xs text-slate-400 line-clamp-2 mt-1">{prod.description || 'Sin descripción.'}</p>
                                        </div>
                                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2">
                                            <div>
                                                <span className="text-[10px] text-slate-400 block font-bold">PRECIO</span>
                                                <span className="text-base md:text-lg font-black text-slate-900">${prod.price || 0}</span>
                                            </div>
                                            <button
                                                onClick={() => añadirAlCarrito(prod)}
                                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors"
                                            >
                                                🛒 Agregar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default VerproductoApp;