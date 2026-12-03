import { Navigate, Outlet, useLocation } from "react-router-dom";

interface GuardProps {
    isAuthenticated: boolean;
    redirectTo?: string;
}
export function ProtectedRoute({
    isAuthenticated,
    redirectTo = '/login',
}: GuardProps) {
    const location = useLocation();

    if (!isAuthenticated) {
        return <Navigate to={redirectTo} state={{ from: location }} replace />;
    }
    return <Outlet />

}

    export function PublicRoute({
        isAuthenticated,
        redirectTo = '/dashboard',
    }: GuardProps) {
        if (isAuthenticated) {
            return <Navigate to={redirectTo} replace />
        }
        return <Outlet />
    }