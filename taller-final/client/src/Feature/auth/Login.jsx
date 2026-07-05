import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LoginApp = () => {
    const navigate = useNavigate();
    const [datos, setDatos] = useState({
        email: '',
        password: ''
    });

    const [mensaje, setMensaje] = useState({ texto: '', esError: false });

    const registro = () => {
        navigate('/Register');
    };

    const manejadorSubmit = async (e) => {
        e.preventDefault();
        setMensaje({ texto: '', esError: false });

        try {
            const response = await axios.post('http://localhost:3001/api/auth/login', datos);

            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }

            if (response.data.user && response.data.user.role) {
                localStorage.setItem('role', response.data.user.role);
            }

            setMensaje({ texto: '¡Ingreso exitoso! Redirigiendo...', esError: false });

            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);

        } catch (error) {
            if (error.response) {
                setMensaje({
                    texto: error.response.data.message || 'Correo o contraseña incorrectos.',
                    esError: true
                });
            } else {
                setMensaje({ texto: 'No se pudo conectar con el servidor.', esError: true });
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">

                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">¡Bienvenido de nuevo!</h2>
                    <p className="text-sm text-slate-500 mt-2">Ingresa a tu cuenta para continuar.</p>
                </div>

                {mensaje.texto && (
                    <div className={`mb-6 p-4 rounded-lg text-sm font-semibold text-center ${mensaje.esError ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'
                        }`}>
                        {mensaje.texto}
                    </div>
                )}

                <form onSubmit={manejadorSubmit} className="space-y-6">

                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-sm font-semibold text-slate-700">Correo electrónico</label>
                        <input
                            onChange={(e) => setDatos({ ...datos, email: e.target.value })}
                            value={datos.email}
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
                            value={datos.password}
                            type="password"
                            id="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all cursor-pointer"
                    >
                        Iniciar sesión
                    </button>

                </form>

                <div className="text-center mt-8 text-sm text-slate-600">
                    ¿No tienes una cuenta?{' '}
                    <a onClick={registro} className="text-indigo-600 hover:underline font-semibold cursor-pointer">Regístrate aquí</a>
                </div>

            </div>
        </div>
    );
}

export default LoginApp;