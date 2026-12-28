import User from '../models/userModel.js';
import gererErreur from '../utils/gererErreur.js';

// liste complete pour l'admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').populate('secteur', 'nom');
    res.status(200).json(users);
  } catch (err) {
    gererErreur(res, err);
  }
};

// classement des employes par points
export const getClassement = async (req, res) => {
  try {
    const users = await User.find()
      .select('name points secteur')
      .populate('secteur', 'nom')
      .sort({ points: -1 });
    res.status(200).json(users);
  } catch (err) {
    gererErreur(res, err);
  }
};

// l'admin change le role ou le secteur d'un employe
export const updateUser = async (req, res) => {
  try {
    const { role, secteur } = req.body;
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }
    // un admin ne peut pas perdre son propre role par erreur
    if (role && user._id.toString() === req.user._id.toString() && role !== 'admin') {
      return res.status(400).json({ message: 'Vous ne pouvez pas retirer votre propre rôle' });
    }

    user.role = role || user.role;
    user.secteur = secteur || user.secteur;

    await user.save();
    await user.populate('secteur', 'nom');
    res.status(200).json(user);
  } catch (err) {
    gererErreur(res, err);
  }
};
