import { Link } from "react-router-dom";

function Dashboard() {
  const students = JSON.parse(
    localStorage.getItem("students") || "[]"
  );

  return (
    <div>
      <h1>Tableau de bord</h1>

      <h2>Bienvenue dans votre espace</h2>

      <p>Nombre total des étudiants : {students.length}</p>

      <h2>Tableau des étudiants</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Âge</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.nom}</td>
              <td>{s.prenom}</td>
              <td>{s.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <br />

      <Link to="/students">Liste des étudiants</Link>

      <br />

      <Link to="/add">Ajouter un étudiant</Link>
    </div>
  );
}

export default Dashboard;