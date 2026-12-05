import { useContext, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import taskService from '../services/tasks';
import { UserContext } from '../context/UserContext';
import TaskForm from '../components/TaskForm';
import Notification from '../components/Notification';

// Componente que muestra los detalles de una tarea y permite editarlos
const TaskDetail = () => {
  const { id } = useParams();
  const { user, logout } = useContext(UserContext);
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [notification, setNotification] = useState({ message: null, type: null });

  const notify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification({ message: null, type: null });
    }, 5000);
  };

  // Carga la tarea desde el servidor cuando se monta el componente o cambia el id o el usuario
  useEffect(() => {
    if (user === null) {
      return;
    }
    setLoading(true);
    taskService
      .getById(id)
      .then((returnedTask) => {
        setTask(returnedTask);
        setErrorMessage(null);
      })
      .catch((exception) => {
        if (exception.response && exception.response.status === 401) {
          logout();
          return;
        }
        const serverMessage = exception.response && exception.response.data.error;
        setErrorMessage(serverMessage || 'Could not load the task');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id, user]);

  const saveChanges = async (taskObject) => {
    try {
      const returnedTask = await taskService.update(id, taskObject);
      setTask(returnedTask);
      notify('Changes saved');
    } catch (exception) {
      if (exception.response && exception.response.status === 401) {
        logout();
        return;
      }
      const serverMessage = exception.response && exception.response.data.error;
      notify(serverMessage || 'Could not save the changes', 'error');
    }
  };

  // si el usuario no está logueado, muestra un mensaje de error
  if (user === null) {
    return (
      <div className="panel">
        <p>You must be logged in to see this page.</p>
        <Link to="/">Log in</Link>
      </div>
    );
  }

  if (loading) {
    return <p className="loading">Loading task...</p>;
  }

  if (errorMessage) {
    return (
      <div className="panel">
        <p className="form-error">{errorMessage}</p>
        <Link to="/">Back to my tasks</Link>
      </div>
    );
  }

  return (
    <div className="panel">
      <Link to="/">← Back to my tasks</Link>
      <h2>{task.title}</h2>
      <p className="task-meta">
        Created on {new Date(task.created_at).toLocaleString()}
      </p>
      <Notification message={notification.message} type={notification.type} />
      <h3>Edit task</h3>
      <TaskForm
        key={task.id}
        initialTask={task}
        onSave={saveChanges}
        buttonLabel="Save changes"
      />
    </div>
  );
};

export default TaskDetail;