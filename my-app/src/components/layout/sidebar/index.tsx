// File: src/components/layout/sidebar/index.tsx
import { NavLink } from 'react-router-dom';
import { cn } from '@/utils';
export function Sidebar({ isOpen }: { isOpen: boolean }) {
    // Menu items config
    const menuItems = [
        { path: '/dashboard', label: 'Dashboard', icon: 'pi pi-home' },
        { path: '/users', label: 'Quản lý User', icon: 'pi pi-user' },
    ];
    return (
        <aside
            className={cn(
                "bg-white border-r transition-all duration-300 ease-in-out",
                isOpen ? "w-64" : "w-0 lg:w-20" // Responsive: Rộng 64 hoặc thu nhỏ
            )}
        >
            <div className="p-4 font-bold text-xl text-blue-600 border-b">
                {isOpen ? "Admin App" : "App"}
            </div>

            <nav className="p-2 space-y-1">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                                isActive
                                    ? "bg-blue-50 text-blue-600" // Style khi đang chọn
                                    : "text-gray-600 hover:bg-gray-50" // Style mặc định
                            )
                        }
                    >
                        <i className={cn(item.icon, "text-lg")} />
                        <span className={cn(isOpen ? "block" : "hidden lg:block")}>
              {item.label}
            </span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
}