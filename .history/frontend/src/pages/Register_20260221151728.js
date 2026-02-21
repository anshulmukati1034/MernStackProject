import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { setAuth } from '../services/api';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [vendorName, setVendorName] = useState('');
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post('/auth/register', { name, email, password, role, vendorName });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setAuth(token);
      nav('/');
    }catch(err){
      alert(err?.response?.data?.message || 'Register failed');
    }
  };
  return (
    <div>
      <h3>Register</h3>
      <form onSubmit={submit}>
        <div>
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} />
        </div>
        <div>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div>
          <label>Role</label>
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option value="buyer">Buyer</option>
            <option value="vendor">Vendor</option>
          </select>
        </div>
        {role === 'vendor' && (
          <div>
            <label>Vendor name</label>
            <input value={vendorName} onChange={e=>setVendorName(e.target.value)} />
          </div>
        )}
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
