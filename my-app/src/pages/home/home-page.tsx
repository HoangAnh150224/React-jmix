import React, { useEffect, useState } from 'react';
import { authService } from '@/services/api/auth.service';
import axiosClient from '@/services/axios/axios-client';

// Định nghĩa kiểu dữ liệu mẫu (ví dụ User)
interface UserInfo {
    username: string;
    email?: string;
    firstName?: string;
    lastName?: string;
}

const HomePage = () => {
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Hàm lấy dữ liệu test thử từ Backend
        const fetchUserInfo = async () => {
            setLoading(true);
            try {
                // Ví dụ: Gọi API lấy thông tin user hiện tại (Jmix thường có endpoint này)
                // Nếu không có, bạn có thể gọi bất kỳ API nào khác của bạn
                const response = await axiosClient.get('/api/auth/current-user');
                // Hoặc nếu chưa có API trên, test thử 1 API có sẵn của Jmix:
                // const response = await axiosClient.get('/rest/userInfo');

                setUserInfo(response.data);
            } catch (error) {
                console.error("Lỗi lấy dữ liệu:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUserInfo();
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            <h1>Dashboard / Home Page</h1>

            <div style={{ margin: '20px 0', padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
                <h3>Thông tin người dùng</h3>
                {loading ? (
                    <p>Đang tải dữ liệu...</p>
                ) : userInfo ? (
                    <div>
                        <p><strong>Username:</strong> {userInfo.username}</p>
                        {/* Hiển thị thêm các thông tin khác nếu có */}
                        <pre>{JSON.stringify(userInfo, null, 2)}</pre>
                    </div>
                ) : (
                    <p>Chưa lấy được dữ liệu từ API (Kiểm tra lại Endpoint trong code)</p>
                )}
            </div>

            <button
                onClick={() => authService.logout()}
                style={{
                    padding: '10px 20px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Đăng xuất
            </button>
        </div>
    );
};

export default HomePage;