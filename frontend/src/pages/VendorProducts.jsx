import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { setAuth } from '../services/api';

export default function VendorProducts(){
  const [products, setProducts] = useState([]);
  const nav = useNavigate();
  useEffect(()=>{
    const token = localStorage.getItem('token');
    setAuth(token);
    api.get('/vendors/me/products').then(r=>setProducts(r.data)).catch(err=>{
      console.error(err);
      setProducts([]);
    });
  },[]);
  const remove = async (id)=>{
    if(!confirm('Delete product?')) return;
    try{ await api.delete(`/products/${id}`); setProducts(products.filter(p=>p._id!==id)); }
    catch(err){ alert('Delete failed'); }
  };
  return (<div>
    <h3>Your Products</h3>
    <div><Link to="/vendor/products/new">Create product</Link></div>
    <div className="grid">
      {products.map(p=> (
        <div className="card" key={p._id}>
          <h4>{p.name}</h4>
          <p>${p.price}</p>
          <div>Stock: {p.stock}</div>
          <div>
            <Link to={`/vendor/products/${p._id}/edit`}>Edit</Link>
            <button onClick={()=>remove(p._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  </div>);
}
