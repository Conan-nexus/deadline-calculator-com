# 🗓️ Deadline Calculator

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Product Hunt](https://img.shields.io/badge/Product%20Hunt-Launch-orange?logo=producthunt)](https://www.producthunt.com/posts/deadline-calculator)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/yourusername/deadline-calculator-com/pulls)
[![Deployed on Cloudflare](https://img.shields.io/badge/deployed-Cloudflare%20Pages-f38020?logo=cloudflare)](https://deadline-calculator.com)

**Calculate deadlines, business days, and working hours — free, fast, and bilingual (FR/EN).**

👉 **Live site:** [deadline-calculator.com](https://deadline-calculator.com)

---

## ✨ Features

### 📅 Deadline Calculator (two modes)

| Mode | Description |
|------|-------------|
| **Mode A** — Start date + Days → End date | Enter a start date and a number of business days. The tool computes the exact end date by skipping weekends and public holidays. |
| **Mode B** — Start date + End date → Days | Enter a start date and an end date. The tool counts the number of business days between them, excluding weekends and holidays. |

### 🌍 Multi-Country Holiday Calendars

Accurate holiday data for three countries with both **fixed dates** and **floating holidays** (e.g. MLK Day, Thanksgiving, bank holidays):

- **🇫🇷 France** — 9 fixed holidays + Easter Monday, Ascension, Pentecost
- **🇺🇸 United States** — 4 fixed + 5 floating (MLK Day, Presidents' Day, Memorial Day, Labor Day, Thanksgiving)
- **🇬🇧 United Kingdom** — 3 fixed + 3 floating (Early May, Spring, Summer bank holidays)

### 🕐 Business Days & Working Hours Tools

- **Business Days Calculator** — Count the exact number of business days between any two dates with holiday exclusions
- **Working Hours Calculator** — Convert business days into working hours with a configurable hours-per-day setting

### 📊 Visual Mini-Calendar

Every calculation includes a colour-coded visual calendar that shows:
- 🟦 **Working days** — blue
- ⬛ **Weekends** — dark
- 🔴 **Holidays** — red
- 🟦 **Start date** — highlighted
- 🟩 **End date** — green

### 🌐 Bilingual (FR/EN)

- Full French and English interface
- Language auto-detected from browser preferences
- Persisted to `localStorage` across sessions
- Structured `data-i18n` translation engine — easy to add more languages

### ⚡ Features at a Glance

- 100% client-side — no server, no data leaves your browser
- Mobile-first responsive design
- Dark theme (eye-friendly)
- Schema.org structured data (HowTo + FAQ) for SEO
- AdSense-ready placeholder slots
- Instant results, no signup, no limits

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Markup** | HTML5 — semantic, accessible, `lang` attribute managed by i18n engine |
| **Styling** | CSS3 — mobile-first, flexbox/grid layout, dark theme (`#0f172a`), animated results |
| **Logic** | Vanilla JavaScript — no frameworks, no dependencies |
| **i18n** | Custom FR/EN translation engine with `localStorage` persistence |
| **Hosting** | [Cloudflare Pages](https://pages.cloudflare.com) — global CDN, instant deploy |
| **Domain** | `deadline-calculator.com` |
| **Analytics** | None — your privacy is respected |

No build step, no bundler, no npm. Just open `index.html` and go.

---

## 🗂️ Project Structure

```
deadline-calculator-com/
├── index.html                   # Home — main deadline calculator (Mode A + B)
├── 404.html                     # Custom 404 page
├── _redirects                   # Cloudflare Pages redirect rules
├── css/
│   └── style.css                # Single stylesheet, mobile-first
├── js/
│   ├── deadline-calculator.js   # Core algorithm & holiday data
│   └── translator.js            # FR/EN bilingual engine
├── img/
│   └── logo.png                 # Site logo
├── tools/
│   ├── business-days.html       # Business Days Calculator
│   └── working-hours.html       # Working Hours Calculator
└── legal/
    ├── privacy.html             # Privacy Policy (FR/EN)
    ├── terms.html               # Terms of Service (FR/EN)
    └── mentions-legales.html    # French legal notice
```

---

## 🧮 Algorithm Overview

The core logic lives in `js/deadline-calculator.js`:

1. **Holiday definitions** — Fixed dates (`{m, d, name}`) + floating holidays computed via `getNthWeekdayOfMonth()`
2. **`addBusinessDays(start, count, country)`** — Mode A: advances day-by-day, skipping weekends and holidays, returns `{endDate, calendarDays, weekends, holidays, holidayNames}`
3. **`countBusinessDays(start, end, country)`** — Mode B: iterates from start through end, counting only Mon-Fri non-holidays
4. **`generateCalendarVisual(start, end, country, containerId)`** — Renders a colour-coded day grid (up to 62 days)

All calculations are O(n) on the day span — instant for typical business-day ranges.

---

## 🚀 Deployment

The site is deployed on **Cloudflare Pages**:

1. Push to your Git repository
2. Connect to Cloudflare Pages
3. Set build command: _(none — static site)_
4. Set output directory: `/`

The `_redirects` file handles SEO-friendly URL routing:
- `/tools/business-days.html` → `/tools/business-days` (308)
- `/tools/working-hours.html` → `/tools/working-hours` (308)

---

## 🏗️ Local Development

No build tools required:

```bash
# Clone the repo
git clone https://github.com/yourusername/deadline-calculator-com.git
cd deadline-calculator-com

# Serve locally (any static server works)
python3 -m http.server 8000
# or
npx serve .
```

Open `http://localhost:8000` in your browser. No `npm install`, no `bundle`, no Webpack.

---

## 📜 License

MIT License

Copyright (c) 2026 Deadline Calculator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

## 🤝 Contributing

PRs are welcome! Please open an issue first to discuss what you'd like to change.

**Ideas for contributions:**
- Additional country holiday calendars
- Timezone-aware deadline calculations
- Recurring deadline tracking
- CSV/PDF export of results

---

*Built with vanilla JS, love, and a dark theme. 🌙*