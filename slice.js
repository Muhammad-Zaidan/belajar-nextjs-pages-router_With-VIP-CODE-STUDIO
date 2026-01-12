import { configureStore, createSlice } from "@reduxjs/toolkit";

// Slice untuk cart
const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart(state, action) {
      state.push(action.payload); // payload: { id, qty }
    },
  },
});

// Membuat store Redux
const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});

// Log state awal
console.log("oncreate store:", store.getState());

// Log setiap perubahan state
store.subscribe(() => {
  console.log("STORE CHANGE:", store.getState());
});

// Dispatch beberapa action
store.dispatch(cartSlice.actions.addToCart({ id: 1, qty: 20 }));
store.dispatch(cartSlice.actions.addToCart({ id: 2, qty: 10 }));
