import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Sell() {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [brand, setBrand] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('OUTER');
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState('');

    const brands = [
        'Chrome Hearts',
        'SUPREME',
        'BAPE',
        'COMME DES GARCONS',
        'KAPITAL',
        'Rick Owens',
        'Stussy',
        'Stone Island',
        "Arc'teryx",
        'ETC',
    ];
    const categories = ['OUTER', 'TOP', 'PANTS', 'SHOES', 'CAP', 'ACCESSORY', 'BAG', 'ETC'];

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!image) {
            alert('상품 이미지를 등록해주세요.');
            return;
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('brand', brand);
        formData.append('price', price);
        formData.append('description', description);
        formData.append('category', category);
        formData.append('image', image);

        const token = localStorage.getItem('token');
        if (!token) {
            alert('로그인이 필요합니다.');
            navigate('/login');
            return;
        }

        try {
            const response = await axios.post('http://localhost:4000/api/products', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`,
                },
            });
            alert(response.data.message);
            navigate('/shop');
        } catch (error) {
            console.error('상품 등록 실패:', error);
            alert('상품 등록에 실패했습니다.');
        }
    };

    const styles = `
    .sell-container {
      max-width: 800px;
      margin: 40px auto;
      padding: 40px 60px;
      background-color: #000;
      color: white;
      border-radius: 10px;
      border: 1px solid #333;
    }
    .sell-title { font-size: 2.5rem; font-weight: bold; text-align: center; margin-bottom: 30px; }
    .sell-form { display: flex; flex-direction: column; gap: 20px; }
    .form-group { display: flex; flex-direction: column; }
    .form-group label { font-size: 1.1rem; margin-bottom: 8px; }
    .form-group input,
    .form-group select,
    .form-group textarea {
      background-color: #1a1a1a;
      border: 1px solid #444;
      color: white;
      padding: 12px;
      border-radius: 5px;
      font-size: 1rem;
    }
    .form-group textarea { min-height: 150px; resize: vertical; }
    .submit-btn {
      background-color: white;
      color: black;
      border: none;
      padding: 15px;
      border-radius: 5px;
      font-size: 1.2rem;
      font-weight: bold;
      cursor: pointer;
      margin-top: 20px;
      transition: background-color 0.2s;
    }
    .submit-btn:hover { background-color: #ccc; }
  `;

    return (
        <>
            <style>{styles}</style>
            <div className="sell-container">
                <h2 className="sell-title">판매 상품 등록</h2>
                <form className="sell-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="image">상품 이미지</label>
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            onChange={handleImageChange}
                            required
                        />
                        {preview && (
                            <img
                                src={preview}
                                alt="미리보기"
                                style={{ maxWidth: '200px', marginTop: '15px', borderRadius: '5px' }}
                            />
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="brand">브랜드</label>
                        <select
                            id="brand"
                            name="brand"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                            required
                        >
                            <option value="" disabled>
                                브랜드를 선택하세요
                            </option>
                            {brands.map((b) => (
                                <option key={b} value={b}>
                                    {b}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="name">상품명</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">카테고리</label>
                        <select
                            id="category"
                            name="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        >
                            {categories.map((c) => (
                                <option key={c} value={c}>
                                    {c}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="price">판매 가격 (원)</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            placeholder="숫자만 입력"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">상품 설명</label>
                        <textarea
                            id="description"
                            name="description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="submit-btn">
                        상품 등록하기
                    </button>
                </form>
            </div>
        </>
    );
}

export default Sell;
