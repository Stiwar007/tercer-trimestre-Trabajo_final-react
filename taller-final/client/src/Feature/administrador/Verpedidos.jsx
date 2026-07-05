import React, { useEffect, useState } from 'react';
import axios from 'axios';

const VerpedidosApp = () => {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [exito, setExito] = useState('');
    const [guardandoId, setGuardandoId] = useState(null);

    const estadosDisponibles = ['Pendiente', 'Aprobado', 'Rechazado', 'Enviado', 'Entregado'];

    const obtenerPedidos = async () => {
        try {
            setCargando(true);
            setError('');
            const token = localStorage.getItem('token');

            const response = await axios.get('http://localhost:3001/api/orders', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            setPedidos(response.data);
            setCargando(false);
        } catch (err) {
            setError(err.response?.data?.message || 'No se pudieron cargar los pedidos globales.');
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerPedidos();
    }, []);
    const cambiarEstadoPedido = async (id, nuevoEstado) => {
        try {
            setGuardandoId(id);
            setError('');
            setExito('');
            const token = localStorage.getItem('token');

            await axios.put(`http://localhost:3001/api/orders/${id}/status`,
                { status: nuevoEstado },
                { headers: { 'Authorization': `Bearer ${token}` } }
            );

            setPedidos(pedidos.map(p => p.id === id ? { ...p, status: nuevoEstado } : p));
            setExito(`El pedido #${id} fue actualizado a "${nuevoEstado}" de forma correcta.`);

            setTimeout(() => setExito(''), 3000);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || `Error al actualizar el estado del pedido #${id}`);
        } finally {
            setGuardandoId(null);
        }
    };

    const formatearMoneda = (valor) => {
        return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(valor);
    };

    return (
        <div className="bg-white rounded-2xl shadow-md p-8 border border-slate-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-4 mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Gestión de Pedidos Globales</h2>
                    <p className="text-sm text-slate-500 mt-1">Monitorea y actualiza todas las órdenes de compra del sistema.</p>
                </div>
                <button
                    onClick={obtenerPedidos}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-all cursor-pointer"
                >
                    🔄 Actualizar Pedidos
                </button>
            </div>

            {exito && (
                <div className="p-4 mb-4 text-sm text-green-800 bg-green-50 border border-green-100 rounded-xl font-semibold">
                    {exito}
                </div>
            )}
            {error && (
                <div className="p-4 mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl font-medium text-center">
                    {error}
                </div>
            )}

            {cargando && (
                <div className="text-center py-12 text-slate-500 font-medium animate-pulse">
                    Cargando historial de pedidos...
                </div>
            )}

            {!cargando && !error && (
                <div className="overflow-x-auto rounded-xl border border-slate-100">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-400 uppercase text-xs font-bold tracking-wider border-b border-slate-100">
                                <th className="px-6 py-4">ID Orden</th>
                                <th className="px-6 py-4">Cliente</th>
                                <th className="px-6 py-4">Fecha</th>
                                <th className="px-6 py-4">Total</th>
                                <th className="px-6 py-4 text-center">Estado Actual</th>
                                <th className="px-6 py-4 text-right">Acción Admin</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                            {pedidos.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-slate-400 font-medium">
                                        No se registran pedidos en la tienda aún.
                                    </td>
                                </tr>
                            ) : (
                                pedidos.map((pedido) => (
                                    <tr key={pedido.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 font-mono text-xs font-bold text-indigo-600">
                                            #{pedido.id}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-bold block text-slate-700">{pedido.User?.name || 'Invitado'}</span>
                                            <span className="text-xs text-slate-400 block">{pedido.User?.email || 'S/E'}</span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-500">
                                            {new Date(pedido.createdAt).toLocaleDateString('es-ES')}
                                        </td>
                                        <td className="px-6 py-4 font-bold text-slate-800">
                                            {formatearMoneda(pedido.total)}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold border uppercase tracking-wider ${pedido.status === 'Aprobado' || pedido.status === 'Entregado'
                                                ? 'bg-green-50 text-green-700 border-green-100'
                                                : pedido.status === 'Rechazado'
                                                    ? 'bg-red-50 text-red-700 border-red-100'
                                                    : 'bg-amber-50 text-amber-700 border-amber-100'
                                                }`}>
                                                {pedido.status || 'Pendiente'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <select
                                                    value={pedido.status || 'Pendiente'}
                                                    disabled={guardandoId === pedido.id}
                                                    onChange={(e) => cambiarEstadoPedido(pedido.id, e.target.value)}
                                                    className="px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-700 focus:outline-none focus:border-indigo-500 cursor-pointer disabled:opacity-40"
                                                >
                                                    {estadosDisponibles.map((estado) => (
                                                        <option key={estado} value={estado}>
                                                            {estado}
                                                        </option>
                                                    ))}
                                                </select>
                                                {guardandoId === pedido.id && (
                                                    <span className="text-xs animate-spin">⏳</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default VerpedidosApp;