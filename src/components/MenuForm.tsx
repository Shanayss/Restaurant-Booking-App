import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import Button from '@/components/Button';
import InputField from '@/components/InputField';
import SurfaceCard from '@/components/SurfaceCard';
import { MENU_ITEMS, type MenuItem } from '@/data/menuData';

export type MenuFormValues = Omit<MenuItem, 'id'>;

interface MenuFormProps {
  initialItem?: MenuItem;
  submitLabel: string;
  onSubmit: (values: MenuFormValues) => void;
}

export default function MenuForm({
  initialItem,
  submitLabel,
  onSubmit,
}: MenuFormProps) {
  const [name, setName] = useState(initialItem?.name ?? '');
  const [category, setCategory] = useState(initialItem?.category ?? '');
  const [price, setPrice] = useState(
    initialItem?.price.replace(/[₱,\s]/g, '') ?? '',
  );
  const [rating, setRating] = useState(initialItem?.rating ?? '4.5');
  const [description, setDescription] = useState(
    initialItem?.description ?? '',
  );
  const [image, setImage] = useState(initialItem?.image ?? '');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = () => {
    const cleanName = name.trim();
    const cleanCategory = category.trim();
    const cleanDescription = description.trim();
    const cleanImage = image.trim();
    const priceNumber = Number(price.replace(/[₱,\s]/g, ''));
    const ratingNumber = Number(rating.trim());

    if (!cleanName) {
      setErrorMessage('Enter the dish name.');
      return;
    }

    if (
      MENU_ITEMS.some(
        (item) =>
          item.id !== initialItem?.id &&
          item.name.toLowerCase() === cleanName.toLowerCase(),
      )
    ) {
      setErrorMessage('This dish is already on the menu.');
      return;
    }

    if (!cleanCategory) {
      setErrorMessage('Enter the category.');
      return;
    }

    if (!price.trim() || Number.isNaN(priceNumber) || priceNumber <= 0) {
      setErrorMessage('Enter a valid price, for example 350.');
      return;
    }

    if (Number.isNaN(ratingNumber) || ratingNumber < 1 || ratingNumber > 5) {
      setErrorMessage('Rating must be from 1 to 5.');
      return;
    }

    if (!cleanDescription) {
      setErrorMessage('Enter a short description.');
      return;
    }

    if (cleanImage && !/^https?:\/\//i.test(cleanImage)) {
      setErrorMessage('Image link must start with http:// or https://');
      return;
    }

    setErrorMessage('');
    onSubmit({
      name: cleanName,
      category: cleanCategory,
      price: `₱${priceNumber}`,
      rating: ratingNumber.toFixed(1),
      description: cleanDescription,
      image: cleanImage,
    });
  };

  return (
    <SurfaceCard variant="solid" style={styles.card}>
      <InputField
        label="Dish name"
        iconName="restaurant-outline"
        value={name}
        onChangeText={(value) => {
          setName(value);
          setErrorMessage('');
        }}
        placeholder="e.g. Grilled Squid"
      />
      <InputField
        label="Category"
        iconName="list-outline"
        value={category}
        onChangeText={(value) => {
          setCategory(value);
          setErrorMessage('');
        }}
        placeholder="e.g. Seafood Grill"
      />
      <InputField
        label="Price (in pesos)"
        iconName="pricetag-outline"
        value={price}
        onChangeText={(value) => {
          setPrice(value);
          setErrorMessage('');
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
          setErrorMessage('');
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
          setErrorMessage('');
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
          setErrorMessage('');
        }}
        placeholder="https://..."
        keyboardType="url"
        autoCapitalize="none"
        autoCorrect={false}
      />

      {errorMessage ? (
        <Text style={styles.errorMessage}>{errorMessage}</Text>
      ) : null}

      <Button
        title={submitLabel}
        style={styles.submitButton}
        onPress={handleSubmit}
      />
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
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
  submitButton: {
    width: '100%',
    marginTop: 6,
  },
});
