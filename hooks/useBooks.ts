import { useContext } from 'react'
import { BooksContext } from '../context/BooksContext';

// This hook lets you use the UserContext
export function useBooks() {
  const context = useContext(BooksContext);

  if (!context) {
    throw new Error('useBooks must be used within a BooksProvider');
  };

  return context;
};
