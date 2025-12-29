import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

const Navbar = () => {
    const { cartCount } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const urlSearchQuery = queryParams.get('search') || '';

    const [searchQuery, setSearchQuery] = useState(urlSearchQuery);
    const navigate = useNavigate();

    // Sync search input with URL changes (e.g. when navigating back or clearing filter)
    React.useEffect(() => {
        setSearchQuery(urlSearchQuery);
    }, [urlSearchQuery]);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${searchQuery.trim()}`);
        } else {
            navigate('/products');
        }
        closeMenu();
    };

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    ECI<span>Marketplace</span>
                </Link>

                <form className="navbar-search desktop-only" onSubmit={handleSearch}>
                    <input
                        type="text"
                        placeholder="Caută produse..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit">🔍</button>
                </form>

                <button className="mobile-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? '✕' : '☰'}
                </button>

                <div className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
                    <form className="navbar-search mobile-only" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Caută produse..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        <button type="submit">🔍</button>
                    </form>
                    <Link to="/" onClick={closeMenu}>Acasă</Link>
                    <Link to="/products" onClick={closeMenu}>Produse</Link>
                    <Link to="/cart" className="cart-link" onClick={closeMenu}>
                        <span className="cart-icon">🛒</span>
                        Coș
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
