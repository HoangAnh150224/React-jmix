import React from "react";
import LoginPage from "@/pages/auth/LoginPage.tsx";
import AuthCallbackPage from "@/pages/auth/auth-callback";
import HomePage from "@/pages/home/home-page";

export type RouteConfig = {
    path: string;
    element: React.ReactElement;
    permissions?: string[];
};

export const routesConfig: Record<string, RouteConfig> = {
    LOGIN: {
        path: "/login",
        element: <LoginPage />,
        permissions: [],
    },
    // Chú ý: path này phải khớp với path BE redirect về
    AUTH_CALLBACK: {
        path: "/callback",
        element: <AuthCallbackPage />,
        permissions: [],
    },
    HOME_PAGE: {
        path: "/",
        element: <HomePage />,
        permissions: [],
    }
};