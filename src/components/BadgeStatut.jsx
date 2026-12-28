import React from 'react';
import { STATUTS } from '../utils/idees';

export default function BadgeStatut({ statut }) {
  // on remplace l'espace pour avoir un nom de classe css correct
  return <span className={`statut ${statut.replace(' ', '-')}`}>{STATUTS[statut]}</span>;
}
