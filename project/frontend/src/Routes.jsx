import Layout from './components/Layout';
import Home from './pages/Home';
import Register from './pages/Register';
import TaskDetail from './pages/TaskDetail';
import About from './pages/About';
import NotFound from './pages/NotFound';

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'register', element: <Register /> },
      { path: 'tasks/:id', element: <TaskDetail /> },
      { path: 'about', element: <About /> },
    ],
  },
];

export default routes;