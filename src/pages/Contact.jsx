import { useState } from "react";

function Contact() {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Merci ${nom} ! Votre remarque a bien été envoyée.`);
    setNom("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="page-container">
      <h1>Contactez-nous</h1>
      <form className="formulaire-contact" onSubmit={handleSubmit}>
        <label htmlFor="nom">Nom :</label>
        <input
          type="text"
          id="nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <label htmlFor="email">Email :</label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="message">Message / Matière à ajouter :</label>
        <textarea
          id="message"
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>

        <button type="submit" className="btn-envoyer">Envoyer</button>
      </form>
    </div>
  );
}

export default Contact;
