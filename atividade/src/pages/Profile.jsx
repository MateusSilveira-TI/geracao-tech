import React from 'react';
import { useParams } from 'react-router-dom'; 

export default function UserProfile() {
  const { id } = useParams(); 

  return (
    <div>
      <h2>Perfil do Usuário</h2>
      <p>O ID do usuário acessado é: <strong>{id}</strong></p>
    </div>
  );
}