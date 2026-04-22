import { useLocation } from "react-router-dom";
import {
    FaHospital,
    FaUserMd,
    FaMapMarkerAlt,
    FaStar,
    FaClock,
    FaHeartbeat,
} from "react-icons/fa";

function DoctorFinder() {

    const location = useLocation();

    
    const rawCondition = location.state?.condition || "";
    const condition = rawCondition.toLowerCase().trim();

    
    const doctorMap = [
        { keyword: "viral fever", specialist: "General Physician" },
        { keyword: "common cold", specialist: "General Physician" },
        { keyword: "headache", specialist: "Neurologist" },
        { keyword: "hair loss", specialist: "Dermatologist" },
        { keyword: "skin allergy", specialist: "Dermatologist" },
        { keyword: "acne", specialist: "Dermatologist" },
        { keyword: "gastric", specialist: "Gastroenterologist" },
        { keyword: "food poisoning", specialist: "General Physician" },
        { keyword: "loose motion", specialist: "General Physician" },
        { keyword: "heart issue", specialist: "Cardiologist" },
        { keyword: "respiratory", specialist: "Pulmonologist" },
        { keyword: "vertigo", specialist: "Neurologist" },
        { keyword: "back pain", specialist: "Orthopedic" },
        { keyword: "arthritis", specialist: "Orthopedic" },
        { keyword: "eye infection", specialist: "Ophthalmologist" },
        { keyword: "ear infection", specialist: "ENT Specialist" },
        { keyword: "tooth decay", specialist: "Dentist" },
        { keyword: "metabolic", specialist: "General Physician" },
        { keyword: "obesity", specialist: "Nutritionist" },
        { keyword: "anxiety", specialist: "Psychiatrist" },
        { keyword: "depression", specialist: "Psychologist" },
        { keyword: "throat infection", specialist: "ENT Specialist" },
        { keyword: "weakness", specialist: "General Physician" },
        { keyword: "diabetes", specialist: "Endocrinologist" },
        { keyword: "hypertension", specialist: "Cardiologist" },
        { keyword: "migraine", specialist: "Neurologist" },
        { keyword: "sleep disorder", specialist: "Neurologist" },
        { keyword: "constipation", specialist: "Gastroenterologist" },
        { keyword: "ulcer", specialist: "Gastroenterologist" },
        { keyword: "allergy", specialist: "Allergist" },
        { keyword: "thyroid", specialist: "Endocrinologist" },
        { keyword: "pcos", specialist: "Gynecologist" },
        { keyword: "pregnancy", specialist: "Gynecologist" },
        { keyword: "knee pain", specialist: "Orthopedic" },
        { keyword: "fracture", specialist: "Orthopedic" },
        { keyword: "sinusitis", specialist: "ENT Specialist" },
        { keyword: "asthma", specialist: "Pulmonologist" },
        { keyword: "covid", specialist: "General Physician" },
        { keyword: "burn", specialist: "General Physician" },
        { keyword: "wound", specialist: "General Physician" },
        { keyword: "food allergy", specialist: "Allergist" },
        { keyword: "vision problem", specialist: "Ophthalmologist" },
        { keyword: "tinnitus", specialist: "ENT Specialist" },
        { keyword: "memory loss", specialist: "Neurologist" },
        { keyword: "paralysis", specialist: "Neurologist" },
        { keyword: "kidney", specialist: "Nephrologist" },
        { keyword: "uti", specialist: "Urologist" },
        { keyword: "liver", specialist: "Hepatologist" },
        { keyword: "cholesterol", specialist: "Cardiologist" },
        { keyword: "low blood pressure", specialist: "General Physician" },
    ];

    
    let selectedSpecialist = "General Physician";

    for (let item of doctorMap) {
        if (condition.includes(item.keyword)) {
            selectedSpecialist = item.specialist;
            break;
        }
    }

    
    const doctors = [
        {
            name: "Apollo Hospital",
            specialist: selectedSpecialist,
            distance: "2 km",
        },
        {
            name: "City Care Hospital",
            specialist: selectedSpecialist,
            distance: "3 km",
        },
        {
            name: "Care Medical Center",
            specialist: selectedSpecialist,
            distance: "4 km",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-cyan-100 px-6 py-12">

            <div className="max-w-7xl mx-auto">

                
                <div className="text-center mb-12">
                    <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 flex items-center justify-center shadow-xl">
                        <FaHeartbeat className="text-white text-4xl" />
                    </div>

                    <h1 className="text-4xl font-bold mt-5">
                        Doctors for <span className="text-violet-600">{rawCondition}</span>
                    </h1>
                </div>

                
                <div className="grid md:grid-cols-3 gap-6">

                    {doctors.map((doc, index) => (
                        <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">

                            <h3 className="text-xl font-bold text-violet-700">
                                {doc.name}
                            </h3>

                            <p className="flex items-center gap-2 mt-3">
                                <FaUserMd /> {doc.specialist}
                            </p>

                            <p className="flex items-center gap-2 mt-2">
                                <FaMapMarkerAlt /> {doc.distance}
                            </p>

                            <p className="flex items-center gap-2 mt-2">
                                <FaClock /> Open Today
                            </p>

                            <p className="flex items-center gap-2 mt-2">
                                <FaStar /> 4.8 Rating
                            </p>

                        </div>
                    ))}

                </div>

            </div>
        </div>
    );
}

export default DoctorFinder;



