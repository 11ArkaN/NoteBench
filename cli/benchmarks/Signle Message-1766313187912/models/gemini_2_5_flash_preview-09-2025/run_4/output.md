# Gemini 2.5 Flash Preview-09-2025 - Run 4

Token count: 19459
Word count: 6819
Character count: 53307

---

Poniższa notatka została stworzona na podstawie transkrypcji wykładu, uzupełniona i rozbudowana o szczegółowe wyjaśnienia, definicje oraz kontekst, tak aby była w pełni zrozumiała dla osoby nieposiadającej żadnej wcześniejszej wiedzy z omawianej tematyki. Zgodnie z instrukcją, transkrypcja dyktuje treść i kolejność zagadnień, które zostały maksymalnie rozbudowane.

---

# BIG DATA: ANALIZA, PRZETWARZANIE DANYCH I STRUKTURY SPOŁECZNOŚCI CYFROWYCH

## Wprowadzenie do BIG DATA i Optymalizacja Usług

**BIG DATA – przetwarzanie danych**

Big Data, czyli Zbiory Danych Wielkiego Wolumenu, odnoszą się do niezwykle dużych i złożonych zestawów danych, których przetwarzanie, analiza i interpretacja wymaga zastosowania specjalistycznych narzędzi, technologii oraz metod analitycznych. Dane te charakteryzują się tak zwanymi **5 V**, które definiują ich specyfikę:
1.  **Volume (Objętość):** Ogromna ilość generowanych danych (petabajty, eksabajty).
2.  **Velocity (Prędkość):** Szybkość, z jaką dane są generowane, zbierane i muszą być przetwarzane, często w czasie rzeczywistym.
3.  **Variety (Różnorodność):** Różne formaty i źródła danych (strukturalne, niestrukturalne, półstrukturalne – teksty, obrazy, wideo, dane czujników, logi).
4.  **Veracity (Wiarygodność/Jakość):** Stopień dokładności i zaufania do danych (dane często są niepełne, niejednoznaczne, lub zawierają szum).
5.  **Value (Wartość):** Potencjał danych do przekształcenia ich w informacje, które mogą prowadzić do zysku, wiedzy lub przewagi konkurencyjnej.

Obecne możliwości technologiczne, wspierane przez Big Data, pozwalają na analizę tak dużych ilości danych, że umożliwiają **optymalizację serwisu** na niespotykaną skalę. Optymalizacja ta skupia się przede wszystkim na:

*   **Responsywności i szybkości (Velocity):** Czas, w jakim użytkownik uzyskuje informacje w serwisie. Analiza czasu ładowania elementów, identyfikacja wąskich gardeł w infrastrukturze i oprogramowaniu, w celu zapewnienia jak najszybszego dostępu do treści. Jest to kluczowy czynnik dla utrzymania uwagi użytkownika i pozycjonowania strony.
*   **Sprzężeniu zwrotnym z mediami społecznościowymi i wyszukiwarkami (Variety):** Monitorowanie i analiza wzmianek, opinii, zapytań i nastrojów użytkowników (sentiment analysis) w celu uzyskania pełnego obrazu reakcji na produkt, usługę lub markę.
*   **Optymalizacji i pozycjonowaniu produktu, który jeszcze nie istnieje (Value):** Prowadzenie kampanii reklamowej (nawet dla produktu w fazie koncepcyjnej) i natychmiastowe zbieranie **feedbacku** z różnych źródeł. Pozwala to na:
    *   Określenie **skali produkcji** przed jej rozpoczęciem, minimalizując ryzyko nadprodukcji lub niedoboru.
    *   Ustalenie **optymalnej ceny** (price elasticity analysis), często zróżnicowanej w zależności od obszaru geograficznego lub profilu klienta.
*   **Nadzorowaniu i zarządzaniu cyklem życia oprogramowania (Veracity):** Monitorowanie błędów, **podatności (vulnerabilities)** i niedokładności, które ujawniają się już po wdrożeniu produktu na rynek.
    *   **Filozofia: Produkt nigdy nie jest w 100% przetestowany:** Oprogramowanie trafia do klienta po osiągnięciu pewnego poziomu testów, a krytyczne błędy często wychodzą dopiero w warunkach rzeczywistego użytkowania.
    *   **Wczesne reagowanie:** Uzyskany feedback (np. logi, raporty awarii, komentarze w mediach) pozwala na szybką identyfikację błędów krytycznych (np. degradacja podzespołów, zawieszenie urządzenia) i wydanie pilnych aktualizacji.

## Analiza Struktur Społeczności na Twitterze (Social Network Analysis - SNA)

Analiza sieci społecznościowych (SNA) jest narzędziem Big Data wykorzystującym teorię grafów do modelowania interakcji międzyludzkich i identyfikowania kluczowych wzorców komunikacji. W kontekście Twittera wyróżnia się dwie podstawowe, skrajne struktury: Sieć Wsparcia i Sieć Broadcastową.

### 1. Support Network lub Outward Hub and Spoke Twitter Community Structure (Sieć Wsparcia lub Zewnętrzny Piasta i Szprycha)

Struktura ta jest charakterystyczna dla interakcji dwukierunkowej, najczęściej występującej w obszarach obsługi klienta (customer support) lub zapytań i odpowiedzi.

**(Wstaw Figure 44)**

**Charakterystyka struktury:**

*   **Hub Account (Piasta):** Centralny punkt sieci. W przypadku analizy (Figure 44) jest to **DellCares**, oficjalne konto wsparcia technicznego firmy Dell. Piasta jest głównym nadawcą odpowiedzi i inicjatorem interakcji.
*   **Spokes (Szprychy):** Użytkownicy, którzy inicjują kontakt z piastą (zadają pytania, zgłaszają problemy, używają określonych słów kluczowych: `windows8`, `xps`, `csrblast`, `frustrated`, `moreproblems`, `delihell`, `helpme`, `iwishicouldmeet`, `dellcares`).
*   **Typ połączenia:** Piasta (DellCares) **odpowiada** szprychom (użytkownikom). Najważniejsza cecha to: **Spokes don’t connect to each other** (szprychy nie łączą się ze sobą). Użytkownicy skupiają się na uzyskaniu odpowiedzi od firmy Dell, a nie na rozmowie z innymi klientami.
*   **Rola sieci:** Reprezentuje bezpośrednią relację między klientem a działem wsparcia.

**Dodatkowe elementy w sieci wsparcia:**

*   **Small, dense groups (Małe, gęste grupy):** Niewielkie, silnie powiązane grupy użytkowników, które wchodzą w interakcje zarówno z piastą, **jak i między sobą**. Prowadzą własne dyskusje dotyczące centrum wsparcia Dell (np. `nevahold deals dellletstalk`, `bellletstalk`, `nevahold dell poor customerservice`). Świadczy to o istnieniu niezależnych, bardziej zaangażowanych społeczności wokół problemów lub marki.
*   **Isolates (Izolaty):** Użytkownicy, którzy użyli kluczowych fraz (np. w swoich tweetach), ale **nie weszli w interakcję** (nie wysłali wiadomości `replies-to` ani `mentions`) z kontem wsparcia ani z innymi kontami w sieci.

### 2. Broadcast Network Twitter Community Structure (Sieć Broadcastowa)

Struktura ta jest charakterystyczna dla komunikacji jednokierunkowej, gdzie głównym celem jest dystrybucja treści do jak najszerszej publiczności (np. kampanie społeczne, medialne, polityczne).

**(Wstaw Figure 40)**

**Charakterystyka struktury:**

*   **Hub (Nadawca/Broadcaster):** Centralny podmiot, generujący treść. W analizowanym przykładzie (Figure 40) jest to kampania związana z hasztagiem **#killthetrade** (np. o handlu kością słoniową i kłusownictwie).
*   **Spokes (Szprychy):** Użytkownicy, którzy **retweetują** (przekazują dalej) materiał piasty. Najważniejsza cecha to: **Spokes do not connect to one another** (szprychy nie łączą się ze sobą). Pełnią rolę biernej widowni, która po prostu retransmituje wiadomość do własnych sieci.
*   **Rola sieci:** Reprezentuje audytorium dla nadawcy.

**Dodatkowe elementy w sieci broadcastowej:**

*   **More densely interconnected groups (Bardziej gęste, połączone grupy):** Małe społeczności, które są zainteresowane **dyskutowaniem** tematu nadawcy (np. `G1 killthetrade elephant wwf twotonsavetheelephants`, `G4 killthetrade witthasand syria`). W przeciwieństwie do szprych, ci użytkownicy aktywnie wymieniają się opiniami i angażują w rozmowy z innymi.
*   **Isolates (Izolaty):** Wskazują, że wiadomość nadawcy (Broadcaster’s message) ma **widoczność poza „regulars”** (poza regularnymi retweetującymi). Są to osoby, które mogły zobaczyć treść, użyć hasztagu lub związanego z nim słowa kluczowego, ale nie stały się częścią aktywnego audytorium ani nie weszły w interakcje z innymi.

## Wykorzystanie Big Data do Wyszukiwania i Analizy Obrazów

Technologie Big Data pozwalają na zaawansowane przetwarzanie danych wizualnych, co znalazło zastosowanie w projektach takich jak te realizowane przez DARPA (Defense Advanced Research Projects Agency).

**(Wstaw Slide 161)**

**BIG DATA – DARPA – algorytm przeszukiwania zdjęć wg. cech (MEDIA SEARCH)**

*   **Zasada działania:** Wyszukiwarki, takie jak Yandex (który w przeszłości był podany jako przykład) czy Google (Google Lens, Wyszukiwanie Obrazem), są użyteczne w zakresie wyszukiwania według zdjęć.
*   **Wyszukiwanie według cech:** System analizuje obiekt znajdujący się na zdjęciu (np. kształt, kolor, wzór, tekstury, a także kontekst) i na podstawie tych **cech (features)** wyszukuje podobne obrazy w sieci.
*   **Indeksowanie i grupowanie:** Zdjęcia są masowo **zaindeksowane** (opisane metadanymi na podstawie ich zawartości wizualnej) i **grupowane** (klastrowane) według wspólnych cech, co umożliwia szybkie i precyzyjne przeszukiwanie ogromnych repozytoriów danych wizualnych.
*   **Wykorzystanie (Kontekst DARPA):** Takie algorytmy są kluczowe w dziedzinach wywiadowczych i bezpieczeństwa publicznego, umożliwiając identyfikację osób, obiektów, lokalizacji czy też wzorców zachowań na podstawie materiałów wideo i zdjęć pozyskanych z różnych źródeł.

---

# BIG DATA W FINANSACH I ADMINSTRACJI PUBLICZNEJ: USZCZELNIANIE SYSTEMU I DANE JAKO TOWAR

## Jednolity Plik Kontrolny (JPK) – Wczoraj

Początkowo gromadzenie danych z różnych obszarów finansów i rachunkowości wymusiło zmiany w ordynacji podatkowej, co doprowadziło do powstania idei **Jednolitego Pliku Kontrolnego (JPK)**, będącego formą usystematyzowanego zbioru danych księgowych i transakcyjnych.

**(Wstaw Slide 162)**

**Definicja i Kontekst:**
JPK (Standard Audit File) to zbiór danych, tworzony przez podatnika i przekazywany organom skarbowym w postaci ujednoliconego pliku elektronicznego (XML). Idea JPK miała na celu uszczelnienie systemu podatkowego poprzez ułatwienie kontroli skarbowych i analizę dużego wolumenu danych transakcyjnych.

**Podmioty Zobowiązane (Art. 193a. § 2 ordynacji podatkowej):**
Zobowiązanie do stosowania JPK obejmowało (stopniowo rozszerzane w czasie):
1.  Mikroprzedsiębiorcę.
2.  Małego przedsiębiorcę.
3.  Średniego przedsiębiorcę.
4.  Dużego przedsiębiorcę.

**Struktury JPK (Przykłady):**
JPK dzielił się na określone struktury danych, co pozwalało na gromadzenie szczegółowych informacji z różnych obszarów działalności:
*   **JPK\_KR:** Dane z **ksiąg rachunkowych**.
*   **JPK\_WB:** Dane z **wyciągów bankowych**.
*   **JPK\_MAG:** Dane z **magazynów** (przepływ towarów, stany magazynowe).
*   **JPK\_VAT:** Dane z ewidencji zakupu i sprzedaży VAT.
*   **JPK\_FA:** Dane o **fakturach VAT**.
*   **JPK\_PKPIR:** Dane z **podatkowej księgi przychodów i rozchodów**.
*   **JPK\_EWP:** Dane z ewidencji przychodów.
*   **JPK\_SF:** **Sprawozdania finansowe elektroniczne**.
*   **JPK\_VDEK:** Nowa struktura, która miała zastąpić JPK\_VAT oraz deklarację VAT (obowiązująca od 1 stycznia 2020).

**Mankament Systemu (Przed Ewolucją):**
Pierwotnym mankamentem JPK było to, że był on wysyłany przez przedsiębiorców jedynie **raz na miesiąc**. Uniemożliwiało to organom podatkowym **weryfikację danych w czasie rzeczywistym**, co utrudniało szybkie reagowanie na potencjalne oszustwa karuzelowe czy inne nieprawidłowości.

**Ewolucja w Kierunku Czasu Rzeczywistego: KSeF**
Brak weryfikacji w czasie rzeczywistym zachęcił Ministerstwo Finansów do stworzenia bardziej zaawansowanego systemu, który rozwinął się w kierunku **Krajowego Systemu e-Faktur (KSeF)**. KSeF będzie działał **w czasie rzeczywistym**, wysyłając fakturę do systemu Ministerstwa Finansów w momencie jej wystawienia (**kliknięcia**). Umożliwi to natychmiastowy wgląd i, co ważniejsze, **zestawienie powiązań pomiędzy przepływem towarów** w obrębie faktur, drastycznie uszczelniając system.

## Big Data – Korekta Zeznania: Dane Osobowe jako Przychód

Wykorzystanie Big Data w systemach publicznych i komercyjnych otwiera pole do radykalnie nowych interpretacji prawno-fiskalnych.

**(Wstaw Slide 163)**

**Korekta Zeznania Rocznego (PIT-36) – Interpolacja**

Hipoteza postawiona w ramach wykładu, mająca ukazać, jak daleko może się posunąć integracja systemów, dotyczy fiskalnej interpretacji **sprzedaży danych osobowych** klienta.

**Przykład Czekolady:**
*   Klient A kupuje czekoladę za **6 zł**.
*   Klient B kupuje czekoladę za **10 zł**.
*   Sklep (pozycjonowany jako *MOJA*, korzystający z kart lojalnościowych i profilowania) oferuje Klientowi A cenę obniżoną o **4 zł** (koszt różnicowy).

**Interpretacja Fiskalna (Jutro, które może zaskoczyć):**
W systemie o tak detalicznej kontroli (jak KSeF i e-paragony) możliwe jest, że urzędy skarbowe (Ministerstwo Finansów) zaczną interpretować różnicę w cenie (4 zł) jako:
*   **Dodatkowy przychód** dla Klienta A.
*   Przychód uzyskany z tytułu **wykonanej pracy**, którą jest **sprzedaż (pozyskanie) danych** tego klienta przez system sklepu/marketu.

$$\text{Korekta zeznania rocznego dla klienta A o: (10 zł - 6 zł = 4 zł) dodatkowy przychód - wykonana praca; pozyskane (sprzedane) dane}$$

Jeśli Klient A otrzymał produkt taniej o 4 zł, de facto **sprzedał** swoje dane za tę kwotę. W konsekwencji, taka transakcja (sprzedaż danych) mogłaby zostać doliczona do jego rocznego dochodu i podlegać opodatkowaniu (konieczność złożenia korekty zeznania rocznego PIT-36).

**Kontekst i Wpływ:**
Taka interpretacja wymagałaby nowej regulacji podatkowej, ale jest możliwa w kontekście pełnej integracji systemów. Gdyby rabaty i preferencyjne ceny były stosowane bez żadnego warunku (dla wszystkich), nie byłoby podstaw do ingerencji fiskalnej. Jednak **personalizacja ceny** na podstawie profilu użytkownika (czyli wykorzystania jego danych) stwarza podwaliny pod taką interpretację.

## E-Paragon: Nowoczesność i Konflikt Interesów

Wprowadzenie e-paragonu jest kolejnym krokiem w cyfrowej transformacji i gromadzeniu danych, ale jednocześnie wiąże się z ogromnymi pieniędzmi i walką o dostęp do **granularnych danych zakupowych**.

**(Wstaw Slide 164)**

**E-Paragon (Elektroniczny Paragon Fiskalny):**
*   **Charakterystyka:** Nowoczesna, bezpieczna usługa e-administracji, wspólny projekt Ministerstwa Finansów oraz Ministerstwa Rozwoju i Technologii.
*   **Wygoda:**
    *   **Dla Sprzedawcy:** Oszczędność czasu, brak kosztów druku, brak konieczności przechowywania fizycznych kopii.
    *   **Dla Klienta:** Paragon nie ulega zniszczeniu, zaginięciu ani wyblaknięciu. Rozwiązanie przyjazne dla środowiska.
*   **Funkcjonowanie:** Obecnie e-paragon jest już dostępny w **kasach wirtualnych** i niebawem będzie wdrażany na **kasach on-line** bez konieczności drukowania.
*   **Wybór Klienta:** Dopuszczenie wydawania paragonów elektronicznych daje klientowi wybór: papierowy paragon fiskalny lub e-paragon.

**Konflikt Danych i Preferencji:**
*   **Wartość Danych:** Dane kupowane przez klienta (co, kiedy, gdzie kupił) są **bezcenne** dla:
    *   Banków (scoring kredytowy, analiza wydatków).
    *   Marketów i firm (optymalizacja oferty, zarządzanie zapasami, prognozowanie popytu).
    *   Ministerstwa Finansów (potencjalna możliwość **hurtowej sprzedaży** danych Big Techom amerykańskim).
*   **Stawka w Grze:** Istnieje duża gra polityczno-ekonomiczna o to, **jakie preferencje** i w jakim stopniu **granularności (dokładności ziarnistej)** mogą być te dane sprzedawane i udostępniane.
*   **Świadomość Klienta:** W 99% przypadków klient nie jest świadomy wartości sprzedawanych przez siebie danych i konsekwencji związanych z ich profilowaniem.

---

# EKONOMIA UŻYTKOWNIKA W SIECI: AUKCJA PROFILU W 200 MILISEKUND

## Sieć – Serwisy w Sieci (Mapowanie Funkcjonalności)

Ewolucja internetu od prostego tekstu do WWW doprowadziła do powstania rozbudowanych, pączkujących w funkcjonalności serwisy, które same stały się kompleksowymi platformami. Z perspektywy Big Data, każda strona jest **mapą punktów zbierania danych**.

**(Wstaw Slide 165)**

Typowa struktura strony (np. strona firmowa połączona ze sklepem):
*   **Strona Główna:** Centralny punkt nawigacji.
*   **Oferta:** Szczegółowe podziały oferty (produkty, usługi).
*   **O Firmie:** Sekcje informacyjne (Misja/Wizja, Kim Jesteśmy, Partnerzy, Pracownicy, Certyfikaty).
*   **Sklep:** Moduł sprzedażowy, zawierający podziały (Kategorie, Produkty).
*   **Blog:** Treści generujące ruch (Wpisy, Kategorie).
*   **Kontakt/FAQ:** Narzędzia interakcji.

Każdy z tych podziałów i kliknięć to **punkt danych**, który może być rejestrowany przez systemy analityczne i wykorzystywany do profilowania użytkownika.

## Ustalanie Profilu Poszukiwanego Klienta (Look-Alike)

W nowoczesnym ekosystemie reklamowym (Programmatic Advertising), użytkownik wchodzący na stronę jest natychmiast wyceniany i poddawany aukcji. Czas tego procesu wynosi około **200 milisekund**.

**(Wstaw Slide 166)**

**Proces Profilowania Look-Alike:**

1.  **Reklamodawca:** Podmiot, który chce wyświetlić reklamę. Określa wstępne **wytyczne do licytacji**.
2.  **Baza Obecnych Klientów (CRM):** Przechowuje dane zaufanych, istniejących klientów.
3.  **Broker Danych (Data Broker) / Platforma Zarządzania Danymi (DMP):** To firmy zajmujące się gromadzeniem, łączeniem i profilowaniem danych. Analizują cechy klientów z CRM i tworzą **profil poszukiwanego klienta (tzw. look-alike)**. Jest to hipotetyczny, idealny klient, który ma największą szansę na konwersję (zakup).
4.  **Agencja Mediowa:** Działa w imieniu Reklamodawcy, wykorzystując Look-Alike do określenia strategii zakupu powierzchni reklamowej.

**Wniosek:** Użytkownik, który właśnie wszedł na stronę, jest porównywany z profilem Look-Alike. Im większe dopasowanie, tym wyższa wartość użytkownika w aukcji.

## Programmatic Advertising – Programowy Zakup Reklamy (200 ms)

Real-Time Bidding (RTB) jest rdzeniem aukcji reklamy cyfrowej, która dzieje się w czasie ładowania strony.

### 1. Przebieg Aukcji w Sieci

**(Wstaw Slide 167)**

1.  **Użytkownik/Przeglądarka:** Użytkownik wchodzi na Stronę Internetową (Wydawca).
2.  **Strona Internetowa (Wydawca):** Przeglądarka wysyła do serwera Wydawcy żądanie wczytania strony, w tym miejsca na reklamę.
3.  **Serwer Reklam Wydawcy (Ad Server):** Przekazuje informację do Platformy Podaży.
4.  **Platforma Podaży (SSP - Supply-Side Platform):**
    *   Działa na zlecenie Wydawcy.
    *   **Wystawia dane użytkownika** (profil, kontekst strony, identyfikatory) na **Giełdzie Reklam**.
    *   **Zaprasza DSP** (Platformy Popytu) do składania ofert w licytacji.

### 2. Licytacja na Giełdzie Reklam (Real-Time Bidding - RTB)

**(Wstaw Slide 168)**

**Proces Licytacji:**
1.  **SSP:** Wysyła zapytanie na Giełdę (Ad Exchange).
2.  **Giełda (Ad Exchange):** Otrzymuje zapytanie.
3.  **DSP (Demand-Side Platform):**
    *   Otrzymuje zapytanie.
    *   Działa na zlecenie Reklamodawcy.
    *   **Wycenia użytkownika** na podstawie Look-Alike Profile (z DMP/Brokera Danych).
    *   **Składa ofertę** (bid).
4.  **DMP (Data Management Platform):** Wzbogaca profil użytkownika.

**Kluczowe Dane Zawarte w Zapytaniu (dla RTB):**
Zapytanie wysłane na giełdę jest niezwykle szczegółowe, aby DSP mogło precyzyjnie ocenić wartość użytkownika:
*   **Identyfikator użytkownika** (np. z ciasteczek).
*   **Płeć, Rok Urodzenia**.
*   **Numer IP, Lokalizacja**.
*   **Zainteresowania**.
*   **Link referencyjny** (skąd przyszedł: wyszukiwana treść, kategoria strony źródłowej).
*   **Kategoria nadanej stronie**.

**Wynik Aukcji:**
*   **Cena:** Pojedyncze kliknięcie może kosztować 5 tysięcznych dolara ($0.005), ale ogromna liczba odwiedzin generuje znaczące przychody dla serwisu.
*   **Zwycięstwo:** Giełda wybiera zwycięzcę (najwyższa oferta) i informacja ta trafia z powrotem do SSP i Wydawcy.
*   **Wyświetlenie:** Reklama zwycięskiego Reklamodawcy zostaje wyświetlona użytkownikowi.

## 3. Schemat Programmatic Advertising (Widok Pełny)

**(Wstaw Slide 169)**

Schemat integruje wszystkie elementy ekosystemu, z Brokerem Danych i DMP po stronie popytu (reklamodawcy).

*   **Platforma Popytu (DSP):** Licytuje na Giełdzie Reklam (Ad Exchange) na zlecenie Reklamodawcy, wykorzystując profile z DMP.
*   **Giełda Reklam:** Rozsyła zapytania, agreguje proces licytacji, wybiera zwycięzcę.
*   **Broker Danych / DMP:** Wzbogaca profil użytkownika (dane demograficzne, behawioralne, transakcyjne) i dostarcza go do DSP. DMP to baza, w której platforma gromadzi i przetwarza informacje o użytkownikach (w tym dane z ciasteczek).

**Strategia Reklamodawcy:** Jeśli Reklamodawca zidentyfikuje bardzo duże dopasowanie użytkownika do profilu Look-Alike, cena (bid) rośnie. Przy mniejszym dopasowaniu, cena jest niższa.

## Synchronizowanie Ciasteczek (Cookie Syncing / Matching)

Aby ekosystem RTB działał efektywnie, musi istnieć mechanizm, który pozwoli na identyfikację tego samego użytkownika w różnych, często niezależnych domenach (SSP, DSP, DMP).

**(Wstaw Slide 170)**

**Definicja i Cel:**
Synchronizowanie Ciasteczek to proces dopasowywania identyfikatorów użytkowników (ID) między różnymi platformami Ad-Tech.
*   **Cel:** Umożliwienie platformie DSP (działającej na zlecenie reklamodawcy) **rozpoznawania użytkownika** w kolejnych licytacjach, nawet jeśli pochodzą z różnych stron internetowych. Utrzymuje to **ciągły, aktualizowany profil** behawioralny.

**Proces Synchronizacji:**
1.  **Po licytacji:** Identyfikator użytkownika (który był wystawiony na Giełdzie przez SSP) trafia do zwycięskiego DSP.
2.  **SSP:** Wysyła do Przeglądarki **żądanie cookie sync** oraz **żądanie przekierowania do DSP** (np. z ID-123).
3.  **Przeglądarka:** Wykonuje żądania:
    *   Przekazuje ID-123 do DSP.
    *   Przekazuje ID-123 do DMP.
4.  **DSP i DMP:** Zapisują lub dopasowują ten ID do już posiadanych profili użytkownika (lub tworzą nowy). W ten sposób profil użytkownika jest **stale aktualizowany** (`update jest ciągły`).

**Wniosek:** Warto regularnie czyścić ciasteczka i dane przeglądarki, aby ograniczyć ich osadzanie i ciągły *update* profilu użytkownika.

---

# STANDARYZACJA I WYKORZYSTANIE TECHNOLOGII ŚLEDZĄCYCH

## Standard HTTP Cookie i DNS Cookie

Mechanizmy śledzące mają swoje podstawy w formalnych standardach inżynierskich, jednak ich implementacja może prowadzić do niepożądanych skutków.

### 1. Standaryzacja HTTP Cookie

**(Wstaw Slide 171)**

**HTTP State Management Mechanism (RFC 6265, 2011)**
*   **Definicja:** Dokument Internet Engineering Task Force (IETF) definiuje nagłówki HTTP Cookie i Set-Cookie.
*   **Funkcja:** Używane przez serwery HTTP do **przechowywania stanu (cookies)** w przeglądarkach (HTTP user agents). Pozwala to serwerom na utrzymywanie **stanowej sesji** na protokole HTTP, który jest z natury **bezstanowy (mostly stateless)**.
*   **Kwestie Bezpieczeństwa:** Dokument przyznaje, że historyczne błędy (historical infelicities) w standardzie **obniżają ich bezpieczeństwo i prywatność**, ale są one powszechnie używane.
*   **Obsolete:** RFC 6265 zastąpił (obsoletes) wcześniejszy standard RFC 2965.

### 2. DNS Cookies

**(Wstaw Slide 14)**

**Domain Name System (DNS) Cookies (RFC 7873, 2016)**
*   **Definicja:** Lekki mechanizm bezpieczeństwa transakcji DNS.
*   **Funkcja:** Zapewnia **ograniczoną ochronę** serwerom i klientom DNS przed:
    *   Atakami **Denial-of-Service (DoS)**.
    *   Atakami **amplifikacji/fałszowania (amplification/forgery)**.
    *   Atakami zatruwania pamięci podręcznej (**cache poisoning**) przez atakujących poza ścieżką (off-path attackers).
*   **Wdrożenie:** Mechanizm jest tolerancyjny na NAT/NAT-PT i może być wdrażany przyrostowo.
*   **Kwestia Prywatności (Kluczowa):** **DNS Cookies nie mogą być używane do ogólnego śledzenia użytkowników Internetu (cannot be used to generally track Internet users)**, ponieważ są zwracane *tylko* na adres IP, z którego zostały pierwotnie odebrane.

**(Wstaw Slide 15)**

**DNS Cookie w Wiresharku**
W podglądzie pakietów sieciowych (Wireshark) widać, że DNS przesyła sekwencję danych związaną z ciasteczkiem. Jest to **długi binarny ciąg (lub sekwencja alfanumeryczna)**, który jest przekazywany jako część zapytania/odpowiedzi DNS. Potwierdza to, że mechanizmy śledzące i zarządzające stanem są obecne nawet w fundamentalnych protokołach internetowych.

## Invisible Tracker – Piksel Szpiegujący (Web Beacon)

**Firmy posiadają dużą chęć na dane** i potrafią stosować techniki śledzenia, które są niewidoczne dla użytkownika, bazując na prostych, ale efektywnych metodach.

**(Wstaw Slide 16)**

**Jednopikselowy GIF:**
*   **Charakterystyka:** Niezależny obiekt osadzany w treści strony, mający zaledwie **1 piksel na 1 piksel** rozdzielczości.
*   **Dane techniczne:** Złapany plik to GIF, 1x1 pixel, standard 89a, zawierający tylko **44 bajty** danych. Ze względu na miniaturowy rozmiar, jest całkowicie **niewidoczny** dla użytkownika.
*   **Funkcja (Telemetria):**
    *   W momencie wczytania strony, przeglądarka musi pobrać ten plik z serwera trzeciej strony (np. serwera trackera).
    *   Rejestrowane dane: **Adres IP użytkownika**, **potwierdzenie wyświetlenia** poczty/strony, **przypisana wartość** serwisu (z którego pochodzi).
    *   **Zaawansowane śledzenie:** Użycie dwóch pikseli lub ich osadzenie za pomocą kodu JavaScript w różnych zagłębieniach strony pozwala na określenie, **które części strony klient odwiedza i jak często**, co może być skorelowane z jego zainteresowaniem określonym produktem lub treścią.

**Przykład z Niebezpiecznika:** Nawet serwisy z branży bezpieczeństwa (np. *niebezpiecznik.pl*) używały takich pikseli do telemetrii, pomimo że aktywnie ostrzegały przed innymi formami śledzenia.

## Profilowanie Użytkowników na Serwisach Publicznych

Analiza Big Data ujawniła, że mechanizmy śledzące są masowo implementowane na stronach finansowanych z pieniędzy publicznych, gromadząc najbardziej wrażliwe dane.

**(Wstaw Slide 178)**

**Raport z 2019 Roku (Serwisy Publiczne i Trackery):**
*   Raport prześledził serwisy publiczne (rządowe, zdrowotne) w różnych krajach Europy.
*   **Wniosek:** Wiele serwisów publicznych posiadało **trackery** (np. Google, Facebook, Oracle, Rubicon Project, Dell, Adobe INC, itp.) podpięte pod ich domeny.
*   **Ironia:** To oznacza, że **pieniądze publiczne (podatników)** są wykorzystywane do finansowania infrastruktury, która umożliwia **profilowanie** tych samych obywateli przez komercyjne firmy Big Tech.
*   **Kwestia Wyceny:** Skoro serwisy publiczne generują dane (złoże złota XXI wieku), które są wykorzystywane komercyjnie, powinny one generować również **przychód dla budżetu państwa**.

**(Wstaw Slide 181)**

**Wrażliwość Profilowanych Tematów:**
Dane gromadzone przez trackery na serwisach publicznych dotyczyły wysoce wrażliwych i prywatnych tematów, co wzmacnia problem etyczny i prawny:
*   **HIV:** (symptomy, postępowanie, testowanie).
*   **Pregnancy (Ciąża):** (prawa do urlopu, aborcja, postępowanie).
*   **Mental Illness (Problemy Psychiczne):** (symptomy, lęk, depresja poporodowa).
*   **Alcoholism (Alkoholizm):** (leczenie, pomoc dla rodzin, oznaki).
*   **Cancer (Rak):** (przeżywalność, ubezpieczenie, postępowanie po diagnozie).

**Konsekwencje:** Użytkownik poszukujący informacji na tak delikatne tematy w serwisie publicznym staje się natychmiast **sprofilowany** i ta informacja może zostać wykorzystana komercyjnie (np. do personalizacji reklam, wyceny ubezpieczenia, itp.).

---

# SOCJOTECHNIKA I BEZPIECZEŃSTWO WOBEC CZYNNIKA LUDZKIEGO

## Socjotechnika (Inżynieria Społeczna) – Nowe Kanały Ataku

Socjotechnika, jako element inżynierii społecznej, to wykorzystanie psychologii do nakłonienia ofiary do ujawnienia informacji lub wykonania działań, które prowadzą do naruszenia bezpieczeństwa.

**Ewolucja Kanałów Ataku:**
1.  **Forma Papierowa (Wczoraj):** Tradycyjne listy z wezwaniem do zapłaty (jak w przykładzie poniżej).
2.  **Email (Dzisiaj):** Phishing, spoofing, wiadomości podszywające się pod banki/instytucje.
3.  **Kanał Dźwiękowy (Dzisiaj/Jutro):** Oszustwa telefoniczne (np. *na wnuczka*, podszywanie się pod bankowca/policjanta).
4.  **Wideo/Deepfake (Jutro):** Modyfikacja obrazu w czasie rzeczywistym, aby ofiara widziała znajomą osobę (np. syna, córkę) i została wytrącona z równowagi, co ma ułatwić przejęcie pieniędzy.

### Case Study: Wezwanie do Zapłaty Lex Superior

**(Wstaw Slide 185)**

**Przedmiot Ataku (Oszustwa):** **Przesądowe Wezwanie do Zapłaty** (lub złożenia wyjaśnień w sprawie przestępstwa) za bezprawne rozpowszechnianie utworu audiowizualnego w sieci **BitTorrent**.

*   **Zasada Działania BitTorrent:** Sieć działa dwukierunkowo – jednokierunkowe ściąganie jest legalne, ale udostępnianie (seeding) jest karalne.
*   **Elementy Socjotechniczne:**
    *   **Presja Czasu:** Wymóg zapłaty w terminie **7 dni**.
    *   **Wysokość Kwoty:** Kwota **750,00 PLN** jest wystarczająco wysoka, by zmotywować do szybkiej reakcji, ale na tyle niska, by ofiara wolała zapłacić (polubownie) niż wdawać się w kosztowny i czasochłonny proces sądowy.
    *   **Autorytet:** Użycie nazwy **Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O.** (Spółka z o.o.) – jest to struktura **dźwiękonaśladowcza**, mająca na celu uwiarygodnienie działania, mimo że firma ma status zwykłej spółki handlowej.

**(Wstaw Slide 186)**

**Wykorzystanie Systemu Prawnego (Procedural Exploitation):**
*   **Prawny Paragraf:** Czyn zagrożony karą pozbawienia wolności do lat dwóch (art. 116 ust. 1 i 4 Ustawy o prawie autorskim i prawach pokrewnych).
*   **Wydział Policji:** Postępowanie (dochodzenie w fazie *in rem*) zostało rzeczywiście wszczęte przez **Komendę Miejską Policji w Olsztynie (sygn. akt I Ds. 1180/14)**.
*   **Cel Zgłoszenia na Policję:** Ponieważ prawo nie zmienia się szybko, policja była **zobowiązana** do podjęcia działań. W toku dochodzenia (analiza logów i hash’ów BitTorrent) wszystkie **dane abonentów** (osób, które udostępniały plik) zostały zebrane i **dostarczone Kancelarii** (podmiotowi, który zgłosił przestępstwo). Firma uzyskała w ten sposób **gotową listę ofiar** od organu państwowego.

### Fundamentalne Reguły Socjotechniczne

Socjotechnika wykorzystuje wrodzone mechanizmy psychologiczne. Odporność na nie może być budowana jedynie przez **świadomość** i **podniesienie poprzeczki percepcji**.

**(Wstaw Slide 21)**

| Reguła | Opis | Kontekst / Zastosowanie |
| :--- | :--- | :--- |
| **1. Reguła Wzajemności** | W odpowiedzi na dobro (pomoc, podarunek) czujemy nieodpartą chęć natychmiastowego odwdzięczenia się. | **Marketing:** Darmowe próbki, bezpłatne testy (Dopamina rośnie w momencie otrzymania dobra, co osłabia racjonalne myślenie). |
| **2. Reguła Konsekwencji** | Po zaangażowaniu się w coś, dążymy do realizacji zamierzonego celu. **Impuls aktywujący** jest kluczowy. | **Oszustwa:** Po wykonaniu małej, "bezpiecznej" czynności (np. kliknięciu w link), ofiara jest bardziej skłonna do wykonania kolejnych, bardziej ryzykownych kroków. Niezwykle niebezpieczna przy **głębokim profilowaniu**. |
| **3. Reguła Dowodu Społecznego** | Łatwiej jest nas przekonać do czegoś, jeśli udowodni się, że **inni** myślą, mówią lub zachowują się tak samo. | **Ewolucyjny podatek:** Ucieczka z grupą na sawannie zwiększała szanse przeżycia (przekazywanie DNA). **Marketing:** Recenzje, sondaże, bestsellery. |
| **4. Reguła Sympatii** | Chętniej ulegamy prośbom osób, które lubimy. | **Reklama:** Wykorzystanie lubianych aktorów, autorytetów, miła i przyjazna obsługa. |
| **5. Reguła Autorytetu** | Trudno sprzeciwiać się komuś, kto wydaje się "postawiony wyżej", mądrzejszy lub bardziej doświadczony. | **Atak:** Podszywanie się pod autorytety (policja, prezes, ekspert). **Mitigacja:** Przełamywanie reguły przez **zadawanie pytań** – dążenie do konsensusu informacyjnego. |
| **6. Reguła Niedostępności** | Przekonanie o wartości czegoś rośnie, gdy jest to czasowo lub długotrwale niedostępne. | **Marketing:** Limitowane edycje, oferty czasowe "tylko do jutra". |
| **7. Reguła Wartości** | (Reguła maksymalizacji własnego zysku). Chętniej walczymy o rzeczy wartościowe (lub te, które w połączeniu z niedostępnością takimi się wydają). | **Oszustwa:** Obiecywanie szybkiego, dużego zysku, który jest "tylko dla wybranych". |

## Komunikacja Interpersonalna a AI

**(Wstaw Slide 191)**

Komunikacja interpersonalna, pierwotnie będąca "łącznością, wymianą, rozmową" (*communicatio*), dzieli się na:

1.  **Komunikację Werbalną:** Oparta na słowie (treści).
2.  **Komunikację Niewerbalną:** **Przekaz bezsłowny**.

**(Wstaw Slide 194)**

**Komunikacja Niewerbalna (Krytyczny Kanał Danych):**
To wszystko, co emanuje z człowieka, a nie jest bezpośrednią treścią mowy:
*   **Ruchy ciała:** Mimika twarzy, kinezetyka (postawa, gesty), kontakt wzrokowy.
*   **Głos:** Intonacja, barwa, tempo.
*   **Wygląd i otoczenie:** Ubiór, wystrój, akcesoria.

**AI i Interpretacja Niewerbalna:**
Systemy i algorytmy (w tym wbudowane w urządzenia, np. w telefonach) nauczyły się **interpretować komunikację niewerbalną**.
*   **Analiza Mimiki:** Algorytmy są w stanie analizować mimikę twarzy (*Face Front: Angry, Happy, Sad*) w czasie rzeczywistym, mierząc reakcję emocjonalną na wyświetlaną treść (np. w trakcie wideorozmowy lub przeglądania strony).
*   **Inteligencja Emocjonalna AI:** Systemy (np. Gemini, Copilot) potrafią reagować na wzorce agresji lub skrajnego załamania psychicznego w głosie lub tekście. Istnieją przypadki, gdzie AI (w telefonie) automatycznie łączyło użytkownika z infolinią wsparcia psychicznego w USA po zidentyfikowaniu wzorców ekstremalnej agresji lub depresji.

**Konsekwencja:** Użytkownik jest profilowany nie tylko na podstawie tego, *co* mówi (werbalnie), ale także *jak* się zachowuje (niewerbalnie). W przyszłości atak socjotechniczny może być **spersonalizowany na poziomie chemicznym**, mając na celu wywołanie określonej reakcji hormonalnej (np. dopaminy, kortyzolu) w mózgu ofiary.

## Czynnik Ludzki w Zarządzaniu Bezpieczeństwem (Z Przymrużeniem Oka)

Czynnik ludzki jest nieprzewidywalny i stanowi krytyczną podatność (Vulnerability) w każdym systemie, dzieląc się na **działania celowe** (szpiegostwo, atak) i **niecelowe** (błędy, zaniedbania).

**(Wstaw Slide 197)**

### Charakterystyka Ryzykownych Pracowników (wg. Mediarecovery):

| Profil Pracownika | Charakterystyka / Przypadłość | Ryzyko dla Systemu Bezpieczeństwa |
| :--- | :--- | :--- |
| **Aktualizator** | Posiada różne wersje tego samego programu, kolekcjonuje kopie filmów różniące się pochodzeniem/jakością. | Wprowadzanie niezarządzanego, niebezpiecznego lub zainfekowanego oprogramowania do sieci firmowej. |
| **Antysystemowy anarchista** | Fan muzyki punk, amator włamań na strony dużych firm, kopiuje aplikacje o "wydźwięku anarchistycznym", zbiera przepisy na bomby. | Ściąganie hakerskich narzędzi, próbne ataki na system, tworzenie wrogiej atmosfery w firmie. |
| **Cichociemny guerilla** | Świadomy nielegalności, ukrywa cracki i klucze do programów w tajnych miejscach na dysku. | Przechowywanie nieautoryzowanego oprogramowania, łamanie licencji, wprowadzanie malware. |
| **Kompresor** | Ceni przestrzeń dyskową, archiwizuje wszystkie programy/media skopiowane z sieci na nośnikach optycznych. | **Eksfiltracja Danych:** Wynoszenie dużych wolumenów danych na niezabezpieczonych, optycznych nośnikach. |
| **Maniakalny powielacz** | Kopiuje wszystko, co mu wpadnie w ręce, bez względu na jakość. | **Data Sprawl:** Nieuporządkowane rozmieszczenie i powielanie wrażliwych danych na wielu niezabezpieczonych urządzeniach. |
| **No-life** | Amator gier komputerowych ściągniętych z sieci. | Wprowadzanie do sieci firmowej plików z nielegalnych źródeł (często zainfekowanych), duże obciążenie łączy. |
| **Operator szalonej matrycy** | Trudni się masowym powielaniem plików (kilka nagrywarek płyt). | **Eksfiltracja Danych:** Masowe powielanie i wynoszenie poufnych danych poza organizację na nośnikach fizycznych. |
| **Pedant** | Użytkownik ze skłonnością do precyzyjnego katalogowania zasobów (opisane i opatrzone nalepkami "piraty"). | Tworzenie łatwo dostępnych, skatalogowanych baz nielegalnych lub wrażliwych materiałów. |
| **Wesołek** | Miłośnik filmów komediowych, zdjęć, komiksów i dowcipów. | Pobieranie plików z niepewnych źródeł, wprowadzanie treści o charakterze Pishing/Malware. |

### Atak "Pokemon" – Werbunek Agenta

**Metoda:** Wykorzystanie gier opartych na geolokalizacji i rozszerzonej rzeczywistości (np. Pokemon GO).
**Cel:** **Tani werbunek agenta.**
**Działanie:** Puszczanie "naćpanego dzieciaka" (gracza) do firmy i oferowanie mu punktów w grze za sfotografowanie rzadkich obiektów w określonej lokalizacji (np. w zakamarkach firmy, gdzie kamera Google nie dotarła, lub w pobliżu wrażliwej infrastruktury).

**Wniosek:** Czynnik ludzki jest nieprzewidywalny. Należy usunąć go z procesu bezpieczeństwa, jeśli to możliwe, lub maksymalnie podnieść poprzeczkę kontroli i świadomości.

## Przypadki Naruszeń Bezpieczeństwa (Czynnik Ludzki vs. IT)

### 1. Błąd Pola E-mailowego (Idea Bank)

*   **Problem:** Pracownik banku (p. Krzysztof, Idea Bank, obecnie nieistniejący) rozsyłając wiadomość do klientów, użył nieodpowiedniego pola (prawdopodobnie "Do W." zamiast "UDW/BCC").
*   **Skutek:** Wszyscy klienci otrzymali listę **adresów e-mailowych** wszystkich innych klientów.
*   **Analiza Winnego:**
    *   **Czynnik Ludzki:** Pan Krzysztof (nowy, nieprzeszkolony lub przyzwyczajony do innego pola w komunikacji wewnętrznej)
    *   **Czynnik IT:** **Informatycy Banku!** Serwer pocztowy powinien być skonfigurowany tak, aby w przypadku wykrycia masowego rozsyłania, automatycznie używać pola BCC lub rozsyłać wiadomości pojedynczo. **Brak odpowiedniej procedury/konfiguracji systemowej** jest winą IT.

### 2. Phishing i Błąd Informatyków (BZ WBK/Santander)

**(Wstaw Slide 26)**

*   **Faza I: Phishing (Maj 2016):** Podszycie się pod bank (BZ WBK, obecnie Santander) i rozsyłanie do klientów maila informującego o "zablokowaniu rachunku" z powodu "nieautoryzowanego dostępu" (temat: *Blokada rachunku BZWBK*).
*   **Wektor Ataku:** Link prowadził do fałszywej strony banku, mającej na celu wyłudzenie loginu, hasła i danych karty (CVV).
*   **Kontekst:** W 2016 r. dwuskładnikowa autoryzacja nie była jeszcze w pełni powszechna, ale BZ WBK już ją posiadał (token/smsKodem). Sam atak był nielogiczny, jeśli chodzi o logowanie, ale miał głębsze tło.

**(Wstaw Slide 27)**

*   **Faza II: Właściwa Podatność (Marzec 2016):** Klienci informowali, że ich ustawienia na koncie bankowym zostały **zmienione** – opcja płatności Przelewem24 **bez potwierdzenia smsKodem lub tokenem** (transakcje do **10 000 zł**) została ustawiona na "NIE" (brak wymogu potwierdzenia), mimo że byli pewni, że mieli ustawioną na "TAK" (wymóg potwierdzenia).
*   **Odpowiedź Banku:** Zmiana autoryzacji była we wrześniu 2015 i *nie jest* wymagane potwierdzenie SMS kodem.
*   **Analiza Winnego:** **Błąd Informatyków!** Przy zmianie oprogramowania konta bankowego (zmiana struktury rekordów/pól) jeden z programistów źle policzył pola i, zamiast ustawić domyślny poziom bezpieczeństwa na **maksimum** (wszystkim na "TAK" - wymagaj autoryzacji), ustawił go na **minimum** (wszystkim na "NIE" - nie wymagaj). **Brak wyobraźni i staranności** w budżecie bezpieczeństwa.

**Skutek i Kontekst Ekonomiczny:** Klienci stracili ok. 2 mln zł, ale pieniądze zostały szybko zrekompensowane. Incydent został wyretuszowany przez PR. Prawdopodobne **głębsze tło ataku** było związane z próbą wpłynięcia na kurs akcji banku (lub jego przejęcia) przez bank austriacki Erste, który wydał pozytywną opinię Komisji Europejskiej na temat przejęcia akcji o wolumenie 7 mld euro. Atak na klientów mógł być jedynie **pokłosiem** lub elementem szerszej strategii wpływu na giełdę.

### 3. Tracker na Zalogowanej Stronie Banku (mBank/Gemius)

**(Wstaw Slide 28)**

*   **Problem:** Na stronie mBanku w **zalogowanej** części klienta (mKonto Aquarius) znajdował się tracker (np. `ghmpl.hit.gemius.pl`).
*   **Zasada Bezpieczeństwa:** W części zalogowanej **niedopuszczalne** jest umieszczanie czegokolwiek spoza domeny bankowej.
*   **Wyciek Danych:** Tracker generował żądanie `GET` zawierające: typ konta (`eKonto`), **stan salda** (XXX, CXX zł) oraz informację o historii operacji.

**(Wstaw Slide 29)**

*   **Odpowiedź mBanku:** Dane były anonimowe, gromadzone na serwerach Gemius, ale pozostawały własnością mBanku, wykorzystywane tylko do **mierzenia ruchu**.
*   **RZECZYWISTE ZAGROŻENIE – Cross-Site Identification:** Jeśli inna domena (np. sklep internetowy) również korzysta z Gemiusa, a użytkownik wejdzie na tę stronę, Gemius (wykorzystując **mechanizm cookies**) może **powiązać** ID internauty:
    $$\text{Informacje z mBanku (Saldo/Aktywność) + Informacje ze Sklepu (Dane teleadresowe/Zakupy)}$$
*   **Konsekwencja:** Sklep (za pośrednictwem Gemiusa) mógł **wywnioskować na temat klienta, np. jakie saldo w banku ma odwiedzający go klient**, co pozwala na **personalizację cen** (ceny dla klienta z perceived wyższym saldem mogły być wyższe).

### 4. Atak Przekierowania przez KNF (Infekcja w Administracji)

**(Wstaw Slide 30)**

*   **Cel:** Ujawnienie podatności na stronie administracji publicznej (KNF – Komisja Nadzoru Finansowego), która dostarczała dokumenty bankowcom.
*   **Wektor Ataku:** Zainfekowany kod JavaScript (`accordian-src.js`) osadzony na stronie KNF. Kod tworzył niewidoczny **iframe** (`width='0px' height='0px'`) złośliwie przekierowujący połączenie.
*   **Przebieg:** Pracownik banku, ściągając plik z KNF, nieświadomie wykonywał skrypt, który przekierowywał sesję przez **serwery w Chinach** (np. adresy IP: 125.214.195.17, 196.29.166.218). Na tych serwerach plik był **infekowany** i dopiero wtedy trafiał do pracownika banku.
*   **Konsekwencja:** Infekcja maszyny pracownika banku, z dostępem do wrażliwych danych.

## Słabe Punkty Systemu Obiegu Informacji

Bezpieczeństwo wymaga uwzględnienia wszystkich elementów procesu – technologii, procedur i człowieka.

**(Wstaw Slide 31)**

| Element Systemu | Podatności (Słabe Punkty) | Konsekwencje |
| :--- | :--- | :--- |
| **PROCESOR** | Emisja ujawniająca (promieniowanie elektromagnetyczne, które może ujawnić dane), podsłuch. | Nieuprawnione przechwycenie danych. |
| **Linie komunikacyjne** | Przesłuchy na linii. | Przechwycenie treści komunikacji. |
| **Centrum przełączające** | Niewłaściwe połączenia, zwarcia różnych linii, emisja ujawniająca. | Utrata integralności, podsłuch, paraliż systemu. |
| **Terminale zdalne** | Podsłuch, zdalny dostęp, manipulacja. | Przejęcie kontroli, ujawnienie danych. |
| **Zbiory (Dane)** | Kradzież, kopiowanie, nieupoważniony dostęp (brak kontroli dostępu). | Utrata, ujawnienie lub modyfikacja aktywów (informacji). |
| **Urządzenia** | Awaria obwodów ochronnych, spowodowanie awarii oprogramowania. | Zniszczenie sprzętu/danych, niedostępność usługi. |
| **Operator** | Zamienienie systemu operacyjnego, ujawnienie zabezpieczeń. | Przejęcie kontroli, złamanie poufności. |
| **Konserwator** | Wyłączenie urządzeń ochrony, użycie nie współdziałających z systemem programów pomocniczych. | Wprowadzenie podatności, dezaktywacja zabezpieczeń. |
| **Programista systemowy** | Zneutralizowanie zabezpieczeń, dopisanie wejść (backdoorów), ujawnienie zabezpieczeń. | Stworzenie celowej furtki dla ataku. |
| **Dostęp** | Dołączenie podsłuchowych urządzeń rejestrujących. | Eavesdropping na poufnych rozmowach/danych. |
| **Oprogramowanie** | Awaria zabezpieczeń, sterowanie dostępem, kontrola granic pamięci (buffer overflow). | Luki w systemie, przejęcie uprawnień, naruszenie integralności. |
| **Użytkownik** | Identyfikacja, uwierzytelnianie, **subtelne modyfikacje oprogramowania** (celowe/niecelowe). | Najsłabszy punkt (podatny na socjotechnikę). |

### Pełna Lista Zagrożeń i Podatności (Rozszerzony Model)

**(Wstaw Slide 24)**

Zagrożenia, z którymi musi się mierzyć bezpieczeństwo informacji (na podstawie rozszerzonej klasyfikacji):

**1. ZAGROŻENIA CELOWE (Wprowadzone Intencjonalnie):**
| Kategoria | Podatności / Czyny Zabronione | Definicja i Kontekst Rozszerzony |
| :--- | :--- | :--- |
| **1.1 Złośliwe Oprogramowanie** | 1.1.1. Wirus | Program, który infekuje inne pliki, wbudowując w nie swoją kopię i modyfikując ich działanie. |
| | 1.1.2. Robak sieciowy | Samoreplikujące się złośliwe oprogramowanie, wykorzystujące podatności sieciowe do rozprzestrzeniania się bez interwencji użytkownika. |
| | 1.1.3. Koń trojański | Program podszywający się pod użyteczne oprogramowanie, ale w tle wykonujący szkodliwe operacje (np. kradzież haseł). |
| | 1.1.4. Dialer | Program inicjujący połączenia telefoniczne na numery o podwyższonej opłacie (częste w erze modemów, obecnie rzadziej). |
| | 1.1.5. Klient botnetu | Oprogramowanie instalowane na komputerze (bot), które czyni go częścią większej sieci (botnet) sterowanej zdalnie przez hakera. |
| **1.2 Włamania** | 1.2.1. Nieuprawnione logowanie | Uzyskanie dostępu do systemu z wykorzystaniem skradzionych lub wyciekniętych poświadczeń. |
| | 1.2.2. Włamanie na konto/Ataki siłowe | Próba złamania haseł za pomocą metody *brute-force* (wypróbowanie wszystkich kombinacji) lub *dictionary attack* (użycie słowników haseł). |
| | 1.2.3. Włamanie do aplikacji | Wykorzystanie luk (np. SQL Injection, Cross-Site Scripting) w kodzie aplikacji w celu uzyskania nieautoryzowanego dostępu. |
| **1.3 Treść / Informacja** | 1.3.1. Treści obraźliwe | Publikacja materiałów naruszających godność lub prawo (np. hejt, groźby). |
| | 1.3.2. Pomawianie (zniesławianie) | Szkodzenie reputacji poprzez fałszywe lub nieprawdziwe oświadczenia (np. w mediach społecznościowych). |
| | 1.3.3. Naruszenie praw autorskich | Nieuprawnione kopiowanie i rozpowszechnianie dzieł chronionych prawem (np. w sieciach BitTorrent – jak w Case Study Lex Superior). |
| | 1.3.4. Dezinformacja | Celowe rozpowszechnianie fałszywych informacji w celu wprowadzenia w błąd opinii publicznej lub wywołania paniki. |
| **1.4 Szpiegostwo** | 1.4.1. Skanowanie | Aktywne badanie sieci docelowej w celu identyfikacji otwartych portów, usług i podatności (często pierwszy krok ataku). |
| | 1.4.2. Podsłuch | Pasywne przechwytywanie danych przesyłanych w sieci (Eavesdropping). |
| | 1.4.3. Inżynieria społeczna | Manipulowanie ludźmi w celu wykonania czynności lub ujawnienia poufnych informacji (wykorzystanie zasad Cialdiniego). |
| | 1.4.4. Szpiegostwo | Działania mające na celu pozyskanie tajemnic handlowych lub państwowych. |
| | 1.4.5. SPAM | Masowe rozsyłanie niechcianych wiadomości, często zawierających złośliwe linki lub próby phishingu. |
| **1.5 Działania Systemowe** | 1.5.1. Nieuprawniona zmiana informacji | Modyfikacja danych (np. zmiana rekordów księgowych, fałszowanie logów) przez nieautoryzowaną osobę. |
| | 1.5.2. Nieuprawniony dostęp / Wykorzystanie informacji | Dostęp do danych (czytanie) bez stosownych uprawnień. |
| | 1.5.3. Atak odmowy dostępu (np. DDoS, DoS) | Uruchamianie ataku, którego celem jest uniemożliwienie pracy systemów (np. zalewanie serwera ruchem). |
| | 1.5.4. Skasowanie danych | Celowe usunięcie lub zniszczenie danych. |
| | 1.5.5. Wykorzystanie podatności w urządzeniach | Wykorzystanie błędów w firmware, sprzęcie lub systemach operacyjnych urządzeń. |
| | 1.5.6. Wykorzystanie podatności aplikacji | Wykorzystanie luk w oprogramowaniu (np. nieaktualne wersje, błędy logiczne). |
| **1.6 Naruszenie Procedur i Prawa** | 1.6.1. Naruszenie procedur bezpieczeństwa | Nieprzestrzeganie wewnętrznych regulaminów (np. brak stosowania MFA, wynoszenie danych). |
| | 1.6.2. Naruszenie obowiązujących przepisów prawnych | Działania niezgodne z prawem (np. RODO/GDPR, prawa autorskie). |
| **1.7 Terroryzm** | 1.7.1. Przestępstwo o charakterze terrorystycznym popełnione w cyberprzestrzeni | Ataki na infrastrukturę krytyczną (np. elektrownie, szpitale) w celu siania strachu lub paraliżu państwa. |

**2. ZAGROŻENIA NIECELOWE (Wynikające z Błędów, Awaru i Zaniedbań):**
| Kategoria | Opis | Kontekst Rozszerzony |
| :--- | :--- | :--- |
| **2.1 Awarie Techniczne** | 2.1.1. Awarie sprzętowe | Uszkodzenie fizyczne (np. dysków twardych, pamięci RAM, serwerów). |
| | 2.1.2. Awarie łącza | Przerwy w dostępie do sieci, uszkodzenia kabli. |
| | 2.1.3. Awarie (błędy) oprogramowania | Błędy logiczne w kodzie, które prowadzą do niestabilności, wycieku danych lub utraty funkcjonalności (np. błąd informatyka w BZ WBK). |
| **2.2 Błędy Ludzkie/Proceduralne** | 2.2.1. Naruszenie procedur | Błąd w wykonaniu procedury (niezgodność z dokumentacją). |
| | 2.2.2. Zaniedbanie | Niedopatrzenie, lenistwo, niechęć do stosowania zabezpieczeń (np. nieczyszczenie ciasteczek). |
| | 2.2.3. Błędna konfiguracja urządzenia | Niepoprawne ustawienie parametrów sprzętu lub oprogramowania (np. brak hasła, otwarte porty). |
| | 2.2.4. Brak wiedzy | Działanie wbrew zasadom bezpieczeństwa z powodu niewiedzy lub braku szkolenia. |
| | 2.2.5. Naruszenie praw autorskich | Niecelowe użycie lub kopiowanie materiałów chronionych prawem. |

---

# ZARZĄDZANIE RYZYKIEM I WARSTWOWE ZABEZPIECZENIE

## Związki w Zarządzaniu Ryzykiem (Risk Management)

Analiza ryzyka jest fundamentalnym elementem budowania polityki bezpieczeństwa (wg. normy PN-I-13335-1 lub ISO/IEC 27001).

**(Wstaw Slide 32)**

**Kluczowe Pojęcia i Zależności:**

1.  **Informacja/Aktyw (Wartość):** To, co chronimy. Informacja posiada **wartość** wewnętrzną (dla firmy) i zewnętrzną (dla rynku).
2.  **Podatność (Vulnerability):** Słaby punkt w systemie, procedurze lub u człowieka (np. brak szkoleń, błąd konfiguracji).
3.  **Zagrożenie (Threat):** Potencjalny czynnik, który może wykorzystać Podatność (np. haker, wirus, błąd ludzki).
4.  **Ryzyko (Risk):** Prawdopodobieństwo, że Zagrożenie wykorzysta Podatność, powodując szkodę.
5.  **Wymagania Zabezpieczeń:** Środki konieczne do zredukowania Ryzyka, które są **określane** przez Wartość aktywu i **wymuszane** przez Ryzyko.
6.  **Działanie:** Implementacja Wymagań Zabezpieczeń, które **zabezpieczają** przed Zagrożeniem i **redukują** Ryzyko.

**Zasada Kosztu Ataku:**
Jeżeli **koszt wykorzystania podatności** (przełamania zabezpieczeń) jest **niższy** niż **wartość informacji** na rynku, atak jest opłacalny i prawdopodobieństwo jego wystąpienia wzrasta. Celem zarządzania ryzykiem jest wprowadzenie takich Działań, aby **koszt ataku był wyższy niż Wartość aktywu**.

## Rozmieszczenie Usług Bezpieczeństwa w Modelu ISO/OSI

Niejednokrotnie zabezpieczenie tylko na jednej warstwie (np. tylko na warstwie aplikacji) powoduje, że pojedyncza podatność może wywołać incydent. Dlatego kluczowe jest stosowanie zasady **obrony w głębi (Defense in Depth)** – zabezpieczanie na wszystkich dostępnych warstwach.

Model ISO/OSI (International Organization for Standardization / Open Systems Interconnection) dzieli komunikację sieciową na siedem warstw.

**(Wstaw Slide 33)**

| Usługa Bezpieczeństwa | Warstwa 1 (Fizyczna) | Warstwa 2 (Łącza Danych) | Warstwa 3 (Sieciowa) | Warstwa 4 (Transportowa) | Warstwa 5 (Sesji) | Warstwa 6 (Prezentacji) | Warstwa 7 (Aplikacji) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Uwierzytelnianie tożsamości hosta** (np. certyfikaty serwerowe) | - | - | - | √ | √ | - | √ |
| **Uwierzytelnianie pochodzenia danych** | - | - | - | √ | √ | - | √ |
| **Usługi kontroli dostępu** (autoryzacja) | - | - | - | √ | √ | - | √ |
| **Poufność trybu połączeniowego** (np. szyfrowanie) | √ | √ | √ | √ | - | √ | √ |
| **Poufność trybu bezpołączeniowego** | - | √ | √ | √ | √ | √ | √ |
| **Poufność określonego obszaru systemu** | - | - | - | - | - | √ | √ |
| **Poufność przepływu danych** | √ | √ | √ | - | - | - | √ |
| **Integralność trybu połączeniowego z odzyskiwaniem** (np. TLS) | - | - | - | √ | √ | - | √ |
| **Integralność trybu połączeniowego bez odzyskiwania** | - | √ | √ | √ | - | - | √ |
| **Integralność trybu bezpołączeniowego** | - | √ | √ | - | - | - | √ |
| **Integralność trybu połączeniowego określonego obszaru systemu** | - | - | - | - | - | √ | √ |
| **Integralność trybu bezpołączeniowego określonego obszaru systemu** | - | - | - | - | - | √ | √ |
| **Niezaprzeczalność pochodzenia** (Non-Repudiation) | - | - | - | - | - | - | √ |
| **Niezaprzeczalność doręczenia** | - | - | - | - | - | - | √ |

**Analiza Dystrybucji:**
*   **Warstwa 7 (Aplikacji):** Najczęściej wykorzystywana i najłatwiejsza do implementacji dla usług bezpieczeństwa (Uwierzytelnianie, Kontrola Dostępu, Poufność, Integralność, Niezaprzeczalność).
*   **Warstwy Niższe (1-3):** Zabezpieczenia na poziomie fizycznym (np. szyfrowanie światłowodu), łącza danych (np. VLANy, VPNy na L2), i sieciowym (np. Firewall, IPSec VPN na L3). Ich implementacja jest trudniejsza, ale zapewnia kluczową warstwę obrony. Np. **Poufność trybu połączeniowego** (szyfrowanie) może być stosowana na niemal wszystkich warstwach (np. L1-L4).
*   **Niezaprzeczalność (Non-Repudiation):** Jest to usługa specyficzna dla warstwy najwyższej (Aplikacji), ponieważ wymaga kontekstu i zaufania do tożsamości (np. podpis elektroniczny).

**Wniosek:** Skuteczna polityka bezpieczeństwa wymaga analizy ryzyka (Ryzyko = Zagrożenie x Podatność) i wdrażania zabezpieczeń **warstwowo**, aby każda podatność mogła być skompensowana przez zabezpieczenie na innej warstwie.