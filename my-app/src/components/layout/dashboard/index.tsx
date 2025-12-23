import { Card } from 'primereact/card';
export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Tổng quan hệ thống</h1>

            {/* Grid Layout 3 cột */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card title="Doanh thu" className="shadow-sm">
                    <p className="text-3xl font-bold text-green-600">120.5M ₫</p>
                </Card>

                <Card title="Đơn hàng" className="shadow-sm">
                    <p className="text-3xl font-bold text-blue-600">45</p>
                </Card>

                <Card title="Khách hàng mới" className="shadow-sm">
                    <p className="text-3xl font-bold text-purple-600">12</p>
                </Card>
            </div>
        </div>
    );
}