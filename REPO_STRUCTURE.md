# Arborescence du Repo

```
job-tracker/
├── README.md                 # Point d'entrée — ce que tu lis en premier
├── SETUP_GUIDE.md           # Instructions étape par étape (15 min)
├── REPO_STRUCTURE.md        # Ce fichier — structure du projet
├── job_tracker.gs           # Code principal Google Apps Script
├── CONFIG_EXAMPLE.js        # Exemples de profils personnalisés
├── LICENSE                  # Licence MIT
├── .gitignore              # Fichiers à ne pas commiter
└── [README_FILES]/
    └── Ce dossier n'existe pas sur GitHub (c'est juste pour expliquer)
```

---

## Fichiers détail

### 📄 `README.md`
**Le point de départ pour quelqu'un qui découvre ton projet**

- Qu'est-ce que c'est (2-3 lignes)
- Pourquoi tu l'as fait (contexte personnel)
- Ce que ça fait (input → processing → output)
- Coût réel (0€)
- Comment ça marche (haut niveau + architecture)
- Prérequis
- Démarrage rapide (lien vers SETUP_GUIDE)
- Config détaillée
- Résultats réels de ton cas d'usage
- Points techniques importants
- Troubleshooting
- Améliorations possibles
- Notes pour recruteurs

**À lire quand :** Quelqu'un clique sur ton repo pour la première fois.

---

### 🚀 `SETUP_GUIDE.md`
**Les instructions pour vraiment faire marcher le truc**

Étape par étape :
1. Obtenir clé Gemini (2 min)
2. Créer Google Sheet (1 min)
3. Créer Google Apps Script (3 min)
4. Configurer Gmail (2 min)
5. Initialiser le système (6 min)

Après setup : utilisation quotidienne
Dépannage rapide
Options avancées

**À suivre quand :** Tu es prêt à mettre en place le système.

---

### 📋 `REPO_STRUCTURE.md`
**Ce fichier — overview de l'organisation**

Explique à quoi sert chaque fichier (ce que tu es en train de lire).

---

### 🔧 `job_tracker.gs`
**Le code principal — 600+ lignes de Google Apps Script**

Sections :
1. Configuration (CONFIG + PROFIL)
2. Setup (création feuille, dropdowns, couleurs)
3. Scan quotidien (fonction principale `runDailyJobScan`)
4. Extraction par IA (appel Gemini, parsing JSON)
5. Mode dégradé (extraction juste URL sans IA)
6. Utilitaires (détection source, nettoyage texte, déduplication)
7. Déclencheurs automatiques (cron job à 8h)

**À copier dans :** Google Apps Script (script.google.com)

---

### 📖 `CONFIG_EXAMPLE.js`
**4 exemples de profils personnalisés**

Montre comment adapter le profil pour :
1. Data Scientist expérimenté (Île-de-France)
2. UX/UI Designer junior (Berlin)
3. DevOps Senior (Suisse)
4. Growth Marketer en transition (Lisbonne)

Plus : tips pour un bon profil, comment adapter.

**À consulter quand :** Tu veux personnaliser le profil pour quelqu'un d'autre.

---

### 📜 `LICENSE`
**Licence MIT — tu permets à quiconque de copier/modifier/distribuer**

Boilerplate standard.

**À laisser là :** C'est de la paperasserie, mais important légalement.

---

### 🙈 `.gitignore`
**Ce qu'on ne commit JAMAIS**

- `.env` / `.env.local` (clés API)
- `.clasp.json` (credentials Google)
- Logs
- IDE files (.vscode, .idea)
- Fichiers temporaires

**Pourquoi :** Ton SHEET_ID, ta clé Gemini, etc. ne doivent jamais être en clair sur GitHub.

---

## Flux de quelqu'un qui lit ton repo

```
1. Clique sur le lien GitHub
   ↓
2. Lit le README (2-3 min)
   ↓
3. "Ça m'intéresse, comment je fais ?"
   ↓
4. Clique sur SETUP_GUIDE.md (suit étapes 1-5)
   ↓
5. Setup réussi, ton job tracker tourne
   ↓
6. Modifie CONFIG_EXAMPLE.js si besoin d'adapter à quelqu'un d'autre
   ↓
7. (Optional) Explore CONFIG_EXAMPLE.js pour des idées
```

---

## Pour GitHub : le premier commit

Quand tu postes sur GitHub, voici l'ordre recommandé :

```bash
cd /chemin/vers/repo
git init
git add .gitignore README.md SETUP_GUIDE.md LICENSE job_tracker.gs CONFIG_EXAMPLE.js REPO_STRUCTURE.md
git commit -m "Initial commit: Job Tracker AI automation"
git remote add origin https://github.com/[TOI]/job-tracker.git
git push -u origin main
```

GitHub va afficher le README automatiquement (c'est sa convention).

---

## Liens dans les fichiers

- **README.md** → renvoie à SETUP_GUIDE.md pour démarrage
- **README.md** → cite des problèmes techniques et renvoie à CONFIG_EXAMPLE.js
- **SETUP_GUIDE.md** → renvoie au README pour contexte
- Tous les fichiers MD respectent la structure Markdown standard

---

## Taille des fichiers (approx.)

| Fichier | Lignes | Poids |
|---------|--------|-------|
| README.md | 420 | 12 KB |
| SETUP_GUIDE.md | 380 | 11 KB |
| job_tracker.gs | 620 | 18 KB |
| CONFIG_EXAMPLE.js | 250 | 8 KB |
| LICENSE | 22 | 1 KB |
| .gitignore | 20 | 0.5 KB |
| REPO_STRUCTURE.md | 150 | 4 KB |
| **TOTAL** | **1840** | **54 KB** |

Très léger. Un repo facile à cloner et comprendre en 10 min.

---

## Ce qu'on a fait ici

✅ Nettoyé les données sensibles (SHEET_ID anonymisé)
✅ Documentation pro (README, SETUP_GUIDE)
✅ Code commenté et prêt production
✅ Exemples de profils adaptables
✅ License MIT
✅ .gitignore pour la sécurité
✅ Structure claire et logique

**Résultat :** Un repo GitHub professionnel, complet, réutilisable, qui raconte une bonne histoire. Parfait pour ton portfolio.
