# Gemini 2.5 Flash Preview-09-2025 - Run 1

Token count: 11811
Word count: 4119
Character count: 33064

---

## BIG DATA – Przetwarzanie Danych, Bezpieczeństwo i Czynnik Ludzki w Sieci

Niniejsza notatka stanowi szczegółowe omówienie zagadnień związanych z przetwarzaniem ogromnych zbiorów danych (Big Data), analizą struktur społeczności internetowych, ewolucją systemów administracji publicznej i prywatnej w kontekście cyfrowym, modelem biznesowym reklamy internetowej (AdTech), oraz kluczową rolą czynnika ludzkiego w bezpieczeństwie systemów informacyjnych. Materiał bazuje na transkrypcji wykładu i jest rozbudowany o niezbędne kontekstowe informacje, aby był w pełni zrozumiały bez wcześniejszej wiedzy z danego tematu.

---

### I. Wstęp do Big Data i Analiza Sieci Społecznościowych

**Big Data** to termin określający zbiory danych, które są tak obszerne i złożone, że tradycyjne narzędzia do przetwarzania danych nie są w stanie ich przetworzyć. Zazwyczaj charakteryzuje się je poprzez tzw. pięć V: **Volume** (objętość), **Velocity** (szybkość generowania i przetwarzania), **Variety** (różnorodność formatów i źródeł), **Veracity** (wiarygodność/prawdomówność) oraz **Value** (wartość, jaką dane niosą).

W kontekście wykładu, przetwarzanie danych służy głównie dwóm celom:
1.  **Optymalizacji usług i produktów:** Szybkość i responsywność serwisu (jak szybko użytkownik otrzymuje informację) są kluczowe.
2.  **Sprzężeniu zwrotnemu (feedback) i pozycjonowaniu produktu:** Wykorzystanie mediów społecznościowych, wyszukiwarek i innych źródeł gromadzenia danych pozwala na ocenę rynkową jeszcze przed wprowadzeniem produktu. Pozwala to określić skalę produkcji, a nawet cenę w danym obszarze geograficznym.
3.  **Monitorowaniu cyklu życia oprogramowania:** Dane zwrotne od użytkowników umożliwiają szybką reakcję na podatności i błędy krytyczne, które ujawniają się już po wdrożeniu produktu na rynek.

#### A. Analiza Struktur Społeczności Twittera (Network Analysis)

Analiza sieci społecznościowych jest jedną z fundamentalnych aplikacji Big Data, pozwalającą na mapowanie relacji pomiędzy użytkownikami oraz zrozumienie sposobu rozprzestrzeniania się informacji. Wyróżnia się dwa główne typy struktur sieciowych:

##### 1. Support Network or Outward Hub and Spoke Twitter Community Structure (Sieć Wsparcia lub Zewnętrzny Hub i Szprychy)

Struktura ta jest typowa dla interakcji związanych z **obsługą klienta** lub formalną komunikacją, gdzie użytkownicy kierują pytania do centralnego podmiotu i otrzymują od niego odpowiedzi.

*   **Centralny Hub (Hub Account):** Główny podmiot, wokół którego skupia się sieć. Na przykładzie jest to konto **DellCares** – oficjalne konto wsparcia Dell. Hub odpowiada na wiele zapytań.
*   **Szprychy (Spokes):** Użytkownicy, którzy nawiązują połączenie (interakcję, np. zadają pytanie) z Hubem i otrzymują od niego odpowiedź. Kluczową cechą jest to, że **poszczególne szprychy nie łączą się ze sobą** – ich interakcja jest jednostronna i skierowana do Huba.
*   **Izolaci (Isolates):** Użytkownicy, którzy używali tych samych słów kluczowych (np. `delllistens` lub `dellcares`) w swoich tweetach, ale **nie nawiązali interakcji** z kontem wsparcia ani z żadnym innym kontem. Ich obecność, mimo braku zaangażowania, wskazuje na szerszą dyskusję wokół marki.
*   **Małe, Gęste Grupy (Small, Dense Groups):** Skupiska wzajemnie połączonych użytkowników, którzy **rozmawiają ze sobą** i jednocześnie **interagują z Hubem**. Prowadzą własne, wewnętrzne konwersacje na temat centrum wsparcia Dell.

(Miejsce wstawienia: `Support Network or Outward Hub and Spoke Twitter Community Structure`)

##### 2. Broadcast Network Twitter Community Structure (Sieć Transmisyjna/Nadawcza)

Struktura ta charakteryzuje się rozsyłaniem wiadomości z jednego centralnego źródła do szerokiego audytorium. Jest typowa dla kampanii marketingowych, informacyjnych lub politycznych.

*   **Centralny Hub (Broadcaster):** Główny nadawca materiału (np. profil lub hashtag, w przykładzie **#killthetrade**).
*   **Szprychy (Spokes):** Użytkownicy, którzy **retweetują** (przekazują dalej) materiał Huba, ale tak jak w Sieci Wsparcia, **nie łączą się ze sobą nawzajem**. Reprezentują oni audytorium dla nadawcy.
*   **Izolaci (Isolates):** Wskazują, że wiadomość nadawcy ma **widoczność wykraczającą poza "stałych bywalców"** (regulars), którzy regularnie powtarzają komunikaty Huba. Oznacza to, że wiadomość dociera do szerszej, niezaangażowanej na stałe publiczności.
*   **Gęściej Połączone Grupy (More Densely Interconnected Groups):** Składają się z małych, wzajemnie połączonych społeczności, które są **zainteresowane dyskusją** o Hubie Sieci Transmisyjnej (np. dyskusje na temat słów kluczowych `elephant`, `poaching`, `charity`).

(Miejsce wstawienia: `Broadcast Network Twitter Community Structure`)

#### B. Wyszukiwanie Obrazów według Cech (DARPA Media Search)

Big Data znalazło również zastosowanie w zaawansowanym wyszukiwaniu multimediów. Przykładem jest algorytm DARPA (Defense Advanced Research Projects Agency) oraz obecnie dostępne komercyjnie funkcjonalności (np. Google Images, Yandex), które pozwalają na wyszukiwanie zdjęć na podstawie zawartych w nich obiektów lub cech.

*   **Funkcjonalność:** Systemy te indeksują obrazy w sieci, grupują je i pozwalają na wyszukiwanie innych obrazów zawierających ten sam obiekt (wyszukiwanie według cech, np. kształtu, koloru, tekstury).
*   **Zastosowanie:** Użyteczne w śledztwach, e-commerce, weryfikacji autentyczności (veracity) oraz zarządzaniu prawami autorskimi.

(Miejsce wstawienia: `BIG DATA - DARPA - algorytm przeszukiwania zdjec wg. cech`)

---

### II. Big Data w Polskim Prawie i Administracji (Ewolucja Podatkowa)

Big Data, ze względu na konieczność zbierania i przetwarzania ogromnych ilości danych finansowych, wymusiła istotne zmiany w polskiej ordynacji podatkowej, prowadząc do powstania **Jednolitego Pliku Kontrolnego (JPK)** i **Krajowego Systemu e-Faktur (KSeF)**.

#### A. Jednolity Plik Kontrolny (JPK)

JPK jest zestandaryzowanym zbiorem danych księgowych, który firmy są zobowiązane przekazywać organom skarbowym. Powstał jako jeden z pierwszych efektów wykorzystania Big Data w celu uszczelnienia systemu podatkowego.

*   **Podstawa Prawna:** art. 193a. § 2 ordynacji podatkowej.
*   **Podmioty Zobowiązane:** Obowiązek stosowania JPK objął sukcesywnie wszystkie grupy przedsiębiorców:
    1.  Mikroprzedsiębiorcę.
    2.  Małego przedsiębiorcę.
    3.  Średniego przedsiębiorcę.
    4.  Dużego przedsiębiorcę.
*   **Rodzaje JPK:** Dokumentacja jest przesyłana w różnych formach, zależnie od typu danych:
    *   **JPK\_KR:** Dane z ksiąg rachunkowych.
    *   **JPK\_WB:** Dane z wyciągów bankowych.
    *   **JPK\_MAG:** Dane z magazynów.
    *   **JPK\_VAT:** Dane z ewidencji zakupu i sprzedaży VAT (zastąpiony później przez JPK\_VDEK).
    *   **JPK\_FA:** Dane o fakturach VAT.
    *   **JPK\_PKPIR:** Dane z podatkowej księgi przychodów i rozchodów.
    *   **JPK\_EWP:** Dane z ewidencji przychodów.
    *   **JPK\_SF:** Elektroniczne sprawozdania finansowe.
*   **Wada Pierwotna:** Początkowo JPK był wysyłany **raz na miesiąc**. Uniemożliwiało to weryfikację danych w **czasie rzeczywistym** (brak Velocity), co ograniczało jego skuteczność w szybkim wykrywaniu oszustw.

(Miejsce wstawienia: `Jednolity Plik Kontrolny - podmioty zobowiązane do stosowania`)

#### B. Krajowy System e-Faktur (KSeF) – Real-Time Data

W odpowiedzi na mankamenty JPK powstał KSeF, system zapewniający pełną integrację i kontrolę nad przepływem dokumentów w czasie rzeczywistym.

*   **Mechanizm Działania:** W momencie kliknięcia (wystawienia) faktury, jest ona **natychmiast** wysyłana do systemu Ministerstwa Finansów.
*   **Wpływ na Big Data:** System ten realizuje postulat **Velocity** w Big Data, pozwalając na wgląd i zestawianie powiązań między przepływem towarów/usług w obrębie faktur. Ma to na celu maksymalne uszczelnienie systemu podatkowego i automatyczną weryfikację.
*   **JPK\_VDEK:** Jest to przykład ewolucji (obowiązuje od 1 stycznia 2020 r.), który zastąpił dotychczasowy plik JPK\_VAT oraz deklarację VAT, integrując dane i umożliwiając bardziej granularną kontrolę.

#### C. Big Data: Jutro Może Zaskoczyć (Kwestia Opodatkowania Danych)

Integracja danych na poziomie detalicznym, umożliwiająca śledzenie każdej transakcji, rodzi pytania o przyszłą interpretację prawną i podatkową.

*   **Scenariusz Hipotetyczny (Czekolada):** Jeśli Klient A kupuje produkt taniej (6 zł) niż Klient B (10 zł) dzięki temu, że jego profil danych jest wartościowy dla sprzedawcy (dane są „sprzedawane” lub jest to forma „wykonanej pracy”), różnica w cenie (4 zł) może zostać zinterpretowana przez organy skarbowe jako **dodatkowy przychód** dla Klienta A, podlegający opodatkowaniu (korekta zeznania rocznego PIT).
*   **Implikacja:** Pełna integracja systemów podatkowych i handlowych umożliwia tak detaliczną analizę transakcji, że w przyszłości może dojść do opodatkowania korzyści uzyskanych z tytułu *monetyzacji danych osobowych* lub *profilowania*. Jest to przykład na to, jak **Big Data może zaskoczyć** i wpłynąć na życie każdego obywatela.

(Miejsce wstawienia: `BIG DATA - możliwości - jutro może zaskoczyć ?`)

#### D. E-paragon – Wyścig o Granularne Dane

Wprowadzenie e-paragonu, mimo korzyści dla klienta i sprzedawcy (wygoda, oszczędność na druku, ekologia), jest przede wszystkim elementem gry o **hurtowe dane** konsumenckie.

*   **Korzyści:**
    *   Dla Sprzedawcy: Oszczędność czasu i kosztów, brak konieczności drukowania.
    *   Dla Klienta: Brak ryzyka zniszczenia, zgubienia lub wyblaknięcia paragonu.
*   **Wyzwanie (Monetyzacja Danych):** Dane z e-paragonu są **bezcenne** (bezcenne) dla banków, firm marketingowych i Ministerstwa Finansów, które może je następnie hurtowo sprzedawać dużym Big Techom. Trwa walka o to, w jakiej **dokładnej, ziarnistej części** (granularnej) te dane będą sprzedawane i jakie preferencje będą temu towarzyszyć.
*   **Świadomość:** Większość klientów (99%) nie jest świadoma skali zbieranych i sprzedawanych danych.

(Miejsce wstawienia: `BIG DATA - możliwości - jutro już jest dzisiaj?`)

---

### III. Klient jako Produkt: Model AdTech (Real-Time Bidding - RTB)

W dzisiejszym internecie każdy użytkownik, wchodząc na stronę, staje się **towarem**. W ciągu ułamka sekundy (ok. 200 milisekund) odbywa się licytacja jego profilu w celu dopasowania reklamy. Proces ten jest zautomatyzowany i oparty na technologii Big Data.

#### A. Ustalanie Profilu Klienta (Look-Alike)

Reklamodawca rozpoczyna proces od zdefiniowania idealnego klienta.

*   **Reklamodawca:** Określa wytyczne (cele, budżet) i profil klienta, którego poszukuje – tzw. **Look-Alike** (klient podobny do obecnych).
*   **Baza Obecnych Klientów (CRM):** Stanowi podstawę do stworzenia profilu Look-Alike.
*   **Broker Danych (Data Broker):** Gromadzi, profiluje i agreguje dane o użytkownikach, współpracując z Agencją Mediową, aby dostarczyć jej wzbogacony profil.

(Miejsce wstawienia: `USTALANIE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)`)

#### B. Ekosystem Real-Time Bidding (RTB)

Cały proces licytacji odbywa się automatycznie i błyskawicznie, angażując szereg platform.

1.  **Użytkownik (Użytkownik/Użytkowniczka) i Przeglądarka:** Użytkownik odwiedza stronę internetową (Wydawca).
2.  **Serwer Reklam Wydawcy:** Wysyła żądanie reklamy i informację o użytkowniku.
3.  **Platforma Podaży (SSP - Supply-Side Platform):** Działa na zlecenie Wydawcy. Wystawia dane użytkownika na **Giełdzie Reklam** i zaprasza Platformy Popytu (DSP) do składania ofert w licytacji.
4.  **Giełda Reklam (Ad Exchange):** Rozsyła zapytanie ofertowe do DSP, zarządza procesem licytacji i wybiera zwycięzcę (np. za $0.005).
5.  **Platforma Popytu (DSP - Demand-Side Platform):** Działa na zlecenie Reklamodawcy. Licytuje na Giełdzie Reklam, kierując się **profilem Look-Alike** i wytycznymi.
6.  **Platforma Zarządzania Danymi (DMP - Data Management Platform):** Baza, w której przechowywane są szczegółowe, wzbogacone profile użytkowników i ich segmentacje. W trakcie licytacji dostarcza DSP i Brokerowi Danych aktualne profile.

(Miejsce wstawienia: `200 milisekund w sieci` - trzy obrazy ilustrujące flow: ogólny proces, licytację i pełny ekosystem)

##### Dane w Zapytaniu Ofertowym (Licytacja)

Zapytanie wysyłane na giełdę reklam zawiera cenne dane, wykorzystywane do dokładnego profilowania:

*   **Identyfikator Użytkownika:** Unikalny numer przypisany do przeglądarki.
*   **Dane Demograficzne:** Płeć, rok urodzenia (jeżeli są dostępne lub przypisane).
*   **Informacje Techniczne/Lokalizacyjne:** Numer IP, lokalizacja.
*   **Zainteresowania:** Wnioskowane na podstawie historii przeglądania.
*   **Kontekstualne:** Link, z jakiej strony przychodzi użytkownik (**Referrer**), oraz treść wyszukiwania, która doprowadziła do strony, wraz z nadaną stronie kategorią.

#### C. Synchronizowanie Ciasteczek (Cookie Syncing / Matching)

Aby ekosystem RTB działał efektywnie, profile użytkowników muszą być zsynchronizowane pomiędzy różnymi platformami (SSP, DSP, DMP, Broker Danych).

*   **Mechanizm:** Po zakończeniu licytacji identyfikator użytkownika (który był wystawiony na giełdzie) trafia do zwycięskiego DSP. Platforma DSP, działająca na zlecenie reklamodawcy, będzie mogła go rozpoznać w kolejnych licytacjach.
*   **Proces:** Przeglądarka (User Agent) otrzymuje żądanie **cookie sync** (synchronizacji ciasteczek) od SSP, które przekierowuje do DSP. DSP następnie synchronizuje ID z DMP i innymi bazami. Ten proces tworzy mapowanie ID użytkownika pomiędzy różnymi domenami.
*   **Wyzwanie:** Proces ten jest ciągły i dlatego ważne jest, aby użytkownicy regularnie czyścili swoje ciasteczka, aby ograniczyć możliwość ich osadzania i aktualizacji.

(Miejsce wstawienia: `SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)`)

---

### IV. Ciasteczka, Telemetria i Śledzenie w Sieci

Ciasteczka to fundamentalny element działania współczesnego internetu, ale ich wykorzystanie wykracza poza protokół HTTP.

#### A. Standardy HTTP Cookie (Set-Cookie)

Ciasteczka (HTTP Cookies) zostały ustandaryzowane przez Internet Engineering Task Force (IETF) w dokumencie **RFC 6265**, który definiuje pola nagłówka `Cookie` i `Set-Cookie`.

*   **Funkcja:** Pozwalają serwerom na przechowywanie stanu (*state*) u agentów użytkownika (przeglądarkach), umożliwiając utrzymanie sesji pomimo tego, że protokół HTTP jest z natury **bezstanowy** (*stateless*).
*   **Bezpieczeństwo/Prywatność:** Standard uznaje, że ciasteczka historycznie miały "wiele nieścisłości, które obniżają ich bezpieczeństwo i prywatność" (np. ciasteczka stron trzecich – Third-Party Cookies, identyfikatory sesji, słaba poufność i integralność).

(Miejsce wstawienia: `HTTP Cookie - standaryzacja`)

#### B. DNS Cookies – Ciasteczka w Systemie Nazw Domen

Ciasteczka nie są domeną wyłącznie HTTP; występują również w Domain Name System (DNS).

*   **RFC 7873:** Definiuje DNS Cookies jako lekki mechanizm bezpieczeństwa transakcji DNS.
*   **Cel:** Ograniczona ochrona serwerów i klientów DNS przed atakami typu **Denial-of-Service (DoS)**, atakami **amplifikacyjnymi** lub **zatruwaniem pamięci podręcznej (cache poisoning)**.
*   **Ważna Różnica:** DNS Cookies są zwracane tylko na adres IP, z którego zostały pierwotnie odebrane, i **nie mogą być używane do ogólnego śledzenia użytkowników Internetu** (cannot be used to generally track Internet users).
*   **Praktyka:** DNS Cookies są widoczne w ruchu sieciowym (np. w Wiresharku) jako ciągi binarne przekazywane w transakcjach DNS. Odwiedzenie serwera DNS przy wpisaniu nazwy domenowej zawsze wiąże się z tym procesem.

(Miejsce wstawienia: `Domain Name System (DNS) Cookies`, `DNS Cookie`)

#### C. Telemetria i Tracking Pixel (1x1 GIF)

Firmy stosują zaawansowane techniki trackingowe, wykraczające poza standardowe ciasteczka, aby uzyskać dokładniejszy profil.

*   **Niewidoczny Piksel:** Przykładem jest osadzony w treści strony **jednopikselowy, niewidoczny obrazek GIF (1x1)**, który stanowi tzw. web bug (pluskwa internetowa) lub tracking pixel. W analizowanym przykładzie był to plik GIF o rozdzielczości 1x1 piksela, standard 89a i rozmiarze 44 bajtów.
*   **Funkcja:** Taki piksel, mimo że niewidoczny, **wymusza** na przeglądarce połączenie z zewnętrznym trackerem (np. Facebooka), umożliwiając:
    *   Rejestrację **adresu IP** użytkownika.
    *   Rejestrację **adresu strony odsyłającej** (Referrer), czyli informacji, z jakiego serwisu użytkownik pochodzi.
    *   W przypadku użycia wielu pikseli (lub kodu JavaScript) – dokładne śledzenie, **które części strony** klient odwiedza i jak często.
*   **Wyzwanie dla Użytkownika:** Piksele te są bardzo trudne do zablokowania bez użycia zaawansowanych narzędzi, ponieważ ich zablokowanie może uniemożliwić poprawne wczytanie serwisu (jak w przypadku serwisów streamingowych, które wymuszają wyłączenie Ad-Bloków).

(Miejsce wstawienia: `https://www.facebook.com/tr/...?`)

#### D. Korzystanie z Big Data do Wywiadu Gospodarczego i Śledzenia Użytkowników Publicznych Serwisów

Dane zebrane przez trackery mają znaczenie wykraczające poza reklamę.

1.  **Wywiad Gospodarczy:** Dane o aktywności online pracowników (np. wyszukiwane hasła, odwiedzane strony, tematyka) mogą zostać zagregowane. Możliwe jest odtworzenie lub zestawienie **zaawansowanych projektów**, nad którymi pracują. Jest to znacznie tańsze i prostsze narzędzie wywiadu gospodarczego niż tradycyjne metody.
2.  **Śledzenie na Serwisach Publicznych (Telemetry for Public Funds):**
    *   **Problem:** Serwisy publiczne, finansowane z pieniędzy obywateli, często mają podpięte komercyjne trackery, które wykonują **profilowanie użytkowników** odwiedzających te serwisy. Oznacza to, że publiczne środki finansują komercyjne gromadzenie danych na temat obywateli.
    *   **Skala:** Analiza z 2019 roku wykazała obecność trackerów (m.in. Google, Facebook, Oracle, Adobe) na stronach rządowych i zdrowotnych w wielu krajach europejskich.
    *   **Dane Wrażliwe:** Śledzone są bardzo delikatne tematy, takie jak: HIV, ciąża, problemy psychiczne (depresja, lęki), alkoholizm, nowotwory (rak). Profilowanie na podstawie tak wrażliwych danych budzi poważne obawy etyczne i prawne.

(Miejsce wstawienia: `Sieć - serwisy w sieci` – dwa obrazy: lista domen i lista wrażliwych tematów)

---

### V. Czynnik Ludzki i Socjotechnika (Bezpieczeństwo Informacji)

Bezpieczeństwo systemów informacyjnych jest tylko tak silne, jak jego najsłabsze ogniwo. Wiele podatności i incydentów wynika z **czynnika ludzkiego**.

#### A. Trzy Obszary Podatności

Podatność może ujawnić się w trzech głównych obszarach:

1.  **Technologia:** Błędy w sprzęcie lub oprogramowaniu (np. awaria, błędna konfiguracja).
2.  **Procedura (Prawo):** Wady w ustanowionych zasadach, normach, lub w prawie (np. w systemie JPK, gdzie comiesięczne wysyłanie danych stwarzało "podatność" czasową).
3.  **Użytkownik (Czynnik Ludzki):** Działania celowe (hakerzy, szpiedzy) lub niecelowe (zaniedbanie, brak wiedzy, błędy, socjotechnika).

Bezpieczeństwo musi być **szeroko traktowane** – należy dążyć do usunięcia czynnika ludzkiego z procesu, jeśli jest to możliwe.

(Miejsce wstawienia: `Bezpieczeństwo - słabe punkty systemu obiegu informacji` - Schemat ze słabymi punktami)

#### B. Typologia Pracowników (Podatności Niecelowe)

Firma Mediarecovery sporządziła charakterystyki pracowników, którzy, mimo braku złych intencji, mogą stanowić ryzyko dla bezpieczeństwa systemów (podatności niecelowe):

*   **Aktualizator:** Kolekcjonuje różne wersje tego samego programu/filmu, różniące się pochodzeniem/jakością (ryzyko posiadania złośliwego oprogramowania).
*   **Antysystemowy anarchista:** Kopiuje aplikacje "o wydźwięku anarchistycznym", zbiera przepisy (np. na bomby domowej roboty).
*   **Cichociemny guerilla:** Kontynuuje nielegalny proceder w ukryciu ("sprawia wrażenie bycia świadomym, że to co robi jest nielegalne") – dba o ukrywanie cracków i kluczy (ryzyko nałożenia kar).
*   **Kompresor:** Ceni przestrzeń dyskową, archiwizuje programy i media na nośnikach optycznych (ryzyko niekontrolowanego gromadzenia danych firmowych poza systemem).
*   **Maniakalny powielacz:** Kopiuje wszystko, co wpadnie mu w ręce, bez względu na jakość (ryzyko chaotycznego obiegu danych).
*   **No-life:** Amator gier komputerowych ze sporym zasobem gier ściągniętych z sieci (ryzyko instalacji pirackiego/zainfekowanego oprogramowania).
*   **Operator szalonej matrycy:** Powiela pobrane pliki na skalę masową (posiada kilka nagrywarek) – typowy dla piractwa.
*   **Pedant:** Precyzyjnie kataloguje zasoby (pirackie płyty opatrzone naklejkami imitującymi oryginały) – ryzyko maskowania nielegalnych działań.
*   **Wesołek:** Miłośnik filmów komediowych, zdjęć, komiksów i dowcipów (ryzyko pobierania dużych ilości niepotrzebnych, często zainfekowanych plików).

(Miejsce wstawienia: `Bezpieczeństwo - zarządzanie czynnikiem ludzkim z przymrużeniem oka`)

#### C. Socjotechnika (Social Engineering)

Socjotechnika to technika manipulacji służąca do wymuszenia na ofierze określonego działania (np. ujawnienia informacji, dokonania przelewu). Jest to element ataku na **opór psychologiczny** człowieka.

*   **Ewolucja Ataku:** Od pism papierowych, przez maile phishingowe (wykorzystanie kanału wizualnego), po ataki telefoniczne (wykorzystanie kanału dźwiękowego), a w przyszłości ataki wideo w czasie rzeczywistym (deepfakes).
*   **Kluczowy Element:** **Presja czasu** (parcie na czas). Celem jest wytrącenie ofiary ze stanu równowagi, aby uniemożliwić logiczne myślenie i analizę szczegółów.

##### Przypadek Lex Superior (Wykorzystanie Prawa jako Narzędzia Socjotechniki i Wywiadu)

*   **Mechanizm Ataku:** Kancelaria Prawa Własności Intelektualnej Lex Superior (nazwa o *dźwiękonaśladowczej strukturze*, mająca uwiarygodnić działanie spółki z o.o.) wysyła wezwania do zapłaty (750,00 PLN) za bezprawne rozpowszechnianie utworu audiowizualnego przez sieć **BitTorrent**.
*   **Wykorzystanie Procedury Prawnej:** Firma zgłasza przestępstwo (art. 116 ust. 1 i 4 Ustawy o prawie autorskim) na policję. Policja (np. Komenda Miejska Policji w Olsztynie – sygnatura akt I Ds. 1180/14) wszczyna dochodzenie.
*   **Cel Socjotechniczny:** Zgodnie z procedurą, policja jest zobowiązana do ustalenia abonentów korzystających z łączy, z których dokonano czynu zabronionego. **Firma wykorzystuje policję jako darmowego agenta do gromadzenia danych teleadresowych (adresów zamieszkania) klientów**, do których następnie wysyła wezwania.

(Miejsce wstawienia: `SOCJOTECHNIKA - zagadnienia podstawowe` - dwa obrazy: wezwanie i powiązanie z policją)

#### D. Fundamentalne Reguły Socjotechniczne (Reguły Cialdiniego)

Ataki socjotechniczne często wykorzystują wbudowane w ludzkie DNA psychologiczne mechanizmy reakcji. Skuteczność rośnie, gdy reguły są stosowane naprzemiennie lub w sekwencji.

1.  **Reguła Wzajemności (Reciprocity):** Czujemy natychmiastową i nieodpartą chęć odwdzięczenia się za otrzymane dobro (pomoc, podarunek).
    *   *Przykład:* Darmowe próbki w marketach.
2.  **Reguła Konsekwencji (Commitment and Consistency):** Angażując się w coś, dążymy do realizacji zamierzonego celu. **Impuls aktywujący** tę regułę jest szczególnie niebezpieczny przy głębokim profilowaniu, ponieważ w stanie transu ofiara traci logiczne myślenie.
3.  **Reguła Dowodu Społecznego (Social Proof):** Łatwiej jest nas przekonać do czegoś, jeśli udowodniono, że inni również tak myślą lub się zachowują. Jest to **naturalna cecha wbudowana w nasze DNA** (analogia do ucieczki przed lwem na sawannie – ci, którzy myśleli za długo, nie przekazali DNA).
4.  **Reguła Sympatii (Liking):** Chętniej ulegamy prośbom osób, które lubimy.
    *   *Przykład:* Wykorzystanie znanych aktorów w reklamach.
5.  **Reguła Autorytetu (Authority):** Trudno jest sprzeciwić się komuś, kto wydaje się lub jest **"postawiony wyżej"**, mądrzejszy lub bardziej doświadczony.
    *   *Sposób Przełamania:* Zadawanie pytań.
6.  **Reguła Niedostępności (Scarcity):** Wzrasta przekonanie o wartości czegoś, co jest czasowo lub długotrwale niedostępne.
7.  **Reguła Wartości (Value) / Reguła Maksymalizacji Własnego Zysku:** Chętniej walczymy o rzeczy wartościowe, zwłaszcza jeśli niedostępność podkreśla tę wartość.

(Miejsce wstawienia: `fundamentalne reguły socjotechniczne`)

#### E. Komunikacja Interpersonalna – Analiza przez Algorytmy

*   **Komunikacja Werbalna:** Opiera się na słowie (*Communicatio* – łączność, wymiana, rozmowa).
*   **Komunikacja Niewerbalna:** Przekaz bezsłowny – ruchy ciała (mimika, kinezetyka), kontakt wzrokowy, gesty.

Systemy AI (algorytmy) uczą się interpretować naszą komunikację niewerbalną (np. mimikę twarzy, ton głosu). To pozwala im na wykrywanie podświadomych reakcji na treść (np. stres, agresja, depresja) i dostosowywanie przekazu (np. eskalacja emocjonalna).

*   **Zastosowanie Algorytmów:** Systemy (np. Facebook) potrafią identyfikować osoby na granicy załamania i przekierować je do porad psychicznych. W przypadku testów AI, agresywny ton może spowodować automatyczne połączenie z linią wsparcia dla osób agresywnych (USA). W przyszłości atak może być skierowany na **doprowadzenie pracownika do odpowiedniej formuły chemicznej** (stanu emocjonalnego) w mózgu, aby wykonał określoną akcję.

(Miejsce wstawienia: `Komunikacja interpersonalna`, `Komunikacja niewerbalna`)

---

### VI. Analiza Incydentów Bezpieczeństwa (Technologia + Czynnik Ludzki)

Praktyczne przykłady incydentów pokazują, jak łączne zawinienie na poziomie technologii, procedur i człowieka prowadzi do incydentów.

#### A. Idea Bank – Błąd Czynnika Ludzkiego

*   **Incydent:** Pracownik wysłał masową wiadomość e-mail, umieszczając **wszystkie adresy e-mail klientów** w polu **Do** lub **DW** (CC) zamiast w polu **UDW** (BCC).
*   **Przyczyny:**
    1.  **Czynnik ludzki:** Brak szkolenia, zaniedbanie, brak staranności.
    2.  **Zawinienie Informatyków:** Serwer pocztowy powinien blokować lub automatycznie przekierowywać masowe wysyłki w ten sposób, aby zapewnić poufność danych.

#### B. BZ WBK – Błąd Systemowy i Brak Wyobraźni

*   **Incydent 1 (Błąd Oprogramowania, Marzec 2016):** Po aktualizacji systemu konta bankowego BZ WBK, ustawienie bezpieczeństwa dla płatności **Przelewem24** (wymagane potwierdzenie SMS/tokenem) zostało domyślnie zmienione z **"Tak" (bezpieczne)** na **"Nie" (niebezpieczne)**. Dotyczyło to transakcji do 10 000 zł.
*   **Przyczyna:** Błąd w nowym oprogramowaniu (informatyk "źle policzył" pola) i brak wyobraźni. Domyślne ustawienie w przypadku błędu (zaniedbanie) powinno zawsze być ustawieniem **maksymalizującym bezpieczeństwo** (wszystkim na "tak"), a nie minimalizującym ("wszystkim na nie").
*   **Incydent 2 (Phishing, Maj 2016):** Wykorzystanie błędu (Incydent 1). Atakujący podszywali się pod BZ WBK i wysyłali maile phishingowe, kierując na fałszywą stronę logowania. Znali listę klientów i wiedzieli, że zmiana ustawienia obniżyła próg bezpieczeństwa (brak konieczności podania SMS Kodu).

(Miejsce wstawienia: `Ostrzeżenie ze strony https:/niebezpiecznik.pl - data 11-05-2016`, `Ostrzeżenie ze strony https:/niebezpiecznik.pl/-data 03-03-2016`)

#### C. mBank – Tracker w Strefie Zalogowanej

*   **Incydent:** W sekcji dla zalogowanego klienta banku (mKonto Aquarius) osadzony był zewnętrzny tracker (np. `ghmpl.hit.gemius.pl`).
*   **Wektor Ataku:** Fakt, że ten sam tracker (Gemius) jest używany przez inne serwisy (np. sklep internetowy), stwarza ryzyko.
    *   Jeśli użytkownik odwiedzi **sklep internetowy**, który również używa Gemiusa, DSP/DMP za pomocą **cookie matching** może **powiązać profil użytkownika z mBanku** (np. informacje o saldzie konta) z **profilowymi danymi sklepu** (np. teleadresowymi).
    *   **Wniosek:** Jakikolwiek kod z domeny zewnętrznej (*spoza serwera bankowego*) jest **niedopuszczalny** w strefie zalogowanej.

(Miejsce wstawienia: `Skrypt z fazy post-produkcyjnej ?`, `Odpowiedź mBanku:`)

#### D. KNF – Infekcja przez Przekierowanie

*   **Incydent:** Na stronie KNF (Komisja Nadzoru Finansowego, która w pewnym momencie nie miała jeszcze szyfrowanego serwisu HTTP) doszło do ataku.
*   **Wektor Ataku:** Pliki pobierane przez pracowników banków (np. wytyczne nadzoru) z serwera KNF były przekierowywane (np. przez złośliwy kod w pliku `accordian-src.js`) przez serwery znajdujące się w **Chinach** (np. `sap.misapor.ch/vishop/view.jsp?pagenum=1`), gdzie były infekowane, a następnie dostarczane do pracownika banku.
*   **Wniosek:** Nawet jeśli źródło jest zaufane (KNF), brak podstawowych zabezpieczeń (szyfrowania) i podatności na poziomie skryptów stron trzecich stwarzają drogę ataku.

(Miejsce wstawienia: `Przyczyny, konsekwencje, wpadki...`)

---

### VII. Zarządzanie Ryzykiem i Standardy Bezpieczeństwa

W celu skutecznego zarządzania bezpieczeństwem informacji, stosuje się metodykę opartą na relacjach pomiędzy kluczowymi pojęciami, ujętą w standardach (np. **PN-I-13335-1** lub szersza **PN-ISO/IEC 27001**).

#### A. Związki w Zarządzaniu Ryzykiem

Schemat zarządzania ryzykiem definiuje, jak poszczególne elementy wpływają na siebie:

1.  **Zagrożenie (Threat):** Wykorzystuje **Podatność (Vulnerability)** (np. brak łatki w oprogramowaniu).
2.  **Podatność (Vulnerability):** Zagraża **Informacji (Information)**.
3.  **Informacja (Information):** Posiada **Wartość (Value)**.
4.  **Wartość (Value):** Określa **Wymagania zabezpieczeń (Security Requirements)**.
5.  **Wymagania zabezpieczeń (Security Requirements):** Wymuszają **Działanie (Action)**.
6.  **Działanie (Action):** Redukuje **RYZYKO (Risk)** i zabezpiecza przed Zagrożeniem.

(Miejsce wstawienia: `Związki w zarządzaniu ryzykiem`)

#### B. Kluczowa Rola Wartości Informacji

Wartość informacji jest kluczowa dla analizy ryzyka.

*   **Ryzyko Opłacalne:** Atak jest opłacalny, jeśli **koszt wykorzystania podatności** jest **niższy** niż **wartość informacji** na rynku. Jeśli wartość informacji dla firmy jest niższa niż jej wartość na czarnym rynku, firma może stać się łatwym celem.
*   **Przykład Santander:** Atak na klientów Santandera w czasie, gdy bank austriacki Erste planował zakup akcji, mógł mieć na celu **wpływ na giełdę** i wartość akcji, co wykraczało poza bezpośrednie straty klientów. Zatem wartość ataku była wyższa, niż się wydawało na pierwszy rzut oka.

#### C. Usługi Bezpieczeństwa w Modelu ISO/OSI (Warstwowość)

Skuteczne bezpieczeństwo wymaga implementacji zabezpieczeń na wielu poziomach. Model **ISO/OSI** (siedem warstw) służy do określenia, gdzie i jakie usługi bezpieczeństwa powinny być wdrażane.

*   **Warstwa 7 (Aplikacji):** Najłatwiejsza implementacja (np. logowanie, uwierzytelnianie).
*   **Zalecenie:** Nie należy zabezpieczać wyłącznie na warstwie aplikacji (W7). Implementacja musi być **warstwowa**, aby pojedyncza podatność na niższym poziomie (np. L1-L4) nie spowodowała incydentu.

| Usługa | Warstwa ISO/OSI | Opis |
| :--- | :--- | :--- |
| **Uwierzytelnianie tożsamości hosta** | 3, 4, 7 | Weryfikacja tożsamości urządzenia/systemu (np. IPsec, TLS). |
| **Uwierzytelnianie pochodzenia danych** | 3, 4, 7 | Weryfikacja, skąd dane faktycznie pochodzą (np. MAC, cyfrowy podpis). |
| **Usługi kontroli dostępu** | 3, 4, 7 | Ograniczenie dostępu do zasobów (np. firewall, ACL). |
| **Poufność trybu połączeniowego** | 1, 2, 3, 4, 5, 6, 7 | Szyfrowanie danych przez cały czas trwania połączenia (np. TLS, VPN). |
| **Integralność trybu połączeniowego z odzyskiwaniem** | 4, 7 | Wykrycie i naprawa błędów w danych podczas transmisji. |
| **Niezaprzeczalność pochodzenia** | 7 | Zapewnienie, że nadawca nie może zaprzeczyć wysłaniu danych. |

(Miejsce wstawienia: `Rozmieszczenie Usług z zakresu bezpieczeństwa na model ISO/OSI`)

---

### VIII. Podsumowanie i Przyszłość Tożsamości Cyfrowej

Skuteczne zarządzanie bezpieczeństwem w erze Big Data sprowadza się do ciągłego podnoszenia świadomości i stosowania zasady **ograniczonego zaufania** i **minimalnego dostępu** (zasada warstwowości).

*   **Wyzwanie Końcowe (Tożsamość Cyfrowa):** W kontekście pełnej tożsamości cyfrowej (np. na smartfonie z eSIM) kradzież urządzenia stwarza ogromne ryzyko. Procedura zablokowania dostępu (np. przez Find My, Menedżera Google) wymaga dostępu do innego urządzenia i konieczności podania hasła w stanie stresu.
*   **Rozwiązanie:** Konieczność posiadania **drugiego czynnika autoryzacji** na oddzielnym urządzeniu (np. drugim telefonie, zegarku z eSIM), aby móc zdalnie i trwale zablokować główny nośnik tożsamości bez konieczności odwoływania się do złożonych procedur bankowych czy telekomunikacyjnych, minimalizując w ten sposób straty i stres. Inwestycja w proste środki bezpieczeństwa (np. koszt eSIM-a) jest znacznie niższa niż koszt uspokojenia nerwów po incydencie.