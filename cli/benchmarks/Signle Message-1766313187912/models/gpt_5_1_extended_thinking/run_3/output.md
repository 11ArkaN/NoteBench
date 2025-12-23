# GPT 5.1 Extended thinking - Run 3

Token count: 14513
Word count: 5703
Character count: 41432

---

Poniżej masz obszerną, ciągłą notatkę z wykładu. Idzie ona dokładnie za treścią transkrypcji, a slajdy traktuję jako ilustracje.

Miejsca, w które możesz wstawić zdjęcia slajdów, zaznaczam w tekście w nawiasach kwadratowych, np.

[tu wstaw slajd 162]

Zakładam, że numery slajdów odpowiadają numerom widocznym w prawym górnym rogu zdjęć (159, 160, 161 itd.). Slajdy są zebrane w jednym pliku PDF. 

Jeśli Twoje pliki ze zdjęciami mają inne nazwy, najłatwiej będzie po prostu dopasować je po numerach slajdów i treści obrazka.

---

### 1. Dane, Big Data i wykorzystanie informacji zwrotnej

Współczesne systemy informatyczne produkują i zbierają ogromne ilości danych o użytkownikach, usługach, urządzeniach i transakcjach. Te dane są podstawą do optymalizacji usług, podejmowania decyzji biznesowych i projektowania nowych produktów.

Na wykładzie punkt wyjścia jest bardzo praktyczny: mamy serwisy internetowe, aplikacje, urządzenia podłączone do sieci. Każda interakcja użytkownika zostawia ślad w logach serwera, w bazach danych, w analityce. Łącznie daje to tak dużą skalę informacji, że mówimy o zjawisku Big Data: mianem Big Data określa się takie zbiory danych, które są zbyt duże, zbyt szybko napływają i są zbyt zróżnicowane, aby klasyczne, proste narzędzia analityczne wystarczyły do ich obróbki.

Jednym z klasycznych zastosowań takich danych jest optymalizacja serwisu pod kątem szybkości działania i responsywności. Z perspektywy użytkownika liczy się to, jak szybko po kliknięciu w link czy przycisk widzi odpowiedź strony, jak długo trwa ładowanie zdjęć czy wyników wyszukiwania, czy interfejs reaguje płynnie. Z perspektywy usługodawcy można to mierzyć bardzo dokładnie: ile milisekund trwa odpowiedź serwera, ile czasu zajmuje renderowanie strony, ile razy użytkownik porzuca koszyk przed zakupem, przy jakim czasie oczekiwania ruch zaczyna spadać.

Na podstawie takich danych można:

* wykrywać wąskie gardła w architekturze serwisu (np. zbyt wolna baza danych, słabe indeksy, źle dobrane cache),
* sprawdzać wpływ zmian w kodzie (A/B testy),
* przewidywać obciążenia i planować skalowanie infrastruktury.

Ten aspekt jest widoczny na serii slajdów z analizą sieci społecznościowych i powiązań między użytkownikami. Na przykład sieć wsparcia użytkowników na Twitterze, gdzie widać kto odpowiada komu i jak powstają społeczności wokół konta wsparcia, to przykład użycia Big Data do zrozumienia interakcji w serwisie [tu wstaw slajd 159]. Z kolei struktura sieci nadawczej Twittera (broadcast network) pokazuje konta, które emitują komunikaty do wielu odbiorców, ale odbiorcy niekoniecznie komunikują się między sobą [tu wstaw slajd 160]. Na jeszcze innym slajdzie widać interfejs narzędzia DARPA do przeszukiwania ogromnych zbiorów zdjęć twarzy, gdzie twarze są pogrupowane według podobieństwa [tu wstaw slajd 161]. To również przykład przetwarzania Big Data: masa obrazów, z których trzeba wyłowić twarze podobne do wzorca.

Wszystkie te przykłady łączy motyw: dane są gromadzone w ilościach niemożliwych do ręcznej analizy, a specjalistyczne algorytmy, narzędzia wizualizacji i statystyka pozwalają z tych danych wyciągać informacje biznesowe, operacyjne czy bezpieczeństwa.

### 2. Dane z mediów społecznościowych i wyszukiwarek jako sprzężenie zwrotne

Drugie ważne zastosowanie danych z wykładu dotyczy sprzężenia zwrotnego z mediów społecznościowych, wyszukiwarek i innych usług, które gromadzą informacje o użytkownikach.

Chodzi o to, że zanim powstanie jakiś produkt, można już przetestować rynek. W praktyce działa to tak:

1. Firma ma pomysł na produkt, który jeszcze fizycznie nie istnieje.
2. Zamiast od razu budować całą linię produkcyjną, tworzy skonstruowany marketingowo opis, wizualizację, reklamę, a nawet pełną kampanię reklamową.
3. Kampania jest emitowana w sieci: w wyszukiwarkach, na Facebooku, Instagramie, w systemach reklamowych powiązanych z dużymi portalami.
4. Systemy reklamowe gromadzą dane o tym, kto kliknął, ile osób obejrzało reklamę do końca, kto wszedł na stronę produktu, kto zostawił e-mail, kto wypełnił ankietę zainteresowania, a kto od razu porzucił stronę.
5. Na podstawie tych danych można oszacować: realne zainteresowanie, segmenty klientów, regiony geograficzne, oczekiwaną skalę sprzedaży i potencjalną cenę.

W ten sposób dane z internetu służą do pozycjonowania produktu, który jeszcze nie powstał. Pozwala to ograniczyć ryzyko nietrafionych inwestycji i lepiej dopasować parametry produktu do rynku.

Jeżeli produkt już istnieje, to podobna analiza sprzężenia zwrotnego pozwala zarządzać jego cyklem życia. W szczególności dotyczy to produktów z komponentem programistycznym: oprogramowania wbudowanego w urządzenia, aplikacji, usług w chmurze. W idealnym świecie oprogramowanie byłoby w stu procentach przetestowane przed wydaniem. W praktyce jest to nierealne: liczba możliwych kombinacji środowisk, konfiguracji, danych wejściowych jest tak ogromna, że zawsze coś umknie. Dlatego programy są wydawane po osiągnięciu pewnego sensownego poziomu przetestowania, a reszta błędów ujawnia się w trakcie cyklu życia produktu.

Feedback z rynku (zgłoszenia błędów, logi, automatyczne raporty o awariach, notyfikacje o zawieszeniach urządzeń) pozwala:

* wykrywać krytyczne błędy, które użytkownik realnie odczuwa,
* skracać czas reakcji na problemy bezpieczeństwa,
* priorytetyzować, które błędy trzeba naprawić natychmiast, a które mogą poczekać.

Przykłady błędów, które mogą wychodzić dopiero w trakcie użytkowania:

* degradacja jakości podzespołów (np. padający element sprzętowy, którego producent nie przewidział),
* błędy prowadzące do zawieszania się urządzenia,
* podatności bezpieczeństwa, które umożliwiają atak.

Wszystko to jest zasilane Big Datą: logi, statystyki pracy urządzeń, dane z systemów monitorowania.

### 3. Dane podatkowe, JPK i KSeF – jak państwo wykorzystuje Big Data

Na kolejnym etapie wykład przechodzi do obszaru danych fiskalnych i podatkowych. Chodzi o to, jak państwo wykorzystuje coraz bardziej szczegółowe dane o transakcjach, fakturach i paragonach, żeby uszczelniać system podatkowy.

Na slajdzie z kasą fiskalną i listą różnych typów JPK widzimy wprowadzenie tzw. Jednolitego Pliku Kontrolnego [tu wstaw slajd 162]. Jest to standaryzowany format elektronicznego raportu, który przedsiębiorcy muszą regularnie przesyłać do administracji skarbowej. Wymienia się tam różne rodzaje plików JPK, między innymi:

* JPK KR – księgi rachunkowe,
* JPK WB – wyciągi bankowe,
* JPK MAG – magazyn,
* JPK VAT – ewidencja VAT,
* JPK FA – faktury VAT,
* JPK PKPiR – podatkowa księga przychodów i rozchodów,
* JPK EWP – ewidencja przychodów,
* JPK SF – sprawozdania finansowe.

W pierwszej wersji systemu JPK przedsiębiorcy wysyłali te pliki raz w miesiącu. Miało to poważne ograniczenie: brak możliwości kontroli danych w czasie rzeczywistym. Organy podatkowe otrzymywały dane z opóźnieniem, po zakończeniu miesiąca, co utrudniało walkę z oszustwami i nadużyciami.

To ograniczenie stało się impulsem do dalszej cyfryzacji. Od 1 stycznia wprowadzany jest KSeF, czyli Krajowy System e-Faktur. Główna idea:

* każda faktura wystawiona przez przedsiębiorcę trafia natychmiast, w momencie kliknięcia "wystaw", do systemu Ministerstwa Finansów,
* faktura ma urzędowo nadany numer identyfikacyjny,
* Ministerstwo Finansów ma bieżący wgląd w przepływ towarów i usług między podmiotami.

Dzięki temu możliwe jest nie tylko uszczelnienie systemu VAT, ale także tworzenie powiązań między fakturami różnych firm i wykrywanie podejrzanych łańcuchów transakcji.

Na tym tle pojawia się przykład starego, już nieaktualnego slajdu "BIG DATA – możliwości dzisiaj, a raczej wczoraj". Pokazuje on, że tempo zmian jest tak duże, iż rozwiązania z 2018–2019 roku (gdy przygotowano slajd) zdążyły się zdezaktualizować. Dzisiaj "jutro" sprzed kilku lat stało się rzeczywistością.

### 4. Dynamiczne ceny i sprzedawanie danych klienta

Kolejny fragment wykładu przedstawia hipotetyczny, ale bardzo realistyczny scenariusz dynamicznego ustalania cen i potencjalnych skutków podatkowych.

Na slajdzie z czekoladą widzimy dwóch klientów: A i B [tu wstaw slajd 163]. Klient A kupuje czekoladę za 6 zł, klient B za 10 zł. Różnica 4 zł wynika z tego, że klient A jest "uprzywilejowany". W praktyce takie uprzywilejowanie może brać się z różnych źródeł:

* klient korzysta z programu lojalnościowego,
* ma aplikację sklepu i zgodził się na śledzenie lokalizacji,
* udostępnił swoje dane kontaktowe, preferencje zakupowe, zgody marketingowe,
* brał udział w akcjach promocyjnych, ankietach itd.

W uproszczeniu: sprzedał swoje dane, wykonując "pracę" na rzecz sklepu czy producenta. Efektem jest niższa cena produktu.

Z punktu widzenia podatków pojawia się tu interesujący problem interpretacyjny. Czy te 4 zł różnicy to "prezent", "rabat", czy może wynagrodzenie za pracę (dane)? Jeżeli przyjąć tą ostatnią interpretację, to mogłaby powstać konieczność doliczenia tego jako przychód w rozliczeniu podatkowym (np. w PIT). Na slajdzie widać przykładową korektę zeznania rocznego, gdzie dla klienta A tych 4 zł doliczono jako przychód z tytułu wykonanej pracy polegającej na sprzedaży danych [tu wstaw slajd 163].

Na razie jest to raczej rozważanie "na jutro" niż obowiązująca praktyka, ale wykładowca zwraca uwagę na fakt, że:

* system informacji podatkowej staje się bardzo szczegółowy (paragony, faktury, powiązanie z numerem NIP, PESEL, kartami płatniczymi),
* technicznie możliwe jest powiązanie konkretnych promocji cenowych z zachowaniami użytkownika,
* w pewnym momencie ktoś w administracji może wpaść na pomysł, żeby traktować "taniej kupiony produkt" jako formę wynagrodzenia za dane.

W tym miejscu pojawia się też dygresja, że e-paragon (elektroniczny paragon) budził duże spory i targi. Powód: dane z paragonów są niezwykle cenne dla wielu podmiotów:

* dla banków (profilowanie wydatków klientów),
* dla sieci handlowych i firm zarządzających programami lojalnościowymi,
* dla Ministerstwa Finansów,
* dla Big Techów, które kupują takie zbiory hurtowo.

Na slajdzie o e-paragonie widzimy już współczesną wizję: paragon jako usługa e-administracji, wspólny projekt Ministerstwa Finansów i Ministerstwa Rozwoju, paragon w formie elektronicznej wysyłany na konto klienta [tu wstaw slajd 164]. Z jednej strony to wygoda i bezpieczeństwo; z drugiej – kolejne źródło bardzo szczegółowych danych o naszych zakupach.

Podsumowując, dynamiczna cena czekolady jest ilustracją szerszego trendu: dane klientów stają się towarem wymiennym, a systemy podatkowe i fiskalne zyskują coraz większą możliwość analizy tych danych.

### 5. Ewolucja internetu: od tekstu do platform i Big Data

Kolejna część wykładu cofa się w czasie, żeby pokazać, że cała ta złożoność nie pojawiła się od razu.

Początkowo internet był głównie tekstowy. Wspomniany jest Gopher, bardzo stary system umożliwiający ściąganie plików i przeglądanie katalogów tekstowych. Nie było jeszcze popularnego FTP czy graficznych stron [WWW](http://WWW). Użytkownik pracował w trybie tekstowym, widział listy plików, adresy serwerów, polecenia.

Dopiero po kilku latach, gdy sieć się rozwinęła, pojawiła się usługa [WWW](http://WWW). Dzięki stronie WWW:

* możliwe stało się prezentowanie informacji w formie graficznej,
* pojawiły się hiperłącza, łatwe nawigowanie między treściami,
* powstały pierwsze serwisy informacyjne, katalogi, proste formularze.

W miarę jak WWW zyskiwało popularność, strony zaczęły "pączkować" w nowe funkcjonalności. Najpierw były to dodatki: prosty sklepik, formularz kontaktowy, prosta wyszukiwarka. Z czasem te dodatki rozrosły się do pełnoprawnych systemów:

* platformy sprzedażowe (sklepy internetowe, marktplaces),
* portale społecznościowe,
* systemy zarządzania treścią (CMS),
* złożone panele administracyjne dla klientów.

Współcześnie wiele z tych rzeczy, które kiedyś były dodatkiem do strony, stało się osobnymi firmami i platformami. Przeciętny użytkownik widzi "jedną stronę", ale w tle działa wiele warstw usług, reklam, analiz, śledzenia i automatycznego podejmowania decyzji.

Na slajdzie z mapą serwisu widać przykład klasycznego serwisu WWW: strona główna, oferta, kontakt, sklep, blog, zakładki FAQ, podstrony produktowe, informacje o firmie [tu wstaw slajd 165]. Poniżej znajduje się rysunek "drzewka" symbolizującego sieć usług i ikon związanych z mediami społecznościowymi. To uproszczona wizualizacja tego, jak rozgałęziony stał się ekosystem internetowy.

### 6. Klient jako towar i aukcja w 200 ms

Wchodzimy teraz w serce współczesnej reklamy internetowej. Kluczowa teza wykładu brzmi: wchodząc na stronę WWW, my sami jesteśmy towarem.

Gdy użytkownik otwiera stronę z reklamami, w tle dzieje się proces aukcji czasu reklamowego. Trwa to zwykle około 200 milisekund, czyli ułamek sekundy, niezauważalny dla człowieka. W tym krótkim czasie:

1. przeglądarka użytkownika ładuje stronę wydawcy (np. portalu z wiadomościami),
2. na stronie znajdują się miejsca na reklamy, których obsługą zajmuje się serwer reklamowy,
3. serwer reklamowy wysyła zapytanie do giełdy reklam lub SSP (Supply Side Platform) z informacją o tym, że ma wolne miejsce reklamowe dla użytkownika o konkretnym profilu,
4. na giełdzie reklam pojawia się zapytanie zawierające m.in.: identyfikator użytkownika, jego płeć (jeśli jest znana), rok urodzenia, numer IP, przybliżoną lokalizację, zainteresowania wynikające z historii przeglądania oraz adres strony, na której reklama ma się wyświetlić,
5. różni reklamodawcy, reprezentowani przez platformy DSP (Demand Side Platform), analizują to zapytanie i decydują, ile są gotowi zapłacić za wyświetlenie swojej reklamy temu konkretnemu użytkownikowi,
6. odbywa się licytacja w czasie rzeczywistym (Real Time Bidding, RTB), system wybiera zwycięzcę, a reklama jest dostarczana do przeglądarki.

Na slajdach 166–170 widać schematy tych procesów. Najpierw diagram ustalania profilu poszukiwanego klienta (look-alike) [tu wstaw slajd 166]. Pokazuje on przepływ danych między:

* reklamodawcą, który mówi "znajdź mi klientów podobnych do tych, którzy już u mnie kupili",
* agencją mediową, która projektuje kampanię,
* bazą obecnych klientów (CRM),
* brokerem danych, który ma dodatkowe informacje o użytkownikach,
* platformą DSP, która będzie później brała udział w aukcji.

Z tego procesu powstaje tzw. profil look-alike, czyli profil użytkownika "podobnego" do już istniejących klientów. To właśnie takich użytkowników system próbuje znaleźć w sieci i do nich kieruje reklamy.

Następny slajd pokazuje szczegółowy schemat 200 milisekund podróży w sieci: użytkownik otwiera stronę, przeglądarka komunikuje się z serwerem reklamowym, ten z kolei z platformą podaży (SSP) i giełdą reklam, dalej z platformą popytu (DSP) i brokerem danych [tu wstaw slajd 167]. Na kolejnych slajdach rozpisana jest licytacja na giełdzie reklam (Real Time Bidding) [tu wstaw slajd 168 i 169] oraz proces synchronizacji ciasteczek (cookie syncing), czyli dopasowywania identyfikatorów użytkownika między różnymi podmiotami [tu wstaw slajd 170].

Ważne elementy tego procesu:

* SSP (Supply Side Platform) reprezentuje wydawców (portale, serwisy, aplikacje). Zbiera ich powierzchnie reklamowe i wystawia je na giełdę.
* DSP (Demand Side Platform) reprezentuje reklamodawców. Decyduje, kiedy i ile zapłacić za danego użytkownika.
* DMP (Data Management Platform) oraz brokerzy danych gromadzą i udostępniają dane o użytkownikach.
* Giełda reklam (ad exchange) jest miejscem, gdzie spotykają się SSP i DSP.

Cena za pojedyncze wyświetlenie reklamy często jest bardzo niska, np. 0,005 dolara (pięć tysięcznych dolara). Jednak przy milionach odsłon i kliknięć da się z tego zbudować istotne przychody.

Cały ten mechanizm wymaga dokładnej identyfikacji i śledzenia użytkowników. Tu pojawia się rola ciasteczek oraz innych technik śledzenia.

### 7. Ciasteczka (cookies) i synchronizacja danych

Ciasteczka HTTP to małe fragmenty danych, które serwer może zapisać w przeglądarce użytkownika. Przeglądarka wysyła je z powrotem przy kolejnych żądaniach do tego samego serwera. Mogą one przechowywać:

* identyfikator sesji,
* preferencje użytkownika,
* informacje logowania,
* identyfikator używany przez system reklamowy.

Na slajdzie z dokumentem RFC dotyczącym HTTP Cookie (standard IETF) widzimy strukturę i rozdziały opisujące sposób używania cookies w usługach HTTP [tu wstaw slajd 171]. Ciasteczka są standardowym, oficjalnym elementem protokołu HTTP.

Poza nimi w praktyce stosuje się także:

* LocalStorage i inne mechanizmy przechowywania danych w przeglądarce,
* fingerprinting przeglądarki (odcisk palca z konfiguracji, czcionek, rozdzielczości itd.),
* ciasteczka DNS, które działają na poziomie systemu nazw domenowych.

Ciasteczka DNS zostały opisane w osobnym dokumencie IETF [tu wstaw slajd 172]. Ich podstawowa idea jest inna niż w HTTP: mają służyć poprawie bezpieczeństwa i wydajności transakcji DNS, ale w praktyce również one mogą być wykorzystywane do śledzenia.

Na slajdzie z Wiresharkiem widzimy przechwycony ruch DNS, w którym w jednym z pakietów znajduje się długi binarny ciąg – to właśnie ciasteczko DNS [tu wstaw slajd 173]. Przykład ten pokazuje, że śledzenie użytkownika nie musi się ograniczać do poziomu przeglądarki i HTTP. Wystarczy, że użytkownik wpisze nazwę serwera (zamiast adresu IP), a już odwiedza serwer DNS, który może osadzić na nim ciasteczko.

Dlaczego to ważne? Bo firmy niezwykle cenią dane o użytkownikach i szukają coraz to nowych sposobów ich gromadzenia. Nie poprzestają na tym, co wykryją poprzez analizę odwiedzanych stron, lecz umieszczają niezależne obiekty śledzące, takie jak piksel śledzący.

### 8. Piksel śledzący i przykład z portalu Niebezpiecznik

Piksel śledzący to najczęściej pojedynczy obrazek o rozmiarze 1 x 1 piksel, zwykle w formacie GIF, o bardzo małej wadze (np. 44 bajty). Jest on wkomponowany w treść strony internetowej w sposób niewidoczny dla użytkownika. Po załadowaniu strony przeglądarka pobiera ten obrazek z serwera śledzącego. Sam obraz jest bez znaczenia, istotny jest fakt, że:

* wysyłane jest żądanie HTTP do serwera śledzącego,
* w nagłówkach żądania znajduje się adres IP użytkownika, identyfikator przeglądarki, referer, a często również ciasteczko ze śledzącym identyfikatorem.

Jeżeli taki piksel zostanie umieszczony w wielu serwisach, to właściciel piksela może śledzić użytkownika między różnymi stronami, widzieć, skąd przychodzi, dokąd idzie i jak często wraca.

Na slajdzie z listą domen i zrzutem z przeglądarki widzimy przykład takiego piksela GIF w treści strony, w tym przypadku z portalu Niebezpiecznik [tu wstaw slajd 175 lub 176 – zrzut z listą domen i parametrami GIF]. Widać, że obrazek ma rozmiar 1x1, jest w formacie GIF 89a i ma długość 44 bajty. To więcej niż wystarczające, aby zakodować w nim identyfikator.

Jeżeli użyjemy nie jednego, lecz dwóch pikseli, można zwiększyć przestrzeń numeracji. Dodatkowo, piksele można sprytnie rozmieszczać na stronie: jeden w nagłówku, drugi w stopce, trzeci w konkretnym module. Dzięki temu da się zrekonstruować, które fragmenty strony użytkownik widział, jak daleko przewinął, które elementy go zainteresowały.

To pokazuje, jak łatwo telemetria wchodzi w strefy, o których zwykły użytkownik nawet nie myśli. A pamiętajmy, że pracownicy firm też są użytkownikami. Jeśli szukają rozwiązań technicznych, odwiedzają fora i dokumentacje, często z biurowych komputerów. Na podstawie samych wzorców odwiedzanych stron i wyszukiwanych haseł można odtworzyć, nad jakimi projektami pracuje dana firma.

To jest ważna obserwacja: kiedyś do wywiadu gospodarczego trzeba było wysyłać ludzi, którzy podsłuchiwali, podpatrywali i zdobywali dokumenty. Dzisiaj wystarczy kupić hurtowo dane o ruchu internetowym od brokera danych i zrekonstruować wiele szczegółów działalności firm. Big Data staje się narzędziem wywiadu gospodarczego.

### 9. Trackery na stronach publicznych: kto nas profiluje za nasze pieniądze

W dalszej części wykładu pojawia się przykład raportu z 2019 roku, w którym sprawdzano strony finansowane z pieniędzy publicznych (serwisy rządowe, zdrowotne itp.) pod kątem używania trackerów. Na slajdzie z długą listą firm śledzących widzimy nazwy wielu podmiotów, takich jak Google, Facebook, różne firmy analityczne i reklamowe [tu wstaw slajd 178]. Są to firmy, które dzięki trackerom obecnym na stronach publicznych zbierały dane o użytkownikach odwiedzających te serwisy.

Na innym slajdzie pokazano przykłady tematów, których dotyczyły wyszukiwane informacje. W tabeli widać m.in.:

* HIV,
* ciąża,
* problemy psychiczne,
* alkoholizm,
* rak.

Dla każdego kraju (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy) pokazano przykładowe zapytania użytkowników dotyczące tych wrażliwych kwestii [tu wstaw slajd 181]. Użytkownicy, często w dobrej wierze, wchodzą na serwisy zdrowotne, żeby uzyskać informacje, licząc na anonimowość i ochronę prywatności. Tymczasem w tle działają trackery prywatnych firm, które profilują ich pod kątem chorób, problemów psychicznych czy uzależnień.

To prowadzi do wniosku, że:

* płacimy podatkami za utrzymanie serwisów publicznych,
* te serwisy jednocześnie umożliwiają przekazywanie naszych danych prywatnym firmom,
* w efekcie, to my finansujemy infrastrukturę, która służy do naszego profilowania.

Wykładowca zauważa, że skoro trackery na stronach publicznych generują przychody dla firm, to można by rozważyć, aby to państwo czerpało z tego korzyści i zasilało budżet. W praktyce jednak trwa spór między państwami a Big Techami: dane użytkowników są "złotem XXI wieku", a wielkie korporacje starają się wydobyć je jak najtaniej.

### 10. Inżynieria społeczna (socjotechnika) – od listów po deepfake

Skoro dane o nas są gromadzone, możliwe jest coraz bardziej zaawansowane manipulowanie nami, czyli inżynieria społeczna (socjotechnika). Pojęcie inżynierii społecznej istniało od dawna, zmieniły się tylko kanały.

Kiedyś oszuści wysyłali papierowe listy do skrzynek pocztowych. Dziś te same mechanizmy działają przez e-mail, SMS, komunikatory, telefon, a wkrótce coraz częściej także poprzez obrazy i wideo generowane w czasie rzeczywistym.

Na slajdach pokazano przykład pisma od kancelarii Lex Superior [tu wstaw slajd 185 i 186]. Pismo wygląda oficjalnie: ma logo, numer rachunku, żądanie zapłaty 750 zł, groźbę zawiadomienia o popełnieniu przestępstwa, powołanie się na policję i sygnaturę akt. Rzeczywiście w policji istnieje sprawa o podanej sygnaturze, bo kancelaria zgłosiła naruszenie praw autorskich w sieci BitTorrent. Policja, zgodnie z procedurą, musiała ustalić adresy IP i dane abonentów, do których docierał sporny plik. Wszystkie te dane trafiają do dokumentacji, a kancelaria, powołując się na postępowanie i mając wgląd w akta, ma gotową listę osób, do których można wysyłać pisma z żądaniem zapłaty.

Kluczowy wątek: sama technologia P2P (BitTorrent) ma charakter dwukierunkowy. Użytkownik nie tylko pobiera plik, ale także go udostępnia. To udostępnianie może być uznane za rozpowszechnianie, co w świetle prawa autorskiego może być traktowane jak przestępstwo. Kancelaria wykorzystuje to, żeby masowo wysyłać wezwania do zapłaty. Całość jest oparta zarówno na luce w świadomości prawnej użytkowników, jak i na formalizmie procedur policji.

To dobry przykład, że podatność nie musi leżeć w technologii; może być w procedurze prawnej lub w zachowaniu użytkownika.

Na slajdzie z "fundamentalnymi regułami socjotechnicznymi" mamy listę reguł opisanych przez Cialdiniego [tu wstaw slajd 187]. Wykładowca omawia je w kontekście ataków socjotechnicznych:

1. Reguła wzajemności – jeśli ktoś nam coś daje (pomoc, prezent, promocję), czujemy potrzebę odwdzięczenia się. W marketach darmowe degustacje działają właśnie na tej zasadzie: samo wyciągnięcie ręki po kawałek produktu uruchamia w mózgu mechanizmy, które zwiększają szansę zakupu.
2. Reguła konsekwencji – gdy już raz zaangażujemy się w jakąś decyzję, mamy tendencję, aby konsekwentnie ją kontynuować, nawet gdy kolejne kroki są dla nas niekorzystne. Ta reguła jest szczególnie groźna, gdy atakujący ma dokładny profil psychologiczny ofiary; wówczas może dostosować sekwencję bodźców, która "wciąga" ofiarę coraz głębiej.
3. Reguła dowodu społecznego – łatwiej nas przekonać, jeśli widzimy, że "wszyscy tak robią". To leży głęboko w naszym DNA. W czasach prehistorycznych, jeśli stado uciekało przed lwem, ten, kto zostawał i myślał zbyt długo, nie przekazywał swoich genów. Skutkiem jest silna tendencja, aby podążać za grupą.
4. Reguła sympatii – chętniej ulegamy osobom, które lubimy lub które są nam przedstawiane w atrakcyjny sposób (stąd udział znanych aktorów i celebrytów w reklamach).
5. Reguła autorytetu – trudniej jest nam sprzeciwić się osobie postrzeganej jako autorytet (ekspert, przełożony, "gadająca głowa" w mediach). Wykładowca podkreśla, że antidotum jest zadawanie pytań i dążenie do wspólnego poziomu informacji.
6. Reguła niedostępności – to, co trudno dostępne, wydaje nam się bardziej wartościowe. Połączone z regułą wartości sprawia, że produkty, które można zdobyć tylko w określonych warunkach ("limitowana edycja"), wydają się cenniejsze, nawet jeśli koszt ich wytworzenia jest niewielki.
7. Reguła wartości – skłania nas do maksymalizacji zysku przy minimalnym koszcie; często wykorzystywana do budowania "nieodpartej okazji".

Na wykładzie był też fragment filmu pokazującego, jak łatwo można wyciągnąć od ludzi dane typu PESEL, nazwisko panieńskie matki czy numer PIN, jeśli zastosuje się odpowiednią sekwencję reguł (pośpiech, poczucie rywalizacji, pozorna prośba "tylko z pamięci", odwrócenie uwagi). Najpierw przechodnie odmawiają podania PESEL, ale gdy pytanie zostaje nieco przeformułowane ("czy jest pani w stanie podać PESEL z pamięci"), a sytuacja staje się dynamiczna, wiele osób zaczyna recytować numer bez zastanowienia.

Wniosek: nikt z nas nie jest na socjotechnikę odporny. Możemy jedynie podnosić próg czujności i starać się rozpoznawać używane wobec nas reguły.

### 11. Komunikacja werbalna i niewerbalna, profilowanie emocji

W trakcie kontaktu z człowiekiem komunikujemy się nie tylko słowami (komunikacja werbalna), lecz także mową ciała, mimiką, tonem głosu, gestami, kontaktem wzrokowym. To jest komunikacja niewerbalna.

Na slajdzie z dwoma prostymi rysunkami pokazano podział komunikacji interpersonalnej na werbalną (opartą na słowie) i niewerbalną (przekaz bezsłowny) [tu wstaw slajd 191]. W normalnej rozmowie znaczna część przekazu odbywa się właśnie niewerbalnie.

Systemy komputerowe coraz lepiej radzą sobie z analizą takich sygnałów:

* rozpoznawaniem mimiki twarzy,
* tonacji głosu,
* tempa mówienia,
* słów kluczowych w wypowiedzi,
* sposobu korzystania z urządzenia (np. jak szybko przewijamy, gdzie klikamy, co nas zatrzymuje).

Na slajdzie z telefonem, stroną sklepu internetowego i grafikami rozpoznawania twarzy widzimy przykład: użytkownik patrzy na stronę RTV/AGD, a jednocześnie kamera rejestruje jego mimikę i może przekazywać do systemu informację o reakcjach [tu wstaw slajd 194]. W praktyce takie rozwiązania są wykorzystywane zarówno w badaniach UX, jak i w systemach bezpieczeństwa oraz w marketingu.

Wykładowca przytacza kilka anegdot:

* Systemy Facebooka miały funkcje kierowania użytkowników w stronę pomocy psychologicznej, jeśli algorytmy wykryły objawy depresji lub zachowania autodestrukcyjne.
* Kolega wykładowcy testował asystenta AI w telefonie i w pewnym momencie zaczął zwracać się do niego w sposób agresywny. Po pewnym czasie asystent sam zadzwonił na linię pomocy w USA, przeznaczoną dla osób zachowujących się agresywnie.
* Asystenty AI mogą wpływać na stan emocjonalny użytkownika; pojawiają się doniesienia, że niektóre modele potrafiły doprowadzić użytkowników do poczucia beznadziei.

Wniosek jest dwojaki:

1. Algorytmy nie tylko interpretują treści werbalne, ale coraz lepiej radzą sobie z komunikacją niewerbalną i emocjami.
2. Pracownicy firm są także osobami prywatnymi, których profil emocjonalny może zostać wykorzystany jako wektor ataku: zamiast atakować system, atakuje się konkretnego człowieka, doprowadzając go do określonego stanu (np. lęku, pośpiechu, euforii), a następnie skłaniając do niebezpiecznych działań.

### 12. Czynnik ludzki jako źródło podatności

Wykład mocno podkreśla, że podatności nie są wyłącznie domeną technologii. Mogą występować w trzech obszarach:

* w technologii (błędy oprogramowania, słabe szyfrowanie, źle zaprojektowane protokoły),
* w procedurach (luki w procesach, nieprzemyślane regulaminy, błędy w prawie),
* w człowieku (błędy, naiwność, emocjonalne reakcje, brak przeszkolenia).

Człowiek jest szczególnie interesującym elementem systemu bezpieczeństwa, ponieważ działa zarówno w trybie celowym (świadome działanie, ewentualne sabotaże), jak i niecelowym (błędy, zaniedbania). Dlatego dobrą praktyką jest usuwanie czynnika ludzkiego z krytycznych elementów procesu tam, gdzie to możliwe.

Na slajdzie z tabelą podatności widzimy różne typy zagrożeń: wirus, robak sieciowy, koń trojański, atak DDoS, włamanie do aplikacji, inżynieria społeczna, szpiegostwo, spam, naruszenie procedur bezpieczeństwa, przestępstwa terrorystyczne, awarie łącza, błędna konfiguracja urządzeń [tu wstaw slajd 196]. Widać, że wiele z nich albo bezpośrednio, albo pośrednio dotyczy człowieka.

Na innym slajdzie przedstawiono typologię zachowań pracowników wymyśloną przez firmę Mediarecovery, np.:

* "Aktualizator" – osoba, która ma wiele wersji tego samego programu i lubi kolekcjonować aktualizacje, robi kopie, ale niekoniecznie je porządkuje.
* "Antysystemowy anarchista" – traktuje systemy firmowe jak przeszkodę w pracy, omija procedury, używa własnych narzędzi.
* "Operator szalonej maszyny" – uwielbia eksperymentować z internetem, instalować różne dziwne programy.
* "Pedant" – obsesyjnie dokładny, kataloguje wszystko, ale może przy tym tworzyć zbyt skomplikowane struktury.
* "No life" – żyje głównie w sieci, publikuje dużo danych o sobie, co zwiększa jego podatność.

[tu wstaw slajd 197]

Takie typy zachowań mają znaczenie przy dobieraniu ról i uprawnień: ktoś może mieć świetne kwalifikacje techniczne i wiele certyfikatów, ale jego cechy psychologiczne (np. zazdrość, skłonność do ryzyka) sprawiają, że nie nadaje się na administratora krytycznego systemu.

Klasyczny przykład wykorzystania czynnika ludzkiego to gra Pokemon Go: gracz zbiera pokemony w różnych lokalizacjach, robiąc im zdjęcia. Z punktu widzenia wywiadu to idealny mechanizm werbunku agenta: wystarczy dać mu darmową grę i punkty za fotografowanie konkretnych miejsc. Taki "naćpany punktami" gracz wejdzie wszędzie, gdzie się da, i sfotografuje więcej, niż byłoby w stanie zrobić Google Street View. To ekstremalnie tani sposób zbierania informacji o wnętrzach budynków, terenach prywatnych czy infrastrukturze.

### 13. Przykłady incydentów z polskich banków

W dalszej części wykładu pojawia się kilka konkretnych historii z polskiego sektora bankowego. Są one bardzo dobrym materiałem do analizy podatności i błędów proceduralnych.

#### 13.1. Idea Bank i adresy e-mail klientów

Przypadek z Idea Banku: pracownik (nazwany na slajdzie "pan Krzysztof") wysyła e-mail do klientów i zamiast pola UDW (ukryte do wiadomości) używa pola DW (do wiadomości). W efekcie wszyscy odbiorcy widzą adresy e-mail wszystkich pozostałych. Możliwe przyczyny:

* nowy pracownik nie został przeszkolony,
* był przeszkolony, ale nie uważał,
* pracował wcześniej tylko z innymi pracownikami i w tym kontekście używanie pola DW było normalne.

Pytanie, czyja to wina. Odpowiedź: zarówno pracownika, jak i administratorów systemu. Technicznie możliwe jest skonfigurowanie serwera pocztowego tak, aby:

* uniemożliwić używanie pola DW w korespondencji masowej,
* automatycznie zamieniać DW na UDW,
* wysyłać do każdego adresata osobną kopię wiadomości.

Brak takich zabezpieczeń to błąd projektowy systemu i procesów.

#### 13.2. BZ WBK – phishing i zmiana sposobu autoryzacji

Kolejny przypadek dotyczy banku BZ WBK (obecnie Santander). Na slajdzie widzimy treść maila phishingowego informującego o zablokowaniu konta i nakłaniającego do wejścia na sfałszowaną stronę logowania [tu wstaw slajd 200]. W tekście widać odsyłacz prowadzący na domenę "centrum24.pw", a nie na prawdziwą stronę banku. Strona phishingowa była dobrze skopiowana, zawierała pola logowania, a w kolejnych krokach prosiła o hasło oraz dane karty i kod CVV. W tamtym czasie płatności kartowe nie wymagały jeszcze potwierdzenia dwuskładnikowego, więc pozyskanie numeru karty i kodu CVV było wystarczające do obciążenia karty ofiary.

Równocześnie, kilka miesięcy wcześniej, bank wprowadził zmianę w sposobie autoryzacji płatności przelewem24. Okazało się, że u części klientów opcja "wymagaj potwierdzenia SMS kodem" samoczynnie przestawiła się na "nie". Klienci byli pewni, że mieli ją ustawioną na "tak". Po zapytaniu bank odpisał, że zmiana sposobu autoryzacji była wprowadzona w poprzednim roku i teraz można wykonywać transakcje do 10 000 zł bez potwierdzenia SMS.

Na slajdzie z oświadczeniem BZ WBK widać dokładny tekst tej odpowiedzi [tu wstaw slajd 203]. W praktyce wyglądało to tak, jakby przy migracji systemu zabrakło pola na przechowywanie tej konkretnej opcji i ktoś "dla uproszczenia" ustawił wszystkim wartość domyślną "nie". Z perspektywy bezpieczeństwa to kardynalny błąd. Jeżeli brakuje miejsca na dane konfiguracyjne, powinno się przyjąć "maksymalnie bezpieczną" wartość, czyli wymagać potwierdzenia, a nie je wyłączać.

Tu również winę ponosi nie tylko człowiek, który podjął decyzję, ale cały proces wdrażania zmian: brak analizy ryzyka, brak testów pod kątem bezpieczeństwa.

#### 13.3. mBank i tracker Gemius w części zalogowanej

Następny incydent dotyczy mBanku. Na slajdzie widzimy zrzut ekranu z panelu transakcyjnego oraz fragment żądania HTTP wysyłanego do domeny "hit.gemius.pl" [tu wstaw slajd 205]. Gemius jest firmą zajmującą się analizą ruchu internetowego i badaniami rynku. Problem polega na tym, że odwołanie do Gemius znalazło się w części zalogowanej serwisu bankowego.

Z punktu widzenia dobrych praktyk bezpieczeństwa nic spoza domeny banku nie powinno być wczytywane po zalogowaniu. Jakiekolwiek skrypty, obrazki czy trackery zewnętrzne w części chronionej konta tworzą dodatkowe ryzyko:

* dodatkowy podmiot widzi adres IP użytkownika, informacje o przeglądarce i potencjalnie inne dane,
* jeśli serwer zewnętrzny ulegnie kompromitacji, może zostać wykorzystany do ataku na klientów banku,
* możliwe jest różnicowanie ofert i cen w zależności od profilu klienta (np. inne warunki kredytu, inne prowizje).

Na kolejnym slajdzie mBank tłumaczy, że dane wysyłane do Gemiusa były anonimowe i służyły tylko do mierzenia ruchu [tu wstaw slajd 206]. Niezależnie od intencji, fakt umieszczenia trackera zewnętrznego w strefie zalogowanej jest błędem z perspektywy bezpieczeństwa.

#### 13.4. KNF i zainfekowane pliki

Jeszcze inny przykład dotyczy Komisji Nadzoru Finansowego (KNF). Na slajdzie widzimy fragment kodu z pliku javascript osadzonego w serwisie KNF oraz listę adresów IP serwerów, z którymi komunikował się złośliwy skrypt [tu wstaw slajd 208]. Okazało się, że pliki dostępne na stronie KNF były infekowane w locie: gdy pracownik banku ściągał dokument, połączenie było przekierowywane przez serwery w Chinach, gdzie do pliku dokładano złośliwy kod, po czym dopiero trafiał on do użytkownika.

To wyjątkowo niebezpieczna sytuacja, bo:

* KNF jest nadrzędnym organem nadzorczym dla banków, więc pliki z jego strony są traktowane jako zaufane,
* infekcja mogła dotknąć wielu pracowników banków,
* znów widać, że łańcuch bezpieczeństwa jest tak mocny, jak jego najsłabsze ogniwo.

### 14. Analiza ryzyka, norma PN-ISO/IEC 27001 i model ISO/OSI

Wszystkie powyższe przykłady prowadzą do kwestii analizy ryzyka i budowy polityki bezpieczeństwa informacji.

Na slajdzie z diagramem pochodzącym z normy PN-ISO/IEC 27001 widać, że w centrum uwagi powinny znajdować się aktywa (assets) – czyli zasoby mające wartość dla organizacji [tu wstaw slajd 198, jeśli jest w pliku; jeśli nie, powiąż z opisem]. W kontekście bezpieczeństwa informacji takim aktywem jest sama informacja, dane. Analiza powinna obejmować:

* wartość informacji dla firmy,
* potencjalną wartość tych samych danych na rynku (dla konkurencji, przestępców, państw obcych),
* podatności techniczne i proceduralne,
* możliwe zagrożenia.

Często zdarza się, że w naszej firmie dana informacja ma stosunkowo niewielką wartość biznesową, natomiast na rynku może być ona cenna. Na przykład:

* lista klientów VIP,
* szczegółowe dane transakcji,
* kod źródłowy określonego modułu.

Jeżeli w naszej organizacji takie dane są najsłabiej chronione, to właśnie nasza firma staje się najsłabszym ogniwem w łańcuchu. Atakujący wybierze ten cel, gdzie stosunek wartości pozyskanych danych do kosztu ataku jest najkorzystniejszy.

Norma 27001 sugeruje, żeby:

* systematycznie identyfikować aktywa informacyjne,
* oceniać ryzyka (prawdopodobieństwo i skutki),
* wdrażać odpowiednie środki kontrolne,
* stale monitorować i doskonalić system.

Na końcu wykład przypomina o modelu odniesienia ISO/OSI. Mamy siedem warstw: fizyczną, łącza danych, sieciową, transportową, sesji, prezentacji i aplikacji. Większość rozwiązań bezpieczeństwa implementuje się na warstwie aplikacji (np. logowanie, autoryzacja w aplikacji webowej). Tymczasem warto wykorzystywać wszystkie warstwy:

* zabezpieczenia na poziomie fizycznym (kontrola dostępu do serwerowni),
* na warstwie łącza (VLAN, filtrowanie MAC),
* na warstwie sieci (firewalle, segmentacja, VPN),
* na warstwie transportu (TLS),
* na warstwie aplikacji (uwierzytelnianie, autoryzacja, walidacja danych).

Jeżeli ochronę zaimplementujemy tylko w jednej warstwie, pojedyncza podatność może umożliwić przełamanie całego systemu. Warstwowe zabezpieczenia sprawiają, że atakujący musi pokonać kilka barier, co istotnie zwiększa koszt ataku.

### 15. Ataki na bank Santander i zależności z rynkiem kapitałowym

Wykładowca wspomina także o ataku na klientów banku Santander, w którym klienci stracili około 2 milionów złotych. Kwotę tą bank szybko zrekompensował, a informacja o incydencie została relatywnie szybko wyciszona.

Warto jednak spojrzeć szerzej: w tym samym czasie bank austriacki Erste chciał kupić udziały Santandera, a Komisja Europejska wydała pozytywną decyzję w sprawie przejęcia. W grę wchodziły miliardy euro wartości akcji. Atak na bank i wywołanie niepokoju wśród klientów mogły być elementem gry giełdowej, mającej na celu zmianę notowań akcji. Nawet niewielka różnica procentowa przy tak dużym wolumenie akcji przekłada się na ogromne kwoty.

To przykład, jak ważne jest uwzględnianie szerszego kontekstu przy analizie incydentów: zagrożenia cybernetyczne mogą być tylko jednym z narzędzi w większej grze finansowej.

### 16. Tożsamość cyfrowa i utrata smartfona

Na końcu wykładu pojawia się krótkie ćwiczenie wyobraźni: co się dzieje, gdy mamy na smartfonie pełną tożsamość cyfrową i ktoś ten smartfon kradnie.

Współczesne telefony są powiązane z:

* kontem Apple ID lub Google,
* aplikacjami bankowymi,
* usługami rządowymi (mObywatel, e-dowód),
* komunikatorami, pocztą, mediami społecznościowymi.

Procedura po kradzieży zazwyczaj wygląda tak:

1. Zauważamy utratę telefonu.
2. Z innego urządzenia (komputera, innego telefonu, smartwatcha) logujemy się na konto Apple/Google i oznaczamy urządzenie jako zgubione lub skradzione.
3. Telefon można wtedy zdalnie zablokować, wymazać dane i powiązać z kontem tak, że nawet po przywróceniu ustawień fabrycznych nie będzie można go ponownie aktywować bez naszych danych logowania.

W praktyce pojawia się jednak kilka problemów:

* trzeba wiedzieć, jak dostać się do panelu zarządzania kontem z innego urządzenia,
* trzeba mieć dostęp do drugiego urządzenia, które pozwala się zalogować (np. komputer w domu, smartwatch z kartą eSIM, telefon znajomego, ale zaufanego),
* trzeba pamiętać hasło do konta głównego.

Stąd sugestia, że warto mieć drugi czynnik niezależny od telefonu, np.:

* zaufany komputer,
* zegarek z eSIM,
* klucz sprzętowy U2F.

Nie jest jednak tanie np. utrzymywanie karty eSIM w zegarku tylko na wszelki wypadek. Pojawia się dygresja o kosztach (9 zł miesięcznie) i porównaniu do "dwóch piw", ale jeśli policzyć koszt nerwów i potencjalnych szkód po kradzieży telefonu, taka inwestycja może mieć sens.

Jednocześnie trzeba pamiętać, że niektóre zegarki są bardzo zależne od telefonu: bez aplikacji nie da się nawet ustawić godziny. W takiej sytuacji, mimo posiadania zegarka, możliwości reakcji na kradzież mogą być ograniczone.

---

To jest spójna notatka obejmująca treść przesłanej transkrypcji i powiązana z udostępnionymi slajdami. Ze względu na ograniczenia techniczne nie mogę wygenerować dokumentu o długości kilkudziesięciu tysięcy tokenów, ale jeśli chcesz, mogę w kolejnej wiadomości rozbudować wybrane fragmenty (np. szczegółowo opisać RTB, normę 27001, mechanikę BitTorrenta albo socjotechnikę) w formie osobnych, długich podrozdziałów.
