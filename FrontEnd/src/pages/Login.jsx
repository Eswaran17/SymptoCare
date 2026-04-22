import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import {
    FaEnvelope,
    FaLock,
    FaHeartbeat,
    FaArrowRight,
} from "react-icons/fa";

function Login() {

    const navigate = useNavigate();
    const location = useLocation();
    const from = 
    location.state?.from || "/";
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "https://localhost:44380/api/auth/login",
                {
                    email,
                    password,
                }
            );

            
            localStorage.setItem("user", JSON.stringify(res.data));

            alert("Login Successful");
            navigate(from, { replace: true });
        } catch (error) {
            alert("Invalid Email or Password");
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 flex items-center justify-center px-6 py-10">

            <div className="max-w-6xl w-full grid md:grid-cols-2 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">

                
                <div className="hidden md:flex flex-col justify-center p-10 bg-gradient-to-br from-violet-500 via-pink-500 to-cyan-500 text-white relative">

                    <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-4xl mb-6 animate-pulse">
                        <FaHeartbeat />
                    </div>

                    <h2 className="text-4xl font-bold leading-tight">
                        Welcome to SymptoCare
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-white/90">
                        Login securely to continue symptom checks, AI health reports,
                        and clinic recommendations.
                    </p>

                    <img
                        src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"
                        alt="Healthcare"
                        className="mt-8 rounded-3xl shadow-xl object-cover h-60"
                    />
                </div>

                
                <div className="p-8 md:p-12">

                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-violet-700">
                            Welcome
                        </h2>

                        <p className="text-slate-600 mt-2">
                            Login to continue your health check
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="mt-8 space-y-5">

                        
                        <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-500" />

                            <input
                                type="email"
                                placeholder="Enter Your Email"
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
                                placeholder="Enter Your Password"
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
                            Login
                            <FaArrowRight />
                        </button>
                    </form>

                    
                    <p className="text-center text-slate-600 mt-6">
                        Don't have an account?
                        <Link
                            to="/register"
                            className="ml-2 font-semibold text-violet-700 hover:text-pink-500 transition"
                        >
                            Register
                        </Link>
                    </p>

                    
                    <div className="mt-8 text-center text-sm text-slate-500">
                        Secure login • Protected data • Fast access
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Login;