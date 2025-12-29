import axios from 'axios';
import { AuthStorage } from '../../utils/auth-storage';

const axiosClient = axios.create({
    baseURL: process.env.REACT_APP_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor: Nhét token vào header
axiosClient.interceptors.request.use(
    (config) => {
        const token = AuthStorage.getToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default axiosClient;