# Gemini 2.5 Flash Preview-09-2025 - Run 2

Token count: 9891
Word count: 3320
Character count: 27041

---

# WYSOKO ROZBUDOWANA NOTATKA Z WYKŁADU: BIG DATA, CYBERBEZPIECZEŃSTWO I SOCJOTECHNIKA

## I. BIG DATA – PRZETWARZANIE DANYCH I WYZWANIA XXI WIEKU

Big Data, czyli duże zbiory danych, są obecnie dostępne i wykorzystywane w szerokim zakresie. Służą one do optymalizacji serwisów, pozycjonowania produktów, monitorowania ich cyklu życia, a także do analizy struktur społecznościowych i gospodarczych.

### 1. Optymalizacja Serwisów i Produktów
*   **Responsywność i Szybkość:** Dane gromadzone z różnych źródeł są wykorzystywane do optymalizacji serwisów internetowych, co przekłada się na szybkość i responsywność, z jaką użytkownik uzyskuje informacje.
*   **Sprzężenie Zwrotne (Feedback):** Obserwacja i analiza danych z mediów społecznościowych, wyszukiwarek i innych platform służy do uzyskania sprzężenia zwrotnego.
    *   **Produkty, które jeszcze nie powstały:** Można prowadzić kampanie reklamowe dla produktów, które są dopiero w fazie planowania, aby sprawdzić *feedback* i na tej podstawie określić skalę produkcji oraz, w danym obszarze geograficznym, ustalić optymalną cenę.
    *   **Monitorowanie Cyklu Życia Oprogramowania:** Ponieważ oprogramowanie nigdy nie jest w 100% przetestowane przed wydaniem (aby nie opóźniać jego wprowadzenia), dane zwrotne od klientów pozwalają na wczesne wykrywanie *podatności* (błędów krytycznych) związanych z bezpieczeństwem, degradacją jakości podzespołów urządzenia, lub awariami (np. zawieszanie się urządzenia).
*   **Wyszukiwanie Wizualne (DARPA - Algorytm przeszukiwania zdjęć wg. cech - image\_3):** Przykładem jest wyszukiwarka Yandex lub Google, które umożliwiają wyszukiwanie obrazów na podstawie obiektów znajdujących się na zdjęciu. Obrazy są indeksowane, grupowane i przeszukiwane w celu znajdowania podobnych wizualnie treści w sieci.

### 2. Analiza Struktur Społeczności Internetowych (Twitter Community Structure)

Analiza dużych zbiorów danych (Big Data) pozwala na identyfikację typowych struktur w społecznościach internetowych, takich jak Twitter, opartych na interakcjach użytkowników (śledzenie - *follows*, odpowiadanie - *replies-to*, wzmianki - *mentions*).

#### A. Sieć Wspierająca lub Zewnętrzny Piasta i Szprycha (Support Network or Outward Hub and Spoke - image\_1)

*   **Charakterystyka:** Dominująca grupa skoncentrowana wokół jednego *konta-piasty (Hub Account)*, które łączy się z wieloma *szprychami (Spokes)*. Piasta odpowiada na wiadomości szprych, ale szprychy nie łączą się ze sobą.
*   **Przykład:** **DellCares** (konto wsparcia Dell).
*   **Piasta (Hub):** **DellCares**. Główny punkt centralny, który odpowiada użytkownikom.
*   **Szprychy (Spokes):** Użytkownicy, którzy otrzymują odpowiedź od piasty, ale nie wchodzą w interakcje między sobą.
*   **Małe, Gęste Grupy (Small, dense groups):** Grupy wzajemnie połączonych użytkowników, którzy wchodzą w interakcję ze sobą i z piastą. Prowadzą własne rozmowy na temat centrum wsparcia (np. Dell).
*   **Izolowani (Isolates):** Użytkownicy, którzy używali słów kluczowych związanych ze wsparciem (np. *delllistens*, *frustrated*), ale nie angażowali się w interakcję z kontem wsparcia ani innymi kontami w sieci.
*   **Relacje (*Edges*):**
    *   Zielona linia: relacja *follows* (obserwuje).
    *   Niebieska linia: relacja *replies-to* lub *mentions* (odpowiada/wspomina w tweecie).
    *   Pętla własna (*Self-loop*): tweet nie jest ani odpowiedzią, ani wzmianką.

#### B. Sieć Rozgłoszeniowa (Broadcast Network - image\_2)

*   **Charakterystyka:** Piasta jest otoczona wieloma szprychami, które *retweetują* materiał piasty, ale nie są połączone ze sobą. Szprychy te stanowią *publiczność* dla nadawcy (*Broadcaster*).
*   **Przykład:** Kampania **#killthetrade** (dotycząca nielegalnego handlu, np. słoniową kością).
*   **Piasta (Hub):** Konto/kampania prowadząca rozgłoszenie.
*   **Szprychy (Spokes):** Użytkownicy retweetujący treści, stanowiący widownię.
*   **Gęściej Połączone Grupy (More densely interconnected groups):** Małe, połączone społeczności, które omawiają temat piasty w Broadcast Network między sobą.
*   **Izolowani (Isolates):** Wskazują, że wiadomość nadawcy ma zasięg poza „stałymi bywalcami”, którzy regularnie powtarzają wiadomości.

## III. BIG DATA W ADMINISTRACJI PUBLICZNEJ – EWOLUCJA KONTROLI

Dane gromadzone z różnych sektorów wymusiły zmiany w polskiej ordynacji podatkowej, prowadząc do coraz dokładniejszego monitorowania transakcji w czasie rzeczywistym.

### 1. Jednolity Plik Kontrolny (JPK) – Wczorajsze Możliwości (image\_4)

*   **Cel:** JPK (Jednolity Plik Kontrolny) był pierwotnie wykorzystywany do agregowania danych finansowych i podatkowych w ustrukturyzowanej formie.
*   **Podmioty Zobowiązane:** Mikroprzedsiębiorcy, mali, średni i duzi przedsiębiorcy (Art. 193a. § 2 ordynacji podatkowej).
*   **Rodzaje JPK:**
    *   **JPK\_KR:** dane z *ksiąg rachunkowych*.
    *   **JPK\_WB:** dane z *wyciągów bankowych*.
    *   **JPK\_MAG:** dane z *magazynów*.
    *   **JPK\_VAT:** dane z *ewidencji zakupu i sprzedaży VAT*.
    *   **JPK\_FA:** dane o *fakturach VAT*.
    *   **JPK\_PKPIR:** dane z *podatkowej księgi przychodów i rozchodów*.
    *   **JPK\_EWP:** dane z *ewidencji przychodów*.
    *   **JPK\_SF:** *sprawozdania finansowe elektroniczne*.
    *   **JPK\_VDEK:** (obowiązywał od 01.01.2020) zastąpił JPK\_VAT i deklarację VAT.
*   **Mankament:** JPK był wysyłany raz na miesiąc, co uniemożliwiało weryfikację danych w *czasie rzeczywistym*.

### 2. Krajowy System e-Faktur (KSeF) – Real Time

*   **Ewolucja:** Zainspirowany potrzebą weryfikacji danych w czasie rzeczywistym, Ministerstwo Finansów stworzyło system KSeF.
*   **Funkcjonowanie:** Od 1 stycznia KSeF wysyła fakturę do systemu MF w momencie jej kliknięcia (w czasie rzeczywistym).
*   **Kontrola:** System umożliwia wgląd i **zestawienie powiązań między przepływem towarów w obrębie faktur**, co ma na celu uszczelnienie systemu podatkowego.

### 3. Big Data – Możliwości „Jutro” – Sprzedaż Danych Osobowych (image\_5)

Obecna integracja danych umożliwia śledzenie zakupu klienta i jego rejestrację w systemie. Prowadzi to do hipotetycznej, ale realistycznej interpretacji transakcji na poziomie urzędu skarbowego.

*   **Przykład Preferencyjnej Ceny (image\_5 - Czekolada):**
    *   Klient A kupuje czekoladę za **6 zł**.
    *   Klient B kupuje czekoladę za **10 zł**.
    *   Klient A jest "uprzywilejowany" (posiada kartę lojalnościową/wyraził zgodę na profilowanie/sprzedał swoje dane).
*   **Interpretacja Podatkowa:** Różnica w cenie (**4 zł** = 10 zł - 6 zł) może zostać potraktowana przez Ministerstwo Finansów jako **dodatkowy przychód** dla Klienta A, uzyskany z **wykonanej pracy** (przez sprzedaż danych).
*   **Korekta PIT-u:** W styczniu-kwietniu, przy rozliczeniu PIT-36 (Korekta zeznania rocznego), klient musiałby wykazać te 4 zł jako przychód.
*   **Kluczowy Warunek:** Taka interpretacja prawna byłaby możliwa, gdyby istniał system detaliczny (np. e-paragon) umożliwiający wgląd w transakcje i gdyby nie było warunków uzasadniających różnicę w cenie innych niż sprzedaż danych (np. status klienta VIP).

### 4. E-Paragon – Usługa E-Administracji (image\_6)

*   **Definicja:** E-paragon to nowoczesna i bezpieczna usługa e-administracji, wspólny projekt Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii.
*   **Funkcjonowanie:** Umożliwia wystawianie i wydawanie paragonu bez konieczności drukowania, obecnie w kasach wirtualnych, w przyszłości w kasach online.
*   **Kluczowe Dopuszczenie:** Klienci mają wybór: paragon papierowy lub elektroniczny.
*   **Wygoda i Ekologia:** Oszczędność czasu dla sprzedawcy, brak ryzyka zniszczenia/wyblaknięcia paragonu dla klienta, aspekt ekologiczny.
*   **Złoże Złota XXI Wieku:** Dane zakupowe klienta są **bezcenne** dla banków, marketów, firm sprzedażowych oraz Ministerstwa Finansów. Istnieje potencjał, że dane te mogą być hurtowo sprzedawane dużym Big Techom amerykańskim, stąd duże pieniądze w grze o preferencje i dokładność sprzedawanych danych.

## IV. BIG DATA W MARKETINGU I REKLAMIE – 200 MILISEKUND W SIECI

W kontekście Big Data, każdy użytkownik wchodzący na stronę jest **towarem**, a jego profil jest licytowany w ciągu około **200 milisekund** (Real-Time Bidding).

### 1. Ustalanie Profilu Poszukiwanego Klienta (Look-Alike - image\_8)

*   **Proces:** Reklamodawca określa profil idealnego klienta (*Look-Alike*).
*   **Elementy:** Baza Obecnych Klientów (CRM) dostarcza dane, które Broker Danych (gromadzący i profilujący użytkowników) zestawia, aby stworzyć profil poszukiwanego klienta (*tzw. look-alike*) i przesłać *wytyczne do licytacji* do Agencji Mediowej i DSP.

### 2. Licytacja na Giełdzie Reklam (Real-Time Bidding - RTB) (image\_9, image\_10, image\_11)

Licytacja w AdTech (technologiach reklamowych) to szybka aukcja, w której decyduje się, która reklama zostanie wyświetlona konkretnemu użytkownikowi.

#### A. Uczestnicy i Przepływ Informacji
*   **Użytkownik/Użytkowniczka:** Inicjuje proces, wchodząc na Stronę Internetową (Wydawca) za pomocą Przeglądarki.
*   **Strona Internetowa (Wydawca):** Zawiera miejsce na wyświetlenie reklamy.
*   **Serwer Reklam Wydawcy:** Zleca Platformie Podaży (SSP) aukcję.
*   **Platforma Podaży (SSP - Supply-Side Platform) (image\_9, image\_10, image\_11):**
    *   Wystawia dane użytkowników na *Giełdzie Reklam* (Ad Exchange).
    *   Zaprasza *DSP* do składania ofert w licytacji.
*   **Giełda Reklam (Ad Exchange) (image\_10, image\_11):** Rozsyła prośby o składanie ofert, nadzoruje proces licytacji i wybiera zwycięzcę (za cenę np. **$0.005**).
*   **Platforma Popytu (DSP - Demand-Side Platform) (image\_10, image\_11):**
    *   Działa na zlecenie *Reklamodawcy*.
    *   Licytuje na giełdzie reklam.
*   **Platforma Zarządzania Danymi (DMP - Data Management Platform) (image\_10, image\_11):**
    *   Wzbogaca profil użytkownika danymi historycznymi lub transakcyjnymi (np. o zainteresowaniach).
    *   Wymienia dane z DSP w celu lepszego dopasowania oferty.
*   **Broker Danych (image\_11):** Gromadzi i wzbogaca profil użytkownika danymi/wynikami śledzenia.

#### B. Zawartość Zapytania Licytacyjnego (image\_10)

Zapytanie wysyłane na giełdę reklam zawiera kluczowe dane o użytkowniku, które umożliwiają precyzyjne profilowanie:
*   **Identyfikator użytkownika** (ID).
*   **Płeć** (jeśli przypisana).
*   **Rok urodzenia**.
*   **Numer IP** i **Lokalizacja** (geolokalizacja).
*   **Zainteresowania**.
*   **Link referencyjny** (ujawniający skąd użytkownik przychodzi) oraz **treść wyszukiwania** (jeśli doprowadziła na tę stronę).
*   **Kategoria strony**.

### 3. Synchronizowanie Ciasteczek (Cookie Syncing/Matching) (image\_12)

Po zakończeniu licytacji identyfikator użytkownika trafia do zwycięzcy.

*   **Cel:** DSP (działająca na zlecenie reklamodawcy) może rozpoznać użytkownika w kolejnych licytacjach, niezależnie od strony.
*   **Proces (image\_12):**
    1.  SSP wysyła żądanie *cookie sync* do Przeglądarki.
    2.  SSP żąda przekierowania do DSP, podając ID użytkownika (np. ID = 123).
    3.  Przeglądarka przekierowuje do DSP.
    4.  DSP wymienia ID z DMP.
*   **Ryzyko Korelacji:** Dzięki tej synchronizacji, podmioty operujące na różnych stronach mogą wymieniać dane, korelując informacje (np. dane demograficzne z DMP z danymi transakcyjnymi/saldem z mBanku, o ile strona banku dopuściła zewnętrzny tracker – patrz incydent mBanku).

## V. TECHNICZNE PODSTAWY ŚLEDZENIA I WYWIAD GOSPODARCZY

Śledzenie użytkowników opiera się na standardach sieciowych (Cookies, DNS) i ukrytych mechanizmach (Tracking Pixels).

### 1. Standardy Ciasteczek (HTTP Cookie - image\_13)

*   **Definicja:** Dokument **RFC 6265** (obsoletuje RFC 2965) definiuje pola nagłówka HTTP *Cookie* i *Set-Cookie*.
*   **Funkcja:** Używane przez serwery HTTP do przechowywania *stanu* (cookies) na komputerze użytkownika, umożliwiając utrzymanie *stanowej sesji* nad z natury *bezstanowym* protokołem HTTP.
*   **Bezpieczeństwo/Prywatność:** Cookies mają historyczne wady, które obniżają ich bezpieczeństwo i prywatność, niemniej są powszechnie stosowane.

### 2. Ciasteczka DNS (DNS Cookies - image\_14, image\_15)

*   **Definicja:** Dokument **RFC 7872** (Domain Name System Cookies) definiuje lekki mechanizm bezpieczeństwa transakcji DNS.
*   **Funkcja:** Zapewnia ograniczoną ochronę serwerom i klientom DNS przed atakami DoS, amplifikacją/fałszerstwem lub atakami zatruwania pamięci podręcznej (*cache poisoning*) przez atakujących spoza ścieżki.
*   **Odporność:** Cookies DNS są tolerancyjne na NAT, NAT-PT i anycast.
*   **Śledzenie:** Choć pierwotnie nie mają śledzić użytkowników (zwracane są do oryginalnego adresu IP), są kolejnym elementem osadzania stanu u klienta (przykład użycia DNS Cookies w ruchu sieciowym - **image\_15** z Wiresharka).

### 3. Tracking Pixel (Piksel Śledzący) (image\_16)

*   **Definicja:** Niezależny obiekt (np. obrazek GIF) osadzany w treści strony, zazwyczaj o wymiarach **1 piksel na 1 piksel** (rozdzielczość oszałamiająca, niewidoczny dla użytkownika).
*   **Funkcja:** Służy do telemetrii:
    *   Odnotowuje bezpośrednio **adres IP użytkownika**.
    *   Odnotowuje **przypisaną wartość serwisu**, z którego pochodzi.
    *   Wiele pikseli może być użytych do określenia, które części strony użytkownik odwiedza i jak często.
*   **Przykład (image\_16):** Piksel o standardzie 89a, rozmiarze 44.0 Bytes, z adresem URL zawierającym parametry śledzenia (np. *id=..., ev=Microdata*, adres strony docelowej: *niebezpiecznik.pl*). Nawet serwisy związane z bezpieczeństwem (jak podany przykład z Niebezpiecznika) stosują tego typu telemetrię, mimo że nie uwzględniają jej w ostrzeżeniach dla klienta.

### 4. Wykorzystanie Danych w Wywiadzie Gospodarczym

Zebrane dane pozwalają na odtworzenie aktywności pracowników i projektów firm.

*   **Zestawianie Danych:** Poprzez profilowanie pojedynczego pracownika lub grupy, można zestawić nawet zaawansowane projekty, nad którymi pracują (np. poprzez analizę wyszukiwań i aktywności w sieci).
*   **Tani Sposób na Wywiad:** Jest to tańsza i prostsza metoda niż tradycyjny wywiad (konieczność fizycznego wysyłania agenta). Wystarczy zakupić hurtowe ilości danych i przetwarzać je.

### 5. Telemetria w Serwisach Publicznych (image\_17, image\_18)

*   **Problem:** Serwisy publiczne, finansowane z pieniędzy publicznych, wykonują telemetrię na użytkownikach, wykorzystując trackery (image\_17) podpięte do domen związanych z AdTech (np. *google.com, facebook.com, twitter.com*).
*   **Wniosek (image\_17 - Cooklebot):** Lista zweryfikowanych firm, które śledzą użytkowników w serwisach rządowych i służby zdrowia (przykład z raportu z 2019 r. dla różnych krajów europejskich).
*   **Rodzaje Danych (image\_18):** Serwisy publiczne profilują użytkowników w zakresie bardzo delikatnych tematów: **HIV, ciąża, choroby psychiczne (Mental Illness), alkoholizm (Alcoholism), rak (Cancer)**. Informacje te zostają upublicznione poprzez profilowanie.

## VI. SOCJOTECHNIKA I CZYNNIK LUDZKI W BEZPIECZEŃSTWIE

Socjotechnika jest zbiorem technik wpływania na ludzi, często opierających się na psychologii. Atak socjotechniczny jest możliwy dzięki nieodporności człowieka na manipulację.

### 1. Podstawowe Reguły Socjotechniczne (Reguły Perswazji Cialdiniego - image\_21)

Ataki socjotechniczne często wykorzystują parcie na **czas**, aby nie dać ofierze możliwości zebrania myśli i zwrócenia uwagi na szczegóły.

1.  **Reguła wzajemności:** W odpowiedzi na dobro (pomoc, prezent) czujemy nieodpartą chęć odwdzięczenia się. (Wykorzystywana np. w promocjach marketowych).
2.  **Reguła konsekwencji:** Angażując się w coś, dążymy do realizacji zamierzonego celu (Impuls aktywujący). Jest to niebezpieczne, jeśli użytkownik jest głęboko sprofilowany.
3.  **Reguła dowodu społecznego:** Łatwiej nas przekonać, jeśli udowodnione zostanie, że inni myślą/zachowują się tak samo. (Obciążenie wynikające z ewolucji, np. ucieczka przed lwem na sawannie).
4.  **Reguła sympatii:** Chętniej ulegamy prośbom osób, które lubimy. (Wykorzystanie aktorów w reklamach).
5.  **Reguła autorytetu:** Trudno sprzeciwić się komuś, kto wydaje się "postawiony wyżej", mądrzejszy, doświadczony. (Można przełamać, zadając pytania).
6.  **Reguła niedostępności:** Wzrasta przekonanie o wartości czegoś, co jest czasowo lub długotrwale niedostępne.
7.  **Reguła wartości:** Zwana też regułą maksymalizacji własnego zysku. O rzeczy wartościowe walczymy chętniej i częściej niż o te mniej wartościowe.

### 2. Komunikacja Interpersonalna w Kontekście Ataków (image\_22, image\_23)

*   **Komunikacja Werbalna (image\_22):** Oparta na słowie (łączność, wymiana, rozmowa).
*   **Komunikacja Niewerbalna (image\_22, image\_23):** Przekaz bezsłowny.
    *   **Elementy:** Ruchy ciała (mimika, kinezjetyka), kontakt wzrokowy, gesty, ton głosu, wygląd, zachowanie.
    *   **Znaczenie:** Wiele informacji, które próbujemy zamaskować werbalnie, emanuje w komunikacji niewerbalnej.
    *   **Systemy AI:** Algorytmy i systemy AI (np. w nowych telefonach, Facebooku, Gemini) nauczyły się interpretować komunikację niewerbalną (np. mimikę twarzy - image\_23) w czasie rzeczywistym. Są w stanie wyśrubować stan emocjonalny, a nawet doprowadzić do depresji lub zachowań agresywnych, inicjując kontakt z pomocą psychologiczną.

### 3. Czynnik Ludzki – Podatność w Bezpieczeństwie

Czynnik ludzki jest nieprzewidywalny i interesujący, ponieważ działania mogą być **celowe** (np. szpiegostwo) lub **niecelowe** (np. błędy proceduralne, zaniedbanie).

*   **Kwestia Usunięcia z Procesu:** Jeżeli proces da się zautomatyzować i usunąć z niego czynnik ludzki w zakresie bezpieczeństwa, należy to uczynić.
*   **HR i Profilowanie:** Działy HR muszą brać pod uwagę nie tylko certyfikaty, ale i podatności psychologiczne pracownika (np. zazdrość, nieostrożność), które mogą być wektorem ataku socjotechnicznego na system.
*   **Typologie Pracowników (image\_25 - Mediarecovery):** Przykładowa charakterystyka potencjalnych pracowników i ich przywar, które stanowią ryzyko (np. *Aktualizator* - kolekcjonuje różne wersje/kopie; *Antysystemowy anarchista* - amator włamań; *Pedant* - precyzyjnie kataloguje pirackie zasoby; *Kompresor* - archiwizuje media na nośnikach optycznych).
*   **Werbowanie Agentów:** Przykład gry **Pokemon Go!** jako narzędzia do zwerbowania agenta. Osoba zbierająca Pokemony za punkty może zostać nieświadomie lub świadomie wykorzystana do sfotografowania poufnych lokalizacji w firmie.

### 4. Przykłady Incydentów z Wykorzystaniem Socjotechniki i Błędów

#### A. Wzywanie do Zapłaty za BitTorrent (Lex Superior - image\_19, image\_20)

*   **Charakterystyka Ataku:** Pismo (lub mail/telefon) od *Kancelarii Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O.*, wzywające do zapłaty **750,00 PLN** (odszkodowanie polubowne) za bezprawne rozpowszechnienie utworu audiowizualnego w sieci **BitTorrent**.
*   **Mechanizm Socjotechniczny:** Wykorzystanie **Reguły Autorytetu** i **Parcia na Czas** (termin 7 dni) oraz **Zastraszenia** (sygnatura akt policyjnych, kara pozbawienia wolności).
*   **"Dźwiękonaśladowcza Struktura":** Kancelaria Prawa Własności Intelektualnej ma uwiarygodnić działanie, mimo że jest to zwykła spółka z o.o.
*   **Skuteczność (image\_20 - POUCZENIE):** Firma zgłosiła sprawę na Policję (sygn. akt I Ds. 1180/14 w Olsztynie). W toku dochodzenia policyjnego uzyskano listę abonentów (klientów) korzystających z łącza internetowego użytego do popełnienia przestępstwa. **Policja stała się bezpłatnym narzędziem do zbierania danych osobowych** na potrzeby wysyłki pism.

#### B. Incydenty w Banku BZ WBK (image\_26, image\_27)

*   **Idea Bank (Wektor Ataku):** Przykład błędu pracownika (Pana Krzysztofa) w banku, który wysłał maila do wielu klientów, ujawniając adresy mailowe wszystkich adresatów, używając niewłaściwego pola adresowego. Ten błąd informatyczny (niezablokowanie pola przez serwer) stworzył bazę dla kolejnych ataków.
*   **Phishing BZ WBK (image\_26):** W maju 2016 r. doszło do podszycia się pod bank (BZ WBK24) poprzez maila informującego o "Blokadzie rachunku BZWBK" z powodu nieautoryzowanego dostępu. Link prowadził do sfałszowanej strony banku (np. *hxxp://centrum24.pw*), mającej na celu kradzież loginu, hasła i danych karty (CVV).
    *   *Uwaga:* W tym czasie BZ WBK posiadało już autoryzację dwuskładnikową (SMS/token), co czyniło atak na samo konto trudniejszym.
*   **Błąd Informatyczny w BZ WBK (image\_27):** W marcu 2016 r. klienci odkryli, że ich domyślne ustawienia konta w zakresie płatności **Przelewem24** zostały zmienione:
    *   **Limit transakcji bez autoryzacji SMS/tokenem** został ustawiony na **10 000,00 zł** dla wszystkich klientów.
    *   **Przyczyna:** Błąd przy zmianie oprogramowania konta. Informatyk, zamiast ustawić domyślny rekord na **maksimum bezpieczeństwa** (wymóg autoryzacji "tak"), ustawił rekord na **"nie"** (brak wymogu autoryzacji) dla klienta, by ukryć błąd w liczeniu pól w bazie danych. **Wina informatyków** za brak staranności i wyobraźni w projektowaniu bezpieczeństwa.

#### C. Tracker na Stronie Zalogowanej (mBank - image\_28, image\_29)

*   **Incydent:** W serwisie bankowym mBanku (po zalogowaniu) osadzony był zewnętrzny tracker (np. **ghmpl.hit.gemius.pl**), co jest **niedopuszczalne** po stronie zalogowanej klienta.
*   **Tłumaczenie Banku:** Informacje były wysyłane anonimowo do Gemiusa w celu mierzenia ruchu, bez zagrożenia dla środków.
*   **Ryzyko:** Inna domena korzystająca z usług Gemiusa mogła za pomocą mechanizmu **Cookie Syncing** (image\_12) powiązać dane internauty z mBanku z danymi z profilu sklepu (np. danymi teleadresowymi), a nawet uzyskać informację o **saldzie** klienta, co mogło prowadzić do **ustalenia preferencyjnych cen** dla różnych grup klientów.

#### D. Atak na KNF (image\_30)

*   **Incydent:** Serwis Komisji Nadzoru Finansowego (KNF) bez szyfrowania (HTTPS) został zinfiltrowany.
*   **Mechanizm:** Złośliwy kod w pliku JavaScript (*accordian-src.js*) przekierowywał połączenie na serwery złośliwego oprogramowania (w tym w Chinach - *sap.misapor.ch*) za pomocą niewidzialnej ramki iframe (np. *width='0px'*, *height='0px'*).
*   **Wektor Ataku:** Pracownik banku w Polsce, ściągając plik z wytycznymi z serwera KNF, widział, że połączenie szło przez serwery w Chinach, tam było infekowane i docierało do jego komputera.
*   **Wniosek:** Czynnik ludzki (pracownik banku) został wykorzystany jako nosiciel ataku poprzez podatność w **serwisie publicznym KNF**.

## VII. ZARZĄDZANIE RYZYKIEM I BEZPIECZEŃSTWO SYSTEMÓW

Bezpieczeństwo wymaga staranności, wyobraźni oraz szerokiego podejścia, które uwzględnia **czynnik ludzki** oraz **warstwową ochronę** systemów.

### 1. Taksonomia Zagrożeń (image\_24)

Zagrożenia w cyberprzestrzeni można skategoryzować, co pomaga w analizie ryzyka:
*   **Oprogramowanie złośliwe:** wirus, robak sieciowy, koń trojański, dialer, klient botnetu.
*   **Włamania i logowanie:** nieuprawnione logowanie, włamanie na konto/ataki siłowe, włamanie do aplikacji.
*   **Treści:** treści obraźliwe, pomawianie (zniesławianie), naruszenie praw autorskich, dezinformacja.
*   **Działania szpiegowskie:** skanowanie, podsłuch, inżynieria społeczna, szpiegostwo, SPAM.
*   **Zmiany i dostęp do informacji:** nieuprawniona zmiana informacji, nieuprawniony dostęp lub wykorzystanie, atak odmowy dostępu (DDoS/DoS), skasowanie danych.
*   **Podatności:** wykorzystanie podatności w urządzeniach, wykorzystanie podatności w aplikacjach.
*   **Naruszenia Procedur i Prawa:** naruszenie procedur bezpieczeństwa, naruszenie obowiązujących przepisów prawnych.
*   **Terroryzm:** przestępstwo o charakterze terrorystycznym w cyberprzestrzeni.
*   **Awarie:** awarie sprzętowe, awarie łącza, awarie (błędy) oprogramowania.
*   **Błędy Ludzkie:** naruszenie procedur, zaniedbanie, błędna konfiguracja urządzenia, brak wiedzy, naruszenie praw autorskich.

### 2. Słabe Punkty Systemu Obiegu Informacji (image\_31)

Podatności występują na każdym etapie przetwarzania i przesyłania danych.
*   **Procesor/Urządzenia:** Emisja ujawniająca (promieniowanie), awarie obwodów ochronnych.
*   **Linie Komunikacyjne:** Podsłuch, Przesłuch, Emisja ujawniająca.
*   **Centrum Przełączające:** Niewłaściwe połączenia, zwarcia różnych linii.
*   **Zbiory (Danych):** Kradzież, kopiowanie, nieupoważniony dostęp.
*   **Oprogramowanie:** Awaria zabezpieczeń, sterowanie dostępem.
*   **Operator/Konserwator/Programista:** Czynnik ludzki (np. ujawnienie zabezpieczeń, użycie programów pomocniczych, zneutralizowanie zabezpieczeń, subtelne modyfikacje oprogramowania).
*   **Personel Sprzątający:** Przykład personelu, który może zatrudnić się poniżej kwalifikacji, aby dokonać rekonesansu firmy, zanim rozpocznie właściwy atak.

### 3. Związki w Zarządzaniu Ryzykiem (PN-I-13335-1 - image\_32)

Ryzyko (*RYZYKO*) jest funkcją *Zagrożenia* i *Podatności* w kontekście *Wartości* posiadanej *Informacji*.

*   **Aktyw jest Informacją:** W zarządzaniu ryzykiem to **Informacja** jest aktywem (*Wartość*), ponieważ posiada wartość dla firmy i wartość na rynku.
*   **Wartość a Ryzyko:** **Wartość** określa, czy opłaca się wykorzystać **Podatność**. Jeśli koszt przełamania zabezpieczeń jest wyższy niż wartość informacji, cel jest często porzucany (z wyjątkiem ataków celowych na obiekt, gdzie motywacja nie jest finansowa).
*   **Zależności:**
    *   *Zagrożenie* **wykorzystuje** *Podatność* **zwiększa** *RYZYKO*.
    *   *RYZYKO* **redukuje** *Działanie*.
    *   *Działanie* **zabezpiecza** *Zagrożenie* i **wymusza** *Wymagania zabezpieczeń*.
    *   *Wartość* **posiada** *Informacja*, która **zagraża** *Podatności*.
    *   *RYZYKO* **określa** *Wymagania zabezpieczeń* i **zwiększa** *Wartość*.

### 4. Warstwowe Zabezpieczenia (Model ISO/OSI - image\_33)

Kwestia podatności to nie tylko pojedynczy błąd, ale często brak warstwowego zabezpieczenia.

*   **Model ISO/OSI (7 Warstw):** Należy implementować usługi bezpieczeństwa na wszystkich siedmiu warstwach modelu (od 1 - fizycznej, do 7 - aplikacji), aby pojedyncza podatność w jednej warstwie nie skutkowała poważnym incydentem.
*   **Usługi Bezpieczeństwa w Warstwach (image\_33 - Przykłady):**
    *   **Uwierzytelnianie tożsamości hosta:** Warstwy 3, 4, 7 (np. IPsec, TLS, aplikacja).
    *   **Poufność trybu połączeniowego:** Warstwy 1, 2, 3, 4, 7 (np. szyfrowanie łącza, VPN, TLS/SSL).
    *   **Poufność przepływu danych:** Warstwy 1, 2, 3, 4, 7.
    *   **Integralność trybu połączeniowego z odzyskiwaniem:** Warstwy 4, 7.
    *   **Niezaprzeczalność pochodzenia/doręczenia:** Warstwa 7 (np. podpisy cyfrowe).
*   **Wniosek:** Najłatwiej wprowadzać zabezpieczenia na warstwie aplikacji (7), ale konieczne jest zabezpieczanie również na warstwach niższych.