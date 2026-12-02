import { useState } from "react";
import { matieresData } from "../data/matieres";
import CarteMatiere from "../composants/CarteMatiere";

function Matieres() {
  // États pour le filtrage (Atelier 03)
  const [recherche, setRecherche] = useState("");
  const [avancementMin, setAvancementMin] = useState(0);

  // Filtrage des matières selon le nom et le pourcentage minimum
  const matieresFiltrees = matieresData.filter((matiere) => {
    const pourcentage = Math.round((matiere.chapitresRevises / matiere.chapitresTotal) * 100);
    const correspondNom = matiere.nom.toLowerCase().includes(recherche.toLowerCase());
    const correspondPourcentage = pourcentage >= avancementMin;

    return correspondNom && correspondPourcentage;
  });

  return (
    <div className="page-container">
      <h1>Suivi des Révisions des Matières</h1>

      {/* Barre de filtrage (exactement comme Atelier 03) */}
      <div className="barre-filtres">
        <input
          type="text"
          placeholder="Rechercher par nom de matière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="input-recherche"
        />

        <div className="filtre-slider">
          <label>Filtrer par avancement minimal : </label>
          <input
            type="range"
            min="0"
            max="100"
            value={avancementMin}
            onChange={(e) => setAvancementMin(Number(e.target.value))}
          />
          <span>{avancementMin}%</span>
        </div>
      </div>

      <p className="compteur-resultats">
        <strong>Nombre de matières trouvées : {matieresFiltrees.length}</strong>
      </p>

      {/* Affichage des cartes */}
      <div className="grille-cartes">
        {matieresFiltrees.map((matiere) => (
          <CarteMatiere key={matiere.id} matiere={matiere} />
        ))}
      </div>
    </div>
  );
}

export default Matieres;
