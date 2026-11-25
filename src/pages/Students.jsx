import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Students() {
  const [search, setSearch] = useState("");

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");

    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, nom: "Karim", prenom: "Ahmed", age: 20 },
          { id: 2, nom: "Amrani", prenom: "Sara", age: 21 },
          { id: 3, nom: "Ali", prenom: "Youssef", age: 22 }
        ];
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleDelete = (id) => {
  const confirmDelete = window.confirm("Voulez-vous supprimer cet étudiant ?");

  if (confirmDelete) {
    setStudents(students.filter((s) => s.id !== id));
  }
};

  const filteredStudents = students.filter((s) =>
    (s.nom + " " + s.prenom)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Liste des étudiants</h1>

      <input
        type="text"
        placeholder="Rechercher un étudiant..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Link to="/add">
        <button>Ajouter un étudiant</button>
      </Link>

      {filteredStudents.map((s) => (
        <div key={s.id}>
          <p>{s.nom} {s.prenom}</p>
       
          <Link to={`/students/${s.id}`}>
            Voir détails
          </Link>
          <button onClick={() => handleDelete(s.id)}>
          Supprimer
          </button>
          <Link to={`/edit/${s.id}`}>
          <button>Modifier</button>
          </Link>
        
        </div>
      ))}
    </div>
  );
}

export default Students;