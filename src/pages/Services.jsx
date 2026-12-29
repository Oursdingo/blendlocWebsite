// =============================================
// Services : des ancres vers les six pôles, puis un bloc par pôle,
// texte et photo en alternance.
// =============================================
import React from 'react';
import { Link, usePageTitle } from '../lib/router.jsx';
import { PageBanner } from '../components/PageBanner.jsx';
import { Invitation } from '../components/Invitation.jsx';
import { SERVICES } from '../data/services.js';
import { PROJETS } from '../data/projets.js';

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageBanner title="Nos services" image="/assets/photos/landing_photo.jpeg" focus="50% 30%">
        Six métiers réunis sous un même toit, pour que votre communication avance d'un seul pas.
      </PageBanner>

      <div data-intro-rest>
        <section className="services-intro">
          <div className="container services-intro-in">
            <p className="lead">
              Un logo sans campagne reste dans un tiroir, une campagne sans site s'arrête à mi-chemin.
              C'est pourquoi nos métiers travaillent ensemble. Prenez celui dont vous avez besoin
              aujourd'hui, les autres seront là demain, avec le même interlocuteur.
            </p>
            <nav className="anchors" aria-label="Les six pôles">
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}><Link to={`/services#${s.id}`}>{s.label}</Link></li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {SERVICES.map((s, i) => {
          const exemples = PROJETS.filter((p) => p.service === s.id).slice(0, 3);
          return (
            <section key={s.id} id={s.id} className={`service-block${i % 2 ? ' alt' : ''}`} aria-labelledby={`${s.id}-titre`}>
              <div className={`container service-in${i % 2 ? ' is-reversed' : ''}`}>
                <div className="service-media">
                  <img src={s.image} alt={s.alt} loading="lazy" style={s.focus ? { objectPosition: s.focus } : undefined} />
                </div>
                <div className="service-body">
                  <h2 id={`${s.id}-titre`} className="h2">{s.name}</h2>
                  <p className="lead">{s.intro}</p>
                  <p className="service-text">{s.text}</p>
                  <h3 className="h-small">Ce que nous faisons</h3>
                  <ul className="offers">
                    {s.offers.map((o) => (
                      <li key={o.title}>
                        <h4 className="offer-title">{o.title}</h4>
                        <p>{o.text}</p>
                      </li>
                    ))}
                  </ul>
                  {exemples.length > 0 && (
                    <p className="service-examples">
                      <span>Exemples : </span>
                      {exemples.map((p, j) => (
                        <React.Fragment key={p.slug}>
                          {j > 0 && ', '}
                          <Link to={`/realisations/${p.slug}`}>{p.title}</Link>
                        </React.Fragment>
                      ))}
                    </p>
                  )}
                  <Link to={`/contact?besoin=${s.id}`} className="btn btn-gold">Demander un devis</Link>
                </div>
              </div>
            </section>
          );
        })}
        <Invitation />
      </div>
    </>
  );
}
