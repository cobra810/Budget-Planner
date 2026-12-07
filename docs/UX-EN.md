# Money Mate — Documentation (EN)

> Final English version. This is the version for people and the teacher.
> The `roboczy/` folder is the working copy (notes); finished work lands here.

## Contents

1. [User Experience](#1-user-experience)
   - [1.1 Strategy](#11-strategy)
     - [Project Goals](#project-goals)
     - [User Goals](#user-goals)
     - [Business Goals](#business-goals)
     - [Paper Only](#paper-only)
     - [Sales Window and the Course](#sales-window-and-the-course)
     - [Private Readers (B2C) and Companies (B2B)](#private-readers-b2c-and-companies-b2b)
     - [Success Metrics](#success-metrics)
     - [Glossary](#glossary)
   - [1.2 Scope](#12-scope)
   - [1.3 Structure](#13-structure)
   - [1.4 Skeleton](#14-skeleton)
   - [1.5 Interface](#15-interface)

## About the project

Money Mate is a browser-based app for keeping control of your money — personal, business and savings. Built for the UK market, currency £, date format DD/MM/YYYY.

- Stack: HTML, CSS, JavaScript
- No login in version 1; data saved locally (localStorage)
- On start the user picks a category: Personal / Business / Investments
- The engine is the same for every category: total income − total spending = balance, with a warning when spending is higher than income

### Project status (what works, what is next)

**Working now:**
1. Add and delete budget lines (income and spending)
2. Period per amount: week / month / year (converted to month)
3. Spending details inside a category (no double counting)
4. Investments with profit or loss
5. Totals, balance and overspend warning
6. Spending limit with an alert (near limit / over limit)
7. Category switch: Personal / Business / Investments
8. Several named budgets (data in the browser)
9. Two languages: English and Polish
10. Help window "How to use"
11. Important dates and Notes (separate for each category)
12. Separate data for Personal / Business / Investments (nothing mixes)

**To fix or add:**
1. Ready-made category lists per mode (Business: National Insurance, VAT)
2. Alert as a popup + a note on how to set the limit
3. Tidy the form layout
4. Export and import data as a backup
5. Wireframe as an image (mobile and desktop)
6. Accessibility: screen-reader labels for blind users
7. Highlight dates that have passed or are near

## 1. User Experience

### 1.1 Strategy

#### Project Goals

Money Mate is a simple browser tool for controlling your money — personal, business and savings. The user picks a category (Personal, Business or Investments), takes items from a ready-made list or adds their own, enters amounts with a period (week / month / year), and the tool instantly shows totals, profit or loss, and warns when spending is higher than income. The goal is fast, clear control over money with no account and no complicated apps.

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
- I want to keep several separate budgets at once and name them my way — e.g. "Home" for the whole household, "Child" for a child's spending, "Holiday" for a trip. Each budget keeps its own data so I do not mix categories.

#### Business Goals

**Goal 1 — school / educational (bootcamp project)**
Money Mate is a portfolio project that shows I can build a working app from UX to finished code. I use it to practise HTML, CSS and JS on a real task. The second side of this goal is education: to show the user that budgeting is important and easy — the app should make things clear, not scary.

In this version we **collect no user data at all**. The data (who spends what) stays only with the user, in their browser (localStorage). Neither we nor any server can see it. Because of that we are not responsible for sensitive financial data and we take on no legal duties around processing it.

The app is published in a **repository on GitHub**. The hosting location (where it goes live) is not decided yet — to be agreed later. Whatever the host, the rule stays the same: the host serves **only the app code**, and the user's data is saved only in their browser (localStorage). Because of that the data does not disappear on refresh and can be used locally, while we have no access to it and are not responsible for it.

**Goal 2 — business (we earn + we process data)**
In time Money Mate becomes a product that earns: a free version for people at the start, then a paid monthly subscription. That model needs us to collect and process data about how people use the app — data that is valuable for marketing and analysis, needed to test the sales model and improve the product.

Data collection works **differently from Goal 1** and only with **clear user consent**. Consent can be withdrawn at any time. Without consent we collect nothing. We collect data **anonymously** (no name, no email, no exact amounts), only in aggregate for analysis: which categories people use, how often they return, which features they ignore.

**Regulations (UK) — what applies when we collect data:**
- **UK GDPR** — the data protection regulation; it says data is collected only with consent, for a clearly stated purpose, and kept only as long as needed.
- **Data Protection Act 2018** — the UK law that sits alongside UK GDPR.
- **ICO (Information Commissioner's Office)** — the UK body that enforces these rules. Organisations that process personal data must register and pay an annual Data Protection Fee, unless they are exempt.
- **Privacy notice** — we must clearly state what data we collect, why, and for how long; the user must see this before giving consent.
- **Right to withdraw consent** and to have data deleted — the user can stop consenting and ask for deletion at any time.

**Decision note:** Goal 1 needs no consent and no registration, because we do not touch data. Goal 2 needs user consent, a privacy notice, and ICO registration — to be done only once we really start collecting data. Until then Goal 2 stays on paper.

#### Paper Only

Things we plan but consciously do not do now — they stay on paper only:
- Data collection and subscription (Goal 2) — described, not built.
- The Business version with full UK categories (National Insurance, VAT, Corporation Tax).
- Login and data across several devices.
- Email and SMS alerts — need a server and user consent.
- Market prices for shares and ETFs — need an external API and a backend.
- A mobile app.

#### Sales Window and the Course

The project is made as part of a Full Stack bootcamp. Version 1 is free and serves learning and portfolio. Sales (subscription) come only after the free version, once we have users and know that people like the tool. Order: free version now, paid after validation.

#### Private Readers (B2C) and Companies (B2B)

- **B2C (private people):** the main audience for version 1. They keep a home budget, shopping and savings. They pick the Personal or Investments category.
- **B2B (companies):** a future audience. A company budget with UK categories (National Insurance, VAT), several users. They pick the Business category. For now outside version 1.

#### Success Metrics

How we will know it worked:
- A user can add the first entry in less than 1 minute from opening the app.
- A user understands the result (balance) with no instructions.
- The Trello card is closed on time (by 8 December).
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

Features taken from the Strategy goals. Order: Must / Should / Could / Will not have.

**Must have (source: Project Goals, User Goals hot/cold)**
1. Add income and spending with an amount and a period (week / month / year).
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
14. Important dates and notes in each category (done).

**Will not have for now (no issues)**
- Data collection, subscription, account, login.
- Email and SMS alerts (need a server).
- Market prices (need an API).
- Automatic entry and linking with outside calendars (Google Calendar, Calendar) — needs an API integration, outside this project.

**Design principles** (not features):
- Simplicity and clarity.
- Natural palette (cream, green, graphite), not neon.
- Bilingual code comments (PL + EN).

### 1.3 Structure

A single page in version 1: `index.html`.

**Navigation (top of the page):**
- Budget name: list + New / Delete buttons.
- Language switch: EN / PL.
- "How to use" button (opens the help window).
- Category switch: Personal / Business / Investments.

**Order of main blocks (top to bottom):**
1. **Budget** — income and spending (expandable details).
2. **Investments** — savings, ISA, profit/loss.
3. **Result** — totals, balance, warning, limit and alerts.
4. **Important dates** — a list of dates with a note (e.g. birthdays, bills).
5. **Notes** — free notes (e.g. "buy a present").

Blocks 4 and 5 sit side by side on wide screens, stacked on a phone. Each category (Personal / Business / Investments) has its own dates and notes.

Every page skeleton: navbar → main → footer. Only the main changes.

### 1.4 Skeleton

Wireframe (block layout) — to be prepared as mobile and desktop images. Blocks:
- Header with name, language, categories.
- Budget section (two lists: income, spending).
- Investments section (list + form).
- Result section (total rows + alerts).
One column on mobile, centred column on desktop.

### 1.5 Interface

**Palette (natural):**
- Background: cream `#F7F3EA`
- Cards: white `#FFFFFF`
- Text: graphite `#2B2B28`
- Accent: deep green `#2F5D50`
- Income: green `#2F7A4F`, Spending: brick `#A6432E`
- Lines: `#E2DACB`

**Typography:**
- One font: Georgia (serif) — warm, human. Headings use the same type, larger and bold.

**Buttons:**
- Main (Add): solid green fill, white text.
- Small (Delete, + New): white with a border.
- Expand arrow on a spending category.

**Spacing scale:** 8 / 12 / 16 / 22 / 28 px.
