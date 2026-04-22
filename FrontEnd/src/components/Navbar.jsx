import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUserCircle,
    FaSignOutAlt,
    FaBars,
    FaTimes,
} from "react-icons/fa";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState(null);

    const navigate = useNavigate();

    
    useEffect(() => {
        const checkUser = () => {
            const storedUser = localStorage.getItem("user");
            setUser(storedUser ? JSON.parse(storedUser) : null);
        };

        checkUser();

        
        window.addEventListener("storage", checkUser);

        return () => window.removeEventListener("storage", checkUser);
    }, []);

    
    const handleLogout = () => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    };

    return (
        <nav className="w-full sticky top-0 z-50 bg-gradient-to-r from-violet-100 via-pink-50 to-cyan-100 backdrop-blur-lg border-b border-white/50 shadow-md">

            
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                
                <h2
                    onClick={() => navigate("/")}
                    className="text-3xl font-bold tracking-wide text-violet-700 cursor-pointer transition duration-300 hover:scale-105"
                >
                    Sympto<span className="text-pink-500">Care</span>
                </h2>

                
                <ul className="hidden md:flex items-center gap-7 font-medium text-slate-700">

                    <li>
                        <Link to="/" className="hover:text-violet-600">Home</Link>
                    </li>

                    
                    {user && (
                        <>
                            <li>
                                <Link to="/symptom-checker" className="hover:text-violet-600">
                                    Symptom Checker
                                </Link>
                            </li>

                            <li>
                                <Link to="/doctor-finder" className="hover:text-violet-600">
                                    Locate Clinic
                                </Link>
                            </li>
                        </>
                    )}

                    
                    {user ? (
                        <>
                            <li className="flex items-center gap-2 text-violet-700 bg-white px-4 py-2 rounded-full shadow-sm">
                                <FaUserCircle />
                                {user.name || "User"} 
                            </li>

                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white flex items-center gap-2"
                                >
                                    <FaSignOutAlt />
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link
                                    to="/login"
                                    className="px-4 py-2 rounded-full border border-violet-400 text-violet-700"
                                >
                                    Login
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/register"
                                    className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white"
                                >
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>

                
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-3xl text-violet-700"
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            
            <div
                className={`md:hidden transition-all duration-500 ${
                    menuOpen ? "max-h-[600px]" : "max-h-0 overflow-hidden"
                }`}
            >
                <ul className="px-6 pb-5 pt-2 space-y-4 bg-white/90 text-slate-700">

                    <li>
                        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    </li>

                    
                    {user && (
                        <>
                            <li>
                                <Link to="/symptom-checker" onClick={() => setMenuOpen(false)}>
                                    Symptom Checker
                                </Link>
                            </li>

                            <li>
                                <Link to="/doctor-finder" onClick={() => setMenuOpen(false)}>
                                    Locate Clinic
                                </Link>
                            </li>
                        </>
                    )}

                    {user ? (
                        <>
                            <li className="flex items-center gap-2 bg-violet-50 px-4 py-3 rounded-xl">
                                <FaUserCircle />
                                {user.name || "User"} 
                            </li>

                            <li>
                                <button
                                    onClick={handleLogout}
                                    className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-cyan-500 text-white"
                                >
                                    Logout
                                </button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li>
                                <Link to="/login" onClick={() => setMenuOpen(false)}>
                                    Login
                                </Link>
                            </li>

                            <li>
                                <Link to="/register" onClick={() => setMenuOpen(false)}>
                                    Register
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;



