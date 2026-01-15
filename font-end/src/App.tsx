import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { GlobalMessage } from "./components/GlobalMessage";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminPage from "./pages/AdminPage";
import DashboardPage from "./pages/DashboardPage";
import ForbiddenPage from "./pages/ForbiddenPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import UserProfile from "./pages/UserProfilePage";
import store from "./redux/store";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />,
    },
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        element: <ProtectedRoute allowedRoles={["USER"]} />,
        children: [
            {
                path: "/admin",
                element: <AdminPage />,
                children: [
                    {
                        path: "user-profile",
                        element: <UserProfile />,
                    },
                    {
                        path: "dashboard",
                        element: <DashboardPage />,
                    },
                ],
            },
        ],
    },
    {
        path: "/forbidden",
        element: <ForbiddenPage />,
    },
]);

const App = () => {
    return (
        <Provider store={store}>
            <GlobalMessage />
            <RouterProvider router={router} />
        </Provider>
    );
};

export default App;
