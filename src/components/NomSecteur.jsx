import React from 'react';
import { useSelector } from 'react-redux';

// donne le nom d'un secteur a partir de son identifiant
export default function NomSecteur({ id }) {
  const secteurs = useSelector((state) => state.secteurs.liste);
  const secteur = secteurs.find((s) => s._id === id);
  return <>{secteur ? secteur.nom : ''}</>;
}
