import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <h1>Task Manager</h1>
      <nav>
        <Link to="/">My tasks</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
};

export default Header;