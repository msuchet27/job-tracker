# Checklist — Avant de publier sur GitHub

Utilise cette checklist pour te s'assurer que tout est bon avant de faire ton premier push.

---

## Security & Secrets

- [ ] Pas de clé Gemini en clair dans le code
- [ ] Pas de SHEET_ID personnel dans le code (reste "REMPLACE_MOI_...")
- [ ] `.gitignore` présent et contient `.env`, `*.key`, `.clasp.json`
- [ ] Aucune donnée personelle sensible (adresses, numéros de téléphone)
- [ ] README ne contient que ton nom et expérience (OK de partager), pas tes secrets

**Vérification rapide :**
```bash
grep -r "SHEET_ID" . --include="*.gs"  # Ne doit rien trouver
grep -r "api.*key" . --include="*.gs"  # Ne doit rien trouver en clair
```

---

## Code Quality

- [ ] `job_tracker.gs` complet et fonctionnel
- [ ] Pas de code commenté/debug leftovers
- [ ] Fonction `saveApiKey()` indique clairement de NE PAS laisser la clé en clair
- [ ] Tous les commentaires en français (cohérent avec le code)
- [ ] Indentation uniforme (2 ou 4 espaces, cohérent)

---

## Documentation

- [ ] **README.md** :
  - [ ] Titre + tagline clairs
  - [ ] Table of contents (si plus de 3 sections)
  - [ ] Contexte / pourquoi c'est cool
  - [ ] Ce que ça fait (input → output)
  - [ ] Coût réel
  - [ ] Architecture (diagramme ou texte)
  - [ ] Prérequis clairs
  - [ ] Démarrage rapide (lien à SETUP_GUIDE)
  - [ ] Troubleshooting
  - [ ] Points techniques importants

- [ ] **SETUP_GUIDE.md** :
  - [ ] 5 étapes claires
  - [ ] Screenshots ou descriptions précises
  - [ ] Commands à copier-coller
  - [ ] Temps estimé par étape
  - [ ] Dépannage rapide
  - [ ] Options avancées

- [ ] **CONFIG_EXAMPLE.js** :
  - [ ] 4 exemples complets
  - [ ] Tips clairs
  - [ ] Explication comment adapter

- [ ] **LICENSE** : MIT ou autre (tu as choisi MIT ✓)

- [ ] **REPO_STRUCTURE.md** : Explique chaque fichier

---

## Repo Structure

- [ ] Tous les fichiers importants sont à la racine (pas de dossier superflu)
- [ ] Aucun fichier `.DS_Store`, `.vscode/`, etc. (contrôle avec `.gitignore`)
- [ ] Fichiers nommés clairement en anglais ou français (cohérent)
  - `job_tracker.gs` ✓
  - `CONFIG_EXAMPLE.js` ✓
  - `SETUP_GUIDE.md` ✓

---

## README.md spécifiquement (important)

- [ ] Première phrase : "Qu'est-ce que c'est en 5 mots"
- [ ] Section "Contexte" : pourquoi tu l'as fait
- [ ] Section "Ce que ça fait" : process clair
- [ ] Section "Coût réel" : tableau récapitulatif
- [ ] Section "Démarrage rapide" : renvoie à SETUP_GUIDE.md
- [ ] Section "Notes pour recruteurs" : ce que les tech leads doivent savoir
- [ ] Badges (optionnel) : License, last commit, stars si tu veux
- [ ] Pas de typos, accents cohérents (français)

**Exemple de structure:**

```
# Job Tracker — AI-Powered Job Alert Automation

[1-2 lignes d'explication]

## Contexte

[Pourquoi tu l'as fait, problème identifié]

## Ce que ça fait

[Flux clair]

## Coût

[Tableau 0€]

## Démarrage rapide

Durée : 15 min. Voir [SETUP_GUIDE.md](./SETUP_GUIDE.md).

[Etapes 1-3 résumées]

## Architecture

[Diagramme ou description]

## Config

[Détails importants]

## Dépannage

[Tableau problème/solution]

## Notes pour recruteurs

[Pourquoi c'est cool]

## Licence

[License du repo]
```

---

## Git & GitHub

### Avant le premier commit

- [ ] Repo créé sur GitHub (vierge)
- [ ] Clone local ou init git en local
- [ ] `.gitignore` ajouté (avant le premier add !)

### Commit messages

Utilise ceci pour le premier commit :

```bash
git commit -m "Initial commit: Job Tracker AI agent for job search automation"
```

Ou plus détaillé :

```
Initial commit: Job Tracker automation

- Google Apps Script + Gemini AI integration
- Auto-extracts job offers from email alerts
- Scores and deduplicates
- Fills Google Sheet
- Zero cost, fully free-tier APIs
- Setup: 15 minutes
```

### Description du repo (sur GitHub)

Sur la page du repo, ajoute une description :

```
📧 AI job tracker: reads email alerts, extracts offers, scores by profile, fills Google Sheet. 
Zero cost. Perfect for job hunt automation.
```

Tags/Topics :
- `google-apps-script`
- `gemini-api`
- `automation`
- `job-search`
- `ai`

---

## Fichiers optionnels (ne pas faire pour l'instant)

Ces trucs on peut les ajouter après si tu veux :

- [ ] `CHANGELOG.md` — historique des mises à jour
- [ ] `CONTRIBUTING.md` — guide pour les contributeurs
- [ ] `ISSUES_TEMPLATE.md` — template pour créer des issues
- [ ] `.github/workflows/` — CI/CD (pas pertinent ici)
- [ ] `tests/` — tests unitaires (Apps Script c'est pas facile à tester)

**Pour l'instant, skip tout ça.** C'est trop pour un premier repo personnel.

---

## Test final (5 min avant de push)

1. **Lis le README comme si tu le découvrais** :
   - Est-ce clair du premier coup ?
   - Est-ce engageant ?
   - Je comprendrais comment utiliser ?

2. **Clique sur SETUP_GUIDE** :
   - Peut-je vraiment suivre les 5 étapes ?
   - Y a-t-il des trucs manquants ?

3. **Vérifie la structure** :
   ```bash
   ls -la  # Doit voir : README.md, SETUP_GUIDE.md, job_tracker.gs, etc.
   ```

4. **Vérifie .gitignore** :
   ```bash
   git status  # Ne doit rien voir (fichiers secrets ignorés)
   ```

5. **Fais un test clone** (optionnel) :
   - Clone depuis GitHub sur un autre dossier
   - Re-lis le README
   - Suis les étapes du SETUP_GUIDE (sans vraiment exécuter, juste vérifier que c'est clair)

---

## Commandes finales (une fois tout OK)

```bash
# Initialiser le repo local (si pas déjà fait)
git init

# Ajouter tous les fichiers (sauf .gitignore)
git add README.md SETUP_GUIDE.md REPO_STRUCTURE.md GITHUB_CHECKLIST.md job_tracker.gs CONFIG_EXAMPLE.js LICENSE .gitignore

# Commit
git commit -m "Initial commit: Job Tracker AI automation agent"

# Ajouter la remote GitHub
git remote add origin https://github.com/[TON_USERNAME]/job-tracker.git

# Push vers main
git push -u origin main
```

---

## Après le premier push

- [ ] Ouvre le lien GitHub dans le navigateur
- [ ] Vérifie que le README s'affiche bien (GitHub le fait automatiquement)
- [ ] Teste les liens (SETUP_GUIDE, CONFIG_EXAMPLE, etc.)
- [ ] Vérifie que aucun secret n'est visible

---

## Cas spécifiques pour TOI (Maël)

**Ce qu'on a déjà fait :**
- ✓ Enlevé l'ID de ta Google Sheet
- ✓ Enlevé tout identifier personnel excessif
- ✓ Gardé le profil (c'est le point d'un showcase personnel)
- ✓ Anonymisé les données trop sensibles

**Ce que tu dois vérifier AVANT de push :**
- [ ] SHEET_ID reste "REMPLACE_MOI_..." dans `job_tracker.gs`
- [ ] Aucune clé Gemini en clair (il n'y en a pas, c'est OK)
- [ ] Le README explique que c'est TON projet, TON cas d'usage
- [ ] Les "Notes pour recruteurs" parlent de ce que TU as appris en faisant ça

---

## Bravo !

Une fois tout ✓, tu es prêt à faire ton premier push GitHub. Ce sera un excellent portfolio piece.

**Après publish :**
1. Partage le lien sur Twitter/LinkedIn (optionnel mais bon pour la visibilité)
2. Référence-le sur ton CV/LinkedIn dans la section "Projets"
3. Sois prêt à expliquer le projet en entretien (tu peux le faire ! c'est une bonne histoire)

---

**Des questions avant de push ?** Dis-moi et on règle ça.
