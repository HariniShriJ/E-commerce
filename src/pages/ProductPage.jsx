import React from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';
import { useCart } from '../contexts/CartContext';

export default function ProductPage(){
  const { id } = useParams();
  const p = products.find(x=>x.id===id);
  const { addToCart } = useCart();
  if(!p) return <div>Product not found</div>;

  return (
    <div style={{display:'flex',gap:20,alignItems:'flex-start'}}>
      <img src={p.image} alt={p.title} style={{width:420,borderRadius:8}} />
      <div style={{flex:1}}>
        <h2>{p.title}</h2>
        <div className='price'>${p.price.toFixed(2)}</div>
        <p className='muted'>Rating: {p.rating}</p>
        <p>{p.description}</p>
        <div style={{display:'flex',gap:8}}>
          <button className='btn' onClick={()=>addToCart(p)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
