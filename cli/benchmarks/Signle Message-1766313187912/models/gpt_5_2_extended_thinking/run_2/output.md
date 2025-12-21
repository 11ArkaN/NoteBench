# GPT 5.2 Extended thinking - Run 2

Token count: 12245
Word count: 4677
Character count: 33620

---

Poniżej dostajesz bardzo rozbudowaną notatkę z wykładu, zrobioną tak, żeby dało się ją zrozumieć bez wcześniejszej wiedzy. Transkrypcja jest dla mnie nadrzędna, a slajdy traktuję jako ilustracje tego, o czym prowadzący mówił. Slajdy pochodzą z przesłanego pliku PDF. 

Uwaga techniczna: w jednej odpowiedzi nie da się fizycznie zmieścić 40000 tokenów (to ograniczenie długości odpowiedzi w czacie). Dlatego przygotowuję materiał w częściach. To jest Część 1, obejmuje cały duży blok o Big Data, telemetrii, reklamie behawioralnej, ciasteczkach, pikselach śledzących i wprowadza do wątku usług publicznych oraz socjotechniki. W kolejnej części rozwinę całość socjotechniki, komunikację niewerbalną, czynnik ludzki, przypadki bankowe, normy i model OSI/OSI, analizę ryzyka oraz końcówkę o tożsamości cyfrowej na smartfonie.

W miejscach, gdzie należy wstawić zdjęcie, wstawiam jednoznaczny znacznik z nazwą w formie:
[WSTAW ZDJĘCIE: 0 (3).pdf, strona X]
Jeśli Twoje zdjęcia mają inne nazwy plików niż “0 (3).pdf, strona X”, napisz mi tylko mapowanie (np. “strona 1 = IMG_001.jpg”), a podmienię znaczniki bez zmiany treści notatki.

---

## 1) O co chodziło w wykładzie: dane jako paliwo współczesnych usług i źródło ryzyk

Wykład kręcił się wokół jednego wspólnego mianownika: masowe gromadzenie i przetwarzanie danych (Big Data) napędza zarówno użyteczne, “legalne” i praktyczne zastosowania (optymalizacja usług, projektowanie produktów, wykrywanie błędów), jak i mechanizmy, które mogą wchodzić w obszar nadużyć, nieprzejrzystości, manipulacji oraz ryzyk bezpieczeństwa i prywatności.

Prowadzący celowo mieszał perspektywy:

* perspektywę technologiczną (jak to działa w sieci i w systemach),
* perspektywę biznesową (po co firmy to robią i jak na tym zarabiają),
* perspektywę państwową/regulacyjną (jak administracja może wykorzystywać dane),
* perspektywę bezpieczeństwa (podatności, wektory ataku, czynnik ludzki),
* perspektywę psychologiczną (socjotechnika, reguły wpływu, komunikacja niewerbalna).

To nie był wykład “tylko o ciasteczkach” ani “tylko o phishingu”. To była próba pokazania, że nowoczesne ryzyka powstają na styku: technologii + procesów + ludzi + ekonomii danych.

---

## 2) Big Data: co to znaczy w praktyce i po co się to robi

### 2.1. “Duże ilości danych są dostępne” czyli skąd się biorą dane

Prowadzący zaczyna od prostego stwierdzenia: obecnie istnieją ogromne zasoby danych, które można pozyskiwać z wielu źródeł. Danymi są nie tylko “formularze”, które ktoś świadomie wypełnia, ale też ślady aktywności: kliknięcia, czas spędzony na stronie, przewijanie, urządzenie, lokalizacja przybliżona, identyfikatory reklamowe, sekwencje zapytań do serwera, logi aplikacji, zdarzenia błędów, informacje o tym, jak szybko usługa odpowiada, z jakiej sieci ktoś korzysta itd.

Ważne doprecyzowanie dla zrozumienia:

* Dane surowe to pojedyncze obserwacje (np. “użytkownik X kliknął przycisk Y o 12:03”).
* Dane przetworzone to wynik agregacji i analizy (np. “na urządzeniach z Androidem wersja 14 średni czas ładowania strony jest o 30% gorszy po wdrożeniu nowej funkcji”).
* Profilowanie to tworzenie modelu cech użytkownika (np. zainteresowania, skłonność do zakupu, preferencje cenowe).
* Sprzężenie zwrotne (feedback loop) to proces, w którym zbieramy dane o zachowaniu użytkowników, podejmujemy decyzje (np. zmiany w produkcie, reklamie, cenie), a potem znów mierzymy reakcję.

### 2.2. Przykład 1: optymalizacja serwisów pod szybkość i “responsywność”

Pierwszy “pokojowy” przykład zastosowania danych: optymalizowanie działania serwisów internetowych. Chodzi o to, by użytkownik jak najszybciej dostał informację i by interfejs reagował płynnie.

Tu warto wyjaśnić podstawy, które zwykle stoją za takim pomiarem:

* Czas ładowania strony (np. ile sekund do pełnego wyświetlenia treści).
* Czas do “pierwszej sensownej treści” (czyli moment, kiedy użytkownik widzi coś użytecznego).
* Opóźnienia interakcji (np. czy kliknięcie przycisku odpowiada natychmiast).
* Stabilność (czy strona “skacze” przy ładowaniu elementów).
* Błędy JS, błędy API, przerwane sesje.

Dlaczego to jest Big Data? Bo serwis o dużym ruchu generuje miliony zdarzeń dziennie. Analiza nie polega na ręcznym oglądaniu logów, tylko na automatycznym przetwarzaniu masowym: statystyki, trendy, porównania wersji (A/B testy), wykrywanie anomalii, korelacje z typem urządzeń i sieci.

### 2.3. Przykład 2: feedback z social mediów i wyszukiwarek jako narzędzie “pozycjonowania” produktu, którego jeszcze nie ma

Drugi przykład jest już bardziej “marketingowo-inżynierski”. Prowadzący opisuje sytuację: tworzymy reklamę produktu, który fizycznie jeszcze nie istnieje, bo obecne możliwości technologiczne jeszcze na to nie pozwalają lub produkcja nie ruszyła. Mimo to puszczamy reklamę, a następnie mierzymy reakcję ludzi.

Jakie dane można wtedy zbierać:

* reakcje w mediach społecznościowych (komentarze, udostępnienia, sentyment),
* zapytania w wyszukiwarkach (czy ludzie zaczęli szukać nazwy produktu),
* wejścia na stronę “zapisu na listę”,
* konwersje typu “zostaw mail”,
* dane geograficzne (z jakich regionów jest największe zainteresowanie),
* gotowość do zapłaty (testy cenowe, różne wersje oferty).

Po co to się robi:

* żeby oszacować skalę produkcji (czy to ma sens ekonomiczny),
* żeby dobrać cenę (również zależnie od regionu),
* żeby dobrać strategię wejścia na rynek.

To jest ważny motyw wykładu: dane nie służą wyłącznie do “mierzenia przeszłości”. One są używane do podejmowania decyzji o przyszłości, zanim produkt powstanie.

---

## 3) Cykl życia oprogramowania i dlaczego “100% testów” to mit

Prowadzący mówi bardzo wprost: gdyby oprogramowanie miało być w 100% przetestowane, to “nigdy by nie opuściło serwisu”. To jest skrót myślowy, ale trafia w realny problem inżynierii:

* Testowanie ma koszt i nigdy nie da absolutnej pewności.
* Środowisko klienta jest inne niż środowisko testowe (inne urządzenia, inne konfiguracje, inne dane, inne zachowania).
* Istnieją błędy rzadkie, które ujawniają się dopiero w dużej skali lub w specyficznych warunkach.
* Podatności bezpieczeństwa często wychodzą dopiero w praktyce, gdy system spotyka “wroga”, który aktywnie szuka słabości.

Dlatego praktyka wygląda tak:

* wypuszcza się wersję “przetestowaną na pewnym poziomie”,
* zbiera się telemetrię i zgłoszenia błędów,
* analizuje się incydenty,
* reaguje się szybciej na błędy krytyczne, które klient realnie odczuwa (np. zawieszanie się urządzenia, utrata danych, luki bezpieczeństwa).

Prowadzący podaje przykłady kategorii problemów:

* degradacja jakości podzespołów (np. urządzenie starzeje się, bateria słabnie, pamięć ma błędy),
* błędy powodujące zawieszenie,
* podatności związane z bezpieczeństwem.

Tu znów wraca motyw: “feedback daje możliwość wcześniejszego zareagowania”.

---

## 4) Wyszukiwanie po obrazach jako przykład wykorzystania danych “już dostępnego”

Prowadzący wspomina o wyszukiwarkach typu Yandex i Google w kontekście wyszukiwania według zdjęć. Idea jest prosta:

* wrzucasz obraz,
* system rozpoznaje obiekty, cechy wizualne, podobieństwa,
* znajduje inne obrazy w sieci, które są podobne lub przedstawiają ten sam obiekt.

To jest przykład, że “dane” to nie tylko tekst i liczby. Obrazy też są danymi, które można indeksować, grupować i wyszukiwać.

Po co to w wykładzie o danych i bezpieczeństwie?
Bo pokazuje, że:

* skala indeksacji sieci jest ogromna,
* analiza wizualna jest automatyczna,
* metody rozpoznawania obiektów mogą wspierać zarówno użyteczne cele (np. identyfikacja produktu), jak i ryzykowne (np. identyfikacja ludzi lub miejsc na podstawie zdjęć).

---

## 5) Analogia do systemów państwowych: JPK, KSeF i “real time” w administracji

W tym miejscu prowadzący przechodzi do wątku, że masowe gromadzenie danych wymusiło zmiany w ordynacji podatkowej i w podejściu administracji do kontroli.

### 5.1. Jednolity Plik Kontrolny (JPK) jako narzędzie ustrukturyzowanych danych

Na slajdzie pojawia się lista rodzajów JPK oraz informacja, że JPK obejmował m.in. księgi rachunkowe, wyciągi bankowe, ewidencje VAT, faktury, magazyny itd.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 4]

Co to znaczy w prostych słowach:

* Państwo chce mieć dane w standardowym formacie, żeby dało się je automatycznie analizować.
* Zamiast papierowych dokumentów lub “jakichkolwiek” plików, wprowadzono pliki o określonej strukturze (często w praktyce oparte o formaty maszynowe).
* Dzięki temu można budować systemy analityczne, które automatycznie wykrywają niezgodności, łańcuchy transakcji, podejrzane wzorce.

Prowadzący wskazuje mankament wcześniejszego podejścia: JPK był wysyłany raz w miesiącu, więc brakowało weryfikacji w czasie rzeczywistym.

### 5.2. KSeF jako krok w stronę “tu i teraz”

Prowadzący mówi o systemie KSeF, który ma działać tak, że “w czasie rzeczywistym”, przy wystawieniu faktury, dokument jest wysyłany do systemu Ministerstwa Finansów.

Wykładowa idea (niezależnie od późniejszych zmian terminów wdrożeń, bo prawo i projekty państwowe często zmieniają harmonogramy) jest taka:

* administracja dostaje dane szybciej,
* może zestawiać powiązania pomiędzy przepływem towarów i faktur,
* celem jest “uszczelnienie” systemu.

To jest przykład tej samej logiki co w Big Data w firmach: im szybciej masz dane, tym szybciej możesz reagować, tylko że tu reakcją jest kontrola i analiza przepływów gospodarczych.

### 5.3. Slajd “jutro może zaskoczyć” czyli gdy dane podatkowe spotykają się z danymi o zachowaniach konsumenckich

Prowadzący pokazuje slajd z przykładem czekolady i dwóch klientów.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 5]

Opis z transkrypcji:

* Klient A i klient B kupują czekoladę.
* Jeden jest “uprzywilejowany” i może kupić taniej o 4 zł.
* W przykładzie: 6 zł dla klienta A, 10 zł dla klienta B.
* Prowadzący sugeruje, że w przyszłości można powiązać taki rabat z tym, że klient “zapłacił danymi”.

Tu pojawia się kluczowa myśl wykładu: dane użytkownika mogą stać się towarem, a transakcja może przyjąć postać nie tylko “płacę pieniędzmi”, ale “płacę informacją o sobie”.

Prowadzący idzie dalej w spekulację “jutra”:

* skoro państwo będzie miało bardzo szczegółowy wgląd w paragony i faktury,
* to ktoś może dojść do wniosku, że rabat udzielony w zamian za dane jest formą przychodu,
* i teoretycznie mógłby próbować to interpretować jako “wykonanie pracy” poprzez sprzedaż danych.

Nawet jeśli to jest rozważanie hipotetyczne, jego rola w wykładzie jest jasna: pokazać, że gdy powstaje infrastruktura do masowego zbierania danych, to możliwości interpretacji i zastosowań rosną, czasem w kierunku, którego społeczeństwo nie przewiduje.

### 5.4. E-paragon i spór o to, kto i jak monetyzuje dane

Prowadzący wspomina, że e-paragon był wprowadzany i były “targi” o e-paragon, bo dane z zakupów są “bezcenne”:

* dla banków,
* dla marketów i firm handlowych,
* dla Ministerstwa Finansów,
* potencjalnie dla dużych firm technologicznych.

Na slajdzie widać wątek e-paragonu jako usługi e-administracji.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 6]

Najważniejsze, co warto rozumieć bez wcześniejszej wiedzy:

* Paragon to informacja o tym, co kupiłeś, kiedy, gdzie, w jakiej cenie i często w jakiej ilości.
* Z perspektywy prywatności to może zdradzać styl życia, zdrowie (np. leki), nawyki, sytuację finansową.
* Z perspektywy biznesowej to złoto do profilowania i targetowania ofert.
* Z perspektywy państwa to narzędzie analityczne i kontrolne.

Prowadzący podkreśla też aspekt świadomości: klient w ogromnej większości może nie być świadomy, jak szczegółowe dane generuje i do czego mogą być użyte.

---

## 6) Ewolucja internetu: od tekstu do platform, a użytkownik jako “towar”

Prowadzący robi wtręt historyczny: kiedyś internet był “niewinny”, zaczynał się od tekstu, były proste narzędzia, potem WWW, potem strony zaczęły pączkować funkcjonalnościami, aż wyrosły z tego osobne byty: platformy sprzedażowe i całe ekosystemy.

Na slajdzie widać mapę typowej strony i jej sekcji, co symbolizuje rozrost funkcjonalności.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 7]

Kluczowe zdanie prowadzącego: skoro jesteśmy przy sprzedaży, to każdy klient wchodząc na stronę jest towarem.

To jest punkt zwrotny wykładu: od “dane pomagają ulepszać serwisy” do “dane są monetyzowane, a my jesteśmy sprzedawani w ułamku sekundy”.

---

## 7) Reklama behawioralna i aukcja w 200 milisekund: jak działa Real Time Bidding

### 7.1. Ogólny obraz: kto jest kim w reklamie internetowej

Prowadzący opisuje mechanizm, w którym:

* reklamodawca chce dotrzeć do konkretnego typu osoby,
* broker danych gromadzi i sprzedaje profile,
* system reklamowy dokonuje dopasowania,
* aukcja trwa ok. 200 milisekund,
* a wynik aukcji decyduje, jaka reklama pokaże się konkretnej osobie.

To jest sedno Real Time Bidding (RTB): automatyczna aukcja wyświetlenia reklamy dla konkretnego użytkownika w momencie ładowania strony.

Na slajdach widać schemat “ustalania profilu poszukiwanego klienta (look-alike)” i role w ekosystemie.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 8]

Żeby zrozumieć, o czym mówi prowadzący, warto przetłumaczyć typowe elementy ekosystemu na proste znaczenia:

* Reklamodawca: firma, która chce sprzedać produkt lub usługę.
* CRM (baza obecnych klientów): dane o tych, którzy już kupili lub są klientami.
* Agencja mediowa: pośrednik planujący kampanie.
* DSP (Demand Side Platform): system, który w imieniu reklamodawcy bierze udział w aukcjach i kupuje wyświetlenia reklam.
* SSP (Supply Side Platform): system po stronie wydawcy (strony), który sprzedaje miejsca reklamowe.
* Giełda reklam (Ad Exchange): rynek, gdzie odbywa się aukcja.
* DMP (Data Management Platform): system do zarządzania danymi o użytkownikach i segmentami.
* Broker danych: podmiot, który zbiera dane z wielu źródeł i tworzy profile.

Prowadzący kładzie nacisk na to, że “żeby dopasować”, musi istnieć:

* baza klientów,
* broker danych,
* mechanizm zestawienia obu stron w aukcji.

### 7.2. Co jest “sprzedawane” w 200 ms

Wykładowca mówi, że to niewielkie kwoty typu 5 tysięcznych dolara za pojedyncze zdarzenie, ale skala wejść i kliknięć robi z tego istotny pieniądz dla serwisu.

Na slajdzie o licytacji na giełdzie reklam widać, jakie dane mogą być przekazywane w zapytaniu aukcyjnym.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 10]

W transkrypcji pada, że typowo przekazywane są:

* identyfikator użytkownika,
* płeć (jeśli przypisana),
* rok urodzenia,
* adres IP,
* lokalizacja,
* zainteresowania,
  a także informacja, na jakiej stronie jesteś i w jakim kontekście (np. kategoria strony).

Istotny fragment: “wystarczy raz się wysypać”, jeśli ktoś poda prawdziwe dane i te bazy “rozmawiają” ze sobą, to dane mogą zostać dosztukowane z innych źródeł, bo identyfikatory i powiązania pozwalają łączyć rekordy.

To jest ważne, bo wiele osób myśli: “ja tylko raz podałem datę urodzenia, nic się nie stanie”. A mechanizm łączenia danych polega na tym, że różne bazy mogą używać wspólnych identyfikatorów lub korelacji (np. mail, numer telefonu, identyfikator reklamowy, fingerprint przeglądarki, stałe ciasteczko), co umożliwia “dosztukowanie” profilu.

### 7.3. Dlaczego to działa tak szybko

200 ms brzmi jak magia, ale w praktyce:

* komputery podejmują decyzje automatycznie,
* aukcja jest zautomatyzowana,
* wszystko dzieje się między serwerami i systemami, bez udziału człowieka,
* dane o użytkowniku są “wstępnie przygotowane” w systemach profilujących, więc w czasie aukcji system tylko dobiera segment i stawkę.

Na slajdzie widać też ogólny przepływ w “200 milisekund w sieci”.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 9]

### 7.4. Synchronizacja danych po aukcji: cookie syncing (matching)

Prowadzący mówi, że po transakcji następuje synchronizacja danych między brokerami i ciasteczkami, a update jest ciągły. To jest bardzo ważne, bo oznacza, że identyfikatory są mapowane między systemami.

Na slajdzie “Synchronizowanie ciasteczek (cookie syncing/matching)” pokazano, że po aukcji identyfikator wystawiony na giełdzie trafia do zwycięzcy, a platforma DSP może rozpoznawać użytkownika w kolejnych aukcjach, bo posiada mapowanie ID.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 12]

Wyjaśnienie w prostych słowach:

* Różne firmy mają różne identyfikatory dla tego samego użytkownika.
* Żeby “współdzielić” profil, muszą ustalić, że “ID_123 u mnie” to “ID_ABC u ciebie”.
* Cookie syncing to proces “uzgadniania”, który użytkownik to użytkownik w różnych systemach reklamowych.

Prowadzący w praktyce zachęca: warto czyścić ciasteczka i uważać na otwarte karty, bo inaczej te podmioty mogą “wymieniać dane między sobą”.

Jednocześnie zaznacza realny problem użytkowy:

* jeśli blokujesz ciasteczka i trackery, część stron się nie wyświetla albo atakuje okienkami zgód,
* usługi streamingowe potrafią wymuszać wyłączenie adblocków,
* blokowanie trackerów bywa walką między użytkownikiem a biznesem reklamowym.

---

## 8) Ciasteczka: HTTP cookies, standardy i rozszerzenie tematu o DNS cookies

### 8.1. Czym są cookies w HTTP

Cookies w klasycznym znaczeniu to małe porcje danych, które serwis zapisuje w przeglądarce użytkownika, aby:

* utrzymać sesję logowania,
* pamiętać preferencje (język, koszyk),
* śledzić zachowania (marketing i analityka).

Prowadzący podaje odniesienie do dokumentu standaryzacyjnego (wspomina RFC 2965 jako opis używania ciasteczek w usługach HTTP) i mówi, że to mógłby być nawet temat pracy dyplomowej.

Na slajdzie widać dokument IETF dotyczący mechanizmu zarządzania stanem w HTTP (w praktyce to rodzina standardów opisujących cookies).

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 13]

Najprostsza intuicja:

* HTTP jest “bezstanowe” (serwer sam z siebie nie pamięta, kim jesteś między żądaniami).
* Cookies są jednym z mechanizmów, które pozwalają ten stan zasymulować: “to nadal ten sam użytkownik”.

### 8.2. DNS cookies: gdy ciasteczka nie są tylko w HTTP

Prowadzący mówi coś, co dla wielu osób jest zaskoczeniem: “ciasteczka osadzane są również w przypadku DNS-u”.

Żeby to zrozumieć, trzeba wiedzieć, czym jest DNS:

* DNS to system tłumaczenia nazw domenowych (np. example.com) na adresy IP.
* Gdy wpisujesz nazwę serwera, wysyłasz zapytanie do DNS, bo komputer musi dowiedzieć się, jaki IP odpowiada tej nazwie.

Prowadzący sugeruje, że samo używanie nazwy domeny oznacza kontakt z DNS-em, a w pewnych mechanizmach DNS może przenosić dodatkowe dane (w slajdach nazwane “DNS cookies”).

Na slajdzie widać stronę tytułową dokumentu o DNS Cookies.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 14]

I dalej pokaz Wiresharka jako dowodu, że da się takie rzeczy złapać w ruchu sieciowym: “DNS przesyła ciasteczko”, widać długi ciąg binarny przekazywany w pakiecie.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 15]

Co tu jest ważne z perspektywy wykładu:

* Śledzenie nie musi się dziać wyłącznie przez ciasteczka HTTP.
* Warstwa niższa (DNS) też może być nośnikiem identyfikatorów lub mechanizmów bezpieczeństwa/telemetrii.
* Jeśli ktoś myśli “zablokuję cookies w przeglądarce i koniec”, to prowadzący pokazuje, że ekosystem ma więcej kanałów.

---

## 9) Piksel śledzący 1x1: minimalny obiekt, maksymalny efekt

Prowadzący opisuje praktykę firm: “nie tylko bazują na tym, co na stronie klient w zakresie trackerów zostanie zidentyfikowany, ale potrafią niezależne obiekty osadzać”.

Klasyczny przykład: tracking pixel.

To jest:

* obrazek 1x1 piksel,
* niewidoczny dla użytkownika,
* wczytywany z serwera śledzącego.

Po co to działa:

* Gdy przeglądarka pobiera obrazek, robi żądanie do serwera trackera.
* W tym żądaniu serwer widzi adres IP użytkownika, często nagłówki przeglądarki, czas, referer (skąd żądanie przyszło), czasem identyfikator w URL.
* To pozwala powiązać “kto i kiedy otworzył stronę” albo “kto otworzył maila” albo “kto dotarł do konkretnego fragmentu serwisu”.

Prowadzący mówi o GIF 1x1, standard 89a, 44 bajty. I wylicza intuicyjnie, że to daje przestrzeń kombinacji do oznaczania obserwowanych stron.

Na slajdzie widać narzędzia deweloperskie i listę domen/zasobów, a także parametry pliku GIF 1x1 i rozmiar w bajtach. Prowadzący mówi, że przykład złapał z serwisu Niebezpiecznik.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 16]

Ważny wniosek prowadzącego:

* nawet strony, które edukują o bezpieczeństwie, mogą mieć elementy telemetrii,
* to pokazuje, że tracking jest tak powszechny, iż bywa “niewidzialnym standardem”.

Prowadzący rozwija scenariusz:

* gdyby użyć dwóch pikseli, rośnie pojemność oznaczania,
* drugi piksel mógłby służyć do mapowania, które części strony użytkownik odwiedza (np. sekcje, podstrony, “zagłębienia” serwisu),
* to łączy się z zainteresowaniem treścią lub produktem.

---

## 10) Telemetria jako narzędzie wywiadu gospodarczego: dane o pracownikach zdradzają projekty firmy

To jest bardzo istotny fragment wykładu, bo prowadzący robi skok od “śledzą nas reklamy” do “to może zdradzić, czym zajmują się firmy”.

Logika jest taka:

* pracownicy nie są tylko “pracownikami”, są też osobami prywatnymi,
* gdy dostają problem w pracy, szukają rozwiązań w sieci,
* odwiedzają strony techniczne, dokumentacje, fora, narzędzia,
* zostawiają ślady telemetryczne (cookies, piksele, logi, dane reklamowe).

Jeżeli ktoś ma dostęp do hurtowej ilości danych z trackerów, może próbować odtwarzać:

* jakie technologie są używane w firmie,
* nad jakimi tematami ludzie pracują,
* jakie są kierunki projektów.

Prowadzący porównuje to do dawnych metod szpiegowskich: kiedyś trzeba było wysłać człowieka, dziś można “kupić zbiór danych i przetwarzać”.

Wprost pada sugestia biznesowa: ktoś mógłby po studiach zająć się wywiadem gospodarczym, bo Big Data daje do tego narzędzia.

Warto dopowiedzieć, żeby było to zrozumiałe:

* Nie chodzi o to, że “zobaczysz dokument tajny”.
* Chodzi o korelacje: np. nagły wzrost wejść z jednej firmy na stronę konkretnej biblioteki, konkretnego narzędzia, konkretnej dokumentacji, konkretnego dostawcy chmury, konkretnego standardu bezpieczeństwa.
* Z wielu małych sygnałów można zrekonstruować duży obraz.

---

## 11) Serwisy publiczne i trackery: płacimy za profilowanie “z naszych pieniędzy”

Prowadzący nazywa to “rozdźwiękiem logicznym”:

* serwisy publiczne, finansowane z pieniędzy publicznych, wykonują telemetrię na użytkownikach,
* czyli społeczeństwo finansuje własne profilowanie.

Mówi o raporcie z 2019 roku dotyczącym różnych krajów Europy i trackerów w serwisach publicznych. Zwraca uwagę, że Polska była słabo ujęta (tylko dwa serwisy w raporcie), co jego zdaniem nie odzwierciedla rzeczywistości.

Na slajdzie widać listę firm trackingowych (AEL verifiable companies) śledzących użytkowników na stronach rządowych i medycznych.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 17]

Sens tego slajdu: trackery to często zewnętrzne podmioty, które zbierają dane “przy okazji” korzystania z serwisu publicznego.

### 11.1. Dlaczego to jest szczególnie problematyczne: tematy wrażliwe

Prowadzący mówi, że w raporcie ujęto, jakie treści były na tych serwisach: HIV, ciąża, problemy psychiczne, alkoholizm, rak. To są dane wrażliwe w sensie społecznym i prywatnościowym, bo dotyczą zdrowia i bardzo intymnych aspektów życia.

Na slajdzie widać zestawienie tematów dla różnych krajów (UK, Ireland, Spain, France, Italy, Germany) i kategorii: HIV, pregnancy, mental illness, alcoholism, cancer.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 18]

Wniosek prowadzącego:

* użytkownicy nie chcieliby “rozmawiać” o takich rzeczach publicznie,
* a przez profilowanie te zainteresowania mogą “wyciekać” do ekosystemu reklamowego,
* świat się “skurczył”, bo dostęp do danych i łączenie danych stało się łatwe.

Prowadzący dodaje też wątek polityczno-ekonomiczny: dane to “złoża złota XXI wieku”, a UE i Polska walczą o to, jak Big Techy eksploatują te złoża.

Tu warto dopowiedzieć, żeby było zrozumiałe:

* Profilowanie nie musi oznaczać, że ktoś ma Twoje nazwisko.
* Wystarczy, że system przypisze identyfikatorowi (np. cookie ID) segment “zainteresowany leczeniem depresji” albo “szuka informacji o HIV”.
* Taki segment może wpływać na reklamy, oferty, a w skrajnych scenariuszach na dyskryminację cenową lub manipulację.

---

## 12) Socjotechnika i inżynieria społeczna: to nie jest nowe, zmieniły się kanały

Prowadzący przechodzi do inżynierii społecznej i socjotechniki, jako elementu bezpieczeństwa, który działa na człowieka, a nie na kod.

Najważniejsza teza: socjotechnika istniała zawsze, tylko zmieniały się kanały komunikacji:

* kiedyś listy papierowe,
* potem maile,
* teraz telefon,
* a w przyszłości wideo w czasie rzeczywistym z podmianą twarzy i głosu (deepfake).

Prowadzący wspomina współczesne możliwości modyfikacji obrazu w czasie rzeczywistym i nawiązuje do reklam z udziałem znanych osób, które “pokazują” kierunek, nawet jeśli nieświadomie.

### 12.1. Zasada: atak ma Cię oderwać od szczegółów, a dociskać czasem

Prowadzący tłumaczy mechanikę:

* przy ataku socjotechnicznym sprawca chce, żebyś nie analizował szczegółów,
* dlatego pojawia się presja czasu,
* w wersji papierowej było “7 dni” na reakcję,
* w wersji telefonicznej presja jest natychmiastowa, żebyś “nie zdążył pozbierać myśli”.

### 12.2. Przykład z pisma: “Kancelaria Prawa Własności Intelektualnej” jako nazwa dźwiękonaśladowcza

Prowadzący pokazuje pismo i zwraca uwagę na detal: nazwa brzmi poważnie i ma budować autorytet, ale formalnie to nadal spółka z o.o., czyli podmiot jak każdy inny.

Na slajdzie widać “Lex Superior” i wezwanie do zapłaty 7500 zł, a także dane kontaktowe.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 19]

Drugi slajd to ciąg dalszy pisma, z sygnaturą akt, pouczeniem itd.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 20]

Prowadzący mówi, że sprawdził elementy w rzeczywistości i część wątku (sygnatura, dochodzenie) “funkcjonuje”, co zwiększa wiarygodność pisma i utrudnia ocenę.

### 12.3. BitTorrent jako element haczyka: gdzie jest ryzyko prawne

Prowadzący tłumaczy różnicę:

* samo ściąganie (jednokierunkowo) w jego opisie “nic nam nie grozi”,
* problemem jest to, że BitTorrent działa dwukierunkowo: pobierając, często jednocześnie udostępniasz fragmenty innym,
* udostępnianie może być karane.

Mechanizm socjotechniczny w tym przykładzie polega na tym, że:

* ktoś tworzy narrację “popełniłeś przestępstwo, zapłać albo wyjaśniaj”,
* a Twoja niewiedza o szczegółach działania sieci P2P działa na Twoją niekorzyść.

Prowadzący stawia też mocną tezę o wykorzystaniu policji jako “darmowego zbieracza danych”:

* skoro zgłoszono sprawę, policja musi wykonać działania,
* w dokumentacji pojawiają się dane osób, do których sprawca chce dotrzeć,
* w praktyce instytucja publiczna wykonuje część pracy.

Tu ważny jest szerszy wniosek: procedury i prawo też mogą być “podatne”, jeśli dają się wciągnąć w cudzy scenariusz.

---

## 13) Podatności nie są tylko w technologii: technologia, procedura, użytkownik

Prowadzący formułuje uniwersalną zasadę:

* podatność może ujawnić się w technologii,
* może ujawnić się w procedurze (a prawo to też procedura),
* może ujawnić się w użytkowniku.

Dlatego bezpieczeństwa nie da się budować “wycinkowo”. Jeśli ktoś zabezpieczy tylko fragment, a resztę zostawi, atakujący będzie szukał “na granicy”, bo na granicy zwykle są słabości.

Ten wątek prowadzi do późniejszych przykładów bankowych i organizacyjnych, ale już tu pojawia się fundament: bezpieczeństwo to system naczyń połączonych.

Na slajdzie o “podatnościach” widać klasyfikację różnych kategorii zdarzeń i naruszeń (od wirusów, robaków, koni trojańskich, przez inżynierię społeczną, po awarie i naruszenia procedur).

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 24]

Nie trzeba znać wszystkich pól tabeli, żeby zrozumieć sens slajdu: zagrożenia są wielowymiarowe, nie ograniczają się do “hakera w kapturze”.

---

## 14) Wideo o PESEL: demonstracja reguł socjotechniki na ulicy

Prowadzący przywołuje materiał wideo: dziennikarz pyta ludzi o PESEL. Najpierw ludzie odmawiają. Potem zmienia pytanie na “czy podałaby pani swój PESEL z pamięci tak na szybko?” i część osób zaczyna odpowiadać.

Prowadzący wyjaśnia mechanizm:

* pośpiech,
* zaskoczenie,
* efekt rywalizacji,
* sekwencje reguł, które wytrącają percepcję z równowagi.

Wniosek jest dość brutalny, ale praktyczny:

* socjotechnika działa na wszystkich,
* nie ma osób całkowicie odpornych,
* można tylko podnieść “poprzeczkę”, czyli zwiększyć swoją czujność i opóźnić automatyczne reakcje.

---

## 15) Reguły wpływu społecznego: zestaw narzędzi, które mogą być używane w ataku

Prowadzący przechodzi do uporządkowania tematu: zbiera reguły, które można “dla zabawy” wychwytywać w komunikatach, które do nas docierają. Podkreśla, że socjotechnika bywa także niecelowa, ludzie czasem używają jej podświadomie.

Na slajdzie jest lista 7 reguł.

[WSTAW ZDJĘCIE: 0 (3).pdf, strona 21]

Poniżej rozpisuję je dokładnie w sensie wykładu, z dopowiedzeniem “jak to działa”:

### 15.1. Reguła wzajemności

Treść: jeśli ktoś daje Ci dobro, pomoc, wsparcie, podarunek, czujesz przymus odwdzięczenia.

Przykład wykładowcy: degustacje i promocje w marketach. Dostajesz drobiazg, rośnie skłonność do zakupu, bo uruchamia się mechanizm “jestem coś winien”.

W kontekście bezpieczeństwa:

* atakujący może zacząć od “pomocy” lub “uprzejmości”, by potem poprosić o coś poważniejszego,
* może też działać przez drobne ustępstwa: “ja tu dla pana zrobiłem X, to proszę teraz…”

### 15.2. Reguła konsekwencji (zaangażowania)

Treść: jeśli się w coś zaangażujesz, dążysz do realizacji celu, nawet gdy pojawiają się sygnały ostrzegawcze.

Prowadzący nazywa impuls aktywujący “bardzo niebezpiecznym”, bo jest powiązany z głębokim profilowaniem. Gdy ktoś jest dobrze sprofilowany, można go wprowadzić w dłuższy proces manipulacji, w którym racjonalne myślenie spada. Dopiero po czasie pojawia się refleksja “co ja robiłem”.

W kontekście cyberbezpieczeństwa:

* to mechanizm typowy dla oszustw “na inwestycje”, “na romans”, “na dopłatę”, gdzie ofiara już tyle zainwestowała, że brnie dalej.

### 15.3. Reguła dowodu społecznego

Treść: łatwiej nas przekonać, jeśli widzimy, że inni tak robią lub myślą.

Prowadzący tłumaczy to ewolucyjnie: na sawannie, gdy lew ryczał, przeżywali ci, którzy uciekali z grupą. Zbyt długie analizowanie kończyło się źle. To ma być intuicyjne uzasadnienie, dlaczego ten mechanizm jest “w DNA”.

W praktyce:

* “wszyscy już to zrobili”, “tylko pan jeszcze nie”, “99% klientów potwierdziło”
* sondaże, rankingi, liczniki, opinie, gwiazdki.

### 15.4. Reguła sympatii

Treść: chętniej ulegamy prośbom osób, które lubimy.

Prowadzący łączy to z reklamami i aktorami: znana, sympatyczna twarz obniża czujność.

W atakach:

* oszust może budować “relację”, żeby ofiara chciała pomóc.

### 15.5. Reguła autorytetu

Treść: trudno sprzeciwić się komuś, kto wygląda na mądrzejszego, ważniejszego, bardziej doświadczonego.

Prowadzący podaje sposób “przełamania” autorytetu: zadawanie pytań. Jeśli zaczynasz zadawać pytania, rozmowa schodzi z trybu “ulegam” do trybu “weryfikuję i uzgadniam informacje”.

W praktyce bezpieczeństwa:

* “dzwonię z banku”, “z administracji”, “z policji”, “z działu IT”
* ataki “na pracownika” bardzo często przebierają się za autorytet.

### 15.6. Reguła niedostępności

Treść: jeśli coś jest trudno dostępne, rośnie jego wartość w naszej głowie.

Mechanizmy:

* “oferta ważna 10 minut”
* “ostatnie sztuki”
* “tylko dla wybranych”

### 15.7. Reguła wartości

Treść: maksymalizujemy własny zysk, chętniej walczymy o rzeczy wartościowe.

Prowadzący mówi, że reguła wartości często działa razem z niedostępnością: coś może obiektywnie niewiele kosztować w wytworzeniu, ale jeśli jest przedstawione jako rzadkie i wartościowe, ludzie walczą o to bardziej.

---

## 16) Co dalej w notatce

W kolejnej części (Część 2) rozwinę:

* komunikację werbalną i niewerbalną oraz to, jak algorytmy “czytają” człowieka (slajdy o komunikacji interpersonalnej i przykładach analizy twarzy/otoczenia)
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 22]
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 23]
* czynnik ludzki w bezpieczeństwie, podatności organizacyjne, przykłady (w tym wątki HR, zachowania pracowników, “Pokemon” jako metafora werbunku, personel sprzątający jako wektor, itd.)
* przypadki bankowe i wycieki/błędy: Idea Bank, phishing BZ WBK, zmiany autoryzacji, tracker w mBanku, infekcja przez serwis KNF (slajdy 26-30)
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 26]
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 27]
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 28]
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 29]
  [WSTAW ZDJĘCIE: 0 (3).pdf, strona 30]
* VPN, blokery trackerów, dlaczego czasem “nic nie działa” i jak to się wiąże z identyfikacją i bezpieczeństwem
* normę PN-ISO/IEC 27001, pojęcie aktywa (informacji), wartość danych i ekonomię ataku
* model warstwowy ISO/OSI i dlaczego “zabezpieczenia na jednej warstwie” to za mało
* końcową dyskusję o kradzieży smartfona i tożsamości cyfrowej, potrzebie drugiego czynnika i procedurach “co robić po utracie urządzenia”.

Jeśli chcesz, mogę też w kolejnej części dopisać krótkie “mini-słowniczki” przy pierwszym użyciu skrótów (SSP, DSP, DMP, CRM, RTB, 2FA), żeby tekst był jeszcze bardziej samowystarczalny.
