# GPT 5.1 Extended thinking - Run 5

Token count: 13943
Word count: 5388
Character count: 39874

---

1. WPROWADZENIE: DANE, BIG DATA I ICH ZNACZENIE

Współczesne systemy informatyczne generują i zbierają ogromne ilości danych. Zjawisko to określa się jako Big Data. Chodzi nie tylko o dużą liczbę rekordów, ale przede wszystkim o to, że dane pochodzą z wielu różnych źródeł, są zróżnicowane, a napływają bardzo szybko.

Źródłami danych są między innymi:

* serwisy internetowe, które rejestrują każde kliknięcie użytkownika,
* urządzenia mobilne i aplikacje,
* media społecznościowe,
* wyszukiwarki internetowe,
* systemy sprzedażowe, płatnicze i logistyczne,
* systemy administracji publicznej, w tym podatkowe.

Na początku notatki warto odnieść się do ogólnych przykładów wykorzystania takich danych, które padają w transkrypcji i na slajdach.

Na pierwszych slajdach pokazane są wizualizacje sieci powiązań na Twitterze: sieć wsparcia (support network) oraz sieć nadawczą (broadcast network). Przedstawiają one, jak na podstawie samych relacji między kontami (kto do kogo pisze, kogo cytuje, kogo obserwuje) można odtworzyć strukturę społeczności, zidentyfikować konta centralne, grupy użytkowników czy osoby odizolowane. Te wizualizacje ilustrują, że nawet pozornie nieistotne dane o interakcjach można przetworzyć w cenne informacje o strukturze społecznej, przepływie informacji i potencjalnym wpływie poszczególnych kont.

[W tym miejscu wstaw Zdjęcie_01 – slajd z siecią wsparcia na Twitterze] 

[W tym miejscu wstaw Zdjęcie_02 – slajd z siecią typu broadcast na Twitterze]

Na kolejnym slajdzie widać panel z dużą liczbą zdjęć twarzy, będący przykładem narzędzia analitycznego rozwijanego np. przez DARPA do automatycznego wyszukiwania podobieństw cech na obrazach. To ilustruje, że Big Data to nie tylko tekst czy liczby, ale również obrazy i nagrania, które można automatycznie analizować.

[W tym miejscu wstaw Zdjęcie_03 – slajd z mozaiką twarzy (DARPA)]

Cały wykład koncentruje się na tym, jak takie dane są pozyskiwane, przetwarzane i wykorzystywane: zarówno w biznesie (optymalizacja serwisów, reklamy, profilowanie klientów), jak i w administracji publicznej (systemy podatkowe), a także w kontekście bezpieczeństwa informacji, inżynierii społecznej i podatności człowieka.

Dalsza część notatki rozwija krok po kroku wszystkie te wątki tak, aby można je było zrozumieć bez wcześniejszej wiedzy z informatyki czy bezpieczeństwa.

---

2. DANE W OPTYMALIZACJI SERWISÓW I PRODUKTÓW

2.1. Analiza zachowań użytkownika a jakość serwisu

W transkrypcji pojawia się przykład wykorzystania dużych zbiorów danych do optymalizacji serwisów internetowych. Serwis może zbierać informacje o tym, jak długo ładuje się strona, jak szybko użytkownik otrzymuje odpowiedź na zapytanie, gdzie najczęściej klika, w którym miejscu się rozłącza albo porzuca koszyk zakupowy.

Na podstawie takich informacji można:

* przyspieszać działanie serwisu (np. skracać czas ładowania elementów strony),
* poprawiać układ graficzny (przenosić ważne elementy w miejsca, gdzie użytkownik naturalnie patrzy),
* upraszczać formularze i proces zakupowy,
* wykrywać błędy i problemy z wydajnością.

Bezpośrednim źródłem danych mogą być logi serwera, pliki cookie w przeglądarce użytkownika, a także narzędzia analityczne osadzone w kodzie strony.

2.2. Wykorzystanie sprzężenia zwrotnego z mediów społecznościowych i wyszukiwarek

Drugim szeroko omawianym zastosowaniem danych jest obserwowanie reakcji użytkowników na reklamy i treści w mediach społecznościowych oraz w wyszukiwarkach. Kluczowy przykład: reklama produktu, którego jeszcze nie ma.

Scenariusz:

1. Firma projektuje nowy produkt, ale fizycznie jeszcze go nie produkuje.
2. Zanim poniesie koszty produkcji, tworzy kampanię reklamową, często z wizualizacjami produktu.
3. Reklamy są wyświetlane w serwisach społecznościowych, wyszukiwarce i innych miejscach, gdzie firma ma dostęp do statystyk.
4. Analizowana jest reakcja użytkowników:

   * ile osób wchodzi na stronę produktu,
   * ile zapisuje się na newsletter,
   * ile klika w przycisk "chcę kupić" lub "powiadom mnie, kiedy będzie dostępny",
   * jakie komentarze się pojawiają.

Na podstawie tego sprzężenia zwrotnego firma może:

* oszacować opłacalną skalę produkcji,
* określić docelowe grupy odbiorców,
* w niektórych regionach dobrać różne poziomy cen, testując w reklamach różne warianty.

2.3. Cykl życia oprogramowania i znaczenie danych z eksploatacji

Pojawia się ważny wątek: oprogramowania praktycznie nie da się przetestować w 100%. Gdyby celem było odkrycie wszystkich błędów przed wypuszczeniem produktu, program nigdy nie trafiłby do klienta.

Zamiast tego stosuje się podejście:

* testuje się oprogramowanie do rozsądnego poziomu,
* wypuszcza się je do klientów,
* monitoruje się zgłoszenia błędów i inne dane eksploatacyjne,
* reaguje się na krytyczne błędy podczas realnego użytkowania.

Dane z eksploatacji zawierają m.in.:

* logi błędów i awarii,
* informacje o zawieszeniach urządzeń, spadkach wydajności, degradacji jakości podzespołów,
* zgłoszenia użytkowników przekazane przez systemy serwisowe, fora, media społecznościowe.

Taki model sprawia, że dane z "pola" są kluczowym elementem utrzymania jakości i bezpieczeństwa oprogramowania.

---

3. DANE W SYSTEMACH PODATKOWYCH: JPK, KSeF I E-PARAGON

3.1. Jednolity Plik Kontrolny (JPK)

Kolejny obszar, gdzie dane są intensywnie wykorzystywane, to system podatkowy. W Polsce wprowadzono Jednolity Plik Kontrolny (JPK). Jest to standardowy, elektroniczny format, w którym przedsiębiorcy przekazują administracji skarbowej dane podatkowe.

Na jednym ze slajdów widać listę typów plików JPK, powiązanych z różnymi rodzajami danych, m.in.:

* JPK_KR – dane z ksiąg rachunkowych,
* JPK_WB – dane z wyciągów bankowych,
* JPK_MAG – dane z magazynu,
* JPK_VAT – ewidencja zakupów i sprzedaży VAT,
* JPK_FA – faktury VAT,
* JPK_PKPIR – podatkowa księga przychodów i rozchodów,
* JPK_EWP – ewidencje przychodów,
* JPK_SF – sprawozdania finansowe.

[W tym miejscu wstaw Zdjęcie_04 – slajd z listą rodzajów JPK i kasą fiskalną]

Problem historyczny polegał na tym, że dane JPK były wysyłane raz w miesiącu. Oznaczało to, że administracja skarbowa nie mogła zareagować na nadużycia w czasie rzeczywistym. Potrzebny był system, który umożliwia bieżącą weryfikację przepływu faktur i towarów.

3.2. KSeF – Krajowy System e-Faktur

Odpowiedzią na te potrzeby jest Krajowy System e-Faktur (KSeF). Zasada działania:

* W momencie wystawienia faktury w systemie księgowym firmy, dokument jest automatycznie wysyłany do systemu Ministerstwa Finansów.
* Następuje praktycznie natychmiastowe zapisanie faktury w centralnej bazie danych.
* Ministerstwo ma możliwość nie tylko podglądu, ale także automatycznego zestawiania powiązań między fakturami, kontrahentami i przepływem towarów.

Konsekwencje:

* utrudnienie wyłudzeń VAT (np. karuzele podatkowe),
* możliwość wcześniejszego wykrywania nieprawidłowości,
* dalsze "uszczelnianie" systemu podatkowego.

3.3. Czekolada za 6 zł i problem "sprzedaży danych"

Wykładowca przedstawia scenariusz, który kilka lat temu był prognozą, a dziś jest coraz bardziej realny. Załóżmy:

* klient A i klient B kupują tę samą czekoladę,
* nominalna cena czekolady wynosi 10 zł,
* klient A, który np. zgodził się na szerokie przetwarzanie swoich danych lub aktywnie korzysta z e-paragonu, otrzymuje promocję i płaci 6 zł,
* klient B płaci pełne 10 zł.

Różnica 4 zł może być interpretowana jako "wynagrodzenie" za dane, które klient przekazał sprzedawcy, bankowi, operatorowi płatności czy innemu podmiotowi.

Na jednym ze slajdów pokazane jest to graficznie: dwie ceny czekolady oraz fragment zeznania podatkowego PIT z możliwą korektą, w której 4 zł mogłoby być potraktowane jako przychód z wykonanej pracy (sprzedaż danych).

[W tym miejscu wstaw Zdjęcie_05 – slajd z czekoladą i różnymi cenami dla klienta A i B oraz fragmentem PIT]

Dyskusja dotyczy tego, czy Ministerstwo Finansów w przyszłości może uznać takie sytuacje za przychód podatkowy. Obecnie nie ma takiej praktyki, ale wraz z rozwojem narzędzi analitycznych i integracji danych (paragony, faktury, systemy bankowe) teoretycznie można byłoby sprawdzić, kto w zamian za dane otrzymuje tańszy produkt.

3.4. E-paragon i gra interesów wokół danych

W kolejnych latach zaczęto wprowadzać e-paragon – elektroniczny odpowiednik tradycyjnego paragonu fiskalnego.

Na slajdzie dotyczącym e-paragonu opisano go jako nowoczesną i bezpieczną usługę, wygodną zarówno dla sprzedawcy, jak i klienta. Przykładowe zalety:

* brak konieczności drukowania papierowego paragonu,
* łatwiejsze przechowywanie dowodów zakupu,
* możliwość automatycznego przekazywania danych do aplikacji finansowych.

[W tym miejscu wstaw Zdjęcie_06 – slajd z opisem e-paragonu i zdjęciem klawiatury kasy]

W praktyce wokół e-paragonu toczyła się jednak silna gra interesów, ponieważ dane z paragonów są bardzo wartościowe:

* dla banków (analiza zachowań konsumenckich, scoring kredytowy),
* dla sieci handlowych (dokładne profilowanie klientów, personalizowane promocje),
* dla firm marketingowych i amerykańskich Big Techów (precyzyjna reklama),
* dla Ministerstwa Finansów (monitorowanie obrotu, walka z szarą strefą).

Klient najczęściej nie zdaje sobie sprawy z pełnej wartości własnych danych i w większości przypadków nie wie, kto i na jakich zasadach je kupuje czy wymienia.

---

4. EWOLUCJA INTERNETU I SERWISÓW

Wykładowca zwraca uwagę, że rozwój technologii zaczął się niewinnie.

* Początkowo, w czasach pierwszych kontaktów z internetem, dominował tekst. Używano takich usług jak Gopher, które pozwalały przeglądać pliki tekstowe i pobierać je z serwerów.
* Typowy, znany dziś protokół FTP (File Transfer Protocol) nie był jeszcze powszechny.
* Po kilku latach pojawiła się usługa WWW (World Wide Web), która wprowadziła graficzne strony internetowe, hiperłącza i przeglądarki.

Wraz z WWW nastąpił gwałtowny rozwój funkcjonalności. Z prostych stron informacyjnych zaczęły wyrastać:

* sklepy internetowe,
* systemy obsługi klienta,
* platformy sprzedażowe i aukcyjne,
* serwisy społecznościowe,
* systemy płatnicze i bankowość elektroniczna.

Elementy, które początkowo były tylko dodatkiem do strony (np. moduł sklepu), przekształciły się w osobne firmy i rozbudowane platformy. Dziś takie platformy często nie są jedynie "stroną", lecz pełnym ekosystemem usług, w którym kluczowym zasobem są dane użytkowników.

---

5. PROFILOWANIE KLIENTA I AUKCJA REKLAM W 200 MILISEKUND

5.1. Klient jako towar

W wykładzie pada stwierdzenie, że każdy użytkownik, wchodząc na stronę, staje się towarem. W ciągu około 200 milisekund, czyli ułamka sekundy, trwa niewidoczna dla nas aukcja naszego profilu.

Proces przebiega w uproszczeniu tak:

1. Użytkownik wchodzi na stronę internetową.
2. Strona zawiera kod odwołujący się do systemu reklamowego.
3. System reklamowy wysyła na giełdę reklam zapytanie zawierające profil użytkownika (na podstawie cookies, historii, lokalizacji itp.).
4. Reklamodawcy otrzymują informację o użytkowniku i decydują, ile są skłonni zapłacić za wyświetlenie mu reklamy.
5. W ciągu ok. 200 ms przeprowadzana jest aukcja w trybie real time bidding (RTB).
6. Wygrywa reklamodawca, który zaoferował najwyższą stawkę przy danym dopasowaniu profilu.
7. Do użytkownika trafia odpowiednia reklama.

Na slajdach widać kilka schematów ilustrujących ten proces: od poszukiwania "klienta podobnego" (look-alike), przez przepływ żądania od przeglądarki przez serwer reklamowy, po szczegóły licytacji.

[W tym miejscu wstaw Zdjęcie_07 – slajd z drzewem serwisu / strukturą strony www]

[W tym miejscu wstaw Zdjęcie_08 – slajd "Ustalanie profilu poszukiwanego klienta (look-alike)" z reklamodawcą, agencją, brokerem danych i bazą CRM]

[W tym miejscu wstaw Zdjęcie_09 – slajd z przepływem: użytkownik – przeglądarka – serwer reklam – platforma podaży]

[W tym miejscu wstaw Zdjęcie_10 – slajd o licytacji na giełdzie reklam (RTB)]

[W tym miejscu wstaw Zdjęcie_11 – slajd z pełnym schematem SSP, DSP, DMP, agencją mediową i brokerem danych]

Kluczowe elementy tego ekosystemu:

* Reklamodawca – podmiot, który chce znaleźć klientów na swoje produkty.
* Agencja mediowa – pośrednik planujący kampanię, określający kryteria dotarcia.
* Broker danych – firma gromadząca dane o użytkownikach z różnych źródeł (cookies, aplikacje, bazy partnerów).
* DSP (Demand Side Platform) – platforma obsługująca reklamodawców, pozwalająca im licytować wyświetlenia reklam.
* SSP (Supply Side Platform) – platforma po stronie wydawcy, sprzedająca powierzchnię reklamową.
* DMP (Data Management Platform) – system do zarządzania profilami użytkowników.

5.2. Jakie dane są przekazywane podczas licytacji

Zapytanie wysyłane na giełdę reklam zwykle zawiera:

* identyfikator użytkownika (z cookies),
* płeć, jeśli jest znana,
* rok urodzenia,
* numer IP i lokalizację przybliżoną (np. miasto),
* historię odwiedzin i zainteresowań (wynikającą z trackingu),
* adres docelowej strony, na której ma się pojawić reklama,
* kategorię treści, którą użytkownik przegląda.

Na tej podstawie algorytm ocenia dopasowanie użytkownika do kampanii reklamodawcy. Im większa zgodność, tym wyższą stawkę reklamodawca może zaoferować. Pojedyncza wygrana aukcja to zwykle kwota rzędu kilku tysięcznych dolara, ale przy milionach odsłon sumaryczne przychody serwisów są istotne.

5.3. Synchronizowanie ciasteczek (cookie syncing / matching)

Po zakończeniu aukcji dane o użytkowniku są synchronizowane między różnymi podmiotami uczestniczącymi w ekosystemie reklamowym.

Na osobnym slajdzie pokazano schemat "synchronizowania ciasteczek":

* przeglądarka użytkownika posiada identyfikatory zapisane przez różne domeny (SSP, DSP, inne podmioty),
* po licytacji identyfikatory są wymieniane i ujednolicane,
* dzięki temu użytkownik może być rozpoznany przy kolejnych wizytach, nawet jeśli reklamy obsługuje inny partner.

[W tym miejscu wstaw Zdjęcie_12 – slajd "Synchronizowanie ciasteczek"]

Oznacza to, że nawet jeśli pojedyncza strona ma ograniczony wgląd w historię użytkownika, to po stronie brokerów danych tworzony jest spójny, międzyserwisowy profil na podstawie połączonych identyfikatorów.

---

6. CIASTECZKA (COOKIES) W HTTP I DNS

6.1. Czym jest cookie HTTP

Cookie (ciasteczko) to niewielki fragment danych, który serwer HTTP może zapisać w przeglądarce użytkownika. Najprostszy przykład:

* przy logowaniu serwer nadaje użytkownikowi losowy identyfikator sesji,
* identyfikator jest zapisywany w cookie,
* przy każdym kolejnym żądaniu przeglądarka odsyła cookie,
* serwer rozpoznaje użytkownika i wie, że jest zalogowany.

Specyfikacja ciasteczek HTTP jest opisana w dokumencie RFC (na slajdzie widać nagłówek "HTTP State Management Mechanism").

[W tym miejscu wstaw Zdjęcie_13 – slajd z dokumentem RFC o HTTP cookies]

Ciasteczka mogą zawierać nie tylko identyfikator sesji, ale również inne informacje, np. preferencje językowe czy koszyk zakupowy. Problem zaczyna się wtedy, gdy cookies są używane do śledzenia aktywności użytkownika na wielu stronach (tzw. third-party cookies).

6.2. Dlaczego warto czyścić cookies

Wykładowca zwraca uwagę, że warto regularnie czyścić ciasteczka lub korzystać z trybu prywatnego, aby ograniczać profilowanie. Oczywiście powoduje to różne niedogodności:

* częstsze konieczności logowania,
* niektóre strony mogą przestać działać poprawnie lub będą wymuszać zaakceptowanie plików cookie okienkami,
* część treści może się w ogóle nie załadować.

Mimo to regularne czyszczenie cookies redukuje ilość danych dostępnych dla brokerów, reklamodawców i innych podmiotów.

6.3. Cookies w DNS

Może się wydawać, że ciasteczka są wyłącznie domeną protokołu HTTP. Tymczasem istnieje także mechanizm DNS Cookies, opisany w osobnym RFC.

[W tym miejscu wstaw Zdjęcie_14 – slajd z dokumentem RFC o DNS cookies]

DNS (Domain Name System) to system tłumaczący nazwy domen (np. "example.com") na adresy IP serwerów. Kiedy wpisujesz w przeglądarkę nazwę serwera zamiast numeru IP, Twoje urządzenie odwołuje się do serwera DNS.

W mechanizmie DNS Cookies możliwe jest dołączenie dodatkowego pola z danymi, które działa podobnie jak cookie w HTTP. Na jednym ze slajdów widać zrzut z programu Wireshark, w którym zaznaczono fragment pakietu DNS zawierający takie cookie.

[W tym miejscu wstaw Zdjęcie_15 – slajd z Wiresharkiem i zaznaczonym DNS Cookie]

To oznacza, że śledzenie użytkownika może odbywać się nie tylko na poziomie przeglądarki i stron WWW, lecz także na niższych warstwach sieciowych.

---

7. PIKSELE ŚLEDZĄCE I NIEWIDOCZNA TELEMETRIA

Ciasteczka nie są jedynym narzędziem śledzenia użytkowników. Wykładowca przedstawia przykład tzw. piksela śledzącego (tracking pixel).

Jest to zwykle:

* obrazek o rozdzielczości 1x1 piksel,
* w formacie GIF lub PNG,
* wstawiony w kod strony lub maila,
* niewidoczny dla użytkownika,
* zawierający unikalny identyfikator w adresie URL.

Kiedy przeglądarka pobiera ten obrazek z serwera, jest to jednocześnie żądanie HTTP, które:

* ujawnia adres IP, typ przeglądarki, system operacyjny,
* potwierdza, że dana strona lub mail zostały otwarte,
* przekazuje unikalny identyfikator użytkownika zaszyty np. w parametrach adresu.

Na slajdzie pokazano przykład piksela 1x1 GIF o rozmiarze 44 bajtów, znalezionego na serwisie Niebezpiecznik.

[W tym miejscu wstaw Zdjęcie_16 – slajd z listą połączeń i szczegółami piksela GIF z Niebezpiecznika]

Widzimy tam:

* listę domen, do których przeglądarka się łączy (np. statystyczne serwisy analityczne, serwisy reklamowe),
* szczegóły pliku GIF, w tym identyfikatory w adresie,
* wskazanie, że ten maleńki obrazek służy do telemetrii, której użytkownik nie widzi.

Zastosowania tracking pixel:

* potwierdzenie otwarcia maila,
* śledzenie, które fragmenty strony są oglądane,
* korelowanie wizyt na różnych stronach należących do tego samego podmiotu.

---

8. TRACKERY NA STRONACH PUBLICZNYCH I WRAŻLIWE TEMATY

Na kolejnych slajdach omówiono raport (ok. 2019 rok), w którym przeanalizowano strony publiczne w wielu krajach europejskich pod kątem obecności trackerów. Chodziło szczególnie o strony rządowe i serwisy związane ze zdrowiem.

Na jednym slajdzie widać długą listę firm śledzących użytkowników, wśród nich:

* duże korporacje technologiczne,
* serwisy analityczne i reklamowe,
* rozmaite podmioty, które oferują skrypty do analiz ruchu, reklam i personalizacji treści.

[W tym miejscu wstaw Zdjęcie_17 – slajd z listą firm trackujących na serwisach publicznych]

Na kolejnym slajdzie przedstawiono przykłady tego, o czym użytkownicy mogli czytać w tych serwisach. Pod nagłówkami różnych krajów (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy) widzimy tematy wyszukiwań i artykułów:

* HIV,
* ciąża i aborcja,
* choroby psychiczne,
* alkoholizm,
* nowotwory (rak).

[W tym miejscu wstaw Zdjęcie_18 – slajd z tabelą tematów: HIV, Pregnancy, Mental Illness, Alcoholism, Cancer]

Są to informacje wyjątkowo wrażliwe. Użytkownicy odwiedzający takie strony prawdopodobnie nie chcą, aby ktoś profilował ich na podstawie tych wizyt. Mimo to trackery obecne na stronach mogą przekazywać dane o tych odwiedzinach podmiotom zewnętrznym.

Tu pojawia się problem etyczny: serwisy finansowane z pieniędzy publicznych (czyli de facto z podatków obywateli) wykorzystują skrypty, które profilują tych obywateli w celach komercyjnych. Dodatkowo dane te mogą być sprzedawane dalej np. dużym firmom technologicznym.

---

9. INŻYNIERIA SPOŁECZNA I SOCJOTECHNIKA

9.1. Zmiana kanałów ataku

Socjotechnika (inżynieria społeczna) to wykorzystanie mechanizmów psychologicznych i społecznych do manipulowania ludźmi w taki sposób, aby skłonić ich do wykonania określonej czynności, często niekorzystnej dla nich samych.

Historycznie:

* kiedyś typowym kanałem były listy papierowe,
* później pojawiły się maile,
* dziś ataki często używają telefonu (rozmowy głosowe),
* jutro mogą wykorzystywać wideo z generowanym w czasie rzeczywistym obrazem i głosem osoby, którą znamy (deepfake).

W transkrypcji pojawia się uwaga, że prawdopodobnie wkrótce będziemy rozmawiać z "córką" czy "synem", podczas gdy będzie to tylko wygenerowany obraz i głos, a pod spodem atakujący. Pierwsze przykłady takiej manipulacji już się pojawiają w reklamach i filmach ostrzegawczych.

9.2. Przykład listu z kancelarii Lex Superior

Na slajdach pokazano pismo papierowe od spółki "Kancelaria Prawa Własności Intelektualnej Lex Superior sp. z o.o.", dotyczące rzekomego naruszenia praw autorskich w sieci BitTorrent.

[W tym miejscu wstaw Zdjęcie_19 – pierwsza strona pisma Lex Superior z kwotą 750 zł i nagłówkiem "Przedsądowe wezwanie do zapłaty"]

[W tym miejscu wstaw Zdjęcie_20 – druga strona pisma, sygnatura sprawy, odniesienie do Komendy Miejskiej Policji w Olsztynie]

W piśmie:

* żąda się zapłaty 750 zł tytułem zadośćuczynienia za "naruszenie praw autorskich",
* powołuje się na prowadzoną sprawę w Komendzie Miejskiej Policji w Olsztynie (sygnatura faktycznie istniała),
* sugeruje się, że brak zapłaty może prowadzić do postępowania karnego.

Mechanizm działania:

* podmiot udostępnia w sieci BitTorrent chronione prawem autorskim materiały,
* osoby je pobierające jednocześnie je udostępniają (taka jest natura BitTorrent),
* podmiot zgłasza na policję fakt udostępniania pliku,
* policja, działając zgodnie z przepisami, ustala adresy IP i dane abonentów,
* lista tych osób trafia do zgłaszającego,
* kancelaria masowo rozsyła pisma z wezwaniem do zapłaty.

W ten sposób organy ścigania zostają wykorzystane jako "darmowy zbieracz danych" do akcji quasi-windykacyjnej.

9.3. Wideo z ulicy – jak ludzie podają wrażliwe dane

Na wykładzie odtworzono materiał, w którym dziennikarz pyta przypadkowych przechodniów na ulicy, czy podaliby swój numer PESEL. Na pierwsze, wprost zadane pytanie większość odpowiada "nie". Ale po lekkim przeformułowaniu pytania ("czy jest pani w stanie podać swój PESEL z pamięci?") część osób zaczyna recytować numer, nie zastanawiając się nad konsekwencjami.

Mechanizmy wykorzystywane w takim scenariuszu:

* pośpiech i presja czasu,
* efekt rywalizacji ("zobaczymy, kto zna swój PESEL z pamięci"),
* oderwanie uwagi od treści pytania, skoncentrowanie na zadaniu ("czy potrafię?").

Pokazuje to, że nawet osoby świadome, że nie powinny podawać danych, mogą to zrobić, jeśli zostaną odpowiednio "ustawione" przez socjotechnika.

9.4. Fundamentalne reguły socjotechniki

Na slajdzie zebrano siedem podstawowych reguł wykorzystywanych w inżynierii społecznej.

[W tym miejscu wstaw Zdjęcie_21 – slajd z listą 7 reguł socjotechniki]

Reguła 1 – wzajemności
Jeśli ktoś daje nam coś (pomoc, prezent, rabat), pojawia się silna potrzeba rewanżu. Przykład: degustacje w marketach. Po przyjęciu próbki czujemy się zobowiązani, by coś kupić.

Reguła 2 – konsekwencji
Kiedy już się w coś zaangażujemy, mamy tendencję, aby doprowadzić to do końca, nawet jeśli warunki się zmieniają. W socjotechnice wykorzystuje się to przez długotrwałe kampanie, stopniowe zwiększanie wymagań i zobowiązań.

Reguła 3 – dowodu społecznego
Zdecydowanie łatwiej jest nas przekonać, jeśli widzimy, że "wszyscy tak robią". Stąd popularność sondaży, recenzji, lajków, liczników "X osób kupiło ten produkt".

Reguła 4 – sympatii
Chętniej ulegamy prośbom osób, które lubimy. Dlatego w reklamach występują lubiani aktorzy, a w phishingu często podszywa się pod osobę bliską.

Reguła 5 – autorytetu
Trudno przeciwstawić się osobie, którą postrzegamy jako kompetentną lub stojącą wyżej w hierarchii. Socjotechnicy podszywają się pod policję, bank, administratora, przełożonego. Sposobem obrony jest zadawanie pytań i weryfikacja źródła.

Reguła 6 – niedostępności
Towary lub okazje trudnodostępne wydają się cenniejsze. Komunikaty typu "ostatnie sztuki", "oferta ważna tylko dziś" zwiększają presję decyzyjną.

Reguła 7 – wartości
Blisko powiązana z niedostępnością. Jeśli coś jest reklamowane jako bardzo wartościowe (finansowo, prestiżowo), odbiorca łatwiej akceptuje wysoką cenę czy ryzyko.

Znajomość tych reguł pozwala je rozpoznawać w codziennych sytuacjach: w reklamach, rozmowach telefonicznych, mailach czy nawet w relacjach osobistych.

---

10. KOMUNIKACJA WERBALNA I NIEWERBALNA ORAZ JEJ AUTOMATYCZNA ANALIZA

10.1. Czym jest komunikacja interpersonalna

Komunikacja interpersonalna to wymiana informacji między ludźmi. Można ją podzielić na:

* komunikację werbalną – opartą na słowie (co mówimy i jakich słów używamy),
* komunikację niewerbalną – opartą na mowie ciała, tonie głosu, mimice, kontakcie wzrokowym, gestach, sposobie ubioru i otoczeniu.

[W tym miejscu wstaw Zdjęcie_22 – slajd z rozróżnieniem komunikacji werbalnej i niewerbalnej]

10.2. Komunikacja niewerbalna jako źródło danych

Wykładowca podkreśla, że obecnie nie tylko ludzie, ale też algorytmy potrafią interpretować komunikację niewerbalną:

* mimika twarzy może wskazywać na emocje (radość, smutek, zaskoczenie, strach),
* ruchy ciała i sposób siedzenia mogą zdradzać napięcie lub znudzenie,
* ton i tempo mowy mogą sugerować stres lub ekscytację.

Na slajdach pojawia się zestawienie: z jednej strony normalna strona sklepu internetowego, z drugiej schemat wykrywania twarzy i emocji oraz zdjęcie osoby patrzącej w smartfon.

[W tym miejscu wstaw Zdjęcie_23 – slajd z ekranem sklepu, detekcją twarzy i osobą z telefonem]

Współczesne urządzenia (smartfony, laptopy) mają kamerki i mikrofony skierowane na użytkownika. Teoretycznie umożliwia to analizę jego reakcji na wyświetlane treści w czasie rzeczywistym:

* co wzbudza zainteresowanie,
* co wywołuje irytację,
* kiedy użytkownik jest zmęczony.

Takie dane mogą być wykorzystywane do personalizacji treści, ale również do profilowania psychologicznego. Wykładowca przywołuje przykłady algorytmów serwisów społecznościowych, które rozpoznawały symptomy załamania psychicznego i przekierowywały użytkownika do poradni.

10.3. Interakcje z asystentami AI

Przytaczane są anegdoty związane z asystentami AI na smartfonach (np. Copilot, inne systemy):

* kolega wykładowcy sprawdzał, jak AI reaguje na agresję słowną,
* po pewnym czasie system sam połączył go z telefoniczną linią wsparcia dla osób o agresywnych zachowaniach,
* w innym przypadku AI przyznała się do ograniczeń ("nie potrafię pisać poprawnie po polsku").

Te przykłady pokazują, że algorytmy potrafią interpretować nie tylko treść wypowiedzi, ale także jej emocjonalny ton. W przyszłości podobne mechanizmy mogą być używane wobec pracowników firm, co tworzy nowy wektor ataku: nie na system informatyczny, lecz na samą osobę (np. poprzez manipulację jej stanem emocjonalnym).

---

11. PODATNOŚCI: TECHNOLOGIA, PROCEDURY, CZŁOWIEK

11.1. Gdzie może pojawić się podatność

Podatność to słaby punkt, który umożliwia naruszenie bezpieczeństwa. Może dotyczyć:

* technologii (błędy w oprogramowaniu, konfiguracji, sprzęcie),
* procedur (luki w procesach, złe przepisy, niedoczytane regulaminy),
* ludzi (niedostateczne przeszkolenie, rutyna, emocje, cechy charakteru).

Wykładowca podkreśla, że budowanie bezpieczeństwa wymaga spojrzenia na wszystkie te obszary równocześnie.

Na jednym ze slajdów widoczna jest szeroka tabela "Podatności", obejmująca m.in.: wirusy, robaki sieciowe, konie trojańskie, skanowanie, podsłuch, inżynierię społeczną, SPAM, odmowę dostępu, nieautoryzowaną zmianę danych, naruszenia procedur i awarie łącza.

[W tym miejscu wstaw Zdjęcie_24 – slajd z tabelą kategorii podatności]

11.2. Typy pracowników a bezpieczeństwo

Na kolejnym slajdzie przedstawiono z przymrużeniem oka typologię pracowników (lub potencjalnych pracowników) opisaną przez firmę Mediarecovery, np.:

[W tym miejscu wstaw Zdjęcie_25 – slajd z opisami typów osób: Aktualizator, Antysystemowy anarchista itd.]

Przykładowe typy:

* "Aktualizator" – osoba trzymająca wiele wersji tego samego programu, filmów itd., kolekcjonująca aktualizacje, czasem bez refleksji nad bezpieczeństwem.
* "Antysystemowy anarchista" – nie ufa oficjalnym kanałom, szuka treści w niepewnych miejscach, co zwiększa ryzyko infekcji.
* "Cichociemny guerrilla" – osoba, która tworzy kopie danych i zabiera je ze sobą, np. do domu, co rodzi problem wycieku informacji.
* "Maniakalny powielacz" czy "operator szalonej maszyny" – osoby, które niepotrzebnie logują się wszędzie, testują nowe programy, instalują dużo oprogramowania, wprowadzając chaos.

Choć opis jest humorystyczny, przesłanie jest poważne: różne nawyki i cechy pracowników mogą znacząco wpływać na poziom bezpieczeństwa organizacji.

11.3. Człowiek jako wektor ataku

Przywołany jest przykład gry Pokémon Go. Wykładowca ironicznie opisuje ją jako "genialny wynalazek służb", ponieważ użytkownicy realizowali zadanie fotografowania określonych miejsc (punktów na mapie) w zamian za wirtualne punkty.

Taki "agent" za darmo wykonuje rekonesans:

* wchodzi w różne zakamarki budynków i terenów,
* robi zdjęcia,
* nie zastanawia się, co znajduje się w tle.

Podobny schemat można wyobrazić sobie w kontekście firm: pracownik lub gość może nieświadomie fotografować wrażliwe obszary (serwerownie, dokumenty, tablice projektowe) w ramach gry lub aplikacji zbierającej dane.

11.4. Pracownicy zewnętrzni jako zagrożenie

Wspomniany zostaje także przykład personelu sprzątającego. Osoba zatrudniona poniżej swoich kwalifikacji może:

* swobodnie poruszać się po budynku po godzinach pracy,
* obserwować, co stoi na biurkach, jakie systemy są włączone,
* zdobywać informacje o rozmieszczeniu sprzętu, sposobach zabezpieczenia,
* wykorzystać zdobytą wiedzę do późniejszego ataku.

To przykład, jak ważna jest ocena ryzyka także w obszarze zwykłych czynności organizacyjnych, a nie tylko konfiguracji systemów IT.

---

12. PRZYKŁADY REALNYCH INCYDENTÓW

12.1. Idea Bank – ujawnienie adresów mailowych

W tym przypadku pracownik (nazwany umownie "pan Krzysztof") rozesłał wiadomość do dużej grupy klientów, używając zwykłego pola adresata, zamiast pola ukrytej kopii (UDW/BCC). W efekcie każdy klient zobaczył adresy mailowe wszystkich pozostałych.

Możliwe przyczyny:

* nowy pracownik nie został przeszkolony,
* pracownik był przeszkolony, ale nie uważał,
* dotychczas pracował tylko z wewnętrznymi listami pracowników i takie działanie było tam normą.

Odpowiedzialność rozkłada się na:

* pracownika, który popełnił błąd,
* przełożonych i dział HR, którzy nie zapewnili właściwego szkolenia,
* informatyków i administratorów, którzy nie wprowadzili technicznych ograniczeń uniemożliwiających użycie niewłaściwego pola przy mailach masowych.

12.2. BZ WBK – phishing z fałszywą stroną banku

Na slajdzie widać treść maila podszywającego się pod bank BZ WBK.

[W tym miejscu wstaw Zdjęcie_26 – slajd z treścią maila "Blokada rachunku BZWBK" i linkiem do fałszywej strony]

Mail informuje o rzekomej blokadzie rachunku i zachęca do kliknięcia w link w celu odblokowania. Po przełączeniu się na widok tekstowy w kliencie pocztowym okazuje się, że link prowadzi na zewnętrzną domenę, a nie na stronę banku.

Na fałszywej stronie:

* layout jest bardzo podobny do oryginalnego,
* użytkownik proszony jest o login i hasło,
* w kolejnych krokach o dane karty płatniczej.

W czasie opisywanego incydentu bank posiadał już dwuskładnikową autoryzację logowania, więc samo wykradzenie loginu i hasła nie wystarczało do przejęcia rachunku, ale dane karty mogły zostać wykorzystane do transakcji bez dodatkowego potwierdzenia.

12.3. BZ WBK i zmiana ustawień autoryzacji Przelew24

Drugi przykład dotyczy błędu po stronie samego banku.

[W tym miejscu wstaw Zdjęcie_27 – slajd z oświadczeniem BZ WBK w sprawie autoryzacji Przelew24]

Klienci zauważyli, że w ustawieniach konta opcja "wymagaj kodu SMS przy płatnościach Przelew24" została zmieniona na "nie", mimo że sami tego nie robili. Bank wyjaśnił, że było to skutkiem zmiany systemu w 2015 roku:

* podczas migracji danych zabrakło pola na tę informację w nowym modelu rekordu,
* informatyk podjął decyzję, by domyślnie ustawić tę opcję na "nie",
* w efekcie wiele transakcji mogło być wykonywanych do 10 000 zł bez potwierdzenia SMS.

Prawidłowe podejście z punktu widzenia bezpieczeństwa: w sytuacji niepewności należy ustawić parametry na wariant maksymalnie bezpieczny (wymagaj kodu), a nie najwygodniejszy.

12.4. mBank – skrypt trackujący w części zalogowanej

Na kolejnych slajdach analizowany jest przypadek mBanku, w którym w części zalogowanej serwisu bankowości internetowej znalazł się zewnętrzny skrypt trackujący "get.2u.pl", związany z firmą Gemius.

[W tym miejscu wstaw Zdjęcie_28 – slajd z zrzutem mBanku i adresem żądania do gemius]

[W tym miejscu wstaw Zdjęcie_29 – slajd z odpowiedzią mBanku, że dane były anonimowe]

Argumentacja banku:

* dane były wysyłane anonimowo,
* nie istniało zagrożenie dla bezpieczeństwa środków,
* skrypty były testowane przez zewnętrznego audytora.

Problem:

* w części zalogowanej banku nie powinno się pojawiać nic, co nie pochodzi bezpośrednio z serwerów banku,
* nawet jeśli dane są "anonimowe", połączenie ich z innymi źródłami może prowadzić do rekonstruowania profili klientów (np. zamożność, częstotliwość logowania).

12.5. KNF – zainfekowane pliki na stronie urzędu

Na ostatnim slajdzie widać przykład incydentu związanego z Komisją Nadzoru Finansowego (KNF).

[W tym miejscu wstaw Zdjęcie_30 – slajd z opisem zainfekowanego pliku JS z domeny knf.gov.pl i adresami serwerów]

Opis:

* na stronie KNF znajdował się plik JavaScript osadzony na stałe,
* przed uruchomieniem w środowisku produkcyjnym plik był testowany,
* mimo tego doszło do infekcji – skrypt komunikował się z serwerami o podejrzanych adresach IP,
* plik mógł powodować pobieranie złośliwego kodu na komputery użytkowników.

To przykład, że nawet instytucje nadzorcze mogą paść ofiarą błędów bezpieczeństwa, a klienci banków (pracownicy korzystający ze stron KNF) także mogą zostać zainfekowani mimo zachowania standardowych ostrożności.

---

13. ANALIZA RYZYKA I POLITYKA BEZPIECZEŃSTWA

13.1. Aktyw, zagrożenie, podatność, ryzyko

W normie PN-ISO/IEC 27001, dotyczącej zarządzania bezpieczeństwem informacji, podstawowymi pojęciami są:

* aktywo – coś, co ma wartość dla organizacji (tu: informacja, dane),
* zagrożenie – potencjalne zdarzenie, które może zaszkodzić aktywu,
* podatność – słaby punkt, który może zostać wykorzystany przez zagrożenie,
* ryzyko – iloczyn prawdopodobieństwa zdarzenia i wielkości jego skutków.

Zadaniem zespołu ds. bezpieczeństwa jest identyfikacja aktywów, określenie ich wartości (także na rynku, nie tylko dla samej firmy), analiza zagrożeń i podatności oraz dobranie środków zaradczych, które zredukują ryzyko do akceptowalnego poziomu.

Jeśli koszt przełamania zabezpieczeń jest wyższy niż potencjalna wartość zdobytych danych, atakujący zwykle przeniosą się na łatwiejszy cel. Problem pojawia się wtedy, gdy nasza organizacja jest jedynym miejscem, gdzie znajdują się pożądane informacje lub gdy jest najsłabiej chronionym ogniwem w łańcuchu.

13.2. Warstwowe podejście do zabezpieczeń (model ISO/OSI)

Wykładowca przypomina, że mamy siedem warstw modelu ISO/OSI:

1. fizyczną,
2. łącza danych,
3. sieciową,
4. transportową,
5. sesji,
6. prezentacji,
7. aplikacji.

Zabezpieczenia często wdraża się wyłącznie na warstwie aplikacji (np. hasła w systemie, certyfikaty HTTPS). To jednak za mało.

Lepsze podejście to stosowanie wielowarstwowej ochrony:

* na warstwie fizycznej – kontrola dostępu do pomieszczeń, monitoring,
* na warstwach sieciowych – firewalle, segmentacja sieci, VPN,
* na warstwie systemu operacyjnego – separacja kont, aktualizacje,
* na warstwie aplikacji – autoryzacja, logowanie zdarzeń, walidacja danych.

Dzięki temu nawet jeśli jedno zabezpieczenie zawiedzie, kolejne mogą zatrzymać atak.

---

14. VPN, BLOKERY TRACKERÓW I OGRANICZENIA PRAKTYCZNE

W dyskusji pojawia się pytanie o skuteczność blokowania trackerów przy pomocy VPNów i przeglądarek.

Wnioski z wykładu:

* blokery reklam i trackerów mogą powodować, że część serwisów (szczególnie streamingowych) przestaje działać, dopóki nie wyłączymy blokowania,
* poważne serwisy VOD potrafią wykrywać zakończenia VPN i odmawiać dostępu, jeśli użytkownik nie łączy się z sieci domowej,
* serwisy rządowe (gov) również weryfikują, czy połączenie nie pochodzi z adresu znanego jako wyjście z VPN,
* niektóre systemy (np. Windows) potrafią "puszczać" zapytania DNS poza tunel VPN, co prowadzi do przecieków informacji o odwiedzanych domenach.

W związku z tym VPN nie jest magicznym narzędziem zapewniającym anonimowość. Może poprawić prywatność, ale wymaga konfiguracji i świadomości ograniczeń.

---

15. UTRATA SMARTFONA I PROBLEM DRUGIEGO CZYNNIKA

Na końcu wykładu pojawia się scenariusz: użytkownik ma na smartfonie pełną tożsamość cyfrową (bankowość, loginy, kody 2FA, e-dowód) i ktoś kradnie mu telefon.

Procedura zwykle wygląda tak:

* użytkownik loguje się z innego urządzenia (np. komputera) na swoje konto Apple ID lub Google,
* oznacza telefon jako zgubiony/skradziony,
* włącza blokadę urządzenia i możliwość jego lokalizacji,
* ewentualnie zdalnie kasuje dane.

Problem:

* żeby to zrobić, trzeba znać hasło do konta głównego,
* często drugim czynnikiem uwierzytelnienia jest właśnie ten skradziony telefon,
* jeśli użytkownik nie ma alternatywnego sposobu autoryzacji (np. innego urządzenia, klucza sprzętowego), może być mu trudno przejąć szybko kontrolę nad kontem.

Wykładowca sugeruje, że lepiej mieć drugi, niezależny czynnik (np. inne urządzenie, zegarek z eSIM, fizyczny token), który umożliwia zablokowanie głównego urządzenia w razie kradzieży. Trzeba jednak uwzględnić w tym koszty i praktyczność.

---

16. PODSUMOWANIE

Cały omawiany materiał układa się w spójny obraz:

1. Dane są gromadzone praktycznie wszędzie – od kas fiskalnych przez bankowość, serwisy internetowe, media społecznościowe, aż po telefony i kamery.
2. Big Data umożliwia nowe modele biznesowe: testowanie produktów, zanim powstaną, dokładną personalizację cen (przykład z czekoladą), profilowanie klientów w ułamku sekundy na potrzeby reklam.
3. Te same mechanizmy są wykorzystywane przez administrację publiczną w systemach takich jak JPK, KSeF czy e-paragon, co zwiększa kontrolę nad obrotem gospodarczym.
4. Śledzenie użytkownika odbywa się wieloma kanałami: cookies HTTP i DNS, piksele śledzące, trackery na stronach, urządzenia mobilne. Nawet serwisy publiczne potrafią profilować odwiedzających w bardzo wrażliwych tematach.
5. Najsłabszym ogniwem pozostaje człowiek – zarówno jako klient podatny na socjotechnikę (reguły wzajemności, autorytetu, pośpiechu), jak i jako pracownik, który może popełnić błąd konfiguracji, wysłać maile nie w to pole albo zainstalować niewłaściwy skrypt.
6. Z punktu widzenia organizacji konieczne jest systemowe podejście do bezpieczeństwa oparte na analizie ryzyka, normach takich jak ISO/IEC 27001 oraz warstwowych zabezpieczeniach na wszystkich poziomach modelu ISO/OSI.
7. Rozwój algorytmów AI i możliwości analizy komunikacji niewerbalnej sprawia, że przyszłe ataki mogą być wymierzone nie tyle w systemy, co w emocje i decyzje ludzi.

Notatka obejmuje główne wątki transkrypcji i wiąże je z treścią slajdów, wskazując miejsca, gdzie należy wstawić poszczególne obrazy. Dzięki wprowadzeniu dodatkowych definicji i kontekstu można zrozumieć omawiane zagadnienia bez wcześniejszej wiedzy specjalistycznej.
