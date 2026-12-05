import { useCallback, useState } from 'react';
import taskService from '../services/tasks';
import { UserContext } from './UserContext';

// Cuando la pagina se carga, se verifica si hay un usuario logueado en el localstorage
const getStoredUser = () => {
  const loggedUserJSON = window.localStorage.getItem('loggedTaskappUser');
  if (!loggedUserJSON) {
    return null;
  }
  const user = JSON.parse(loggedUserJSON);
  taskService.setToken(user.token); // setea el token de autenticacion para las peticiones a la API
  return user;
};

export const UserProvider = ({ children }) => {
  // el estado empieza directamente con el usuario guardado (o null)
  const [user, setUser] = useState(getStoredUser);

  const login = useCallback((user) => {
    window.localStorage.setItem('loggedTaskappUser', JSON.stringify(user)); // guarda el usuario logueado en el localstorage
    taskService.setToken(user.token);
    setUser(user);
  }, []);

  const logout = useCallback(() => {
    window.localStorage.removeItem('loggedTaskappUser');
    setUser(null);
  }, []);

  return (
    <UserContext.Provider value={{ user, login, logout }}> {/* provee el contexto del usuario a los componentes hijos */}
      {children}
    </UserContext.Provider>
  );
};
