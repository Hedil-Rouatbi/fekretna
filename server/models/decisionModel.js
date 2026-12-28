import mongoose from 'mongoose';

const decisionSchema = new mongoose.Schema(
  {
    // unique car une idee recoit une seule decision
    idee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Idee',
      required: true,
      unique: true
    },
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    resultat: {
      type: String,
      enum: ['acceptee', 'refusee'],
      required: [true, 'Le résultat est obligatoire']
    },
    justification: {
      type: String,
      required: [true, 'La justification est obligatoire'],
      trim: true
    },
    budget: {
      type: Number,
      default: 0,
      min: [0, 'Le budget ne peut pas être négatif']
    }
  },
  { timestamps: true }
);

export default mongoose.model('Decision', decisionSchema);
