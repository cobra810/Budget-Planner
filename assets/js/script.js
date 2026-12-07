/* ============================================================
   Money Mate - main script
   Money Mate - glowny skrypt

   What this file does / Co robi ten plik:
     1. Reads the forms and stores entries in memory.
        Czyta formularze i trzyma pozycje w pamieci.
     2. Draws the lists on the page.
        Rysuje listy na stronie.
     3. Sums income and spending and shows the balance.
        Sumuje przychody i wydatki i pokazuje saldo.
     4. Warns when spending is higher than income.
        Ostrzega, gdy wydatki sa wieksze niz przychody.
   ============================================================ */

/* ------------------------------------------------------------
   DATA
   Here we keep every entry. Each entry is a simple object.
   Tutaj trzymamy kazda pozycje. Kazda pozycja to prosty obiekt.
   ------------------------------------------------------------ */

// Every budget (profile) is stored under its own name.
// Kazdy budzet (profil) jest zapisany pod wlasna nazwa.
// budgets = { "Dom": { budget: [...], shopping: [...], investments: [...] } }
let budgets = {};

// Name of the budget we are working on right now.
// Nazwa budzetu, na ktorym teraz pracujemy.
let activeBudgetName = "";

// The three lists we draw on the page. They always point at the
// active budget's lists, so the rest of the code stays the same.
// Trzy listy rysowane na stronie. Zawsze wskazuja listy aktywnego
// budzetu, wiec reszta kodu sie nie zmienia.
let budgetEntries = [];
let shoppingEntries = [];
let investmentEntries = [];
let dateEntries = [];   // { text, date }
let noteEntries = [];   // { text }

// localStorage is the browser's small storage. Data stays on this device.
// localStorage to mala pamiec przegladarki. Dane zostaja na tym urzadzeniu.
const STORAGE_KEY = "money-mate-data";

// Current category: "personal", "business" or "investments".
// Aktualna kategoria: "personal", "business" lub "investments".
let currentMode = "personal";

// Current language: "en" or "pl".
// Aktualny jezyk: "en" lub "pl".
let currentLang = "en";

// Work mode: "monitor" (only watch) or "enforce" (keep a limit).
// Tryb pracy: "monitor" (tylko obserwuj) lub "enforce" (trzymaj limit).
let workMode = "monitor";

// Monthly spending limit, used in enforce mode.
// Miesieczny limit wydatkow, uzywany w trybie pilnuj.
let spendingLimit = 0;

/* ------------------------------------------------------------
   TRANSLATIONS
   Tlumaczenia.
   Every visible text has a key; the whole app reads from here.
   Kazdy widoczny tekst ma klucz; cala aplikacja czyta z tego miejsca.
   ------------------------------------------------------------ */
const I18N = {
  en: {
    subtitle: "Clear control over your money",
    budgetNameLabel: "Budget name",
    budgetNamePlaceholder: "e.g. Home",
    btnNewBudget: "+ New",
    btnDeleteBudget: "Delete",
    newBudgetPrompt: "Name of the new budget:",
    catPersonal: "Personal",
    catBusiness: "Business",
    catInvestments: "Investments",
    budgetTitle: "Budget",
    budgetHint: "Add your income and spending. Pick a period for each amount.",
    incomeTitle: "Income",
    spendingTitle: "Spending",
    shoppingTitle: "Spending details",
    shoppingHint: "Record what you bought and which category it belongs to.",
    investmentsTitle: "Investments",
    investmentsHint: "Savings, ISA and other assets. Current value is entered by hand.",
    resultTitle: "Result",
    totalIncome: "Total income",
    totalSpending: "Total spending",
    balanceLabel: "Balance",
    warningText: "Spending is higher than income this period.",
    periodWeek: "Week",
    periodMonth: "Month",
    periodYear: "Year",
    typeIncome: "Income",
    typeSpending: "Spending",
    btnAdd: "Add",
    btnAddEntry: "Add entry",
    btnAddInvestment: "Add investment",
    btnAddDate: "Add date",
    btnAddNote: "Add note",
    btnAddDetail: "Add item",
    btnDelete: "Delete",
    namePlaceholderRent: "Name (e.g. Rent)",
    amountPlaceholder: "Amount",
    productPlaceholder: "Product (e.g. Bread)",
    pricePlaceholder: "Price",
    investmentPlaceholder: "Name (e.g. Cash ISA)",
    paidPlaceholder: "Paid in",
    valuePlaceholder: "Current value",
    statusTitle: "Project status",
    statusHint: "What already works and what still needs work.",
    statusDone: "Working now",
    statusTodo: "To fix or add",
    helpTitle: "How to use",
    helpHint: "Three simple steps.",
    helpButton: "How to use",
    helpStep1: "Pick a category: Personal, Business or Investments.",
    helpStep2: "Add your income and spending with an amount and a period. Add shopping and investments too.",
    helpStep3: "Look at Result to see totals, your balance and a warning if you overspend.",
    helpStep4: "Tip: keep several budgets. Click + New and name one (Home, Child, Holiday). Each keeps its own data.",
    modeMonitor: "Monitor",
    modeEnforce: "Enforce",
    limitLabel: "Monthly spending limit",
    alertNear: "Careful: you are close to your limit.",
    alertOver: "You have gone over your limit.",
    alertPopupTitle: "Alert",
    popupNear: "Careful - you are near your limit of",
    popupOver: "You have gone over your limit of",
    popupDate: "Upcoming date:",
    dateSoon: "soon",
    datePassed: "passed",
    detailsTitle: "Show details",
    detailsEmpty: "No details yet. Add a product below.",
    datesTitle: "Important dates",
    notesTitle: "Notes",
    budgetShortHint: "income and spending",
    formAddTitle: "Add a new entry",
    formAddHint: "Type a name and an amount, then choose a month, a period and Income or Spending.",
    labelName: "Name",
    labelAmount: "Amount",
    labelPeriod: "Period",
    labelType: "Type",
    labelPaid: "Paid in",
    labelValue: "Current value",
    labelDate: "Date",
    labelWhat: "What",
    labelNote: "Note",
    datesHint: "dates to remember",
    notesHint: "quick notes",
    dateWhat: "What (e.g. Mum's birthday)",
    notePlaceholder: "Write a note...",
    // Placeholders change with the chosen category.
    // Podpowiedzi zmieniaja sie z wybrana kategoria.
    ph: {
      personal: { date: "What (e.g. Mum's birthday)", note: "Write a note (e.g. buy a present)..." },
      business: { date: "What (e.g. client meeting)", note: "Write a note (e.g. pay an invoice)..." },
      investments: { date: "What (e.g. ISA top-up)", note: "Write a note (e.g. check rates)..." }
    },
    statusDoneItems: [
      "Add and delete budget lines (income and spending)",
      "Period per amount: week, month, year (converted to month)",
      "Shopping list with prices",
      "Investments with profit or loss",
      "Totals, balance and overspend warning",
      "Category switch: Personal, Business, Investments",
      "Budget name field",
      "Two languages: English and Polish"
    ],
    statusTodoItems: [
      "Save data in the browser (localStorage) so it does not vanish on refresh",
      "Several budgets under one name (each with its own data)",
      "Spending limit, with a yellow warning near the limit and a red one over it",
      "Mode: Monitor or Enforce",
      "Ready-made category lists for each mode",
      "Export and import data as a backup",
      "Tidy the form layout and add a clearer summary",
      "Accessibility: screen-reader labels for blind users"
    ]
  },
  pl: {
    subtitle: "Jasna kontrola nad Twoimi pieniedzmi",
    budgetNameLabel: "Nazwa budzetu",
    budgetNamePlaceholder: "np. Dom",
    btnNewBudget: "+ Nowy",
    btnDeleteBudget: "Usun",
    newBudgetPrompt: "Nazwa nowego budzetu:",
    catPersonal: "Prywatny",
    catBusiness: "Firmowy",
    catInvestments: "Inwestycje",
    budgetTitle: "Budzet",
    budgetHint: "Dodaj przychody i wydatki. Wybierz okres dla kazdej kwoty.",
    incomeTitle: "Przychody",
    spendingTitle: "Wydatki",
    shoppingTitle: "Szczegoly wydatkow",
    shoppingHint: "Zapisz, co kupiles i do jakiej kategorii to nalezy.",
    investmentsTitle: "Inwestycje",
    investmentsHint: "Oszczednosci, ISA i inne aktywa. Wartosc teraz wpisujesz recznie.",
    resultTitle: "Wynik",
    totalIncome: "Suma przychodow",
    totalSpending: "Suma wydatkow",
    balanceLabel: "Saldo",
    warningText: "Wydatki sa wieksze niz przychody w tym okresie.",
    periodWeek: "Tydzien",
    periodMonth: "Miesiac",
    periodYear: "Rok",
    typeIncome: "Przychod",
    typeSpending: "Wydatek",
    btnAdd: "Dodaj",
    btnAddEntry: "Dodaj wpis",
    btnAddInvestment: "Dodaj inwestycje",
    btnAddDate: "Dodaj date",
    btnAddNote: "Dodaj notatke",
    btnAddDetail: "Dodaj pozycje",
    btnDelete: "Usun",
    namePlaceholderRent: "Nazwa (np. Czynsz)",
    amountPlaceholder: "Kwota",
    productPlaceholder: "Produkt (np. Chleb)",
    pricePlaceholder: "Cena",
    investmentPlaceholder: "Nazwa (np. Cash ISA)",
    paidPlaceholder: "Wplacone",
    valuePlaceholder: "Wartosc teraz",
    statusTitle: "Stan projektu",
    statusHint: "Co juz dziala, a co jeszcze trzeba poprawic.",
    statusDone: "Dziala teraz",
    statusTodo: "Do poprawy lub dodania",
    helpTitle: "Jak korzystac",
    helpHint: "Trzy proste kroki.",
    helpButton: "Jak korzystac",
    helpStep1: "Wybierz kategorie: Prywatny, Firmowy lub Inwestycje.",
    helpStep2: "Dodaj przychody i wydatki z kwota i okresem. Dodaj tez zakupy i inwestycje.",
    helpStep3: "Sprawdz Wynik, by zobaczyc sumy, saldo i ostrzezenie, gdy przekroczysz budzet.",
    helpStep4: "Wskazowka: mozesz prowadzic kilka budzetow. Kliknij + Nowy i nazwij go (Dom, Dziecko, Wakacje). Kazdy ma wlasne dane.",
    modeMonitor: "Monitoruj",
    modeEnforce: "Pilnuj",
    limitLabel: "Miesieczny limit wydatkow",
    alertNear: "Uwaga: zblizasz sie do limitu.",
    alertOver: "Przekroczyles ustalony limit.",
    alertPopupTitle: "Alert",
    popupNear: "Uwaga - zblizasz sie do limitu",
    popupOver: "Przekroczyles limit",
    popupDate: "Zblizajaca sie data:",
    dateSoon: "wklejce",
    datePassed: "minelo",
    detailsTitle: "Pokaz szczegoly",
    detailsEmpty: "Brak szczegolow. Dodaj produkt ponizej.",
    datesTitle: "Wazne daty",
    notesTitle: "Notatki",
    budgetShortHint: "dochody i wydatki",
    formAddTitle: "Dodaj nowy wpis",
    formAddHint: "Wpisz nazwe i kwote, potem wybierz okres oraz Przychod lub Wydatek.",
    labelName: "Nazwa",
    labelAmount: "Kwota",
    labelPeriod: "Okres",
    labelType: "Typ",
    labelPaid: "Wplacone",
    labelValue: "Wartosc teraz",
    labelDate: "Data",
    labelWhat: "Co",
    labelNote: "Notatka",
    datesHint: "daty do zapamietania",
    notesHint: "szybkie notatki",
    dateWhat: "Co (np. Urodziny mamy)",
    notePlaceholder: "Napisz notatke...",
    // Podpowiedzi zmieniaja sie z wybrana kategoria.
    // Placeholders change with the chosen category.
    ph: {
      personal: { date: "Co (np. Urodziny mamy)", note: "Napisz notatke (np. kupic prezent)..." },
      business: { date: "Co (np. Spotkanie z klientem)", note: "Napisz notatke (np. zaplacic fakture)..." },
      investments: { date: "Co (np. Wplata na ISA)", note: "Napisz notatke (np. sprawdzic stopy)..." }
    },
    statusDoneItems: [
      "Dodawanie i usuwanie pozycji budzetu (przychody i wydatki)",
      "Okres przy kwocie: tydzien, miesiac, rok (przeliczane na miesiac)",
      "Lista zakupow z cenami",
      "Inwestycje z zyskiem lub strata",
      "Sumy, saldo i ostrzezenie o przekroczeniu budzetu",
      "Przelacznik kategorii: Prywatny, Firmowy, Inwestycje",
      "Pole nazwy budzetu",
      "Dwa jezyki: angielski i polski"
    ],
    statusTodoItems: [
      "Zapis danych w przegladarce (localStorage), by nie znikaly po odswiezeniu",
      "Kilka budzetow pod jedna nazwa (kazdy z wlasnymi danymi)",
      "Limit wydatkow z zoltym ostrzezeniem przy limicie i czerwonym po jego przekroczeniu",
      "Tryb: Monitoruj lub Pilnuj",
      "Gotowe listy kategorii dla kazdego trybu",
      "Eksport i import danych jako kopia zapasowa",
      "Poprawa ukladu formularzy i czytelniejsze podsumowanie",
      "Dostepnosc: opisy dla czytnikow ekranu (osoby niewidome)"
    ]
  }
};

// Short helper: get the text for a key in the current language.
// Krotka funkcja: pobiera tekst dla klucza w aktualnym jezyku.
function t(key) {
  return I18N[currentLang][key] || key;
}

/* ------------------------------------------------------------
   SHORTCUTS TO THE PAGE ELEMENTS
   Skroty do elementow strony.
   document.getElementById finds an element by its id.
   document.getElementById znajduje element po jego id.
   ------------------------------------------------------------ */
const incomeList = document.getElementById("income-list");
const spendingList = document.getElementById("spending-list");
const investmentsList = document.getElementById("investments-list");
const datesList = document.getElementById("dates-list");
const notesList = document.getElementById("notes-list");

const totalIncomeEl = document.getElementById("total-income");
const totalSpendingEl = document.getElementById("total-spending");
const balanceEl = document.getElementById("balance");
const warningEl = document.getElementById("warning");

/* ------------------------------------------------------------
   HELPERS
   Funkcje pomocnicze.
   ------------------------------------------------------------ */

// Format a number as pounds: 1234.5 -> "£1,234.50".
// Formatuje liczbe jako funty: 1234.5 -> "£1,234.50".
function formatMoney(value) {
  const locale = currentLang === "pl" ? "pl-PL" : "en-GB";
  return "£" + value.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

// Convert any period to a monthly amount, so we can compare fairly.
// Przelicza dowolny okres na kwote miesieczna, zeby porownywac uczciwie.
// week  -> amount * 52 / 12
// month -> amount
// year  -> amount / 12
function toMonthly(amount, period) {
  if (period === "week") {
    return amount * 52 / 12;
  }
  if (period === "year") {
    return amount / 12;
  }
  return amount; // month (default)
}

// Create one list row with text, amount and a delete button.
// Tworzy jeden wiersz listy z tekstem, kwota i przyciskiem usuwania.
function createRow(text, amountText, amountClass, onDelete) {
  const li = document.createElement("li");

  const label = document.createElement("span");
  label.textContent = text;

  const amount = document.createElement("span");
  amount.className = "entry-amount " + amountClass;
  amount.textContent = amountText;

  const del = document.createElement("button");
  del.className = "entry-delete";
  del.textContent = t("btnDelete");
  del.addEventListener("click", onDelete);

  li.appendChild(label);
  li.appendChild(amount);
  li.appendChild(del);
  return li;
}

/* ------------------------------------------------------------
   DRAWING THE LISTS
   Rysowanie list.
   Clear the list, then add every entry again.
   Czysci liste, potem dodaje kazda pozycje ponownie.
   ------------------------------------------------------------ */

function renderBudget() {
  incomeList.innerHTML = "";
  spendingList.innerHTML = "";

  budgetEntries.forEach(function (entry, index) {
    // Budget rows are grouped by type: income or spending.
    // Wiersze budzetu sa dzielone wedlug typu: przychod lub wydatek.
    const isSpending = entry.type === "spending";
    const target = isSpending ? spendingList : incomeList;
    const amountClass = isSpending ? "is-spending" : "is-income";
    const text = entry.name + " (" + entry.period + ")";

    // The amount we show: the detail total if the category has details,
    // otherwise the amount typed on the category itself.
    // Kwota, ktora pokazujemy: suma szczegolow jesli kategoria ma szczegoly,
    // w przeciwnym razie kwota wpisana przy samej kategorii.
    const details = shoppingEntries.filter(function (s) {
      return s.category === entry.name;
    });
    const detailTotal = details.reduce(function (sum, s) { return sum + s.price; }, 0);
    const shownAmount = details.length > 0 ? detailTotal : entry.amount;

    // Build the row by hand so a category can expand and show details.
    // Buduje wiersz recznie, by kategoria mogla sie rozwinac i pokazac szczegoly.
    const li = document.createElement("li");
    li.className = "entry-row";

    const head = document.createElement("div");
    head.className = "entry-head";

    // Both income and spending categories can expand.
    // Zarowno przychody jak i wydatki moga sie rozwijac.
    const arrow = document.createElement("button");
    arrow.className = "entry-arrow";
    arrow.textContent = entry.open ? "▾" : "▸";
    arrow.title = t("detailsTitle");
    arrow.addEventListener("click", function () {
      entry.open = !entry.open;
      renderAll();
    });
    head.appendChild(arrow);

    const label = document.createElement("span");
    label.className = "entry-label";
    label.textContent = text;
    head.appendChild(label);

    const amount = document.createElement("span");
    amount.className = "entry-amount " + amountClass;
    amount.textContent = formatMoney(shownAmount);
    head.appendChild(amount);

    const del = document.createElement("button");
    del.className = "entry-delete";
    del.textContent = t("btnDelete");
    del.addEventListener("click", function () {
      budgetEntries.splice(index, 1);
      renderAll();
    });
    head.appendChild(del);

    li.appendChild(head);

    // When open, show the details and a small form to add one.
    // Gdy otwarte, pokazuje szczegoly i maly formularz, by dodac nowy.
    if (entry.open) {
      li.appendChild(buildDetailsBlock(entry));
    }

    target.appendChild(li);
  });
}

// Build the expandable details block for one spending category.
// Buduje rozwijany blok szczegolow dla jednej kategorii wydatkow.
function buildDetailsBlock(entry) {
  const block = document.createElement("div");
  block.className = "details-block";

  const details = shoppingEntries.filter(function (s) {
    return s.category === entry.name;
  });

  if (details.length === 0) {
    const empty = document.createElement("p");
    empty.className = "details-empty";
    empty.textContent = t("detailsEmpty");
    block.appendChild(empty);
  }

  details.forEach(function (detail) {
    const row = document.createElement("div");
    row.className = "detail-row";

    const text = document.createElement("span");
    text.textContent = detail.name + " (" + detail.date + ")";

    const price = document.createElement("span");
    price.className = "detail-amount";
    price.textContent = formatMoney(detail.price);

    const del = document.createElement("button");
    del.className = "entry-delete";
    del.textContent = t("btnDelete");
    del.addEventListener("click", function () {
      // Remove this detail by value.
      // Usuwa ten szczegol po wartosci.
      const i = shoppingEntries.indexOf(detail);
      if (i > -1) {
        shoppingEntries.splice(i, 1);
      }
      renderAll();
    });

    row.appendChild(text);
    row.appendChild(price);
    row.appendChild(del);
    block.appendChild(row);
  });

  // Small inline form: product name and price, then Add.
  // Maly formularz w linii: nazwa produktu i cena, potem Dodaj.
  const form = document.createElement("form");
  form.className = "detail-form";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.className = "field";
  nameInput.placeholder = t("productPlaceholder");
  nameInput.required = true;

  const priceInput = document.createElement("input");
  priceInput.type = "number";
  priceInput.className = "field";
  priceInput.placeholder = t("pricePlaceholder");
  priceInput.min = "0.01";
  priceInput.step = "0.01";
  priceInput.required = true;

  const addBtn = document.createElement("button");
  addBtn.type = "submit";
  addBtn.className = "btn btn-primary btn-small";
  addBtn.textContent = t("btnAddDetail");

  form.appendChild(nameInput);
  form.appendChild(priceInput);
  form.appendChild(addBtn);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = nameInput.value.trim();
    const price = parseFloat(priceInput.value);
    if (name === "" || !(price > 0)) {
      return;
    }
    shoppingEntries.push({
      name: name,
      price: price,
      category: entry.name,
      date: new Date().toISOString().slice(0, 10)
    });
    renderAll();
  });

  block.appendChild(form);
  return block;
}


function renderInvestments() {
  investmentsList.innerHTML = "";

  investmentEntries.forEach(function (entry, index) {
    // Profit = current value minus what was paid in.
    // Zysk = wartosc teraz minus to, co wplacono.
    const profit = entry.value - entry.paid;
    const sign = profit >= 0 ? "+" : "";
    const text = entry.name + " (" + entry.date + ") paid " + formatMoney(entry.paid);
    const amountClass = profit >= 0 ? "is-income" : "is-spending";
    const amountText = sign + formatMoney(profit);

    const row = createRow(text, amountText, amountClass, function () {
      investmentEntries.splice(index, 1);
      renderAll();
    });
    investmentsList.appendChild(row);
  });
}

/* ------------------------------------------------------------
   THE MATHS - totals, balance and warning
   Obliczenia - sumy, saldo i ostrzezenie.
   ------------------------------------------------------------ */

function updateTotals() {
  let income = 0;
  let spending = 0;

  // Loop over every budget line and add it to the right total.
  // Petla po kazdej pozycji budzetu i dodanie jej do wlasciwej sumy.
  budgetEntries.forEach(function (entry) {
    // Details replace the category amount, so nothing is counted twice:
    // if a category has details, count only them.
    // Szczegoly zastepuja kwote kategorii, wiec nic sie nie liczy dwa razy:
    // jesli kategoria ma szczegoly, liczymy tylko je.
    const details = shoppingEntries.filter(function (s) {
      return s.category === entry.name;
    });
    const value = details.length > 0
      ? details.reduce(function (sum, s) { return sum + s.price; }, 0)
      : toMonthly(entry.amount, entry.period);

    if (entry.type === "income") {
      income += value;
    } else {
      spending += value;
    }
  });

  const balance = income - spending;

  totalIncomeEl.textContent = formatMoney(income);
  totalSpendingEl.textContent = formatMoney(spending);
  balanceEl.textContent = formatMoney(balance);

  // Colour the balance: green when positive, red when negative.
  // Koloruje saldo: zielone gdy dodatnie, czerwone gdy ujemne.
  balanceEl.classList.remove("is-positive", "is-negative");
  balanceEl.classList.add(balance >= 0 ? "is-positive" : "is-negative");

  // Show the warning only when spending is higher than income.
  // Pokazuje ostrzezenie tylko gdy wydatki sa wieksze niz przychody.
  if (spending > income) {
    warningEl.hidden = false;
  } else {
    warningEl.hidden = true;
  }

  // Limit alerts work only in enforce mode with a limit set.
  // Alerty limitu dzialaja tylko w trybie pilnuj i gdy limit jest ustawiony.
  const alertNear = document.getElementById("alert-near");
  const alertOver = document.getElementById("alert-over");
  alertNear.hidden = true;
  alertOver.hidden = true;

  if (workMode === "enforce" && spendingLimit > 0) {
    if (spending > spendingLimit) {
      alertOver.hidden = false;
      popupAlert("over", t("popupOver") + " " + formatMoney(spendingLimit) + ".");
    } else if (spending >= spendingLimit * 0.8) {
      // 80% of the limit is "close". / 80% limitu to "blisko".
      alertNear.hidden = false;
      popupAlert("near", t("popupNear") + " " + formatMoney(spendingLimit) + ".");
    }
  }
}

/* ------------------------------------------------------------
   ALERT POPUP
   Okno alertu.
   kind is "over" (red) or "near" (yellow). Shown once per kind.
   kind to "over" (czerwone) lub "near" (zolte). Raz na rodzaj.
   ------------------------------------------------------------ */
let lastAlertKind = "";

function popupAlert(kind, message) {
  // Do not repeat the same alert over and over.
  // Nie powtarza tego samego alertu w kolko.
  if (lastAlertKind === kind) {
    return;
  }
  lastAlertKind = kind;

  const modal = document.getElementById("alert-modal");
  const box = document.getElementById("alert-box");
  document.getElementById("alert-message").textContent = message;
  document.getElementById("alert-title").textContent = t("alertPopupTitle");

  // Colour the box: red for over, yellow for near.
  // Koloruje okno: czerwone przy przekroczeniu, zolte przy zblizaniu.
  box.classList.remove("is-over", "is-near");
  box.classList.add(kind === "over" ? "is-over" : "is-near");
  modal.hidden = false;
}

/* ------------------------------------------------------------
   THEME (light / dark)
   Motyw (jasny / ciemny).
   The choice is kept in localStorage, like the language.
   Wybor jest trzymany w localStorage, tak jak jezyk.
   ------------------------------------------------------------ */
const THEME_KEY = "money-mate-theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("theme-icon").textContent = theme === "dark" ? "☀" : "🌙";
  localStorage.setItem(THEME_KEY, theme);
}

document.getElementById("theme-toggle").addEventListener("click", function () {
  const now = document.documentElement.getAttribute("data-theme");
  applyTheme(now === "dark" ? "light" : "dark");
});

// Start with the saved theme, or light.
// Start z zapisanym motywem lub jasnym.
applyTheme(localStorage.getItem(THEME_KEY) || "light");

// Close the alert popup.
// Zamyka okno alertu.
document.getElementById("alert-ok").addEventListener("click", function () {
  document.getElementById("alert-modal").hidden = true;
});

document.getElementById("alert-modal").addEventListener("click", function (event) {
  if (event.target === this) {
    this.hidden = true;
  }
});

// Fill the category dropdown in the spending-details form.
// Wypelnia liste kategorii w formularzu szczegolow wydatkow.
// (category dropdown removed - details are added inside each category)
// (lista kategorii usunieta - szczegoly dodaje sie wewnatrz kazdej kategorii)
function renderCategoryOptions() {
  const select = document.getElementById("shopping-category");
  if (!select) {
    return;
  }
  const previous = select.value;
  select.innerHTML = "";

  // Every spending line's name becomes a category.
  // Nazwa kazdej pozycji wydatkow staje sie kategoria.
  const categories = budgetEntries
    .filter(function (e) { return e.type === "spending"; })
    .map(function (e) { return e.name; });

  categories.forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });

  // Keep the old choice if it still exists.
  // Zachowuje poprzedni wybor, jesli nadal istnieje.
  if (categories.includes(previous)) {
    select.value = previous;
  }
}

// Draw the important dates list.
// Rysuje liste waznych dat.
function renderDates() {
  datesList.innerHTML = "";
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  dateEntries.forEach(function (entry, index) {
    const li = document.createElement("li");
    li.className = "note-row";

    // How many days until the date? Negative means it has passed.
    // Ile dni do daty? Ujemne znaczy, ze juz minela.
    const when = new Date(entry.date + "T00:00:00");
    const daysLeft = Math.round((when - today) / 86400000);

    const text = document.createElement("span");
    text.className = "note-text";
    text.textContent = entry.date + " — " + entry.text;

    // Colour soon or overdue dates, so they stand out.
    // Koloruje bliskie lub zalegle daty, by byly widoczne.
    if (daysLeft < 0) {
      li.classList.add("date-passed");
      text.textContent += "  ⚠ " + t("datePassed");
    } else if (daysLeft <= 3) {
      li.classList.add("date-soon");
      text.textContent += "  ⏰ " + t("dateSoon");
    }

    const del = document.createElement("button");
    del.className = "entry-delete";
    del.textContent = t("btnDelete");
    del.addEventListener("click", function () {
      dateEntries.splice(index, 1);
      renderAll();
    });

    li.appendChild(text);
    li.appendChild(del);
    datesList.appendChild(li);
  });
}

/* ------------------------------------------------------------
   DATE REMINDER POPUP
   Okno przypomnienia o dacie.
   On load, if a date is today or within 3 days, show it once.
   Przy starcie, jesli data jest dzis lub w ciagu 3 dni, pokaz raz.
   ------------------------------------------------------------ */
function checkDateReminders() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const soon = dateEntries.filter(function (entry) {
    const when = new Date(entry.date + "T00:00:00");
    const daysLeft = Math.round((when - today) / 86400000);
    return daysLeft >= 0 && daysLeft <= 3;
  });
  if (soon.length === 0) {
    return;
  }
  // Build a short list of names.
  // Buduje krotka liste nazw.
  const names = soon.map(function (e) {
    return e.date + " " + e.text;
  }).join(", ");
  popupAlert("near", t("popupDate") + " " + names);
}

// Draw the notes list.
// Rysuje liste notatek.
function renderNotes() {
  notesList.innerHTML = "";
  noteEntries.forEach(function (entry, index) {
    const li = document.createElement("li");
    li.className = "note-row";

    const text = document.createElement("span");
    text.className = "note-text";
    text.textContent = entry.text;

    const del = document.createElement("button");
    del.className = "entry-delete";
    del.textContent = t("btnDelete");
    del.addEventListener("click", function () {
      noteEntries.splice(index, 1);
      renderAll();
    });

    li.appendChild(text);
    li.appendChild(del);
    notesList.appendChild(li);
  });
}

// Redraw everything. Called after any change.
// Przerysowuje wszystko. Wywolywane po kazdej zmianie.
function renderAll() {
  renderBudget();
  renderInvestments();
  renderDates();
  renderNotes();
  updateTotals();
  saveAll();
}
/* ------------------------------------------------------------
   SHOWING THE RIGHT SECTION
   Pokazywanie wlasciwej sekcji.
   Each panel has data-section with the modes it belongs to.
   Kazdy panel ma data-section z trybami, do ktorych nalezy.
   ------------------------------------------------------------ */
function applyMode() {
  const panels = document.querySelectorAll("[data-section]");
  panels.forEach(function (panel) {
    // The list of allowed modes, e.g. "personal business".
    // Lista dozwolonych trybow, np. "personal business".
    const allowed = panel.dataset.section.split(" ");
    if (allowed.includes(currentMode)) {
      panel.hidden = false;
    } else {
      panel.hidden = true;
    }
  });
}

/* ------------------------------------------------------------
   LANGUAGE
   Jezyk.
   Copy every text from I18N into the page using data-i18n.
   Kopiuje kazdy tekst z I18N na strone uzywajac data-i18n.
   ------------------------------------------------------------ */
function applyLanguage() {
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (element) {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  // Mark the active language button.
  // Oznacza aktywny przycisk jezyka.
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
  });

  // Date and note hints depend on the chosen category.
  // Podpowiedzi daty i notatki zaleza od wybranej kategorii.
  applyCategoryHints();
}

// Set the date and note placeholders for the current category.
// Ustawia podpowiedzi daty i notatki dla biezacej kategorii.
function applyCategoryHints() {
  const set = I18N[currentLang].ph[currentMode];
  if (!set) {
    return;
  }
  const dateField = document.getElementById("date-text");
  const noteField = document.getElementById("note-text");
  if (dateField) {
    dateField.placeholder = set.date;
  }
  if (noteField) {
    noteField.placeholder = set.note;
  }
}

/* ------------------------------------------------------------
   SAVING AND LOADING
   Zapis i wczytywanie.
   localStorage keeps the data on this device, in this browser.
   localStorage trzyma dane na tym urzadzeniu, w tej przegladarce.
   ------------------------------------------------------------ */

// Build one empty set of lists (used for each category).
// Tworzy jeden pusty zestaw list (uzywany dla kazdej kategorii).
function emptyCategory() {
  return {
    budget: [],
    shopping: [],
    investments: [],
    dates: [],   // important dates / wazne daty
    notes: [],   // free notes / dowolne notatki
    limit: 0,
    workMode: "monitor"
  };
}

// Build a whole new budget, with all three categories kept apart.
// Tworzy caly nowy budzet, z trzema kategoriami trzymanymi osobno.
// Personal, Business and Investments never share data.
// Personal, Business i Investments nigdy nie dziela danych.
function emptyBudget() {
  return {
    personal: emptyCategory(),
    business: emptyCategory(),
    investments: emptyCategory()
  };
}

// Copy the working lists back into the right category, then save.
// Kopiuje listy robocze do wlasciwej kategorii, potem zapisuje.
function saveAll() {
  if (!activeBudgetName) {
    return;
  }
  budgets[activeBudgetName][currentMode] = {
    budget: budgetEntries,
    shopping: shoppingEntries,
    investments: investmentEntries,
    dates: dateEntries,
    notes: noteEntries,
    limit: spendingLimit,
    workMode: workMode
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
}

// Read the saved data from the browser.
// Czyta zapisane dane z przegladarki.
function loadAll() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    budgets = JSON.parse(raw);
  }
  // Upgrade old data or start fresh, always with three categories.
  // Aktualizuje stare dane lub zaczyna od nowa, zawsze z trzema kategoriami.
  if (Object.keys(budgets).length === 0) {
    budgets["Home"] = emptyBudget();
  }
  // Make sure every budget has all three category sets.
  // Upewnia sie, ze kazdy budzet ma wszystkie trzy zestawy kategorii.
  Object.keys(budgets).forEach(function (name) {
    const b = budgets[name];
    if (!b.personal) {
      budgets[name] = emptyBudget();
    }
  });
}

// Point the working lists at the chosen budget AND category.
// Ustawia listy robocze na wybrany budzet ORAZ kategorie.
function applyCategory() {
  const set = budgets[activeBudgetName][currentMode];
  budgetEntries = set.budget;
  shoppingEntries = set.shopping;
  investmentEntries = set.investments;
  dateEntries = set.dates || [];
  noteEntries = set.notes || [];
  spendingLimit = set.limit || 0;
  workMode = set.workMode || "monitor";
  document.getElementById("limit-input").value = spendingLimit || "";
}

// Choose a budget, then load its current category.
// Wybiera budzet, potem laduje jego biezaca kategorie.
function selectBudget(name) {
  activeBudgetName = name;
  applyCategory();
}

// Fill the dropdown with every saved budget name.
// Wypelnia liste rozwijana wszystkimi zapisanymi nazwami budzetow.
function renderBudgetSelect() {
  const select = document.getElementById("budget-name-field");
  select.innerHTML = "";
  Object.keys(budgets).forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    if (name === activeBudgetName) {
      option.selected = true;
    }
    select.appendChild(option);
  });
}

/* ------------------------------------------------------------
   FORMS - reading what the user typed
   Formularze - czytanie tego, co wpisal uzytkownik.
   ------------------------------------------------------------ */

// Budget form: name, amount, period, type.
// Formularz budzetu: nazwa, kwota, okres, typ.
document.getElementById("budget-form").addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading / nie przeladowuje strony

  const name = document.getElementById("budget-name").value.trim();
  const amount = parseFloat(document.getElementById("budget-amount").value);
  const period = document.getElementById("budget-period").value;
  const type = document.getElementById("budget-type").value;

  // Amount must be above zero; otherwise we do nothing.
  // Kwota musi byc wieksza od zera; inaczej nic nie robimy.
  if (name === "" || !(amount > 0)) {
    return;
  }

  budgetEntries.push({ name: name, amount: amount, period: period, type: type });
  this.reset();
  renderAll();
});

// The spending-details panel and its form are no longer needed:
// details now live inside each spending category.
// Panel szczegolow wydatkow i jego formularz nie sa juz potrzebne:
// szczegoly sa teraz w kazdej kategorii wydatkow.

// Investments form: name, paid in, current value, date.
// Formularz inwestycji: nazwa, wplacone, wartosc teraz, data.
document.getElementById("investments-form").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("investment-name").value.trim();
  const paid = parseFloat(document.getElementById("investment-paid").value);
  const value = parseFloat(document.getElementById("investment-value").value);
  const date = document.getElementById("investment-date").value;

  if (name === "" || !(paid >= 0) || !(value >= 0)) {
    return;
  }

  investmentEntries.push({ name: name, paid: paid, value: value, date: date });
  this.reset();
  renderAll();
});

/* ------------------------------------------------------------
   SIDE PANEL TOGGLES (phone)
   Przelaczniki paneli bocznych (telefon).
   On a phone the title opens and closes the list under it.
   Na telefonie tytul otwiera i zamyka liste pod nim.
   ------------------------------------------------------------ */
document.querySelectorAll(".side-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.closest(".side-panel");
    // On a wide screen the list starts open, so a click folds it.
    // On a narrow screen it starts folded, so a click opens it.
    // Na szerokim ekranie lista startuje otwarta, wiec klik ja sklada.
    // Na waskim ekranie startuje zlozona, wiec klik ja otwiera.
    panel.classList.toggle("collapsed");
    panel.classList.toggle("is-open");
  });
});

// Start with the side lists open on a wide screen, folded on a phone.
// Start z listami otwartymi na szerokim ekranie, zlozonymi na telefonie.
function applySideDefaults() {
  const wide = window.matchMedia("(min-width: 821px)").matches;
  document.querySelectorAll(".side-panel").forEach(function (panel) {
    panel.classList.toggle("collapsed", !wide);
    panel.classList.toggle("is-open", wide);
  });
}
applySideDefaults();
window.addEventListener("resize", applySideDefaults);

// The budget panel folds the same way on a phone.
// Panel budzetu sklada sie tak samo na telefonie.
document.querySelectorAll(".panel-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.closest(".collapsible");
    panel.classList.toggle("is-open");
  });
});

// Income and Spending lists fold too (on every screen).
// Listy Przychody i Wydatki tez sie skladaja (na kazdym ekranie).
document.querySelectorAll(".mini-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const block = btn.closest(".collapsible-mini");
    block.classList.toggle("is-closed");
  });
});

// Important dates form.
// Formularz waznych dat.
document.getElementById("dates-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const text = document.getElementById("date-text").value.trim();
  const date = document.getElementById("date-when").value;
  if (text === "" || date === "") {
    return;
  }
  dateEntries.push({ text: text, date: date });
  this.reset();
  renderAll();
});

// Notes form.
// Formularz notatek.
document.getElementById("notes-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const text = document.getElementById("note-text").value.trim();
  if (text === "") {
    return;
  }
  noteEntries.push({ text: text });
  this.reset();
  renderAll();
});

/* ------------------------------------------------------------
   CATEGORY SWITCH
   Przelacznik kategorii.
   Clicking a button sets the mode and marks it active.
   Klikniecie przycisku ustawia tryb i oznacza go jako aktywny.
   ------------------------------------------------------------ */
const categoryButtons = document.querySelectorAll(".category-btn");

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // Save the list of the category we are leaving.
    // Zapisuje liste kategorii, z ktorej wychodzimy.
    saveAll();

    currentMode = button.dataset.mode;

    categoryButtons.forEach(function (b) {
      b.classList.remove("is-active");
    });
    button.classList.add("is-active");

    // Load the new category's own lists, then show its section.
    // Laduje wlasne listy nowej kategorii, potem pokazuje jej sekcje.
    applyCategory();
    applyCategoryHints();
    applyMode();
    renderAll();
  });
});

/* ------------------------------------------------------------
   WORK MODE (Monitor / Enforce)
   Tryb pracy (Monitoruj / Pilnuj).
   Monitor just watches. Enforce shows the limit and the alerts.
   Monitoruj tylko obserwuje. Pilnuj pokazuje limit i alerty.
   ------------------------------------------------------------ */
const modeButtons = document.querySelectorAll(".mode-btn");

modeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    workMode = button.dataset.workmode;
    modeButtons.forEach(function (b) {
      b.classList.remove("is-active");
    });
    button.classList.add("is-active");
    applyWorkMode();
    renderAll();
  });
});

// Show or hide the limit box depending on the mode.
// Pokazuje lub ukrywa ramke limitu zaleznie od trybu.
function applyWorkMode() {
  const limitBlock = document.querySelector(".limit-block");
  limitBlock.hidden = workMode !== "enforce";
  modeButtons.forEach(function (b) {
    b.classList.toggle("is-active", b.dataset.workmode === workMode);
  });
}

// The limit field: read the value and save it.
// Pole limitu: czyta wartosc i zapisuje ja.
document.getElementById("limit-input").addEventListener("input", function () {
  spendingLimit = parseFloat(this.value) || 0;
  // A new limit can bring a new alert.
  // Nowy limit moze przyniesc nowy alert.
  lastAlertKind = "";
  renderAll();
});

/* ------------------------------------------------------------
   LANGUAGE SWITCH
   Przelacznik jezyka.
   ------------------------------------------------------------ */
const langButtons = document.querySelectorAll(".lang-btn");

langButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentLang = button.dataset.lang;
    applyLanguage();
    renderAll(); // redraw rows so Delete / amounts follow the language
                 // przerysowuje wiersze, by Usun / kwoty szly za jezykiem
  });
});

/* ------------------------------------------------------------
   START
   Set today's date in the date fields, then draw the page.
   Ustawia dzisiejsza date w polach daty, potem rysuje strone.
   ------------------------------------------------------------ */
const today = new Date().toISOString().slice(0, 10);
document.getElementById("investment-date").value = today;

applyLanguage();
applyMode();
applyWorkMode();

/* ------------------------------------------------------------
   BUDGET (PROFILE) NAMES
   Nazwy budzetow (profili).
   Add, switch and delete profiles. Each keeps its own data.
   Dodaje, przelacza i usuwa profile. Kazdy ma wlasne dane.
   ------------------------------------------------------------ */
loadAll();

// Pick the first budget as the active one.
// Wybiera pierwszy budzet jako aktywny.
selectBudget(Object.keys(budgets)[0]);
renderBudgetSelect();
applyWorkMode();
renderAll();

// Remind about dates that are today or within 3 days, once at start.
// Przypomina o datach dzis lub w ciagu 3 dni, raz na starcie.
checkDateReminders();

// Switching the dropdown switches the visible budget.
// Zmiana listy rozwijanej przelacza widoczny budzet.
document.getElementById("budget-name-field").addEventListener("change", function () {
  selectBudget(this.value);
  applyWorkMode();
  renderAll();
});

// The + New button asks for a name and adds an empty budget.
// Przycisk + Nowy pyta o nazwe i dodaje pusty budzet.
document.getElementById("new-budget-btn").addEventListener("click", function () {
  const name = prompt(t("newBudgetPrompt"));
  if (!name) {
    return;
  }
  const clean = name.trim();
  if (clean === "" || budgets[clean]) {
    return; // empty name or already exists / pusta nazwa lub juz istnieje
  }
  budgets[clean] = emptyBudget();
  selectBudget(clean);
  renderBudgetSelect();
  renderAll();
});

// The Delete button removes the active budget.
// Przycisk Usun usuwa aktywny budzet.
document.getElementById("delete-budget-btn").addEventListener("click", function () {
  const names = Object.keys(budgets);
  // Never delete the last budget.
  // Nigdy nie usuwa ostatniego budzetu.
  if (names.length <= 1) {
    return;
  }
  delete budgets[activeBudgetName];
  selectBudget(Object.keys(budgets)[0]);
  renderBudgetSelect();
  renderAll();
});

/* ------------------------------------------------------------
   HELP WINDOW
   Okno pomocy.
   The button opens it; the X and the backdrop close it.
   Przycisk otwiera je; X i tlo zamykaja je.
   ------------------------------------------------------------ */
const helpModal = document.getElementById("help-modal");

document.getElementById("help-open").addEventListener("click", function () {
  helpModal.hidden = false;
});

document.getElementById("help-close").addEventListener("click", function () {
  helpModal.hidden = true;
});

// Clicking the dark background (not the box) also closes the window.
// Klikniecie ciemnego tla (nie ramki) tez zamyka okno.
helpModal.addEventListener("click", function (event) {
  if (event.target === helpModal) {
    helpModal.hidden = true;
  }
});
