import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentForm() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [age, setAge] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();

    const student = {
      id: Date.now(),
      nom: nom,
      prenom: prenom,
      age: age
    };

    const saved = localStorage.getItem("students");

    const students = saved
      ? JSON.parse(saved)
      : [
          { id: 1, nom: "Karim", prenom: "Ahmed", age: 20 },
          { id: 2, nom: "Amrani", prenom: "Sara", age: 21 },
          { id: 3, nom: "Ali", prenom: "Youssef", age: 22 }
        ];

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    alert("Étudiant ajouté avec succès !");

    navigate(" /students");
  };

  return (
    <div>
      <h1>Ajouter un étudiant</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Prénom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default StudentForm;