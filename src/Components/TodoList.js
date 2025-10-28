import React from "react";

function TodoList({ tasks, onToggle, onDelete }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task.id}
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            margin: "10px 0",
          }}
        >
          <span onClick={() => onToggle(task.id)} style={{ cursor: "pointer" }}>
            {task.text}
          </span>
          <button
            onClick={() => onDelete(task.id)}
            style={{ marginLeft: "10px" }}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
