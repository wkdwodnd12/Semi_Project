// src/components/Modal.jsx

import React from 'react';
import './Modal.css';

function Modal({ isOpen, onClose, onAddToCart, children }) {
    if (!isOpen) return null;

    return (
        // ✨ className을 'modal-overlay' -> 'modal-backdrop'으로 변경
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                {/* ✨ className을 'close-btn' -> 'modal-close-btn'으로 변경 */}
                <button className="modal-close-btn" onClick={onClose}>
                    닫기
                </button>

                <div className="modal-body">{children}</div>

                {onAddToCart && (
                    <button className="add-to-cart-modal-btn" onClick={onAddToCart}>
                        장바구니 추가
                    </button>
                )}
            </div>
        </div>
    );
}

export default Modal;
