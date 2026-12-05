import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import userService from '../services/users';
import { UserContext } from '../context/UserContext';
import Notification from '../components/Notification';

//mismas reglas que las del schema de usuario en el backend, para validar los datos antes de enviarlos al servidor
const validate = (username, password, confirmPassword) => {
  const errors = [];
  if (username.trim().length < 3) {
    errors.push('The username must have at least 3 characters');
  }
  if (password.length < 8) {
    errors.push('The password must have at least 8 characters');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('The password must contain a lowercase letter');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('The password must contain an uppercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('The password must contain a number');
  }
  if (password !== confirmPassword) {
    errors.push('The passwords do not match');
  }
  return errors;
};

const Register = () => {
  const { user } = useContext(UserContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);
  const [registeredUser, setRegisteredUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();

    const validationErrors = validate(username, password, confirmPassword);
    setErrors(validationErrors);
    if (validationErrors.length > 0) {
      return;
    }

    setLoading(true);
    try {
      const newUser = await userService.register({ username: username.trim(), password });
      setRegisteredUser(newUser.username);
      setUsername('');
      setPassword('');
      setConfirmPassword('');
    } catch (exception) {
      console.log(exception);
      const serverMessage = exception.response && exception.response.data.error;
      setErrorMessage(serverMessage || 'Could not connect to the server');
      setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

   //si el usuario ya está logueado, no puede registrarse
  if (user !== null) {
    return (
      <div className="panel">
        <p>You are already logged in as {user.username}.</p>
        <Link to="/">Go to my tasks</Link>
      </div>
    );
  }

  if (registeredUser !== null) {
    return (
      <div className="panel">
        <Notification message={`User ${registeredUser} has been created`} type="success" />
        <Link to="/">Log in now</Link>
      </div>
    );
  }

   //si el usuario no está logueado, muestra el formulario de registro
  return (
    <div className="panel">
      <h2>Register</h2>
      <Notification message={errorMessage} type="error" />
      <form onSubmit={handleRegister} className="form">
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
        <label>
          Repeat password
          <input
            type="password"
            value={confirmPassword}
            onChange={({ target }) => setConfirmPassword(target.value)}
          />
        </label>
        <p className="task-meta">
          At least 8 characters, with an uppercase letter, a lowercase letter and a number.
        </p>
        {errors.length > 0 && (
          <ul className="form-error">
            {errors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}
        <button type="submit" disabled={loading}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
      <p>
        Already have an account? <Link to="/">Log in</Link>
      </p>
    </div>
  );
};

export default Register;