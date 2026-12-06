import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';
import ScreenBackground from '@/components/ScreenBackground';
import SurfaceCard from '@/components/SurfaceCard';
import { useUserContext } from '@/context/UserContext';
import { MENU_ITEMS, type MenuItem } from '@/data/menuData';

export default function ManageMenuScreen() {
  const { user } = useUserContext();
  const canManageMenu = user?.role === 'staff' || user?.role === 'admin';
  const [menuItems, setMenuItems] = useState<MenuItem[]>([...MENU_ITEMS]);

  useFocusEffect(
    useCallback(() => {
      setMenuItems([...MENU_ITEMS]);
    }, []),
  );

  const confirmDelete = (item: MenuItem) => {
    Alert.alert('Delete Dish', `Remove ${item.name} from the menu?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const index = MENU_ITEMS.findIndex((menuItem) => menuItem.id === item.id);

          if (index !== -1) {
            MENU_ITEMS.splice(index, 1);
          }

          setMenuItems([...MENU_ITEMS]);
        },
      },
    ]);
  };

  if (!canManageMenu) {
    return (
      <ScreenBackground edges={['top', 'left', 'right']}>
        <View style={styles.container}>
          <SurfaceCard variant="solid" style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Staff access required</Text>
            <Text style={styles.emptyText}>
              Sign in with a staff or admin account to manage the menu.
            </Text>
            <Button
              title="Go to Home"
              style={styles.homeButton}
              onPress={() => router.replace('/home')}
            />
          </SurfaceCard>
        </View>
      </ScreenBackground>
    );
  }

  return (
    <ScreenBackground edges={['top', 'left', 'right']}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>MANAGE MENU</Text>
        <Text style={styles.subtitle}>
          {menuItems.length} {menuItems.length === 1 ? 'dish' : 'dishes'} on
          the menu
        </Text>

        <Button
          title="Add Dish"
          icon={<Ionicons name="add-circle-outline" size={22} color="#101512" />}
          style={styles.addButton}
          onPress={() => router.push('/add-dish')}
        />

        <SurfaceCard variant="solid" style={styles.listCard}>
          <View style={styles.listHeader}>
            <Ionicons name="restaurant" size={18} color="#CFA04A" />
            <Text style={styles.sectionTitle}>Current menu</Text>
          </View>
          {menuItems.length > 0 ? (
            menuItems.map((item) => (
              <View key={item.id} style={styles.listRow}>
                <View style={styles.listInfo}>
                  <Text style={styles.listName}>{item.name}</Text>
                  <Text style={styles.listCategory}>
                    {item.category} · {item.price}
                  </Text>
                </View>
                <Button
                  variant="plain"
                  size="small"
                  style={styles.iconButton}
                  icon={
                    <Ionicons name="create-outline" size={22} color="#CFA04A" />
                  }
                  accessibilityLabel={`Edit ${item.name}`}
                  onPress={() =>
                    router.push({
                      pathname: '/edit-dish',
                      params: { id: item.id },
                    })
                  }
                />
                <Button
                  variant="plain"
                  size="small"
                  style={styles.iconButton}
                  icon={
                    <Ionicons name="trash-outline" size={22} color="#d98275" />
                  }
                  accessibilityLabel={`Delete ${item.name}`}
                  onPress={() => confirmDelete(item)}
                />
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>
              The menu is empty. Tap Add Dish to create one.
            </Text>
          )}
        </SurfaceCard>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  title: {
    color: '#fffaf6',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    paddingTop: 18,
  },
  subtitle: {
    color: '#aab4b0',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 12,
  },
  addButton: {
    marginTop: 4,
  },
  sectionTitle: {
    color: '#fffaf6',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 14,
  },
  listCard: {
    padding: 16,
    marginTop: 16,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(104, 116, 109, 0.32)',
  },
  listInfo: {
    flex: 1,
    paddingRight: 8,
  },
  listName: {
    color: '#fffaf6',
    fontSize: 15,
    fontWeight: '600',
  },
  listCategory: {
    color: '#aab4b0',
    fontSize: 12,
    marginTop: 2,
  },
  iconButton: {
    width: 42,
    paddingHorizontal: 0,
  },
  emptyCard: {
    alignItems: 'center',
    padding: 24,
    marginTop: 20,
  },
  emptyTitle: {
    color: '#fffaf6',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 10,
  },
  emptyText: {
    color: '#aab4b0',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 6,
  },
  homeButton: {
    width: '100%',
    marginTop: 18,
  },
});
