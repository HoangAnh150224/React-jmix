import { PrivateRoute } from './private-route';

export function RootRoutes() {
    return (
        <Routes>
            {/* Redirect mặc định về Dashboard */}
            <Route path="/" element={<Navigate to={routesConfig.DASHBOARD} replace />} />

            {/* Private Routes: Bắt buộc phải Login mới vào được */}
            <Route element={
                <PrivateRoute>
                    <AppLayout />
                </PrivateRoute>
            }>
                <Route path={routesConfig.DASHBOARD} element={<DashboardPage />} />
                <Route path={routesConfig.USER_LIST} element={<UserListPage />} />
                {/* Thêm các route con khác vào đây */}
            </Route>

            {/* Trang Login nằm ngoài Layout - Thực tế ít dùng vì Keycloak quản lý Login rồi */}
            <Route path="/login" element={<div>Đang chuyển hướng...</div>} />
        </Routes>
    );
}