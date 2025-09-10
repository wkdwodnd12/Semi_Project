import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
// import "./ProductDetail.css"; // (나중에 꾸미기를 위한 CSS 파일)

function ProductDetail() {
    const { id } = useParams(); // URL에 담긴 상품 id 가져오기
    const [product, setProduct] = useState(null); // 상품 데이터를 담을 상태
    const [loading, setLoading] = useState(true); // 로딩 상태

    useEffect(() => {
        // id를 이용해서 서버에 특정 상품의 정보 요청
        axios
            .get(`http://localhost:3001/products/${id}`)
            .then((res) => {
                setProduct(res.data); // 받아온 데이터 저장
                setLoading(false); // 로딩 끝
            })
            .catch((err) => {
                console.error('상품 상세 정보 불러오기 실패:', err);
                setLoading(false); // 로딩 끝
            });
    }, [id]); // id 값이 바뀔 때마다 다시 데이터를 불러옴

    if (loading) {
        return <h1>상품 정보를 불러오는 중...</h1>;
    }

    if (!product) {
        return <h1>😢 해당 상품을 찾을 수 없습니다.</h1>;
    }

    return (
        <div>
            <h1>{product.name}</h1>
            <img src={product.imageUrl} alt={product.name} style={{ maxWidth: '400px' }} />
            <h3>가격: {product.price.toLocaleString()}원</h3>
            <p>설명: {product.description}</p>
            {/* 여기에 판매자 정보 등 추가 가능 */}
        </div>
    );
}

export default ProductDetail;
