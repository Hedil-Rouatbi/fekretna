import Commentaire from '../models/commentaireModel.js';
import Idee from '../models/ideeModel.js';
import gererErreur from '../utils/gererErreur.js';

// les commentaires d'une idee
export const getCommentaires = async (req, res) => {
  try {
    const commentaires = await Commentaire.find({ idee: req.params.id }).populate(
      'auteur',
      'name secteur'
    );
    res.status(200).json(commentaires);
  } catch (err) {
    gererErreur(res, err);
  }
};

export const createCommentaire = async (req, res) => {
  try {
    const idee = await Idee.findById(req.params.id);
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }

    const commentaire = await Commentaire.create({
      texte: req.body.texte,
      idee: idee._id,
      auteur: req.user._id
    });
    await commentaire.populate('auteur', 'name secteur');
    res.status(201).json(commentaire);
  } catch (err) {
    gererErreur(res, err);
  }
};

export const deleteCommentaire = async (req, res) => {
  try {
    const commentaire = await Commentaire.findById(req.params.id);
    if (!commentaire) {
      return res.status(404).json({ message: 'Commentaire introuvable' });
    }

    const estAuteur = commentaire.auteur.toString() === req.user._id.toString();
    if (!estAuteur && req.user.role !== 'admin') {
      return res.status(403).json({ message: "Vous n'êtes pas l'auteur de ce commentaire" });
    }

    await Commentaire.findByIdAndDelete(commentaire._id);
    res.status(200).json({ message: 'Commentaire supprimé', id: commentaire._id });
  } catch (err) {
    gererErreur(res, err);
  }
};
