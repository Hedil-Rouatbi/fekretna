import 'dotenv/config';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import Secteur from './models/secteurModel.js';
import User from './models/userModel.js';

// les quatre secteurs de la societe
const secteurs = [
  { nom: 'Marketing', description: "Fait connaître la société et ses produits." },
  { nom: 'Support', description: 'Aide les clients et connaît leurs problèmes.' },
  { nom: 'Sales', description: 'Vend les produits et parle aux futurs clients.' },
  { nom: 'RH et Finance', description: 'Gère les employés, les congés et le budget.' }
];

// a lancer une seule fois pour remplir la base au debut
const remplir = async () => {
  try {
    const { ADMIN_EMAIL, ADMIN_PASSWORD, MONGO_URI } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('ADMIN_EMAIL et ADMIN_PASSWORD sont absents du fichier .env');
    }
    await connectDB(MONGO_URI);

    for (const secteur of secteurs) {
      const existe = await Secteur.findOne({ nom: secteur.nom });
      if (!existe) {
        await Secteur.create(secteur);
      }
    }

    const adminExiste = await User.findOne({ email: ADMIN_EMAIL });
    if (!adminExiste) {
      const rh = await Secteur.findOne({ nom: 'RH et Finance' });
      const salt = await bcrypt.genSalt(10);
      await User.create({
        name: 'Administrateur',
        email: ADMIN_EMAIL,
        password: await bcrypt.hash(ADMIN_PASSWORD, salt),
        role: 'admin',
        secteur: rh._id
      });
    }

    console.log('Secteurs et compte admin prêts');
    process.exit(0);
  } catch (err) {
    console.error('Erreur :', err.message);
    process.exit(1);
  }
};

remplir();
