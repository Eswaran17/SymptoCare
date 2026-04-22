import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaHeartbeat,
    FaNotesMedical,
    FaCheckCircle,
} from "react-icons/fa";

function Loading() {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate("/result");
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 flex items-center justify-center px-6">

            <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-white/50 text-center">

                
                <div className="relative w-28 h-28 mx-auto mb-6">

                    
                    <div className="absolute inset-0 rounded-full border-4 border-pink-200"></div>

                    
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-pink-500 border-r-cyan-500 animate-spin"></div>

                    
                    <div className="absolute inset-4 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center animate-pulse shadow-lg">
                        <FaHeartbeat className="text-white text-3xl" />
                    </div>
                </div>

                
                <h2 className="text-2xl font-bold text-violet-700">
                    Analyzing Symptoms...
                </h2>

                <p className="text-slate-600 mt-3 leading-7">
                    Our AI is reviewing your symptoms and preparing
                    personalized health insights.
                </p>

                
                <div className="mt-8 space-y-3 text-left">

                    <div className="flex items-center gap-3 bg-violet-50 p-3 rounded-xl animate-pulse">
                        <FaNotesMedical className="text-violet-500" />
                        <span className="text-slate-700 text-sm">
                            Checking symptom patterns
                        </span>
                    </div>

                    <div className="flex items-center gap-3 bg-pink-50 p-3 rounded-xl animate-pulse delay-150">
                        <FaHeartbeat className="text-pink-500" />
                        <span className="text-slate-700 text-sm">
                            Estimating health risk level
                        </span>
                    </div>

                    <div className="flex items-center gap-3 bg-cyan-50 p-3 rounded-xl animate-pulse delay-300">
                        <FaCheckCircle className="text-cyan-500" />
                        <span className="text-slate-700 text-sm">
                            Preparing recommendations
                        </span>
                    </div>

                </div>

                
                <p className="text-xs text-slate-500 mt-6">
                    Please wait a moment...
                </p>
            </div>
        </div>
    );
}

export default Loading;