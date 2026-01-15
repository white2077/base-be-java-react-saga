import { Link } from "react-router-dom";

const ForbiddenPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md flex flex-col items-center">
                <svg
                    className="w-16 h-16 text-red-500 mb-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                >
                    <circle
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                    <line
                        x1="8"
                        y1="8"
                        x2="16"
                        y2="16"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                    <line
                        x1="16"
                        y1="8"
                        x2="8"
                        y2="16"
                        stroke="currentColor"
                        strokeWidth="2"
                    />
                </svg>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    403 Forbidden
                </h1>
                <p className="text-gray-600 mb-4">
                    You do not have permission to access this page.
                </p>
                <Link
                    to="/"
                    className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                    Go Home
                </Link>
            </div>
        </div>
    );
};

export default ForbiddenPage;
