import { useState } from 'react';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';

const Products = () => {
  const [message, setMessage] = useState('');
  const [quantities, setQuantities] = useState({});
  const { addToCart } = useCart();//Merr funksionin addToCart nga CartContext
  const { addToWishlist } = useWishlist();//Merr funksionin addToWishlist nga WishlistContext

  const products = [
    { id: 1, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi1.png' },
    { id: 2, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi2.png' },
    { id: 3, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi3.png' },
    { id: 4, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi4.png' },
    { id: 5, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi5.png' },
    { id: 6, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi6.png' },
    { id: 7, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi7.png' },
    { id: 8, name: 'Kostum Sportiv', price: '40€', img: '/fotot/kostumi8.png' },
  ];

  const handleQuantityChange = (productId, amount) => {//sasia
    setQuantities((prev) => {
      const current = prev[productId] || 1;
      const updated = Math.max(1, current + amount);
      return { ...prev, [productId]: updated };
    });
  };
 const handleAddToWishlist = (product) => {
    addToWishlist(product);
    setMessage(`U shtua ${product.name} në wishlist!`);
  };
  const handleAddToCart = (product) => {
    const quantity = quantities[product.id] || 1;
    addToCart(product, quantity);
    setMessage(`U shtuan ${quantity} copë nga ${product.name} në shportë!`);
  };

 

  const renderProduct = (product) => {//shfaq infon per produktet , sasine , butonat
    const quantity = quantities[product.id] || 1;

    return (
      <div key={product.id} className="product">
        <img src={product.img} alt={product.name} />
        <h3>{product.name}</h3>
        <p>{product.price}</p>
        <div className="quantity-controls">
          <button onClick={() => handleQuantityChange(product.id, -1)}>-</button> 
          <span>{quantity}</span>
          <button onClick={() => handleQuantityChange(product.id, 1)}>+</button>
        </div>
       <button onClick={() => handleAddToWishlist(product)}>🤍</button> 
        <button onClick={() => handleAddToCart(product)}>🛒</button>
      </div>
    );
  };

  return (
    <div className="products">
      <h2 className="products-title">Kostume Sportive - Koleksioni i Ri</h2>

      <div className="top-products">
        {products.slice(0, 4).map(renderProduct)}
      </div>

      <div className="bottom-products">
        {products.slice(4, 8).map(renderProduct)}
      </div>

      {message && <div className="message-box">{message}</div>}
    </div>
  );
};

export default Products;
