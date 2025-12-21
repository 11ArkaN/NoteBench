# Gemini 3 Pro (Gemini App) - Run 3

Token count: 8244
Word count: 3045
Character count: 22766

---

Oto szczegółowa, akademicka notatka sporządzona na podstawie transkrypcji wykładu oraz załączonych materiałów wizualnych (slajdów). Notatka została opracowana tak, aby każda osoba, nawet nieposiadająca wcześniejszej wiedzy technicznej, mogła w pełni zrozumieć poruszane zagadnienia. Treść została rozbudowana o definicje i kontekst niezbędny do pełnego zrozumienia skrótów myślowych prowadzącego.

---

# Wstęp: Era Big Data i Przetwarzanie Danych

Żyjemy w czasach, w których dane stały się nową walutą. Termin **Big Data** odnosi się do ogromnych zbiorów danych, które są tak duże i złożone, że tradycyjne metody przetwarzania są niewystarczające. Wykład rozpoczyna się od analizy, w jaki sposób te masowe ilości informacji są wykorzystywane we współczesnym świecie biznesu i technologii.

### Optymalizacja serwisów i responsywność

Podstawowym zastosowaniem Big Data jest optymalizacja usług internetowych. Administratorzy i analitycy gromadzą dane o tym, jak użytkownicy korzystają z serwisów. Kluczowym parametrem jest tutaj **responsywność** – czyli szybkość, z jaką użytkownik uzyskuje informację zwrotną od systemu. Analiza tych danych pozwala na eliminację wąskich gardeł i sprawienie, by strony oraz aplikacje działały płynniej.

### Sprzężenie zwrotne (Feedback) i pozycjonowanie produktu

Inną, bardziej zaawansowaną implementacją wykorzystania danych jest obserwacja mediów społecznościowych oraz wyszukiwarek. Jest to mechanizm **sprzężenia zwrotnego** (feedback loop). Firmy nie muszą już czekać na wyniki sprzedaży, aby ocenić sukces produktu. Mogą badać rynek jeszcze *zanim* produkt powstanie.

**Przykład:**
Firma tworzy reklamę produktu, który fizycznie jeszcze nie istnieje (tzw. *vaporware* lub badanie rynku). Następnie „puszcza” tę reklamę w sieci i analizuje reakcje użytkowników:

* Ile osób kliknęło w reklamę?
* Jakie są komentarze?
* W jakich regionach geograficznych zainteresowanie jest największe?

Na podstawie tych danych można określić:

1. **Skalę produkcji:** Ile sztuk wyprodukować, by nie magazynować towaru.
2. **Cenę:** Ile klienci w danym regionie są w stanie zapłacić (dynamiczne ustalanie cen).

[Wstawić slajd: source 1-41 - Przedstawiający grafy powiązań sieciowych, np. strukturę społeczności na Twitterze wokół marki Dell. Obrazuje to, jak firmy monitorują sentyment i relacje klientów w mediach społecznościowych.]

### Cykl życia oprogramowania i „wieczna beta”

Wykładowca zwraca uwagę na istotny fakt dotyczący jakości oprogramowania. Gdyby producenci chcieli wypuścić na rynek produkt przetestowany w 100%, nigdy by on nie opuścił murów firmy. Złożoność dzisiejszych systemów jest zbyt duża. Dlatego oprogramowanie trafia do klienta w stanie „wystarczająco dobrym”, a nie „idealnym”.

* Błędy i luki bezpieczeństwa (podatności) ujawniają się dopiero w trakcie **cyklu życia produktu** u klienta.
* Klient staje się de facto darmowym testerem.
* Dzięki telemetrii (zdalnemu zbieraniu danych z urządzeń), producent otrzymuje informacje o błędach krytycznych (np. zawieszenie systemu, degradacja podzespołów) i może zareagować łatką (patchem), zanim problem stanie się powszechny.

### Wyszukiwanie obrazem

Kolejnym przykładem użycia Big Data są silniki wyszukiwania oparte na analizie obrazu, takie jak Yandex czy Google Images. Algorytmy te potrafią zidentyfikować obiekt na zdjęciu (np. konkretny model buta, budynek, twarz) i przeszukać zaindeksowaną bazę miliardów obrazów w sieci, aby znaleźć podobne. Jest to dowód na to, jak zaawansowana jest kategoryzacja i grupowanie danych w dzisiejszym internecie.

[Wstawić slajd: source 84-103 - Obrazujący algorytmy przeszukiwania zdjęć wg cech, np. DARPA. Pokazuje, jak z chaosu pikseli wyodrębniane są wzorce.]

---

# Ewolucja Systemów Podatkowych i Nadzór Cyfrowy

Technologia Big Data wymusiła i umożliwiła zmiany w prawie, w tym w ordynacji podatkowej. Państwo dąży do uszczelnienia systemu podatkowego poprzez analizę danych w czasie rzeczywistym.

### Jednolity Plik Kontrolny (JPK)

Początkowo wprowadzono JPK – format danych, w którym przedsiębiorcy przesyłają do Ministerstwa Finansów informacje o operacjach gospodarczych.

* Obejmuje on: księgi rachunkowe, wyciągi bankowe, magazyny, ewidencję VAT.
* **Wada pierwotna:** JPK był wysyłany raz na miesiąc (do 25. dnia kolejnego miesiąca). Oznaczało to, że urzędnicy widzieli nieprawidłowości z dużym opóźnieniem, co uniemożliwiało reakcję w czasie rzeczywistym.

[Wstawić slajd: source 104-116 - Slajd z listą struktur JPK (JPK_KR, JPK_WB, JPK_VAT itd.) oraz definicjami przedsiębiorców zobowiązanych do ich stosowania.]

### KSeF (Krajowy System e-Faktur)

W odpowiedzi na opóźnienia JPK, stworzono system działający w czasie rzeczywistym – KSeF.

* W momencie wystawienia faktury i jej „kliknięcia” w systemie księgowym, trafia ona natychmiast do Ministerstwa Finansów.
* Pozwala to na **krzyżową weryfikację** przepływu towarów i usług. Jeśli firma A twierdzi, że sprzedała towar firmie B, system natychmiast widzi, czy firma B potwierdza ten zakup. To drastycznie utrudnia oszustwa vatowskie (np. karuzele VAT).

### E-paragon i profilowanie klienta

Kolejnym krokiem jest pełna cyfryzacja paragonów (e-paragon). Choć oficjalnie jest to wygoda (nie trzeba drukować papieru), dane zawarte w paragonach są bezcenne dla:

1. Banków.
2. Marketów i sieci handlowych.
3. Wielkich firm technologicznych (Big Tech).

[Wstawić slajd: source 135-142 - Slajd dotyczący e-paragonu, opisujący go jako wygodę, ale sugerujący drugie dno związane z danymi.]

### Teoria „Ceny Czekolady” – Dane jako Waluta

Wykładowca przedstawia wizjonerską teorię (sformułowaną ok. 2018 roku), która obecnie staje się rzeczywistością. Jest to koncepcja **różnicowania cen w zamian za dane**.

* **Scenariusz:** Mamy Klienta A i Klienta B. Obaj chcą kupić tę samą czekoladę.
* **Cena bazowa:** 10 zł.
* **Mechanizm:** Klient A zgadza się na profilowanie (używa karty lojalnościowej, aplikacji, udostępnia lokalizację). Klient B chce zachować anonimowość (płaci gotówką, nie ma aplikacji).
* **Efekt:** Klient A kupuje czekoladę za 6 zł (4 zł zniżki). Klient B płaci 10 zł.

**Wniosek:** Te 4 złote różnicy to *de facto* zapłata, jaką Klient A otrzymuje za sprzedaż swoich danych osobowych i behawioralnych.
W przyszłości Ministerstwo Finansów może uznać, że „sprzedaż danych” to praca lub usługa, od której należy odprowadzić podatek. Skoro klient „zarobił” 4 zł zniżki, sprzedając swoją prywatność, czy jest to przychód? Na razie jest to teoria, ale technicznie systemy są na to gotowe.

[Wstawić slajd: source 117-134 - Slajd pokazujący PIT-36 i hipotetyczne wyliczenie „korekty zeznania rocznego” o kwotę uzyskaną ze zniżek za udostępnienie danych.]

---

# Ewolucja Sieci: Od Tekstu do Handlu Użytkownikiem

### Historia Internetu w pigułce

1. **Tekst i Gopher:** Początki internetu to głównie tekst. Protokół Gopher umożliwiał proste przeglądanie i pobieranie plików, zanim powstało WWW.
2. **WWW (World Wide Web):** Pojawienie się stron graficznych, hipertekstu.
3. **Funkcjonalności i Platformy:** Strony zaczęły „pączkować”. To, co kiedyś było prostą funkcją (np. koszyk sklepowy), wyewoluowało w gigantyczne, oddzielne platformy sprzedażowe (np. Allegro, Amazon).

### Aukcja w 200 milisekund (Real-Time Bidding - RTB)

Współczesny internet traktuje użytkownika jak towar. Proces sprzedaży naszej uwagi reklamodawcom odbywa się w ułamku sekundy – zazwyczaj w około **200 milisekund**. Jest to czas potrzebny na załadowanie strony.

**Jak działa ten proces (RTB)?**

1. **Użytkownik wchodzi na stronę:** Przeglądarka wysyła żądanie o treść.
2. **Wystawienie na aukcję:** Strona (Wydawca) wysyła informację do giełdy reklam: „Mam użytkownika o profilu X (wiek, płeć, zainteresowania, lokalizacja)”.
3. **Licytacja:** **Brokerzy danych** i **Reklamodawcy** (korzystając z platform DSP – Demand Side Platform) analizują profil. Jeśli pasuje do ich celu (np. szukamy mężczyzn 30+ z Warszawy zainteresowanych samochodami), składają ofertę cenową (np. 0,005 dolara za wyświetlenie).
4. **Wygrana:** Wygrywa ten, kto da najwięcej. Im lepiej dopasowany profil klienta, tym wyższa cena.
5. **Wyświetlenie:** Reklama zwycięzcy ładuje się na stronie użytkownika.

Całość dzieje się automatycznie, bez wiedzy użytkownika.

[Wstawić slajd: source 176-202 - Schemat ekosystemu reklamowego: Użytkownik -> Przeglądarka -> SSP (Supply Side Platform) -> Giełda -> DSP -> Reklamodawca. Wizualizacja przepływu danych w 200 ms.]

[Wstawić slajd: source 203-234 - Dalsza część schematu RTB, pokazująca wymianę danych i pieniędzy.]

---

# Technologie Śledzące (Tracking)

Aby mechanizm RTB działał, systemy muszą wiedzieć, kim jest użytkownik. Służą do tego różne technologie śledzące.

### Ciasteczka (Cookies)

To małe pliki tekstowe zapisywane na urządzeniu użytkownika przez przeglądarkę.

* **Synchronizacja ciasteczek (Cookie Syncing):** Po wygranej aukcji reklamowej, różne podmioty (Broker, DSP, Reklamodawca) wymieniają się informacjami o użytkowniku, aby w przyszłości rozpoznawać go na innych stronach. Tworzy to spójny profil cyfrowy.
* **Higiena cyfrowa:** Wykładowca zaleca regularne czyszczenie ciasteczek i zamykanie kart w przeglądarce, aby przerywać ciągłość śledzenia. Pozostawienie otwartych kart sprzyja ciągłej wymianie danych w tle.

[Wstawić slajd: source 235-249 - Schemat synchronizacji ciasteczek po wygranej licytacji.]

[Wstawić slajd: source 250-267 - Dokument RFC 6265 definiujący standard ciasteczek HTTP.]

### Ciasteczka DNS (DNS Cookies)

Śledzenie nie ogranicza się do protokołu HTTP (stron www). Istnieje również w warstwie **DNS** (Domain Name System – system tłumaczący nazwy domen, np. google.com, na adresy IP).

* Gdy wpisujemy nazwę strony, łączymy się z serwerem DNS.
* Serwer ten może „oznaczyć” nas unikalnym identyfikatorem (ciasteczkiem DNS).
* Jest to trudniejsze do wykrycia i usunięcia przez zwykłego użytkownika.

[Wstawić slajd: source 268-295 - Dokumentacja RFC 7873 dotycząca DNS Cookies oraz zrzut ekranu z programu Wireshark pokazujący pakiet z ciasteczkiem DNS.]

### Piksel śledzący (Tracking Pixel)

Jest to jedna z najbardziej podstępnych metod śledzenia.

* **Technika:** Na stronie umieszcza się obrazek w formacie GIF o rozmiarze **1x1 piksel**. Jest on niewidoczny dla ludzkiego oka (często przezroczysty).
* **Działanie:** Aby przeglądarka mogła pobrać ten obrazek, musi wysłać żądanie do serwera. W tym żądaniu (GET request) przekazuje:
* Adres IP użytkownika.
* Informację, że odwiedził daną stronę.
* Czas wizyty.
* Informacje o przeglądarce i systemie (User-Agent).


* **Przykład z „Niebezpiecznika”:** Wykładowca pokazał przykład ze znanego serwisu o bezpieczeństwie, który (ironicznie) sam używał takich pikseli (np. powiązanych z Facebookiem), mimo że ostrzegał przed śledzeniem. Piksel ten ważył zaledwie 44 bajty (standard GIF 89a).

[Wstawić slajd: source 296-331 - Analiza kodu strony i właściwości pliku GIF (1x1 pixel), który służy do śledzenia (tzw. pixel Facebooka).]

---

# Wywiad Gospodarczy i Profilowanie w Sektorze Publicznym

### Korporacyjne szpiegostwo przy użyciu Big Data

Pracownicy firm są również prywatnymi użytkownikami internetu. Kiedy pracownik napotyka problem techniczny w pracy, często szuka rozwiązania w Google lub na forach.

* Analizując, czego szukają pracownicy danej firmy (po ich adresach IP lub profilach), konkurencja może odtworzyć, nad czym dana firma pracuje (nowy produkt, fuzja, problemy z konkretną technologią).
* Jest to tania i skuteczna metoda wywiadu gospodarczego – zamiast wysyłać szpiega, wystarczy kupić dane od brokera.

### Paradoks serwisów publicznych

W 2019 roku powstał raport badający śledzenie użytkowników na stronach rządowych i publicznych w Europie.

* Okazało się, że strony finansowane z podatków (np. informujące o HIV, raku, ciąży, uzależnieniach) są naszpikowane trackerami reklamowymi (Google, Facebook, itp.).
* **Zagrożenie:** Użytkownik szukający pomocy w sprawie alkoholizmu czy depresji zostaje sprofilowany przez firmy reklamowe jako „alkoholik” lub „osoba z depresją”. Te dane mogą być potem sprzedane ubezpieczycielom lub bankom (np. odmowa kredytu).
* W Polsce sytuacja wygląda podobnie jak na Zachodzie – finansujemy serwisy, które sprzedają naszą prywatność Big Techom.

[Wstawić slajd: source 332-336 - Lista firm śledzących (trackerów) znalezionych na stronach rządowych.]

[Wstawić slajd: source 337-391 - Przykłady wrażliwych tematów (HIV, ciąża, rak) na stronach publicznych, z których dane są wyciekane do sieci reklamowych.]

---

# Inżynieria Społeczna (Socjotechnika)

**Socjotechnika** to zespół metod mających na celu manipulację ludźmi w celu uzyskania określonych informacji (np. haseł) lub nakłonienia ich do określonego działania (np. przelewu). To „hakowanie człowieka” zamiast komputera.

### Ewolucja kanałów ataku

1. **Listy papierowe:** Dawniej oszuści wysyłali fałszywe wezwania do zapłaty pocztą.
2. **E-mail (Phishing):** Masowe rozsyłanie wiadomości z linkami.
3. **Telefon (Vishing):** Dzwonienie i podszywanie się pod pracownika banku/wnuczka. Presja czasu jest tu kluczowa, by ofiara nie zdążyła pomyśleć.
4. **Wideo (Deepfake):** Przyszłość (i teraźniejszość) to generowanie w czasie rzeczywistym obrazu i głosu bliskiej osoby (np. córki w tarapatach), aby wyłudzić pieniądze.

### Case Study: Lex Superior (Copyright Trolling)

Firma „Lex Superior” (spółka z o.o.) wysyłała pisma z wezwaniem do zapłaty za rzekome udostępnianie filmów pornograficznych w sieci BitTorrent.

* **Nazwa:** „Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR” – nazwa brzmiąca poważnie, dźwiękonaśladowcza, mająca budować autorytet.
* **Mechanizm:** Firma sama mogła udostępniać pliki w sieci BitTorrent (honeypot), zbierać adresy IP pobierających, zgłaszać sprawę na policję, a potem wykorzystywać dane z akt sprawy do masowego wysyłania wezwań do zapłaty (ugody) pod groźbą procesu.
* **Cel:** Wywołanie strachu i wstydu (tematyka pornograficzna), co skłania ludzi do szybkiej zapłaty dla „świętego spokoju”.

[Wstawić slajd: source 392-426 - Skany pism od Lex Superior: wezwanie do zapłaty, pouczenie, groźba kary więzienia.]

### 7 Reguł Wywierania Wpływu (wg Cialdiniego i innych)

Wykładowca wymienia kluczowe reguły psychologiczne wykorzystywane w socjotechnice:

1. **Reguła Wzajemności:** Jeśli ktoś zrobi dla nas coś dobrego (np. darmowa próbka w sklepie), czujemy silną potrzebę odwdzięczenia się (np. kupnem produktu).
2. **Reguła Konsekwencji:** Jeśli zaangażujemy się w działanie (np. powiemy „tak” na małą prośbę), będziemy dążyć do jego kontynuacji, nawet wbrew logice (impuls aktywujący).
3. **Reguła Dowodu Społecznego:** Robimy to, co inni. Ewolucyjnie: na sawannie, gdy stado uciekało przed lwem, ten kto się zastanawiał, ginął. Mamy to w DNA.
4. **Reguła Sympatii:** Chętniej ulegamy osobom, które lubimy (dlatego w reklamach grają znani aktorzy).
5. **Reguła Autorytetu:** Ulegamy osobom z tytułami, w mundurach lub „gadającym głowom” w TV. Obroną jest zadawanie pytań.
6. **Reguła Niedostępności:** To co rzadkie lub dostępne czasowo, wydaje się cenniejsze.
7. **Reguła Wartości/Zysku:** Walczymy o to, co postrzegamy jako zysk.

[Wstawić slajd: source 427-436 - Slajd z wypisanymi regułami socjotechnicznymi.]

---

# Komunikacja Niewerbalna i AI

Komunikacja to nie tylko słowa (werbalna). To także gesty, mimika, ton głosu (niewerbalna).

* Systemy AI potrafią analizować **mikroekspresje** twarzy w czasie rzeczywistym (np. przez kamerkę w laptopie).
* Określają stan emocjonalny: złość, radość, smutek.
* **Przykład:** Systemy Facebooka czy AI w telefonach mogą wykrywać agresję lub depresję w głosie/zachowaniu i reagować (np. proponując kontakt z linią pomocy). Jest to głębokie profilowanie psychologiczne, które może być wykorzystane do manipulacji (np. podsuwania treści, gdy jesteśmy podatni).

[Wstawić slajd: source 449-461 - Obraz z kamery z naniesionymi ramkami AI wykrywającymi twarz i emocje (Face.Front, Angry, Happy, Sad).]

---

# Czynnik Ludzki i Podatności

Podatność (vulnerability) to słaby punkt systemu. Może tkwić w:

1. Technologii (błąd w kodzie).
2. Procedurze (złe prawo, złe regulaminy).
3. **Człowieku (najsłabsze ogniwo).**

### Klasyfikacja zagrożeń

Zagrożenia dzielimy na techniczne (wirusy, robaki, trojany, botnety) oraz te wynikające z błędu ludzkiego lub zaniechania (brak wiedzy, zgubienie hasła, inżynieria społeczna).

[Wstawić slajd: source 462-515 - Tabela/Drzewo klasyfikacji zagrożeń (1.1.1 Wirus, 1.4.3 Inżynieria społeczna itd.).]

### Typy użytkowników (Profile ryzyka)

Działy HR powinny brać pod uwagę nie tylko kompetencje techniczne, ale i cechy charakteru w kontekście bezpieczeństwa. Przykłady „niebezpiecznych” profili pracowników:

* **Maniakalny powielacz/Kompresor:** Kopiuje wszystko na potęgę, wynosi dane na płytach/pendrive'ach „na wszelki wypadek”.
* **Antysystemowy anarchista:** Może sabotować firmę od środka.
* **Wesołek:** Ściąga śmieszne filmiki i memy, często z wirusami.
* **Agent Pokemon:** (Przykład anegdotyczny) Gra Pokémon GO została nazwana „genialnym narzędziem służb”. Werbunek agenta jest tani – wystarczy dać punkty w grze za sfotografowanie rzadkiego Pokemona w tajnym obiekcie. Dzieciak lub nieświadomy pracownik wejdzie z telefonem wszędzie i zrobi dokładną dokumentację fotograficzną wnętrza firmy, którą wyśle na serwery gry.

[Wstawić slajd: source 516-529 - Opisy typów użytkowników: Aktualizator, Antysystemowy anarchista, Cichociemny guerilla, itd.]

---

# Analiza Incydentów (Case Studies)

Wykładowca omawia konkretne wpadki banków i instytucji, aby pokazać, że błędy zdarzają się największym.

### 1. Idea Bank i „Pan Krzysztof”

Pracownik wysłał e-mail do wielu klientów, wstawiając ich adresy w pole „Do” (To) lub „DW” (CC), zamiast „UDW” (BCC).

* **Skutek:** Wszyscy odbiorcy zobaczyli nawzajem swoje adresy e-mail.
* **Wina:** Zarówno pracownika (brak uwagi), jak i informatyków (system pocztowy nie powinien pozwolić na wysłanie tysięcy maili w polu jawnym).

### 2. BZ WBK (obecnie Santander) – Phishing

* Atakujący podszyli się pod bank, wysyłając maile o blokadzie konta.
* Link prowadził do fałszywej strony, która wyłudzała login, hasło, a w kolejnym kroku (co było wtedy nowością w atakach) dane karty kredytowej i kod CVV.

[Wstawić slajd: source 530-545 - Zrzut ekranu fałszywego maila od BZ WBK.]

### 3. BZ WBK – Błąd konfiguracyjny (Marzec 2016)

* Klienci zauważyli, że limit transakcji bez potwierdzenia SMS (do 10 000 zł) zmienił się samoczynnie na „aktywny”.
* **Przyczyna:** Informatyk przy aktualizacji systemu źle zaprojektował bazę danych lub skrypt migracyjny. Zamiast domyślnie ustawić opcję bezpieczną (wymagaj SMS), ustawił opcję wygodną (brak SMS). To klasyczny brak wyobraźni w projektowaniu bezpieczeństwa (security by design).

[Wstawić slajd: source 546-553 - Oświadczenie banku BZ WBK o zmianie sposobu autoryzacji.]

### 4. mBank i Tracker Gemius

* Wewnątrz serwisu transakcyjnego (po zalogowaniu!), w kodzie strony znalazł się skrypt śledzący firmy Gemius.
* **Zagrożenie:** Firma zewnętrzna teoretycznie mogła mieć wgląd w to, co robi użytkownik na koncie, jakie ma saldo, lub powiązać te dane z jego zakupami w innych sklepach (profilowanie po ciasteczkach). W systemach bankowych nie powinny znajdować się żadne zewnętrzne elementy.

[Wstawić slajd: source 554-603 - Zrzut ekranu panelu mBanku i analiza żądania HTTP wysyłanego do serwerów Gemius.]

### 5. KNF (Komisja Nadzoru Finansowego) – Atak „Watering Hole”

* Strona KNF została zainfekowana. Zmodyfikowano plik JavaScript na stronie.
* Pracownicy banków wchodzący na stronę regulatora (KNF), aby pobrać wytyczne, byli nieświadomie przekierowywani przez serwery zagraniczne (np. w Chinach), gdzie następowała infekcja ich komputerów.
* Był to atak celowany w sektor bankowy poprzez zaufaną stronę trzecią.

[Wstawić slajd: source 604-637 - Analiza kodu złośliwego skryptu na stronie KNF i lista zainfekowanych plików.]

---

# Zarządzanie Bezpieczeństwem i Ryzykiem

### Fizyczne aspekty bezpieczeństwa (Emisja ujawniająca)

Sprzęt elektroniczny emituje promieniowanie elektromagnetyczne (emisja ujawniająca). Odpowiedni sprzęt szpiegowski może z odległości „odczytać” obraz z monitora lub klawisze wciskane na klawiaturze, analizując te fale.
Diagram pokazuje wiele punktów ataku: procesor, linie komunikacyjne, operatora, konserwatora.

[Wstawić slajd: source 638-679 - Schemat słabych punktów systemu obiegu informacji: emisja, podsłuch, awarie, czynnik ludzki.]

### Zarządzanie Ryzykiem (Norma PN-ISO/IEC 27001)

Kluczowy diagram dla każdego menedżera bezpieczeństwa.

* **Aktywo (Asset):** To **Informacja** oraz jej **Wartość**. To jest to, co chronimy.
* **Zagrożenie (Threat):** Wykorzystuje **Podatność (Vulnerability)**.
* **Ryzyko:** Wynika z iloczynu prawdopodobieństwa zagrożenia i skutków dla aktywa.
* **Działanie (Zabezpieczenie):** Redukuje ryzyko poprzez zmniejszenie podatności lub skutków.

Zespół bezpieczeństwa musi pamiętać, że wartość informacji dla firmy może być inna (niższa) niż jej wartość na czarnym rynku. Jeśli haker zarobi na danych więcej niż firma straci, atak jest bardzo prawdopodobny.

[Wstawić slajd: source 680-699 - Diagram relacji: Zagrożenie -> Podatność -> Ryzyko -> Informacja -> Wartość.]

### Warstwowość zabezpieczeń (Model ISO/OSI)

Nie wolno polegać tylko na jednym zabezpieczeniu (np. antywirusie). Bezpieczeństwo musi być realizowane na wielu warstwach modelu ISO/OSI:

* Od warstwy fizycznej (zamknięte drzwi, kable).
* Przez warstwę sieciową (firewall, szyfrowanie).
* Aż po warstwę aplikacji (uwierzytelnianie, kontrola dostępu).

[Wstawić slajd: source 700-702 - Tabela rozmieszczenia usług bezpieczeństwa w warstwach modelu ISO/OSI.]

---

# Zakończenie: Tożsamość Cyfrowa

Na koniec wykładowca poruszył problem kradzieży tożsamości cyfrowej (smartfona).

* Telefon to dziś klucz do wszystkiego (bank, mail, 2FA).
* **Procedura po kradzieży:** Większość osób nie wie, jak zablokować telefon bez fizycznego dostępu do niego.
* Próba zablokowania przez konto Google/Apple na komputerze często wymaga... potwierdzenia SMS-em na skradziony telefon (błędne koło).
* Warto mieć alternatywne metody autoryzacji lub „plan awaryjny” (np. zapasowe kody jednorazowe wydrukowane i schowane w domu).

Wykład podsumowuje myśl, że technologia ewoluuje szybciej niż nasza świadomość zagrożeń, a największą podatnością zawsze pozostaje człowiek i jego brak wyobraźni.