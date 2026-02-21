import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { setAuth } from '../services/api';

export default function ProductForm(){
  const { id } = useParams();
  const edit = !!id;
  const [form, setForm] = useState({ name:'', description:'', price:0, stock:0, category:'' });
  const nav = useNavigate();
  useEffect(()=>{
    const token = localStorage.getItem('token');
    setAuth(token);
    if(edit){ api.get(`/products/${id}`).then(r=>setForm(r.data)).catch(()=>{}); }
  },[id,edit]);
  const submit = async (e)=>{
    e.preventDefault();
    try{
      if(edit) await api.put(`/products/${id}`, form);
      else await api.post('/products', form);
      nav('/vendor/products');
    }catch(err){ alert('Save failed: ' + (err?.response?.data?.message || err.message)); }
  };
  return (<div>
    <h3>{edit ? 'Edit' : 'Create'} Product</h3>
    <form onSubmit={submit}>
      <div><label>Name</label><input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /></div>
      <div><label>Description</label><textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /></div>
      <div><label>Price</label><input type="number" value={form.price} onChange={e=>setForm({...form, price:Number(e.target.value)})} /></div>
      <div><label>Stock</label><input type="number" value={form.stock} onChange={e=>setForm({...form, stock:Number(e.target.value)})} /></div>
      <div><label>Category</label><input value={form.category} onChange={e=>setForm({...form, category:e.target.value})} /></div>
      <button type="submit">Save</button>
    </form>
  </div>);
}
