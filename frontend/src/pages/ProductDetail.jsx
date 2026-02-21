import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ProductDetail(){
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [qty, setQty] = useState(1);
  const nav = useNavigate();
  useEffect(()=>{ api.get(`/products/${id}`).then(r=>setP(r.data)).catch(()=>{}); },[id]);
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    cart.push({ product: p._id, name: p.name, price: p.price, qty });
    localStorage.setItem('cart', JSON.stringify(cart));
    nav('/cart');
  };
  if(!p) return <div>Loading...</div>;
  return (
    <div style={{maxWidth:500,margin:'2rem auto',background:'#fff',borderRadius:10,boxShadow:'0 2px 12px #0001',padding:'2rem'}}>
      <img src={(p.images && p.images[0]) || p.image || 'https://via.placeholder.com/150'} alt={p.name} style={{width:'100%',height:220,objectFit:'cover',borderRadius:8,marginBottom:18}} />
      <h2 style={{margin:'0.5rem 0'}}>{p.name}</h2>
      <div style={{color:'#888',fontSize:'1rem',marginBottom:10}}>{p.description}</div>
      <div style={{fontWeight:600,fontSize:'1.2rem',color:'#ff9800',marginBottom:10}}>${p.price}</div>
      {p.vendor && <div style={{fontSize:'0.95rem',color:'#555',marginBottom:10}}>By <b>{p.vendor.name||'Vendor'}</b></div>}
      <label style={{display:'block',margin:'1rem 0 0.5rem'}}>Qty:
        <input type="number" value={qty} onChange={e=>setQty(Number(e.target.value))} min={1} max={p.stock} style={{marginLeft:8,width:60}} />
      </label>
      <button onClick={addToCart} style={{width:'100%',marginTop:'1rem'}}>Add to cart</button>
    </div>
  );
}
