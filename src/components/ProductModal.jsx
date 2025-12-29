import React from 'react';
import '../styles/ProductModal.css';

const ProductModal = ({ product, isOpen, onClose, onAddToCart }) => {
    if (!isOpen || !product) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>
                <div className="modal-body">
                    <div className="modal-image">
                        <img src={product.image} alt={product.name} />
                    </div>
                    <div className="modal-info">
                        <h2>{product.name}</h2>
                        <p className="modal-category">{product.category}</p>
                        <p className="modal-description">{product.description}</p>
                        <p className="modal-price">{product.price} LEI</p>

                        <button
                            className="btn-primary modal-add-btn"
                            onClick={() => {
                                onAddToCart(product);
                                onClose();
                            }}
                        >
                            Adaugă în coș
                        </button>

                        <div className="modal-reviews">
                            <h3>Recenzii Utilizatori</h3>
                            {product.reviews && product.reviews.length > 0 ? (
                                product.reviews.map((rev, idx) => (
                                    <div key={idx} className="review-item">
                                        <div className="review-header">
                                            <strong>{rev.user}</strong>
                                            <span className="rating">{"⭐".repeat(rev.rating)}</span>
                                        </div>
                                        <p>{rev.comment}</p>
                                    </div>
                                ))
                            ) : (
                                <p>Nu există încă recenzii pentru acest produs.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
