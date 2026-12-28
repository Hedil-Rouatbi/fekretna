import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Le nom est obligatoire'],
      trim: true
    },
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format d'email invalide"]
    },
    // on garde ici le mot de passe hache et jamais le vrai
    password: {
      type: String,
      required: [true, 'Le mot de passe est obligatoire']
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },
    // chaque employe appartient a un seul secteur
    secteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Secteur',
      required: [true, 'Le secteur est obligatoire']
    },
    poste: { type: String, trim: true, default: '' },
    bio: {
      type: String,
      trim: true,
      default: '',
      maxlength: [200, 'La bio ne doit pas dépasser 200 caractères']
    },
    points: { type: Number, default: 0 }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
