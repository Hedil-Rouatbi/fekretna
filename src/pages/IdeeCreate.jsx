import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { ajouterIdee } from '../redux/ideesSlice';
import { showToast } from '../redux/uiSlice';
import { messageErreur } from '../utils/idees';
import IdeeForm from '../components/IdeeForm';

export default function IdeeCreate() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleCreate = async (donnees) => {
    try {
      const res = await api.post('/idees', donnees);
      dispatch(ajouterIdee(res.data));
      dispatch(showToast('Votre idée est publiée'));
      navigate(`/idees/${res.data._id}`);
    } catch (err) {
      return messageErreur(err);
    }
  };

  return (
    <>
      <h1>Proposer une idée</h1>
      <IdeeForm onEnvoyer={handleCreate} texteBouton="Publier mon idée" />
    </>
  );
}
