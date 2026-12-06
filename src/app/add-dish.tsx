import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';
import MenuForm, { type MenuFormValues } from '@/components/MenuForm';
import ScreenBackground from '@/components/ScreenBackground';
import { MENU_ITEMS } from '@/data/menuData';

export default function AddDishScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/manage-menu');
    }
  };

  const handleSubmit = (values: MenuFormValues) => {
    MENU_ITEMS.push({ ...values, id: String(Date.now()) });
    Alert.alert('Dish Added', `${values.name} was added to the menu.`, [
      { text: 'OK', onPress: handleBack },
    ]);
  };

  return (
    <ScreenBackground>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBar}>
          <View style={styles.side}>
            <Button
              title="Back"
              variant="plain"
              size="small"
              icon={<Ionicons name="arrow-back" size={20} color="#fffaf6" />}
              textStyle={styles.backText}
              accessibilityLabel="Back to Manage Menu"
              onPress={handleBack}
            />
          </View>
          <Text style={styles.title}>ADD DISH</Text>
          <View style={styles.side} />
        </View>
        <MenuForm submitLabel="Add to Menu" onSubmit={handleSubmit} />
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 8,
  },
  side: {
    width: 90,
    alignItems: 'flex-start',
  },
  title: {
    flex: 1,
    color: '#fffaf6',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  backText: {
    color: '#fffaf6',
    fontSize: 14,
    fontWeight: '600',
  },
});
