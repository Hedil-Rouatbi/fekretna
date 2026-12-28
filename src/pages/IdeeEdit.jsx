import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { modifierIdee } from '../redux/ideesSlice';
import { showToast } from '../redux/uiSlice';
import { messageErreur } from '../utils/idees';
import IdeeForm from '../components/IdeeForm';

export default function IdeeEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [idee, setIdee] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchIdee() {
      try {
        const res = await api.get(`/idees/${id}`);
        setIdee(res.data);
      } catch (err) {
        setError(messageErreur(err));
      }
    }
    fetchIdee();
  }, [id]);

  const handleUpdate = async (donnees) => {
    try {
      const res = await api.put(`/idees/${id}`, donnees);
      dispatch(modifierIdee(res.data));
      dispatch(showToast('Idée modifiée'));
      navigate(`/idees/${id}`);
    } catch (err) {
      return messageErreur(err);
    }
  };

  if (error) return <p className="erreur" role="alert">{error}</p>;
  if (!idee) return <p>Chargement...</p>;

  return (
    <>
      <h1>Modifier l'idée</h1>
      <IdeeForm idee={idee} onEnvoyer={handleUpdate} texteBouton="Enregistrer" />
    </>
  );
}
