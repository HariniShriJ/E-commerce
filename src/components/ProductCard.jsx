import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ p }){
  return (
    <article className='card'>
      <Link to={'/product/'+p.id}><img src={p.image} alt={p.title} /></Link>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h4 style={{margin:0}}>{p.title}</h4>
        <div className='price'>${p.price.toFixed(2)}</div>
      </div>
      <div className='muted'>Rating: {p.rating} · {p.description}</div>
      <Link to={'/product/'+p.id}><button className='btn'>View</button></Link>
    </article>
  );
}
