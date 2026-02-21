import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function ProductList(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ api.get('/products').then(r=>setProducts(r.data)).catch(()=>{}); },[]);
  return (<div>
    <h3>Products</h3>
    <div className="grid">
      {products.map(p=> (
        <div className="card" key={p._id}>
          <h4>{p.name}</h4>
          <p>{p.description}</p>
          <p>${p.price}</p>
          <Link to={`/products/${p._id}`}>View</Link>
        </div>
      ))}
    </div>
  </div>);
}
