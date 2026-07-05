import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ValidacionApp = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const obtenerUsuarios = async () => {
        try {
            setCargando(true);
            setError('');
            const token = localStorage.getItem('token');

            const response = await axios.get('http://localhost:3001/api/users', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setUsuarios(response.data);
            setCargando(false);
        } catch (err) {
            setError(err.response?.data?.message || 'No se pudieron cargar los usuarios.');
            setCargando(false);
        }
    };

    useEffect(() => {
        obtenerUsuarios();
    }, []);

    return (
        <div className="bg-white rounded-2xl shadow-md p-8 border border-slate-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-100 pb-4 mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Lista de Usuarios Registrados</h2>
                    <p className="text-sm text-slate-500 mt-1">Panel global de administración para ver clientes y administradores.</p>
                </div>
                <button
                    onClick={obtenerUsuarios}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-all cursor-pointer"
                >
                    🔄 Actualizar Lista
                </button>
            </div>

            {cargando && (
                <div className="text-center py-12 text-slate-500 font-medium animate-pulse">
                    Cargando usuarios del sistema...
                </div>
            )}

            {error && (
                <div className="p-4 mb-6 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm text-center font-medium">
                    {error}
                </div>
            )}

            {!cargando && !error && (
                <div className="overflow-x-auto rounded-xl border border-slate-100">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 text-slate-400 uppercase text-xs font-bold tracking-wider border-b border-slate-100">
                                <th className="px-6 py-4">Nombre</th>
                                <th className="px-6 py-4">Correo</th>
                                <th className="px-6 py-4">Teléfono</th>
                                <th className="px-6 py-4">Dirección</th>
                                <th className="px-6 py-4 text-center">Rol</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
                            {usuarios.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400 font-medium">
                                        No hay usuarios registrados en este momento.
                                        <br />
                                        <span className="text-xs text-slate-400/80">(Como limpiaste la BD, ¡ve a la sección "Crear perfiles" para añadir uno!)</span>
                                    </td>
                                </tr>
                            ) : (
                                usuarios.map((user) => (
                                    <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 font-semibold text-slate-800">{user.name}</td>
                                        <td className="px-6 py-4 font-mono text-xs text-slate-500">{user.email}</td>
                                        <td className="px-6 py-4">{user.phone || '—'}</td>
                                        <td className="px-6 py-4 max-w-xs truncate">{user.address || '—'}</td>
                                        <td className="px-6 py-4 text-center">
                                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold border capitalize ${user.role === 'admin' || user.role === 'administrador'
                                                ? 'bg-purple-50 text-purple-700 border-purple-100'
                                                : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                }`}>
                                                {user.role}
                                            </span>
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

export default ValidacionApp;