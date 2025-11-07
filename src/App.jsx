import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = task.trim();

    if (trimmed === "") {
      setError("❗ Please enter a task");
      return;
    }

    const isDuplicate = tasks.some(
      (t) => t.text.toLowerCase() === trimmed.toLowerCase()
    );

    if (isDuplicate) {
      setError("⚠️ This task already exists!");
      return;
    }

    const newTask = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTask("");
    setError(""); // ✅ clear error after success
  };

  const handleToggleTask = (id) => {
    const updated = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
  };

  const handleDeleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
  };

  return (
    <div className="app">
      <h1>My Todo List 📝</h1>

      {/* 🔴 Error Message */}
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleAddTask}>
        <input
          type="text"
          value={task}
          placeholder="Add a task..."
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>

      <div className="outerdiv">
        <ul>
          {tasks.map((item) => (
            <li
              key={item.id}
              className={item.completed ? "checked" : ""}
              onClick={() => handleToggleTask(item.id)}
            >
              {item.text}
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteTask(item.id);
                }}
              >
                &times;
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
