import { ADD_ITEM, EDIT_ITEM, DELETE_ITEM, TOGGLE_ITEM, LOAD_ITEMS } from './actions';

const initialState = { items: [] };

export default function shoppingReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM:
      if (!action.payload.name) return state;
      return { ...state, items: [...state.items, action.payload] };
    case EDIT_ITEM:
      return {
        ...state,
        items: state.items.map(item => 
          item.id === action.payload.id ? { ...item, name: action.payload.name, quantity: action.payload.quantity } : item
        ),
      };
    case DELETE_ITEM:
      return { ...state, items: state.items.filter(item => item.id !== action.payload.id) };
    case TOGGLE_ITEM:
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id ? { ...item, purchased: !item.purchased } : item
        ),
      };
    case LOAD_ITEMS:
      return { ...state, items: action.payload };
    default:
      return state;
  }
}