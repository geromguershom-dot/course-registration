Autheur : NAMA NKOA GUERSHOM

import { useState, useEffect } from "react";

/*
  ANALYSE CRITIQUE - Devoir 8

  1. Pourquoi un state objet pour les formulaires ?
     Parce que tous les champs appartiennent au même formulaire.
     Un seul state objet est plus facile à gérer qu'un useState
     par champ. On met à jour un seul state avec le spread operator.

  2. Différence input contrôlé vs non contrôlé ?
     - Contrôlé : value={formData.name} + onChange={handleChange}
       React contrôle toujours ce qui s'affiche dans le champ.
     - Non contrôlé : pas de value ni onChange, le DOM gère seul.
       On utilise useRef pour lire la valeur au moment du submit.

  3. Pourquoi la validation en temps réel améliore l'expérience ?
     L'utilisateur voit immédiatement ses erreurs sans attendre
     le submit. C'est plus rapide et plus agréable à utiliser.
*/

function App() {

  // State objet — tous les champs du formulaire ensemble
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    agreeToTerms: false
  });

  // useEffect — change le titre de la page avec le nom
  useEffect(() => {
    document.title = formData.name 
      ? `Inscription de ${formData.name}` 
      : "Course Registration";
  }, [formData.name]);

  // Une seule fonction pour gérer TOUS les champs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // Validation en temps réel
  const errors = {
    name: formData.name === "" ? "Le nom ne peut pas être vide" : "",
    email: !formData.email.includes("@") ? "Email invalide" : "",
    agreeToTerms: !formData.agreeToTerms ? "Vous devez accepter les conditions" : ""
  };

  // Le formulaire est valide seulement si aucune erreur
  const isFormValid = 
    errors.name === "" && 
    errors.email === "" && 
    errors.agreeToTerms === "";

  // Soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Inscription réussie ! Bienvenue ${formData.name} !`);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Course Registration</h1>

      {/* Résumé dynamique */}
      <p style={{ 
        backgroundColor: "#f0f0f0", 
        padding: "10px", 
        borderRadius: "5px" 
      }}>
        {formData.name || "..."} is registering for {formData.course || "..."}
      </p>

      <form onSubmit={handleSubmit}>

        {/* Champ Nom */}
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ton nom..."
            style={{ width: "100%", padding: "8px" }}
          />
          {/* Message d'erreur en rouge */}
          {errors.name && (
            <p style={{ color: "red", fontSize: "12px" }}>{errors.name}</p>
          )}
        </div>

        {/* Champ Email */}
        <div style={{ marginBottom: "15px" }}>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Ton email..."
            style={{ width: "100%", padding: "8px" }}
          />
          {errors.email && (
            <p style={{ color: "red", fontSize: "12px" }}>{errors.email}</p>
          )}
        </div>

        {/* Champ Course */}
        <div style={{ marginBottom: "15px" }}>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          >
            <option value="">Choisir un cours...</option>
            <option value="React">React</option>
            <option value="Node.js">Node.js</option>
            <option value="MongoDB">MongoDB</option>
          </select>
        </div>

        {/* Checkbox */}
        <div style={{ marginBottom: "15px" }}>
          <label>
            <input
              type="checkbox"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleChange}
            />
            {" "}J'accepte les conditions
          </label>
          {errors.agreeToTerms && (
            <p style={{ color: "red", fontSize: "12px" }}>
              {errors.agreeToTerms}
            </p>
          )}
        </div>

        {/* Bouton Submit — désactivé si formulaire invalide */}
        <button
          type="submit"
          disabled={!isFormValid}
          style={{
            padding: "10px 20px",
            backgroundColor: isFormValid ? "green" : "gray",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: isFormValid ? "pointer" : "not-allowed"
          }}
        >
          S'inscrire
        </button>

      </form>
    </div>
  );
}

export default App;
