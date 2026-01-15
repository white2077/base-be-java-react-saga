import {
    ChartBarIcon,
    Cog6ToothIcon,
    HomeIcon,
    KeyIcon,
    UsersIcon,
} from "@heroicons/react/24/outline";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/24/solid";
import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Outlet } from "react-router-dom";
import { changePasswordAction, logoutAction } from "../redux/modules/auth";
import type { RootState } from "../redux/rootReducer";
import type { ChangePasswordRequest } from "../type";
import reactLogo from "@/assets/react.svg";

const useStateProps = () => {
    const user = useSelector((state: RootState) => state.auth);

    return { currentUser: user.currentUser };
};

const userDispatchProps = () => {
    const dispatch = useDispatch();

    const logout = useCallback(() => dispatch(logoutAction()), [dispatch]);

    const changePassword = useCallback(
        (changePasswordRequest: ChangePasswordRequest) =>
            dispatch(changePasswordAction(changePasswordRequest)),
        [dispatch]
    );

    return { logout, changePassword };
};

const AdminPage = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [showChangePw, setShowChangePw] = useState(false);
    const [oldPw, setOldPw] = useState("");
    const [newPw, setNewPw] = useState("");
    const [confirmPw, setConfirmPw] = useState("");

    const [dropdownOpen, setDropdownOpen] = useState(false);

    const { currentUser } = useStateProps();
    const { logout } = userDispatchProps();
    const { changePassword } = userDispatchProps();

    const handleChangePassword = () => {
        changePassword({
            oldPassword: oldPw,
            newPassword: newPw,
            confirmNewPassword: confirmPw,
        });

        setShowChangePw(false);
        setOldPw("");
        setNewPw("");
        setConfirmPw("");
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <div
                onMouseEnter={() => setSidebarOpen(true)}
                onMouseLeave={() => setSidebarOpen(false)}
                className={`flex flex-col h-full bg-white shadow-lg transition-all duration-200  ${
                    sidebarOpen ? "w-56" : "w-20"
                }`}
            >
                <div className="flex items-center gap-2 px-4 py-6">
                    <img src={reactLogo} alt="Logo" className="h-8 w-8" />
                    {sidebarOpen && (
                        <span className="text-xl font-bold text-indigo-600">
                            Admin Panel
                        </span>
                    )}
                </div>

                <nav className="flex-1">
                    <ul className="space-y-2 mt-4">
                        {sidebarItems.map((item) => (
                            <li key={item.name}>
                                {
                                    <Link
                                        to={item.link ?? "/admin/dashboard"}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-50 transition-colors ${
                                            sidebarOpen
                                                ? "justify-start"
                                                : "justify-center"
                                        }`}
                                    >
                                        <item.icon className="h-6 w-6 text-indigo-600" />
                                        {sidebarOpen && (
                                            <span className="text-gray-700 font-medium">
                                                {item.name}
                                            </span>
                                        )}
                                    </Link>
                                }
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="flex-1 flex flex-col">
                <header className="flex justify-between items-center bg-white shadow px-8 py-4">
                    <h1 className="text-2xl font-bold text-gray-800">
                        TRANG QUẢN TRỊ
                    </h1>

                    {/* Avatar + Dropdown */}
                    <div className="relative">
                        <div
                            className="flex items-center gap-3 cursor-pointer"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                        >
                            <img
                                src={
                                    currentUser?.avatar || "/default-avatar.png"
                                }
                                alt="Avatar"
                                className="h-10 w-10 rounded-full object-cover border-2 border-indigo-500"
                            />
                            <span className="font-medium text-gray-700">
                                {currentUser?.name || ""}
                            </span>
                        </div>

                        {dropdownOpen && (
                            <div
                                className="fixed right-8 top-18 z-9999
                           flex flex-col min-w-45
                           bg-white rounded shadow-lg
                           border border-gray-200"
                            >
                                <Link
                                    to="user-profile"
                                    onClick={() => setDropdownOpen(false)}
                                >
                                    <button
                                        type="button"
                                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                                    >
                                        <UsersIcon className="h-5 w-5 text-indigo-600" />
                                        <span>Xem thông tin user</span>
                                    </button>
                                </Link>

                                <button
                                    type="button"
                                    className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 text-gray-700"
                                    onClick={() => {
                                        setShowChangePw(true);
                                        setDropdownOpen(false);
                                    }}
                                >
                                    <KeyIcon className="h-5 w-5 text-indigo-600" />
                                    <span>Đổi mật khẩu</span>
                                </button>

                                <button
                                    type="button"
                                    className="flex items-center gap-2 px-4 py-2
                               hover:bg-gray-100 text-red-600
                               border-t border-gray-100"
                                    onClick={logout}
                                >
                                    <ArrowRightOnRectangleIcon className="h-5 w-5 text-red-600" />
                                    <span>Đăng xuất</span>
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                <main className="flex-1 p-6 overflow-y-auto">
                    <Outlet />
                </main>
            </div>

            {showChangePw && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <form className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 flex flex-col gap-4">
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Đổi mật khẩu
                        </h2>

                        <div className="flex flex-col gap-3">
                            <input
                                type="password"
                                placeholder="Mật khẩu cũ"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                value={oldPw}
                                onChange={(e) => setOldPw(e.target.value)}
                                required
                            />

                            <input
                                type="password"
                                placeholder="Mật khẩu mới"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                value={newPw}
                                onChange={(e) => setNewPw(e.target.value)}
                                required
                            />

                            <input
                                type="password"
                                placeholder="Xác nhận mật khẩu mới"
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition"
                                value={confirmPw}
                                onChange={(e) => setConfirmPw(e.target.value)}
                                required
                            />
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
                                onClick={() => setShowChangePw(false)}
                            >
                                Hủy
                            </button>

                            <button
                                type="button"
                                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm transition"
                                onClick={handleChangePassword}
                            >
                                Đổi mật khẩu
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

const sidebarItems = [
    { name: "Dashboard", icon: HomeIcon, link: "/admin/dashboard" },
    { name: "Nhân viên", icon: UsersIcon, link: "" },
    { name: "Báo cáo", icon: ChartBarIcon, link: "" },
    { name: "Cài đặt", icon: Cog6ToothIcon, link: "" },
];

export default AdminPage;
