/* =========================================================
   Deadline Calculator — Core Algorithm
   - Business days (Mon-Fri, excl weekends)
   - Fixed holidays for FR, US, GB
   - Mode A: start date + N business days → end date
   - Mode B: start date + end date → N business days
   - Visual mini-calendar
   ========================================================= */

/* ---- Holiday Definitions ---- */

const HOLIDAYS = {
  FR: [
    { m: 0,  d: 1,  name: "Jour de l'An" },
    { m: 4,  d: 1,  name: "Fête du Travail" },
    { m: 4,  d: 8,  name: "Victoire 1945" },
    { m: 6,  d: 14, name: "Fête Nationale" },
    { m: 7,  d: 15, name: "Assomption" },
    { m: 10, d: 1,  name: "Toussaint" },
    { m: 10, d: 11, name: "Armistice" },
    { m: 11, d: 25, name: "Noël" },
    { m: 11, d: 26, name: "Saint-Étienne" },
  ],
  US: [
    { m: 0,  d: 1,  name: "New Year's Day" },
    { m: 6,  d: 4,  name: "Independence Day" },
    { m: 10, d: 11, name: "Veterans Day" },
    { m: 11, d: 25, name: "Christmas Day" },
  ],
  GB: [
    { m: 0,  d: 1,  name: "New Year's Day" },
    { m: 11, d: 25, name: "Christmas Day" },
    { m: 11, d: 26, name: "Boxing Day" },
  ]
};

/* Floating holidays — nth weekday of a month */
function getNthWeekdayOfMonth(year, month, weekday, n) {
  // weekday: 0=Sun, 1=Mon...  n: 1=first, -1=last
  const first = new Date(year, month, 1);
  let count = 0;
  let result = null;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  if (n > 0) {
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(year, month, d);
      if (dt.getDay() === weekday) {
        count++;
        if (count === n) { result = d; break; }
      }
    }
  } else {
    // n === -1 → last
    for (let d = daysInMonth; d >= 1; d--) {
      const dt = new Date(year, month, d);
      if (dt.getDay() === weekday) {
        result = d; break;
      }
    }
  }
  return result;
}

function getFloatingHolidays(year) {
  const h = [];
  // US: MLK Day — 3rd Monday of January
  const mlk = getNthWeekdayOfMonth(year, 0, 1, 3);
  if (mlk) h.push({ m: 0, d: mlk, name: "Martin Luther King Jr. Day" });
  // US: Presidents' Day — 3rd Monday of February
  const pres = getNthWeekdayOfMonth(year, 1, 1, 3);
  if (pres) h.push({ m: 1, d: pres, name: "Presidents' Day" });
  // US: Memorial Day — last Monday of May
  const mem = getNthWeekdayOfMonth(year, 4, 1, -1);
  if (mem) h.push({ m: 4, d: mem, name: "Memorial Day" });
  // US: Labor Day — 1st Monday of September
  const lab = getNthWeekdayOfMonth(year, 8, 1, 1);
  if (lab) h.push({ m: 8, d: lab, name: "Labor Day" });
  // US: Thanksgiving — 4th Thursday of November
  const thanks = getNthWeekdayOfMonth(year, 10, 4, 4);
  if (thanks) h.push({ m: 10, d: thanks, name: "Thanksgiving" });
  // GB: Early May Bank Holiday — 1st Monday of May
  const mayBH = getNthWeekdayOfMonth(year, 4, 1, 1);
  if (mayBH) h.push({ m: 4, d: mayBH, name: "Early May Bank Holiday" });
  // GB: Spring Bank Holiday — last Monday of May
  const springBH = getNthWeekdayOfMonth(year, 4, 1, -1);
  if (springBH && springBH !== mem) h.push({ m: 4, d: springBH, name: "Spring Bank Holiday" });
  // GB: Summer Bank Holiday — last Monday of August
  const sumBH = getNthWeekdayOfMonth(year, 7, 1, -1);
  if (sumBH) h.push({ m: 7, d: sumBH, name: "Summer Bank Holiday" });
  return h;
}

function getHolidaysForCountry(country, year) {
  const countryKey = country.toUpperCase();
  const fixed = HOLIDAYS[countryKey] || [];
  const floating = (countryKey === 'US' || countryKey === 'GB') ? getFloatingHolidays(year) : [];
  return [...fixed, ...floating];
}

function isHoliday(date, country) {
  const holidays = getHolidaysForCountry(country, date.getFullYear());
  return holidays.some(h => h.m === date.getMonth() && h.d === date.getDate());
}

function getHolidayName(date, country) {
  const holidays = getHolidaysForCountry(country, date.getFullYear());
  const found = holidays.find(h => h.m === date.getMonth() && h.d === date.getDate());
  return found ? found.name : null;
}

/* ---- Core Business Days Logic ---- */

function isWeekend(date) {
  const d = date.getDay();
  return d === 0 || d === 6;
}

function isBusinessDay(date, country) {
  return !isWeekend(date) && !isHoliday(date, country);
}

/**
 * Mode A: Add N business days to a start date
 * Returns { endDate, calendarDays, weekends, holidays, holidayNames }
 */
function addBusinessDays(startDate, businessDays, country) {
  if (businessDays <= 0) {
    return { endDate: new Date(startDate), calendarDays: 0, weekends: 0, holidays: 0, holidayNames: [] };
  }
  const current = new Date(startDate);
  let added = 0;
  let weekends = 0;
  let holidaysCount = 0;
  const holidayNames = [];

  // If start date is on a weekend/holiday, advance to next business day
  while (!isBusinessDay(current, country)) {
    current.setDate(current.getDate() + 1);
  }

  while (added < businessDays) {
    current.setDate(current.getDate() + 1);
    if (isWeekend(current)) {
      weekends++;
    } else if (isHoliday(current, country)) {
      const hn = getHolidayName(current, country);
      if (hn) holidayNames.push(hn);
      holidaysCount++;
    } else {
      added++;
    }
  }

  const calendarDays = businessDays + weekends + holidaysCount;
  return { endDate: current, calendarDays, weekends, holidays: holidaysCount, holidayNames };
}

/**
 * Mode B: Count business days between two dates (inclusive of end date)
 * Returns { businessDays, calendarDays, weekends, holidays, holidayNames }
 */
function countBusinessDays(startDate, endDate, country) {
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Normalize to midnight
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  if (end < start) {
    return { businessDays: 0, calendarDays: 0, weekends: 0, holidays: 0, holidayNames: [] };
  }

  let businessDays = 0;
  let weekends = 0;
  let holidaysCount = 0;
  const holidayNames = [];
  const current = new Date(start);

  while (current <= end) {
    if (isWeekend(current)) {
      weekends++;
    } else if (isHoliday(current, country)) {
      const hn = getHolidayName(current, country);
      if (hn) holidayNames.push(hn);
      holidaysCount++;
    } else {
      businessDays++;
    }
    current.setDate(current.getDate() + 1);
  }

  const calendarDays = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
  return { businessDays, calendarDays, weekends, holidays: holidaysCount, holidayNames };
}

/* ---- Calendar Visualisation ---- */

function generateCalendarVisual(startDate, endDate, country, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';
  const start = new Date(startDate);
  const end = new Date(endDate);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  // Show max 62 days to avoid overwhelming
  const maxDays = 62;
  let days = 0;
  const current = new Date(start);

  while (current <= end && days < maxDays) {
    const dayEl = document.createElement('span');
    dayEl.className = 'day';
    dayEl.textContent = current.getDate();

    if (current.getTime() === start.getTime()) {
      dayEl.classList.add('start');
    } else if (current.getTime() === end.getTime()) {
      dayEl.classList.add('end');
    } else if (isWeekend(current)) {
      dayEl.classList.add('weekend');
    } else if (isHoliday(current, country)) {
      dayEl.classList.add('holiday');
      const hn = getHolidayName(current, country);
      if (hn) dayEl.title = hn;
    } else {
      dayEl.classList.add('working');
    }

    container.appendChild(dayEl);
    current.setDate(current.getDate() + 1);
    days++;
  }

  if (days >= maxDays) {
    const more = document.createElement('span');
    more.className = 'day';
    more.textContent = '…';
    container.appendChild(more);
  }
}

/* ---- Date Helpers ---- */

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatDateDisplay(date, lang) {
  const opts = { year: 'numeric', month: 'long', day: 'numeric' };
  try {
    return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US', opts);
  } catch {
    return formatDate(date);
  }
}

function parseDate(str) {
  if (!str) return null;
  const parts = str.split('-');
  if (parts.length !== 3) return null;
  return new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
}

/* ---- Expose globally ---- */
window.DeadlineCalc = {
  addBusinessDays,
  countBusinessDays,
  isBusinessDay,
  isWeekend,
  isHoliday,
  getHolidayName,
  generateCalendarVisual,
  formatDate,
  formatDateDisplay,
  parseDate,
};
