import { Stack } from "expo-router";
import { View, StyleSheet, useColorScheme, ColorSchemeName } from "react-native";
import { StatusBar } from "expo-status-bar";
import { setBackgroundColorAsync } from "expo-system-ui";

import { Colors, iThemeColors } from "../constants/Colors";
import { UserProvider } from "../context/UserContext";
import { useEffect } from "react";
import { BooksProvider } from "../context/BooksContext";

// _layout.tsx wraps everything
const RootLayout = () => {
  const colorScheme: ColorSchemeName = useColorScheme();
  const theme: iThemeColors = Colors[colorScheme ?? 'light']; // ?? means if not found

  // make the root background be the theme background to prevent color issues with transitions
  // must run `npx expo install expo-system-ui`
  useEffect(() => {
    setBackgroundColorAsync(theme.background);
  }, []);

  return (
    <UserProvider>
      <BooksProvider /*Could also just wrap this around the screens that need it instead of everything*/>
        <StatusBar style="auto" /*makes status bar text correct color*/ />
        <View style={{ flex: 1 }}>
          <Stack screenOptions={{
            /*Options for all screens*/
            headerStyle: {backgroundColor: theme.navBackground},
            headerTintColor: theme.title,
          }}>
            {/*The screens items below are only needed if you want to set custom properties for each screen*/}
            <Stack.Screen name="index" options={{title: 'Home' /*Give alternative name to the screen (on header)*/}} />
            <Stack.Screen name="about" options={{title: 'About', /*headerShown: false*/}} />
            <Stack.Screen name="contact" options={{title: 'Contact', /*headerShown: false*/}} />
            <Stack.Screen name="(auth)" options={{headerShown: false}} />
            <Stack.Screen name="(dashboard)" options={{headerShown: false}} />
          </Stack>
        </View>
      </BooksProvider>
    </UserProvider>
  );
};

export default RootLayout;

const styles = StyleSheet.create({});
