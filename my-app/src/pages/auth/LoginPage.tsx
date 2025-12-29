import React from 'react';
import { authService } from '@/services/api/auth.service';

const LoginPage = () => {
    const handleLogin = async () => {
        try {
            // Gọi BE lấy link Keycloak
            const loginUrl = await authService.getLoginUrl();
            // Chuyển hướng trình duyệt
            window.location.href = loginUrl;
        } catch (error) {
            console.error("Failed to get login url", error);
            alert("Không kết nối được server");
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '100px' }}>
            <div style={{ padding: '40px', border: '1px solid #ddd', borderRadius: '8px' }}>
                <h2>Đăng nhập Hệ thống</h2>
                <button
                    onClick={handleLogin}
                    style={{ padding: '10px 20px', background: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}
                >
                    Đăng nhập qua SSO Keycloak
                </button>
            </div>
        </div>
    );
};

export default LoginPage;