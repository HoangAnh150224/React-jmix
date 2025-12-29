import React from "react";

const LoginButton: React.FC = () => {
    const handleLogin = async () => {
        try {
            // Bước 1: Gọi BE lấy link Keycloak (qua SSO Proxy)
            const res = await fetch("http://localhost:8080/api/sso/login-url");
            if (!res.ok) throw new Error("Failed to get login URL");

            const loginUrl = await res.text();

            // Bước 2: Chuyển hướng trình duyệt sang Keycloak
            window.location.href = loginUrl;
        } catch (e) {
            console.error("Login failed:", e);
            alert("Không thể khởi tạo đăng nhập. Vui lòng kiểm tra backend.");
        }
    };

    return (
        <button
            onClick={handleLogin}
            style={{
                padding: '10px 20px',
                backgroundColor: '#2563eb',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: '600'
            }}
        >
            Login with Keycloak (SSO Proxy)
        </button>
    );
};

export default LoginButton;
