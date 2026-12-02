import { useState } from "react";

function Accueil() {
  // État pour le compteur d'heures révisées (Atelier 02)
  const [heures, setHeures] = useState(0);

  const incrementer = () => setHeures(heures + 1);
  const decrementer = () => {
    if (heures > 0) setHeures(heures - 1);
  };
  const reinitialiser = () => setHeures(0);

  return (
    <div className="page-container">
      <h1>Bienvenue sur l'Application de Gestion des Révisions</h1>

      {/* Les 2 cartes comme dans la capture de l'Atelier 03 */}
      <div className="grille-accueil">
        <div className="bloc-info">
          <h3>🎯 Objectif Pédagogique</h3>
          <p>Cette application permet de mettre en pratique les concepts React vus en atelier :</p>
          <ul>
            <li>Composants fonctionnels</li>
            <li>Props et état (State avec useState)</li>
            <li>Gestion des événements</li>
            <li>Routing avec React Router</li>
            <li>Rendu conditionnel</li>
          </ul>
        </div>

        <div className="bloc-info">
          <h3>📋 Fonctionnalités</h3>
          <ul>
            <li>Consulter l'avancement des révisions par matière</li>
            <li>Rechercher une matière par nom</li>
            <li>Filtrer par pourcentage minimum</li>
            <li>Visualisation colorée des résultats</li>
          </ul>
        </div>
      </div>

      {/* Petit compteur interactif (Atelier 02) */}
      <div className="bloc-compteur">
        <h3>⏱️ Suivi rapide : Heures révisées aujourd'hui</h3>
        <p className="valeur-compteur">{heures} heure(s)</p>
        <div className="groupe-boutons">
          <button className="btn" onClick={incrementer}>+ 1 Heure</button>
          <button className="btn" onClick={decrementer}>- 1 Heure</button>
          <button className="btn btn-reset" onClick={reinitialiser}>Réinitialiser</button>
        </div>
      </div>
    </div>
  );
}

export default Accueil;
