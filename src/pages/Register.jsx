import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import { setSecteurs } from '../redux/secteursSlice';
import { messageErreur } from '../utils/idees';
import Illustration from '../components/Illustration';

export default function Register() {
  const user = useSelector((state) => state.auth.user);
  const secteurs = useSelector((state) => state.secteurs.liste);
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secteur, setSecteur] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    async function fetchSecteurs() {
      try {
        const res = await api.get('/secteurs');
        dispatch(setSecteurs(res.data));
      } catch (err) {
        setErreur(messageErreur(err));
      }
    }
    fetchSecteurs();
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!secteur) {
      setErreur('Choisissez votre secteur.');
      return;
    }
    try {
      setErreur('');
      setEnvoi(true);
      const res = await api.post('/auth/register', { name, email, password, secteur });
      dispatch(loginSuccess(res.data));
    } catch (err) {
      setErreur(messageErreur(err));
      setEnvoi(false);
    }
  };

  if (user) return <Navigate to="/" replace />;

  return (
    <div className="auth">
      <Illustration />
      <main className="auth-form">
        <form onSubmit={handleSubmit}>
          <h1>Inscription</h1>
          <label htmlFor="name">Nom complet</label>
          <input
            id="name"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="password">Mot de passe (6 caractères minimum)</label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <fieldset>
            <legend>Votre secteur</legend>
            <div className="secteurs-choix">
              {secteurs.map((s) => (
                <button
                  key={s._id}
                  type="button"
                  className={secteur === s._id ? 'secteur-choix actif' : 'secteur-choix'}
                  aria-pressed={secteur === s._id}
                  onClick={() => {
                    setSecteur(s._id);
                    setErreur('');
                  }}
                >
                  <strong>{s.nom}</strong>
                  <span>{s.description}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {erreur && <p className="erreur" role="alert">{erreur}</p>}
          <button className="btn large" disabled={envoi}>
            {envoi ? 'Création...' : 'Créer mon compte'}
          </button>
          <p>Déjà inscrit ? <Link to="/login">Connexion</Link></p>
        </form>
      </main>
    </div>
  );
}
