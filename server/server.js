import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import secteurRoutes from './routes/secteurRoutes.js';
import userRoutes from './routes/userRoutes.js';
import ideeRoutes from './routes/ideeRoutes.js';
import commentaireRoutes from './routes/commentaireRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

// les sites qui ont le droit d'appeler notre api
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/secteurs', secteurRoutes);
app.use('/api/users', userRoutes);
app.use('/api/idees', ideeRoutes);
app.use('/api/commentaires', commentaireRoutes);

// render appelle cette route pour savoir si le serveur marche
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    // 1 veut dire que mongoose est connecte
    database: mongoose.connection.readyState === 1 ? 'connected' : 'connecting',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// on se connecte a la base avant de lancer le serveur
const demarrer = async () => {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET est absent du fichier .env');
    }
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Serveur lancé sur le port ${PORT}`);
    });
  } catch (err) {
    console.error('Erreur au démarrage :', err.message);
    process.exit(1);
  }
};

demarrer();