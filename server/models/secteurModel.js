import mongoose from 'mongoose';

const secteurSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: [true, 'Le nom du secteur est obligatoire'],
      unique: true,
      trim: true
    },
    description: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Secteur', secteurSchema);
