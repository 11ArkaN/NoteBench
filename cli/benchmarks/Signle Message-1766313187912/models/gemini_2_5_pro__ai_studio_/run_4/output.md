# Gemini 2.5 Pro (Ai Studio) - Run 4

Token count: 16719
Word count: 6166
Character count: 47065

---

Jasne, oto bardzo dokładna i rozbudowana notatka z wykładu, stworzona na podstawie dostarczonej transkrypcji i zdjęć, z dodatkowymi wyjaśnieniami dla pełnego zrozumienia tematu bez wcześniejszej wiedzy.

***

### Wprowadzenie do Analizy Big Data i Jej Zastosowań

Rozpoczynamy naszą dyskusję od zagadnienia, które zrewolucjonizowało współczesny świat technologii, biznesu i marketingu – **Big Data**, czyli przetwarzania ogromnych zbiorów danych. W dzisiejszych czasach dane są generowane w niewyobrażalnej ilości z każdej strony: z naszych smartfonów, z mediów społecznościowych, transakcji bankowych, systemów monitoringu, urządzeń IoT (Internetu Rzeczy) i wielu, wielu innych źródeł. Big Data to nie tylko sama ilość danych, ale również ich różnorodność (tekst, obrazy, wideo, dane sensoryczne), szybkość napływania oraz, co najważniejsze, wartość, którą można z nich wydobyć poprzez zaawansowaną analizę.

Jednym z kluczowych zastosowań analizy Big Data jest optymalizacja działania serwisów internetowych i aplikacji. Analizując, w jaki sposób użytkownicy poruszają się po stronie, gdzie klikają, ile czasu spędzają na poszczególnych podstronach, firmy mogą znacząco poprawić tzw. **user experience** (doświadczenie użytkownika). Celem jest sprawienie, aby serwis był jak najbardziej intuicyjny, szybki i responsywny, czyli aby użytkownik uzyskiwał pożądane informacje w możliwie najkrótszym czasie i w jak najwygodniejszy sposób.

Innym, niezwykle potężnym zastosowaniem, jest analiza sprzężenia zwrotnego (ang. *feedback*) pochodzącego z mediów społecznościowych, forów internetowych, blogów i wyników wyszukiwarek. Ta analiza pozwala firmom na coś, co kiedyś było niemożliwe: **pozycjonowanie i testowanie produktu, który jeszcze fizycznie nie istnieje**. Proces ten wygląda następująco:
1.  Firma tworzy zaawansowaną kampanię marketingową dla hipotetycznego produktu. Projektuje jego wygląd, funkcje, tworzy wizualizacje i reklamy.
2.  Następnie kampania jest uruchamiana w internecie, docierając do starannie wybranej grupy docelowej.
3.  W tym czasie analitycy Big Data monitorują w czasie rzeczywistym reakcje internautów: komentarze na Facebooku i Twitterze (obecnie X), dyskusje na Reddicie, wyszukiwania w Google, wzmianki na blogach. Analizowane są sentyment (pozytywny, negatywny, neutralny), najczęściej poruszane kwestie (np. "czy będzie dostępny w kolorze niebieskim?", "cena jest za wysoka!"), a także dane demograficzne osób wykazujących największe zainteresowanie.
4.  Na podstawie zebranych danych firma może podjąć strategiczne decyzje:
    *   **Skala produkcji:** Jeśli odzew jest entuzjastyczny, można zaplanować dużą produkcję. Jeśli zainteresowanie jest umiarkowane, produkcja będzie mniejsza, co pozwala uniknąć strat.
    *   **Cena produktu:** Analiza dyskusji o cenie w różnych regionach geograficznych pozwala na optymalne jej ustalenie, maksymalizując zysk. Można ustalić inną cenę na rynek amerykański, a inną na europejski, w zależności od oczekiwań i siły nabywczej klientów.
    *   **Finalne cechy produktu:** Jeśli wiele osób pyta o konkretną funkcję, można ją dodać do finalnej wersji produktu, zanim jeszcze trafi on na linię produkcyjną.

W przypadku produktów, które już istnieją na rynku, zwłaszcza tych opartych na oprogramowaniu (smartfony, telewizory, samochody), analiza Big Data jest kluczowa do zarządzania ich **cyklem życia**. Należy sobie uświadomić, że wypuszczenie na rynek oprogramowania w 100% przetestowanego i wolnego od błędów jest praktycznie niemożliwe i ekonomicznie nieopłacalne. Taki proces trwałby w nieskończoność. Dlatego oprogramowanie jest testowane do pewnego, akceptowalnego poziomu, a następnie trafia do klientów. W trakcie jego użytkowania ujawniają się różnego rodzaju niedokładności, błędy (tzw. *bugi*) oraz podatności na ataki (luki w bezpieczeństwie).

Ciągły monitoring opinii użytkowników w internecie (tzw. *feedback loop*) pozwala producentom na szybkie reagowanie. Jeśli duża grupa użytkowników zgłasza ten sam krytyczny problem, na przykład zawieszanie się urządzenia lub szybką degradację baterii, firma może priorytetowo potraktować ten błąd i w krótkim czasie wypuścić aktualizację oprogramowania (tzw. *patch*), która go naprawi. To nie tylko poprawia satysfakcję klienta, ale również chroni reputację marki.

### Wizualizacja Sieci Społecznościowych – Struktury Komunikacji na Twitterze

Aby lepiej zrozumieć, jak wyglądają te dane w praktyce, przeanalizujmy konkretny przykład wizualizacji sieci społecznościowej z Twittera.

[WSTAW ZDJĘCIE: 159.jpg]

Na powyższym slajdzie widzimy graf sieciowy przedstawiający strukturę społeczności na Twitterze wokół tematu obsługi klienta firmy Dell. Jest to doskonały przykład tzw. **"Support Network"** (Sieci Wsparcia), często określanej jako model **"Hub and Spoke"** (piasta i szprychy). Przeanalizujmy szczegółowo, co widzimy na tym grafie:

*   **Węzły (kropki):** Każda kropka na grafie reprezentuje pojedynczego użytkownika Twittera.
*   **Krawędzie (linie):** Linie łączące użytkowników reprezentują interakcje między nimi. W tym konkretnym przypadku:
    *   **Zielona linia:** Oznacza relację "obserwuje" (*follows*). Jeśli użytkownik A obserwuje użytkownika B, istnieje między nimi zielona linia.
    *   **Niebieska linia:** Oznacza relację "odpowiada na" (*replies-to*) lub "wzmiankuje" (*mentions*). Jeśli użytkownik A w swoim tweecie odpowiada B lub wspomina jego nazwę (@B), pojawia się między nimi niebieska linia.
*   **Centralny Hub (Piasta):** W samym centrum grafu widzimy duży, wyraźny węzeł – to konto **@DellCares**. Jest to oficjalne konto wsparcia technicznego firmy Dell. To jest nasza "piasta".
*   **Spokes (Szprychy):** Od centralnego huba rozchodzą się liczne linie do wielu mniejszych węzłów. Te mniejsze węzły to indywidualni klienci, którzy tweetują o problemach z produktami Dell, używając słów kluczowych takich jak "delllistens" czy "dellcares". Zauważmy kluczową cechę tej struktury: @DellCares łączy się z wieloma klientami (odpowiada na ich tweety), ale ci klienci (szprychy) w dużej mierze **nie łączą się ze sobą**. Komunikacja ma charakter jednokierunkowy: klient -> Dell, Dell -> klient.
*   **Małe, Gęste Grupy:** Na grafie można również dostrzec mniejsze, ale gęsto połączone ze sobą "chmury" użytkowników. Są to grupy osób, które prowadzą własne, wewnętrzne dyskusje na temat obsługi klienta Della. Interesujące jest to, że oni rozmawiają nie tylko z hubem (@DellCares), ale przede wszystkim **między sobą**. Mogą to być na przykład fora entuzjastów technologii, grupy influencerów lub po prostu grupy znajomych, którzy dzielą się swoimi doświadczeniami. Analiza takich grup jest dla firmy niezwykle cenna, ponieważ pozwala zrozumieć, jakie narracje i opinie kształtują się w społeczności niezależnie od oficjalnej komunikacji marki.
*   **Izolaty (Isolates):** Na obrzeżach grafu widać pojedyncze, niepołączone z nikim węzły. Są to użytkownicy, którzy użyli w swoich tweetach monitorowanych słów kluczowych, ale nikt (ani @DellCares, ani inni użytkownicy) nie wszedł z nimi w interakcję. Mogą to być osoby o małym zasięgu lub tweety, które po prostu umknęły uwadze.

Analiza takiej mapy pozwala firmie Dell na ocenę skuteczności swojego wsparcia w mediach społecznościowych, identyfikację kluczowych problemów zgłaszanych przez klientów oraz zlokalizowanie wpływowych grup dyskusyjnych, z którymi warto nawiązać dialog.

[WSTAW ZDJĘCIE: 160.jpg]

Drugi slajd przedstawia inną, ale równie powszechną strukturę społeczności na Twitterze, zwaną **"Broadcast Network"** (Sieć Nadawcza). Ten graf ilustruje dyskusję wokół hashtagu `#killthetrade`, związanego z walką z kłusownictwem i handlem kością słoniową.

Główne cechy tej struktury to:

*   **Centralny Hub (Nadawca):** Podobnie jak w poprzednim przypadku, mamy tu centralny punkt, czyli "nadawcę". Może to być konto dużej organizacji pozarządowej, wpływowego aktywisty lub agencji informacyjnej, która rozpowszechnia informacje na dany temat.
*   **Spokes (Odbiorcy):** Wokół huba znajduje się ogromna liczba "szprych" – użytkowników, którzy **retweetują** (przekazują dalej) materiały nadawcy. Kluczowa różnica w stosunku do Sieci Wsparcia polega na tym, że interakcja jest głównie jednokierunkowa (od huba do szprych), a odbiorcy praktycznie w ogóle **nie łączą się ze sobą**. Reprezentują oni publiczność, audytorium dla nadawcy.
*   **Gęste Grupy Dyskusyjne:** Podobnie jak w poprzednim modelu, i tutaj istnieją mniejsze, gęsto połączone społeczności. Są to grupy osób żywo zainteresowanych tematem, które nie tylko odbierają komunikaty od huba, ale aktywnie o nich **dyskutują między sobą**. Wymieniają się opiniami, dodatkowymi informacjami i tworzą własne treści.
*   **Izolaty:** Ponownie widzimy pojedyncze, odizolowane węzły. W kontekście sieci nadawczej, ich obecność jest bardzo pozytywnym sygnałem. Oznacza, że przekaz nadawcy dotarł **poza krąg jego stałych obserwatorów** ("regulars") i jest widoczny dla szerszej publiczności, która nie jest bezpośrednio zaangażowana w tę społeczność.

Dla organizacji prowadzącej kampanię społeczną, analiza takiego grafu pozwala ocenić zasięg komunikatu, zidentyfikować najbardziej zaangażowane grupy dyskusyjne i zrozumieć, jak informacja rozprzestrzenia się w sieci.

### Zaawansowane Przeszukiwanie Danych – Obrazy i Cechy

Analiza Big Data to nie tylko tekst. Współczesne systemy potrafią analizować również dane wizualne, takie jak zdjęcia i filmy. Wyszukiwarki takie jak Google Images czy Yandex pozwalają na wyszukiwanie za pomocą obrazu. Możemy wgrać zdjęcie obiektu, a algorytm znajdzie w sieci podobne obrazy, zidentyfikuje ten obiekt (np. poda markę i model samochodu) lub znajdzie strony, na których to zdjęcie występuje.

[WSTAW ZDJĘCIE: 161.jpg]

Powyższy slajd przedstawia interfejs zaawansowanego systemu do przeszukiwania i kategoryzacji zdjęć, opracowanego w ramach projektu DARPA (Agencja Zaawansowanych Projektów Badawczych w Obszarze Obronności USA). Systemy tego typu nie opierają się na słowach kluczowych czy tagach, ale na **analizie cech samego obrazu**. Algorytmy "uczą się" rozpoznawać obiekty, sceny, a nawet abstrakcyjne pojęcia bezpośrednio z pikseli.

System może grupować zdjęcia na podstawie różnych kryteriów:
*   **Obiekty:** Wszystkie zdjęcia zawierające samochody, budynki, zwierzęta.
*   **Sceny:** Zdjęcia plaż, lasów, miast nocą.
*   **Cechy kompozycyjne:** Zdjęcia o podobnej kolorystyce, oświetleniu, układzie elementów.
*   **Wydarzenia:** Zdjęcia z jednego wydarzenia, np. koncertu czy protestu, nawet jeśli zostały zrobione przez różne osoby z różnych perspektyw.

Technologie te mają ogromne zastosowanie w wywiadzie, bezpieczeństwie (np. automatyczna analiza nagrań z monitoringu), medycynie (analiza obrazów medycznych, np. rentgenowskich) czy w badaniach naukowych.

### Big Data w Służbie Administracji Publicznej – Przykład Polski

Potęga Big Data została dostrzeżona również przez administrację publiczną, w szczególności przez organy skarbowe, które szukają skutecznych sposobów na uszczelnienie systemu podatkowego i walkę z oszustwami.

[WSTAW ZDJĘCIE: 162.jpg]

Slajd ten, choć powstał kilka lat temu, doskonale ilustruje ewolucję, jaka zaszła w polskiej ordynacji podatkowej. Kluczowym pojęciem jest tutaj **Jednolity Plik Kontrolny (JPK)**.

**Czym jest Jednolity Plik Kontrolny?**
JPK to ustandaryzowany format elektroniczny, w którym przedsiębiorcy muszą udostępniać organom podatkowym swoje dane księgowe na żądanie. Został wprowadzony, aby ułatwić i zautomatyzować kontrole skarbowe. Zamiast przeglądania przez urzędników segregatorów z papierowymi fakturami, system komputerowy może w kilka sekund przeanalizować dane z JPK i wychwycić nieprawidłowości.

Wprowadzenie JPK było rewolucją, która objęła wszystkich przedsiębiorców, od mikroprzedsiębiorstw po największe korporacje. Slajd wymienia różne struktury JPK, z których każda odpowiada za inny obszar działalności firmy:
*   **JPK_KR:** Dane z ksiąg rachunkowych (dla firm na pełnej księgowości).
*   **JPK_WB:** Dane z wyciągów bankowych. To pozwala urzędom na weryfikację, czy transakcje na fakturach mają pokrycie w rzeczywistych przepływach pieniężnych.
*   **JPK_MAG:** Dane z magazynów (stany, przyjęcia, wydania towarów). Pozwala to śledzić fizyczny przepływ towarów i wykrywać tzw. "puste faktury", które dokumentują transakcje, które nigdy nie miały miejsca.
*   **JPK_VAT:** Ewidencja zakupu i sprzedaży VAT.
*   **JPK_FA:** Dane o wystawionych fakturach VAT.
*   **JPK_PKPIR:** Dane z Podatkowej Księgi Przychodów i Rozchodów (dla firm na uproszczonej księgowości).
*   **JPK_EWP:** Ewidencja przychodów (dla ryczałtowców).
*   **JPK_SF:** Sprawozdania finansowe w formie elektronicznej.

Początkowo mankamentem tego systemu było to, że pliki JPK były wysyłane okresowo, np. raz na miesiąc. To dawało pewne pole do manipulacji i nie pozwalało na analizę w czasie rzeczywistym.

Dlatego ewolucja poszła dalej. Struktura **JPK_VDEK** połączyła w sobie dane z deklaracji VAT i ewidencji VAT, upraszczając obowiązki sprawozdawcze. Ale prawdziwym przełomem, o którym warto wspomnieć w kontekście tego slajdu, jest wprowadzenie od 2024 roku obligatoryjnego **Krajowego Systemu e-Faktur (KSeF)**. KSeF to system centralny, w którym każda faktura wystawiona między przedsiębiorcami musi być zarejestrowana w czasie rzeczywistym. W momencie, gdy przedsiębiorca A klika "wystaw fakturę" dla przedsiębiorcy B, ta faktura jest natychmiast wysyłana do centralnego systemu Ministerstwa Finansów, otrzymuje unikalny numer identyfikacyjny i dopiero wtedy jest uznawana za prawnie wystawioną.

Dla administracji skarbowej to prawdziwa kopalnia złota. System pozwala na:
*   **Analizę w czasie rzeczywistym:** Wykrywanie prób oszustw (np. karuzel VAT) w momencie ich popełniania, a nie po kilku miesiącach.
*   **Automatyczne tworzenie sieci powiązań:** System widzi całe łańcuchy dostaw i przepływów finansowych między firmami, co pozwala na identyfikację podejrzanych schematów.
*   **Eliminację problemu zaginionych lub fałszywych faktur.**

Dla przedsiębiorców oznacza to większą transparentność, ale też konieczność dostosowania swoich systemów księgowych.

### Możliwości i Zagrożenia – Czy Jutro Nas Zaskoczy?

Mając dostęp do tak szczegółowych danych transakcyjnych, możliwości ich analizy i wykorzystania stają się niemal nieograniczone, co rodzi również pewne pytania i potencjalne kontrowersje.

[WSTAW ZDJĘCIE: 163.jpg]

Ten slajd to ciekawy eksperyment myślowy, który interpoluje obecne trendy i zastanawia się, co może przynieść przyszłość. Scenariusz jest następujący:

*   Klient A i Klient B kupują w tym samym sklepie tę samą czekoladę.
*   Standardowa cena wynosi 10 zł. Klient B płaci pełną cenę.
*   Klient A, dzięki udziałowi w programie lojalnościowym lub posiadaniu aplikacji sklepu, otrzymuje zniżkę i płaci tylko 6 zł.

Z pozoru jest to zwykła promocja. Ale co, jeśli spojrzymy na to z innej perspektywy? Klient A otrzymał korzyść majątkową w wysokości 4 zł. Dlaczego ją otrzymał? Ponieważ w zamian za zniżkę **udostępnił sklepowi swoje dane osobowe i zakupowe**. Zgodził się na profilowanie, na śledzenie swoich nawyków, na otrzymywanie spersonalizowanych reklam. W pewnym sensie "sprzedał" swoje dane lub "wykonał pracę" (polegającą na byciu obiektem analizy marketingowej) na rzecz sklepu.

Idąc tym tropem, pojawia się prowokacyjne pytanie: czy te 4 złote nie powinny być traktowane jako **dodatkowy przychód** dla klienta A, od którego należałoby odprowadzić podatek? W momencie, gdy slajd powstawał (ok. 6 lat temu), brzmiało to jak science fiction. Dziś, w dobie KSeF i e-paragonów, gdzie Ministerstwo Finansów będzie miało wgląd w każdą pojedynczą transakcję, a dane z programów lojalnościowych są masowo analizowane, taki scenariusz, choć wciąż mało prawdopodobny, staje się technicznie możliwy do zrealizowania.

To pokazuje, jak ważne jest, abyśmy jako społeczeństwo i jako specjaliści techniczni byli świadomi kierunku, w którym zmierza technologia i jakie implikacje – prawne, etyczne i finansowe – może to za sobą pociągnąć.

[WSTAW ZDJĘCIE: 164.jpg]

Kolejnym krokiem w tej cyfrowej rewolucji jest **e-paragon**. Jest to wspólny projekt Ministerstwa Finansów oraz Ministerstwa Rozwoju i Technologii, mający na celu zastąpienie papierowych paragonów fiskalnych ich elektronicznymi odpowiednikami. E-paragon to wygoda zarówno dla sprzedawcy (oszczędność czasu i papieru), jak i dla klienta (paragon się nie zniszczy, nie wyblaknie i jest zawsze dostępny w aplikacji, co ułatwia reklamacje czy rozliczenia).

Wokół e-paragonu toczyła się jednak ożywiona debata. Dlaczego? Ponieważ dane o tym, co, gdzie, kiedy i za ile kupuje każdy z nas, są **bezcenne**.
*   **Dla marketów i sprzedawców:** Pozwalają na precyzyjne profilowanie klientów i tworzenie ultra-spersonalizowanych ofert.
*   **Dla banków:** Analiza wydatków pozwala ocenić zdolność kredytową i styl życia klienta.
*   **Dla firm analitycznych i Big Techów:** Agregowane dane o nawykach zakupowych całego społeczeństwa to produkt o ogromnej wartości rynkowej.
*   **Dla Ministerstwa Finansów:** Dostęp do tych danych to potężne narzędzie do analiz ekonomicznych i dalszego uszczelniania systemu podatkowego.

Gra toczy się więc o to, kto będzie miał dostęp do tych danych, kto będzie nimi zarządzał i kto będzie na nich zarabiał. Jako klienci, często nie jesteśmy świadomi, że każda nasza decyzja zakupowa staje się częścią ogromnego zbioru danych, który jest przedmiotem handlu i analizy.

### 200 Milisekund w Sieci – Anatomia Reklamy Online

Internet, jaki znamy, w dużej mierze opiera się na przychodach z reklam. Ale sposób, w jaki reklama trafia na ekran naszego komputera, jest niezwykle złożonym i fascynującym procesem technologicznym, który rozgrywa się w czasie krótszym niż mgnienie oka.

[WSTAW ZDJĘCIE: 165.jpg]

Sieć ewoluowała od prostych, tekstowych stron do skomplikowanych ekosystemów. Współczesne serwisy internetowe to nie pojedyncze byty, ale złożone struktury składające się z wielu połączonych ze sobą modułów: systemów zarządzania treścią (CMS), sklepów internetowych (e-commerce), blogów, systemów obsługi klienta (FAQ, czaty) i, co kluczowe, platform do serwowania reklam.

[WSTAW ZDJĘCIE: 166.jpg]

Kiedy wchodzimy na dowolną stronę internetową zawierającą reklamy, stajemy się towarem. W ciągu około **200 milisekund** (0,2 sekundy) od momentu, gdy nasza przeglądarka wysyła żądanie o wczytanie strony, w tle odbywa się **aukcja w czasie rzeczywistym (Real-Time Bidding, RTB)** o prawo do wyświetlenia nam reklamy. Proces ten, zwany **ustalaniem profilu poszukiwanego klienta (look-alike)**, wygląda następująco:

1.  **Reklamodawca:** Firma, która chce zareklamować swój produkt (np. producent butów sportowych), definiuje profil idealnego klienta. Określa wiek, płeć, zainteresowania (np. bieganie, sport), lokalizację, a nawet zachowania online (np. osoby, które ostatnio odwiedzały strony o tematyce sportowej).
2.  **Agencja Mediowa:** Reklamodawca zleca kampanię agencji, która przekłada te wytyczne na język systemów reklamowych.
3.  **Baza Obecnych Klientów (CRM):** Reklamodawca często posiada własną bazę danych o swoich dotychczasowych klientach. Analizując tę bazę, można stworzyć bardzo dokładny profil statystyczny ("look-alike model"), czyli opis cech, które z największym prawdopodobieństwem charakteryzują osobę zainteresowaną produktem.
4.  **Broker Danych (Data Broker / DMP):** To firmy, które specjalizują się w gromadzeniu, agregowaniu i sprzedawaniu danych o użytkownikach internetu. Ich bazy danych zawierają informacje z tysięcy źródeł: historię przeglądania (dzięki plikom cookie), dane z aplikacji mobilnych, dane z programów lojalnościowych, dane demograficzne. Broker danych wzbogaca profil stworzony przez reklamodawcę o dodatkowe, szczegółowe informacje.
5.  **DSP (Demand-Side Platform):** To platforma technologiczna, która działa w imieniu reklamodawcy. Otrzymuje od niego profil poszukiwanego klienta i budżet kampanii. Jej zadaniem jest licytowanie w aukcjach powierzchni reklamowych na stronach, które odwiedzają użytkownicy pasujący do profilu.

[WSTAW ZDJĘCIE: 167.jpg]

Zobaczmy teraz cały proces z perspektywy technicznej, krok po kroku:

1.  **Użytkownik/Użytkowniczka:** Wpisuje w przeglądarce adres strony internetowej (np. portalu informacyjnego).
2.  **Przeglądarka:** Wysyła żądanie do serwera, na którym znajduje się strona.
3.  **Strona Internetowa (Wydawca):** Serwer wydawcy odsyła kod HTML strony. W tym kodzie znajduje się specjalny skrypt, który komunikuje się z **Serwerem Reklam Wydawcy**.
4.  **Serwer Reklam Wydawcy:** Jego zadaniem jest zarządzanie powierzchniami reklamowymi na stronie. Gdy tylko dowiaduje się, że użytkownik wchodzi na stronę, wysyła informację do **Platformy Podaży (SSP - Supply-Side Platform)**.
5.  **Platforma Podaży (SSP):** To platforma działająca w imieniu wydawcy (właściciela strony). Jej zadaniem jest sprzedanie powierzchni reklamowej za jak najwyższą cenę. SSP ogłasza na **Giełdzie Reklam (Ad Exchange)**: "Mam użytkownika o takich a takich cechach (np. wiek 25-30 lat, zainteresowany sportem, z Warszawy), który właśnie wczytuje moją stronę. Kto chce mu wyświetlić reklamę?".
6.  **Giełda Reklam (Ad Exchange):** To cyfrowy rynek, na którym spotykają się sprzedający (SSP) i kupujący (DSP). Giełda rozsyła zapytanie ofertowe do wielu różnych platform DSP.
7.  **Licytacja (RTB):** Platformy DSP, działające w imieniu różnych reklamodawców, w ułamku sekundy analizują dane o użytkowniku i decydują, czy jest on dla nich cenny. Jeśli tak, składają ofertę cenową (np. "zapłacę 0,005 dolara za wyświetlenie mojej reklamy temu użytkownikowi").
8.  **Zwycięzca:** Giełda reklam wybiera najwyższą ofertę. Zwycięska platforma DSP otrzymuje informację o wygranej i przesyła na giełdę kreację reklamową (plik graficzny lub wideo).
9.  **Wyświetlenie Reklamy:** Giełda przekazuje reklamę do SSP, a ta do serwera reklam wydawcy, który wstawia ją w odpowiednie miejsce na stronie.

Cały ten skomplikowany proces, angażujący kilkanaście różnych systemów, **trwa zaledwie 200 milisekund**. Użytkownik widzi po prostu ładującą się stronę z reklamami, nie mając pojęcia o aukcji, która właśnie się odbyła o jego uwagę.

[WSTAW ZDJĘCIE: 168.jpg]

Zapytanie wysyłane na giełdę reklam zawiera mnóstwo informacji, które pozwalają na precyzyjne targetowanie:
*   **Identyfikator użytkownika:** Unikalny numer przypisany do przeglądarki (zazwyczaj przechowywany w pliku cookie).
*   **Dane demograficzne:** Płeć, rok urodzenia (jeśli są znane).
*   **Dane techniczne:** Numer IP (z którego można wywnioskować przybliżoną lokalizację), typ przeglądarki, system operacyjny.
*   **Zainteresowania:** Kategorie tematyczne wywnioskowane na podstawie historii przeglądanych stron.
*   **Kontekst:** Adres URL i kategoria strony, na której ma się wyświetlić reklama, a czasem nawet treść wyszukiwania, która doprowadziła użytkownika na tę stronę.

[WSTAW ZDJĘCIE: 169.jpg]

Ten slajd podsumowuje cały ekosystem, pokazując przepływ danych i pieniędzy między poszczególnymi graczami: Reklamodawcą, Agencją Mediową, DSP, Giełdą Reklam, SSP, Brokerem Danych (DMP) i wreszcie Wydawcą.

### Pliki Cookie – Cyfrowe Okruchy Chleba

Kluczowym elementem, który umożliwia działanie całego ekosystemu reklamy online i śledzenie użytkowników, są **pliki cookie** (ciasteczka).

**Czym jest plik cookie?**
To mały plik tekstowy, który strona internetowa zapisuje na dysku komputera lub w pamięci przeglądarki użytkownika. Sam w sobie jest nieszkodliwy, nie jest wirusem. Jego głównym zadaniem jest przechowywanie informacji, które strona może odczytać przy kolejnych odwiedzinach.

Zastosowania plików cookie:
*   **Utrzymanie sesji:** Dzięki nim nie musimy logować się na pocztę czy do sklepu internetowego za każdym razem, gdy przechodzimy na inną podstronę.
*   **Personalizacja:** Zapamiętują nasze preferencje, np. wybrany język strony, zawartość koszyka w sklepie.
*   **Śledzenie (Tracking):** To właśnie ta funkcja jest kluczowa dla reklamy. Pliki cookie zapisywane przez sieci reklamowe (tzw. *third-party cookies*, ciasteczka stron trzecich) pozwalają na śledzenie użytkownika na różnych, niezależnych stronach internetowych. Jeśli jednego dnia szukasz butów do biegania, a następnego wchodzisz na portal informacyjny i widzisz reklamę dokładnie tych butów, to właśnie zasługa plików cookie.

[WSTAW ZDJĘCIE: 170.jpg]

Po zakończeniu aukcji RTB następuje proces zwany **synchronizowaniem ciasteczek (Cookie Syncing / Matching)**. Zwycięska platforma DSP, która wygrała licytację, chce móc rozpoznać tego samego użytkownika w przyszłości, na innych stronach internetowych.

Proces ten polega na "dopasowaniu" identyfikatora cookie, którego używa platforma SSP (związana z witryną, którą odwiedza użytkownik), z identyfikatorem cookie, którego używa platforma DSP (związana z reklamodawcą). Dzięki temu, gdy ten sam użytkownik pojawi się na innej stronie, która również współpracuje z tą samą giełdą, system DSP natychmiast go rozpozna i będzie mógł kontynuować wyświetlanie mu spersonalizowanych reklam.

To dlatego tak ważne jest regularne czyszczenie plików cookie w przeglądarce i świadome zarządzanie ustawieniami prywatności. Ograniczenie działania ciasteczek, zwłaszcza tych od stron trzecich, utrudnia firmom tworzenie naszego szczegółowego profilu. Warto jednak pamiętać, że wiele stron może wtedy działać niepoprawnie lub natarczywie prosić o zgodę na ich używanie.

[WSTAW ZDJĘCIE: 171.jpg]

Techniczne aspekty działania plików cookie w protokole HTTP są szczegółowo opisane w oficjalnych dokumentach standaryzacyjnych, tzw. **RFC (Request for Comments)**. Dokumentem, który definiuje współczesny mechanizm cookies, jest **RFC 6265**. Dokumenty te są tworzone przez IETF (Internet Engineering Task Force) i stanowią podstawę techniczną działania całego internetu.

[WSTAW ZDJĘCIE: 172.jpg]

Co ciekawe, mechanizm podobny do plików cookie jest stosowany nie tylko w protokole HTTP (do przeglądania stron), ale również w **DNS (Domain Name System)** – systemie, który tłumaczy zrozumiałe dla nas nazwy domen (np. www.google.com) na numery IP zrozumiałe dla komputerów. **DNS Cookies (RFC 7873)** to mechanizm bezpieczeństwa, który pomaga chronić serwery i klientów DNS przed pewnymi rodzajami ataków, takimi jak fałszowanie odpowiedzi czy ataki typu "amplification". Za każdym razem, gdy wpisujemy w przeglądarce adres strony, nasza przeglądarka komunikuje się z serwerem DNS, a w tej komunikacji również mogą być osadzane ciasteczka.

[WSTAW ZDJĘCIE: 173.jpg]

Na tym slajdzie widać zrzut ekranu z programu **Wireshark** – potężnego narzędzia do analizy ruchu sieciowego. Pokazuje on przechwycony pakiet komunikacji DNS, w którym wyraźnie widać pole "Cookie" oraz jego zawartość – długi ciąg znaków, który jest właśnie tym ciasteczkiem DNS. To dowód na to, że mechanizmy śledzenia i identyfikacji są wbudowane w fundamentalne protokoły internetowe.

### Niewidzialne Śledzenie – Piksel Szpiegujący

Firmy, dążąc do jak najdokładniejszego zbierania danych, sięgają po coraz bardziej wyrafinowane metody. Jedną z nich jest tzw. **piksel śledzący (tracking pixel)**.

[WSTAW ZDJĘCIE: 174.jpg]

Na pierwszy rzut oka, to co widzimy, to fragment strony internetowej. Ale to, co najciekawsze, jest niewidoczne dla ludzkiego oka. W kodzie tej strony (w tym przypadku był to portal Niebezpiecznik.pl) osadzony jest obrazek. Ale nie jest to zwykły obrazek.

*   **Format:** GIF (Graphics Interchange Format)
*   **Rozmiar:** 1 piksel na 1 piksel. Jest tak mały, że całkowicie ginie na tle strony. Często jest też przezroczysty.
*   **Wielkość pliku:** Zaledwie 44 bajty.

**Jak to działa?**
Kiedy nasza przeglądarka wczytuje stronę, musi pobrać wszystkie jej elementy, w tym ten niewidzialny piksel. Piksel ten nie jest przechowywany na serwerze strony, którą odwiedzamy, ale na serwerze firmy analitycznej lub reklamowej (w tym przypadku Facebooka, na co wskazuje adres URL). W momencie, gdy przeglądarka wysyła żądanie o pobranie tego jednego piksela, serwer firmy analitycznej rejestruje:
*   Nasz adres IP.
*   Adres strony, na której piksel został wczytany.
*   Datę i godzinę.
*   Informacje o naszej przeglądarce i systemie operacyjnym.
*   Często również odczytuje swoje własne pliki cookie, jeśli już je mamy na komputerze.

W ten sposób, poprzez osadzenie prostego, niewidzialnego obrazka, firmy mogą śledzić, jakie strony odwiedzamy, nawet jeśli nie klikamy w żadne reklamy ani nie logujemy się za pomocą ich kont. To bardzo subtelna i powszechna metoda telemetrii. Użycie dwóch różnych pikseli na jednej stronie mogłoby pozwolić na jeszcze bardziej ziarniste śledzenie – np. jeden piksel rejestrowałby sam fakt odwiedzin, a drugi byłby umieszczony tylko na stronie z cennikiem, informując firmę, którzy użytkownicy są potencjalnie najbardziej zainteresowani zakupem.

### Wywiad Gospodarczy w Czasach Big Data

Te same mechanizmy śledzenia, które służą reklamodawcom, mogą być wykorzystane w znacznie bardziej zaawansowanych celach, na przykład w **wywiadzie gospodarczym**.

Pracownicy firm, szukając w internecie rozwiązań problemów zawodowych, zostawiają po sobie cyfrowe ślady. Jeśli grupa inżynierów z firmy motoryzacyjnej zaczyna intensywnie wyszukiwać informacje na temat nowej technologii baterii litowo-siarkowych, a jednocześnie dział marketingu tej samej firmy analizuje sentyment wokół samochodów elektrycznych o dużym zasięgu, to dla analityka Big Data jest to silny sygnał, że firma ta prawdopodobnie pracuje nad nowym, przełomowym modelem pojazdu elektrycznego.

Kupując hurtowe pakiety danych od brokerów, konkurencyjne firmy lub agencje wywiadowcze mogą odtworzyć, nad jakimi tajnymi projektami pracują ich rywale. Jest to metoda znacznie tańsza i często skuteczniejsza niż tradycyjne metody szpiegostwa przemysłowego.

### Telemetria w Sektorze Publicznym

Szczególnie kontrowersyjną kwestią jest stosowanie mechanizmów śledzących na stronach internetowych sektora publicznego – urzędów, ministerstw, publicznej służby zdrowia. Strony te są finansowane z naszych podatków.

[WSTAW ZDJĘCIE: 175.jpg]

Ten slajd prezentuje listę firm (trackerów), które zostały zidentyfikowane na stronach rządowych i publicznych w różnych krajach europejskich (w tym na stronach służby zdrowia). Oznacza to, że prywatne, komercyjne firmy zbierają dane o tym, jacy obywatele i jakie informacje przeglądają na stronach publicznych.

[WSTAW ZDJĘCIE: 176.jpg]

Kolejny slajd pokazuje, jakiego rodzaju informacje były przedmiotem tego śledzenia. Były to niezwykle wrażliwe i prywatne tematy:
*   **HIV:** Wyszukiwanie informacji o objawach, leczeniu.
*   **Ciąża:** Pytania o prawa do urlopu macierzyńskiego, o terminację ciąży.
*   **Zdrowie psychiczne:** Szukanie pomocy w przypadku depresji, lęku.
*   **Alkoholizm:** Szukanie wsparcia dla rodzin alkoholików.
*   **Nowotwory:** Informacje o leczeniu, rokowaniach, ubezpieczeniach.

Profilowanie użytkowników w oparciu o tak wrażliwe dane jest etycznie wysoce wątpliwe. Rodzi to pytania, dlaczego instytucje publiczne, finansowane z naszych pieniędzy, pozwalają na taką formę inwigilacji swoich obywateli przez komercyjne podmioty. Jest to część większej debaty o suwerenności cyfrowej i o tym, kto tak naprawdę kontroluje i czerpie zyski z danych, które jako społeczeństwo generujemy. Jesteśmy "złożem złota XXI wieku", a wielkie korporacje technologiczne starają się to złoże eksploatować jak najtaniej.

### Socjotechnika – Atak na Najsłabsze Ogniwo

Do tej pory mówiliśmy o technologii. Ale najsłabszym ogniwem w każdym systemie bezpieczeństwa jest i zawsze będzie człowiek. Ataki, które wykorzystują ludzką psychikę, naiwność, emocje i błędy poznawcze, nazywamy **inżynierią społeczną** lub **socjotechniką**.

Socjotechnika nie jest nowym zjawiskiem. Zmieniają się tylko kanały komunikacji. Kiedyś były to oszustwa "na wnuczka" realizowane osobiście, potem listy wysyłane pocztą, następnie e-maile (phishing), a dziś są to rozmowy telefoniczne (vishing), a wkrótce zapewne wideorozmowy z wykorzystaniem technologii deepfake, gdzie na ekranie zobaczymy twarz bliskiej osoby, podczas gdy w rzeczywistości będziemy rozmawiać z oszustem.

[WSTAW ZDJĘCIE: 177.jpg]

Ten slajd pokazuje przykład klasycznego pisma wykorzystującego socjotechnikę, które było wysyłane do osób korzystających z sieci BitTorrent. Przeanalizujmy jego elementy:

*   **Nagłówek:** "PRZEDSĄDOWE WEZWANIE DO ZAPŁATY LUB DO ZŁOŻENIA WYJAŚNIEŃ W SPRAWIE POPEŁNIONEGO PRZESTĘPSTWA". Nagłówek jest skonstruowany tak, aby wywołać strach i poczucie winy.
*   **Nadawca:** "Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O.". Nazwa brzmi bardzo profesjonalnie i autorytatywnie, sugerując, że mamy do czynienia z poważną instytucją prawną. W rzeczywistości jest to zwykła spółka z o.o., która może zajmować się czymkolwiek. Jest to technika **dźwiękonaśladowcza**, mająca na celu uwiarygodnienie nadawcy.
*   **Presja Czasu:** "wzywamy Pana do zapłaty w terminie **7 dni**". Krótki termin ma na celu wywołanie paniki i uniemożliwienie ofierze spokojnego przemyślenia sprawy i skonsultowania się z kimś.
*   **Kwota:** "750,00 PLN". Kwota jest na tyle duża, że boli, ale jednocześnie na tyle mała, że wiele osób może uznać, że "dla świętego spokoju" lepiej zapłacić, niż wdawać się w potencjalnie droższy i dłuższy proces sądowy.

[WSTAW ZDJĘCIE: 178.jpg]

Pismo dalej uwiarygadnia swoje roszczenia, powołując się na konkretne paragrafy, specjalistyczne narzędzia informatyki śledczej oraz, co najważniejsze, na dochodzenie przeprowadzone przez **Komendę Miejską Policji w Olsztynie** (sygn. akt I Ds. 1180/14). I tu dochodzimy do sedna tego sprytnego mechanizmu.

Sieć BitTorrent działa w taki sposób, że pobierając plik, jednocześnie go udostępniamy innym. O ile samo pobieranie na użytek własny często nie jest karane, o tyle udostępnianie treści chronionych prawem autorskim jest już przestępstwem. Firma "Lex Superior" udostępniła w sieci plik z pułapką, a następnie zgłosiła na policję fakt jego nielegalnego rozpowszechniania. Zgodnie z procedurą, policja musiała wszcząć dochodzenie i zidentyfikować adresy IP osób, które ten plik pobierały (i udostępniały). Następnie, w toku postępowania, policja, działając w majestacie prawa, udostępniła firmie "Lex Superior" (jako stronie pokrzywdzonej) dane osobowe abonentów tychże adresów IP. W ten sposób firma, wykorzystując lukę proceduralną i zmuszając policję do działania, pozyskała w pełni legalnie bazę danych swoich przyszłych ofiar. To doskonały przykład wykorzystania podatności nie w technologii, ale w procedurze prawnej.

### Fundamentalne Reguły Socjotechniczne

Ataki socjotechniczne nie są przypadkowe. Opierają się na głęboko zakorzenionych w naszej psychice mechanizmach, które przez tysiące lat ewolucji pomagały nam przetrwać. Oszuści nauczyli się je wykorzystywać przeciwko nam. Na te reguły jesteśmy podatni wszyscy, bez wyjątku. Możemy jedynie podnosić swoją świadomość, aby trudniej było nas zmanipulować.

[WSTAW ZDJĘCIE: 179.jpg]

Oto siedem fundamentalnych reguł wpływu społecznego:

1.  **Reguła Wzajemności:** Czujemy wewnętrzny przymus, aby odwdzięczyć się za otrzymane dobro (prezent, pomoc, komplement). To dlatego w supermarketach częstują nas darmowymi próbkami – czujemy się niezręcznie, biorąc coś za darmo i nie kupując produktu.
2.  **Reguła Konsekwencji (Zaangażowania):** Gdy już w coś się zaangażujemy (nawet w niewielkim stopniu), dążymy do tego, aby nasze dalsze działania były z tym zgodne. Oszuści często zaczynają od małej prośby, a gdy się zgodzimy, stopniowo eskalują swoje żądania. Kluczowy jest tu "impuls aktywujący", który jest najskuteczniejszy, gdy ofiara jest dobrze sprofilowana i atak trafia w jej potrzeby lub pragnienia.
3.  **Reguła Dowodu Społecznego:** Uważamy, że dane zachowanie jest poprawne, jeśli widzimy, że inni też tak się zachowują. To ewolucyjna spuścizna – na sawannie, gdy wszyscy zaczynali uciekać, ci, którzy zastanawiali się dlaczego, byli zjadani przez lwa. Na tej regule bazują fałszywe opinie w internecie, sondaże czy śmiech publiczności w serialach komediowych.
4.  **Reguła Sympatii:** Chętniej spełniamy prośby osób, które lubimy, które są do nas podobne lub które prawią nam komplementy. Dlatego w reklamach występują popularni aktorzy, a sprzedawcy starają się znaleźć z nami "wspólny język".
5.  **Reguła Autorytetu:** Mamy tendencję do ulegania osobom postrzeganym jako autorytety (lekarz w białym kitlu, policjant w mundurze, ekspert w telewizji). Oszuści często podszywają się pod pracowników banków, urzędów czy firm kurierskich. Najlepszą obroną przed tą regułą jest zadawanie pytań i weryfikacja.
6.  **Reguła Niedostępności:** Rzeczy, które są rzadkie, trudno dostępne lub ograniczone czasowo, wydają nam się bardziej wartościowe. Na tej regule bazują promocje "tylko dziś!", "ostatnie sztuki!", "oferta limitowana".
7.  **Reguła Wartości:** Działa w parze z regułą niedostępności. Dążymy do maksymalizacji własnego zysku i chętniej walczymy o rzeczy, które postrzegamy jako bardziej wartościowe.

### Komunikacja Niewerbalna i Jej Interpretacja przez Maszyny

W interakcjach międzyludzkich ogromną rolę odgrywa komunikacja niewerbalna – to wszystko, co przekazujemy bez użycia słów.

[WSTAW ZDJĘCIE: 180.jpg]

*   **Komunikacja werbalna:** Oparta na słowie, na treści, którą wypowiadamy.
*   **Komunikacja niewerbalna:** Przekaz bezsłowny, na który składają się:
    *   **Mimika:** Wyraz twarzy.
    *   **Kinezjetyka:** Ruchy ciała, postawa.
    *   **Gesty:** Ruchy rąk.
    *   **Kontakt wzrokowy.**
    *   **Ton głosu, tempo mowy.**
    *   **Wygląd, ubiór.**

[WSTAW ZDJĘCIE: 181.jpg]

Co przerażające i fascynujące zarazem, współczesne algorytmy sztucznej inteligencji nauczyły się interpretować naszą komunikację niewerbalną. Kamery w naszych laptopach i smartfonach mogą analizować naszą mimikę w czasie rzeczywistym, gdy oglądamy treści w internecie. System może ocenić, czy dany filmik nas rozbawił, zasmucił czy znudził.

Facebook od lat eksperymentował z systemami, które na podstawie analizy treści postów i zachowań użytkownika potrafiły ocenić jego stan psychiczny i w razie wykrycia ryzyka np. samobójstwa, automatycznie sugerowały kontakt z linią wsparcia. Sztuczna inteligencja w asystentach głosowych potrafi analizować ton głosu i w przypadku wykrycia agresji, może zareagować w nieoczekiwany sposób, np. łącząc użytkownika z poradnią dla osób z problemami z panowaniem nad złością.

To otwiera nowe, niepokojące możliwości manipulacji. Skoro maszyna potrafi odczytać nasze podświadome reakcje i emocje, to może również nauczyć się generować treści, które wywołają w nas pożądany stan emocjonalny – np. skłonią nas do impulsywnego zakupu lub wpłyną na nasze poglądy polityczne. Atak przyszłości może nie być wymierzony w system komputerowy, ale bezpośrednio w biochemię mózgu pracownika, poprzez podsuwanie mu treści, które wytrącą go z równowagi i uczynią podatnym na manipulację.

### Czynnik Ludzki w Bezpieczeństwie – Podatności i Błędy

Czynnik ludzki jest źródłem zagrożeń zarówno w wyniku działań celowych (np. złośliwy pracownik), jak i niecelowych (błędy, niewiedza, zaniedbania).

[WSTAW ZDJĘCIE: 182.jpg]

Na tym slajdzie widzimy humorystyczną, ale trafną kategoryzację "przypadłości" pracowników, które mogą stanowić ryzyko dla bezpieczeństwa firmy. Mamy tu "Aktualizatora" (zbiera wszystko, co może prowadzić do zaśmiecenia dysków), "Antysystemowego anarchistę" (potencjalne zagrożenie wewnętrzne), "Kompresora" (może niechcący zarchiwizować i wynieść wrażliwe dane) czy "No-life'a" (ściągającego z sieci gry, które mogą zawierać złośliwe oprogramowanie). Działy HR, rekrutując pracowników na wrażliwe stanowiska (np. administratora systemów), powinny brać pod uwagę nie tylko certyfikaty i umiejętności techniczne, ale również cechy osobowości, które mogą stanowić podatność.

Najlepszą zasadą w projektowaniu bezpiecznych systemów jest, o ile to możliwe, **eliminowanie czynnika ludzkiego z krytycznych procesów** poprzez automatyzację.

[WSTAW ZDJĘCIE: 183.jpg]

Gra "Pokemon GO" była genialnym przykładem wykorzystania czynnika ludzkiego do masowego zbierania danych. Gracze, w zamian za wirtualne punkty, byli motywowani do chodzenia w różne, często niedostępne publicznie miejsca i robienia zdjęć otoczenia za pomocą swoich telefonów. W ten sposób, niemal za darmo, twórcy gry pozyskali ogromną bazę danych wizualnych z całego świata, docierając tam, gdzie samochody Google Street View nigdy by nie wjechały.

[WSTAW ZDJĘCIE: 184.jpg]

Przykład z Idea Banku, gdzie pracownik przez pomyłkę wysłał e-mail do wielu klientów, ujawniając w polu "Do:" adresy wszystkich odbiorców, doskonale ilustruje, jak prosty błąd ludzki może prowadzić do incydentu naruszenia danych. Analizując ten przypadek, winę można przypisać nie tylko pracownikowi (który mógł być źle przeszkolony lub po prostu zmęczony), ale przede wszystkim **działowi IT**. Dobrze skonfigurowany serwer pocztowy powinien mieć mechanizmy, które uniemożliwiają wysyłkę masowej korespondencji z widocznymi adresami w polu "Do:", automatycznie przenosząc je do pola "UDW" (Ukryte Do Wiadomości). To przykład, gdzie technologia powinna chronić przed ludzkim błędem.

[WSTAW ZDJĘCIE: 185.jpg]

Ten slajd dotyczy incydentu w banku BZ WBK (obecnie Santander). Atakujący, prawdopodobnie pozyskawszy wcześniej bazę adresów e-mail klientów, rozsyłali do nich wiadomości phishingowe z linkiem do fałszywej strony logowania. Celem było wyłudzenie danych dostępowych do bankowości elektronicznej.

[WSTAW ZDJĘCIE: 186.jpg]

Na kolejnym slajdzie widzimy, że atakujący poszli o krok dalej, próbując wyłudzić również pełne dane karty płatniczej, włącznie z kodem CVV. W 2016 roku, gdy dwuskładnikowa autoryzacja transakcji internetowych nie była jeszcze tak powszechna, takie dane pozwalały na dokonywanie płatności w internecie bez wiedzy właściciela karty.

[WSTAW ZDJĘCIE: 187.jpg]

Jednak prawdziwa przyczyna, która umożliwiła serię kradzieży, leżała gdzie indziej. Okazało się, że kilka miesięcy wcześniej bank dokonał zmiany w oprogramowaniu bankowości internetowej. Wprowadzono nową funkcję – możliwość płatności przez system Przelew24 **bez konieczności potwierdzania transakcji kodem SMS lub tokenem** do kwoty 10 000 zł. Z powodu błędu w skrypcie migracyjnym, wszystkim klientom, wbrew ich wcześniejszym ustawieniom, **domyślnie włączono tę niebezpieczną opcję**.

To kardynalny błąd w projektowaniu bezpieczeństwa. Zasadą powinno być "fail-secure" (w razie błędu system przyjmuje najbezpieczniejsze ustawienia), a nie "fail-open" (w razie błędu system przyjmuje najmniej bezpieczne ustawienia). Informatyk, który to zaprojektował, prawdopodobnie chciał ułatwić życie klientom, ale w rzeczywistości stworzył ogromną podatność, którą oszuści mogli wykorzystać.

[WSTAW ZDJĘCIE: 188.jpg]

Kolejny przykład, tym razem z mBanku. Po jednej z aktualizacji serwisu bankowego, w kodzie strony **po zalogowaniu** (czyli w strefie, która powinna być absolutnie sterylna i bezpieczna) znalazł się skrypt śledzący od zewnętrznej firmy analitycznej (Gemius). Jest to niedopuszczalne naruszenie zasad bezpieczeństwa.

[WSTAW ZDJĘCIE: 189.jpg]

Obecność takiego trackera stwarzała realne ryzyko. Firma Gemius, dzięki mechanizmowi *cookie matching*, mogłaby potencjalnie połączyć informacje o sesji użytkownika w banku (np. że właśnie się zalogował) z informacjami z innych stron, np. ze sklepu internetowego. Sklep mógłby wtedy uzyskać informację, że odwiedzający go klient jest również klientem mBanku, a w skrajnym przypadku, poprzez bardziej zaawansowane ataki, nawet poznać jego saldo. Bank przeprosił za błąd, tłumacząc, że skrypty zostały omyłkowo pozostawione po fazie testów. To kolejny dowód na to, jak ważna jest staranność i wyobraźnia w procesie tworzenia i wdrażania oprogramowania.

[WSTAW ZDJĘCIE: 190.jpg]

Ostatni z omawianych incydentów dotyczy strony Komisji Nadzoru Finansowego (KNF). W przeszłości strona ta nie korzystała z szyfrowania (działała po protokole HTTP, a nie HTTPS). Zostało to wykorzystane przez atakujących, którzy zmodyfikowali jeden z plików JavaScript na serwerze KNF. W wyniku tego, pracownik banku, który wchodził na stronę KNF, aby pobrać oficjalne wytyczne, był nieświadomie przekierowywany na złośliwy serwer (w tym przypadku w Szwajcarii i Indiach), z którego pobierany był zainfekowany kod. To pozwoliło atakującym na infekowanie komputerów wewnątrz sieci bankowych, które z natury ufają komunikacji z serwerem nadzoru finansowego.

### Podsumowanie – Holistyczne Podejście do Bezpieczeństwa

[WSTAW ZDJĘCIE: 191.jpg]

Ten schemat pokazuje słabe punkty systemu obiegu informacji. Zagrożenia mogą pojawić się na każdym etapie: w procesorze (błędy sprzętowe), na liniach komunikacyjnych (podsłuch), w oprogramowaniu (luki), w urządzeniach peryferyjnych, a także mogą być wprowadzone przez różnych aktorów: operatora, programistę, konserwatora, a przede wszystkim – użytkownika. Dlatego bezpieczeństwo musi być myślane w sposób holistyczny.

[WSTAW ZDJĘCIE: 192.jpg]

Ten diagram, pochodzący z normy dotyczącej zarządzania bezpieczeństwem informacji (PN-I-13335-1, odpowiednik ISO/IEC 27001), doskonale podsumowuje relacje między kluczowymi pojęciami:

*   **Informacja** jest naszym **aktywem**. Posiada **wartość**, która przyciąga **zagrożenia**.
*   **Zagrożenie** wykorzystuje **podatność** (słabość) w naszym systemie.
*   Wykorzystanie podatności przez zagrożenie prowadzi do powstania **ryzyka** (prawdopodobieństwa wystąpienia straty).
*   Aby zredukować ryzyko, wprowadzamy **działania** (zabezpieczenia).
*   Potrzeba wprowadzenia zabezpieczeń generuje **wymagania**, które musimy spełnić.

Kluczowe jest zrozumienie, że wartość informacji może być inna dla nas, a inna dla atakującego. Dane, które dla naszej firmy są umiarkowanie cenne, na czarnym rynku mogą być warte fortunę. Jeśli koszt przełamania naszych zabezpieczeń jest niższy niż wartość rynkowa tych danych, stajemy się atrakcyjnym celem.

[WSTAW ZDJĘCIE: 193.jpg]

Na zakończenie, pamiętajmy, że bezpieczeństwo powinno być budowane warstwowo, z wykorzystaniem wszystkich siedmiu warstw modelu odniesienia ISO/OSI. Implementacja zabezpieczeń tylko na jednej warstwie (np. tylko na warstwie aplikacji) jest niewystarczająca. Prawdziwą odporność daje połączenie różnych mechanizmów na różnych poziomach: od zabezpieczeń fizycznych (warstwa 1), przez szyfrowanie w sieci (warstwy 3 i 4), aż po uwierzytelnianie i autoryzację w aplikacjach (warstwa 7). Tylko takie wielowarstwowe podejście, uwzględniające technologię, procedury i człowieka, może zapewnić skuteczną ochronę w dzisiejszym, skomplikowanym cyfrowym świecie.