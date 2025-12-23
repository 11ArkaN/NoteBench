# GPT 5.2 Pro Extended thinking - Run 1

Token count: 24292
Word count: 9225
Character count: 67500

---

Materiały slajdowe do tych notatek: 

Ważne: w miejscach oznaczonych jako [WSTAW ZDJĘCIE: X] wstaw zdjęcie o nazwie X (zgodnie z Twoim nazewnictwem, które odpowiada kolejności na wykładzie). W samych notatkach trzymam się treści transkrypcji jako źródła nadrzędnego, a slajdy traktuję jako ilustracje i doprecyzowanie.

BIG DATA, DANE I TELEMETRIA: O CO CHODZI I DLACZEGO W OGÓLE KTOŚ TO ROBI

Prowadzący zaczyna od bardzo praktycznego punktu widzenia: dane to surowiec, z którego da się realnie korzystać, o ile wiemy po co je zbieramy i co chcemy z nich wyczytać. W tym kontekście „duże ilości danych” nie oznaczają tylko „dużo plików na dysku”. Chodzi o to, że współczesne systemy informatyczne (serwisy WWW, aplikacje mobilne, urządzenia, platformy sprzedażowe) generują nieustannie ślady działania użytkowników i samego systemu, a te ślady da się analizować.

Na potrzeby zrozumienia wykładu warto mieć w głowie trzy proste pojęcia:

Pierwsze: telemetryka (telemetria). To jest „mierzenie na odległość” tego, co dzieje się w systemie. Telemetria w IT to np. informacje, ile czasu ładowała się strona, które funkcje były używane, czy wystąpiły błędy, jak często i na jakich urządzeniach. To bywa przedstawiane jako „monitoring jakości” albo „zbieranie statystyk”, ale w praktyce często obejmuje też dane o użytkowniku i jego zachowaniu.

Drugie: sprzężenie zwrotne (feedback). To jest pętla: system coś robi, użytkownik reaguje, system to mierzy, a potem zmienia swoje działanie (np. układ strony, treść oferty, ceny, promocje, reklamy, a nawet funkcje produktu).

Trzecie: optymalizacja. To pojęcie pada na początku wykładu i prowadzący od razu nadaje mu sens: optymalizujemy serwisy pod kątem szybkości i „responsywności”, czyli tego, jak szybko użytkownik dostaje informację i jak komfortowo może wykonać to, po co przyszedł.

Responsywność w potocznym znaczeniu to „strona reaguje szybko” (klikam i coś się dzieje). W praktyce da się to mierzyć na wiele sposobów. Żeby zrozumieć intencję prowadzącego, wystarczy rozróżnić dwie warstwy:

Warstwa techniczna: opóźnienia sieci, szybkość serwera, czas renderowania strony w przeglądarce, wydajność urządzenia użytkownika. Nawet jeśli serwer odpowiada szybko, strona może być „ciężka” i na słabszym telefonie będzie działała wolno.

Warstwa odczuwalna: to, co użytkownik faktycznie widzi. Jeśli po wejściu na stronę natychmiast pojawia się nagłówek i pierwsza część treści, a reszta doczytuje się chwilę później, użytkownik często ma wrażenie, że „jest szybko”. Jeśli natomiast długo wisi pusta biała karta, użytkownik odczuwa to jako wolne.

To prowadzi do wniosku, który jest istotny w całym wykładzie: dane zbiera się nie dlatego, że „można”, tylko dlatego, że pozwalają wpływać na decyzje techniczne i biznesowe. Na tym wykładzie te decyzje będą dotyczyły nie tylko UX i sprzedaży, ale też bezpieczeństwa, prywatności i ryzyka.

[WSTAW ZDJĘCIE: 1]

Pierwszy slajd pokazuje analizę sieci społecznościowej na przykładzie Twittera i konta wsparcia technicznego (hub) oraz wielu użytkowników (spokes). To jest ilustracja tego, że big data nie musi oznaczać tylko liczb w tabeli. Możemy analizować relacje i interakcje. Z punktu widzenia wykładu ma to dwa znaczenia.

Po pierwsze, dane z mediów społecznościowych dają się agregować i przetwarzać w skali, której „ręcznie” nie ogarniemy. W praktyce firmy mogą analizować, jak rozchodzi się informacja o produkcie, jak tworzą się grupy użytkowników, kto jest „centrum” rozmowy, a kto „izolatem”.

Po drugie, to jest wprowadzenie do dalszej części: jeżeli potrafimy modelować zachowania i relacje w sieci, to potrafimy też robić profilowanie (czyli przypisywać ludziom cechy na podstawie ich zachowania) i podejmować na tej podstawie decyzje (np. jakie reklamy wyświetlać, jaką cenę zaproponować, jaką treść pokazać).

[WSTAW ZDJĘCIE: 2]

Drugi slajd pokazuje inny typ struktury społeczności: model „broadcast” (nadawca plus publiczność). W takim układzie część użytkowników głównie powiela przekaz (retweetuje), ale nie tworzy między sobą gęstej sieci relacji. Dla praktyka ma to znaczenie np. przy ocenie, czy dana kampania rzeczywiście buduje społeczność (ludzie rozmawiają między sobą), czy tylko „niesie komunikat” w jedną stronę.

Wykład nie idzie głęboko w teorię grafów, ale warto zrozumieć podstawy, bo to się przydaje później przy reklamie, profilowaniu i bezpieczeństwie:

Węzły w grafie to konta, urządzenia albo osoby. Krawędzie to relacje (np. obserwowanie), interakcje (np. odpowiedzi, wzmianki) albo przepływy (np. przesył danych). Z dużej ilości takich danych da się wyciągać wzorce: kto jest wpływowy, gdzie powstają grupy, jakie tematy łączą ludzi.

OD OPTYMALIZACJI SERWISU DO BADANIA RYNKU: REKLAMA PRODUKTU, KTÓREGO JESZCZE NIE MA

Prowadzący przechodzi do drugiej, bardzo ważnej tezy: dane zbieramy też po to, żeby badać rynek, nawet zanim produkt powstanie. Pada przykład: „optymalizacja czy pozycjonowanie produktu, który jeszcze nie powstał”.

Mechanizm jest następujący:

Tworzymy kampanię reklamową produktu, którego fizycznie lub technologicznie jeszcze nie ma (czyli to może być zapowiedź, wizualizacja, obietnica funkcji).

Uruchamiamy reklamę i mierzymy reakcje w wielu kanałach, szczególnie w tych, gdzie użytkownicy zostawiają ślady: media społecznościowe, wyszukiwarki, systemy reklamowe, komentarze, kliknięcia, formularze „zapisz się na listę oczekujących”.

Analizując dane, firma może oszacować: czy popyt w ogóle istnieje, w jakiej skali, w jakich regionach, przy jakiej cenie. Prowadzący mówi wprost: dzięki feedbackowi można określić skalę produkcji i cenę, a nawet z rozdzieleniem na obszary geograficzne.

To jest bardzo istotny punkt w kontekście późniejszych wątków o prywatności i profilowaniu. W tym modelu dane użytkownika są „walutą” pozwalającą firmie podejmować decyzje biznesowe. Użytkownik często widzi tylko reklamę i ewentualnie „zapis do newslettera”, ale pod spodem działa cała aparatura pomiaru zachowań.

Warto doprecyzować pojęciowo, żeby było zrozumiałe bez wcześniejszej wiedzy.

„Feedback” w takim systemie to nie tylko ankieta „podobało Ci się?”. To może być:

Kliknięcie w reklamę (to mówi: temat przyciąga uwagę).

Czas spędzony na stronie produktu (to mówi: zainteresowanie nie było przypadkowe).

Przewijanie strony do konkretnego fragmentu (to mówi: które informacje są ważne).

Wpisanie maila (to mówi: gotowość do dalszego kontaktu).

Wyszukiwanie frazy w Google po zobaczeniu reklamy (to mówi: reklama pobudziła potrzebę sprawdzenia).

Komentarze w mediach społecznościowych (to mówi: jakie są skojarzenia i obiekcje).

Wszystko to staje się danymi wejściowymi do decyzji o produkcie.

ZARZĄDZANIE „ŻYCIEM” OPROGRAMOWANIA: DLACZEGO BŁĘDY WYCHODZĄ PO WDROŻENIU

Prowadzący podaje trzeci obszar, gdzie dane są krytyczne: nadzór nad cyklem życia produktu, zwłaszcza oprogramowania.

Pada bardzo ważne zdanie: gdyby oprogramowanie miało być w 100 procentach przetestowane, to nigdy by nie opuściło serwisu. To jest skrót myślowy, ale oddaje realny problem inżynierski: testowanie ma granice.

Dlaczego? Bo oprogramowanie działa w ogromnej liczbie możliwych kombinacji środowisk i zachowań użytkownika. Przykładowo:

Inny model telefonu, inna wersja systemu, inne uprawnienia.

Inne połączenie sieciowe: Wi-Fi, LTE, słaby zasięg, VPN.

Inne dane wejściowe: użytkownik może wpisać cokolwiek, wkleić nietypowy znak, przesłać uszkodzony plik.

Inna konfiguracja: włączone rozszerzenia przeglądarki, blokery reklam, prywatny DNS.

Do tego dochodzą błędy, które nie ujawniają się w laboratorium, bo wymagają np. dużej skali obciążenia (miliony użytkowników) albo specyficznej sekwencji zdarzeń.

Stąd praktyka jest taka: wypuszcza się oprogramowanie „przetestowane na pewnym poziomie”, czyli w zakresie typowych scenariuszy i znanych ryzyk. A potem, w realnym użyciu, wychodzą niedokładności, podatności bezpieczeństwa i błędy krytyczne.

Wtedy wchodzi telemetria i feedback. Prowadzący mówi, że dzięki sprzężeniu zwrotnemu można wcześniej zareagować na błędy krytyczne, zwłaszcza takie, które klient odczuwa.

Przykłady błędów, które padają:

Degradacja jakości podzespołów, czyli system działa coraz gorzej, bo np. pamięć flash zużywa się, bateria słabnie, elementy elektroniczne się starzeją.

Zawieszanie się urządzenia lub aplikacji.

Z punktu widzenia bezpieczeństwa szczególnie istotne są „podatności”. Podatność to błąd lub luka, która umożliwia coś niepożądanego (np. przejęcie konta, wyciek danych, wykonanie kodu). Prowadzący zaznacza, że podatności ujawniają się w trakcie cyklu życia, czyli w praktyce dopiero wtedy, gdy produkt jest w rękach użytkowników i atakujących.

Wyszło z tego ważne przesłanie: systemy muszą być projektowane z założeniem, że będą aktualizowane i naprawiane w czasie. I że trzeba mieć mechanizmy wykrywania problemów.

WYSZUKIWANIE PO OBRAZIE: DANE WIZUALNE TEŻ SĄ DANYMI

Prowadzący podaje przykład wyszukiwarek takich jak Yandex (i wprost mówi, że to może być przydatne w wyszukiwaniu według zdjęć). Mechanizm jest prosty do opisania, ale technicznie złożony.

Użytkownik ma zdjęcie (np. przedmiotu, miejsca, twarzy, produktu). Zamiast wpisywać tekst, wrzuca obraz. Wyszukiwarka analizuje cechy obrazu (kolory, kształty, krawędzie, tekstury, a dziś najczęściej tzw. embeddingi z sieci neuronowych) i porównuje je do obrazów zaindeksowanych w sieci. Wyniki są grupowane i dopasowywane.

To jest przykład, że big data obejmuje również dane nieustrukturyzowane: obrazy, wideo, audio. I że da się je przetwarzać automatycznie.

[WSTAW ZDJĘCIE: 3]

Trzeci slajd jest ilustracją takiego podejścia: „algorytm przeszukiwania zdjęć według cech” (opis na slajdzie odnosi się do DARPA). Widzisz tam masę miniatur pogrupowanych w bloki, co sugeruje, że system grupuje obrazy według podobieństwa cech. Sens w kontekście wykładu jest taki: jeśli potrafisz automatycznie znaleźć obrazy podobne do danego, to potrafisz również automatycznie:

rozpoznawać obiekty (np. produkt na zdjęciu),

kategoryzować treści,

łączyć informacje z różnych źródeł,

a w konsekwencji profilować i identyfikować zachowania.

Wykładowo pojawia się też wzmianka, że Google działa podobnie, co ma pokazać, że to już nie jest „ciekawostka badawcza”, tylko standardowy element infrastruktury internetu.

DANE PAŃSTWOWE, SYSTEM PODATKOWY I BIG DATA: OD JPK DO SYSTEMÓW „W CZASIE RZECZYWISTYM”

Prowadzący robi przeskok z danych komercyjnych do danych publicznych i fiskalnych. Mówi, że slajd powstał w latach 2018-2019 i „czas go już zmienić”, bo rzeczywistość poszła dalej. To ważny moment: pokazuje, że rozwój technologii i integracji systemów państwowych postępuje szybko, a big data jest wykorzystywana do kontroli przepływów gospodarczych.

[WSTAW ZDJĘCIE: 4]

Czwarty slajd dotyczy Jednolitego Pliku Kontrolnego (JPK). Żeby zrozumieć, co to jest, przyjmij prostą definicję:

JPK to ustandaryzowany format danych, w którym firmy przekazują organom podatkowym informacje o swojej księgowości (np. faktury, ewidencje VAT, magazyn, wyciągi bankowe). Chodzi o to, żeby kontrola mogła być zautomatyzowana, a dane dało się analizować maszynowo, zamiast ręcznie przeglądać segregatory.

Slajd wymienia typy JPK (np. JPK_KR księgi rachunkowe, JPK_WB wyciągi bankowe, JPK_MAG magazyn, JPK_FA faktury VAT, JPK_VAT ewidencja VAT, itd.). W kontekście wykładu kluczowe jest jednak to, co prowadzący dopowiada w transkrypcji: mankamentem było to, że JPK był wysyłany raz na miesiąc. To oznaczało brak weryfikacji w czasie rzeczywistym.

Dlaczego to ma znaczenie? Bo jeśli kontrola dostaje dane raz na miesiąc, to:

wykrycie nadużyć jest opóźnione,

łańcuchy transakcji (kto komu sprzedał, kto od kogo kupił) są widoczne dopiero z opóźnieniem,

reakcja państwa na oszustwa podatkowe jest wolniejsza.

Prowadzący mówi, że to zachęciło Ministerstwo Finansów do stworzenia systemu, który rozwinął się do poziomu integracji „w czasie rzeczywistym”. Pada nazwa KSeF, czyli system, w którym faktura elektroniczna ma trafiać do centralnego systemu, a państwo ma możliwość wglądu i zestawiania powiązań pomiędzy przepływem towarów i faktur. W wykładzie jest to przedstawione jako ruch w stronę „uszczelnienia systemu”.

Ważne: w notatce trzymam się tego, co było na zajęciach. Terminy i szczegóły wdrożeniowe takich systemów mogą się zmieniać, ale sens omawianego zjawiska jest stały: przechodzimy od raportowania okresowego do raportowania zdarzeń niemal natychmiast po ich wystąpieniu.

Co to zmienia technologicznie i społecznie?

Technologicznie: państwo buduje dużą, centralną bazę danych transakcyjnych, która jest w praktyce big data o gospodarce. Jeżeli faktury, paragony, przelewy i księgi mają wspólną strukturę i wspólne identyfikatory, da się automatycznie wykrywać anomalie: nietypowe łańcuchy, powtarzalne wzorce oszustw, „znikających podatników”, sztuczne tworzenie kosztów itd.

Społecznie i prywatnościowo: rośnie szczegółowość obserwacji tego, co robimy jako konsumenci i jako firmy. Znika anonimowość wielu działań, które wcześniej były rozproszone i trudniejsze do połączenia.

W tym miejscu prowadzący przechodzi do slajdu, który ma pokazać „jutro”, czyli konsekwencje coraz większej integracji danych.

[WSTAW ZDJĘCIE: 5]

Na slajdzie piątym masz przykład z czekoladą i dwoma klientami, gdzie klient A płaci mniej (6 zł), a klient B więcej (10 zł). Prowadzący mówi, że 5-6 lat temu zaproponował taki scenariusz jako „jutro”, a dziś widzi, że korelacja cen zaczyna działać.

To jest przykład tzw. dynamicznego różnicowania cen (price discrimination). Sens jest taki:

System sprzedaży (np. sklep, aplikacja, sieć handlowa) ma dane o kliencie i na tej podstawie może przewidywać, ile klient jest skłonny zapłacić.

Jeżeli klient jest „uprzywilejowany” (w sensie marketingowym: ma kartę lojalnościową, należy do segmentu, ma historię zakupów, często kupuje, mieszka w danym regionie), może dostać inną cenę niż ktoś inny.

Prowadzący wprowadza tu dodatkowy, bardzo ciekawy wątek: powiązanie obniżki ceny z „zapłatą danymi”. Mówi, że jeśli klient dostał produkt taniej o 4 złote, to można to interpretować jako „przychód” uzyskany nie pieniężnie, tylko w zamian za dostarczenie danych albo wykonanie „pracy” (w sensie: udostępnienie swojego profilu i zachowań).

Na slajdzie jest wręcz dopisek o korekcie zeznania rocznego (PIT) o te 4 złote jako dodatkowy przychód: „wykonana praca; pozyskane (sprzedane) dane”. Prowadzący traktuje to jako potencjalne „jutro”, czyli możliwą interpretację podatkową w świecie, gdzie dane o transakcjach i rabatach są bardzo szczegółowe.

Ważne doprecyzowanie, żeby to było zrozumiałe bez wcześniejszej wiedzy:

W klasycznym podatku dochodowym „przychód” to nie tylko pensja. Przychodem mogą być też różne świadczenia, korzyści materialne, świadczenia nieodpłatne. Prowadzący spekuluje, że przy bardzo szczegółowym systemie rozliczeń ktoś mógłby próbować uznać „rabaty w zamian za dane” za pewną formę korzyści, którą da się opodatkować.

To jest oczywiście rozważanie hipotetyczne, a nie opis obowiązującej praktyki. Na wykładzie ma to funkcję ostrzegawczą: technologia i integracja danych mogą prowadzić do zupełnie nowych interpretacji i modeli ekonomicznych, które dziś wydają się przesadzone, a jutro mogą być realne.

Prowadzący mówi też o e-paragonie i o tym, że wokół niego były „dosyć duże targi”, bo dane z paragonów są bezcenne: dla banków, marketów, firm organizujących sprzedaż, ale również dla państwa. Pada tu sugestia (w formie opinii prowadzącego), że w grę wchodzą duże pieniądze i handel preferencjami zakupowymi. Kluczowa myśl dla studentów technicznych jest taka: jako przyszła kadra techniczna macie „trzymać rękę na pulsie”, bo technologia ewoluuje i zmienia układ sił.

[WSTAW ZDJĘCIE: 6]

Szósty slajd rozwija temat e-paragonu. Tekst na slajdzie mówi o e-paragonie jako nowoczesnej i bezpiecznej usłudze e-administracji, projekcie ministerstw i wygodzie dla sprzedawcy i klienta. Jest tam też podkreślenie, że e-paragon ma działać bez drukowania i że klient może wybierać, czy chce papier, czy wersję elektroniczną.

W kontekście wykładu e-paragon jest ważny nie dlatego, że „nie trzeba drukować”. Jest ważny, bo paragon jest jednym z najbardziej szczegółowych źródeł danych o zachowaniach konsumenckich. Paragon mówi nie tylko „kupiłeś coś”, ale: co dokładnie, gdzie, kiedy, za ile, w jakim zestawie z innymi produktami, w jakiej godzinie, w jakiej lokalizacji, czasem nawet z jakiej kasy i z jakiej promocji. Jeżeli do tego dołożysz identyfikator klienta (karta lojalnościowa, aplikacja, płatność kartą), powstaje bardzo precyzyjny profil.

To prowadzi do dwóch równoległych zastosowań, które przewijają się przez cały wykład:

Zastosowania „miękkie”: marketing, segmentacja klientów, promocje, optymalizacja asortymentu.

Zastosowania „twarde”: kontrola fiskalna, analiza przepływu towarów, wykrywanie nadużyć.

Ewolucja technologii w tej części wykładu jest pokazana jako przesuwanie granicy szczegółowości: od zbiorczych danych raz na miesiąc do zdarzeń rejestrowanych niemal natychmiast i wiązanych z konkretnym klientem.

EWOLUCJA INTERNETU: OD TEKSTU DO PLATFORM, A POTEM DO RYNKU PROFILI

Prowadzący robi ważny historyczny wątek: przypomina, że internet zaczynał się „niewinnie”, od tekstu. Wspomina Gophera (stary system udostępniania zasobów w internecie) i czasy sprzed masowego [WWW](http://WWW). Po kilku latach pojawiło się WWW i nastąpiło ożywienie. Strony zaczęły rosnąć w funkcje, a te funkcje z czasem wyodrębniły się w osobne byty: platformy sprzedażowe, systemy płatności, platformy reklamowe.

To jest fundament późniejszej tezy: dziś strony WWW to nie są „kartki z tekstem”. To są skomplikowane systemy, w których działa wiele podmiotów, a użytkownik jest elementem ekonomii danych.

[WSTAW ZDJĘCIE: 7]

Siódmy slajd pokazuje prostą mapę struktury serwisu: strona główna i odnogi typu oferta, o firmie, sklep, blog, FAQ, kontakt. To jest ilustracja „niewinnego” etapu: serwis ma uporządkowaną strukturę i użytkownik przechodzi po niej jak po menu.

Z perspektywy wykładu ważne jest, co dzieje się dalej: do takiej struktury dokładane są narzędzia analityczne i reklamowe, które mierzą, jak użytkownik się porusza i co robi. To już nie jest tylko „strona”. To jest „maszyna” do zbierania danych i do wyświetlania dopasowanych treści.

Prowadzący wprost mówi: skoro jesteśmy przy sprzedaży, to każdy klient wchodząc na stronę jest towarem. I dalej pada liczba, która robi wrażenie: w okolicach 200 milisekund trwa aukcja naszego profilu w zakresie dopasowania do reklamodawców.

AUKCJA PROFILU UŻYTKOWNIKA W MILISEKUNDACH: REAL-TIME BIDDING I EKOSYSTEM REKLAMOWY

Żeby zrozumieć tę część wykładu bez wcześniejszej wiedzy, trzeba rozrysować role. Prowadzący używa pojęć typu „reklamodawca”, „broker danych”, „giełda reklam”, „DSP”, a slajdy to porządkują.

Najpierw definicje prostym językiem:

Reklamodawca: firma, która chce, żebyś zobaczył reklamę (np. producent butów, bank, sklep).

Wydawca: właściciel strony lub aplikacji, którą odwiedzasz (np. portal newsowy). On ma „powierzchnię reklamową” i chce na tym zarobić.

Broker danych: podmiot, który gromadzi dane o użytkownikach z wielu źródeł i buduje profile (zainteresowania, wiek, płeć, segment dochodowy, zachowania zakupowe).

Giełda reklam (ad exchange): system, który łączy strony sprzedające miejsce na reklamę z reklamodawcami kupującymi to miejsce. To działa automatycznie.

DSP (Demand Side Platform): platforma „po stronie popytu” używana przez reklamodawcę lub agencję, która w jego imieniu bierze udział w aukcjach i decyduje, ile zapłacić za wyświetlenie reklamy konkretnemu użytkownikowi.

SSP (Supply Side Platform): platforma „po stronie podaży” używana przez wydawcę, która wystawia powierzchnię reklamową na aukcję.

DMP (Data Management Platform): system do zarządzania danymi o użytkownikach, segmentacji i wzbogacania profili (często powiązany z brokerami danych).

Prowadzący opisuje proces jak aukcję: reklamodawcy licytują, ile zapłacą, żeby reklama wyświetliła się właśnie Tobie, w tym konkretnym momencie, na tej konkretnej stronie. Jeżeli dopasowanie jest duże, cena rośnie.

To dopasowanie oznacza: prawdopodobieństwo, że klikniesz i kupisz, albo że reklama wpłynie na Twoją decyzję. Dlatego dane są paliwem. Im więcej danych o Tobie, tym lepiej system umie zgadywać.

[WSTAW ZDJĘCIE: 8]

Ósmy slajd dotyczy „ustalania profilu poszukiwanego klienta (look-alike)”. W marketingu „look-alike” to mechanizm: firma ma bazę swoich klientów (CRM) i chce znaleźć w internecie ludzi podobnych do tych, którzy już kupili. Podobieństwo buduje się na danych: zachowania, zainteresowania, cechy demograficzne, wzorce aktywności.

Slajd pokazuje przepływ: reklamodawca i agencja mediowa korzystają z danych z CRM oraz od brokera danych, żeby zbudować profil look-alike. Następnie DSP dostaje „wytyczne do licytacji”, czyli parametry: jaki profil jest pożądany, ile maksymalnie płacić, jakie ograniczenia stosować.

Tu jest ważny element: nawet jeśli reklamodawca nie zna Twojego imienia, to system może uznać, że należysz do grupy „podobnych do klientów”. To jest profilowanie grupowe, niekoniecznie imienne.

[WSTAW ZDJĘCIE: 9]

Dziewiąty slajd pokazuje ścieżkę techniczną: użytkownik, przeglądarka, strona wydawcy, serwer reklam, SSP i dalsze elementy. W tle jest idea „żądania reklamowego”: kiedy otwierasz stronę, przeglądarka nie pobiera tylko treści artykułu. Pobiera też elementy reklamowe. I w momencie ładowania tych elementów uruchamia się procedura aukcyjna.

To jest kluczowy moment dla prywatności: „żądanie reklamowe” zwykle zawiera identyfikatory i kontekst. Nawet jeśli użytkownik nie kliknie reklamy, system już wie, że użytkownik z takim profilem odwiedził stronę o takiej tematyce o takiej godzinie.

[WSTAW ZDJĘCIE: 10]

Dziesiąty slajd ma tytuł „Licytacja na giełdzie reklam (real-time bidding)” i zawiera listę danych, które zwykle lecą w zapytaniu na giełdę: identyfikator użytkownika, płeć, rok urodzenia, numer IP, lokalizacja, zainteresowania oraz link, który może ujawniać skąd użytkownik przyszedł albo czego szukał, plus kategoria strony.

To dokładnie odpowiada temu, co prowadzący mówi w transkrypcji: identyfikator, płeć, rok urodzenia, IP, lokalizacja. Prowadzący dodaje też uwagę, że niektórzy podają prawdziwe dane i wtedy broker dostaje większą zawartość, bo bazy „rozmawiają” ze sobą. Wystarczy „raz się wysypać” (czyli raz podać dane w jednym miejscu), a potem te dane mogą zostać powiązane w innych systemach.

W praktyce powiązanie odbywa się przez różne identyfikatory: cookie, identyfikator reklamowy urządzenia mobilnego, login do serwisu, adres e-mail haszowany, fingerprint przeglądarki. Wykład skupia się głównie na cookies i synchronizacji cookies, ale idea jest szersza: systemy stale próbują utrzymać spójny identyfikator użytkownika w wielu miejscach.

Prowadzący mówi też o kwotach: pojedyncze wyświetlenie reklamy może być warte ułamki centa (na slajdzie pojawia się 0.005 dolara jako ilustracja). Same pojedyncze kwoty są małe, ale skala (kliknięcia i odwiedziny) daje realny przychód.

[WSTAW ZDJĘCIE: 11]

Jedenasty slajd pokazuje rozszerzony ekosystem RTB: reklamodawca, agencja, DSP, giełda reklam, SSP, broker danych, DMP. Warto to rozumieć tak: w praktyce w wyświetleniu jednej reklamy może uczestniczyć wiele podmiotów, a każdy z nich może dostać fragment informacji o użytkowniku.

To jest powód, dla którego prywatność w internecie jest trudna: nawet jeśli ufasz jednej stronie, to ta strona może ładować skrypty i zasoby z wielu innych domen, które robią własną analitykę i własne dopasowanie reklam.

[WSTAW ZDJĘCIE: 12]

Dwunasty slajd dotyczy synchronizacji ciasteczek (cookie syncing, cookie matching). Prowadzący mówi w transkrypcji: po transakcji następuje synchronizacja danych w zakresie brokera danych i ciasteczek, update jest ciągły, dlatego warto czyścić cookies.

Wyjaśnijmy to bardzo klarownie.

Problem: każdy podmiot (np. DSP, SSP, broker) może mieć swój własny identyfikator użytkownika. Ale żeby system działał sprawnie, muszą się „zgodzić”, że identyfikator A w systemie X odpowiada identyfikatorowi B w systemie Y. Inaczej nie wiedzieliby, że to ta sama osoba.

Cookie syncing to mechanizm, w którym jeden podmiot przekazuje drugiemu informację: „u mnie ten użytkownik ma ID=123, a u Ciebie ma ID=987”, i te dwa ID są mapowane.

Na slajdzie jest pokazane przekierowanie przeglądarki: SSP wysyła żądanie „cookie sync”, przeglądarka przekazuje identyfikator do DSP, DSP zapisuje powiązanie i może też powiązać to z danymi w DMP.

Efekt: w kolejnych aukcjach DSP rozpozna użytkownika, nawet jeśli pojawia się on w innym serwisie i w innym kontekście.

To tłumaczy, dlaczego prowadzący mówi o „ciągłym update” i o wymianie danych między podmiotami operującymi na danych stronach.

COOKIES: CO TO JEST, PO CO JEST I DLACZEGO TO MA ZNACZENIE DLA PRYWATNOŚCI

Prowadzący przechodzi do ciasteczek jako technologii wspomagającej dopasowanie i śledzenie. Mówi też praktyczną rzecz: warto czyścić cookies, nie trzymać wielu otwartych kart, bo to ogranicza osadzanie cookies. Dodaje, że zbyt restrykcyjne blokowanie może powodować, że strony się nie wyświetlają albo „atakują okienkami” zmuszając do poluzowania ustawień.

To jest realistyczny opis kompromisu: wiele serwisów finansuje się reklamą i trackingiem, więc próbują wymusić zgodę.

Żeby zrozumieć cookies od podstaw:

Cookie to mały fragment danych (zwykle tekst), który serwer każe przeglądarce zapisać i potem odsyłać przy kolejnych żądaniach do tej samej domeny. Służy to pierwotnie do utrzymania „stanu” sesji. HTTP jest protokołem bezstanowym, czyli każde żądanie jest niezależne. Cookies pozwalają np. utrzymać zalogowanie (serwer zapisuje w cookie identyfikator sesji, a przeglądarka go odsyła).

Problem prywatności zaczyna się wtedy, gdy cookies są używane nie tylko do logowania, ale do śledzenia użytkownika i budowy profilu.

W uproszczeniu masz dwa rodzaje cookies:

Cookies pierwszej strony (first-party): ustawione przez domenę, którą odwiedzasz (np. portal). Mogą być potrzebne do działania serwisu.

Cookies stron trzecich (third-party): ustawione przez zewnętrzną domenę ładowaną w tle (np. skrypt reklamowy, analytics). One pozwalają śledzić użytkownika w wielu serwisach, bo ta sama zewnętrzna domena pojawia się na tysiącach stron.

Nowoczesne przeglądarki coraz bardziej ograniczają third-party cookies, ale rynek wymyślił też inne techniki śledzenia. Na wykładzie jednak cookies są kluczowe, bo pokazują mechanikę.

[WSTAW ZDJĘCIE: 13]

Trzynasty slajd pokazuje standaryzację cookies w HTTP i dokument IETF RFC 6265 „HTTP State Management Mechanism”. W transkrypcji pada numer RFC 2965, ale slajd pokazuje, że RFC 6265 zastąpił wcześniejsze specyfikacje. Dla sensu wykładu najważniejsze jest to, że cookies są standardową częścią HTTP i są zdefiniowane formalnie. To nie jest „hak” czy „nielegalna sztuczka”. To normalny mechanizm protokołu, który może być używany zarówno do dobrych celów (sesja), jak i do śledzenia.

W tym miejscu warto rozwinąć jeszcze jeden element, bo potem wróci w kontekście banków i serwisów zalogowanych:

Cookie samo w sobie zwykle nie zawiera Twoich danych wprost. Często zawiera identyfikator, który po stronie serwera mapuje się na profil. To jest ważne, bo firmy mogą mówić: „to anonimowe”. A w praktyce, jeśli identyfikator da się powiązać z konkretną osobą (np. przez login, mail, zakupy), anonimowość znika.

„CIASTECZKA” W DNS I CO NAPRAWDĘ WYNIKA Z TEGO PRZYKŁADU

Prowadzący mówi coś, co może zaskoczyć: że ciasteczka są osadzane również w przypadku DNS. Wspomina sytuację wpisania nazwy serwera zamiast numeru IP i mówi, że wtedy „na pewno odwiedzacie DNS, który osadza ciasteczka”. Pokazuje też Wiresharka z przechwyconym ruchem DNS i „długim binarnym ciągiem” jako cookie.

[WSTAW ZDJĘCIE: 14]

Czternasty slajd pokazuje dokument IETF o „DNS Cookies” (RFC 7873). Na slajdzie wprost jest napisane, że to mechanizm bezpieczeństwa dla transakcji DNS, mający chronić przed pewnymi nadużyciami (np. spoofing, DoS, cache poisoning). Jest też kluczowe zdanie, że DNS cookies nie mogą służyć do ogólnego śledzenia użytkowników, bo są zwracane tylko do adresu IP, z którego przyszły.

Jak to pogodzić z wypowiedzią prowadzącego? Najuczciwiej tak:

Prowadzący pokazuje, że w DNS istnieje pole nazywane „cookie” i że w praktyce DNS może przenosić dodatkowe dane identyfikujące transakcję. To jest prawdziwe i da się to zobaczyć w Wiresharku.

Jednocześnie, w sensie standardu, DNS cookies nie są projektowane jako mechanizm marketingowego trackingu jak HTTP cookies. Mają inny cel: ograniczać pewne klasy ataków na DNS.

Natomiast z perspektywy prywatności i analizy ruchu sieciowego i tak warto pamiętać o ogólniejszym fakcie: DNS jest miejscem, gdzie powstaje bardzo cenny log, bo każde wejście na domenę zaczyna się od zapytania DNS. Nawet jeśli „cookie” w DNS nie jest trackingiem marketingowym, to same zapytania DNS (i to kto je wysyła) są informacją o tym, jakie domeny odwiedzasz.

I tu dochodzimy do praktycznego wniosku z wykładu: w warstwach infrastruktury, o których zwykle nie myślimy (DNS, sieć), też istnieją mechanizmy, które mogą ujawniać informacje o użytkowniku. I dlatego bezpieczeństwo i prywatność trzeba rozpatrywać warstwowo, a nie tylko „na stronie WWW”.

[WSTAW ZDJĘCIE: 15]

Piętnasty slajd to zrzut z Wiresharka z zaznaczonym „DNS Cookies”. To jest ilustracja dla studentów: można to zobaczyć, złapać, przeanalizować. Prowadzący nazywa te cookies „egzotycznymi”, bo większość ludzi kojarzy cookies wyłącznie z przeglądarką i stronami [WWW](http://WWW).

PIXEL TRACKING: 1x1 GIF, 44 BAJTY I DUŻO WIEDZY O UŻYTKOWNIKU

Prowadzący przechodzi do kolejnego, bardzo konkretnego narzędzia śledzenia: „jeden piksel osadzony w treści strony”. Opisuje to jako GIF 1x1, standard 89a, 44 bajty, niewidoczny. I dodaje, że firmy mają „taką chęć na dane”, że potrafią osadzać niezależne obiekty, nie bazując tylko na klasycznych trackerach.

[WSTAW ZDJĘCIE: 16]

Szesnasty slajd pokazuje dokładnie taki przypadek: analiza zasobów ładowanych przez stronę i szczegóły pliku GIF 1x1 o rozmiarze 44 bajtów. Widać też listę domen trzecich (np. facebook, doubleclick, cloudflare insights), czyli klasyczny obraz współczesnej strony WWW: jeden serwis, wiele zewnętrznych podmiotów.

Wyjaśnijmy mechanizm „piksela śledzącego” krok po kroku.

Strona WWW zawiera element obrazka (img). Może mieć rozmiar 1x1 i być niewidoczny dla użytkownika.

Kiedy przeglądarka renderuje stronę, musi pobrać ten obrazek z serwera wskazanego w adresie URL.

W tym momencie serwer, który hostuje ten obrazek, dostaje automatycznie informacje sieciowe: adres IP użytkownika, czas żądania, często referer (czyli adres strony, na której był ten obrazek osadzony), informacje o przeglądarce (user-agent) i inne nagłówki.

Jeżeli w adresie URL obrazka jest zaszyty identyfikator (np. w parametrach), to serwer może go zapisać i powiązać z dalszymi zdarzeniami.

Dlaczego prowadzący mówi o 44 bajtach i „44 razy 8 możliwości”? To jest próba pokazania, że nawet w małej strukturze można kodować informację. W praktyce dzisiaj kodowanie odbywa się zwykle nie w samym pliku GIF, tylko w adresie URL i w tym, do jakiego serwera idzie żądanie. Ale przekaz jest jasny: mikroskopijny element strony może uruchomić transfer danych o użytkowniku.

Prowadzący mówi, że gdyby użyć dwóch pikseli, to można zwiększyć możliwości i np. umieścić piksele w różnych miejscach strony, żeby wiedzieć, które części strony użytkownik odwiedza i jak często. To jest opis koncepcji tzw. beaconów i eventów analitycznych: śledzenie nie tylko wejścia na stronę, ale konkretnych interakcji (scroll, klik, widoczność sekcji).

Istotny moment wykładu: prowadzący podaje źródło tego piksela. Mówi, że wziął go z Niebezpiecznika, czyli serwisu, który sam publikuje ostrzeżenia o cyberbezpieczeństwie. Opowiada, że sprawdził, „czy Niebezpiecznik jest aż taki czysty”, i znalazł GIF, a serwis nie uwzględnił tego w ostrzeżeniach. Sens tej anegdoty jest mocny: telemetria i tracking są tak powszechne, że występują nawet tam, gdzie użytkownik spodziewałby się większej „czystości”.

Z perspektywy bezpieczeństwa i prywatności to prowadzi do wniosku praktycznego: nie oceniaj serwisu tylko po deklaracjach. Sprawdzaj, co rzeczywiście ładuje, do jakich domen się łączy, jakie skrypty uruchamia.

BIG DATA JAKO NARZĘDZIE DO ODTWARZANIA DZIAŁAŃ FIRM: PRACOWNIK TEŻ ZOSTAWIA ŚLADY

Prowadzący przechodzi do wątku, który łączy dane, telemetrię i bezpieczeństwo organizacji.

Mówi: pracownicy firm są też osobami prywatnymi. Jeśli dostają problem do rozwiązania, szukają informacji w różnych miejscach. W efekcie to, czym zajmuje się firma, może być „odtworzone” na podstawie danych o zachowaniach pracowników w sieci.

To jest kluczowa myśl w obszarze tzw. wycieku informacji przez metadane, czasem nazywana OSINT (white intelligence). W uproszczeniu: nie trzeba włamywać się do serwera, żeby coś wywnioskować. Czasem wystarczy zebrać dane o tym, jakie strony odwiedzają pracownicy, jakie narzędzia pobierają, jakie technologie wyszukują, o jakich błędach czytają.

Prowadzący porównuje to do klasycznego szpiegostwa: kiedyś trzeba było wysłać osobę, która „pociągnie za język”. Teraz jest taniej: kupujesz lub zbierasz zbiory danych i analizujesz.

Tu bardzo ważne doprecyzowanie, żeby to było zrozumiałe i odpowiedzialne:

To, o czym mówi prowadzący, opisuje możliwość, nie zachętę. W praktyce takie działania wchodzą w obszar prawa, etyki, ochrony danych i tajemnicy przedsiębiorstwa. Na poziomie wykładu ma to budować świadomość, że ślady cyfrowe pracowników są elementem powierzchni ataku organizacji. I że bezpieczeństwo to nie tylko firewalle, ale też kultura pracy, narzędzia, polityka przeglądania, segmentacja sieci, zasady używania urządzeń prywatnych.

TRACKERY NA SERWISACH PUBLICZNYCH: GDY PAŃSTWO ŚLEDZI OBYWATELA PRZEZ NARZĘDZIA KOMERCYJNE

Prowadzący mówi o „rozdźwięku logicznym”: serwisy publiczne finansowane z pieniędzy publicznych wykonują telemetrię na użytkownikach w zakresie tego, co ich interesuje w serwisach. I przywołuje raport z 2019 roku, który analizował trackery w serwisach publicznych w Europie.

[WSTAW ZDJĘCIE: 17]

Siedemnasty slajd pokazuje długą listę firm śledzących, z podpisem „All verifiable companies that track users across both government and health service websites”. To znaczy: firmy, które da się zweryfikować jako trackujące użytkowników zarówno na stronach rządowych, jak i zdrowotnych. Jest tam wiele nazw kojarzonych z reklamą i analityką.

Co to oznacza w praktyce?

Jeżeli serwis publiczny (np. urząd, zdrowie) ładuje skrypty lub zasoby z domen trzecich, to te domeny trzecie dostają informację, że użytkownik odwiedził dany serwis. Czasem dostają też kontekst (np. adres podstrony, parametry URL), a czasem dodatkowe identyfikatory (cookies, fingerprint).

To jest szczególnie wrażliwe, gdy mówimy o serwisach zdrowotnych albo tematach wstydliwych lub wrażliwych. Prowadzący mówi wprost, że w raporcie ujęto treści typu HIV, ciąża, problemy psychiczne, alkoholizm, rak.

[WSTAW ZDJĘCIE: 18]

Osiemnasty slajd pokazuje tabelę z przykładami zapytań lub tematów na stronach różnych krajów (UK, Ireland, Spain, France, Italy, Germany) w kategoriach HIV, Pregnancy, Mental illness, Alcoholism, Cancer. To jest ilustracja, że użytkownicy wchodzą na strony publiczne po informacje, które są bardzo osobiste. Jeżeli w tle działają trackery, te informacje mogą „wyciekać” jako metadane, bo profilowanie może wnioskować o stanie zdrowia lub sytuacji życiowej.

Prowadzący zwraca uwagę, że w raporcie Polska była słabo ujęta (znaleziono tylko dwa serwisy), co jego zdaniem nie jest prawdą, bo jest ich więcej. Pada sugestia, że to może być temat pracy dyplomowej: zrobić taki raport dla Polski i upublicznić, pokazując, że publiczne pieniądze idą na tracking.

Tu warto dodać podstawową ramę prawną i etyczną, żeby całość była zrozumiała:

W Unii Europejskiej istnieją zasady ochrony danych osobowych, a dane o zdrowiu są szczególną kategorią danych wrażliwych. Nawet jeśli serwis nie zbiera imienia i nazwiska, to identyfikatory i zachowania mogą prowadzić do profilowania, które w praktyce narusza prywatność. Dlatego w praktyce serwisy publiczne powinny bardzo ostrożnie dobierać narzędzia analityczne, najlepiej stosować rozwiązania hostowane we własnej infrastrukturze, minimalizować dane i ograniczać zewnętrzne trackery.

Prowadzący podnosi też wątek gospodarczy: „złoże złota XXI wieku”, czyli dane o użytkownikach, i spór z Big Techami o to, kto na tych danych zarabia.

INŻYNIERIA SPOŁECZNA I SOCJOTECHNIKA: ATAK NA CZŁOWIEKA ZAMIAST NA SYSTEM

Po wątku o danych prowadzący przechodzi do inżynierii społecznej. Dla porządku:

Inżynieria społeczna to zestaw technik wpływu i manipulacji, które mają skłonić człowieka do wykonania działania korzystnego dla atakującego: podania danych, kliknięcia linku, przelania pieniędzy, uruchomienia pliku, udzielenia dostępu.

Socjotechnika to w praktyce bardzo bliskie pojęcie, często używane zamiennie, choć czasem socjotechnika bywa rozumiana jako szersze sterowanie zachowaniami społecznymi. Na wykładzie chodzi o manipulację jednostką.

Prowadzący mówi, że socjotechnika „była”, tylko zmieniły się kanały. Kiedyś listy papierowe, potem e-maile, teraz telefon, a zaraz będzie wideo z deepfake w czasie rzeczywistym (podszywanie się pod członka rodziny). Wspomina też o reklamach, które pokazują, jak łatwo modyfikować obraz i głos.

Następnie daje konkretny przykład: pismo z kancelarii, które ma wywołać presję i skłonić do zapłaty.

[WSTAW ZDJĘCIE: 19]

Dziewiętnasty slajd pokazuje pismo „Lex Superior” z nagłówkiem „Przedsądowe wezwanie do zapłaty” oraz wyróżnionymi elementami: termin 7 dni i kwota. Prowadzący zwraca uwagę na nazwę: „Kancelaria Prawa Własności Intelektualnej”. Mówi, że to „dźwiękonaśladowcza struktura”, czyli nazwa, która ma brzmieć poważnie i urzędowo, żeby uwiarygodnić działanie, ale formalnie to może być zwykła spółka jak każda inna. Sedno: atak bazuje na autorytecie i strachu.

Prowadzący wchodzi w szczegóły: sprawa dotyczy BitTorrent.

Żeby było zrozumiałe: BitTorrent to protokół P2P (peer-to-peer), gdzie pobieranie pliku zwykle odbywa się przez jednoczesne pobieranie i udostępnianie kawałków pliku innym. To powoduje problem prawny: nawet jeśli ktoś „chciał tylko pobrać”, to system może równolegle udostępniać. A „udostępnianie” chronionych treści jest podstawą do roszczeń.

Prowadzący mówi: jednokierunkowo jak ściągamy, to nic nam nie grozi, ale BitTorrent działa dwukierunkowo i udostępnianie może być karane. To tłumaczy, dlaczego takie pisma często straszą „rozpowszechnianiem”.

[WSTAW ZDJĘCIE: 20]

Dwudziesty slajd pokazuje dalszą część pisma, w tym sygnaturę akt i odniesienie do dochodzenia policji w Olsztynie. Prowadzący mówi, że sprawdził i sygnatura faktycznie funkcjonuje, a policja prowadziła dochodzenie w zakresie tego, do jakich punktów dostępowych plik był dostarczany.

Następnie pada najważniejsza teza tej anegdoty: po co firma zgłosiła to na policję? Według prowadzącego, dlatego że policja musiała podjąć działania w istniejącym systemie prawnym, a w toku dokumentacji dane adresatów są gromadzone. Firma zyskała „gotowego klienta” do zbierania danych, a potem mogła wysyłać pisma do osób ustalonych przez postępowanie.

To jest pokazanie mechanizmu „wykorzystania procedury” jako narzędzia pozyskiwania danych i nacisku. Niezależnie od oceny konkretnej sprawy, sens dydaktyczny jest taki: atak może żerować na autorytecie instytucji i na automatyzmie procedur.

PODATNOŚĆ NIE TYLKO W TECHNOLOGII: TECHNOLOGIA, PROCEDURA, UŻYTKOWNIK

Prowadzący formułuje ważną definicję operacyjną: podatność nie jest domeną technologii. Podatność może ujawnić się w technologii, w procedurze (prawo jako procedura) i w użytkowniku. Stąd bezpieczeństwo musi być traktowane szeroko.

To jest kluczowe dla całej reszty wykładu. Bezpieczeństwo jako „system” obejmuje:

Sprzęt, oprogramowanie, sieć (warstwa techniczna).

Procesy organizacyjne, regulaminy, procedury, prawo (warstwa formalna).

Zachowania ludzi, kompetencje, emocje, presja czasu (warstwa ludzka).

Prowadzący mówi też o granicach: jeśli ktoś potraktuje politykę bezpieczeństwa wycinkowo, atakujący będzie szukał podatności „na granicy”, bo na granicy zawsze są podatności. To jest bardzo praktyczna uwaga: wiele incydentów nie wynika z tego, że kryptografia jest słaba, tylko z tego, że w przejściu między systemami lub działami coś jest pominięte. Na przykład: dobry system logowania, ale słaby proces resetu hasła. Albo dobre zabezpieczenia serwera, ale pracownik ma przyklejone hasło na monitorze.

„NIE JESTEŚMY ODPORNI”: PRZYKŁAD Z ULICY I MECHANIZM PRESJI

Prowadzący mówi wprost: socjotechnika jest czymś, na co nie jesteśmy odporni. Ani on, ani studenci. Możemy tylko „podnieść poprzeczkę”, czyli podnieść poziom trudności dla atakującego, zwiększyć swoją czujność, ustandaryzować weryfikację.

Następnie pojawia się przykład wideo: eksperyment, gdzie dziennikarz pyta przechodniów o PESEL. Na początku ludzie odmawiają, ale gdy pytanie jest sformułowane inaczej („czy jest pani w stanie tak na szybko podać swój PESEL z pamięci?”) i pojawia się presja czasu i rywalizacji, ktoś zaczyna podawać liczby.

Prowadzący wyciąga z tego wniosek: presja czasu i wytrącenie z równowagi obniżają percepcję. Po fakcie człowiek się dziwi, co zrobił.

W tym miejscu prowadzący mówi, że nie będzie wchodził głęboko w psychologię, ale zebrał reguły, które można „dla zabawy” wychwytywać w komunikatach.

FUNDAMENTALNE REGUŁY SOCJOTECHNICZNE: JAK DZIAŁAJĄ I JAK JE ROZPOZNAWAĆ

[WSTAW ZDJĘCIE: 21]

Dwudziesty pierwszy slajd wypisuje siedem reguł. Prowadzący omawia je po kolei i dodaje przykłady. Poniżej rozwijam każdą regułę, tak żeby była zrozumiała i żebyś umiał ją zobaczyć w praktyce.

1. Reguła wzajemności.

Treść: jeśli ktoś daje nam coś (pomoc, wsparcie, prezent), czujemy silną potrzebę odwdzięczenia się.

Jak to działa w ataku: atakujący może najpierw „pomóc”, dać „bonus”, zaoferować „darmową konsultację”, a potem poprosić o coś większego: o dane, o kliknięcie, o przelew. W marketingu to jest np. darmowa próbka. Prowadzący daje przykład poczęstunku w markecie i mówi półżartem o „wycofaniu ręki”, bo zaczyna rosnąć dopamina. W sensie praktycznym: to nie magia, tylko psychologia. Dostajesz coś, więc czujesz się zobowiązany.

Jak się bronić: rozdzielić uprzejmość od decyzji. Można przyjąć informację, ale nie robić automatycznie kroku „w rewanżu”. Dawać sobie czas.

2. Reguła konsekwencji.

Treść: jeśli się w coś zaangażujemy, dążymy do realizacji celu, nawet gdy pojawiają się sygnały ostrzegawcze. Chcemy być spójni z własnymi decyzjami.

Prowadzący mówi o „impulsie aktywującym” i o tym, że reguła jest niebezpieczna, bo łączy się z głębokim profilowaniem. To znaczy: jeśli system wie, co Cię motywuje i co jest Twoim „celem” (np. chęć oszczędności, awans, troska o rodzinę), to może budować dłuższy scenariusz manipulacji, w którym wchodzisz krok po kroku. W pewnym momencie jesteś w „transie”, czyli działasz automatycznie, bo chcesz doprowadzić sprawę do końca (np. odzyskać konto, odblokować bank, odebrać paczkę).

Jak się bronić: zatrzymać się i zrobić kontrolę logiczną. Zadać pytanie: „czy to, co robię, miałoby sens, gdybym zaczynał od zera?” Często pomaga przerwanie procesu i weryfikacja innym kanałem.

3. Reguła dowodu społecznego.

Treść: łatwiej nas przekonać, jeśli widzimy, że „inni tak robią”. To mechanizm stadny.

Prowadzący daje ewolucyjny przykład sawanny: kto za długo myślał, nie uciekał z grupą i ginął, nie przekazywał DNA. To obrazowe wytłumaczenie, że mamy wbudowany mechanizm naśladowania grupy, bo kiedyś to zwiększało szanse przetrwania.

Jak to działa dziś: „wszyscy to kupują”, „tysiące osób już skorzystało”, „98% klientów poleca”, „ranking nr 1”, sondaże, komentarze, „trendy”. W polityce to mogą być sondaże, w marketingu opinie i gwiazdki, w oszustwach fałszywe recenzje.

Jak się bronić: pytać o źródło i wiarygodność „dowodu”. Zwracać uwagę, czy opinie nie wyglądają sztucznie. I pamiętać, że popularność nie oznacza prawdy.

4. Reguła sympatii.

Treść: jeśli kogoś lubimy, łatwiej ulegamy prośbom.

Prowadzący wskazuje na aktorów w reklamach. W ataku socjotechnicznym może to być „miły konsultant”, „pomocna osoba z HR”, „kolega z pracy” na komunikatorze. Sympatia może wynikać z podobieństwa (mamy podobne zainteresowania), komplementów albo wspólnego wroga.

Jak się bronić: oddzielić emocje od decyzji. Sympatyczny ton nie jest dowodem uprawnień.

5. Reguła autorytetu.

Treść: trudno sprzeciwiać się komuś, kto wydaje się wyżej postawiony, mądrzejszy, bardziej doświadczony.

Prowadzący mówi o „gadających głowach” i daje prostą metodę przełamania reguły: zadawać pytania. Pytania zmuszają autorytet do uzasadnienia, a Ciebie przełączają z trybu posłuszeństwa w tryb analizy.

Jak się bronić: weryfikować uprawnienia. Nie ufać numerowi telefonu z SMS, tylko oddzwonić na oficjalny numer. Nie ufać mailowi „z banku”, tylko wejść na stronę banku wpisując adres ręcznie.

6. Reguła niedostępności.

Treść: to, co jest trudno dostępne, wydaje się bardziej wartościowe.

To jest mechanizm typu: „ostatnia sztuka”, „zostało 5 minut”, „limitowana oferta”. W oszustwach działa tak samo: „jeśli nie zrobisz tego teraz, stracisz dostęp, konto zostanie zablokowane”.

Jak się bronić: zatrzymać się. Prawdziwe instytucje rzadko wymagają działań w 5 minut, a jeśli już, to istnieją formalne procedury i kanały.

7. Reguła wartości.

Na slajdzie jest jako osobna reguła, a prowadzący mówi, że często działa razem z niedostępnością: rzeczy wartościowe zdobywamy chętniej i częściej.

Jak to działa w praktyce: atakujący obiecuje wartość (nagroda, zwrot podatku, zysk, bonus), a potem stawia warunek. Albo buduje narrację, że to wyjątkowa okazja.

Jak się bronić: każdą obietnicę „łatwej wartości” traktować jako czerwony sygnał ostrzegawczy.

KOMUNIKACJA WERBALNA I NIEWERBALNA: CO SYSTEMY MOGĄ O NAS WYCZYTAĆ

Prowadzący przechodzi do komunikacji interpersonalnej i podkreśla, że masa informacji jest w komunikacji niewerbalnej. Mówi też, że nie tylko ludzie, ale algorytmy nauczyły się interpretować komunikację niewerbalną.

[WSTAW ZDJĘCIE: 22]

Dwudziesty drugi slajd definiuje komunikację interpersonalną i dzieli ją na werbalną (opartą na słowie) i niewerbalną (przekaz bezsłowny: mimika, gesty, kontakt wzrokowy, ruchy ciała).

Sens w kontekście wykładu jest taki: nawet jeśli „werbalnie” próbujesz się zamaskować (np. nie mówisz czego chcesz, nie wpisujesz wprost), to w sygnałach niewerbalnych mogą wychodzić cechy, które system jest w stanie wyłapać. Prowadzący podaje przykłady: głos, gesty, wygląd, otoczenie, chwilowe zachowanie.

Wprowadza też bardzo współczesny element: kamerki są skierowane na użytkownika, więc feedback reakcji na treść daje możliwość interpretacji, jak reagujesz emocjonalnie. To jest ważne, bo algorytmy rekomendacji i reklamy mogą optymalizować treści pod kątem wywoływania określonych emocji, nie tylko pod kątem „prawdy” czy „jakości”.

[WSTAW ZDJĘCIE: 23]

Dwudziesty trzeci slajd to kolaż: telefon, strona sklepu z otwartymi narzędziami deweloperskimi, rozpoznawanie twarzy, oraz obraz sugerujący analizę/emocje/hacking. To jest wizualne wzmocnienie tezy, że systemy potrafią zbierać i analizować sygnały z urządzeń: kamera, mikrofon, zachowanie w aplikacji.

Prowadzący podaje też anegdotę o AI w telefonie: kolega rozmawiał z asystentem w trakcie jazdy, zaczął go wyzywać „żeby sprawdzić odporność na stres”, i AI połączyło go z pomocą w USA dla osób zachowujących się agresywnie. Potem padają inne anegdoty o Gemini i Copilocie. Sens dydaktyczny jest taki: algorytmy reagują nie tylko na treść słów, ale też na kontekst emocjonalny i mogą uruchamiać określone procedury.

W kontekście bezpieczeństwa organizacji prowadzący wyciąga z tego wniosek: pracownicy są profilowani bardzo dokładnie, więc przyszły atak może być nie na system, tylko na osobę. I może polegać na doprowadzeniu osoby do określonego stanu emocjonalnego, który zwiększy prawdopodobieństwo błędu.

To jest ważne, bo łączy dwa światy: big data (profilowanie) i socjotechnikę (atak na człowieka). Wykład pokazuje, że to się spina w jedną całość.

CZŁOWIEK JAKO ELEMENT RYZYKA: DZIAŁANIA CELOWE I NIECELOWE

Prowadzący mówi: czynnik ludzki występuje w dwóch obszarach: działań celowych i niecelowych. To oznacza:

Działania celowe: ktoś świadomie łamie zasady, bo ma interes (zemsta, pieniądze, ideologia) albo jest zwerbowany.

Działania niecelowe: ktoś popełnia błąd, bo nie wie, bo się spieszy, bo jest przemęczony, bo ma presję, bo nie rozumie konsekwencji.

Prowadzący proponuje podejście inżynierskie: jeśli w procesie da się usunąć czynnik ludzki z krytycznego elementu bezpieczeństwa, to należy to zrobić. To jest klasyczna zasada automatyzacji i kontroli: nie polegaj na tym, że człowiek zawsze pamięta i zawsze zrobi dobrze. Projektuj tak, żeby system minimalizował możliwość błędu.

Mówi też o HR i o tym, że certyfikaty nie zawsze mówią o przydatności bezpieczeństwowej. Podaje przykład cechy typu zazdrość jako potencjalna podatność człowieka. To pokazuje, że bezpieczeństwo organizacji to też psychologia i dobór ról.

[WSTAW ZDJĘCIE: 25]

Dwudziesty piąty slajd to humorystyczna lista typów osób opisana przez firmę Mediarecovery. Są tam np. „Aktualizator”, „Antysystemowy anarchista”, „Cichociemny guerrilla”, „Kompressor”, „Maniakalny powielacz”, „No-life”, „Operator szalonej matrycy”, „Pedant”, „Wesołek”. Tekst sugeruje, że to charakterystyki związane z nawykami kopiowania oprogramowania i mediów.

Po co to na wykładzie o bezpieczeństwie? To jest próba pokazania, że ludzie mają różne motywacje i nawyki, które mogą wpływać na ryzyko. Nawet jeśli to ujęte żartem, idea jest poważna: człowiek wnosi do systemu swoje przyzwyczajenia, skłonności do łamania zasad, ciekawość, skłonność do ryzyka albo do pedantycznego obchodzenia ograniczeń.

Wykład idzie dalej w przykłady „czynnika ludzkiego” jako źródła incydentów.

PRZYKŁAD: POMYŁKA Z WYSYŁKĄ MAILA I KTO JEST WINNY

Prowadzący opowiada przykład z Idea Banku (który już nie istnieje). Pracownik „Pan Krzysztof” wysłał maila do klientów tak, że wszyscy dostali wszystkie adresy e-mail, bo użył nieodpowiedniego pola (w praktyce chodzi o różnicę między polami typu „Do” i „UDW/BCC”). Prowadzący analizuje możliwe przyczyny: nowy pracownik, brak szkolenia, szkolenie ale brak uwagi, pracownik długoletni przyzwyczajony do wysyłek grupowych wewnątrz firmy.

Pada pytanie: kogo to wina? Odpowiedzi: czynnik ludzki, poczta, informatycy. Prowadzący podsumowuje: informatycy powinni na serwerze pocztowym ograniczyć możliwość takiej wysyłki lub wymusić bezpieczne pole. To jest bardzo ważna lekcja projektowa: jeżeli błąd jest łatwy do popełnienia i ma duże konsekwencje, to system powinien go utrudniać lub blokować.

To wpisuje się w wcześniejszą tezę: usuwać człowieka z krytycznego punktu, albo przynajmniej projektować kontrolę, która redukuje skutki błędu.

PHISHING I ZMIANY W BANKOWOŚCI: BZ WBK, DWUSKŁADNIKOWOŚĆ, USTAWIENIA, KTÓRE ZMIENIAJĄ RYZYKO

Prowadzący „skleja” dwa przypadki: wyciek maili i phishing.

[WSTAW ZDJĘCIE: 26]

Dwudziesty szósty slajd pokazuje przykład maila phishingowego podszywającego się pod bank BZ WBK (dziś Santander). Jest tam tekst o zablokowaniu konta i prośba o weryfikację, z linkiem do fałszywej strony. Prowadzący mówi, że odbiera pocztę w trybie TXT, więc nie ładuje obrazków i pikseli śledzących, i od razu widzi, co jest pod banerem (czyli prawdziwy link).

Ważne doprecyzowanie: maile phishingowe często wyglądają jak oficjalne, bo strony banków są publiczne i da się je skopiować. Różnica jest w adresie domeny i w ścieżce logowania.

Prowadzący opisuje, że fałszywa strona miała trzy kroki, a na końcu chcieli dane karty. Wspomina, że w 2016 roku nie było powszechnego potwierdzania płatności dwuskładnikowo, więc przy kodzie CVV mogło to przechodzić (to jest opis realiów z tamtego czasu).

Następnie wraca do wątku dwuskładnikowej autoryzacji (2FA). Mówi, że BZ WBK był jednym z niewielu banków, który miał już 2FA, więc sam login i hasło nie wystarczały. I pyta: to po co ten atak? Odpowiedź jest w drugim slajdzie oświadczenia.

[WSTAW ZDJĘCIE: 27]

Dwudziesty siódmy slajd pokazuje oświadczenie banku o zmianie sposobu autoryzacji płatności Przelew24. Prowadzący opisuje, że klienci zauważali zmianę ustawień (wyłączenie potwierdzeń) i zgłaszali to. Odpowiedź banku była taka, że zmiana autoryzacji nastąpiła wcześniej i nie jest wymagane potwierdzenie SMS lub tokenem do określonej kwoty dziennej (na slajdzie pojawia się 10 000 zł jako limit).

Prowadzący interpretuje to jako podatność wynikającą z błędu w oprogramowaniu i decyzji projektowej. Opisuje scenariusz: w trakcie zmiany oprogramowania ktoś źle policzył pola w rekordzie ustawień, zabrakło miejsca, więc ustawiono wszystkim wartość domyślną. I tu klucz: ustawiono na „nie”, czyli bezpieczniej dla użytkownika? Prowadzący uważa, że w kontekście bezpieczeństwa powinno się ustawić na maksimum zabezpieczeń (czyli „tak” dla potwierdzeń), a nie zdejmować zabezpieczenia. To jest przykład, że „dobre intencje” (żeby klient nie zauważył problemu) mogą zwiększyć ryzyko.

Wniosek: bezpieczeństwo wymaga staranności i wyobraźni. Jedna drobna decyzja w implementacji może stworzyć podatność.

MBANK I TRACKER W CZĘŚCI ZALOGOWANEJ: DLACZEGO TO JEST NIEAKCEPTOWALNE

Prowadzący podaje kolejny przykład: mBank i tracker „get.2u.pl” (a w slajdach pojawia się Gemius). Mówi: w treści po części zalogowanej był tracker, co jest niedopuszczalne, bo nic spoza serwera bankowego nie powinno trafić do części zalogowanej.

Dlaczego? Bo część zalogowana zawiera informacje wrażliwe: saldo, historia transakcji, dane osobowe. Nawet jeśli tracker nie dostaje całej treści, dostaje metadane, które mogą być użyte do profilowania.

[WSTAW ZDJĘCIE: 28]

Dwudziesty ósmy slajd pokazuje żądanie HTTP do domeny analitycznej (gmpl.hit.gemius.pl) z parametrami sugerującymi, że mierzone są kliknięcia w elementy bankowości (np. historia operacji) i kontekst. To jest przykład „telemetrii” w miejscu, gdzie użytkownik oczekuje maksymalnej izolacji.

[WSTAW ZDJĘCIE: 29]

Dwudziesty dziewiąty slajd pokazuje odpowiedź mBanku. Bank twierdzi, że dane były anonimowe i nie da się ich powiązać z klientem, że to był błąd skryptu, testowany przez audytora, a dane na serwerach Gemius pozostają własnością banku i nie były przekazywane innym podmiotom, służyły tylko do mierzenia ruchu. Jest też przeprosiny.

Po prawej stronie slajdu pojawia się kluczowa uwaga: jeśli inna domena (np. sklep internetowy) korzysta z usług tego samego podmiotu analitycznego, to przez mechanizmy cookies może powiązać informacje z banku z informacjami o profilu w sklepie. W skrajnym scenariuszu sklep mógłby wnioskować o tym, jakie saldo ma klient odwiedzający sklep.

To pokazuje, że „anonimowość” w systemach analitycznych jest często złudna, bo identyfikatory mogą łączyć zdarzenia między serwisami. A w bankowości każdy taki most jest ryzykiem.

W tym miejscu na wykładzie pojawia się też pytanie studenta o skuteczność blokerów trackerów i VPN.

BLKOWANIE TRACKERÓW I VPN: DLACZEGO TO DZIAŁA POŁOWICZNIE I CO MA Z TYM WSPÓLNEGO DNS

Prowadzący odpowiada: blokowanie trackerów może uniemożliwić wczytanie serwisu, bo serwisy streamingowe opanowały do perfekcji wymuszanie wyłączenia adblocków. To jest ważne zjawisko: techniczny spór między użytkownikiem a serwisem. Użytkownik chce mniej śledzenia i reklam, serwis chce monetyzacji i danych.

O VPN prowadzący mówi, że przy włączonym VPN wiele serwisów nie loguje, a Netflix po chwili mówi, że nie jesteś w swojej sieci domowej. Wyjaśnia, że zakończenia VPN są znane i serwisy mają listy adresów IP kojarzonych z VPN.

Dodaje też, że serwisy rządowe (gov) nie wpuszczają przez VPN, jeśli dobrze działa VPN, bo nie potrafią zidentyfikować adresu końcowego. Mówi o białej stronie jako efekcie.

Pojawia się też techniczny szczegół: czasem VPN zaczyna przeciekać przez DNS, bo system operacyjny (wspomina Windows) puszcza DNS „bokiem”. To jest klasyczny problem tzw. DNS leak: ruch DNS idzie poza tunel VPN, co ujawnia, jakie domeny odwiedzasz, nawet jeśli reszta ruchu jest tunelowana.

Z punktu widzenia wykładu to domyka wcześniejszy temat DNS: nawet jeśli ukrywasz IP przez VPN, DNS może zdradzić Twoje działania. Dlatego testowanie VPN i ustawień DNS jest częścią higieny prywatności.

PRZYKŁAD KNF: GDY OFICJALNY SERWIS STAJĘ SIĘ NOŚNIKIEM ATAKU

Prowadzący opowiada o KNF (Komisja Nadzoru Finansowego) i o tym, że kiedyś serwis nie miał szyfrowania (HTTP bez HTTPS). Mówi o ataku, w którym pliki pobierane z serwera KNF mogły być przekierowywane przez serwery w Chinach, tam infekowane i dostarczane pracownikowi banku. To pokazuje, że ryzyko nie jest tylko w „podejrzanych stronach”. Ryzyko może być w oficjalnych źródłach, jeśli ich infrastruktura jest słaba.

[WSTAW ZDJĘCIE: 30]

Trzydziesty slajd pokazuje konkrety techniczne: plik z domeny knf.gov.pl, zainfekowany kod (iframe), hashe plików użytych w infekcji i adresy IP. Z punktu widzenia notatki ważniejsze od samych hashy jest przesłanie: atak może być „po drodze” w łańcuchu dostarczania. Pracownik banku myśli: pobieram wytyczne z nadzoru finansowego, to musi być bezpieczne. A jednak nie musi.

To jest przykład tzw. ataku na łańcuch dostaw (supply chain) albo kompromitacji zaufanego źródła. Wniosek organizacyjny: nie wystarczy ufać domenie. Trzeba weryfikować integralność plików, wymuszać szyfrowanie, monitorować połączenia, stosować sandboxing i procedury aktualizacji.

SŁABE PUNKTY SYSTEMU OBIEGU INFORMACJI: GDZIE MOGĄ POWSTAĆ PRZESŁUCHY, PODSŁUCHY I BŁĘDY

[WSTAW ZDJĘCIE: 31]

Trzydziesty pierwszy slajd pokazuje diagram „słabych punktów systemu obiegu informacji”. Widzisz procesor, linie komunikacyjne, centrum przetwarzające, terminale, oraz różne osoby i role: operator, konserwator, programista systemowy, użytkownik, dostęp (np. doręczenie podsłuchowych urządzeń). Są też zjawiska fizyczne typu „emisja ujawniająca”, „podsłuch”, „przesłuchy”.

W prostych słowach: informacja „płynie” przez system, a na każdym etapie są potencjalne punkty wycieku lub modyfikacji.

Emisja ujawniająca to np. sytuacja, gdy urządzenie emituje sygnały (elektromagnetyczne, akustyczne), które da się przechwycić. To już jest tematyka bliska tzw. TEMPEST, ale na wykładzie chodzi o ogólną intuicję: nawet jeśli system jest logicznie zabezpieczony, fizycznie może „zdradzać” informacje.

Podsłuch i przesłuchy to przechwytywanie sygnału w linii lub zakłócenia, które ujawniają treść.

Role ludzkie są opisane jako źródła ryzyka: operator może ujawnić zabezpieczenia, konserwator może wyłączyć urządzenia ochronne, programista może zostawić backdoory, użytkownik może wprowadzić błędy lub być podatny na socjotechnikę.

To jest konkretna ilustracja tego, co prowadzący mówił wcześniej: podatność jest na granicy procesu i ról. Bezpieczeństwo wymaga spojrzenia end-to-end: od sprzętu, przez sieć, po ludzi i procedury.

ZARZĄDZANIE RYZYKIEM I NORMY: ISO 27001 I ZWIĄZKI: ZAGROŻENIE, PODATNOŚĆ, INFORMACJA, WARTOŚĆ

Prowadzący przywołuje normę PN-ISO/IEC 27001 i mówi o diagramie zależności w obrębie ryzyka i informacji. Podkreśla, że aktywem jest informacja (dana). Aktyw to coś, co ma wartość i co trzeba chronić.

Ważny element: wartość informacji nie jest tylko wartością dla firmy. Może być wartością rynkową. Jeśli firma nie docenia wartości rynkowej swoich danych, może chronić je słabiej niż trzeba, a atakujący wybierze ją jako najsłabsze ogniwo.

Prowadzący mówi też o ekonomii ataku: jeśli koszt wykorzystania podatności jest wyższy niż wartość danych, atakujący wybierze inny cel. Wyjątek: atak celowy na konkretny obiekt, gdzie motywacja jest inna niż opłacalność.

[WSTAW ZDJĘCIE: 32]

Trzydziesty drugi slajd „Związki w zarządzaniu ryzykiem” pokazuje zależności:

Zagrożenie wykorzystuje podatność.

Podatność zwiększa ryzyko i zagraża informacji.

Informacja posiada wartość.

Wartość zwiększa ryzyko (bo im większa wartość, tym bardziej opłaca się atak).

Wymagania zabezpieczeń określają działania.

Działanie redukuje ryzyko i zabezpiecza przed zagrożeniem.

To jest model myślenia, który warto zapamiętać, bo jest uniwersalny.

Żeby było zrozumiałe, rozpiszmy to na przykładzie:

Aktyw: baza klientów sklepu internetowego.

Wartość: dla firmy to możliwość sprzedaży i obsługi, dla rynku to dane kontaktowe, historia zakupów i profile, które można wykorzystać w reklamie lub oszustwach.

Zagrożenie: cyberprzestępca chce wykradać dane, konkurencja chce wiedzieć o strategii.

Podatność: słabe hasło administratora, brak 2FA, niezałatana luka w CMS, brak segmentacji sieci.

Ryzyko: prawdopodobieństwo i skutek wycieku danych.

Działania: wdrożenie 2FA, aktualizacje, monitoring, ograniczenie uprawnień, szyfrowanie, szkolenia.

Wymagania zabezpieczeń: wynikają z analizy ryzyka i wartości danych.

Prowadzący dorzuca jeszcze przykład incydentu z Santanderem i spekulację, że atak mógł mieć związek z próbą wpływu na cenę akcji w kontekście planowanego przejęcia. To jest pokazanie, że motywacja ataku może być szersza niż „ukraść 2 miliony złotych klientom”. Atak może być elementem gry rynkowej, PR, giełdy. W notatce traktuj to jako hipotezę z wykładu, nie jako udowodniony fakt. Sens dydaktyczny jest jednak ważny: kontekst biznesowy może zmieniać ocenę ryzyka.

KLASYFIKACJA PODATNOŚCI I INCYDENTÓW: CO MOŻE PÓJŚĆ NIE TAK

[WSTAW ZDJĘCIE: 24]

Dwudziesty czwarty slajd to tabela „PODATNOŚCI” z różnymi kategoriami zdarzeń i problemów: wirus, robak, koń trojański, dialer, klient botnetu, nieuprawnione logowanie, włamanie do aplikacji, treści obraźliwe, zniesławienie, naruszenie praw autorskich, dezinformacja, skanowanie, podsłuch, inżynieria społeczna, szpiegostwo, spam, nieuprawniony dostęp do informacji, DoS/DDoS, skasowanie danych, wykorzystanie podatności w urządzeniach i aplikacjach, naruszenie procedur, naruszenie przepisów prawnych, a także awarie sprzętu, łącza i oprogramowania, błędna konfiguracja, brak wiedzy.

To jest bardzo ważne, bo pokazuje szeroki wachlarz „źródeł problemu”. Wykład przez cały czas powtarza: nie ma sensu myśleć o bezpieczeństwie tylko jako o „hakerze”. Bezpieczeństwo obejmuje też awarie, błędy konfiguracji, brak wiedzy, naruszenia prawa, dezinformację.

W praktyce ta tabela uczy dwóch rzeczy:

Po pierwsze, incydenty mogą dotyczyć poufności (wyciek), integralności (zmiana danych), dostępności (DoS), ale też reputacji (dezinformacja, treści obraźliwe), zgodności prawnej (naruszenie przepisów), i fizycznej infrastruktury (awaria łącza).

Po drugie, metody obrony muszą być dopasowane do typu ryzyka. Nie obronisz się antywirusem przed socjotechniką, i nie obronisz się szkoleniem przed awarią zasilania, jeśli nie masz redundancji.

BEZPIECZEŃSTWO WARSTWOWE: MODEL ISO/OSI I „DEFENSE IN DEPTH”

Prowadzący kończy część merytoryczną na slajdzie o warstwach modelu ISO/OSI i zachęca do myślenia warstwowego: nie zabezpieczać tylko w warstwie aplikacji (7), ale też niżej. Mówi, że zabezpieczenie tylko na jednej warstwie powoduje, że pojedyncza podatność może wywołać incydent. Dlatego warto mieć warstwowy zakres zabezpieczenia.

Żeby to było zrozumiałe, trzeba znać podstawy modelu ISO/OSI.

To jest teoretyczny model, który dzieli komunikację sieciową na 7 warstw:

1. Fizyczna: kable, fale radiowe, sygnał.

2. Łącza danych: komunikacja w lokalnej sieci, ramki, adresy MAC.

3. Sieciowa: adresy IP, routing.

4. Transportowa: TCP/UDP, porty, niezawodność.

5. Sesji: utrzymanie sesji, kontrola dialogu.

6. Prezentacji: format danych, szyfrowanie, kompresja.

7. Aplikacji: protokoły aplikacyjne i logika (HTTP, SMTP, aplikacje).

W praktyce nie musisz pamiętać idealnej definicji każdej warstwy, żeby rozumieć ideę: bezpieczeństwo można realizować na różnych poziomach.

Przykład:

Na warstwie 7 możesz mieć logowanie, uprawnienia, walidację danych.

Na warstwie 6 możesz mieć szyfrowanie (TLS).

Na warstwie 3 możesz mieć VPN lub filtrowanie IP.

Na warstwie 2 możesz mieć segmentację sieci, VLAN.

Na warstwie 1 możesz mieć fizyczną kontrolę dostępu do serwerowni.

[WSTAW ZDJĘCIE: 33]

Trzydziesty trzeci slajd pokazuje tabelę, w której różne „usługi bezpieczeństwa” (np. uwierzytelnianie, kontrola dostępu, poufność, integralność, niezaprzeczalność) są zaznaczone, na których warstwach mogą być realizowane. To jest formalne wsparcie dla tezy prowadzącego: nie ograniczaj się do jednego miejsca.

Prowadzący mówi, że najłatwiej implementować bezpieczeństwo na warstwie aplikacji, ale warto zabezpieczać też niżej. W praktyce nazywa się to „defense in depth”, czyli obrona w głąb. Jeśli jedna warstwa zawiedzie, druga nadal trzyma.

ZAKOŃCZENIE WYKŁADU: TOŻSAMOŚĆ CYFROWA NA SMARTFONIE I CO ROBISZ, GDY GO UKRADNĄ

Na końcu prowadzący przechodzi do dyskusji praktycznej: wyobraźcie sobie, że macie na smartfonie pełną tożsamość cyfrową i smartfon zostaje skradziony. Jak wygląda procedura? Co się robi?

Studenci odpowiadają: „Find My” w Apple, oznaczam jako skradziony, blokada. W Androidzie: przez konto Google i menedżer konta. Prowadzący dopytuje: przez co oznaczacie? Odpowiedź: przez przeglądarkę, na komputerze. Prowadzący zauważa problem: trzeba się zalogować, trzeba mieć hasło, a jeśli telefon jest skradziony, to może być trudne. Pada też pomysł, że można przez osobę trzecią, ale wtedy trzeba podać hasło, co jest ryzykiem.

Prowadzący sugeruje rozwiązanie: drugi czynnik autoryzacji na innym urządzeniu. „Dwa urządzenia zgubić to jest ciężko”. Rozważa też zegarek z eSIM jako potencjalny kanał awaryjny, ale pada uwaga o kosztach (abonament) i żart o kosztach tabletek na uspokojenie.

Sens dydaktyczny tej końcówki jest jasny:

Tożsamość cyfrowa skoncentrowana w jednym urządzeniu zwiększa ryzyko.

Procedury odzyskiwania dostępu muszą być projektowane tak, żeby działały nawet wtedy, gdy urządzenie zniknie.

W praktyce oznacza to: dobrze skonfigurowane MFA, zapasowe kody odzyskiwania, alternatywne kanały, świadomość jak szybko zablokować konto i kartę SIM.

To domyka cały wykład: od danych i telemetryki, przez profilowanie i reklamę, po socjotechnikę i ryzyko, a na końcu bardzo praktyczne pytanie o zabezpieczenie własnej tożsamości w świecie, gdzie dane i dostęp są równie ważne jak pieniądze.

Jeśli chcesz, mogę w kolejnym kroku dopisać jeszcze bardziej „podręcznikowe” rozwinięcia do każdego bloku (np. dokładniejsze omówienie RTB krok po kroku, cookies i ich atrybutów, typowych scenariuszy socjotechniki oraz praktycznej listy procedur bezpieczeństwa dla organizacji i dla osoby prywatnej), ale powyżej masz spójną, bardzo rozbudowaną notatkę opartą o transkrypcję i powiązaną ze slajdami.
