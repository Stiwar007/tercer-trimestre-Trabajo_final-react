import React from 'react';
import { Route, Routes } from 'react-router-dom';
import RegisterApp from '../Feature/auth/Register';
import LoginApp from '../Feature/auth/Login';
import DashboardApp from '../Feature/componentes/Dashboard';
import RealizarpedidoApp from '../Feature/Clientes/Realizarpedido';
import VerproductoApp from '../Feature/Clientes/Verproducto';
import ValidacionApp from '../Feature/administrador/validacion';
import VerpedidosApp from '../Feature/administrador/Verpedidos';
import ProtectedRoute from './ProtectedRoute';
import CrearrolesApp from '../Feature/administrador/Crearroles';
import ProductosApp from '../Feature/administrador/Productos';
import DetallePedido from '../Feature/Clientes/VerHistorial';

const RoutesApp = () => {
    return (
        <Routes>
            <Route path="/" element={<LoginApp />} />
            <Route path="/Register" element={<RegisterApp />} />

            <Route element={<ProtectedRoute />}>

                <Route path='Dashboard' element={<DashboardApp />}>
                    <Route path='Realizarpedido' element={<RealizarpedidoApp />} />
                    <Route path='VerHistorial' element={<DetallePedido />} />
                    <Route path='Verproducto' element={<VerproductoApp />} />

                    <Route path='crearroles' element={<CrearrolesApp />} />
                    <Route path='Productos' element={<ProductosApp />} />
                    <Route path='validacion' element={<ValidacionApp />} />
                    <Route path='verpedidos' element={<VerpedidosApp />} />
                </Route>
            </Route>
        </Routes>
    );
}

export default RoutesApp;