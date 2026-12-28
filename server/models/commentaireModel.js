import mongoose from 'mongoose';

const commentaireSchema = new mongoose.Schema(
  {
    texte: {
      type: String,
      required: [true, 'Le commentaire est vide'],
      trim: true,
      maxlength: [500, 'Le commentaire ne doit pas dépasser 500 caractères']
    },
    auteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    // une idee peut avoir plusieurs commentaires
    idee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Idee',
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model('Commentaire', commentaireSchema);
