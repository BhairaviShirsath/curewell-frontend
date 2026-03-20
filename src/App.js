import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Doctors from "./pages/Doctors";
import Surgeries from "./pages/Surgeries";
import Specializations from "./pages/Specializations";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Dashboard/>} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/surgeries" element={<Surgeries />} />
          
        <Route path="/specializations" element={<Specializations />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;