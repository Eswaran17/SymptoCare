import { Route, BrowserRouter as Router, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SymptomChecker from "./pages/SymptomChecker";
import Loading from "./pages/Loading";
import Result from "./pages/Result";
import DoctorFinder from "./pages/DoctorFinder";

import PrivateRoute from "./components/PrivateRoute"; // ✅ IMPORTANT

function App() {

  return (
    <Router>

      <Navbar />

      <Routes>

        
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        

        <Route
          path="/symptom-checker"
          element={
            <PrivateRoute>
              <SymptomChecker />
            </PrivateRoute>
          }
        />

        <Route
          path="/loading"
          element={
            <PrivateRoute>
              <Loading />
            </PrivateRoute>
          }
        />

        <Route
          path="/result"
          element={
            <PrivateRoute>
              <Result />
            </PrivateRoute>
          }
        />

        <Route
          path="/doctor-finder"
          element={
            <PrivateRoute>
              <DoctorFinder />
            </PrivateRoute>
          }
        />

      </Routes>

      <Footer />

    </Router>
  );
}

export default App;

