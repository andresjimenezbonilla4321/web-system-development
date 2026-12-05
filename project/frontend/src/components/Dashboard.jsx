import { useCallback, useContext, useEffect, useRef, useState } from 'react';
import taskService from '../services/tasks';
import { UserContext } from '../context/UserContext';
import Notification from './Notification';
import Togglable from './Togglable';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';

const Dashboard = () => {
  const { user, logout } = useContext(UserContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [notification, setNotification] = useState({ message: null, type: null });
  const taskFormRef = useRef();

  // muestra una notificación en la pantalla durante 5 segundos
  const notify = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: null, type: null });
    }, 5000);
  }, []);

  //un token expirado muestra 401
  const handleError = useCallback((exception, message) => {
    console.log(exception);
    if (exception.response && exception.response.status === 401) {
      logout();
      return;
    }
    const serverMessage = exception.response && exception.response.data.error;
    notify(serverMessage || message, 'error');
  }, [logout, notify]);

  useEffect(() => {
    if (user === null) {
      return;
    }
    taskService
      .getAll()
      .then((initialTasks) => {
        setTasks(initialTasks);
      })
      .catch((exception) => {
        handleError(exception, 'Could not load the tasks');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user, handleError]);

  const addTask = async (taskObject) => { 
    taskFormRef.current.toggleVisibility();
    try {
      const returnedTask = await taskService.create(taskObject);
      setTasks(tasks.concat(returnedTask));
      notify(`Task "${returnedTask.title}" has been added`);
    } catch (exception) {
      handleError(exception, 'Could not create the task');
    }
  };

  const toggleCompleted = async (task) => {
    const changedTask = {
      title: task.title,
      description: task.description,
      completed: !task.completed,
    };
    try {
      const returnedTask = await taskService.update(task.id, changedTask);
      setTasks(tasks.map((t) => (t.id === task.id ? returnedTask : t)));
    } catch (exception) {
      handleError(exception, 'Could not update the task');
    }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) {
      return;
    }
    try {
      await taskService.remove(task.id);
      setTasks(tasks.filter((t) => t.id !== task.id));
      notify(`Task "${task.title}" has been deleted`);
    } catch (exception) {
      handleError(exception, 'Could not delete the task');
    }
  };

  const tasksToShow = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div>
      <h2>My tasks</h2>
      <Notification message={notification.message} type={notification.type} />

      <Togglable buttonLabel="New task" ref={taskFormRef}>
        <div className="panel">
          <h3>Create a new task</h3>
          <TaskForm onSave={addTask} buttonLabel="Save" />
        </div>
      </Togglable>

      <div className="filters">
        <button className={filter === 'all' ? '' : 'secondary'} onClick={() => setFilter('all')}>
          All ({tasks.length})
        </button>
        <button className={filter === 'pending' ? '' : 'secondary'} onClick={() => setFilter('pending')}>
          Pending ({pendingCount})
        </button>
        <button className={filter === 'completed' ? '' : 'secondary'} onClick={() => setFilter('completed')}>
          Completed ({tasks.length - pendingCount})
        </button>
      </div>

      {loading ? (
        <p className="loading">Loading tasks...</p>
      ) : tasksToShow.length === 0 ? (
        <p>No tasks to show</p>
      ) : (
        <ul className="task-list">
          {tasksToShow.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              toggleCompleted={toggleCompleted}
              deleteTask={deleteTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;