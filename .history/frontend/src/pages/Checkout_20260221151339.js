import React from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuth } from '../services/api';

export default function Checkout(){
  const nav = useNavigate();
  const items = JSON.parse(localStorage.getItem('cart')||'[]');
  const payload = { items: items.map(i=>({ product: i.product, qty: i.qty })) };
  const doCheckout = async ()=>{
    try{
      // token usage: expects user to be logged in; here it's a demo
      const token = localStorage.getItem('token');
      setAuth(token);
      const res = await api.post('/orders', payload);
      localStorage.removeItem('cart');
      alert('Order placed: ' + res.data._id);
      nav('/');
    }catch(err){
      console.error(err);
      alert('Checkout failed: ' + (err?.response?.data?.message || err.message));
    }
  };
  const total = items.reduce((s,it)=>s + it.price*it.qty,0);
  return (<div>
    <h3>Checkout</h3>
    <div>Total: ${total}</div>
    <button onClick={doCheckout}>Place order (requires login)</button>
  </div>);
}
