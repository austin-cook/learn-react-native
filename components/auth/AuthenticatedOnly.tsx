import { useRouter } from "expo-router";
import { useUser } from "../../hooks/useUser";
import { useEffect } from "react";
import ThemedLoader from "../ThemedLoader";

const AuthenticatedOnly = ({children}: {children: React.ReactNode}) => {
  const {user, authChecked} = useUser();
  const router = useRouter();

  useEffect(() => {
    if (authChecked && user === null) {
      router.replace('/login'); // replace the current page with a new one
    }
  }, [user, authChecked]); // dependency array says whenever user or authChecked updates, run useEffect

  if (!authChecked || !user) {
    return (
      <ThemedLoader />
    )
  }

  return children;
};

export default AuthenticatedOnly;
