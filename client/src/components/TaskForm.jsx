import { useState } from "react";
import axios from "axios";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    await axios.post("http://localhost:5000/api/tasks", { title });
    setTitle("");
    onAdd();
  };

  return (
    <div>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default TaskForm;