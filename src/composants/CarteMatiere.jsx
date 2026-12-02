function CarteMatiere({ matiere }) {
  // Calcul du pourcentage de révision
  const pourcentage = Math.round((matiere.chapitresRevises / matiere.chapitresTotal) * 100);

  // Déterminer la classe CSS selon le pourcentage (Rendu conditionnel)
  let classeCouleur = "carte-rouge"; // 0% : non commencée
  let statut = "Non commencée";

  if (pourcentage > 0 && pourcentage < 50) {
    classeCouleur = "carte-vert-clair"; // Entre 1% et 49% : en cours
    statut = "En cours";
  } else if (pourcentage >= 50) {
    classeCouleur = "carte-vert-fonce"; // 50% et plus : bien avancée
    statut = "Bien avancée";
  }

  return (
    <div className={`carte ${classeCouleur}`}>
      <h3>{matiere.nom}</h3>
      <p className="id-texte">Code Matière : M0{matiere.id}</p>
      <div className="details-notes">
        <div>
          <span>Total Chapitres :</span>
          <strong>{matiere.chapitresTotal}</strong>
        </div>
        <div>
          <span>Révisés :</span>
          <strong>{matiere.chapitresRevises}</strong>
        </div>
        <div>
          <span>Avancement :</span>
          <strong>{pourcentage}%</strong>
        </div>
      </div>
      <p className="statut-texte">Statut : {statut}</p>
    </div>
  );
}

export default CarteMatiere;
