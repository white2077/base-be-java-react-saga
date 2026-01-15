import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
            <section className="container mx-auto px-4 py-16">
                <div className="text-center">
                    <h1 className="text-5xl font-bold text-gray-800 mb-4">
                        Quản lý đơn hàng
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                        Dễ dàng theo dõi, quản lý và xử lý các đơn hàng của bạn
                        một cách hiệu quả
                    </p>
                    <div className="flex gap-4 justify-center">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300">
                            Tạo đơn hàng mới
                        </button>
                        <button className="bg-white hover:bg-gray-100 text-gray-800 font-semibold px-8 py-3 rounded-lg border border-gray-300 transition duration-300">
                            Xem báo cáo
                        </button>
                        <Link
                            to="/login"
                            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
                        >
                            Đăng nhập
                        </Link>
                    </div>
                </div>
            </section>

            <section className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                    Tính năng quản lý đơn hàng
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
                        <div className="text-blue-600 text-4xl mb-4">📦</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            Theo dõi trạng thái
                        </h3>
                        <p className="text-gray-600">
                            Cập nhật trạng thái đơn hàng theo thời gian thực
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
                        <div className="text-blue-600 text-4xl mb-4">📝</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            Quản lý thông tin
                        </h3>
                        <p className="text-gray-600">
                            Lưu trữ và chỉnh sửa thông tin đơn hàng dễ dàng
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-300">
                        <div className="text-blue-600 text-4xl mb-4">🔔</div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                            Thông báo nhanh chóng
                        </h3>
                        <p className="text-gray-600">
                            Nhận thông báo khi có thay đổi về đơn hàng
                        </p>
                    </div>
                </div>
            </section>

            <footer className="bg-gray-800 text-white py-8 mt-16">
                <div className="container mx-auto px-4 text-center">
                    <p>&copy; 2024 Quản lý đơn hàng. Đã đăng ký bản quyền.</p>
                </div>
            </footer>
        </div>
    );
};

export default HomePage;
