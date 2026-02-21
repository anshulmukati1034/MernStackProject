import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuth } from '../services/api';

export default function Login(){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post('/auth/login', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setAuth(token);
      nav('/');
    }catch(err){
      alert(err?.response?.data?.message || 'Login failed');
    }
  };
  return (
    <form className="auth-form" onSubmit={submit}>
      <h2 style={{textAlign:'center',marginBottom:'1.5rem'}}>Login</h2>
      <label>Email</label>
      <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email" required />
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" required />
      <button type="submit" style={{width:'100%',marginTop:'1rem'}}>Login</button>
    </form>
  );
}
