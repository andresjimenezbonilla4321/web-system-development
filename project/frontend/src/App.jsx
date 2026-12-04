import { useEffect, useState } from 'react';
import taskService from './services/tasks';

const App = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    taskService.getAll().then((data) => setTasks(data));
  }, []);

  return (
    <div>
      <h1>Task Manager</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} {task.completed ? '✅' : '⏳'}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;