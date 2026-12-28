import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="carte">
      <h1>Page introuvable</h1>
      <p>Cette adresse n'existe pas.</p>
      <button className="btn" onClick={() => navigate(-1)}>Revenir en arrière</button>
    </div>
  );
}
