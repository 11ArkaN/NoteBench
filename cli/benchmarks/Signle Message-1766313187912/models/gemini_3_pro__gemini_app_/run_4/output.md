# Gemini 3 Pro (Gemini App) - Run 4

Token count: 8114
Word count: 2895
Character count: 21939

---

Poniżej znajduje się bardzo szczegółowa i rozbudowana notatka z wykładu, opracowana na podstawie dostarczonej transkrypcji. Notatka została stworzona z myślą o osobie, która nie posiada żadnej wcześniejszej wiedzy technicznej z zakresu Big Data, cyberbezpieczeństwa czy socjotechniki. Wszystkie zagadnienia są wyjaśnione od podstaw, a treść wykładu została poszerzona o niezbędny kontekst definicyjny, aby zapewnić pełne zrozumienie tematu.

---

# NOTATKA Z WYKŁADU: DANE, PRYWATNOŚĆ I CYBERBEZPIECZEŃSTWO W CYFROWYM ŚWIECIE

## CZĘŚĆ I: BIG DATA I GROMADZENIE DANYCH

### 1. Czym jest Big Data i po co zbieramy dane?

Współczesny świat cyfrowy opiera się na danych. Pojęcie **Big Data** (duże zbiory danych) odnosi się do gromadzenia, przetwarzania i analizowania ogromnych ilości informacji, których nie dałoby się przetworzyć tradycyjnymi metodami. Dane te są „paliwem” dla nowoczesnych usług internetowych.

Głównym celem zbierania danych nie jest tylko „szpiegowanie” dla samej wiedzy, ale optymalizacja usług.

* **Optymalizacja responsywności:** Dzięki analizie danych serwisy wiedzą, jak szybko użytkownik otrzymuje informacje i mogą przyspieszyć działanie stron oraz aplikacji.
* **Analiza zachowań (Sprzężenie zwrotne):** Obserwacja interakcji użytkowników z mediami społecznościowymi, wyszukiwarkami i innymi miejscami w sieci pozwala na zrozumienie potrzeb rynku.

### 2. Pozycjonowanie produktów, które nie istnieją

Jednym z najbardziej innowacyjnych (i nieco kontrowersyjnych) zastosowań Big Data jest testowanie rynku dla produktów, które fizycznie jeszcze nie powstały.

**Jak to działa?**

1. Firma tworzy koncepcję produktu (np. nowego gadżetu elektronicznego).
2. Mimo że produkt nie istnieje, firma uruchamia profesjonalną kampanię reklamową w Internecie.
3. Następuje faza **zbierania feedbacku (informacji zwrotnej)**:
* Ile osób kliknęło w reklamę?
* Kto w nią klikał (wiek, płeć, lokalizacja)?
* Jaka była reakcja w mediach społecznościowych?



**Korzyści:**
Na podstawie tych danych, zanim fabryka w ogóle ruszy, producent może:

* Określić **skalę produkcji** (czy wyprodukować 1000 sztuk, czy milion).
* Ustalić **cenę** produktu, często różnicując ją w zależności od obszaru geograficznego (w bogatszych regionach cena może być wyższa).

*Powyższy obrazuje analizę sieci społecznościowych (na przykładzie Dell), gdzie widać, jak użytkownicy skupiają się wokół węzłów komunikacyjnych (hubów). Tego typu analizy służą właśnie badaniu sentymentu i odbioru marki.*

### 3. Cykl życia oprogramowania i rola użytkownika jako testera

Kiedy produkt (szczególnie oprogramowanie) już powstanie, dane zbierane od użytkowników służą do nadzorowania jego „czasu życia”.

**Problem testowania:**
Niemożliwe jest przetestowanie oprogramowania w 100% przed jego wypuszczeniem. Gdyby firmy próbowały to zrobić, produkt nigdy nie trafiłby na rynek, bo testy trwałyby w nieskończoność. Dlatego oprogramowanie trafia do klienta przetestowane tylko na pewnym, akceptowalnym poziomie.

**Rzeczywistość:**
To my – klienci – jesteśmy ostatecznymi testerami. Błędy (bugi) oraz podatności (luki w bezpieczeństwie) ujawniają się dopiero w trakcie użytkowania w realnym świecie. Dzięki telemetrii (automatycznemu przesyłaniu danych o błędach), producenci otrzymują informacje o:

* Błędach krytycznych (np. zawieszenie się urządzenia).
* Degradacji podzespołów (np. bateria zużywa się szybciej niż powinna).
To pozwala im reagować i wypuszczać aktualizacje (patche).

### 4. Wyszukiwanie obrazem (Visual Search)

Technologia poszła tak daleko, że dane nie muszą być tekstem. Wyszukiwarki takie jak **Yandex** czy **Google** potrafią analizować zawartość zdjęć.

**Mechanizm:**
Algorytmy rozpoznają obiekty na zdjęciu, indeksują je (katalogują) i pozwalają grupować. Możemy wrzucić do sieci zdjęcie buta, a wyszukiwarka znajdzie nam sklep, w którym można go kupić, lub zdjęcia podobnych butów. To kolejny przykład wykorzystania ogromnych zbiorów danych (obrazów), które sami dostarczyliśmy do sieci.

*Ilustracja algorytmów przeszukiwania i dopasowywania cech wizualnych na zdjęciach.*

---

## CZĘŚĆ II: EWOLUCJA SYSTEMÓW PODATKOWYCH I KONTROLI (PRZYKŁAD POLSKI)

### 1. Od papieru do czasu rzeczywistego

Rozwój technologii Big Data wymusił zmiany w prawie, w tym w ordynacji podatkowej. Państwo chce mieć wgląd w transakcje, aby uszczelnić system podatkowy (zapobiegać oszustwom VAT).

**Historia zmian:**

1. **Jednolity Plik Kontrolny (JPK):** Wprowadzono obowiązek przesyłania danych podatkowych w ustandaryzowanym formacie elektronicznym (XML).
* Obejmuje on: księgi rachunkowe, wyciągi bankowe, magazyny, ewidencje VAT.
* *Mankament:* JPK był wysyłany raz w miesiącu (np. do 25. dnia następnego miesiąca). Ministerstwo widziało problemy z dużym opóźnieniem.



*Wykaz struktur JPK: JPK_VAT, JPK_FA (faktury), JPK_MAG (magazyn) itd.*

2. **Krajowy System e-Faktur (KSeF):** To system, który dąży do działania w **czasie rzeczywistym**. W momencie wystawienia faktury („kliknięcia”), informacja o niej trafia natychmiast do Ministerstwa Finansów.
* Pozwala to na natychmiastowe zestawienie powiązań (kto sprzedał, kto kupił, czy towar faktycznie istnieje).



### 2. Wizja przyszłości: „Jutro może zaskoczyć” (Przykład z czekoladą)

Już kilka lat temu można było przewidzieć integrację danych zakupowych z systemami podatkowymi. Rozważmy teoretyczny scenariusz (hipotezę z wykładu sprzed 6 lat), który powoli staje się rzeczywistością:

**Scenariusz:**

* **Klient A** i **Klient B** kupują tę samą czekoladę.
* Czekolada standardowo kosztuje **10 zł**.
* **Klient A** płaci **6 zł** (dostaje rabat 4 zł), ponieważ np. posiada aplikację lojalnościową sklepu i udostępnia swoje dane.
* **Klient B** płaci pełną cenę **10 zł**, bo chroni swoją prywatność.

**Konsekwencje podatkowe (Przyszłość):**
W systemie, w którym Ministerstwo Finansów widzi każdy paragon (e-paragon) i łączy go z tożsamością klienta, urzędnik może dojść do wniosku:

> „Klient A uzyskał korzyść majątkową w wysokości 4 zł. Nie dostał jej za darmo – **sprzedał swoje dane** (wykonał „pracę” polegającą na udostępnieniu informacji o sobie). Skoro uzyskał przychód (lub korzyść majątkową), powinien od tego zapłacić podatek dochodowy.”

*Wizualizacja hipotetycznej korekty zeznania podatkowego (PIT), gdzie „zniżka” za udostępnienie danych jest traktowana jako przychód.*

Choć brzmi to abstrakcyjnie, technologia już na to pozwala. Dane o naszych zakupach są bezcenne dla banków i marketerów, a e-paragon ułatwia ich agregację.

---

## CZĘŚĆ III: EKONOMIA INTERNETU – JESTEŚMY TOWAREM

### 1. Ewolucja Internetu

* **Faza 1 (Tekst):** Początki Internetu to proste protokoły tekstowe, jak **Gopher**. Służyły głównie do pobierania plików.
* **Faza 2 (WWW):** Pojawienie się stron internetowych (World Wide Web). Internet stał się graficzny i interaktywny.
* **Faza 3 (Platformy):** Strony ewoluowały w potężne platformy sprzedażowe i społecznościowe, które są osobnymi bytami gospodarczymi.

### 2. Real-Time Bidding (RTB) – Aukcja o Twoją uwagę

Wchodząc na stronę internetową, nie jesteśmy tylko czytelnikiem. Jesteśmy towarem. W czasie krótszym niż mrugnięcie okiem (ok. **200 milisekund**) odbywa się o nas aukcja.

**Aktorzy tego spektaklu:**

1. **Użytkownik (Ty):** Wchodzisz na stronę.
2. **Wydawca (Strona):** Ma miejsce na reklamę (baner), które chce sprzedać.
3. **Broker danych / SSP (Supply-Side Platform):** Agreguje informacje o użytkowniku.
4. **Reklamodawcy / DSP (Demand-Side Platform):** Chcą wyświetlić reklamę konkretnemu typowi osoby (np. „mężczyzna, 30 lat, interesuje się motoryzacją”).

*Schemat procesu aukcji w czasie rzeczywistym: od wejścia użytkownika, przez giełdę reklam, aż do wyświetlenia zwycięskiej reklamy.*

**Przebieg aukcji (w 200 milisekund):**

1. Przeglądarka wysyła sygnał: „Użytkownik X wszedł na stronę”.
2. Systemy giełdowe (Ad Exchange) wysyłają zapytanie do reklamodawców: „Mamy użytkownika X (wiek, płeć, lokalizacja, zainteresowania). Kto chce mu coś pokazać?”.
3. Reklamodawcy licytują. Jeśli profil użytkownika idealnie pasuje do ich produktu (duże dopasowanie), są w stanie zapłacić więcej.
4. Wygrywa najwyższa oferta. Reklama jest wyświetlana.
5. Kwoty za pojedyncze wyświetlenie są minimalne (ułamki grosza, np. 0,005$), ale przy miliardach odsłon tworzy to gigantyczny rynek.

### 3. Ciasteczka (Cookies) i synchronizacja danych

Aby aukcja była skuteczna, system musi wiedzieć, kim jesteś. Do tego służą **ciasteczka (cookies)**.

* Są to małe pliki tekstowe zapisywane na Twoim urządzeniu.
* Pozwalają one na „śledzenie” użytkownika między różnymi stronami.
* **Cookie Syncing:** Po wygranej aukcji reklamowej, różne bazy danych (Brokera i Reklamodawcy) wymieniają się informacjami, aktualizując profil użytkownika („Kupił buty”, „Szukał wycieczki”).

**Ochrona:**
Warto czyścić ciasteczka i zamykać nieużywane karty w przeglądarce, aby przerywać ciągłość śledzenia.

*Diagram pokazujący, jak różne podmioty (SSP, DSP, DMP) synchronizują identyfikatory użytkownika (ID=123), aby zbudować jego pełny profil.*

### 4. Ciasteczka DNS (Mniej znany mechanizm)

Większość ludzi kojarzy ciasteczka z protokołem HTTP (stronami www). Jednak śledzenie odbywa się również na poziomie **DNS** (Domain Name System – „książka telefoniczna” internetu, która zamienia nazwy typu onet.pl na adresy IP).

* Kiedy wpisujesz nazwę strony, Twoje zapytanie trafia do serwera DNS.
* Serwery te również mogą osadzać znaczniki śledzące.
* Można to zaobserwować w analizatorach pakietów sieciowych, takich jak **Wireshark**.

*Zrzut ekranu z programu Wireshark pokazujący pakiet DNS zawierający sekwencję danych będącą ciasteczkiem DNS.*

---

## CZĘŚĆ IV: METODY ŚLEDZENIA I SZPIEGOSTWO GOSPODARCZE

### 1. Piksel śledzący (Tracking Pixel)

Jest to jedna z najbardziej podstępnych metod śledzenia.

* **Co to jest?** Obrazek typu GIF o rozmiarze **1x1 piksel**. Jest przezroczysty, więc niewidoczny dla ludzkiego oka.
* **Jak to działa?** Kiedy wchodzisz na stronę, przeglądarka musi pobrać ten obrazek z serwera zewnętrznego. To pobranie to sygnał dla serwera: „Użytkownik o IP takim i takim właśnie wyświetlił tę stronę”.
* Można umieścić piksele w różnych miejscach strony, aby tworzyć „mapy ciepła” – wiedzieć, jak głęboko użytkownik przewinął artykuł.

*Informacje o pliku GIF: rozmiar 44 bajty, 1x1 piksel. Przykład pochodzi z serwisu Niebezpiecznik, co pokazuje, że nawet strony o bezpieczeństwie stosują telemetrię.*

### 2. Wywiad gospodarczy przy użyciu Big Data

Pracownicy firm to też ludzie – korzystają z internetu w pracy i w domu.

* Gdy pracownik napotyka problem w projekcie, szuka rozwiązania w Google, na forach (StackOverflow) czy grupach dyskusyjnych.
* Firmy zajmujące się **brokerką danych** agregują te zapytania.
* **Zagrożenie:** Kupując dane o ruchu sieciowym z okolic siedziby konkurencji, można – analizując zapytania pracowników – odtworzyć, nad jakimi tajnymi projektami pracują. Jest to tańsze i bezpieczniejsze niż wysyłanie szpiega fizycznie.

### 3. Publiczne finansowanie śledzenia (Raport 2019)

Serwisy publiczne (rządowe, zdrowotne), finansowane z podatków, również są naszpikowane trackerami (skryptami śledzącymi).

* Raport z 2019 r. pokazał, że na stronach rządowych w Europie (w tym w Polsce) znajdują się trackery firm trzecich (Google, Facebook itp.).
* **Skandal:** Oznacza to, że dane o tym, że obywatel szuka informacji o **HIV, ciąży, chorobach psychicznych, alkoholizmie czy raku**, trafiają do firm reklamowych.
* Powstaje profil reklamowy osoby chorej lub w trudnej sytuacji życiowej, co jest rażącym naruszeniem prywatności finansowanym z publicznych pieniędzy.

*Lista tematów wyszukiwanych na stronach publicznych, które były śledzone: HIV, ciąża, choroby psychiczne, rak.*

---

## CZĘŚĆ V: SOCJOTECHNIKA (INŻYNIERIA SPOŁECZNA)

**Socjotechnika** to sztuka manipulacji ludźmi w celu skłonienia ich do wykonania określonych czynności (np. podania hasła) lub ujawnienia poufnych informacji. Atakuje ona „najsłabsze ogniwo” w systemie bezpieczeństwa – człowieka.

### 1. Ewolucja kanałów ataku

* **Papier:** Kiedyś oszustwa przychodziły pocztą tradycyjną (listy z wezwaniem do zapłaty).
* **E-mail (Phishing):** Masowe rozsyłanie fałszywych wiadomości.
* **Telefon (Vishing):** Dzwonienie i podszywanie się pod pracownika banku/policjanta.
* **Wideo (Deepfake):** Nadchodząca era – manipulacja obrazem i głosem w czasie rzeczywistym (np. „córka” dzwoniąca na wideo i prosząca o pieniądze, generowana przez AI).

### 2. Studium przypadku: Lex Superior (Trolling prawno-autorski)

Przykład ataku hybrydowego (technologia + psychologia + prawo).

* **Mechanizm:** Firma monitoruje sieć **BitTorrent**. BitTorrent działa dwukierunkowo – gdy pobierasz film, jednocześnie go udostępniasz. Udostępnianie jest w Polsce karalne.
* Firma namierza numery IP osób udostępniających konkretny film (często film pornograficzny, aby wywołać wstyd).
* Zgłasza sprawę na Policję. Policja ma obowiązek ustalić dane osobowe właściciela łącza.
* Firma uzyskuje dostęp do akt sprawy (i danych osobowych) jako poszkodowany.
* **Atak:** Wysyła pismo (wyglądające bardzo oficjalnie) z wezwaniem do zapłaty „ugodowej” (np. 750 zł), grożąc sprawą sądową.

*Skan pisma od kancelarii Lex Superior. Użyto w nim trudnego języka prawniczego, pieczęci i sygnatur, aby wywołać strach i wrażenie autorytetu.*

**Elementy socjotechniczne w piśmie:**

* **Dźwiękonaśladownictwo:** Nazwa „Kancelaria Prawa Własności Intelektualnej” brzmi jak urząd państwowy, choć to zwykła spółka z o.o.
* **Presja czasu:** Termin 7 dni na wpłatę.
* **Autorytet:** Powoływanie się na sygnatury akt policyjnych (prawdziwe!).

### 3. Eksperyment uliczny: PESEL za darmo

Ludzie nie są odporni na socjotechnikę, zwłaszcza gdy są zaskoczeni.
W eksperymencie dziennikarskim, ludzie pytani wprost „Czy poda mi Pan PESEL?” odmawiali. Jednak gdy zmieniono kontekst na rywalizację („Czy poda Pani PESEL z pamięci? Szybko!”), ludzie podawali go bez zastanowienia, chcąc udowodnić swoją sprawność umysłową.

### 4. Reguły wpływu społecznego (według Cialdiniego)

Oszuści (i marketerzy) wykorzystują wrodzone mechanizmy psychologiczne, które ewoluowały w nas przez tysiące lat (np. ucieczka przed lwem na sawannie – robimy to co inni, żeby przeżyć).

1. **Reguła wzajemności:** Jeśli ktoś da nam prezent (nawet darmową próbkę w sklepie), czujemy silną potrzebę odwdzięczenia się (np. kupnem produktu, wysłuchaniem oferty).
2. **Reguła konsekwencji:** Jeśli już się w coś zaangażujemy (np. odpowiemy na jedno pytanie ankietera), będziemy chcieli to kontynuować, by nie wyjść na niekonsekwentnych. To pułapka „profilowania” ofiary.
3. **Reguła dowodu społecznego:** „Wszyscy tak robią, więc to musi być dobre”. Jeśli widzimy kolejkę lub tysiące pozytywnych opinii, wyłączamy krytyczne myślenie.
4. **Reguła sympatii:** Chętniej ulegamy prośbom osób, które lubimy lub które są do nas podobne (dlatego w reklamach grają atrakcyjni aktorzy).
5. **Reguła autorytetu:** Trudno sprzeciwić się komuś w mundurze, lekarzowi czy „specjaliście ds. bezpieczeństwa”. Przełamaniem tej reguły jest zadawanie pytań.
6. **Reguła niedostępności:** Towar limitowany wydaje się cenniejszy. „Ostatnie sztuki”, „promocja tylko do północy”.

*Slajd z wypunktowanymi regułami socjotechnicznymi: Wzajemność, Konsekwencja, Dowód Społeczny, Sympatia, Autorytet, Niedostępność.*

---

## CZĘŚĆ VI: KOMUNIKACJA NIEWERBALNA I SZTUCZNA INTELIGENCJA

Komunikacja to nie tylko słowa (werbalna). To także gesty, mimika, ton głosu (niewerbalna).
Systemy AI potrafią analizować naszą komunikację niewerbalną lepiej niż my sami.

* **Analiza emocji:** Algorytmy analizują obraz z kamery (np. podczas wideokonferencji) i określają: „Ten człowiek jest zły”, „Ten jest szczęśliwy”, „Ten kłamie”.
* **Przykład z życia:** Asystenci głosowi i chatboty są trenowani, by rozpoznawać agresję. W przypadku wykrycia skrajnych emocji (np. myśli samobójcze, agresja), mogą przekierować rozmowę na linie wsparcia psychologicznego (przykład z AI w telefonie, która połączyła agresywnego kierowcę z poradnią).
* **Zagrożenie:** Możliwy jest atak nie na system, ale na pracownika, poprzez doprowadzenie go do określonego stanu emocjonalnego (depresji, gniewu), co uczyni go podatnym na błędy.

*Zdjęcie twarzy z nałożonymi ramkami analizy AI: Face.Front, wskaźniki Angry (złość), Happy (szczęście), Sad (smutek).*

---

## CZĘŚĆ VII: CZYNNIK LUDZKI W BEZPIECZEŃSTWIE (HUMAN FACTOR)

### 1. Błędy w rekrutacji (HR)

Działy HR często patrzą na certyfikaty ("Ten kandydat ma 10 certyfikatów, a tamten 8 - bierzemy tego pierwszego"). Nie biorą pod uwagę cech osobowościowych, które mogą być zagrożeniem, np.:

* Zazdrość.
* Chęć zaimponowania.
* Podatność na manipulację.
Administrator z wielką wiedzą, ale niestabilny emocjonalnie, jest większym zagrożeniem niż ten z mniejszą wiedzą, ale stabilny.

### 2. Pokemon GO jako narzędzie wywiadu?

Genialnym przykładem (teoretycznym lub praktycznym) taniego pozyskiwania danych jest gra typu Pokemon GO.

* **Mechanizm:** Gracz dostaje punkty za udanie się w konkretne miejsce i zrobienie zdjęcia (żeby „złapać” stworka).
* **Efekt:** Można skłonić ludzi (np. pracowników firm, dzieci) do wejścia w miejsca niedostępne dla samochodów Google Street View i sfotografowania infrastruktury, wejść do budynków, czy wnętrz firm. Koszt dla zlecającego: zero (wirtualne punkty).

### 3. Incydenty bankowe spowodowane błędem ludzkim

* **Idea Bank (istniejący w przeszłości):** Pracownik („Pan Krzysztof”) wysłał e-mail do klientów, wpisując wszystkie adresy w pole otwarte (DW/CC) zamiast w ukryte (UDW/BCC). Każdy klient zobaczył adresy innych klientów. To naruszenie ochrony danych osobowych. Wina: Pracownika (brak wiedzy/uwagi) oraz Informatyków (system pocztowy nie powinien na to pozwolić).
* **BZ WBK (obecnie Santander):**
* **Phishing:** Przestępcy podszywali się pod bank, wysyłając e-maile z linkiem do fałszywej strony logowania. W 2016 roku, przy braku 2FA (dwuskładnikowego uwierzytelniania), wystarczył login, hasło i kod CVV z karty, by okraść klienta.
* **Podatność w ustawieniach (Błąd informatyka):** Bank wprowadził zmianę w systemie. Przez błąd w kodzie/konfiguracji (złe zliczenie pól w bazie), domyślnie wyłączono klientom potwierdzenie SMS dla transakcji do 10 000 zł. Informatyk ustawił flagę na „NIE” (brak autoryzacji), zamiast na „TAK” (bezpieczeństwo).



*Przykład wiadomości phishingowej podszywającej się pod bank. Link prowadzi do domeny `centrum24.pw` zamiast strony banku.*

* **mBank (Tracker w sesji zalogowanej):** Po zalogowaniu się na konto bankowe (obszar, który powinien być twierdzą), w kodzie strony znajdował się skrypt śledzący (tracker) zewnętrznej firmy. To niedopuszczalne, by dane z sesji bankowej wyciekały do firm trzecich.

*Zrzut żądania HTTP GET, w którym widać odwołanie do `hit.gemius.pl` wewnątrz sesji bankowej.*

* **KNF (Komisja Nadzoru Finansowego):** Strona regulatora została zainfekowana. Pracownicy banków, wchodząc na stronę KNF po wytyczne, byli przekierowywani przez serwery w Chinach i infekowani złośliwym oprogramowaniem. To atak typu „Watering Hole” (zatrucie źródła, z którego piją ofiary).

*Fragment kodu wstrzykniętego na stronę KNF, zawierający `iframe` przekierowujący do zewnętrznego serwera.*

---

## CZĘŚĆ VIII: ZARZĄDZANIE RYZYKIEM I OCHRONA

### 1. Model zagrożeń

Zagrożenia nie biorą się znikąd. Powiązania są następujące (zgodnie z normą PN-ISO/IEC 27001):

* **Aktywo (Informacja):** To co chronimy. Ma ono **Wartość**.
* **Podatność (Luka):** Słabość systemu, procedury lub człowieka.
* **Zagrożenie:** Coś, co może wykorzystać podatność.
* **Ryzyko:** Prawdopodobieństwo wykorzystania podatności przez zagrożenie, co spowoduje stratę wartości.

*Diagram przepływu: Zagrożenie wykorzystuje Podatność -> zwiększa Ryzyko. Działanie (zabezpieczenie) redukuje Ryzyko. Informacja posiada Wartość.*

Jeśli koszt ataku jest wyższy niż wartość informacji, atakujący często odpuszcza (chyba że jest to atak celowy, polityczny).

### 2. Model OSI/ISO a bezpieczeństwo

Bezpieczeństwo należy budować warstwowo. Model OSI ma 7 warstw (od fizycznej do aplikacji).

* Najłatwiej zabezpieczać warstwę 7 (Aplikacji) – np. hasła w programie.
* Należy jednak pamiętać o niższych warstwach (Szyfrowanie połączenia, zabezpieczenie kabli, firewall na poziomie sieci).
* Zabezpieczenie tylko jednej warstwy to błąd – jedna podatność może położyć cały system.

*Tabela pokazująca, jakie usługi bezpieczeństwa (np. poufność, integralność, uwierzytelnianie) można wdrożyć na poszczególnych warstwach modelu ISO/OSI.*

### 3. Bezpieczeństwo mobilne (Co robić gdy zgubisz telefon?)

Smartfon to dziś nasza cyfrowa tożsamość. Jego utrata to katastrofa.

**Problematyka blokowania:**

* Jeśli zgubisz telefon, czy możesz go zablokować z komputera? Tak, ale... musisz się zalogować.
* Logowanie często wymaga potwierdzenia dwuskładnikowego (2FA), które przychodzi... na zgubiony telefon.
* **Rozwiązanie:** Warto mieć zaufane urządzenie zapasowe lub skonfigurowaną opcję "Find My Device" w sposób umożliwiający dostęp bez tego konkretnego telefonu. Smartwatche z eSIM mogą pomóc w zlokalizowaniu lub zablokowaniu telefonu niezależnie.

---

**Podsumowanie:**
Żyjemy w świecie, w którym dane są walutą. Każde nasze kliknięcie, ruch myszką, a nawet emocja na twarzy może być zarejestrowana, wyceniona i sprzedana w ułamku sekundy. Bezpieczeństwo to nie tylko technologia (antywirusy), ale przede wszystkim świadomość zagrożeń socjotechnicznych, higiena cyfrowa (czyszczenie ciasteczek, uwaga na e-maile) i zrozumienie, że w sieci nigdy nie jesteśmy w pełni anonimowi.