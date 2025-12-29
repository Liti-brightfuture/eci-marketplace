import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Toast.css';

const Toast = () => {
    const { toast, setToast } = useCart();
    const navigate = useNavigate();

    if (!toast.visible) return null;

    return (
        <div className="toast">
            <div className="toast-content">
                <span className="toast-icon">✅</span>
                <div className="toast-text">
                    <p>Produs adăugat în coș:</p>
                    <strong>{toast.product?.name}</strong>
                </div>
            </div>
            <div className="toast-actions">
                <button
                    className="btn-toast-cart"
                    onClick={() => {
                        navigate('/cart');
                        setToast({ visible: false, product: null });
                    }}
                >
                    Vezi Coșul
                </button>
                <button className="toast-close" onClick={() => setToast({ visible: false, product: null })}>&times;</button>
            </div>
        </div>
    );
};

export default Toast;
