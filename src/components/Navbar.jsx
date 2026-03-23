import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cartCount }) {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', background: '#333', color: '#fff' }}>
      <div className="logo">
        <h2>Gourmet Cafe</h2>
      </div>
      <div className="links">
        <Link to="/" style={{ color: '#fff', margin: '0 10px' }}>Asosiy</Link>
        <Link to="/menu" style={{ color: '#fff', margin: '0 10px' }}>Menyu</Link>
        <Link to="/cart" style={{ color: '#fff', margin: '0 10px' }}>
          Savatcha ({cartCount})
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
