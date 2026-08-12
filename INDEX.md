# Index — Où aller selon ton besoin

Utilise ce fichier pour trouver rapidement ce que tu cherches.

---

## 🎯 Je veux juste comprendre rapidement

1. Lis **[README.md](./README.md)** (5 min)
   → Qu'est-ce que c'est, pourquoi c'est cool, comment ça marche

2. Regarde la section "Démarrage rapide" → lien vers **[SETUP_GUIDE.md](./SETUP_GUIDE.md)**

---

## 🚀 Je veux faire marcher le truc

1. Suis **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** (15 min)
   → Étape 1 à 5, c'est fait

2. Si tu es bloqué, consulte la section "Dépannage"

3. Adapte **[CONFIG_EXAMPLE.js](./CONFIG_EXAMPLE.js)** si tu veux personnaliser le profil

---

## 📚 Je veux explorer le code

1. Ouvre **[job_tracker.gs](./job_tracker.gs)**
   → Sections numérotées, commentaires en français
   
2. Sections clés :
   - Configuration (CONFIG + PROFIL)
   - Extraction par IA
   - Déduplication
   - Utilitaires

3. Si tu veux adapter, regarde **[CONFIG_EXAMPLE.js](./CONFIG_EXAMPLE.js)** pour les exemples

---

## 📦 Je veux publier sur GitHub

1. Lis **[GITHUB_CHECKLIST.md](./GITHUB_CHECKLIST.md)** (5 min)
   → Security, code quality, documentation
   
2. Exécute la checklist

3. Suis les commandes git à la fin

---

## 💼 Je vais en parler en entretien

1. Lis **[INTERVIEW_TALKING_POINTS.md](./INTERVIEW_TALKING_POINTS.md)**
   → Story arc, points clés, questions possibles
   
2. Pratique l'opener (30 sec) et les points clés (3 min)

3. Prépare tes exemples concrets

---

## 🏗️ Je veux comprendre la structure

Lis **[REPO_STRUCTURE.md](./REPO_STRUCTURE.md)**
→ Overview de chaque fichier, flux du lecteur

---

## 🔐 Sécurité & Secrets

- ✓ `.gitignore` créé
- ✓ `job_tracker.gs` anonymisé (SHEET_ID = "REMPLACE_MOI_...")
- ✓ Aucune clé Gemini en clair
- ✓ Instructions pour stocker la clé de façon sécurisée

---

## 📊 Fichiers au coup d'œil

| Fichier | Quand le lire | Durée |
|---------|---------------|-------|
| README.md | D'abord | 5 min |
| SETUP_GUIDE.md | Pour implémenter | 15 min |
| job_tracker.gs | Pour explorer le code | 10-20 min |
| CONFIG_EXAMPLE.js | Pour personnaliser | 5 min |
| INTERVIEW_TALKING_POINTS.md | Avant un entretien | 5 min |
| REPO_STRUCTURE.md | Pour comprendre l'org | 3 min |
| GITHUB_CHECKLIST.md | Avant de push sur GitHub | 5 min |
| LICENSE | Pour les papiers | 1 min |
| .gitignore | Setup initial | 1 min |

---

## 🎓 Learning Path recommandé

### Pour toi (créateur) :
1. REPO_STRUCTURE.md (comprendre ce qu'on a fait)
2. GITHUB_CHECKLIST.md (avant de publier)
3. INTERVIEW_TALKING_POINTS.md (avant une discussion)

### Pour quelqu'un d'autre qui découvre :
1. README.md
2. SETUP_GUIDE.md (s'il veut implémenter)
3. CONFIG_EXAMPLE.js (s'il veut adapter)

---

## ⚡ Cas d'usage rapides

**"Je ne sais pas par où commencer"**
→ README.md → "Démarrage rapide" → SETUP_GUIDE.md

**"Mon code ne marche pas"**
→ job_tracker.gs (lire le code) + SETUP_GUIDE.md ("Dépannage")

**"Je veux copier ce système pour un pote"**
→ README.md (expliquer le concept) + CONFIG_EXAMPLE.js (adapter le profil)

**"Je dois expliquer ça à un recruteur"**
→ INTERVIEW_TALKING_POINTS.md

**"Je prépare le repo pour GitHub"**
→ GITHUB_CHECKLIST.md

---

## 🤔 Questions Fréquentes

**Q : Où je change la clé Gemini ?**
A : job_tracker.gs, fonction `saveApiKey()`, suis les instructions.

**Q : Comment je personnalise le profil ?**
A : job_tracker.gs, constante `PROFIL` en haut. Consulte CONFIG_EXAMPLE.js pour inspiration.

**Q : Pourquoi le code est en français ?**
A : C'est original, tu es francophone, et ça aide les francophones à contribuer. OK pour GitHub.

**Q : Je peux utiliser ça pour un service payant ?**
A : MIT License = oui, libre de copier/modifier/vendre. Pas d'obligation d'attribuer.

**Q : Combien ça coûte vraiment ?**
A : 0€. Paliers gratuits Google Apps Script, Gmail API, Sheets API, Gemini API.

**Q : J'ai besoin de modifier le code pour mon usage ?**
A : README.md → Config détaillée. Sinon, CONFIG_EXAMPLE.js pour inspiration.

---

## 📞 Support rapide

| Problème | Fichier à consulter |
|----------|-------------------|
| "Je sais pas comment démarrer" | README.md |
| "Comment j'implemente ?" | SETUP_GUIDE.md |
| "Ça marche pas" | SETUP_GUIDE.md ("Dépannage") |
| "Je veux changer le profil" | CONFIG_EXAMPLE.js |
| "Comment j'explique ça ?" | INTERVIEW_TALKING_POINTS.md |
| "Avant de publier" | GITHUB_CHECKLIST.md |
| "Structure du repo" | REPO_STRUCTURE.md |

---

**Prêt à démarrer ? Vise README.md puis SETUP_GUIDE.md. 🚀**
