import { Link } from "react-router-dom";

function Entete() {
  return (
    <header id="entete">
      <div className="logo">Gestion des Révisions</div>
      <nav>
        <ul>
          <li><Link to="/">Accueil</Link></li>
          <li><Link to="/matieres">Mes Matières</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Entete;
