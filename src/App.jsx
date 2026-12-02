import { BrowserRouter, Routes, Route } from "react-router-dom";
import Entete from "./composants/Entete";
import PiedPage from "./composants/PiedPage";
import Accueil from "./pages/Accueil";
import Matieres from "./pages/Matieres";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <Entete />
        <main className="contenu-principal">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/matieres" element={<Matieres />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <PiedPage />
      </div>
    </BrowserRouter>
  );
}

export default App;

