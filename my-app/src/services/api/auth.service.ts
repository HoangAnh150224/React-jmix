import axiosClient from '../axios/axios-client';
import { AuthStorage } from '@/utils/auth-storage';

export const authService = {
    // 1. Lấy link login từ BE
    getLoginUrl: async (): Promise<string> => {
        const response = await axiosClient.get<string>('/api/auth/login-url');
        return response.data;
    },

    // 2. Check xem user đã đăng nhập chưa (đơn giản là check token trong storage)
    isAuthenticated: (): boolean => {
        const token = AuthStorage.getToken();
        return !!token; // Trả về true nếu có token
    },

    // 3. Đăng xuất
    logout: () => {
        AuthStorage.clear();
        window.location.href = '/login';
    }
};