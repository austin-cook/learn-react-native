import { createContext, useState, useEffect } from "react";
import { account } from "../lib/appwrite";
import { ID, Models } from "react-native-appwrite";

type UserContextType = {
  user: any,
  login: (email: string, password: string) => Promise<void>,
  register: (email: string, password: string) => Promise<void>,
  logout: () => Promise<void>,
  authChecked: boolean
};

// The wiring. The context isn't what holds the data, it just defines it (like a socket)
export const UserContext = createContext<UserContextType | null>(null);

// The provider is what holds the data. You wrap your components in the provider.
export function UserProvider({children}: {children: React.ReactNode}) {
  const [user, setUser] = useState<Models.User | null>(null);
  const [authChecked, setAuthChecked] = useState(false); // shows if we've checked if user is logged in

  async function login(email: string, password: string) {
    try {
      account.deleteSession('current');
      console.log('user before login is: ', user); // deleteme
      await account.createEmailPasswordSession(email, password);
      const response = await account.get();
      setUser(response);
      console.log('user after login is: ', user); // deleteme
    } catch (error) {
      throw Error(error instanceof Error ? error.message : String(error));
    }
  };

  async function register(email: string, password: string) {
    try {
      await account.create(ID.unique(), email, password);
      await login(email, password);
    } catch (error) {
      throw Error(error instanceof Error ? error.message : String(error));
    }
  };

  async function logout() {
    await account.deleteSession('current');
    setUser(null);
  };

  // helper function to check if a login session is active when app initially loads
  async function getInitialUserValue() {
    try {
      const response = await account.get(); // from appwrite
      setUser(response);
    } catch (error) {
      setUser(null);
    } finally {
      setAuthChecked(true); // shows that we've checked if a user is logged in
    }
  }

  // used to get current session when app reloads
  useEffect(() => {
    getInitialUserValue();
  }, []); // empty dependency array means only run on initial load

  return (
    <UserContext.Provider value={{user, login, register, logout, authChecked}}>
      {children}
    </UserContext.Provider>
  );
};
