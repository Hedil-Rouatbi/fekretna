import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { majUser } from '../redux/authSlice';
import { showToast } from '../redux/uiSlice';
import { messageErreur } from '../utils/idees';
import NomSecteur from '../components/NomSecteur';

export default function Profil() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [name, setName] = useState(user.name);
  const [poste, setPoste] = useState(user.poste);
  const [bio, setBio] = useState(user.bio);
  const [erreur, setErreur] = useState('');

  // les points ont peut etre change depuis la connexion
  useEffect(() => {
    async function fetchProfil() {
      try {
        const res = await api.get('/auth/profil');
        dispatch(majUser(res.data));
      } catch (err) {
        setErreur(messageErreur(err));
      }
    }
    fetchProfil();
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErreur('');
      const res = await api.put('/auth/profil', { name, poste, bio });
      dispatch(majUser(res.data));
      dispatch(showToast('Profil enregistré'));
    } catch (err) {
      setErreur(messageErreur(err));
    }
  };

  return (
    <>
      <h1>Mon profil</h1>
      <div className="deux-colonnes">
        <form className="carte" onSubmit={handleSubmit}>
          <label htmlFor="name">Nom complet</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="poste">Poste</label>
          <input id="poste" value={poste} onChange={(e) => setPoste(e.target.value)} />
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" rows={4} maxLength={200} value={bio} onChange={(e) => setBio(e.target.value)} />
          {erreur && <p className="erreur" role="alert">{erreur}</p>}
          <button className="btn">Enregistrer</button>
        </form>
        <aside className="bandeau">
          <p className="points">{user.points}</p>
          <p>points gagnés</p>
          <p><strong><NomSecteur id={user.secteur} /></strong></p>
          <p>{user.email}</p>
          <p>Pour changer de secteur, demandez à un admin.</p>
        </aside>
      </div>
    </>
  );
}
