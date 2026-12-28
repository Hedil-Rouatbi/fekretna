import Decision from '../models/decisionModel.js';
import Idee from '../models/ideeModel.js';
import User from '../models/userModel.js';
import gererErreur from '../utils/gererErreur.js';

// renvoie null si la direction n'a pas encore repondu
export const getDecision = async (req, res) => {
  try {
    const decision = await Decision.findOne({ idee: req.params.id }).populate('admin', 'name');
    res.status(200).json(decision);
  } catch (err) {
    gererErreur(res, err);
  }
};

// accepter ou refuser une idee
export const createDecision = async (req, res) => {
  try {
    const { resultat, justification, budget } = req.body;

    const idee = await Idee.findById(req.params.id);
    if (!idee) {
      return res.status(404).json({ message: 'Idée introuvable' });
    }
    if (idee.statut !== 'en etude') {
      return res.status(400).json({ message: "L'idée doit être en étude avant la décision" });
    }

    const decision = await Decision.create({
      idee: idee._id,
      admin: req.user._id,
      resultat,
      justification,
      budget: budget || 0
    });

    idee.statut = resultat;
    await idee.save();

    // une idee acceptee donne 10 points a son auteur
    if (resultat === 'acceptee') {
      const auteur = await User.findById(idee.auteur);
      if (auteur) {
        auteur.points += 10;
        await auteur.save();
      }
    }

    await decision.populate('admin', 'name');
    res.status(201).json(decision);
  } catch (err) {
    gererErreur(res, err);
  }
};
