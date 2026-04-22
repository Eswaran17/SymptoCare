import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    FaHeartbeat,
    FaArrowRight,
    FaRobot,
    FaShieldAlt,
    FaClinicMedical,
} from "react-icons/fa";

function SymptomChecker() {
    const [symptoms, setSymptoms] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async () => {
        if (symptoms.trim() === "") {
            alert("Enter symptoms");
            return;
        }

        try {
            setLoading(true);

            
            localStorage.removeItem("resultData");

            
            navigate("/loading");

            const response = await axios.post(
                "https://localhost:44380/api/health/analyze",
                { symptoms }
            );

            console.log("API RESPONSE:", response.data);

            localStorage.setItem(
                "resultData",
                JSON.stringify(response.data)
            );

            setTimeout(() => {
                navigate("/result", {
                    state: { resultData: response.data },
                });
            }, 500);

        } catch (error) {
            console.error("API ERROR:", error);

            if (error.response && error.response.data) {
                localStorage.setItem(
                    "resultData",
                    JSON.stringify(error.response.data)
                );

                navigate("/result", {
                    state: { resultData: error.response.data },
                });

            } else {
                const demoData = {
                    condition: "General Illness",
                    probability: 60,
                    specialist: "General Physician",
                    suggestion:
                        "Take rest, stay hydrated, and consult a doctor if symptoms continue.",
                    clinics:
                        "Apollo Hospital, City Clinic, MedLife Center",
                };

                localStorage.setItem(
                    "resultData",
                    JSON.stringify(demoData)
                );

                navigate("/result", {
                    state: { resultData: demoData },
                });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100">

            
            <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">

                
                <div>
                    <span className="inline-block px-4 py-2 rounded-full bg-white shadow-md text-violet-700 font-medium mb-5">
                        AI Health Assistant
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
                        Check Your <span className="text-violet-600">Symptoms</span>
                        <br />
                        Instantly with AI
                    </h1>

                    <p className="mt-5 text-lg text-slate-600 leading-8">
                        Enter your symptoms and get possible conditions, risk level,
                        medical advice, and specialist recommendations.
                    </p>

                    
                    <div className="mt-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-6">

                        <h3 className="text-2xl font-bold text-violet-700 flex items-center gap-3">
                            <FaHeartbeat className="text-pink-500" />
                            Enter Symptoms
                        </h3>

                        <textarea
                            placeholder="Example: fever, headache, cough"
                            value={symptoms}
                            onChange={(e) => setSymptoms(e.target.value)}
                            rows="5"
                            className="w-full mt-5 p-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-300 resize-none"
                        />

                        <button
                            onClick={handleSubmit}
                            disabled={loading}
                            className="mt-5 w-full py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-semibold shadow-md hover:scale-[1.02] transition duration-300 flex items-center justify-center gap-2"
                        >
                            {loading ? "Analyzing..." : "Analyze Symptoms"}
                            <FaArrowRight />
                        </button>

                    </div>
                </div>

                
                <div className="flex justify-center">
                    <img
                        src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=80"
                        alt="AI Health"
                        className="w-full max-w-lg rounded-3xl shadow-2xl object-cover hover:scale-105 transition duration-500"
                    />
                </div>

            </section>

            
            <section className="max-w-7xl mx-auto px-6 pb-14">
                <h2 className="text-3xl font-bold text-center text-slate-800">
                    Why Use SymptoCare?
                </h2>

                <p className="text-center text-slate-600 mt-3 max-w-2xl mx-auto">
                    Smart AI healthcare assistance for quick symptom insights.
                </p>

                <div className="grid md:grid-cols-3 gap-6 mt-10">

                    <div className="bg-white/80 rounded-3xl p-6 shadow-xl text-center hover:-translate-y-2 transition duration-300">
                        <FaRobot className="text-4xl text-violet-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-800">
                            AI Powered Analysis
                        </h3>
                        <p className="text-slate-600 mt-3">
                            Get smart condition predictions based on entered symptoms.
                        </p>
                    </div>

                    <div className="bg-white/80 rounded-3xl p-6 shadow-xl text-center hover:-translate-y-2 transition duration-300">
                        <FaShieldAlt className="text-4xl text-pink-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-800">
                            Risk Evaluation
                        </h3>
                        <p className="text-slate-600 mt-3">
                            Understand low, medium, or high risk levels instantly.
                        </p>
                    </div>

                    <div className="bg-white/80 rounded-3xl p-6 shadow-xl text-center hover:-translate-y-2 transition duration-300">
                        <FaClinicMedical className="text-4xl text-cyan-500 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-800">
                            Nearby Clinics
                        </h3>
                        <p className="text-slate-600 mt-3">
                            Find clinics and doctors based on your health needs.
                        </p>
                    </div>

                </div>
            </section>

        </div>
    );
}

export default SymptomChecker;