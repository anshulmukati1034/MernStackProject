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
  return (<div>
    <h3>{p.name}</h3>
    <p>{p.description}</p>
    <p>${p.price}</p>
    <label>Qty: <input type="number" value={qty} onChange={e=>setQty(Number(e.target.value))} min={1} max={p.stock} /></label>
    <button onClick={addToCart}>Add to cart</button>
  </div>);
}
