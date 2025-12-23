import { useAuth } from 'react-oidc-context';
import { useEffect } from 'react';

export function PrivateRoute({ children }: { children: React.ReactNode }) {
    const auth = useAuth();

    useEffect(() => {
        if (!auth.isLoading && !auth.isAuthenticated && !auth.activeNavigator) {
            // Tự động chuyển hướng sang Keycloak Login
            auth.signinRedirect();
        }
    }, [auth.isLoading, auth.isAuthenticated, auth.activeNavigator, auth]);

    if (auth.isLoading) {
        return <div className="flex items-center justify-center h-screen">Loading authentication...</div>;
    }

    if (auth.error) {
        return <div>Oops... {auth.error.message}</div>;
    }

    if (auth.isAuthenticated) {
        return <>{children}</>;
    }

    return <div className="flex items-center justify-center h-screen">Redirecting to login...</div>;
}
