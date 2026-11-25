import { useParams, Link } from "react-router-dom";

function StudentDetails() {
  const { id } = useParams();

const students = JSON.parse(
  localStorage.getItem("students") || "[]"
);
  
 const student = students.find(
    (s) => s.id === Number(id)
  );

  if (!student) {
    return <h2>Étudiant introuvable</h2>;
  }

  return (
    <div>
      <h1>Détails de l'étudiant</h1>

      <p>Nom : {student.nom}</p>
      <p>Prénom : {student.prenom}</p>
      <p>Âge : {student.age}</p>

      <Link to="/students">
        <button>Retour</button>
      </Link>
    </div>
  );
}

export default StudentDetails;