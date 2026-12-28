import Idee from '../models/ideeModel.js';
import User from '../models/userModel.js';
import Commentaire from '../models/commentaireModel.js';
import Decision from '../models/decisionModel.js';
import gererErreur from '../utils/gererErreur.js';

// remplace les identifiants par les vraies donnees
const avecDetails = (requete) => {
  return requete
    .populate('auteur', 'name secteur')
    .populate('secteurCible', 'nom')
    .populate('votants', 'name secteur');
};

// dit si la personne connectee est l'auteur ou un admin
const aLeDroit = (idee, user) => {
  return idee.auteur.toString() === user._id.toString() || user.role === 'admin';
};

// toutes les idees avec la plus recente en premier
export const getAllIdees = async (req, res) => {
  try {
    const idees = await avecDetails(Idee.find().sort({ createdAt: -1 }));
    res.status(200).json(idees);
  } catch (err) {
    gererErreur(res, err);
  }
};

// une seule idee
export const getIdeeById = async (req, res) => {
  try {
    const idee = await avecDetails(Idee.findById(req.params.id));
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }
    res.status(200).json(idee);
  } catch (err) {
    gererErreur(res, err);
  }
};

// proposer une idee
export const createIdee = async (req, res) => {
  try {
    const { titre, description, secteurCible } = req.body;

    if (!titre || !description || !secteurCible) {
      return res.status(400).json({ message: 'Titre, description et secteur requis' });
    }

    // l'auteur vient du token et pas du formulaire
    const nouvelle = await Idee.create({
      titre,
      description,
      secteurCible,
      auteur: req.user._id
    });

    const idee = await avecDetails(Idee.findById(nouvelle._id));
    res.status(201).json(idee);
  } catch (err) {
    gererErreur(res, err);
  }
};

// modifier une idee
export const updateIdee = async (req, res) => {
  try {
    const idee = await Idee.findById(req.params.id);
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }
    if (!aLeDroit(idee, req.user)) {
      return res.status(403).json({ message: "Vous n'êtes pas l'auteur de cette idée" });
    }
    // apres le debut de l'etude l'auteur ne peut plus changer son idee
    if (idee.statut !== 'proposee' && req.user.role !== 'admin') {
      return res.status(400).json({ message: 'Cette idée est déjà en traitement' });
    }

    idee.titre = req.body.titre || idee.titre;
    idee.description = req.body.description || idee.description;
    idee.secteurCible = req.body.secteurCible || idee.secteurCible;
    await idee.save();

    const complete = await avecDetails(Idee.findById(idee._id));
    res.status(200).json(complete);
  } catch (err) {
    gererErreur(res, err);
  }
};

// supprimer une idee avec ses commentaires et sa decision
export const deleteIdee = async (req, res) => {
  try {
    const idee = await Idee.findById(req.params.id);
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }
    if (!aLeDroit(idee, req.user)) {
      return res.status(403).json({ message: "Vous n'êtes pas l'auteur de cette idée" });
    }
    if (idee.statut !== 'proposee' && req.user.role !== 'admin') {
      return res.status(400).json({ message: 'Cette idée est déjà en traitement' });
    }

    const commentaires = await Commentaire.find({ idee: idee._id });
    for (const commentaire of commentaires) {
      await Commentaire.findByIdAndDelete(commentaire._id);
    }

    const decision = await Decision.findOne({ idee: idee._id });
    if (decision) {
      await Decision.findByIdAndDelete(decision._id);
    }

    await Idee.findByIdAndDelete(idee._id);
    res.status(200).json({ message: 'Idée supprimée', id: idee._id });
  } catch (err) {
    gererErreur(res, err);
  }
};

// voter ou retirer son vote
export const voterIdee = async (req, res) => {
  try {
    const idee = await Idee.findById(req.params.id);
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }
    if (idee.statut !== 'proposee' && idee.statut !== 'en etude') {
      return res.status(400).json({ message: 'Le vote est fermé pour cette idée' });
    }

    const userId = req.user._id.toString();
    const dejaVote = idee.votants.find((v) => v.toString() === userId);

    // si le vote existe on le retire sinon on l'ajoute
    if (dejaVote) {
      idee.votants = idee.votants.filter((v) => v.toString() !== userId);
    } else {
      idee.votants.push(req.user._id);
    }
    await idee.save();

    const complete = await avecDetails(Idee.findById(idee._id));
    res.status(200).json(complete);
  } catch (err) {
    gererErreur(res, err);
  }
};

// l'admin fait avancer une idee
export const changerStatut = async (req, res) => {
  try {
    const { statut } = req.body;
    const idee = await Idee.findById(req.params.id);
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }

    // accepter ou refuser passe par une decision et pas par ici
    const versEtude = idee.statut === 'proposee' && statut === 'en etude';
    const versRealisee = idee.statut === 'acceptee' && statut === 'realisee';
    if (!versEtude && !versRealisee) {
      return res.status(400).json({ message: 'Ce changement de statut est impossible' });
    }

    idee.statut = statut;
    await idee.save();

    // l'auteur gagne 20 points quand son idee devient reelle
    if (versRealisee) {
      const auteur = await User.findById(idee.auteur);
      if (auteur) {
        auteur.points += 20;
        await auteur.save();
      }
    }

    const complete = await avecDetails(Idee.findById(idee._id));
    res.status(200).json(complete);
  } catch (err) {
    gererErreur(res, err);
  }
};
