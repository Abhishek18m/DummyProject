import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export type CartItem = {
  id: string;
  name: string;
  price: number;
};

type CartState = {
  itemsById: Record<string, CartItem>;
  itemIds: string[];
};

const initialState: CartState = {
  itemsById: {},
  itemIds: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const item = action.payload;
      if (state.itemsById[item.id]) {
        return;
      }
      state.itemsById[item.id] = item;
      state.itemIds.unshift(item.id);
    },
    removeFromCart: (state, action: PayloadAction<{id: string}>) => {
      const {id} = action.payload;
      if (!state.itemsById[id]) {
        return;
      }
      delete state.itemsById[id];
      state.itemIds = state.itemIds.filter(x => x !== id);
    },
    clearCart: state => {
      state.itemsById = {};
      state.itemIds = [];
    },
  },
});

export const {addToCart, removeFromCart, clearCart} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

