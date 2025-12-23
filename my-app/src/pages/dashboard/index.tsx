import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import { useAuth } from 'react-oidc-context';

export default function DashboardPage() {
    const auth = useAuth();

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800 tracking-tight">Tổng quan</h1>
                <div className="flex gap-3">
                    <Button label="Refresh" icon="pi pi-refresh" outlined rounded size="small" />
                    <Button label="Export" icon="pi pi-download" rounded size="small" />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="shadow-sm border-l-4 border-blue-500 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 font-medium mb-1">Doanh thu tháng</p>
                            <h3 className="text-2xl font-bold text-blue-600">120.5M ₫</h3>
                        </div>
                        <div className="bg-blue-50 p-2 rounded-lg text-blue-500">
                            <i className="pi pi-wallet text-xl"></i>
                        </div>
                    </div>
                </Card>

                <Card className="shadow-sm border-l-4 border-green-500 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 font-medium mb-1">Đơn hàng mới</p>
                            <h3 className="text-2xl font-bold text-green-600">45</h3>
                        </div>
                        <div className="bg-green-50 p-2 rounded-lg text-green-500">
                            <i className="pi pi-shopping-cart text-xl"></i>
                        </div>
                    </div>
                </Card>

                <Card className="shadow-sm border-l-4 border-purple-500 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-gray-500 font-medium mb-1">Khách hàng mới</p>
                            <h3 className="text-2xl font-bold text-purple-600">12</h3>
                        </div>
                        <div className="bg-purple-50 p-2 rounded-lg text-purple-500">
                            <i className="pi pi-users text-xl"></i>
                        </div>
                    </div>
                </Card>
            </div>

            <Card title="Chào mừng trở lại!" subTitle={auth.user?.profile.email || "Khách"} className="shadow-sm mt-6">
                <p className="m-0 text-gray-600 leading-relaxed">
                    Đây là trang Dashboard mẫu. Bạn có thể bắt đầu phát triển các widget, biểu đồ hoặc danh sách công việc tại đây.
                    Hệ thống đã tích hợp sẵn PrimeReact và TailwindCSS để bạn dễ dàng tùy biến.
                </p>
            </Card>
        </div>
    );
}
