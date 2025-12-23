# GPT 5.1 Extended thinking - Run 1

Token count: 15019
Word count: 5790
Character count: 42506

---

Na początku jedna ważna rzecz techniczna: widzę slajdy jako jeden plik PDF, bez osobnych nazw zdjęć, więc w notatce będę wskazywał miejsca wstawienia grafik przez numer slajdu / strony w pliku, na przykład: „[tutaj wstawić slajd 162 z PDF]”. Tak najbliżej oddaje to, co miałeś na wykładzie. 

Poniżej masz ciągłą, rozbudowaną notatkę, napisaną tak, żeby osoba kompletnie „z zewnątrz” mogła zrozumieć, o co chodzi w wykładzie.

---

Big Data, przetwarzanie danych i kontekst wykładu

Wykład dotyczy szeroko pojętego wykorzystania dużych zbiorów danych w biznesie, administracji państwowej i w atakach na bezpieczeństwo informacji. Przewija się kilka głównych osi:

1. Big Data w marketingu, optymalizacji serwisów i dynamicznym ustalaniu cen.
2. Zbieranie i monetyzacja danych przez państwo oraz firmy prywatne, w tym mechanizmy JPK, KSeF, e-paragonów i szczegółowego śledzenia transakcji.
3. Ekosystem reklam w sieci, ciasteczka, trackery, ukryte piksele oraz profilowanie użytkowników.
4. Socjotechnika i inżynieria społeczna, czyli manipulowanie ludźmi z wykorzystaniem danych i psychologii.
5. Czynnik ludzki jako najsłabszy element bezpieczeństwa, przykłady z banków i urzędów, analiza podatności i normy bezpieczeństwa.

Całość jest spięta motywem: dane użytkowników to „złoto XXI wieku”, a my sami jesteśmy towarem w systemach reklamowych i obiektem ataków socjotechnicznych.

---

1. Big Data w praktyce: skąd biorą się dane i po co są gromadzone

Na początku wykładu prowadzący podkreśla, że w dzisiejszym świecie mamy do dyspozycji ogromne ilości danych. Jedno sensownie zaprojektowane źródło danych wystarczy, aby:

* optymalizować istniejące serwisy internetowe
* projektować nowe produkty i usługi
* dynamicznie ustalać ceny
* kontrolować cykl życia produktów, zwłaszcza oprogramowania.

Kluczowy wniosek: dane nie są tylko „rejestracją historii”, ale aktywnym narzędziem sterowania tym, co się dzieje w biznesie i państwie.

Optymalizacja serwisów internetowych

Dane z logów serwera, z przeglądarek i z systemów analitycznych (np. czas ładowania, liczba błędów, ścieżki kliknięć, miejsca porzucenia koszyka) pozwalają mierzyć:

* jak szybko użytkownik dostaje odpowiedź
* w którym miejscu interfejs jest dla niego nieintuicyjny
* gdzie serwis traci klientów.

Na tej podstawie właściciel serwisu może:

* przyspieszyć backend lub front
* uprościć formularze
* zmienić layout strony tak, aby łatwiej było znaleźć kluczowe elementy.

Takie dane są szczególnie cenne, bo pokazują realne zachowanie użytkowników, a nie to, co sami deklarują w ankietach.

Projektowanie i pozycjonowanie produktu, który jeszcze nie istnieje

Drugi ważny przykład z wykładu dotyczy reklamowania produktu, którego fizycznie jeszcze nie ma.

Idea jest następująca:

1. Tworzymy koncepcję produktu (np. nowy gadżet elektroniczny) i kampanię reklamową.
2. Wypuszczamy reklamy w różnych kanałach: media społecznościowe, wyszukiwarki, banery.
3. Zbieramy dane zwrotne, czyli tzw. feedback: kliknięcia, komentarze, udostępnienia, ankiety, pre-ordery.
4. Na podstawie tych danych dopiero decydujemy, czy produkować, ile produkować i w jakiej cenie.

Dane w tym modelu służą do:

* oszacowania popytu w różnych regionach geograficznych
* znalezienia grup docelowych
* określenia akceptowalnej ceny (ile ludzie są gotowi zapłacić).

To jest Big Data w wersji bardzo praktycznej: reklama staje się eksperymentem, który poprzedza produkcję.

Monitorowanie cyklu życia produktu i oprogramowania

Kiedy produkt już istnieje, dane zwrotne dalej grają kluczową rolę, zwłaszcza w przypadku oprogramowania.

W teorii oprogramowanie powinno być dokładnie przetestowane przed wydaniem. W praktyce, jeśli próbowalibyśmy przetestować je w 100%, nigdy nie wyszłoby z laboratorium. Liczba możliwych konfiguracji, wersji systemu, sterowników i scenariuszy użycia jest tak duża, że zawsze pozostaną błędy i podatności.

Dlatego:

* do klienta trafia produkt przetestowany „na rozsądnym poziomie”, ale nie idealnie
* prawdziwe testy zaczynają się dopiero w masowym użyciu.

Zbieranie informacji o awariach i błędach:

* raporty crashy
* telemetria z aplikacji
* zgłoszenia klientów, wpisy forum, opinie w sklepach z aplikacjami

pozwala:

* szybciej wykrywać błędy krytyczne, które naprawdę bolą użytkownika
* reagować na degradację sprzętu (np. przegrzewające się podzespoły)
* łatać luki bezpieczeństwa wykryte dopiero w trakcie „życia” produktu.

Ważny wniosek: dane zwrotne skracają czas reakcji i zmniejszają skalę szkód.

---

2. Big Data w administracji: JPK, KSeF, e-paragon i ryzyko „opodatkowania danych”

Na kolejnych slajdach i w wypowiedzi prowadzącego pojawia się wątek podatków i uszczelniania systemu podatkowego za pomocą danych.

Na jednym ze slajdów pokazany jest schemat Jednolitego Pliku Kontrolnego (JPK) oraz lista jego typów, powiązana z różnymi rodzajami podatników: mikro, mały, średni i duży przedsiębiorca [tutaj wstawić slajd z listą rodzajów JPK i kasą fiskalną, strona 4 PDF].

JPK jest standardem elektronicznej wymiany danych księgowych na potrzeby kontroli skarbowej. Zawiera m.in.:

* księgi rachunkowe
* wyciągi bankowe
* ewidencje magazynowe
* rejestry VAT (sprzedaż i zakupy)
* ewidencje przychodów i rozchodów.

Wadą JPK w pierwotnej postaci było to, że pliki wysyłało się raz w miesiącu. Administracja nie miała wglądu w transakcje w czasie zbliżonym do rzeczywistego, więc:

* kontrola była reaktywna i opóźniona
* wyłudzenia VAT można było wykrywać dopiero po czasie.

Z tego powodu Ministerstwo Finansów poszło dalej i od 1 stycznia uruchomiło KSeF, czyli Krajowy System e-Faktur. Schemat działania:

* przedsiębiorca wystawia fakturę
* w momencie kliknięcia „zatwierdź” faktura trafia do systemu MF
* dopiero po przyjęciu przez KSeF faktura jest uznawana za wystawioną.

Efekt:

* ministerstwo widzi faktury i przepływy towarów praktycznie w czasie rzeczywistym
* może analizować powiązania między firmami, monitorować całe łańcuchy dostaw i szybciej wyłapywać nadużycia.

Taki poziom szczegółowości oznacza, że władza ma bardzo dokładny obraz gospodarki w skali mikro.

E-paragon jako kolejny krok

Na innym slajdzie pojawia się e-paragon jako nowoczesna usługa e-administracji, będąca wspólnym projektem Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii [tutaj wstawić slajd z klawiaturą kasy i opisem e-paragonu, strona 6 PDF].

E-paragon:

* zamienia tradycyjny paragon fiskalny z drukarki na paragon elektroniczny
* może być przesyłany klientowi w aplikacji, e-mailem lub do dedykowanego schowka
* pozwala na powiązanie konkretnego zakupu z konkretnym klientem (jeśli klient użyje identyfikatora, np. numeru telefonu, aplikacji lojalnościowej lub NIP).

Dane z e-paragonów są bezcenne:

* dla banków, które widzą strukturę wydatków klienta
* dla sieci handlowych, które analizują zachowania zakupowe
* dla firm analitycznych i reklamowych, które budują bardzo dokładne profile konsumenckie
* dla państwa, które może sprzedawać te dane w pakietach (hurtowo) dużym firmom technologicznych albo wykorzystywać je samodzielnie.

Prowadzący zwraca uwagę, że wokół e-paragonów toczyły się „targi”, ponieważ stawką jest to, jak dokładne i ziarniste dane będą dostępne i komu.

Dynamiczne ustalanie ceny i potencjalne konsekwencje podatkowe

Na jednym ze slajdów pojawia się przykład dwóch klientów kupujących czekoladę [tutaj wstawić slajd z klientem A i B, cenami 10 i 6 zł oraz fragmentem PIT, strona 5 PDF]:

* klient A płaci 6 zł
* klient B płaci 10 zł
* ta sama czekolada, ten sam sklep.

Różnica 4 zł jest traktowana jako „rabaty personalizowane”, oparte na danych o kliencie. Dane mogą pochodzić na przykład:

* z historii zakupów
* z programu lojalnościowego
* z powiązania paragonu z numerem telefonu lub innym identyfikatorem.

Prowadzący idzie o krok dalej: jeśli personalizowana zniżka jest warunkiem za udostępnienie danych, to klient faktycznie wykonuje pewną „pracę” dla sklepu lub dla systemu podatkowego: sprzedaje swoje dane. Teoretycznie urząd skarbowy mógłby uznać, że:

* wartość normalna produktu to 10 zł
* klient kupił go za 6 zł w zamian za udostępnienie danych
* 4 zł może zostać potraktowane jako przychód z tytułu świadczenia usług (sprzedaży danych).

Na slajdzie pokazano nawet fragment korekty zeznania rocznego PIT dla klienta A, w którym 4 zł wpisane jest jako dodatkowy dochód [ten sam slajd 5 PDF].

Na razie jest to rozważanie teoretyczne, ale przy rosnącej szczegółowości danych i wglądu państwa w paragony nie jest to scenariusz zupełnie nierealny. Prowadzący zaznacza pół żartem, pół serio, że jeśli kiedyś fiskus zacznie tak kwalifikować zniżki, to on zgłaszał ten pomysł już 6 lat temu.

Podsumowanie wątku podatkowego

* Dane z JPK, KSeF i e-paragonów dają państwu możliwość spojrzenia w głąb każdej transakcji.
* Możliwe jest monitorowanie całych łańcuchów dostaw, uszczelnianie vatowskie, ale również analiza zachowań konsumentów.
* Dynamiczne ustalanie cen i personalizowane rabaty mogą w przyszłości być potraktowane jako forma „sprzedaży danych” przez konsumenta.
* Obywatele w większości nie mają świadomości skali tego procesu, a jednocześnie sami finansują system, który ich profiluje.

---

3. Ewolucja sieci: od prostych usług do platform sprzedażowych

Prowadzący wraca do początków internetu, aby pokazać, jak niewinnie zaczynała się obecna „fabryka danych”.

Pierwsze kroki w sieci to były systemy tekstowe, takie jak Gopher. Gopher umożliwiał przeglądanie hierarchii katalogów i plików tekstowych. Dostęp był siermiężny, ale prosty. Wtedy nie było jeszcze powszechnie używanego protokołu FTP dla użytkowników końcowych, a strony w dzisiejszym rozumieniu nie istniały.

Po kilku latach pojawiło się WWW (World Wide Web). To spowodowało rewolucję:

* serwisy zaczęły mieć graficzny interfejs
* pojawiły się linki, formularze, obrazki
* firmy zaczęły zakładać swoje „wizytówki” w sieci.

Z czasem proste strony informacyjne zaczęły się rozrastać i „pączkować” w kierunku nowych funkcji. Na jednym ze slajdów widać drzewko typowego serwisu firmowego: strona główna, oferta, sklep, blog, FAQ, kontakt, informacje o firmie, strefy dla partnerów i pracowników [tutaj wstawić slajd z drzewem serwisu i ikonkami mediów społecznościowych, strona 7 PDF].

To, co kiedyś było tylko dodatkiem do działalności firmy, dziś stało się sednem:

* platformy sprzedażowe, takie jak marketplace’y, są osobnymi, wyspecjalizowanymi przedsiębiorstwami
* ogromna część obrotu gospodarczego przeniosła się do internetu
* dane zbierane w takim serwisie mają często większą wartość niż sama marża na sprzedaży.

W tym momencie naturalnie przechodzimy do tematu, że każdy użytkownik, który wchodzi na stronę, jest towarem.

---

4. Użytkownik jako towar: ekosystem reklamy w czasie rzeczywistym

Mechanizm 200 milisekund

Na wykładzie pojawia się kluczowy obrazek: kiedy wchodzimy na stronę internetową, w czasie mniej więcej 200 milisekund dzieje się „aukcja naszego profilu”. To jest czas wystarczający dla komputerów, ale niezauważalny dla nas.

Schemat wygląda uproszczony tak:

1. Użytkownik wpisuje adres strony lub klika link.
2. Przeglądarka kontaktuje się z serwerem strony, który ma przestrzeń reklamową.
3. Serwer wysyła zapytanie na giełdę reklam (tzw. ad exchange lub SSP).
4. Na giełdzie reklam spotykają się:

   * reklamodawcy, którzy definiują, jakiego typu użytkownika chcą kupić i za ile
   * brokerzy danych, którzy dostarczają profile użytkowników
   * platformy DSP, które licytują w imieniu reklamodawców.
5. W ciągu kilkuset milisekund odbywa się licytacja.
6. Wygrywa ten, kto zapłaci najwięcej za możliwość wyświetlenia reklamy temu konkretnemu użytkownikowi na tej konkretnej stronie.
7. Strona ładuje się z wstrzykniętą zwycięską reklamą.

Na jednym ze slajdów widać szczegółowy diagram ustalania profilu poszukiwanego klienta look-alike: reklamodawca, agencja mediowa, baza obecnych klientów (CRM) oraz broker danych [tutaj wstawić slajd z „USTALANIE PROFILU POSZUKIWANEGO KLIENTA”, strona 8 PDF].

Na kolejnych slajdach przedstawiono pełną ścieżkę techniczną: od kliknięcia użytkownika, przez przeglądarkę, serwer reklamowy, aż po giełdę reklam i z powrotem [tutaj wstawić slajdy z przepływem: użytkownik - przeglądarka - strona - serwer reklamowy - giełda - DSP - DMP, strony 9, 10 i 11 PDF].

Dane przesyłane na giełdę reklam

Zapytanie wysyłane na giełdę reklam zawiera zwykle:

* identyfikator użytkownika w danym systemie reklamowym
* informacji o płci, jeśli jest znana
* rok urodzenia lub przedział wiekowy
* numer IP oraz wnioskowaną lokalizację geograficzną
* zainteresowania wynikające z wcześniejszych wizyt, kliknięć i historii przeglądania
* stronę, z której użytkownik przyszedł (referer)
* temat i kategorię treści oglądanego serwisu.

Na jednym ze slajdów pokazano tą logikę pod hasłem „Licytacja na giełdzie reklam (Real Time Bidding)”, z ikonami SSP, giełdy, DSP i DMP oraz przykładową ceną 0,005 dolara za wyświetlenie [tutaj wstawić slajd z RTB, strona 10 PDF].

Jeśli dopasowanie jest bardzo dobre, czyli profil użytkownika idealnie pasuje do kryteriów reklamodawcy, cena rośnie. Jeśli dopasowanie jest słabsze, reklamodawca jest gotów zapłacić mniej. Wszystko to odbywa się automatycznie.

Synchronizacja ciasteczek

Różne podmioty śledzące użytkownika muszą rozpoznawać, że „user X w systemie A” to ta sama osoba co „user Y w systemie B”. Dlatego stosuje się mechanizm synchronizacji ciasteczek (cookie syncing). Jest on zilustrowany na jednym ze slajdów [tutaj wstawić slajd „Synchronizowanie ciasteczek”, strona 12 PDF].

W uproszczeniu:

* platforma SSP wysyła żądanie cookie sync do przeglądarki
* przeglądarka przekazuje identyfikator z jednej domeny do drugiej
* DSP oraz DMP mogą potem zmapować swoje ID użytkownika na ID używany na giełdzie reklam.

Skutek: raz „zidentyfikowana” osoba jest rozpoznawana w ogromnej liczbie serwisów i systemów, mimo różnic w domenach.

Ciasteczka HTTP

Ciasteczko (cookie) to mały fragment danych zapisywany przez stronę w przeglądarce użytkownika. W pierwotnym założeniu ciasteczka miały służyć do:

* utrzymania sesji logowania
* zapamiętywania preferencji użytkownika
* przechowywania zawartości koszyka w sklepie internetowym.

Standard techniczny dla cookies opisuje odpowiednie RFC, na jednym slajdzie pokazano fragment dokumentu IETF „HTTP State Management Mechanism” [tutaj wstawić slajd z nagłówkiem RFC o HTTP Cookie, strona 13 PDF].

Z czasem ciasteczka stały się również podstawą śledzenia użytkowników między stronami:

* ciasteczka analityczne mierzą ruch i statystyki
* ciasteczka reklamowe identyfikują użytkownika przy RTB
* ciasteczka zewnętrznych skryptów (np. widgetów społecznościowych) tworzą dodatkowe ścieżki śledzenia.

Prowadzący podkreśla praktyczną radę:

* warto regularnie czyścić ciasteczka i historię przeglądarki
* warto ograniczać liczbę otwartych kart (każda karta może osadzać dodatkowe cookies i skrypty)
* jeśli całkowicie zablokujemy cookies i trackery, część stron przestanie się ładować albo będzie wymuszać ich włączenie wyskakującymi okienkami.

Typowa stawka za pojedyncze wyświetlenie reklamy to ułamki centa, na przykład 0,005 dolara. Przy ogromnej liczbie wizyt sumaryczne kwoty są już istotne dla serwisu.

---

5. Ciasteczka w DNS i śledzące piksele 1x1

Ciasteczka DNS

Wbrew pozorom cookies nie ograniczają się do HTTP. Istnieje mechanizm tzw. DNS Cookies, opisany w osobnym dokumencie IETF. Na jednym ze slajdów widzimy stronę tytułową RFC dotyczącego cookies w DNS [tutaj wstawić slajd z „Domain Name System (DNS) Cookies”, strona 14 PDF].

DNS to usługa tłumacząca nazwy domen, na przykład „example.com”, na adresy IP serwerów. Za każdym razem, gdy wpisujemy nazwę serwera zamiast numeru IP, nasz system kontaktuje się z serwerem DNS.

DNS Cookies wprowadzono głównie jako mechanizm zabezpieczenia transakcji DNS przed spoofingiem i atakami typu cache poisoning, ale w praktyce pozwalają one także na osadzanie identyfikatorów w komunikacji DNS.

Na kolejnym slajdzie pojawia się zrzut z programu Wireshark, który pokazuje szczegóły pakietu DNS zawierającego cookie [tutaj wstawić slajd z Wiresharkiem i zaznaczonym DNS Cookie, strona 15 PDF]. W ramce zaznaczony jest długi ciąg binarny lub szesnastkowy, będący treścią ciasteczka. Dzięki temu:

* operator serwera DNS może rozróżniać użytkowników
* możliwe jest mapowanie zapytań DNS na określone sesje lub urządzenia.

Śledzące piksele 1x1

Kolejny przykład „sprytu” firm zbierających dane to tzw. tracking pixel, czyli niewidoczny obrazek o rozmiarze 1x1 piksel, wczytywany z serwera zewnętrznego.

Na jednym ze slajdów widzimy zrzut z narzędzi deweloperskich, na którym widać żądanie HTTP do takiego piksela, pochodzącego z serwisu Niebezpiecznik.pl [tutaj wstawić slajd z listą domen po lewej i detalami piksela 1x1 GIF, strona 16 PDF]. Prowadzący mówi, że specjalnie sprawdził, czy portal, który ostrzega przed zagrożeniami, sam nie stosuje takiej telemetrii. Okazało się, że tak.

Charakterystyka piksela:

* typ pliku: GIF
* rozdzielczość: 1x1
* rozmiar: 44 bajty
* format standardowy (GIF89a)

Choć sam obrazek jest maleńki, adres URL pobierania może zawierać mnóstwo informacji:

* identyfikator użytkownika
* identyfikator sesji
* parametry kampanii reklamowej
* dane kontekstowe.

Prowadzący zauważa, że już pojedynczy piksel daje 44 bajty możliwych kombinacji, czyli 44*8 bitów informacji, co wystarcza do zakodowania ogromnej liczby unikalnych identyfikatorów.

Jeśli na stronie wstawić dwa lub więcej pikseli, można:

* zwiększyć przestrzeń identyfikatorów
* śledzić, które fragmenty strony użytkownik faktycznie ogląda (piksele rozmieszczone w różnych miejscach)
* tworzyć mapy zainteresowania treściami.

Wniosek: nawet serwisy, które deklarują dbałość o prywatność, mogą, świadomie lub nieświadomie, korzystać z agresywnej telemetrii.

---

6. Trackery na serwisach publicznych i wrażliwe tematy zdrowotne

Na jednym ze slajdów znajduje się długa tabela z nazwami firm śledzących (tracking companies) i ich domenami, zestawiona z serwisami rządowymi i zdrowotnymi, na których znaleziono ich skrypty [tutaj wstawić slajd z listą trackerów i domen, strona 17 PDF].

Raport powstał w 2019 roku i obejmował różne kraje europejskie. Polska nie miała w nim silnej reprezentacji badaczy, dlatego w raporcie wykazano tylko kilka serwisów, ale z dużym prawdopodobieństwem w rzeczywistości jest ich znacznie więcej.

Kluczowy problem:

* serwisy publiczne są finansowane z pieniędzy obywateli
* równocześnie osadzają kod firm trzecich, który profiluje użytkowników i zbiera o nich dane
* w praktyce podatnik opłaca infrastrukturę, która służy również do monetyzacji jego danych.

Na kolejnym slajdzie przedstawiono przykłady zapytań wyszukiwawczych, które użytkownicy wpisywali w serwisy zdrowotne w różnych krajach (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy), z podziałem na kategorie:

* HIV
* ciąża
* problemy psychiczne
* alkoholizm
* rak [tutaj wstawić slajd z tabelą pytań dot. HIV, ciąży, chorób psychicznych itd., strona 18 PDF].

Są to bardzo wrażliwe tematy, o których większość osób nie chciałaby rozmawiać publicznie. Tymczasem dzięki trackerom:

* informacje o tym, że ktoś interesuje się np. leczeniem alkoholizmu, mogą trafić do firm reklamowych
* profilowanie użytkownika może obejmować domniemany stan zdrowia, ciążę, choroby psychiczne
* takie informacje mogą mieć wpływ na późniejsze oferty ubezpieczeniowe, kredytowe czy marketing.

Prowadzący wskazuje na paradoks: obywatele finansują serwisy publiczne, które następnie pomagają firmom prywatnym zarabiać na ich wrażliwych danych. Jednocześnie trwa walka polityczna i regulacyjna z Big Techami o to, kto ma prawo czerpać zyski ze „złóż danych” użytkowników.

---

7. Inżynieria społeczna i socjotechnika

Definicja i zmiana kanałów komunikacji

Inżynieria społeczna, często określana jako socjotechnika, to wykorzystanie wiedzy o ludzkich zachowaniach i emocjach do wpływania na decyzje ludzi, zwykle w celu uzyskania korzyści przez atakującego. To nie jest nowe zjawisko, ale zmieniają się kanały, którymi socjotechnika do nas dociera.

Kiedyś stosowano:

* tradycyjne listy papierowe wkładane do skrzynek pocztowych
* „okazje inwestycyjne”, fałszywe wezwania do zapłaty, oferty nagród.

Potem ten sam schemat przeniósł się do:

* maili (phishing, spam)
* komunikatorów internetowych
* rozmów telefonicznych.

W przyszłości atak może przybrać formę:

* rozmowy wideo, w której obraz jest generowany w czasie rzeczywistym tak, aby wyglądał jak członek rodziny ofiary
* głosu syntetyzowanego w czasie rzeczywistym.

Prowadzący odnosi się do reklam czy kampanii, które już pokazują możliwości modyfikacji obrazu twarzy i głosu przez algorytmy, co ułatwi podszywanie się pod bliską osobę.

Przykład pisma „Kancelarii Prawa Własności Intelektualnej”

Na jednym ze slajdów widzimy pismo z logotypem „Lex Superior”, będące „przedsądowym wezwaniem do zapłaty” za rzekome naruszenie praw autorskich przy użyciu sieci BitTorrent [tutaj wstawić kolejno slajdy z pismem Lex Superior, strony 19 i 20 PDF].

Elementy socjotechniczne w tym piśmie:

* nazwa „Kancelaria Prawa Własności Intelektualnej” brzmi poważnie i naśladuje instytucję państwową, choć to zwykła spółka z o.o.
* pismo powołuje się na konkretny paragraf ustawy i „sygnaturę akt” sprawy prowadzonej przez policję
* pada konkretna kwota do zapłaty (np. 750 zł) i krótki termin, co tworzy presję czasową.

Prowadzący sprawdził, że policja rzeczywiście prowadziła postępowanie w Olsztynie w sprawie dystrybucji materiałów przez BitTorrent. Firma, która chce zarobić na „odszkodowaniach”, zgłosiła sprawę na policję, licząc na to, że policja wykona za nią ciężką pracę:

* ustali adresy IP użytkowników
* przypisze je do abonentów
* zgromadzi dane osobowe.

Następnie dane te stają się podstawą wysyłki masowych wezwań do zapłaty. Prawo nie nadąża za takimi technikami, a organ ścigania jest niejako „przymuszony” do działania zgodnie z procedurą.

Wniosek: podatności mogą leżeć nie tylko w technologii, ale także w przepisach i procedurach.

Eksperyment z PESEL-em i innymi danymi wśród przechodniów

Na wykładzie przytoczono fragment materiału wideo, w którym sprawdzano, czy ludzie podadzą na ulicy swoje dane: PESEL, imię, nazwisko, nazwisko panieńskie matki, a nawet PIN. Scenariusz wyglądał mniej więcej tak:

* w pierwszym wariancie pytano wprost: „czy podałaby pani swój numer PESEL?” – większość odmawia
* w drugim wariancie pytanie brzmiało: „czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?” – wiele osób bez wahania recytuje numer.

Czynniki, które tu grają rolę:

* pośpiech i zaskoczenie, przez co nie ma czasu na refleksję
* efekt rywalizacji, jeśli wprowadzi się element „zabawy”, „quizu”
* brak świadomości konsekwencji.

Pokazuje to, jak łatwo w praktyce pozyskać dane, mimo deklaracyjnej ostrożności.

Fundamentalne reguły socjotechniki

Na slajdzie z podstawowymi regułami socjotechniki wymieniono siedem zasad, które opisują typowe mechanizmy wpływania na decyzje ludzi [tutaj wstawić slajd z listą 7 reguł, strona 21 PDF].

1. Reguła wzajemności.
   Jeśli ktoś zrobi dla nas coś dobrego, da prezent, zaoferuje pomoc, czujemy przymus odwzajemnienia. Sklepy wykorzystują to, częstując nas próbkami produktów. W momencie kiedy wyciągamy rękę po darmową próbkę, włącza się mechanizm psychologiczny, który zwiększa szansę, że kupimy produkt.

2. Reguła konsekwencji.
   Jeżeli już zaangażujemy się w jakiś projekt lub deklarację, będziemy dążyć do tego, aby zachować się konsekwentnie, nawet jeśli warunki się zmienią. W połączeniu z głębokim profilowaniem użytkownika pozwala to na długotrwałe manipulacje. Dobrze dopasowany impuls może utrzymywać osobę w „transie działania”, w którym ignoruje ostrzeżenia i rady innych.

3. Reguła dowodu społecznego.
   Łatwiej zaakceptujemy jakieś twierdzenie lub zachowanie, jeśli widzimy, że „wszyscy tak robią” albo „większość tak uważa”. W mediach przejawia się to w sondażach, licznikach lajków, opiniach „innych klientów”. Prowadzący łączy tę regułę z ewolucją: na sawannie ten, kto nie uciekał razem ze stadem przed lwem, nie przekazywał swoich genów dalej.

4. Reguła sympatii.
   Chętniej zgadzamy się na prośby ludzi, których lubimy lub którzy są nam przedstawiani w pozytywny sposób. Dlatego w reklamach występują znane twarze i sympatyczni aktorzy.

5. Reguła autorytetu.
   Trudno jest sprzeciwić się osobie postrzeganej jako ekspert, przełożony czy ktoś „wyżej postawiony”. Media często wykorzystują tę regułę, pokazując „gadające głowy”. Prowadzący zauważa, że można tę regułę łamać, zadając pytania i doprowadzając do wspólnego ustalenia faktów zamiast przyjmować jednostronne komunikaty.

6. Reguła niedostępności.
   Im coś jest trudniej dostępne, tym większą ma dla nas wartość. Ograniczona liczba sztuk, promocje „tylko dziś” czy zapisy na „ekskluzywne” wydarzenia wykorzystują ten mechanizm.

7. Reguła wartości.
   Silnie powiązana z niedostępnością. Jeśli coś jest przedstawiane jako bardzo wartościowe czy luksusowe, jesteśmy skłonni płacić znacznie więcej niż wynikałoby to z realnego kosztu wytworzenia.

Te reguły mogą być używane świadomie przez marketerów i napastników, ale także podświadomie przez osoby, które intuicyjnie nauczyły się, co działa na innych.

Komunikacja werbalna i niewerbalna

W dalszej części wykładu prowadzący przechodzi do komunikacji interpersonalnej. Na jednym ze slajdów rozróżnia komunikację werbalną (opartą na słowie) i niewerbalną (mimikę, gesty, kontakt wzrokowy, postawę ciała) [tutaj wstawić slajd „Komunikacja interpersonalna”, strona 22 PDF].

Podkreśla, że podczas wykładu porozumiewa się z grupą głównie werbalnie, ale ogrom informacji płynie kanałem niewerbalnym. Co ważne, systemy informatyczne zaczynają tę niewerbalną komunikację analizować. Kamery i mikrofony mogą rejestrować:

* mimikę twarzy
* sposób patrzenia na ekran
* ton i tempo głosu
* odruchy ciała.

Na kolejnym slajdzie pojawia się zestaw grafik: smartfon, strona sklepu RTV, schemat rozpoznawania twarzy i osoba patrząca w ekran [tutaj wstawić slajd z iPhonem, stroną sklepu i fragmentami kodu, strona 23 PDF].

Algorytmy uczą się interpretować:

* czy ktoś reaguje entuzjastycznie
* czy się nudzi
* czy jest zdenerwowany, przygnębiony albo agresywny.

Przykład z telefonu kolegi

Prowadzący opowiada anegdotę: jego kolega testował asystenta AI w nowym telefonie. Początkowo rozmowa była neutralna, ale potem kolega zaczął „testować odporność” AI, używając coraz bardziej agresywnego języka. W pewnym momencie system:

* samodzielnie zadzwonił na linię pomocy dla osób zachowujących się agresywnie w Stanach Zjednoczonych
* połączył użytkownika z realnym konsultantem.

To pokazuje, że:

* algorytmy nie tylko rozumieją słowa, ale też próbują interpretować stan emocjonalny użytkownika
* duże platformy wprowadziły funkcje wykrywania np. zachowań samobójczych czy autoagresywnych i przekierowywania do pomocy psychologicznej.

Jednocześnie istnieje ryzyko nadużyć, jeśli taki system zostanie wykorzystany do celowego „podkręcania” emocji.

---

8. Czynnik ludzki w bezpieczeństwie informacji

Działania celowe i niecelowe

Prowadzący wielokrotnie podkreśla, że czynnik ludzki jest kluczowy w bezpieczeństwie i można go podzielić na dwa obszary:

* działania celowe, czyli świadome łamanie zasad, sabotaż, oszustwa
* działania niecelowe, czyli błędy, brak wyobraźni, nieuważność.

Dlatego, jeśli w procesie biznesowym da się usunąć człowieka z roli krytycznej dla bezpieczeństwa, warto to zrobić. Przykłady:

* automatyczne blokady wysyłania maili do dużych grup klientów z pola „Do” zamiast „UDW”
* automatyczne wymuszanie silnych haseł i okresowej zmiany, zamiast polegania na samodyscyplinie użytkownika.

Problemy w działach HR

Działy rekrutacji i HR muszą dostosowywać się do nowych pokoleń pracowników (Gen Z i młodsi). Często wybierają administratorów czy osoby odpowiedzialne za bezpieczeństwo na podstawie certyfikatów, a nie cech psychologicznych. Tymczasem:

* dwie osoby mogą mieć podobne kompetencje techniczne, ale zupełnie inne predyspozycje do roli zaufanej
* podatności emocjonalne, takie jak silna zazdrość, impulsywność czy podatność na wpływ, mogą być wykorzystane w ataku socjotechnicznym.

Gamifikacja i Pokemon Go

Na jednym z ulubionych slajdów prowadzącego pojawia się przykład gry Pokemon Go. Idea:

* żeby „zwerbować” agenta do fotografowania obiektów w terenie, wystarczy dać mu grę, w której za robienie zdjęć w określonych lokalizacjach dostaje punkty
* dzieci lub młodzi ludzie, pochłonięci grą, będą wchodzić w strefy, do których normalnie dostęp byłby ograniczony lub mniej prawdopodobny
* w ten sposób można zebrać zdjęcia miejsc, do których nawet kamery Google Street View nie zaglądają.

Koszt dla „werbującego” jest minimalny: punkty w grze są wirtualne, a zużyty prąd na serwerach jest niewielki.

Typowe błędy użytkowników i pracowników

Na innym slajdzie przedstawiono tabelę różnych typów zagrożeń i podatności, obejmującą m.in.:

* wirusy, robaki sieciowe, konie trojańskie
* nieuprawnione logowanie
* podsłuch, inżynierię społeczną, szpiegostwo
* ataki DDoS, skasowanie danych
* naruszenie procedur bezpieczeństwa
* awarie łączy i urządzeń [tutaj wstawić slajd z tabelą z kategoriami podatności, strona 24 PDF].

To pokazuje, jak szeroki jest obszar potencjalnych problemów. Prowadzący dodaje, że podatności mogą się pojawić także w miejscach pozornie prostych, np. w zaprojektowaniu klamki tak, że mechanizm bezpieczeństwa jest na zewnątrz zamiast w środku.

Na kolejnym slajdzie (z charakterystykami użytkowników wg Mediarecovery) opisane są humorystycznie różne typy potencjalnych pracowników, np. „Aktualizator”, „Antysystemowy anarchista”, „Cichociemny guerilla”, „Maniak pobieracz” itd. [tutaj wstawić slajd z listą charakterystyk użytkowników, strona 25 PDF]. Każdy typ wiąże się z innymi ryzykami:

* osoba obsesyjnie aktualizująca programy może instalować niesprawdzone wersje
* „maniak pobieracz” może zapełnić system nielegalnym lub zainfekowanym oprogramowaniem
* „operator szalonej maszyny” może eksperymentować na produkcyjnych systemach.

Przykład: pracownik Krzysztof i masowa wysyłka maili

Opisany został przypadek z Idea Banku, gdzie pracownik pan Krzysztof wysłał mail do wielu klientów, używając niewłaściwego pola adresata. Zamiast ukrytych kopii (UDW) użył pola „Do”, przez co każdy klient zobaczył adresy mailowe wszystkich pozostałych. Możliwe scenariusze:

* był nowym pracownikiem i nie przeszedł szkolenia
* przeszedł szkolenie, ale go nie zrozumiał lub zlekceważył
* pracował wcześniej z małą grupą współpracowników, gdzie używanie tego pola było normą i przeniósł nawyk na kontakt z klientami.

Pytanie „czyja to wina?” prowadzi do wniosku, że odpowiedzialność ponoszą także informatycy i projektanci systemu, ponieważ:

* można było technicznie zablokować użycie pola „Do” przy wysyłce do dużej grupy adresatów
* można było automatycznie zamieniać grupowe wysyłki na UDW lub wysyłkę indywidualną.

---

9. Przykłady incydentów z bankami i instytucjami nadzorującymi

Atak na klientów BZ WBK i zmiana autoryzacji przelewów

Na jednym ze slajdów pokazano przykładową wiadomość phishingową wysłaną do klientów banku BZ WBK (obecnie Santander) [tutaj wstawić slajd z mailem o blokadzie konta BZWBK24, strona 26 PDF]. Wiadomość informowała o rzekomej blokadzie konta i zawierała link do strony łudząco podobnej do prawdziwej strony banku. Po kliknięciu użytkownik:

* przechodził na fałszywą stronę logowania
* wpisywał login i hasło
* później proszono go nawet o dane karty płatniczej.

Atak był o tyle dziwny, że BZ WBK miał już wtedy dwuskładnikową autoryzację transakcji. Sam login i hasło nie wystarczyłyby, aby wykonać przelew. Motyw ataku wyjaśnia kolejny slajd, na którym cytuje się komunikat banku [tutaj wstawić slajd z oświadczeniem BZ WBK dot. zmiany autoryzacji Przelew24, strona 27 PDF].

Bank wprowadził w 2015 roku zmianę ustawień usługi Przelew24:

* opcja „wymagaj potwierdzenia transakcji kodem SMS lub tokenem” była wcześniej włączona
* po aktualizacji systemu wszystkim klientom ustawiono domyślnie „nie”.

Oznaczało to, że można było wykonywać płatności internetowe do kwoty 10 000 zł bez dodatkowego potwierdzenia. Z perspektywy bezpieczeństwa:

* ktoś z działu IT źle zaprojektował migrację ustawień
* zamiast ustawić domyślnie maksymalny poziom bezpieczeństwa, ustawił najniższy
* powstała poważna podatność, którą atakujący mogli wykorzystać.

Prowadzący wskazuje, że jest to klasyczny przykład braku wyobraźni i niedostatecznego przeszkolenia personelu technicznego w zakresie bezpieczeństwa.

mBank i skrypt trackera w części zalogowanej

Kolejny przykład dotyczy mBanku. Na jednym ze slajdów widać zrzut ekranu z zalogowanej bankowości internetowej i fragment żądania HTTP wskazujący na wczytywanie pliku GIF z domeny hit.gemius.pl [tutaj wstawić slajd z panelem mBanku i żądaniem do gemius.pl, strona 28 PDF].

mBank miał w części przeznaczonej dla zalogowanych klientów osadzony skrypt zewnętrznej firmy analitycznej (Gemius). To niedopuszczalne, ponieważ:

* w części zalogowanej powinny znajdować się jedynie zasoby z domeny banku
* każdy zewnętrzny skrypt może potencjalnie wyciekać informacje o sesji, ruchu i zachowaniu użytkownika.

Na kolejnym slajdzie bank tłumaczy, że:

* dane były wysyłane w formie zanonimizowanej
* nie istniało zagrożenie dla bezpieczeństwa środków klientów
* skrypty były testowane przed wdrożeniem przez zewnętrznego audytora [tutaj wstawić slajd z odpowiedzią mBanku, strona 29 PDF].

Niezależnie od intencji, sam fakt obecności zewnętrznego trackera w panelu transakcyjnym jest poważnym naruszeniem dobrych praktyk bezpieczeństwa.

KNF, brak szyfrowania i infekcja serwisu

Ostatni przykład dotyczy Komisji Nadzoru Finansowego (KNF). Prowadzący wspomina okres, gdy serwis KNF nie używał połączeń szyfrowanych HTTPS. W tym czasie na stronę wstrzyknięto złośliwe skrypty. Na finalnym slajdzie widać fragment kodu infekującego, listę hashy zainfekowanych plików oraz adresy IP serwerów, z którymi kontaktowało się złośliwe oprogramowanie [tutaj wstawić slajd z kodem z serwisu knf.gov.pl i adresami IP, strona 30 PDF].

Skutek:

* pracownicy banków pobierający dokumenty z serwisu KNF mogli ściągać zainfekowane pliki
* z punktu widzenia użytkownika wydawało się, że łączy się bezpośrednio z serwerem KNF, ale sesja była przekierowywana przez serwery w Chinach
* dopiero analiza ruchu w narzędziach typu Wireshark ujawniała ten fakt.

Przypadek ten pokazuje, że:

* nawet instytucje nadzorcze mogą mieć poważne podatności
* brak szyfrowania i wstrzykiwanie skryptów to podatność nie tylko techniczna, ale i reputacyjna.

---

10. VPN, blokowanie trackerów i praktyczne problemy

W dyskusji z salą pojawia się temat VPN-ów i blokowania trackerów. Prowadzący podkreśla, że:

* niektóre przeglądarki i usługi VPN oferują blokowanie reklam oraz trackerów
* zbyt agresywne blokowanie może jednak uniemożliwić działanie niektórych serwisów, zwłaszcza streamingowych.

Przykłady:

* serwisy typu Netflix mają listy znanych końcowych adresów IP popularnych VPN-ów. Jeśli wykryją, że łączymy się z takiego adresu, mogą odmówić odtwarzania treści lub zażądać „sieci domowej”.
* serwisy rządowe często blokują dostęp przez VPN, jeśli nie mogą zidentyfikować geograficznie użytkownika.

Prowadzący używa VPN-ów także po to, aby testować ich szczelność. Zdarza się, że:

* wersja VPN, która początkowo nie „przeciekała”, po aktualizacji zaczyna przepuszczać zapytania DNS poza tunel
* wtedy serwisy rządowe mogą wykryć niespójność i całkowicie zablokować stronę (pusta strona).

Padł przykład komercyjnych rozwiązań (np. antywirus z dodatkiem VPN kupiony przez Nortona), które są mocno nastawione na profilowanie użytkowników i zbieranie danych telemetrycznych na potrzeby strojenia systemów bezpieczeństwa.

---

11. Analiza ryzyka, wartość informacji i model ISO/OSI

W dalszej części wykładu prowadzący odnosi się do standardu PN-ISO/IEC 27001, który opisuje, jak budować system zarządzania bezpieczeństwem informacji. W centrum tego podejścia znajduje się pojęcie „aktywa informacji”.

Informacja jako aktywo

W kontekście bezpieczeństwa:

* aktywem jest informacja lub zestaw danych
* aktywo ma wartość dla firmy, ale może mieć również inną, często większą, wartość na rynku.

Zespół ds. polityki bezpieczeństwa powinien więc analizować nie tylko znaczenie informacji wewnątrz organizacji, ale także jej potencjalną wartość dla podmiotów zewnętrznych. Może się okazać, że:

* dane, które dla firmy są mało istotne, na rynku mają wysoką cenę
* organizacja jest najsłabszym ogniwem w łańcuchu ochrony tych danych
* atakujący wybierze ją jako cel, bo koszt przełamania zabezpieczeń jest niższy niż potencjalna korzyść.

Ryzyko to funkcja:

* wartości aktywa
* podatności, które umożliwiają atak
* prawdopodobieństwa i potencjalnej skali szkód.

W analizie trzeba brać pod uwagę, że:

* jeśli koszt wykorzystania podatności przewyższa wartość informacji, atakujący wybierze inny cel
* w atakach ukierunkowanych na konkretną organizację ten rachunek może być mniej ważny, ale i tak wpływa na wybór wektora ataku.

Warstwowy model zabezpieczeń (ISO/OSI)

Prowadzący przypomina też, że mamy do dyspozycji siedem warstw modelu ISO/OSI. Większość implementacji bezpieczeństwa skupia się na warstwie aplikacji (warstwa 7) i najwyżej na warstwie transportowej (np. TLS w HTTPS). Tymczasem:

* podatności mogą występować na każdej warstwie, od fizycznej po aplikacyjną
* jeśli zabezpieczamy tylko jedną warstwę, pojedyncza luka może spowodować poważny incydent.

Zachęca do podejścia „defence in depth”, czyli nakładania kilku warstw zabezpieczeń:

* fizyczne zabezpieczenia dostępu do sprzętu
* filtrowanie na poziomie sieci (firewalle, segmentacja)
* mechanizmy w systemach operacyjnych (uprawnienia, izolacja procesów)
* bezpieczne konfiguracje serwerów i usług
* poprawnie zaprojektowane aplikacje, walidacja danych, silne uwierzytelnianie.

---

12. Przykład incydentu Santander i wpływ na giełdę

Prowadzący nawiązuje do niedawnego incydentu z bankiem Santander i sugeruje, że na incydenty bezpieczeństwa trzeba patrzeć szerzej niż tylko z perspektywy technicznej.

Kontekst:

* w maju austriacki bank Erste był zainteresowany zakupem akcji Santandera
* wartość pakietu była liczona w miliardach euro
* niedługo później nastąpił atak na klientów i naruszenie bezpieczeństwa, przy jednoczesnej informacji o pozytywnej opinii Komisji Europejskiej w sprawie przejęcia.

Możliwy scenariusz:

* ktoś chciał wpłynąć na kurs akcji, wywołując niepewność co do bezpieczeństwa banku
* nawet 1 proc. różnicy w cenie przy tak dużym wolumenie akcji daje ogromny zysk lub stratę.

Jest to przykład, jak incydent bezpieczeństwa, który z perspektywy klientów oznaczał stratę kilku milionów złotych, może być w rzeczywistości „narzędziem” do rozegrania znacznie poważniejszych interesów finansowych.

---

13. Cyfrowa tożsamość w smartfonie i problem kradzieży urządzenia

Na końcu wykładu pojawia się temat pełnej tożsamości cyfrowej w smartfonie. Wyobrażamy sobie sytuację, w której:

* telefon zawiera wszystkie nasze dane: bankowość, e-dowód, podpis elektroniczny, hasła
* telefon zostaje skradziony.

Prowadzący pyta studentów, jak wygląda procedura w takiej sytuacji. Padają odpowiedzi:

* skorzystać z funkcji „Find my iPhone” lub odpowiednika na Androidzie, oznaczyć urządzenie jako skradzione, zablokować je zdalnie
* zrobić to z poziomu przeglądarki na innym komputerze lub z telefonu znajomego.

Kluczowe pytanie brzmi: jak się uwierzytelniasz do tego systemu, gdy stracisz jedyne urządzenie?

* jeśli masz tylko jedno urządzenie, które zawiera jednocześnie mechanizm logowania i drugi składnik, tracisz wszystko naraz
* lepszym rozwiązaniem jest posiadanie niezależnego drugiego czynnika, np. innego urządzenia lub sprzętowego tokena.

Prowadzący zwraca uwagę, że:

* dwa urządzenia naraz zgubić jest trudno
* warto przemyśleć, czy nie lepiej wydać drobne pieniądze (np. na eSIM w zegarku, drugi telefon, token), niż później wydawać znacznie więcej na „tabletki na uspokojenie”.

---

14. Podsumowanie ogólne

Najważniejsze idee z wykładu można zebrać w kilku zdaniach:

* Dane użytkowników są podstawą współczesnej gospodarki cyfrowej. Wykorzystywane są zarówno przez firmy, jak i państwo.
* Big Data pozwala optymalizować serwisy, projektować produkty, ustalać ceny i monitorować cykl życia oprogramowania, ale jednocześnie tworzy ogromny potencjał nadużyć.
* Mechanizmy reklamowe w sieci zamieniają użytkownika w towar. W ułamku sekundy odbywa się aukcja naszego profilu, oparta na cookies, trackerach, DNS cookies i pikselach śledzących.
* Nawet serwisy publiczne i zdrowotne wykorzystują komercyjne trackery, co oznacza profilowanie obywateli w bardzo wrażliwych obszarach.
* Socjotechnika opiera się na uniwersalnych regułach psychologicznych, które można wykorzystać w listach, mailach, rozmowach telefonicznych, a wkrótce także w fałszywych rozmowach wideo.
* Czynnik ludzki pozostaje najsłabszym elementem bezpieczeństwa. Błędy pracowników banków, informatyków czy urzędników mogą mieć takie same skutki jak zaawansowane ataki hakerskie.
* Analiza ryzyka musi brać pod uwagę nie tylko wartość danych dla organizacji, ale także ich wartość rynkową i możliwości atakującego.
* Ochrona informacji wymaga podejścia wielowarstwowego, z wykorzystaniem wszystkich warstw modelu ISO/OSI, oraz mądrego zarządzania tożsamością cyfrową i urządzeniami.

Ta notatka celowo rozbudowuje i dopowiada wątki z transkrypcji i slajdów, tak aby osoba nie znająca wcześniej tematu mogła zrozumieć, jak wszystkie elementy wykładu się ze sobą łączą: od kas fiskalnych i KSeF, przez ciasteczka i piksele śledzące, po psychologię socjotechniki i realne incydenty w bankach oraz instytucjach publicznych.
