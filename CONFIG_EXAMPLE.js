/**
 * EXEMPLE DE CONFIGURATION PERSONNALISÉE
 *
 * Si tu veux adapter le Job Tracker pour quelqu'un d'autre (ou pour toi plus tard),
 * voici comment modifier le profil et les paramètres.
 *
 * Copie ce template, remplis avec tes infos, et adapte le PROFIL en haut du fichier job_tracker.gs
 */

// ============================================================================
// EXEMPLE 1 : Candidat Data Scientist, Île-de-France, expérience confirmée
// ============================================================================

const PROFIL_EXEMPLE_1 = `
CANDIDAT : Jean Dupont, français, bilingue français/anglais.

FORMATION
- Master Informatique, INSA Rennes (2019-2021), GPA 3.7/4.0
- Licence Mathématiques, Université de Rennes (2019)

EXPÉRIENCE
- Data Scientist, OrangeBank, Paris (janv. 2021 - auj., 4 ans) :
  modélisation prédictive (churn, fraude), ML pipelines (Python, scikit-learn, TensorFlow),
  dashboards Tableau/Power BI, gestion équipe de 2 analystes, présentations C-level.
- Data Analyst, Criteo (2019-2020, stage + CDI 6 mois) :
  analytics SQL, A/B testing, optimisation algorithmes de recommandation.

OUTILS : Python (pandas, NumPy, scikit-learn, TensorFlow, PyTorch), SQL (PostgreSQL),
Tableau, Power BI, Git, AWS, Google Cloud, MLflow, A/B testing.

NIVEAU VISÉ : confirmé, 3-5 ans d'expérience minimale.

POSTES RECHERCHÉS : Data Scientist, ML Engineer, Analytics Engineer, technical PM.
Très intéressé par la recommandation, la prévention fraude, les modèles temps réel.

CONTRAINTES DURES
- Localisation : Île-de-France (75, 92, 93, 94) OU télétravail 4j/semaine max.
  Province = rejet sauf télétravail 100%.
- Salaire minimum : 55k€ brut (expérience confirmée).
- Pas de startup < 50 personnes (souhaite stabilité).
- Type de contrat : CDI uniquement.
`;

// ============================================================================
// EXEMPLE 2 : Candidat UX/UI Designer, Berlin, première experience
// ============================================================================

const PROFIL_EXEMPLE_2 = `
CANDIDAT : Anna Müller, allemande, bilingue allemand/anglais.

FORMATION
- Bachelor Design Interaction, HTW Berlin (2020-2023)
- Bootcamp UX Design, CareerFoundry (2023, 12 semaines)

EXPÉRIENCE
- UX Design Freelance, divers clients (3 mois) :
  redesign interface web (Figma), test utilisateurs, prototypes interactifs.
- Stage UX/UI, SoundCloud, Berlin (2023, 3 mois) :
  design system components, collaboration avec dev, user testing sessions.

OUTILS : Figma (design systems, prototypes), Adobe XD, Miro (ateliers), HTML/CSS basics,
Usability testing, Design Thinking, Agile, Git basics.

NIVEAU VISÉ : junior / débutant, 0-2 ans.

POSTES RECHERCHÉS : UX Designer, UI Designer, Product Designer, Design Ops.
Passion pour l'accessibility et les design systems.

CONTRAINTES DURES
- Localisation : Berlin ou télétravail complet (Allemagne acceptable).
- Horaires : standard (pas de shifts, pas de weekend).
- Salaire : ouvert (objectif : acquérir expérience).
- Type de contrat : CDI ou CDD 12+ mois.
`;

// ============================================================================
// EXEMPLE 3 : Candidat DevOps/SRE, Suisse, senior
// ============================================================================

const PROFIL_EXEMPLE_3 = `
CANDIDAT : Marco Rossi, suisse italien, trilingue (italien/français/anglais).

FORMATION
- Diplôme Informatique, ETH Zurich (2014-2017)
- Certifications : Kubernetes (CKAD), AWS Solutions Architect, HashiCorp Certified

EXPÉRIENCE
- Senior DevOps Engineer, Swisscom Cloud, Zurich (2019-auj., 4 ans) :
  infrastructure-as-code (Terraform), CI/CD pipelines (GitLab CI), Kubernetes, AWS,
  direction d'équipe 3 personnes, mentoring junior engineers.
- DevOps Engineer, Monorail (startups), Berlin (2017-2019) :
  migration monolith → microservices, Docker/K8s, monitoring (Prometheus/Grafana).

OUTILS : Kubernetes, Terraform, Docker, GitLab CI, AWS, GCP, Prometheus, Grafana,
Linux administration, Go (basics), Python scripting, incident response.

NIVEAU VISÉ : senior / lead, 6+ ans minimum.

POSTES RECHERCHÉS : DevOps Engineer, SRE Lead, Cloud Architect, Platform Engineer.
Intéressé par platform engineering et scaling de startups en hyper-croissance.

CONTRAINTES DURES
- Localisation : Suisse romande (Genève, Vaud, Valais) OU télétravail 100%.
- Salaire minimum : 120k€ CHF (~110k EUR) + benefits.
- Pas de PME (> 200 personnes, préféré).
- Type de contrat : CDI avec possibilité options stock si startup promiseuse.
- Pas d'on-call craziness (max 1 semaine par mois).
`;

// ============================================================================
// EXEMPLE 4 : Candidat Growth Marketer, Lisbone, transition de carrière
// ============================================================================

const PROFIL_EXEMPLE_4 = `
CANDIDAT : Sofia Costa, portugaise, bilingue portugais/anglais.

FORMATION
- Licence Marketing, Universidade Católica (2018-2021)
- Bootcamp Growth Hacking, Reforge (2024, en cours)

EXPÉRIENCE
- Marketing Manager, Tourism Board Portugal (2021-2024, 3 ans) :
  campagnes email (MailChimp), analytics Google, A/B testing landing pages,
  budget ~100k€, géré partenariats avec OTA.
- Freelance Social Media, divers PME (2020-2021) :
  content creation (Instagram, LinkedIn), community management.

OUTILS : Google Analytics 4, Amplitude, Intercom, Zapier, email marketing,
A/B testing, Excel/Sheets, basic SQL (learning), Instagram/TikTok.
Notions : Python, Google Tag Manager.

NIVEAU VISÉ : junior/mid-level, transition de marketing traditionnel vers growth.

POSTES RECHERCHÉS : Growth Marketer, Growth Analyst, Demand Gen, Product Marketing,
Marketing Operations. Intéressée par les startups SaaS B2B et scaling international.

CONTRAINTES DURES
- Localisation : Lisbonne OU télétravail (Portugal OK, EU OK).
- Réduction salaire acceptable pour changer de industrie (35-40k€ vs 45k€ avant).
- Type de contrat : CDI ou CDD 18+ mois.
- Préférence : startups 10-100 personnes (environnement d'apprentissage).
`;

// ============================================================================
// COMMENT ADAPTER POUR TOI
// ============================================================================

/*

1. Identifie ton profil (ex : Example 1, 2, 3 ou 4)

2. Copie le PROFIL_EXEMPLE_X complet

3. Dans job_tracker.gs, remplace la constante PROFIL :

   const PROFIL = `
   [COLLE TON PROFIL COMPLET ICI]
   `;

4. Adapte aussi CONFIG :
   - SHEET_ID : ta Google Sheet
   - LABEL_SOURCE : ton label Gmail
   - MAX_PAR_JOUR : nb d'offres max par jour
   - SCORE_MINIMUM : score min pour inclure l'offre

5. Points clés à personnaliser :
   - FORMATION : diplômes, dates, résultats (GPA, distinctions)
   - EXPÉRIENCE : jobs, dates, résultats concrets (% augmentation, taille équipe, budget)
   - OUTILS : c'est crucial, ça affecte fortement le scoring
   - NIVEAU VISÉ : junior / mid / senior (affecte l'évaluation des années d'expérience)
   - POSTES RECHERCHÉS : sois clair et précis
   - CONTRAINTES DURES : ce qui va te faire jeter une offre (localisation, horaires, salaire)

6. Sois honnête et précis : plus le profil est bon, meilleur est le scoring.

*/

// ============================================================================
// TIPS POUR UN BON PROFIL
// ============================================================================

/*

✓ Sois concis mais complet (200-300 mots max)
✓ Mets des chiffres (% augmentation, budget, taille équipe, visiteurs, etc.)
✓ Sépare expertise confirmée vs "en apprentissage" ou "basics"
✓ Détaille tes contraintes dures (localisation, horaires, salaire)
✓ Définis clairement ton niveau (junior, mid, senior) — ça affecte le scoring
✓ Énumère ce que tu cherches exactement (mots-clés importants)

✗ Sois trop générique ("all kind of jobs are welcome")
✗ Oublie tes contraintes (le script va scorer des offres qui te plaisent pas)
✗ Mets des outils que tu ne maîtrises pas vraiment

*/
