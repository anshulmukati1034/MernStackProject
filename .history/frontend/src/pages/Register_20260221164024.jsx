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
      return (
        <form className="auth-form" onSubmit={submit}>
          <h2 style={{textAlign:'center',marginBottom:'1.5rem'}}>Register</h2>
          <label>Name</label>
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required />
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email" required />
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Create a password" required />
          <label>Role</label>
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option value="buyer">Buyer</option>
            <option value="vendor">Vendor</option>
          </select>
          {role==='vendor' && (
            <>
              <label>Vendor Name</label>
              <input value={vendorName} onChange={e=>setVendorName(e.target.value)} placeholder="Shop name" required />
            </>
          )}
          <button type="submit" style={{width:'100%',marginTop:'1rem'}}>Register</button>
        </form>
      );
          </div>
        )}
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
