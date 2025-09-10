// src/main.jsx (최종 수정 코드)

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';

// 1. react-redux에서 Provider를 가져옵니다.
import { Provider } from 'react-redux';
// 2. 1단계에서 만든 store를 가져옵니다.
import store from './Store';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        {/* 3. Provider로 앱 전체를 감싸고, store를 props로 전달합니다. */}
        <Provider store={store}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </React.StrictMode>
);
