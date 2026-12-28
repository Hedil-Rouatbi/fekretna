import mongoose from 'mongoose';

// connexion a la base mongodb atlas
export default async function connectDB(uri) {
  if (!uri) {
    throw new Error('MONGO_URI est absent du fichier .env');
  }
  await mongoose.connect(uri);
  console.log('Connexion MongoDB réussie');
}
