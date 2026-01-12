import { configureStore, createAction, createReducer } from "@reduxjs/toolkit";

// Action untuk cart
const addToCart = createAction("ADD_TO_CART");

// Reducer untuk cart
const cartReducer = createReducer([], (builder) => {
  builder.addCase(addToCart, (state, action) => {
    state.push(action.payload); // langsung push ke array cart (karena state default adalah array)
  });
});

// Action untuk login
const login = createAction("CREATE_SESSION");

// Reducer untuk login
const loginReducer = createReducer({status: false}, (builder) => {
  builder.addCase(login, (state, action) => {
    state.status = true;
  });
});

// Konfigurasi store
const store = configureStore({
  reducer: {
    login: loginReducer,
    cart: cartReducer,
  },
});

console.log("oncreate store : ", store.getState());

// Subscribe perubahan state
store.subscribe(() => {
  console.log("STORE CHANGE : ", store.getState());
});

// Dispatch aksi ke store
store.dispatch(addToCart({ id: 1, qty: 20 }));
store.dispatch(addToCart({ id: 2, qty: 10 }));
store.dispatch(login())