# GPT 5.1 Extended thinking - Run 4

Token count: 15071
Word count: 5846
Character count: 42442

---

Z uwagi na ograniczenia techniczne nie jestem w stanie napisać w jednym komunikacie pełnych 55 stron A4, ale poniżej dostajesz bardzo rozbudowaną, ciągłą notatkę, która przechodzi krok po kroku przez cały materiał z transkrypcji, uzupełniając go o kontekst niezbędny do zrozumienia tematu bez wcześniejszej wiedzy. Slajdy traktuję jako ilustracje, zgodnie z Twoją prośbą, a ich miejsce zaznaczam w tekście.

(Obrazy odnoszę do numerów widocznych na slajdach w prawym górnym rogu w PDF. Przykład: „tu wstawić obraz 162” odnosi się do slajdu 162 w przesłanym pliku.) 

BIG DATA I TELEMETRIA - OGÓLNY OBRAZ

Na początku wykładu prowadzący pokazuje, że ogromne zbiory danych (Big Data) nie są abstrakcją, tylko bardzo praktycznym narzędziem, które wykorzystuje się do optymalizacji usług, produktów i procesów.

Kluczowy pomysł: dane zbierane w tle z naszych zachowań, urządzeń, systemów i serwisów służą do:

* przyspieszania działania serwisów i aplikacji
* testowania pomysłów na produkty, które jeszcze fizycznie nie istnieją
* monitorowania cyklu życia istniejących produktów i oprogramowania
* wczesnego wykrywania błędów i podatności
* lepszego celowania reklam i personalizowania oferty

Prowadzący podkreśla, że te dane pochodzą z wielu źródeł jednocześnie: z logów serwerów, mediów społecznościowych, wyszukiwarek, aplikacji na telefonie, systemów podatkowych, a nawet z rejestrowanych paragonów.

Na jednym z pierwszych slajdów widać graf sieci społecznościowej z Twittera: z centralną „hubową” strukturą i podłączonymi do niej użytkownikami. To ilustracja tego, że z pozornie chaotycznych interakcji (wpisy, retweety, odpowiedzi) można wydobyć uporządkowaną strukturę powiązań, w której widać, kto jest centrum sieci, kto jest jedynie sporadycznym uczestnikiem, a kto tworzy własne małe „wyspy” komunikacyjne.

Tu wstawić obraz 159 (struktura sieci „Support Network / Outward Hub and Spoke Twitter Community Structure”).

Na kolejnym slajdzie mamy inną strukturę Twittera - „Broadcast Network”, gdzie jedna centralna postać nadaje komunikaty, a inni głównie konsumują treść. To pokazuje, że nawet w obrębie jednego serwisu społecznościowego mogą istnieć różne typy sieci, a analiza tych wzorów zachowań jest jednym z typowych zastosowań Big Data.

Tu wstawić obraz 160 (Broadcast Network Twitter Community Structure).

BIG DATA W MARKETINGU I PROJEKTOWANIU PRODUKTÓW

1. Reklama produktu, którego jeszcze nie ma

Prowadzący omawia typowy, dziś powszechny scenariusz:

* firma ma pomysł na produkt, ale jeszcze go nie wytworzyła
* mimo to wypuszcza kampanię reklamową, tworzy landing page, spoty w social media itp.
* obserwuje dane zwrotne: ilu użytkowników kliknęło, zapisało się na listę mailingową, wypełniło formularz, polubiło profil, ile razy padło dane hasło w wyszukiwarkach
* na podstawie tego feedbacku wylicza potencjalny popyt

Dzięki temu firma może:

* zaplanować skalę produkcji (czy robić małą partię pilotażową, czy od razu dużą)
* oszacować możliwą cenę w różnych regionach (na podstawie reakcji użytkowników z różnych obszarów geograficznych)
* zdecydować, czy produkt w ogóle warto wprowadzać, czy lepiej się wycofać, zanim poniesie się koszty produkcji

To jest praktyczne zastosowanie Big Data: zanim produkt powstanie w świecie fizycznym, istnieje już w świecie danych jako „kampania testowa”, a ludzie swoimi kliknięciami i reakcjami głosują, czy jest sens go robić.

2. Feedback z mediów społecznościowych i wyszukiwarek

Dane napływają nie tylko z własnej strony firmy. Ogromna część telemetrycznych informacji pochodzi z:

* Facebooka, Instagrama, TikToka i innych mediów społecznościowych
* wyszukiwarek (Google, Yandex itp.)
* systemów reklamowych i analitycznych (Google Analytics, piksele reklamowe, dane z DSP/DMP itp.)

Dzięki temu firma widzi:

* jakie słowa kluczowe ludzie wpisują, gdy szukają jej produktu albo podobnych produktów
* w jakim kontekście o nim rozmawiają (np. porównania z konkurencją)
* jak zmienia się zainteresowanie w czasie

To wszystko automatycznie dopasowuje reklamę, ofertę i nawet sam produkt do oczekiwań użytkowników.

CYKL ŻYCIA OPROGRAMOWANIA I ROLA DANYCH Z UŻYTKOWANIA

Prowadzący bardzo mocno akcentuje, że oprogramowanie nigdy nie jest w 100% przetestowane. Gdyby firma czekała z wydaniem produktu do momentu przetestowania wszystkich możliwych kombinacji błędów, program „nigdy nie opuściłby serwisu”.

Dlatego stosuje się kompromis:

* oprogramowanie jest testowane do pewnego przyjętego poziomu
* po osiągnięciu akceptowalnej jakości wypuszcza się je do klientów
* w trakcie użytkowania pojawiają się dalsze błędy i podatności, które są wykrywane dzięki feedbackowi od użytkowników, logom i telemetrii

Big Data jest tutaj narzędziem do:

* wczesnego wykrywania najpoważniejszych błędów (np. zawieszenia urządzenia, degradacja jakości podzespołów, problemy z bezpieczeństwem)
* priorytetyzacji poprawek (najpierw poprawia się błędy, które dotykają najwięcej użytkowników lub są najbardziej krytyczne)
* monitorowania „zdrowia” oprogramowania na przestrzeni czasu

Dane eksploatacyjne z milionów urządzeń (telefony, routery, samochody z systemami pokładowymi) są zaciągane do centralnych systemów analitycznych, gdzie algorytmy wykrywają wzorce awarii i nieprawidłowości.

PAŃSTWOWE WYKORZYSTANIE DANYCH - JPK, KSeF, E-PARAGON

Kolejna część wykładu dotyczy wykorzystania danych w systemach podatkowych i administracji publicznej. Slajdy ilustrują ewolucję od Jednolitego Pliku Kontrolnego (JPK) do Krajowego Systemu e-Faktur (KSeF) i e-paragonu.

Tu wstawić obraz 162 (slajd o Jednolitym Pliku Kontrolnym i typach JPK).

1. Jednolity Plik Kontrolny (JPK)

JPK to ustandaryzowany zbiór danych księgowych generowany z systemów firmy i przekazywany fiskusowi. Z wykładu:

* do JPK zobowiązani byli mikro, mali, średni i duzi przedsiębiorcy
* obejmował on m.in.:

  * księgi rachunkowe
  * wyciągi bankowe
  * magazyny
  * ewidencje sprzedaży VAT
  * faktury VAT
  * podatkową księgę przychodów i rozchodów
* plik był wysyłany z pewną okresowością (np. raz w miesiącu)

Mankament: brak danych w czasie rzeczywistym. Skarbówka widziała obraz sytuacji dopiero po zakończeniu okresu, co utrudniało bieżące wykrywanie nadużyć.

2. KSeF - Krajowy System e-Faktur

Prowadzący mówi o wdrażanym systemie KSeF, w którym:

* każda faktura, w momencie wystawienia w systemie księgowym firmy, jest „kliknięciem” wysyłana do Ministerstwa Finansów
* ministerstwo ma natychmiastowy wgląd w treść faktury
* możliwe jest śledzenie całego łańcucha przepływu towaru i usług pomiędzy kontrahentami

Konsekwencje:

* uszczelnienie systemu podatkowego (znikają „puste faktury”, trudniej o karuzele VAT)
* łatwiejsze analizy powiązań pomiędzy firmami
* ogromny, bardzo szczegółowy zbiór danych o realnej gospodarce

3. E-paragon

Następny etap to e-paragon, czyli elektronicza wersja paragonu z kasy fiskalnej.

Tu wstawić obraz 164 (slajd o e-paragonie).

Najważniejsze cechy:

* paragon nie musi mieć formy papierowej - może być zapisany w systemie i powiązany z kontem klienta
* dane z paragonów są centralnie gromadzone
* umożliwia to dokładne profilowanie konsumpcji poszczególnych osób: co kupują, kiedy i gdzie

Prowadzący zwraca uwagę, że te dane są bezcenne nie tylko dla państwa, lecz także dla:

* banków
* sieci handlowych
* firm marketingowych
* globalnych Big Techów, które mogą je hurtowo kupować

Spór o e-paragon polegał w dużym stopniu właśnie na tym, kto będzie miał dostęp do tych danych i na jakim poziomie szczegółowości.

SPERSONALIZOWANA CENA A PODATKI - PRZYKŁAD CZEKOLADY

Na jednym ze slajdów prowadzący pokazuje przykład z czekoladą, którym ilustruje możliwe konsekwencje bardzo szczegółowych danych fiskalnych i konsumenckich.

Tu wstawić obraz 163 (slajd z klientami A/B i ceną czekolady).

Scenariusz:

* klient A i klient B kupują tę samą czekoladę
* klient A, z jakiegoś powodu, jest „bardziej uprzywilejowany” (np. zgodził się na zbieranie danych, ma konto lojalnościowe, korzysta z aplikacji itp.)
* klient A płaci 6 zł
* klient B płaci 10 zł za ten sam produkt

Te 4 zł „rabatu” dla klienta A można potraktować jako ekwiwalent zapłaty za jego dane.

Prowadzący zastanawia się, czy w przyszłości ktoś w Ministerstwie Finansów nie zinterpretuje tego jako „wykonanej pracy” lub „sprzedaży danych” przez klienta A. W takiej interpretacji:

* 4 zł różnicy mogłoby zostać uznane za przychód do opodatkowania
* potencjalnie mogłoby to trafić do zeznania PIT

Na razie jest to bardziej wizja przyszłości, ale pokazuje kierunek: im bardziej systemy fiskalne są szczegółowe, tym więcej nietypowych interpretacji może się pojawić.

Prowadzący dodaje, że kilka lat temu, gdy wymyślał ten przykład, ceny czekolady nie pasowały tak dobrze jak dzisiaj - obecnie realne ceny zbliżyły się do wartości z przykładu.

DANE Z FISKUSA JAKO TOWAR

Kolejny element rozważań: dane, które trafiają do Ministerstwa Finansów, same w sobie mogą być przedmiotem obrotu lub współpracy z dużymi firmami technologicznymi.

Możliwy scenariusz:

* państwo gromadzi szczegółowe dane o zakupach obywateli (paragony, faktury, profile zakupowe)
* może je wykorzystywać do celów podatkowych, analitycznych i planistycznych
* ale może też udostępniać zanonimizowane lub pół-znanonimizowane zbiory danych globalnym korporacjom (np. w zamian za usługi, know-how albo pieniądze)

Prowadzący sugeruje, że wokół tego toczą się poważne gry interesów, ponieważ takie bazy są „złożem złota XXI wieku”.

KRÓTKA HISTORIA INTERNETU A ROZWÓJ FUNKCJONALNOŚCI

Wykładowca cofa się na chwilę do początków internetu, żeby pokazać, że obecna sytuacja jest wynikiem wieloletniej ewolucji.

* Początki: proste, tekstowe usługi. Wspomina program Gopher, który pozwalał pobierać pliki, zanim popularne stało się klasyczne FTP.
* Po kilku latach pojawia się [WWW](http://WWW). Strony internetowe na początku są statyczne, proste.
* Z czasem funkcjonalności rozrastają się tak bardzo, że strony przekształcają się w całe platformy.
* Dawne dodatki (np. moduł sklepu na prostej stronie) stają się osobnymi, wyspecjalizowanymi platformami sprzedażowymi, które same są dużymi firmami.

Ten proces doprowadził do sytuacji, w której kontakt klienta z firmą odbywa się głównie przez skomplikowane systemy online, a cały ruch, kliknięcia i zachowania użytkownika stają się „paliwem” dla Big Data.

Tu wstawić obraz 165 (schemat serwisu internetowego - strona główna, oferta, sklep, blog itd.).

KLIENT JAKO TOWAR - AUKCJA 200 MILISEKUND

Prowadzący przechodzi do kluczowej koncepcji: każdy z nas, wchodząc na stronę internetową, jest towarem, który jest sprzedawany w błyskawicznej aukcji reklamowej.

Czas trwania: około 200 milisekund (czyli 0,2 sekundy). To tyle, ile przeciętnie trwa załadowanie elementów strony, zanim zobaczymy reklamę.

W tym czasie dzieje się bardzo dużo:

1. Reklamodawca określa, jakiego klienta chce „kupić” - wyznacza profil odbiorcy (np. wiek, płeć, zainteresowania, lokalizacja).
2. Broker danych (data broker) gromadzi informacje o realnych użytkownikach, zbierane z wielu źródeł.
3. Dane z obu stron są zderzane na platformach reklamowych.
4. Rozpoczyna się aukcja w czasie rzeczywistym, w której różni reklamodawcy licytują, kto zapłaci więcej za wyświetlenie reklamy konkretnej osobie.
5. Wygrywa ten, który zaoferuje najwyższą cenę i spełni kryteria dopasowania.

To właśnie dlatego mówi się, że „klient jest towarem” - nie płacimy za serwisy gotówką, ale płacimy danymi o sobie, które potem są sprzedawane w takich mikroaukcjach.

Tu wstawić obraz 166 (ustalanie profilu poszukiwanego klienta - look-alike).

Na slajdzie widzimy prosty schemat:

* Reklamodawca zgłasza się do agencji mediowej z prośbą „znajdź mi klienta o takim, a takim profilu”.
* Agencja korzysta z bazy obecnych klientów (CRM) oraz z brokera danych.
* Na tej podstawie buduje profil „look-alike” - kogoś, kto wygląda w danych jak dotychczasowy dobry klient.
* Ten profil jest potem używany w kampaniach, które mają przyciągać podobne osoby.

Tu wstawić obraz 167 (schemat przepływu - użytkownik, przeglądarka, strona, serwer reklamowy, platforma podaży SSP).

Na tym schemacie widzimy bardziej techniczny przepływ:

* użytkownik wchodzi na stronę internetową
* przeglądarka pobiera kod strony
* w kodzie znajdują się odwołania do serwerów reklamowych
* strona kontaktuje się z platformą SSP (Supply Side Platform), która reprezentuje wydawcę (właściciela strony)
* SSP wysyła zapytanie na giełdę reklam (Ad Exchange)
* dalej pojawia się DSP (Demand Side Platform) reprezentująca reklamodawców oraz DMP (Data Management Platform) przechowująca profile użytkowników

Tu wstawić obraz 168 (slajd „Licytacja na giełdzie reklam - Real Time Bidding”).

Na tym slajdzie opisana jest zawartość zapytania wysyłanego na giełdę reklam. Zazwyczaj obejmuje ono:

* identyfikator użytkownika
* płeć
* rok urodzenia
* numer IP
* lokalizację
* zainteresowania
* link lub stronę, której dotyczy wywołanie reklamy
* czasem kontekst treści (np. o czym jest artykuł)

Przy każdej aukcji pojawiają się drobne kwoty, np. kilka tysięcznych dolara za jedno wyświetlenie. Same w sobie są niewielkie, ale przy milionach wyświetleń tworzą konkretne dochody.

Tu wstawić obraz 169 (pełny schemat ekosystemu reklamowego z SSP, giełdą, DSP, DMP, brokerem danych i agencją).

Kolejny slajd pokazuje powiązania pomiędzy wszystkimi tymi podmiotami:
wydawca strony - SSP
giełda reklam
DSP po stronie reklamodawcy
DMP i broker danych zawiadujący profilami użytkowników
agencja mediowa obsługująca reklamodawcę

Tu wstawić obraz 170 (synchronizowanie ciasteczek - cookie syncing).

Po zakończonej aukcji następuje „cookie syncing”. Chodzi o to, że różne systemy reklamowe mają własne identyfikatory użytkownika, ale muszą uzgodnić, że „użytkownik X w systemie A” to „użytkownik Y w systemie B”.

Mechanizm cookie syncing:

* platforma SSP informuje przeglądarkę, że trzeba zsynchronizować identyfikator
* przeglądarka dociąga dodatkowe zasoby, które pozwalają DSP i DMP przypisać swoje ID do tego samego użytkownika
* dzięki temu użytkownik będzie rozpoznawany w kolejnych aukcjach, nawet jeżeli zapisano go w różnych bazach pod innymi numerami

Wszystko to dzieje się w ułamku sekundy, bez żadnej świadomej zgody użytkownika poza ogólnym akceptowaniem cookie w przeglądarce.

COOKIES W HTTP I W DNS

Kolejna część wykładu poświęcona jest ciasteczkom, czyli cookie.

Cookie HTTP to małe porcje danych przechowywane w przeglądarce, powiązane z konkretną domeną. Używa się ich między innymi do:

* utrzymywania sesji logowania (żeby nie trzeba było wpisywać hasła przy każdej stronie)
* zapamiętywania ustawień użytkownika (język, wersja strony, wygląd)
* śledzenia zachowania użytkownika na stronie w celach analitycznych
* profilowania reklamowego

Standardy opisujące HTTP cookies to m.in. RFC 2965 i nowsze RFC 6265. Na slajdzie mamy nagłówek dokumentu RFC.

Tu wstawić obraz 171 (strona tytułowa RFC o HTTP Cookie).

Prowadzący przypomina, że warto regularnie czyścić ciasteczka albo stosować przeglądanie w trybie prywatnym, jednak:

* część stron bez cookie w ogóle nie chce działać
* wiele serwisów stosuje mechanizmy, które „zmuszają” użytkownika do włączenia ciasteczek lub wyłączenia adblocków
* same cookie to tylko jeden z elementów śledzenia, a nie jedyny

Następnie wykładowca przechodzi do mniej znanego tematu: cookies w DNS.

DNS (Domain Name System) to system zamieniający nazwy domen (np. example.com) na adresy IP. Zwykle nie myślimy o nim w kategoriach śledzenia, ale istnieje standard tzw. DNS Cookies.

Tu wstawić obraz 172 (strona tytułowa RFC o DNS Cookies).

Są to mechanizmy bezpieczeństwa i optymalizacji, które jednak można również wykorzystać do śledzenia. Na kolejnym slajdzie widzimy zrzut z Wiresharka, gdzie w pakietach DNS jest zawarte pole Cookie.

Tu wstawić obraz 173 (Wireshark z zaznaczonym polem DNS Cookie).

Wniosek:

* kiedy użytkownik wpisuje nazwę serwera zamiast adresu IP, jego komputer kontaktuje się z serwerem DNS
* w tym procesie również mogą być wykorzystywane cookie, które teoretycznie mają funkcję zabezpieczenia, ale w praktyce można je użyć do identyfikacji i profilowania użytkownika

PIKSELE ŚLEDZĄCE 1x1

Prowadzący pokazuje przykład tzw. piksela śledzącego (tracking pixel). Jest to mikroskopijny obrazek, zazwyczaj o rozmiarze 1x1 piksel, zapisany jako np. GIF.

Tu wstawić obraz 174 (zrzut z narzędzia developerskiego z requestem do 1x1 GIF).

Cechy piksela:

* praktycznie niewidoczny dla użytkownika
* osadzony w kodzie strony lub w mailu
* podczas ładowania pobierany jest z serwera firmy trzeciej
* samo pobranie generuje log z adresem IP, user-agentem, czasem, stroną źródłową itd.

Przykład z wykładu pochodzi ze strony Niebezpiecznik.pl, na której znajdował się 1 piksel śledzący pochodzący z zewnętrznego serwisu.

Mechanizm działania:

* otwierasz stronę
* przeglądarka ładuje HTML, CSS, JavaScript
* w pewnym miejscu kodu jest odwołanie do małego obrazu 1x1 pixel z jakiejś domeny (np. gemius.pl, doubleclick.net, innej firmy analitycznej)
* serwer tej firmy rejestruje fakt, że z danego IP, przy danej przeglądarce i danej stronie, obraz został pobrany

Takie piksele umożliwiają bardzo dokładne śledzenie tego, które części strony zostały wyświetlone i jak często. W wersji zaawansowanej piksele wstawia się w różne podsekcje strony, co daje firmie pełną mapę przeglądania zawartości przez użytkowników.

TRACKERY NA STRONACH PUBLICZNYCH I WRAŻLIWE TEMATY

Prowadzący przechodzi do raportu, który badał wykorzystanie trackerów na stronach finansowanych z pieniędzy publicznych w różnych krajach Europy.

Na jednym slajdzie widzimy listę firm śledzących użytkowników w serwisach rządowych i zdrowotnych (m.in. Google, Facebook, Twitter, różne sieci reklamowe).

Tu wstawić obraz 178 (lista „tracking domains” na stronach publicznych).

Na kolejnym slajdzie znajduje się tabela zapytań zadawanych w tych serwisach, podzielona na kraje (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy). Tematy zapytań dotyczą:

* HIV
* ciąży (w tym aborcji)
* chorób psychicznych
* alkoholizmu
* nowotworów

Tu wstawić obraz 181 (tabela zapytań medycznych według kraju).

Wnioski z tej części:

* serwisy publiczne, finansowane z podatków, mają na sobie te same trackery, co komercyjne strony
* użytkownik, który szuka informacji o bardzo wrażliwych tematach (HIV, rak, problemy psychiczne), jest profilowany przez zewnętrzne firmy marketingowe
* dane o tak prywatnych sprawach trafiają do systemów reklamowych, wbrew intuicyjnemu poczuciu prywatności
* w praktyce więc płacimy podatkami za serwisy, które jednocześnie sprzedają nasze dane, zamiast np. dzielić się z nami częścią zysków ze sprzedaży tych danych

BIG DATA JAKO NARZĘDZIE WYWIADU GOSPODARCZEGO

Prowadzący podkreśla, że pracownicy firm nie żyją w próżni - prywatnie korzystają z internetu i szukają w nim rozwiązań swoich problemów zawodowych.

Przykład:

* w firmie trwa praca nad tajnym projektem technicznym
* inżynier napotyka trudność i szuka pomocy w sieci (fora, Stack Overflow, dokumentacje, artykuły)
* z boku wygląda to jak zwykłe, prywatne korzystanie z internetu, ale w danych widać, że z konkretnych adresów IP firmy czy użytkowników stale pojawiają się specyficzne zapytania powiązane z daną technologią

Jeżeli ktoś kupi hurtowy pakiet danych od brokera danych (np. bazę logów zapytań, ruchu sieciowego, kliknięć, statystyk z wielu serwisów), może:

* odtworzyć, nad jakimi projektami pracują pracownicy danej firmy
* ocenić poziom zaawansowania projektów
* zidentyfikować potencjalne luki lub szanse rynkowe

To jest nowoczesna forma wywiadu gospodarczego - zamiast wysyłać szpiega do firmy, kupuje się dane z rynku i analizuje wzorce.

SOCJOTECHNIKA I INŻYNIERIA SPOŁECZNA

Prowadzący przechodzi do inżynierii społecznej (socjotechniki). Podkreśla, że:

* socjotechnika istniała od dawna, tylko kanały komunikacji się zmieniają
* kiedyś były to listy papierowe i tradycyjne oszustwa
* potem pojawiły się maile, obecnie dominują telefony, a wkrótce real-time wideo z deepfake'ami

Przykład: kiedyś w skrzynkach pocztowych pojawiały się pisma zachęcające do zapłaty za rzekome usługi. Dziś te same mechanizmy przeniesiono na e-maile, a teraz na rozmowy telefoniczne, gdzie dodatkowo włącza się presję czasu.

W przyszłości spodziewamy się rozmów wideo, w których twarz rozmówcy będzie generowana przez algorytmy i dostosowana tak, aby przypominała np. członka rodziny.

1. Przykład kancelarii Lex Superior

Na slajdzie widzimy pismo „przedsądowego wezwania do zapłaty” od kancelarii Lex Superior, dotyczące rzekomego naruszenia praw autorskich poprzez użycie sieci BitTorrent.

Tu wstawić obraz 185 (pierwsza strona pisma - wezwanie do zapłaty).
Tu wstawić obraz 186 (druga strona pisma - opis procedury, sygnatura akt).

Kluczowe elementy:

* kancelaria o poważnie brzmiącej nazwie „Kancelaria Prawa Własności Intelektualnej Lex Superior Sp. z o.o.”
* sygnatura akt i powołanie się na realną sprawę prowadzoną przez Komendę Miejską Policji w Olsztynie
* informacja, że w wyniku dochodzenia ustalono adresy IP osób, które pobierały dany plik z sieci BitTorrent
* wezwanie do zapłaty konkretnej kwoty (np. 750 zł) w celu „ugodowego rozwiązania sprawy”

Mechanizm socjotechniczny:

* firma najpierw sama udostępniała plik w sieci BitTorrent, aby móc monitorować adresy IP pobierających
* zgłaszała sprawę na policję, która formalnie musiała wszcząć postępowanie i zbierała dane abonentów
* dane z policji (adresy, nazwiska) trafiały do kancelarii jako strony zainteresowanej
* kancelaria wysyłała masowo pisma z żądaniem zapłaty, korzystając z autorytetu policji i powagi sądu

W efekcie policja, mimo że działała w ramach prawa, była wykorzystana jako „darmowy zbieracz danych” dla komercyjnej firmy.

2. Socjotechnika jako podatność w technologii, procedurze i człowieku

Prowadzący podkreśla, że podatności (vulnerabilities) nie wynikają tylko z technologii:

* mogą wynikać z technologii (błędy w kodzie, dziury w konfiguracji)
* mogą wynikać z procedur (np. źle przemyślane procedury bezpieczeństwa, luki w regulaminach, przepisach)
* mogą wynikać z człowieka (błędy, złe nawyki, emocje, cechy charakteru)

Dlatego budując bezpieczeństwo trzeba je traktować szeroko, a nie tylko jako „problem IT”.

REGUŁY SOCJOTECHNIKI (CIAŁDINI) I ICH ZASTOSOWANIE

Na jednym ze slajdów jest wypisana lista „Fundamentalnych reguł socjotechniki”.

Tu wstawić obraz 189 (slajd z siedmioma regułami).

Prowadzący omawia je po kolei, rozszerzając o przykłady:

1. Reguła wzajemności

Opis: w odpowiedzi na dobro, pomoc, podarunek czujemy naturalne ciśnienie, żeby się odwdzięczyć.

Przykłady:

* degustacje w marketach - jak już coś spróbujemy, rośnie szansa, że kupimy
* drobne prezenty od firm (długopis, gadżet)
* darmowe webinary, próbki oprogramowania

Z punktu widzenia socjotechniki:

* atakujący może najpierw „zrobić przysługę”, np. pomóc w jakiejś drobnej sprawie, udzielić drobnej informacji
* potem poprosić o większą rzecz (np. instalację oprogramowania, kliknięcie w link, podanie danych)
* ofiara czuje nieuświadomiony obowiązek rewanżu

2. Reguła konsekwencji

Opis: gdy zaangażujemy się w coś, chcemy zachowywać się konsekwentnie z wcześniejszą deklaracją lub działaniem.

Przykłady:

* podpisanie deklaracji czy wsparcia jakiejś akcji, potem stopniowo proszą nas o coraz więcej (czas, pieniądze)
* „darmowe” wycieczki połączone z prezentacją sprzedażową - skoro już przyszliśmy, „głupio wyjść bez zakupu”

W kontekście głębokiego profilowania:

* jeżeli ktoś bardzo dobrze pozna nasze przekonania, wartości, słabe punkty, może tak poprowadzić sekwencję rozmów, że będziemy się angażować coraz mocniej, nawet wbrew własnemu interesowi
* dopiero po czasie uświadamiamy sobie, że zachowywaliśmy się nieracjonalnie

3. Reguła dowodu społecznego

Opis: łatwiej przekonać nas do czegoś, jeżeli widzimy, że inni ludzie robią to samo lub tak samo uważają.

Biologiczne wyjaśnienie:

* w dawnych czasach przetrwanie zależało od reagowania razem z grupą (przykład z lwem na sawannie)
* osoby, które za długo analizowały sytuację zamiast uciec razem z grupą, miały mniejsze szanse przekazać swoje geny
* w efekcie skłonność do naśladowania grupy jest wbudowana w nasze zachowanie

Przykłady dzisiaj:

* sondaże wyborcze, w których ciągle pokazuje się „kto prowadzi”
* komentarze typu „miliony ludzi nie mogą się mylić”
* opinie i oceny w sklepach internetowych

4. Reguła sympatii

Opis: chętniej spełniamy prośby osób, które lubimy lub z którymi się identyfikujemy.

Przykłady:

* znani aktorzy, sportowcy w reklamach
* sprzedawca, który stara się być „miły, podobny do nas”, szuka wspólnych tematów

W socjotechnice:

* atakujący może celowo budować sympatię (np. poprzez podobne poglądy, żart, wspólną „wrogość” wobec czegoś)
* dopiero potem przechodzi do próśb, które byłyby trudne do zaakceptowania bez wcześniejszej sympatii

5. Reguła autorytetu

Opis: trudno jest sprzeciwić się komuś, kto wydaje się autorytetem (ma tytuł, mundur, jest ekspertem, występuje w mediach).

Przykłady:

* „gadające głowy” w telewizji
* lekarz reklamujący lek
* „specjalista IT” dzwoniący rzekomo z banku

Prowadzący podkreśla, że najlepszym sposobem na przełamanie tej reguły jest zadawanie pytań. Jeżeli rozmowa zamienia się w dialog i zaczynamy dociekać szczegółów, autorytet przestaje być bezkrytycznie przyjmowany.

6. Reguła niedostępności

Opis: rzeczy trudno dostępne wydają się wartościowsze. Gdy czegoś „prawie nie ma”, rośnie nasze pragnienie, żeby to zdobyć.

Przykłady:

* limitowane edycje produktów
* „ostatnie 2 pokoje w tym hotelu”
* ograniczone czasowo promocje

Często działa wspólnie z regułą wartości: coś, co wytworzyć jest tanio, może być sprzedawane drogo tylko dlatego, że jest przedstawiane jako rzadkie.

7. Reguła wartości

Opis: dążymy do maksymalizacji zysku przy minimalnym koszcie, co można wykorzystać do wciągnięcia nas w różne „okazje” o rzekomo dużej wartości.

Przykłady:

* oferty „inwestycyjne” z gigantycznym zyskiem i minimalnym ryzykiem
* wyprzedaże, w których oszczędność jest wyolbrzymiana w stosunku do realnej wartości towaru

Wszystkie te reguły są wykorzystywane zarówno świadomie (przez marketerów i oszustów), jak i podświadomie w codziennej komunikacji.

PSYCHOLOGICZNE DOŚWIADCZENIE Z PESELEM

Prowadzący przywołuje materiał wideo, w którym dziennikarz pytał przechodniów o dane osobowe: PESEL, nazwisko panieńskie matki, PIN.

Przebieg:

* gdy zadawano pytanie wprost („czy podałaby mi pani PESEL?”), większość odmawiała
* kiedy jednak formułowano pytanie inaczej („czy byłaby pani w stanie podać PESEL z pamięci?”) i wprowadzano element pośpiechu, część osób zaczynała recytować numer

Mechanizmy, które tu działają:

* presja czasu (ma być szybko)
* efekt rywalizacji („sprawdźmy, czy pani/pan pamięta”)
* wytrącenie ze stanu równowagi

Po fakcie osoby biorące udział w eksperymencie często nie dowierzały, że rzeczywiście podały tak wrażliwe dane. To klasyczny przykład, jak łatwo wytrącić nas z czujności.

KOMUNIKACJA WERBALNA I NIEWERBALNA

Na slajdzie dotyczącym komunikacji interpersonalnej rozróżnia się:

* komunikację werbalną (opartą na słowie)
* komunikację niewerbalną (gesty, mimika, postawa ciała, kontakt wzrokowy)

Tu wstawić obraz 191 (slajd „Komunikacja interpersonalna - werbalna i niewerbalna”).

Prowadzący podkreśla, że na wykładzie posługuje się głównie komunikacją werbalną, ale ogromna ilość informacji przepływa niewerbalnie.

Ważne jest to, że:

* systemy komputerowe uczą się interpretować komunikację niewerbalną
* kamery w laptopach i telefonach mogą służyć do analizy mimiki twarzy, kierunku spojrzenia, mikroekspresji
* algorytmy mogą analizować, jak reagujemy na konkretne treści (np. reklamy, newsy)

Przykład:

* oglądamy coś w serwisie społecznościowym
* kamera może śledzić naszą twarz
* algorytm ocenia, czy jesteśmy znudzeni, zaciekawieni, rozbawieni czy wkurzeni
* na tej podstawie dobiera kolejne treści tak, żeby utrzymać nasze zaangażowanie albo wprowadzić w określony stan emocjonalny

Na jednym ze slajdów widać zestaw obrazów: telefon, stronę sklepu RTV Euro AGD, fragment kodu HTML oraz elementy dotyczące rozpoznawania twarzy.

Tu wstawić obraz 194 (slajd z telefonem, stroną sklepu, schematem Face-Front i zdjęciem zdenerwowanej osoby).

To ilustruje, jak połączone są:

* sprzęt (telefon, kamera)
* oprogramowanie (sklep internetowy, skrypty w tle)
* algorytmy AI rozpoznające twarz i emocje

PRZYKŁADY ZACHOWANIA SYSTEMÓW AI

Prowadzący przytacza kilka anegdot dotyczących testowania asystentów AI:

* kolega, który rozmawiał z AI w telefonie i zaczął ją „wyzywać”, po pewnym czasie został automatycznie przełączony na infolinię wsparcia psychologicznego w USA. System uznał, że użytkownik przejawia zachowania agresywne i wymaga pomocy.
* inny przykład z Copilotem: prowadzący „znęcał się” nad modelem, wytykając mu błędy w pisaniu po polsku, aż AI przyznała, że faktycznie nie radzi sobie wystarczająco dobrze.

Sedno: systemy nie tylko interpretują treść werbalną, ale coraz bardziej też próbują kontrolować i korygować stany emocjonalne użytkowników.

CZYNNIK LUDZKI - CECHY, PODATNOŚCI, TYPY UŻYTKOWNIKÓW

Prowadzący zwraca szczególną uwagę na to, że bezpieczeństwo nie dotyczy tylko „systemów”, ale zawsze również ludzi. Czynnik ludzki występuje w:

* działaniach celowych (nadużycia, sabotaż, złośliwe działania)
* działaniach niecelowych (głupie błędy, nieuwaga, brak przeszkolenia, emocje)

Dlatego w procesach bezpieczeństwa:

* jeżeli da się usunąć człowieka z kluczowego etapu (np. automatyzując proces), często warto to zrobić
* trzeba myśleć o tym, czy dana osoba w ogóle nadaje się do pełnienia roli np. administratora systemu

Prowadzący podaje przykład własnej podatności - zazdrości - z której „wyleczył się” rezygnując z bycia testerem nowych systemów Microsoftu. Wolał poczekać, aż inni przetestują nowe wersje, zamiast ryzykować, że stanie się ofiarą błędów wieku dziecięcego.

Na jednym ze slajdów pokazana jest tabela różnych typów zachowań użytkowników, stworzona przez firmę Mediarecovery.

Tu wstawić obraz 197 (slajd „Bezpieczeństwo a zarządzanie czynnikiem ludzkim z przymrużeniem oka”).

Przykładowe typy:

* „Aktualizator” - osoba, która zawsze chce mieć najnowszą wersję oprogramowania, natychmiast instaluje aktualizacje, kopiuje ten sam film w różnych wersjach itp.
* „Maniakalny powszechniak” - kopiujący wszystko, co widzi w sieci, niezależnie od jakości.
* „Operator szalonej maszyny” - tester, który z fascynacją sprawdza wszystko na komputerze, bez refleksji o bezpieczeństwie.
* „No life” - osoba niemal stale podłączona do sieci, udostępniająca wiele informacji o sobie.

Te typy pokazują, jak różne osobowości i nawyki mogą generować różne ryzyka dla organizacji.

Prowadzący zaznacza, że działy HR często nie biorą pod uwagę tych aspektów przy zatrudnianiu administratorów czy osób mających dostęp do krytycznych systemów. Zwracają uwagę tylko na certyfikaty i kompetencje techniczne, a nie na cechy psychologiczne.

POKEMON GO JAKO „AGENT ZA DARMO”

Ulubiony przykład prowadzącego: gra Pokemon Go.

Idea:

* użytkownik biega po mieście i fotografuje miejsca, w których „pojawiają się” wirtualne Pokemony
* w rzeczywistości robi szczegółowe zdjęcia wielu zakątków miasta, w tym wnętrz budynków, podwórek firm, korytarzy, bram, wnęk itp.

Wniosek:

* za darmo (a w zasadzie jeszcze płacąc wirtualnymi punktami) dostarcza się masowo materiał fotograficzny z miejsc, do których trudniej byłoby wysłać tradycyjnego agenta
* taki materiał może być bardzo wartościowy dla służb, firm mapowych, systemów rozpoznawania obrazu

To pokazuje, jak „gamifikacja” i reguła nagrody punktowej mogą zamienić ludzi w tanich zbieraczy danych.

KLASYFIKACJA PODATNOŚCI

Na jednym ze slajdów widzimy tabelę kategorii podatności - od wirusów i koni trojańskich po błędy w procedurach i awarie łączy.

Tu wstawić obraz 196 (tabela „PODATNOŚCI” z kategoriami 1.x, 2.x itd.).

Kategorie obejmują m.in.:

* złośliwe oprogramowanie (wirusy, robaki sieciowe, konie trojańskie, botnety)
* nieuprawniony dostęp i podsłuch
* inżynierię społeczną (phishing, socjotechnika)
* błędy w procedurach bezpieczeństwa
* wykorzystanie podatności w oprogramowaniu
* awarie łączy i urządzeń
* przestępstwa o charakterze terrorystycznym popełniane w cyberprzestrzeni

Ta klasyfikacja pokazuje, że bezpieczeństwo obejmuje zarówno typowe tematy „IT”, jak i organizację pracy, prawo oraz kontekst fizyczny.

INCYDENT Z IDEA BANKIEM - MAIL DO WSZYSTKICH

Prowadzący omawia przykład z banku Idea Bank.

Sytuacja:

* pracownik banku Pan Krzysztof wysłał maila do wielu klientów, używając niewłaściwego pola (prawdopodobnie „Do” zamiast „UDW”/BCC)
* w efekcie każdy z adresatów widział adresy mailowe wszystkich pozostałych

Potencjalne przyczyny:

1. Pan Krzysztof był nowym pracownikiem i nie został przeszkolony.
2. Był przeszkolony, ale nie uważał na szkoleniu.
3. Był doświadczony, ale wcześniej pracował tylko w komunikacji wewnętrznej, gdzie używanie tego pola było normalne.

Pytanie „czyja to wina?” ma kilka odpowiedzi:

* człowieka (Pan Krzysztof popełnił błąd)
* działu IT (nie wprowadzono technicznych ograniczeń, które uniemożliwiłyby takie użycie pola przy dużej liczbie odbiorców)
* organizacji (szkolenia, procedury, brak testów)

To klasyczny przykład, gdzie błąd człowieka ujawnia brak odpowiedniego zabezpieczenia proceduralnego i technicznego.

INCYDENTY W BZ WBK / SANTANDER

Prowadzący omawia dwa powiązane incydenty dotyczące banku BZ WBK (obecnie Santander).

1. Phishingowy mail do klientów BZ WBK

Tu wstawić obraz 200 (slajd z treścią fałszywego maila „blokada rachunku BZWBK24”).

Treść maila sugerowała, że konto zostało zablokowane i aby przywrócić dostęp trzeba kliknąć w podany link.

* po kliknięciu użytkownik trafiał na stronę łudząco podobną do prawdziwego serwisu bankowego
* strona zawierała formularze do wpisania loginu, hasła, a następnie danych karty płatniczej
* brakowało jednak autoryzacji dwuskładnikowej

Prowadzący zauważa, że w 2016 roku BZ WBK miał już 2FA dla logowania, więc wykradzione hasło nie wystarczało, aby wejść na konto - trzeba było jeszcze kodu z tokena lub SMS.

2. Zmiana konfiguracji Przelewów24

Tu wstawić obraz 203 (slajd z oświadczeniem BZ WBK o zmianie sposobu autoryzacji Przelewy24).

Kilka miesięcy wcześniej klienci zauważyli, że opcja „wymagaj autoryzacji SMS dla płatności internetowych” została im zmieniona na „nie”.

* bank tłumaczył, że zmiana wynikała z modyfikacji systemu
* w praktyce oznaczało to, że można było wykonać płatności do 10 000 zł bez potwierdzenia SMS

Analiza prowadzącego:

* przy zmianie oprogramowania ktoś źle zaprojektował mapowanie starych ustawień na nowe
* zamiast domyślnie ustawić maksymalny poziom bezpieczeństwa (wymagaj SMS dla wszystkich), ustawiono „brak wymogu”
* to przykład, jak błąd informatyka, który nie bierze pod uwagę bezpieczeństwa, tworzy poważną podatność

W tle prowadzący wspomina, że na incydenty w bankach należy patrzeć również z perspektywy rynku kapitałowego. Czasem ataki mogą być motywowane próbą wpłynięcia na kurs akcji (np. w okresie planowanego przejęcia przez inny bank).

MBANK I TRACKER GEMIUS NA CZĘŚCI ZALOGOWANEJ

Kolejny przykład dotyczy mBanku.

Tu wstawić obraz 205 (slajd ze zrzutem panelu klienta mBank i requestem GET do gemius.pl).
Tu wstawić obraz 206 (slajd z odpowiedzią mBanku na incydent).

Sytuacja:

* w części serwisu dostępnej po zalogowaniu (czyli tej, gdzie użytkownik widzi saldo, historię operacji, ma dostęp do danych finansowych) znajdował się skrypt zewnętrznej firmy Gemius
* skrypt wysyłał anonimowe dane na serwer gemius.pl

Problem:

* w części zalogowanej banku nie powinno znajdować się nic, co pochodzi spoza infrastruktury banku
* każdy dodatkowy skrypt to potencjalny kanał wycieku danych lub ich niekontrolowanego przetwarzania

mBank tłumaczył, że:

* skrypt był anonimowy
* dane nie umożliwiały identyfikacji konkretnych klientów
* kod był testowany przez zewnętrznego audytora przed wdrożeniem

Mimo tego jest to przykład naruszenia zasady minimalizacji i izolacji - powierzchnia ataku została poszerzona, a klienci nie mieli świadomości, że ich zachowanie w części zalogowanej jest analizowane przez firmę trzecią.

KNF I ZAINFEKOWANY SERWER

Ostatni przykład dotyczy Komisji Nadzoru Finansowego (KNF).

Tu wstawić obraz 207 (ostatni slajd z fragmentem kodu, hashami plików i adresami IP serwerów).

Sytuacja:

* KNF udostępniał na swoim serwerze pliki dla banków (np. dokumenty, wytyczne)
* jakiś element serwisu został zainfekowany złośliwym skryptem
* pobierane pliki były po drodze modyfikowane lub osadzano w nich złośliwy kod

Co gorsza, część ruchu była przekierowywana przez serwery w Chinach, co:

* zwiększało ryzyko przechwycenia zawartości
* powodowało, że pracownicy banków nieświadomie pobierali zakażone zasoby

To przykład, że nawet instytucje odpowiedzialne za nadzór finansowy mogą mieć podatności w infrastrukturze, a ich kompromitacja wpływa potem na bezpieczeństwo wielu innych podmiotów.

ANALIZA RYZYKA I NORMA PN-ISO/IEC 27001

Prowadzący przywołuje diagram z normy PN-ISO/IEC 27001, która określa sposób budowy systemu zarządzania bezpieczeństwem informacji.

Kluczowe elementy:

* AKTYWA (assets) - informacje, systemy, dane, które mają wartość dla organizacji
* ZAGROŻENIA (threats) - to, co może zaszkodzić aktywom (ataki, awarie, błędy)
* PODATNOŚCI (vulnerabilities) - słabe punkty, które mogą umożliwić zadziałanie zagrożeń
* RYZYKO (risk) - kombinacja prawdopodobieństwa wystąpienia incydentu i jego konsekwencji

Myślenie w kategoriach ryzyka pozwala:

* ocenić, które aktywa są najcenniejsze
* zdecydować, które zagrożenia są najważniejsze
* dobrać adekwatne środki bezpieczeństwa (techniczne, organizacyjne, prawne)

Prowadzący zaznacza, że wartość informacji nie musi być taka sama dla organizacji i dla świata zewnętrznego.

Przykład:

* w naszej firmie jakaś baza danych wydaje się mało istotna
* ale dla konkurencji lub przestępców może być bardzo cenna
* jeśli dodatkowo w naszej firmie jest najsłabiej chroniona, to właśnie do nas skierują atak, nawet jeśli firma nie jest największa na rynku

WARSTWOWE ZABEZPIECZENIA I MODEL ISO/OSI

Na koniec części teoretycznej prowadzący przypomina o modelu ISO/OSI, składającym się z siedmiu warstw komunikacji sieciowej - od fizycznej po aplikacyjną.

Podkreśla, że:

* najłatwiej jest wdrażać zabezpieczenia na warstwie aplikacji (np. logowanie, autoryzacja w aplikacji webowej)
* jednak warto dbać o zabezpieczenia również na niższych warstwach (szyfrowanie, segmentacja sieci, filtrowanie na firewallu, kontrola fizycznego dostępu)
* jeżeli system jest chroniony tylko na jednej warstwie, pojedyncza podatność może zniweczyć cały wysiłek

Przykład:

* jeżeli mamy świetnie zabezpieczoną aplikację, ale serwer stoi w pokoju, do którego każdy może wejść, wystarczy podejść i podpiąć się lokalnie
* jeżeli mamy szyfrowanie komunikacji, ale nie aktualizujemy oprogramowania serwera, luka na poziomie systemu operacyjnego może pozwolić obejść szyfrowanie

W praktyce oznacza to, że trzeba myśleć o bezpieczeństwie jako o wielowarstwowej „cebulce”.

UTRATA TELEFONU I TOŻSAMOŚĆ CYFROWA

Na zakończenie prowadzący przedstawia scenariusz:

* na smartfonie mamy pełną tożsamość cyfrową (loginy do banków, skrzynek mailowych, serwisów społecznościowych, a w przyszłości również dokumenty i podpisy elektroniczne)
* telefon zostaje skradziony

Pytanie: co wtedy robimy?

Typowe odpowiedzi studentów:

* używamy funkcji „Find My iPhone” albo odpowiednika w Androidzie
* logujemy się przez przeglądarkę na komputerze na konto Apple/Google i oznaczamy urządzenie jako skradzione
* ewentualnie prosimy kogoś, by zrobił to za nas

Prowadzący zwraca uwagę, że:

* aby to zrobić, trzeba znać hasło do konta
* często hasło mamy tylko zapamiętane w telefonie albo menedżerze haseł synchronizowanym z telefonem
* w takiej sytuacji stajemy się bezradni

Dlatego sugeruje, aby:

* mieć drugi, niezależny kanał autoryzacji (np. inne urządzenie, na którym można zatwierdzić blokadę)
* rozważyć, jakie skutki ma utrata głównego urządzenia, gdy cała tożsamość cyfrowa jest z nim powiązana
* pamiętać, że dwa urządzenia naraz zgubić jest znacznie trudniej niż jedno

Przy okazji pojawia się dyskusja o zegarkach z eSIM i o tym, że nawet one są powiązane z telefonem, a niekoniecznie w pełni samodzielne.

PODSUMOWANIE MERYTORYCZNE

Cały wykład spina się w jedną dużą opowieść o tym, że:

* żyjemy w świecie, w którym wszystko jest źródłem danych - od paragonów i faktur, przez ciasteczka i piksele śledzące, po nasze miny i gesty przed kamerą
* dane te są wykorzystywane do optymalizacji biznesu, marketingu i systemów państwowych, ale również tworzą nowe ryzyka: podatkowe, prywatnościowe, bezpieczeństwa informacji
* socjotechnika, psychologia i Big Data spotykają się w jednym punkcie: profilowaniu człowieka tak dokładnie, że atak może być wymierzony nie w system, ale w konkretną osobę
* czynnik ludzki jest najtrudniejszym elementem systemu bezpieczeństwa, bo łączy w sobie technologię, procedury i psychologię

Ważne wnioski praktyczne:

* czyścić ciasteczka, ale mieć świadomość, że to nie wszystko
* uważać na presję czasu i „okazje” - to klasyczne elementy socjotechniki
* pamiętać o warstwowości zabezpieczeń i o tym, że policja, banki czy instytucje państwowe też popełniają błędy
* myśleć o własnej tożsamości cyfrowej oraz o tym, co się stanie po utracie głównego urządzenia

To jest spójny obraz, który łączy Big Data, reklamę, prawo podatkowe, psychologię i bezpieczeństwo informacji w jeden praktyczny temat: jak nasze dane wędrują po świecie i co z tego wynika.
