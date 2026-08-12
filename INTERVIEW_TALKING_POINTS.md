# Talking Points — Job Tracker en Entretien

Comment expliquer le projet à un recruteur/tech lead de façon concise et percutante.

---

## L'Opener (30 sec)

**"Pendant ma recherche d'emploi, j'ai reçu 50-150 emails par semaine d'alertes (Indeed, LinkedIn, etc.). Les trier manuellement était un cauchemar. J'ai construit un système qui lit les emails, extrait les offres avec l'IA, les score par rapport à mes contraintes, déduplique, et les remplit automatiquement dans une feuille de suivi."**

*Pourquoi c'est percutant :*
- Identifies un problème réel (pas hypothétique)
- Solution concrète
- Automatisation utile
- Self-driven (tu l'as fait pour toi-même)

---

## Points clés (2-3 min)

### 1. Pragmatisme du coût
**"Coût zéro. Utilise les APIs gratuites : Gmail API native, Google Apps Script gratuit, Gemini API palier gratuit (15 requêtes/min, 1M tokens/jour). Aucune carte bancaire."**

*Pourquoi c'est bon :*
- Montre que tu peux faire quelque chose sans infrastructure
- Pas de "je vais utiliser 10 services payants"
- Pragmatique

### 2. AI/ML Integration
**"J'utilise Gemini AI pour extraire et scorer les offres. L'IA lit le texte brut d'un email, extrait l'entreprise/poste/localisation/mode, puis score de 0-10 basé sur une rubric personnalisée : adéquation junior (30%), compatibilité horaires (20%), intérêt technique (20%), réputation entreprise (15%), probabilité entretien (15%)."**

*Pourquoi c'est bon :*
- Montre que tu comprends LLMs et prompting
- Structured output (JSON schema)
- Rubric thinking (pas juste "score 5")

### 3. Engineering Challenge
**"Le défi principal était la déduplication. Les sites de job ajoutent du tracking aléatoire à chaque envoi pour la même offre, donc les URLs diffèrent. Solution : j'ai créé une clé de dédoublonnage en normalisant l'entreprise + poste (lowercased, accents supprimés, mots clés jobistiques enlevés). Ça persiste dans une feuille d'historique."**

*Pourquoi c'est bon :*
- Montre que tu as réfléchi (pas solution naïve)
- Technique concrete
- Data persistence

### 4. API Rate Limiting
**"Gemini a une limite : 15 req/minute en palier gratuit. Au lieu de fire-and-forget, j'ai ajouté une pause de 5 sec entre les appels + retry logic avec exponential backoff pour les 429/5xx. Aussi, Apps Script coupe à 6min, donc j'ai un garde-fou : si on approche 4m30, on arrête proprement et laisse les emails pour la prochaine exécution."**

*Pourquoi c'est bon :*
- Montre que tu comprends les contraintes
- Respecte les limites des services
- Robust error handling

### 5. Automated Trigger
**"Google Apps Script déclenche automatiquement chaque jour à 8h. Chaque matin, le script scan les emails neufs, traite 25 emails max, sort les 15 meilleures offres, et les ajoute à la feuille. Le reste attend la prochaine exécution."**

*Pourquoi c'est bon :*
- Automation de cronjobs
- Scheduling
- Queue management (pas overload)

---

## Questions possibles & réponses

### "Quel framework/tech as-tu utilisé ?"

**Framework :** Google Apps Script (JavaScript sur GCP).

*Réponse complète :*
"Google Apps Script car c'est intégré nativement à Gmail et Sheets — pas besoin de configurer OAuth, webhooks, auth. Le code s'exécute dans GCP avec accès direct aux services. Impeccable pour un script perso ou une PME."

### "Comment tu géres les secrets ?"

**"Aucun secret en dur. La clé Gemini est stockée dans Google Apps Script Properties (chiffré côté Google), pas en clair dans le code. Je le montre dans le repo en disant : "Colle ta clé ici une fois, puis laisse-la vide". Elle persiste chiffrée après.**

*Pourquoi c'est bon :*
- Montre que tu penses sécurité
- Pas de clés sur GitHub

### "Ça marche bien ?"

**"Oui, en production depuis août 2026. En 1ère semaine : 87 emails traités, 34 offres extraites, 12 retenues après filtrage + dédup. Temps de traitement : 20 sec pour 87 emails. Temps épargné en tri manuel : ~40 min/semaine."**

*Pourquoi c'est bon :*
- Résultats concrets
- Chiffres mesurables

### "T'as rencontré des bugs ?"

**"Oui, classiques :"**
1. **Regex URLs cassées** → les sites changent leur format de lien. J'ai dû ajouter des patterns pour Indeed vs LinkedIn vs HelloWork.
2. **Gemini timeout** → si l'email est trop long ou la requête complexe. Ajouté un `MAX_CHARS_PAR_EMAIL` et retry logic.
3. **Dédup faux positifs** → "Data Scientist" vs "Data Scientist (H/F)" étaient traités comme 2 offres. Résolu en normalisant les suffixes."

*Pourquoi c'est bon :*
- Montre que tu debugs
- Pas "je l'ai fait et c'était parfait du premier coup"
- Pragmatisme

### "Ça serait comment en production pour 100 utilisateurs ?"

**"Bon point. Actuellement c'est perso/script. Pour 100 users, faudrait :**
1. **Backend API** au lieu d'Apps Script — vraie scalabilité
2. **Database** (Postgres, etc.) au lieu de Google Sheets
3. **Queuing** (Celery, etc.) pour paralléliser les appels Gemini
4. **Caching** pour éviter re-scorer les mêmes offres
5. **Alerting** (Slack/email) pour les scores 8+

Mais pour mon cas d'usage solo, App Script ça suffit."**

*Pourquoi c'est bon :*
- Montre que tu penses scalabilité
- T'as pas délirant avec les tech
- Pragmatique : right tool for the right job

---

## Story Arc pour entretien

### Minute 1 : Problem
"J'ai reçu 50-150 emails par semaine d'alertes emploi. Trier manuellement = impossible."

### Minute 2 : Solution
"J'ai codé un système : lit emails → extrait offres → score avec IA → remplit Google Sheet."

### Minute 3 : Tech Details
"Google Apps Script + Gemini API. Dédup par clé, rate limiting 15 req/min, retry logic, trigger quotidien."

### Minute 4 : Results
"En 1 semaine : 87 emails → 12 offres retenues. Épargne 40 min/semaine de tri."

### Minute 5 : Lessons
"Pragmatisme (0€ coût), importance du profil/prompt, dédup intelligente, gestion des contraintes (rate limits)."

---

## Variantes selon le type d'entretien

### Entretien Data/Analytics
**Focus :** Scoring rubric, normalisation des données, dédup logic.
"Interessting approche pour classifier. Comment tu as pondéré les critères ? As-tu testé différentes weighting ?"

### Entretien Backend/Infra
**Focus :** Scalabilité, rate limiting, retry, queuing.
"Comment tu gérerais 10k emails par jour ? Quelle serait l'architecture ?"

### Entretien AI/ML
**Focus :** Prompting, structured output, LLM capabilities.
"Comment tu as construit le prompt ? As-tu essayé différents modèles ? Comment tu évaluerais la qualité du scoring ?"

### Entretien Startup/Growth
**Focus :** Problem-solving, automation, ROI.
"T'as une idée de business là-dessus ? Ça se monétise ? Comment tu le venderais ?"

---

## Red Flags à éviter

❌ "J'ai juste exécuté ChatGPT pour extraire, pas grand chose de technique."
→ Tu as vraiment pensé à la dédup, rate limiting, etc.

❌ "Ça n'est jamais utilisé, c'était juste un exercise."
→ Dit que tu l'utilises encore, ça tourne en production

❌ "J'ai utilisé 5 services payants différents pour faire ça."
→ Mets l'accent sur le pragmatisme (0€)

❌ "Aucun test, aucun monitoring."
→ Parle des logs, du dépannage, de comment tu sais que ça marche

---

## Close (30 sec)

**"En résumé, c'est un projet fini et ça tourne. Montre problem-solving, pragmatisme (coût zéro), intégration AI, et maturité d'exécution. Parfait pour montrer ce que je peux faire en solo."**

---

## Questions pour toi à poser après (montre l'intérêt)

- "Chez vous, utilisez-vous Google Apps Script pour des automations ?"
- "Comment vous approchez la dédup/déduplicate en production ?"
- "Vous avez d'autres systèmes qui utilisent les APIs gratuites ?"

---

## Notes finales

- **Sois honnête** : si tu ne sais pas pourquoi tu as choisi une tech, dis-le
- **Pas trop technique** : explique en 2-3 phrases max, pas une demi-heure
- **Montre l'itération** : "J'ai essayé X, ça a cassé, alors j'ai pivé vers Y"
- **Chiffres** : 87 emails, 12 offres, 40 min/semaine, 0€

C'est un projet solide. Toi tu peux le pitcher. Go ! 🚀
