import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaHeartbeat,
    FaArrowRight,
} from "react-icons/fa";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "https://localhost:44380/api/auth/signup",
                {
                    name,
                    email,
                    password,
                }
            );

            alert("Registration Successful");
            navigate("/login");
        } catch (error) {
            alert(error.response?.data || "Registration Failed");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 flex items-center justify-center px-6 py-10">

            <div className="max-w-6xl w-full grid md:grid-cols-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">

                
                <div className="hidden md:flex flex-col justify-center p-10 bg-gradient-to-br from-violet-500 via-pink-500 to-cyan-500 text-white">

                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl mb-6 animate-pulse">
                        <FaHeartbeat />
                    </div>

                    <h2 className="text-4xl font-bold leading-tight">
                        Join SymptoCare Today
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-white/90">
                        Create your account to access AI symptom analysis, health
                        reports, and nearby doctor recommendations instantly.
                    </p>

                    <img
                        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
                        alt="Healthcare Registration"
                        className="mt-8 rounded-3xl shadow-xl object-cover h-60"
                    />
                </div>

                
                <div className="p-8 md:p-12">

                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-violet-700">
                            Create Account
                        </h2>

                        <p className="text-slate-600 mt-2">
                            Register to start checking symptoms
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className="mt-8 space-y-5">

                        
                        <div className="relative">
                            <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" />

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-300"
                            />
                        </div>

                        
                        <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" />

                            <input
                                type="email"
                                placeholder="Enter Your Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-300"
                            />
                        </div>

                        
                        <div className="relative">
                            <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" />

                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-300"
                            />
                        </div>

                        
                        <button
                            type="submit"
                            className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-semibold shadow-md hover:scale-[1.02] transition duration-300 flex items-center justify-center gap-2"
                        >
                            Register
                            <FaArrowRight />
                        </button>
                    </form>

                    
                    <p className="text-center text-slate-600 mt-6">
                        Already have an account?
                        <Link
                            to="/login"
                            className="ml-2 font-semibold text-violet-700 hover:text-pink-500 transition"
                        >
                            Login
                        </Link>
                    </p>

                    
                    <div className="mt-8 text-center text-sm text-slate-500">
                        Secure signup • Quick access • Personalized care
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Register;