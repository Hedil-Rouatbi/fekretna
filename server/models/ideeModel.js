import mongoose from 'mongoose';

const ideeSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
      maxlength: [80, 'Le titre ne doit pas dépasser 80 caractères']
    },
    description: {
      type: String,
      required: [true, 'La description est obligatoire'],
      trim: true
    },
    statut: {
      type: String,
      enum: ['proposee', 'en etude', 'acceptee', 'refusee', 'realisee'],
      default: 'proposee'
    },
    auteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    // le secteur qui va profiter de cette idee
    secteurCible: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Secteur',
      required: [true, 'Le secteur cible est obligatoire']
    },
    // relation many to many entre les idees et les employes
    votants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

export default mongoose.model('Idee', ideeSchema);
