import { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import LoginForm from '../components/LoginForm';
import Dashboard from '../components/Dashboard';

const Home = () => {
  const { user } = useContext(UserContext);

  // renderizado condicional
  return user === null ? <LoginForm /> : <Dashboard />;
};

export default Home;