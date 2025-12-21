# Gemini 3 Flash Preview (Ai Studio) - Run 5

Token count: 6522
Word count: 2405
Character count: 18542

---

Oto niezwykle szczegółowa, rozbudowana notatka z wykładu, opracowana na podstawie dostarczonej transkrypcji, zdjęć oraz wiedzy uzupełniającej, niezbędnej do zrozumienia poruszanych zagadnień od podstaw.

---

# ARCHITEKTURA I BEZPIECZEŃSTWO SYSTEMÓW BIG DATA ORAZ SOCJOTECHNIKA W KOMUNIKACJI

## 1. Wstęp do Big Data i optymalizacji procesów

Big Data to termin określający zbiory danych o tak dużej objętości, zmienności i złożoności, że tradycyjne metody przetwarzania danych okazują się niewystarczające. Podczas wykładu skupiono się na praktycznym wykorzystaniu tych danych w celu optymalizacji usług oraz przewidywania zachowań rynkowych.

### Optymalizacja responsywności i serwisu
Jednym z podstawowych zastosowań analizy dużych zbiorów danych jest poprawa szybkości działania serwisów internetowych. Poprzez zbieranie informacji o tym, jak użytkownicy poruszają się po stronie, jak szybko ładują się poszczególne elementy i gdzie występują opóźnienia, firmy mogą w czasie rzeczywistym dostosowywać infrastrukturę, aby zapewnić jak najwyższą responsywność (szybkość reakcji systemu).

### Sprzężenie zwrotne z mediami społecznościowymi i wyszukiwarkami
Dane gromadzone z mediów społecznościowych (Facebook, Twitter/X, Instagram) oraz wyszukiwarek (Google, Yandex) służą do budowania tzw. pętli sprzężenia zwrotnego. 
*   **Pozycjonowanie produktu, który nie istnieje:** Nowoczesny marketing pozwala na puszczenie kampanii reklamowej produktu, który jest dopiero w fazie koncepcyjnej. Na podstawie reakcji użytkowników (kliknięć, udostępnień, komentarzy), firma może:
    *   Określić skalę przyszłej produkcji.
    *   Dostosować cenę do konkretnego obszaru geograficznego (różnicowanie cenowe).
    *   Zdecydować, czy w ogóle warto dany produkt wprowadzać na rynek.

### Zarządzanie cyklem życia oprogramowania
W świecie technologii niemal żadne oprogramowanie nie jest w 100% przetestowane przed premierą. Gdyby chciano wyeliminować każdy błąd, produkt nigdy nie opuściłby fazy testów. Dlatego stosuje się podejście polegające na wypuszczeniu stabilnej wersji i monitorowaniu feedbacku od klientów.
*   **Wczesne reagowanie:** Dzięki analizie Big Data producent może błyskawicznie zidentyfikować błędy krytyczne (np. zawieszanie się urządzenia, szybka degradacja podzespołów) i wypuścić aktualizację (tzw. łatkę), zanim problem dotknie większą grupę użytkowników.

---

## 2. Analiza struktur społecznościowych w sieci

Analiza powiązań między użytkownikami pozwala na zrozumienie, jak rozprzestrzeniają się informacje i jak budowane są relacje wokół marek.

**==Screenshot for page 1==**

Na powyższym slajdzie przedstawiono **Strukturę Wsparcia (Support Network)** na przykładzie konta DellCares na Twitterze. 
*   **Model Hub and Spoke (Piasta i Szprychy):** Centralny punkt (hub) to konto wsparcia technicznego firmy Dell. "Szprychy" to klienci, którzy zadają pytania. 
*   **Charakterystyka:** Centralne konto odpowiada każdemu użytkownikowi z osobna, ale użytkownicy ci zazwyczaj nie wchodzą w interakcje między sobą. Tworzy się sieć promienista.
*   **Izolaty:** To użytkownicy, którzy użyli słów kluczowych związanych z marką, ale nie nawiązali bezpośredniego kontaktu z kontem wsparcia (pozostają poza główną siecią interakcji).

**==Screenshot for page 2==**

Ten slajd ilustruje **Sieć Rozgłoszeniową (Broadcast Network)**.
*   **Charakterystyka:** Tutaj centralny hub publikuje treści, które są masowo podawane dalej (retweetowane). W przeciwieństwie do sieci wsparcia, tutaj celem jest jak najszerszy zasięg.
*   **Gęste grupy:** Możemy zauważyć mniejsze, silnie połączone grupy ludzi, którzy dyskutują między sobą o treściach publikowanych przez hub. To pokazuje, jak wokół danej idei (np. kampania społeczna #killthetrade) tworzą się mikrospołeczności.

---

## 3. Zaawansowane wyszukiwanie i analiza obrazem

Technologia Big Data pozwala nie tylko na analizę tekstu, ale również obrazu.

**==Screenshot for page 3==**

Wyszukiwarki takie jak Yandex czy Google wykorzystują algorytmy do indeksowania obrazów na podstawie ich cech (features). 
*   **DARPA (Defense Advanced Research Projects Agency):** Na slajdzie widzimy algorytm przeszukiwania zdjęć według cech, co pozwala na grupowanie podobnych obiektów, rozpoznawanie twarzy czy lokalizacji bez użycia opisu tekstowego. Jest to potężne narzędzie inwigilacji i analityki, pozwalające na śledzenie obiektów w ogromnych bazach danych wizualnych.

---

## 4. Systemy Państwowe i "Inwigilacja" Fiskalna

Wykładowca zwraca uwagę na ewolucję systemów podatkowych w Polsce, które coraz silniej wykorzystują mechanizmy Big Data do uszczelniania systemu VAT.

**==Screenshot for page 4==**

### Jednolity Plik Kontrolny (JPK)
JPK to zestaw danych tworzony z systemów informatycznych podmiotu gospodarczego, który zawiera informacje o operacjach gospodarczych za dany okres.
*   **Rodzaje plików JPK:** JPK_KR (księgi rachunkowe), JPK_WB (wyciągi bankowe), JPK_VAT (ewidencja zakupu i sprzedaży), JPK_FA (faktury).
*   **Ewolucja:** Pierwotnie JPK był wysyłany raz na miesiąc, co uniemożliwiało weryfikację w czasie rzeczywistym. Od 2020 roku wprowadzono JPK_VDEK, który połączył deklarację z ewidencją.

### KSeF (Krajowy System e-Faktur)
Wspomniano o systemie KSeF, który ma działać w czasie rzeczywistym. W momencie wystawienia faktury trafia ona natychmiast do bazy Ministerstwa Finansów. Pozwala to państwu na zestawianie powiązań przepływu towarów i pieniędzy między tysiącami podmiotów jednocześnie, co jest klasycznym wykorzystaniem Big Data w administracji publicznej.

**==Screenshot for page 5==**

### Wizja "Jutra": Sprzedaż danych za rabat
Wykładowca przedstawia wizję (opracowaną już kilka lat temu), w której systemy fiskalne łączą się z danymi o konkretnym kliencie.
*   **Przykład czekolady:** Klient A kupuje czekoladę za 6 zł, a Klient B za 10 zł. Klient A otrzymał zniżkę 4 zł w zamian za to, że "sprzedał" swoje dane (np. poprzez kartę lojalnościową połączoną z tożsamością).
*   **Kwestia podatkowa:** Wykładowca sugeruje, że Ministerstwo Finansów mogłoby uznać te 4 zł rabatu za "przychód z wykonanej pracy" (polegającej na dostarczeniu danych), co mogłoby wymusić korektę w zeznaniu PIT-36. Choć brzmi to futurystycznie, pokazuje kierunek, w którym zmierza analityka danych – pełna integracja paragonu z profilem obywatela.

**==Screenshot for page 6==**

### E-paragon
Projekt Ministerstwa Finansów i Rozwoju, który eliminuje konieczność drukowania papierowych paragonów. Dane o zakupach trafiają do cyfrowej bazy, co jest "złożem złota" dla banków, marketów i Big Techów, ponieważ pozwala na ekstremalnie dokładne profilowanie konsumentów (znajomość ich preferencji zakupowych z dokładnością do konkretnego produktu).

---

## 5. Ekonomia 200 milisekund – Jak działa reklama w sieci

Wchodząc na stronę internetową, nie jesteśmy tylko użytkownikami – jesteśmy towarem. Cały proces sprzedaży naszej uwagi trwa ułamki sekund.

**==Screenshot for page 7==** oraz **==Screenshot for page 8==**

### Real-Time Bidding (RTB) – Aukcja w czasie rzeczywistym
Gdy wchodzimy na stronę, uruchamiany jest proces ustalania profilu klienta (tzw. **Look-alike** – szukanie osób podobnych do dotychczasowych klientów).
1.  **Reklamodawca** określa, kogo szuka.
2.  **Agencja Mediowa** przygotowuje wytyczne do licytacji.
3.  **Broker Danych** dostarcza informacji o użytkowniku.
4.  **DSP (Demand-Side Platform)** – platforma po stronie reklamodawcy, która bierze udział w aukcji.

**==Screenshot for page 9==** oraz **==Screenshot for page 10==**

### Mechanizm aukcji
*   **SSP (Supply-Side Platform):** Platforma po stronie wydawcy (właściciela strony), która wystawia powierzchnię reklamową na giełdę.
*   **Giełda reklamowa:** Tu odbywa się licytacja. Informacje wysyłane w zapytaniu aukcyjnym obejmują: ID użytkownika, płeć, rok urodzenia, IP, lokalizację, zainteresowania oraz to, z jakiej strony użytkownik przyszedł.
*   **DMP (Data Management Platform):** Magazynuje i przetwarza dane o użytkownikach, by "wzbogacić" profil wystawiony na aukcję.
Ceny są mikroskopijne (np. 0,005 dolara za wyświetlenie), ale skala (miliardy odsłon) generuje gigantyczne zyski.

**==Screenshot for page 11==** oraz **==Screenshot for page 12==**

### Synchronizacja ciasteczek (Cookie Syncing)
Po wygranej aukcji następuje dopasowanie identyfikatorów. Przeglądarka przekazuje ID między różnymi podmiotami (SSP, DSP, DMP), aby w przyszłości dany użytkownik był rozpoznawany na innych stronach jako ten sam "profil". To dlatego buty, które oglądaliśmy w jednym sklepie, "chodzą za nami" po całym Internecie.

---

## 6. Narzędzia śledzenia: Cookies i Piksele

### Standardy techniczne
Wszystko opiera się na standardach opisanych w dokumentach RFC (Request for Comments). 
*   **==Screenshot for page 13==** pokazuje **RFC 2965**, czyli specyfikację ciasteczek HTTP. Pozwalają one serwerom na przechowywanie stanu (informacji o sesji) w bezstanowym protokole HTTP.
*   **==Screenshot for page 14==** oraz **==Screenshot for page 15==** pokazują, że ciasteczka istnieją nawet w protokole **DNS (Domain Name System)**. Kiedy wpisujemy nazwę strony (np. google.pl), serwer DNS może przesłać ciasteczko identyfikujące nasze zapytanie, co widać na zrzucie z programu Wireshark (analizator pakietów sieciowych).

### Niewidzialny piksel (Tracking Pixel)
**==Screenshot for page 16==**

Najbardziej dyskretną metodą śledzenia jest osadzanie przezroczystego obrazka o rozmiarze **1x1 piksel** (format GIF 89a, wielkość zaledwie 44 bajty). 
*   Mimo że jest on niewidoczny dla oka, jego pobranie z serwera zewnętrznego odnotowuje nasz adres IP, czas wizyty i adres strony, na której się znajdujemy.
*   Wykładowca podaje przykład serwisu Niebezpiecznik.pl, który mimo pisania o prywatności, sam (w tamtym czasie) posiadał takie elementy telemetrii.

---

## 7. Prywatność i "Złoża Złota" XXI wieku

Dane o obywatelach są określane mianem "ropy naftowej XXI wieku". 

**==Screenshot for page 17==**

Lista firm śledzących użytkowników w serwisach rządowych i zdrowotnych jest ogromna. Raport z 2019 roku wykazał, że nawet na oficjalnych stronach państwowych (Francja, Włochy, UK) znajdują się trackery komercyjnych firm.

**==Screenshot for page 18==**

To profilowanie dotyczy spraw niezwykle intymnych. Trackery na stronach publicznych zbierają informacje o tym, kto szuka informacji o:
*   HIV, raku czy chorobach psychicznych.
*   Ciąży i aborcji.
*   Problemach z alkoholizmem.
Dla Big Techów te informacje są bezcenne, gdyż pozwalają na bezbłędne targetowanie reklam leków, usług medycznych czy ubezpieczeń.

---

## 8. Socjotechnika (Inżynieria Społeczna)

Socjotechnika to zestaw technik manipulacyjnych mających na celu skłonienie ofiary do wykonania określonych czynności lub wyjawienia poufnych informacji.

**==Screenshot for page 19==** oraz **==Screenshot for page 20==**

### Case Study: Lex Superior (Copyright Trolling)
Przedstawiono pismo od firmy "Lex Superior", która wysyłała do ludzi wezwania do zapłaty 750 zł za rzekome udostępnianie filmów w sieci BitTorrent.
*   **Mechanizm ataku:** Firma najpierw sama udostępniała plik, zbierała adresy IP osób, które go pobierały, a następnie zgłaszała sprawę na policję (często w odległym mieście, np. w Olsztynie).
*   **Wykorzystanie procedur:** Dzięki wszczęciu dochodzenia "in rem" (w sprawie), firma uzyskiwała od organów ścigania dane abonentów przypisane do numerów IP. Policja stawała się nieświadomym narzędziem do pozyskania bazy klientów dla firmy windykacyjnej.
*   **Dźwiękonaśladowcza struktura:** Nazwa "Kancelaria Prawa Własności Intelektualnej" ma budzić respekt i uwiarygadniać działanie, mimo że to zwykła spółka z o.o.

### Fundamentalne reguły socjotechniczne (wg Cialdiniego)
**==Screenshot for page 21==**

Aby manipulacja była skuteczna, stosuje się siedem podstawowych reguł:
1.  **Reguła wzajemności:** Gdy coś dostajemy za darmo (np. darmowy e-book, poczęstunek), czujemy silną potrzebę odwdzięczenia się.
2.  **Reguła konsekwencji:** Jeśli raz zaangażujemy się w małą prośbę, trudniej nam odmówić przy większej.
3.  **Reguła dowodu społecznego:** Robimy to, co inni. (Ewolucyjne uwarunkowanie – kto nie uciekał z grupą przed lwem, nie przekazał genów).
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy (dlatego w reklamach występują znani aktorzy).
5.  **Reguła autorytetu:** Trudno odmówić komuś, kto wydaje się mądrzejszy lub wyżej postawiony (np. "lekarz" w białym kitlu w reklamie).
6.  **Reguła niedostępności:** "Oferta ograniczona czasowo" – strach przed stratą zmusza do szybkich, nielogicznych decyzji.
7.  **Reguła wartości (maksymalizacji zysku):** Chętniej walczymy o rzeczy, które postrzegamy jako wartościowe.

---

## 9. Komunikacja niewerbalna w dobie AI

**==Screenshot for page 22==** oraz **==Screenshot for page 23==**

Komunikacja to nie tylko słowa (werbalna), ale też gesty, mimika i ton głosu (niewerbalna). 
*   **Analiza mimiki:** Nowoczesne systemy AI potrafią analizować wyraz twarzy użytkownika przez kamerkę internetową. Pozwala to na ocenę reakcji emocjonalnej na wyświetlaną treść.
*   **Deepfake i manipulacja w czasie rzeczywistym:** Za chwilę (lub już teraz) będziemy mieli do czynienia z rozmowami wideo, gdzie obraz będzie modyfikowany przez karty graficzne w locie (np. podszywanie się pod członka rodziny).
*   **Algorytmy emocjonalne:** Przykład kolegi wykładowcy pokazuje, że AI (asystenci głosowi) potrafi zidentyfikować agresję u użytkownika i automatycznie przekierować go na linię wsparcia psychicznego.

---

## 10. Czynnik ludzki jako najsłabsze ogniwo

W bezpieczeństwie systemów informatycznych wyróżnia się trzy obszary podatności: technologię, procedury i użytkownika.

**==Screenshot for page 24==**

### Podatności i typy ataków
Tabela na slajdzie klasyfikuje zagrożenia: od wirusów (1.1.1) i robaków sieciowych, przez inżynierię społeczną (1.4.3), aż po błędy konfiguracji (2.2.3). 

**==Screenshot for page 25==**

### Charakterystyki "ludzkich podatności"
Z humorem przedstawiono typy pracowników, których cechy mogą stać się wektorem ataku:
*   **Aktualizator:** Kolekcjoner wersji programów.
*   **Pedant:** Precyzyjnie kataloguje zasoby (nawet nielegalne).
*   **Wesolek:** Miłośnik dowcipów i komiksów (łatwo mu podesłać zainfekowany plik "dla śmiechu").
*   **Pokemon:** Przykład gry Pokemon Go jako narzędzia wywiadowczego – gracze za wirtualne punkty wchodzą w miejsca niedostępne dla kamer Google i fotografują otoczenie, stając się nieświadomymi agentami wywiadu gospodarczego.

---

## 11. Analiza błędów w sektorze bankowym

Wykładowca omawia przypadki, w których błędy informatyków lub procedur doprowadziły do poważnych incydentów.

**==Screenshot for page 26==**

### Case Study: BZ WBK i wyciek danych
W 2016 roku doszło do podszywania się pod bank (phishing). Ofiary otrzymywały maile o blokadzie konta. 
*   **Błąd ludzki:** Pan Krzysztof z Idea Banku (inny przykład) wysłał masowy mailing, używając pola "Do:" zamiast "UDO:" (ukryte do wiadomości), przez co wszyscy klienci poznali nawzajem swoje adresy e-mail. To gotowa baza dla przestępców do ataku phishingowego.

**==Screenshot for page 27==**

### Błąd przy aktualizacji systemu (BZ WBK)
W wyniku zmiany oprogramowania banku, ustawienie autoryzacji SMS dla płatności internetowych (Przelewy24) zostało domyślnie zmienione na "wyłączone" (możliwość transakcji do 10 tys. zł bez kodu).
*   **Wniosek:** Informatyk projektujący zmianę nie miał przeszkolenia z bezpieczeństwa. W takich przypadkach zawsze należy ustawiać parametry na opcję najbezpieczniejszą (domyślnie "włączone").

**==Screenshot for page 28==** oraz **==Screenshot for page 29==**

### Skrypt śledzący w mBanku
Wewnątrz panelu transakcyjnego mBanku (po zalogowaniu!) odkryto skrypt firmy Gemius (tracker "get.2u.pl"). 
*   To niedopuszczalne, by w bezpiecznej strefie bankowej działały skrypty zewnętrzne. Pozwalają one na profilowanie zasobności portfela klienta, co może być wykorzystane np. do wyświetlania mu wyższych cen w sklepach internetowych.

**==Screenshot for page 30==**

### Atak na KNF (Komisja Nadzoru Finansowego)
KNF padło ofiarą ataku, w którym pliki PDF oferowane dla banków były infekowane. Sesja pobierania była przekierowywana przez serwery w Chinach, gdzie do dokumentów dodawano złośliwy kod (malware).

---

## 12. Zarządzanie bezpieczeństwem i normy

**==Screenshot for page 31==**

### Słabe punkty systemu obiegu informacji
Schemat pokazuje, gdzie może dojść do naruszenia:
*   **Procesor/Linie komunikacyjne:** Podsłuch, emisja ujawniająca (promieniowanie elektromagnetyczne z kabli).
*   **Personel:** Operatorzy, konserwatorzy, a nawet ekipy sprzątające (haker może zatrudnić się jako sprzątacz, by dokonać rekonesansu fizycznego).

**==Screenshot for page 32==**

### Zarządzanie ryzykiem (Norma PN-ISO/IEC 27001)
Kluczem do bezpieczeństwa jest ocena **Wartości** informacji.
*   Jeśli koszt przełamania zabezpieczeń jest wyższy niż wartość informacji, atak jest nieopłacalny.
*   **Ważne:** Należy brać pod uwagę wartość informacji nie tylko dla firmy, ale i dla rynku (konkurencji).

**==Screenshot for page 33==**

### Model ISO/OSI a bezpieczeństwo
Zabezpieczenia należy wprowadzać na wielu warstwach modelu OSI (7 warstw).
*   Najczęściej zabezpiecza się warstwę 7 (aplikacji), ale błędy w warstwach niższych (np. DNS na warstwie 4/5 czy kable na warstwie 1) mogą zniweczyć te starania.
*   **Podejście warstwowe (Defense in Depth):** Nawet jeśli jedno zabezpieczenie zawiedzie, kolejne powinno zatrzymać atak.

---

## 13. Praktyczne rady i podsumowanie

Na koniec wykładu poruszono kwestię tożsamości cyfrowej w smartfonie.
*   **Utrata telefonu:** Jeśli stracisz smartfon z całą swoją tożsamością (mObywatel, banki), kluczowe jest posiadanie "drugiego czynnika" lub dostępu przez komputer (menedżer konta Google/Apple).
*   **Higiena cyfrowa:** Warto regularnie czyścić ciasteczka, nie trzymać otwartych dziesiątek kart i stosować VPN-y, które blokują trackery (choć mogą one uniemożliwiać korzystanie z serwisów typu Netflix czy gov.pl, które blokują znane adresy IP dostawców VPN).

Podatności zawsze istnieją na granicach procesów, systemów i w ludzkiej psychice. Kluczem do obrony jest świadomość reguł manipulacji oraz staranność w projektowaniu systemów informatycznych.