import { useWishlist } from './WishlistContext';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (productId, amount) => {
    setQuantities(prev => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + amount);
      return { ...prev, [productId]: updated };
    });
  };

  const handleAddToCartFromWishlist = (product) => {
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="wishlist">
      <h2>Wishlist-i Juaj</h2>
      {wishlist.length === 0 ? (
        <p>Nuk keni asnjë produkt në wishlist!</p>
      ) : (
        <ul>
          {wishlist.map((product) => {
            const quantity = quantities[product.id] || 1;

            return (
              <li key={product.id} className="wishlist-item">
                <button
                  className="remove-btn"
                  onClick={() => removeFromWishlist(product.id)}
                  title="Hiq nga wishlist"
                >
                  &times;
                </button>
                <img src={product.img} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.price}</p>

                <div className="quantity-controls">
                  <button onClick={() => handleQuantityChange(product.id, -1)}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => handleQuantityChange(product.id, 1)}>+</button>
                </div>

                <button onClick={() => handleAddToCartFromWishlist(product)}>
                  Shto {quantity} në Shportë
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Wishlist;
