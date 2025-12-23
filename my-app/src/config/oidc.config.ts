// Cấu hình kết nối Jmix/Keycloak
export const oidcConfig = {
    // authority: import.meta.env.VITE_SSO_BASE_URL,
    // client_id: import.meta.env.VITE_SSO_CLIENT_ID,
    // redirect_uri: window.location.origin + '/callback',
    // response_type: 'code',
    // scope: 'openid profile email',
    // URL của Keycloak Realm
    authority: 'http://localhost:8080/realms/qldlcn',
    // Client ID đã tạo ở bước 2.2
    client_id: 'reactapp',
    // URL callback (React nhận token tại đây)
    redirect_uri: window.location.origin + '/',
    response_type: 'code',
    scope: 'openid profile email',
};