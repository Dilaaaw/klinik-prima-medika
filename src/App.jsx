import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RawatJalan from "./pages/RawatJalan";
import Pasien from "./pages/Pasien";
import LayananAdmin from "./pages/LayananAdmin";
import AdminPengumuman from "./pages/AdminPengumuman";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} /> {/* BERANDA */}
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rawat" element={<RawatJalan />} />
        <Route path="/pasien" element={<Pasien />} />
<Route path="/layanan-admin" element={<LayananAdmin />} />
<Route path="/slider" element={<AdminPengumuman />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;