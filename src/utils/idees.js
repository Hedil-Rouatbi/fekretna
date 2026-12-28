// les textes affiches pour chaque statut
export const STATUTS = {
  proposee: 'Proposée',
  'en etude': 'En étude',
  acceptee: 'Acceptée',
  realisee: 'Réalisée',
  refusee: 'Refusée'
};

// une idee est federatrice si 3 secteurs differents ont vote
export function estFederatrice(idee) {
  const secteurs = [];
  idee.votants.forEach((votant) => {
    if (!secteurs.includes(votant.secteur)) {
      secteurs.push(votant.secteur);
    }
  });
  return secteurs.length >= 3;
}

// on peut voter seulement avant la decision
export function voteOuvert(idee) {
  return idee.statut === 'proposee' || idee.statut === 'en etude';
}

export function messageErreur(err) {
  return err.response?.data?.message || 'Impossible de contacter le serveur.';
}
