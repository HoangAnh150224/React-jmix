// File: src/components/layout/app-layout.tsx
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './sidebar'; // (Sẽ tạo ở bước sau)
import { Header } from './header';   // (Sẽ tạo ở bước sau)
export function AppLayout() {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    return (
        <div className="flex h-screen bg-gray-100 overflow-hidden">
            {/* 1. Sidebar bên trái */}
            <Sidebar isOpen={isSidebarOpen} />
            {/* 2. Container nội dung bên phải */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* Header ở trên cùng */}
                <Header onToggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />
                {/* Khu vực nội dung chính (Main Content) */}
                <main className="flex-1 overflow-auto p-4">
                    <div className="max-w-7xl mx-auto">
                        {/* Outlet là nơi nội dung các trang con (Dashboard, User,...) hiển thị */}
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}