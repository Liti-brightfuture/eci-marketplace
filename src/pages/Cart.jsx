import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Cart.css';

const Cart = () => {
    const { cart, addToCart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="cart-empty">
                <h2>Coșul tău este gol</h2>
                <p>Alege produsele care ți se potrivesc din magazinul nostru.</p>
                <Link to="/products" className="btn-primary">Mergi la produse</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>Coșul meu</h1>
            <div className="cart-container">
                <div className="cart-items">
                    {cart.map(item => (
                        <div key={item.id} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <div className="item-details">
                                <h3>{item.name}</h3>
                                <p className="price">{item.price} LEI</p>
                                <div className="quantity-controls">
                                    <button onClick={() => removeFromCart(item.id)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => addToCart(item)}>+</button>
                                </div>
                            </div>
                            <div className="item-total">
                                <p>{(item.price * item.quantity).toFixed(0)} LEI</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="cart-summary">
                    <h3>Sumar Comandă</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>{cartTotal} LEI</span>
                    </div>
                    <div className="summary-row">
                        <span>Livrare</span>
                        <span>GRATUIT</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total</span>
                        <span>{cartTotal} LEI</span>
                    </div>
                    <Link to="/checkout" className="btn-secondary checkout-btn">
                        Finalizează Comanda
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
