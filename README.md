# Fekretna

Application MERN qui réunit les équipes d'une société (Marketing, Support, Sales, RH et Finance). Chaque employé choisit son secteur, propose des idées, vote et suit la décision de la direction.

## Technologies

- Back-end : Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- Front-end : React, Vite, Redux Toolkit, React Router, Axios

## Installation

1. Installer les bibliothèques : `npm install`
2. Copier `.env.example`, le renommer `.env` et le remplir
3. Créer les 4 secteurs et le compte admin : `npm run seed`
4. Lancer l'API : `npm run server`
5. Dans un deuxième terminal, lancer React : `npm run dev`
6. Ouvrir http://localhost:5173

Le compte admin utilise `ADMIN_EMAIL` et `ADMIN_PASSWORD` du fichier `.env`.

## Les 5 modèles

| Modèle | Rôle | Relation |
|---|---|---|
| User | employé, rôle, points | appartient à un Secteur (N:1) |
| Secteur | équipe de la société | contient plusieurs User (1:N) |
| Idee | proposition et statut | votants : User (N:N) |
| Commentaire | avis sur une idée | plusieurs par Idee (1:N) |
| Decision | réponse de la direction | une seule par Idee (1:1) |

## Les routes de l'API

| Méthode | Route | Accès |
|---|---|---|
| POST | /api/auth/register | public |
| POST | /api/auth/login | public |
| GET, PUT | /api/auth/profil | connecté |
| GET | /api/secteurs | public |
| GET, POST | /api/idees | connecté |
| GET | /api/idees/:id | connecté |
| PUT, DELETE | /api/idees/:id | auteur ou admin |
| PUT | /api/idees/:id/vote | connecté |
| PUT | /api/idees/:id/statut | admin |
| GET, POST | /api/idees/:id/commentaires | connecté |
| DELETE | /api/commentaires/:id | auteur ou admin |
| GET | /api/idees/:id/decision | connecté |
| POST | /api/idees/:id/decision | admin |
| GET | /api/users/classement | connecté |
| GET | /api/users | admin |
| PUT | /api/users/:id | admin |
| GET | /api/health | public |

## Mise en ligne

1. MongoDB Atlas : créer un cluster M0 et autoriser l'adresse `0.0.0.0/0`
2. Lancer `npm run seed` avec l'adresse Atlas dans `.env`
3. Render : build `npm install`, start `node server/server.js`, variables `MONGO_URI`, `JWT_SECRET` et `CORS_ORIGINS`
4. Vercel : importer le dépôt et ajouter `VITE_API_URL` avec l'adresse Render suivie de `/api`
5. Mettre l'adresse Vercel dans `CORS_ORIGINS` sur Render, sans `/` à la fin

## Liens

- Site : https://fekretna-two.vercel.app
- API : https://fekretna-api.onrender.com/api/health
