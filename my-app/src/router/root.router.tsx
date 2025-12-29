// src/router/root.router.tsx
import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./private-route";
import { AppLayout } from "@/components/layout/app-layout";
import { routesConfig } from "./router.config";

const RootRoutes = () => {
    return (
        <Routes>
            {/* Public */}
            <Route path={routesConfig.LOGIN.path} element={routesConfig.LOGIN.element} />
            <Route path={routesConfig.AUTH_CALLBACK.path} element={routesConfig.AUTH_CALLBACK.element} />

            {/* Private routes wrapped in AppLayout */}
            <Route element={<AppLayout />}>
                {Object.entries(routesConfig).map(([key, route]) => {
                    if (key === "LOGIN" || key === "AUTH_CALLBACK") return null;

                    return (
                        <Route
                            key={key}
                            path={route.path}
                            element={
                                <PrivateRoute hasAnyAuthorities={route.permissions}>
                                    {route.element}
                                </PrivateRoute>
                            }
                        />
                    );
                })}
            </Route>
        </Routes>
    );
};

export default RootRoutes;
