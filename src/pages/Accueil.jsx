import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { setIdees } from '../redux/ideesSlice';
import { STATUTS, messageErreur } from '../utils/idees';
import CarteIdee from '../components/CarteIdee';

export default function Accueil() {
  const idees = useSelector((state) => state.idees.liste);
  const secteurs = useSelector((state) => state.secteurs.liste);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [recherche, setRecherche] = useState('');
  const [secteurActif, setSecteurActif] = useState('Tous');
  const [statut, setStatut] = useState('Tous');
  const [tri, setTri] = useState('votes');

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

  // on garde seulement les idees qui passent tous les filtres
  const resultat = idees.filter((idee) => {
    const bonSecteur = secteurActif === 'Tous' || idee.secteurCible?._id === secteurActif;
    const bonStatut = statut === 'Tous' || idee.statut === statut;
    const bonTitre = idee.titre.toLowerCase().includes(recherche.toLowerCase());
    return bonSecteur && bonStatut && bonTitre;
  });

  // le serveur donne deja les plus recentes en premier
  if (tri === 'votes') {
    resultat.sort((a, b) => b.votants.length - a.votants.length);
  }

  return (
    <>
      <div className="entete">
        <div>
          <h1>Quelle idée soutenez-vous ?</h1>
          <p>Votez pour les propositions de toutes les équipes.</p>
        </div>
        <Link to="/nouvelle" className="btn">Proposer une idée</Link>
      </div>

      <div className="outils">
        <div className="grand">
          <label htmlFor="recherche">Rechercher</label>
          <input
            id="recherche"
            type="search"
            placeholder="Un mot du titre"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="statut">Statut</label>
          <select id="statut" value={statut} onChange={(e) => setStatut(e.target.value)}>
            <option value="Tous">Tous</option>
            {Object.keys(STATUTS).map((cle) => (
              <option key={cle} value={cle}>{STATUTS[cle]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tri">Trier par</label>
          <select id="tri" value={tri} onChange={(e) => setTri(e.target.value)}>
            <option value="votes">Plus de votes</option>
            <option value="date">Plus récentes</option>
          </select>
        </div>
      </div>

      <div className="choix">
        <button
          className={secteurActif === 'Tous' ? 'filtre actif' : 'filtre'}
          aria-pressed={secteurActif === 'Tous'}
          onClick={() => setSecteurActif('Tous')}
        >
          Tous
        </button>
        {secteurs.map((s) => (
          <button
            key={s._id}
            className={secteurActif === s._id ? 'filtre actif' : 'filtre'}
            aria-pressed={secteurActif === s._id}
            onClick={() => setSecteurActif(s._id)}
          >
            {s.nom}
          </button>
        ))}
      </div>

      {loading && <p>Chargement des idées...</p>}
      {error && <p className="erreur" role="alert">{error}</p>}
      {!loading && !error && (
        <div className="liste">
          {resultat.map((idee) => <CarteIdee key={idee._id} idee={idee} />)}
          {resultat.length === 0 && (
            <p className="carte">Aucune idée ici pour le moment. Proposez la première.</p>
          )}
        </div>
      )}
    </>
  );
}
