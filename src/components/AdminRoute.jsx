import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// un membre simple retourne a l'accueil
export default function AdminRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  if (user?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}
