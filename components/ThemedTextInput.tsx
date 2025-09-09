import { StyleProp, TextInput, useColorScheme, TextInputProps, ViewStyle } from "react-native";

import { Colors } from "../constants/Colors";

type ThemedTextInputProps = TextInputProps & {
  style?: StyleProp<ViewStyle>, 
  placeholder: string
};

const ThemedTextInput = ({style, placeholder, ...props}: ThemedTextInputProps) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  
  return (
    <TextInput 
      style={[
        {
          backgroundColor: theme.uiBackground,
          color: theme.text,
          padding: 20,
          borderRadius: 6
        },
        style
      ]}
      placeholder={placeholder}
      {...props}
    />
  );
};

export default ThemedTextInput;
