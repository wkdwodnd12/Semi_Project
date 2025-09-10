import React from 'react';
import './ProductCard.css';

function ProductCard({ product, onCardClick }) {
    if (!product || !product.imageUrl) {
        return null;
    }

    // 이미지 URL이 http로 시작하는지 확인 (임시 이미지인지, 업로드된 이미지인지)
    const imageUrl = product.imageUrl.startsWith('http')
        ? product.imageUrl // http로 시작하면 그대로 사용 (예: placehold.co)
        : `http://localhost:4000${product.imageUrl}`; // 아니면 서버 주소 추가 (예: /img/filename.jpg)

    return (
        <div className="product-card" onClick={() => onCardClick(product)}>
            {product.isNew ? <div className="new-badge">NEW</div> : null}

            <img src={imageUrl} alt={product.name} className="product-image" loading="lazy" />

            <div className="product-info">
                <p className="product-brand">{product.brand}</p>
                <h4 className="product-name">{product.name}</h4>
                <span className="product-price">{Number(product.price).toLocaleString()}원</span>
            </div>
        </div>
    );
}

export default ProductCard;
