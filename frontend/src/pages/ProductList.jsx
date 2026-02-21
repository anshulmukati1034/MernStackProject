import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function ProductList(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ api.get('/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (
    <div>
      <h2 style={{textAlign:'center',marginBottom:'2rem'}}>Shop Products</h2>
      <div className="grid">
        {products.map(p=> (
          <div className="card" key={p._id} style={{padding:'1.5rem',position:'relative'}}>
            <img src={(p.images && p.images[0]) || p.image || 'https://via.placeholder.com/150'} alt={p.name} style={{width:'100%',height:140,objectFit:'cover',borderRadius:8,marginBottom:12}} />
            <h3 style={{margin:'0.5rem 0'}}>{p.name}</h3>
            <div style={{color:'#888',fontSize:'0.95rem',marginBottom:8}}>{p.description}</div>
            <div style={{fontWeight:600,fontSize:'1.1rem',color:'#ff9800',marginBottom:8}}>${p.price}</div>
            {p.vendor && <div style={{fontSize:'0.9rem',color:'#555',marginBottom:8}}>By <b>{p.vendor.name||'Vendor'}</b></div>}
            <Link to={`/products/${p._id}`} style={{display:'inline-block',marginTop:8,background:'#ff9800',color:'#fff',padding:'0.4rem 1.2rem',borderRadius:5,textDecoration:'none'}}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
