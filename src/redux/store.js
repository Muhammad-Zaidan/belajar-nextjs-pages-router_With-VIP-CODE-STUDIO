import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./actions/cartSlice";

const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
});

console.log("Initial state: ", store.getState());

store.subscribe(() => {
    console.log("State after dispatch: ", store.getState());
});

export default store;