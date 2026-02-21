import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
export default function Cart(){
  const [items, setItems] = useState(JSON.parse(localStorage.getItem('cart')||'[]'));
  const nav = useNavigate();
  const remove = (i)=>{ items.splice(i,1); setItems([...items]); localStorage.setItem('cart', JSON.stringify(items)); };
  const checkout = ()=> nav('/checkout');
  const total = items.reduce((s,it)=>s + it.price*it.qty,0);
  return (<div>
    <h3>Cart</h3>
    {items.length===0 ? <p>Your cart is empty. <Link to="/products">Browse</Link></p> : (
      <div>
        {items.map((it,idx)=> (
          <div key={idx} className="cart-item">
            <div>{it.name} x {it.qty}</div>
            <div>${it.price * it.qty}</div>
            <button onClick={()=>remove(idx)}>Remove</button>
          </div>
        ))}
        <h4>Total: ${total}</h4>
        <button onClick={checkout}>Checkout</button>
      </div>
    )}
  </div>);
}
