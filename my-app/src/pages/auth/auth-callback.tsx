import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AuthStorage } from '@/utils/auth-storage';
import axiosClient from '@/services/axios/axios-client';
import axios from 'axios';

const LOCK_KEY = 'exchange_ticket_lock';

const AuthCallback = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() => {
        const ticket = searchParams.get('ticket');

        const run = async () => {
            // ✅ đã có token rồi thì về home luôn
            if (AuthStorage.getToken()) {
                navigate('/', { replace: true });
                return;
            }

            if (!ticket) {
                navigate('/login?error=missing_ticket', { replace: true });
                return;
            }

            // ✅ chặn gọi exchange 2 lần cho cùng ticket
            const locked = sessionStorage.getItem(LOCK_KEY);
            if (locked === ticket) {
                // request trước có thể đang set token, đợi chút rồi về home
                const start = Date.now();
                const t = window.setInterval(() => {
                    if (AuthStorage.getToken()) {
                        window.clearInterval(t);
                        navigate('/', { replace: true });
                    }
                    if (Date.now() - start > 3000) {
                        window.clearInterval(t);
                        navigate('/login?error=exchange_timeout', { replace: true });
                    }
                }, 100);
                return;
            }
            sessionStorage.setItem(LOCK_KEY, ticket);

            try {
                const res = await axiosClient.post('/api/auth/exchange', { ticket });
                const accessToken = res.data?.accessToken;

                if (accessToken) {
                    AuthStorage.setToken(accessToken);
                    navigate('/', { replace: true });
                    return;
                }

                navigate('/login?error=no_token', { replace: true });
            } catch (err) {
                // ✅ nếu token đã được set (do request trước), thì coi như OK
                if (AuthStorage.getToken()) {
                    navigate('/', { replace: true });
                    return;
                }

                if (axios.isAxiosError(err)) {
                    const status = err.response?.status;
                    const code = (err.response?.data as any)?.error;

                    // ticket_used xảy ra khi bị gọi lần 2
                    if (status === 409 || code === 'ticket_used') {
                        // nếu vẫn chưa có token thì mới đá về login
                        navigate('/login?error=ticket_used', { replace: true });
                        return;
                    }
                }

                navigate('/login?error=exchange_failed', { replace: true });
            } finally {
                sessionStorage.removeItem(LOCK_KEY);
            }
        };

        run();
    }, [searchParams, navigate]);

    return <div>Đang xử lý đăng nhập...</div>;
};

export default AuthCallback;
