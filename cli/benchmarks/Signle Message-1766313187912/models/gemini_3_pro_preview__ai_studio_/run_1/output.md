# Gemini 3 Pro Preview (Ai Studio) - Run 1

Token count: 8632
Word count: 3197
Character count: 23944

---

Poniżej znajduje się niezwykle szczegółowa i rozbudowana notatka z wykładu na temat Big Data, cyberbezpieczeństwa, socjotechniki oraz mechanizmów przetwarzania danych w nowoczesnym świecie cyfrowym. Notatka została przygotowana z myślą o osobie, która nie posiada żadnej wcześniejszej wiedzy technicznej, dlatego wszelkie pojęcia specjalistyczne zostały dokładnie wyjaśnione w treści.

---

# KOMPLEKSOWA NOTATKA: Big Data, Przetwarzanie Danych i Cyberbezpieczeństwo w Praktyce

## Wstęp: Rola danych we współczesnym świecie

Żyjemy w epoce, w której dane stały się jednym z najcenniejszych zasobów. Ilość informacji generowanych każdego dnia jest ogromna, a dostęp do nich – dla podmiotów, które potrafią je zbierać i analizować – jest niemal nieograniczony. Głównym celem gromadzenia tych danych nie jest tylko ich posiadanie, ale **optymalizacja**.

### Optymalizacja serwisów i sprzężenie zwrotne (Feedback Loop)

Współczesne serwisy internetowe i aplikacje nie są statycznymi tworami. Są one nieustannie udoskonalane w oparciu o analizę zachowań użytkowników.
*   **Responsywność:** Analizuje się, jak szybko użytkownik uzyskuje poszukiwaną informację. Jeśli proces trwa zbyt długo, serwis jest modyfikowany.
*   **Media społecznościowe i wyszukiwarki:** Są to gigantyczne "odkurzacze" danych. Każde kliknięcie, wyszukanie hasła, a nawet czas spędzony na patrzeniu na dane zdjęcie, jest rejestrowany.

==Screenshot for page 1==
==Screenshot for page 2==

Powyższe grafiki (Slajd 1 i 2) obrazują strukturę społeczności na Twitterze. Pokazują, jak dane o interakcjach (odpowiedzi, cytowania) pozwalają mapować powiązania między użytkownikami.
*   **Support Network (Sieć wsparcia):** Widać tu centralny węzeł (hub), np. konto DellCares, które łączy się z wieloma użytkownikami ("szprychami"), ale ci użytkownicy rzadko łączą się między sobą. Służy to obsłudze klienta.
*   **Broadcast Network (Sieć rozgłoszeniowa):** Tutaj również mamy centrum (nadawcę), którego treści są powielane (retweetowane) przez wielu odbiorców (publiczność), którzy tworzą wokół niego chmurę, często nie wchodząc w interakcje między sobą.
Analiza takich grafów pozwala firmom zrozumieć, jak rozchodzą się informacje o ich produktach i jak są odbierane przez społeczność.

### Marketing predykcyjny i cykl życia produktu

Dane służą do "pozycjonowania produktu, który jeszcze nie powstał". Mechanizm ten działa następująco:
1.  Firma ma pomysł na produkt, ale technologicznie on jeszcze nie istnieje.
2.  Mimo to, tworzona jest reklama tego "wirtualnego" produktu.
3.  Reklama jest emitowana w sieci.
4.  Mierzy się **feedback** (odzew) z rynku: ile osób kliknęło, kto jest zainteresowany, z jakich regionów geograficznych pochodzą te osoby.

Na podstawie tych danych, zanim fabryka w ogóle ruszy, można określić:
*   Skalę produkcji (ile sztuk wyprodukować, by nie zalegały w magazynach).
*   Cenę produktu (dostosowaną do siły nabywczej w danym regionie).

Gdy produkt już istnieje (zwłaszcza oprogramowanie), dane zwrotne (telemetria) pozwalają na wykrywanie błędów. Żadne oprogramowanie nie jest w 100% przetestowane przed wypuszczeniem na rynek – byłoby to zbyt kosztowne i czasochłonne. Dlatego "testowanie" odbywa się częściowo na żywym organizmie – kliencie. Raporty o błędach (np. gdy aplikacja się zawiesi) pozwalają firmom reagować na krytyczne problemy w cyklu życia oprogramowania.

### Wyszukiwanie obrazem

==Screenshot for page 3==

Technologia poszła tak daleko, że nie musimy szukać tekstem. Wyszukiwarki takie jak Yandex czy Google (Google Lens) potrafią analizować zawartość zdjęcia. Algorytmy rozpoznają obiekty na fotografii (np. rodzaj samochodu, rasę psa, markę ubrania) i na tej podstawie wyszukują podobne obrazy w sieci. Oznacza to, że zdjęcia są **zaindeksowane** (skatalogowane) nie tylko po opisach, ale po ich wizualnej treści (cechach). To potężne narzędzie inwigilacji i analizy danych (Slide 3 pokazuje interfejs algorytmu przeszukiwania zdjęć wg cech, np. DARPA).

---

## Transformacja systemu podatkowego i kontrola obywatela

Gromadzenie danych nie dotyczy tylko prywatnych korporacji, ale również państwa. W Polsce w ostatnich latach nastąpiła ogromna rewolucja w sposobie kontroli przepływu pieniędzy i towarów.

### Od JPK do KSeF

==Screenshot for page 4==

Początkowo wprowadzono **Jednolity Plik Kontrolny (JPK)**. Był to zbiór danych finansowych, który przedsiębiorcy musieli wysyłać do urzędu skarbowego. Miał jednak wadę: był wysyłany raz na miesiąc (np. do 25. dnia kolejnego miesiąca). Dla fiskusa oznaczało to opóźnienie w wykrywaniu nieprawidłowości.

Odpowiedzią na to jest system **KSeF (Krajowy System e-Faktur)**.
*   To system działający w czasie rzeczywistym.
*   W momencie wystawienia faktury (kliknięcia "wystaw" w programie), trafia ona natychmiast na serwery Ministerstwa Finansów.
*   Ministerstwo ma wgląd w przepływ towarów i usług "na żywo". Pozwala to na natychmiastowe "zestawienie powiązań" – system widzi, że firma A sprzedała towar firmie B, a firma B firmie C. Uszczelnia to system podatkowy (trudniej ukryć transakcję lub wyłudzić VAT).

### E-paragon i profilowanie cenowe (Przykład czekolady)

==Screenshot for page 5==
==Screenshot for page 6==

Technologia e-paragonu (Slajd 6) to kolejny krok. Zamiast papierowego wydruku, paragon jest cyfrowy. Dla klienta to wygoda (nie zgubi paragonu, nie wyblaknie), ale dla banków, sklepów i państwa to bezcenne źródło danych o **koszyku zakupowym** konkretnej osoby.

**Scenariusz "Czekolady" (Slajd 5):**
Wyobraźmy sobie sytuację (przewidywaną już kilka lat temu, a dziś stającą się rzeczywistością), w której ceny nie są stałe dla wszystkich.
*   **Klient A** i **Klient B** chcą kupić tę samą czekoladę.
*   Sklep, dzięki analizie danych (historii zakupów, profilu klienta, lojalności), wie o nich dużo.
*   **Klient A** jest "uprzywilejowany" (np. sprzedał swoje dane, zgadzając się na profilowanie, używa aplikacji lojalnościowej) -> System oferuje mu czekoladę za **6 zł**.
*   **Klient B** (dba o prywatność, nie ma aplikacji) -> System oferuje mu czekoladę za **10 zł**.

Różnica wynosi 4 zł. Teoretycznie Klient A "zaoszczędził". Ale czy na pewno?
*   Fiskus może w przyszłości uznać, że "sprzedaż danych" przez Klienta A (zgoda na śledzenie w zamian za zniżkę) to forma **pracy** lub **transakcji**.
*   Te 4 zł zniżki mogą zostać potraktowane jako przychód, od którego należy zapłacić podatek.
*   W systemie KSeF i e-paragonów, gdzie każda transakcja jest widoczna, taka korelacja danych jest technicznie możliwa.

To pokazuje, że dane są nową walutą. Płacimy nimi za tańsze produkty, ale tracimy prywatność, a potencjalnie narażamy się na nowe interpretacje podatkowe.

---

## Ewolucja Sieci i Ekosystem AdTech (Technologii Reklamowych)

Internet ewoluował od prostych form tekstowych do skomplikowanych platform handlowych.
1.  **Gopher:** Stary protokół, głównie tekstowy, do ściągania plików.
2.  **WWW (World Wide Web):** Pojawienie się stron graficznych.
3.  **Platformy:** Dzisiejszy internet to zaawansowane aplikacje webowe (sklepy, serwisy społecznościowe).

==Screenshot for page 7==

Slajd 7 pokazuje strukturę serwisu internetowego (mapę strony). Jednak to, co widzimy na ekranie, to tylko wierzchołek góry lodowej. Pod spodem dzieje się handel nami – użytkownikami.

### Aukcja w 200 milisekund (Real-Time Bidding - RTB)

==Screenshot for page 8==
==Screenshot for page 9==
==Screenshot for page 10==
==Screenshot for page 11==
==Screenshot for page 12==

Gdy wchodzisz na stronę internetową, w czasie krótszym niż mrugnięcie okiem (około 200 milisekund) odbywa się **aukcja (licytacja)** o Twoją uwagę.
**Jak to działa? (Uproszczony schemat z wykładu):**
1.  **Użytkownik (Ty):** Wchodzisz na stronę (Wydawcę).
2.  **Profilowanie:** Strona błyskawicznie identyfikuje Twój "profil" (wiek, płeć, zainteresowania, lokalizacja, historia wyszukiwania). Te dane są zbierane przez **Brokerów Danych**.
3.  **Giełda Reklam (SSP/Ad Exchange):** Informacja "Użytkownik X, lat 30, interesuje się butami i technologią, właśnie wszedł na stronę Y" trafia na giełdę.
4.  **Reklamodawcy (DSP):** Systemy reklamodawców (np. sklep z butami, sklep z elektroniką) otrzymują tę informację.
5.  **Licytacja:** Algorytmy decydują, ile są w stanie zapłacić za wyświetlenie Ci reklamy. Jeśli pasujesz do ich idealnego klienta (tzw. **Look-alike**), stawka rośnie.
6.  **Wygrana:** Wygrywa ten, kto dał najwięcej (np. 0,005 dolara). Jego reklama ładuje się na Twojej stronie.
7.  **Cookie Syncing (Slajd 12):** Po aukcji identyfikatory użytkownika są synchronizowane między różnymi bazami danych, aby w przyszłości rozpoznawać Cię jeszcze lepiej (nawet na innych stronach).

Jesteśmy towarem. Reklamodawcy nie kupują "miejsca na stronie", oni kupują "dostęp do konkretnej osoby o konkretnych cechach".

### Ciasteczka (Cookies) – nie tylko w przeglądarce

==Screenshot for page 13==

Większość ludzi kojarzy "ciasteczka" (cookies) z komunikatami w przeglądarce (RODO). Są to małe pliki tekstowe zapisywane na urządzeniu, które pozwalają stronie "pamiętać" użytkownika. Slajd 13 pokazuje dokument techniczny **RFC 2965**, który standaryzuje obsługę ciasteczek w protokole HTTP.
**Zalecenie:** Należy regularnie czyścić ciasteczka i zamykać karty w przeglądarce, aby utrudnić budowanie naszego profilu.

==Screenshot for page 14==
==Screenshot for page 15==

Jednak śledzenie wykracza poza zwykłe strony WWW.
*   **DNS Cookies (Slajd 14 i 15):** Kiedy wpisujesz adres strony (np. onet.pl), Twój komputer pyta serwer DNS (system nazw domen), jaki jest numer IP tej strony. W tym zapytaniu również mogą być "zaszyte" ciasteczka. Slajd 15 pokazuje zrzut ekranu z programu **Wireshark** (analizator ruchu sieciowego), gdzie widać ciąg binarny będący ciasteczkiem przesłanym w zapytaniu DNS. Jest to trudniejsze do zablokowania dla przeciętnego użytkownika.

### Piksel śledzący (Tracking Pixel)

==Screenshot for page 16==

Kolejną metodą inwigilacji jest tzw. **piksel**.
*   Jest to obrazek typu GIF o rozmiarze **1x1 piksela**. Jest tak mały, że ludzkie oko go nie widzi (często jest też przezroczysty).
*   Jest ukryty w kodzie strony lub w treści e-maila.
*   Gdy Twoja przeglądarka lub program pocztowy pobiera ten obrazek, serwer nadawcy dowiaduje się:
    *   Że otworzyłeś stronę/wiadomość.
    *   Jaki jest Twój adres IP.
    *   O której godzinie to zrobiłeś.
    *   Jakiej przeglądarki używasz.

Na Slajdzie 16 pokazano przykład takiego piksela znalezionego na stronie serwisu "Niebezpiecznik" (serwisu zajmującego się bezpieczeństwem!). Plik ma 44 bajty. Pozwala to na bardzo precyzyjną analitykę, np. czy czytasz dany artykuł do końca (umieszczając piksele w różnych miejscach strony).

---

## Prywatność, Wywiad Gospodarczy i "Paradoks Serwisów Publicznych"

### Big Data w szpiegostwie gospodarczym

Wszystkie te dane (ciasteczka, piksele, logi z RTB) są dostępne na rynku. Można je kupić.
*   Dzięki temu można przeprowadzać **biały wywiad (OSINT)**.
*   Analizując, czego szukają pracownicy danej firmy w internecie (np. specyficznych rozwiązań technicznych, problemów programistycznych), konkurencja może wywnioskować, nad jakimi nowymi produktami pracuje ta firma, zanim zostaną one ogłoszone.
*   Jest to tańsze i bezpieczniejsze niż wysyłanie szpiega do fizycznej siedziby firmy.

### Trackery na stronach publicznych

==Screenshot for page 17==
==Screenshot for page 18==

Slajd 17 przedstawia listę firm śledzących (trackerów). Slajd 18 pokazuje przerażający raport z 2019 roku.
*   Przebadano serwisy rządowe i publiczne w Europie (Wielka Brytania, Francja, Hiszpania, Włochy, Niemcy).
*   Okazało się, że na stronach dotyczących **bardzo wrażliwych tematów** (HIV, ciąża, choroby psychiczne, alkoholizm, rak) zainstalowane są trackery reklamowe (np. Google, Facebook).
*   Oznacza to, że jeśli obywatel szuka pomocy w walce z alkoholizmem na państwowej stronie (finansowanej z jego podatków), informacja o tym trafia do prywatnych firm reklamowych. Firmy te mogą go sprofilować jako "alkoholika" i sprzedać tę informację dalej (np. ubezpieczalniom lub sprzedawcom alkoholu).
*   Jest to paradoks: obywatele finansują serwisy, które ich inwigilują i sprzedają ich intymne dane Big Techom.

---

## Socjotechnika (Inżynieria Społeczna)

Technologia to jedno, ale najsłabszym ogniwem zawsze jest człowiek. Socjotechnika to sztuka manipulacji ludźmi w celu uzyskania informacji lub dostępu do systemów.

### Atak "Lex Superior" (Copyright Trolling)

==Screenshot for page 19==
==Screenshot for page 20==

Przykład ataku wykorzystującego strach i niewiedzę prawną (Slajdy 19 i 20).
1.  Użytkownicy otrzymywali pisma (tradycyjną pocztą) od firmy "Lex Superior".
2.  **Nazwa:** "Kancelaria Prawa Własności Intelektualnej Lex Superior" – brzmi poważnie, urzędowo, choć to zwykła spółka z o.o. (struktura dźwiękonaśladowcza mająca budować autorytet).
3.  **Zarzut:** Pobranie/udostępnienie filmu pornograficznego w sieci BitTorrent.
    *   BitTorrent działa tak, że pobierając plik, jednocześnie go udostępniasz. Udostępnianie jest w Polsce karalne (rozpowszechnianie).
4.  **Mechanizm:** Firma sama wrzucała pliki do sieci, łapała adresy IP osób pobierających, zgłaszała sprawę na policję (Komenda w Olsztynie). W toku postępowania policja ustalała dane osobowe właścicieli łączy. Firma, jako poszkodowany, miała wgląd w akta i uzyskiwała adresy domowe.
5.  **Szantaż:** Pismo wzywało do wpłaty **750 zł w terminie 7 dni** w zamian za polubowne zakończenie sprawy (wycofanie pozwu).
6.  **Presja:** Krótki czas (7 dni), groźba sprawy karnej, wstydliwy temat (film pornograficzny). Wielu ludzi płaciło dla świętego spokoju, nawet jeśli byli niewinni.

### Reguły wpływu społecznego (Cialdini)

==Screenshot for page 21==

Socjotechnika opiera się na psychologii. Robert Cialdini zdefiniował reguły, które automatyzują nasze zachowania:
1.  **Reguła wzajemności:** Jeśli ktoś da nam prezent (np. darmową próbkę w sklepie), czujemy przymus odwdzięczenia się (np. kupienia produktu).
2.  **Reguła konsekwencji:** Jeśli zaangażujemy się w jakieś działanie (np. powiemy "tak" na małą prośbę), będziemy dążyć do jego kontynuacji, by nie wyjść na niekonsekwentnych. Jest to bardzo niebezpieczne przy "profilowaniu" ofiary – wprowadzenie jej w stan, w którym działa irracjonalnie, ale "konsekwentnie".
3.  **Reguła dowodu społecznego:** Robimy to, co inni ("wszyscy uciekają, to ja też"). Ewolucyjnie pozwalało to przetrwać (ucieczka przed lwem), dziś pozwala manipulować tłumem (sondaże, lajki).
4.  **Reguła sympatii:** Łatwiej ulegamy osobom, które lubimy (dlatego w reklamach grają znani aktorzy).
5.  **Reguła autorytetu:** Słuchamy osób, które wyglądają na ekspertów (lekarz w fartuchu, policjant w mundurze, pismo z "Kancelarii"). **Obrona:** Zadawanie pytań, weryfikacja.
6.  **Reguła niedostępności:** To, co rzadkie, wydaje się cenniejsze ("ostatnie sztuki", "oferta ważna tylko dziś").
7.  **Reguła wartości:** Maksymalizacja zysku.

### Eksperyment "Na ulicy"

Na wykładzie przytoczono wideo-eksperyment. Dziennikarz prosił ludzi na ulicy o numer PESEL.
*   Gdy pytał wprost: "Czy poda mi pani PESEL?", ludzie odmawiali.
*   Gdy zmieniał formę na rywalizację/pośpiech: "Czy jest pani w stanie podać PESEL z pamięci? Szybko!", ludzie odruchowo recytowali numer, chcąc udowodnić swoją sprawność umysłową.
To pokazuje, jak łatwo wyłączyć logiczne myślenie (percepcję) poprzez presję czasu i emocje.

### Komunikacja niewerbalna i AI

==Screenshot for page 22==
==Screenshot for page 23==

Komunikacja to nie tylko słowa (werbalna), ale też gesty, mimika, ton głosu (niewerbalna).
*   Algorytmy sztucznej inteligencji (AI) potrafią dziś analizować naszą komunikację niewerbalną przez kamery laptopów i smartfonów.
*   Rozpoznają emocje: stres, agresję, smutek.
*   Przykład z AI w samochodzie: System wykrył agresję u kierowcy (przekleństwa) i sam połączył go z linią pomocy psychologicznej.
*   Firmy mogą wykorzystywać te dane do oceny pracowników lub profilowania klientów.

---

## Podatności Systemów i Czynnik Ludzki

Podatność (słaby punkt) może tkwić w technologii, procedurach (prawie) lub w człowieku.

==Screenshot for page 24==

Slajd 24 przedstawia taksonomię podatności, m.in.:
*   Nieuprawnione logowanie.
*   Pomawianie (zniesławianie).
*   Naruszenie praw autorskich.
*   Inżynieria społeczna.
*   DDoS (atak na dostępność usług).
*   Awaria oprogramowania.

### Typy osobowości a bezpieczeństwo (Slajd 25)

==Screenshot for page 25==

Działy HR i bezpieczeństwa powinny analizować profile psychologiczne pracowników pod kątem ryzyka (Slajd 25):
*   **Aktualizator:** Kolekcjonuje wersje programów.
*   **Antystemowy anarchista:** Zbiera przepisy na bomby, hackuje dla idei.
*   **Maniakalny powielacz:** Kopiuje wszystko "jak leci".
*   **Operator szalonej matrycy:** Masowo wypala płyty (wynosi dane).
Takie cechy mogą sugerować, kto będzie podatny na atak lub kto może stać się zagrożeniem wewnętrznym.

### Pokemon GO jako narzędzie szpiegowskie

Genialny przykład wykorzystania czynnika ludzkiego. Gra Pokemon GO polega na chodzeniu po świecie rzeczywistym i "łapaniu" stworków za pomocą kamery telefonu (rozszerzona rzeczywistość).
*   Z punktu widzenia wywiadu: Wysyłasz miliony "agentów" (graczy), którzy za darmo (za wirtualne punkty) fotografują i skanują każdą dziurę, zaułek, wnętrza budynków korporacyjnych, gdzie normalnie kamery Google Street View nie mają wstępu.
*   Jest to idealne narzędzie do aktualizacji map i zbierania danych o infrastrukturze.

---

## Analiza Incydentów (Case Studies) - Błędy Polskich Firm

Na wykładzie omówiono kilka historycznych wpadek związanych z bezpieczeństwem w Polsce.

### 1. Idea Bank (Błąd ludzki / UX)
Pracownik ("Pan Krzysztof") wysłał e-mail do wielu klientów, wstawiając ich adresy w pole **DW (Do Wiadomości)** zamiast **UDW (Ukryte Do Wiadomości)**.
*   **Efekt:** Każdy odbiorca zobaczył adresy e-mail wszystkich innych odbiorców. To wyciek danych osobowych.
*   **Wina:** Teoretycznie pracownika, ale systemowo – informatyków, którzy nie zablokowali możliwości wysyłki do tak dużej grupy w polu jawnym.

### 2. BZ WBK (Phishing i błędy konfiguracyjne)

==Screenshot for page 26==
==Screenshot for page 27==

*   **Incydent 1 (Phishing):** Oszuści podszywali się pod bank (Slajd 26). Wysyłali fałszywe maile z informacją o blokadzie konta. Link prowadził do podrobionej strony. Co ciekawe, na podrobionej stronie proszono o login, hasło, a potem... kod CVV karty. Było to nielogiczne (logowanie na konto nie wymaga karty), ale wielu ludzi się nabrało.
*   **Incydent 2 (Błąd konfiguracji - Slajd 27):** Klienci zauważyli, że na ich kontach zmieniły się ustawienia autoryzacji przelewów "Przelewy24". Zamiast wymagać SMS-a, transakcje do 10 000 zł szły bez potwierdzenia.
    *   **Przyczyna:** Bank zmieniał system informatyczny. Informatycy, migrując bazę danych, prawdopodobnie źle przeliczyli pola w bazie. Dla pewnej grupy klientów brakowało wartości w polu "czy wymagać SMS".
    *   **Błąd:** Zamiast ustawić domyślnie opcję bezpieczną ("TAK, wymagaj SMS"), informatyk ustawił opcję "NIE". To złamanie podstawowej zasady bezpieczeństwa (Fail-Safe), która mówi, że w razie błędu system powinien przejść w stan najbardziej bezpieczny.

### 3. mBank (Tracker w strefie bezpiecznej)

==Screenshot for page 28==
==Screenshot for page 29==

Użytkownicy odkryli, że po zalogowaniu się na konto bankowe (strefa transakcyjna, która powinna być twierdzą), w kodzie strony ładował się skrypt zewnętrznej firmy śledzącej (tracker `gemius.pl` / `get.2u.pl`).
*   **Zagrożenie:** Firma zewnętrzna teoretycznie mogła mieć wgląd w to, co robi użytkownik na koncie (np. jakie operacje wykonuje, jakie ma saldo – choć bank zaprzeczał, że dane były przekazywane).
*   **Profilowanie:** Taki tracker może służyć do oceny zamożności klienta, by potem w innych sklepach internetowych wyświetlać mu wyższe ceny (mechanizm opisany przy przykładzie z czekoladą).

### 4. KNF (Komisja Nadzoru Finansowego) - Infekcja

==Screenshot for page 30==

Strona KNF (najważniejszego regulatora rynku finansowego) została zainfekowana.
*   Przez pewien czas strona nie była szyfrowana (brak HTTPS).
*   Atakujący podmienili skrypt na stronie (`accordian-src.js`).
*   **Cel:** Atak był wycelowany w pracowników banków, którzy wchodzili na stronę KNF po regulacje.
*   **Mechanizm:** Złośliwy kod przekierowywał ruch przez serwery zagraniczne (w wykładzie wspomniane Chiny/egzotyczne lokalizacje), infekując komputery bankowców. Był to tzw. **Watering Hole Attack** (zatrucie wodopoju – czekasz, aż ofiary same przyjdą w zaufane miejsce).

---

## Zarządzanie Bezpieczeństwem

### System obiegu informacji

==Screenshot for page 31==

Slajd 31 pokazuje schemat systemu informatycznego z zaznaczonymi punktami wejścia/wyjścia (emisja ujawniająca, podsłuchy, terminale).
*   Każdy element systemu (procesor, linie komunikacyjne, konserwator, operator, użytkownik) jest potencjalnym wektorem ataku.
*   Haker nie musi atakować firewalla. Może zatrudnić się jako **sprzątaczka**, wejść do serwerowni i podpiąć urządzenie szpiegujące.

### Zarządzanie ryzykiem (PN-ISO/IEC 27001)

==Screenshot for page 32==

Bezpieczeństwo opiera się na analizie ryzyka. Slajd 32 przedstawia kluczowe zależności:
1.  **Aktywo (Wartość):** W centrum jest informacja (np. baza klientów). Ma ona wartość dla firmy, ale też wartość rynkową dla złodzieja.
2.  **Zagrożenie:** Coś, co może zaszkodzić (np. haker, pożar). Wykorzystuje **Podatność**.
3.  **Podatność:** Słabość systemu (np. brak aktualizacji, naiwny pracownik).
4.  **Ryzyko:** Prawdopodobieństwo, że zagrożenie wykorzysta podatność i spowoduje straty.
5.  **Działanie (Zabezpieczenie):** Wprowadzenie zabezpieczeń redukuje podatność, a tym samym zmniejsza ryzyko.

Zespół bezpieczeństwa musi zrozumieć, że często wartość danych na czarnym rynku jest wyższa niż wartość, którą przypisuje im firma. To determinuje budżet ataku (ile haker jest skłonny wydać, by się włamać).

### Warstwowość zabezpieczeń (Model ISO/OSI)

==Screenshot for page 33==

Slajd 33 (tabela) odwołuje się do 7-warstwowego modelu sieci ISO/OSI.
*   Nie wystarczy zabezpieczyć tylko aplikacji (warstwa 7).
*   Należy stosować zabezpieczenia na każdej warstwie (fizycznej, łącza danych, sieciowej itd.). Np. szyfrowanie łącza, kontrola dostępu do gniazdek sieciowych.

---

## Zakończenie: Tożsamość cyfrowa na smartfonie

Wykład kończy się dyskusją o kradzieży telefonu. Dziś smartfon to nasza tożsamość cyfrowa (bank, eObywatel, maile, zdjęcia).
*   Gdy ukradną telefon, kluczowy jest czas.
*   Problem: Aby zablokować telefon (np. przez "Find My iPhone" lub Google), często trzeba się zalogować na innym urządzeniu. Jeśli mamy włączoną weryfikację dwuetapową (2FA) SMS-em, a karta SIM jest w skradzionym telefonie... mamy problem.
*   **Rozwiązanie:** Smartwatch (zegarek) z niezależną kartą eSIM może być ratunkiem – pozwala zablokować telefon zdalnie, nawet gdy nie mamy dostępu do komputera.

## Podsumowanie kluczowych pojęć:
*   **Big Data:** Ogromne zbiory danych analizowane w celu optymalizacji i predykcji.
*   **Feedback Loop:** Sprzężenie zwrotne, wykorzystanie danych do ulepszania produktu.
*   **KSeF:** Krajowy System e-Faktur (fiskalna inwigilacja w czasie rzeczywistym).
*   **RTB (Real-Time Bidding):** Aukcja reklamowa trwająca milisekundy.
*   **Cookies / Pixel 1x1:** Narzędzia śledzenia użytkowników w sieci.
*   **Socjotechnika:** Manipulacja ludźmi (reguły Cialdiniego).
*   **Podatność:** Luka w bezpieczeństwie (techniczna lub ludzka).
*   **OSINT:** Biały wywiad (korzystanie z ogólnodostępnych źródeł).