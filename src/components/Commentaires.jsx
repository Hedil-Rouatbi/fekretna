import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { showToast } from '../redux/uiSlice';
import { messageErreur } from '../utils/idees';
import NomSecteur from './NomSecteur';

export default function Commentaires({ ideeId }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [commentaires, setCommentaires] = useState([]);
  const [texte, setTexte] = useState('');

  useEffect(() => {
    async function fetchCommentaires() {
      try {
        const res = await api.get(`/idees/${ideeId}/commentaires`);
        setCommentaires(res.data);
      } catch (err) {
        dispatch(showToast(messageErreur(err)));
      }
    }
    fetchCommentaires();
  }, [ideeId, dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!texte.trim()) return;
    try {
      const res = await api.post(`/idees/${ideeId}/commentaires`, { texte });
      setCommentaires([...commentaires, res.data]);
      setTexte('');
    } catch (err) {
      dispatch(showToast(messageErreur(err)));
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/commentaires/${id}`);
      setCommentaires(commentaires.filter((c) => c._id !== id));
    } catch (err) {
      dispatch(showToast(messageErreur(err)));
    }
  };

  return (
    <section className="carte">
      <h2>Commentaires ({commentaires.length})</h2>
      {commentaires.map((c) => (
        <div key={c._id} className="commentaire">
          <div>
            <strong>{c.auteur?.name}</strong>{' '}
            <span className="gris"><NomSecteur id={c.auteur?.secteur} /></span>
            <p className="texte-long">{c.texte}</p>
          </div>
          {(c.auteur?._id === user._id || user.role === 'admin') && (
            <button className="lien" onClick={() => handleDelete(c._id)}>Supprimer</button>
          )}
        </div>
      ))}
      <form onSubmit={handleSubmit}>
        <label htmlFor="commentaire">Votre commentaire</label>
        <textarea
          id="commentaire"
          rows={3}
          maxLength={500}
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        <button className="btn">Commenter</button>
      </form>
    </section>
  );
}
