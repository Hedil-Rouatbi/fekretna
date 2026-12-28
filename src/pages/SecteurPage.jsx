import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { setIdees } from '../redux/ideesSlice';
import { messageErreur } from '../utils/idees';
import CarteIdee from '../components/CarteIdee';

export default function SecteurPage() {
  const { id } = useParams();
  const idees = useSelector((state) => state.idees.liste);
  const secteurs = useSelector((state) => state.secteurs.liste);
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchIdees() {
      try {
        const res = await api.get('/idees');
        dispatch(setIdees(res.data));
      } catch (err) {
        setError(messageErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchIdees();
  }, [dispatch]);

  const secteur = secteurs.find((s) => s._id === id);
  // les idees que les autres donnent a ce secteur et celles de son equipe
  const recues = idees.filter((idee) => idee.secteurCible?._id === id);
  const proposees = idees.filter((idee) => idee.auteur?.secteur === id);

  if (loading) return <p>Chargement du secteur...</p>;
  if (error) return <p className="erreur" role="alert">{error}</p>;
  if (!secteur) return <p>Secteur introuvable.</p>;

  return (
    <>
      <div className="bandeau">
        <p>{user.secteur === id ? 'Votre secteur' : 'Secteur'}</p>
        <h1>{secteur.nom}</h1>
        <p>{secteur.description}</p>
      </div>

      <nav className="choix" aria-label="Autres secteurs">
        {secteurs.map((s) => (
          <Link key={s._id} to={`/secteurs/${s._id}`} className={s._id === id ? 'filtre actif' : 'filtre'}>
            {s.nom}
          </Link>
        ))}
      </nav>

      <div className="moities">
        <section>
          <h2>Idées reçues ({recues.length})</h2>
          <div className="liste">
            {recues.map((idee) => <CarteIdee key={idee._id} idee={idee} />)}
            {recues.length === 0 && <p className="carte">Personne n'a encore proposé d'idée pour ce secteur.</p>}
          </div>
        </section>
        <section>
          <h2>Proposées par l'équipe ({proposees.length})</h2>
          <div className="liste">
            {proposees.map((idee) => <CarteIdee key={idee._id} idee={idee} />)}
            {proposees.length === 0 && <p className="carte">Cette équipe n'a pas encore proposé d'idée.</p>}
          </div>
        </section>
      </div>
    </>
  );
}
