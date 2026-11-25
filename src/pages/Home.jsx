import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Gestion des étudiants</h1>

      <h2>Bienvenue dans notre application</h2>

      <p>
        Gérez facilement les étudiants :
        ajouter, modifier, supprimer et consulter les informations.
      </p>

      <Link to="/login">
        <button>Se connecter</button>
      </Link>
    </div>
  );
}

export default Home;