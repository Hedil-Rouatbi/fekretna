// la meme reponse d'erreur pour tous les controleurs
export default function gererErreur(res, err) {
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant invalide' });
  }
  if (err.name === 'ValidationError') {
    // on garde seulement le premier message pour rester clair
    const erreurs = Object.values(err.errors);
    return res.status(400).json({ message: erreurs[0].message });
  }
  // 11000 veut dire que la valeur existe deja dans la base
  if (err.code === 11000) {
    return res.status(409).json({ message: 'Cette valeur existe déjà' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Erreur du serveur' });
}
