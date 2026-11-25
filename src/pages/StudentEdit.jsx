import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function StudentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const students = JSON.parse(
    localStorage.getItem("students") || "[]"
  );

  const student = students.find(
    (s) => s.id === Number(id)
  );

  const [nom, setNom] = useState(student?.nom || "");
  const [prenom, setPrenom] = useState(student?.prenom || "");
  const [age, setAge] = useState(student?.age || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedStudents = students.map((s) =>
      s.id === Number(id)
        ? { ...s, nom, prenom, age }
        : s
    );

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    alert("Étudiant modifié avec succès !");
    navigate("/students");
  };

  if (!student) {
    return <h2>Étudiant introuvable</h2>;
  }

  return (
    <div>
      <h1>Modifier un étudiant</h1>

      <form onSubmit={handleSubmit}>
        <input
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Nom"
          required
        />

        <br /><br />

        <input
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          placeholder="Prénom"
          required
        />

        <br /><br />

        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          placeholder="Age"
          required
        />

        <br /><br />

        <button type="submit">Modifier</button>
      </form>
    </div>
  );
}

export default StudentEdit;