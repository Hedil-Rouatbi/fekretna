import React, { useState } from 'react';
import { useSelector } from 'react-redux';

// le meme formulaire sert pour creer et pour modifier
export default function IdeeForm({ idee, onEnvoyer, texteBouton }) {
  const secteurs = useSelector((state) => state.secteurs.liste);
  const [titre, setTitre] = useState(idee ? idee.titre : '');
  const [description, setDescription] = useState(idee ? idee.description : '');
  const [secteurCible, setSecteurCible] = useState(idee ? idee.secteurCible._id : '');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const secteurChoisi = secteurs.find((s) => s._id === secteurCible);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titre.trim() || !description.trim() || !secteurCible) {
      setErreur('Remplissez le titre, la description et le secteur.');
      return;
    }
    setErreur('');
    setEnvoi(true);
    // la page renvoie un message si le serveur refuse
    const probleme = await onEnvoyer({ titre, description, secteurCible });
    if (probleme) {
      setErreur(probleme);
      setEnvoi(false);
    }
  };

  return (
    <div className="deux-colonnes">
      <form className="carte" onSubmit={handleSubmit}>
        <label htmlFor="titre">Titre</label>
        <input
          id="titre"
          maxLength={80}
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        <p className="aide">{titre.length} / 80 caractères</p>

        <fieldset>
          <legend>Pour quel secteur ?</legend>
          <div className="choix">
            {secteurs.map((s) => (
              <button
                key={s._id}
                type="button"
                className={secteurCible === s._id ? 'filtre actif' : 'filtre'}
                aria-pressed={secteurCible === s._id}
                onClick={() => setSecteurCible(s._id)}
              >
                {s.nom}
              </button>
            ))}
          </div>
        </fieldset>

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows={6}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {erreur && <p className="erreur" role="alert">{erreur}</p>}
        <button className="btn" disabled={envoi}>{envoi ? 'Envoi...' : texteBouton}</button>
      </form>

      <aside>
        <h2 className="petit-titre">Aperçu</h2>
        <div className="apercu">
          <p>{secteurChoisi ? `Pour ${secteurChoisi.nom}` : 'Choisissez un secteur'}</p>
          <h3>{titre || 'Votre titre'}</h3>
          <p className="texte-long">{description || 'Votre description'}</p>
        </div>
      </aside>
    </div>
  );
}
