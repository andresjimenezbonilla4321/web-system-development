import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import TaskDetail from './pages/TaskDetail';
import NotFound from './pages/NotFound';

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'tasks/:id', element: <TaskDetail /> },
      { path: 'about', element: <About /> },
    ],
  },
];

export default routes;