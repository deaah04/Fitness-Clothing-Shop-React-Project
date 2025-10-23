import React, { useState } from 'react';
import { useCart } from './CartContext';

const Cart = () => {
  const { cart, removeItem, clearCart } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('post');
  const [cardNumber, setCardNumber] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const calculateTotalPrice = (price, quantity) => {
    const numericPrice = parseFloat(price.replace('€', '').trim());
    return (numericPrice * quantity).toFixed(2) + '€';
  };

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePhone = (phone) => /^[0-9]+$/.test(phone);
  const validateAddress = (address) => /^[A-Za-z0-9\s]+$/.test(address);
  const validatePostalCode = (postalCode) => /^[0-9]+$/.test(postalCode);
  const validateCardNumber = (cardNumber) => /^[0-9]+$/.test(cardNumber);

  const handleCheckout = () => {
    if (!name || !email || !phone || !address || !postalCode) {
      alert('Ju lutemi plotësoni të gjitha të dhënat!');
      return;
    }

    if (!validateEmail(email)) {
      alert('Emaili nuk është në formatin e duhur!');
      return;
    }

    if (!validatePhone(phone)) {
      alert('Numri i telefonit duhet të përmbajë vetëm numra!');
      return;
    }

    if (!validateAddress(address)) {
      alert('Adresa duhet të përmbajë vetëm shkronja dhe numra!');
      return;
    }

    if (!validatePostalCode(postalCode)) {
      alert('Kodi postar duhet të përmbajë vetëm numra!');
      return;
    }

    if (paymentMethod === 'card' && !validateCardNumber(cardNumber)) {
      alert('Numri i kartës duhet të përmbajë vetëm numra!');
      return;
    }

    setSuccessMessage('Blerja u krye me sukses! Për 1-2 ditë pakoja ju vjen.');
    setTimeout(() => {
      setSuccessMessage('');
      setName('');
      setEmail('');
      setPhone('');
      setAddress('');
      setPostalCode('');
      setCardNumber('');
      setPaymentMethod('post');
      clearCart(); // e zbrasim shportën
      setShowCheckout(false);
    }, 2000);
  };

  return (
    <div className="cart">
      <h2>Shporta juaj</h2>
      
      {cart.length === 0 ? (
        <p>Shporta është e zbrazët!</p>
      ) : (
        cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.img} alt={item.name} />
            <button onClick={() => removeItem(item.id)}>X</button>
            <div className="details">
              <h3>{item.name}</h3>
              <div className="price-quantity">
                <p>{item.price}</p>
                <p>Sasia: {item.quantity}</p>
              </div>
              <div className="total">
                <p>Totali: {calculateTotalPrice(item.price, item.quantity)}</p>
              </div>
            </div>
          </div>
        ))
      )}

      {cart.length > 0 && (
        <div>
          <button onClick={() => setShowCheckout(true)}>Kryej Blerjen</button>
        </div>
      )}

      {cart.length > 0 && showCheckout && (
        <div className="checkout-form">
          <h3>Plotëso të dhënat për blerjen</h3>
          <input type="text" placeholder="Emri dhe Mbiemri" value={name} onChange={(e) => setName(e.target.value)} />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="tel" placeholder="Numri i telefonit" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input type="text" placeholder="Adresa" value={address} onChange={(e) => setAddress(e.target.value)} />
          <input type="text" placeholder="Kodi postar" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} />
          
          <div>
            <label>
              <input type="checkbox" checked={paymentMethod === 'post'} onChange={() => setPaymentMethod('post')} />
              Pagesa me postë
            </label>
            <br />
            <label>
              <input type="checkbox" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} />
              Pagesa me kartë
            </label>
          </div>

          {paymentMethod === 'card' && (
            <div>
              <input type="text" placeholder="Numri i Kartës" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
            </div>
          )}

          <button onClick={handleCheckout}>Kryej Blerjen</button>

          {successMessage && <p className="success-message">{successMessage}</p>}
        </div>
      )}
    </div>
  );
};

export default Cart;