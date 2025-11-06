import { Link } from "react-router";

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-10 ">
            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h2 className="text-2xl font-semibold text-white">MyLogo</h2>
                    <p className="mt-3 text-gray-400">
                        Keyfiyyətli xidmət və müştəri məmnuniyyəti bizim üçün önəmlidir.
                    </p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Səhifələr</h3>
                    <ul className="mt-3 space-y-2">
                        <li><Link to="/" className="hover:text-white transition">Home</Link></li>
                        <li><Link to="/services" className="hover:text-white transition">Services</Link></li>
                        <li><Link to="/about" className="hover:text-white transition">About</Link></li>
                        <li><Link to="/contact" className="hover:text-white transition">Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-white">Əlaqə</h3>
                    <ul className="mt-3 space-y-2">
                        <li>Email: contact@example.com</li>
                        <li>Tel: +994 50 000 00 00</li>
                        <li>Bakı, Azərbaycan</li>
                    </ul>
                </div>
            </div>
            <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-4">
                © 2025 Bütün hüquqlar qorunur.
            </div>
        </footer>
    );
}

export default Footer;
