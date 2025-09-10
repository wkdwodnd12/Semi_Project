import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';
import { useDispatch } from 'react-redux';
// ✨ 1. 우리가 authSlice에서 정의한 'loginSuccess' 액션을 import 합니다.
import { login } from '../Slices/authSlice';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert('❌ 아이디와 비밀번호를 입력해주세요.❌ ');
            return;
        }

        try {
            // ✨ 2. API 주소를 우리가 만든 백엔드 서버 주소로 변경합니다.
            const res = await axios.post('http://localhost:4000/api/login', {
                username,
                password,
            });

            // ✨ 3. 서버 응답에서 token과 username을 모두 추출합니다.
            const { token, username: nameFromServer } = res.data;

            // ✨ 4. localStorage에 token과 username을 모두 저장합니다. (토큰 저장이 매우 중요!)
            localStorage.setItem('token', token);
            localStorage.setItem('username', nameFromServer);

            // ✨ 5. Redux 상태를 업데이트합니다.
            dispatch(login({ username: nameFromServer }));

            alert('로그인에 성공했습니다!'); // 성공 메시지
            navigate('/'); // 홈페이지로 이동
        } catch (err) {
            // 서버에서 보낸 에러 메시지를 alert 창에 표시
            alert('❌ 로그인 실패: ' + (err.response ? err.response.data.message : err.message));
        }
    };

    return (
        <div className="login-container">
            <h2 className="login-title">LOGIN</h2>
            <form onSubmit={handleLogin} className="login-form">
                <input
                    type="text"
                    placeholder="아이디"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="login-input"
                    required
                />
                <input
                    type="password"
                    placeholder="비밀번호"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="login-input"
                    required
                />
                <button type="submit" className="login-button">
                    로그인
                </button>

                <p className="signup-link">
                    아직 회원이 아니신가요?{' '}
                    <span onClick={() => navigate('/register')} className="signup-highlight">
                        회원가입을 진행하세요!
                    </span>
                </p>
            </form>
        </div>
    );
}

export default Login;
