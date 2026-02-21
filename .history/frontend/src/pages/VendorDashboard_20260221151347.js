import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function VendorDashboard(){
  const [stats, setStats] = useState(null);
  useEffect(()=>{
    // demo: fetch vendor via API later; for now placeholder
    api.get('/vendors').catch(()=>{});
  },[]);
  return (<div>
    <h3>Vendor Dashboard</h3>
    <p>Use the API endpoints to build vendor product management UI.</p>
  </div>);
}
