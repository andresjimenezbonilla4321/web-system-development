import { useEffect, useState } from 'react';
import taskService from '../services/tasks';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    taskService.getAll().then((data) => setTasks(data));
  }, []);

  return (
    <div>
      <h2>My tasks</h2>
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

export default Dashboard;