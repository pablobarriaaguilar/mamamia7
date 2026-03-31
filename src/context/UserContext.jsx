import { createContext, useState } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [token, setToken] = useState(false); 

  const logout = () => setToken(false);

  return (
    <UserContext.Provider value={{ token, logout, setToken }}> 
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;