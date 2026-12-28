import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { setIdees, modifierIdee } from '../redux/ideesSlice';
import { showToast } from '../redux/uiSlice';
import { STATUTS, messageErreur } from '../utils/idees';

export default function AdminIdees() {
  const idees = useSelector((state) => state.idees.liste);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [choixId, setChoixId] = useState(null);
  const [justification, setJustification] = useState('');
  const [budget, setBudget] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    async function fetchIdees() {
      try {
        const res = await api.get('/idees');
        dispatch(setIdees(res.data));
      } catch (err) {
        setErreur(messageErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchIdees();
  }, [dispatch]);

  const choix = idees.find((idee) => idee._id === choixId);

  // on vide le formulaire quand on change d'idee
  const choisir = (id) => {
    setChoixId(id);
    setJustification('');
    setBudget('');
    setErreur('');
  };

  const changerStatut = async (statut) => {
    try {
      const res = await api.put(`/idees/${choix._id}/statut`, { statut });
      dispatch(modifierIdee(res.data));
      dispatch(showToast(`Nouveau statut : ${STATUTS[statut]}`));
    } catch (err) {
      setErreur(messageErreur(err));
    }
  };

  const decider = async (resultat) => {
    if (!justification.trim()) {
      setErreur('Écrivez une justification avant de décider.');
      return;
    }
    try {
      await api.post(`/idees/${choix._id}/decision`, {
        resultat,
        justification,
        budget: Number(budget)
      });
      dispatch(modifierIdee({ ...choix, statut: resultat }));
      dispatch(showToast(`Nouveau statut : ${STATUTS[resultat]}`));
      choisir(choix._id);
    } catch (err) {
      setErreur(messageErreur(err));
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <>
      <h1>Suivi des idées</h1>
      <p>Choisissez une idée, puis faites-la avancer.</p>

      <section className="carte panneau">
        {!choix && <p>Cliquez sur une idée du tableau pour la traiter.</p>}
        {choix && (
          <>
            <h2>{choix.titre}</h2>
            <p className="gris">
              {STATUTS[choix.statut]} · Pour {choix.secteurCible?.nom} · Par {choix.auteur?.name}
            </p>
            <p className="texte-long">{choix.description}</p>
          </>
        )}
        {choix?.statut === 'proposee' && (
          <button className="btn" onClick={() => changerStatut('en etude')}>Mettre en étude</button>
        )}
        {choix?.statut === 'acceptee' && (
          <button className="btn" onClick={() => changerStatut('realisee')}>Marquer comme réalisée</button>
        )}
        {choix?.statut === 'en etude' && (
          <div className="outils">
            <div className="grand">
              <label htmlFor="justification">Justification (obligatoire)</label>
              <input id="justification" value={justification} onChange={(e) => setJustification(e.target.value)} />
            </div>
            <div>
              <label htmlFor="budget">Budget (DT)</label>
              <input id="budget" type="number" min="0" value={budget} onChange={(e) => setBudget(e.target.value)} />
            </div>
            <button className="btn" onClick={() => decider('acceptee')}>Accepter</button>
            <button className="btn clair" onClick={() => decider('refusee')}>Refuser</button>
          </div>
        )}
        {erreur && <p className="erreur" role="alert">{erreur}</p>}
      </section>

      <div className="defile">
        <div className="kanban">
          {Object.keys(STATUTS).map((statut) => {
            const colonne = idees.filter((idee) => idee.statut === statut);
            return (
              <section key={statut} className="colonne">
                <h2><span>{STATUTS[statut]}</span><span>{colonne.length}</span></h2>
                {colonne.map((idee) => (
                  <button
                    key={idee._id}
                    className={idee._id === choixId ? 'fiche active' : 'fiche'}
                    aria-pressed={idee._id === choixId}
                    onClick={() => choisir(idee._id)}
                  >
                    <strong>{idee.titre}</strong>
                    <span>Votes : {idee.votants.length} · {idee.secteurCible?.nom}</span>
                  </button>
                ))}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
