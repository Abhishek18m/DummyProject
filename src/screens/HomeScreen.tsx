import React, {useMemo, useState} from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../navigation/types';
import {Header, HeaderIconButton} from '../components/Header';
import {PRODUCTS, type Product} from '../data/products';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {addToCart} from '../store/cartSlice';
import {setLanguage, type Language} from '../store/settingsSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

type ProductRowItem = Product;

export function HomeScreen({navigation}: Props) {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(s => s.cart.itemIds.length);
  const cartItemsById = useAppSelector(s => s.cart.itemsById);
  const language = useAppSelector(s => s.settings.language);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [data, setData] = useState<ProductRowItem[]>(PRODUCTS);

  const headerRight = useMemo(() => {
    return (
      <View style={styles.headerRight}>
        <HeaderIconButton
          testID="cart_icon"
          label={`Cart (${cartCount})`}
          onPress={() => navigation.navigate('Cart')}
        />
        <HeaderIconButton
          testID="settings_icon"
          label="⚙"
          onPress={() => setSettingsOpen(true)}
        />
      </View>
    );
  }, [cartCount, navigation]);

  const onEndReached = () => {
    setData(prev => [...prev, ...PRODUCTS]);
  };

  const renderItem = ({item, index}: {item: ProductRowItem; index: number}) => {
    const inCart = Boolean(cartItemsById[item.id]);
    const visibleIndex = index + 1;

    return (
      <View style={styles.card} testID={`product_${visibleIndex}`}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardPrice}>${item.price}</Text>

        <TouchableOpacity
          testID={`product_${visibleIndex}_add_button`}
          accessibilityLabel={`product_${visibleIndex}_add_button`}
          accessibilityRole="button"
          disabled={inCart}
          onPress={() => dispatch(addToCart(item))}
          style={[styles.addButton, inCart && styles.addButtonAdded]}>
          <Text style={[styles.addButtonText, inCart && styles.addButtonTextAdded]}>
            {inCart ? 'Added' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const setLangAndClose = (lang: Language) => {
    dispatch(setLanguage(lang));
    setSettingsOpen(false);
  };

  return (
    <SafeAreaView style={styles.container} testID="home_screen">
      <Header title="Home" right={headerRight} />

      <View style={styles.subHeader}>
        <Text style={styles.subHeaderText}>Language: {language === 'en' ? 'English' : 'Arabic'}</Text>
      </View>

      <FlatList
        testID="product_list"
        data={data}
        keyExtractor={(item, index) => `${item.id}-${index}`}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.6}
        removeClippedSubviews={true}
      />

      <Modal
        visible={settingsOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setSettingsOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setSettingsOpen(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>Select Language</Text>

            <TouchableOpacity
              testID="language_option_en"
              accessibilityLabel="language_option_en"
              onPress={() => setLangAndClose('en')}
              style={styles.langRow}>
              <Text style={styles.langText}>English</Text>
              {language === 'en' ? <Text>✓</Text> : null}
            </TouchableOpacity>

            <TouchableOpacity
              testID="language_option_ar"
              accessibilityLabel="language_option_ar"
              onPress={() => setLangAndClose('ar')}
              style={styles.langRow}>
              <Text style={styles.langText}>Arabic</Text>
              {language === 'ar' ? <Text>✓</Text> : null}
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  subHeader: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  subHeaderText: {
    fontSize: 12,
    color: '#444',
    fontWeight: '600',
  },
  listContent: {
    padding: 12,
    paddingBottom: 20,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#fff',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  cardPrice: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
    marginBottom: 10,
  },
  addButton: {
    marginTop: 'auto',
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#111827',
    alignItems: 'center',
  },
  addButtonAdded: {
    backgroundColor: '#e5e7eb',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 12,
  },
  addButtonTextAdded: {
    color: '#111',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111',
    marginBottom: 12,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
    marginBottom: 10,
  },
  langText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
  },
});

