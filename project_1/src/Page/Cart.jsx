import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Cart() {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCartItems = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            alert('로그인이 필요합니다.');
            navigate('/login');
            return;
        }
        try {
            const response = await fetch('http://localhost:4000/api/cart', {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (!response.ok) throw new Error('데이터 로딩 실패');
            const data = await response.json();
            setCartItems(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

    const callApi = async (url, method, body) => {
        const token = localStorage.getItem('token');
        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(body),
            });
            if (!response.ok) throw new Error('요청 실패');
            return await response.json();
        } catch (error) {
            console.error(error);
            alert('오류가 발생했습니다.');
        }
    };

    const handleUpdateQuantity = async (productId, newQuantity) => {
        if (newQuantity < 1) {
            handleRemoveItem(productId);
            return;
        }
        await callApi(`http://localhost:4000/api/cart/${productId}`, 'PUT', { quantity: newQuantity });
        fetchCartItems();
    };

    const handleRemoveItem = async (productId) => {
        if (window.confirm('이 상품을 장바구니에서 삭제하시겠습니까?')) {
            await callApi(`http://localhost:4000/api/cart/${productId}`, 'DELETE');
            fetchCartItems();
        }
    };

    const totalPrice = cartItems.reduce((total, item) => total + Number(item.price) * item.quantity, 0);

    const styles = `
    .cart-container { padding: 40px 60px; background-color: #000; color: white; min-height: calc(100vh - 80px); }
    .cart-title { font-size: 2.5rem; font-weight: bold; margin-bottom: 30px; border-bottom: 2px solid white; padding-bottom: 15px; }
    .empty-cart { text-align: center; padding-top: 100px; }
    .empty-cart p { font-size: 1.2rem; margin-bottom: 20px; }
    .go-to-shop-btn { background-color: white; color: black; border: none; padding: 15px 30px; border-radius: 5px; font-size: 1rem; font-weight: bold; cursor: pointer; }
    .cart-items { margin-bottom: 40px; }
    .cart-item { display: flex; align-items: center; background-color: #1a1a1a; padding: 20px; border: 1px solid #333; border-radius: 8px; margin-bottom: 20px; }
    .item-image { width: 100px; height: 100px; object-fit: cover; border-radius: 4px; margin-right: 20px; }
    .item-details { flex-grow: 1; display: flex; flex-direction: column; gap: 5px; }
    .item-brand { font-size: 0.9rem; color: #aaa; }
    .item-name { font-size: 1.1rem; font-weight: bold; }
    .item-price { font-size: 1.2rem; margin-top: 10px; }
    .item-controls { display: flex; align-items: center; gap: 20px; }
    .quantity-control { display: flex; align-items: center; gap: 10px; border: 1px solid #555; border-radius: 5px; padding: 5px; }
    .quantity-control button { background: none; border: none; color: white; font-size: 1.2rem; cursor: pointer; width: 30px; height: 30px; line-height: 30px; text-align: center; }
    .remove-btn { background-color: #555; border: none; color: white; padding: 8px 15px; border-radius: 5px; cursor: pointer; font-size: 0.9rem; }
    .remove-btn:hover { background-color: #777; }
    .cart-summary { background-color: #1a1a1a; border: 1px solid #333; border-radius: 8px; padding: 30px; max-width: 500px; margin-left: auto; }
    .cart-summary h3 { font-size: 1.5rem; margin-bottom: 20px; text-align: center; }
    .summary-row { display: flex; justify-content: space-between; font-size: 1.1rem; margin-bottom: 20px; }
    .checkout-btn { width: 100%; background-color: white; color: black; border: none; padding: 15px; border-radius: 5px; font-size: 1.2rem; font-weight: bold; cursor: pointer; }
    .checkout-btn:hover { background-color: #ccc; }
  `;

    if (loading) return <div>로딩 중...</div>;

    return (
        <>
            <style>{styles}</style>
            <div className="cart-container">
                <h2 className="cart-title">장바구니</h2>
                {cartItems.length === 0 ? (
                    <div className="empty-cart">
                        <p>장바구니가 비어있습니다.</p>
                        <button onClick={() => navigate('/shop')} className="go-to-shop-btn">
                            계속 쇼핑하기
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="cart-items">
                            {cartItems.map((item) => {
                                const imageUrl =
                                    item.imageUrl && item.imageUrl.startsWith('http')
                                        ? item.imageUrl
                                        : `http://localhost:4000${item.imageUrl}`;

                                return (
                                    <div key={item.id} className="cart-item">
                                        <img src={imageUrl} alt={item.name} className="item-image" />
                                        <div className="item-details">
                                            <span className="item-brand">{item.brand}</span>
                                            <span className="item-name">{item.name}</span>
                                            <span className="item-price">{Number(item.price).toLocaleString()}원</span>
                                        </div>
                                        <div className="item-controls">
                                            <div className="quantity-control">
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                                >
                                                    -
                                                </button>
                                                <span>{item.quantity}</span>
                                                <button
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <button onClick={() => handleRemoveItem(item.id)} className="remove-btn">
                                                삭제
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="cart-summary">
                            <h3>주문 요약</h3>
                            <div className="summary-row">
                                <span>총 상품 금액</span>
                                <span>{totalPrice.toLocaleString()}원</span>
                            </div>
                            <button className="checkout-btn">결제하기</button>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

export default Cart;
