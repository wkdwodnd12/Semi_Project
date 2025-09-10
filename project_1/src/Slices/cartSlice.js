// src/Slices/cartSlice.js

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    cartItems: [], // 장바구니에 담긴 상품들을 배열로 관리
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // 상품을 장바구니에 추가하는 액션
        addToCart: (state, action) => {
            const item = action.payload;
            const existingItem = state.cartItems.find((i) => i.id === item.id);

            if (existingItem) {
                // 이미 있는 상품이면 수량만 1 증가
                existingItem.quantity += 1;
            } else {
                // 없는 상품이면 새로 추가하고 수량을 1로 설정
                state.cartItems.push({ ...item, quantity: 1 });
            }
        },
        // 장바구니에서 상품을 제거하는 액션
        removeFromCart: (state, action) => {
            const idToRemove = action.payload;
            state.cartItems = state.cartItems.filter((item) => item.id !== idToRemove);
        },
        // 상품 수량을 1 증가시키는 액션
        incrementQuantity: (state, action) => {
            const idToIncrement = action.payload;
            const item = state.cartItems.find((i) => i.id === idToIncrement);
            if (item) {
                item.quantity += 1;
            }
        },
        // 상품 수량을 1 감소시키는 액션
        decrementQuantity: (state, action) => {
            const idToDecrement = action.payload;
            const item = state.cartItems.find((i) => i.id === idToDecrement);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        },
    },
});

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity } = cartSlice.actions;
export default cartSlice.reducer;
