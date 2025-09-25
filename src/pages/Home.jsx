import React from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import { useLocation } from 'react-router-dom';

function useQuery(){ return new URLSearchParams(useLocation().search); }

export default function Home(){
  const q = useQuery().get('q') || '';
  const filtered = products.filter(p => p.title.toLowerCase().includes(q.toLowerCase()) || p.description.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <h2>Products</h2>
      <div className='grid'>
        {filtered.map(p=> <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
