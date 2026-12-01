import { createStore } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import shoppingReducer from './reducer';
import { loadItems } from './actions';

const store = createStore(shoppingReducer);

// Load data on start
store.subscribe(async () => {
  try {
    const state = store.getState();
    await AsyncStorage.setItem('@shopping_list', JSON.stringify(state.items));
  } catch (e) {
    console.error("Failed to save data", e);
  }
});

// Export a function to initialize the app
export const initStore = async () => {
  try {
    const saved = await AsyncStorage.getItem('@shopping_list');
    if (saved) {
      store.dispatch(loadItems(JSON.parse(saved)));
    }
  } catch (e) {
    console.error("Failed to load data", e);
  }
};

export default store;