import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import type { LoginRequest } from "../type";
import { loginAction } from "../redux/modules/auth";
import type { RootState } from "../redux/store";

const userDispatchProps = () => {
    const dispatch = useDispatch();

    const login = useCallback(
        (loginRequest: LoginRequest) => dispatch(loginAction(loginRequest)),
        [dispatch]
    );

    return { login };
};

const useStateProps = () => {
    const auth = useSelector((state: RootState) => state.auth);

    return { currentUser: auth.currentUser };
};

const LoginPage = () => {
    const { login } = userDispatchProps();
    const { currentUser } = useStateProps();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    if (currentUser) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-100">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
                <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
                    Đăng nhập
                </h2>
                <form className="space-y-6">
                    <div>
                        <label className="block mb-2 font-semibold text-gray-700">
                            Username
                        </label>
                        <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            type="text"
                            placeholder="Nhập username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block mb-2 font-semibold text-gray-700">
                            Mật khẩu
                        </label>
                        <input
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                            type="password"
                            placeholder="Nhập mật khẩu"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        className="w-full bg-linear-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        type="button"
                        onClick={() => login({ username, password })}
                    >
                        Đăng nhập
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
