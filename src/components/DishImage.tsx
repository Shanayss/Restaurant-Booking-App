import { Ionicons } from '@expo/vector-icons';
import {
  Image,
  StyleSheet,
  View,
  type ImageStyle,
  type StyleProp,
} from 'react-native';

interface DishImageProps {
  uri: string;
  style?: StyleProp<ImageStyle>;
}

export default function DishImage({ uri, style }: DishImageProps) {
  if (!uri) {
    return (
      <View style={[styles.placeholder, style]}>
        <Ionicons name="restaurant-outline" size={44} color="#CFA04A" />
      </View>
    );
  }

  return <Image source={{ uri }} style={style} />;
}

const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(10, 18, 15, 0.57)',
  },
});
