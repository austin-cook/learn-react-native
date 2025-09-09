import { useContext } from 'react'
import { UserContext } from '../context/UserContext'

// This hook lets you use the UserContext
export function useUser() {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  };

  return context;
};
