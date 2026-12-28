import Secteur from '../models/secteurModel.js';
import gererErreur from '../utils/gererErreur.js';

// liste publique car on en a besoin dans la page inscription
export const getSecteurs = async (req, res) => {
  try {
    const secteurs = await Secteur.find();
    res.status(200).json(secteurs);
  } catch (err) {
    gererErreur(res, err);
  }
};
