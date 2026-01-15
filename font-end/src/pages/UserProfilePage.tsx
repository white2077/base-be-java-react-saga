import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

const useStateProps = () => {
    const auth = useSelector((state: RootState) => state.auth);

    return { currentUser: auth.currentUser };
};

const UserProfile = () => {
    const { currentUser: user } = useStateProps();

    return (
        <div className="w-full min-h-full bg-white rounded-xl shadow border border-gray-200 p-8">
            {/* Header */}
            <div className="flex items-center gap-6 p-6 border-b">
                <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="w-20 h-20 rounded-full border-4 border-indigo-500"
                />
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                        {user?.name}
                    </h2>
                    <p className="text-gray-500">{user?.email}</p>
                    <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-indigo-50 text-indigo-600 font-medium">
                        {user?.role}
                    </span>
                </div>
            </div>

            {/* Info */}
            <div className="p-6 space-y-3">
                <div className="grid grid-cols-2">
                    <span className="text-gray-500">Username</span>
                    <span className="font-medium">{user?.username}</span>
                </div>

                <div className="grid grid-cols-2">
                    <span className="text-gray-500">Email</span>
                    <span className="font-medium">{user?.email}</span>
                </div>

                <div className="grid grid-cols-2">
                    <span className="text-gray-500">Role</span>
                    <span className="font-medium capitalize">{user?.role}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t">
                <button className="px-4 py-2 rounded bg-indigo-600 text-white hover:bg-indigo-700">
                    Chỉnh sửa hồ sơ
                </button>
            </div>
        </div>
    );
};

export default UserProfile;
