import React, { useMemo } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { routesConfig } from "./router.config";
import ErrorBoundary from "@/components/error/error-boundary";
import { authService } from "@/services/api/auth.service";

interface PrivateRouteProps {
    children: React.ReactNode;
    hasAnyAuthorities?: string[];
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({
                                                              children,
                                                              hasAnyAuthorities = [],
                                                          }) => {
    const location = useLocation();
    const isAuthenticated = authService.isAuthenticated();

    if (!isAuthenticated) {
        return (
            <Navigate
                to={routesConfig.LOGIN.path}
                replace
                state={{ from: location }}
            />
        );
    }

    const roles: string[] = []; // TODO: Decode JWT để lấy roles thực tế
    const isAuthorized = useMemo(
        () => hasAnyAuthority(roles, hasAnyAuthorities),
        [roles, hasAnyAuthorities]
    );

    if (hasAnyAuthorities.length > 0 && !isAuthorized) {
        return <div>Access Denied</div>;
    }

    return <ErrorBoundary>{children}</ErrorBoundary>;
};

export const hasAnyAuthority = (roles: string[], hasAnyAuthorities: string[]) => {
    if (hasAnyAuthorities.length === 0) return true;
    if (roles?.length) return hasAnyAuthorities.some((a) => roles.includes(a));
    return false;
};

export default PrivateRoute;