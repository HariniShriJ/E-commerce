import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function CartPage(){
  const { cart, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((s,p)=>s + p.price * p.qty, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.length===0 ? <div>Your cart is empty. <Link to='/'>Shop now</Link></div> : (
        <div style={{display:'grid',gap:12}}>
          {cart.map(item=> (
            <div key={item.id} style={{display:'flex',gap:12,alignItems:'center',background:'white',padding:12,borderRadius:8}}>
              <img src={item.image} style={{width:100,height:70,objectFit:'cover',borderRadius:6}} />
              <div style={{flex:1}}>
                <div style={{display:'flex',justifyContent:'space-between'}}>
                  <strong>{item.title}</strong>
                  <div>${(item.price*item.qty).toFixed(2)}</div>
                </div>
                <div className='muted'>${item.price.toFixed(2)} each</div>
                <div style={{marginTop:8}}>
                  <button onClick={()=>updateQty(item.id, item.qty-1)}>-</button>
                  <span style={{padding:'0 8px'}}>{item.qty}</span>
                  <button onClick={()=>updateQty(item.id, item.qty+1)}>+</button>
                  <button style={{marginLeft:12}} onClick={()=>removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
          <div style={{textAlign:'right'}}>
            <div className='price'>Total: ${total.toFixed(2)}</div>
            <button className='btn' onClick={()=>navigate('/checkout')}>Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}
