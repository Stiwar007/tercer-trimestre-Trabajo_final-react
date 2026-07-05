import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const SidebarApp = () => {
    const navigate = useNavigate();

    const rol = localStorage.getItem('role') || 'cliente';

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <aside className="w-full md:w-64 h-auto md:h-full bg-slate-900 text-slate-300 flex flex-col md:flex-col border-b md:border-b-0 md:border-r border-slate-800 flex-shrink-0">

            <div className="p-4 md:p-6 border-b border-slate-800 flex flex-row md:flex-col items-center md:items-start justify-between md:justify-start gap-2">
                <div>
                    <h2 className="text-lg md:text-xl font-bold text-white tracking-tight">MiTienda App</h2>
                    <span className="inline-flex items-center w-max px-2.5 py-0.5 rounded-full text-[10px] md:text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 capitalize mt-0.5">
                        Panel: {rol}
                    </span>
                </div>

                <div className="md:hidden">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 transition-all cursor-pointer"
                    >
                        🚪 Salir
                    </button>
                </div>
            </div>

            <nav className="flex-1 p-3 md:p-4 flex flex-row md:flex-col gap-2 md:gap-0 md:space-y-1 overflow-x-auto md:overflow-x-visible md:overflow-y-auto scrollbar-none items-center md:items-stretch whitespace-nowrap">

                {(rol === 'administrador' || rol === 'admin') && (
                    <>
                        <p className="hidden md:block px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Gestión Admin</p>

                        <Link to="/Dashboard/Validacion" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            👥 <span> Lista Clientes</span>
                        </Link>

                        <Link to="/Dashboard/Crearroles" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            👤➕ <span>Crear perfiles</span>
                        </Link>

                        <Link to="/Dashboard/Verpedidos" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            📦 <span>Ver pedidos</span>
                        </Link>

                        <Link to="/Dashboard/Productos" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            📦 <span>Productos</span>
                        </Link>
                    </>
                )}

                {rol === 'cliente' && (
                    <>
                        <p className="hidden md:block px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Menú Cliente</p>

                        <Link to="/Dashboard/Verproducto" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            🛍️ <span>Ver Productos</span>
                        </Link>

                        <Link to="/Dashboard/Realizarpedido" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            📜 <span>Realizar pedido</span>
                        </Link>

                        <Link to="/Dashboard/VerHistorial" className="flex items-center gap-2 md:gap-3 px-3 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors bg-slate-800/40 md:bg-transparent">
                            📜 <span>Historial</span>
                        </Link>
                    </>
                )}

            </nav>

            <div className="hidden md:block p-4 border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-rose-600/10 hover:bg-rose-600 text-rose-400 hover:text-white border border-rose-500/20 transition-all cursor-pointer"
                >
                    🚪 Cerrar Sesión
                </button>
            </div>

        </aside>
    );
}

export default SidebarApp;