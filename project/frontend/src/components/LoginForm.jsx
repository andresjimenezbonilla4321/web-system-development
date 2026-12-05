import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import loginService from '../services/login';
import { UserContext } from '../context/UserContext';
import Notification from './Notification';

const LoginForm = () => {
  const { login } = useContext(UserContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    // Client-side validation
    if (username.trim() === '' || password === '') {
      setErrorMessage('Please fill in the username and the password');
      return;
    }

    setLoading(true);
    try {
      const user = await loginService.login({ username: username.trim(), password });
      login(user);
      setUsername('');
      setPassword('');
    } catch (exception) {
      console.log(exception);
      setErrorMessage(
        exception.response && exception.response.status === 401
          ? 'Wrong username or password'
          : 'Could not connect to the server'
      );
      setTimeout(() => {
        setErrorMessage(null);
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel">
      <h2>Login</h2>
      <Notification message={errorMessage} type="error" />
      <form onSubmit={handleLogin} className="form">
        <label>
          Username
          <input
            type="text"
            value={username}
            name="Username"
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            name="Password"
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default LoginForm;