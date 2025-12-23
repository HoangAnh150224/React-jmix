import { BrowserRouter } from 'react-router-dom';
import { RootRoutes } from './router/root.router';

function App() {
    return (
        <BrowserRouter>
            {/* RootRoutes là nơi điều phối toàn bộ các trang */}
            <RootRoutes />
        </BrowserRouter>
    )
}

export default App