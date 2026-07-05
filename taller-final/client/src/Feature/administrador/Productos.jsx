import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ProductosApp = () => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const [modalAbierto, setModalAbierto] = useState(false);
    const [editandoId, setEditandoId] = useState(null);
    const [datosForm, setDatosForm] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        image: ''
    });

    const token = localStorage.getItem('token');

    const obtenerProductos = async () => {
        try {
            setCargando(true);
            setError('');
            const response = await axios.get('http://localhost:3001/api/products', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setProductos(Array.isArray(response.data) ? response.data : response.data.products || []);
        } catch (err) {
            setError('No se pudieron cargar los productos de la tienda.');
            console.error(err);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerProductos();
    }, []);

    const handleChange = (e) => {
        setDatosForm({ ...datosForm, [e.target.id]: e.target.value });
    };

    const abrirModalCrear = () => {
        setEditandoId(null);
        setDatosForm({ name: '', description: '', price: '', stock: '', image: '' });
        setModalAbierto(true);
    };

    const abrirModalEditar = (prod) => {
        setEditandoId(prod.id);
        setDatosForm({
            name: prod.name || '',
            description: prod.description || '',
            price: prod.price || '',
            stock: prod.stock || '',
            image: prod.image || ''
        });
        setModalAbierto(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...datosForm,
                price: Number(datosForm.price),
                stock: Number(datosForm.stock)
            };

            if (editandoId) {
                await axios.put(`http://localhost:3001/api/products/${editandoId}`, payload, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            } else {
                await axios.post('http://localhost:3001/api/products', payload, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            }

            setModalAbierto(false);
            obtenerProductos();
        } catch (err) {
            alert(err.response?.data?.message || 'Error al procesar el producto.');
        }
    };

    const eliminarProducto = async (id, nombre) => {
        if (window.confirm(`¿Seguro que deseas eliminar definitivamente "${nombre}"?`)) {
            try {
                await axios.delete(`http://localhost:3001/api/products/${id}`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                obtenerProductos();
            } catch (err) {
                alert('No se pudo eliminar el producto del catálogo.');
            }
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen p-3 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-slate-200 mb-6 sm:mb-8 gap-4">
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800">Catálogo de Productos</h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">Visualiza, edita, elimina o crea nuevos artículos para tu tienda.</p>
                </div>
                <button
                    onClick={abrirModalCrear}
                    className="w-full sm:w-auto justify-center px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-indigo-100 cursor-pointer flex items-center gap-2"
                >
                    ➕ Añadir Producto
                </button>
            </div>

            {cargando && <div className="text-center py-12 font-medium text-slate-400 animate-pulse text-sm">Cargando inventario...</div>}
            {error && <div className="p-4 bg-red-50 text-red-600 border border-red-100 rounded-xl text-center text-xs sm:text-sm font-semibold mb-6">{error}</div>}

            {!cargando && !error && (
                productos.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 sm:p-16 text-center text-sm text-slate-400">
                        No tienes productos registrados. ¡Dale click a "Añadir Producto" para empezar!
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {productos.map((prod) => (
                            <div key={prod.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
                                <div>
                                    <div className="h-40 sm:h-44 bg-slate-100 w-full flex items-center justify-center overflow-hidden border-b border-slate-100">
                                        {prod.image ? (
                                            <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="text-3xl sm:text-4xl">📦</span>
                                        )}
                                    </div>
                                    <div className="p-4 space-y-2">
                                        <h3 className="font-bold text-slate-800 text-sm sm:text-base truncate capitalize">{prod.name}</h3>
                                        <p className="text-xs text-slate-500 line-clamp-2 h-8">{prod.description || 'Sin descripción'}</p>
                                        <div className="flex items-center justify-between pt-2">
                                            <span className="text-indigo-600 font-extrabold text-base sm:text-lg">${prod.price}</span>
                                            <span className={`text-[11px] sm:text-xs px-2 py-0.5 rounded-md font-semibold border ${prod.stock > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                                                Stock: {prod.stock}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-100 flex gap-2">
                                    <button
                                        onClick={() => abrirModalEditar(prod)}
                                        className="flex-1 py-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                                    >
                                        ✏️ Editar
                                    </button>
                                    <button
                                        onClick={() => eliminarProducto(prod.id, prod.name)}
                                        className="py-2 px-3.5 bg-red-50 border border-red-200 hover:bg-red-100 text-red-600 text-xs font-bold rounded-lg transition-colors cursor-pointer"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )
            )}

            {modalAbierto && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-50 p-3 sm:p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl border border-slate-100 animate-in fade-in zoom-in-95 duration-150 max-h-[calc(100vh-2rem)] flex flex-col">

                        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-100 flex-shrink-0">
                            <h3 className="text-base sm:text-lg font-bold text-slate-800">
                                {editandoId ? '✏️ Modificar Producto' : '📦 Registrar Nuevo Producto'}
                            </h3>
                            <button
                                onClick={() => setModalAbierto(false)}
                                className="text-slate-400 hover:text-slate-600 text-lg font-bold cursor-pointer p-1"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto flex-1">
                            <div className="flex flex-col gap-1">
                                <label htmlFor="name" className="text-[11px] font-bold text-slate-500 uppercase">Nombre</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={datosForm.name}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
                                    required
                                />
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="description" className="text-[11px] font-bold text-slate-500 uppercase">Descripción</label>
                                <textarea
                                    id="description"
                                    value={datosForm.description}
                                    onChange={handleChange}
                                    rows="2"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
                                    required
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="price" className="text-[11px] font-bold text-slate-500 uppercase">Precio ($)</label>
                                    <input
                                        type="number"
                                        id="price"
                                        value={datosForm.price}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
                                        required
                                    />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <label htmlFor="stock" className="text-[11px] font-bold text-slate-500 uppercase">Stock</label>
                                    <input
                                        type="number"
                                        id="stock"
                                        value={datosForm.stock}
                                        onChange={handleChange}
                                        min="0"
                                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-1">
                                <label htmlFor="image" className="text-[11px] font-bold text-slate-500 uppercase">URL de Imagen</label>
                                <input
                                    type="url"
                                    id="image"
                                    value={datosForm.image}
                                    onChange={handleChange}
                                    placeholder="https://ejemplo.com/foto.jpg"
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6 flex-shrink-0">
                                <button
                                    type="button"
                                    onClick={() => setModalAbierto(false)}
                                    className="px-4 py-2 border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold rounded-lg hover:bg-slate-100 cursor-pointer"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded-lg shadow-sm cursor-pointer"
                                >
                                    {editandoId ? 'Guardar Cambios' : 'Crear Producto'}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductosApp;