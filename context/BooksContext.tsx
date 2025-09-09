import { createContext, useEffect, useState } from "react";
import { databases } from "../lib/appwrite";
import { ID, Models, Permission, Query, Role } from "react-native-appwrite";
import { useUser } from "../hooks/useUser";
import { client } from "../lib/appwrite";

const DATABASE_ID = "68bf2137000f8acbad80"
const COLLECTION_ID = "books"

type Data = {
  title: string,
  author: string,
  description: string
};

type BooksContextType = {
  books: Models.DefaultDocument[],
  fetchBooks: () => void,
  fetchBookById: (id: string) => any, // TODO 
  createBook: (data: Data) => void, 
  deleteBook: (id: string) => void // TODO
};

export const BooksContext = createContext<BooksContextType | null>(null);

export function BooksProvider({children}: {children: React.ReactNode}) {
  const [books, setBooks] = useState<Models.DefaultDocument[]>([]);
  const {user} = useUser();

  async function fetchBooks() {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID,
        [
          Query.equal('userId', user.$id),
        ]
      );

      setBooks(response.documents);
      console.log(response.documents)
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
    }
  }

  async function fetchBookById(id: string): Promise<Models.DefaultDocument | void> {
    try {
      const response = await databases.getDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id
      );

      return response;
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
    }
  }

  async function createBook(data: Data): Promise<void> {
    try {
      const newBook = await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        {...data, userId: user.$id},
        [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id))
        ]
      );
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
    }
  }

  async function deleteBook(id: string): Promise<void> {
    try {
      await databases.deleteDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id
      );
    } catch (error) {
      console.error(error instanceof Error ? error.message : String(error));
    }
  }

  // fetch books when user logs in/out
  useEffect(() => {
    let unsubscribe: () => void;
    const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`; // path to resource to watch for in real time

    if (user) {
      fetchBooks();

      // subscribing gives an unsubscribe function we can invoke when we're ready to unsubscribe
      unsubscribe = client.subscribe<Models.DefaultDocument>(channel, (response) => {
        // callback is invoked when a change is detected
        const {payload, events} = response;

        if (events[0].includes('create')) {
          // add the new book
          setBooks((prevBooks) => [...prevBooks, payload]);
        }
        if (events[0].includes('delete')) {
          // remove the deleted book
          setBooks((prevBooks) => prevBooks.filter((book) => book.$id !== payload.$id));
        }
      });
    } else {
      setBooks([]);
    }

    // useEffect returns a cleanup function (not called until component unmounts)
    return () => {
      if (unsubscribe) unsubscribe();
    }
  }, [user]);

  return (
    <BooksContext.Provider
      value={{books, fetchBooks, fetchBookById, createBook, deleteBook}}
    >
      {children}
    </BooksContext.Provider>
  )
};
