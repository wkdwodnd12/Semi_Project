import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // axios를 사용하셨으니 그대로 활용합니다.
import './Login.css'; // CSS 파일명은 Login.css를 사용한다고 가정했습니다.

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState(''); // ✨ 1. email 상태 추가
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            // ✨ 2. API 주소 수정 및 email 데이터 전송
            const res = await axios.post('http://localhost:4000/api/register', {
                username,
                password,
                email,
            });

            alert(res.data.message); // 서버에서 온 메시지 보여주기
            navigate('/login'); // ✨ 3. 회원가입 성공 → 로그인 화면으로 이동
        } catch (err) {
            // 서버에서 보낸 에러 메시지를 alert 창에 표시
            alert('❌ 회원가입 실패: ' + err.response.data.message);
        }
    };

    return (
        <div className="login-container">
            <h2 className="login-title">환영합니다.</h2>
            <form onSubmit={handleRegister} className="login-form">
                <input
                    type="text"
                    placeholder="사용할 아이디를 입력하세요"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="login-input"
                    required // 필수로 입력하도록 required 추가
                />
                <input
                    type="password"
                    placeholder="사용할 비밀번호를 입력하세요"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="login-input"
                    required
                />
                {/* ✨ 1. email 입력 필드 추가 */}
                <input
                    type="email"
                    placeholder="이메일 주소를 입력하세요"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="login-input"
                    required
                />
                <button type="submit" className="login-button">
                    회원가입
                </button>
            </form>

            <p className="signup-link">
                이미 계정이 있으신가요?{' '}
                <span onClick={() => navigate('/login')} className="signup-highlight">
                    로그인으로 돌아가기
                </span>
            </p>
        </div>
    );
}

export default Register;
