// File: src/components/layout/header/index.tsx
import { Button } from 'primereact/button';
export function Header({ onToggleSidebar }: { onToggleSidebar: () => void }) {
    return (
        <header className="h-16 bg-white border-b flex items-center justify-between px-4">
            {/* Nút Toggle Sidebar */}
            <Button
                icon="pi pi-bars"
                rounded
                text
                severity="secondary"
                onClick={onToggleSidebar}
            />
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Hello, User</span>
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                    U
                </div>
            </div>
        </header>
    );
}