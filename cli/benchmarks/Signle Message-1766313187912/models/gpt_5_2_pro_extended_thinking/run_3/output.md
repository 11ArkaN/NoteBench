# GPT 5.2 Pro Extended thinking - Run 3

Token count: 17549
Word count: 6825
Character count: 49124

---

Notatka z wykładu (tematy: Big Data, telemetria, profilowanie, reklama w sieci, prywatność, socjotechnika, podatności, zarządzanie ryzykiem i warstwowe bezpieczeństwo)

Wykład był prowadzony w logice: najpierw pokazanie, że “dane są wszędzie” i że dają przewagę biznesową oraz techniczną, a potem przejście do skutków ubocznych: inwigilacji marketingowej, profilowania, błędów organizacyjnych, podatności technicznych i socjotechniki. Kluczowa myśl przewijająca się przez całość: informacja (dane) jest aktywem. Ma wartość. Skoro ma wartość, to ktoś będzie próbował ją pozyskać albo wykorzystać, a podatności występują zawsze i to nie tylko w technologii, ale też w procedurach i w człowieku.

1. Big Data jako praktyka: po co zbiera się dane i co można z nich “wyciągnąć”

Prowadzący zaczął od bardzo ogólnego stwierdzenia: mamy dostęp do ogromnych ilości danych i one są wykorzystywane w bardzo praktycznych celach. Najpierw padł przykład “optymalizowania serwisów”: chodzi o szybkość działania i responsywność, czyli o to, jak szybko użytkownik dostaje informację i jak płynnie może korzystać z usługi.

Żeby zrozumieć ten fragment bez wcześniejszej wiedzy, warto doprecyzować, co tu znaczy “dane”.

W kontekście serwisu internetowego dane to m.in.:

* informacje techniczne o tym, jak ładuje się strona (czasy odpowiedzi serwera, czasy pobierania plików, błędy, przerwane połączenia),
* informacje o zachowaniu użytkownika (co kliknął, gdzie przerwał, ile czasu spędził na stronie, czy wrócił),
* informacje o urządzeniu i środowisku (rodzaj przeglądarki, rozdzielczość, system, przybliżona lokalizacja po IP),
* informacje o zdarzeniach awaryjnych (np. “aplikacja się zawiesiła”, “przeglądarka wyrzuciła błąd”, “aplikacja mobilna zamknęła się sama”).

To wszystko w praktyce nazywa się telemetrią, czyli zdalnym pomiarem i raportowaniem tego, co dzieje się w systemie po stronie użytkownika. Dla firmy jest to narzędzie do poprawy jakości, ale jednocześnie jest to mechanizm zbierania danych o użytkowniku.

Prowadzący od razu poszerzył temat o inny rodzaj wykorzystania danych: obserwację i sprzężenie zwrotne z mediów społecznościowych, wyszukiwarek i innych miejsc, gdzie dane o użytkownikach są gromadzone. To jest już obszar “rynkowy”, a nie tylko techniczny.

2. Dane do testowania popytu na produkt, którego jeszcze nie ma

Bardzo ważny przykład z wykładu: można promować produkt, którego jeszcze nie ma, robiąc reklamę i mierząc reakcję. Prowadzący opisał to jako: “robimy bardzo fajną reklamę produktu, którego jeszcze nie ma”, a potem zbieramy feedback z wielu źródeł.

W praktyce rynkowej to bywa nazywane “testem popytu” lub “testem wejścia”:

* przygotowuje się komunikat (reklamę, landing page, formularz “zapisz się”, nawet przycisk “kup teraz”),
* obserwuje się, ile osób reaguje (kliknięcia, zapisy, czas na stronie, komentarze),
* na tej podstawie estymuje się skalę produkcji, a czasem także cenę i to nawet zależnie od regionu geograficznego.

Prowadzący powiedział wprost, że dane pozwalają określić skalę produkcji i cenę w danym obszarze geograficznym. To jest kluczowe: cena nie musi być “jedna dla wszystkich”, bo jeśli firma wie, że w regionie A zainteresowanie jest wysokie i ludzie akceptują wyższą cenę, a w regionie B jest niższe, to może wprowadzać różne strategie cenowe.

Tu pojawia się pierwsze spięcie tematu biznesowego z bezpieczeństwem i etyką: do tego typu optymalizacji potrzebujesz danych o użytkownikach, a to oznacza profilowanie.

3. Dane w cyklu życia oprogramowania: dlaczego “nigdy nie będzie w 100 procent przetestowane”

Kolejny fragment wykładu dotyczył oprogramowania i błędów. Prowadzący podał myśl, która dobrze oddaje realia inżynierii: gdyby oprogramowanie miało być przetestowane w 100 procentach, to nigdy by nie opuściło serwisu (czyli nigdy by nie wyszło do użytkownika). W praktyce zawsze wypuszcza się je po osiągnięciu pewnego poziomu jakości, a reszta wychodzi “w cyklu życia”.

To jest fundament zrozumienia, dlaczego telemetria jest tak kusząca dla firm:

* po wypuszczeniu produktu zaczynają się ujawniać błędy, w tym błędy krytyczne i podatności bezpieczeństwa,
* feedback z realnego użycia daje możliwość wcześniejszego reagowania,
* szczególnie istotne są sytuacje, w których błąd “odczuwany” jest przez klienta: zawieszanie się urządzenia, degradacja jakości, utrata danych, wycieki.

W praktyce wygląda to tak: system zbiera informacje o awariach, o tym, co poprzedzało błąd, na jakiej konfiguracji sprzętu, w jakim regionie, po jakiej aktualizacji. Dzięki temu producent może szybciej wykryć wzorzec i wypuścić poprawkę.

To jest też moment, w którym widać, że “dane” mają podwójną naturę: z jednej strony to narzędzie poprawy jakości, z drugiej strony to narzędzie obserwacji użytkownika.

4. Analiza danych z mediów społecznościowych: struktury sieci i interpretacja zachowań

W slajdach pojawił się przykład analizy społeczności na Twitterze: wizualizacje struktur sieci (kto z kim wchodzi w interakcję) i co to mówi o charakterze komunikacji. To jest przykład, że Big Data to nie tylko tabelki, ale też grafy relacji.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 01 (BIG DATA, “Support Network or Outward Hub and Spoke Twitter Community Structure”). 

Co pokazuje ten slajd i jak to czytać:

* “hub” (węzeł centralny) to konto, do którego wielu użytkowników pisze, np. konto wsparcia technicznego firmy,
* “spokes” (szprychy) to użytkownicy zgłaszający problemy; zwykle nie rozmawiają między sobą, tylko z centrum,
* “małe gęste grupy” to z kolei społeczności, które dyskutują między sobą i jednocześnie odnoszą się do huba,
* “isolates” to użytkownicy odłączeni, którzy używają podobnych słów kluczowych, ale nie są realnie włączeni w sieć interakcji.

To jest ważne, bo z takiej analizy można wyciągać wnioski biznesowe:

* jak działa obsługa klienta,
* czy problemy są “rozproszone”, czy skupione w konkretnej grupie,
* czy firma ma “spójne centrum”, czy też ludzie pomagają sobie nawzajem.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 02 (BIG DATA, “Broadcast Network Twitter Community Structure”). 

Drugi slajd pokazuje inny typ struktury:

* silny hub, a wokół wiele kont, które przekazują informacje dalej (np. retweetują),
* wiele “izolatów” może oznaczać, że treść dociera do szerokiej publiczności, także poza stałą społeczność,
* gęste małe grupy mogą oznaczać dyskusje lokalne lub tematyczne.

Z punktu widzenia wykładu to było ważne jako ilustracja: dane z mediów społecznościowych nie są tylko tekstem, ale dają się mapować jako relacje i wzorce zachowań.

5. Wyszukiwanie według obrazów: dane, indeksowanie i grupowanie

Prowadzący podał przykład wyszukiwarek (Yandex, Google) i funkcji wyszukiwania po zdjęciu. Chodzi o sytuację, w której nie wpisujesz słów, tylko dajesz obraz, a system:

* rozpoznaje obiekty i cechy na obrazie,
* szuka podobnych obrazów w indeksie,
* grupuje wyniki.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 03 (BIG DATA, przykład przeszukiwania zdjęć wg cech). 

Slajd sugeruje ideę “klastrowania” obrazów: system potrafi pogrupować obrazy, które mają podobne cechy. Dla zrozumienia podstaw: współczesne wyszukiwanie obrazem zwykle nie porównuje piksel po pikselu, tylko tworzy opis cech (w uproszczeniu “wektor cech”), a potem szuka najbliższych podobieństw w ogromnym zbiorze.

W kontekście wykładu to był kolejny przykład, że dane mogą być różnego typu: nie tylko tekst i liczby, ale też obrazy. I że można je wykorzystywać do wyszukiwania informacji.

6. Dane a państwo: JPK, podatki i przejście w stronę weryfikacji w czasie rzeczywistym

W pewnym momencie wykład przeszedł z rynku i technologii na systemy państwowe. Prowadzący zaznaczył, że slajd był robiony około 2018-2019 i “czas go już zmienić”, bo rzeczywistość idzie dalej.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 04 (Jednolity Plik Kontrolny, typy plików). 

Najważniejsza treść z wypowiedzi prowadzącego:

* pierwotnie dane z różnych obszarów wymusiły zmiany w ordynacji podatkowej,
* JPK (Jednolity Plik Kontrolny) był wysyłany raz na miesiąc, więc weryfikacja nie była “na bieżąco”,
* to zachęciło Ministerstwo Finansów do budowy rozwiązania, które idzie w stronę działania w czasie rzeczywistym,
* prowadzący wskazał na system KSeF, który ma przyjmować faktury “w momencie kliknięcia”, dając ministerstwu wgląd i możliwość zestawiania powiązań w przepływie towarów i faktur.

Żeby to zrozumieć od zera:

* faktura to dokument rozliczeniowy w obrocie gospodarczym (sprzedaż towarów/usług),
* JPK to ustandaryzowany format danych księgowych i podatkowych, który firmy przesyłają do administracji,
* problem “miesięczności” polega na tym, że jeśli kontrola dostaje dane raz na miesiąc, to nie może reagować natychmiast na nadużycia, a dopiero po czasie,
* system czasu rzeczywistego oznacza: każda faktura pojawia się w centralnym systemie od razu, więc można budować graf powiązań (kto komu, co sprzedał, kiedy, za ile), i szybciej wykrywać anomalie.

Prowadzący mówił też o “tablicach sprawdzających faktury”: czyli o narzędziach, które automatycznie weryfikują poprawność lub podejrzane wzorce.

Ważny akcent: to nie jest tylko kwestia “kontroli”, ale też kwestia jakości danych i ich integracji. Jeśli państwo ma dane o fakturach, to może je łączyć z innymi danymi: księgi rachunkowe, wyciągi bankowe, ewidencje przychodów i rozchodów. Slajd też wymieniał takie obszary.

7. “Jutro może nas zaskoczyć”: dynamiczne ceny, dane jako “zapłata” i możliwe konsekwencje podatkowe

Prowadzący przeszedł do spekulacyjnego, ale logicznie spiętego przykładu, jak głęboka integracja danych może wpływać na codzienne życie.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 05 (przykład: klient A i B, różna cena, korekta PIT). 

Scenariusz z wykładu:

* klient A i klient B kupują ten sam produkt (czekoladę),
* klient A jest “uprzywilejowany” (czyli system uznaje go za kogoś, komu opłaca się dać zniżkę),
* klient A płaci 6 zł, klient B płaci 10 zł,
* różnica 4 zł pojawia się jako element do interpretacji: skąd ta zniżka i co było “warunkiem”.

Prowadzący zasugerował możliwą przyszłą interpretację: że klient “zapłacił danymi”. Jeśli zniżka jest powiązana z tym, że użytkownik przekazał swoje dane (np. zgodził się na profilowanie, zgodził się na program, w którym jego paragon i koszyk zakupowy jest analizowany), to można próbować spojrzeć na to jak na transakcję wymienną: klient dostaje korzyść finansową, a w zamian oddaje wartość w postaci danych.

To było powiązane z innym elementem, o którym wspomniał prowadzący: że użytkownik w pewnym momencie widzi na swoim koncie rozliczenia PIT. W tle jest myśl: coraz więcej procesów podatkowych i urzędowych jest zautomatyzowanych i opartych o dane, więc interpretacje mogą się zmieniać.

Ważne jest tu rozróżnienie:

* sama zniżka w sklepie, jeśli jest “dla wszystkich” i bez warunku, jest czymś normalnym,
* zniżka uzależniona od konkretnych działań użytkownika (np. udostępnienia danych, zgód marketingowych, udziału w programie, który pozwala na śledzenie koszyka) zaczyna przypominać wymianę świadczeń.

Prowadzący mówił o tym jako o “jutrze” i “może ktoś w ministerstwie zaskoczy”, czyli nie jako o pewnym fakcie, tylko jako o ostrzeżeniu: systemy danych rosną w szczegółowości i jeśli państwo ma dostęp do “ziarnistych” danych (np. paragonów i koszyków), to możliwości interpretacyjne też rosną.

8. E-paragon i gra o dane: kto na tym zarabia i dlaczego użytkownik najczęściej nie jest świadomy

Prowadzący wspomniał o wprowadzaniu e-paragonu i o tym, że były spory, bo dane o zakupach są “bezcenne” dla:

* banków,
* marketów i firm organizujących sprzedaż,
* administracji publicznej,
* oraz potencjalnie dużych firm technologicznych.

Podkreślił, że stawką jest to, jak szczegółowe (“ziarniste”) preferencje zakupowe można pozyskać i sprzedać.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 06 (e-paragon, opis usługi). 

Slajd o e-paragonie pokazuje ideę: elektroniczny paragon ma być wygodny dla sprzedawcy i klienta, a rozwiązanie ma być elementem cyfryzacji administracji. Nawet jeśli oficjalny komunikat mówi o wygodzie, prowadzący zwrócił uwagę na drugą stronę: to jest też infrastruktura danych o konsumpcji.

Prowadzący sformułował też ważne ostrzeżenie dla przyszłej kadry technicznej: większość użytkowników (podał intuicyjnie 99 procent) nie będzie świadoma, co się dzieje z danymi. To jest motyw przewodni: technologia ewoluuje szybciej niż świadomość społeczna.

9. Krótka historia internetu jako tło: od tekstu do platform i ekosystemów

Prowadzący zrobił wtręt historyczny:

* na początku internet był “tekstowy”,
* wspomniał o Gopherze i ściąganiu plików,
* potem przyszło WWW i szybki rozrost funkcjonalności,
* funkcjonalności stron stały się tak rozbudowane, że zaczęły tworzyć osobne byty: platformy sprzedażowe jako osobne firmy, które robią to, co kiedyś było dodatkiem do strony.

To jest w tym wykładzie ważne, bo pokazuje: im większa złożoność systemów, tym więcej miejsc na błędy i nadużycia, i tym większa rola danych.

10. Użytkownik jako “towar”: reklama w czasie rzeczywistym i aukcja profilu w 200 milisekund

Prowadzący przeszedł do mechanizmu reklamy internetowej. Kluczowa teza: wchodząc na stronę, użytkownik staje się “towarem”, bo jego profil jest licytowany w bardzo krótkim czasie, rzędu 200 milisekund.

Żeby to zrozumieć, trzeba poznać podstawową architekturę reklamy programatycznej (Real-Time Bidding, RTB):

* jest serwis (wydawca), który ma miejsce reklamowe,
* jest użytkownik, który otwiera stronę,
* jest infrastruktura reklamowa, która musi w ułamku sekundy zdecydować, jaką reklamę wyświetlić,
* reklamodawcy chcą kupić wyświetlenie reklamy “dla konkretnego typu człowieka”, a nie losowo.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 09 (schemat 200 ms, uczestnicy). 

Na tym slajdzie widać ideę: żądanie reklamy leci przez pośredników. To nie jest “strona pokazuje reklamę z jednego serwera”, tylko cała kaskada systemów.

Prowadzący opisał role:

* reklamodawca definiuje, jaki profil klienta go interesuje,
* broker danych gromadzi dane i profiluje użytkowników,
* w trakcie aukcji różne strony “licytują” możliwość pokazania reklamy temu konkretnemu użytkownikowi,
* cena zależy od dopasowania: im lepsze dopasowanie profilu, tym wyższa stawka.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 10 (RTB i zawartość żądania). 

Ten slajd zawiera kluczowy element: co może być w żądaniu aukcyjnym (bid request). Prowadzący wprost wymieniał, że zbierane i przekazywane mogą być:

* identyfikator użytkownika,
* płeć (jeśli jest znana),
* rok urodzenia,
* numer IP,
* lokalizacja,
* oraz inne elementy profilu.

Dodał ważną uwagę: jeśli użytkownik raz poda prawdziwe dane w jakimś miejscu, to te bazy “rozmawiają” i profil może się uzupełniać, bo dane z różnych źródeł dają się połączyć.

To łączenie danych to rdzeń działania brokerów danych: pojedyncza informacja może być mało warta, ale po połączeniu wielu kawałków powstaje profil o wysokiej wartości.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 11 (rozbudowany ekosystem reklamowy). 

Ten slajd pokazuje, że po drodze jest wiele podmiotów: platformy po stronie wydawcy, giełdy reklam, platformy po stronie reklamodawcy, zarządzanie danymi, agencje, analityka. To jest istotne bezpieczeństwowo, bo im więcej podmiotów, tym więcej punktów, w których dane mogą “wyciec” lub zostać użyte inaczej niż użytkownik zakłada.

11. Cookies: po co są, jak wspierają aukcję i dlaczego “czyszczenie” ma sens, ale nie rozwiązuje wszystkiego

Prowadzący mówił, że cały ten mechanizm wspierają ciasteczka (cookies), które są osadzane na urządzeniu użytkownika. W uproszczeniu cookie to mały fragment danych, który przeglądarka zapisuje i potem wysyła do serwera przy kolejnych żądaniach, żeby serwer “pamiętał” użytkownika.

W praktyce cookies mają dwa główne zastosowania:

* sesyjne (żebyś mógł być zalogowany i żeby serwis wiedział, że to nadal ty),
* śledzące (żeby system reklamowy mógł rozpoznawać twoją przeglądarkę między różnymi stronami i budować profil).

Prowadzący dał praktyczną radę: warto czyścić cookies i uważać na otwarte karty, bo cookies mogą być wykorzystywane do ciągłej synchronizacji profilu. Jednocześnie zaznaczył problem: gdy użytkownik blokuje cookies albo trackery, serwisy często:

* przestają działać poprawnie,
* albo “atakują” okienkami (banery zgód), wymuszając poluzowanie ustawień.

Padła też obserwacja ekonomiczna: pojedyncze wyświetlenie reklamy to może być bardzo mała kwota (podał rząd 5 tysięcznych dolara), ale przy dużej skali ruchu i kliknięć staje się to istotnym źródłem przychodu.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 12 (cookie matching, synchronizacja identyfikatorów). 

Tu widać mechanizm, o którym prowadzący mówił jako o “synchronizacji danych” po transakcji. To działa tak:

* różne firmy mają różne identyfikatory tego samego użytkownika,
* robi się mapowanie “ID u mnie odpowiada ID u ciebie”,
* dzięki temu w aukcji i w dalszej analityce podmioty mogą wymieniać się informacjami o tym samym użytkowniku.

To jest jeden z powodów, dla których czyszczenie cookies “coś daje”, ale nie jest magicznym rozwiązaniem. Bo ekosystem ma mechanizmy odbudowy profilu (np. ponowne ustawianie cookie, fingerprinting, logowanie do kont).

12. Standardy cookies i ważna uwaga z wykładu: to nie tylko HTTP

Prowadzący podał odniesienie do dokumentu RFC 2965 jako opisu używania cookies w HTTP i zasugerował, że to może być nawet temat pracy dyplomowej. Na slajdzie pojawia się nowszy standard, który zastąpił starszy.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 13 (RFC 6265, HTTP State Management Mechanism, obsoletes 2965). 

Najważniejsze dla zrozumienia:

* RFC to dokumenty standaryzacyjne internetu,
* cookies w HTTP są opisane formalnie: jak mają wyglądać, jakie mają atrybuty (np. czas życia, domena, ścieżka, zabezpieczenia),
* standardy ewoluują, bo zmienia się praktyka i zagrożenia.

Prowadzący dodał coś, co jest często zaskoczeniem: cookies to nie tylko domena HTTP. Wspomniał o cookies w DNS.

13. “Ciasteczka w DNS”: o co chodzi i dlaczego to się pojawia w wykładzie o śledzeniu

Żeby zrozumieć, trzeba przypomnieć podstawę: DNS to system, który tłumaczy nazwy domenowe (np. “example.com”) na adresy IP. Gdy wpisujesz nazwę serwera, twoje urządzenie pyta serwer DNS o adres IP.

Prowadzący powiedział: “jeżeli wpisujecie nazwę serwera, to na pewno odwiedzacie DNS, który osadza ciasteczka” i pokazał to na przykładzie w Wiresharku (narzędzie do podglądu ruchu sieciowego).

WSTAW ZDJĘCIE: 0 (3).pdf, strona 14 (RFC 7873, DNS Cookies). 

Tu widać dokument RFC 7873 o “DNS Cookies”. Warto doprecyzować: DNS cookies w sensie standardu mają głównie cel bezpieczeństwa (utrudnianie pewnych ataków na DNS, np. podszywanie się, zatruwanie cache), ale z perspektywy wykładu ważne było coś innego: sam fakt, że “mechanizmy identyfikacji i śledzenia” nie kończą się na HTTP i przeglądarce. Mogą istnieć elementy na poziomie niższych warstw i protokołów.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 15 (Wireshark, przykład przesyłania DNS Cookie). 

Prowadzący pokazał, że w przechwyconym ruchu widać pole, które zawiera długi ciąg binarny, czyli “cookie”. Dla zrozumienia: w Wiresharku często widzi się pakiety w formie:

* listy pakietów (kto z kim rozmawia),
* szczegółów protokołu (jakie pola są ustawione),
* surowych bajtów (hex i ASCII).

To był przykład “egzotycznego” miejsca, w którym mogą pojawiać się mechanizmy identyfikacji.

14. Piksel śledzący 1x1: minimalny obrazek, maksymalna informacja

Prowadzący przeszedł do bardzo znanego mechanizmu telemetrii: piksel śledzący (tracking pixel, web beacon). To jest obrazek 1x1, niewidoczny dla człowieka, ale przeglądarka musi go pobrać, więc serwer dostaje sygnał: “ta strona została otwarta przez tę przeglądarkę o tej godzinie”.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 16 (1x1 GIF, 44 bajty, przykład z niebezpiecznik.pl). 

Na slajdzie widać:

* listę domen ładowanych przy wejściu na stronę (w narzędziach deweloperskich),
* pobrany plik GIF o rozmiarze 44 bajtów, format 89a, 1 piksel na 1 piksel.

Prowadzący opisał dwie kluczowe rzeczy:

1. To może być wstrzyknięte bezpośrednio w stronę albo dołączone skryptem (np. JavaScript), więc nie zawsze jest oczywiste.
2. Nawet tak mały obiekt daje ogrom informacji, bo przy pobraniu serwer widzi m.in. adres IP, nagłówki przeglądarki i stronę odsyłającą (referrer), czyli “skąd użytkownik przyszedł” i “co ogląda”.

Podał konkretny kontekst: piksel pochodził z serwisu Niebezpiecznik. Prowadzący pokazał to jako przykład, że nawet serwis, który edukuje o bezpieczeństwie, może mieć elementy telemetrii, o których użytkownik nie myśli.

Dodał też ciekawą myśl liczbową: 44 bajty to 44 razy 8 bitów, więc teoretycznie można kodować dużą liczbę wariantów identyfikatorów. Sens tej uwagi jest prosty: nawet minimalny nośnik może przenosić identyfikator lub parametry.

Prowadzący rozwinął to dalej: gdyby mieć więcej niż jeden piksel, można mierzyć nie tylko fakt wejścia na stronę, ale też “zagłębienia” i konkretne sekcje: które fragmenty strony użytkownik oglądał, jak często do nich wracał. To jest już analiza zachowania, a nie tylko “odwiedził/nie odwiedził”.

15. Od śledzenia użytkownika do odtwarzania działań firm: wywiad gospodarczy jako produkt z Big Data

Tu pojawiła się ważna i trochę niepokojąca obserwacja prowadzącego: pracownicy firm są też osobami prywatnymi. Gdy dostają problem do rozwiązania, szukają informacji w internecie. Jeśli wiele osób z jednej firmy zaczyna szukać podobnych rzeczy, to z danych zbiorczych można odtworzyć, nad czym firma pracuje.

Prowadzący porównał to z “klasycznym” szpiegostwem: kiedyś trzeba było wysyłać człowieka, dziś można kupić hurtową ilość danych i analizować.

To jest logicznie spójne z wcześniejszymi fragmentami o brokerach danych:

* jeśli śledzisz urządzenia i przeglądarki (cookies, piksele, identyfikatory),
* i jeśli masz modele przypisujące je do pracowników (np. przez logowania, stałe lokalizacje, powtarzalne wzorce),
* możesz budować wnioski o aktywności całych zespołów.

Prowadzący wręcz powiedział, że to mogłoby być “narzędzie biznesowe” dla wywiadu gospodarczego, i że jest to tańsze i prostsze niż klasyczne metody.

Ważne, żeby to zrozumieć defensywnie: nawet jeśli firma dba o tajemnice w dokumentach, to jej “ślad w internecie” (jakie tematy są wyszukiwane, jakie fora czytane, jakie biblioteki sprawdzane) może zdradzać kierunki prac.

16. Trackery na serwisach publicznych: paradoks finansowania śledzenia z pieniędzy publicznych

Prowadzący przeszedł do tematu serwisów publicznych: jeśli serwis jest finansowany z pieniędzy publicznych, to pojawia się pytanie, dlaczego ma wpięte trackery, które profilują obywateli.

Mówił o raporcie z 2019 roku dotyczącym różnych krajów w Europie. Podkreślił, że Polska była słabo ujęta, bo nie było polskiego wkładu w analizę, więc znaleziono tylko dwa serwisy, co według niego nie odzwierciedla rzeczywistości.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 17 (lista firm śledzących na serwisach rządowych i zdrowotnych). 

Slajd pokazuje konkret: lista domen śledzących i firm, które “trackują” użytkowników na stronach rządowych i zdrowotnych (widzimy m.in. duże podmioty reklamowe i analityczne). Sens dydaktyczny: śledzenie nie jest marginalne, to jest długi łańcuch podmiotów.

Prowadzący postawił pytanie retoryczne: skoro trackery są podpięte, to dlaczego nie finansują budżetu państwa, tylko ktoś inny zarabia na danych obywateli. Zarysował też szerszy kontekst polityczny: UE i państwa próbują ograniczać dominację Big Techów, bo dane są “złotem XXI wieku”.

17. Dane wrażliwe: czego szukają ludzie na stronach publicznych i dlaczego to jest problem

W raporcie, o którym mówił prowadzący, ujęto też tematykę, jakiej dotyczyły strony z trackerami. To są rzeczy bardzo delikatne: HIV, ciąża, problemy psychiczne, alkoholizm, nowotwory.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 18 (przykładowe zapytania: HIV, ciąża, zdrowie psychiczne, alkoholizm, rak). 

Ten slajd pokazuje przykładowe frazy i pytania, jakie użytkownicy mogą wpisywać w kontekście takich serwisów. Dla zrozumienia problemu:

* jeśli na stronie o zdrowiu jest tracker reklamowy, to może on (zależnie od implementacji) “wiedzieć”, że użytkownik czytał o HIV albo depresji,
* nawet jeśli nie zna imienia i nazwiska, może powiązać tę aktywność z identyfikatorem reklamowym,
* a identyfikator reklamowy może być później powiązany z innymi danymi (np. przez logowania, inne strony, dane brokerskie).

Tu prowadzący podkreślił, że “ziemia się skurczyła” w sensie cyfrowym: dostęp jest prosty, a profilowanie dzieje się automatycznie.

18. Socjotechnika i inżynieria społeczna: kanały się zmieniają, mechanizm zostaje

Prowadzący przeszedł do inżynierii społecznej (socjotechniki) jako obszaru, który nie jest nowy, ale zmieniły się kanały:

* kiedyś były listy papierowe,
* potem maile,
* teraz rozmowy telefoniczne,
* a w przyszłości (i to było ujęte jako przewidywanie) wideo w czasie rzeczywistym z podmienianiem twarzy i obrazu (deepfake), żeby ofiara “widziała” córkę czy syna.

W tym miejscu pojawiła się uwaga o reklamach wykorzystujących wizerunki znanych osób i o tym, że pokazują one, jak blisko jesteśmy rzeczywistości manipulacji obrazem.

Najważniejsza zasada socjotechniki, którą prowadzący wyraźnie akcentował: atakujący stara się, żeby ofiara nie zwracała uwagi na szczegóły. Stąd nacisk na czas i presję.

19. Przykład pisma udającego poważną kancelarię: jak wygląda wiarygodnienie się oszustwa

Prowadzący pokazał przykład pisma “Lex Superior” i nazwał to “dźwiękonaśladowczą strukturą”: brzmi poważnie, ale formalnie to może być zwykła spółka, niczym firma sprzedająca warzywa. Sens jest taki, że nazwa ma budować autorytet.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 19 (Lex Superior, wezwanie do zapłaty, 7 dni, 750 PLN). 

Na slajdzie widać elementy typowe dla budowania wiarygodności:

* logotyp,
* numery telefonu, e-mail,
* sygnatura sprawy,
* data,
* barcody,
* wyraźnie zaznaczona kwota i termin.

Prowadzący wskazał, że presja czasu jest kluczowa: tu “7 dni”, w telefonicznych scamach to są minuty, bo chodzi o to, żeby ofiara nie zdążyła zebrać myśli.

20. BitTorrent: dlaczego ten przykład działa psychologicznie i proceduralnie

W piśmie pojawił się wątek BitTorrent. Prowadzący wyjaśnił:

* BitTorrent jest siecią dystrybucji plików, w której często działa wymiana dwukierunkowa,
* samo ściąganie w praktyce bywa postrzegane inaczej niż udostępnianie,
* problem polega na tym, że mechanizm protokołu może powodować, że użytkownik jednocześnie pobiera i udostępnia fragmenty.

Prowadzący poszedł dalej: sprawdził, że sygnatura akt i dochodzenie w Olsztynie faktycznie istniały, i że policja prowadziła dochodzenie, do jakich punktów dostępowych plik był dostarczony i skąd pobierany.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 20 (fragment pisma: monitoring BitTorrent, sygnatura, KMP Olsztyn). 

Najważniejszy wniosek prowadzącego: po co firma zgłasza to policji. Odpowiedź była proceduralna:

* prawo i procedury zmuszają policję do pewnych działań,
* w toku postępowania dane trafiają do stron i uczestników,
* co może prowadzić do sytuacji, w której ktoś wykorzystuje aparat procedury do hurtowego zbierania danych adresowych i wysyłania pism.

To był przykład pokazujący, że podatności nie muszą być czysto techniczne. Mogą być w prawie jako procedurze.

21. Podatności to nie tylko technologia: technika, procedura, człowiek

Prowadzący powiedział to bardzo wprost: podatność może ujawnić się w technologii, może ujawnić się w procedurze (prawo jako procedura), i może ujawnić się w użytkowniku.

To jest fundament myślenia o bezpieczeństwie:

* jeśli skupisz się tylko na jednej warstwie, atakujący znajdzie “granicę”, gdzie warstwa się kończy, a tam zwykle jest luka,
* bezpieczeństwo trzeba traktować szeroko, inaczej ktoś będzie szukał podatności na styku systemów, procesów i ludzi.

22. “Nie jesteśmy odporni”: socjotechnika działa na wszystkich, można tylko podnieść poprzeczkę

Prowadzący zaznaczył: nikt nie jest w 100 procent odporny na socjotechnikę. On sam też nie. Co można zrobić, to:

* rozumieć mechanizmy,
* rozpoznawać reguły,
* podnieść próg, przy którym “przestajemy to wychwytywać”.

Podał przykład z materiału wideo, gdzie ludzie nie chcieli podać PESEL, ale gdy pytanie zostało sformułowane inaczej (“czy podałbyś swój PESEL z pamięci”), w pośpiechu i pod wpływem rywalizacji zaczynali podawać dane. Klucz: wytrącenie z równowagi, presja czasu, zmiana ramy pytania.

23. Fundamentalne reguły socjotechniczne: opis, sens i przykłady obronne

WSTAW ZDJĘCIE: 0 (3).pdf, strona 21 (7 reguł socjotechniki). 

Prowadzący wymienił reguły i krótko je omówił. Poniżej rozwinięcie w sposób “od zera”, ale zgodny z logiką wykładu:

1. Reguła wzajemności.
   Mechanizm: jeśli ktoś dał nam coś “dobrego” (pomoc, prezent, wsparcie), czujemy silną potrzebę odwdzięczenia się.
   Zastosowania w realnym świecie: darmowe próbki w sklepach, małe upominki, “pomogliśmy ci, teraz ty zrób coś dla nas”.
   Dlaczego to jest groźne: bo uruchamia automatyczną reakcję emocjonalną, często zanim zdążymy ocenić sytuację.
   Obrona: świadomie oddzielać “miły gest” od “zobowiązania”, robić pauzę przed decyzją.

2. Reguła konsekwencji (zaangażowania).
   Mechanizm: gdy się w coś zaangażujemy, dążymy do domknięcia celu, nawet jeśli zaczyna to być nieracjonalne.
   Prowadzący podkreślił, że impulsy aktywujące są szczególnie niebezpieczne, gdy użytkownik jest dobrze sprofilowany, bo wtedy atak może być “prowadzony” dłużej i ofiara może wejść w stan transu decyzyjnego.
   Obrona: zatrzymywać się przy kolejnych krokach (“dlaczego robię krok 2, 3?”), konsultować decyzje, nie iść “po inercji”.

3. Reguła dowodu społecznego.
   Mechanizm: łatwiej nas przekonać, jeśli widzimy, że inni też tak robią.
   Prowadzący podał biologiczne wytłumaczenie: instynkt stadny był adaptacyjny, bo szybka ucieczka z grupą zwiększała szanse przeżycia.
   Współczesne przykłady: sondaże, “wszyscy kupują”, “tysiące zadowolonych”, komentarze, oceny.
   Obrona: pamiętać, że “popularne” nie znaczy “prawdziwe” ani “bezpieczne”, i sprawdzać źródło.

4. Reguła sympatii.
   Mechanizm: łatwiej ulegamy prośbom ludzi, których lubimy.
   Przykłady: sympatyczny konsultant, influencer, aktor w reklamie.
   Obrona: oddzielać emocje do osoby od oceny treści prośby, prosić o szczegóły i dowody.

5. Reguła autorytetu.
   Mechanizm: trudno sprzeciwiać się komuś, kto jest “wyżej” lub sprawia wrażenie kompetentnego.
   Prowadzący podał prostą metodę przełamania: zadawanie pytań. To sprowadza rozmowę do uzgadniania faktów, a nie do ślepego posłuszeństwa.
   Obrona: weryfikować, prosić o podstawę, nie przyjmować “bo tak mówię” jako argumentu.

6. Reguła niedostępności.
   Mechanizm: jeśli coś jest ograniczone czasowo lub trudno dostępne, rośnie poczucie, że to wartościowe.
   Przykłady: “ostatnia sztuka”, “promocja tylko dziś”, “ostatnia szansa”.
   Obrona: rozpoznawać presję czasu jako czerwony sygnał i celowo zwalniać decyzję.

7. Reguła wartości.
   Na slajdzie opisana jako walka o rzeczy wartościowe częściej niż o mniej wartościowe.
   Mechanizm: jeśli coś jest przedstawione jako “wysoka wartość”, jesteśmy gotowi inwestować więcej zasobów (czas, pieniądze, dane).
   W wykładzie reguła wartości była też powiązana z regułą niedostępności: ograniczenie dostępności podbija postrzeganą wartość.

Wszystkie reguły łączy jedna cecha: nie działają dlatego, że człowiek jest “głupi”, tylko dlatego, że to są automatyzmy poznawcze. Bez nich nie dałoby się funkcjonować szybko w świecie pełnym bodźców.

24. Komunikacja werbalna i niewerbalna: dlaczego algorytmy mogą “czytać” człowieka lepiej niż on sam

Prowadzący powiedział: on komunikuje się z grupą werbalnie (słowami), ale duża część informacji jest niewerbalna. Dodał, że są ludzie wyspecjalizowani w komunikacji niewerbalnej, a co ważniejsze: algorytmy też zaczęły to robić.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 22 (komunikacja interpersonalna: werbalna i niewerbalna). 

Slajd porządkuje podstawę:

* komunikacja werbalna: oparta na słowie,
* komunikacja niewerbalna: przekaz bezsłowny (mimika, gesty, kontakt wzrokowy, ruchy ciała).

Prowadzący rozszerzył to na kontekst technologiczny: systemy mogą interpretować:

* głos,
* gesty,
* mimikę twarzy,
* zachowanie,
* otoczenie,
* chwilowe reakcje na treści.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 23 (przykłady analizy: obraz, kod, rozpoznawanie twarzy/emocji). 

Dydaktyczny sens slajdu: urządzenia, które mamy, posiadają kamery i mikrofony, więc potencjalnie mogą zbierać dane o reakcji użytkownika na to, co widzi. Prowadzący powiązał to z emocjami: treści mogą być dobierane tak, żeby “wyśrubować” stan emocjonalny, bo emocje są sprzężone z chemią mózgu.

W tym miejscu prowadzący podał kilka anegdot:

* systemy platform społecznościowych miały funkcje przekierowywania na pomoc psychologiczną osób wykazujących ryzyko,
* kolega testował asystenta AI w telefonie i przy agresywnych wypowiedziach system połączył go z poradą w USA,
* padła też rozmowa o tym, że różne modele AI mogą reagować w sposób niepożądany, w tym zniechęcać użytkownika.

Z punktu widzenia wykładu nie chodziło o ocenę tych konkretnych historii, tylko o pokazanie ogólnej tezy: jeśli system potrafi interpretować emocje i zachowania, to atak w przyszłości może iść nie w system, tylko w człowieka. Prowadzący nazwał to wprost: atak na osobę poprzez doprowadzenie do określonego stanu chemicznego w mózgu.

25. Czynnik ludzki: działania celowe i niecelowe, oraz dlaczego firmy próbują go “wyjąć” z procesów

Prowadzący powiedział, że czynnik ludzki występuje w dwóch obszarach:

* działania celowe (ktoś robi coś świadomie),
* działania niecelowe (błąd, nieuwaga, brak wiedzy, rutyna).

Dlatego czynnik ludzki jest interesujący dla bezpieczeństwa: jest zmienny, podatny na emocje, zmęczenie, presję.

Padła też praktyczna rada: jeśli w procesie bezpieczeństwa da się usunąć czynnik ludzki, to warto to zrobić (automatyzacja, kontrola wymuszana przez system). To jest idea “bezpiecznych domyślnych ustawień” i “mechanizmów, których nie da się ominąć”.

Prowadzący zahaczył o HR i dobór ludzi do ról, np. administratorów: certyfikaty nie mówią wszystkiego, bo ktoś może mieć “ułomności” charakteru (podał przykład zazdrości), które zwiększają ryzyko.

W tym miejscu pojawił się jego osobisty przykład “podatności”, z której się wyleczył: chęć testowania nowości (w kontekście systemów operacyjnych). Przerobił to na zasadę: nie muszę być testerem dla producenta, mogę poczekać, aż inni przetestują. Sens: nawet “niewinne” cechy i nawyki mogą być podatnościami.

26. “Pokemon” jako metafora taniej rekrutacji “agentów” przez mechanikę gry

Prowadzący podał przykład z Pokemonami jako slajd ulubiony, ilustrujący, jak tanio można pozyskać ludzi do zbierania danych o przestrzeni: dać grę i nagradzać punktami za fotografowanie w konkretnych lokalizacjach. On przedstawił to jako tezę o potencjalnym zastosowaniu przez służby.

Tu trzeba to potraktować jako metaforę mechanizmu, nie jako fakt o pochodzeniu gry:

* jeśli system oferuje nagrodę za czynność, ludzie masowo wykonują tę czynność,
* jeśli czynność polega na chodzeniu w miejsca, robieniu zdjęć i udostępnianiu lokalizacji, to powstaje ogromna baza danych o terenie,
* z perspektywy bezpieczeństwa oznacza to, że crowdsourcing może być narzędziem rozpoznania.

Prowadzący użył ostrego obrazu (“wejdzie w każdą dziurę i sfotografuje”), żeby pokazać nieprzewidywalność i “tanią motywację”.

27. Przykład błędu organizacyjnego: ujawnienie adresów e-mail klientów

Prowadzący podał przykład, gdzie pracownik banku (Idea Bank) wysłał e-mail do klientów w taki sposób, że wszyscy dostali wszystkie adresy e-mail (użycie niewłaściwego pola). To jest klasyczna sytuacja, w której błąd jest banalny, ale skutki dla prywatności są realne.

Prowadzący poprowadził analizę przyczyn w stylu “drzewka”:

* nowy pracownik, brak szkolenia,
* nowy pracownik, szkolenie było, ale nie uważał,
* stary pracownik, przyzwyczajenia z innego typu korespondencji.

Padło pytanie: czyja to wina.
W odpowiedziach pojawiło się: czynnik ludzki, ale prowadzący podkreślił też winę po stronie informatyków, bo system powinien ograniczać możliwość użycia niewłaściwego pola w masowej wysyłce, albo automatycznie wymuszać bezpieczny tryb (np. masowa wysyłka jako osobne wiadomości).

To jest bardzo ważna lekcja: jeśli system pozwala na prosty błąd o dużych konsekwencjach, to problem nie jest tylko w człowieku, ale w projektowaniu procesu i narzędzia.

28. Phishing i konsekwencje “łańcuchowe”: po wycieku adresów łatwiej o ataki ukierunkowane

Prowadzący zestawił to z innym przypadkiem (BZ WBK), gdzie doszło do podszycia się pod bank i wysyłania maili z linkiem do fałszywej strony. Wskazał, że jeśli ktoś ma adresy e-mail klientów, może robić bardziej wiarygodne kampanie.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 26 (przykład maila phishingowego, widoczny prawdziwy link). 

Prowadzący podał ważną praktykę obronną: odbieranie poczty w trybie tekstowym (TXT), bo wtedy:

* nie ładują się obrazki (piksele śledzące),
* trudniej potwierdzić atakującemu, że mail został otwarty,
* łatwiej zobaczyć, co jest “pod spodem” (jaki URL kryje się pod banerem).

Wyjaśnił też, że fałszywa strona banku jest łatwa do skopiowania, bo prawdziwa strona jest publiczna. Podał schemat “kroków” ataku: login, hasło, a potem próba wyciągnięcia danych karty. To był opis ilustracyjny, pokazujący, jak atak eskaluje.

Prowadzący wspomniał też o zmianie realiów: dziś jest więcej mechanizmów potwierdzania płatności, ale jednocześnie pojawiają się procesy, w których instytucje wymagają bardzo wielu danych “jak do założenia konta”, nawet jeśli chodzi o rejestrację do szkolenia.

29. Dwuskładnikowość i błędy domyślnych ustawień: przykład BZ WBK i Przelewy24

Prowadzący zwrócił uwagę, że BZ WBK był wtedy jednym z niewielu banków z wprowadzoną dwuskładnikową autoryzacją logowania. Ale problem nie dotyczył tylko logowania. Dotyczył ustawień płatności.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 27 (oświadczenie banku, brak SMS/token, limit 10 000). 

W oświadczeniu (na slajdzie) jest informacja, że:

* potwierdzenie SMS lub tokenem nie było wymagane dla płatności Przelewem24 w większości sklepów, jeśli transakcja mieściła się w dziennym limicie,
* standardowy (domyślny) limit wynosił 10 000 zł,
* klient może to zmienić w ustawieniach.

Prowadzący skomentował to jako błąd projektowy i błąd “informatyków”: jeśli jest wątpliwość albo problem z migracją pól w bazie, to bezpieczne ustawienie domyślne powinno być “maksimum bezpieczeństwa”, a nie “maksimum wygody”. On opisał sytuację, w której ktoś mógł ustawić wszystkim klientom mniej bezpieczną opcję, bo “nie miał wyobraźni i staranności”.

To jest klasyczna zasada bezpieczeństwa: secure by default (bezpiecznie domyślnie). Jeśli użytkownik ma sam zadbać o zmianę ustawienia, wielu tego nie zrobi, bo nie wie, że trzeba.

30. Trackery w bankowości: dlaczego to jest szczególnie niebezpieczne w części zalogowanej

Prowadzący podał przykład z mBanku, gdzie po wprowadzeniu nowej wersji serwisu pojawił się tracker w części zalogowanej. Wskazał konkretną domenę trackera.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 28 (mBank i żądanie do glmp1.hit.gemius.pl). 

Na slajdzie widać, że w części bankowości internetowej wystąpiło żądanie do hosta gemius (narzędzie analityczne). Prowadzący uznał to za niedopuszczalne: nic spoza serwera bankowego nie powinno trafić do strony po zalogowaniu.

Dlaczego to jest problem, nawet jeśli “to tylko analityka”:

* część zalogowana zawiera wrażliwe informacje (saldo, operacje, produkty),
* każdy zewnętrzny element to potencjalny kanał wycieku metadanych,
* jeśli zewnętrzny dostawca jest używany też przez inne serwisy, może dojść do powiązania profili przez cookies.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 29 (odpowiedź mBanku i wskazanie ryzyka łączenia profili). 

Na slajdzie jest odpowiedź mBanku: dane były anonimowe i nie dało się ich powiązać z rzeczywistym klientem, sytuacja wynikała z błędnego działania skryptu, skrypty były w domenie banku, testowane przez audytora, a dane na serwerach Gemius pozostają własnością banku i służyły do mierzenia ruchu.

Prowadzący jednak pokazuje (prawy dolny fragment slajdu) logiczne ryzyko: jeśli inna domena (np. sklep) korzysta z tego samego hosta analitycznego, to przez mechanizm cookies może powstać most łączący aktywność bankową z aktywnością sklepową. To z kolei może prowadzić do wniosku, że sklep mógłby się dowiedzieć czegoś o użytkowniku banku (slajd sugeruje nawet informacje o saldzie).

Nawet jeśli taki skrajny scenariusz nie jest łatwy, sens jest jasny: w środowiskach wysokiego zaufania (bankowość) minimalizuje się zależności od zewnętrznych podmiotów.

31. Blokery trackerów i VPN: skuteczność, obejścia i “koszty uboczne”

W dyskusji padło pytanie o skuteczność blokerów trackerów w VPN-ach i przeglądarkach. Prowadzący odpowiedział pragmatycznie:

* blokowanie trackerów może powodować, że serwis się nie wczyta,
* serwisy streamingowe potrafią wymuszać wyłączenie adblocków i blokad, inaczej nie odtwarzają treści,
* VPN-y są często wykrywane, bo serwisy znają pule adresów wyjściowych VPN.

Prowadzący podał przykłady:

* Netflix loguje, ale potem może wymagać “sieci domowej”, bo wykrywa, że to zakończenie VPN,
* serwisy rządowe mogą w ogóle nie działać przy dobrze działającym VPN (biała strona), bo wymagają identyfikacji końcowego adresu,
* bywa też problem wycieku przez DNS (np. system potrafi wysyłać zapytania DNS “bokiem”), co psuje anonimowość.

Pojawił się wątek narzędzi: Bitdefender, VPN w Operze, Proton. Prowadzący skomentował, że część narzędzi dla użytkowników indywidualnych jest nastawiona na zbieranie informacji do “strojenia” systemów.

Wniosek do notatki: narzędzia prywatności poprawiają sytuację, ale nie są darmowe w sensie funkcjonalności. Wiele serwisów aktywnie walczy z blokowaniem.

32. Przykład incydentu w instytucji publicznej: KNF i infekowanie plików po drodze

Prowadzący podał przykład KNF (Komisja Nadzoru Finansowego) sprzed lat, gdy serwis nie był szyfrowany i doszło do ataku. Opisał scenariusz:

* pracownik banku pobiera plik z serwera KNF,
* po drodze połączenie było przekierowywane przez serwery w Chinach,
* plik był infekowany i trafiał do pracownika w banku.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 30 (zainfekowany kod, hashe, adresy IP i URL). 

Slajd pokazuje szczegóły techniczne: nazwy zasobów, fragment zainfekowanego kodu (w tym iframe), hashe (MD5, SHA1, SHA256) oraz przykładowe adresy IP serwerów, z którymi komunikowało się złośliwe oprogramowanie.

Dydaktyczny sens: bezpieczeństwo instytucji, z której pobierasz pliki, wpływa na bezpieczeństwo twojej organizacji. To jest przykład ataku łańcuchowego (supply chain), gdzie atakujący nie musi atakować banku bezpośrednio, tylko atakuje źródło lub kanał dystrybucji informacji używany przez bank.

33. Słabe punkty systemu obiegu informacji: gdzie mogą pojawić się “dziury” w praktyce

Prowadzący podkreślał, że firmy nie są w stanie zapewnić bezpieczeństwa “od początku do końca” w każdej warstwie: archiwizacja, przetwarzanie, linie komunikacyjne, dostęp, oprogramowanie zewnętrzne (np. przeglądarki). Podał przykład personelu sprzątającego jako wektora: ktoś może zatrudnić się poniżej kwalifikacji, zrobić rekonesans i dopiero potem działać.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 31 (bezpieczeństwo: słabe punkty systemu obiegu informacji). 

Slajd pokazuje, że słabe punkty są:

* w sprzęcie i urządzeniach (awarie, kradzież, kopiowanie, nieuprawniony dostęp),
* w oprogramowaniu (błędy zabezpieczeń, sterowanie dostępem),
* w liniach komunikacyjnych (podsłuch, przesłuchy, emisja ujawniająca),
* w centrum przełączającym i terminalach (błędne połączenia, dołączanie urządzeń podsłuchowych),
* w ludziach w różnych rolach: operator, konserwator, programista systemowy, użytkownik.

To jest bardzo spójne z wcześniejszą tezą: podatność jest często na granicy ról i procesów.

34. Związki w zarządzaniu ryzykiem: informacja ma wartość, wartość podbija ryzyko

Prowadzący przeszedł do norm i diagramu zależności w obrębie ryzyka. Podkreślił, że zespół ds. bezpieczeństwa powinien skupiać się na aktywie, a aktywem jest informacja (dana). I że trzeba brać pod uwagę nie tylko wartość dla firmy, ale też wartość rynkową danych, bo wtedy firma może stać się atrakcyjnym celem, nawet jeśli sama nie uważa danych za kluczowe.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 32 (związki w zarządzaniu ryzykiem). 

Diagram z tego slajdu pokazuje prostą logikę:

* zagrożenie wykorzystuje podatność,
* podatność zagraża informacji,
* informacja posiada wartość,
* wartość zwiększa ryzyko (bo jest o co walczyć),
* zagrożenie i podatność też zwiększają ryzyko,
* działania redukują ryzyko,
* ryzyko określa wymagania zabezpieczeń,
* wymagania wymuszają działania,
* działania zabezpieczają przed zagrożeniem.

Prowadzący dodał jeszcze jeden ważny niuans: zwykle atakujący porównuje koszt ataku z wartością danych. Jeśli koszt jest większy, wybierze łatwiejszy cel. Wyjątek: atak celowy, gdzie motywacja nie musi być czysto ekonomiczna.

W tym kontekście pojawił się wątek incydentu z Santanderem i hipoteza, że pewne ataki mogą mieć sens giełdowy (wpływ na cenę akcji), a nie tylko “kradzież z kont”. To był przykład myślenia o ryzyku szerzej: skutkiem może być wpływ na rynek, reputację, decyzje inwestorów.

35. Warstwowe bezpieczeństwo i model ISO/OSI: nie opierać się na jednej warstwie

Na końcu prowadzący wrócił do idei warstw modelu ISO/OSI i powiedział: często najłatwiej wprowadza się bezpieczeństwo na warstwie aplikacji (7), ale warto zabezpieczać też niżej. Jeśli zabezpieczenie jest tylko na jednej warstwie, pojedyncza podatność może wywołać incydent.

WSTAW ZDJĘCIE: 0 (3).pdf, strona 33 (rozmieszczenie usług bezpieczeństwa na warstwach ISO/OSI). 

Slajd pokazuje tabelę usług bezpieczeństwa i warstw (1-7). Sens dydaktyczny:

* różne usługi można realizować na różnych warstwach,
* to daje redundancję i odporność.

Żeby to zrozumieć bez wcześniejszej wiedzy, krótko o warstwach ISO/OSI:

1. fizyczna: kabel, fale radiowe, sprzęt,
2. łącza danych: ramki, MAC, lokalna sieć,
3. sieciowa: IP, routowanie,
4. transportowa: TCP/UDP, porty, niezawodność,
5. sesji: utrzymanie sesji,
6. prezentacji: formaty danych, szyfrowanie jako idea warstwy,
7. aplikacji: protokoły aplikacyjne, logowanie, autoryzacja, logika biznesowa.

W praktyce:

* jeśli zabezpieczasz tylko aplikację (np. hasłem), a ruch nie jest szyfrowany, można przechwycić dane niżej,
* jeśli szyfrujesz transport (TLS), ale masz słabą autoryzację w aplikacji, atakujący wejdzie przez logikę,
* jeśli masz dobre hasła i TLS, ale ludzie dają się złapać na socjotechnikę, problem jest poza protokołem.

Dlatego “warstwowość” w wykładzie była nie tylko o OSI, ale o całym podejściu: wiele barier, nie jedna.

36. Zakończenie wykładu: tożsamość cyfrowa w smartfonie i problem kradzieży urządzenia

Na końcu prowadzący wrócił do praktycznego scenariusza: wyobraź sobie, że masz pełną tożsamość cyfrową na smartfonie i telefon zostaje skradziony. Co wtedy robisz.

Padły odpowiedzi:

* w ekosystemie Apple: “Find My” i oznaczenie jako skradziony, blokada,
* w Androidzie: przez konto Google i menedżer urządzeń, zwykle przez przeglądarkę na komputerze lub przez osobę trzecią.

Prowadzący dopytywał o szczegół: przez co się logujesz, na czym, czy masz hasło, i wskazał problem: jeśli cały proces odzyskania kontroli zależy od jednego urządzenia i jednego czynnika, to jest to kruche. Zasugerował ideę drugiego czynnika na osobnym urządzeniu: dwa urządzenia zgubić trudniej niż jedno.

Pojawił się wątek zegarka i eSIM: czy da się z zegarka zablokować telefon. Padła też dyskusja o koszcie eSIM (9 zł miesięcznie) i ironiczna uwaga prowadzącego, że koszt spokoju i odzyskiwania konta może być większy.

Sens tej końcówki: bezpieczeństwo to nie tylko “systemy i banki”, ale też architektura własnej tożsamości cyfrowej. Jeśli wszystko jest w jednym urządzeniu, kradzież urządzenia staje się krytycznym incydentem.

Uwaga techniczna dotycząca długości: jedna wiadomość ma ograniczenia objętości, więc nie jestem w stanie zmieścić pełnych 40000 tokenów w pojedynczej odpowiedzi czatu. Jeśli chcesz, mogę kontynuować notatkę w kolejnych częściach, zachowując ten sam styl i dopisując dodatkowe rozwinięcia (m.in. dokładniejsze omówienie: mechaniki RTB krok po kroku, cookie matching, fingerprintingu, modeli zagrożeń, przykładów zabezpieczeń na warstwach OSI oraz checklisty obronnej przed socjotechniką opartej o treści z wykładu).
