import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../Slices/cartSlice';
import ProductCard from '../components/ProductCard';
import Modal from '../components/Modal';
import './Home.css';

function Home() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);

    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:4000/api/products');
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error('상품 데이터를 불러오는 데 실패했습니다:', error);
            }
        };
        fetchProducts();
    }, []);

    const goToShopWithBrand = (brandName) => {
        navigate('/shop', { state: { brand: brandName } });
    };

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

    return (
        <div className="home-container">
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>차이를 과감히 선택하세요.</h1>
                        <p>
                            <b>그것이 곧 당신입니다.</b>
                        </p>
                        <button className="cta-btn" onClick={() => navigate('/shop')}>
                            둘러보기
                        </button>
                    </div>
                </div>
                <img src="/img/blurry.jpg" alt="swimmer" className="blurry" />
            </section>

            <section className="brand-ranking">
                <h3>인기 브랜드</h3>
                <ul>
                    <li onClick={() => goToShopWithBrand('Chrome Hearts')} className="brand-link">
                        CHROME HEARTS
                    </li>
                    <li onClick={() => goToShopWithBrand('SUPREME')} className="brand-link">
                        SUPREME
                    </li>
                    <li onClick={() => goToShopWithBrand('BAPE')} className="brand-link">
                        BAPE
                    </li>
                    <li onClick={() => goToShopWithBrand('COMME DES GARCONS')} className="brand-link">
                        COMME DES GARCONS
                    </li>
                    <li onClick={() => goToShopWithBrand('KAPITAL')} className="brand-link">
                        KAPITAL
                    </li>
                </ul>
            </section>

            <section className="product-list-section">
                <h2>📦 추천 상품</h2>
                <div className="product-grid">
                    {products.map((item) => (
                        <ProductCard key={item.id} product={item} onCardClick={openModal} />
                    ))}
                </div>
            </section>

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
                            <p className="description">{selectedProduct.description}</p>
                            <h3 className="price">가격: {Number(selectedProduct.price).toLocaleString()}원</h3>
                            <button onClick={handleAddToCartInModal} className="add-to-cart-btn">
                                장바구니 담기
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}

export default Home;
