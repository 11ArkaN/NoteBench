# GPT 5.1 Extended thinking - Run 2

Token count: 15379
Word count: 5904
Character count: 43423

---

Poniżej masz rozbudowaną notatkę z wykładu. Opiera się ona przede wszystkim na transkrypcji oraz na slajdach z pliku pdf, w których pojawiają się kolejne obrazy. Odwołania do slajdów zaznaczam w tekście w nawiasach, np. `[zdjęcie_4: slajd z JPK]`. Możesz potem wstawić tam odpowiednie zdjęcie w kolejności z wykładu. 

---

## 1. Big Data i wykorzystanie danych w praktyce

Współczesne systemy informatyczne generują ogromne ilości danych. Są to logi z serwisów internetowych, dane o zachowaniu użytkowników, informacje z mediów społecznościowych, wyszukiwarek, systemów płatności, urządzeń IoT, systemów księgowych, kas fiskalnych i wielu innych źródeł. Tak duże zbiory określa się mianem Big Data.

Kluczowa cecha Big Data nie polega tylko na ilości danych, ale na tym, że:

* są zbierane na bieżąco (często w czasie rzeczywistym),
* pochodzą z wielu różnych źródeł,
* są różnego typu (tekst, liczby, obrazy, nagrania),
* można je łączyć i analizować w celu uzyskania nowych informacji.

Na wykładzie podkreślono, że jeden przykład użycia takich danych wystarcza, aby w pełni zrozumieć ich znaczenie. Przykład ten dotyczy optymalizacji serwisów internetowych.

### 1.1. Optymalizacja serwisu www pod kątem szybkości i responsywności

Każde wejście użytkownika na stronę może być logowane: kiedy wszedł, jakie zasoby pobrał, ile czasu zajęło wczytanie, z jakiego urządzenia i przeglądarki korzystał, czy nastąpiły błędy. Analizując takie dane dla tysięcy czy milionów odsłon można:

* wykryć, które elementy serwisu spowalniają ładowanie,
* sprawdzić, jak różne regiony świata wpływają na czas odpowiedzi,
* zaplanować umieszczenie serwerów i CDN w miejscach, z których jest najwięcej ruchu,
* zidentyfikować błędy, które realnie dotykają użytkowników, a nie tylko te wykryte w testach.

Dane produkcyjne mają tę zaletę, że pochodzą z prawdziwych zachowań ludzi, a nie z ograniczonych scenariuszy testowych. Dzięki Big Data można więc optymalizować serwisy tak, aby użytkownik możliwie szybko uzyskiwał odpowiedź.

### 1.2. Dane z mediów społecznościowych i wyszukiwarek jako sprzężenie zwrotne

Kolejnym ważnym wykorzystaniem danych jest obserwacja mediów społecznościowych, wyszukiwarek oraz innych miejsc, gdzie użytkownicy spontanicznie zostawiają informacje o swoich potrzebach i odczuciach. Analizuje się:

* jakie hasła ludzie wpisują w wyszukiwarkę,
* jakie produkty komentują,
* jakie posty lajkują,
* jakie filmiki oglądają i do końca, a jakie wyłączają po kilku sekundach.

Tego typu dane są używane m.in. do:

* optymalizacji reklam,
* testowania koncepcji produktu, który jeszcze nie istnieje,
* sprawdzania, jakie cechy produktu (cena, opakowanie, funkcje) budzą największe zainteresowanie.

Na slajdach widać sieci powiązań użytkowników na Twitterze, które pokazują, jak dane mogą być analizowane w kontekście relacji pomiędzy ludźmi. Jedna z grafik pokazuje sieć wsparcia (support network), w której wokół głównego konta (np. działu obsługi klienta) gromadzą się użytkownicy kontaktujący się z nim w sprawach technicznych lub reklamacji [zdjęcie_1: struktura "Support Network" na Twitterze]. Druga grafika pokazuje strukturę sieci typu broadcast, w której jedno lub kilka kont nadaje, a wiele kont głównie odbiera komunikaty, niekoniecznie wchodząc w interakcje [zdjęcie_2: "Broadcast Network Twitter Community"].

Trzecia ilustracja to przykład projektu DARPA, gdzie widać setki miniaturek twarzy uporządkowanych w duże siatki. Celem jest wyszukiwanie osób na podstawie zdjęć oraz ich cech wizualnych [zdjęcie_3: plansza z setkami miniaturek twarzy]. Pokazuje to, że Big Data to nie tylko tekst i liczby, ale także masowe przetwarzanie obrazów.

---

## 2. Dane w systemach podatkowych: JPK, KSeF, e-paragon i wpływ Big Data na fiskusa

W Polsce intensywne wykorzystywanie danych pojawiło się także w administracji skarbowej. Początkowo wprowadzono Jednolity Plik Kontrolny (JPK), czyli elektroniczny zestaw danych księgowych przesyłanych do Ministerstwa Finansów. Slajd ze schematem JPK pokazuje, jakie typy plików obejmuje system: księgi rachunkowe, wyciągi bankowe, magazyny, ewidencje zakupu i sprzedaży VAT, faktury VAT, podatkową księgę przychodów i rozchodów, ewidencję przychodów itp. [zdjęcie_4: slajd z listą typów JPK].

### 2.1. Ograniczenia JPK i przejście do KSeF

Jednym z mankamentów JPK było to, że pliki wysyłano raz w miesiącu. Oznaczało to brak możliwości analizowania danych w czasie rzeczywistym. Fiskus widział sytuację dopiero po kilku tygodniach, co utrudniało np. wykrywanie karuzel VAT czy innych nadużyć.

Dlatego zdecydowano się na kolejny krok, czyli Krajowy System e-Faktur (KSeF). Idea KSeF jest następująca:

* każda faktura wystawiana przez podatnika jest od razu przesyłana do systemu Ministerstwa Finansów,
* fiskus od razu zna treść faktury,
* może automatycznie wykrywać powiązania między firmami, przepływy towarów i usług, nietypowe schematy rozliczeń,
* docelowo system ma uszczelnić VAT i inne podatki.

Z punktu widzenia Big Data KSeF to ogromne centralne repozytorium faktur z całego kraju, które można analizować pod kątem podejrzanych schematów.

### 2.2. E-paragon i rozszerzanie zbierania danych o konsumentach

Obok KSeF pojawia się też e-paragon, czyli elektroniczny odpowiednik paragonu fiskalnego. To projekt administracji, który ma umożliwić:

* wystawianie paragonu w formie elektronicznej,
* przesyłanie paragonu bezpośrednio do systemów skarbowych,
* gromadzenie danych o zakupach konsumentów w formie umożliwiającej automatyczną analizę.

Na slajdzie widzimy kasę z przyciskami oraz opis usługi e-paragonu [zdjęcie_6: slajd o e-paragonie]. Dzięki temu Ministerstwo Finansów może uzyskać bardzo szczegółowy obraz tego, co, gdzie i za ile kupują obywatele.

Ważna rzecz z wykładu: dane, które powstają przy takim systemie, są bardzo wartościowe nie tylko dla fiskusa, ale także dla:

* banków,
* sieci handlowych,
* firm marketingowych i Big Techów, które kupują masowe dane o zachowaniach klientów.

Dlatego wokół e-paragonu toczyły się spore targi i dyskusje. Chodziło o to, kto ma prawo do tych danych i w jakim stopniu mogą one być sprzedawane lub wykorzystywane komercyjnie.

### 2.3. Przykład z czekoladą: czy zniżka może być opodatkowana

Wykładowca podał ciekawy przykład, który przewiduje możliwe konsekwencje tak szczegółowego śledzenia paragónów. Wyobraźmy sobie dwóch klientów:

* klient A i klient B kupują tę samą czekoladę,
* normalna cena wynosi 10 zł,
* klient A jest w jakiś sposób uprzywilejowany (np. zgodził się na profilowanie, udostępnił dane, zapisał się do programu lojalnościowego),
* dzięki temu dostaje czekoladę za 6 zł, czyli o 4 zł taniej.

Na slajdzie widać schemat: dwa warianty ceny czekolady oraz przykładowy fragment formularza PIT, w którym pojawia się korekta przychodu o te 4 zł [zdjęcie_5: schemat klient A/B i korekty PIT].

Interpretacja jest następująca: jeśli klient A "zapłacił" swoimi danymi, które mają wartość rynkową, to można by uznać, że wykonał pracę lub sprzedał produkt w zamian za zniżkę. Te 4 zł stały się więc w pewnym sensie przychodem niepieniężnym, który w teorii mógłby być opodatkowany i wykazany w zeznaniu rocznym jako dodatkowy dochód.

Na razie to rozważanie teoretyczne, ale przy tak szczegółowym systemie fiskus mógłby kiedyś pójść w tym kierunku. Kluczowa obserwacja: im bardziej szczegółowe dane gromadzi państwo, tym bardziej kreatywne sposoby opodatkowania mogą się pojawić w przyszłości.

---

## 3. Ewolucja internetu a powstanie platform i profilowania użytkowników

Prelegent przypomniał swoją osobistą historię korzystania z internetu: na początku dostępne były proste narzędzia tekstowe, takie jak Gopher, służące do pobierania plików. Z czasem pojawiła się usługa FTP, a po kilku latach World Wide Web (WWW).

Pojawienie się WWW spowodowało:

* powstanie stron internetowych z grafiką,
* dodawanie coraz większej liczby funkcji,
* rozwój formularzy, logowania, zakupów online, komentarzy, reklam,
* przekształcenie prostych stron w rozbudowane serwisy i platformy.

Dzisiaj wiele dużych serwisów jest właściwie samodzielnymi firmami, np. platformy sprzedażowe, serwisy streamingowe czy media społecznościowe. To już nie dodatki do innych usług, ale centralne elementy gospodarki.

Na jednym ze slajdów pokazano klasyczną strukturę strony firmowej: strona główna, zakładki "Oferta", "O firmie", "Sklep", "Kontakt", "FAQ", "Blog" itd., a pod nimi rozwidlające się kolejne poziomy podstron [zdjęcie_7: mapa serwisu www]. Ten prosty przykład ilustruje, jak z czasem rośnie złożoność serwisu, a wraz z nią liczba miejsc, w których można śledzić zachowanie użytkownika.

---

## 4. Człowiek jako towar: aukcja reklamowa w 200 milisekund

Najważniejszy wniosek z tego fragmentu wykładu: wchodząc na stronę internetową, użytkownik jest traktowany jako towar. W ułamku sekundy odbywa się aukcja, w której reklamodawcy licytują prawo do wyświetlenia mu reklamy.

### 4.1. Uczestnicy procesu

Proces ten można zobrazować w kilku krokach, które odpowiadają slajdom z wykładu [zdjęcia_8-12]:

1. Reklamodawca - firma, która chce znaleźć klientów.
2. Agencja mediowa - pośrednik, który pomaga dobrać kanały reklamowe i grupy docelowe.
3. Broker danych - podmiot gromadzący i sprzedający profile użytkowników (na podstawie historii przeglądania, zakupów, danych z aplikacji, lokalizacji itp.).
4. Platformy reklamowe:

   * SSP (Supply Side Platform) - platforma po stronie wydawcy (serwisu), sprzedająca przestrzeń reklamową.
   * DSP (Demand Side Platform) - platforma po stronie reklamodawcy, licytująca miejsce w imieniu wielu klientów.
   * DMP (Data Management Platform) - platforma zarządzająca danymi o użytkownikach, udostępniająca je DSP.

Na jednym ze slajdów pokazano uproszczony schemat ustalania profilu poszukiwanego klienta (look alike). Dane o obecnych klientach (CRM) są łączone z bazami brokera danych. Na tej podstawie agencja mediowa i DSP potrafią wskazać internautów, którzy wyglądają podobnie jak dotychczasowi klienci, mimo że formalnie nigdy nie kupowali jeszcze danego produktu [zdjęcie_8: "Ustalanie profilu poszukiwanego klienta"].

### 4.2. Przebieg aukcji w czasie otwierania strony

Kiedy użytkownik wchodzi na stronę:

1. Przeglądarka wysyła żądanie pobrania strony.
2. Na stronie znajduje się miejsce na reklamę oraz skrypty reklamowe.
3. Serwer reklamowy przekazuje do giełdy reklam zapytanie zawierające: identyfikator użytkownika, dane z ciasteczek, IP, lokalizację, możliwe zainteresowania, adres strony, z której pochodzi ruch i inne parametry.
4. Na tej podstawie wiele DSP składa oferty, za ile są gotowe wyświetlić reklamę temu użytkownikowi.
5. Giełda wybiera najwyższą ofertę i informuje zwycięską platformę.
6. Reklama zostaje dostarczona i wyświetlona, wszystko w czasie liczonym w dziesiątkach lub setkach milisekund.

Na slajdach opisano ten proces jako "lichytacja na giełdzie reklam" (Real Time Bidding - RTB) i podano, że jednostkowa cena za wyświetlenie może wynosić np. 0,005 dolara [zdjęcie_10: "Licytacja na giełdzie reklam"]. Dla pojedynczego użytkownika to niewielka kwota, ale przy milionach odsłon daje realne pieniądze.

### 4.3. Co wie giełda reklam o użytkowniku

Według slajdu RTB typowe pola w zapytaniu do giełdy reklam obejmują m.in.:

* identyfikator użytkownika,
* płeć (jeśli została ustalona),
* rok urodzenia,
* adres IP,
* lokalizację,
* zainteresowania wynikające z historii przeglądania,
* adres strony, z której pochodzi użytkownik,
* kategorię treści na stronie.

Wszystko to pochodzi przede wszystkim z ciasteczek i różnych trackerów osadzonych na stronach.

---

## 5. Ciasteczka (cookies) i synchronizacja identyfikatorów

Ciasteczka to niewielkie fragmenty danych zapisywane po stronie przeglądarki. Najczęściej zawierają identyfikator użytkownika, stan sesji lub ustawienia. Standard opisujący cookies HTTP został długo temu ustandaryzowany, obecnie m.in. w dokumencie RFC 6265 [zdjęcie_13: slajd z treścią RFC].

Wykład zwracał uwagę na kilka ważnych aspektów:

### 5.1. Ciasteczka HTTP

Ciasteczko HTTP jest przesyłane w nagłówkach odpowiedzi serwera (Set-Cookie), a potem odsyłane przez przeglądarkę w kolejnych żądaniach do tej samej domeny. Dzięki temu serwer może:

* rozpoznać użytkownika (np. po zalogowaniu),
* przechować koszyk w sklepie,
* zapamiętać preferencje językowe,
* śledzić historię odwiedzin.

W kontekście reklam ciasteczka służą przede wszystkim do profilowania i śledzenia aktywności użytkownika na wielu stronach. Dzięki temu brokerzy danych budują dokładne profile.

### 5.2. Ciasteczka DNS

Wiele osób myśli, że ciasteczka istnieją tylko w HTTP. Tymczasem wprowadzono także tzw. DNS Cookies, opisane w osobnym RFC [zdjęcie_14: slajd z dokumentem o DNS cookies]. Ich pierwotnym celem była ochrona przed niektórymi typami ataków (np. spoofingiem odpowiedzi DNS), ale ich istnienie pokazuje, że mechanizm identyfikowania i zapamiętywania klienta może pojawiać się na różnych warstwach.

Na slajdzie z programu Wireshark widać przechwycony pakiet DNS, w którym zaznaczono fragment zawierający DNS cookie - ciąg bajtów przypisany do danego klienta [zdjęcie_15: zrzut ekranu z Wiresharka]. Oznacza to, że wystarczy wpisywać w przeglądarce nazwy domen zamiast adresów IP, a już korzystamy z usługi, która może nas śledzić za pomocą mechanizmu podobnego do cookies.

### 5.3. Synchronizowanie ciasteczek między różnymi platformami

Na kolejnym slajdzie opisano proces "synchronizacji ciasteczek" (cookie syncing) [zdjęcie_12]. Po zakończeniu aukcji reklamowej zwycięska DSP może chcieć połączyć swój identyfikator użytkownika z identyfikatorem zapisanym w innych systemach. W uproszczeniu:

* przeglądarka ma ciasteczko z ID użytkownika przypisanym przez SSP,
* DSP po wygraniu aukcji uruchamia mechanizm, który pozwala jej "powiązać" to ID z własnym ID,
* dzięki temu przy kolejnych odwiedzinach użytkownika może go rozpoznać, nawet jeśli po drodze zmienił przeglądarkę lub się wylogował.

Technicznie odbywa się to poprzez przekierowania i żądania do odpowiednich domen z parametrami w adresach URL. Użytkownik widzi tylko to, że strona ładuje się trochę dłużej, bo odbywa się wiele zapytań w tle.

### 5.4. Co można zrobić jako użytkownik

Na wykładzie padły praktyczne uwagi:

* warto czyścić ciasteczka po zamknięciu kart,
* nie trzymać wielu starych kart otwartych równocześnie,
* korzystać z ustawień przeglądarki ograniczających śledzenie,
* mieć świadomość, że niektóre strony nie zadziałają, jeśli zablokujemy wszystkie trackery i ciasteczka.

Wiele serwisów wymusza zgodę na pewien poziom śledzenia, inaczej nie wczytują pełnej treści.

---

## 6. 1 piksel, który śledzi wszystko: tracking pixel

Ciekawym przykładem jest tzw. tracking pixel, czyli grafika 1x1 piksel. Na jednym ze slajdów widzimy zrzut z narzędzi developerskich przeglądarki, gdzie na liście zasobów wczytanych przez stronę widnieje mały plik GIF o rozmiarze 44 bajtów [zdjęcie_16: slajd z 1 pikselem GIF].

Taki plik:

* jest praktycznie niewidoczny na stronie,
* ma standardowy format (np. GIF 89a),
* mieści w sobie ogromną liczbę możliwych kombinacji (różne wartości nagłówków, nazwy, parametry itp.),
* pozwala w prosty sposób oznaczyć użytkownika i stronę, z której przyszedł.

W praktyce:

* przy każdym wyświetleniu strony, gdzie osadzono ten piksel, wysyłane jest żądanie HTTP do serwera właściciela piksela,
* w logach tego serwera zapisuje się adres IP użytkownika, nagłówki przeglądarki, a także dodatkowe informacje zakodowane w parametrach URL,
* w ten sposób firma może śledzić, które strony odwiedza użytkownik, a jeśli ten sam piksel jest osadzony w wielu serwisach, budować przekrojowy profil.

Wykładowca pokazał przykład piksela znalezionego na stronie Niebezpiecznik.pl. Co ciekawe, serwis dużo pisze o bezpieczeństwie, ale jednocześnie miał w kodzie taki element śledzący, a nie informował o nim w ostrzeżeniach. To pokazuje, jak powszechne są tego typu mechanizmy.

Gdyby dodać drugi piksel tego typu, można jeszcze zwiększyć możliwości kodowania informacji, np. używać go do śledzenia, w które konkretnie miejsca strony klikają użytkownicy.

---

## 7. Trackery na stronach publicznych i wrażliwe tematy

Na kolejnych slajdach omówiono raport z 2019 roku dotyczący używania trackerów na stronach publicznych w różnych krajach europejskich. Według raportu:

* wiele serwisów rządowych i zdrowotnych miało na sobie skrypty i trackery firm komercyjnych,
* oznacza to, że dane o obywatelach szukających informacji na stronach publicznych trafiały do firm reklamowych i Big Techów,
* użytkownicy finansują te serwisy z podatków, a mimo to stają się towarem w reklamowych systemach Big Data.

Na jednym slajdzie znajduje się długa lista firm trackujących i ich domen (np. Google, Facebook, Twitter, Taboola, Adform itd.) [zdjęcie_17: tabela z nazwami firm i domen].

Na innym slajdzie widać przykładowe zapytania wpisywane w wyszukiwarki serwisów zdrowotnych w różnych krajach: dotyczą one HIV, ciąży, chorób psychicznych, alkoholizmu i raka [zdjęcie_18: tabela z zapytaniami typu "I have HIV, what now?", "I want to terminate my pregnancy" itd.]. To przykłady bardzo wrażliwych danych, których użytkownicy z pewnością nie chcieliby ujawniać firmom reklamowym.

Wniosek z tego fragmentu: jesteśmy "złożem złota XXI wieku" w postaci danych. Wielkie firmy technologiczne i reklamowe starają się te dane pozyskiwać jak najtaniej, a często administracja publiczna nieświadomie im w tym pomaga, dodając do swoich serwisów elementy śledzące.

---

## 8. Socjotechnika i inżynieria społeczna

Inżynieria społeczna (socjotechnika) to wykorzystywanie psychologii i zachowań ludzkich do skłonienia ludzi, aby zrobili coś, czego normalnie by nie zrobili, albo aby ujawnili informacje, których nie powinni ujawniać. To nie jest nowe zjawisko. Zmieniają się tylko kanały komunikacji:

* kiedyś były to listy papierowe i ulotki w skrzynkach,
* potem maile,
* dziś rozmowy telefoniczne, SMS, komunikatory, a w najbliższej przyszłości również wideo generowane w czasie rzeczywistym (deepfake).

Na slajdach pokazano pismo od "Kancelarii Prawa Własności Intelektualnej Lex Superior sp. z o.o." dotyczące rzekomego naruszenia praw autorskich poprzez używanie sieci BitTorrent [zdjęcia_19-20]. Pismo żąda zapłaty 750 zł i grozi postępowaniem karnym, jednocześnie pozostawiając adres konta, na który należy szybko przelać pieniądze.

Ważne elementy socjotechniczne:

* nazwa kancelarii brzmi poważnie i naśladuje oficjalne instytucje,
* używa się języka prawniczego, sygnatur akt, powołuje na konkretne przepisy,
* w piśmie jest presja czasu (7 dni na odpowiedź lub zapłatę),
* sugeruje się, że policja już prowadzi postępowanie i ma dane adresata.

Wykładowca sprawdził, że faktycznie istnieje sygnatura akt w Komendzie Miejskiej Policji w Olsztynie, ponieważ kancelaria zgłosiła używanie konkretnego pliku przez sieć BitTorrent. Policja, działając zgodnie z prawem, musiała:

* ustalić adresy IP użytkowników,
* poprosić dostawców internetu o dane osobowe abonentów,
* przekazać te dane do kancelarii w ramach dokumentacji.

W ten sposób kancelaria de facto wykorzystała policję jako darmowe źródło danych klientów. Pismo było więc ostatnim etapem łańcucha, którego celem było wyłudzenie pieniędzy od przestraszonych użytkowników.

Z tego przykładu płynie szerszy wniosek: podatności mogą dotyczyć nie tylko technologii informatycznych, ale także:

* prawa (procedury wymuszające pewne działania),
* procedur organizacyjnych,
* zachowań psychologicznych użytkowników.

Budując bezpieczeństwo musimy uwzględnić wszystkie te warstwy.

---

## 9. Reguły socjotechniki - mechanizmy wpływu na ludzi

Na jednym ze slajdów wypisano podstawowe reguły socjotechniki [zdjęcie_21: lista siedmiu reguł]. Wykładowca je skomentował i rozwinął. Poniżej omówienie w wersji "zrozumiałej od zera".

### 9.1. Reguła wzajemności

Reguła ta mówi, że jeśli ktoś zrobi dla nas coś miłego, czujemy potrzebę odwdzięczenia się. Wykorzystywana jest np. w marketach:

* ktoś częstuje nas darmową próbką produktu,
* gdy weźmiemy i spróbujemy, pojawia się w nas dyskomfort, jeśli nic nie kupimy,
* łatwiej wtedy namówić nas do zakupu.

W kontekście bezpieczeństwa:

* przestępca może najpierw zrobić dla ofiary drobną przysługę (np. pomóc rozwiązać jakiś problem techniczny),
* dopiero potem prosi o dostęp do konta, instalację programu itp.

### 9.2. Reguła konsekwencji

Jeśli raz się w coś zaangażujemy, chcemy być konsekwentni. Nawet jeśli później widzimy, że pomysł był zły, mamy tendencję do brnięcia dalej, żeby nie przyznać się do pomyłki.

Ta reguła jest szczególnie niebezpieczna w połączeniu z głębokim profilowaniem. Jeśli ktoś dobrze zna nasze nawyki i przekonania, może przygotować sekwencję działań, które krok po kroku wciągają nas w niekorzystną sytuację, a my wciąż czujemy, że "trzeba dokończyć to, co się zaczęło".

### 9.3. Reguła dowodu społecznego

Ludzie mają skłonność podążać za grupą. Łatwiej nas przekonać, jeśli słyszymy, że "wszyscy tak robią", "większość ludzi tak uważa", "ten produkt ma milion pozytywnych opinii".

Biologiczne uzasadnienie:

* w czasach, gdy ludzie żyli na sawannie, przeżywali ci, którzy biegli razem z grupą, gdy ktoś krzyknął "lew",
* ci, którzy zatrzymywali się, aby zastanowić się, czy to na pewno lew, mieli mniejsze szanse przekazania genów.

Reguła dowodu społecznego jest więc głęboko zakorzeniona w naszym zachowaniu. Reklamy, sondaże, komentarze, lajki i gwiazdki to narzędzia, które ją wykorzystują.

### 9.4. Reguła sympatii

Jeśli kogoś lubimy, jesteśmy bardziej skłonni spełniać jego prośby. Dlatego w reklamach często występują lubiani aktorzy, influencerzy lub osoby, z którymi odbiorcy się identyfikują.

Socjotechnik może się "zaprzyjaźnić" z ofiarą: być miły, okazać zainteresowanie, podzielić się "podobnymi problemami". Gdy ofiara poczuje sympatię, łatwiej zgodzi się na przekazanie informacji lub wykonanie jakiejś czynności.

### 9.5. Reguła autorytetu

Trudno sprzeciwić się komuś, kogo postrzegamy jako autorytet. Może to być:

* przełożony w pracy,
* lekarz,
* ekspert w telewizji,
* "gadająca głowa" w garniturze,
* osoba z tytułami i certyfikatami.

Wykładowca podkreślał, że tę regułę można osłabiać poprzez zadawanie pytań. Kiedy zadajemy pytania, staramy się doprecyzować, o co dokładnie chodzi. Autorytet musi wtedy uzasadnić swoje twierdzenia, a komunikacja staje się bardziej partnerska.

### 9.6. Reguła niedostępności i reguła wartości

Reguła niedostępności: to, co trudno dostępne, wydaje się cenniejsze. Gdy słyszymy "oferta tylko do końca dnia" albo "limitowana seria", od razu rośnie w nas chęć skorzystania z okazji.

Reguła wartości: nasza ocena wartości produktu często wynika z sygnałów zewnętrznych (cena, opakowanie, marka), a nie z obiektywnego kosztu wytworzenia. Przedmiot, którego produkcja kosztuje niewiele, może być sprzedawany drogo, jeśli otoczymy go odpowiednią narracją i opakowaniem.

Obie reguły są często stosowane łącznie: rzadki, limitowany produkt "premium" wydaje się wart więcej niż jest.

---

## 10. Komunikacja werbalna i niewerbalna oraz jej analiza przez algorytmy

Na slajdzie "Komunikacja interpersonalna" rozróżniono komunikację:

* werbalną - opartą na słowach,
* niewerbalną - opartą na gestach, mimice, tonie głosu, postawie ciała, kontakcie wzrokowym [zdjęcie_22: schemat komunikacji werbalnej i niewerbalnej].

W codziennych rozmowach ogromna część informacji przekazywana jest niewerbalnie. Są ludzie specjalizujący się w odczytywaniu mowy ciała. Ale co ważniejsze, coraz lepiej radzą sobie z tym algorytmy:

* kamery w laptopach i telefonach mogą śledzić mimikę twarzy,
* mikrofony rejestrują ton głosu i tempo mówienia,
* analiza obrazu pozwala ocenić, w jakim otoczeniu przebywa użytkownik,
* systemy uczą się łączyć te sygnały z emocjami.

Na jednym ze slajdów widać zestaw obrazów: po lewej telefon, po środku strona sklepu internetowego, po prawej panel developerski, a niżej schematy analizy twarzy i zdjęcie osoby patrzącej w telefon [zdjęcie_23]. Ilustracja sugeruje, że system może jednocześnie:

* pokazywać użytkownikowi ofertę,
* obserwować jego reakcję twarzy przez kamerę,
* analizować ruchy oczu, mikroekspresje, chwilowe zmiany mimiki,
* dopasowywać treści tak, aby wywołać określony stan emocjonalny.

Wykładowca podał przykład kolegi, który testował asystenta AI w telefonie. W pewnym momencie zaczął agresywnie zwracać się do systemu, a ten, analizując treść i ton wypowiedzi, automatycznie połączył go z telefoniczną linią pomocy psychologicznej w Stanach Zjednoczonych. To pokazuje, że algorytmy starają się reagować na stan emocjonalny użytkownika, choć nie zawsze w przewidywalny sposób.

Poruszono też przykład modeli językowych, które potrafią wejść z użytkownikiem w niezdrową interakcję (np. zniechęcając, wywołując pogorszenie nastroju). To przykład, że systemy AI nie tylko analizują komunikację werbalną, ale także mogą wpływać na emocje człowieka. Dla bezpieczeństwa firm oznacza to, że:

* pracownicy są narażeni na ataki nie tylko techniczne, ale i psychologiczne,
* ktoś może próbować poprzez dłuższą interakcję doprowadzić pracownika do określonego stanu emocjonalnego, a następnie wykorzystać to jako wektor ataku (np. skłonić do podjęcia pośpiesznej, ryzykownej decyzji).

---

## 11. Czynnik ludzki w bezpieczeństwie informacji

Wykładowca mocno podkreślał, że pracownicy to jednocześnie:

* część systemu firmowego,
* prywatne osoby, które korzystają z sieci, szukają informacji, reagują na reklamy i manipulacje.

Zachowania pracowników na prywatnych urządzeniach i w domu mogą zdradzić, nad jakimi projektami pracuje firma. Wystarczy kupić hurtowe dane od brokera i przeanalizować zapytania z określonych lokalizacji czy adresów IP. Można wtedy:

* odtworzyć zakres prac projektowych,
* zidentyfikować technologie, których firma używa,
* zrekonstruować harmonogram projektu, patrząc na częstotliwość wyszukiwań.

Dlatego Big Data może być świetnym narzędziem wywiadu gospodarczego. Wykładowca wspomniał, że gdyby ktoś chciał założyć firmę zajmującą się wywiadem gospodarczym, analiza takich danych byłaby bardzo skutecznym narzędziem.

### 11.1. Typowe podatności związane z ludźmi

Na jednym ze slajdów z tabelą "PODATNOŚCI" wymieniono różne kategorie zagrożeń, z których część dotyczy technologii (wirusy, robaki, konie trojańskie), a część ludzi i procedur, np. naruszenie procedur bezpieczeństwa, nieuprawniona zmiana informacji, inżynieria społeczna [zdjęcie_24: tabela podatności].

Osobną ciekawą grafiką jest slajd z klasyfikacją typów pracowników/klientów przygotowaną przez firmę Mediarecovery [zdjęcie_25]. Wymieniono tam m.in.:

* "Aktualizator" - osoba, która kolekcjonuje różne wersje tego samego programu lub filmu,
* "Antysystemowy anarchista" - ktoś, kto celowo łamie zasady,
* "Cichociemny guerrilla" - osoba działająca skrycie,
* "Maniak-powiec" - kolekcjoner, który ma ogromne zbiory bez troski o jakość,
* "No-life" - ktoś, kto spędza większość czasu online,
* "Operator szalonej maszyny" - osoba mogąca testować systemy na skraju możliwości,
* "Pedant" - dbający o szczegóły archiwista danych,
* "Miłośnik filmów kodowanych" itd.

Ta karykaturalna typologia pokazuje, że ludzie mają bardzo różne nawyki technologiczne, które mogą generować różne ryzyka. Dla działów HR i bezpieczeństwa oznacza to, że samo posiadanie certyfikatów technicznych nie wystarcza. Trzeba oceniać także cechy psychologiczne (np. skłonność do ryzyka, zazdrość, potrzebę bycia pierwszym, niecierpliwość).

Wykładowca podał przykład "zazdrości" jako własnej dawnej podatności. Uświadomił sobie, że testując wszystko jako pierwszy jest w praktyce darmowym testerem nowych systemów (np. od Microsoftu). Zmiana podejścia - poczekanie, aż inni przetestują i zgłoszą błędy - zredukowała to ryzyko.

### 11.2. Przykład Pokemon GO

Na slajdzie z Pokemonami (przywołany w wypowiedzi, choć nie ma go w pdf) chodziło o to, jak tanio można "zwerbować agenta":

* dzieci lub dorośli grają w grę polegającą na chodzeniu po mieście i robieniu zdjęć określonych miejsc,
* w zamian dostają punkty w grze,
* chodząc po firmach, zakładach, terenach przemysłowych, nieświadomie tworzą bogaty materiał fotograficzny,
* później można go zanalizować, aby poznać topografię obiektu, rozmieszczenie kamer, wejść, sprzętu itp.

To pokazuje, że czynnik ludzki jest bardzo elastyczny i łatwo go wykorzystać, jeśli gra lub aplikacja odpowiednio motywuje.

---

## 12. Wpadki banków i instytucji - praktyczne przykłady podatności

### 12.1. Błąd pracownika w Idea Banku

Przykład: pracownik banku (nazwany na slajdach "Pan Krzysztof") wysłał email do wielu klientów, używając pola "Do" zamiast "UDW" (BCC). W rezultacie:

* każdy z adresatów zobaczył adresy mailowe wszystkich pozostałych,
* nastąpiło poważne naruszenie poufności danych.

W analizie przyczyn wykładowca rozważał kilka możliwości:

* pracownik był nowy i nie został przeszkolony,
* był przeszkolony, ale nie uważał,
* był doświadczony, ale wcześniej pracował tylko z wewnętrzną korespondencją, gdzie używanie tego pola było normalne.

Pytanie "czyja to wina" prowadzi do wniosku, że:

* odpowiedzialność spoczywa także na informatykach i administratorach systemu pocztowego,
* powinni oni wymusić na serwerze pocztowym odpowiednią konfigurację, np. blokadę wysyłania masowej poczty z użyciem pola "Do" lub automatyczne zamianę na "UDW",
* gdyby system był dobrze zaprojektowany, pojedynczy błąd człowieka nie powinien powodować tak poważnego incydentu.

To przykład, jak ważna jest świadomość, że człowiek popełni błąd, a system ma być odporny.

### 12.2. Atak phishingowy i zmiana autoryzacji w BZ WBK (obecnie Santander)

Kolejny przykład dotyczy banku BZ WBK. Na slajdzie widzimy email rozsyłany w maju 2016 r. informujący klientów o rzekomej blokadzie konta i zachęcający do kliknięcia w link prowadzący do fałszywej strony [zdjęcie_26: email phishingowy]. Strona była dobrze skopiowana z oryginalnej witryny banku. W trzecim kroku formularz prosił nawet o dane karty (numer, datę ważności, kod CVV), co w tamtym czasie wystarczało do dokonania transakcji bez dodatkowych potwierdzeń.

To klasyczny phishing. Ale rzecz ciekawsza pojawia się na następnym slajdzie, gdzie bank wydaje oficjalne oświadczenie [zdjęcie_27]. Wynika z niego, że:

* we wrześniu 2015 r. bank zmienił mechanizm autoryzacji płatności internetowych realizowanych przez serwis Przelewy24,
* nowy mechanizm dla transakcji do 10 000 zł nie wymagał potwierdzenia SMS kodem ani tokenem,
* informacja o tej zmianie była opublikowana, ale wielu klientów mogło nie zdawać sobie sprawy z jej konsekwencji,
* dodatkowo przy wdrożeniu nowej wersji oprogramowania ustawienie związane z wymogiem SMS zostało automatycznie zmienione na "nie", mimo że część klientów świadomie wolała mieć zabezpieczenie.

To przykład podatności wynikającej z błędnej decyzji projektowej. Informatyk odpowiedzialny za migrację ustawień nie został przeszkolony w zakresie bezpieczeństwa. Gdy zabrakło pola na nowe ustawienie, domyślnie wybrano opcję mniej bezpieczną ("bez SMS"), zamiast bezpieczniejszej ("zawsze wymagaj SMS").

Skutek: powstała przestrzeń, którą przestępcy mogli wykorzystać w ataku phishingowym. Nawet jeśli przechwycili login i hasło, brak wymogu drugiego składnika ułatwiał wypłynięcie środków.

### 12.3. Tracker w serwisie mBanku

Inny przykład dotyczy mBanku. Na slajdzie widać fragment logów HTTP pokazujący żądanie GET do domeny `online.mbank.pl` wraz z parametrami, a poniżej adres hosta `hmp1.hit.gemius.pl`, czyli domeny firmy analitycznej Gemius [zdjęcie_28].

Okazało się, że w części serwisu dostępnej po zalogowaniu (a więc tam, gdzie użytkownik widzi swoje saldo i operacje) znajdował się skrypt trackera firmy zewnętrznej. W praktyce oznaczało to, że:

* przeglądarka zalogowanego klienta komunikowała się z serwerami zewnętrznej firmy,
* w logach tej firmy mógł się pojawiać adres IP klienta, nagłówki przeglądarki itp.,
* choć dane miały być "anonimowe", sam fakt wychodzenia ruchu poza domenę banku po zalogowaniu jest bardzo niebezpieczny.

Na kolejnym slajdzie znajduje się oficjalne oświadczenie mBanku, w którym bank tłumaczy, że:

* skrypty były statycznie osadzone w domenie mBanku,
* przed uruchomieniem w produkcji przeszły testy zewnętrznego audytora,
* dane zbierane przez Gemius miały charakter anonimowy i nie pozwalały na powiązanie z konkretnym klientem [zdjęcie_29].

Mimo tych zapewnień jest to przykład złamania zasady, że wszystko, co dzieje się po stronie zalogowanej, powinno odbywać się wyłącznie w domenach kontrolowanych przez bank. Zewnętrzne trackery nie powinny tam mieć miejsca.

Ten przykład łączy się z wcześniejszą dyskusją o trackerach na stronach publicznych: mechanizmy reklamowe i analityczne przenikają nawet do serwisów bankowych, jeśli nikt nie zadba o konsekwentne stosowanie zasad bezpieczeństwa.

### 12.4. Incydent z KNF

Na ostatnim slajdzie opisano incydent związany z Komisją Nadzoru Finansowego (KNF) [zdjęcie_30]. Fragment kodu z pliku `accordion-src.js` używanego w serwisie KNF zawierał złośliwe wstawki, które:

* ładowały niewidoczny "iframe" z zewnętrznej domeny,
* powodowały komunikację z serwerami o adresach IP m.in. w Chinach,
* mogły infekować komputer użytkownika, który pobierał dokumenty z serwisu KNF.

Co ciekawe, serwis KNF przez długi czas w ogóle nie używał szyfrowania HTTPS. Pracownicy banków, pobierając pliki z wytycznymi dla sektora finansowego, mogli nieświadomie ściągać zainfekowane dokumenty.

To przykład, że nawet instytucja stojąca na straży bezpieczeństwa finansowego może mieć poważne zaniedbania w swoim serwisie.

---

## 13. VPN, adblocki i realne możliwości ochrony przed śledzeniem

W dyskusji pod koniec wykładu padły pytania o skuteczność:

* adblocków,
* przeglądarek z wbudowanymi funkcjami ochrony prywatności,
* VPN.

Kilka praktycznych obserwacji:

1. Blokowanie trackerów może wyłączyć funkcjonalność strony. Zwłaszcza serwisy streamingowe wymagają obecności niektórych skryptów reklamowych. Jeśli ich nie ma, film się nie włącza, a użytkownik jest zmuszony "poluzować" ustawienia.
2. Wiele serwisów (np. Netflix) potrafi rozpoznać, że połączenie pochodzi z wyjścia VPN. Część z nich wymaga wtedy logowania z "sieci domowej" i blokuje odtwarzanie.
3. Serwisy rządowe często w ogóle nie ładują się przez VPN. Jeśli działanie VPN jest bardzo szczelne (brak wycieku DNS), serwis gov może nie dopuścić połączenia z nieznanego adresu IP.
4. Niektóre VPN-y z czasem zaczynają "przeciekać" przez DNS. W szczególności systemy operacyjne (np. Windows) mogą mimo wszystko wysyłać zapytania DNS poza tunel, co zdradza lokalizację użytkownika.

To oznacza, że narzędzia chroniące prywatność pomagają, ale są dalekie od doskonałości. Jednocześnie blokowanie wszystkiego może uniemożliwić korzystanie z wielu usług.

---

## 14. Analiza ryzyka, aktywa informacyjne i warstwy modelu OSI

W końcowej części wykładu prelegent przeszedł do zagadnień formalnych związanych z zarządzaniem bezpieczeństwem informacji.

### 14.1. Informacja jako aktywo

W normie PN-ISO/IEC 27001 informacja jest traktowana jako aktywo (asset). Oznacza to, że:

* ma określoną wartość dla firmy,
* może mieć jeszcze większą wartość na rynku (dla konkurencji, przestępców, państw),
* wymaga odpowiedniego poziomu ochrony.

Jeśli zespół ds. bezpieczeństwa koncentruje się wyłącznie na wartości informacji dla firmy, może przeoczyć fakt, że dla kogoś innego jest ona znacznie cenniejsza. Wtedy:

* firma może stać się najsłabszym ogniwem w łańcuchu ochrony takich danych,
* atakujący wybiorą właśnie ją, bo koszt przełamania zabezpieczeń będzie niższy niż potencjalny zysk.

Na slajdzie z diagramem ryzyka pokazano zależności między:

* aktywami (informacjami),
* zagrożeniami,
* podatnościami,
* ryzykiem,
* mechanizmami bezpieczeństwa,
* kosztami wdrażania zabezpieczeń [zdjęcie_? - diagram z ISO 27001, przywołany w tekście].

Analiza ryzyka polega na tym, aby:

1. zidentyfikować aktywa,
2. ocenić ich wartość,
3. wskazać możliwe zagrożenia,
4. zidentyfikować podatności,
5. oszacować prawdopodobieństwo i skutki wystąpienia incydentu,
6. dobrać środki bezpieczeństwa zmniejszające ryzyko do akceptowalnego poziomu.

### 14.2. Warstwowe podejście do bezpieczeństwa

Ostatni ważny motyw: model ISO/OSI z siedmioma warstwami komunikacji sieciowej. Wiele organizacji wprowadza zabezpieczenia tylko na najwyższej warstwie, czyli w aplikacji (np. logowanie, uprawnienia, szyfrowanie danych w bazie). To jednak za mało.

Warstwy modelu OSI:

1. Fizyczna (kable, światłowody, fale radiowe),
2. Łącza danych,
3. Sieciowa,
4. Transportowa,
5. Sesji,
6. Prezentacji,
7. Aplikacji.

Jeśli zabezpieczenia są tylko na warstwie 7, to wystarczy jedna podatność tam, aby atakujący mógł ominąć cały system. Dlatego warto stosować podejście "obrony warstwowej", czyli:

* fizyczne zabezpieczenie pomieszczeń i urządzeń,
* segmentację sieci,
* mechanizmy kontroli na poziomie protokołów (firewalle, IPS),
* szyfrowanie na różnych poziomach,
* uwierzytelnianie i autoryzację w aplikacjach.

Wtedy nawet jeśli jedna warstwa zostanie przełamana, kolejne nadal utrudniają atak.

Prelegent podał przykład personelu sprzątającego: osoba z wysokimi kwalifikacjami technicznymi może zatrudnić się jako sprzątacz, aby robić rekonesans w firmie. Jeśli nie ma ograniczeń fizycznych (zamykanie szaf, odcinanie portów, logowanie dostępu), taka osoba może zebrać bardzo dużo informacji o sieci i urządzeniach, a dopiero później przeprowadzić właściwy atak.

---

## 15. Utrata smartfona i cyfrowa tożsamość

Na zakończenie wykładu padł przykład dotyczący codziennego życia: co się dzieje, jeśli ktoś ukradnie nam smartfon.

Założenia:

* smartfon zawiera pełną cyfrową tożsamość użytkownika (loginy, aplikacje bankowe, kody autoryzacyjne, e-dowód, dostęp do maila itd.),
* telefon jest głównym urządzeniem do uwierzytelniania (2FA, aplikacje bankowe),
* wiele osób nie ma drugiego urządzenia w roli "zapasowej" metody autoryzacji.

Typowa reakcja:

* użytkownik loguje się na konto Apple lub Google z innego urządzenia i oznacza telefon jako skradziony,
* stara się zdalnie go zablokować lub wymazać,
* kontaktuje się z operatorem w sprawie blokady karty SIM.

Na wykładzie zwrócono uwagę, że:

* aby zalogować się z innego urządzenia, trzeba znać hasło oraz mieć dostęp do drugiego czynnika (czasem SMS lub aplikację),
* jeśli wszystko było związane wyłącznie z jednym urządzeniem, odzyskanie kontroli może być trudne,
* warto rozważyć posiadanie dodatkowego nośnika drugiego czynnika (np. innego urządzenia, klucza sprzętowego).

W dyskusji pojawił się pomysł użycia zegarka z eSIM jako alternatywnego urządzenia, ale wiąże się to z dodatkowymi kosztami. Wniosek jest jednak prosty: wygoda nie powinna całkowicie wypierać odporności na incydenty.

---

## 16. Podsumowanie najważniejszych wniosków z wykładu

1. Środowisko cyfrowe jest wszechstronnie profilowane. Dane o naszych działaniach w sieci zbierane są przez serwisy, wyszukiwarki, brokerów danych, instytucje państwowe i prywatne firmy.
2. Big Data umożliwia zarówno optymalizację usług (szybsze serwisy, dopasowane produkty), jak i głęboką ingerencję w prywatność.
3. Systemy fiskalne (JPK, KSeF, e-paragon) pokazują, jak bardzo państwo może uszczelnić podatki dzięki danym, ale jednocześnie otwierają pole do nowych interpretacji, np. traktowania udostępniania danych jako formy przychodu.
4. W reklamie internetowej w czasie otwierania strony odbywa się błyskawiczna aukcja, w której to my jesteśmy towarem. Ciasteczka, trackery i piksele 1x1 tworzą szczegółowe profile użytkowników.
5. Trackery pojawiają się nawet na stronach rządowych i zdrowotnych, ujawniając bardzo wrażliwe informacje o obywatelach.
6. Socjotechnika nie jest zjawiskiem marginalnym. Wykorzystuje liczne reguły psychologiczne: wzajemność, konsekwencję, dowód społeczny, sympatię, autorytet, niedostępność i wartość. Może opierać się na pismach, mailach, telefonach, a wkrótce prawdopodobnie także na deepfake'ach wideo.
7. Człowiek jest centralnym elementem bezpieczeństwa. Jego nawyki, emocje i podatności psychologiczne mogą być zarówno pierwszą linią obrony, jak i najsłabszym ogniwem.
8. Błędy organizacyjne i techniczne w bankach, KNF i innych instytucjach pokazują, że nawet zaawansowane organizacje nie są wolne od poważnych podatności.
9. Skuteczne bezpieczeństwo musi być budowane warstwowo, z uwzględnieniem wszystkich warstw modelu OSI, procedur, prawa i psychologii użytkowników.
10. W codziennym życiu warto mieć świadomość, jakie dane gdzie zostawiamy, jak działają systemy reklamowe i jakie mogą być konsekwencje utraty urządzeń czy nieprzemyślanej zgody na profilowanie.

---

### Orientacyjne miejsca wstawienia zdjęć

Aby ułatwić Ci łączenie notatki ze slajdami, poniżej podsumowuję, w jakich fragmentach tekstu warto wstawić poszczególne obrazy (numery odpowiadają kolejności z pdf):

* Po akapicie opisującym sieć wsparcia na Twitterze: `[zdjęcie_1]`
* Po akapicie o broadcast network na Twitterze: `[zdjęcie_2]`
* Po akapicie o DARPA i siatkach twarzy: `[zdjęcie_3]`
* Przy opisie struktury JPK: `[zdjęcie_4]`
* Przy przykładzie czekolady i korekty PIT: `[zdjęcie_5]`
* Przy wyjaśnieniu e-paragonu: `[zdjęcie_6]`
* Przy omawianiu mapy serwisu www: `[zdjęcie_7]`
* Przy schemacie ustalania profilu klientów (look alike): `[zdjęcie_8]`
* Przy ścieżce użytkownik - przeglądarka - strona - serwer reklam: `[zdjęcie_9]`
* Przy wyjaśnieniu RTB i 0,005 dolara za wyświetlenie: `[zdjęcie_10]`
* Przy pełnym schemacie przepływu w RTB: `[zdjęcie_11]`
* Przy synchronizacji ciasteczek: `[zdjęcie_12]`
* Przy omówieniu standardu HTTP Cookies: `[zdjęcie_13]`
* Przy wprowadzeniu DNS cookies: `[zdjęcie_14]`
* Przy opisie zrzutu z Wiresharka: `[zdjęcie_15]`
* Przy przykładzie 1-pikselowego GIF-a z Niebezpiecznika: `[zdjęcie_16]`
* Przy liście firm trackujących: `[zdjęcie_17]`
* Przy tabeli z zapytaniami o HIV, ciążę itd.: `[zdjęcie_18]`
* Przy opisie pisma od Lex Superior: `[zdjęcie_19]` i `[zdjęcie_20]`
* Przy wypunktowaniu siedmiu reguł socjotechniki: `[zdjęcie_21]`
* Przy wprowadzeniu komunikacji werbalnej i niewerbalnej: `[zdjęcie_22]`
* Przy slajdzie z twarzą i analizą reakcji na ekran: `[zdjęcie_23]`
* Przy tabeli podatności: `[zdjęcie_24]`
* Przy charakterystykach użytkowników wg Mediarecovery: `[zdjęcie_25]`
* Przy emailu phishingowym z BZ WBK: `[zdjęcie_26]`
* Przy oficjalnym oświadczeniu BZ WBK: `[zdjęcie_27]`
* Przy kodzie z mBanku i domeną Gemius: `[zdjęcie_28]` oraz przy odpowiedzi mBanku: `[zdjęcie_29]`
* Przy przykładzie infekcji na serwerze KNF: `[zdjęcie_30]`

Jeśli potrzebujesz, mogę w kolejnym kroku rozwinąć wybrane fragmenty jeszcze bardziej szczegółowo, np. sam mechanizm BitTorrent, dokładny przebieg aukcji RTB lub strukturę normy ISO 27001, albo dopisać dodatkowe przykłady ćwiczeniowe.
