import { Link } from "react-router";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Haqqımızda
        </h1>

        <p className="mt-4 text-gray-600 md:text-lg leading-relaxed">
          Biz kreativ və müasir web layihələri hazırlayan bir komandayıq.
          Məqsədimiz — sadə, hızlı və istifadəsi rahat interfeyslər yaratmaqdır.
          İstifadəçi təcrübəsi bizim üçün önəmlidir 🔥
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
        >
          Bizimlə Əlaqə
        </Link>
      </div>
    </div>
  );
}

export default About;
