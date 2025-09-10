import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../Slices/cartSlice';
import ProductCard from '../components/ProductCard';
import Modal from '../components/Modal';
import './Shop.css';

function Shop() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [products, setProducts] = useState([]);

    const [selectedBrand, setSelectedBrand] = useState(location.state?.brand || 'ALL');
    const [selectedType, setSelectedType] = useState('ALL');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const fetchFilteredProducts = async () => {
            const query = `?brand=${selectedBrand}&category=${selectedType}`;
            try {
                const response = await fetch(`http://localhost:4000/api/products${query}`);
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error('필터링된 상품 목록을 불러오는 데 실패했습니다:', error);
            }
        };
        fetchFilteredProducts();
    }, [selectedBrand, selectedType]);

    const openModal = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };
    const closeModal = () => {
        setSelectedProduct(null);
        setIsModalOpen(false);
    };
    const handleAddToCartInModal = async () => {
        if (selectedProduct) {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('로그인이 필요합니다.');
                navigate('/login');
                return;
            }
            try {
                const response = await fetch('http://localhost:4000/api/cart', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ productId: selectedProduct.id, quantity: 1 }),
                });
                const data = await response.json();
                if (response.ok) {
                    alert(data.message);
                    dispatch(addToCart(selectedProduct));
                    closeModal();
                } else {
                    throw new Error(data.message);
                }
            } catch (error) {
                alert('장바구니 추가에 실패했습니다.');
            }
        }
    };

    const brands = [
        'ALL',
        'Chrome Hearts',
        'SUPREME',
        'BAPE',
        'COMME DES GARCONS',
        'KAPITAL',
        'Rick Owens',
        'Stussy',
        'Stone Island',
        "Arc'teryx",
    ];
    const types = ['ALL', 'OUTER', 'TOP', 'PANTS', 'SHOES', 'CAP', 'ACCESSORY', 'BAG'];

    return (
        <div className="shop-container">
            <h2 className="shop-title">SHOP</h2>
            <div className="category-filters">
                {brands.map((brand) => (
                    <button
                        key={brand}
                        className={`filter-btn ${selectedBrand === brand ? 'active' : ''}`}
                        onClick={() => setSelectedBrand(brand)}
                    >
                        {brand === "Arc'teryx" ? "ARC'TERYX" : brand.toUpperCase()}
                    </button>
                ))}
            </div>
            <div className="category-filters">
                {types.map((type) => (
                    <button
                        key={type}
                        className={`filter-btn ${selectedType === type ? 'active' : ''}`}
                        onClick={() => setSelectedType(type)}
                    >
                        {type}
                    </button>
                ))}
            </div>
            <div className="product-grid">
                {products.length > 0 ? (
                    products.map((item) => <ProductCard key={item.id} product={item} onCardClick={openModal} />)
                ) : (
                    <p style={{ textAlign: 'center', width: '100%' }}>선택하신 조건에 맞는 상품이 없습니다.</p>
                )}
            </div>
            <Modal isOpen={isModalOpen} onClose={closeModal}>
                {selectedProduct && (
                    <div className="product-detail-content">
                        <img
                            src={
                                selectedProduct.imageUrl && selectedProduct.imageUrl.startsWith('http')
                                    ? selectedProduct.imageUrl
                                    : `http://localhost:4000${selectedProduct.imageUrl}`
                            }
                            alt={selectedProduct.name}
                            className="product-detail-image"
                        />
                        <div className="product-detail-info">
                            <h1>{selectedProduct.name}</h1>
                            <div className="product-meta">
                                <p className="meta-item">
                                    <span className="meta-label">브랜드:</span> {selectedProduct.brand}
                                </p>
                                <p className="meta-item">
                                    <span className="meta-label">종류:</span> {selectedProduct.category}
                                </p>
                            </div>
                            <p className="product-description">{selectedProduct.description}</p>
                            <p className="product-price">{Number(selectedProduct.price).toLocaleString()}원</p>
                            <button
                                onClick={handleAddToCartInModal}
                                className="add-to-cart-btn"
                                style={{ width: '100%', marginTop: '20px' }}
                            >
                                장바구니 담기
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default Shop;
