import { Link } from "react-router";

function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-6">
            <h1 className="text-8xl font-bold text-blue-600">404</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mt-4">
                Səhifə tapılmadı 😕
            </h2>
            <p className="text-gray-600 mt-2 max-w-md">
                Axtardığınız səhifə mövcud deyil və ya silinmiş ola bilər.
            </p>
            <Link
                to="/"
                className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
            >
                Ana Səhifəyə Qayıt
            </Link>
        </div>
    );
}

export default NotFound;
