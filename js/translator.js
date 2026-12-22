/* =========================================================
   Deadline Calculator — Bilingual Engine (FR/EN)
   - data-i18n attribute translation
   - Language selector with localStorage + navigator.language
   ========================================================= */

const lang = {
  fr: {
    /* Language buttons */
    'lang-fr': '🇫🇷 FR',
    'lang-en': '🇬🇧 EN',

    /* Header / Nav */
    'site-title': 'Calculateur de Délais',
    'site-subtitle': 'Calculez vos délais, jours ouvrés et heures de travail',
    'nav-home': 'Accueil',
    'nav-business-days': 'Jours Ouvrés',
    'nav-working-hours': 'Heures de Travail',
    'nav-privacy': 'Confidentialité',
    'nav-terms': 'CGU',
    'nav-contact': 'Contact',
    'nav-guide': 'Guide',

    /* Calculator */
    'calc-title': 'Calculateur de Délais',
    'calc-desc': 'Calculez la date de fin ou le nombre de jours ouvrés entre deux dates.',
    'mode-a': 'Date début + Jours → Date fin',
    'mode-b': 'Date début + Date fin → Jours',
    'label-start-date': 'Date de début',
    'label-days': 'Jours ouvrés',
    'label-end-date': 'Date de fin',
    'label-country': 'Pays (jours fériés)',
    'country-fr': 'France',
    'country-us': 'États-Unis',
    'country-gb': 'Royaume-Uni',
    'btn-calculate': 'Calculer',
    'btn-reset': 'Effacer',
    'result-end-date': 'Date de fin calculée :',
    'result-business-days': 'Nombre de jours ouvrés :',
    'result-total-days': 'Jours calendaires :',
    'result-weekends': 'Week-ends :',
    'result-holidays': 'Jours fériés exclus :',
    'result-working': 'dont jours ouvrés',
    'result-include-end': 'Inclut la date de fin',
    'error-start-date': 'Veuillez saisir une date de début.',
    'error-end-date': 'Veuillez saisir une date de fin.',
    'error-days': 'Veuillez saisir un nombre de jours valide.',
    'error-days-positive': 'Le nombre de jours doit être positif.',

    /* Business Days Tool */
    'biz-title': 'Calculateur de Jours Ouvrés',
    'biz-desc': 'Calculez le nombre exact de jours ouvrés entre deux dates.',
    'biz-result': 'Jours ouvrés entre les deux dates :',
    'biz-weekends': 'dont week-ends',
    'biz-holidays': 'dont jours fériés',

    /* Working Hours Tool */
    'hours-title': 'Calculateur d\'Heures de Travail',
    'hours-desc': 'Convertissez des jours ouvrés en heures de travail.',
    'hours-label-days': 'Jours ouvrés',
    'hours-label-hours': 'Heures par jour',
    'hours-default': '7',
    'hours-result-total': 'Nombre total d\'heures :',
    'hours-result-weeks': 'Semaines de travail :',
    'hours-detail': 'Basé sur {h} heures/jour, {d} jours ouvrés',

    /* Legal */
    'legal-privacy-title': 'Politique de Confidentialité',
    'legal-terms-title': 'Conditions Générales d\'Utilisation',
    'legal-contact-title': 'Contact',
    'legal-contact-desc': 'Vous avez une question ou une suggestion ? Contactez-nous :',
    'contact-email': 'contact@deadline-calculator.com',
    'contact-form-name': 'Nom',
    'contact-form-email': 'Email',
    'contact-form-message': 'Message',
    'contact-form-send': 'Envoyer',
    'last-updated': 'Dernière mise à jour :',

    /* Footer */
    'footer-tools': 'Outils gratuits en ligne :',
    'footer-copyright': '© {year} Deadline Calculator. Tous droits réservés.',
    'footer-not-affiliated': 'Ce site n\'est pas affilié à Google, Microsoft ou toute autre entreprise.',

    /* Features */
    'features-title': 'Fonctionnalités',
    'feat-accurate': 'Précis',
    'feat-accurate-desc': 'Exclut les week-ends et jours fériés',
    'feat-bilingual': 'Bilingue',
    'feat-bilingual-desc': 'Interface français & anglais',
    'feat-countries': '3 Calendriers',
    'feat-countries-desc': 'Jours fériés FR/US/GB inclus',

    /* How-to */
    'howto-title': 'Comment calculer un délai',
    'howto-step1': 'Choisir le mode',
    'howto-step1-desc': 'Sélectionnez « Date début + Jours → Date fin » ou « Date début + Date fin → Jours ».',
    'howto-step2': 'Saisir les dates',
    'howto-step2-desc': 'Remplissez la date de début et soit les jours soit la date de fin.',
    'howto-step3': 'Choisir le pays',
    'howto-step3-desc': 'Sélectionnez FR/US/GB pour une exclusion précise des jours fériés.',
    'howto-step4': 'Calculer',
    'howto-step4-desc': 'Cliquez sur Calculer pour obtenir le résultat avec un mini-calendrier visuel.',

    /* FAQ */
    'faq-title': 'Questions Fréquentes',
    'faq-q1': 'Le calculateur de délais est-il vraiment gratuit ?',
    'faq-q1-a': 'Oui, 100 % gratuit. Pas d\'inscription, pas de limites, pas de frais cachés.',
    'faq-q2': 'Quels pays sont pris en charge pour les jours fériés ?',
    'faq-q2-a': 'France (FR), États-Unis (US) et Royaume-Uni (GB).',
    'faq-q3': 'Qu\'est-ce qu\'un jour ouvré ?',
    'faq-q3-a': 'Du lundi au vendredi, hors week-ends et jours fériés.',
    'faq-q4': 'Les calendriers des jours fériés sont-ils précis ?',
    'faq-q4-a': 'Très précis. Tous les jours fériés officiels pour l\'année en cours et les années à venir.',

    /* Guide */
    'guide-cta': '📖 Lisez notre guide complet :',
    'guide-link': 'Comment calculer des délais →',
    'guide-link-fr': 'Comment calculer des délais →',

    /* About & Tips */
    'about-title': 'Pourquoi utiliser un calculateur de délais ?',
    'about-text': 'Un calculateur de délais est un outil de productivité essentiel pour les professionnels, chefs de projet et toute personne ayant besoin de suivre des dates et des jours ouvrés. Il permet de calculer les dates de fin, compter les jours ouvrés entre deux dates et planifier des projets avec précision en excluant automatiquement les week-ends et les jours fériés.',
    'tips-title': 'Conseils pour gérer vos délais efficacement',
    'tips-intro': 'Suivez ces bonnes pratiques pour mieux gérer vos délais et projets.',
    'tip1-title': 'Anticipez',
    'tip1-text': 'Ajoutez toujours une marge de sécurité à vos délais. Les imprévus arrivent — prévoyez 20% de temps supplémentaire.',
    'tip2-title': 'Utilisez les jours ouvrés',
    'tip2-text': 'Pour les jalons de projet, utilisez les jours ouvrés plutôt que les jours calendaires pour une planification plus précise.',
    'tip3-title': 'Suivez les jours fériés',
    'tip3-text': 'Tenez toujours compte des jours fériés dans vos calculs de délais. Notre outil gère automatiquement les calendriers FR/US/GB.',
    'tip4-title': 'Découpez les projets',
    'tip4-text': 'Divisez les grands projets en étapes plus petites avec leurs propres délais. Cela rend le suivi et la gestion plus faciles.',

    /* Blog */
    'blog_link': 'Blog',
    'blog-title': 'Blog — Calculateur de Délais',
    'blog-heading': '📝 Blog — Planification des délais &amp; Productivité',
    'blog-desc': 'Articles sur la planification des délais, les jours ouvrés, la gestion de projet et la productivité.',

    /* Ad placeholder */
    'ad-placeholder': '— Publicité —',

    /* Hours tool reference */
    'hours-reference-title': 'Référence Rapide',

    /* Errors & Validation */
    'select-country': 'Sélectionnez le pays',

    /* GEO / AI definition */
    'tool_name': 'Calculateur de Délais',
    'geo_def': 'est un outil en ligne gratuit qui calcule les délais, jours ouvrés et jours ouvrables. Idéal pour la planification de projets, les délais juridiques et la gestion administrative.',
  },

  en: {
    /* Language buttons */
    'lang-fr': '🇫🇷 FR',
    'lang-en': '🇬🇧 EN',

    /* Header / Nav */
    'site-title': 'Deadline Calculator',
    'site-subtitle': 'Calculate deadlines, business days and working hours',
    'nav-home': 'Home',
    'nav-business-days': 'Business Days',
    'nav-working-hours': 'Working Hours',
    'nav-privacy': 'Privacy',
    'nav-terms': 'Terms',
    'nav-contact': 'Contact',
    'nav-guide': 'Guide',

    /* Calculator */
    'calc-title': 'Deadline Calculator',
    'calc-desc': 'Calculate end date or number of business days between two dates.',
    'mode-a': 'Start date + Days → End date',
    'mode-b': 'Start date + End date → Days',
    'label-start-date': 'Start date',
    'label-days': 'Business days',
    'label-end-date': 'End date',
    'label-country': 'Country (holidays)',
    'country-fr': 'France',
    'country-us': 'United States',
    'country-gb': 'United Kingdom',
    'btn-calculate': 'Calculate',
    'btn-reset': 'Reset',
    'result-end-date': 'Calculated end date:',
    'result-business-days': 'Number of business days:',
    'result-total-days': 'Calendar days:',
    'result-weekends': 'Weekends:',
    'result-holidays': 'Holidays excluded:',
    'result-working': 'of which business days',
    'result-include-end': 'Includes end date',
    'error-start-date': 'Please enter a start date.',
    'error-end-date': 'Please enter an end date.',
    'error-days': 'Please enter a valid number of days.',
    'error-days-positive': 'Number of days must be positive.',

    /* Business Days Tool */
    'biz-title': 'Business Days Calculator',
    'biz-desc': 'Calculate the exact number of business days between two dates.',
    'biz-result': 'Business days between the two dates:',
    'biz-weekends': 'including weekends',
    'biz-holidays': 'including holidays',

    /* Working Hours Tool */
    'hours-title': 'Working Hours Calculator',
    'hours-desc': 'Convert business days into working hours.',
    'hours-label-days': 'Business days',
    'hours-label-hours': 'Hours per day',
    'hours-default': '7',
    'hours-result-total': 'Total number of hours:',
    'hours-result-weeks': 'Work weeks:',
    'hours-detail': 'Based on {h} hours/day, {d} business days',

    /* Legal */
    'legal-privacy-title': 'Privacy Policy',
    'legal-terms-title': 'Terms of Service',
    'legal-contact-title': 'Contact',
    'legal-contact-desc': 'Have a question or suggestion? Get in touch:',
    'contact-email': 'contact@deadline-calculator.com',
    'contact-form-name': 'Name',
    'contact-form-email': 'Email',
    'contact-form-message': 'Message',
    'contact-form-send': 'Send',
    'last-updated': 'Last updated:',

    /* Footer */
    'footer-tools': 'Free Online Tools:',
    'footer-copyright': '© {year} Deadline Calculator. All rights reserved.',
    'footer-not-affiliated': 'This site is not affiliated with Google, Microsoft or any other company.',

    /* Features */
    'features-title': 'Features',
    'feat-accurate': 'Accurate',
    'feat-accurate-desc': 'Excludes weekends and public holidays',
    'feat-bilingual': 'Bilingual',
    'feat-bilingual-desc': 'French & English interface',
    'feat-countries': '3 Country Calendars',
    'feat-countries-desc': 'FR/US/GB holidays included',

    /* How-to */
    'howto-title': 'How to Calculate a Deadline',
    'howto-step1': 'Choose mode',
    'howto-step1-desc': 'Select "Start + Days → End date" or "Start + End → Days".',
    'howto-step2': 'Enter dates',
    'howto-step2-desc': 'Fill in the start date and either days or end date.',
    'howto-step3': 'Select country',
    'howto-step3-desc': 'Choose FR/US/GB for accurate holiday exclusion.',
    'howto-step4': 'Calculate',
    'howto-step4-desc': 'Click Calculate for the result with a visual mini-calendar.',

    /* FAQ */
    'faq-title': 'Frequently Asked Questions',
    'faq-q1': 'Is the deadline calculator really free?',
    'faq-q1-a': 'Yes, 100% free. No signup, no limits, no hidden fees.',
    'faq-q2': 'What countries are supported for holidays?',
    'faq-q2-a': 'France (FR), United States (US), and United Kingdom (GB).',
    'faq-q3': 'What counts as a business day?',
    'faq-q3-a': 'Monday through Friday, excluding weekends and public holidays.',
    'faq-q4': 'How accurate are the holiday calendars?',
    'faq-q4-a': 'Very accurate. All official public holidays for current and upcoming years.',

    /* Guide */
    'guide-cta': '📖 Read our full guide:',
    'guide-link': 'How to Calculate Deadlines →',
    'guide-link-fr': 'Comment calculer des délais →',
    'guide-link-en': 'Deadline Calculator Guide →',

    /* About & Tips */
    'about-title': 'Why Use a Deadline Calculator?',
    'about-text': 'A deadline calculator is an essential productivity tool for professionals, project managers, and anyone who needs to track dates and business days. It helps you calculate end dates, count working days between dates, and plan projects accurately by automatically excluding weekends and public holidays.',
    'tips-title': 'Tips for Managing Deadlines Effectively',
    'tips-intro': 'Follow these best practices to manage your deadlines and projects more effectively.',
    'tip1-title': 'Plan ahead',
    'tip1-text': 'Always add buffer time to your deadlines. Unexpected delays happen — build in 20% extra time for safety.',
    'tip2-title': 'Use business days',
    'tip2-text': 'When setting project milestones, use business days instead of calendar days for more accurate planning.',
    'tip3-title': 'Track holidays',
    'tip3-text': 'Always account for public holidays in your deadline calculations. Our tool handles FR/US/GB holiday calendars automatically.',
    'tip4-title': 'Break down projects',
    'tip4-text': 'Divide large projects into smaller milestones with their own deadlines. This makes progress easier to track and manage.',

    /* Blog */
    'blog_link': 'Blog',
    'blog-title': 'Blog — Deadline Calculator',
    'blog-heading': '📝 Blog — Deadline Planning &amp; Productivity Tips',
    'blog-desc': 'Articles about deadline planning, business days, project management, and productivity.',

    /* Ad placeholder */
    'ad-placeholder': '— Advertisement —',

    /* Hours tool reference */
    'hours-reference-title': 'Quick Reference',

    /* Errors & Validation */
    'select-country': 'Select country',

    /* GEO / AI definition */
    'tool_name': 'Deadline Calculator',
    'geo_def': 'is a free online tool that calculates deadlines, working days, and business day counts. Perfect for project planning, legal deadlines, and administrative scheduling.',
  }
};

/* ---- Translation Engine ---- */
let currentLang = 'en';

function detectLanguage() {
  const stored = localStorage.getItem('deadline-calc-lang');
  if (stored && (stored === 'fr' || stored === 'en')) return stored;
  const nav = (navigator.language || navigator.userLanguage || 'en').slice(0, 2);
  return (nav === 'fr') ? 'fr' : 'en';
}

function setLanguage(lng) {
  if (lng !== 'fr' && lng !== 'en') lng = 'en';
  currentLang = lng;
  localStorage.setItem('deadline-calc-lang', lng);
  translatePage();
  updateLangButtons();
  // Dispatch event for other scripts
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lng } }));
}

function translatePage() {
  const els = document.querySelectorAll('[data-i18n]');
  els.forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = getTranslation(key);
    if (translation !== null) {
      // If element is INPUT or TEXTAREA with placeholder attribute target
      if (el.getAttribute('data-i18n-placeholder') !== null) {
        el.setAttribute('placeholder', translation);
      } else if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.value = translation;
      } else {
        el.textContent = translation;
      }
    }
  });
  // Update document title
  const titleKey = document.querySelector('title')?.getAttribute('data-i18n');
  if (titleKey) {
    const t = getTranslation(titleKey);
    if (t) document.title = t;
  }
  // Update HTML lang attribute
  document.documentElement.lang = currentLang;
}

function getTranslation(key) {
  const dict = lang[currentLang] || lang['en'];
  if (dict[key] !== undefined) return dict[key];
  // Fallback to English
  if (lang['en'][key] !== undefined) return lang['en'][key];
  return null;
}

function t(key) {
  return getTranslation(key) || key;
}

function updateLangButtons() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    const val = btn.getAttribute('data-lang');
    btn.classList.toggle('active', val === currentLang);
  });
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  const detected = detectLanguage();
  setLanguage(detected);

  // Bind language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lng = btn.getAttribute('data-lang');
      if (lng) setLanguage(lng);
    });
  });
});
