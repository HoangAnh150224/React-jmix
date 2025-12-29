export const AuthStorage = {
    setToken: (token: string) => localStorage.setItem('access_token', token),
    getToken: () => localStorage.getItem('access_token'),
    clear: () => {
        localStorage.removeItem('access_token');
    }
};