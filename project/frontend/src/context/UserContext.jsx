import { createContext, useEffect, useState } from 'react';
import taskService from '../services/tasks';

// contexto para manejar el estado del usuario logueado y las funciones de login y logout
export const UserContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
});

export const UserProvider = ({ children }) => {
  
  const [user, setUser] = useState(null);

  // Cuando la pagina se carga, se verifica si hay un usuario logueado en el localstorage
  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedTaskappUser');
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON); 
      taskService.setToken(user.token);  // setea el token de autenticacion para las peticiones a la API
      setUser(user);
    }
  }, []);

  const login = (user) => {
    window.localStorage.setItem('loggedTaskappUser', JSON.stringify(user)); // guarda el usuario logueado en el localstorage
    taskService.setToken(user.token);
    setUser(user);
  };

  const logout = () => {
    window.localStorage.removeItem('loggedTaskappUser');
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}> {/* provee el contexto del usuario a los componentes hijos */}
      {children}
    </UserContext.Provider>
  );
};