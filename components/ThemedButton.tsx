import { Pressable, StyleProp, StyleSheet, ViewStyle, PressableProps } from 'react-native'
import { Colors } from '../constants/Colors'

type ThemedButtonProps = PressableProps & {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
};

function ThemedButton({ style, ...props }: ThemedButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.btn, pressed && styles.pressed, style]}
      {...props}
    >
      {props.children}
    </Pressable>
  )
};

const styles = StyleSheet.create({
  btn: {
    backgroundColor: Colors.primary,
    padding: 18,
    borderRadius: 6,
    marginVertical: 10
  },
  pressed: {
    opacity: 0.5
  },
});

export default ThemedButton;
