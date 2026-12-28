import React from 'react';
import { Link } from 'react-router-dom';
import BadgeStatut from './BadgeStatut';
import BoutonVote from './BoutonVote';
import NomSecteur from './NomSecteur';
import { estFederatrice } from '../utils/idees';

export default function CarteIdee({ idee }) {
  return (
    <article className="carte carte-idee">
      <BoutonVote idee={idee} />
      <div className="carte-texte">
        <div className="infos">
          <BadgeStatut statut={idee.statut} />
          <span>Pour {idee.secteurCible?.nom}</span>
          {estFederatrice(idee) && <span className="federatrice">Idée fédératrice</span>}
        </div>
        <h3><Link to={`/idees/${idee._id}`}>{idee.titre}</Link></h3>
        <p className="gris">
          {idee.auteur?.name} · <NomSecteur id={idee.auteur?.secteur} />
        </p>
      </div>
    </article>
  );
}
