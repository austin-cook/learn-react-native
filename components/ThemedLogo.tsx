import { Image, ImageStyle, StyleProp, useColorScheme } from "react-native";

import DarkLogo from '../assets/img/logo_dark.png'
import LightLogo from '../assets/img/logo_light.png'

const ThemedLogo = ({style, ...props}: {style?: StyleProp<ImageStyle>, props?: any}) => {
  const colorScheme = useColorScheme();
  const logo = colorScheme === 'dark' ? DarkLogo : LightLogo;

  return (
    <Image source={logo} style={style} {...props} />
  );
};

export default ThemedLogo;
