import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar({ onLogout }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Mobile Hamburger Button */}
            <button
                onClick={() => setIsOpen(true)}
                className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-white shadow-md text-gray-700 hover:bg-gray-100"
            >
                ☰
            </button>

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-40 h-screen w-64 flex-shrink-0 flex flex-col bg-white text-gray-700 shadow-md transform transition-transform duration-300 
                    ${isOpen ? "translate-x-0" : "-translate-x-full"} 
                    md:translate-x-0 md:static`}
            >
                {/* Logo */}
                <div className="h-16 flex items-center justify-center mt-10">
                    <h2 className="text-2xl font-extrabold text-pink-600 tracking-tight">
                        MyApp
                    </h2>
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto">
                    <ul className="mt-6 space-y-1">
                        {[
                            { to: "/dashboard", label: "Home", icon: "🏠" },
                            { to: "/dashboard/income", label: "Income", icon: "📊" },
                            { to: "/dashboard/expense", label: "Expense", icon: "⚙️" },
                        ].map(({ to, label, icon }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    end={to === "/dashboard"} // exact match for Home
                                    className={({ isActive }) =>
                                        `flex items-center px-6 py-3 space-x-3 text-sm font-medium rounded-r-full transition-all duration-200 ${
                                            isActive
                                                ? "bg-pink-100 text-pink-700 font-semibold"
                                                : "hover:bg-gray-100 text-gray-700"
                                        }`
                                    }
                                    onClick={() => setIsOpen(false)} // close sidebar on mobile after click
                                >
                                    <span className="text-lg">{icon}</span>
                                    <span>{label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Logout */}
                <div>
                    <button
                        onClick={() => {
                            onLogout();
                            setIsOpen(false);
                        }}
                        className="w-full flex items-center justify-center space-x-2 px-6 py-3 text-red-600 font-semibold hover:bg-red-100 transition text-sm"
                    >
                        <span className="text-lg">🚪</span>
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}

export default Sidebar;
