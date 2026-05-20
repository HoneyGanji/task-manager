import axios from "axios";

function TaskList({ tasks, refresh }) {
  const deleteTask = async (id) => {
    await axios.delete(`http://localhost:5000/api/tasks/${id}`);
    refresh();
  };

  return (
    <ul>
      {tasks.map((t) => (
        <li key={t._id}>
          {t.title}
          <button onClick={() => deleteTask(t._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;