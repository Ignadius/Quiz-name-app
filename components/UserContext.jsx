// This component holds the context for the user's name.

import { createContext, useState } from "react";

// the UserContext
export const UserContext = createContext();

// the UserProvider component
export function UserProvider({ children }) {
  const [name, setName] = useState("");

  return <UserContext.Provider value={{ name, setName }}>{children}</UserContext.Provider>;
}