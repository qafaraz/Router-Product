import { Link } from "react-router";

function Home() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
            <div className="text-center max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
                    Bizim Veb Sayta Xoş Gəlmisiniz 👋
                </h1>

                <p className="mt-4 text-gray-600 md:text-lg">
                    Profesional xidmətlər, gözəl dizayn və güclü funksionallıq ilə
                    layihələrinizi reallaşdırırıq.
                </p>

                <div className="mt-8 flex items-center justify-center gap-4">
                    <Link
                        to="/services"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
                    >
                        Xidmətlərə Bax
                    </Link>

                    <Link
                        to="/contact"
                        className="border border-gray-400 hover:border-blue-600 hover:text-blue-600 px-6 py-3 rounded-lg font-medium transition"
                    >
                        Bizimlə Əlaqə
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Home;
