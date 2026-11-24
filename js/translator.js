/* =========================================================
   Deadline Calculator — Bilingual Engine (FR/EN)
   - data-i18n attribute translation
   - Language selector with localStorage + navigator.language
   ========================================================= */

const lang = {
  fr: {
    /* Header / Nav */
    'site-title': 'Calculateur de Délais',
    'site-subtitle': 'Calculez vos délais, jours ouvrés et heures de travail',
    'nav-home': 'Accueil',
    'nav-business-days': 'Jours Ouvrés',
    'nav-working-hours': 'Heures de Travail',
    'nav-privacy': 'Confidentialité',
    'nav-terms': 'CGU',
    'nav-contact': 'Contact',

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

    /* Errors & Validation */
    'select-country': 'Sélectionnez le pays',
  },

  en: {
    /* Header / Nav */
    'site-title': 'Deadline Calculator',
    'site-subtitle': 'Calculate deadlines, business days and working hours',
    'nav-home': 'Home',
    'nav-business-days': 'Business Days',
    'nav-working-hours': 'Working Hours',
    'nav-privacy': 'Privacy',
    'nav-terms': 'Terms',
    'nav-contact': 'Contact',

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

    /* Errors & Validation */
    'select-country': 'Select country',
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
