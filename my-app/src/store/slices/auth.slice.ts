import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthStorage } from '../../utils/auth-storage';

interface AuthState {
    isAuthenticated: boolean;
    token: string | null;
}

const initialState: AuthState = {
    // Khởi tạo: Kiểm tra xem trong storage có token chưa
    isAuthenticated: !!AuthStorage.getToken(),
    token: AuthStorage.getToken(),
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) => {
            state.isAuthenticated = true;
            state.token = action.payload.accessToken;
            // Lưu xuống localStorage
            AuthStorage.setToken(action.payload.accessToken);
        },
        logout: (state) => {
            state.isAuthenticated = false;
            state.token = null;
            AuthStorage.clear();
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;