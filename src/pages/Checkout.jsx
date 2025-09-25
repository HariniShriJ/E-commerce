import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const { cart, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const total = cart.reduce((s,p)=>s + p.price * p.qty, 0);

  function onPay(e){
    e.preventDefault();
    setLoading(true);
    setTimeout(()=>{
      clearCart();
      setLoading(false);
      alert('Payment success (mock). Order placed.');
      navigate('/');
    }, 1200);
  }

  if(cart.length===0) return <div>Your cart is empty.</div>;

  return (
    <div>
      <h2>Checkout</h2>
      <div className='card'>
        <div>Total: <strong>${total.toFixed(2)}</strong></div>
        <form onSubmit={onPay} style={{display:'grid',gap:8,marginTop:12}}>
          <input placeholder='Full name' required />
          <input placeholder='Address' required />
          <input placeholder='Card number (mock)' required />
          <button className='btn' disabled={loading}>{loading ? 'Processing...' : 'Pay now'}</button>
        </form>
      </div>
    </div>
  );
}
