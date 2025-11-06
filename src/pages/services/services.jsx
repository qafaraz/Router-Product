function Services() {
    return (
        <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-100 px-6 p-20">
            <div className="max-w-6xl mx-auto text-center">

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                    Xidmətlərimiz
                </h1>
                <p className="text-gray-600 mt-4 max-w-2xl mx-auto md:text-lg">
                    Biz istifadəçi mərkəzli və yüksək performanslı həllər təqdim edirik.
                    Məqsədimiz — işinizi daha rahat, sürətli və effektiv etməkdir ✨
                </p>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

                    <div className="bg-white shadow-lg hover:shadow-2xl transition rounded-2xl p-8 text-center">
                        <div className="text-5xl mb-4">💻</div>
                        <h3 className="text-2xl font-semibold text-gray-800">Web Development</h3>
                        <p className="text-gray-600 mt-3">
                            Müasir, sürətli və responsive web saytlar hazırlayırıq.
                        </p>
                    </div>

                    <div className="bg-white shadow-lg hover:shadow-2xl transition rounded-2xl p-8 text-center">
                        <div className="text-5xl mb-4">🎨</div>
                        <h3 className="text-2xl font-semibold text-gray-800">UI / UX Dizayn</h3>
                        <p className="text-gray-600 mt-3">
                            Estetik, rahat və intuitiv istifadəçi interfeysləri yaradırıq.
                        </p>
                    </div>

                    <div className="bg-white shadow-lg hover:shadow-2xl transition rounded-2xl p-8 text-center">
                        <div className="text-5xl mb-4">🚀</div>
                        <h3 className="text-2xl font-semibold text-gray-800">SEO & Performance</h3>
                        <p className="text-gray-600 mt-3">
                            Saytınızın Google-da daha yaxşı nəticə alması üçün optimizasiya edirik.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Services;
