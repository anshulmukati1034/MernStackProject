import React, { useEffect, useState } from 'react';
import api, { setAuth } from '../services/api';

export default function VendorDashboard(){
  const [stats, setStats] = useState(null);
  useEffect(()=>{
    const token = localStorage.getItem('token');
    setAuth(token);
    api.get('/vendors/me/analytics').then(r=>setStats(r.data)).catch(()=>{});
  },[]);
  return (<div>
    <h3>Vendor Dashboard</h3>
    {stats ? (
      <div>
        <div>Total Sales: {stats.totalSales}</div>
        <div>Total Revenue: ${stats.totalRevenue}</div>
        <h4>Product Stats</h4>
        <ul>
          {stats.productStats.map((p,i)=>(
            <li key={i}>{p.name}: Sales {p.sales}, Stock {p.stock}, Revenue ${p.revenue}</li>
          ))}
        </ul>
      </div>
    ) : <div>Loading analytics...</div>}
    <div><a href="/vendor/products">Manage Products</a></div>
  </div>);
}
