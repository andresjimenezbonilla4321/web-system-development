import { Link } from 'react-router-dom';

const TaskItem = ({ task, toggleCompleted, deleteTask }) => { //componente que representa un item de la lista de tareas
  return (
    <li className={task.completed ? 'task completed' : 'task'}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleCompleted(task)}
      />
      <Link to={`/tasks/${task.id}`} className="task-title">
        {task.title}
      </Link>
      <button className="danger" onClick={() => deleteTask(task)}>
        Delete
      </button>
    </li>
  );
};

export default TaskItem;