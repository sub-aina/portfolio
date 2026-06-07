import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { Preloader } from "./components/preloader";
import PortfolioHome from "./components/PortfolioHome";
import { Playground } from "./components/Playground";
import RetroExperience from "./components/experience";
import About from "./components/about";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Preloader />} />
        <Route path="/home" element={<PortfolioHome />} />
        <Route path="/project" element={<Playground />} />
        <Route path="/experience" element={<RetroExperience />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
