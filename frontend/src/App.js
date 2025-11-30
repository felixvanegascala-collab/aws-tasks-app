import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:4000/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  const createTask = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:4000/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ 
      maxWidth: "600px", 
      margin: "40px auto", 
      fontFamily: "Arial" 
    }}>
      
      <h1 style={{ textAlign: "center" }}>Gestión de Tareas</h1>

      {/* FORMULARIO */}
      <form 
        onSubmit={createTask}
        style={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: "10px",
          marginBottom: "30px"
        }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Título"
          style={{ padding: "8px", fontSize: "15px" }}
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción"
          style={{ padding: "8px", fontSize: "15px" }}
        />

        <button
          type="submit"
          style={{
            padding: "10px",
            backgroundColor: "#333",
            color: "white",
            cursor: "pointer",
            border: "none"
          }}
        >
          Crear tarea
        </button>
      </form>

      <h2>Tareas registradas</h2>
      
      <ul>
        {tasks.map((t) => (
          <li key={t._id} style={{ marginBottom: "10px" }}>
            <strong>{t.title}</strong> — {t.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
