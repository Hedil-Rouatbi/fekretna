import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// verifie que la personne est bien connectee
export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Accès refusé : aucun token fourni' });
  }

  try {
    // on enleve le mot bearer pour garder juste le token
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // on cherche l'utilisateur sans son mot de passe
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'Utilisateur introuvable' });
    }
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Votre session a expiré, reconnectez-vous' });
    }
    return res.status(401).json({ message: 'Token invalide' });
  }

  next();
};

// laisse passer seulement les admins
export const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Accès refusé : droits admin requis' });
  }
  next();
};
