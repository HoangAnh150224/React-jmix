import axios from 'axios';
import { AuthStorage } from '@/utils/auth-storage';

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8080',
    headers: { 'Content-Type': 'application/json' },
});

axiosClient.interceptors.request.use((config) => {
    const token = AuthStorage.getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default axiosClient;
