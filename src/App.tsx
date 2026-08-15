import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DeasProvider } from "./context/DeasContext";
import Encabezado from "./components/Encabezado";
import Home from "./pages/Home";
import Cobertura from "./pages/Cobertura";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <DeasProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-[var(--color-fondo)] text-[var(--color-texto)]">
          <Encabezado />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cobertura" element={<Cobertura />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </BrowserRouter>
    </DeasProvider>
  );
}
