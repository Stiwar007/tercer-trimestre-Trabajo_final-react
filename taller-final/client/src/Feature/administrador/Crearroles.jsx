import React, { useState } from 'react';
import axios from 'react';

const CrearrolesApp = () => {
    const [datos, setDatos] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
        role: 'cliente'
    });

    const [mensaje, setMensaje] = useState({ texto: '', esError: false });
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => {
        setDatos({
            ...datos,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje({ texto: '', esError: false });
        setCargando(true);

        const token = localStorage.getItem('token');

        const urlAPI = datos.role === 'admin'
            ? 'http://localhost:3001/api/auth/register-admin'
            : 'http://localhost:3001/api/auth/register';

        try {
            await axios.post(
                urlAPI,
                datos,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                }
            );

            setMensaje({
                texto: `¡Usuario con rol de [${datos.role}] creado con éxito!`,
                esError: false
            });

            setDatos({
                name: '',
                email: '',
                password: '',
                phone: '',
                address: '',
                role: 'cliente'
            });

        } catch (error) {
            if (error.response) {
                setMensaje({
                    texto: error.response.data.message || 'Hubo un error al crear el perfil.',
                    esError: true
                });
            } else {
                setMensaje({ texto: 'No se pudo conectar con el servidor.', esError: true });
            }
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 md:p-8 border border-slate-200 max-w-2xl mx-auto m-2 sm:m-4">
            <div className="mb-6 border-b border-slate-100 pb-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">Crear Nuevo Perfil de Usuario</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">Como administrador puedes dar de alta nuevos clientes o administradores del sistema.</p>
            </div>

            {mensaje.texto && (
                <div className={`mb-6 p-3 sm:p-4 rounded-xl text-xs sm:text-sm font-semibold text-center border ${mensaje.esError ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'
                    }`}>
                    {mensaje.texto}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

                <div className="flex flex-col gap-1.5 bg-indigo-50/50 p-3 sm:p-4 rounded-xl border border-indigo-100">
                    <label htmlFor="role" className="text-xs sm:text-sm font-bold text-indigo-950">Asignar Rol del Usuario</label>
                    <select
                        id="role"
                        value={datos.role}
                        onChange={handleChange}
                        className="w-full px-3 py-2 sm:py-2.5 rounded-lg border border-indigo-200 text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm font-medium"
                    >
                        <option value="cliente"> Cliente (Usuario Estándar)</option>
                        <option value="admin"> Administrador (Gestión Total)</option>
                    </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-xs sm:text-sm font-semibold text-slate-700">Nombre completo</label>
                        <input
                            type="text"
                            id="name"
                            value={datos.name}
                            onChange={handleChange}
                            placeholder="Nombre y Apellidos"
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-xs sm:text-sm"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-xs sm:text-sm font-semibold text-slate-700">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            value={datos.email}
                            onChange={handleChange}
                            placeholder="correo@ejemplo.com"
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-xs sm:text-sm"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="password" className="text-xs sm:text-sm font-semibold text-slate-700">Contraseña temporal</label>
                        <input
                            type="password"
                            id="password"
                            value={datos.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-xs sm:text-sm"
                            required
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-xs sm:text-sm font-semibold text-slate-700">Teléfono</label>
                        <input
                            type="tel"
                            id="phone"
                            value={datos.phone}
                            onChange={handleChange}
                            placeholder="Número telefónico"
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-xs sm:text-sm"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="address" className="text-xs sm:text-sm font-semibold text-slate-700">Dirección residencial</label>
                    <input
                        type="text"
                        id="address"
                        value={datos.address}
                        onChange={handleChange}
                        placeholder="Calle, Avenida, Ciudad..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-xs sm:text-sm"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={cargando}
                    className={`w-full font-semibold py-2.5 px-4 rounded-lg shadow transition-all text-xs sm:text-sm text-white cursor-pointer ${cargando ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                        }`}
                >
                    {cargando ? 'Creando perfil...' : 'Registrar Perfil'}
                </button>
            </form>
        </div>
    );
};

export default CrearrolesApp;