// src/Slices/authSlice.js

import { createSlice } from '@reduxjs/toolkit';

// 앱 시작 시 localStorage에 토큰이 있으면 로그인된 상태로, 없으면 로그아웃 상태로 시작
const initialState = {
    isAuthenticated: !!localStorage.getItem('token'),
    user: localStorage.getItem('username') || null,
    token: localStorage.getItem('token') || null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        // 로그인 액션 (Login.jsx에서 사용)
        login: (state, action) => {
            // payload에는 { username, token }이 들어옴
            state.isAuthenticated = true;
            state.user = action.payload.username;
            state.token = action.payload.token;
        },
        // 로그아웃 액션 (App.jsx -> Navbar.jsx에서 사용)
        logout: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            state.token = null;
        },
    },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
