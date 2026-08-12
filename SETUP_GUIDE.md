# SETUP GUIDE — Job Tracker

**Durée totale : ~15 minutes**

Ce guide t'accompagne de zéro à "premier scan" en 5 étapes.

---

## Étape 1 : Obtenir une clé API Gemini (2 min)

### 1.1 Accès
Va sur : https://aistudio.google.com/apikey

Connecte-toi avec le même compte Google que Gmail/Sheets.

### 1.2 Créer une clé
1. Clique sur le bouton bleu "Create API key"
2. Choisis le projet Google Cloud (si demandé, laisse le projet par défaut)
3. La clé s'affiche à l'écran. **Copie-la** (c'est une longue chaîne de caractères).

### 1.3 Vérifier les limites (important)
- Palier gratuit Gemini : 15 requêtes/minute, 1 million tokens/jour
- Aucune carte bancaire requise
- Pas de facturation surprise

**Garde bien cette clé secrète** — tu l'utiliseras une seule fois, puis elle sera chiffrée.

---

## Étape 2 : Créer une Google Sheet vierge (1 min)

### 2.1 Accès
Va sur : https://sheets.google.com

### 2.2 Nouvelle feuille
1. Clique sur le "+" ou "Créer une feuille vierge"
2. Nomme-la : `Job Tracker` (ou ce que tu veux)
3. Ouvre-la

### 2.3 Récupérer l'ID
L'URL ressemble à :
```
https://docs.google.com/spreadsheets/d/[CET_TRUC]/edit
                                       ^^^^^^^^
```

**Copie le truc entre `/d/` et `/edit`** — c'est ton `SHEET_ID`.

---

## Étape 3 : Créer un Google Apps Script (3 min)

### 3.1 Accès
Va sur : https://script.google.com

### 3.2 Nouveau projet
1. Clique sur "Nouveau projet"
2. Renomme-le : `Job Tracker` (dans le champ en haut à gauche)
3. Attends que ça charge

### 3.3 Copier le code
1. Dans l'éditeur, sélectionne tout (Ctrl+A)
2. Supprime le code vide
3. **Copie tout le contenu de `job_tracker.gs`** (le fichier du repo)
4. Colle-le dans l'éditeur
5. Clique sur "Enregistrer" (Ctrl+S)

### 3.4 Configurer les constantes
En haut du fichier, modifie :

```javascript
const CONFIG = {
  SHEET_ID: 'TON_ID_ICI',  // Mets l'ID que tu as copié à l'étape 2.3
  LABEL_SOURCE: 'Alertes Emploi',  // Le label Gmail où tu forwarde tes alertes
  // Autres paramètres : laisse par défaut pour commencer
};
```

**Important** : assure-toi que `LABEL_SOURCE` correspond exactement au nom du label Gmail que tu vas créer à l'étape 4.

Sauvegarde (Ctrl+S).

---

## Étape 4 : Configurer Gmail (2 min)

### 4.1 Créer un label
1. Va sur Gmail : https://mail.google.com
2. À gauche, clique sur "Autres labels" → "Créer un label"
3. Nomme-le exactement : `Alertes Emploi`
4. Clique sur "Créer"

### 4.2 Router tes alertes vers ce label
Tu as deux options :

**Option A : Filtres Gmail (facile)**
1. Ouvre un email d'alerte emploi (Indeed, LinkedIn, etc.)
2. Clique sur le menu "..." → "Créer un filtre"
3. Remplis les conditions (ex. : "from:alert.indeed.com")
4. Clique sur "Créer un filtre"
5. Coche "Appliquer le label" → sélectionne `Alertes Emploi`
6. Clique sur "Créer un filtre"

Répète pour chaque source.

**Option B : Forward (si tu as plusieurs adresses email)**
Configure tes sources pour envoyer directement à ton adresse Gmail que tu utilises pour ce projet.

### 4.3 Vérifier
Tu dois avoir au moins quelques emails dans le label `Alertes Emploi`. Si ce label est vide, le script n'aura rien à scanner.

---

## Étape 5 : Initialiser le système (6 min)

### 5.1 Enregistrer ta clé API
Retour dans Google Apps Script : https://script.google.com (ton projet Job Tracker)

1. Trouve la fonction `saveApiKey()`
2. Edite la ligne :
   ```javascript
   const cle = '';
   ```
   En :
   ```javascript
   const cle = 'COLLE_TA_CLE_GEMINI_ICI';
   ```
3. Sélectionne la fonction `saveApiKey` (déroulant en haut à droite)
4. Clique sur le bouton play "Exécuter"
5. Gmail demandera une autorisation "Google Apps Script veut accéder à..." → approuve
6. Attends que l'exécution finisse (regardez les logs en bas)
7. **IMPORTANT** : Revenez à la ligne `const cle = ''` et **laisse-la vide**
8. Sauvegarde (Ctrl+S)

✅ La clé est maintenant stockée de façon sécurisée dans les propriétés du projet. Elle n'apparaît jamais en clair.

### 5.2 Tester l'API
1. Sélectionne la fonction `testApi` (déroulant)
2. Clique sur play "Exécuter"
3. Regarde les logs (onglet "Journaux d'exécution" en bas)

Si tu vois une réponse JSON avec `{"entreprise":"Test"...}` : ✅ c'est bon !

Si tu vois une erreur HTTP 404 : le modèle a changé. Edite `MODELE` en haut du code et essaie `'gemini-2.0-flash'`.

### 5.3 Initialiser la feuille
1. Sélectionne la fonction `setupSheet`
2. Clique sur play "Exécuter"
3. Les logs vont dire "Setup terminé."
4. Va vérifier ta Google Sheet : tu dois voir les colonnes (Date découverte, Source, Entreprise, etc.) avec un header noir/blanc.

✅ Si la feuille s'est remplie correctement, tout fonctionne.

### 5.4 Premier scan complet
1. Sélectionne la fonction `runDailyJobScan`
2. Clique sur play "Exécuter"
3. Ça va traiter tous les emails de ton label "Alertes Emploi"
4. Regarde les logs pour voir le nombre d'offres trouvées

Retourne à ta Google Sheet : tu dois voir les offres qui se sont remplies automatiquement.

⚠️ **Si aucune offre n'apparaît** :
- Vérifie que tu as des emails dans le label "Alertes Emploi"
- Les emails sont peut-être trop courts ou sans URL
- Ajoute un log temporaire dans `extraireAvecIA()` pour déboguer

### 5.5 Activer l'automatisation quotidienne
1. Sélectionne la fonction `createDailyTrigger`
2. Clique sur play "Exécuter"
3. Les logs diront "Déclencheur créé : tous les jours vers 8h."

✅ À partir de maintenant, le scan va se lancer automatiquement chaque jour à 8h (heure de ton serveur).

**Si tu veux vérifier le déclencheur** :
- Va dans l'éditeur → menu "Exécutions" (icône d'horloge à gauche)
- Tu vas voir l'historique d'exécutions (les erreurs, si besoin)

---

## Après le setup : utilisation quotidienne

### Le flux
1. Tes alertes emploi arrivent → elles sont filtrées vers le label "Alertes Emploi"
2. Chaque matin à 8h → le script s'exécute automatiquement
3. Les nouvelles offres (score ≥ 5) sont ajoutées à ta Google Sheet
4. Tu ouvres la feuille → tu vois les offres triées par score
5. Tu marques "Postulé" → tu posules → tu marques "Entretien" ou "Refusé" et le statut évolue

### Colonnes à remplir
- **Postulé** : Non/Oui (tu l'as vraiment postulée ?)
- **Entretien** : En attente / Oui / Non
- **Statut** : À traiter / Shortlist / Postulé / Relancé / Entretien / Refusé / Offre / Écarté
- **Notes perso** : ce que TU veux ajouter

### Modifier le profil
Si ton profil change (nouvelle expérience, nouvelles contraintes), édite la constante `PROFIL` en haut du code. Le prochain scan va scorer différemment.

```javascript
const PROFIL = `
CANDIDAT : [TOI]
FORMATION : [...]
...
`;
```

Puis sauvegarde et les futurs scans utiliseront ton nouveau profil.

---

## Dépannage rapide

| Problème | Solution |
|----------|----------|
| "Label introuvable" | Vérifie que ton label Gmail s'appelle **exactement** `Alertes Emploi` (respect de la casse) |
| "Clé absente" | Exécute `saveApiKey()` correctement (voir 5.1) |
| HTTP 404 sur le modèle | Le modèle Gemini a changé. Essaie `'gemini-2.0-flash'` dans `MODELE` |
| Aucune offre extraite | Les emails sont peut-être vides ou sans URL. Teste avec un email d'Indeed manuel. |
| "Erreur 403 Sheets" | Assure-toi que tu as les droits d'écriture sur la Google Sheet. |
| Le script timeout (>6min) | C'est normal. Apps Script coupe après 6min. Reduces `MAX_EMAILS_PAR_RUN` à 10. |
| Offres dupliquées | Rare (il y a une déduplication), mais si ça arrive, supprime la ligne et réexécute le scan. |

---

## Options avancées

### Réduire la sévérité du scoring
Si tu trouves que le système écarte trop d'offres, diminue `SCORE_MINIMUM` :
```javascript
SCORE_MINIMUM: 4  // au lieu de 5
```

### Augmenter le nombre d'offres par jour
```javascript
MAX_PAR_JOUR: 25  // au lieu de 15
```

### Mode dégradé (sans IA)
Si tu ne veux pas utiliser Gemini (ou tu dépassas la limite):
```javascript
USE_AI: false
```
→ le script extrait juste les URLs sans scoring.

### Changer l'heure du trigger
Pour lancer à 9h au lieu de 8h :
1. Menu "Exécutions" (horloge à gauche)
2. Supprime le déclencheur "runDailyJobScan"
3. Édite la fonction `createDailyTrigger()` et change `.atHour(8)` en `.atHour(9)`
4. Réexécute `createDailyTrigger()`

---

## Support

**Erreurs Apps Script** :
- Onglet "Journaux d'exécution" (en bas)
- Google Cloud Console (si besoin d'infos API)

**Erreurs Gemini** :
- Regarde les logs pour le code HTTP (429 = quota, 404 = modèle inexistant)
- Les erreurs sont temporaires en général

**Questions** :
- Ouvre une issue sur le repo
- Ou contacte-moi directement

---

C'est bon ! Tu es prêt. Teste chaque étape une par une et ça devrait marcher. 🚀
