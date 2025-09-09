import { StyleProp, ViewStyle, useColorScheme, View } from "react-native";
import { Colors } from '../constants/Colors'
import { useSafeAreaInsets } from "react-native-safe-area-context";

// a View with color theme logic encapsulated
const ThemedView = ({style, safe=false, children, ...props}: {style?: StyleProp<ViewStyle>, safe?: boolean, props?: any, children: React.ReactNode}) => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  
  // Regular view

  if (!safe) return (
    <View 
      style={[{backgroundColor: theme.background}, style]}
      {...props}
    >
      {children}
    </View>
  );

  // This is our homemade/more efficient SafeAreaView

  const insets = useSafeAreaInsets();

  return (
    <View 
      style={[{
        backgroundColor: theme.background,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }, 
        style
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

export default ThemedView;
