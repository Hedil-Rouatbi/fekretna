import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import Secteur from '../models/secteurModel.js';
import gererErreur from '../utils/gererErreur.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1d' });
};

// les infos envoyees au front sans le mot de passe
const infosUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  secteur: user.secteur,
  poste: user.poste,
  bio: user.bio,
  points: user.points
});

// inscription
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, secteur } = req.body;

    if (!name || !email || !password || !secteur) {
      return res.status(400).json({ message: 'Nom, email, mot de passe et secteur requis' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Le mot de passe doit avoir au moins 6 caractères' });
    }

    const secteurExiste = await Secteur.findById(secteur);
    if (!secteurExiste) {
      return res.status(404).json({ message: 'Secteur introuvable' });
    }

    const userExiste = await User.findOne({ email });
    if (userExiste) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // le role est toujours user pour que personne ne devienne admin tout seul
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      secteur,
      role: 'user'
    });

    res.status(201).json({ token: generateToken(user._id), user: infosUser(user) });
  } catch (err) {
    gererErreur(res, err);
  }
};

// connexion
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe requis' });
    }

    // le meme message dans les deux cas pour ne pas dire si l'email existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Identifiants invalides' });
    }

    res.status(200).json({ token: generateToken(user._id), user: infosUser(user) });
  } catch (err) {
    gererErreur(res, err);
  }
};

// lire son profil
export const getProfil = (req, res) => {
  res.status(200).json(infosUser(req.user));
};

// modifier son profil
export const updateProfil = async (req, res) => {
  try {
    const { name, poste, bio } = req.body;

    req.user.name = name || req.user.name;
    req.user.poste = poste;
    req.user.bio = bio;

    const user = await req.user.save();
    res.status(200).json(infosUser(user));
  } catch (err) {
    gererErreur(res, err);
  }
};
