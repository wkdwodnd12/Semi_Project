// src/Store.js

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './Slices/authSlice';
import cartReducer from './Slices/cartSlice';
// ✨ 1. productSlice로부터 productReducer를 import 했는지 확인하세요.
import productReducer from './Slices/productSlice';

const store = configureStore({
    reducer: {
        auth: authReducer,
        cart: cartReducer,
        // ✨ 2. reducer 객체 안에 'products' 키로 productReducer를 등록했는지 확인하세요.
        products: productReducer,
    },
});

export default store;
