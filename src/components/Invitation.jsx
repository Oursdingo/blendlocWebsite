// Invitation à prendre contact, avant le pied de page.
import React from 'react';
import { Link } from '../lib/router.jsx';
import { INVITATION } from '../data/accueil.js';

export function Invitation({ alt = true }) {
  return (
    <section className={`invitation${alt ? ' alt' : ''}`} aria-labelledby="invitation-titre">
      <div className="container invitation-in">
        <div>
          <h2 id="invitation-titre" className="h2">{INVITATION.title}</h2>
          <p className="lead">{INVITATION.text}</p>
        </div>
        <Link to="/contact?besoin=devis" className="btn btn-gold">Demander un devis</Link>
      </div>
    </section>
  );
}
