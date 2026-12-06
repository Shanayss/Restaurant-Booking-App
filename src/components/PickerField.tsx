import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type IconName = keyof typeof Ionicons.glyphMap;

interface PickerFieldProps {
  label: string;
  iconName: IconName;
  value: string;
  placeholder: string;
  onPress: () => void;
}

export default function PickerField({
  label,
  iconName,
  value,
  placeholder,
  onPress,
}: PickerFieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}, ${value || placeholder}`}
        style={({ pressed }) => [styles.box, pressed && styles.pressed]}
        onPress={onPress}
      >
        <Ionicons name={iconName} size={21} color="#68716e" />
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={18} color="#68716e" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    marginBottom: 18,
  },
  label: {
    color: '#b7c0bc',
    fontSize: 16,
    marginBottom: 8,
  },
  box: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: 'rgba(10, 18, 15, 0.57)',
    borderWidth: 1.4,
    borderColor: 'rgba(76, 88, 82, 0.72)',
    borderRadius: 16,
  },
  pressed: {
    opacity: 0.72,
  },
  value: {
    flex: 1,
    color: '#f2eee8',
    fontSize: 17,
    marginLeft: 13,
  },
  placeholder: {
    color: '#626b68',
  },
});
