import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import taskService from '../services/tasks';
import TaskForm from '../components/TaskForm';
import Notification from '../components/Notification';

const TaskDetail = () => { //componente que representa la vista de detalle de una tarea
  const { id } = useParams();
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

  useEffect(() => { //cuando el componente se monta, se hace una petición a la API para obtener los datos de la tarea con el id dado
    setLoading(true);
    taskService
      .getById(id)
      .then((returnedTask) => {
        setTask(returnedTask);
        setErrorMessage(null);
      })
      .catch((exception) => {
        const serverMessage = exception.response && exception.response.data.error;
        setErrorMessage(serverMessage || 'Could not load the task');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const saveChanges = async (taskObject) => {
    try {
      const returnedTask = await taskService.update(id, taskObject);
      setTask(returnedTask);
      notify('Changes saved');
    } catch (exception) {
      const serverMessage = exception.response && exception.response.data.error;
      notify(serverMessage || 'Could not save the changes', 'error');
    }
  };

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