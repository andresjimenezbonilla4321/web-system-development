import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="main">
      <h1>404</h1>
      <p>Oh no, this route doesn't exist!</p>
      <Link to="/">Go back to the app</Link>
    </div>
  );
};

export default NotFound;