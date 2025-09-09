import { Text, TextStyle, StyleProp, useColorScheme } from "react-native";
import { Colors } from "../constants/Colors";

const ThemedText = ({children, style, title=false, ...props}: {children: React.ReactNode, style?: StyleProp<TextStyle>, title?: boolean, props?: any}) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  
  const textColor = title ? theme.title : theme.text;

  return (
    <Text
      style={[{color: textColor}, style]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default ThemedText;
