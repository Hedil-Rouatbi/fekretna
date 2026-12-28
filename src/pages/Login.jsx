import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import { messageErreur } from '../utils/idees';
import Illustration from '../components/Illustration';

export default function Login() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      setEnvoi(true);
      const res = await api.post('/auth/login', { email, password });
      dispatch(loginSuccess(res.data));
    } catch (err) {
      setErreur(messageErreur(err));
      setEnvoi(false);
    }
  };

  // des que la personne est connectee on va a l'accueil
  if (user) return <Navigate to="/" replace />;

  return (
    <div className="auth">
      <Illustration />
      <main className="auth-form">
        <form onSubmit={handleSubmit}>
          <h1>Connexion</h1>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {erreur && <p className="erreur" role="alert">{erreur}</p>}
          <button className="btn large" disabled={envoi}>
            {envoi ? 'Connexion...' : 'Se connecter'}
          </button>
          <p>Pas encore de compte ? <Link to="/register">Inscription</Link></p>
        </form>
      </main>
    </div>
  );
}
