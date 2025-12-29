// src/config/oidc.config.ts
import type { AuthProviderProps } from "react-oidc-context";

const oidcConfig: AuthProviderProps = {
    authority: "http://192.168.0.157:8080/realms/hoang-anh",
    client_id: "backend-api", // hoặc tên client FE bạn tạo
    redirect_uri: "http://localhost:5173/callback",
    post_logout_redirect_uri: "http://localhost:5173/login",
    response_type: "code",
    scope: "openid profile email",
    onSigninCallback: () => {
        window.history.replaceState({}, document.title, window.location.pathname);
    },
};

export default oidcConfig;
