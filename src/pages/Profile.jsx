import React, { useEffect, useState } from 'react';

export default function Profile({ user }){
  const [stored, setStored] = useState(null);
  useEffect(()=>{
    try{ setStored(JSON.parse(localStorage.getItem('user'))); }catch{}
  },[]);

  if(!stored) return <div>Please log in first.</div>;
  return (
    <div>
      <h2>Profile</h2>
      <div className='card'>
        <div><strong>Name:</strong> {stored.name}</div>
        <div className='muted'>This is a mock profile - no backend attached.</div>
      </div>
    </div>
  );
}
