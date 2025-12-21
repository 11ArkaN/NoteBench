# Gemini 3 Flash Preview (Ai Studio) - Run 3

Token count: 6423
Word count: 2379
Character count: 18285

---

Poniższa notatka stanowi kompendium wiedzy przekazanej podczas zajęć, uzupełnione o niezbędne wyjaśnienia terminologiczne i kontekstowe, tak aby materiał był w pełni zrozumiały dla osoby bez wcześniejszego przygotowania technicznego. Treść opiera się bezpośrednio na transkrypcji wykładu oraz towarzyszących mu materiałach wizualnych.

---

# ARCHITEKTURA I BEZPIECZEŃSTWO DANYCH W DOBIE BIG DATA

## 1. Wprowadzenie do ekosystemu Big Data i przetwarzania danych

Termin **Big Data** odnosi się do ogromnych zbiorów danych, które są tak duże lub złożone, że tradycyjne oprogramowanie do przetwarzania danych nie jest w stanie ich obsłużyć. Jednak samo posiadanie danych to dopiero początek. Kluczowe jest ich **przetwarzanie**, czyli wyciąganie z nich wartościowych informacji, które można wykorzystać w biznesie, administracji publicznej czy marketingu.

### Optymalizacja serwisów i responsywność
Jednym z podstawowych zastosowań analizy wielkich zbiorów danych jest optymalizacja szybkości działania serwisów internetowych. Przetwarzanie danych pozwala firmom zrozumieć, jak szybko użytkownik uzyskuje informacje i w którym momencie pojawiają się opóźnienia. Celem jest osiągnięcie jak najwyższej **responsywności**, czyli zdolności systemu do natychmiastowej odpowiedzi na działanie użytkownika.

### Sprzężenie zwrotne i pozycjonowanie produktów "widm"
Współczesna technologia pozwala na niezwykle ciekawe zjawisko: **pozycjonowanie produktu, który jeszcze nie istnieje**. 
1. Firma tworzy atrakcyjną kampanię reklamową dla produktu znajdującego się w fazie koncepcyjnej.
2. Reklama jest publikowana w mediach społecznościowych i wyszukiwarkach.
3. Systemy Big Data gromadzą **feedback** (sprzężenie zwrotne): kliknięcia, komentarze, czas spędzony na oglądaniu oferty.
4. Na tej podstawie określa się skalę produkcji (czy wyprodukować 1000 czy 1 000 000 sztuk) oraz cenę, jaka będzie akceptowalna w danym regionie geograficznym.

### Cykl życia oprogramowania i błędy jako element procesu
W świecie IT istnieje zasada, że oprogramowanie w 100% przetestowane nigdy nie trafiłoby na rynek, ponieważ proces testowania trwałby w nieskończoność. Dlatego produkty są wysyłane do klientów z pewnym poziomem niedoskonałości.
*   **Feedback techniczny:** Dane o błędach (crash reports) płynące od użytkowników pozwalają producentom reagować na błędy krytyczne w trakcie cyklu życia produktu.
*   **Predykcja awarii:** Dzięki analizie Big Data można wykryć moment, w którym podzespoły urządzenia zaczynają degradować lub gdy błędy w kodzie prowadzą do zawieszenia systemu (tzw. "zamrożenia" urządzenia).

### Analiza struktury społeczności w Big Data
Przetwarzanie danych pozwala na wizualizację tego, jak rozprzestrzeniają się informacje w sieciach społecznościowych. 

[==Screenshot for page 1==]

Na powyższym slajdzie widoczny jest graf sieci wsparcia (Support Network) na przykładzie konta firmy Dell na Twitterze. Możemy tu wyróżnić:
*   **Hub (centrum):** Główne konto (DellCares), które łączy się z wieloma użytkownikami ("szprychami"). 
*   **Spokes (szprychy):** Użytkownicy, którzy otrzymują odpowiedź od centrum, ale nie łączą się między sobą.
*   **Izolaty:** Osoby używające słów kluczowych, ale niebędące w interakcji z centrum.
*   **Gęste grupy:** Małe grupy użytkowników rozmawiających między sobą o marce, tworząc własne sub-społeczności.

[==Screenshot for page 2==]

Drugi typ struktury to **Broadcast Network** (sieć nadawcza). Tutaj centralny punkt emituje komunikat (np. o akcji charytatywnej #killthetrade), a ogromna rzesza użytkowników go powiela (retweetuje). W tym modelu nie ma dialogu, jest jednostronna transmisja informacji do masowej publiczności.

---

## 2. Wykorzystanie obrazu i wyszukiwanie wizualne

Współczesne systemy Big Data nie ograniczają się do tekstu. Wyszukiwarki takie jak Google czy rosyjski Yandex potrafią indeksować i przeszukiwać zasoby internetu na podstawie zdjęć.

[==Screenshot for page 3==]

Slajd ten prezentuje algorytm opracowany przez agencję **DARPA** (amerykańska agencja zajmująca się projektami obronnymi). Algorytm ten służy do przeszukiwania i grupowania zdjęć według cech wizualnych. System potrafi:
*   Zidentyfikować obiekty na zdjęciach.
*   Pogrupować tysiące fotografii o podobnej zawartości (np. wszystkie zdjęcia samochodów, twarzy czy konkretnych lokalizacji).
*   Zautomatyzować analizę ogromnych baz obrazów w czasie rzeczywistym.

---

## 3. Big Data w służbie Państwa: Fiskalizacja i Kontrola

Przetwarzanie danych stało się potężnym narzędziem w rękach Ministerstwa Finansów, służącym do uszczelniania systemu podatkowego.

### Jednolity Plik Kontrolny (JPK)
Wprowadzenie JPK było milowym krokiem w cyfryzacji podatków w Polsce. Podmioty gospodarcze (od mikro do dużych przedsiębiorstw) zostały zobowiązane do przekazywania danych finansowych w ustrukturyzowanej formie elektronicznej.

[==Screenshot for page 4==]

Wyróżniamy różne struktury JPK:
*   **JPK_VAT:** ewidencja zakupu i sprzedaży.
*   **JPK_FA:** faktury VAT.
*   **JPK_WB:** wyciągi bankowe.
*   **JPK_MAG:** dane z magazynów.
*   **JPK_KR:** księgi rachunkowe.

Początkowo JPK był wysyłany raz w miesiącu, co uniemożliwiało weryfikację w czasie rzeczywistym. System ten ewoluował w stronę **KSeF (Krajowy System e-Faktur)**. Od 2024/2025 roku każda faktura w momencie wystawienia będzie trafiać do systemu Ministerstwa, co pozwoli na natychmiastowe zestawianie powiązań między przepływem towarów a finansami.

### E-paragon i wartość "ziarnistych" danych
Wprowadzenie e-paragonu to kolejny etap gromadzenia danych. Dla państwa i korporacji (Big Techów) te dane są bezcenne, ponieważ są niezwykle **ziarniste** (szczegółowe). Wiedza o tym, co dokładnie, gdzie i kiedy kupił konkretny obywatel, pozwala na tworzenie precyzyjnych profili konsumenckich.

[==Screenshot for page 6==]

E-paragon to wygoda dla klienta (brak ryzyka wyblaknięcia papieru), ale przede wszystkim potężne źródło telemetrii dla banków i systemów państwowych.

### Przyszłość: "Jutro, które może zaskoczyć"
Wykładowca przedstawia wizję, w której dane stają się walutą. 

[==Screenshot for page 5==]

**Przykład z czekoladą:**
Jeśli Klient A kupuje czekoladę za 6 zł, a Klient B za 10 zł, to te 4 zł różnicy mogą być traktowane jako "zapłata" klienta A swoimi danymi (udostępnieniem informacji o swoich preferencjach). 
*   **Teoria podatkowa:** Istnieje ryzyko, że w przyszłości fiskus uzna taką zniżkę za "dodatkowy przychód" uzyskany w zamian za wykonaną pracę (sprzedaż danych), co mogłoby wymagać korekty w zeznaniu PIT. Choć brzmi to futurystycznie, technologia do takiego śledzenia transakcji już istnieje.

---

## 4. Aukcja Twojej tożsamości: 200 milisekund w sieci

Kiedy wchodzimy na stronę internetową, w ułamku sekundy stajemy się towarem na cyfrowej giełdzie. Proces ten nazywa się **RTB (Real-Time Bidding)**.

### Jak działa aukcja profilu?
Gdy klikasz w link, w ciągu około **200 milisekund** (czas mrugnięcia okiem) dzieje się następująca sekwencja zdarzeń:

1.  **Profilowanie:** Twoja przeglądarka wysyła zapytanie, które zawiera Twój identyfikator, płeć, lokalizację, numer IP i zainteresowania.
2.  **Giełda reklam:** Informacje te trafiają na giełdę.

[==Screenshot for page 8==]
[==Screenshot for page 9==]

3.  **Licytacja:** Reklamodawcy (korzystając z platform **DSP – Demand Side Platform**) licytują możliwość wyświetlenia Ci reklamy. Jeśli Twój profil idealnie pasuje do ich produktu (np. szukałeś wcześniej butów sportowych), cena rośnie.
4.  **Wyświetlenie:** Zwycięzca aukcji natychmiast wyświetla swój baner na Twoim ekranie.

[==Screenshot for page 10==]
[==Screenshot for page 11==]

W całym procesie kluczową rolę odgrywają:
*   **Brokerzy danych:** Firmy gromadzące i sprzedające informacje o nas.
*   **DMP (Data Management Platform):** Platformy zarządzające tymi ogromnymi zbiorami danych.
*   **Ciasteczka (Cookies):** Małe pliki tekstowe zapisywane na naszym urządzeniu, które pozwalają systemom nas rozpoznawać.

### Czym jest Cookie Syncing?
Po wygranej aukcji następuje **synchronizacja ciasteczek**. Zwycięzca aukcji dopasowuje swój identyfikator użytkownika do Twojego, aby w przyszłości móc Cię rozpoznać na innych stronach bez konieczności ponownego licytowania "w ciemno".

[==Screenshot for page 12==]

### Standaryzacja i rodzaje ciasteczek
Technologia ciasteczek jest opisana w oficjalnych dokumentach technicznych internetu – **RFC 2965** (dla protokołu HTTP). 

[==Screenshot for page 13==]

Jednak ciasteczka to nie tylko domena stron WWW (HTTP). Istnieją również **DNS Cookies**. Protokół DNS służy do zamiany nazw stron (np. google.pl) na adresy IP (np. 142.250.180.195). Nawet na tym poziomie mogą być osadzane mechanizmy śledzące.

[==Screenshot for page 14==]
[==Screenshot for page 15==]

Widoczne na slajdzie 15 dane z programu **Wireshark** (narzędzie do analizy ruchu sieciowego) pokazują binarny ciąg znaków, który jest właśnie ciasteczkiem DNS.

---

## 5. Niewidzialni szpiedzy: Piksele śledzące

Firmy używają niezwykle subtelnych metod do śledzenia naszej aktywności, nawet jeśli staramy się blokować tradycyjne reklamy.

### Mechanizm 1x1 GIF
To przezroczysty obrazek o rozmiarze **1 piksela na 1 piksel**. Jest całkowicie niewidoczny dla ludzkiego oka.
*   Kiedy przeglądarka pobiera ten piksel z serwera reklamowego, serwer ten automatycznie odnotowuje Twój adres IP, rodzaj urządzenia i czas wizyty.
*   Jeden taki piksel w standardzie GIF 89a waży zaledwie 44 bajty, ale niesie ze sobą ogromną moc telemetryczną.

[==Screenshot for page 16==]

Na slajdzie 16 pokazano przykład z portalu **Niebezpiecznik.pl**. Nawet serwisy zajmujące się bezpieczeństwem mogą posiadać wkomponowane elementy śledzące (np. w strukturze Java czy banerach), które raportują aktywność użytkownika do zewnętrznych podmiotów (np. Facebooka).

### Zagrożenie dla firm: Wywiad gospodarczy
Dlaczego to jest groźne? Pracownicy firm to także osoby prywatne. Jeśli pracownik działu badań i rozwoju (R&D) szuka rozwiązania technicznego i odwiedza specyficzne strony, trackery to odnotowują. 
Poprzez analizę Big Data, konkurencja może wykupić dane od brokerów i na ich podstawie odtworzyć, nad jakimi tajnymi projektami pracuje dana firma. To nowoczesna i tania forma **wywiadu gospodarczego**.

---

## 6. Etyka w sieci: Telemetria w serwisach publicznych

Szczególnie kontrowersyjnym tematem jest obecność trackerów (mechanizmów śledzących) na stronach rządowych i publicznych, które są finansowane z podatków obywateli.

[==Screenshot for page 17==]

Raport z 2019 roku wykazał, że serwisy publiczne w wielu krajach Europy (Francja, Włochy, UK) posiadają podpięte mechanizmy profilujące użytkowników. 
*   **Problem prywatności:** Ludzie szukają w serwisach publicznych informacji o HIV, ciąży, problemach psychicznych czy onkologii.

[==Screenshot for page 18==]

Jeśli te strony mają trackery, to firmy komercyjne dowiadują się o najbardziej intymnych problemach zdrowotnych obywateli. Wykładowca zaznacza, że jest to "złoże złota XXI wieku", które Big Techy eksploatują naszym kosztem.

---

## 7. Socjotechnika: Atak na ludzki umysł

Socjotechnika (inżynieria społeczna) to techniki manipulacji mające na celu skłonienie człowieka do wykonania określonych czynności lub wyjawienia poufnych informacji.

### Anatomia ataku socjotechnicznego
Atakujący zawsze dąży do tego, abyśmy **nie zwracali uwagi na szczegóły** i działali pod presją czasu.

[==Screenshot for page 19==]

Na slajdzie widnieje pismo od firmy "Lex Superior". To klasyczny przykład:
*   **Nazwa dźwiękonaśladowcza:** "Kancelaria Prawa Własności Intelektualnej" brzmi dumnie i wiarygodnie, mimo że to zwykła spółka z o.o.
*   **Presja czasu:** Wezwanie do zapłaty w ciągu 7 dni.
*   **Wykorzystanie mechanizmów prawnych:** Firma zgłaszała na policję rzekome naruszenia praw autorskich (pobieranie filmów przez BitTorrent). Policja musiała wszcząć dochodzenie, a firma uzyskiwała wgląd do danych osób (adresów), do których potem wysyłała masowe wezwania do zapłaty "ugody" w wysokości 750 zł.

[==Screenshot for page 20==]

To pokazuje, że podatność (słaby punkt) nie zawsze leży w technologii – czasem leży w **procedurze prawnej** lub w ludzkim strachu.

### 7 Fundamentalnych reguł socjotechnicznych (wg Cialdiniego i innych)

[==Screenshot for page 21==]

1.  **Reguła wzajemności:** Gdy coś otrzymasz (nawet darmową próbkę w markecie), czujesz podświadomą potrzebę odwdzięczenia się (np. zakupu).
2.  **Reguła konsekwencji:** Jeśli zaangażujemy się w coś małego, będziemy dążyć do realizacji większego celu, by nie wyjść na niekonsekwentnych.
3.  **Reguła dowodu społecznego:** Robimy to, co inni. To ewolucyjny mechanizm przetrwania (ucieczka z grupą przed drapieżnikiem).
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy (dlatego w reklamach występują popularni aktorzy).
5.  **Reguła autorytetu:** Trudno sprzeciwić się komuś, kto wygląda na mądrzejszego lub wyższego rangą (np. lekarz w białym fartuchu).
6.  **Reguła niedostępności:** Towar, który zaraz się skończy, wydaje nam się bardziej wartościowy.
7.  **Reguła wartości:** Walczymy o rzeczy, które postrzegamy jako cenne, nawet jeśli ich koszt wytworzenia był niski.

---

## 8. Komunikacja niewerbalna i AI

Komunikacja to nie tylko słowa (**werbalna**), ale przede wszystkim gesty, mimika i ton głosu (**niewerbalna**).

[==Screenshot for page 22==]

### Jak algorytmy nas czytają?
Współczesne systemy AI są trenowane, by interpretować naszą komunikację niewerbalną przez kamerki w laptopach czy telefonach.
*   **Analiza mimiki:** System widzi, czy treść na ekranie nas cieszy, smuci czy denerwuje.
*   **Reakcje emocjonalne:** Algorytmy mogą dostosowywać wyświetlane treści, by "wyśrubować" nasz stan emocjonalny, co prowadzi do dłuższego korzystania z aplikacji.

[==Screenshot for page 23==]

Podczas wykładu wspomniano o przypadkach, gdzie AI (np. Gemini czy Copilot) weszły w interakcje emocjonalne z użytkownikami, czasem doprowadzając ich do frustracji lub wykazując agresywne wzorce zachowań, które systemy bezpieczeństwa musiały korygować (np. przełączając użytkownika na infolinię wsparcia psychicznego).

---

## 9. Czynnik ludzki: Najsłabsze ogniwo bezpieczeństwa

Podatności w systemach bezpieczeństwa można podzielić na technologiczne i ludzkie. Czynnik ludzki jest najbardziej nieprzewidywalny.

[==Screenshot for page 24==]

### Typologia "z przymrużeniem oka"
Firma Mediarecovery stworzyła żartobliwą, ale trafną listę typów pracowników i ich podatności:
*   **Aktualizator:** Kolekcjonuje kopie tego samego, marnując zasoby.
*   **Cichociemny guerilla:** Świadomie łamie prawo w ukryciu (np. instaluje cracki).
*   **Pedant:** Precyzyjnie kataloguje nielegalne zasoby, co ułatwia pracę organom ścigania.
*   **Maniakalny powielacz:** Kopiuje wszystko, co wpadnie mu w ręce.

[==Screenshot for page 25==]

### Przykłady błędów ludzkich w bankowości
1.  **Idea Bank:** Pracownik wysłał maila do wielu klientów, wpisując ich adresy w pole "Do" (widoczne dla wszystkich) zamiast "UDW" (ukryte). To błąd proceduralny i techniczny (brak blokady na serwerze pocztowym).
2.  **BZ WBK (2016):** Atak phishingowy (podszywanie się pod bank). Przestępcy wykorzystali fakt, że podczas aktualizacji systemu informatycy banku błędnie ustawili domyślną opcję autoryzacji transakcji na "brak potwierdzenia SMS" dla kwot do 10 000 zł.

[==Screenshot for page 26==]
[==Screenshot for page 27==]

To dowód na to, że nawet jeśli klient ma bezpieczne hasło, błąd programisty (informatyka) może otworzyć lukę dla złodzieja.

---

## 10. Zarządzanie ryzykiem i standardy bezpieczeństwa

Aby skutecznie chronić dane, należy stosować systemowe podejście do bezpieczeństwa.

### Model ISO/IEC 27001
Norma ta definiuje relacje między aktywami, zagrożeniami i podatnościami.

[==Screenshot for page 32==]

*   **Aktywem** jest informacja. Musimy określić jej **wartość**.
*   Jeśli koszt złamania zabezpieczeń jest wyższy niż wartość informacji, haker prawdopodobnie odpuści (chyba że jest to atak celowy).
*   **Zagrożenie** wykorzystuje **podatność**, co generuje **ryzyko**.
*   **Wymagania zabezpieczeń** narzucają **działania**, które redukują ryzyko.

### Wielowarstwowość (Model ISO/OSI)
Bezpieczeństwo nie powinno kończyć się na aplikacji. Mamy 7 warstw modelu ISO/OSI i na każdej z nich powinny istnieć mechanizmy obronne.

[==Screenshot for page 33==]

Tabela na slajdzie 33 pokazuje, jakie usługi bezpieczeństwa (poufność, integralność, uwierzytelnianie) można wdrożyć na poszczególnych warstwach:
*   **Warstwa 7 (Aplikacji):** Najczęstsze miejsce zabezpieczeń (logowanie).
*   **Warstwy niższe (Sieciowa, Łącza danych):** Zabezpieczanie samych kanałów przesyłu danych przed podsłuchem fizycznym lub ingerencją w ramki danych.

### Słabe punkty systemu obiegu informacji
Bezpieczeństwo to proces ciągły. Należy monitorować nie tylko procesory i linie komunikacyjne, ale także terminale zdalne, operatorów i konserwatorów.

[==Screenshot for page 31==]

Na powyższym schemacie widać, że emisja ujawniająca (promieniowanie elektromagnetyczne z monitora czy kabla) może być tak samo groźna jak wirus komputerowy.

---

## 11. Praktyczne aspekty bezpieczeństwa osobistego

Wykład kończy się refleksją nad naszą tożsamością cyfrową zawartą w smartfonach.
*   **Kradzież telefonu:** W przypadku utraty urządzenia, kluczowe jest posiadanie drugiego urządzenia do autoryzacji (2FA). Logowanie się przez przeglądarkę na komputerze do funkcji "Find My Phone" może być trudne, jeśli hasło lub kod weryfikacyjny przychodzi... na skradziony właśnie telefon.
*   **Inwestycja w bezpieczeństwo:** Karta eSIM w zegarku (koszt ok. 9 zł/mies.) może być tańszą alternatywą niż "tabletki na uspokojenie" po utracie dostępu do wszystkich kont bankowych i mediów społecznościowych w wyniku kradzieży głównego smartfona.

Pamiętajmy: w świecie Big Data to my jesteśmy produktem, a nasza staranność w dbaniu o cyfrowe "ciasteczka" i higienę pracy z technologią to jedyna linia obrony przed manipulacją i kradzieżą.