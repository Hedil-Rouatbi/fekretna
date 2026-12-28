import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import { messageErreur } from '../utils/idees';

export default function AdminMembres() {
  const secteurs = useSelector((state) => state.secteurs.liste);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [membres, setMembres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMembres() {
      try {
        const res = await api.get('/users');
        setMembres(res.data);
      } catch (err) {
        setError(messageErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchMembres();
  }, []);

  // changement contient le role ou le secteur
  const modifier = async (id, changement) => {
    try {
      const res = await api.put(`/users/${id}`, changement);
      setMembres(membres.map((m) => (m._id === id ? res.data : m)));
      dispatch(showToast('Membre modifié'));
    } catch (err) {
      dispatch(showToast(messageErreur(err)));
    }
  };

  if (loading) return <p>Chargement des membres...</p>;
  if (error) return <p className="erreur" role="alert">{error}</p>;

  return (
    <>
      <h1>Membres</h1>
      <div className="carte defile">
        <table>
          <thead>
            <tr><th>Nom</th><th>Email</th><th>Secteur</th><th>Rôle</th><th>Points</th></tr>
          </thead>
          <tbody>
            {membres.map((m) => (
              <tr key={m._id}>
                <td><strong>{m.name}</strong></td>
                <td>{m.email}</td>
                <td>
                  <select
                    aria-label={`Secteur de ${m.name}`}
                    value={m.secteur?._id}
                    onChange={(e) => modifier(m._id, { secteur: e.target.value })}
                  >
                    {secteurs.map((s) => <option key={s._id} value={s._id}>{s.nom}</option>)}
                  </select>
                </td>
                <td>
                  <select
                    aria-label={`Rôle de ${m.name}`}
                    value={m.role}
                    disabled={m._id === user._id}
                    onChange={(e) => modifier(m._id, { role: e.target.value })}
                  >
                    <option value="user">Membre</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td>{m.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
