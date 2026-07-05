import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterApp = () => {
    const navigate = useNavigate();
    const [datos, setDatos] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
        address: '',
    });

    const [mensaje, setMensaje] = useState({ texto: '', esError: false });

    const Formulario = async (e) => {
        e.preventDefault();
        setMensaje({ texto: '', esError: false });

        try {
            const response = await axios.post('http://localhost:3001/api/auth/register', {
                ...datos,
                role: 'cliente'
            });

            setMensaje({ texto: '¡Cuenta creada con éxito! Redirigiendo...', esError: false });

            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (error) {
            if (error.response) {
                setMensaje({
                    texto: error.response.data.message || 'Hubo un problema al registrar la cuenta.',
                    esError: true
                });
            } else {
                setMensaje({ texto: 'No se pudo conectar con el servidor.', esError: true });
            }
        }
    };

    const Login = () => {
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 border border-slate-100">

                {/* Encabezado */}
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Crea tu cuenta</h2>
                    <h1 className="mt-2 text-slate-600">Ya tienes una cuenta? <button onClick={Login} className="text-indigo-500 hover:text-indigo-600 font-semibold cursor-pointer">Inicia sesión</button></h1>
                </div>

                {mensaje.texto && (
                    <div className={`mb-6 p-4 rounded-lg text-sm font-semibold text-center ${mensaje.esError ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'
                        }`}>
                        {mensaje.texto}
                    </div>
                )}

                <form onSubmit={Formulario} className="space-y-6">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="name" className="text-sm font-semibold text-slate-700">Nombre completo</label>
                            <input
                                onChange={(e) => setDatos({ ...datos, name: e.target.value })}
                                type="text"
                                id="name"
                                placeholder="Juan Pérez"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="email" className="text-sm font-semibold text-slate-700">Correo electrónico</label>
                            <input
                                onChange={(e) => setDatos({ ...datos, email: e.target.value })}
                                type="email"
                                id="email"
                                placeholder="juan@ejemplo.com"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="password" className="text-sm font-semibold text-slate-700">Contraseña</label>
                            <input
                                onChange={(e) => setDatos({ ...datos, password: e.target.value })}
                                type="password"
                                id="password"
                                placeholder="••••••••"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                                required
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Teléfono</label>
                            <input
                                onChange={(e) => setDatos({ ...datos, phone: e.target.value })}
                                type="tel"
                                id="phone"
                                placeholder="+1 (555) 000-0000"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="address" className="text-sm font-semibold text-slate-700">Dirección residencial</label>
                        <input
                            onChange={(e) => setDatos({ ...datos, address: e.target.value })}
                            type="text"
                            id="address"
                            placeholder="Calle 123 #45-67, Ciudad"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all cursor-pointer"
                    >
                        Registrarse
                    </button>

                </form>

            </div>
        </div>
    );
}

export default RegisterApp;