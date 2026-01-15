const DashboardPage = () => {
    return (
        <div className="w-full min-h-full bg-linear-to-br from-blue-50 to-indigo-100 p-8 rounded-xl shadow">
            {/* Tiêu đề */}
            <header className="mb-8 flex items-center justify-between">
                <h1 className="text-3xl font-bold text-indigo-700">
                    Dashboard
                </h1>
                <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white shadow hover:bg-indigo-700 transition">
                    Báo cáo mới
                </button>
            </header>

            {/* Thống kê */}
            <section className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="rounded-xl bg-white p-6 shadow transition hover:shadow-lg"
                    >
                        <div className="text-sm text-gray-500">
                            {stat.label}
                        </div>
                        <div className="mt-3 flex items-end justify-between">
                            <span className="text-2xl font-semibold text-indigo-700">
                                {stat.value}
                            </span>
                            <span
                                className={`text-sm ${
                                    stat.change.startsWith("+")
                                        ? "text-green-500"
                                        : "text-red-500"
                                }`}
                            >
                                {stat.change}
                            </span>
                        </div>
                    </div>
                ))}
            </section>

            {/* Nội dung chính */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                {/* Tổng quan */}
                <section className="lg:col-span-2 rounded-xl bg-white p-6 shadow">
                    <h2 className="mb-4 text-lg font-semibold text-indigo-700">
                        Tổng quan
                    </h2>
                    <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-gray-300 text-gray-400">
                        <span className="italic">
                            [Biểu đồ sẽ hiển thị ở đây]
                        </span>
                    </div>
                </section>

                {/* Hoạt động gần đây */}
                <section className="rounded-xl bg-white p-6 shadow">
                    <h2 className="mb-4 text-lg font-semibold text-indigo-700">
                        Hoạt động gần đây
                    </h2>
                    <ul className="space-y-4">
                        {activities.map((activity, idx) => (
                            <li key={idx} className="flex gap-3">
                                <span className="font-semibold text-indigo-600">
                                    {activity.time}
                                </span>
                                <span className="text-gray-700">
                                    {activity.desc}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
};

const stats = [
    { label: "Người dùng", value: "1,245", change: "+5.2%" },
    { label: "Doanh thu", value: "$12,340", change: "+2.1%" },
    { label: "Đơn hàng", value: "320", change: "-1.2%" },
    { label: "Phản hồi", value: "87", change: "+3.8%" },
];

const activities = [
    { time: "09:00", desc: "Người dùng mới đã đăng ký" },
    { time: "10:15", desc: "Đơn hàng #1234 đã hoàn thành" },
    { time: "11:30", desc: "Đã nhận phản hồi" },
    { time: "13:00", desc: "Doanh thu đã được cập nhật" },
];

export default DashboardPage;
