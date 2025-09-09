import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useUser } from "../../hooks/useUser";
import NonAuthenticatedOnly from "../../components/auth/NonAuthenticatedOnly";

export default function AuthLayout() {
  const {user} = useUser();
  console.log('current user is: ', user);

  return (
    <NonAuthenticatedOnly>
      <StatusBar style="auto" /*makes status bar text correct color*/ />
      <Stack screenOptions={{headerShown: false, animation: "none"}} />
    </NonAuthenticatedOnly>
  );
};
