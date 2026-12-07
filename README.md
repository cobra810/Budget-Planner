# Budget Planner

A browser tool for everyday money decisions. Keep a personal, business and
savings budget in one place: add income and spending, record spending details,
set a monthly limit, get alerts, and keep important dates and notes.

Built with plain HTML, CSS and JavaScript. No framework, no build step, no
server. Data stays in the browser (localStorage).

**Live site:** https://cobra810.github.io/Budget-Planner/

![Budget Planner — multi-device mockup](docs/mockup.png)

---

## Contents

1. [User Experience](#1-user-experience)
   - [1.1 Strategy](#11-strategy)
   - [1.2 Scope](#12-scope)
   - [1.3 Structure](#13-structure)
   - [1.4 Skeleton & Wireframes](#14-skeleton--wireframes)
   - [1.5 Interface](#15-interface)
2. [Screenshots](#2-screenshots)
3. [Testing & Validation](#3-testing--validation)
4. [How to use](#4-how-to-use)
5. [Features](#5-features)
6. [Accessibility](#6-accessibility)
7. [AI-Assisted Development](#7-ai-assisted-development)
8. [Credits](#8-credits)
9. [Deployment](#9-deployment)

---

## 1. User Experience

The UX follows the five layers of Garrett: Strategy, Scope, Structure,
Skeleton and Interface.

### 1.1 Strategy

#### Project Goals

Budget Planner is a simple browser tool for controlling your money — personal,
business and savings. The user picks a category (Personal, Business or
Investments), takes items from a ready-made list or adds their own, enters
amounts with a period (week / month / year), and the tool instantly shows
totals, profit or loss, and warns when spending is higher than income. The goal
is fast, clear control over money with no account and no complicated apps.

#### User Goals

**Hot (urgent, now):**
- I want to check in a minute whether I am in the black this month.
- I want to quickly enter an expense and see what is left.
- I want to know I have gone over budget before I spend more.

**Cold (planned, long term):**
- I want to keep a budget month after month for years.
- I want to see my savings and ISA grow.
- I want to understand what I really spend money on.
- I want my data safe locally and to be able to make a backup (export).
- I want to keep several separate budgets at once and name them my way — e.g.
  "Home" for the whole household, "Child" for a child's spending, "Holiday"
  for a trip. Each budget keeps its own data so I do not mix categories.

#### Business Goals

**Goal 1 — school / educational (bootcamp project)**

Budget Planner is a portfolio project that shows I can build a working app from
UX to finished code. I use it to practise HTML, CSS and JS on a real task. The
second side of this goal is education: to show the user that budgeting is
important and easy — the app should make things clear, not scary.

In this version we **collect no user data at all**. The data (who spends what)
stays only with the user, in their browser (localStorage). Neither we nor any
server can see it. Because of that we are not responsible for sensitive
financial data and take on no legal duties around processing it.

The app is published in a **repository on GitHub**. Whatever the final host,
the rule stays the same: the host serves **only the app code**, and the user's
data is saved only in their browser (localStorage). The data does not disappear
on refresh and can be used locally, while we have no access to it.

**Goal 2 — business (future)**

In time Budget Planner becomes a product: a free version, then a paid monthly
subscription. That model would need data collection **with clear user consent**,
anonymously, under UK GDPR, the Data Protection Act 2018, and ICO registration.
This goal is **on paper only** for now — nothing is collected in version 1.

#### Paper Only

Things we plan but consciously do not do now — they stay on paper only:
- Data collection and subscription (Goal 2).
- The Business version with full UK categories (National Insurance, VAT).
- Login and data across several devices.
- Email and SMS alerts — need a server and user consent.
- Market prices for shares and ETFs — need an external API and a backend.
- Automatic entry and linking with outside calendars.
- A mobile app.

#### Sales Window and the Course

The project is made as part of a Full Stack bootcamp. Version 1 is free and
serves learning and portfolio. Sales come only after the free version, once we
have users and know that people like the tool.

#### Private Readers (B2C) and Companies (B2B)

- **B2C (private people):** the main audience for version 1. They keep a home
  budget, shopping and savings, and pick Personal or Investments.
- **B2B (companies):** a future audience. A company budget with UK categories
  and several users. They pick Business. For now outside version 1.

#### Success Metrics

- A user can add the first entry in less than 1 minute from opening the app.
- A user understands the result (balance) with no instructions.
- The Trello card is closed on time.
- The project passes the bootcamp and enters the portfolio.

#### Glossary

- **Budget** — a plan of income and spending for a period.
- **Income** — money coming in.
- **Spending** — money going out.
- **Balance** — income minus spending.
- **Limit** — the maximum spending before we get an alert.
- **Category** — a group of spending, e.g. Food; it can have details.
- **Detail** — a single product inside a category, e.g. Bread.
- **ISA (UK)** — a UK savings account with a tax benefit.
- **localStorage** — the browser's storage; data stays on the device.

### 1.2 Scope

Features taken from the Strategy goals. Order: Must / Should / Could /
Will not have.

**Must have** (source: Project Goals, User Goals hot/cold)
1. Add income and spending with an amount and a period.
2. Convert the period to a month so totals are comparable.
3. Totals, balance and a warning when spending > income.
4. Add and delete entries.
5. Save data in the browser (localStorage) so it does not vanish.

**Should have**
6. Several named budgets (Personal / Business / Investments as a choice).
7. Spending details inside a category (no double counting).
8. Spending limit with an alert (near limit / over limit).
9. Language switch PL / EN.
10. Help window "How to use".

**Could have**
11. Ready-made category lists per mode.
12. Export and import data.
13. System notification when the limit is passed.
14. Important dates and notes in each category.
15. Light / dark theme.

**Will not have for now** (no issues)
- Data collection, subscription, account, login.
- Email and SMS alerts (need a server).
- Market prices (need an API).
- Calendar integrations (need an API).

**Design principles** (not features):
- Simplicity and clarity.
- Natural palette (green), not neon.
- Bilingual code comments (PL + EN).

### 1.3 Structure

A single page in version 1: `index.html`.

**Navigation (top of the page):**
- Budget name: list + New / Delete buttons.
- Language switch: EN / PL.
- "How to use" button (opens the help window).
- Light / dark theme switch.
- Category switch: Personal / Business / Investments.
- Work mode switch: Monitor / Enforce.

**Order of main blocks (top to bottom):**
1. **Budget** — income and spending (expandable details), a form to add an
   entry, a Result block (totals, balance, warning, limit and alerts).
2. **Investments** — savings, ISA, profit/loss (Investments category only).
3. **Important dates** — a list of dates with a note.
4. **Notes** — free notes.

On a wide screen the budget sits left and dates/notes sit right. On a phone
the sections become collapsible bars, with dates and notes at the top.

### 1.4 Skeleton & Wireframes

The wireframe keeps the same skeleton on every screen: header, then main,
then footer. Only the main changes.

| Screen | Wireframe |
| --- | --- |
| Desktop | <img src="docs/wireframes/desktop.png" width="420"> |
| Tablet | <img src="docs/wireframes/tablet.png" width="300"> |
| Mobile | <img src="docs/wireframes/mobile.png" width="150"> |

The blocks in the main area:
- Header with name, language, theme, categories and work mode.
- Budget: a form, Income and Spending lists, and a Result block.
- Important dates and Notes (two lists).
- Two columns on desktop and tablet; one column with folding bars on mobile.

### 1.5 Interface

![Colour palette](docs/palette.png)

**Palette (natural green):**
- Background: `#EFF4EF`
- Cards: `#FFFFFF`
- Text: `#1E2A24`
- Accent: deep green `#14503C`
- Income: green `#2F7A4F`, Spending: brick `#A6432E`
- Lines: `#E2DACB`
- Dark theme: background `#1E1C18`, cards `#2A2721`, accent `#8FCBB6`

**Typography:**
- One font: Georgia (serif) — warm, human. Headings use the same type, larger
  and bold.

**Buttons:**
- Main (Add): solid green fill, white text.
- Small (Delete, + New): white with a border.
- Section bars: bordered, clickable, fold and unfold.

**Spacing scale:** 8 / 12 / 16 / 22 / 28 px.

---

## 2. Screenshots

Live site: https://cobra810.github.io/Budget-Planner/

| Desktop | Tablet | Mobile |
| --- | --- | --- |
| <img src="docs/screenshots/desktop.png" width="360"> | <img src="docs/screenshots/tablet.png" width="230"> | <img src="docs/screenshots/mobile.png" width="130"> |

---

## 3. Testing & Validation

Checked by hand and in the browser console:

- Add / delete income and spending; totals and balance update.
- Period conversion: 100 a week becomes about 433.33 a month.
- Details replace the category amount (no double counting).
- Personal / Business / Investments keep separate data.
- Limit popup: yellow near the limit, red over it, OK closes it.
- Date reminder popup for a date within 3 days.
- Language switch and theme switch.
- Data survives a page refresh (localStorage).

### HTML validation (W3C Nu Html Checker)

Link: https://validator.w3.org/nu/?doc=https://cobra810.github.io/Budget-Planner/

Result: **0 errors, 0 warnings**.

### CSS validation (W3C Jigsaw)

Link: https://jigsaw.w3.org/css-validator/validator?uri=https://cobra810.github.io/Budget-Planner/assets/css/style.css

Result: **0 errors, 0 warnings**.

### JavaScript validation (JSHint)

Run with `npx jshint assets/js/script.js` (config in `.jshintrc`).

Result: **0 errors, 0 warnings** — no significant issues.

![Validation summary](docs/screenshots/validation.png)

### Lighthouse (Google)

Measured on the live site.

| Mode | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile | 100 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

| Mobile | Desktop |
| --- | --- |
| <img src="docs/screenshots/lighthouse-mobile.png" width="260"> | <img src="docs/screenshots/lighthouse-desktop.png" width="260"> |

### Bugs and errors we fixed

The first Lighthouse run was not perfect. We fixed the problems it found:

1. **Form fields had no labels.** The fields used a placeholder only, so a
   screen reader could not tell what a field was for. Fixed by adding a real
   `<label>` for every field (shown only to screen readers). Accessibility
   went from 93 to 100.
2. **The budget-name dropdown had no label.** Added an `aria-label`, so the
   list of budgets is announced too.
3. **No favicon.** The browser asked for `favicon.ico` and got a 404, which
   logged a console error. Added a small SVG favicon, so the console is clean
   and Best Practices went to 100.
4. **HTML validity.** Fixed comment double-hyphens and gave every section a
   heading, so the W3C checker shows 0 errors.
5. **Layout on the phone.** Sections folded into bars and lists were capped
   with a scroll, so long lists no longer push the page around.

After these fixes both mobile and desktop score 100 in all four categories.

### Speed

Page load about **0.06 s**. HTML about 16 KB, CSS about 22 KB, JS about 45 KB.
No external libraries, so it loads fast.

---

## 4. How to use

1. **Pick a category** at the top: Personal, Business or Investments. Each one
   keeps its own data — nothing mixes.
2. **Name your budget** (top left). Click **+ New** to keep several budgets,
   e.g. Home, Child, Holiday.
3. **Add an entry**: open **Budget**, then **Add a new entry**. Type a name and
   an amount, choose a period (Week / Month / Year) and Income or Spending.
4. **See details**: click the arrow on a spending or income category to break it
   into items (e.g. Food → Bread, Milk). Details replace the category amount,
   so nothing is counted twice.
5. **Set a limit**: switch Work mode to **Enforce**, open **Result** and type a
   monthly limit. A yellow popup warns you near the limit; a red one when you
   go over.
6. **Important dates and Notes**: on the right, add dates to remember and quick
   notes. A date within 3 days or in the past is highlighted, and a popup
   reminds you when the app opens.
7. **Light / dark**: use the moon/sun button next to EN / PL.

---

## 5. Features

- Budget with income and spending, per period (week / month / year).
- Spending details inside a category (no double counting).
- Investments with profit or loss.
- Totals, balance and an overspend warning.
- Monthly limit with popups (near limit / over limit).
- Several named budgets, each with separate Personal / Business / Investments.
- Important dates with reminders, and notes.
- Polish and English interface.
- Light and dark theme.
- Everything saved locally in the browser (localStorage).

---

## 6. Accessibility

- Semantic HTML (`header`, `nav`, `main`, `section`, `aside`, `footer`).
- Clear labels and placeholders on every field.
- Keyboard-friendly buttons with a visible focus outline.
- Colour is never the only signal: alerts also carry words and an icon.
- High contrast between text and background in both themes.

---

## 7. AI-Assisted Development

AI tools were used as an assistant, with all work reviewed, tested and directed
by me.

### 7.1 AI in code creation

AI helped scaffold the first version of the structure: the three-column layout,
the form markup, and the first working maths for totals and balance. The key
decision was to keep **one engine** that runs for every category, instead of
writing a separate tool for each. That idea came from the review of the plan and
kept the code small. Everything the AI produced was rewritten and checked by me.

### 7.2 AI in debugging

AI helped find and fix real bugs:
- The **category data mixed between Personal, Business and Investments**. AI
  helped restructure the stored data so each category keeps its own lists.
- The **order of the lists on a small screen**. AI helped add folding bars so
  the page stays tidy with many entries.
- **Repeated entries were counted twice** when a category had details. AI helped
  make details replace the category amount, so nothing is counted twice.

### 7.3 AI in optimisation

AI helped improve performance and UX:
- It pointed out missing form labels and a missing `favicon`, which lifted the
  Lighthouse **Accessibility and Best Practices scores to 100**.
- It suggested capping long lists with a scroll and folding empty sections, which
  keeps the page fast and clear.

### 7.4 Reflection on AI and the workflow

AI made the build faster, but the value came from **using it as a reviewer, not
as an author**. I decided what the tool should do, checked every change in the
browser, and tested the result. AI was best at spotting patterns (repeated code,
missing labels) and at explaining the fixes, which helped me understand the code
better. The final decisions, the design and the testing were mine.

---

## 8. Credits

- **Author:** Sylwester — concept, UX documentation and build.
- **Built with:** plain HTML, CSS and JavaScript (no framework).
- **AI support:** built with the help of an AI coding assistant for scaffolding
  and review, under the author's direction and testing.
- **Docs and code:** by the author.

---

## 9. Deployment

The app is a set of static files, so it runs anywhere:

- Open `index.html` in a browser, or
- Serve the folder with a static host (GitHub Pages, Netlify, Cloudflare Pages).

No server, no build step, no database. Data lives in the user's browser.
