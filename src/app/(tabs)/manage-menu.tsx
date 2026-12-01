import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '@/components/Button';
import InputField from '@/components/InputField';
import ScreenBackground from '@/components/ScreenBackground';
import SurfaceCard from '@/components/SurfaceCard';
import { useUserContext } from '@/context/UserContext';
import { MENU_ITEMS, type MenuItem } from '@/data/menuData';

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80';

export default function ManageMenuScreen() {
  const { user } = useUserContext();
  const canManageMenu = user?.role === 'staff' || user?.role === 'admin';
  const [menuItems, setMenuItems] = useState<MenuItem[]>([...MENU_ITEMS]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [rating, setRating] = useState('4.5');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const clearMessages = () => {
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleAddItem = () => {
    const cleanName = name.trim();
    const cleanCategory = category.trim();
    const cleanDescription = description.trim();
    const cleanImage = image.trim();
    const priceNumber = Number(price.replace(/[₱,\s]/g, ''));
    const ratingNumber = Number(rating.trim());

    if (!cleanName) {
      setSuccessMessage('');
      setErrorMessage('Enter the dish name.');
      return;
    }

    if (
      MENU_ITEMS.some(
        (item) => item.name.toLowerCase() === cleanName.toLowerCase(),
      )
    ) {
      setSuccessMessage('');
      setErrorMessage('This dish is already on the menu.');
      return;
    }

    if (!cleanCategory) {
      setSuccessMessage('');
      setErrorMessage('Enter the category.');
      return;
    }

    if (!price.trim() || Number.isNaN(priceNumber) || priceNumber <= 0) {
      setSuccessMessage('');
      setErrorMessage('Enter a valid price, for example 350.');
      return;
    }

    if (Number.isNaN(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
      setSuccessMessage('');
      setErrorMessage('Rating must be from 1 to 5.');
      return;
    }

    if (!cleanDescription) {
      setSuccessMessage('');
      setErrorMessage('Enter a short description.');
      return;
    }

    if (cleanImage && !/^https?:\/\//i.test(cleanImage)) {
      setSuccessMessage('');
      setErrorMessage('Image link must start with http:// or https://');
      return;
    }

    const nextId = String(
      MENU_ITEMS.reduce(
        (highest, item) => Math.max(highest, Number(item.id) || 0),
        0,
      ) + 1,
    );

    const newItem: MenuItem = {
      id: nextId,
      name: cleanName,
      price: `₱${priceNumber}`,
      rating: ratingNumber.toFixed(1),
      category: cleanCategory,
      description: cleanDescription,
      image: cleanImage || DEFAULT_IMAGE,
    };

    MENU_ITEMS.push(newItem);
    setMenuItems([...MENU_ITEMS]);
    setName('');
    setCategory('');
    setPrice('');
    setRating('4.5');
    setDescription('');
    setImage('');
    setErrorMessage('');
    setSuccessMessage(`${cleanName} was added to the menu.`);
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
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>MANAGE MENU</Text>
        <Text style={styles.subtitle}>
          {menuItems.length} {menuItems.length === 1 ? 'dish' : 'dishes'} on
          the menu
        </Text>

        <SurfaceCard variant="solid" style={styles.formCard}>
          <Text style={styles.sectionTitle}>Add a new dish</Text>

          <InputField
            label="Dish name"
            iconName="restaurant-outline"
            value={name}
            onChangeText={(value) => {
              setName(value);
              clearMessages();
            }}
            placeholder="e.g. Grilled Squid"
          />
          <InputField
            label="Category"
            iconName="list-outline"
            value={category}
            onChangeText={(value) => {
              setCategory(value);
              clearMessages();
            }}
            placeholder="e.g. Seafood Grill"
          />
          <InputField
            label="Price (in pesos)"
            iconName="pricetag-outline"
            value={price}
            onChangeText={(value) => {
              setPrice(value);
              clearMessages();
            }}
            placeholder="e.g. 350"
            keyboardType="numeric"
          />
          <InputField
            label="Rating (1 to 5)"
            iconName="star-outline"
            value={rating}
            onChangeText={(value) => {
              setRating(value);
              clearMessages();
            }}
            placeholder="e.g. 4.5"
            keyboardType="decimal-pad"
          />
          <InputField
            label="Description"
            iconName="document-text-outline"
            inputContainerStyle={styles.textAreaContainer}
            inputStyle={styles.textArea}
            value={description}
            onChangeText={(value) => {
              setDescription(value);
              clearMessages();
            }}
            placeholder="Short description of the dish"
            multiline
          />
          <InputField
            label="Image link (optional)"
            iconName="image-outline"
            value={image}
            onChangeText={(value) => {
              setImage(value);
              clearMessages();
            }}
            placeholder="https://..."
            keyboardType="url"
            autoCapitalize="none"
            autoCorrect={false}
          />

          {errorMessage ? (
            <Text style={styles.errorMessage}>{errorMessage}</Text>
          ) : null}
          {successMessage ? (
            <Text style={styles.successMessage}>{successMessage}</Text>
          ) : null}

          <Button
            title="Add to Menu"
            style={styles.addButton}
            onPress={handleAddItem}
          />
        </SurfaceCard>

        <SurfaceCard variant="solid" style={styles.listCard}>
          <View style={styles.listHeader}>
            <Ionicons name="restaurant" size={18} color="#CFA04A" />
            <Text style={styles.sectionTitle}>Current menu</Text>
          </View>
          {menuItems.map((item) => (
            <View key={item.id} style={styles.listRow}>
              <View style={styles.listInfo}>
                <Text style={styles.listName}>{item.name}</Text>
                <Text style={styles.listCategory}>{item.category}</Text>
              </View>
              <Text style={styles.listPrice}>{item.price}</Text>
            </View>
          ))}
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
  formCard: {
    padding: 16,
    marginTop: 12,
  },
  sectionTitle: {
    color: '#fffaf6',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 14,
  },
  textAreaContainer: {
    height: 100,
    alignItems: 'flex-start',
    paddingTop: 14,
  },
  textArea: {
    height: 72,
    textAlignVertical: 'top',
  },
  errorMessage: {
    color: '#d98275',
    fontSize: 13,
    marginBottom: 8,
  },
  successMessage: {
    color: '#a6d6ad',
    fontSize: 13,
    marginBottom: 8,
  },
  addButton: {
    width: '100%',
    marginTop: 6,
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
    justifyContent: 'space-between',
    paddingVertical: 10,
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
  listPrice: {
    color: '#CFA04A',
    fontSize: 15,
    fontWeight: '700',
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
