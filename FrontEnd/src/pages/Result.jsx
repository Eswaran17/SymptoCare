import { useLocation, Link } from "react-router-dom";
import RiskBadge from "../components/RiskBadge";
import { calculateRisk } from "../utils/riskCalculator";
import {
  FaHeartbeat,
  FaUserMd,
  FaLightbulb,
  FaHospital,
  FaArrowRight,
  FaExclamationCircle,
  FaClipboardCheck,
  FaCheckCircle,
  FaNotesMedical,
} from "react-icons/fa";

function Result() {
  const location = useLocation();

  
  let data = location.state?.resultData;

  
  if (!data) {
    try {
      data = JSON.parse(localStorage.getItem("resultData"));
    } catch {
      data = null;
    }
  }

  
  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 flex items-center justify-center px-6">
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-10 text-center max-w-md w-full">
          <FaExclamationCircle className="text-5xl text-pink-500 mx-auto mb-4 animate-bounce" />

          <h2 className="text-3xl font-bold text-violet-700">
            No Data Found
          </h2>

          <p className="text-slate-600 mt-3">
            Please go back and enter your symptoms.
          </p>

          <Link to="/">
            <button className="mt-6 px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-semibold hover:scale-105 transition duration-300">
              Go Back
            </button>
          </Link>
        </div>
      </div>
    );
  }

  
  const risk = calculateRisk(data.probability || 0);

  
  const condition = (data.condition || data.diagnosis || "General").trim();
  const advice = data.suggestion || data.aiResponse || "No advice available";
  const specialist = data.specialist || "General Physician";

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 px-6 py-12">

      <div className="max-w-6xl mx-auto">

        
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center shadow-xl animate-pulse">
            <FaHeartbeat className="text-white text-4xl" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-5">
            Health Analysis Report
          </h2>

          <p className="text-slate-600 mt-3 text-lg max-w-2xl mx-auto">
            AI-generated insights based on your symptoms.
          </p>
        </div>

        
        <div className="grid md:grid-cols-3 gap-5 mb-8">

          <div className="bg-white/80 rounded-2xl p-5 shadow-lg text-center">
            <FaClipboardCheck className="text-violet-500 text-3xl mx-auto mb-3" />
            <p className="text-sm text-slate-500">Detected Condition</p>
            <h3 className="font-bold text-slate-800 text-lg">
              {condition}
            </h3>
          </div>

          <div className="bg-white/80 rounded-2xl p-5 shadow-lg text-center">
            <FaNotesMedical className="text-pink-500 text-3xl mx-auto mb-3" />
            <p className="text-sm text-slate-500">Probability</p>
            <h3 className="font-bold text-slate-800 text-lg">
              {data.probability || 0}%
            </h3>
          </div>

          <div className="bg-white/80 rounded-2xl p-5 shadow-lg text-center">
            <FaCheckCircle className="text-cyan-500 text-3xl mx-auto mb-3" />
            <p className="text-sm text-slate-500">Risk Level</p>

            <div className="mt-2 flex justify-center">
              <RiskBadge level={risk} />
            </div>
          </div>

        </div>

        
        <div className="grid md:grid-cols-2 gap-6">

          
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-6 hover:-translate-y-1 transition duration-300">
            <h3 className="text-2xl font-bold text-violet-700 flex items-center gap-3">
              <FaHeartbeat className="text-pink-500" />
              Diagnosis Details
            </h3>

            <div className="mt-5 space-y-3 text-slate-700">
              <p><strong>Condition:</strong> {condition}</p>
              <p><strong>Probability:</strong> {data.probability || 0}%</p>

              <div className="flex items-center gap-3 pt-2">
                <span className="font-semibold">Risk Level:</span>
                <RiskBadge level={risk} />
              </div>
            </div>
          </div>

          
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-6 hover:-translate-y-1 transition duration-300">
            <h3 className="text-2xl font-bold text-violet-700 flex items-center gap-3">
              <FaUserMd className="text-cyan-500" />
              Specialist Recommendation
            </h3>

            <p className="mt-5 text-slate-700 leading-8">
              {specialist}
            </p>
          </div>

          
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-6 hover:-translate-y-1 transition duration-300">
            <h3 className="text-2xl font-bold text-violet-700 flex items-center gap-3">
              <FaLightbulb className="text-yellow-500" />
              AI Medical Advice
            </h3>

            <p className="mt-5 text-slate-700 leading-8">
              {advice}
            </p>
          </div>

          
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-6 hover:-translate-y-1 transition duration-300">
            <h3 className="text-2xl font-bold text-violet-700 flex items-center gap-3">
              <FaHospital className="text-emerald-500" />
              Nearby Clinics
            </h3>

            <ul className="mt-5 space-y-3 text-slate-700">
              {data.clinics ? (
                data.clinics.split(",").map((clinic, index) => (
                  <li
                    key={index}
                    className="bg-slate-50 px-4 py-3 rounded-xl shadow-sm hover:bg-violet-50 transition"
                  >
                    {clinic.trim()}
                  </li>
                ))
              ) : (
                <li>No clinics available</li>
              )}
            </ul>
          </div>

        </div>

        
        <div className="text-center mt-10">
          <Link
            to="/doctor-finder"
            state={{ condition }}
          >
            <button className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 text-white font-semibold shadow-md hover:scale-105 transition duration-300 inline-flex items-center gap-2">
              Find Doctors
              <FaArrowRight />
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Result;