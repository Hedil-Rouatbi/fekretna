import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';
import { messageErreur } from '../utils/idees';

export default function Classement() {
  const secteurs = useSelector((state) => state.secteurs.liste);
  const [users, setUsers] = useState([]);
  const [idees, setIdeesLocales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchDonnees() {
      try {
        const resUsers = await api.get('/users/classement');
        const resIdees = await api.get('/idees');
        setUsers(resUsers.data);
        setIdeesLocales(resIdees.data);
      } catch (err) {
        setError(messageErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchDonnees();
  }, []);

  if (loading) return <p>Chargement du classement...</p>;
  if (error) return <p className="erreur" role="alert">{error}</p>;

  // combien d'idees chaque equipe a propose
  const parSecteur = secteurs.map((s) => ({
    nom: s.nom,
    total: idees.filter((idee) => idee.auteur?.secteur === s._id).length
  }));

  return (
    <>
      <h1>Classement</h1>
      <div className="moities">
        <section className="carte">
          <h2>Les employés</h2>
          <p className="gris">10 points pour une idée acceptée, puis 20 quand elle est réalisée.</p>
          <ol className="rangs">
            {users.map((u) => (
              <li key={u._id}>
                <span>{u.name} <span className="gris">{u.secteur?.nom}</span></span>
                <strong>{u.points} pts</strong>
              </li>
            ))}
          </ol>
        </section>
        <section className="carte">
          <h2>Idées par équipe</h2>
          {parSecteur.map((s) => (
            <div key={s.nom} className="barre-ligne">
              <div><span>{s.nom}</span><strong>{s.total}</strong></div>
              {/* la largeur est un pourcentage du total des idees */}
              <div className="barre">
                <div style={{ width: idees.length ? `${(s.total / idees.length) * 100}%` : 0 }} />
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
