import {
    FaWhatsapp,
    FaFacebook,
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaHeartbeat,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-gradient-to-r from-violet-100 via-pink-50 to-cyan-100 border-t border-white/50 shadow-inner mt-10">

            <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 gap-8">

                
                <div>
                    <h2 className="text-2xl font-bold text-violet-700 flex items-center gap-2">
                        <FaHeartbeat className="text-pink-500" />
                        Sympto<span className="text-pink-500">Care</span>
                    </h2>

                    <p className="mt-4 text-slate-600 leading-7 text-sm">
                        AI-powered healthcare assistant helping users analyze symptoms,
                        discover possible risks, and locate trusted clinics nearby.
                    </p>
                </div>

                
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">
                        Quick Links
                    </h3>

                    <ul className="space-y-2 text-slate-600 text-sm">
                        <li className="hover:text-violet-600 transition cursor-pointer">
                            Home
                        </li>
                        <li className="hover:text-violet-600 transition cursor-pointer">
                            Symptom Checker
                        </li>
                        <li className="hover:text-violet-600 transition cursor-pointer">
                            Locate Clinic
                        </li>
                        <li className="hover:text-violet-600 transition cursor-pointer">
                            Login
                        </li>
                    </ul>
                </div>

                
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">
                        Contact Us
                    </h3>

                    <ul className="space-y-3 text-slate-600 text-sm">
                        <li className="flex items-center gap-2">
                            <FaPhoneAlt className="text-cyan-500" />
                            +91 98765 43210
                        </li>

                        <li className="flex items-center gap-2">
                            <FaEnvelope className="text-pink-500" />
                            support@symptocare.com
                        </li>

                        <li className="flex items-center gap-2">
                            <FaMapMarkerAlt className="text-violet-500" />
                            Chennai, Tamil Nadu
                        </li>
                    </ul>
                </div>

                
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4">
                        Follow Us
                    </h3>

                    <div className="flex items-center gap-4 text-xl">

                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-green-500 shadow-md hover:scale-110 hover:shadow-lg transition duration-300"
                        >
                            <FaWhatsapp />
                        </a>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-600 shadow-md hover:scale-110 hover:shadow-lg transition duration-300"
                        >
                            <FaFacebook />
                        </a>

                        <a
                            href="mailto:support@symptocare.com"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-pink-500 shadow-md hover:scale-110 hover:shadow-lg transition duration-300"
                        >
                            <FaEnvelope />
                        </a>

                    </div>
                </div>
            </div>

            
            <div className="border-t border-white/60 py-4 px-6 text-center text-sm text-slate-600">
                © 2026 SymptoCare. All rights reserved. | Designed for smarter healthcare.
            </div>
        </footer>
    );
}

export default Footer;