// =============================================
// À propos : présentation, démarche, équipe, ce qui fait la différence.
// =============================================
import React from 'react';
import { Link, usePageTitle } from '../lib/router.jsx';
import { PageBanner } from '../components/PageBanner.jsx';
import { Demarche } from '../components/Demarche.jsx';
import { Invitation } from '../components/Invitation.jsx';
import { DIFFERENCES } from '../data/accueil.js';

export default function APropos() {
  usePageTitle('À propos');
  return (
    <>
      <PageBanner title="À propos" image="/assets/photos/evenementiel.jpeg" focus="50% 55%">
        Une équipe de Ouagadougou qui prend votre image aussi au sérieux que vous.
      </PageBanner>

      <div data-intro-rest>
        <section className="section" aria-labelledby="presentation-titre">
          <div className="container split">
            <div className="split-body">
              <h2 id="presentation-titre" className="h2">Une agence née sur le terrain</h2>
              <p className="lead">
                Avant les écrans, il y a eu les tournois, les cérémonies et les rencontres. C'est là que
                nous avons appris à réunir des gens, à tenir un délai et à soigner chaque détail.
              </p>
              <p>
                Aujourd'hui, Blendbloc met cette rigueur au service des entreprises, des institutions et
                des organisations, à Ouagadougou et dans plusieurs villes du Burkina Faso. Nous relions
                le digital et l'expérience réelle, pour que votre public vous voie, vous écoute et vous
                fasse confiance.
              </p>
            </div>
            <div className="split-media">
              <img src="/assets/photos/landing_photo.jpeg" alt="Remise du trophée de la Dream League, organisée par Blendbloc" loading="lazy" />
            </div>
          </div>
        </section>

        <Demarche image="/assets/photos/digital.jpeg" alt="L'équipe sur le terrain pendant la campagne « Never Give Up »" focus="55% 35%" link={false} />

        <section className="section" aria-labelledby="equipe-titre">
          <div className="container split is-reversed">
            <div className="split-body">
              <h2 id="equipe-titre" className="h2">L'équipe</h2>
              <p className="lead">Des regards différents, une même exigence.</p>
              <p>
                Événementiel, communication, design, image, publicité et développement travaillent côte à côte. Une
                idée passe d'un métier à l'autre sans perdre son sens, et vous gardez un seul
                interlocuteur du premier échange à la livraison.
              </p>
              <Link to="/contact" className="link">Rencontrer l'équipe</Link>
            </div>
            <div className="split-media split-media--tall">
              <img src="/assets/photos/aboutUs.jpeg" alt="L'équipe Blendbloc" loading="lazy" style={{ objectPosition: '50% 25%' }} />
            </div>
          </div>
        </section>

        <section className="section alt" aria-labelledby="difference-titre">
          <div className="container">
            <h2 id="difference-titre" className="h2">Ce qui fait la différence</h2>
            <ul className="diffs">
              {DIFFERENCES.map((d) => (
                <li key={d.title} className="diff">
                  <span className="diff-rule" aria-hidden="true" />
                  <h3 className="diff-title">{d.title}</h3>
                  <p>{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Invitation alt={false} />
      </div>
    </>
  );
}
