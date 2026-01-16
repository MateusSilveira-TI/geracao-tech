import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
     
      <header style={{ padding: '20px', backgroundColor: '#eee', display: 'flex', gap: '15px' }}>
        <nav>
          <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
          <Link to="/about" style={{ marginRight: '10px' }}>Sobre</Link>
          <Link to="/contact" style={{ marginRight: '10px' }}>Contato</Link>
          <Link to="/user/99">Perfil Exemplo</Link>
        </nav>
      </header>

    
      <main style={{ padding: '20px' }}>
        <Outlet /> 
      </main>

      <footer style={{ padding: '20px', backgroundColor: '#333', color: '#fff', marginTop: '10px', position: 'fixed', bottom: '0',width: '96%' }}>
        <p style={{textAlign: 'center'}}>Rodapé do Site - 2024</p>
      </footer>
    </div>
  );
}