// src/App.jsx

import React from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

// CSS import
import './App.css';

// 컴포넌트 import
import Navbar from './components/Navbar';
import Home from './Page/Home';
import Login from './Page/Login';
import Register from './Page/Register';
import Cart from './Page/Cart';
import Shop from './Page/Shop';
import Sell from './Page/Sell';
import ProductDetail from './Page/ProductDetail'; // ✨ 상품 상세 페이지 import 추가

// Redux import
import { logout } from './Slices/authSlice';

function App() {
    // Redux store에서 현재 user 상태를 가져옴
    const user = useSelector((state) => state.auth.user);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // 로그아웃 처리 함수
    const handleLogout = () => {
        // 브라우저 저장소에서 인증 정보 삭제
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        // Redux 상태 업데이트
        dispatch(logout());
        // 홈페이지로 이동
        navigate('/');
    };

    return (
        <div className="App">
            {/* 모든 페이지에 공통으로 보일 Navbar */}
            <Navbar user={user} handleLogout={handleLogout} />

            {/* 페이지 컨텐츠가 렌더링될 메인 영역 */}
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/sell" element={<Sell />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* ✨ 상품 상세 페이지를 위한 동적 경로 추가 */}
                    {/* :id 부분에는 실제 상품의 id(1, 2, 3...)가 들어옵니다. */}
                    <Route path="/product/:id" element={<ProductDetail />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
