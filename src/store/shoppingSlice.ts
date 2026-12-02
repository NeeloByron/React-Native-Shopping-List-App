import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItemType } from '../types';

// describes the structure of our shopping list state. 
interface ShoppingState {
  items: ShoppingItemType[];
}

// initial state when the application starts.
const initialState: ShoppingState = {
  items: [],
};

// createSlice automatically creates the reducer and action creators. It combines the name, initial state and reducer functions in one place. 
const shoppingSlice = createSlice({
  name: 'shopping',
  initialState,
  reducers: {

    // ADD ITEM: Adds a new shopping item to the list.
    addItem: (state, action: PayloadAction<{ name: string; quantity: string }>) => {
      if (!action.payload.name.trim()) return;
      state.items.push({
        id: Date.now().toString(),
        name: action.payload.name.trim(),
        quantity: action.payload.quantity || '1',
        purchased: false,
      });
    },

     // EDIT ITEM: Updates the name and quantity of an existing item.
    editItem: (state, action: PayloadAction<{ id: string; name: string; quantity: string }>) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item && action.payload.name.trim()) {
        item.name = action.payload.name.trim();
        item.quantity = action.payload.quantity;
      }
    },

    // DELETE ITEM: Removes an item from the shopping list using its ID.
    deleteItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    toggleItem: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.purchased = !item.purchased;
    },
    loadItems: (state, action: PayloadAction<ShoppingItemType[]>) => {
      state.items = action.payload;
    },
  },
});

// Export the automatically generated action creators. These will be dispatched from our React Native screens.
export const { addItem, editItem, deleteItem, toggleItem, loadItems } = shoppingSlice.actions;
// Export the reducer so it can be registered in the Redux store.
export default shoppingSlice.reducer;