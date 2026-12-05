import { createContext } from 'react';

// contexto para manejar el estado del usuario logueado y las funciones de login y logout
// (el componente que lo rellena, UserProvider, está en UserProvider.jsx)
export const UserContext = createContext({
  user: null,
  login: () => {},
  logout: () => {},
});
