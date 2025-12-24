# Claude Sonnet 4.5 Thinking - Run 3

Token count: 26916
Word count: 10624
Character count: 75705

---

# NOTATKA Z WYKŁADU: BIG DATA, BEZPIECZEŃSTWO DANYCH I INŻYNIERIA SPOŁECZNA

## WPROWADZENIE DO PRZETWARZANIA DUŻYCH ZBIORÓW DANYCH

Wykład rozpoczyna się od fundamentalnego zagadnienia współczesnego świata cyfrowego: przetwarzania ogromnych ilości danych, które są generowane, gromadzone i wykorzystywane w różnorodnych celach. Big Data, czyli duże zbiory danych, stanowią dziś zasadniczy zasób dla przedsiębiorstw, instytucji publicznych oraz organizacji zajmujących się analizą zachowań użytkowników.

### Podstawowe zastosowania Big Data

Dane gromadzone na masową skalę znajdują wielorakie zastosowanie. Pierwszym z omawianych przykładów jest optymalizacja serwisów internetowych. Firmy wykorzystują zebrane informacje o zachowaniach użytkowników, aby zwiększyć szybkość i responsywność swoich platform. Chodzi tu nie tylko o techniczne usprawnienia, ale przede wszystkim o to, jak szybko użytkownik uzyskuje potrzebne mu informacje. Im szybsza i bardziej intuicyjna jest interakcja z serwisem, tym większa szansa, że użytkownik pozostanie na stronie, dokona zakupu lub skorzysta z oferowanych usług.

Kolejnym ważnym zastosowaniem jest obserwacja i sprzężenie zwrotne z mediami społecznościowymi oraz wyszukiwarkami internetowymi. Współczesne przedsiębiorstwa monitorują, co użytkownicy piszą, czego szukają, jakie treści udostępniają i komentują. To wszystko służy nie tylko lepszemu poznaniu klientów, ale również optymalizacji produktów, które jeszcze nie istnieją. Wykładowca podaje fascynujący przykład: firma może stworzyć atrakcyjną reklamę produktu, którego jeszcze fizycznie nie ma, a który w obecnych warunkach technologicznych nie jest nawet możliwy do wyprodukowania. Celem jest sprawdzenie, jaki będzie feedback odbiorców. Na podstawie reakcji użytkowników w mediach społecznościowych, liczby zapytań w wyszukiwarkach oraz komentarzy można określić skalę przyszłej produkcji, a nawet optymalną cenę produktu w różnych regionach geograficznych.

Gdy produkt już powstanie i trafi na rynek, feedback użytkowników nadal odgrywa kluczową rolę. Umożliwia on nadzorowanie całego cyklu życia produktu, zwłaszcza tego powiązanego z oprogramowaniem. Gdyby każde oprogramowanie miało być przetestowane w 100%, nigdy nie opuściłoby fabryki czy serwisów programistycznych. W praktyce oprogramowanie jest testowane na określonym, akceptowalnym poziomie, a następnie trafia do użytkowników. Niedokładności, błędy czy podatności związane z bezpieczeństwem ujawniają się dopiero w trakcie rzeczywistego użytkowania. Dzięki mechanizmom zbierania informacji zwrotnych producenci mogą wcześniej zareagować na pojawiające się problemy, zwłaszcza te krytyczne, które użytkownicy odczuwają najbardziej. Mogą to być błędy związane z degradacją jakości podzespołów sprzętowych lub takie, które powodują zawieszanie się urządzenia.

### Przykłady zaawansowanych zastosowań

Wykładowca wspomina o wyszukiwarkach takich jak Yandex, które oferują wyszukiwanie nie tylko tekstowe, ale również oparte na obrazach. Użytkownik może wrzucić zdjęcie, a system znajdzie podobne obrazy w sieci, które zostały wcześniej zaindeksowane. Tego typu funkcjonalność jest dostępna również w Google. Pokazuje to, jak bardzo zaawansowane stały się możliwości przetwarzania danych wizualnych i jak łatwo można teraz porównywać, grupować i analizować ogromne zbiory zdjęć i grafik.

**[Wstaw: 0__3_.pdf - strona 3 (slajd 161)]**

Ten slajd ilustruje przykład algorytmu DARPA do przeszukiwania zdjęć według cech. Obrazuje skalę możliwości analizy wizualnej danych i pokazuje, jak zaawansowane techniki są wykorzystywane do identyfikacji obiektów, osób czy wzorców na zdjęciach.

## ZMIANY W ORDYNACJI PODATKOWEJ I JEDNOLITY PLIK KONTROLNY (JPK)

Jednym z obszarów, gdzie wykorzystanie Big Data znalazło szczególnie znaczące zastosowanie, jest administracja skarbowa. Wykładowca zwraca uwagę, że slajd dotyczący tego tematu powstał w latach 2018-2019, ale wiele zmian nastąpiło jeszcze później. Gromadzenie danych z różnych obszarów gospodarki wymusiło zmiany w polskiej ordynacji podatkowej.

**[Wstaw: 0__3_.pdf - strona 4 (slajd 162)]**

Slajd przedstawia Jednolity Plik Kontrolny (JPK) oraz podmioty zobowiązane do jego stosowania. Początkowo JPK obejmował różne rodzaje plików: z danych ksiąg rachunkowych, wyciągów bankowych, z magazynów, z ewidencji zakupu i sprzedaży VAT, z faktur VAT oraz z podatkowej księgi przychodów i rozchodów. System ten miał za zadanie umożliwić organom skarbowym dostęp do szczegółowych danych finansowych firm.

Mankamentem pierwotnej wersji JPK było to, że firmy wysyłały te pliki kontrolne raz na miesiąc. Oznaczało to, że Ministerstwo Finansów nie miało możliwości weryfikacji danych w czasie rzeczywistym. Dopiero po zakończeniu miesiąca, gdy firma przesyłała plik, organ skarbowy mógł go przeanalizować. Taka sytuacja nie pozwalała na szybką reakcję w przypadku wykrycia nieprawidłowości czy podejrzenia oszustw podatkowych.

### Wprowadzenie Krajowego Systemu e-Faktur (KSeF)

Ograniczenia pierwotnego systemu JPK skłoniły Ministerstwo Finansów do stworzenia bardziej zaawansowanego rozwiązania. Od 1 stycznia (w momencie wykładu system był już w fazie wdrażania lub niedawno wszedł w życie) funkcjonuje Krajowy System e-Faktur (KSeF). Jest to system, który działa w czasie rzeczywistym. Oznacza to, że w momencie kliknięcia przycisku wystawiającego fakturę, dokument ten jest automatycznie przesyłany do systemu Ministerstwa Finansów.

Dzięki temu organ skarbowy ma natychmiastowy wgląd we wszystkie transakcje. Co więcej, system umożliwia zestawianie powiązań pomiędzy przepływem towarów w obrębie faktur. Jeśli firma A wystawia fakturę dla firmy B, a następnie firma B wystawia fakturę dla firmy C, system może śledzić cały łańcuch dostaw i płatności. Ma to na celu uszczelnienie systemu podatkowego i ograniczenie możliwości wyłudzeń VAT oraz innych oszustw. Choć zmiany te rodzą pewne kontrowersje dotyczące prywatności i obciążenia przedsiębiorców dodatkowymi obowiązkami, wykładowca wskazuje, że w praktyce system ten jest już funkcjonalny i rzeczywiście działa na bieżąco.

## E-PARAGON I PRZYSZŁOŚĆ MONITOROWANIA ZAKUPÓW

**[Wstaw: 0__3_.pdf - strona 5 (slajd 163)]**

Ten slajd zatytułowany „BIG DATA – możliwości – jutro może zaskoczyć?" ilustruje hipotetyczny (choć coraz bardziej realny) scenariusz związany z e-paragonem. Wykładowca podkreśla, że ten slajd powstał 5-6 lat temu (czyli około 2018-2019 roku), a jego przewidywania zaczynają się sprawdzać.

Wyobraźmy sobie sytuację: klient A i klient B kupują czekoladę. Klient A może ją kupić taniej, powiedzmy za 6 złotych, podczas gdy klient B płaci 10 złotych. Różnica wynosi 4 złote. Sześć lat temu, gdy wykładowca tworzył ten slajd, nie przewidywał, że ceny czekolady rzeczywiście wzrosną do takiego poziomu. Jednak, jak sam zauważa z przekąsem, cena zaczyna się zgadzać.

Idąc dalej z tym przykładem: w styczniu, lutym, marcu i kwietniu klient może zobaczyć na swoim koncie odpowiednie zestawienie w związku z rozliczeniem PIT. I tu pojawia się prowokacyjna myśl: czy jeśli klient otrzymuje produkt taniej, to de facto nie sprzedaje swoich danych? Czy nie wykonuje jakiejś formy pracy polegającej na przekazywaniu informacji o sobie? Oczywiście, gdyby taka zniżka była powszechna dla wszystkich klientów bez żadnych warunków, Ministerstwo Finansów nie miałoby podstaw do interpretacji, że doszło do transakcji pracy za dane. Jednakże, jeśli system byłby zróżnicowany i wybrani klienci otrzymywaliby zniżki w zamian za udostępnienie szczegółowych danych o swoich zakupach, mogłoby się pojawić pytanie: czy nie powinno się to traktować jako przychód podlegający opodatkowaniu?

**[Wstaw: 0__3_.pdf - strona 6 (slajd 164)]**

Kolejny slajd kontynuuje ten wątek. Wykładowca podkreśla, że e-paragon to nowa, bezpieczna usługa e-administracji, która jest wspólnym projektem Ministerstwa Finansów oraz Ministerstwa Rozwoju i Technologii. System ten jest przedstawiany jako wygodny zarówno dla sprzedawcy, jak i klienta. E-paragon funkcjonuje w kasach wirtualnych, nie wymaga fizycznego wystawiania i wydawania papieru, a drukowanie jest możliwe w systemie online. Co istotne, Ministerstwo Finansów nie będzie śledzić procesu przesyłania e-paragonu klientowi w czasie rzeczywistym.

Dodatkowo, system dopuszcza możliwość wydawania paragonów w postaci elektronicznej, tzw. e-paragonów. Dzięki temu klient może wybierać, czy chce otrzymywać paragon papierowy, czy też woli wersję elektroniczną.

Wykładowca jednak zauważa, że w trakcie wprowadzania e-paragonu odbyły się "dosyć duże targi" dotyczące dostępu do danych, które są zbierane. Dane o zakupach konsumentów są bezcenne dla banków, które mogą na ich podstawie oceniać zdolność kredytową klientów. Są również cenne dla marketów i firm organizujących sprzedaż, ponieważ pozwalają na precyzyjne targetowanie reklam i ofert. Dla Ministerstwa Finansów to z kolei dodatkowe źródło informacji o obrotach gospodarczych, które może być również przedmiotem handlu z dużymi firmami technologicznymi (Big Techy). Wykładowca podejrzewa, że w grze są bardzo duże pieniądze związane z tym, jakie dane w jakiej szczegółowości mogą zostać sprzedane lub udostępnione zewnętrznym podmiotom.

Obecnie klienci najczęściej nie są świadomi skali gromadzenia tych danych i ich późniejszego wykorzystania. Wykładowca podkreśla, że studenci jako przyszła kadra techniczna powinni trzymać rękę na pulsie i obserwować, jak ewoluuje technologia oraz jak zmieniają się praktyki związane z gromadzeniem i przetwarzaniem danych.

## EWOLUCJA INTERNETU I POJAWIENIE SIĘ WWW

Przechodząc do nieco szerszej perspektywy historycznej, wykładowca wspomina o swoich początkach z internetem. Pierwotnie internet to był tekst. Pamiętając wczesne lata istnienia sieci, wspomina program Gopher, który dawał możliwość ściągania plików, jeszcze zanim popularność zdobyła usługa FTP (File Transfer Protocol).

Po około 4-5 latach od początków internetu pojawiło się WWW (World Wide Web). To było przełomowe wydarzenie, które spowodowało ożywienie w sieci. Powstały strony internetowe, które zaczęły szybko rozwijać swoje funkcjonalności. Te funkcjonalności rozwinęły się tak intensywnie, że zaczęły tworzyć własne, niezależne byty. W tej chwili mamy całe platformy sprzedażowe, które są osobnymi firmami wyspecjalizowanymi w obszarach, które kiedyś były tylko dodatkiem do zwykłej strony internetowej. Przykładem mogą być platformy e-commerce, systemy płatności online, serwisy rezerwacyjne czy portale społecznościowe.

**[Wstaw: 0__3_.pdf - strona 7 (slajd 165)]**

Ten slajd pokazuje architekturę serwisów w sieci, ilustrując złożoność współczesnej infrastruktury internetowej.

## REAL-TIME BIDDING (RTB) I AUKCJE UŻYTKOWNIKÓW

Skoro już jesteśmy przy tematyce sprzedaży i platform internetowych, wykładowca przechodzi do kluczowego zagadnienia współczesnego marketingu online: Real-Time Bidding (RTB), czyli licytacji w czasie rzeczywistym. Otóż każdy użytkownik wchodzący na stronę internetową staje się towarem. Gdy otwieramy przeglądarkę i wchodzimy na jakiś portal, w tle toczy się aukcja, która trwa około 200 milisekund.

### Mechanizm Real-Time Bidding

Jak działa ten mechanizm? Z jednej strony mamy reklamodawców, którzy chcą dotrzeć ze swoją reklamą do odpowiednio sprofilowanych użytkowników. Z drugiej strony istnieją tzw. brokerzy danych (data brokers), którzy gromadzą informacje o użytkownikach i tworzą ich profile. Gdy użytkownik wchodzi na stronę, broker danych identyfikuje go (np. na podstawie ciasteczek, adresu IP, danych przeglądania) i określa, do jakiego segmentu należy: wiek, płeć, zainteresowania, historia zakupów, zachowania w sieci itp.

W ciągu tych 200 milisekund odbywa się aukcja. Różni reklamodawcy składają oferty (bidy) na możliwość wyświetlenia swojej reklamy temu konkretnemu użytkownikowi. Reklamodawca określa, ile jest skłonny zapłacić za wyświetlenie reklamy użytkownikowi o określonym profilu. Jeśli profil użytkownika bardzo dobrze pasuje do grupy docelowej reklamodawcy, cena rośnie. Jeśli dopasowanie jest mniejsze, ale wciąż akceptowalne, cena jest niższa. Gdy kilku reklamodawców zainteresowanych jest tym samym użytkownikiem, prowadzą oni między sobą szybką aukcję, a ten, kto zaoferuje najwięcej, wygrywa i jego reklama zostaje wyświetlona na stronie.

**[Wstaw: 0__3_.pdf - strona 8 (slajd 166)]**

Ten slajd ilustruje proces ustalania profilu poszukiwanego klienta, tzw. look-alike. Reklamodawca najpierw identyfikuje swoich najlepszych klientów, a następnie szuka w sieci użytkowników o podobnym profilu.

**[Wstaw: 0__3_.pdf - strona 9 (slajd 167)]**

Kolejny slajd pokazuje, jak w praktyce wygląda RTB (Real-Time Bidding) w ciągu milisekund w sieci. Gdy użytkownik (lewy użytkownik/użytkowniczka na schemacie) wchodzi na stronę internetową, przeglądarka wysyła zapytanie. To zapytanie trafia do platformy podaży (SSP – Supply-Side Platform), która zarządza przestrzenią reklamową na stronie. Następnie zapytanie trafia do serwera reklam wymiany oraz do platformy popytowej (DSP – Demand-Side Platform), która agreguje zapytania reklamodawców. DSP komunikuje się z agencją mediową, która reprezentuje reklamodawcę. Tam następuje ocena wartości danego wyświetlenia reklamy dla tego konkretnego użytkownika. Jeśli jest to wartościowy prospect, agencja składa odpowiednio wysoką ofertę. Informacja wraca przez DSP do giełdy reklam, tam rozstrzyga się aukcja i zwycięska reklama jest przesyłana z powrotem przez SSP do strony, gdzie użytkownik ją widzi. Cały ten proces odbywa się w ułamku sekundy.

**[Wstaw: 0__3_.pdf - strona 10 (slajd 168)]**

Ten slajd pokazuje bardziej szczegółowy schemat licytacji na giełdzie reklam (Real-Time Bidding). Zapytanie wysyłane na giełdę reklam zawiera najczęściej: identyfikator użytkownika, jego płeć, rok urodzenia, numer IP, lokalizację i zainteresowania oraz link, który może ujawnić, z jakiej strony przychodzi użytkownik albo treść wyszukiwania, która doprowadziła go na tę stronę, wraz z nadaną stroną kategorią. Giełda (na schemacie środkowy element) przesyła te informacje do DSP (Demand-Side Platform), która odpowiada ofertą cenową (na przykład $0.005). Następnie DMP (Data Management Platform) może dostarczać dodatkowych danych o użytkowniku, aby jeszcze lepiej go sprofilować. Cały proces jest bardzo dynamiczny i odbywa się w czasie rzeczywistym.

Wykładowca podkreśla, że kwoty, o których mówimy, mogą wydawać się niewielkie: pięć tysięcznych dolara za jedno wyświetlenie. Ale ilość kliknięć oraz odwiedzin powoduje, że dla serwisu to już jest znacząca kwota. Serwisy zarabiają na reklamach właśnie dzięki ogromnej skali.

**[Wstaw: 0__3_.pdf - strona 11 (slajd 169)]**

Kolejny slajd pokazuje rozbudowany schemat całego ekosystemu RTB. Widzimy tu:
- Po lewej stronie: Użytkownika/Użytkowniczkę
- Następnie Przeglądarkę
- Stronę internetową (wydawca)
- Platformę podaży (SSP – Supply-Side Platform), która na zlecenie wydawcy wystawia na giełdzie reklamowej dane użytkownika na giełdzie reklam i zaprasza DSP do składania ofert w licytacji
- Giełdę reklam (Ad Exchange)
- Serwer reklam wymiany
- Platformę popytową (DSP – Demand-Side Platform) – tu zbierane są wyniki licytacji
- Agencję mediową, która pośredniczy pomiędzy reklamodawcami a platformami
- Reklamodawcę
- Brokera danych, który wymienia profil użytkownika z platformą zarządzania danymi (DMP – Data Management Platform), gdzie gromadzone są informacje o użytkownikach w celu profilowania

Wszystkie te elementy komunikują się ze sobą w czasie rzeczywistym, tworząc złożony ekosystem reklamy online.

### Znaczenie ciasteczek (cookies) w RTB

Do wspomagania tego procesu wykorzystywane są ciasteczka (cookies), które są osadzane na urządzeniach użytkowników. Wykładowca zaleca regularnie czyścić ciasteczka w przeglądarce, żeby nie pamiętała ona poprzednich sesji przeglądania, a także nie trzymać otwartych zbyt wielu kart naraz, aby ograniczyć możliwości śledzenia. Niestety, nie zawsze jest to proste. Niektóre strony w ogóle się nie wyświetlają, jeśli zablokujemy ciasteczka, albo zaczynają atakować okienkami, które zmuszają nas do poluzowania ustawień prywatności.

## CIASTECZKA (COOKIES) I ICH ROLA W ŚLEDZENIU UŻYTKOWNIKÓW

### Ciasteczka HTTP

To, co jest zbierane przez brokera danych i przekazywane reklamodawcom, obejmuje szereg informacji:
- Identyfikator użytkownika (może to być unikalny numer przypisany przez serwis lub broker danych)
- Płeć (jeżeli użytkownik kiedykolwiek ją podał lub została wywnioskowana)
- Rok urodzenia
- Numer IP
- Lokalizacja geograficzna (wywnioskowana z IP lub danych GPS, jeśli użytkownik korzysta z urządzenia mobilnego)
- Zainteresowania i historia przeglądania

Wykładowca podkreśla, że jeśli użytkownik chociaż raz poda prawdziwe dane w którymś z serwisów, to brokerzy mogą uzupełnić swoje bazy danymi z innych źródeł. Różne bazy ze sobą rozmawiają i wymieniają się informacjami. Wystarczy raz się "wysypać" z prawdziwymi danymi, a komplet informacji zostanie dosłany do profilu użytkownika, którym dysponują brokerzy. Dlatego tak istotne jest dbanie o to, co i gdzie udostępniamy.

Możemy próbować ograniczać gromadzenie danych, ale wymaga to od użytkownika świadomości i umiejętności technicznych. Nie każdy wie, jak odpowiednio skonfigurować przeglądarkę, zainstalować dodatki blokujące trackery, czy korzystać z VPN-ów. Po transakcji (czyli po wyświetleniu reklamy i ewentualnym kliknięciu) następuje synchronizacja danych pomiędzy brokerem danych a ciasteczkami, które są gromadzone na urządzeniu użytkownika. Ten update jest ciągły. Stąd naprawdę warto po zamknięciu kart w przeglądarce odpowiednio wyczyścić ciasteczka, ponieważ podmioty operujące na różnych stronach mogą zacząć wymieniać dane między sobą za pomocą tych ciasteczek.

**[Wstaw: 0__3_.pdf - strona 12 (slajd 170)]**

Ten slajd pokazuje proces synchronizowania ciasteczek (cookie syncing / matching). Po zakończonej licytacji identyfikator użytkownika, który był wystawiony na giełdzie reklam, trafia do zwycięzcy (DSP działającej na zlecenie reklamodawcy). Dzięki temu platforma DSP będzie mogła rozpoznać tego użytkownika w kolejnych licytacjach. Gdy użytkownik odwiedza przeglądarkę, SSP (Supply-Side Platform) przesyła żądanie cookie sync do przeglądarki wraz z identyfikatorem ID=123. Przeglądarka przesyła ten identyfikator do DSP z żądaniem przekierowania. DSP odpowiada, przypisując swój własny identyfikator ID=123. Następnie przeglądarka zapisuje ciasteczko od DSP i informuje o tym DMP (Data Management Platform). W ten sposób różne platformy synchronizują swoje identyfikatory użytkowników, co pozwala im śledzić tego samego użytkownika w różnych kontekstach i na różnych stronach.

Jeżeli ktoś jest zainteresowany szczegółami technicznymi ciasteczek, wykładowca poleca RFC 2965, który opisuje używanie ciasteczek w usługach HTTP. Może to być nawet ciekawy temat pracy dyplomowej.

**[Wstaw: 0__3_.pdf - strona 13 (slajd 171)]**

Slajd przedstawia dokument RFC 2965 (choć na slajdzie widać RFC 6265 i Obsoletes: 2965, co oznacza, że RFC 6265 zastąpił RFC 2965). Ten dokument to Internet Engineering Task Force (IETF) Request for Comments dotyczący mechanizmu zarządzania stanem HTTP (HTTP State Management Mechanism), czyli właśnie ciasteczek. Ciasteczka pozwalają serwerom HTTP przechowywać stan (tzw. cookies) na komputerach użytkowników, umożliwiając utrzymanie sesji pomiędzy kolejnymi zapytaniami HTTP, który jest protokołem bezstanowym. Choć ciasteczka mają wiele historycznych niedociągnięć związanych z bezpieczeństwem i prywatnością, pola Cookie i Set-Cookie są szeroko stosowane w internecie.

### Ciasteczka DNS

Co może być zaskakujące, ciasteczka to nie jest tylko domena usługi HTTP. Ciasteczka są osadzane również w przypadku DNS (Domain Name System). Wykładowca pyta: zdarzyło się państwu wpisać nazwę serwera zamiast numeru IP? Jeżeli wpisujemy nazwę domenową (np. www.example.com), to przeglądarka musi najpierw zapytać serwer DNS, aby dowiedzieć się, jaki adres IP kryje się pod tą nazwą. I właśnie podczas tej komunikacji z DNS również mogą być osadzane ciasteczka.

**[Wstaw: 0__3_.pdf - strona 14 (slajd 172)]**

Slajd przedstawia RFC 7873 dotyczący DNS Cookies (Domain Name System (DNS) Cookies). DNS Cookies to lekki mechanizm bezpieczeństwa transakcji DNS, który zapewnia ograniczoną ochronę serwerów i klientów DNS przed coraz bardziej powszechnymi atakami typu denial-of-service i amplifikacją/fałszerstwem lub zatruwaniem pamięci podręcznej przez atakujących spoza ścieżki. DNS Cookies są tolerancyjne dla NAT, NAT-PT (Network Address Translation – Protocol Translation) i anycast, a zatem mogą być stopniowo wdrażane. Ponieważ DNS Cookies są zwracane tylko na adres IP, z którego pierwotnie zostały odebrane, nie mogą być wykorzystywane do ogólnego śledzenia użytkowników internetu (to ważne zastrzeżenie).

**[Wstaw: 0__3_.pdf - strona 15 (slajd 173)]**

Ten slajd pokazuje przykład przechwycenia pakietu DNS z ciasteczkiem w programie Wireshark. Widzimy szczegóły wyszczególniające część, gdzie DNS przesyła ciasteczko. Mamy tu długi ciąg binarny, który reprezentuje to ciasteczko (DNS Cookies). Jest to sekwencja alfanumeryczna lub binarna, która zawiera informacje identyfikujące. Takie ciasteczka mogą być dosyć egzotyczne i mało znane przeciętnemu użytkownikowi, ale są rzeczywistym elementem komunikacji sieciowej.

## PIKSEL ŚLEDZĄCY I TELEMETRIA

Firmy mają tak silną chęć gromadzenia danych, że nie ograniczają się tylko do trackerów umieszczanych w kodzie JavaScript czy ciasteczek. Potrafią osadzać w treści stron niezależne obiekty, których jedynym celem jest telemetria. Wykładowca pokazuje fascynujący przykład: piksel śledzący.

Jest to jeden piksel (1x1 piksel) osadzony w treści strony. W "oszałamiającej" rozdzielczości – jeden piksel na jeden piksel jest praktycznie niewidoczny dla użytkownika. Jest to plik graficzny w formacie GIF, standardzie 89a, zawierający zaledwie 44 bajty. Mimo że jest to nic więcej niż pojedynczy punkt na ekranie, ma istotne znaczenie z punktu widzenia śledzenia.

44 bajty oznacza 44 razy 8 bitów, czyli 352 bity informacji. To daje teoretycznie ogromną liczbę możliwych kombinacji do przydzielania unikalnych identyfikatorów dla obserwowanych stron w sieci rozległej. Oznacza to, że jeżeli strona zostanie wczytana, niezależnie od tego, czy użytkownik coś kliknie, czy nie, sam fakt załadowania tego piksela powoduje odnotowanie wizyty.

Wykładowca przyznaje, że znalazł tego piksela na stronie Niebezpiecznika. W tamtym czasie (parę lat temu) Niebezpiecznik dużo pisał o tym, jak różne strony używają wyskakujących okienek i innych technik śledzących. Pomyślał wtedy: "zobaczymy, czy Niebezpiecznik rzeczywiście jest aż taki czysty". Przejrzał kod strony i znalazł właśnie ten GIF. Niebezpiecznik nie uwzględnił w swoich ostrzeżeniach dla klientów faktu, że tego typu telemetria występuje również u nich. Gdy piksel jest ładowany, odnotowywany jest bezpośrednio adres IP użytkownika oraz przypisana wartość serwisu, z którego piksel pochodzi. Gdyby użyć dwóch pikseli, zwiększyłaby się liczba możliwych kombinacji do identyfikacji. Drugi piksel mógłby być użyty do tego, aby umieścić go na każdym zagłębieniu strony i śledzić, które części tej strony użytkownik odwiedza i jak często. A to może być powiązane z zainteresowaniem określonym produktem czy treścią.

### Zastosowanie w wywiadzie gospodarczym

Dlaczego wykładowca o tym mówi? Po pierwsze, pracownicy firm nie są w próżni rzeczywistości, są także osobami prywatnymi. To znaczy, że to, co się dzieje w firmach, może być obserwowane przez pryzmat ich prywatnej aktywności w sieci. Jeżeli na przykład pracownik dostanie problem do rozwiązania, często zaczyna szukać rozwiązania w różnych miejscach w internecie. Co za tym idzie, to, czym się zajmują firmy, jest możliwe do odtworzenia. Jest to możliwe, ponieważ na poziomie pojedynczego pracownika czy grupy pracowników możemy zestawić nawet dosyć zaawansowane projekty, nad którymi ci pracownicy pracują.

Mamy tu bardzo proste narzędzie wywiadu gospodarczego. Kiedyś trzeba było wysłać osobę, ta osoba musiała się tam zakręcić, nawiązać kontakty, pociągnąć kogoś za język, żeby jakiś tajny materiał wyciągnąć. Tutaj jest znacznie taniej i prościej. Po prostu operujemy na zbiorze danych, który możemy zakupić od brokerów danych. Po zakupieniu takiej hurtowej ilości danych możemy je przetwarzać i analizować. Gdyby ktoś z państwa miał pomysł na biznes po skończeniu studiów i chciał zająć się wywiadem gospodarczym, to Big Data jest bardzo fajnym narzędziem do tego, aby dowiedzieć się o bardzo specyficznych projektach, które są w różnych firmach prowadzone. Można na przykład obserwować, jakich technologii zaczyna nagle szukać grupa pracowników z działu R&D danej firmy, i wywnioskować, że firma prawdopodobnie pracuje nad produktem wykorzystującym te technologie.

## SERWISY PUBLICZNE I TRACKERY

Przechodząc do innego, równie niepokojącego tematu, wykładowca skupia się na pewnym rozdźwięku logicznym. Otóż serwisy publiczne, które są finansowane z pieniędzy publicznych (czyli naszych podatków), wykonują telemetrię na nas w zakresie tego, co nas interesuje w tych serwisach. Powstał raport w 2019 roku, wykładowca nie jest pewien, czy jest jeszcze dostępny pod tym samym adresem, gdzie prześledzono różne kraje w Europie.

Prawdopodobnie inicjatorem była Francja. Kraje, które zostały najintensywniej przejrzane w zakresie serwisów posiadających trackery, to przede wszystkim Wielka Brytania, Francja, Włochy, Hiszpania i Niemcy. Z Polski nikogo nie było przy tworzeniu tego raportu, więc tylko dwa serwisy polskie zostały znalezione. Oczywiście to nie jest prawda, że w Polsce jest tylko dwa takie serwisy – jest ich znacznie więcej. Gdyby zrobiono dokładniejszy raport dla Polski, pewnie wyglądałoby to podobnie jak w innych krajach.

**[Wstaw: 0__3_.pdf - strona 17 (slajd 178)]**

Ten slajd przedstawia listę firm trackingowych (tracking companies), które śledzą użytkowników na stronach rządowych i związanych z ochroną zdrowia (ALL VERIFIABLE COMPANIES THAT TRACK USERS ACROSS BOTH GOVERNMENT AND HEALTH SERVICE WEBSITES). Są tu wymienione dziesiątki firm, takich jak:
- Tracking domain: accuratplatform.com / Tracking company: Accuity
- dstillery.com / Dstillery
- adform.net / Adform
- google.com / Google Inc.
- facebook.com / Facebook Inc.
- doubleclick.net / Google Inc.
- youtube.com / Google Inc.

I wiele, wiele innych. Oznacza to, że użytkownicy odwiedzający publiczne serwisy rządowe lub zdrowotne są śledzeni przez zewnętrzne firmy komercyjne, często z branży reklamowej.

**[Wstaw: 0__3_.pdf - strona 18 (slajd 181)]**

Ten slajd pokazuje przykłady zapytań związanych ze zdrowiem w różnych językach i krajach:
- UK: I have HIV, now what? / What are the symptoms of HIV? / How do I know if I have HIV?
- Ireland: I have HIV, now what? / What are the symptoms of HIV? / How do I know if I have HIV?
- Spain: Tengo SIDA ¿qué hago? / ¿Cuáles son los síntomas del SIDA? / ¿Cómo sé si tengo SIDA?
- France: J'ai le vih que faire? / Quels sont les symptômes du VIH? / Comment savoir si j'ai le VIH?
- Italy: Ho l'hiv che fare? / Quali sono i sintomi di HIV? / Come sapere se ho l'HIV?
- Germany: Ich habe HIV, was mache ich? / Was sind die Symptome von HIV? / Woher weiß ich, ob ich HIV habe?

Podobne zapytania dotyczą ciąży (Pregnancy), chorób psychicznych (Mental Illness), alkoholizmu (Alcoholism) i raka (Cancer). Są to niezwykle delikatne i wrażliwe tematy zdrowotne, o których użytkownicy pewnie nie chcieliby rozmawiać publicznie, a które zostają profilowane przez zewnętrzne firmy.

Wykładowca podkreśla: my to finansowaliśmy. To znaczy, podatnicy finansują serwisy publiczne, które następnie udostępniają dane o użytkownikach firmom zewnętrznym. Właściwie, jeżeli te trackery są podpięte i generują przychody, dlaczego my, jako obywatele, nie finansujemy się z tego w zakresie dopływu do budżetu państwa? Jesteśmy trochę w tej działce, w której Unia Europejska i Polska walczą z Big Techami, ponieważ jesteśmy złożem złota XXI wieku. Big Techy chcą te złoża jak najtaniej wyeksploatować. A serwisy publiczne, zamiast chronić prywatność obywateli, nieświadomie lub świadomie pomagają w tej eksploatacji.

W raporcie ujęto, że na tych serwisach były informacje o HIV, ciąży, problemach psychicznych, alkoholizmie, raku – czyli właściwie dosyć delikatne rzeczy, o których użytkownicy pewnie nie chcieliby rozmawiać. A te informacje zostają upublicznione poprzez profilowanie.

To się dzieje dlatego, że nasza ziemia się bardzo skurczyła w sensie informacyjnym, a dostęp do danych jest już bardzo prosty. Kiedyś granice geograficzne stanowiły barierę, teraz w erze internetu te bariery praktycznie nie istnieją.

## INŻYNIERIA SPOŁECZNA I SOCJOTECHNIKA

Następna rzecz, to jeżeli mamy już gromadzenie informacji, to pojawia się inżynieria społeczna. W obrębie inżynierii społecznej macie państwo takie zagadnienie jak socjotechnika, która jest tym elementem oporu, nad którym się ostatnio pastwią i próbują ubić użytkownikom świadomość, że to, co do nich dociera, nie zawsze jest prawdą.

Socjotechnika czy inżynieria społeczna to pojęcia, które istnieją od dawna. Zmieniły się tylko kanały komunikacji. Wykładowca wspomina, że istnieje materiał, który krąży w internecie w postaci PDF-a, pokazujący pisma, które pojawiały się w skrzynkach pocztowych (tych fizycznych, papierowych) i które były próbą oszustwa socjotechnicznego. Później ta sama treść zaczęła pojawiać się w mailach. A teraz mamy to samo, tylko za pomocą kanału dźwiękowego – czyli rozmowy przez telefon. Za chwilę, przewiduje wykładowca, będziemy to mieli w postaci wideo, gdzie w czasie rzeczywistym będzie zmieniana zawartość obrazu po to, żeby klient zobaczył, że rozmawia ze swoją córką lub synem, a w rzeczywistości pod spodem jest ktoś zupełnie inny. Zresztą ostatnie reklamy, które się pojawiały (wykładowca wspomina o reklamach z Martą Manowską), już pokazują tę rzeczywistość. Może nieumyślnie, ale pokazują tę przyszłość, która za chwilę będzie możliwa dzięki wykorzystaniu kart graficznych do modyfikacji obrazu w czasie rzeczywistym.

### Cel ataków socjotechnicznych

Ataki socjotechniczne zawsze starają się sprawić, żebyśmy nie zwracali uwagi na szczegóły. W przypadku papierowej formy ataku, o której mówił wykładowca, był to dość długi okres czasu – 7 dni na reakcję. Teraz mamy wersję telefoniczną, gdzie dzwonią do nas i wywierają presję czasową, aby nie zdążyliśmy się zastanowić, pozbierać myśli. To jest typowa technika socjotechniczna: parcie na czas, aby ofiara działała pod wpływem emocji, strachu lub pośpiechu, a nie logicznego myślenia.

**[Wstaw: 0__3_.pdf - strona 19 (slajd 185)]**

Ten slajd pokazuje przedsądowe wezwanie do zapłaty lub złożenia wyjaśnień w sprawie popełnionego przestępstwa. Jest to przykład klasycznego ataku socjotechnicznego. Na górze widnieje logo "Lex Superior" i napis "Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O." wraz z danymi kontaktowymi. Pismo ma sygnaturę sprawy PK/15/17933/17933 i datę z Gdańska, 27 marca 2015 roku.

Pismo brzmi: "Działając jako pokrzywdzony posiadacz majątkowych praw autorskich nabytych na podstawie licencji wyłącznej, niniejszym wzywamy Pana do zapłaty w terminie 7 dni odszkodowania polubownego w wysokości 750,00 PLN tytułem naprawienia szkody wyrządzonej w wyniku bezprawnego rozpowszechniania w sieci BitTorrent następującego utworu audiowizualnego."

Na co zwrócić uwagę? Po pierwsze, "Kancelaria Prawa Własności Intelektualnej" to dźwiękonaśladowcza struktura, która ma uwiarygodnić działanie. W rzeczywistości jest to zwykła spółka z ograniczoną odpowiedzialnością (sp. z o.o.), która niczym się nie różni od firmy sprzedającej pietruszkę czy marchewkę na rynku. Nazwa została tak dobrana, aby brzmiała poważnie i oficjalnie, jakby była instytucją prawną czy organem państwowym.

Po drugie, papierowa wersja zawierała od razu czek, żeby "ktoś tam pieniądze przesłał". Sprawa dotyczy użycia sieci BitTorrent. Sieć BitTorrent jest ciekawa, ponieważ jednokierunkowo, jeśli tylko ściągamy, teoretycznie nic nam nie grozi. Niestety ta sieć działa dwukierunkowo – czyli ta treść może być jednocześnie udostępniana innym użytkownikom, a udostępnianie może być karane. Ktoś (ta firma lub podmiot) udostępnił treść w sieci BitTorrent, a następnie na podstawie logów połączeń zgłosił sprawę na policję. Ta treść jest później podstawą do wszczęcia postępowania przez policję.

**[Wstaw: 0__3_.pdf - strona 20 (slajd 186)]**

Kolejny slajd kontynuuje sprawę. Wykładowca sprawdził i sygnatura akt I Ds. 1180/14 w Olsztynie rzeczywiście funkcjonuje. Komenda Miejska Policji w Olsztynie przeprowadziła dochodzenie w zakresie tego, do jakich punktów dostępowych ten plik w sieci BitTorrent został dostarczony i z których był pobierany. Pytanie: po co ta firma zgłosiła to na policję?

Otóż prawo niestety nie zmienia się tak szybko jak technologia. W tym systemie prawnym policja była zobowiązana podjąć działania, gdy otrzymała zawiadomienie o przestępstwie. A w toku dokumentacji jest tak, że wszystkie dane do wszystkich osób zainteresowanych (czyli tych, których adresy IP zostały zidentyfikowane jako pobierające lub udostępniające plik) zostają dostarczone. Firma miała więc gotowego "klienta" w postaci policji, która zebrała dla niej dane osób, do których może wysłać wezwania do zapłaty.

Pismo kończy się: "W związku z popełnionym przestępstwem, kancelaria Lex Superior prowadzi wewnętrzne postępowanie wyjaśniające o sygnaturze PK/15/17933/17933, którego celem jest:" (treść urwana na slajdzie).

Czyli osoba, która dostała takie pismo, widzi oficjalnie wyglądające dokumenty, sygnatury spraw, informacje o postępowaniu policyjnym i może się przestraszyć, że popełniła przestępstwo. Pod wpływem strachu może zapłacić żądaną kwotę, aby "uniknąć konsekwencji prawnych", nie zdając sobie sprawy, że to jest właśnie klasyczny atak socjotechniczny.

### Rola podatności w socjotechnice

Podatności jako takie nie są domeną tylko technologii. Podatność może się ujawnić w technologii, może się ujawnić w procedurze (de facto prawo jest taką procedurą) i może się ujawnić w użytkowniku. Stąd kwestia budowania bezpieczeństwa musi być szeroko traktowana. Jeżeli państwo będziecie w przyszłości pracowali i będziecie wycinkowo traktowali bezpieczeństwo (na przykład skupiając się tylko na zabezpieczeniach technicznych), to ktoś, kto zidentyfikuje, że wycinkowo traktujecie bezpieczeństwo, na granicy tych obszarów będzie szukał podatności. Ponieważ na granicy zawsze występują podatności. Tam, gdzie jeden obszar odpowiedzialności kończy się, a zaczyna drugi, często pojawia się luka.

Wykładowca podkreśla: socjotechnika jest czymś, na co nie jesteśmy odporni. On sam nie jest odporny, państwo nie są odporni. Możemy tylko podnieść poprzeczkę, przy której nasza percepcja przestanie wychwytywać socjotechnikę jako zagrożenie. Możemy się uczyć, być bardziej świadomi, ale zawsze może znaleźć się ktoś, kto nas przechytrzy.

### Materiał wideo o socjotechnice

Wykładowca prezentuje fragment materiału wideo (prawdopodobnie z portalu na temat.pl), gdzie dziennikarz przeprowadza eksperyment na ulicy, pytając przechodniów o ich dane osobowe. Najpierw pyta wprost: "Czy podałaby mi pani swój numer PESEL?" Większość osób odpowiada: "Nie", "Nie podałam", "Nie, nie, nie". Jest to naturalna, obronna reakcja.

Ale co się dzieje, jeśli dziennikarz odrobinę inaczej sformułuje pytanie i weźmie przechodniów z zaskoczenia? Pyta: "Czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?" Osoba, nie zastanawiając się, od razu zaczyna recytować: "95-11..." I tu pojawia się efekt: przez pośpiech i efekt rywalizacji (osoba chce pokazać, że pamięta swój PESEL) ujawnia swoje dane. Podobnie z nazwiskiem panieńskim matki, z adresem, z podpisem. Ludzie pod wpływem pewnych technik socjotechnicznych ujawniają informacje, których w normalnych okolicznościach by nie ujawnili.

Jest kilka reguł, które stosowane naprzemiennie czy w sekwencji powodują, że nasza percepcja, zwłaszcza kiedy jesteśmy wytrąceni ze stanu równowagi, przestaje funkcjonować. Później się zastanawiamy: "co my robiliśmy?".

### Fundamentalne reguły socjotechniczne

**[Wstaw: 0__3_.pdf - strona 21 (slajd 191)]**

Ten slajd przedstawia siedem fundamentalnych reguł socjotechnicznych:

1. **Reguła wzajemności** – mówi o tym, że w odpowiedzi na dobro (pomoc, wsparcie, podarunek) otrzymane od kogoś czujemy natychmiastową i nieodpartą chęć odwdzięczenia się. Stąd pewnie promocje w marketach, gdzie poczęstują nas próbką produktu. Jak już wyciągniemy rękę i weźmiemy, to przepadliśmy, bo zaczyna działać efekt dopaminy i nagle chcemy się odwdzięczyć, kupując ten produkt. Trzeba w tym momencie przypomnieć sobie ten wykład i wycofać rękę.

2. **Reguła konsekwencji** – w myśl niej, angażując się w coś, będziemy dążyć do realizacji zamierzonego celu (impuls aktywujący). Jest to związane z głębokim profilowaniem użytkownika. W momencie, kiedy użytkownik jest dobrze sprofilowany i zostanie uruchomiony odpowiedni impuls aktywujący, w dłuższym okresie czasu osoba nie jest w stanie normalnie myśleć. W tej transie, w której się znajduje, dopiero po jakimś czasie jest w stanie stwierdzić: "co ja robiłem? Przecież to w ogóle nie jest logiczne, przecież szef mnie przed tym ostrzegał". Jeżeli osoba jest dobrze sprofilowana, to działa impuls aktywujący.

3. **Reguła dowodu społecznego** – zgodnie z nią łatwiej jest nas przekonać do czegoś, jeśli zostanie udowodnione, że inni również tak myślą, mówią lub się zachowują. Stąd pewnie te sondaże przedwyborcze, które pokazują, kto prowadzi. Jest to naturalna cecha wbudowana w nasze DNA. Dlaczego? Ponieważ kiedyś, gdy była sawanna i lew zaczął ryczeć, ci, którzy zbyt długo myśleli i nie uciekali razem z grupą, nie mogli przekazać tego DNA. Ci, co uciekali szybko i robili to, co grupa, zaczęli przekazywać DNA. Więc mamy to ewolucyjne obciążenie, które jest związane z regułą dowodu społecznego.

4. **Reguła sympatii** – jeśli kogoś lubimy, to dużo chętniej ulegamy jego prośbom niż osób dla nas obojętnych. Stąd pewnie aktorzy w reklamach, którzy są lubiani przez publiczność, próbują nas namówić do pewnych rzeczy.

5. **Reguła autorytetu** – mówi, że trudno przeciwstawiać się komuś, kto wydaje się lub jest postawiony wyżej niż my, lub wydaje się mądrzejszy, bardziej doświadczony. Stąd pewnie "gadające głowy" w mediach, eksperci, profesorowie. Wykładowca podkreśla: można przełamać tę regułę. Wystarczy zadawać pytania. Zadając pytania, dochodzimy do pewnego konsensusu, poziomu informacji (nie mówi, że wiedzy, ale informacji), która jest uzgodnieniem stanowisk pomiędzy dwiema osobami. Wtedy reguła autorytetu jest przełamana.

6. **Reguła niedostępności** – zgodnie z nią wzrasta przekonanie o wartości czegoś, co jest czasowo lub długotrwale niedostępne. Towar niedostępny albo trudno dostępny wydaje nam się bardziej wartościowy. Choć w rzeczywistości jego wytworzenie mogło nic nie kosztować, to sama rzadkość podnosi jego wartość w naszych oczach.

7. **Reguła wartości** – zwana też regułą maksymalizacji własnego zysku. W rzeczy wartościowe walczymy chętniej i częściej niż o te mniej wartościowe. Ta reguła często funkcjonuje razem z regułą niedostępności.

Wykładowca podkreśla, że jeżeli ktoś robił jakiś kurs związany z psychologią manipulacji i chciałby to pogłębić, to psycholog jest lepszym specjalistą w tym zakresie. On tylko zebrał to w postać reguł, które można dla zabawy wychwytywać w tym, co do nas dociera. Ważne jest też to, że socjotechnika nie jest domeną tylko działania celowego. Socjotechnika również jest domeną działania podświadomego – niektórzy ludzie podświadomie używają technik socjotechnicznych, nawet nie zdając sobie z tego sprawy.

## KOMUNIKACJA INTERPERSONALNA I NIEWERBALNA

**[Wstaw: 0__3_.pdf - strona 22 (slajd 192)]**

Ten slajd przedstawia komunikację interpersonalną. Słowo "komunikacja" pochodzi od łacińskiego Communicatio, co oznacza łączność, wymianę, rozmowę. Komunikacja dzieli się na dwa podstawowe typy:

1. **Komunikacja werbalna** – oparta na słowie. Widzimy ilustrację przedstawiającą dwie twarze, z których wychodzą strzałki symbolizujące wymianę słów.

2. **Komunikacja niewerbalna** – przekaz bezsłowny, obejmujący ruchy ciała (mimika, kineziętyka, kontakt wzrokowy, gesty). Widzimy ilustrację przedstawiającą dłonie w geście komunikacyjnym.

To, co w trakcie tego semestru z państwem tutaj wykładowca czyni, to komunikuje się werbalnie. Ale masa informacji jest przekazywana w zakresie komunikacji niewerbalnej. Są osoby, które wręcz wyspecjalizowały się w komunikacji niewerbalnej i potrafią z niej odczytywać prawdziwe intencje rozmówcy. Na pewno osoby, które dokonują ataku socjotechnicznego, mają jakieś przeszkolenie w zakresie komunikacji niewerbalnej.

**[Wstaw: 0__3_.pdf - strona 23 (slajd 194)]**

Ten slajd pokazuje różne formy komunikacji niewerbalnej. Widzimy zdjęcia przedstawiające:
- Telefon komórkowy (prawdopodobnie iPhone z kolorowym ekranem)
- Stronę internetową (RTV EURO AGD z ofertami produktów)
- Dwa obrazy przedstawiające analizę twarzy:
  - "Face Front" z zaznaczonymi prostokątami identyfikującymi cechy twarzy oraz etykietami "Angry", "Happy", "Sad"
  - Twarz kobiety z nałożonym kodem komputerowym sugerującym analizę w czasie rzeczywistym

Co więcej, tą komunikację niewerbalną przyswoiły sobie systemy i algorytmy sztucznej inteligencji. Są one w stanie wychwytywać naszą podświadomą, niewerbalnie realizowaną komunikację. Co tutaj jest ujęte? Głos, gesty, sposób, w jaki wyglądamy, sposób, w jaki się zachowujemy, jak wygląda nasze otoczenie, a nawet jak chwilowo się zachowujemy (zdenerwowanie, radość, smutek). To jest wszystko komunikacja niewerbalna, która emanuje z nas.

Nawet jeżeli werbalnie próbujemy się zamaskować (na przykład mówić spokojnie, chociaż jesteśmy zdenerwowani), to w zakresie komunikacji niewerbalnej niektóre cechy wychodzą i są w stanie ujawnić o nas informacje. Systemy nauczyły się interpretować te cechy, chociażby w zakresie tego, w jaki sposób interpretowana jest mimika twarzy. Przecież kamerki w tej chwili mają państwo na siebie skierowane (jeśli uczestniczycie w zdalnym wykładzie), więc feedback tego, co jest wyświetlane na ekranie, daje możliwość interpretacji komunikacji niewerbalnej – w jaki sposób reagujecie na treść, która do was została przesłana.

Wykładowca zachęca: proszę się nie dziwić pewnym zjawiskom, które mogą wyśrubować stan emocjonalny. Ten stan emocjonalny jest zależny od kilku składników organicznych (neuroprzekaźników), które nam się wydzielają w mózgu w interakcji z treściami, które do nas docierają. Stąd te algorytmy już były ćwiczone. Na przykład systemy Facebooka – one miały wbudowane funkcje przekierowywania na porady psychiczne osób, które zostaną zidentyfikowane na przykład na granicy załamania nerwowego lub depresji.

Wykładowca opowiada anegdotę: jego kolega, sprawdzając AI w nowym telefonie, gadał sobie w trakcie jazdy samochodem. Do pewnego momentu jakaś konwersacja była. Stwierdził: "no dobrze, to spróbujemy zobaczyć, jak AI jest odporna na stres". I zaczął coś go wyzywać, czyli AI przyjęło formę bardziej agresywną w odpowiedzi. Co się okazało? W pewnym momencie, po jakimś czasie, AI odpaliło telefon i połączyło go z poradą w Stanach Zjednoczonych dla osób zachowujących się agresywnie.

Studenci komentują:
- "Dziwna sprawa, AI podaje najlepsze węzły." (czyli najlepsze sposoby wiązania węzłów, co może być aluzją do samobójstwa)
- "Ale na przykład Gemini, słyszałem, że Gemini udało się kogoś doprowadzić do depresji, że zaczęło pisać, że jest beznadziejny i do niczego się nie nadaje."

Wykładowca odpowiada: "Znaczy, ja trochę się znęcałem, przyznaję się, nad Copilotem i go wysłałem do pierwszej klasy podstawówki, bo nie umiał pisać po polsku. I w końcowym efekcie wymiany zdań zgodził się ze mną, że nie jest w stanie odpowiednio napisać, po prostu nie umie."

Te algorytmy nie tylko interpretują stronę werbalną, ale niewerbalną tym bardziej. Dlatego trzeba brać pod uwagę to, że mamy pracowników, którzy są osobami fizycznymi, które mogły zostać sprofilowane i są profilowane bardzo dokładnie. I w przyszłości może być atak nie bezpośrednio na system informatyczny, tylko na osobę. Atak na osobę w zakresie, że tak powiem, doprowadzenia do odpowiedniej formuły chemicznej jako wyniku w mózgu tej osoby (czyli manipulacji stanem emocjonalnym pracownika, aby ten podjął określone działania).

## CZYNNIK LUDZKI W BEZPIECZEŃSTWIE

Czynnik ludzki występuje w dwóch obszarach: działań celowych i działań niecelowych. Dlatego jest tak interesujący i dlatego wykładowca proponował, że jeżeli jest proces i da się usunąć czynnik ludzki z tego procesu w zakresie bezpieczeństwa, to należy to uczynić. Szczególnie jest to istotne w działach HR (Human Resources), które mogły nie zauważyć pewnych rzeczy, bo ciężko się ewoluuje.

Zwłaszcza jak mają do czynienia na przykład z pokoleniem Gen Z czy następnym. Muszą się zaadoptować do nowych realiów, a co dopiero w zakresie bezpieczeństwa brać pod uwagę to, czy dany pracownik nadaje się na administratora systemu czy nie. "No skoro ma tutaj certyfikat, ten ma 10 certyfikatów, a tamten ma 8 certyfikatów. No to ten, co ma 10..." – mogłaby pomyśleć osoba z HR. Tak, ale on się nie nadaje pod względem bezpieczeństwa, bo nieodpowiednio się zachowuje. Na przykład ma takie ułomności charakteru jak zazdrość, którą można wykorzystać.

Wykładowca przyzna się: miał tą podatność (zazdrość o nowe wersje oprogramowania), ale wyleczy się jakieś 25 lat temu z tej podatności. Bardzo prosto, bo sobie zadał pytanie: dlaczego ja mam być testerem dla Microsoftu? Niech inni przetestują systemy operacyjne, ja sobie przejrzę, zobaczę, może sobie wybiorę któryś, jak będzie mnie interesować przejście na kolejny numerek systemu operacyjnego. Ale mam alternatywę, mogę Linuksa sobie wybrać. Więc niektóre podatności, które mogą się pojawić w zakresie pracownika, mogą być wykorzystane do tego, żeby zainicjować poprzez atak socjotechniczny wektor ataku na system.

### Przykład: Pokemon GO

**[Wstaw: 0__3_.pdf - strona 25 (slajd 197)]**

Ten slajd pokazuje charakterystyki osób (potencjalnych pracowników) wraz z ich przypadłościami (podatnościami), które mogą być wykorzystane w atakach. Pod uśmieszkiem widzimy listę różnych typów osób:

- **Aktualizator** – posiada różne wersje tego samego programu (np. kolejne aktualizacje), kolekcjonuje też kopie tego samego filmu, różniące się pochodzeniem i jakością.

- **Antysystemowy anarchista** – jednostka aspołeczna, fan muzyki punk, amator włamania na strony internetowe dużych firm; kopiuje z sieci aplikacje do tworzenia stron "o wydźwięku anarchistycznym", zbiera przepisy na bomby domowej roboty.

- **Cichociemny guerilla** – jak podaje Mediarecovery, "sprawia wrażenie bycia świadomym tego, że to co robi jest nielegalne, mimo to dalej kontynuuje ten przestępczy proceder w sposób ukryty do granic możliwości." Dba o ukrywanie cracków i kluczy do programów w różnych tajnych miejscach na dysku.

- **Kompresor** – osoba ceniąca przestrzeń dyskową; wszystkie programy i media skopiowane z sieci natychmiast archiwizuje na nośnikach optycznych.

- **Maniakalny powielacz** – "kopiuje wszystko, co mu tylko wpadnie w ręce bez względu na to, co i jakiej jakości".

- **No-life** – amator gier komputerowych, których (oczywiście ściągniętych z sieci) ma pokazny zasób.

- **Operator szalonej matrycy** – trudni się powielaniem pobranych z internetu plików na skalę masową; w komputerze najczęściej ma więcej niż jedną nagrywarkę płyt.

- **Pedant** – użytkownik ze skłonnością do precyzyjnego katalogowania posiadanych zasobów. Wszystkie jego płyty z "piratami" są nie tylko dokładnie opisane, ale często opatrzone są wydrukowanymi nalepkami, by mogły imitować oryginały.

- **Wesołek** – miłośnik filmów komediowych, zdjęć, komiksów i dowcipów.

I tu wykładowca podaje swój ulubiony slajd i przykład: Pokemon GO. Jak najtaniej agenta zwerbować? Dać mu grę Pokemon GO i powiedzieć, że dostanie punkty za zbieranie Pokemonów, jak je sfotografuje w danej lokalizacji. Genialna gra wyprodukowana przez służby (albo przynajmniej mogąca służyć celom wywiadowczym). Takiego "naćpanego" dzieciaka (czy osoby uzależnionej od gry) jak puszczą do firmy, to wszystko sfotografuje. Wejdzie w każdą dziurę i sfotografuje tam, gdzie kamera Google Street View nie zaglądnęła. I to jest czynnik ludzki. I jak tanio, bo za punkty jakieś wirtualne, które nic nie kosztują (oprócz prądu na serwerach). Bardzo korzystne.

Czynnik ludzki jest nieprzewidywalny. Wykładowca podaje przykład, pewnie z Niebezpiecznika, bo od czasu do czasu agregują mu różne materiały i często tam zagląda. Mamy gotowe rzeczy na slajd.

### Przykład: wyciek adresów e-mail w Idea Banku

**[Wstaw: 0__3_.pdf - strona 26 (slajd 200)]**

Ten slajd pokazuje przykład z archiwum strony https://niebezpiecznik.pl z datą 11.05.2016. Pan Krzysztof z banku Idea Bank (który już nie istnieje – "i słusznie", komentuje wykładowca) wysłał do klientów mail wraz z ich adresami mailowymi. Problem polegał na tym, że wszyscy klienci dostali wszystkich adresy mailowe innych klientów, ponieważ pan Krzysztof użył nieodpowiedniego pola w kliencie pocztowym. Zamiast użyć pola "UDW" (Ukryte do wiadomości, czyli BCC – Blind Carbon Copy), użył pola "Do" lub "DW" (Do wiadomości, czyli CC – Carbon Copy), przez co wszyscy adresaci widzieli adresy wszystkich innych odbiorców.

Przeanalizujmy ten problem. Pan Krzysztof mógł być:
1. Nowym pracownikiem, który nie był przeszkolony.
2. Nowym pracownikiem, który został przeszkolony, ale nie uważał na przeszkoleniu.
3. Pracownikiem długo pracującym w Idea Banku, ale pracującym nie bezpośrednio z klientami zewnętrznymi, tylko z innymi pracownikami wewnątrz banku. Tam mogło być na porządku dziennym używanie pola "Do" czy "DW", bo wszyscy pracownicy i tak się znali i rozdzielczo rozsyłano maile.

Teraz pytanie do studentów: czyja to jest wina?

Student odpowiada: "Poczty." I ma rację, poczty. Następne pytanie, czy tylko poczty?

Inny student: "Informatyków."

Tak, informatyków w Idea Banku. Serwer pocztowy należał do Idea Banku. Informatycy powinni byli na serwerze zamknąć możliwość używania tego pola w mailach wychodzących do klientów zewnętrznych albo automatycznie powinno być to przerzucane do pola "UDW", a mail wysyłany pojedynczo do każdego odbiorcy. Także tutaj jak najbardziej informatyk zawinił.

**[Wstaw: 0__3_.pdf - strona 27 (slajd 203)]**

Wykładowca skleja dwa przypadki. W maju 2016 roku był kolejny incydent z bankiem BZ WBK (który też już nie istnieje w tej formie). Miało miejsce podszycie się pod klientów banku. Skądś atakujący dostali adresy mailowe (mogły to być właśnie dane wycieknięte z Idea Banku lub z innego źródła) i rozsyłali celowo do tych klientów maile. W treści maila był link ukryty, prowadzący na sfałszowaną stronę tego banku.

Wykładowca zazwyczaj ma ustawioną pocztę tak, że odbiera w formacie TXT (czysty tekst), więc żaden piksel śledzący mu się nie przyklei, bo w TXT grafika się nie wyświetli. Nie dostaną potwierdzenia, że poczta została wyświetlona, jeśli sobie tego nie potwierdzi. I od razu widać, co leży pod spodem pod banerem – czyli faktyczny adres URL, na który prowadzi link.

Dalej, ta fałszywa strona była dobrze skopiowana. No bo strona banku musi być jawna, więc można łatwo to skopiować. Można nawet mieć na bieżąco kopiowaną stronę, nawet jak są dokonywane zmiany przez bank. Na tej stronie były trzy kroki. Wykładowca pokazał pierwszy krok. Drugi pominął, bo oczywiście było tam pytanie o hasło. Trzeci krok: atakujący już się tak rozbujali, że chcieli także danych karty płatniczej. Wtedy, w 2016 roku, nie było jeszcze autoryzacji dwuskładnikowej dla płatności w internecie, więc jeśli miałby kod CVV z tyłu karty, to mógłby dokonywać transakcji.

Wykładowca pyta studentów: "Kto z was miał wtedy karty?" (W 2016 studenci mogli mieć około 10-12 lat.) Jeden student odpowiada, że mieli karty dla osób niepełnoletnich. "A kto z was miał zalepiony CVV?" – kontynuuje wykładowca. "Nie mówcie tam, wtedy też machaliśmy tymi kartami nad różnymi czytnikami, a tam mogła być kamerka, która sczytała nam kod CVV. No teraz to nie ma problemu, bo musi być potwierdzenie."

Ale Santander robi coś bardzo podobnego w innym kontekście. Santander oferuje jako bank jakąś pulę szkoleń. I jeśli chcesz się zapisać na to szkolenie (na przykład z cyberbezpieczeństwa), to oni nie chcą danych karty do logowania, ale musisz podać wszystko od góry do dołu, jakbyś zakładał u nich konto bankowe. Wykładowca rozumie ten mechanizm, bo jak na HackNation się rejestrowali, to myślał, że będzie musiał podać numer buta. Ale administracja, wiadomo jak jest. Skoro jest HackNation, mamy wejście (już jesteśmy w pierwszej ćwierci XXI wieku) z wykorzystaniem technologii, to myślał, że zaloguje się z elektronicznym dowodem osobistym i zarejestruje. Nic z tego. Trzeba było wypełnić rozbudowany formularz.

Wracając do tematu incydentu z BZ WBK. Sprawa jest taka, że BZ WBK wtedy jako jeden z niewielu banków miał już wprowadzoną dwuskładnikową autoryzację. Więc nawet jeżby był login i hasło podane przez ofiarę phishingu, to jeszcze trzeba było mieć kod z urządzenia (tokena) czy za pomocą SMS-a, żeby dostać się do części zamkniętej konta. Więc atak na samo hasło był trochę nielogiczny. W jakim celu?

### Zmiana ustawień autoryzacji w BZ WBK

Wyjaśniło się jednak wcześniej. Przerzucając slajdy wstecz, wykładowca wspomina, że w marcu 2016 roku klienci BZ WBK informowali Niebezpiecznik, że coś zmieniło się na ich koncie, w ustawieniach konta. Klienci byli pewni, że tej opcji nie mieli ustawionej w taki sposób. Dotyczyło to płatności Przelewy24 za zakupy internetowe bez potwierdzenia SMS-em lub tokenem. Opcja była ustawiona na "nie", a klienci byli pewni, że mieli ustawioną na "tak".

Wysłali zapytanie do BZ WBK. I tutaj to już zupełnie rozwaliło wykładowcę. Odpowiedź brzmiała mniej więcej tak: zmiana sposobu autoryzacji Przelewy24 została wprowadzona we wrześniu ubiegłego roku (czyli 2015). Od tej pory nie jest wymagane potwierdzenie SMS-em czy tokenem, co powoduje, że można wykonać transakcję do 10 000 zł bez potwierdzenia przez klienta.

I tu wina jest też informatyków, ponieważ była zmiana oprogramowania konta. Stwierdzono, że rekord w bazie danych, który powinien być zarejestrowany odnośnie ustawień konta (charakterystyki tego, co i w jaki sposób jest wyświetlane na koncie), jest złożony z pól. No i ktoś źle policzył widocznie. Dla nowej opcji zabrakło pola w rekordzie, więc jakiś "mądry" informatyk stwierdził: "a, ustawimy wszystkim na 'nie'". Oczywiście on nie miał przeszkolenia w zakresie bezpieczeństwa, bo w takim wypadku ustawiamy na maksimum bezpieczeństwa, czyli wszystkim na "tak" (wymóg potwierdzenia). A on sobie zmienił na "nie", bo chciał być dobry dla klientów, żeby nie zauważyli tego jego złego liczenia. I efekt jest taki, że mamy podatność w czystym tego słowa znaczeniu.

Wykładowca komentuje: to jest trochę tak jak nie ma się wyobraźni i staranności z tymi klamkami (pokazuje zdjęcie drzwi, gdzie klamka jest zamontowana od zewnątrz, podczas gdy powinna być od wewnątrz). Wszystko w porządku prawie, ale funkcjonalność jest na zewnątrz, a nie wewnątrz. Ten sam informatyk to projektował.

Tak jest właśnie w przypadku bezpieczeństwa: wymaga się staranności i wyobraźni. Jeżeli nie ma staranności i wyobraźni, to bardzo ciekawe podatności się pojawiają.

### Przykład: tracker w serwisie mBanku

**[Wstaw: 0__3_.pdf - strona 28 (slajd 205)]**

Tu macie państwo następny kwiatek z mBanku. Też dostali nową część po stronie klienta serwisu bankowego, a informatycy nie odebrali tego należycie. W treści po części zalogowanej (czyli w panelu klienta po zalogowaniu do banku) był tracker, polski tracker działający pod adresem związanym z domeną wykorzystującą wzorzec "get" i parametry URL. Widać fragment kodu żądania HTTP GET z parametrami takimi jak ID, argumentem, referencją do HTML oraz adresem hosta. Co jest niedopuszczalne po stronie zalogowanej. Nic, co jest spoza serwera bankowego, nie powinno tam trafić.

Jaki może być efekt? Może niezbyt znaczący, ale były takie kwestie na poziomie Unii Europejskiej, że serwisy niemieckie sklepów inaczej traktowały osoby spoza Niemiec, a inaczej te, które były identyfikowane geolokalizacyjnie na terenie Niemiec. Inne ceny były wystawiane. Ten tracker może być wykorzystany też po to, żeby określać, do jakiej grupy klienci należą w zależności od zawartości portfela. I jedna lub druga osoba może mieć dwie różne ceny w sklepie za ten sam produkt.

**[Wstaw: 0__3_.pdf - strona 29 (slajd 206)]**

Ten slajd kontynuuje temat mBanku. Widać tekst:

"Informacje wysyłane były w formie anonimowej – nie pozwalającej na powiązanie z rzeczywistym klientem. Nie istnieje więc żadne zagrożenie dotyczące bezpieczeństwa zdeponowanych w banku środków. Sytuacja była wynikiem błędnego działania skryptu osadzonego w serwisie banku. Skrypty były osadzone statycznie w domenie mBanku, a przed uruchomieniem produktywnym zostały poddane testom realizowanym przez zewnętrznego, niezależnego auditora."

Dalej czytamy:

"Dane, o których mowa, gromadzone na serwerach firmy Gemius, pozostają własnością mBanku. Firma Gemius nie przekazywała ich żadnym innym podmiotom, ani nie wykorzystywała do jakichkolwiek analiz. Podkreślamy, że dane, o których mowa, wykorzystywane były w celu mierzenia ruchu na stronie banku."

I na końcu widzimy fragment kodu żądania HTTP, gdzie w nagłówku Cookie widać ciąg znaków ciasteczka (Gdyn=...).

Wykładowca komentuje: "Przepraszamy za błąd". Z jednej strony mówią, że informacje były anonimowe. Z drugiej strony widzimy, że inna domena (np. jakaś sklep internetowy korzystający z usług Gemius) mogłaby uzyskać informację na temat tego, jakie saldo w banku ma odwiedzający go klient. Sklep mógłby uzyskać informację na temat tego np. jakie saldo w banku ma odwiedzający go klient.

Student pyta: "A jak na przykład VPN-y mają takie funkcje jak blokery trackerów i niektóre przeglądarki też to oferują, to na ile to jest skuteczne?"

Wykładowca odpowiada: Blokowanie trackerów może uniemożliwić działanie serwisu – strona może się nie wczytać. Można zobaczyć, jak skuteczna jest ta funkcja na serwisach streamingowych, gdzie są filmy udostępniane. Tam można powiedzieć, że do perfekcji opanowano wymuszanie na kliencie wyłączenia ad-bloków i struktur blokujących trackery. Jeżeli nie są one wyłączone, to przeglądarka dla filmu się nie uruchomi.

Co do VPN: jak ma VPN-a odpalonego, to praktycznie żaden serwis mu się nie loguje. Netflix się loguje, ale po kilku sekundach wyświetla się komunikat: "nie jesteś zalogowany do swojej sieci domowej, proszę się podłączyć ewentualnie do routera". No bo te zakończenia (exit nodes) VPN-ów są wiadome. Więc Netflix może mieć strukturę adresów zakończeń VPN-owych, które dla różnych serwisów VPN-owych są po prostu zapisane w pliku.

Tak samo państwo nie wejdziecie przez VPN-a, jeżeli nie zostanie zidentyfikowany wasz adres końcowy, na serwisach rządowych (gov). Jeżeli dobrze działa VPN, to go nie wpuści. Wykładowca używa czasami do testowania VPN-ów różnych firm, żeby zobaczyć, czy nie przeciekają. Czasami wersja VPN-a, która nie przecieka, po pewnym czasie zaczyna przeciekać przez DNS, bo Windows puszcza DNS-a bokiem (poza tunelem VPN). Serwisy gov w ogóle mu się nie ładują – jest biała strona i koniec. To jest właśnie ten szczelny wymiar VPN-a.

Student: "Może pan korzystał z Bitdefendera z VPN-em?"

Wykładowca: "Nie, ja mam wrzuconego teraz chyba VPN-a z antywirusem od Opery. Przez pewien czas używałem ProtonMaila i pewnie za chwilę wrócę, ponieważ ten antywirus – VPN jest jakby dostawką do antywirusa i cały pakiet został kupiony przez Nortona. A Norton to jest taka struktura, która w latach 90. jeszcze była sensowna dla osób indywidualnych, natomiast jest ona profilowana pod firmy. I produkty dla osób indywidualnych raczej są nastawione na to, żeby byli tam agenci (czyli moduły zbierające dane) i żeby ściągać info na przykład do strajenia (usuwania, czyszczenia) systemów antywirusowych."

### Przykład: podatność w serwisie KNF

**[Wstaw: 0__3_.pdf - strona 30 (slajd 207)]**

Tu macie państwo serwis KNF (Komisji Nadzoru Finansowego), jeszcze bez "S" w protokole (czyli bez HTTPS), był taki czas. KNF też z jakieś 10 lat temu jeszcze nie miał formy szyfrowanej serwisu. I co? No mieli atak. Okazało się, że niektóre pliki oferowane dla bankowców (z informacjami odnośnie wytycznych nadzoru finansowego, bo KNF dla banków jest nadzorem finansowym) mogły być ściągane przez pracowników banków. I okazuje się, że była podatność. Ta sesja dawała możliwość przekierowania połączenia przez serwisy w Chinach.

Pracownik banku X w Polsce, ściągając plik z serwera KNF, widział (jeśli analizował ruch sieciowy), że ten plik szedł przez serwery w Chinach. Tam był infekowany (mógł być modyfikowany, mógł zostać dodany złośliwy kod) i docierał do pracownika w banku. Czyli mieliśmy sytuację typu man-in-the-middle, gdzie atakujący przechwytuje komunikację i może ją modyfikować.

Slajd pokazuje zainfekowany kod oraz hasz części plików użytych w procesie infekcji (kolej MD5, SHA1, SHA256). Widzimy również niektóre adresy IP serwerów, z którymi komunikowało się złośliwe oprogramowanie (125.214.195.17, 196.29.166.218), oraz potencjalnie złośliwe adresy serwowane z witryny knf.gov.pl (http://sap.misapor.ch/vishop/view.jsp?pagenum=1, https://www.eye-watch.in/design/fancybox/Pnf.action).

Także ten czynnik ludzki może wyskoczyć nam w różnych miejscach, ponieważ firmy od początku do końca nie są w stanie zapewnić wszystkich procesów. Nie są w stanie zapewnić procesów archiwizacji danych, przetwarzania danych, linii komunikacyjnych, a nawet często dostępu do systemów zewnętrznych. My też przecież przeglądarek nie mamy przez nas napisanych, tylko wykorzystujemy przeglądarki, które są na rynku, a treść przeglądarki jest treścią jawną (kod open source lub przynajmniej dostępną do analizy).

Kwestia podatności to jest określenie punktów, które mogą być newralgiczne.

**[Wstaw: 0__3_.pdf - strona 31 (slajd 211)]**

Ten slajd pokazuje schemat "Bezpieczeństwo – słabe punkty systemu obiegu informacji". Widzimy diagram przedstawiający przepływ informacji w organizacji. Główne elementy to:

- **Procesor** (po lewej stronie), do którego podłączone są różne urządzenia (Zbiory: Kradzież, Kopiowanie, Nieupoważniony dostęp; Urządzenia: Awaria obwodów ochronnych, Spowodowanie awarii oprogramowania)
- **Centrum przełączające** (po prawej stronie), które zajmuje się: Urządzeniem (Niewłaściwe połączenia, Zwrotnia różnych linii), Programista systemowy (Zneutralizowanie zabezpieczeń, Dopisanie wejść, Ujawnienie zabezpieczeń), Konserwator (Wyłączenie współdziałających z systemem programów pomocniczych), Dostęp (Dołączenie podsłuchowych urządzeń rejestrujących), Użytkownik (Identyfikacja, Uwierzytelnianie, Subtelne modyfikacje oprogramowania), Terminale zdalne
- Pomiędzy nimi: **Linie komunikacyjne** oraz różne podmioty takie jak: Emisja ujawniająca, Podsluch, Przesłuchy, Operator (Zamienienie systemu operacyjnego, Ujawnienie zabezpieczeń), Oprogramowanie (Awaria zabezpieczeń, Sterowanie dostępem, Kontrola granic pamięci itp.)

Wykładowca podaje przy tym schemacie przykład personelu sprzątającego. Haker może się zatrudnić poniżej własnych kwalifikacji i pensji jako personel sprzątający, zrobić rekonesans w firmie, zobaczyć, co leży, jak ewentualnie jest skonfigurowane (jeśli nie są odcinane jednostki komputerowe od sieci czy zasilania na noc), i dopiero po jakimś czasie wykonać dalsze działania po ocenie, czy się opłaca przeprowadzić atak.

## ZARZĄDZANIE RYZYKIEM W BEZPIECZEŃSTWIE INFORMACJI

**[Wstaw: 0__3_.pdf - strona 32 (slajd 212)]**

W normie dotyczącej budowy polityki bezpieczeństwa jest taki diagram. Jest to norma PN-ISO/IEC 27001, która pokazuje zależności w obrębie ryzyka i posiadanej informacji.

Slajd zatytułowany "Bezpieczeństwo: normy i zalecenia" prezentuje diagram pt. "Związki w zarządzaniu ryzykiem". Widzimy następujące elementy połączone strzałkami:

- **Zasób ocenne** (czerwone pudełko na górze po lewej) → wykorzystuje → **Podatność** (żółte pudełko po prawej)
- **Podatność** ← zwiększa → **RYZYKO** (niebieskie pudełko centralnie)
- **RYZYKO** ← zwiększa / redukuje → **Działanie** (jasnoniebieski romb po lewej) ← wymusza
- **Działanie** ← redukuje / określa → **Wymagania zabezpieczeń** (jasnoniebieski heksagon na dole po lewej)
- **Wymagania zabezpieczeń** → zwiększa → **Wartość** (jasnoniebieski owal na dole po prawej) ← posiada
- **Wartość** ← posiada → **Informacja** (jasnoniebieski owal po prawej)
- **Informacja** ← zagraża → **RYZYKO**

Na dole slajdu widnieje: "Źródło: PN-L13335-1"

Jest to bezpośrednie powiązanie z tym diagramem, który wykładowca pokazywał wcześniej, dotyczącym powiązania procesu i ról w tym procesie. Natomiast to już jest z dokumentu standaryzacyjnego. Dobrze byłoby, żeby w pomieszczeniu, gdzie się spotyka zespół ds. polityki bezpieczeństwa, taki diagram był powieszony duży na ścianie, żeby nie zapomnieli, na czym mają się skupić.

Bo tak naprawdę mają się skupić nad **aktywem**. Aktywem jest informacja, są dane. To jest aktyw w zakresie polityki bezpieczeństwa. Ponieważ on może posiadać **wartość** dla firmy, ale może mieć również wartość na **rynku**. Jeżeli skupi się ten zespół tylko na wartości dla firmy, to może pominąć kwestię tego, że ta wartość na rynku jest znacznie wyższa niż dla tej firmy. I może być taka sytuacja, że akurat w naszej firmie jest najsłabiej chroniony ten aktyw. Te dane są najsłabiej chronione i ci, którzy będą chcieli pozyskać te dane, skierują swoje kroki właśnie do nas, a nie do konkurencji, która lepiej chroni swoje dane.

Dlatego **wartość** określa, czy opłaca się wykorzystać **podatność**, która zawsze istnieje. Jeżeli koszt wykorzystania podatności (czyli przełamywania ewentualnych zabezpieczeń informacji) jest wyższy niż wartość danych, to często bywa tak, że wybierany jest cel o mniejszej problematyce dostępu do danych.

Z jednym aspektem: jeżeli jest to atak celowy na obiekt, wtedy nie działa kwestia wartości w kontekście ekonomicznym. Ale gdzieś ona może wpłynąć na skalę ataku lub zaangażowane środki.

Jak już macie państwo odpalone te swoje maszyny (komputery), to może napomknę o incydencie z Santanderem. Tam, jeżeli prześledzicie to wcześniej, ewidentnie trzeba byłoby uwzględnić fakt, że w maju bank austriacki Erste chciał kupić akcje od Santandera. Ta wartość akcji tak trochę pływała. Atak na klientów, który później był w zakresie dostępu do konta, mógł być pokłosiem tego, że próbowano wpłynąć na cenę akcji. Niekoniecznie to robił sam bank Erste, ale przy okazji przejęcia, bo kilka dni wcześniej przed tym incydentem Komisja Europejska wydała pozytywną opinię odnośnie przejęcia. A chodziło tam o 7 miliardów euro wolumenu akcji. Więc ktoś mógł spróbować wpłynąć na giełdę. Nawet 1% z tego wolumenu przejętych akcji, bo ktoś się zgłosił, można było później (czy może później) odsprzedać z zyskiem, bo wiadomo, że po rozwiązaniu problemu akcje wzrosną.

Także atak atakowi nierówny. Wektor ataku, jeżeli rozszerzymy poza bezpośredni obszar, bo na klientach stracili jakieś 2 miliony złotych. To niewiele. Oczywiście zostało to zrekompensowane szybko przez bank. A jeszcze szybciej, jakbyście państwo teraz wrzucili w wyszukiwarkę, zniknęła informacja o tym incydencie. No ale to już PR (Public Relations) zadbał o to i ten incydent został wyretuszowany z głównych wyników wyszukiwania.

Także analiza ryzyka w zakresie tego, w jaki sposób będziemy obserwowali wartość posiadanej informacji, może dać nam kwestię wymogów w zakresie zabezpieczeń. Te wymogi, które wprowadzone w działanie, zredukują nam ryzyko pochodzące od informacji i wpłyną w sposób zabezpieczający na ewentualne zagrożenia, które miałyby wykorzystać podatność.

To jest taki diagram przepływowy. W trybie przepływowym większość ewentualnych zdarzeń daje nam możliwość prześledzenia czy też przeanalizowania ich.

## MODEL ISO/OSI I BEZPIECZEŃSTWO WARSTWOWE

**[Wstaw: 0__3_.pdf - strona 33 (slajd 213)]**

I koniec będzie na tym slajdzie. Zapominamy, że mamy do dyspozycji siedem warstw modelu ISO/OSI do tego, żeby wykorzystać w pełni kwestię zabezpieczenia.

Slajd zatytułowany "Rozmieszczenie usług z zakresu bezpieczeństwa na warstwach" przedstawia tabelę:

| Usługa | Warstwa |
|--------|---------|
|  | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| Uwierzytelnianie tożsamości hosta | - | - | √ | √ | - | - | √ |
| Uwierzytelnianie pochodzenia danych | - | - | √ | √ | - | - | √ |
| Usługi kontroli dostępu | - | - | √ | √ | - | - | √ |
| Poufność trybu połączeniowego | √ | √ | √ | √ | - | √ | √ |
| Poufność trybu bezpołączeniowego | - | √ | √ | √ | - | √ | √ |
| Poufność określonego obszaru systemu | - | - | - | - | - | √ | √ |
| Poufność przepływu danych | √ | - | √ | - | - | - | √ |
| Integralność trybu połączeniowego z odzyskiwaniem | - | - | - | √ | - | - | √ |
| Integralność trybu połączeniowego bez odzyskiwania | - | - | √ | √ | - | - | √ |
| Integralność trybu bezpołączeniowego | - | - | √ | √ | - | - | √ |
| Integralność trybu połączeniowego określonego obszaru systemu | - | - | - | - | - | - | √ |
| Integralność trybu bezpołączeniowego określonego obszaru systemu | - | - | - | - | - | - | √ |
| Niezaprzeczalność pochodzenia | - | - | - | - | - | - | √ |
| Niezaprzeczalność doręczenia | - | - | - | - | - | - | √ |

Warstwy modelu ISO/OSI to:
1. Warstwa fizyczna
2. Warstwa łącza danych
3. Warstwa sieci
4. Warstwa transportu
5. Warstwa sesji
6. Warstwa prezentacji
7. Warstwa aplikacji

Najłatwiej oczywiście implementacja usług z zakresu bezpieczeństwa wprowadzana jest na siódmej warstwie modelu ISO/OSI, na **warstwie aplikacji**. Ale warto pomyśleć o tym, żeby zabezpieczyć również na warstwach niższych. Niejednokrotnie zabezpieczenie tylko na jednej warstwie powoduje to, że pojedyncza podatność może powodować incydent. Dlatego wykładowca namawia zawsze do tego, żebyście się przyjrzeli, jak występuje warstwowy zakres zabezpieczenia.

Przykładowo:
- **Uwierzytelnianie tożsamości hosta** może być realizowane na warstwach 3 (sieci), 4 (transportu) i 7 (aplikacji).
- **Poufność trybu połączeniowego** może być zapewniona na warstwach 1 (fizycznej, np. przez szyfrowanie na poziomie medium transmisji), 2 (łącza danych), 3 (sieci, np. IPsec), 4 (transportu, np. TLS), 6 (prezentacji) i 7 (aplikacji).
- **Niezaprzeczalność** jest zazwyczaj realizowana tylko na warstwie 7 (aplikacji), ponieważ wymaga zaangażowania użytkownika końcowego (np. podpis cyfrowy).

Im więcej warstw zabezpieczamy, tym trudniej atakującemu jest przełamać wszystkie zabezpieczenia. To jest koncepcja **defense in depth** (obrona w głębi), która mówi, że powinniśmy mieć wiele linii obrony, aby jeśli jedna zawiedzie, kolejne nadal chroniły nasze zasoby.

## ZAKOŃCZENIE WYKŁADU I PRAKTYCZNE ROZWAŻANIA

Kończąc dzisiejszy wykład, wykładowca pewnie chce odnotować obecność studentów, więc przejdzie z listą obecności.

Na końcu pojawia się jeszcze jedna dyskusja. Wykładowca pyta: "Wyobraźcie sobie państwo, że macie na smartfonie pełną tożsamość cyfrową i wasz smartfon został skradziony. Jak wygląda procedura? Co się wtedy robi?"

Student odpowiada: "Przez 'Find My' (funkcja w urządzeniach Apple) oznaczam jako skradziony. I jest wtedy zablokowany tak permanentnie przez Apple'a."

Wykładowca pyta: "A w przypadku Androida?"

Inny student: "Też chyba idzie jakoś przez konto z Google aktualnie, nie? Bo się łączy wszystkie konta może chyba w jedno i to jedno główne androidowe konto też można oznaczyć chyba w Google, że urządzenie zostało skradzione."

Wykładowca: "Teraz pytanie, przez co pan oznacza?"

Student: "To by był menedżer konta."

Wykładowca: "Przez co oznaczacie, jak panu skradną telefon? Przez co będziecie się logowali?"

Student: "Przez przeglądarkę."

Wykładowca: "Na czym? Na komputerze. A wie pan, jak się zalogować przez komputer?"

Student: "No, jeszcze druga opcja, mogę przez osobę trzecią oznaczyć."

Wykładowca: "Tak, tylko musi pan podać hasło. Oj, za dużo wiemy. A nie prościej by było mieć drugi czynnik, który autoryzuje? Dwa urządzenia zgubić to jest ciężko."

Wykładowca wspomina: "Ja właśnie chciałem teraz zobaczyć, czy przez zegarek mógłbym to zrobić. Z zegarkami to by było straszne, bo już opcja niektórych zegarków (zwłaszcza firmowych) jest taka, że nie mogę ustawić godziny bez aplikacji na telefonie. Mogę jeszcze z zegarka go (telefon) zablokować."

Student: "Ma pan kartę eSIM w zegarku?"

Wykładowca: "Nie mam, ale jakbym chciał, to mógłbym sobie eSIM-a dodać. Ale jest to takie... zastanawiam się nad tym jako inwestycją, bo jest to 9 zł miesięcznie, a na studencką kieszeń to są dwa piwa."

Student śmieje się.

Wykładowca kontynuuje: "No tak, jak pan pomyśli. Jak pan zadzwoni na to konto (operatora), żeby zablokować (numer telefonu, bo nie ma dostępu do urządzenia), to może pan dojść do wniosku, że te 9 zł miesięcznie jest warte spokoju. Jak pan policzy, ile będą kosztowały tabletki na uspokojenie (po takiej sytuacji utraty telefonu z pełną tożsamością cyfrową)..."

To jest pewna refleksja na temat tego, jak bardzo jesteśmy uzależnieni od naszych urządzeń i jak ważne jest zabezpieczenie dostępu do nich oraz posiadanie planów awaryjnych na wypadek ich utraty.

---

To kończy notatkę z wykładu. Omówiono szerokie spektrum zagadnień związanych z Big Data, bezpieczeństwem danych, inżynierią społeczną oraz praktykami związanymi z gromadzeniem i wykorzystywaniem informacji o użytkownikach w sieci. Kluczowe wnioski to:

- Dane użytkowników są niezwykle cenne i są szeroko wykorzystywane zarówno do celów komercyjnych, jak i potencjalnie do monitoringu czy wywiadu gospodarczego.
- Mechanizmy takie jak Real-Time Bidding, ciasteczka i trackery umożliwiają szczegółowe profilowanie użytkowników w czasie rzeczywistym.
- Serwisy publiczne, które powinny chronić prywatność obywateli, niejednokrotnie same wykorzystują trackery i udostępniają dane zewnętrznym firmom.
- Socjotechnika i inżynieria społeczna wykorzystują psychologiczne mechanizmy, aby manipulować użytkownikami i nakłaniać ich do ujawnienia danych lub wykonania niepożądanych działań.
- Czynnik ludzki jest często najsłabszym ogniwem w łańcuchu bezpieczeństwa, dlatego tak ważne jest szkolenie pracowników i budowanie świadomości zagrożeń.
- Bezpieczeństwo informacji powinno być rozważane w sposób kompleksowy, obejmujący zarówno zabezpieczenia techniczne, proceduralne, jak i ludzkie.
- Model ISO/OSI przypomina, że zabezpieczenia można implementować na różnych warstwach, a obrona w głębi jest skuteczniejsza niż pojedyncze zabezpieczenie.

Wykład przypomina nam, że żyjemy w świecie, w którym informacja jest walutą, a nasze dane osobowe są nieustannie gromadzone, analizowane i sprzedawane. Jako przyszli specjaliści IT i inżynierowie, powinniśmy być świadomi tych mechanizmów i dążyć do tworzenia systemów, które szanują prywatność użytkowników oraz zapewniają wysokie standardy bezpieczeństwa.