import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import RootRoutes from '@/router/root.router';

function App() {
    return (
        <BrowserRouter>
            <RootRoutes />
        </BrowserRouter>
    );
}

export default App;