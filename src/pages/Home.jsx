import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductModal from '../components/ProductModal';
import '../styles/Home.css';

const Home = () => {
    const { addToCart } = useCart();
    const categories = ["Electronics", "Fashion", "Home"];
    const featuredProducts = products.slice(0, 4);

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = (product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    return (
        <div className="home">
            <section className="hero">
                <div className="hero-content">
                    <h1>Săptămâna Ofertelor Mari</h1>
                    <p>Descoperă cele mai noi gadget-uri și piese vestimentare la prețuri imbatabile.</p>
                    <Link to="/products" className="btn-secondary">Vezi Ofertele</Link>
                </div>
            </section>

            <section className="categories">
                <h2>Categorii Populare</h2>
                <div className="categories-grid">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="category-card">
                            <h3>{cat}</h3>
                            <Link to={`/products?category=${cat}`}>Explorează</Link>
                        </div>
                    ))}
                </div>
            </section>

            <section className="featured">
                <h2>Produse Recomandate</h2>
                <div className="products-grid">
                    {featuredProducts.map((product) => (
                        <div key={product.id} className="product-card" onClick={() => handleOpenModal(product)}>
                            <img src={product.image} alt={product.name} />
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p className="price">{product.price} LEI</p>
                                <button
                                    className="btn-primary"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        addToCart(product);
                                    }}
                                >
                                    Adaugă în coș
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAddToCart={addToCart}
            />
        </div>
    );
};

export default Home;
