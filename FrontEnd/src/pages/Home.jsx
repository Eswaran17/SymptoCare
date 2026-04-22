import { useNavigate } from "react-router-dom";
import {
    FaHeartbeat,
    FaUserMd,
    FaHospital,
    FaShieldAlt,
} from "react-icons/fa";

function Home() {
    const navigate = useNavigate();

    return (
        <div className="w-full min-h-screen bg-gradient-to-b from-violet-50 via-pink-50 to-cyan-50">

            
            <section className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10 items-center">

                
                <div>
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-800 leading-tight">
                        AI Symptom <span className="text-violet-600">Checker</span>
                    </h1>

                    <p className="mt-5 text-lg text-slate-600 leading-8">
                        Check your symptoms instantly using AI Analysis. <br />
                        Get possible health insights, risk level evaluation, and
                        specialist recommendations near you.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <button
                            onClick={() => navigate("/symptom-checker")}
                            className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-semibold shadow-md hover:scale-105 transition duration-300"
                        >
                            Start Checking
                        </button>

                        <button
                            onClick={() => navigate("/doctor-finder")}
                            className="px-6 py-3 rounded-full border border-violet-400 text-violet-700 hover:bg-violet-100 transition duration-300"
                        >
                            Locate Clinic
                        </button>
                    </div>
                </div>

                
                <div className="flex justify-center">
                    <img
                        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef"
                        alt="Doctor"
                        className="w-full max-w-md rounded-3xl shadow-xl object-cover hover:scale-105 transition duration-500"
                    />
                </div>
            </section>

            
            <section className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold text-center text-slate-800">
                    Why Choose SymptoCare?
                </h2>

                <div className="grid md:grid-cols-4 gap-6 mt-10">

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-2 transition duration-300">
                        <FaHeartbeat className="text-4xl text-pink-500 mb-4" />
                        <h3 className="text-xl font-semibold text-slate-800">
                            Instant Analysis
                        </h3>
                        <p className="text-slate-600 mt-2">
                            Quickly understand your symptoms using smart AI technology.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-2 transition duration-300">
                        <FaShieldAlt className="text-4xl text-violet-500 mb-4" />
                        <h3 className="text-xl font-semibold text-slate-800">
                            Risk Evaluation
                        </h3>
                        <p className="text-slate-600 mt-2">
                            Get possible risk levels and know when to seek help.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-2 transition duration-300">
                        <FaUserMd className="text-4xl text-cyan-500 mb-4" />
                        <h3 className="text-xl font-semibold text-slate-800">
                            Specialist Advice
                        </h3>
                        <p className="text-slate-600 mt-2">
                            Find suitable doctors based on your symptoms.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-2xl shadow-md hover:-translate-y-2 transition duration-300">
                        <FaHospital className="text-4xl text-emerald-500 mb-4" />
                        <h3 className="text-xl font-semibold text-slate-800">
                            Nearby Clinics
                        </h3>
                        <p className="text-slate-600 mt-2">
                            Discover hospitals and clinics near your location.
                        </p>
                    </div>

                </div>
            </section>

            
            <section className="max-w-5xl mx-auto px-6 py-14">
                <div className="bg-gradient-to-r from-violet-500 to-cyan-500 rounded-3xl p-10 text-center text-white shadow-xl">
                    <h2 className="text-3xl font-bold">
                        Your Health Starts with Awareness
                    </h2>

                    <p className="mt-4 text-lg text-white/90">
                        Use our AI powered symptom checker to take the first step toward
                        better health today.
                    </p>

                    <button
                        onClick={() => navigate("/symptom-checker")}
                        className="mt-6 px-8 py-3 bg-white text-violet-700 rounded-full font-semibold hover:scale-105 transition duration-300"
                    >
                        Start Now
                    </button>
                </div>
            </section>
        </div>
    );
}

export default Home;