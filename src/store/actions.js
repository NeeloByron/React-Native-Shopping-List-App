export const ADD_ITEM = 'ADD_ITEM';
export const EDIT_ITEM = 'EDIT_ITEM';
export const DELETE_ITEM = 'DELETE_ITEM';
export const TOGGLE_ITEM = 'TOGGLE_ITEM';
export const LOAD_ITEMS = 'LOAD_ITEMS';

export const addItem = (name, quantity) => ({
  type: ADD_ITEM,
  payload: { id: Date.now().toString(), name: name.trim(), quantity: quantity || '1', purchased: false },
});

export const editItem = (id, name, quantity) => ({
  type: EDIT_ITEM,
  payload: { id, name: name.trim(), quantity },
});

export const deleteItem = (id) => ({
  type: DELETE_ITEM,
  payload: { id },
});

export const toggleItem = (id) => ({
  type: TOGGLE_ITEM,
  payload: { id },
});

export const loadItems = (items) => ({
  type: LOAD_ITEMS,
  payload: items,
});