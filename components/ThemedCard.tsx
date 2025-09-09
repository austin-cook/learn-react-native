import { StyleProp, View, ViewStyle, useColorScheme, StyleSheet } from "react-native";
import { Colors } from '../constants/Colors'

// a View with color theme logic encapsulated
const ThemedCard = ({style, ...props}: {style?: StyleProp<ViewStyle>, props?: any, children: React.ReactNode}) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  
  return (
    <View 
      style={[{backgroundColor: theme.background}, styles.card, style]}
      {...props}
    />
  )
};

export default ThemedCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 5,
    padding: 20
  }
})
