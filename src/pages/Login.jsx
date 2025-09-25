import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ setUser }){
  const [name, setName] = useState('');
  const navigate = useNavigate();

  function onSubmit(e){
    e.preventDefault();
    const u = { name };
    setUser(u);
    localStorage.setItem('user', JSON.stringify(u));
    navigate('/profile');
  }

  return (
    <div style={{maxWidth:420}}>
      <h2>Login / Create account (mock)</h2>
      <form onSubmit={onSubmit} style={{display:'grid',gap:8}}>
        <input placeholder='Your name' value={name} onChange={e=>setName(e.target.value)} required />
        <button className='btn'>Continue</button>
      </form>
    </div>
  );
}
