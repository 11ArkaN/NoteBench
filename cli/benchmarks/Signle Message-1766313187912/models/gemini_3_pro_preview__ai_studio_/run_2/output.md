# Gemini 3 Pro Preview (Ai Studio) - Run 2

Token count: 9685
Word count: 3496
Character count: 26852

---

Poniżej znajduje się szczegółowa, rozbudowana notatka z wykładu, przygotowana tak, aby każda osoba – nawet bez wcześniejszej wiedzy informatycznej – mogła w pełni zrozumieć poruszane zagadnienia. Notatka podąża ściśle za narracją prowadzącego, uzupełniając ją o niezbędne definicje i wyjaśnienia kontekstowe, a także integruje materiał wizualny ze slajdów.

---

# Kompleksowa notatka z wykładu: Big Data, prywatność, socjotechnika i bezpieczeństwo informacji

Wykład koncentruje się na zagadnieniach związanych z przetwarzaniem ogromnych zbiorów danych (Big Data), mechanizmach śledzenia użytkowników w Internecie, ekonomii danych, a także na psychologicznych i technicznych aspektach bezpieczeństwa (w tym socjotechnice i błędach ludzkich). Poniższa notatka przeprowadza czytelnika przez te tematy w porządku chronologicznym zgodnym z przebiegiem zajęć.

## 1. Wprowadzenie do Big Data i optymalizacji usług

Współczesny świat cyfrowy generuje niewyobrażalne ilości danych. Informacje te nie są jedynie „odpadem” cyfrowej aktywności, ale stanowią kluczowy zasób dla firm i organizacji.

### Wykorzystanie danych do optymalizacji
Podstawowym zastosowaniem Big Data jest optymalizacja serwisów internetowych. Administratorzy i analitycy badają, w jaki sposób użytkownik wchodzi w interakcję z systemem:
*   **Responsywność:** Jak szybko użytkownik otrzymuje poszukiwaną informację?
*   **Ścieżka użytkownika:** W jaki sposób porusza się po serwisie?

Dzięki tym danym można przebudować serwis tak, aby był bardziej intuicyjny i szybszy. Jednak analiza sięga znacznie głębiej – do sprzężenia zwrotnego (feedbacku) z mediów społecznościowych i wyszukiwarek.

**==Screenshot for page 1==**
*(Powyższy slajd przedstawia strukturę społeczności na Twitterze, obrazując, jak dane o relacjach między użytkownikami – np. wokół konta pomocy technicznej Dell – tworzą sieci powiązań. Pokazuje to, jak z pozoru chaotyczne dane tworzą konkretne struktury: „huby” czyli centra (np. konto firmowe) i „szprychy” (użytkownicy).)*

**==Screenshot for page 2==**
*(Ten slajd ukazuje inny typ sieci – sieć typu „Broadcast”, gdzie jeden nadawca dociera do szerokiego grona odbiorców, którzy dalej niekoniecznie są ze sobą połączeni. To wizualizacja tego, jak rozprzestrzenia się informacja i jak można grupować odbiorców.)*

### Pozycjonowanie produktu, który nie istnieje
Ciekawym przykładem wykorzystania danych jest strategia marketingowa dla produktów, które fizycznie jeszcze nie powstały.
1.  Firma tworzy reklamę produktu, który jest dopiero w fazie koncepcyjnej (technologia pozwala na jego stworzenie, ale fabryki jeszcze nie ruszyły).
2.  Reklama jest emitowana w Internecie.
3.  Analitycy zbierają **feedback** (reakcje) z różnych źródeł (kliknięcia, komentarze, media społecznościowe).
4.  Na podstawie tych danych firma decyduje o:
    *   Skali produkcji (ile sztuk wyprodukować, by nie stracić).
    *   Cenie produktu (dostosowanej nawet do konkretnego obszaru geograficznego w zależności od zainteresowania i zamożności).

### Cykl życia oprogramowania i błędy
Dane zwrotne są również kluczowe w rozwoju oprogramowania. Żaden program nie trafia do klienta w 100% przetestowany – byłoby to niemożliwe czasowo i finansowo.
*   Produkt jest wypuszczany z pewnym poziomem przetestowania.
*   Błędy (w tym luki bezpieczeństwa) ujawniają się w trakcie użytkowania przez klientów.
*   Dzięki telemetrii (zdalnemu zbieraniu danych z urządzeń) producent może szybko zareagować na błędy krytyczne (np. zawieszanie się urządzenia, degradacja podzespołów) i wypuścić aktualizację.

### Wyszukiwanie obrazem
Technologia poszła tak daleko, że dane nie muszą być tekstem. Wyszukiwarki takie jak Yandex czy Google pozwalają na wyszukiwanie w oparciu o obrazy.
*   Algorytmy analizują obiekt na zdjęciu.
*   System przeszukuje zaindeksowaną bazę obrazów w sieci, aby znaleźć podobne obiekty.
*   Pozwala to na grupowanie zdjęć i identyfikację przedmiotów lub osób.

**==Screenshot for page 3==**
*(Slajd prezentuje algorytm DARPA służący do przeszukiwania i kategoryzowania zdjęć według cech wizualnych. Widać na nim ogromne zbiory miniatur pogrupowane tematycznie lub wizualnie, co obrazuje skalę możliwości analizy obrazu.)*

---

## 2. Ewolucja systemów podatkowych i kontroli (Jutro jest dziś)

Gromadzenie danych wymusiło zmiany w prawie, w tym w ordynacji podatkowej. Państwo dąży do uszczelnienia systemu podatkowego poprzez analizę danych w czasie rzeczywistym.

### JPK i KSeF
Początkowo wprowadzono **Jednolity Plik Kontrolny (JPK)**. Był to format, w którym przedsiębiorcy przesyłali dane o fakturach, wyciągach bankowych i magazynach do urzędu.
*   **Problem JPK:** Dane były wysyłane zazwyczaj raz na miesiąc. To dawało urzędom obraz sytuacji z opóźnieniem, uniemożliwiając reakcję w czasie rzeczywistym.

Rozwiązaniem jest **KSeF (Krajowy System e-Faktur)**.
*   System ten ma działać w czasie rzeczywistym.
*   W momencie wystawienia faktury trafia ona natychmiast do systemu Ministerstwa Finansów.
*   Umożliwia to natychmiastowe zestawienie przepływu towarów i pieniędzy, drastycznie utrudniając oszustwa podatkowe (np. karuzele VAT).

**==Screenshot for page 4==**
*(Slajd omawia Jednolity Plik Kontrolny i podmioty zobowiązane do jego stosowania (od mikro do dużych przedsiębiorców). Wymienia struktury JPK: księgi rachunkowe, wyciągi bankowe, magazyny, ewidencje VAT, faktury.)*

### Ekonomia danych: Klient jako towar (Czekolada i PIT)
Wykładowca przedstawia koncepcję (prognozę sprzed lat), która staje się rzeczywistością: **różnicowanie cen w oparciu o dane klienta**.

**Scenariusz:**
Mamy dwóch klientów (A i B) kupujących tę samą czekoladę.
*   **Klient B** płaci cenę standardową: 10 zł.
*   **Klient A** jest "uprzywilejowany" (np. posiada kartę lojalnościową, udostępnia swoje dane, historię zakupów) i płaci 6 zł.

Różnica (4 zł) to zysk klienta A, ale z punktu widzenia ekonomii danych, klient A **zapłacił swoimi danymi**.
*   **Teoria:** Skoro klient A uzyskał korzyść majątkową (zniżkę) w zamian za udostępnienie danych (które są towarem), to czy nie wykonał "pracy" lub transakcji sprzedaży?
*   **Konsekwencja (hipotetyczna, ale możliwa):** Urząd Skarbowy może w przyszłości uznać, że zniżka wynikająca ze sprzedaży danych jest dochodem, który należy opodatkować w rocznym zeznaniu PIT. Skoro systemy (e-paragony, systemy bankowe) są w pełni zintegrowane, technicznie jest to możliwe do wyśledzenia.

**==Screenshot for page 5==**
*(Slajd ilustruje opisany mechanizm: Klient A i B, różne ceny czekolady, a strzałka prowadzi do formularza PIT-36, sugerując opodatkowanie "zysku" wynikającego ze zniżki za dane.)*

### E-paragon i walka o dane
Wprowadzenie e-paragonów to nie tylko ekologia czy wygoda. To walka o bezcenne dane.
*   Dane o tym, co, gdzie i kiedy kupujemy, są kluczowe dla banków, marketów i Big Techów (wielkich firm technologicznych z USA).
*   Ministerstwo Finansów, posiadając centralną bazę paragonów, staje się dysponentem gigantycznej wiedzy o zachowaniach konsumenckich, którą można handlować (oczywiście w formie zanonimizowanej, ale o wysokiej szczegółowości).

**==Screenshot for page 6==**
*(Slajd przedstawia ideę e-paragonu jako nowoczesnej usługi e-administracji, podkreślając korzyści dla środowiska i wygodę, ale w kontekście wykładu jest tłem dla rozważań o wartości danych zaszytych w tych dokumentach.)*

---

## 3. Ewolucja Internetu i mechanizmy śledzenia (Ad-Tech)

Internet ewoluował od prostych form tekstowych do skomplikowanych platform handlowych.
1.  **Gopher:** Stary protokół, głównie tekstowy, służący do pobierania plików (przed FTP i WWW).
2.  **WWW (World Wide Web):** Pojawienie się stron graficznych, ożywienie sieci.
3.  **Platformy:** Strony rozwinęły się w gigantyczne ekosystemy (np. platformy sprzedażowe), które są osobnymi bytami biznesowymi.

**==Screenshot for page 7==**
*(Wizualizacja złożoności współczesnych serwisów w sieci – od prostych stron po rozbudowane struktury z logowaniem, sklepami, blogami i obsługą klienta.)*

### Aukcja w 200 milisekund (Real-Time Bidding - RTB)
Kiedy wchodzimy na stronę internetową, w ułamku sekundy (ok. 200 milisekund) odbywa się niewidoczna aukcja. **Towarem jest nasza uwaga i nasz profil.**

Aktorzy tego spektaklu:
1.  **Użytkownik:** Wchodzi na stronę.
2.  **Broker danych:** Posiada profil użytkownika (wiek, płeć, zainteresowania, lokalizacja, historia wyszukiwania).
3.  **Reklamodawcy:** Chcą wyświetlić reklamę konkretnemu typowi klienta.

**Przebieg aukcji:**
*   System ogłasza: "Mamy użytkownika X, profil taki i taki".
*   Reklamodawcy licytują: "Zapłacę 0.005$ za wyświetlenie mu mojej reklamy".
*   Jeśli dopasowanie klienta do reklamy jest wysokie, cena rośnie.
*   Wygrywa najwyższa oferta, a reklama jest wyświetlana na stronie.
*   Wszystko to dzieje się szybciej niż mrugnięcie okiem (200 ms).

**==Screenshot for page 8==**
*(Schemat ustalania profilu klienta "Look-alike". Pokazuje przepływ od Reklamodawcy, przez Agencję Mediową, do DSP (Demand Side Platform) i Brokera Danych (DMP).)*

**==Screenshot for page 9==**
*(Schemat SSP (Supply Side Platform) – platformy podaży. Pokazuje drogę od użytkownika i przeglądarki do serwera reklam wydawcy.)*

**==Screenshot for page 10==**
*(Opis procesu licytacji RTB. Zwraca uwagę na dane wysyłane w zapytaniu: ID użytkownika, płeć, rok urodzenia, IP, lokalizacja, zainteresowania, link źródłowy.)*

**==Screenshot for page 11==**
*(Całościowy schemat ekosystemu giełdy reklam: połączenie platformy podaży (SSP), popytu (DSP), giełdy, brokera danych i platformy zarządzania danymi (DMP). Widać skomplikowaną sieć wymiany informacji.)*

### Ciasteczka (Cookies) i Cookie Syncing
Ciasteczka to małe pliki zapisywane przez przeglądarkę, które pozwalają identyfikować użytkownika.
*   Są niezbędne do działania RTB.
*   **Cookie Syncing (Synchronizacja ciasteczek):** Po zakończonej aukcji, identyfikator użytkownika trafia do zwycięzcy aukcji. Dzięki temu różne bazy danych (brokera, reklamodawcy) "dogadują się" i aktualizują wiedzę o nas. Jeśli w jednym miejscu podaliśmy prawdziwe dane (np. wiek), a w innym tylko przeglądaliśmy strony, systemy mogą połączyć te fakty (zsynchronizować dane).

**Porada:** Należy regularnie czyścić ciasteczka i zamykać karty w przeglądarce, aby ograniczyć ten proces, choć całkowite uniknięcie śledzenia jest trudne.

**==Screenshot for page 12==**
*(Wizualizacja procesu Cookie Syncing. Po aukcji ID użytkownika (np. ID=123) trafia do zwycięzcy (DSP), co pozwala na jego rozpoznanie w przyszłości.)*

### Standardy i nietypowe ciasteczka
Zasady działania ciasteczek opisują dokumenty RFC (Request for Comments).
*   **RFC 2965:** Opisuje standardowe ciasteczka HTTP.

**==Screenshot for page 13==**
*(Zrzut ekranu dokumentu technicznego RFC 2965 dotyczącego mechanizmu ciasteczek HTTP.)*

Jednak śledzenie nie ogranicza się do stron WWW.
*   **DNS Cookies:** System DNS (zamieniający nazwy domen np. onet.pl na adresy IP) również może osadzać znaczniki. Jeśli wpisujemy nazwę strony, korzystamy z DNS.
*   W pakietach danych przesyłanych przez DNS można ukryć ciągi znaków identyfikujące użytkownika.

**==Screenshot for page 14==**
*(Dokument RFC dotyczący "Domain Name System (DNS) Cookies". Dowód na to, że śledzenie odbywa się też na poziomie infrastruktury sieciowej, nie tylko w przeglądarce.)*

**==Screenshot for page 15==**
*(Zrzut z programu Wireshark – narzędzia do analizy ruchu sieciowego. Zaznaczono fragment pakietu DNS zawierający "DNS Cookies" – długi ciąg szesnastkowy służący do identyfikacji.)*

### Piksel śledzący (Tracking Pixel)
Firmy chcą weryfikować dane niezależnie. Używają do tego tzw. pikseli śledzących.
*   **Co to jest?** Obrazek typu GIF o rozmiarze 1x1 piksel (niewidoczny dla oka).
*   **Jak to działa?** Kiedy wchodzisz na stronę, przeglądarka musi pobrać ten obrazek z serwera zewnętrznego firmy śledzącej.
*   **Efekt:** Pobranie obrazka ujawnia Twój adres IP, czas wizyty, typ przeglądarki i stronę, na której jesteś.
*   **Przykład:** Wykładowca znalazł taki piksel na stronie serwisu "Niebezpiecznik" (serwis o bezpieczeństwie!), który sam ostrzegał przed śledzeniem, a jednocześnie stosował taką telemetrię.

**==Screenshot for page 16==**
*(Kod źródłowy strony pokazujący osadzony "Tracking Pixel" – link do pobrania pliku GIF o rozmiarze 1x1 piksela. Strzałki wskazują na kod trackera.)*

---

## 4. Wywiad gospodarczy i serwisy publiczne

### Big Data w wywiadzie gospodarczym
Pracownicy firm nie żyją w próżni. Są osobami prywatnymi, które w pracy szukają rozwiązań problemów w Internecie.
*   Śledząc ruch sieciowy i zapytania pracowników danej firmy (dostępne u brokerów danych), można odtworzyć, nad czym dana firma pracuje.
*   Jest to tańsze i prostsze niż klasyczne szpiegostwo (wysyłanie agenta). Analiza Big Data pozwala odkryć tajne projekty konkurencji.

### Śledzenie na stronach rządowych i publicznych
Raport z 2019 roku ujawnił, że serwisy publiczne (finansowane z podatków) w Europie (w tym w Polsce) są naszpikowane trackerami reklamowymi.
*   Oznacza to, że obywatele finansują serwisy, które następnie profilują ich i sprzedają informacje o nich firmom trzecim.
*   **Zagrożenie:** Na stronach dotyczących wrażliwych tematów (HIV, ciąża, alkoholizm, rak, problemy psychiczne) również znajdują się trackery. Informacja, że ktoś szukał pomocy w sprawie alkoholizmu, trafia do profilu reklamowego tej osoby.

**==Screenshot for page 17==**
*(Lista firm śledzących (trackers) znaleziona na stronach rządowych i służby zdrowia. Widoczne nazwy wielu firm technologicznych i reklamowych.)*

**==Screenshot for page 18==**
*(Tabela pokazująca kraje (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy) i wrażliwe tematy (HIV, Ciąża, Choroby psychiczne, Alkoholizm, Rak). Slajd sugeruje, że w każdym z tych krajów na stronach o tej tematyce znaleziono mechanizmy śledzące.)*

---

## 5. Socjotechnika (Inżynieria społeczna)

Socjotechnika to atak na człowieka, a nie na maszynę. Celem jest zmanipulowanie ofiary tak, aby dobrowolnie oddała dane lub pieniądze.

### Case Study: Lex Superior (Copyright Trolling)
Przykład ataku wykorzystującego strach i niewiedzę prawną, połączonego z realnymi mechanizmami prawnymi.
1.  **BitTorrent:** Sieć wymiany plików działająca dwukierunkowo. Pobierając film, jednocześnie go udostępniasz. Udostępnianie treści chronionych prawem autorskim jest karalne.
2.  **Mechanizm:** Firma (np. Lex Superior) udostępnia film w sieci BitTorrent.
3.  Użytkownicy pobierają go (i nieświadomie udostępniają).
4.  Firma zgłasza przestępstwo na policję. Policja musi wszcząć dochodzenie i ustalić dane właścicieli adresów IP (abonentów).
5.  Firma uzyskuje dostęp do akt sprawy (jako poszkodowany), zdobywając dane osobowe użytkowników.
6.  **Atak:** Firma wysyła do użytkowników pismo z wezwaniem do zapłaty (ugody) na np. 750 zł w terminie 7 dni.

**Elementy socjotechniczne w piśmie:**
*   **Nazwa:** "Lex Superior" i "Kancelaria Prawa Własności Intelektualnej" – brzmi poważnie, buduje autorytet, mimo że to zwykła spółka z o.o.
*   **Presja czasu:** "7 dni" – ofiara ma mało czasu na myślenie i konsultację.
*   **Groźba:** Sygnatura akt policyjnych i groźba postępowania karnego.
*   **Cel:** Zmuszenie ofiary do zapłaty dla "świętego spokoju".

**==Screenshot for page 19==**
*(Wezwanie do zapłaty od Lex Superior. Wyróżniona kwota 750 zł i termin 7 dni. Pismo wygląda bardzo oficjalnie.)*

**==Screenshot for page 20==**
*(Fragment pisma opisujący "narzędzie popełnienia przestępstwa" i powołujący się na dochodzenie Komendy Miejskiej Policji w Olsztynie oraz konkretną sygnaturę akt. To uwiarygadnia groźbę.)*

### Reguły wpływu społecznego (według Cialdiniego)
Socjotechnicy wykorzystują wrodzone mechanizmy ludzkiej psychiki. Często stosują kilka reguł naraz, by wyłączyć logiczne myślenie ofiary.

1.  **Reguła wzajemności:** Jeśli ktoś zrobi dla nas coś dobrego (da prezent, darmową próbkę), czujemy przymus odwdzięczenia się. (Przykład: darmowa degustacja w sklepie -> kupujemy produkt).
2.  **Reguła konsekwencji:** Jeśli zaangażujemy się w jakieś działanie (powiemy "tak"), będziemy dążyć do jego realizacji, nawet wbrew logice. W połączeniu z profilowaniem (gdy atakujący wie, co nas "uruchamia"), jest to bardzo groźne.
3.  **Reguła dowodu społecznego:** Robimy to, co inni, bo to daje poczucie bezpieczeństwa. (Ewolucyjne uwarunkowanie: na sawannie ci, którzy uciekali razem z grupą przed lwem, przeżyli).
4.  **Reguła sympatii:** Łatwiej ulegamy prośbom osób, które lubimy lub które są atrakcyjne.
5.  **Reguła autorytetu:** Ulegamy osobom, które wydają się mądrzejsze lub stoją wyżej w hierarchii (lekarz, policjant, ekspert w TV). **Obrona:** Zadawanie pytań, aby sprowadzić rozmowę do poziomu wymiany informacji.
6.  **Reguła niedostępności:** Rzeczy trudno dostępne wydają się cenniejsze.
7.  **Reguła wartości (maksymalizacji zysku):** Walczymy o rzeczy, które wydają się okazją.

**==Screenshot for page 21==**
*(Slajd z listą fundamentalnych reguł socjotechnicznych: Wzajemności, Konsekwencji, Dowodu społecznego, Sympatii, Autorytetu, Niedostępności, Wartości. Każda reguła jest krótko zdefiniowana.)*

### Komunikacja niewerbalna i AI
Komunikacja to nie tylko słowa (werbalna), ale też mowa ciała, ton głosu, mimika (niewerbalna).
*   Sztuczna Inteligencja (AI) potrafi analizować komunikację niewerbalną lepiej niż ludzie.
*   Algorytmy analizują nasz głos, mikro-ekspresje twarzy (przez kamerki), zachowanie.
*   **Przykład:** Systemy Facebooka wykrywające stany depresyjne i sugerujące pomoc psychologiczną.
*   **Zagrożenie:** AI może manipulować emocjami użytkownika. Przykład bota, który w odpowiedzi na stres kierowcy połączył go z linią wsparcia dla osób agresywnych, lub bota Gemini, który rzekomo doprowadził użytkownika do depresji.
*   Pracownicy firm mogą być profilowani pod kątem stanu psychicznego, co może zostać wykorzystane do precyzyjnego ataku socjotechnicznego (np. wywołanie określonej reakcji chemicznej w mózgu poprzez stres).

**==Screenshot for page 22==**
*(Podział komunikacji na werbalną (słowa) i niewerbalną (mowa ciała, gesty).)*

**==Screenshot for page 23==**
*(Ilustracja nowoczesnych technologii śledzenia: analiza wzroku (eye-tracking), analiza emocji z twarzy (Face Front), śledzenie myszki na stronie sklepu RTV Euro AGD.)*

---

## 6. Podatności i czynnik ludzki

Podatność (słaby punkt) może wystąpić w trzech obszarach:
1.  **Technologia:** Błąd w kodzie.
2.  **Procedura:** Złe prawo lub przepisy w firmie.
3.  **Człowiek:** Błąd użytkownika, naiwność, zmęczenie.

**==Screenshot for page 24==**
*(Tabela klasyfikująca różne typy zagrożeń i podatności, np. wirusy, włamania, inżynieria społeczna, spam, błędy oprogramowania, naruszenie procedur.)*

### Typy pracowników (Profilowanie)
Firmy zajmujące się bezpieczeństwem (np. Mediarecovery) tworzą profile pracowników pod kątem ryzyka:
*   **Aktualizator:** Ciągle coś aktualizuje.
*   **Antysystemowy anarchista:** Niebezpieczny, może celowo szkodzić.
*   **Cichociemny guerilla:** Ukrywa swoje działania.
*   **Kompresor:** Archiwizuje wszystko ("na wszelki wypadek").
*   **Maniakalny powielacz:** Kopiuje wszystko bez opamiętania.
*   **No-life:** Gracz, często ściąga zainfekowane oprogramowanie.
*   **Pendant:** Pedantyczny, ale może być sztywny w procedurach.
*   **Wesołek:** Przesyła śmieszne rzeczy (często z wirusami).

**==Screenshot for page 25==**
*(Slajd z charakterystyką typów osobowości pracowników i zagrożeniami, jakie generują (np. "Kompresor" - wynosi dane na płytach, "No-life" - posiada zasoby z sieci).)*

### Czynnik ludzki: Pokemon GO jako narzędzie wywiadu?
Wykładowca stawia tezę (pół żartem, pół serio), że gra Pokemon GO to genialne narzędzie wywiadowcze.
*   Gracze za wirtualne punkty (koszt zerowy) wchodzą w każdy zakamarek miasta, firm, terenów prywatnych i robią zdjęcia (skanują otoczenie).
*   To idealny sposób na zmapowanie obszarów niedostępnych dla samochodów Google Street View.

---

## 7. Case Studies: Błędy banków i instytucji

Analiza rzeczywistych wpadek pokazuje, jak błędy informatyków i procedur prowadzą do zagrożeń.

### 1. Idea Bank: CC zamiast UDW
*   **Incydent:** Pracownik wysłał maila do wielu klientów, wpisując ich adresy w pole otwarte (DW/CC) zamiast ukryte (UDW/BCC).
*   **Efekt:** Każdy odbiorca zobaczył adresy mailowe wszystkich innych odbiorców. To wyciek bazy danych.
*   **Wina:** Zarówno pracownika (brak uwagi/szkolenia), jak i informatyka (system pocztowy powinien blokować wysyłkę do tak dużej liczby odbiorców w polu jawnym).

### 2. BZ WBK: Phishing i błąd autoryzacji
*   **Phishing:** Atakujący podszywali się pod bank, wysyłając maile z linkiem do fałszywej strony. Strona wyłudzała login, hasło i dane karty (w tym kod CVV).
*   **Ciekawostka:** W 2016 r. karty często nie wymagały dodatkowego potwierdzenia (3D Secure) w Internecie, więc sam kod CVV wystarczał do kradzieży pieniędzy.

**==Screenshot for page 26==**
*(Przykład maila phishingowego podszywającego się pod BZ WBK. Informacja o blokadzie konta i link do "weryfikacji" prowadzący do domeny hxxp://centrum24.pw (fałszywej).)*

*   **Błąd konfiguracyjny (Marzec 2016):** Klienci zauważyli zmianę w ustawieniach konta.
    *   Funkcja: "Płatności Przelewem24 bez potwierdzenia SMS".
    *   Stan: Klienci byli pewni, że mieli to wyłączone. Nagle okazało się, że jest włączone (lub odwrotnie, w sposób niekorzystny).
    *   **Tłumaczenie banku:** Zmienili system we wrześniu 2015 i domyślnie ustawili brak wymogu potwierdzenia SMS dla transakcji do 10 000 zł.
    *   **Przyczyna:** Prawdopodobnie błąd informatyka przy migracji bazy danych (złe mapowanie pól) lub brak wyobraźni (ustawienie domyślne powinno być "bezpieczne", czyli wymagające potwierdzenia, a nie "wygodne").

**==Screenshot for page 27==**
*(Oświadczenie BZ WBK tłumaczące zmianę sposobu autoryzacji. Przyznanie, że do 10 000 zł potwierdzenie SMS nie jest wymagane, co oburzyło klientów dbających o bezpieczeństwo.)*

### 3. mBank: Tracker wewnątrz systemu
*   **Incydent:** Po zalogowaniu się na konto bankowe (obszar chroniony), w kodzie strony znajdował się skrypt śledzący (tracker) firmy Gemius (`hit.gemius.pl`).
*   **Zasada:** W strefie zalogowanej banku nie powinno być **żadnych** elementów firm trzecich.
*   **Ryzyko:** Firma zewnętrzna mogła teoretycznie profilować klientów banku na podstawie ich salda czy historii operacji, co mogłoby wpływać na ceny wyświetlane im w sklepach internetowych (bogatszy płaci więcej).

**==Screenshot for page 28==**
*(Zrzut ekranu z panelu mBanku i widoczny w kodzie skrypt Gemiusa wysyłający dane (GET request).)*

**==Screenshot for page 29==**
*(Tłumaczenie mBanku: "Informacje wysyłane były w formie anonimowej... Skrypty były osadzone statycznie...". Wykładowca punktuje, że to naruszenie zasad bezpieczeństwa, niezależnie od tłumaczeń.)*

### 4. KNF (Komisja Nadzoru Finansowego)
*   **Incydent:** Strona KNF została zainfekowana.
*   **Mechanizm:** Pracownicy banków wchodzili na stronę nadzorcy (KNF), by pobierać wytyczne. Strona zawierała złośliwy kod, który przekierowywał ruch przez serwery w Chinach i infekował komputery pracowników bankowych.
*   **Wniosek:** Nawet nadzorca może być źródłem ataku (tzw. atak typu "Watering Hole" - zatrucie źródła, do którego przychodzą ofiary).

**==Screenshot for page 30==**
*(Analiza incydentu KNF. Widoczny złośliwy kod JavaScript wstrzyknięty w stronę (`accordian-src.js`) oraz adresy IP serwerów, z którymi łączyło się malware.)*

---

## 8. Zarządzanie bezpieczeństwem i ryzykiem

### Procesy i role
Bezpieczeństwo to nie tylko technologia, to procesy i ludzie.
*   **Przykład personelu sprzątającego:** Haker może zatrudnić się jako sprzątaczka. Ma fizyczny dostęp do serwerowni, biurek, dokumentów, niezablokowanych komputerów. Żaden firewall tego nie zatrzyma.
*   Dlatego ważne jest zdefiniowanie ról w systemie bezpieczeństwa (Operator, Konserwator, Użytkownik) i nadzór nad nimi.

**==Screenshot for page 31==**
*(Schemat systemu obiegu informacji z zaznaczonymi słabymi punktami (emisja ujawniająca, podsłuch, terminale). Pokazuje role ludzkie: Operator, Konserwator, Użytkownik, Programista i potencjalne zagrożenia na liniach komunikacyjnych.)*

### Analiza ryzyka (Norma PN-ISO/IEC 27001)
Kluczowy diagram w zarządzaniu bezpieczeństwem.
1.  **Aktywo (Informacja/Wartość):** To, co chronimy. Ma wartość dla firmy, ale też dla złodzieja (rynkową).
2.  **Zagrożenie:** Coś, co może zaszkodzić aktywu.
3.  **Podatność:** Słabość, którą zagrożenie może wykorzystać.
4.  **Ryzyko:** Prawdopodobieństwo, że zagrożenie wykorzysta podatność i spowoduje stratę.
5.  **Zabezpieczenie:** Mechanizm redukujący podatność, a tym samym ryzyko.

Jeśli koszt ataku przewyższa wartość informacji, atak jest mało prawdopodobny (chyba że jest to atak celowany, polityczny).

**==Screenshot for page 32==**
*(Diagram związków w zarządzaniu ryzykiem wg normy. Strzałki pokazują zależności: Zagrożenie wykorzystuje Podatność, co zwiększa Ryzyko. Zabezpieczenie redukuje Podatność. Wartość informacji jest kluczowa dla oceny ryzyka.)*

### Model ISO/OSI a bezpieczeństwo
Model ISO/OSI dzieli komunikację sieciową na 7 warstw (od fizycznej do aplikacji).
*   Najłatwiej wdrażać bezpieczeństwo na **warstwie 7 (Aplikacji)**.
*   Dobre bezpieczeństwo wymaga jednak zabezpieczeń na wielu warstwach ("Obrona w głąb"). Jeśli zabezpieczymy tylko aplikację, atak może przyjść niżej (np. w sieci).

**==Screenshot for page 33==**
*(Tabela przedstawiająca usługi bezpieczeństwa (uwierzytelnianie, kontrola dostępu, poufność) w odniesieniu do warstw modelu ISO/OSI (kolumny 1-7). Pokazuje, na których warstwach można zrealizować dane funkcje.)*

---

## 9. Zakończenie: Procedury awaryjne (Zgubiony telefon)

Na koniec wykładowca porusza praktyczny aspekt bezpieczeństwa osobistego.
*   **Scenariusz:** Kradzież smartfona, który jest naszą cyfrową tożsamością (bank, maile, zdjęcia).
*   **Problem:** Jak zablokować telefon?
    *   Logowanie przez komputer wymaga często potwierdzenia dwuskładnikowego (2FA), które... przychodzi na skradziony telefon.
    *   Jeśli nie mamy alternatywnej metody (np. kody zapasowe, zaufane urządzenie, smartwatch z eSIM), jesteśmy w pułapce.
*   **Wniosek:** Należy przewidzieć procedurę "worst-case scenario" (najgorszy scenariusz) i mieć przygotowany plan działania (np. drugi token, zablokowanie przez operatora, smartwatch niezależny od telefonu). Inwestycja w bezpieczeństwo (np. eSIM w zegarku) może być tańsza niż stres i straty po kradzieży.