# Job Tracker — AI-Powered Job Alert Automation

**Un agent qui lit tes alertes emploi, extrait les offres, les note par IA, et remplit une feuille de suivi — tout gratuit.**

## Contexte

Ce projet a été créé lors de ma recherche d'emploi en 2026 (Bordeaux, France). Je recevais ~50-150 emails par semaine de sources comme Indeed, LinkedIn, HelloWork. Trier manuellement était inutile. J'ai construit un système qui:
- Lit automatiquement les alertes emails
- Extrait les offres avec Gemini AI (palier gratuit)
- Score chaque offre (0-10) en fonction de mon profil, mes contraintes, mon intérêt
- Déduplique intelligemment (les sites ajoutent du tracking à chaque envoi)
- Remplit une Google Sheet → suivi centralisé et visibilité

**Résultat:** 100% des offres pertinentes captées, classées, analysées sans effort manuel. Coût = 0€.

---

## Ce que ça fait

### Input
- Emails bruts des alertes emploi (Indeed, LinkedIn, HelloWork, WTTJ, etc.)

### Processing
1. Extraction du texte et des URLs
2. Appel à Gemini 2.5 Flash (gratuit, 15 req/min)
3. L'IA extrait: entreprise, poste, ville, mode de travail, lien, score (0-10), notes
4. Filtrage sur contraintes dures (localisation, horaires, années d'expérience)
5. Déduplication par clé (entreprise + poste normalisés)
6. Tri par score

### Output
- Google Sheet avec colonnes:
  - Date découverte | Source | Entreprise | Poste | Ville | Mode | Score | Lien | Postulé | Entretien | Statut | Notes
  - Formatage conditionnel (vert/bleu/gris selon le statut)
  - Dropdowns pour Postulé, Entretien, Statut

### Automatisation
- Déclenché automatiquement chaque jour à 8h via Google Apps Script

---

## Coût réel

| Composant | Coût |
|-----------|------|
| Google Apps Script | Gratuit (inclus dans un compte Google) |
| Gmail API | Gratuit (accès natif via Apps Script) |
| Google Sheets | Gratuit (illimité dans un compte perso) |
| Gemini API | Gratuit* (palier gratuit: 15 req/min, 1M tokens/jour) |
| **TOTAL** | **0€** |

*Aucune carte bancaire requise. Si tu dépasses 1M tokens/jour (3000+ emails très longs), la limite s'applique, pas de facturation surprise.

---

## Architecture

```
Email (Indeed, LinkedIn, etc.)
    ↓
Gmail Label "Alertes Emploi"
    ↓
runDailyJobScan() [apps script]
    ├─ nettoyerCorps()      → extrait texte + URLs
    ├─ extraireAvecIA()     → appelle Gemini
    │  └─ appelGemini()     → JSON structuré
    ├─ déduplication        → clé (entreprise|poste)
    ├─ filtrage scores      → score >= CONFIG.SCORE_MINIMUM
    └─ écriture Google Sheet
    ↓
Google Sheet (suivi, statuts, notes perso)
    ↓
[Utilisateur filtre et posule]
```

---

## Prérequis

### Pour toi, maintenant
1. **Compte Google** (Gmail + Google Drive)
2. **Gmail labels** : crée un label `Alertes Emploi` (où tu forwarde toutes tes alertes)
3. **Google Sheet** : crée une feuille vierge (le code va la remplir)
4. **Clé API Gemini** : gratuite, 2 min (voir SETUP_GUIDE.md)

### Pour quelqu'un d'autre qui veut adapter
- Même chose, sauf qu'il doit modifier `PROFIL` avec ses objectifs/contraintes

---

## Démarrage rapide

**Durée totale : ~10 minutes**

### Étape 1 : Récupère ta clé Gemini
Voir `SETUP_GUIDE.md` → Section "Clé API Gemini"

### Étape 2 : Crée un Google Apps Script projet
1. Va sur [script.google.com](https://script.google.com)
2. Crée un nouveau projet
3. Copie le contenu de `job_tracker.gs` dedans

### Étape 3 : Configure les constantes
Édite `CONFIG` et `PROFIL` en haut du fichier:
- `SHEET_ID` → l'ID de ta Google Sheet (voir SETUP_GUIDE)
- `LABEL_SOURCE` → le nom exact de ton label Gmail
- `PROFIL` → adapte avec tes infos (formation, expérience, contraintes)

### Étape 4 : Lance le setup une seule fois
1. Exécute `setupSheet()` → crée les colonnes, les couleurs, les dropdowns
2. Exécute `saveApiKey()` (voir instructions dans le code)
3. Exécute `testApi()` → vérifie que tout fonctionne

### Étape 5 : Premier scan
Exécute `runDailyJobScan()` → il va traiter tes emails non-lus du label "Alertes Emploi"

### Étape 6 : Automatisation
Exécute `createDailyTrigger()` → lance automatiquement chaque jour à 8h

---

## Config détaillée

### Limites à considérer

```javascript
MAX_PAR_JOUR: 15         // Max 15 offres ajoutées par run
SCORE_MINIMUM: 5         // Jette tout en dessous de 5/10
MAX_EMAILS_PAR_RUN: 25   // Traite max 25 emails par exécution
PAUSE_ENTRE_APPELS_MS: 5000  // Respecte les limites Gemini
```

Augmente `MAX_PAR_JOUR` si tu veux plus d'offres, mais diminue la qualité. Diminue `SCORE_MINIMUM` si tu trouves que le filtre est trop sévère.

### Modifier le profil

C'est **LE** levier de contrôle. Tout repose là-dedans.

```javascript
const PROFIL = `
CANDIDAT : [Ton nom]

FORMATION
- [tes diplômes]

EXPÉRIENCE
- [tes jobs + skills]

NIVEAU VISÉ : junior / confirmé / etc.

POSTES RECHERCHÉS : [ce qui t'intéresse]

CONTRAINTES DURES
- Localisation : [où tu veux]
- Horaires : [tes disponibilités]
- Années d'expérience max/min
- Types de contrat souhaités
`;
```

Plus ton profil est détaillé et précis, meilleure est la notation.

---

## Résultats réels (mon cas)

**Période :** août 2026, Bordeaux, 1ère semaine de test

- Emails reçus : 87
- Offres brutes extraites : 34
- Après dédup + filtrage : 12 offres
- Score moyen : 6.8/10
- Offres score ≥ 8 : 2

Temps de traitement : ~20 secondes pour 87 emails. Temps économisé en tri manuel : ~40 min/semaine.

---

## Points techniques importants

### Déduplication
Pas par URL (Indeed/LinkedIn ajoutent du tracking aléatoire), mais par clé : `norm(entreprise) | norm(poste)`. La clé est stockée dans une feuille d'historique `_Historique` qui persiste entre les runs.

### Scoring IA
Rubric strict :
- Adéquation au niveau junior (30%)
- Compatibilité horaires (20%)
- Intérêt intellectuel (20%)
- Réputation entreprise (15%)
- Probabilité entretien (15%)

Sévèreté intentionnelle : une note 8+ doit rester rare.

### Sécurité de la clé API
- La clé Gemini est **jamais** sauvegardée en dur dans le code source
- Elle est stockée dans Google Apps Script **Properties** (chiffré côté Google)
- Elle ne passe **jamais** dans les logs
- Elle n'apparaît **jamais** dans une URL

### Limites
- **6 minutes max** : Apps Script coupe après 6min. Le code s'arrête proprement et laisse les emails restants pour la prochaine exécution.
- **15 req/min (gratuit)** : `PAUSE_ENTRE_APPELS_MS: 5000` respecte cette limite
- **1M tokens/jour (gratuit)** : ~500-1000 emails longs par jour selon leur taille

---

## Mode dégradé

Si tu veux pas utiliser l'IA (ou elle est down):
```javascript
USE_AI: false
```
→ le code extrait juste les URLs sans scorer. Moins utile, mais ça fonctionne.

---

## Troubleshooting

| Problème | Solution |
|----------|----------|
| "Label introuvable" | Vérifie que ton label Gmail s'appelle exactement `Alertes Emploi` (respect casse) |
| "Clé API absente" | Exécute `saveApiKey()` d'abord (voir code) |
| HTTP 404 sur le modèle | Le modèle `gemini-2.5-flash` peut changer. Essaie `gemini-2.0-flash` |
| Aucune offre extraite | Les emails sont peut-être trop courts ou sans URLs. Ajoute des logs dans `extraireAvecIA()` |
| Google Sheet pas mise à jour | Vérifie que `SHEET_ID` est correct et que tu as les droits d'écriture |

---

## Améliorations possibles

- Intégration Slack (notif offres score 8+)
- Export CSV hebdo
- Classifier par secteur automatiquement
- Intégration Telegram pour poush notifications
- Dashboard visualisation (scores, sources, tendances)

---

## Licence

MIT License — utilise, modifie, adapte librement. Voir `LICENSE`.

---

## Notes pour recruteurs / tech leads

**Pourquoi ce projet vaut le coup :**
1. **Problem-solving** : identifié un processus manuel inefficace, construit une solution
2. **Pragmatisme** : 0€ de coût (palier gratuit), pas d'infrastructure
3. **Automation** : comprendre les APIs (Gemini, Gmail, Sheets), Apps Script, déduplication
4. **Product thinking** : définir des contraintes dures, pondération de scoring, UX (couleurs, dropdowns)
5. **Exécution** : code production-ready, gestion d'erreurs, limites respectées, logging

C'est small mais c'est fini et ça marche tous les jours.

---

**Questions ?** Ouvre une issue ou contacte-moi.
