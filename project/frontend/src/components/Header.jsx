import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const Header = () => {
  const { user, logout } = useContext(UserContext);

  return (
    <header className="header">
      <h1>Task Manager</h1>
      <nav>
        <Link to="/">{user === null ? 'Login' : 'My tasks'}</Link>
        {user === null && <Link to="/register">Register</Link>}
        <Link to="/about">About</Link>
        {user !== null && (
          <span className="user-info">
            {user.username}
            <button onClick={logout}>Logout</button>
          </span>
        )}
      </nav>
    </header>
  );
};

export default Header;