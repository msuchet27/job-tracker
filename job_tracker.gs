/**
 * ============================================================================
 * JOB TRACKER — Maël Suchet — VERSION 100% GRATUITE
 * ============================================================================
 * Lit les alertes emploi reçues par email, en extrait les offres, les note
 * de 0 à 10 selon ton profil, supprime les doublons et remplit la Google Sheet.
 *
 * Coût total : 0 €.
 *   - Google Apps Script  : gratuit
 *   - Gmail + Sheets      : gratuit
 *   - API Gemini Flash    : palier gratuit, sans carte bancaire
 *
 * ORDRE D'EXÉCUTION (une seule fois, dans cet ordre) :
 *   1. setupSheet()          -> construit la feuille (en-têtes, menus, couleurs)
 *   2. saveApiKey()          -> enregistre ta clé Gemini (voir la fonction)
 *   3. testApi()             -> vérifie que la clé et le modèle répondent
 *   4. runDailyJobScan()     -> test complet sur tes vrais emails
 *   5. createDailyTrigger()  -> programme l'exécution automatique à 8h
 *
 * Guide complet : voir SETUP_GUIDE.md
 * ============================================================================
 */


// ============================================================================
// 1. CONFIGURATION — la seule partie que tu auras à modifier
// ============================================================================

const CONFIG = {
  // Récupère l'ID de ta Google Sheet (voir SETUP_GUIDE.md)
  // Format: https://docs.google.com/spreadsheets/d/[CET_ID]/edit
  SHEET_ID: 'REMPLACE_MOI_PAR_TON_ID_DE_SHEET',
  SHEET_NAME: 'Offres',
  HISTORY_SHEET: '_Historique',

  LABEL_SOURCE: 'Alertes Emploi',
  LABEL_DONE: 'Alertes Emploi/Traité',

  MAX_PAR_JOUR: 15,        // nombre max d'offres ajoutées par exécution
  SCORE_MINIMUM: 5,        // en dessous, l'offre est jetée
  MAX_EMAILS_PAR_RUN: 25,  // garde-fou : Apps Script coupe à 6 min d'exécution

  USE_AI: true,            // false = mode dégradé, extrait juste les liens

  // Modèles gratuits, du plus capable au plus rapide.
  // Si tu obtiens une erreur 404 sur le nom du modèle, essaie le suivant.
  MODELE: 'gemini-2.5-flash',
  // Alternatives : 'gemini-2.5-flash-lite', 'gemini-2.0-flash'

  PAUSE_ENTRE_APPELS_MS: 5000,  // respecte la limite de requêtes/minute du palier gratuit
  MAX_CHARS_PAR_EMAIL: 6000,
};


/**
 * ⚠️ IMPORTANT : Adapte ce profil avec tes données.
 *
 * C'est ce que l'IA lit pour noter les offres. C'est le vrai levier de qualité
 * de tout le système, bien plus que le code lui-même.
 *
 * Sois précis :
 * - Formation : diplômes, dates, GPA si pertinent
 * - Expérience : jobs + dates + résultats tangibles
 * - Outils : ce que tu maîtrises vs ce que tu apprends
 * - Postes : sois clair sur ce qui t'intéresse
 * - Contraintes dures : localisation, horaires, années d'expérience
 *
 * Exemple fourni ci-dessous (profil de Maël Suchet).
 */
const PROFIL = `
CANDIDAT : Maël Suchet, franco-américain, bilingue français/anglais.

FORMATION
- Licence en Management des Entreprises, San José State University (2022-2026)
- GPA 3,69/4,00, programme Honors, cum laude

EXPÉRIENCE
- Analyste en IA Générative chez NVIDIA, Santa Clara (sept. 2024 - mars 2026, ~18 mois) :
  évaluation et optimisation de 5 projets de modèles d'IA générative, benchmark LLM,
  contrôle qualité de données et d'annotations, rapports stratégiques au management.
- Consultant étudiant, Honors Program SJSU (2024-2025) : diagnostic stratégique d'un
  événement de 700 000 visiteurs, 468 questionnaires, 8 entretiens, modélisation d'un
  impact économique de 43,36 M$, 4 recommandations présentées à une direction générale.
- Athlète NCAA Division I water-polo, puis entraîneur de club.

OUTILS : IA générative, évaluation de modèles LLM, Tableau, NVivo, Placer.AI,
Claude, ChatGPT, Design Thinking, méthodologie Agile, analyse organisationnelle.
Pas de développement logiciel avancé. Notions de SQL et Python à consolider.

NIVEAU VISÉ : junior / débutant. 0-2 ans d'expérience professionnelle formelle.

POSTES RECHERCHÉS : data analyst, analyste de données, consultant (data, IA,
transformation digitale), business analyst, chargé d'études, tout poste orienté
intelligence artificielle. Fort intérêt pour les agents IA et l'automatisation
de processus en entreprise (en cours d'apprentissage, pas encore expert).

CONTRAINTES DURES
- Localisation : Bordeaux et sa périphérie (rayon 40 km) OU télétravail complet
  depuis la France. Toute autre localisation en présentiel = rejet.
- Joueur de water-polo professionnel : entraînement tous les soirs de 19h à 22h.
  Tout poste imposant du travail en soirée, de nuit, en horaires décalés,
  en weekend systématique ou avec de nombreux déplacements = rejet.
- Expérience exigée : rejet si l'annonce demande plus de 10 ans d'expérience.
- Type de contrat : ouvert (CDI, CDD, freelance, portage). L'objectif prioritaire
  est d'acquérir de l'expérience, pas le salaire.
`;


// ============================================================================
// 2. SETUP — à lancer une seule fois (voir SETUP_GUIDE.md)
// ============================================================================

const EN_TETES = [
  'Date découverte', 'Source', 'Entreprise', 'Poste', 'Ville', 'Mode',
  'Score /10', 'Lien', 'Postulé', 'Entretien', 'Statut', 'Notes'
];

function setupSheet() {
  if (CONFIG.SHEET_ID === 'REMPLACE_MOI_PAR_TON_ID_DE_SHEET') {
    throw new Error('Édite CONFIG.SHEET_ID avant de lancer setupSheet()');
  }

  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);

  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    sheet.setName(CONFIG.SHEET_NAME);
  }

  sheet.getRange(1, 1, 1, EN_TETES.length).setValues([EN_TETES]);

  sheet.getRange(1, 1, 1, EN_TETES.length)
       .setFontWeight('bold')
       .setBackground('#1f2937')
       .setFontColor('#ffffff')
       .setVerticalAlignment('middle');
  sheet.setRowHeight(1, 34);
  sheet.setFrozenRows(1);

  const largeurs = [120, 90, 180, 260, 130, 100, 80, 260, 90, 110, 130, 300];
  largeurs.forEach((w, i) => sheet.setColumnWidth(i + 1, w));

  const derniere = sheet.getMaxRows() - 1;
  applyDropdown(sheet, 9,  ['Non', 'Oui'], derniere);
  applyDropdown(sheet, 10, ['En attente', 'Oui', 'Non'], derniere);
  applyDropdown(sheet, 11,
    ['À traiter', 'Shortlist', 'Postulé', 'Relancé', 'Entretien', 'Refusé', 'Offre', 'Écarté'],
    derniere);

  const plage = sheet.getRange(2, 1, derniere, EN_TETES.length);
  sheet.setConditionalFormatRules([
    colorRule('=$K2="Offre"',     '#d1fae5', plage),
    colorRule('=$K2="Entretien"', '#dbeafe', plage),
    colorRule('=$K2="Refusé"',    '#f3f4f6', plage),
    colorRule('=$K2="Écarté"',    '#f3f4f6', plage),
    SpreadsheetApp.newConditionalFormatRule()
      .whenNumberGreaterThanOrEqualTo(8)
      .setBackground('#bbf7d0')
      .setRanges([sheet.getRange(2, 7, derniere, 1)])
      .build(),
  ]);

  let hist = ss.getSheetByName(CONFIG.HISTORY_SHEET);
  if (!hist) {
    hist = ss.insertSheet(CONFIG.HISTORY_SHEET);
    hist.getRange(1, 1, 1, 3).setValues([['clé', 'url', 'date']]);
    hist.hideSheet();
  }

  Logger.log('Setup terminé. La feuille est prête.');
}

function applyDropdown(sheet, col, valeurs, nbLignes) {
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(valeurs, true)
    .setAllowInvalid(false)
    .build();
  sheet.getRange(2, col, nbLignes, 1).setDataValidation(rule);
}

function colorRule(formule, couleur, plage) {
  return SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied(formule)
    .setBackground(couleur)
    .setRanges([plage])
    .build();
}


/**
 * Enregistre ta clé Gemini de façon sécurisée.
 *
 * Instructions (IMPORTANT):
 * 1. Va sur https://aistudio.google.com/apikey
 * 2. Crée une nouvelle clé API (palier gratuit)
 * 3. Copie la clé dans la variable "cle" ci-dessous (temporairement)
 * 4. Exécute cette fonction (elle stocke la clé de façon sécurisée)
 * 5. IMPORTANT : remets la variable "cle" à '' (vide) et sauvegarde
 *
 * La clé est maintenant dans Google Apps Script Properties (chiffré).
 * Elle n'apparaît jamais dans le code source, pas d'inquiétude à commiter.
 */
function saveApiKey() {
  const cle = '';   // <-- colle ta clé ici, lance, puis efface-la et sauvegarde
  if (!cle) throw new Error('Colle ta clé Gemini dans la variable "cle" avant de lancer.');
  PropertiesService.getScriptProperties().setProperty('GEMINI_API_KEY', cle);
  Logger.log('Clé enregistrée de façon sécurisée.');
}


/** Vérifie en 2 secondes que la clé et le nom du modèle sont bons. */
function testApi() {
  const r = appelGemini('Réponds uniquement : [{"entreprise":"Test","poste":"OK","ville":"Bordeaux","mode":"Remote","lien":"https://exemple.fr","score":7,"notes":"test"}]',
                        'Tu réponds en JSON.');
  Logger.log('Réponse API :');
  Logger.log(r);
}


// ============================================================================
// 3. LE SCAN QUOTIDIEN — c'est la fonction que le déclencheur appelle
// ============================================================================

function runDailyJobScan() {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  const hist = ss.getSheetByName(CONFIG.HISTORY_SHEET);
  if (!sheet || !hist) throw new Error('Lance setupSheet() d\'abord.');

  const labelSource = GmailApp.getUserLabelByName(CONFIG.LABEL_SOURCE);
  if (!labelSource) throw new Error('Label Gmail "' + CONFIG.LABEL_SOURCE + '" introuvable.');

  const labelDone = GmailApp.getUserLabelByName(CONFIG.LABEL_DONE)
                 || GmailApp.createLabel(CONFIG.LABEL_DONE);

  const filsATraiter = labelSource.getThreads(0, 100)
    .filter(fil => !fil.getLabels().some(l => l.getName() === CONFIG.LABEL_DONE))
    .slice(0, CONFIG.MAX_EMAILS_PAR_RUN);

  if (filsATraiter.length === 0) {
    Logger.log('Aucun nouvel email à traiter.');
    return;
  }
  Logger.log(filsATraiter.length + ' fil(s) à traiter.');

  const debut = Date.now();
  let offres = [];
  const filsTraites = [];

  for (const fil of filsATraiter) {
    // Sécurité : Apps Script coupe à 6 minutes. On s'arrête à 4m30 et on
    // laisse les emails restants pour la prochaine exécution.
    if (Date.now() - debut > 270000) {
      Logger.log('Limite de temps approchée, arrêt propre.');
      break;
    }

    for (const msg of fil.getMessages()) {
      const source = detectSource(msg.getFrom());
      const texte = nettoyerCorps(msg);
      if (texte.length < 200) continue;

      try {
        offres = offres.concat(
          CONFIG.USE_AI ? extraireAvecIA(texte, source) : extraireLiensSeuls(texte, source)
        );
      } catch (e) {
        Logger.log('Erreur sur un email (' + source + ') : ' + e.message);
      }
      if (CONFIG.USE_AI) Utilities.sleep(CONFIG.PAUSE_ENTRE_APPELS_MS);
    }
    filsTraites.push(fil);
  }

  Logger.log(offres.length + ' offre(s) extraite(s) avant filtrage.');

  // --- Déduplication ---
  const dejaVues = chargerHistorique(hist);
  const clesAjoutees = new Set();
  const nouvelles = [];

  offres.forEach(o => {
    if (!o || !o.entreprise || !o.poste) return;
    const cle = genererCle(o.entreprise, o.poste);
    if (dejaVues.has(cle) || clesAjoutees.has(cle)) return;
    if (CONFIG.USE_AI && Number(o.score) < CONFIG.SCORE_MINIMUM) return;
    clesAjoutees.add(cle);
    nouvelles.push(Object.assign(o, { cle: cle }));
  });

  nouvelles.sort((a, b) => (Number(b.score) || 0) - (Number(a.score) || 0));
  const retenues = nouvelles.slice(0, CONFIG.MAX_PAR_JOUR);
  Logger.log(retenues.length + ' offre(s) retenue(s) après dédoublonnage et filtrage.');

  // --- Écriture ---
  if (retenues.length > 0) {
    const aujourdhui = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd');

    const lignes = retenues.map(o => ([
      aujourdhui,
      o.source || '',
      o.entreprise || '',
      o.poste || '',
      o.ville || '',
      o.mode || '',
      o.score !== undefined && o.score !== '' ? Number(o.score) : '',
      o.lien || '',
      'Non',
      'En attente',
      'À traiter',
      o.notes || ''
    ]));

    sheet.getRange(sheet.getLastRow() + 1, 1, lignes.length, EN_TETES.length)
         .setValues(lignes);

    hist.getRange(hist.getLastRow() + 1, 1, retenues.length, 3)
        .setValues(retenues.map(o => ([o.cle, o.lien || '', aujourdhui])));
  }

  filsTraites.forEach(fil => fil.addLabel(labelDone));
  Logger.log('Terminé.');
}


// ============================================================================
// 4. EXTRACTION PAR IA — API Gemini, palier gratuit
// ============================================================================

function extraireAvecIA(texte, source) {
  const systemPrompt =
    'Tu es un assistant de recherche d\'emploi. On te donne le contenu brut d\'un email ' +
    'd\'alerte emploi. Tu dois en extraire les offres, puis les évaluer pour ce candidat.\n\n' +
    '=== PROFIL DU CANDIDAT ===\n' + PROFIL + '\n' +
    '=== RÈGLES ===\n' +
    '1. Extrais UNIQUEMENT les offres réellement présentes dans l\'email. N\'invente rien.\n' +
    '2. Le champ "lien" doit être une URL exacte trouvée dans l\'email, copiée sans ' +
    'modification, prise dans la liste des liens fournie en fin de message.\n' +
    '3. Écarte toute offre qui viole une contrainte dure du profil (localisation, ' +
    'horaires du soir, plus de 10 ans d\'expérience exigés).\n' +
    '4. Note chaque offre de 0 à 10 en pondérant : adéquation au niveau junior (30%), ' +
    'compatibilité avec l\'entraînement quotidien 19h-22h (20%), intérêt intellectuel du ' +
    'poste et absence de tâches répétitives (20%), qualité et réputation de l\'entreprise ' +
    '(15%), probabilité réaliste d\'obtenir un entretien après une candidature en ligne ' +
    'compte tenu de son profil (15%). Sois sévère : une note de 8 ou plus doit être rare.\n' +
    '5. "mode" vaut exactement "Remote", "Hybride", "Sur site" ou "Non précisé".\n' +
    '6. "notes" : une phrase courte, 15 mots maximum, justifiant la note.\n' +
    '7. Si aucune offre exploitable, renvoie un tableau vide.';

  const brut = appelGemini('Source : ' + source + '\n\n' + texte, systemPrompt);
  const offres = parserJson(brut);
  return offres.map(o => Object.assign(o, { source: source }));
}


/**
 * Appelle l'API Gemini. La clé passe par un en-tête HTTP et non par l'URL,
 * pour qu'elle n'apparaisse dans aucun journal.
 */
function appelGemini(userText, systemPrompt) {
  const cle = PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  if (!cle) throw new Error('Clé absente. Lance saveApiKey().');

  const url = 'https://generativelanguage.googleapis.com/v1beta/models/'
            + CONFIG.MODELE + ':generateContent';

  const payload = {
    system_instruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: 'user', parts: [{ text: userText }] }],
    generationConfig: {
      temperature: 0.2,
      maxOutputTokens: 8192,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            entreprise: { type: 'STRING' },
            poste:      { type: 'STRING' },
            ville:      { type: 'STRING' },
            mode:       { type: 'STRING' },
            lien:       { type: 'STRING' },
            score:      { type: 'NUMBER' },
            notes:      { type: 'STRING' }
          },
          required: ['entreprise', 'poste', 'lien', 'score']
        }
      }
    }
  };

  const options = {
    method: 'post',
    contentType: 'application/json',
    headers: { 'x-goog-api-key': cle },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  };

  for (let i = 0; i < 4; i++) {
    const r = UrlFetchApp.fetch(url, options);
    const code = r.getResponseCode();
    const corps = r.getContentText();

    if (code === 200) {
      const data = JSON.parse(corps);
      const cand = (data.candidates || [])[0];
      if (!cand || !cand.content) return '[]';
      return (cand.content.parts || []).map(p => p.text || '').join('');
    }

    // 429 = quota par minute atteint, 5xx = souci côté Google. On attend et on réessaie.
    if (code === 429 || code >= 500) {
      Utilities.sleep(8000 * Math.pow(2, i));
      continue;
    }
    throw new Error('HTTP ' + code + ' : ' + corps.slice(0, 300));
  }
  throw new Error('Échec après 4 tentatives (quota probablement atteint).');
}


function parserJson(brut) {
  if (!brut) return [];
  let t = String(brut).replace(/```json/gi, '').replace(/```/g, '').trim();
  const d = t.indexOf('[');
  const f = t.lastIndexOf(']');
  if (d === -1 || f === -1) return [];
  try {
    return JSON.parse(t.substring(d, f + 1));
  } catch (e) {
    Logger.log('JSON illisible : ' + t.slice(0, 200));
    return [];
  }
}


// ============================================================================
// 5. MODE DÉGRADÉ (USE_AI = false) — extrait juste les liens, sans notation
// ============================================================================

function extraireLiensSeuls(texte, source) {
  const motifs = {
    'Indeed':    /https?:\/\/[^\s"'<>]*indeed\.[^\s"'<>]+/gi,
    'HelloWork': /https?:\/\/[^\s"'<>]*hellowork\.[^\s"'<>]+/gi,
    'LinkedIn':  /https?:\/\/[^\s"'<>]*linkedin\.com\/jobs\/view\/[^\s"'<>]+/gi,
    'WTTJ':      /https?:\/\/[^\s"'<>]*welcometothejungle\.[^\s"'<>]+/gi
  };
  const motif = motifs[source] || /https?:\/\/[^\s"'<>]+/gi;
  const liens = [...new Set(texte.match(motif) || [])];

  return liens.slice(0, 20).map((lien, i) => ({
    entreprise: 'À vérifier',
    poste: 'Offre ' + source + ' #' + (i + 1),
    ville: '', mode: '', lien: lien, score: '',
    notes: 'Mode dégradé : ouvre le lien pour les détails.',
    source: source
  }));
}


// ============================================================================
// 6. UTILITAIRES
// ============================================================================

function detectSource(from) {
  const f = (from || '').toLowerCase();
  if (f.indexOf('indeed') > -1) return 'Indeed';
  if (f.indexOf('hellowork') > -1) return 'HelloWork';
  if (f.indexOf('linkedin') > -1) return 'LinkedIn';
  if (f.indexOf('welcometothejungle') > -1) return 'WTTJ';
  return 'Autre';
}

/** Récupère le texte de l'email en conservant les URL, qui vivent dans le HTML. */
function nettoyerCorps(msg) {
  let html = '';
  try { html = msg.getBody() || ''; } catch (e) { html = ''; }

  const liens = [...new Set(
    (html.match(/https?:\/\/[^\s"'<>]+/gi) || [])
      .filter(u => !/\.(png|jpg|jpeg|gif|css|js|svg)/i.test(u))
  )].slice(0, 60);

  let texte = html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<\/(p|div|tr|h[1-6]|li)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#39;|&rsquo;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, CONFIG.MAX_CHARS_PAR_EMAIL);

  return texte + '\n\n=== LIENS PRÉSENTS DANS CET EMAIL ===\n' + liens.join('\n');
}

/**
 * Clé de dédoublonnage : entreprise + poste normalisés.
 * On n'utilise pas l'URL : Indeed et LinkedIn ajoutent des paramètres de
 * tracking différents à chaque envoi pour une même offre.
 */
function genererCle(entreprise, poste) {
  const norm = s => (s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\b(h\/f|f\/h|m\/f|cdi|cdd|stage|alternance|junior|senior)\b/g, '')
    .replace(/[^a-z0-9]/g, '');
  return norm(entreprise) + '|' + norm(poste);
}

function chargerHistorique(hist) {
  const n = hist.getLastRow();
  if (n < 2) return new Set();
  return new Set(hist.getRange(2, 1, n - 1, 1).getValues().map(r => String(r[0])));
}


// ============================================================================
// 7. DÉCLENCHEUR AUTOMATIQUE
// ============================================================================

function createDailyTrigger() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'runDailyJobScan')
    .forEach(t => ScriptApp.deleteTrigger(t));

  ScriptApp.newTrigger('runDailyJobScan')
    .timeBased().atHour(8).nearMinute(0).everyDays(1).create();

  Logger.log('Déclencheur créé : tous les jours vers 8h.');
}

function deleteAllTriggers() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  Logger.log('Tous les déclencheurs supprimés.');
}
