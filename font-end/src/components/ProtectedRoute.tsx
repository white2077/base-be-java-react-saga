import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { RootState } from "../redux/rootReducer";
import type { ProtectedRouteProps } from "../type";

const useStateProps = () => {
    const auth = useSelector((state: RootState) => state.auth);

    return { currentUser: auth.currentUser };
};

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
    const { currentUser } = useStateProps();

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
        return <Navigate to="/forbidden" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
