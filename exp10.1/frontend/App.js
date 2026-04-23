import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const API = "http://localhost:5000/api/todos";

  const loadTodos = async () => {
    const res = await axios.get(API);
    setTodos(res.data);
  };

  const addTodo = async () => {
    if (!text.trim()) return;

    const res = await axios.post(`${API}/add`, { title: text });
    setTodos([res.data, ...todos]);
    setText("");
  };

  const toggleTodo = async (id, completed) => {
    const res = await axios.put(`${API}/${id}`, {
      completed: !completed
    });

    setTodos(todos.map(t => t._id === id ? res.data : t));
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await axios.delete(`${API}/${id}`);
    setTodos(todos.filter(t => t._id !== id));
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", textAlign: "center" }}>
      <h2>My Task Manager</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a task..."
      />
      <button onClick={addTodo}>Add</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map(todo => (
          <li key={todo._id} style={{ margin: "10px 0" }}>
            <span
              onClick={() => toggleTodo(todo._id, todo.completed)}
              style={{
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none"
              }}
            >
              {todo.title}
            </span>

            <button onClick={() => deleteTodo(todo._id)} style={{ marginLeft: "10px" }}>
  
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;