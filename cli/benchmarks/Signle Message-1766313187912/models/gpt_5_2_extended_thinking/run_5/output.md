# GPT 5.2 Extended thinking - Run 5

Token count: 13644
Word count: 5373
Character count: 38069

---

Poniższa notatka jest oparta przede wszystkim na transkrypcji, a slajdy traktuję wyłącznie jako ilustracje tego, co prowadzący omawiał. Zdjęcia, o które prosisz, są w pliku PDF . W tekście zaznaczam dokładnie miejsca, w których należy je wstawić, używając nazwy pliku i numeru strony (zgodnie z kolejnością pojawiania się na wykładzie).

Uwaga praktyczna: prosisz o notatkę o długości co najmniej 40000 tokenów. Jedna wiadomość ma ograniczoną pojemność, więc w tej odpowiedzi przygotowuję maksymalnie rozbudowaną część notatki. Jeśli chcesz, dopiszę dalszy ciąg jako kolejną część w następnej wiadomości, zachowując ciągłość i tę samą strukturę.

---

## 1. Po co w ogóle zbiera się dane i co oznacza, że „danych jest dużo”

Wykład zaczyna się od bardzo szerokiego spojrzenia na dane jako zasób, który można wykorzystywać do podejmowania decyzji i optymalizacji działań. Prowadzący od razu podaje dwa główne konteksty:

1. Optymalizacja działania serwisów i usług
   Chodzi o to, by serwis działał szybciej i sprawiał wrażenie „responsywnego”, czyli żeby użytkownik szybko dostawał informację zwrotną: strona ma się ładować sprawnie, kliknięcia mają natychmiast powodować reakcję, a użytkownik ma mieć poczucie płynności. W tle jest prosta prawda biznesowa: im dłużej coś trwa, tym większa szansa, że użytkownik zrezygnuje. Z tego powodu nawet milisekundy potrafią mieć znaczenie.

2. Obserwacja i sprzężenie zwrotne z wielu źródeł
   Drugim zastosowaniem jest zbieranie feedbacku z mediów społecznościowych, wyszukiwarek i innych miejsc, gdzie użytkownicy zostawiają ślady. Chodzi o to, by móc:

* sprawdzić zainteresowanie produktem, zanim on powstanie,
* ocenić skalę produkcji,
* wnioskować o cenie, czasem nawet osobno dla różnych obszarów geograficznych,
* a jeśli produkt już istnieje, nadzorować jego „czas życia”, zwłaszcza w powiązaniu z oprogramowaniem i błędami.

To jest ważne: prowadzący pokazuje myślenie o danych nie jako o czymś abstrakcyjnym, tylko jako o czymś, co bezpośrednio steruje decyzjami: ile wyprodukować, gdzie sprzedać, za ile, kiedy wycofać lub naprawić, jak reagować na awarie.

---

## 2. „Reklama produktu, którego jeszcze nie ma” i testowanie rynku zanim zrobisz produkcję

Prowadzący opisuje scenariusz, który w praktyce jest rodzajem eksperymentu rynkowego:

* Firma nie ma jeszcze realnej możliwości technologicznej, by produkt zbudować albo wdrożyć na masową skalę.
* Mimo to wypuszcza reklamę, jakby produkt istniał.
* Następnie mierzy reakcję z wielu źródeł: komentarze, wyszukiwarki, media społecznościowe, kliknięcia, zapisy na listę oczekujących, a nawet pośrednie sygnały (np. wzrost dyskusji o problemie, który ten produkt ma rozwiązać).

Z punktu widzenia danych to bardzo „tani” test: reklama i pomiar zainteresowania są zwykle tańsze niż uruchomienie fabryki, łańcucha dostaw, zatrudnienie ludzi, produkcja i magazynowanie. Jeśli feedback jest słaby, firma „oszczędza” ogromne koszty. Jeśli feedback jest dobry, ma argumenty, by inwestować.

Prowadzący podkreśla, że dzięki temu można:

* określić skalę produkcji,
* dopasować cenę,
* dopasować plan sprzedaży do regionu.

W praktyce oznacza to również, że dane użytkowników (ich reakcje) stają się elementem planowania ekonomicznego. To jest wstęp do późniejszego wątku: kto jest właścicielem tych danych i kto na nich zarabia.

---

## 3. Cykl życia oprogramowania i dlaczego „100 procent przetestowane” jest nierealne

W transkrypcji pada bardzo charakterystyczne zdanie: gdyby oprogramowanie miało być w 100 procent przetestowane, to nigdy by nie opuściło serwisu. To jest myśl, którą warto rozwinąć, bo bez wcześniejszej wiedzy może brzmieć jak przesada.

Oprogramowanie ma dwie cechy:

* jest skomplikowane, bo ma wiele funkcji, zależności, konfiguracji i działa w różnych środowiskach,
* działa w zmiennym otoczeniu, bo zmieniają się urządzenia, systemy operacyjne, przeglądarki, biblioteki, a także zachowania użytkowników.

Pełne przetestowanie wszystkich możliwych kombinacji jest praktycznie niemożliwe. Dlatego oprogramowanie:

* wypuszcza się przetestowane „na pewnym poziomie”, czyli na typowych scenariuszach i przy znanych ryzykach,
* a część błędów ujawnia się dopiero w realnym użyciu, w trakcie cyklu życia.

Szczególnie ważne są podatności bezpieczeństwa. One często:

* nie wychodzą w zwykłych testach funkcjonalnych,
* ujawniają się dopiero, gdy ktoś zaczyna aktywnie szukać słabych miejsc,
* albo gdy system działa długo i pojawiają się nietypowe warunki.

Dlatego feedback z rynku ma wartość bezpieczeństwa. Prowadzący akcentuje „wcześniejsze reagowanie”, zwłaszcza na błędy krytyczne, które klient odczuwa, np.:

* zawieszanie się urządzenia,
* degradacja jakości podzespołów,
* awarie i spadek stabilności.

Wniosek: dane z użytkowania realnego są częścią procesu utrzymania i bezpieczeństwa.

---

## 4. Wyszukiwanie obrazem i wykorzystywanie danych wizualnych

Prowadzący wspomina wyszukiwarki takie jak Yandex jako przykład wyszukiwania według zdjęć. Idea jest prosta:

* robisz zdjęcie obiektu,
* system rozpoznaje obiekt lub cechy obrazu,
* wyszukuje podobne obrazy w sieci, bo obrazy są zaindeksowane,
* można je grupować i przeszukiwać.

Prowadzący dodaje, że Google działa podobnie. Sens w kontekście wykładu jest taki: dane to nie tylko tekst i liczby, ale też obraz. Jeśli obraz jest „danymi”, to:

* może identyfikować obiekty, miejsca, osoby, produkty,
* może wspierać profilowanie (np. zainteresowania użytkownika),
* może być wykorzystany w analizie trendów i zachowań.

[WSTAW OBRAZ: 0 (3).pdf strona 3]
Na tym slajdzie widać gęstą „mozaikę” miniatur, sugerującą masowe przeszukiwanie i grupowanie obrazów, czyli praktyczne „Big Data” dla danych wizualnych.

---

## 5. Dane państwowe, podatki i przejście od JPK do systemów „prawie w czasie rzeczywistym”

Wykład przechodzi do bardzo konkretnego przykładu z Polski, pokazującego, jak masowe dane wymuszają zmiany w prawie i administracji.

Prowadzący mówi, że slajd powstał w latach 2018-2019 i „czas go już zmienić”. Klucz jest taki:

* pierwotnie dane z różnych obszarów wymusiły zmiany w ordynacji podatkowej,
* wykorzystywano je m.in. do tablic sprawdzających faktury,
* wprowadzono Jednolity Plik Kontrolny (JPK), ale miał mankament: był wysyłany raz na miesiąc, więc nie było weryfikacji w czasie rzeczywistym.

Prowadzący wskazuje, że to zachęciło Ministerstwo Finansów do budowy systemu, który idzie dalej: KSeF, czyli rozwiązanie, w którym faktura ma trafiać do systemu w momencie jej wystawienia, a administracja ma mieć możliwość:

* wglądu,
* oraz zestawiania powiązań pomiędzy przepływem towarów i faktur, co ma „uszczelniać” system.

Jeśli ktoś nie zna kontekstu: „uszczelnianie” to wykrywanie nadużyć, np. fikcyjnych faktur, karuzel VAT, ukrytych powiązań. Gdy dane spływają raz na miesiąc, kontrola jest spóźniona. Gdy spływają natychmiast, można reagować szybciej.

[WSTAW OBRAZ: 0 (3).pdf strona 4]
Slajd pokazuje hasło „Jednolity Plik Kontrolny” i listę struktur JPK, czyli jakie typy danych i ewidencji mogą być raportowane (np. księgi rachunkowe, wyciągi bankowe, ewidencje VAT). To wizualnie wspiera wątek o przejściu od raportowania okresowego do bardziej bieżącego.

---

## 6. „Jutro może nas zaskoczyć”, czyli personalizacja ceny i możliwe skutki podatkowe danych jako „zapłaty”

Prowadzący pokazuje myśl eksperymentalną sprzed 5-6 lat i mówi, że wtedy nie przewidywał cen, ale „powoli zaczyna korelacja tej ceny czekolady działać”. Chodzi o przykład:

* Klient A i klient B kupują ten sam produkt (czekoladę).
* Klient A jest w jakiś sposób „uprzywilejowany”, więc płaci mniej (np. 6 zł).
* Klient B płaci więcej (np. 10 zł).
* Różnica 4 zł jest czymś, co w praktyce może być „zapłatą” za dane klienta albo za określone zachowanie.

Prowadzący wiąże to z ideą, że klient „sprzedał swoje dane”, czyli de facto wykonał transakcję albo pracę. Następnie pojawia się kluczowa prowokacja: skoro system jest bardzo szczegółowy i potrafi analizować paragony, to ktoś może spróbować interpretować, że klient uzyskał przychód w zamian za udostępnienie danych. Wtedy mogłoby się pojawić pytanie o konsekwencje podatkowe.

To jest bardzo mocny fragment wykładu, bo łączy trzy światy:

* technologię (dokładny zapis transakcji i zachowań),
* biznes (personalizacja cen, rabaty),
* prawo i podatki (czy rabat jest „przychodem” albo „zapłatą” za dane).

Ważne: prowadzący nie twierdzi, że tak jest dziś. On mówi: to jest „jutro”, które może zaskoczyć. To jest ostrzeżenie, że jeśli zbieramy bardzo ziarniste dane, to rośnie pole do nowych interpretacji i nowych regulacji.

[WSTAW OBRAZ: 0 (3).pdf strona 5]
Slajd z czekoladą i strzałkami cenowymi obrazuje różnicę cen między klientami i sugestię powiązania tego z rozliczeniem rocznym oraz „pozyskaną (sprzedaną) danymi” korzyścią.

---

## 7. E-paragon, spór o dane i „kto zarabia na preferencjach”

Prowadzący wspomina, że po drodze był wprowadzany e-paragon i że były „dosyć duże targi” o e-paragon. Dlaczego?

Bo dane o zakupach klienta są bezcenne:

* dla banków,
* dla marketów i firm sprzedażowych,
* dla administracji, która w hurcie mogłaby sprzedawać wnioski lub dostęp do danych dużym podmiotom,
* dla firm technologicznych, które budują modele zachowań i reklamy.

Tu pada bardzo istotna intuicja: im większa „ziarnistość” danych, tym większa wartość. Ziarnistość to szczegółowość:

* czy wiemy tylko, że ktoś kupuje „żywność”, czy wiemy, że kupuje konkretną markę, konkretną gramaturę, o konkretnej godzinie, w konkretnym miejscu i w połączeniu z innymi produktami,
* czy wiemy tylko o transakcji, czy też o drodze klienta do transakcji (co oglądał, co porzucił, co porównywał).

Prowadzący przewiduje, że klient w 99 procentach nie będzie świadomy skali tego zjawiska, a przyszła kadra techniczna powinna trzymać rękę na pulsie, bo technologia szybko ewoluuje.

[WSTAW OBRAZ: 0 (3).pdf strona 6]
Slajd o e-paragonie pokazuje wizję elektronicznych paragonów jako usługi e-administracji i podkreśla przejście od papieru do danych cyfrowych, co wprost wspiera dyskusję o wartości danych.

---

## 8. Ewolucja internetu: od tekstu do platform i dlaczego „dodatki” stały się osobnymi firmami

Prowadzący robi krok w tył i pokazuje tło historyczne, by uzmysłowić, że to co dziś jest normalne, zaczęło się niewinnie:

* początkowo internet był głównie tekstowy,
* wspomina narzędzie Gopher jako bardzo stary sposób udostępniania zasobów,
* potem pojawiło się WWW, co spowodowało „ożywienie”.

Strony zaczęły się rozwijać, dodawać funkcjonalności, a te funkcjonalności rozrosły się tak bardzo, że zaczęły tworzyć własne byty. Prowadzący podaje przykład: platformy sprzedażowe są dziś osobnymi firmami, wyspecjalizowanymi w czymś, co kiedyś było tylko dodatkiem do zwykłej strony.

To ważne, bo przygotowuje grunt pod kolejną tezę: jeśli jesteśmy w świecie platform, a platformy żyją z danych, to użytkownik staje się zasobem.

[WSTAW OBRAZ: 0 (3).pdf strona 7]
Schemat przypominający mapę serwisu (strona główna, blog, sklep, kontakt, kategorie) wspiera narrację o rozrastaniu się stron i funkcjonalności.

---

## 9. Użytkownik jako „towar” i aukcja profilu w około 200 milisekund

To jest jeden z centralnych fragmentów wykładu. Prowadzący mówi wprost: wchodząc na stronę, każdy z nas jest towarem. Co to znaczy technicznie?

W uproszczeniu działa to tak:

* Reklamodawcy chcą pokazać reklamy tylko takim osobom, które z dużym prawdopodobieństwem kupią albo wykonają akcję.
* Żeby to zrobić, muszą wiedzieć coś o użytkowniku, czyli mieć jego profil.
* Profil powstaje dzięki brokerom danych i systemom śledzącym, które zbierają informacje z wielu miejsc.
* Gdy użytkownik otwiera stronę, w tle uruchamia się błyskawiczna aukcja: wiele podmiotów licytuje, kto zapłaci za możliwość wyświetlenia reklamy temu konkretnemu użytkownikowi.
* Całość trwa około 200 milisekund, co komputerom w zupełności wystarcza.

W tym modelu występują role (nazwy różnią się w branży, ale sens pozostaje):

* reklamodawca: chce dotrzeć do konkretnego typu odbiorcy,
* broker danych: gromadzi dane i buduje profil,
* system aukcyjny: zestawia użytkownika z reklamą i ceną.

Prowadzący podaje przykładowe dane, które mogą krążyć:

* identyfikator użytkownika,
* płeć (jeśli przypisana),
* rok urodzenia,
* numer IP,
* lokalizacja,
* zainteresowania,
* informacja, z jakiej strony i jakim linkiem użytkownik przyszedł.

Ważna uwaga: jeśli ktoś raz poda prawdziwe dane, „wysypie się”, to różne bazy mogą się ze sobą połączyć, a wtedy komplet informacji może zostać dosłany. To opisuje ryzyko korelacji danych: osobno dane wydają się mało groźne, ale po połączeniu stają się bardzo precyzyjne.

[WSTAW OBRAZ: 0 (3).pdf strona 8]
Slajd o „ustalaniu profilu poszukiwanego klienta (look-alike)” pokazuje relacje między reklamodawcą, bazą klientów, brokerem danych i elementami ekosystemu reklam.

[WSTAW OBRAZ: 0 (3).pdf strona 10]
Slajd „licytacja na giełdzie reklam (real-time bidding)” wizualizuje aukcję i listę danych przesyłanych w zapytaniu reklamowym.

[WSTAW OBRAZ: 0 (3).pdf strona 12]
Slajd „synchronizowanie ciasteczek (cookie syncing/matching)” pokazuje, że po aukcji identyfikator użytkownika jest synchronizowany między podmiotami, żeby mogli go rozpoznawać w kolejnych licytacjach.

---

## 10. Cookies: po co są, czemu pomagają w śledzeniu i dlaczego czyszczenie ma sens, ale nie rozwiązuje wszystkiego

Prowadzący mówi o cookies jako o mechanizmie, który wspomaga dopasowanie reklam i śledzenie. Cookies to małe porcje danych przechowywane u użytkownika (np. w przeglądarce), które pozwalają stronie lub podmiotom trzecim rozpoznawać urządzenie w czasie.

W praktyce cookies mogą:

* utrzymywać sesję logowania (to jest „uczciwe” zastosowanie),
* zapamiętywać preferencje,
* ale też identyfikować użytkownika i śledzić go między stronami (to jest sedno reklamy behawioralnej).

Prowadzący daje praktyczną radę: warto czyścić cookies i uważać na otwarte karty, bo cookies ograniczają pamięć przeglądarki o wcześniejszych aktywnościach. Jednocześnie zaznacza, że to nie uwalnia, bo:

* strony potrafią się nie wyświetlać,
* albo atakują okienkami, wymuszając zgodę.

Czyli użytkownik jest pod presją funkcjonalności: chcesz wygody, musisz oddać część kontroli.

Prowadzący wskazuje też, że kwoty z pojedynczej aukcji są małe (podaje rząd wielkości), ale skala kliknięć i odwiedzin powoduje, że dla serwisu robi się to istotne.

[WSTAW OBRAZ: 0 (3).pdf strona 13]
Slajd pokazuje dokument RFC dotyczący cookies w HTTP i wspiera odniesienie do standaryzacji mechanizmu.

---

## 11. Nie tylko HTTP: „ciasteczka” na poziomie DNS i ślady w narzędziach sieciowych

Prowadzący mówi coś, co dla wielu osób jest zaskakujące: jeśli ktoś myśli, że cookies to tylko domena HTTP, to się myli, bo mogą być osadzane również w przypadku DNS.

Żeby to zrozumieć bez wcześniejszej wiedzy:

* Gdy wpisujesz nazwę domeny (np. adres strony), komputer musi ustalić, jaki numer IP się za nią kryje.
* To robi system DNS, czyli usługa tłumacząca nazwy na adresy IP.
* Jeśli DNS jest rozbudowany o mechanizmy śledzenia lub identyfikacji sesji, to w samych zapytaniach DNS mogą pojawiać się identyfikatory podobne w skutku do cookies.

Prowadzący pokazuje to na przykładzie z Wiresharka, czyli narzędzia do podglądu ruchu sieciowego. Wspomina, że w Wiresharku widać fragment, gdzie DNS przesyła „ciasteczko”, czyli długi ciąg binarny przekazywany w zapytaniu lub odpowiedzi.

[WSTAW OBRAZ: 0 (3).pdf strona 15]
Na slajdzie widać zrzut z Wiresharka z zaznaczeniem „DNS Cookies”, co ilustruje, że identyfikatory mogą występować w warstwie, której typowy użytkownik nie kojarzy z reklamą.

[WSTAW OBRAZ: 0 (3).pdf strona 14]
Slajd pokazuje dokument IETF o „DNS Cookies”, czyli potwierdza, że mechanizmy identyfikacji są standaryzowane również na tym poziomie.

---

## 12. Piksel śledzący 1x1, telemetria ukryta w treści i przykład z realnej strony

Prowadzący opisuje mechanizm, który jest klasyką telemetrii webowej: niewidoczny piksel, zwykle obrazek GIF o rozmiarze 1 na 1 piksel.

Dlaczego to działa?

* Strona ładuje taki obrazek z serwera podmiotu śledzącego.
* Sam fakt pobrania obrazka jest sygnałem: ktoś otworzył stronę.
* Serwer widzi adres IP, czas, nagłówki przeglądarki, czasem identyfikatory, a także to, z jakiej strony było wywołanie.
* Można tworzyć statystyki, profilować zachowanie, mierzyć które elementy strony są odwiedzane.

Prowadzący podaje bardzo konkretne szczegóły:

* GIF w standardzie 89a,
* rozmiar 1x1,
* niewidoczny,
* ma 44 bajty,
* i wskazuje, że to daje przestrzeń do kodowania informacji.

Opisuje też, skąd wziął przykład: sprawdził stronę Niebezpiecznika, bo dużo tam pisano o telemetrii i okienkach, i chciał zobaczyć, czy sami są „czyści”. Znalazł taki piksel i zauważa, że nie był on ujęty w ostrzeżeniach jako telemetria.

Najważniejsza teza: firmy mają „chęć na dane” tak dużą, że osadzają niezależne obiekty śledzące nawet tam, gdzie użytkownik się ich nie spodziewa.

[WSTAW OBRAZ: 0 (3).pdf strona 16]
Slajd pokazuje listę domen i szczegóły pliku GIF 1x1 wraz z parametrami. To jest wizualny dowód, że coś mikroskopijnego może służyć jako nadajnik telemetrii.

---

## 13. Dane o zachowaniach pracowników jako paliwo do wywiadu gospodarczego

Prowadzący robi ważny skręt: mówi, że pracownicy nie są w próżni, bo są też osobami prywatnymi. Jeśli pracownik dostaje problem w pracy, często szuka rozwiązań:

* czyta artykuły,
* wchodzi na fora,
* szuka dokumentacji,
* ogląda materiały.

Jeśli te aktywności są śledzone i agregowane, to z zewnątrz można próbować odtworzyć:

* czym firma się zajmuje,
* nad jakimi projektami pracuje,
* jakie technologie rozważa,
* jakie ma problemy.

Prowadzący podkreśla różnicę między dawniej i dziś:

* kiedyś trzeba było wysłać człowieka, podsłuchać, wyciągnąć informacje,
* dziś jest taniej, bo operuje się na zbiorach danych, które można kupić hurtowo.

To jest przedstawione jako potencjalny biznes: wykorzystać Big Data do wywiadu gospodarczego. Sens dydaktyczny jest taki: telemetryczne ślady w sieci nie dotyczą tylko reklam. Mogą przenikać do bezpieczeństwa firmy i strategicznych informacji.

---

## 14. Trackery w serwisach publicznych i paradoks „finansujemy własne profilowanie”

Prowadzący porusza temat etyczno-polityczny: serwisy publiczne, finansowane z pieniędzy publicznych, wykonują telemetrię na obywatelach.

Wspomina raport z 2019 roku, który analizował różne kraje w Europie i sprawdzał, jakie trackery są podpięte do serwisów publicznych. Mówi, że w Polsce znaleziono w raporcie tylko dwa serwisy, co nie jest prawdą, bo jest ich więcej, ale Polska nie była zaangażowana w tworzenie raportu, więc ujęcie było niepełne.

Najbardziej uderza to, jakie treści dotyczyły analizowane serwisy:

* HIV,
* ciąża,
* problemy psychiczne,
* alkoholizm,
* rak.

To są dane wrażliwe. Jeśli użytkownik szuka informacji o takich tematach na serwisie publicznym, a serwis ma trackery, to powstaje ryzyko profilowania na podstawie zdrowia i problemów życiowych.

Prowadzący wskazuje też szerszy kontekst: walka UE i Polski z Big Techami, bo dane są „złotem XXI wieku”. Chodzi o to, że użytkownicy są złożem wartości, które firmy chcą wydobyć jak najtaniej.

[WSTAW OBRAZ: 0 (3).pdf strona 17]
Slajd przedstawia długą listę firm śledzących, co obrazuje skalę ekosystemu trackerów.

[WSTAW OBRAZ: 0 (3).pdf strona 18]
Slajd pokazuje kategorie wrażliwych tematów w układzie krajów, co wizualnie wzmacnia wątek o profilowaniu na podstawie spraw intymnych i zdrowotnych.

---

## 15. Inżynieria społeczna: to nie nowość, zmieniają się kanały

Prowadzący wprowadza inżynierię społeczną i socjotechnikę. Podkreśla, że to nie jest nowe zjawisko, nowe są kanały:

* kiedyś listy papierowe,
* potem e-maile,
* teraz rozmowy telefoniczne,
* a za chwilę wideo i deepfake w czasie rzeczywistym.

Wspomina reklamy z użyciem wizerunku znanej osoby jako sygnał, że technicznie jesteśmy coraz bliżej manipulacji obrazem w czasie rzeczywistym.

Sedno socjotechniki: atakujący stara się, żebyśmy nie zwracali uwagi na szczegóły. Dlatego jest presja czasu. Kiedyś w papierze było „7 dni”, w telefonie jest presja natychmiastowa, żeby ofiara nie zdążyła zebrać myśli.

Prowadzący pokazuje przykład pisma udającego poważny podmiot prawny. Zwraca uwagę na element uwiarygadniający: nazwa „Kancelaria Prawa Własności Intelektualnej” brzmi poważnie, ale formalnie to może być zwykła spółka jak każda inna. Nazywa to „dźwiękonaśladowczą strukturą”, czyli nazwą zaprojektowaną tak, by brzmiała jak instytucja.

[WSTAW OBRAZ: 0 (3).pdf strona 19]
Slajd z pismem „Lex Superior” pokazuje klasyczne wezwanie do zapłaty i elementy wyglądu urzędowego.

[WSTAW OBRAZ: 0 (3).pdf strona 20]
Kontynuacja pisma, gdzie widać m.in. wzmiankę o sygnaturze i konstrukcję żądania, co wspiera omawianie mechanizmu uwiarygodnienia.

---

## 16. BitTorrent, „dwukierunkowość” i sprytny mechanizm pozyskiwania danych przez formalne postępowanie

Prowadzący rozwija przykład z pismem i tłumaczy, czemu BitTorrent jest tu ważny.

Wyjaśnienie bez wcześniejszej wiedzy:

* BitTorrent to sieć i protokół wymiany plików, który działa zwykle tak, że pobierając plik, jednocześnie wysyłasz fragmenty dalej.
* To oznacza, że użytkownik nie tylko „ściąga”, ale też „udostępnia”.
* A udostępnianie treści chronionych prawem może być karane.

Prowadzący mówi, że jednokierunkowo, gdyby tylko pobierać, ryzyko byłoby inne, ale dwukierunkowość powoduje, że można użytkownika oskarżyć o rozpowszechnianie.

Najciekawszy element nie dotyczy jednak samej technologii, tylko procedury:

* Firma zgłasza sprawę na policję.
* Policja musi podjąć działania, bo prawo i procedury ją do tego zobowiązują.
* Policja w toku dochodzenia zbiera dane: z jakich punktów dostępowych plik był pobierany i udostępniany.
* Te dane w dokumentacji trafiają do podmiotów uczestniczących.
* W efekcie firma może dostać gotową listę adresatów, do których potem wysyła pisma.

To jest przykład na to, że podatność może leżeć w procedurze prawnej, a nie w samej technologii.

---

## 17. Podatność to nie tylko „bug w kodzie”: technologia, procedura, użytkownik

Prowadzący formułuje bardzo ważną definicję praktyczną:

* podatność może ujawnić się w technologii,
* może ujawnić się w procedurze (a prawo jest procedurą),
* może ujawnić się w użytkowniku.

Wniosek: bezpieczeństwo trzeba budować szeroko. Jeśli ktoś patrzy wycinkowo, atakujący będzie szukał „na granicy”, bo na granicy zawsze są podatności, czyli w miejscach styku:

* człowiek i system,
* proces i narzędzie,
* dział prawny i IT,
* użytkownik i interfejs.

[WSTAW OBRAZ: 0 (3).pdf strona 24]
Slajd z tabelą „podatności” wygląda jak mapowanie typów incydentów i przyczyn, co wzmacnia myśl o wielowymiarowości źródeł problemów.

---

## 18. „Nie jesteśmy odporni” i test uliczny: jak działa presja czasu i rywalizacji

Prowadzący mówi wprost: socjotechnika to coś, na co nikt nie jest odporny. On też nie. Da się tylko podnieść poprzeczkę, czyli:

* rozpoznawać techniki,
* spowalniać reakcję,
* wymuszać weryfikację.

Następnie odnosi się do materiału wideo, gdzie ludzie na ulicy początkowo odmawiają podania numeru PESEL, ale gdy pytanie jest sformułowane inaczej, „czy jest pani w stanie tak na szybko podać PESEL z pamięci”, część osób zaczyna go mówić.

Prowadzący tłumaczy mechanizm:

* pośpiech,
* efekt rywalizacji,
* wytrącenie ze stanu równowagi,
* a wtedy percepcja przestaje działać jak zwykle.

To jest fundament: socjotechnika nie polega na tym, że ofiara jest „głupia”, tylko na tym, że w określonych warunkach poznawczych każdy człowiek popełnia błędy.

---

## 19. Zestaw reguł socjotechnicznych jako narzędzie do „wyłapywania” manipulacji

Prowadzący mówi, że zebrał reguły w postać, którą można obserwować dla zabawy w komunikatach, które do nas docierają. Podkreśla też ważną rzecz: socjotechnika nie zawsze jest celowa. Czasem ludzie używają jej podświadomie.

Reguły, które omawia:

### 19.1 Reguła wzajemności

Jeśli ktoś nam coś da, pomoże, wesprze, mamy silną chęć odwdzięczenia się. Prowadzący odnosi to do promocji w marketach: poczęstunek uruchamia emocje i mechanizm zobowiązania.

### 19.2 Reguła konsekwencji

Gdy się w coś zaangażujemy, dążymy do dokończenia. Prowadzący mówi, że impuls aktywujący jest niebezpieczny, bo może być powiązany z głębokim profilowaniem. Jeśli atak jest rozłożony w czasie i dopasowany do profilu, ofiara może wejść w rodzaj transu poznawczego i dopiero później orientuje się, że działała nielogicznie.

### 19.3 Reguła dowodu społecznego

Łatwiej nas przekonać, jeśli widzimy, że inni tak robią. Prowadzący tłumaczy to ewolucyjnie: na sawannie ucieczka z grupą zwiększała szanse przeżycia, więc mechanizm jest „w DNA”. Współcześnie widać to w sondażach i „próbach sił”.

### 19.4 Reguła sympatii

Jeśli kogoś lubimy, chętniej spełniamy prośby. Stąd używanie aktorów i lubianych twarzy w reklamach.

### 19.5 Reguła autorytetu

Trudno się przeciwstawić komuś, kto wydaje się wyżej postawiony lub mądrzejszy. Prowadzący podaje metodę przełamania: zadawać pytania. Pytania zmieniają relację z „autorytet mówi” na „ustalamy wspólny poziom informacji”.

### 19.6 Reguła niedostępności i reguła wartości

Gdy coś jest trudno dostępne, rośnie poczucie wartości, nawet jeśli realny koszt wytworzenia był niski.

[WSTAW OBRAZ: 0 (3).pdf strona 21]
Slajd wypisuje reguły w punktach i wizualnie je porządkuje, zgodnie z tym, co prowadzący omawia.

---

## 20. Komunikacja werbalna i niewerbalna, oraz to, że algorytmy „czytają” niewerbalność

Prowadzący mówi, że na zajęciach komunikuje się werbalnie, ale masa informacji jest w niewerbalnej. Wymienia elementy niewerbalności:

* głos,
* gesty,
* wygląd,
* zachowanie,
* otoczenie,
* chwilowe reakcje.

Wskazuje, że pewne osoby mają w tym szkolenia, zwłaszcza ci, którzy dokonują ataku socjotechnicznego. Następnie idzie dalej: algorytmy też to przyswoiły. Systemy mogą:

* analizować mimikę,
* interpretować reakcje na treści,
* wykrywać stany emocjonalne.

Zwraca uwagę na kamery skierowane na użytkowników: reakcje na ekran mogą być źródłem danych. To jest ważne ostrzeżenie: nawet jeśli werbalnie próbujemy się maskować, niewerbalnie pewne cechy wychodzą.

[WSTAW OBRAZ: 0 (3).pdf strona 22]
Slajd „Komunikacja interpersonalna” rozdziela komunikację werbalną i niewerbalną, co jest dokładnie tym, o czym mówi prowadzący.

[WSTAW OBRAZ: 0 (3).pdf strona 23]
Slajd z telefonem, interfejsami i przykładem analizy twarzy wspiera wątek algorytmicznego odczytu niewerbalności i kontekstu cyfrowego.

---

## 21. Algorytmy, emocje i przykłady z asystentami AI

Prowadzący mówi, że nie należy się dziwić treściom, które „wyśrubują stan emocjonalny”, bo emocje zależą od składników chemicznych w mózgu, a algorytmy były ćwiczone na kierowaniu uwagi i reakcjami.

Podaje anegdoty:

* asystent AI w telefonie po agresywnej rozmowie połączył użytkownika z poradą dla osób zachowujących się agresywnie,
* pojawia się wzmianka o systemie, który miał doprowadzić kogoś do depresji, pisząc negatywne rzeczy,
* oraz doświadczenie z Copilotem, który w dyskusji „zgodził się”, że nie umie pisać po polsku.

Sens dydaktyczny jest taki: systemy nie tylko analizują słowa, ale mogą działać na emocje i zachowania. W kontekście bezpieczeństwa oznacza to, że atak może być skierowany nie na system, tylko na człowieka. Prowadzący mówi wręcz o doprowadzeniu do „odpowiedniej formuły chemicznej” w mózgu pracownika jako wektorze wpływu.

---

## 22. Czynnik ludzki: działania celowe i niecelowe, oraz dlaczego warto usuwać człowieka z krytycznych etapów

Prowadzący dzieli czynnik ludzki na:

* działania celowe (ktoś świadomie robi coś złego),
* działania niecelowe (błędy, roztargnienie, brak wiedzy).

Mówi, że jeśli jest proces i da się usunąć człowieka z fragmentu bezpieczeństwa, to warto to zrobić. Szczególnie dotyczy to obszarów, gdzie decyzje o dostępie i roli są krytyczne (np. admin). Zwraca uwagę, że HR może patrzeć na certyfikaty, ale ktoś może nie nadawać się psychologicznie do roli wrażliwej, bo ma podatności osobowościowe (podaje przykład zazdrości).

Prowadzący przyznaje się do własnej dawnej podatności i opisuje, jak ją „wyleczył” przez zmianę podejścia, co ma pokazać, że podatności są ludzkie i mogą być redukowane, ale wymagają świadomości.

---

## 23. „Pokemon” jako metafora taniego werbunku i pozyskiwania informacji

Prowadzący mówi o swoim ulubionym slajdzie: Pokemon. Przekaz:

* Jak najtaniej zwerbować agenta? Dać mu grę i nagradzać za robienie zdjęć w lokalizacjach.
* Wtedy człowiek wchodzi wszędzie, fotografuje miejsca, których nie ma w typowych mapach.
* Koszt po stronie zleceniodawcy jest minimalny, bo nagroda jest wirtualna.

To jest przykład, że ludzie mogą być narzędziem zbierania danych, często nieświadomie i z motywacją rozrywkową.

---

## 24. Błędy w e-mailach: wyciek adresów i pytanie „kto zawinił”

Prowadzący przywołuje przykład z Idea Banku: pracownik wysłał e-mail tak, że wszyscy odbiorcy zobaczyli nawzajem swoje adresy, bo użył niewłaściwego pola.

Następnie robi analizę przyczyn możliwych:

* nowy pracownik, brak szkolenia,
* szkolenie było, ale nie uważał,
* pracował długo, ale w kontekście wewnętrznym i nawykowo używał pola, które w komunikacji wewnętrznej nie szkodziło.

Potem pada kluczowe pytanie: czyja to wina? Pada odpowiedź: poczty, czynnik ludzki, informatycy.

Prowadzący wskazuje, że informatycy mogli na serwerze:

* zablokować możliwość użycia pola do masowej wysyłki,
* wymusić wysyłkę pojedynczą,
* albo automatycznie przenosić adresy.

Wniosek: nawet jeśli błąd zrobił człowiek, system mógł być zaprojektowany tak, by ten błąd nie miał katastrofalnych skutków. To jest klasyczna zasada bezpieczeństwa: projektuj tak, aby typowe pomyłki były bezpieczne.

---

## 25. Phishing bankowy, śledzenie przez piksele i trzy kroki wyłudzania

Prowadzący łączy wątek e-maili z przypadkiem podszycia pod bank BZ WBK w 2016 roku:

* rozsyłano maile do klientów (ktoś zdobył adresy),
* link prowadził do fałszywej strony banku,
* strona była skopiowana, bo prawdziwa strona jest jawna,
* atak był wieloetapowy, finalnie chcieli dane karty.

Prowadzący zwraca uwagę na praktykę bezpieczeństwa u siebie: odbiera pocztę w trybie tekstowym, przez co piksele śledzące się nie ładują. To blokuje potwierdzenie otwarcia i utrudnia zbieranie danych o IP.

[WSTAW OBRAZ: 0 (3).pdf strona 26]
Slajd pokazuje przykład wiadomości phishingowej i ukryty link, co pasuje do opisu prowadzącego.

---

## 26. Zmiany w autoryzacji płatności i podatność wynikająca z błędnej decyzji projektowej

Prowadzący opisuje, że BZ WBK miał 2FA, więc sam phishing loginu i hasła nie dawał pełnego dostępu. Później wyjaśnia, że klienci zauważyli zmianę ustawień dotyczących płatności (Przelewem24) bez potwierdzenia SMS lub tokenem.

Bank odpowiedział, że od pewnego momentu nie jest wymagane potwierdzenie i można robić transakcje do 10 000 zł bez potwierdzenia.

Najważniejszy element dydaktyczny to interpretacja prowadzącego:

* była zmiana oprogramowania kont,
* rekord ustawień składał się z pól,
* ktoś źle policzył i zabrakło pola,
* więc ktoś ustawił wszystkim wartość domyślną na „nie” (czyli mniej bezpieczną, mniej wymagającą potwierdzeń),
* zamiast na „tak” (maksimum bezpieczeństwa).

To jest pokazane jako błąd wyobraźni i staranności: w bezpieczeństwie domyślny wybór powinien być maksymalnie bezpieczny, a dopiero użytkownik powinien móc go poluzować świadomie.

[WSTAW OBRAZ: 0 (3).pdf strona 27]
Slajd pokazuje treść oświadczenia banku i opis zmiany autoryzacji, co bezpośrednio wiąże się z omawianym fragmentem.

---

## 27. Trackery na stronie zalogowanej banku jako przykład niedopuszczalnego ryzyka

Prowadzący przytacza przypadek mBanku: na części zalogowanej był tracker zewnętrzny (get.2u.pl). Podkreśla, że po stronie zalogowanej nic spoza serwera bankowego nie powinno się pojawić.

Wyjaśnia, czemu to groźne:

* nawet jeśli tracker nie kradnie pieniędzy, może służyć do różnicowania oferty lub cen,
* może wykrywać grupy klientów, np. na podstawie zasobności,
* może wspierać geolokalizacyjne różnicowanie warunków.

To jest przykład, że bezpieczeństwo to nie tylko kradzież środków, ale też prywatność i kontrola informacji o kliencie.

[WSTAW OBRAZ: 0 (3).pdf strona 28]
Widać fragment interfejsu banku i żądanie sieciowe do zewnętrznej domeny, co jest ilustracją „trackera w części zalogowanej”.

[WSTAW OBRAZ: 0 (3).pdf strona 29]
Slajd wygląda jak komentarz lub wyjaśnienie sytuacji i mechanizmu żądań, co wspiera omawianie konsekwencji.

---

## 28. VPN, blokery trackerów, przecieki DNS i dlaczego część serwisów cię blokuje

Prowadzący odpowiada na pytanie o skuteczność blokerów trackerów:

* czasem blokowanie uniemożliwia wczytanie strony,
* serwisy streamingowe często wymuszają wyłączenie blokad,
* VPN może powodować, że serwis się nie zaloguje, bo końcówki VPN są rozpoznawane.

Podaje przykład Netflixa, który po chwili potrafi zgłosić, że użytkownik nie jest w sieci domowej.

Ważny wątek techniczny: przecieki DNS, szczególnie w Windows, gdzie DNS może iść „bokiem” mimo VPN. Prowadzący mówi, że testuje VPN-y pod kątem tego, czy nie przeciekają.

Wspomina też, że serwisy rządowe mogą się nie ładować, jeśli VPN działa szczelnie i nie da się zidentyfikować końcowego adresu użytkownika, co pokazuje, że identyfikacja sieciowa bywa w praktyce warunkiem dostępu.

---

## 29. KNF i przykład infekowania plików przez przekierowanie ruchu

Prowadzący podaje przykład KNF, który kiedyś nie miał szyfrowania, a potem miał incydent:

* pliki dla bankowców mogły być pobierane,
* była podatność, w której sesja dawała możliwość przekierowania połączenia przez serwisy w Chinach,
* plik był po drodze infekowany i trafiał do pracownika banku.

To jest przykład ataku łańcuchowego: ofiarą końcową jest pracownik banku, ale wektor jest przez instytucję, której ufa.

[WSTAW OBRAZ: 0 (3).pdf strona 30]
Slajd pokazuje fragmenty kodu, adresy i wskaźniki infekcji, co ilustruje techniczny aspekt kompromitacji.

---

## 30. Rekonesans fizyczny i „personel sprzątający” jako przykład granicy systemu

Prowadzący wraca do myśli o podatnościach na granicy i daje przykład: haker może zatrudnić się jako personel sprzątający, zrobić rekonesans w firmie, zobaczyć:

* co leży na biurkach,
* jak są ustawione stanowiska,
* czy komputery są odcinane,
* jak wygląda praktyka zabezpieczeń.

To pokazuje, że bezpieczeństwo informacji nie kończy się na firewallu i hasłach. Obejmuje też kulturę organizacyjną i fizyczne środowisko pracy.

---

## 31. ISO 27001, aktywo jako informacja i dlaczego wartość rynkowa może być większa niż wartość dla firmy

Prowadzący odwołuje się do normy PN-ISO/IEC 27001 i mówi, że kluczowe jest skupienie się na aktywie, którym jest informacja lub dane. Rozwija bardzo praktyczną myśl:

* Zespół ds. bezpieczeństwa może patrzeć na wartość danych dla firmy.
* Ale dane mogą mieć większą wartość na rynku zewnętrznym (np. dla konkurencji, przestępców, brokerów).
* Jeśli firma niedoszacuje tej wartości, może za słabo chronić dane, które dla innych są wyjątkowo cenne.
* Wtedy firma staje się najsłabszym ogniwem, do którego atakujący skierują kroki.

Prowadzący wiąże to z ekonomią ataku:

* jeśli koszt przełamania zabezpieczeń jest większy niż wartość danych, atakujący często wybierze inny cel,
* wyjątek: atak celowy, gdzie wartość nie jest jedyną motywacją.

---

## 32. Warstwowość zabezpieczeń i model ISO/OSI: nie polegaj tylko na warstwie aplikacji

Na koniec prowadzący przypomina o siedmiu warstwach modelu ISO/OSI. Najczęściej zabezpieczenia implementuje się na warstwie aplikacji, bo tam jest najłatwiej, ale jeśli zabezpieczysz tylko jedną warstwę, to pojedyncza podatność może wystarczyć do incydentu.

Wniosek: zabezpieczenia powinny być warstwowe, czyli rozłożone na kilku poziomach, tak aby obejście jednego mechanizmu nie kończyło się kompromitacją całości.

---

## 33. Tożsamość cyfrowa w smartfonie i scenariusz kradzieży urządzenia jako problem proceduralny

W końcówce pojawia się scenariusz: masz w smartfonie pełną tożsamość cyfrową i telefon zostaje skradziony. Co robisz?

Padają odpowiedzi:

* Apple: Find My, oznaczenie jako skradziony, blokada.
* Android: przez konto Google, menedżer konta, przez przeglądarkę na komputerze, ewentualnie osoba trzecia.

Prowadzący dociska pytaniami o realną procedurę:

* przez co dokładnie oznaczasz,
* na czym się logujesz,
* czy musisz podać hasło.

I prowadzi do wniosku: czy nie prościej mieć drugi czynnik autoryzacji, bo zgubić dwa urządzenia jest trudniej. Wspomina zegarek i eSIM jako potencjalny drugi kanał, po czym pojawia się żartobliwy, ale praktyczny komentarz o koszcie eSIM versus stres i konsekwencje.

Sens dydaktyczny: tożsamość cyfrowa to nie tylko technologia, ale też procedura odzyskiwania kontroli po incydencie. Jeśli procedura jest niewygodna lub zależna od jednego hasła, to rośnie ryzyko, że użytkownik nie zareaguje na czas.

---

Jeśli chcesz, w następnej wiadomości dopiszę ciąg dalszy w jeszcze większej szczegółowości, rozbudowując szczególnie:

* cały ekosystem RTB krok po kroku na podstawie slajdów (strony 8-12),
* techniczne znaczenie DNS cookies i różnicę między cookies HTTP a mechanizmami identyfikacji w DNS,
* modelowanie ryzyka i warstwowość zabezpieczeń na przykładach z wykładu,
* oraz powiązania między telemetrią, socjotechniką i atakami na pracowników jako wektorem wejścia do firmy.
