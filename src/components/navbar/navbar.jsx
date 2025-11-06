import { NavLink } from "react-router-dom";

function Navbar() {
    const linkClass = ({ isActive }) =>
        isActive
            ? "text-white bg-blue-600 px-4 py-2 rounded-md transition"
            : "text-gray-700 hover:text-blue-600 px-4 py-2 transition";

    return (
        <header className="shadow bg-white sticky top-0 z-50">
            <nav className="max-w-5xl mx-auto flex items-center justify-between py-4 px-6">
                <h1 className="text-2xl font-semibold text-blue-600">MyLogo</h1>
                <div className="flex gap-4">
                    <NavLink to="/" className={linkClass}>
                        Home
                    </NavLink>
                    <NavLink to="/services" className={linkClass}>
                        Services
                    </NavLink>

                    <NavLink to="/about" className={linkClass}>
                        About
                    </NavLink>

                    <NavLink to="/contact" className={linkClass}>
                        Contact
                    </NavLink>

                    <NavLink to="/product" className={linkClass}>
                        Product
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
