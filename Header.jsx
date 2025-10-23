import { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setMenuOpen(!menuOpen);// hap ose mbyll menunë
  };

  const closeMenu = () => {
    setMenuOpen(false);// mbyll menunë kur klikohen linket
  };

  return (
    <header className="header">
      <div className="logo">
        <img src="fotot/logo.png" alt="logo" />
      </div>

      {/* Hamburger Icon */}
      <div className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={handleMenuToggle}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Nav Links + Cart & Wishlist në mobile */}
      <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/home" onClick={closeMenu}>Faqja Kryesore</Link>
        <Link to="/about" onClick={closeMenu}>Rreth Nesh</Link>
        <Link to="/products" onClick={closeMenu}>Produkte</Link>
        
        {/* Wishlist & Cart në mobile */}
        <div className="mobile-cart-icons">
          <Link to="/wishlist" onClick={closeMenu} className="mobile-wishlist-link">
            🤍 Wishlist
          </Link>
          <Link to="/cart" onClick={closeMenu} className="mobile-cart-link">
            🛒 Shporta
          </Link>
        </div>
      </nav>

      {/* Cart & Wishlist në desktop */}
      <div className="desktop-cart-icon">
        <Link to="/wishlist" className="wishlist-link">🤍 Wishlist</Link>
        <Link to="/cart" className="cart-link">🛒 Shporta</Link>
      </div>
    </header>
  );
};

export default Header;