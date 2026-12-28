import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { modifierIdee } from '../redux/ideesSlice';
import { showToast } from '../redux/uiSlice';
import { voteOuvert, messageErreur } from '../utils/idees';

// cette fonction sert a la page detail qui garde sa propre copie de l'idee
export default function BoutonVote({ idee, onVote }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [envoi, setEnvoi] = useState(false);

  const aVote = Boolean(idee.votants.find((v) => v._id === user._id));
  const ouvert = voteOuvert(idee);

  const handleVote = async () => {
    try {
      setEnvoi(true);
      const res = await api.put(`/idees/${idee._id}/vote`);
      dispatch(modifierIdee(res.data));
      if (onVote) onVote(res.data);
    } catch (err) {
      dispatch(showToast(messageErreur(err)));
    } finally {
      setEnvoi(false);
    }
  };

  let texte = 'Voter';
  if (aVote) texte = 'Voté';
  if (!ouvert) texte = 'Fermé';

  return (
    <button
      type="button"
      className={aVote ? 'vote actif' : 'vote'}
      onClick={handleVote}
      disabled={!ouvert || envoi}
      aria-pressed={aVote}
      aria-label={`${texte} : ${idee.titre}, votes ${idee.votants.length}`}
    >
      <svg aria-hidden="true" width="18" height="11" viewBox="0 0 18 11">
        <path d="M2 9l7-7 7 7" />
      </svg>
      <strong>{idee.votants.length}</strong>
      <span>{texte}</span>
    </button>
  );
}
