# Money Mate — dokumentacja gotowa (PL)

> Wersja **gotowa, polska**. To wersja dla ludzi i nauczyciela.
> Folder `roboczy/` to wersja robocza (notatki); tutaj trafia to, co skończone.
> Dokument żyje: dopisujemy i dopracowujemy dalej, ale na tym etapie jest już kompletny.

## Spis treści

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

## Opis projektu

Money Mate to aplikacja działająca w przeglądarce do kontroli finansów — domowych, firmowych i oszczędności. Wersja dla rynku UK, waluta £, format daty DD/MM/YYYY.

- Stack: HTML, CSS, JS
- Bez logowania w wersji 1; dane zapisane lokalnie (localStorage)
- Na starcie użytkownik wybiera kategorię: Personal / Business / Investments
- Silnik liczy tak samo dla każdej kategorii: suma przychodów − suma wydatków = saldo, z ostrzeżeniem gdy wydatki przewyższają przychody

### Stan projektu (co działa, co do poprawy)

**Działa teraz:**
1. Dodawanie i usuwanie pozycji budżetu (przychody i wydatki)
2. Okres przy kwocie: tydzień / miesiąc / rok (przeliczane na miesiąc)
3. Szczegóły wydatków wewnątrz kategorii (bez dublowania)
4. Inwestycje z zyskiem lub stratą
5. Sumy, saldo i ostrzeżenie o przekroczeniu budżetu
6. Limit wydatków z alertem (blisko limitu / przekroczony)
7. Przełącznik kategorii: Personal / Business / Investments
8. Kilka nazwanych budżetów (dane w przeglądarce)
9. Dwa języki: angielski i polski
10. Okno pomocy „Jak korzystać"
11. Ważne daty i Notatki (osobno dla każdego sektora)
12. Osobne dane dla Personal / Business / Investments (nic się nie miesza)

**Do poprawy lub dodania:**
1. Gotowe listy kategorii dla każdego trybu (Business: National Insurance, VAT)
2. Alert jako okno (popup) + opis, jak ustawić limit
3. Poprawa układu formularzy
4. Eksport i import danych jako kopia zapasowa
5. Wireframe jako obrazek (mobile i desktop)
6. Dostępność: opisy dla czytników ekranu (osoby niewidome)
7. Podświetlanie dat, które minęły lub się zbliżają

## 1. User Experience

### 1.1 Strategy

#### Project Goals

Money Mate to proste narzędzie w przeglądarce do kontroli finansów — domowych, firmowych i oszczędności. Użytkownik wybiera kategorię (Personal, Business lub Investments), pozycje bierze z gotowej listy lub dodaje własne, wpisuje kwoty z okresem (tydzień / miesiąc / rok), a narzędzie od razu pokazuje sumy, zysk lub stratę i ostrzega, gdy wydatki przewyższają przychody. Celem jest szybka, czytelna kontrola nad pieniędzmi bez konta i bez skomplikowanych aplikacji.

#### User Goals

**Hot (pilne, teraz):**
- Chcę w minutę sprawdzić, czy w tym miesiącu jestem na plusie.
- Chcę szybko wpisać wydatek i od razu wiedzieć, ile mi zostało.
- Chcę wiedzieć, czy przekroczyłem budżet, zanim wydam więcej.

**Cold (planowe, długoterminowe):**
- Chcę prowadzić budżet miesiąc po miesiącu przez lata.
- Chcę widzieć, jak rosną moje oszczędności i ISA.
- Chcę rozumieć, na co realnie wydaję pieniądze.
- Chcę mieć dane bezpieczne lokalnie i móc zrobić kopię (eksport).
- Chcę prowadzić kilka osobnych budżetów naraz i nazwać je po swojemu — np. „Dom" dla całego gospodarstwa, „Dziecko" dla wydatków dziecka, „Wakacje" na wyjazd. Każdy budżet trzyma własne dane, żebym nie mieszał kategorii.

#### Business Goals

**Cel 1 — szkolny / edukacyjny (projekt na bootcamp)**
Money Mate to projekt do portfolio, który pokazuje, że potrafię zbudować działającą aplikację od UX do gotowego kodu. Ćwiczę na nim HTML, CSS i JS na realnym zadaniu. Drugi wymiar tego celu to edukacja: pokazać użytkownikowi, że prowadzenie budżetu jest ważne i łatwe — apka ma uświadamiać, nie straszyć.

W tej wersji **nie zbieramy żadnych danych użytkownika**. Dane (kto i ile wydaje) zostają wyłącznie u użytkownika, w jego przeglądarce (localStorage). Nie mają do nich dostępu ani my, ani żaden serwer. Dzięki temu nie odpowiadamy za wrażliwe dane finansowe i nie wchodzimy w obowiązki prawne związane z ich przetwarzaniem.

Aplikacja jest publikowana w **repozytorium na GitHub**. Miejsce hostingu (gdzie będzie wystawiona na żywo) nie jest jeszcze przesądzone — do ustalenia później. Niezależnie od hostingu zasada zostaje ta sama: hosting dostarcza **tylko kod aplikacji**, a dane użytkownika zapisują się wyłącznie w jego przeglądarce (localStorage). Dzięki temu dane nie znikają po odświeżeniu i można z nich korzystać lokalnie, a my nie mamy do nich dostępu i nie odpowiadamy za nie.

**Cel 2 — biznesowy (zarabiamy + przetwarzamy dane)**
Docelowo Money Mate to produkt, który zarabia: wersja darmowa dla ludzi na start, później płatna subskrypcja miesięczna. Ten model wymaga zbierania i przetwarzania danych o tym, jak ludzie korzystają z apki — to są dane cenne z punktu widzenia marketingu i analizy, potrzebne do badania modelu sprzedaży i ulepszania produktu.

Zbieranie danych działa **inaczej niż w Celu 1** i tylko **za wyraźną zgodą** użytkownika. Zgodę można wycofać w każdej chwili. Bez zgody nie zbieramy nic. Zbieramy dane **anonimowo** (bez imienia, e-maila i dokładnych kwot), wyłącznie zbiorczo do analizy: np. jakich kategorii używają ludzie, jak często wracają, których funkcji nie używają.

**Regulacje (UK) — co nas obowiązuje przy zbieraniu danych:**
- **UK GDPR** — rozporządzenie o ochronie danych; mówi, że dane zbieramy tylko za zgodą, w jasno podanym celu, i tylko tak długo, jak trzeba.
- **Data Protection Act 2018** — brytyjska ustawa, która uzupełnia UK GDPR.
- **ICO (Information Commissioner's Office)** — brytyjski organ, który pilnuje tych przepisów. Organizacje, które przetwarzają dane osobowe, muszą się zarejestrować i płacić roczną opłatę (Data Protection Fee), chyba że są z tego zwolnione.
- **Privacy notice (polityka prywatności)** — musimy jasno napisać, jakie dane zbieramy, po co i jak długo; użytkownik musi to widzieć przed wyrażeniem zgody.
- **Prawo do wycofania zgody** i do usunięcia danych — użytkownik może w każdej chwili przestać wyrażać zgodę i zażądać usunięcia.

**Zapis decyzji:** Cel 1 nie wymaga żadnej zgody ani rejestracji, bo nie dotykamy danych. Cel 2 wymaga zgody użytkownika, polityki prywatności i rejestracji w ICO — do zrobienia dopiero na etapie, gdy naprawdę zaczynamy zbierać dane. Do tego czasu Cel 2 zostaje na papierze.

#### Paper Only

Rzeczy, które planujemy, ale świadomie ich nie robimy teraz — zostają tylko na papierze:
- Zbieranie danych i subskrypcja (Cel 2) — opisane, ale nie wdrożone.
- Wersja Business z pełnymi brytyjskimi kategoriami (National Insurance, VAT, Corporation Tax).
- Logowanie i dane na wielu urządzeniach.
- Alerty e-mail i SMS — wymagają serwera i zgody użytkownika.
- Podłączenie notowań giełdowych (akcje, ETF) — wymaga zewnętrznego API i backendu.
- Aplikacja mobilna.

#### Sales Window and the Course

Projekt powstaje w ramach bootcampu Full Stack. Wersja 1 jest darmowa i służy do nauki oraz do portfolio. Sprzedaż (subskrypcja) wchodzi dopiero po wersji darmowej, gdy zbierzemy użytkowników i sprawdzimy, czy narzędzie się podoba. Kolejność: wersja darmowa teraz, płatna po walidacji.

#### Private Readers (B2C) and Companies (B2B)

- **B2C (osoby prywatne):** główny odbiorca wersji 1. Prowadzą budżet domowy, zakupy, oszczędności. Wybierają kategorię Personal lub Investments.
- **B2B (firmy):** przyszły odbiorca. Budżet firmowy z brytyjskimi kategoriami (National Insurance, VAT), wielu użytkowników. Wybierają kategorię Business. Na razie poza wersją 1.

#### Success Metrics

Po czym poznamy, że się udało:
- Użytkownik jest w stanie dodać pierwszy wpis w mniej niż 1 minutę od otwarcia.
- Użytkownik rozumie wynik (saldo) bez instrukcji.
- Karta zadań na Trello jest zamknięta w terminie (do 8 grudnia).
- Projekt zalicza bootcamp i wchodzi do portfolio.

#### Glossary

- **Budget (budżet)** — plan przychodów i wydatków na dany okres.
- **Income (przychód)** — pieniądze, które wchodzą.
- **Spending (wydatek)** — pieniądze, które wychodzą.
- **Balance (saldo)** — przychody minus wydatki.
- **Limit** — maksymalna kwota wydatków, po której dostajemy alert.
- **Category (kategoria)** — grupa wydatków, np. Jedzenie; może mieć szczegóły.
- **Detail (szczegół)** — pojedynczy produkt w kategorii, np. Chleb.
- **ISA (UK)** — brytyjskie konto oszczędnościowe z ulgą podatkową.
- **localStorage** — pamięć przeglądarki; dane zostają na urządzeniu.

### 1.2 Scope

Funkcje wyprowadzone z celów Strategy. Kolejność: Must / Should / Could / Will not have.

**Must have (źródło: Project Goals, User Goals hot/cold)**
1. Dodawanie przychodów i wydatków z kwotą i okresem (tydzień / miesiąc / rok).
2. Przeliczanie okresu na miesiąc, żeby sumy były porównywalne.
3. Sumy, saldo i ostrzeżenie, gdy wydatki > przychody.
4. Dodawanie i usuwanie pozycji.
5. Zapis danych w przeglądarce (localStorage) — dane nie znikają.

**Should have**
6. Kilka nazwanych budżetów (Personal / Business / Investments jako wybór).
7. Szczegóły wydatków wewnątrz kategorii (bez dublowania).
8. Limit wydatków z alertem (blisko limitu / przekroczony).
9. Przełącznik języka PL / EN.
10. Okno pomocy „Jak korzystać".

**Could have**
11. Gotowe listy kategorii dla każdego trybu.
12. Eksport i import danych.
13. Powiadomienie systemowe przy przekroczeniu limitu.
14. Ważne daty i notatki w każdym sektorze (zrobione).

**Will not have for now (bez issues)**
- Zbieranie danych, subskrypcja, konto, logowanie.
- E-mail i SMS jako alerty (wymaga serwera).
- Notowania giełdowe (wymaga API).
- Automatyczne wpisywanie i łączenie z zewnętrznymi kalendarzami (Google Calendar, Kalendarz) — wymaga integracji API, poza tym projektem.

**Zasady projektowe** (nie są funkcjami):
- Prostota i czytelność.
- Naturalna paleta (krem, zieleń, grafit), nie neonowa.
- Dwujęzyczne komentarze w kodzie (PL + EN).

### 1.3 Structure

Jedna strona w wersji 1: `index.html`.

**Nawigacja (góra strony):**
- Nazwa budżetu: lista + przycisk + Nowy / Usuń.
- Przełącznik języka: EN / PL.
- Przycisk „Jak korzystać" (otwiera okno pomocy).
- Przełącznik kategorii: Personal / Business / Investments.

**Kolejność bloków main (od góry do dołu):**
1. **Budget** — przychody i wydatki (rozwijane szczegóły).
2. **Investments** — oszczędności, ISA, zysk/strata.
3. **Result** — sumy, saldo, ostrzeżenie, limit i alerty.
4. **Ważne daty** — lista dat z opisem (np. urodziny, rachunki).
5. **Notatki** — dowolne notatki (np. „kupić prezent").

Bloki 4 i 5 pokazują się obok siebie na szerokich ekranach, pod sobą na telefonie. Każdy sektor (Personal / Business / Investments) ma własne daty i notatki.

Szkielet każdej strony: navbar → main → footer. Różni się tylko zawartość main.

### 1.4 Skeleton

Wireframe (układ bloków) — do przygotowania jako obrazki mobile i desktop. Bloki:
- Nagłówek z nazwą, językiem, kategoriami.
- Sekcja Budget (dwie listy: przychody, wydatki).
- Sekcja Investments (lista + formularz).
- Sekcja Result (wiersze sum + alerty).
Jedna kolumna na mobile, wyśrodkowana kolumna na desktopie.

### 1.5 Interface

**Paleta (naturalna):**
- Tło: kremowe `#F7F3EA`
- Karty: białe `#FFFFFF`
- Tekst: grafitowy `#2B2B28`
- Akcent: ciemna zieleń `#2F5D50`
- Przychody: zieleń `#2F7A4F`, Wydatki: ceglasty `#A6432E`
- Linie: `#E2DACB`

**Typografia:**
- Jeden font: Georgia (serif) — ciepły, ludzki. Nagłówki tego samego kroju, większe i pogrubione.

**Przyciski:**
- Główny (Add): pełne wypełnienie zielone, biały tekst.
- Mały (Delete, + Nowy): biały z obramowaniem.
- Strzałka rozwijania przy kategorii wydatków.

**Skala odstępów:** 8 / 12 / 16 / 22 / 28 px.
