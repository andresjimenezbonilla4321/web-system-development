import { useState } from 'react';

// Used to create a new task and to edit an existing one (when initialTask is given)
const TaskForm = ({ onSave, initialTask, buttonLabel }) => {
  const [title, setTitle] = useState(initialTask ? initialTask.title : '');
  const [description, setDescription] = useState(initialTask ? initialTask.description : '');
  const [completed, setCompleted] = useState(initialTask ? initialTask.completed : false);
  const [error, setError] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    // Client-side validation (same rules as the backend)
    if (title.trim() === '') {
      setError('The title is required');
      return;
    }
    if (title.trim().length > 255) {
      setError('The title can have at most 255 characters');
      return;
    }
    setError(null);

    onSave({  
      title: title.trim(),
      description: description.trim(),
      completed,
    });

    if (!initialTask) {  //si estamos creando una nueva tarea, reseteamos los campos del formulario
      setTitle('');
      setDescription('');
    }
  };

  return ( //devuelve un formulario con los campos de titulo, descripcion y completado 
    <form onSubmit={handleSubmit} className="form"> 
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={({ target }) => setTitle(target.value)}
        />
      </label>
      <label>
        Description
        <textarea
          value={description}
          onChange={({ target }) => setDescription(target.value)}
        />
      </label>
      {initialTask && (
        <label className="checkbox">
          <input
            type="checkbox"
            checked={completed}
            onChange={({ target }) => setCompleted(target.checked)}
          />
          Completed
        </label>
      )}
      {error && <p className="form-error">{error}</p>}
      <button type="submit">{buttonLabel}</button>
    </form>
  );
};

export default TaskForm;