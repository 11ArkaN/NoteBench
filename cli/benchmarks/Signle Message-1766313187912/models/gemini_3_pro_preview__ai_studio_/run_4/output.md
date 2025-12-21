# Gemini 3 Pro Preview (Ai Studio) - Run 4

Token count: 8697
Word count: 3163
Character count: 24144

---

Poniżej znajduje się niezwykle szczegółowa, rozbudowana notatka z wykładu, opracowana w taki sposób, aby każdy poruszany temat był w pełni zrozumiały dla osoby nieposiadającej wcześniejszej wiedzy technicznej. Treść opiera się na transkrypcji, ale została uzupełniona o niezbędne definicje i kontekst (zgodnie z instrukcją), tworząc spójny materiał edukacyjny.

---

# Kompleksowa notatka z wykładu: Big Data, Cyberbezpieczeństwo i Inżynieria Społeczna

## Wstęp: Rola danych we współczesnym świecie

Współczesny świat technologii opiera się na danych. Nie chodzi tu tylko o ich gromadzenie, ale przede wszystkim o ich przetwarzanie i wykorzystywanie do optymalizacji procesów oraz przewidywania zachowań.

### Optymalizacja serwisów i User Experience (UX)
Podstawowym zastosowaniem dużych zbiorów danych (Big Data) jest optymalizacja działania serwisów internetowych. Analizując logi i zachowania użytkowników, administratorzy i analitycy mogą sprawdzić:
*   **Szybkość ładowania się strony:** Jak długo użytkownik musi czekać na wyświetlenie treści.
*   **Responsywność:** Jak szybko system reaguje na interakcję (np. kliknięcie przycisku).
*   **Dostępność informacji:** Jak szybko użytkownik dociera do szukanej przez siebie treści.

Celem jest skrócenie czasu oczekiwania i ułatwienie nawigacji, co przekłada się na zadowolenie użytkownika i jego pozostanie w serwisie.

### Sprzężenie zwrotne (Feedback) i projektowanie produktów
Kolejnym poziomem wykorzystania danych jest analiza sprzężenia zwrotnego z mediów społecznościowych, wyszukiwarek i innych miejsc gromadzenia danych. Jest to kluczowe narzędzie marketingowe i produkcyjne.

**Przykład – Pozycjonowanie nieistniejącego produktu:**
Firmy mogą stworzyć kampanię reklamową produktu, który fizycznie jeszcze nie istnieje.
1.  Wypuszcza się reklamę do sieci.
2.  Monitoruje się reakcje użytkowników (kliknięcia, komentarze, udostępnienia, wyszukiwania).
3.  Na podstawie zebranych danych ("feedbacku") określa się:
    *   Skalę przyszłej produkcji (popyt).
    *   Obszar geograficzny największego zainteresowania.
    *   Akceptowalną cenę dla danego regionu.

To pozwala zminimalizować ryzyko biznesowe. Zamiast produkować "w ciemno", produkuje się pod zmierzony popyt.

### Struktury sieci społecznościowych
Aby zrozumieć, jak rozchodzą się informacje (i feedback), warto spojrzeć na strukturę sieci społecznościowych, takich jak Twitter (obecnie X). Możemy wyróżnić różne typy relacji i przepływu informacji.

==Screenshot for page 1==
*Rysunek 1: Struktura sieci typu "Support Network" (Sieć wsparcia) lub "Hub and Spoke".*
Na powyższym obrazku widzimy strukturę scentralizowaną wokół głównego konta (np. @DellCares).
*   **Hub (Centrum):** Główne konto firmowe, które łączy się z wieloma użytkownikami.
*   **Spokes (Szprychy):** Użytkownicy, którzy otrzymują odpowiedź od centrum, ale zazwyczaj nie łączą się między sobą.
*   **Wnioski:** Taka struktura jest typowa dla obsługi klienta. Firma "rozmawia" z wieloma osobami indywidualnie.

==Screenshot for page 2==
*Rysunek 2: Struktura sieci typu "Broadcast Network" (Sieć rozgłoszeniowa).*
Tutaj widzimy inny model przepływu informacji.
*   **Broadcast Networks:** Konto centralne (nadawca) jest otoczone przez "publiczność", która podaje dalej (retweetuje) treści, ale rzadko wchodzi w interakcje między sobą.
*   **Dense Groups (Gęste grupy):** Widoczne po prawej stronie mniejsze skupiska, gdzie użytkownicy rozmawiają nie tylko z centrum, ale i ze sobą nawzajem, dyskutując o temacie.
*   **Isolates (Izolowani):** Użytkownicy, do których dotarł przekaz, ale którzy nie są stałymi uczestnikami dyskusji.

Analiza takich grafów pozwala firmom zrozumieć, czy ich przekaz dociera tylko do odbiorców, czy wywołuje dyskusję (zaangażowanie).

### Cykl życia oprogramowania i błędy
Dane zwrotne są również krytyczne dla utrzymania oprogramowania.
*   **Niemożliwość pełnego przetestowania:** Gdyby chcieć przetestować oprogramowanie w 100% przed wypuszczeniem, nigdy by ono nie trafiło na rynek (zajęłoby to zbyt wiele czasu).
*   **Wypuszczenie produktu:** Oprogramowanie trafia do klienta przetestowane "na pewnym poziomie".
*   **Wykrywanie błędów w praniu:** Podatności (luki bezpieczeństwa) i błędy ujawniają się w trakcie użytkowania przez tysiące osób w różnych środowiskach.
*   **Telemetria:** Systemy automatycznie wysyłają raporty o błędach (np. zawieszenie się aplikacji, degradacja wydajności). Pozwala to producentowi szybko zareagować, zanim błąd stanie się krytyczny dla wizerunku lub bezpieczeństwa.

### Wyszukiwanie obrazem
Technologia poszła tak daleko, że nie musimy szukać po słowach kluczowych. Wyszukiwarki takie jak **Yandex** czy **Google** oferują wyszukiwanie obrazem.
*   Algorytm analizuje obiekty na zdjęciu.
*   Porównuje je z zaindeksowaną bazą miliardów obrazów w sieci.
*   Grupuje wyniki wizualnie podobne.
To potężne narzędzie inwigilacji i OSINT (Biały wywiad), pozwalające np. znaleźć wszystkie zdjęcia danej osoby w Internecie na podstawie jednej fotografii.

==Screenshot for page 3==
*Rysunek 3: Wizualizacja algorytmu przeszukiwania zdjęć wg cech (DARPA).*
Na slajdzie widzimy panel demonstracyjny (prawdopodobnie projekt DARPA - amerykańskiej agencji zaawansowanych projektów badawczych w obszarze obronności), który grupuje obrazy według bardzo specyficznych cech wizualnych, co pokazuje zaawansowanie technologii rozpoznawania obrazu.

---

## Ewolucja systemów podatkowych i nadzoru (Big Data w administracji)

Gromadzenie danych nie jest domeną tylko prywatnych korporacji. Państwa wykorzystują Big Data do uszczelniania systemów podatkowych.

==Screenshot for page 4==
*Rysunek 4: Jednolity Plik Kontrolny (JPK) i jego struktury.*

### JPK (Jednolity Plik Kontrolny)
W Polsce wprowadzono JPK, aby zautomatyzować kontrolę podatkową. Przedsiębiorcy mają obowiązek przesyłać dane w ustandaryzowanym formacie XML.
*   **JPK_VAT:** Rejestry zakupu i sprzedaży VAT.
*   **JPK_KR:** Księgi rachunkowe.
*   **JPK_WB:** Wyciągi bankowe.
*   **JPK_FA:** Faktury.
*   **JPK_MAG:** Magazyn.

**Problem JPK:** Był wysyłany okresowo (np. raz na miesiąc). To oznaczało, że urzędnik widział nieprawidłowości dopiero po czasie, co utrudniało reakcję "na żywo".

### KSeF (Krajowy System e-Faktur)
Odpowiedzią na opóźnienia JPK jest system KSeF (wdrażany sukcesywnie, planowany jako obowiązkowy).
*   **Czas rzeczywisty:** W momencie wystawienia faktury i kliknięcia "wyślij", trafia ona od razu na serwery Ministerstwa Finansów.
*   **Pełna widoczność:** Ministerstwo widzi przepływ towarów i usług w czasie rzeczywistym. Może automatycznie wykryć "karuzele VAT-owskie" (oszustwa polegające na fikcyjnym obrocie towarem) poprzez zestawienie transakcji między podmiotami.

---

## Przyszłość: Wartość danych osobowych i profilowanie cenowe

Dane to nowa waluta. Klienci często nieświadomie płacą swoimi danymi za usługi, a w przyszłości mogą płacić nimi dosłownie za towary.

==Screenshot for page 5==
*Rysunek 5: Schemat hipotetycznej różnicy cen dla Klienta A i Klienta B.*

### Scenariusz "Czekolada"
Wyobraźmy sobie sytuację w sklepie (stacjonarnym lub online):
*   **Klient A:** Zgadza się na profilowanie, udostępnia historię zakupów, lokalizację, preferencje. Cena czekolady: **6 zł**.
*   **Klient B:** Dba o prywatność, nie udostępnia danych. Cena tej samej czekolady: **10 zł**.

Różnica (4 zł) to cena, jaką sklep płaci za dane Klienta A. W rzeczywistości sklep daje zniżkę, bo dane te pozwolą mu zarobić więcej w przyszłości (poprzez celowaną reklamę).

### Aspekt podatkowy (Przyszłość)
Tu pojawia się ciekawa koncepcja prawno-podatkowa:
*   Jeśli Klient A "sprzedał" swoje dane (uzyskując zniżkę 4 zł), to czy nie uzyskał przychodu?
*   Przychód podlega opodatkowaniu (PIT).
*   Ministerstwo Finansów, mając wgląd w paragony (e-paragon) i systemy lojalnościowe, mogłoby teoretycznie uznać, że obywatele wykonują "pracę" (sprzedaż danych) i powinni odprowadzać od tego podatek.
Na ten moment to futurologia, ale technicznie systemy są na to gotowe.

==Screenshot for page 6==
*Rysunek 6: E-paragon i terminal płatniczy.*

### E-paragon
Wprowadzenie e-paragonów (paragonów elektronicznych zamiast papierowych) to nie tylko ekologia ("nie blaknie", "nie zgubi się"). To potężne źródło danych dla:
1.  **Banków:** Widzą nie tylko kwotę (jak przy płatności kartą), ale i co dokładnie kupiliśmy.
2.  **Marketów:** Pełna historia koszyka zakupowego.
3.  **Big Tech:** Firmy takie jak Google czy Facebook chętnie odkupią te dane do profilowania reklam.

Dla banków i marketów dane te są bezcenne ("złoto XXI wieku"), ponieważ pozwalają na stworzenie idealnego profilu psychologicznego i konsumenckiego klienta.

---

## Mechanizmy śledzenia w Internecie (Tracking)

Internet ewoluował od prostego przesyłania tekstu (protokół Gopher, FTP), przez statyczne strony WWW, aż po skomplikowane platformy usługowe. Dziś użytkownik nie jest tylko odbiorcą treści – jest **towarem**.

==Screenshot for page 7==
*Rysunek 7: Mapa serwisu internetowego (Strona główna, Sklep, Blog, Konto).*
Współczesne strony to rozbudowane kombajny. Sklep internetowy to osobna platforma zintegrowana ze stroną wizytówką. Każde kliknięcie w obrębie tej struktury jest rejestrowane.

### Real-Time Bidding (RTB) – Aukcja w 200 milisekund
Kiedy wchodzisz na stronę internetową, w ułamku sekundy (ok. 200 ms) odbywa się skomplikowana aukcja o Twoją uwagę.

==Screenshot for page 8==
*Rysunek 8: Profilowanie klienta (Look-alike).*
*   **Look-alike:** Reklamodawcy szukają klientów podobnych do tych, których już mają. Agencje mediowe tworzą profile.

==Screenshot for page 9==
*Rysunek 9: Platforma Podaży (SSP).*
*   **Wydawca (Strona WWW):** Posiada powierzchnię reklamową (miejsce na baner).
*   **SSP (Supply-Side Platform):** System, który wystawia tę powierzchnię na "giełdę".

==Screenshot for page 10==
*Rysunek 10: Licytacja (RTB).*
W zapytaniu wysyłanym na giełdę zawarte są Twoje dane:
*   Identyfikator użytkownika (ciasteczko).
*   Płeć, rok urodzenia (jeśli znane).
*   Adres IP i lokalizacja.
*   Zainteresowania (na podstawie historii przeglądania).
*   Fraza wyszukiwania, która doprowadziła Cię na stronę.

==Screenshot for page 11==
*Rysunek 11: Ekosystem RTB (DSP, SSP, DMP).*
*   **DSP (Demand-Side Platform):** Platforma po stronie reklamodawcy. Tu firmy zgłaszają: "Chcę wyświetlić reklamę mężczyznom w wieku 20-30 lat z Warszawy, interesującym się sportem".
*   **DMP (Data Management Platform):** Brokerzy danych. Gromadzą i porządkują ogromne zbiory informacji o użytkownikach z różnych źródeł.

**Przebieg aukcji:**
1.  Wchodzisz na stronę. SSP wysyła informację: "Mam użytkownika X o profilu Y".
2.  DSP różnych firm licytują: "Dam 0.005$ za wyświetlenie reklamy", inny daje "0.006$".
3.  Wygrywa najwyższa oferta.
4.  Reklama zwycięzcy ładuje się na Twoim ekranie.
Wszystko to dzieje się szybciej niż mrugnięcie okiem.

==Screenshot for page 12==
*Rysunek 12: Synchronizacja ciasteczek (Cookie Syncing).*
Aby ten system działał, różne firmy muszą wiedzieć, że "Użytkownik 123" w bazie brokera to ta sama osoba co "Użytkownik ABC" w bazie reklamodawcy.
*   **Cookie Syncing:** Proces wymiany identyfikatorów między różnymi domenami. Dzięki temu, po wygranej licytacji, platforma DSP wie, kogo "kupiła" i może go rozpoznawać w przyszłych aukcjach na innych stronach.
*   **Porada:** Warto czyścić ciasteczka i zamykać nieużywane karty przeglądarki, aby przerywać ciągłość tego śledzenia.

### Ciasteczka (Cookies) – Aspekt techniczny

==Screenshot for page 13==
*Rysunek 13: Dokument RFC 2965 (Standard HTTP Cookies).*
Ciasteczka to małe pliki tekstowe zapisywane przez przeglądarkę. Są niezbędne do logowania, ale służą też do śledzenia. Ich działanie jest ściśle opisane w standardach internetowych (RFC).

==Screenshot for page 14==
*Rysunek 14: Dokument RFC dotyczący DNS Cookies.*
Mało kto wie, że śledzenie może odbywać się nie tylko przez przeglądarkę (HTTP), ale też przez system nazw domen (DNS).

==Screenshot for page 15==
*Rysunek 15: Analiza pakietów w programie Wireshark (DNS Cookies).*
Slajd pokazuje zrzut ekranu z programu **Wireshark** (narzędzie do analizy ruchu sieciowego). Widać tam pakiety DNS, które zawierają "cookie".
*   Gdy wpisujesz adres strony (np. onet.pl), Twój komputer pyta serwer DNS o adres IP.
*   W tym zapytaniu i odpowiedzi może być "doklejony" identyfikator (ciasteczko).
*   Dzięki temu operator DNS może śledzić Twoją historię odwiedzin, nawet jeśli czyścisz ciasteczka w przeglądarce.

### Tracking Pixel (Piksel śledzący)

==Screenshot for page 16==
*Rysunek 16: Kod źródłowy strony z ukrytym pikselem (1x1 gif).*
Inną metodą weryfikacji użytkownika jest tzw. **Tracking Pixel**.
*   Jest to obrazek typu GIF o rozmiarze 1x1 piksel (praktycznie niewidoczny dla oka).
*   Jest osadzony w kodzie strony lub w e-mailu.
*   Gdy przeglądarka/program pocztowy próbuje wyświetlić ten obrazek, musi połączyć się z serwerem, na którym obrazek się znajduje.
*   **Co to daje?** Właściciel serwera otrzymuje:
    *   Twój adres IP.
    *   Informację, że otworzyłeś stronę/maila.
    *   Czas otwarcia.
    *   Typ przeglądarki/urządzenia (User-Agent).

Na slajdzie przykład piksela z serwisu *niebezpiecznik.pl* (paradoksalnie serwisu o bezpieczeństwie), co pokazuje, że telemetria jest wszechobecna.

### Firmy śledzące (Brokerzy danych)

==Screenshot for page 17==
*Rysunek 17: Lista firm śledzących (Tracking companies).*
Istnieją setki firm, których jedynym celem jest śledzenie użytkowników w sieci (np. Criteo, DoubleClick, AdRoll). Większość użytkowników nigdy o nich nie słyszała, a one wiedzą o nas wszystko.

---

## Wywiad gospodarczy i etyka zbierania danych

Możliwość śledzenia pracowników firm (np. po adresach IP firmowych sieci) pozwala na **wywiad gospodarczy**.
*   Jeśli pracownicy firmy X nagle zaczynają masowo szukać informacji o konkretnej technologii lub prawie w danym kraju, konkurencja może wywnioskować, nad czym firma X pracuje lub gdzie planuje ekspansję.
*   Jest to tańsze i bezpieczniejsze niż klasyczne szpiegostwo (wysyłanie agenta). Wystarczy kupić dane od brokera.

### Śledzenie na stronach publicznych (Rządowych)

==Screenshot for page 18==
*Rysunek 18: Tabela pokazująca trackery na stronach rządowych w UE.*
W 2019 roku powstał raport pokazujący, że strony finansowane z pieniędzy publicznych (rządowe, służby zdrowia) również posiadają trackery komercyjnych firm (Google, Facebook itp.).
*   Tematy stron: HIV, ciąża, choroby psychiczne, alkoholizm, rak.
*   **Problem:** Użytkownik szukający pomocy w sprawie alkoholizmu na stronie rządowej jest profilowany przez firmy reklamowe jako "alkoholik". Potem może otrzymywać reklamy alkoholu (jeśli algorytm uzna to za skuteczne) lub mieć wyższe stawki ubezpieczenia (jeśli ubezpieczyciel kupi dane).
*   Jest to poważne naruszenie prywatności obywateli za ich własne pieniądze.

---

## Inżynieria społeczna (Socjotechnika)

Cyberbezpieczeństwo to nie tylko technologia. Najsłabszym ogniwem jest zawsze człowiek. Inżynieria społeczna to sztuka manipulacji ludźmi w celu uzyskania informacji lub dostępu.

### Case Study: Lex Superior (Copyright Trolling)

==Screenshot for page 19==
*Rysunek 19: Wezwanie do zapłaty od Lex Superior.*
Przykład ataku socjotechnicznego w formie papierowej (obecnie częściej mailowej/telefonicznej).
*   Firma wysyła pismo wyglądające na urzędowe.
*   **Elementy manipulacji:**
    *   Groźna nazwa: "Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR" (brzmi poważnie, choć to zwykła spółka z o.o.).
    *   Kod kreskowy, sygnatury akt, paragrafy.
    *   **Presja czasu:** "Wzywamy do zapłaty w terminie 7 dni".
    *   Kwota: 750 PLN (dużo, ale mniej niż potencjalna kara sądowa, co skłania do zapłaty "dla świętego spokoju").

==Screenshot for page 20==
*Rysunek 20: Uzasadnienie wezwania (Lex Superior).*
*   Firma twierdzi, że udostępniałeś filmy pornograficzne w sieci BitTorrent.
*   BitTorrent działa dwukierunkowo: pobierając, jednocześnie udostępniasz. Udostępnianie jest karalne.
*   **Mechanizm:** Firma sama udostępniła plik, zebrała adresy IP pobierających, zgłosiła sprawę na policję tylko po to, by uzyskać dane osobowe właścicieli łączy, a potem wysłać im wezwania do zapłaty. Policja stała się tu narzędziem w rękach prywatnej firmy.

### Reguły wpływu społecznego (wg Roberta Cialdiniego)

Socjotechnicy wykorzystują wrodzone mechanizmy psychologiczne człowieka.

==Screenshot for page 21==
*Rysunek 21: Lista reguł Cialdiniego.*

1.  **Reguła Wzajemności:** Jeśli ktoś zrobi dla nas coś miłego (da prezent, darmową próbkę), czujemy przymus odwdzięczenia się. (Dlatego darmowe poczęstunki w sklepach są tak skuteczne).
2.  **Reguła Konsekwencji:** Jeśli zaangażujemy się w jakieś działanie (np. powiemy "tak" na małą prośbę), będziemy chcieli być konsekwentni i zgodzimy się na większą prośbę. "Impuls aktywujący" jest tu kluczowy.
3.  **Reguła Dowodu Społecznego:** Robimy to, co inni, bo to daje poczucie bezpieczeństwa. "Skoro wszyscy uciekają, ja też uciekam" (ewolucyjna pozostałość z sawanny).
4.  **Reguła Sympatii:** Chętniej spełniamy prośby osób, które lubimy lub które są do nas podobne (atrakcyjni aktorzy w reklamach).
5.  **Reguła Autorytetu:** Ulegamy osobom w mundurach, z tytułami naukowymi lub wyglądającymi na ekspertów ("Gadające głowy" w TV).
    *   *Obrona:* Zadawanie pytań. Pytania zmuszają do partnerstwa w rozmowie i burzą aurę nieomylności autorytetu.
6.  **Reguła Niedostępności:** Rzeczy rzadkie wydają się bardziej wartościowe (Limitowane edycje, "ostatnie sztuki").
7.  **Reguła Wartości (Maksymalizacji zysku):** Walczymy o to, co wydaje się cenne, nawet jeśli obiektywnie nie jest.

### Komunikacja Niewerbalna i AI

==Screenshot for page 22==
*Rysunek 22: Komunikacja werbalna vs niewerbalna.*
Komunikacja to nie tylko słowa (werbalna). To gesty, mimika, ton głosu (niewerbalna).

==Screenshot for page 23==
*Rysunek 23: Analiza emocji przez systemy AI.*
Systemy AI potrafią analizować naszą komunikację niewerbalną przez kamerki internetowe i mikrofony.
*   Rozpoznają: złość, radość, smutek, stres.
*   **Przykład:** Systemy Facebooka czy asystenci głosowi w samochodach mogą wykryć agresję lub depresję w głosie użytkownika i zareagować (np. przekierować do linii pomocy - co jest formą profilowania psychicznego).

---

## Podatności i Zarządzanie Bezpieczeństwem

### Klasyfikacja zagrożeń

==Screenshot for page 24==
*Rysunek 24: Tabela klasyfikacji podatności (Wirusy, Robaki, Phishing, DDoS).*
Podatności nie dotyczą tylko technologii (sprzętu i softu), ale także procedur i ludzi.

### Typy pracowników (Profilowanie wewnętrzne)

==Screenshot for page 25==
*Rysunek 25: Typy osobowości pracowników pod kątem bezpieczeństwa.*
Firmy typu Mediarecovery profilują pracowników, by wiedzieć, kto stanowi zagrożenie:
*   **Aktualizator:** Ciągle wszystko aktualizuje (może być dobre, ale może też zainstalować niesprawdzony soft).
*   **Antysystemowy anarchista:** Niebezpieczny, może celowo szkodzić, zna się na hakingu.
*   **Klikacz/Maniakalny powielacz:** Kopiuje wszystko jak leci, klika w każdy link.
*   **Wesołek:** Wysyła śmieszne kotki mailem (często z wirusami).

### Case Studies - Wpadki banków

Nawet duże instytucje popełniają szkolne błędy.

**1. Idea Bank (Błąd ludzki/UX):**
Pracownik wysłał maila do klientów, wpisując adresy w pole "Do" lub "DW" (Do Wiadomości) zamiast "UDW" (Ukryte Do Wiadomości).
*   **Skutek:** Każdy klient widział adresy mailowe wszystkich innych klientów. Gigantyczny wyciek danych.

**2. BZ WBK (Phishing i błędy systemowe):**

==Screenshot for page 26==
*Rysunek 26: Fałszywy mail od BZ WBK (Phishing).*
Atakujący wysłali maile podszywające się pod bank z informacją o blokadzie konta. Link prowadził do fałszywej strony.
*   Strona wyłudzała login, hasło i dane karty kredytowej (w tym kod CVV).

==Screenshot for page 27==
*Rysunek 27: Oświadczenie BZ WBK o zmianie autoryzacji.*
Jeszcze gorsza była sytuacja wewnętrzna banku. W systemie transakcyjnym (Przelew24) domyślnie wyłączono konieczność potwierdzania SMS-em transakcji do 10 000 zł.
*   **Przyczyna:** Prawdopodobnie błąd programisty/wdrożeniowca, który przy migracji bazy danych źle ustawił flagę (domyślnie na "nie" zamiast na "tak").
*   **Efekt:** Klienci byli narażeni na kradzież pieniędzy bez wiedzy, bo nie przychodził SMS z kodem.

**3. mBank (Tracker w strefie bezpiecznej):**

==Screenshot for page 28==
*Rysunek 28: Skrypt śledzący w mBanku.*
W kodzie strony po zalogowaniu do konta bankowego (strefa, która powinna być twierdzą) wykryto skrypt zewnętrznej firmy (Gemius).

==Screenshot for page 29==
*Rysunek 29: Odpowiedź mBanku.*
Bank tłumaczył, że dane są anonimowe. Jednak z punktu widzenia bezpieczeństwa, **żaden** kod z zewnętrznego serwera nie powinien być ładowany wewnątrz sesji bankowej. Daje to teoretyczną możliwość podejrzenia stanu konta czy operacji przez firmę trzecią.

**4. KNF (Komisja Nadzoru Finansowego) - Infekcja:**

==Screenshot for page 30==
*Rysunek 30: Złośliwy kod na stronie KNF.*
Strona regulatora rynku finansowego została zainfekowana.
*   Pracownicy banków wchodzili na stronę KNF, by pobierać oficjalne wytyczne.
*   Złośliwy skrypt przekierowywał ich połączenia przez serwery zagraniczne (np. w Chinach), infekując komputery wewnątrz sieci bankowych. To przykład ataku typu **Watering Hole** (Zatrruwanie wodopoju) – atakuje się miejsce, któremu ofiary ufają.

### Bezpieczeństwo fizyczne i nasłuch

==Screenshot for page 31==
*Rysunek 31: Schemat emisji ujawniającej (TEMPEST) i podsłuchu.*
Informacje można kraść nie tylko przez sieć. Każde urządzenie elektroniczne (komputer, kabel) emituje fale elektromagnetyczne ("emisja ujawniająca"). Odpowiednim sprzętem można z odległości odczytać obraz z monitora lub naciskane klawisze. Ważne jest też fizyczne bezpieczeństwo linii komunikacyjnych.

### Zarządzanie Ryzykiem (Norma ISO 27001)

==Screenshot for page 32==
*Rysunek 32: Diagram związków w zarządzaniu ryzykiem.*
Bezpieczeństwo opiera się na analizie ryzyka.
*   **Aktywo (Wartość):** To, co chronimy (np. baza danych klientów). Ma wartość dla nas, ale i dla złodzieja.
*   **Zagrożenie:** Coś, co może zaszkodzić (np. haker, pożar).
*   **Podatność:** Luka w zabezpieczeniach (np. brak aktualizacji, naiwny pracownik).
*   **Ryzyko:** Prawdopodobieństwo, że zagrożenie wykorzysta podatność i spowoduje stratę.
*   **Zabezpieczenie:** Mechanizm redukujący ryzyko.

Celem jest dobranie takich zabezpieczeń, by koszt ataku przewyższał wartość zdobytych informacji. Wtedy atak przestaje się opłacać.

### Warstwowy model bezpieczeństwa (ISO/OSI)

==Screenshot for page 33==
*Rysunek 33: Usługi bezpieczeństwa w modelu ISO/OSI.*
Model ISO/OSI dzieli komunikację sieciową na 7 warstw (od fizycznej po aplikację).
*   Bezpieczeństwo musi być wdrażane na **każdej** warstwie.
*   Przykład: Szyfrowanie danych w aplikacji (warstwa 7) nie pomoże, jeśli ktoś przetnie kabel (warstwa 1) i nie mamy zapasowego łącza, albo jeśli ktoś włamie się do routera (warstwa 3).
*   Podejście "Defense in Depth" (Obrona w głąb) zakłada wielopoziomowe zabezpieczenia.

## Zakończenie: Procedury awaryjne (Zgubiony telefon)

Na koniec warto wspomnieć o procedurach osobistych. Co zrobić, gdy zgubimy smartfon, na którym mamy "całe życie" (bank, tożsamość)?
*   Większość ludzi myśli o zablokowaniu przez "Find My iPhone" lub konto Google.
*   **Problem:** Aby to zrobić, trzeba się zalogować na innym urządzeniu. Często wymaga to autoryzacji dwuskładnikowej (SMS/kod), która przychodzi... na skradziony telefon.
*   **Wnioski:** Należy mieć przygotowane alternatywne metody odzyskiwania dostępu (np. kody zapasowe wydrukowane i schowane w domu, zaufany numer telefonu bliskiej osoby). Warto też rozważyć blokadę karty SIM u operatora w pierwszej kolejności.