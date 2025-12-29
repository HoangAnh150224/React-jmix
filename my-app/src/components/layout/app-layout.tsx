import React from 'react';
import { Outlet } from 'react-router-dom';

export const AppLayout = () => {
    return (
        <div className="app-layout">
            <header style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
                <h3>My Application Header</h3>
            </header>
            <main style={{ padding: '20px' }}>
                <Outlet />
            </main>
        </div>
    );
};