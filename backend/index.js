const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer'); // multer import
const path = require('path'); // path import
require('dotenv').config();

const app = express();
const PORT = 4000;

// 프론트엔드에서 public/img 폴더에 접근할 수 있도록 설정
app.use('/img', express.static(path.join(__dirname, 'public/img')));

// Multer 설정: 이미지를 어디에, 어떻게 저장할지 결정
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'public/img/'); // 이미지를 public/img 폴더에 저장
    },
    filename: (req, file, cb) => {
        // 파일 이름을 '현재시간-원본파일이름' 으로 설정 (중복 방지)
        cb(null, Date.now() + '-' + file.originalname);
    },
});
const upload = multer({ storage: storage });

// MySQL 커넥션 풀
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// 미들웨어
app.use(cors());
app.use(express.json());

// 인증 미들웨어
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// --- API 엔드포인트 ---

// 상품 목록 API
app.get('/api/products', (req, res) => {
    const { brand, category } = req.query;
    let sql = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (brand && brand !== 'ALL') {
        sql += ' AND brand IN (?)';
        params.push(brand.split(','));
    }
    if (category && category !== 'ALL') {
        sql += ' AND category IN (?)';
        params.push(category.split(','));
    }

    pool.query(sql, params, (error, results) => {
        if (error) {
            console.error('상품 쿼리 오류:', error);
            return res.status(500).json({ message: '데이터베이스 오류' });
        }
        res.json(results);
    });
});

// 상품 등록 API
app.post('/api/products', authenticateToken, upload.single('image'), (req, res) => {
    const { name, brand, price, description, category } = req.body;
    const seller = req.user.username;
    const isNew = true;
    const imageUrl = req.file ? `/img/${req.file.filename}` : null;

    if (!name || !brand || !price || !description || !category || !imageUrl) {
        return res.status(400).json({ message: '모든 필드를 입력해주세요.' });
    }

    const sql = `
    INSERT INTO products (name, brand, price, imageUrl, isNew, seller, description, category)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
    const params = [name, brand, price, imageUrl, isNew, seller, description, category];

    pool.query(sql, params, (error, results) => {
        if (error) {
            console.error('상품 등록 오류:', error);
            return res.status(500).json({ message: '상품 등록 중 오류가 발생했습니다.' });
        }
        res.status(201).json({ message: '상품이 성공적으로 등록되었습니다.', productId: results.insertId });
    });
});

// 회원가입 API
app.post('/api/register', (req, res) => {
    const { username, password, email } = req.body;
    if (!username || !password || !email) {
        return res.status(400).json({ message: '모든 필드를 입력해주세요.' });
    }

    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            console.error('비밀번호 암호화 오류:', err);
            return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
        }

        const sql = 'INSERT INTO members (username, password, email) VALUES (?, ?, ?)';
        pool.query(sql, [username, hashedPassword, email], (error, results) => {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(409).json({ message: '이미 사용 중인 아이디 또는 이메일입니다.' });
                }
                console.error('회원가입 처리 오류:', error);
                return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
            }
            res.status(201).json({ message: '회원가입이 성공적으로 완료되었습니다.', userId: results.insertId });
        });
    });
});

// 로그인 API
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: '아이디와 비밀번호를 입력해주세요.' });
    }

    const sql = 'SELECT * FROM members WHERE username = ?';
    pool.query(sql, [username], (error, results) => {
        if (error) {
            console.error('로그인 DB 조회 오류:', error);
            return res.status(500).json({ message: '서버 오류가 발생했습니다.' });
        }
        if (results.length === 0) {
            return res.status(401).json({ message: '아이디 또는 비밀번호가 올바르지 않습니다.' });
        }

        const user = results[0];
        bcrypt.compare(password, user.password, (err, isMatch) => {
            if (err || !isMatch) {
                return res.status(401).json({ message: '아이디 또는 비밀번호가 올바르지 않습니다.' });
            }

            const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET_KEY, {
                expiresIn: '1h',
            });
            res.json({ message: '로그인 성공!', token, username: user.username });
        });
    });
});

// 장바구니 API들
app.post('/api/cart', authenticateToken, (req, res) => {
    const userId = req.user.id;
    const { productId, quantity } = req.body;
    const sql = `
      INSERT INTO carts (user_id, product_id, quantity) VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE quantity = quantity + ?;
    `;
    pool.query(sql, [userId, productId, quantity, quantity], (error, results) => {
        if (error) {
            return res.status(500).json({ message: '서버 오류' });
        }
        res.status(201).json({ message: '장바구니 추가 성공' });
    });
});

app.get('/api/cart', authenticateToken, (req, res) => {
    const userId = req.user.id;
    const sql = `
      SELECT p.id, p.name, p.price, p.imageUrl, c.quantity, p.brand, p.seller, p.description
      FROM carts c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?;
    `;
    pool.query(sql, [userId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: '서버 오류' });
        }
        res.json(results);
    });
});

app.put('/api/cart/:productId', authenticateToken, (req, res) => {
    const userId = req.user.id;
    const { productId } = req.params;
    const { quantity } = req.body;
    const sql = 'UPDATE carts SET quantity = ? WHERE user_id = ? AND product_id = ?';
    pool.query(sql, [quantity, userId, productId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: '서버 오류' });
        }
        res.json({ message: '수량 변경 성공' });
    });
});

app.delete('/api/cart/:productId', authenticateToken, (req, res) => {
    const userId = req.user.id;
    const { productId } = req.params;
    const sql = 'DELETE FROM carts WHERE user_id = ? AND product_id = ?';
    pool.query(sql, [userId, productId], (error, results) => {
        if (error) {
            return res.status(500).json({ message: '서버 오류' });
        }
        res.json({ message: '삭제 성공' });
    });
});

// 서버 실행
app.listen(PORT, () => {
    console.log(`🚀 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});
