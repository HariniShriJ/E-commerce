import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';

export default function Header({ user, setUser }){
  const { cart } = useCart();
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  function onSearch(e){
    e.preventDefault();
    navigate('/?q='+encodeURIComponent(q));
  }

  return (
    <header className="header">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{display:'flex',gap:16,alignItems:'center'}}>
          <Link to='/' className='brand'>ShopReact</Link>
          <form onSubmit={onSearch} className='search'>
            <input value={q} onChange={e=>setQ(e.target.value)} placeholder='Search products...' />
          </form>
        </div>
        <nav className='nav'>
          <Link to='/cart'>Cart <span className='cart-count'>{cart.reduce((s,p)=>s+p.qty,0)}</span></Link>
          {user ? (
            <>
              <Link to='/profile'>{user.name}</Link>
              <button className='btn' onClick={()=>{ setUser(null); localStorage.removeItem('user') }}>Logout</button>
            </>
          ) : (
            <Link to='/login' className='btn'>Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
