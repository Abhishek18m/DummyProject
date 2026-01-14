import React, {useMemo} from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../navigation/types';
import {Header, HeaderIconButton} from '../components/Header';
import {useAppDispatch, useAppSelector} from '../store/hooks';
import {removeFromCart} from '../store/cartSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Cart'>;

export function CartScreen({navigation}: Props) {
  const dispatch = useAppDispatch();
  const cartIds = useAppSelector(s => s.cart.itemIds);
  const itemsById = useAppSelector(s => s.cart.itemsById);
  const cartCount = cartIds.length;

  const data = useMemo(() => cartIds.map(id => itemsById[id]).filter(Boolean), [cartIds, itemsById]);

  return (
    <SafeAreaView style={styles.container} testID="cart_screen">
      <Header
        title="Cart"
        left={
          <HeaderIconButton
            testID="back_to_home"
            label="←"
            onPress={() => navigation.goBack()}
          />
        }
        right={
          <View style={styles.headerRight}>
            <Text testID="cart_count" style={styles.countText}>
              {cartCount}
            </Text>
          </View>
        }
      />

      {data.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptyHint}>Go back and add some products.</Text>
        </View>
      ) : (
        <FlatList
          testID="cart_list"
          data={data}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({item, index}) => {
            const visibleIndex = index + 1;
            return (
              <View style={styles.row} testID={`cart_item_${visibleIndex}`}>
                <View style={styles.rowLeft}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>${item.price}</Text>
                </View>

                <TouchableOpacity
                  testID={`cart_item_delete_${item.id}`}
                  accessibilityLabel={`cart_item_delete_${item.id}`}
                  accessibilityRole="button"
                  onPress={() => dispatch(removeFromCart({id: item.id}))}
                  style={styles.deleteButton}>
                  <Text style={styles.deleteText}>🗑</Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
      )}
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
    justifyContent: 'flex-end',
    width: 90,
  },
  countText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111',
  },
  listContent: {
    padding: 12,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#e5e7eb',
    borderRadius: 14,
    padding: 12,
  },
  rowLeft: {
    flex: 1,
    paddingRight: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6b7280',
  },
  deleteButton: {
    height: 36,
    width: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fee2e2',
  },
  deleteText: {
    fontSize: 16,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111',
    marginBottom: 6,
  },
  emptyHint: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6b7280',
  },
});

