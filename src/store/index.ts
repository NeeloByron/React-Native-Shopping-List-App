import { configureStore } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import shoppingReducer, { loadItems } from './shoppingSlice';
import { ShoppingItemType } from '../types';

// Create the Redux store and register our shopping reducer.
export const store = configureStore({
  reducer: {
    shopping: shoppingReducer,
  },
});

// Automatically infer TypeScript types from the Redux store.
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Storage key used to save and retrieve shopping items.
const STORAGE_KEY = '@shopping_list_rtk';

// Prevent saving data before the saved items have finished loading.
let isHydrated = false;

// Prevent multiple storage writes from racing each other.
let saveQueue: Promise<void> = Promise.resolve();

// Listen for changes in the Redux store.
store.subscribe(() => {

  // Do not save until the initial data has been loaded.
  if (!isHydrated) return;

  // Get the latest shopping items from Redux.
  const items = store.getState().shopping.items;

  // Convert the shopping items into JSON text.
  const data = JSON.stringify(items);

  // Queue storage updates so they happen in order.
  saveQueue = saveQueue
    .then(() => AsyncStorage.setItem(STORAGE_KEY, data))
    .catch((error) => {
      console.error('Failed to save shopping list:', error);
    });
});

// Prevent multiple initialisation calls.
let initPromise: Promise<void> | null = null;

// Load previously saved shopping items when the app starts.
export const initStore = (): Promise<void> => {

  if (initPromise) return initPromise;

  initPromise = (async () => {
    try {

      // Retrieve the saved shopping list.
      const saved = await AsyncStorage.getItem(STORAGE_KEY);

      // If saved data exists, load it into Redux.
      if (saved !== null) {
        const items: unknown = JSON.parse(saved);

        // Make sure the saved data is an array.
        if (!Array.isArray(items)) {
          throw new Error('Saved shopping list is not a valid array.');
        }

        // Update the Redux store with saved items.
        store.dispatch(loadItems(items as ShoppingItemType[]));
      }

      // Allow the store subscription to save future changes.
      isHydrated = true;

    } catch (error) {
      console.error('Failed to load shopping list:', error);

      // Allow the application to handle the initialization error.
      initPromise = null;
      throw error;
    }
  })();

  return initPromise;
};