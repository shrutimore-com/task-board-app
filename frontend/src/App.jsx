import { useEffect, useState, useRef } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const inputRef = useRef(null);

  // Fetch tasks on load
  useEffect(() => {
    fetchTasks();
  }, []);

  // Auto-focus input on page load (UX improvement)
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch(`${API_URL}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  const addTask = async () => {
    if (!newTask.trim()) return;

    await fetch(`${API_URL}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTask }),
    });

    setNewTask("");
    fetchTasks();
    inputRef.current?.focus();
  };

  const toggleTask = async (id) => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: "PUT",
    });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${API_URL}/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  const completed = tasks.filter((t) => t.completed).length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Task Board</h1>

      <div style={{ marginBottom: "10px" }}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter a task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          style={{ padding: "6px", marginRight: "8px" }}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <p>Progress: {progress}%</p>

      {tasks.length === 0 && (
        <p style={{ color: "#666" }}>
          No tasks yet — add your first task 🚀
        </p>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <span
              style={{
                marginLeft: "8px",
                flex: 1,
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>
            <button onClick={() => deleteTask(task.id)}>✖</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
