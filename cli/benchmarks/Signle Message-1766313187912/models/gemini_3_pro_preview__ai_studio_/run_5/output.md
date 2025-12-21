# Gemini 3 Pro Preview (Ai Studio) - Run 5

Token count: 9516
Word count: 3336
Character count: 25687

---

Poniżej znajduje się bardzo szczegółowa, rozbudowana notatka z wykładu na temat Big Data, cyberbezpieczeństwa, inżynierii społecznej oraz ewolucji systemów nadzoru cyfrowego. Notatka została sporządzona tak, aby osoba bez wcześniejszej wiedzy technicznej mogła zrozumieć wszystkie poruszane zagadnienia, włączając w to definicje pojęć branżowych. Zgodnie z instrukcją, w treść wpleciono odniesienia do załączonych slajdów.

---

# NOTATKA Z WYKŁADU: BIG DATA, PRYWATNOŚĆ I CYBERBEZPIECZEŃSTWO W CYFROWYM ŚWIECIE

## CZĘŚĆ I: GROMADZENIE I PRZETWARZANIE DANYCH (BIG DATA)

### 1. Wstęp do przetwarzania danych i sprzężenia zwrotnego
Współczesny świat technologii opiera się na danych. Ich ilość jest ogromna, a dostęp do nich – wbrew pozorom – stosunkowo łatwy dla podmiotów, które wiedzą, jak je zbierać. Głównym celem gromadzenia tych informacji nie jest tylko archiwizacja, ale **optymalizacja**.

Optymalizacja dotyczy dwóch kluczowych obszarów:
1.  **Szybkość i responsywność serwisów:** Analiza tego, jak szybko użytkownik otrzymuje informację, pozwala usprawnić działanie stron i aplikacji.
2.  **Sprzężenie zwrotne (Feedback Loop):** Jest to proces zbierania reakcji z rynku (np. z mediów społecznościowych, wyszukiwarek), który służy do podejmowania decyzji biznesowych.

**Przykład praktyczny – "Produkt, którego nie ma":**
Dzięki Big Data firmy mogą pozycjonować i reklamować produkt, który fizycznie jeszcze nie istnieje. Proces wygląda następująco:
*   Firma tworzy atrakcyjną reklamę hipotetycznego produktu.
*   Reklama jest emitowana w internecie.
*   Algorytmy śledzą reakcje użytkowników (kliknięcia, komentarze, czas spędzony na stronie).
*   Na podstawie tego feedbacku firma decyduje, czy warto uruchomić produkcję, jaka powinna być skala produkcji, a nawet ustala cenę produktu dla konkretnych obszarów geograficznych (różnicowanie cen w zależności od zamożności regionu).

Jeżeli produkt już istnieje (np. oprogramowanie), feedback pozwala na zarządzanie jego cyklem życia. Żadne oprogramowanie nie opuszcza firmy w stanie 100% przetestowanym (jest to niemożliwe czasowo i kosztowo). Jest ono wypuszczane z pewnym poziomem błędów, a dzięki danym zwrotnym od użytkowników, deweloperzy mogą reagować na krytyczne błędy (np. zawieszanie się aplikacji, degradacja podzespołów) w czasie rzeczywistym.

**Analiza powiązań w sieciach społecznościowych:**
Dane z mediów społecznościowych pozwalają tworzyć mapy powiązań między użytkownikami, co obrazują poniższe grafiki. Pokazują one, jak informacje rozchodzą się w sieci (np. Twitter/X) – od centralnego punktu (huba) do odbiorców.

==Screenshot for page 1==
*(Rysunek 1: Struktura sieci wsparcia. Widoczne jest centralne konto "Hub" (np. DellCares), które odpowiada wielu użytkownikom, ale użytkownicy ci rzadko rozmawiają ze sobą. Tworzy to strukturę gwiaździstą.)*

==Screenshot for page 2==
*(Rysunek 2: Sieć typu "Broadcast". Tutaj również istnieje centrum nadawcze, ale widać też grupy użytkowników, którzy dyskutują między sobą o treściach nadawcy. To pokazuje bardziej zaangażowaną społeczność, którą można analizować pod kątem nastrojów.)*

### 2. Zaawansowane wyszukiwanie obrazem
Wyszukiwarki takie jak Yandex czy Google wykorzystują algorytmy Big Data do analizy treści wizualnych. Nie szukamy już tylko po słowach kluczowych, ale po "cechach" obiektu na zdjęciu. Algorytm potrafi rozpoznać obiekt na fotografii, znaleźć w sieci inne zdjęcia tego samego obiektu (nawet z innej perspektywy) i je pogrupować. Technologia ta, rozwijana m.in. przez DARPA (amerykańską agencję zaawansowanych projektów badawczych w obszarze obronności), pozwala na masowe katalogowanie i przeszukiwanie zasobów wizualnych.

==Screenshot for page 3==
*(Rysunek 3: Interfejs systemu DARPA do przeszukiwania zdjęć wg cech. Widoczne są klastry (grupy) podobnych obrazów, co demonstruje potęgę automatycznej analizy wizualnej.)*

---

## CZĘŚĆ II: CYFRYZACJA ADMINISTRACJI I SYSTEMY PODATKOWE

### 1. Ewolucja kontroli skarbowej w Polsce
Technologia Big Data została zaadaptowana przez administrację państwową, w szczególności przez Ministerstwo Finansów, w celu uszczelnienia systemu podatkowego. Proces ten przebiegał etapami, przechodząc od raportowania okresowego do nadzoru w czasie rzeczywistym.

**Kluczowe narzędzia:**
*   **JPK (Jednolity Plik Kontrolny):** Wprowadzony na podstawie art. 193a Ordynacji podatkowej. Zobowiązał przedsiębiorców (mikro, małych, średnich i dużych) do przesyłania danych księgowych w ustandaryzowanym formacie XML.
    *   Rodzaje JPK: Księgi rachunkowe (JPK_KR), wyciągi bankowe (JPK_WB), magazyny (JPK_MAG), faktury VAT (JPK_FA) itd.
    *   *Problem:* JPK był wysyłany zazwyczaj raz w miesiącu (np. do 25. dnia miesiąca). Oznaczało to, że urzędnicy widzieli nieprawidłowości z opóźnieniem, co utrudniało weryfikację "na żywo".

==Screenshot for page 4==
*(Rysunek 4: Slajd przedstawiający rodzaje Jednolitych Plików Kontrolnych i podmioty zobowiązane do ich stosowania. Wspomniano tu również o ewolucji w stronę JPK_VDEK.)*

*   **KSeF (Krajowy System e-Faktur):** To kolejny krok ewolucji (planowany jako obowiązkowy). System ten działa w czasie rzeczywistym. W momencie wystawienia faktury ("kliknięcia"), trafia ona od razu do systemu Ministerstwa Finansów.
    *   *Cel:* Umożliwienie urzędnikom wglądu w przepływ towarów i usług w momencie transakcji. Pozwala to na natychmiastowe wykrycie tzw. "karuzel VAT-owskich" i powiązań między podmiotami.

### 2. Profilowanie obywatela a ceny produktów (Wizja przyszłości)
Gromadzenie tak szczegółowych danych (paragony, faktury, dochody PIT) otwiera drogę do zaawansowanego profilowania obywateli. 

**Teoria "Ceny Czekolady" (Dynamiczne ustalanie cen):**
Systemy analityczne mogą w przyszłości (lub już testowo) różnicować ceny dla poszczególnych klientów w zależności od ich profilu dochodowego i historii zakupowej.
*   **Klient A (Uprzywilejowany/Świadomy):** Może zapłacić za czekoladę 6 zł.
*   **Klient B (Standardowy/Bogatszy):** Może zapłacić za tę samą czekoladę 10 zł.

Różnica (4 zł) to w teorii "rabat", ale w praktyce jest to monetyzacja danych Klienta A. Klient A "sprzedał" swoje dane (np. zgodził się na śledzenie, używa aplikacji lojalnościowej), co jest formą pracy.

==Screenshot for page 5==
*(Rysunek 5: Schemat obrazujący różnicowanie ceny czekolady dla klienta A i B oraz powiązanie tego z korektą zeznania podatkowego PIT. Sugeruje to, że zniżka uzyskana w zamian za dane może być w przyszłości traktowana jako dochód do opodatkowania.)*

**Zagrożenie podatkowe:** Jeśli Ministerstwo Finansów uzna, że udostępnianie danych osobowych w zamian za zniżki jest formą "wykonywania pracy" lub "uzyskiwania przychodu", może dojść do sytuacji, w której od tych "zaoszczędzonych" 4 złotych trzeba będzie zapłacić podatek dochodowy. Choć brzmi to jak science-fiction, technologicznie systemy (e-paragon, KSeF, systemy bankowe) są już na tyle zintegrowane, że taka analiza jest możliwa.

### 3. E-Paragon
E-paragon to cyfrowy odpowiednik papierowego wydruku z kasy fiskalnej. Jest to usługa wygodna (nie trzeba trzymać papierków, które blakną), proekologiczna, ale przede wszystkim – jest to kopalnia danych.

==Screenshot for page 6==
*(Rysunek 6: Informacja o usłudze e-paragonu Ministerstwa Finansów. Promowana jako nowoczesna i ekologiczna, w rzeczywistości dostarcza "atomowych" danych o koszyku zakupowym obywatela.)*

Dane z e-paragonów są bezcenne dla:
*   Banków (ocena zdolności kredytowej na podstawie tego, co kupujesz – alkohol vs zdrowa żywność).
*   Marketów (profilowanie promocji).
*   Big Techów (Google/Amazon – do targetowania reklam).
Istnieje ryzyko, że państwo może sprzedawać zanonimizowane (lub nie do końca) pakiety danych firmom zewnętrznym.

---

## CZĘŚĆ III: EKONOMIA INTERNETU – JESTEŚMY TOWAREM

### 1. Ewolucja Internetu
Internet ewoluował od prostych form tekstowych, przez statyczne strony WWW, aż do skomplikowanych platform usługowych.
*   **Era Tekstu:** Protokół Gopher, pobieranie plików, brak grafiki.
*   **Era WWW:** Pojawienie się stron, hiperłączy, grafiki.
*   **Era Platform:** Strony stały się osobnymi bytami biznesowymi (sklepy, serwisy aukcyjne, media społecznościowe). Funkcjonalności pączkowały, tworząc nowe gałęzie gospodarki.

==Screenshot for page 7==
*(Rysunek 7: Mapa myśli pokazująca strukturę nowoczesnego serwisu internetowego – od strony głównej, przez sklep, blog, aż po kontakt i systemy FAQ. Obrazuje stopień skomplikowania dzisiejszych witryn.)*

### 2. Real-Time Bidding (RTB) – Aukcja w 200 milisekund
Kiedy wchodzimy na stronę internetową, w ułamku sekundy (ok. 200 ms) odbywa się niewidoczna aukcja o naszą uwagę.

**Jak to działa?**
1.  **Użytkownik** wchodzi na stronę (Wydawca).
2.  Strona wysyła sygnał do giełdy reklam: "Mam użytkownika o profilu X (wiek, płeć, zainteresowania, historia)".
3.  **Brokerzy Danych (DMP)** dostarczają szczegółowe informacje o tym użytkowniku.
4.  **Reklamodawcy** (przez platformy DSP) licytują: "Zapłacę 0.005$ za wyświetlenie reklamy butów temu użytkownikowi".
5.  Wygrywa najwyższa oferta. Reklama jest wyświetlana.
6.  Całość trwa krócej niż mrugnięcie okiem.

==Screenshot for page 8==
*(Rysunek 8: Profilowanie klienta "Look-alike". Reklamodawca szuka klientów podobnych do tych, których już ma, wykorzystując Agencje Mediowe, DSP i Brokerów Danych.)*

==Screenshot for page 9==
*(Rysunek 9: Schemat Platformy Podaży (SSP) – strona internetowa wystawia "miejsce reklamowe" na giełdę.)*

==Screenshot for page 10==
*(Rysunek 10: Proces licytacji (Real-Time Bidding). Zapytanie zawiera ID użytkownika, płeć, rok urodzenia, IP, lokalizację. Widoczna jest kwota licytacji (np. $0.005).)*

==Screenshot for page 11==
*(Rysunek 11: Pełny ekosystem RTB: połączenie platformy podaży (SSP), giełdy, platformy popytu (DSP), reklamodawcy i platformy zarządzania danymi (DMP).)*

### 3. Mechanizmy śledzenia (Cookies i Syncing)
Aby system RTB działał, potrzebne są identyfikatory. Najpopularniejszym są **ciasteczka (cookies)**.

*   **Cookie Syncing (Synchronizacja ciasteczek):** Po wygranej licytacji, identyfikator użytkownika trafia do zwycięzcy aukcji. Dzięki temu różne bazy danych (giełdy i reklamodawcy) mogą "wymienić się" informacjami o tym samym użytkowniku, budując coraz dokładniejszy profil. Dlatego warto czyścić ciasteczka i zamykać karty w przeglądarce, aby przerywać ten ciąg wymiany danych.

==Screenshot for page 12==
*(Rysunek 12: Schemat synchronizacji ciasteczek. Po aukcji ID użytkownika (ID=123) jest przekazywany do platformy DSP, co pozwala na jego rozpoznanie w przyszłości.)*

*   **Standardy:** Używanie ciasteczek regulują dokumenty techniczne, np. **RFC 2965** (dla HTTP).
*   **Ciasteczka to nie tylko HTTP:** Istnieją również "ciasteczka" w protokole DNS. Kiedy wpisujemy nazwę domeny (np. onet.pl) zamiast adresu IP, korzystamy z serwera DNS. W tym zapytaniu również mogą być przemycane identyfikatory śledzące.

==Screenshot for page 13==
*(Rysunek 13: Dokument RFC 2965 dotyczący mechanizmu zarządzania stanem w HTTP (cookies).)*

==Screenshot for page 14==
*(Rysunek 14: Dokument RFC dotyczący "DNS Cookies" – pokazuje, że śledzenie odbywa się nie tylko w przeglądarce, ale i w infrastrukturze sieciowej.)*

==Screenshot for page 15==
*(Rysunek 15: Zrzut ekranu z programu Wireshark (analizator pakietów sieciowych). Zaznaczono fragment pakietu DNS zawierający "DNS Cookies" – długi ciąg szesnastkowy służący do identyfikacji.)*

### 4. Piksel śledzący (Tracking Pixel)
Jeszcze bardziej podstępną metodą jest tzw. piksel śledzący. Jest to obrazek typu GIF o wymiarach **1x1 piksel**. Jest niewidoczny dla oka, często przezroczysty.
*   **Zasada działania:** Kiedy otwierasz stronę lub e-mail, przeglądarka pobiera ten mikroskopijny obrazek z serwera śledzącego.
*   **Co to daje?** Pobranie obrazka ujawnia Twój adres IP, czas otwarcia, typ urządzenia i przeglądarki.
*   **Przykład:** Serwis *Niebezpiecznik*, zajmujący się bezpieczeństwem, sam posiadał taki piksel (GIF standard 89a, 44 bajty), co pozwalało na telemetrię użytkowników, mimo że serwis ostrzegał przed śledzeniem przez innych.

==Screenshot for page 16==
*(Rysunek 16: Analiza kodu strony pokazująca ukryty piksel śledzący (GIF 1x1) oraz parametry przekazywane w adresie URL (microdata, PageView).)*

---

## CZĘŚĆ IV: SZPIEGOSTWO GOSPODARCZE I INWIGILACJA PUBLICZNA

### 1. Wywiad gospodarczy przy użyciu Big Data
Pracownicy firm to też ludzie – szukają rozwiązań problemów w internecie. Jeśli grupa pracowników z firmy X nagle zaczyna szukać informacji o specyficznej technologii lub rzadkim problemie chemicznym, analityk Big Data (kupując dane od brokerów) może wywnioskować, nad jakim tajnym projektem pracuje firma X.
Jest to tańsze i bezpieczniejsze niż wysyłanie fizycznego szpiega do firmy. Wystarczy kupić zbiór danych o ruchu sieciowym z określonych adresów IP.

==Screenshot for page 17==
*(Rysunek 17: Tabela przedstawiająca listę firm śledzących (tracking companies). Pokazuje ogromną liczbę podmiotów zbierających dane o użytkownikach.)*

### 2. Śledzenie na stronach publicznych
Raport z 2019 roku wykazał, że europejskie serwisy rządowe i publiczne (finansowane z podatków) są nasycone trackerami reklamowymi (Google, Facebook, itp.).
*   **Problem etyczny:** Obywatele szukają informacji na stronach o tematyce wrażliwej: HIV, ciąża, problemy psychiczne, alkoholizm, rak.
*   **Skutek:** Informacja, że szukasz pomocy w sprawie alkoholizmu, trafia do brokerów danych. Może to wpłynąć na Twoją zdolność kredytową, stawkę ubezpieczenia czy karierę zawodową.
*   **Paradoks:** Płacimy podatki na te serwisy, a one "sprzedają" naszą prywatność Big Techom, zamiast nas chronić.

==Screenshot for page 18==
*(Rysunek 18: Zestawienie tematów wrażliwych (HIV, ciąża, choroby psychiczne, alkoholizm, rak) i krajów (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy). Ilustruje, że trackery znajdują się na stronach dotyczących tych właśnie intymnych sfer życia.)*

---

## CZĘŚĆ V: INŻYNIERIA SPOŁECZNA (SOCJOTECHNIKA)

Technologia ma luki, ale największą luką jest zawsze człowiek. Socjotechnika to sztuka manipulacji ludźmi w celu uzyskania informacji lub dostępu.

### 1. Zmiana kanałów ataku
Kiedyś ataki przychodziły pocztą tradycyjną, potem e-mailem (phishing), teraz dominują telefony (vishing), a przyszłością są ataki wideo z użyciem Deepfake (AI podmieniające twarz i głos w czasie rzeczywistym, np. "córka" dzwoniąca do rodzica po pieniądze).

### 2. Studium przypadku: Wezwanie do zapłaty (Lex Superior)
Analiza fałszywego pisma wysyłanego do ludzi, rzekomo za nielegalne udostępnianie filmów pornograficznych w sieci BitTorrent.
*   **Elementy uwiarygadniające:**
    *   Nazwa "Lex Superior" i "Kancelaria Prawa Własności Intelektualnej" – brzmi poważnie, "urzędowo" (struktura dźwiękonaśladowcza).
    *   Sygnatura akt, pieczątki, kody kreskowe.
    *   Powołanie się na prawdziwe dochodzenie policji (rzeczywiście w Olsztynie toczyło się postępowanie "w sprawie", co pozwoliło firmie legalnie uzyskać dane osobowe od dostawców internetu).
*   **Mechanizm działania:**
    *   Sieć BitTorrent działa dwukierunkowo: pobierając, jednocześnie udostępniasz. Udostępnianie jest karalne.
    *   Pismo żąda wpłaty 750 PLN w terminie 7 dni.
    *   Cel: Wywołać strach i wymusić szybką wpłatę, by uniknąć rzekomej sprawy karnej.
    *   Jest to klasyczny szantaż bazujący na wstydzie i strachu, ubrany w pozory legalności.

==Screenshot for page 19==
*(Rysunek 19: Skan wezwania do zapłaty od Lex Superior na kwotę 750 PLN. Widoczne elementy socjotechniczne: kod kreskowy, termin 7 dni, groźny język prawniczy.)*

==Screenshot for page 20==
*(Rysunek 20: Druga część pisma wyjaśniająca "podstawę prawną", wspominająca o sygnaturze akt w Olsztynie i postępowaniu "in rem". Ma to przekonać ofiarę, że sprawa jest już zaawansowana.)*

### 3. Reguły wywierania wpływu (wg Roberta Cialdiniego)
Atakujący wykorzystują psychologiczne skrypty, które omijają nasze racjonalne myślenie.

1.  **Reguła wzajemności:** "Ja dałem ci prezent/próbkę, ty czujesz się zobowiązany coś kupić". (Dlatego darmowe degustacje są skuteczne).
2.  **Reguła konsekwencji:** "Skoro powiedziałeś A, musisz powiedzieć B". Jeśli oszust nakłoni cię do drobnego kroku, trudniej ci się wycofać z większego.
3.  **Reguła dowodu społecznego:** "Wszyscy tak robią". Mechanizm ewolucyjny – na sawannie, gdy stado uciekało, jednostka, która stała i analizowała, była zjadana. Działamy stadnie.
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy lub które są do nas podobne (atrakcyjni aktorzy w reklamach).
5.  **Reguła autorytetu:** Ulegamy osobom w mundurach, z tytułami, "ekspertom". (Obrona: zadawaj pytania, weryfikuj wiedzę autorytetu).
6.  **Reguła niedostępności:** "Ostatnie sztuki", "Promocja kończy się za godzinę". Towar niedostępny wydaje się bardziej wartościowy.
7.  **Reguła wartości (maksymalizacji zysku):** Walczymy o rzeczy, które wydają się okazją cenową.

==Screenshot for page 21==
*(Rysunek 21: Lista 7 fundamentalnych reguł socjotechnicznych: Wzajemności, Konsekwencji, Dowodu społecznego, Sympatii, Autorytetu, Niedostępności i Wartości.)*

### 4. Komunikacja niewerbalna i AI
Komunikacja to nie tylko słowa (werbalna). To gesty, mimika, ton głosu (niewerbalna).
*   **Zagrożenie:** AI potrafi analizować naszą komunikację niewerbalną lepiej niż ludzie. Kamery i mikrofony mogą wykrywać stres, wahanie, kłamstwo.
*   **Przykład:** Systemy Facebooka czy boty AI potrafią wykryć stany depresyjne lub agresję u użytkownika na podstawie tonu głosu i przekierować go do odpowiednich służb (lub wykorzystać tę słabość).
*   **Atak na osobę:** W przyszłości ataki mogą być celowane nie w system, ale w konkretnego pracownika, doprowadzając go do stanu emocjonalnego (np. depresji, paniki), w którym popełni błąd.

==Screenshot for page 22==
*(Rysunek 22: Podział komunikacji interpersonalnej na werbalną (słowa) i niewerbalną (gesty, mimika, kontakt wzrokowy).)*

==Screenshot for page 23==
*(Rysunek 23: Przykłady nowoczesnej komunikacji i analizy: interfejs sklepu RTV Euro AGD (bodźce wizualne), kod strony, oraz system rozpoznawania emocji twarzy (Face.Front - Angry, Happy, Sad).)*

---

## CZĘŚĆ VI: CZYNNIK LUDZKI I PODATNOŚCI (CASE STUDIES)

Podatność (vulnerability) to słaby punkt systemu, procedury lub człowieka.
*   **Klasyfikacja podatności:** Wirusy, robaki, DDOS, ale też inżynieria społeczna, spam, błędy konfiguracji.

==Screenshot for page 24==
*(Rysunek 24: Tabela klasyfikująca podatności i rodzaje ataków: od wirusów (1.1.1), przez łamanie haseł (1.2.2), aż po inżynierię społeczną (1.4.3) i błędy ludzkie.)*

### 1. Typy osobowości pracowników a bezpieczeństwo (Rola HR)
Działy HR często nie biorą pod uwagę bezpieczeństwa przy rekrutacji. Skupiają się na certyfikatach, a pomijają cechy charakteru, które mogą być ryzykowne (np. zazdrość, mściwość, podatność na manipulację).
Firma Mediarecovery stworzyła humorystyczną, ale trafną typologię użytkowników:
*   **Maniakalny powielacz:** Kopiuje wszystko "na wszelki wypadek" (ryzyko wycieku danych).
*   **Kompresor:** Archiwizuje wszystko, co znajdzie.
*   **Klikacz:** Klika we wszystko, co zobaczy.

==Screenshot for page 25==
*(Rysunek 25: Charakterystyka typów użytkowników/pracowników: Aktualizator, Antysystemowy anarchista, Cichociemny guerilla, Kompresor, Maniakalny powielacz, No-life, Operator szalonej matrycy, Pedant, Wesołek.)*

**"Pokemon GO" jako narzędzie szpiegowskie:**
Genialny przykład wykorzystania czynnika ludzkiego. Gra zachęcała miliony ludzi (w tym pracowników firm) do wchodzenia w różne zakamarki z włączoną kamerą i GPS, aby łapać wirtualne stworki. W ten sposób stworzono darmową mapę wnętrz budynków i terenów prywatnych, niedostępnych dla Google Street View.

### 2. Analiza incydentów bankowych

**Przypadek 1: Idea Bank (Wyciek maili)**
Pracownik wysłał maila do klientów, wpisując wszystkie adresy w pole "Do" (zamiast "UDW/BCC"). Każdy odbiorca widział adresy wszystkich innych klientów.
*   *Wina:* Pracownika (brak wiedzy/uwagi) oraz IT (system nie powinien pozwolić na wysłanie maila z tysiącem adresów w polu jawnym).

**Przypadek 2: BZ WBK (Phishing i błąd konfiguracyjny)**
*   *Atak 1:* Oszuści rozsyłali fałszywe maile podszywające się pod bank. Strona phishingowa wyłudzała login, hasło, a potem dane karty kredytowej (wraz z CVV).
*   *Atak 2 (Wewnętrzny):* Klienci zauważyli, że na ich kontach wyłączono potwierdzenie SMS dla transakcji poniżej 10 000 PLN. Bank tłumaczył to "zmianą systemu". Informatyk przy migracji danych, zamiast ustawić domyślnie bezpieczną opcję ("potwierdzaj wszystko"), ustawił opcję "nie potwierdzaj", tworząc gigantyczną lukę bezpieczeństwa.

==Screenshot for page 26==
*(Rysunek 26: Wiadomość o zablokowaniu konta w BZ WBK – przykład phishingu, gdzie link prowadzi do domeny "ofiary.pl" (przykład edukacyjny).)*

==Screenshot for page 27==
*(Rysunek 27: Oświadczenie BZ WBK dotyczące zmiany autoryzacji. Przyznanie, że system domyślnie nie wymagał kodu SMS do 10 000 zł, co było krytycznym błędem konfiguracji.)*

**Przypadek 3: mBank (Tracker w strefie logowania)**
Wewnątrz zalogowanej strefy bankowości internetowej (gdzie powinno być absolutnie sterylnie) znaleziono skrypt śledzący zewnętrznej firmy (tracker "hit.gemius.pl").
*   *Ryzyko:* Zewnętrzna firma mogła zbierać dane o saldzie i operacjach klientów, co jest niedopuszczalne. Dane te mogłyby służyć np. do różnicowania cen w sklepach internetowych dla bogatszych klientów banku.

==Screenshot for page 28==
*(Rysunek 28: Analiza kodu strony mBanku. Widoczne zapytanie GET do zewnętrznego serwera (gemius.pl) zawierające parametry nawigacji wewnątrz konta.)*

==Screenshot for page 29==
*(Rysunek 29: Oświadczenie mBanku (tzw. "damage control") tłumaczące, że dane były anonimowe. Poniżej analiza techniczna nagłówków HTTP potwierdzająca przesyłanie danych do zewnętrznego podmiotu.)*

**Przypadek 4: KNF (Komisja Nadzoru Finansowego)**
Strona KNF została zainfekowana. Pracownicy banków wchodzący na stronę regulatora, aby pobrać oficjalne dokumenty, byli przekierowywani przez serwery w Chinach i infekowani złośliwym oprogramowaniem.
*   *Przyczyna:* Brak szyfrowania (HTTPS) na stronie KNF w tamtym czasie i podatność w kodzie strony.

==Screenshot for page 30==
*(Rysunek 30: Analiza ataku na KNF. Widoczny złośliwy kod JavaScript wstrzyknięty w stronę, sumy kontrolne plików oraz chińskie adresy IP serwerów, z którymi łączył się malware.)*

---

## CZĘŚĆ VII: ZARZĄDZANIE BEZPIECZEŃSTWEM I RYZYKIEM

### 1. Obieg informacji i role w systemie
Bezpieczeństwo to proces. Schemat pokazuje, jak informacja przepływa przez organizację i kto ma do niej dostęp: od operatora, przez konserwatora, aż po... sprzątaczkę.
*   *Uwaga:* Hakerzy często zatrudniają się jako personel sprzątający, aby fizycznie wejść do firmy, podłączyć keyloggery lub przeszukać śmietniki (dumpster diving).

==Screenshot for page 31==
*(Rysunek 31: Schemat słabych punktów systemu obiegu informacji. Pokazuje procesor, linie komunikacyjne, terminale oraz role ludzkie (operator, konserwator, użytkownik) jako potencjalne wektory ataku.)*

### 2. Analiza ryzyka (Norma PN-ISO/IEC 27001)
Norma ta definiuje relacje między zasobami a zagrożeniami.
*   **Aktywa (Wartość):** Najważniejszym aktywem jest **informacja**.
*   **Zagrożenie:** Coś, co może wykorzystać **podatność**.
*   **Ryzyko:** Prawdopodobieństwo wystąpienia incydentu.
*   **Zabezpieczenie:** Mechanizm redukujący ryzyko.

Kluczowe jest zrozumienie **wartości rynkowej** danych. Firma może myśleć, że dane są mało warte dla niej, ale dla konkurencji lub przestępców mogą być bezcenne. Jeśli koszt ataku jest niższy niż wartość danych – atak nastąpi.

==Screenshot for page 32==
*(Rysunek 32: Diagram związków w zarządzaniu ryzykiem wg normy PN-I-13335-1 (pokrewnej z ISO 27001). Pokazuje relacje: Zagrożenie wykorzystuje Podatność, która naraża Aktywa. Zabezpieczenie redukuje Podatność.)*

### 3. Model warstwowy (ISO/OSI)
Bezpieczeństwo należy budować na każdej z 7 warstw modelu ISO/OSI:
1.  Fizyczna (np. zamknięte drzwi, kamery).
2.  Łącza danych.
3.  Sieciowa.
4.  Transportowa.
5.  Sesji.
6.  Prezentacji.
7.  Aplikacji (np. hasła, antywirusy).
Ograniczanie się tylko do warstwy aplikacji (co jest najczęstsze) jest błędem.

==Screenshot for page 33==
*(Rysunek 33: Tabela przedstawiająca usługi bezpieczeństwa (np. uwierzytelnianie, kontrola dostępu, poufność) w odniesieniu do warstw modelu ISO/OSI (kolumny 1-7).)*

### 4. Co robić w przypadku kradzieży urządzenia? (Smartfon)
Wykładowca na koniec porusza problem utraty "cyfrowej tożsamości" (smartfona).
*   **Apple:** Usługa "Find My" pozwala trwale zablokować urządzenie ("cegła").
*   **Android:** Google oferuje podobną funkcjonalność przez konto Google.
*   **Problem:** Aby zablokować telefon, często trzeba zalogować się na komputerze. Jeśli mamy włączoną weryfikację dwuetapową (2FA), a kod przychodzi na... skradziony telefon, wpadamy w pętlę.
*   **Rozwiązanie:** Smartwatch z kartą eSIM niezależną od telefonu może być ratunkiem (pozwala zadzwonić/zablokować konto bez telefonu). Warto przemyśleć scenariusze awaryjne (np. kody zapasowe wydrukowane i schowane w domu).

---

*Notatka obejmuje całość materiału z transkrypcji, uzupełnioną o niezbędny kontekst technologiczny i opisy załączonych slajdów, stanowiąc kompletne kompendium wiedzy z przeprowadzonego wykładu.*