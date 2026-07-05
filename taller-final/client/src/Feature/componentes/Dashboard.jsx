import React from 'react';
import SidebarApp from './Sidebar';
import { Outlet } from 'react-router-dom';

const DashboardApp = () => {
    return (
        <div className="flex flex-col md:flex-row h-screen md:h-screen bg-slate-100 text-slate-800 antialiased overflow-hidden">

            <SidebarApp />

            <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 lg:p-10 w-full">

                <div className="max-w-7xl mx-auto space-y-6 md:space-y-8">

                    <Outlet />

                </div>
            </main>

        </div>
    );
}

export default DashboardApp;