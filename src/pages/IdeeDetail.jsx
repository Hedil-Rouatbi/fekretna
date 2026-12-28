import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { supprimerIdee } from '../redux/ideesSlice';
import { showToast } from '../redux/uiSlice';
import { estFederatrice, messageErreur } from '../utils/idees';
import BadgeStatut from '../components/BadgeStatut';
import BoutonVote from '../components/BoutonVote';
import NomSecteur from '../components/NomSecteur';
import Commentaires from '../components/Commentaires';

export default function IdeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [idee, setIdee] = useState(null);
  const [decision, setDecision] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchIdee() {
      try {
        setLoading(true);
        setError(null);
        const resIdee = await api.get(`/idees/${id}`);
        const resDecision = await api.get(`/idees/${id}/decision`);
        setIdee(resIdee.data);
        setDecision(resDecision.data);
      } catch (err) {
        setError(messageErreur(err));
      } finally {
        setLoading(false);
      }
    }
    fetchIdee();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Supprimer cette idée ?')) return;
    try {
      await api.delete(`/idees/${id}`);
      dispatch(supprimerIdee(id));
      dispatch(showToast('Idée supprimée'));
      navigate('/');
    } catch (err) {
      dispatch(showToast(messageErreur(err)));
    }
  };

  if (loading) return <p>Chargement...</p>;
  if (error) return <p className="erreur" role="alert">{error}</p>;

  // l'auteur peut changer son idee seulement avant l'etude
  const estAuteur = idee.auteur?._id === user._id;
  const peutModifier = user.role === 'admin' || (estAuteur && idee.statut === 'proposee');

  return (
    <>
      <Link to="/" className="retour">Retour aux idées</Link>
      <div className="detail">
        <div className="liste">
          <article className="carte">
            <div className="infos">
              <BadgeStatut statut={idee.statut} />
              <span>Pour {idee.secteurCible?.nom}</span>
              {estFederatrice(idee) && <span className="federatrice">Idée fédératrice</span>}
            </div>
            <h1>{idee.titre}</h1>
            <p className="gris">
              Proposée par {idee.auteur?.name}, <NomSecteur id={idee.auteur?.secteur} />
            </p>
            <p className="texte-long description">{idee.description}</p>
            {peutModifier && (
              <div className="choix">
                <Link to={`/idees/${id}/modifier`} className="btn clair">Modifier</Link>
                <button className="btn clair" onClick={handleDelete}>Supprimer</button>
              </div>
            )}
          </article>
          <Commentaires ideeId={id} />
        </div>

        <aside className="liste">
          <section className="carte vote-detail">
            <BoutonVote idee={idee} onVote={setIdee} />
            <p>Un seul vote par personne. Cliquez encore pour le retirer.</p>
          </section>
          <section className="decision">
            <h2>Décision</h2>
            {decision ? (
              <>
                <p><strong>{decision.resultat === 'acceptee' ? 'Idée acceptée' : 'Idée refusée'}</strong></p>
                <p className="texte-long">{decision.justification}</p>
                {decision.budget > 0 && <p>Budget : {decision.budget} DT</p>}
                <p>Par {decision.admin?.name}</p>
              </>
            ) : (
              <p>En attente. La réponse et sa justification seront affichées ici.</p>
            )}
          </section>
        </aside>
      </div>
    </>
  );
}
