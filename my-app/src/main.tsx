// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
// import oidcConfig from "@/config/oidc.config"; // Không dùng nữa

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        {/* AuthProvider removed. Auth is handled by AuthService */}
        <App />
    </React.StrictMode>
);
