// src/components/Navbar.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, handleLogout }) {
    const navigate = useNavigate();

    // 스타일은 가독성을 위해 별도 CSS 파일로 분리하는 것을 권장합니다.
    const styles = `
    .navbar { display: flex; align-items: center; justify-content: space-between; padding: 15px 30px; background-color: #1a1a1a; color: white; border-bottom: 1px solid #333; }
    .logo { font-size: 1.8rem; font-weight: bold; cursor: pointer; text-decoration: none; color: white; }
    .menu { display: flex; align-items: center; }
    .menu a { margin-left: 25px; color: white; text-decoration: none; font-weight: 500; transition: color 0.2s ease; }
    .menu a:hover { color: #a0a0a0; }
    .user-greeting { margin-left: 25px; margin-right: 15px; }
    .logout-btn { background-color: #444; color: white; border: 1px solid #666; border-radius: 5px; padding: 8px 15px; cursor: pointer; font-weight: bold; }
  `;

    return (
        <>
            <style>{styles}</style>
            <nav className="navbar">
                <Link to="/" className="logo">
                    H&D
                </Link>
                <div className="menu">
                    <Link to="/">HOME</Link>
                    <Link to="/shop">SHOP</Link>
                    <Link to="/sell">SELL</Link>
                    <Link to="/cart">CART</Link>

                    {user ? (
                        // 로그인 상태일 때
                        <>
                            {/* user가 객체가 아닌 문자열이므로 .username 없이 바로 사용 */}
                            <span className="user-greeting">{user}님</span>
                            <button className="logout-btn" onClick={handleLogout}>
                                로그아웃
                            </button>
                        </>
                    ) : (
                        // 로그아웃 상태일 때
                        <Link to="/login">로그인</Link>
                    )}
                </div>
            </nav>
        </>
    );
}

export default Navbar;
