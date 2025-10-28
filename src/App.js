import React, {useState} from "react";
import TodoList from './Components/TodoList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '3rem' }}>
      <h1>📝 My To-Do List</h1>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task...."
      />
      <button onClick={addTask}>Add</button>
      <TodoList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      <p>Total tasks: {tasks.length}</p>
    </div>
  );
}

export default App;
