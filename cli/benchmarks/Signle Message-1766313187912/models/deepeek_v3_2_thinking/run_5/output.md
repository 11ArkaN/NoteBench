# Deepeek V3.2 Thinking - Run 5

Token count: 12636
Word count: 4394
Character count: 34680

---

# **Bardzo szczegółowa notatka z wykładu – BIG DATA, Bezpieczeństwo, Socjotechnika, Czynnik ludzki**

*Notatka stworzona na podstawie pełnej transkrypcji wykładu oraz slajdów (oznaczonych jako "Plik: 0 (3).pdf"). Ma na celu dokładne odtworzenie treści wykładu w sposób przystępny dla osoby bez wcześniejszej wiedzy. Zawiera rozbudowane wyjaśnienia pojęć, kontekst, przykłady oraz odniesienia do slajdów. Treść jest ułożona zgodnie z kolejnością pojawiania się tematów na wykładzie.*

---

## **Wstęp – BIG DATA i wykorzystanie danych**

Wykład rozpoczął się od omówienia koncepcji **BIG DATA**, czyli przetwarzania bardzo dużych zbiorów danych. Kluczowa idea: współczesny świat generuje ogromne ilości informacji, a umiejętne ich analizowanie daje przewagę konkurencyjną, pozwala optymalizować procesy i lepiej rozumieć zachowania użytkowników.

**Slajd 1: BIG DATA - przetwarzanie danych / Support Network na Twitterze**
Wstawić slajd o tytule: "BIG DATA - przetwarzanie danych" z rysunkiem sieci społecznościowej Twitter skupionej wokół konta @DellCares.

Wykładowca pokazał konkretny przykład analizy danych z mediów społecznościowych. Badano sieć 388 użytkowników Twittera, którzy używali hashtagów #delllistens lub #dellcares w konkretnym tygodniu. Analiza sieciowa (graph) pozwoliła zidentyfikować strukturę społeczności:
*   **Hub (Ośrodek):** Główne konto @DellCares, pełniące funkcję centrum wsparcia.
*   **Spokes (Szprychy):** Pojedynczy użytkownicy, którzy otrzymują odpowiedzi od huba, ale nie wchodzą w interakcje między sobą. Tworzą tzw. **Support Network** (Sieć Wsparcia).
*   **Małe, gęste grupy:** Kilku użytkowników, którzy nie tylko kontaktują się z hubem, ale też aktywnie rozmawiają między sobą na temat wsparcia Della.
*   **Izolaci (Isolates):** Użytkownicy, którzy użyli hashtagu, ale nie nawiązali żadnej interakcji ani z hubem, ani z innymi użytkownikami.

**Wnioski:** Taka analiza pozwala firmie zrozumieć, jak działa komunikacja wokół jej marki. Można zidentyfikować najbardziej zaangażowanych klientów, problemy, które wywołują burzliwe dyskusje, oraz osoby, które pozostają niezadowolone i nie otrzymują pomocy (izolaci). To przykład, jak **BIG DATA** służy do **monitorowania reputacji marki i optymalizacji obsługi klienta**.

**Slajd 2: Broadcast Network Twitter Community Structure**
Wstawić slajd o tytule: "Broadcast Network Twitter Community Structure" z rysunkiem sieci wokół hashtagu #MillNetrade.

Kolejny przykład dotyczył struktury **Broadcast Network** (Sieć Nadawcza). Analizowano 1196 użytkowników Twittera dyskutujących o #MillNetrade (kampanii przeciwko kłusownictwu słoni).
*   **Hub (Nadawca):** Główny podmiot (np. organizacja WWF lub wpływowy aktywista) rozpowszechniający treści.
*   **Spokes (Publiczność):** Odbiorcy, którzy głównie retweetują (udostępniają) materiały huba, ale nie wchodzą w interakcje między sobą. Stanowią pasywną publikę.
*   **Gęste podgrupy:** Mniejsze społeczności, które aktywnie dyskutują między sobą na tematy poruszane przez nadawcę.
*   **Izolaci:** Osoby, które zobaczyły wiadomość (ma ona zasięg), ale nie angażują się regularnie.

**Wnioski:** Ten model jest typowy dla kampanii marketingowych, aktywizmu czy relacji medialnych. Pozwala ocenić zasięg komunikatów, zaangażowanie odbiorców i identyfikować mikro-społeczności, które mogą być kluczowe dla viralowego rozprzestrzeniania się treści.

**Kluczowy wniosek z obu slajdów:** Dane z mediów społecznościowych to nie tylko liczby (lajki, retweety), ale przede wszystkim **sieci powiązań**. Analiza tych sieci (Social Network Analysis) daje głębszy wgląd w dynamikę społeczności, wpływ poszczególnych jednostek i przepływ informacji.

---

## **BIG DATA w praktyce – od optymalizacji do inwigilacji**

Wykładowca przeszedł do szerszych zastosowań dużych zbiorów danych.

**1. Optymalizacja serwisów i produktów:** BIG DATA służy do mierzenia, jak szybko użytkownik uzyskuje informacje w serwisie (responsywność). Dane o opóźnieniach, błędach ładowania czy ścieżkach kliknięć pozwalają stale ulepszać interfejs i doświadczenie użytkownika (UX).

**2. Sprzężenie zwrotne i profilowanie produktu:** To jedna z najciekawszych aplikacji. Firmy mogą testować koncepcje produktów, które **jeszcze nie istnieją**. Przykład: Firma tworzy atrakcyjną reklamę koncepcyjnego gadżetu, puszcza ją w mediach społecznościowych i wyszukiwarkach, a następnie analizuje **feedback** (reakcje, komentarze, zaangażowanie, zapytania). Na tej podstawie można oszacować potencjalny popyt, zdecydować o skali produkcji, a nawet wycenić produkt dla różnych regionów geograficznych. To tanie i szybkie badanie rynku w skali mikro i makro.

**3. Nadzór nad cyklem życia oprogramowania (software):** Żadne oprogramowanie nie jest wolne od błędów w momencie premiery. Testy wewnętrzne są ograniczone. Dlatego oprogramowanie trafia do klientów, a ci, używając go w rzeczywistych warunkach, napotykają błędy. **Feedback** od użytkowników (raporty błędów, logi, opinie) to bezcenne źródło danych dla developerów. Pozwala im szybko reagować na krytyczne usterki (np. powodujące zawieszanie się systemu czy degradację sprzętu) i wydawać łaty (patche). Wykładowca podkreślił: "Gdyby oprogramowanie miało być w 100% przetestowane, to nigdy by nie opuściło serwisu". BIG DATA z feedbacku napędza ciągłe ulepszanie produktów.

**4. Wyszukiwanie za pomocą obrazu:** To technologia, która z detektywistycznej ciekawostki stała się powszechna. Algorytmy potrafią analizować obraz (np. przesłane zdjęcie buta, rośliny, budynku) i wyszukiwać w internecie podobne obrazy lub informacje na jego temat. Wykładowca wspomniał o Yandexie, ale dziś robi to również Google Lens czy Bing Visual Search. To możliwe dzięki **indeksowaniu i tagowaniu** miliardów obrazów w sieci przez algorytmy rozpoznawania obiektów. Zastosowania: zakupy, identyfikacja gatunków, weryfikacja faktów (sprawdzanie, czy zdjęcie jest autentyczne).

**Slajd 3: BIG DATA - DARPA - algorytm przeszukiwania zdjęć wg. cech**
Wstawić slajd o tytule: "BIG DATA - DARPA - algorytm przeszukiwania zdjęć wg. cech". Slajd ten prawdopodobnie nawiązywał do zaawansowanych projektów agencji DARPA, która rozwijała algorytmy analizy obrazu dla celów wojskowych i wywiadowczych. To pokazuje, że technologie cywilne często mają korzenie w sektorze obronnym.

---

## **BIG DATA a finanse i administracja: Jednolity Plik Kontrolny (JPK) i KSeF**

Wykładowca przeszedł do praktycznego, polskiego przykładu rewolucji BIG DATA w administracji podatkowej.

**Slajd 4: Jednolity Plik Kontrolny**
Wstawić slajd o tytule: "Jednolity Plik Kontrolny" z listą podmiotów zobowiązanych i typów plików (JPK_KR, JPK_WB, JPK_VAT itd.).

**Tło:** Lawinowy wzrost ilości danych transakcyjnych wymusił na państwach zmiany w systemach fiskalnych. Polska odpowiedź to **Jednolity Plik Kontrolny (JPK)**. To ustandaryzowany, elektroniczny zestaw danych, który przedsiębiorcy (od mikro po duże) muszą przekazywać do Ministerstwa Finansów.
*   **Co zawiera JPK?** Różne moduły, np. dane z ksiąg rachunkowych (JPK_KR), wyciągów bankowych (JPK_WB), ewidencji VAT (JPK_VAT), magazynów (JPK_MAG) czy faktur (JPK_FA). To kompletny, cyfrowy obraz działalności firmy.
*   **Pierwotny mankament:** JPK był wysyłany okresowo (np. miesięcznie). Ministerstwo Finansów otrzymywało dane z opóźnieniem, co utrudniało szybką weryfikację i reakcję na nieprawidłowości.

**Ewolucja: Krajowy System e-Faktur (KSeF)**
Wykładowca zaznaczył, że slajd pochodzi sprzed lat i sytuacja jest już bardziej zaawansowana. Obecnie wdrażany jest **Krajowy System e-Faktur (KSeF)**. To system **czasu rzeczywistego**. W momencie, gdy sprzedawca wystawi fakturę i klient ją "kliknie" (zaakceptuje), faktura natychmiast trafia do centralnego systemu Ministerstwa Finansów.
*   **Skutki:** Ministerstwo ma natychmiastowy wgląd w przepływy towarów i pieniędzy między firmami. Może automatycznie zestawiać i weryfikować dane, wykrywając niespójności, które mogą wskazywać na wyłudzenia VAT (tzw. karuzele podatkowe) czy unikanie opodatkowania. To ma na celu **uszczelnienie systemu podatkowego**.

**Slajd 5: BIG DATA - możliwości - jutro może zaskoczyć?**
Wstawić slajd o tytule: "BIG DATA - możliwości - jutro może zaskoczyć?" z rysunkiem dwóch klientów (A i B) kupujących czekoladę za 6 zł i 10 zł oraz korektą PIT.

Wykładowca, już kilka lat temu, przewidywał dalsze konsekwencje tej digitalizacji. Zaprezentował hipotetyczny, ale bardzo prawdopodobny scenariusz:
1.  **Personalizacja cen:** Systemy BIG DATA analizują każdy zakup. Klient A, jako stały, lojalny klient, dostaje czekoladę za 6 zł. Klient B, nowy lub mniej "wartościowy" dla systemu, płaci 10 zł. Taka **dynamiczna wycena** jest już stosowana w lotnictwie czy hotelarstwie, a dzięki szczegółowym danym z paragonów może trafić do każdego sklepu.
2.  **Paradoks podatkowy:** Klient A kupił taniej o 4 zł. Skąd ta różnica? System może uznać, że klient A "zapracował" na zniżkę, np. udostępniając swoje dane (przeglądając spersonalizowane reklamy) lub wykonując mikrozadania (ankiety, recenzje). To rodzi pytanie: **Czy zysk z takiej "pracy" (4 zł) to przychód podlegający opodatkowaniu?** Wykładowca spekuluje, że w przyszłości Ministerstwo Finansów, mając dostęp do tak drobiazgowych danych, może zakwestionować takie transakcje i uznać, że klient A ma **dodatkowy przychód** do zgłoszenia w zeznaniu rocznym (PIT). Na slajdzie widać formularz PIT z korektą o 4 zł. To pokazuje, jak BIG DATA może zmienić samo pojmowanie dochodu i opodatkowania.

**E-paragon – wygoda czy źródło danych?**
Wykładowca wspomniał o **e-paragonie** jako kolejnym kroku w cyfryzacji. Klient może wybrać, czy chce paragon papierowy, czy elektroniczny (wysłany na maila/sms).
*   **Zalety:** Wygoda (nie gubimy paragonu), ekologia (mniej papieru), szybkość.
*   **Ciemna strona:** E-paragon to kolejne, **bardzo precyzyjne** źródło danych o nawykach zakupowych konsumenta. Te dane są niezwykle cenne dla sieci handlowych, banków, firm marketingowych i... samego Ministerstwa Finansów. Wykładowca zasugerował, że dane te mogą być potencjalnie sprzedawane dużym korporacjom technologicznym (Big Tech). "Klient pewnie, jak to klient, w 99% nie będzie świadomy" – podsumował, apelując do przyszłych inżynierów, by śledzili te zmiany.

---

## **BIG DATA w reklamie: Real-Time Bidding (RTB) i śledzenie użytkownika**

Ta część wykładu dotyczyła mechanizmów, które każdy z nas napotyka codziennie w internecie.

**Slajd 10: LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)**
Wstawić slajd o tytule: "LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)" z diagramem SSP-Giełda-DSP-DMP.

**Kluczowe stwierdzenie wykładowcy:** "Każdy klient, każdy z nas wchodząc na stronę, jest towarem". Proces sprzedaży naszej uwagi trwa około **200 milisekund** i nazywa się **Real-Time Bidding (RTB)** – licytacja w czasie rzeczywistym.

**Jak to działa?**
1.  **Użytkownik** wchodzi na stronę internetową (np. portal informacyjny).
2.  **Strona (za pośrednictwem SSP - Supply Side Platform)** wysyła na **giełdę reklamową** zapytanie: "Mam użytkownika, który właśnie wszedł na stronę z działem sportowym. Kto chce mu pokazać reklamę?".
3.  **Zapytanie zawiera profil użytkownika:** Identyfikator (np. z ciasteczka), szacunkową płeć, wiek, lokalizację (z IP), zainteresowania (z historii przeglądania), a nawet informację, z jakiej strony przyszedł (tzw. referrer).
4.  **Reklamodawcy (za pośrednictwem DSP - Demand Side Platform)** otrzymują ten profil. Ich systemy w ciągu milisekund decydują: "Czy ten użytkownik jest moim targetem? Jeśli tak, ile jestem w stanie zapłacić za pokazanie mu mojej reklamy?".
5.  **Licytacja:** Kilku reklamodawców licytuje się. Wygrywa ten, który zaoferuje najwięcej.
6.  **Efekt:** W ciągu ułamka sekundy od wejścia na stronę użytkownik widzy wyświetloną reklamę, która jest idealnie (lub prawie idealnie) dopasowana do jego profilu.

**Gdzie biorą się dane do profilowania? Z Brokerów Danych.**
**Slajd 8: USTALANIE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)**
Wstawić slajd o tytule: "USTALANIE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)" z diagramem Reklamodawca-Agencja-Broker Danych.
Reklamodawca ma bazę swoich najlepszych klientów (CRM). Przekazuje ich anonimowe profile **brokerowi danych (Data Broker)**. Broker szuka w internecie użytkowników o **podobnych cechach** – tzw. **look-alike audience**. Do tego broker ma ogromne zbiory danych zebrane z tysięcy stron, aplikacji, z historii zakupów, rejestracji. To on tworzy szczegółowy profil każdego użytkownika internetu i sprzedaje dostęp do tego profilu w procesie RTB.

**Slajd 12: SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)**
Wstawić slajd o tytule: "SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)" z diagramem przeglądarki, DMP i DSP.
Aby system RTB działał sprawnie, różne platformy (DSP, DMP) muszą rozpoznawać tego samego użytkownika. Robią to poprzez **synchronizację ciasteczek (cookie syncing)**. Po licytacji, zwycięska platforma DSP otrzymuje identyfikator użytkownika użyty na giełdzie. Dzięki przekierowaniom i wymianie danych między serwerami, DSP może "zsynchronizować" ten identyfikator ze swoim własnym ciasteczkiem w przeglądarce użytkownika. Od tej pory będzie go rozpoznawać na innych stronach. To pozwala na **retargeting** (pokazywanie reklamy produktu, który oglądaliśmy) i śledzenie między witrynami. Wykładowca radził: "Naprawdę warto zadbać o to, żeby po zamknięciu kart odpowiednio wyczyścić [ciasteczka]".

**Ciasteczka (Cookies) – technologiczna podstawa śledzenia**
**Slajd 13: RFC 6265 - HTTP State Management Mechanism (Cookie standard)**
Wstawić slajd o tytule fragmentu specyfikacji RFC 6265.
Ciasteczka to małe pliki tekstowe zapisywane przez przeglądarkę na żądanie serwera (nagłówek `Set-Cookie`). Przechowują informacje jak identyfikator sesji, preferencje. Później przeglądarka automatycznie odsyła je do serwera (nagłówek `Cookie`), co pozwala serwerowi "rozpoznać" użytkownika. To podstawa logowania, koszyków zakupowych, ale też **śledzenia**. RFC 6265 to oficjalny standard IETF definiujący działanie ciasteczek HTTP.

**Slajd 14: RFC 7873 - Domain Name System (DNS) Cookies**
Wstawić slajd o tytule fragmentu specyfikacji RFC 7873.
Ciasteczka to nie tylko HTTP! Istnieją też **DNS Cookies**. Kiedy wpisujemy nazwę domeny (np. `google.com`), nasz komputer pyta serwer DNS o odpowiadający jej adres IP. RFC 7873 opisuje mechanizm, w którym serwer DNS może dołączyć do odpowiedzi specjalne "ciasteczko". Ma ono na celu **zabezpieczenie** przed atakami typu spoofing czy amplification, a nie śledzenie użytkownika (ciasteczko jest zwracane tylko do IP, z którego przyszło zapytanie). To pokazuje, że koncepcja "ciasteczek" jako znaczników stanu jest szersza niż tylko WWW.

**Zaawansowane metody śledzenia: Web Beacons (1x1 piksel)**
**Slajd 16: Fragment kodu i informacje o pliku GIF 1x1 pixel**
Wstawić slajd o tytule zawierający analizę żądania HTTP i informację o pliku GIF o rozmiarze 1x1 piksela.
Ciasteczka mogą być blokowane lub usuwane. Dlatego stosuje się inne, trudniejsze do wykrycia metody. Najpopularniejsza to **web beacon (znacznik sieciowy)**, często w formie przezroczystego obrazka GIF o rozmiarze **1 piksel x 1 piksel**.
*   **Jak działa?** Na stronie ukryty jest kod ładujący ten malutki obrazek z ZEWNĘTRZNEGO serwera (np. firmy śledzącej). Podczas ładowania obrazka, przeglądarka wysyła do tego serwera standardowe żądanie HTTP, które **ujawnia adres IP użytkownika, stronę, na której jesteśmy, informacje z ciasteczek itp.**.
*   **Przykład z Niebezpiecznika:** Wykładowca przeanalizował stronę "niebezpiecznik.pl" – serwisu, który ostrzega przed cyberzagrożeniami – i znalazł na niej taki właśnie 1x1 pikselowy GIF, ładowany z zewnętrznego serwera. To pokazuje hipokryzję i powszechność praktyk śledzenia.
*   **Moc takiego śledzenia:** Jeden piksel to 44 bajty, które mogą kodować unikalny identyfikator. Dwa piksele dają już ogromną przestrzeń identyfikatorów. Można je umieszczać w różnych miejscach strony, by śledzić, które jej sekcje użytkownik odwiedza i jak długo na nich przebywa. To daje niezwykle szczegółowy obraz zachowania.

**Globalna skala śledzenia: Raport o trackerach na stronach rządowych**
**Slajd 17: Sites – serwisy w sieci / Tracking domain & company**
Wstawić slajd o tytule: "Sites – serwisy w sieci" zawierający długą listę domen śledzących (tracking domains) i odpowiadających im firm (np. google.com, facebook.com, doubleclick.net).
Wykładowca przytoczył raport z 2019 roku (prawdopodobnie inicjowany przez Francję), który badał, jakie firmy śledzą użytkowników na oficjalnych, **publicznych stronach rządowych i służby zdrowia** w różnych krajach UE.
*   **Szokujące odkrycie:** Na stronach, gdzie obywatele szukają wrażliwych informacji o HIV, ciąży, problemach psychicznych, alkoholizmie, raku, były umieszczane trackery firm komercyjnych (Google, Facebook, Adobe, Criteo itd.).
*   **Problem:** Nasze pieniądze podatkowe finansują serwisy, które potajemnie profilują nasze najintymniejsze problemy zdrowotne i sprzedają te dane (lub zdolność targetowania) reklamodawcom. Wykładowca nazwał nas "złożem złota XXI wieku", które Big Tech chce taniej wyeksploatować.
*   **Polski wątek:** W raporcie znalazły się tylko dwa polskie serwisy, co – zdaniem wykładowcy – jest nieprawdą. Prawdopodobnie autorzy raportu nie przejrzeli wystarczająco polskiego internetu.

**Wnioski z części o reklamie i śledzeniu:**
*   Ekosystem reklamy internetowej to skomplikowany, zautomatyzowany łańcuch wartości, w którym **produktem jest uwaga użytkownika**.
*   **Brokerzy danych** tworzą nasze cyfrowe sobowtóry (profile) bez naszej świadomej zgody.
*   Techniki śledzenia (ciasteczka, web beacons, sygnalizacja) są zaawansowane i wszechobecne, nawet na stronach, które powinny gwarantować poufność.
*   Jako użytkownicy mamy ograniczone możliwości obrony (czyszczenie ciasteczek, adblocki, VPN), ale często płacimy za to gorszą funkcjonalnością stron.

---

## **Socjotechnika (Inżynieria Społeczna) – najsłabsze ogniwo to człowiek**

Wykładowca przeszedł do tematu, który łączy BIG DATA z bezpieczeństwem: wykorzystanie wiedzy o ludzkiej psychologii do manipulacji.

**Slajd 19: SOCJOTECHNIKA - zagadnienia podstawowe / Wezwanie do zapłaty od "Lex Superior"**
Wstawić slajd o tytule: "SOCJOTECHNIKA - zagadnienia podstawowe" z kopią pisma "Lex Superior" przypominającego o rzekomym naruszeniu praw autorskich w sieci BitTorrent.

**Czym jest socjotechnika?** To zbiór technik manipulacji, które wykorzystują **podatności psychologiczne** człowieka, aby nakłonić go do ujawnienia informacji, wykonania określonej czynności (np. kliknięcia w link) lub przekazania pieniędzy. Atakujący udają osobę lub instytucję, która wzbudza zaufanie, autorytet lub poczucie pilności.

**Przykład "Lex Superior":**
*   **Wezwanie do zapłaty:** Firma (a właściwie spółka z o.o.) "Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR" wysyła listy (wcześniej papierowe, teraz e-mailowe) do osób, które rzekomo udostępniały chroniony utwór w sieci P2P (BitTorrent).
*   **Elementy socjotechniczne w piśmie:**
    1.  **Autorytet:** Nazwa "Kancelaria Prawna", sformalizowany język, sygnatura, dane rejestrowe KRS, NIP, REGON. To ma budować wrażenie legalności i powagi.
    2.  **Presja czasu:** "Wzywamy do zapłaty w terminie **7 dni**". Ma to uniemożliwić ofierze spokojne zastanowienie się i weryfikację.
    3.  **Specyfika techniczna:** Wskazanie na sieć BitTorrent, która faktycznie działa dwukierunkowo (pobierający jednocześnie udostępnia). To element "zastraszenia" techniczną wiedzą.
    4.  **Błędna logika:** Wykładowca wyjaśnił, że samo pobieranie nie jest karalne, ale udostępnianie – tak. Firma celowo udostępniła utwór, a następnie zgłosiła sprawę na policję. Policja, prowadząc postępowanie, zbiera dane osób, które łączyły się z torrentem (adresy IP). Te dane są następnie wykorzystywane przez "kancelarię" do wysyłania masowych wezwań. To nie jest działanie w dobrej wierze, tylko **przemysł pogrożeniowy**.
*   **Wykładowca sprawdził:** Sygnatura sprawy (PK/15/17933) była prawdziwa i rzeczywiście prowadzona przez Komendę Miejską Policji w Olsztynie. To pokazuje, jak socjotechnicy wykorzystują **prawdziwe elementy** (numery spraw, działania policji), by uwiarygodnić fałszywą narrację ("zapłać nam, a sprawa zniknie").

**Slajd 21: Fundamentalne reguły socjotechniczne**
Wstawić slajd o tytule: "Fundamentalne reguły socjotechniczkie" z listą 7 reguł (wzajemności, konsekwencji, dowodu społecznego, sympatii, autorytetu, niedostępności, wartości).

Wykładowca omówił klasyczne reguły wpływu społecznego, spopularyzowane przez Roberta Cialdiniego, które są podstawą manipulacji:
1.  **Reguła wzajemności:** Czujemy potrzebę odwzajemnienia przysługi. Przykład: Darmowa próbka w markecie – biorąc ją, czujemy lekkie zobowiązanie wobec sprzedawcy. Atakujący może zacząć od małej, niegroźnej prośby, by później postawić dużą.
2.  **Reguła konsekwencji (spójności):** Lubimy być postrzegani jako konsekwentni. Jeśli publicznie zadeklarujemy coś (nawet pod wpływem presji), będziemy dążyć do działania zgodnego z tą deklaracją. Atakujący może nakłonić do małego przyzwolenia, które jest wstępem do większego.
3.  **Reguła dowodu społecznego:** W sytuacjach niepewności patrzymy, jak zachowują się inni. "Wszyscy tak robią", "10 000 osób już polubiło". Atakujący tworzy fałszywe poczucie popularności lub pilności ("ostatnie sztuki!", "ostatnie godziny promocji!").
4.  **Reguła sympatii:** Chętniej ulegamy ludziom, których lubimy. Atakujący buduje sympatię poprzez podobieństwo (pochodzenie, hobby), komplementy, atrakcyjny wygląd.
5.  **Reguła autorytetu:** Ulegamy osobom postrzeganym jako eksperci lub posiadającym władzę (mundur, tytuł naukowy, garnitur). Wykładowca radził, by ją przełamywać przez **zadawanie pytań** – to weryfikuje rzeczywistą wiedzę autorytetu.
6.  **Reguła niedostępności:** To, co rzadkie, trudno dostępne lub ograniczone czasowo, wydaje nam się bardziej wartościowe. "Oferta ważna tylko dziś", "tylko dla wybranych".
7.  **Reguła wartości (maksymalizacji zysku):** Dążymy do uzyskania jak największej korzyści za jak najmniejszą cenę/wysiłek. Atakujący tworzy iluzję nieprawdopodobnie korzystnej okazji ("wygrałeś iPhone'a, odbierz go za przesyłkę 50 zł").

**Pokaz uliczny – jak łatwo wydobyć dane**
Wykładowca odtworzył fragment filmu, gdzie dziennikarz na ulicy prosił ludzi o podanie PESEL-u. Gdy pytał wprost, odmawiali. Ale gdy zmienił taktykę: "Czy byłaby Pani w stanie tak na szybko podać swój PESEL **z pamięci**?" – wiele osób bezwiednie zaczynało go wymawiać. **Połączenie reguły autorytetu (dziennikarz), wytrącenia z równowagi ("na szybko") i efektu rywalizacji (sprawdzenie pamięci)** powodowało, że ludzie wyłączali czujność. Wykładowca podkreślił: "nasza percepcja, zwłaszcza kiedy jesteśmy wytrąceni ze stanu równowagi, przestaje funkcjonować".

**Slajd 22: Komunikacja interpersonalna**
Wstawić slajd o tytule: "Komunikacja interpersonalna" z podziałem na komunikację werbalną i niewerbalną.

Socjotechnika wykorzystuje nie tylko słowa, ale też **komunikację niewerbalną**. Atakujący szkolą się z mowy ciała, by budować większe zaufanie. Co gorsza, systemy AI zaczynają interpretować naszą niewerbalną komunikację z nagrań wideo czy nawet przez kamerki internetowe. Mogą analizować **mikroekspresje twarzy**, ton głosu, gesty, by określić nasz stan emocjonalny (strach, złość, znudzenie, zaufanie). To może być użyte w przyszłości do personalizowania ataków socjotechnicznych w czasie rzeczywistym lub do profilowania pracowników. Wykładowca przytoczył anegdotę o asystencie AI w telefonie, który po agresywnej rozmowie użytkownika połączył go z amerykańską linią wsparcia dla osób agresywnych – AI wywnioskowało stan emocjonalny.

**Podsumowanie socjotechniki:**
*   To najskuteczniejsza metka ataku, ponieważ **obejścia technicznych zabezpieczeń**.
*   Opiera się na **odwiecznych mechanizmach psychologicznych**, które są w nas głęboko zakorzenione.
*   Rozwój AI i analizy danych (BIG DATA o naszym zachowaniu) sprawi, że ataki socjotechniczne staną się jeszcze bardziej **spersonalizowane i nie do odróżnienia od prawdziwej komunikacji**.

---

## **Podatności i Czynnik Ludzki w bezpieczeństwie**

Wykładowca połączył temat BIG DATA, socjotechniki i bezpieczeństwa IT, wskazując, że najsłabszym ogniwem jest często człowiek.

**Slajd 24: PODATNOŚCI**
Wstawić slajd o tytule: "PODATNOŚCI" z obszerną listą zagrożeń pogrupowanych kategoriami (złośliwe oprogramowanie, ataki na konta, treści, szpiegostwo, ataki na systemy, błędy ludzkie, awarie).

**Kluczowa definicja:** **Podatność** (vulnerability) to słaby punkt w systemie, który może zostać wykorzystany do naruszenia bezpieczeństwa. Wykładowca podkreślił, że podatności **nie są domeną tylko technologii**. Występują na trzech poziomach:
1.  **Technologia:** Błędy w oprogramowaniu, słabe konfiguracje sieci, niezałatane systemy.
2.  **Procedury:** Niewłaściwe przepisy, brak jasnych polityk bezpieczeństwa w firmie.
3.  **Człowiek (Użytkownik):** Brak wiedzy, nieuwaga, naiwność, złośliwe działania.

**Slajd 25: Piractwo - zarządzanie czynnikiem ludzkim (charakterystyki "piratów")**
Wstawić slajd o tytule: "Piractwo - zarządzanie czynnikiem ludzkim" z żartobliwymi charakterystykami osób łamiących prawo autorskie (Aktualizator, Antysystemowy anarchista, Kompresor, Pedant itd.).

Ten slajd w humorystyczny sposób pokazuje **różnorodność czynnika ludzkiego**. W kontekście bezpieczeństwa firmy, różni pracownicy mają różne skłonności, hobby i przyzwyczajenia, które mogą stanowić ryzyko. Np. "Cichociemny guerilla" ukrywa nielegalne pliki w tajnych folderach – taka osoba w firmie może równie dobrze ukrywać wykradzione dane. "Pedant" dokładnie kataloguje – co może ułatwić zorganizowaną kradzież danych. Zarządzanie bezpieczeństwem musi brać pod uwagę te ludzkie cechy.

**Praktyczne przykłady błędów ludzkich (Incydenty):**

**Slajd 26 & 27: Ostrzeżenia z niebezpiecznik.pl – atak phishingowy na BZ WBK**
Wstawić slajdy 26 i 27, które pokazują fałszywego maila phishingowego i oficjalne wyjaśnienia banku.
*   **Atak Phishing (Slajd 26):** Klienci banku BZ WBK dostawali fałszywe maile podszywające się pod bank. Mail informował o "zablokowaniu konta" i zawierał link do "odblokowania", który prowadził do **fałszywej strony banku** (hxxp://centrum24.pw/...). Celem było wyłudzenie loginów, haseł, a później danych karty.
*   **Analiza ataku:** Wykładowca pokazał, jak rozpoznać phish: podejrzany adres nadawcy, dziwny link (centrum24.pw zamiast oficialnej domeny banku), presja czasowa ("konto zablokowane!").
*   **Tło techniczne (Slajd 27):** Okazało się, że BZ WBK kilka miesięcy wcześniej wprowadził zmianę w systemie: dla transakcji Przelewem24 do 10 000 zł **nie wymagano już potwierdzenia SMS-em/tokenem**. Zmiana została źle skomunikowana, wielu klientów nie było jej świadomych. Atakujący prawdopodobnie o tym wiedzieli – wyłudzone dane logowania dawały im dostęp do konta, z którego mogli wyprowadzić do 10 000 zł **bez żadnego dodatkowego zabezpieczenia**. To pokazuje, jak **zmiana procedur (podatność proceduralna) i brak świadomości użytkowników (podatność ludzka)** spotęgowały skutki ataku technicznego (phishingu).

**Slajd 29: Incydent z mBankiem i trackerm Gemius**
Wstawić slajd o tytule zawierający fragment kodu HTTP z żądaniem do gemius.pl.
W mBanku doszło do błędu programistycznego: w zabezpieczonej części serwisu internetowego (po zalogowaniu) umieszczono kod śledzący firmy zewnętrznej (Gemius). Normalnie trackery są na stronie logowania, ale **nigdy po zalogowaniu**, gdzie są widoczne wrażliwe dane użytkownika.
*   **Skutek:** Tracker Gemius mógł powiązać odwiedziny w sklepie internetowym (który też używał Gemiusa) z **profilem bankowym konkretnej osoby**. Teoretycznie sklep mógłby dowiedzieć się, jakie saldo ma klient. Wykładowca zasugerował, że podobne mechanizmy były używane do **dyskryminacji cenowej** – pokazywania wyższych cen osobom, które według profilu są bogatsze.

**Slajd 30: Zarażone pliki z oficjalnej strony KNF**
Wstawić slajd o tytule: "Plik, konsekwencje, wrzaski" pokazujący zainfekowany kod JavaScript z serwisu knf.gov.pl.
Oficjalna strona Komisji Nadzoru Finansowego (KNF) została zhakowana. Pliki JavaScript (.js) oferowane do pobrania dla bankowców były **zainfekowane złośliwym kodem**. Kod ten przekierowywał pobieranie przez serwery w Chinach, gdzie plik był infekowany trojanem. Pracownik banku, pobierając oficjalny dokument z zaufanej strony rządowej, **nieświadomie instalował złośliwe oprogramowanie na komputerze firmowym**. To klasyczny atak **watering hole** (zanieczyszczanie wodopoju) oraz wykorzystanie **zaufania użytkownika** do oficjalnej instytucji.

**Slajd 31: Bezpieczeństwo - słabe punkty systemu obiegu informacji**
Wstawić slajd o tytule: "Bezpieczeństwo - słabe punkty systemu obiegu informacji" z diagramem ról (Operator, Programista, Konstruktor, Użytkownik) i podatności.
Ten slajd kompleksowo pokazuje, gdzie w procesie przetwarzania informacji mogą pojawić się podatności, przypisując je do konkretnych ról:
*   **Operator:** Może zamienić system operacyjny, ujawnić zabezpieczenia.
*   **Programista:** Może zneutralizować zabezpieczenia, dopisać "tylne drzwi" (backdoor), ujawnić zabezpieczenia.
*   **Konstruktor:** Moży użyć niezgodnych komponentów, wyłączyć urządzenia ochrony.
*   **Użytkownik:** Może zostać zmanipulowany (socjotechnika), źle skonfigurować system, używać słabych haseł.

**Najważniejszy wniosek:** Bezpieczeństwo to nie tylko firewall i antywirus. To **całościowe podejście**, które musi obejmować **szkolenia ludzi, jasne procedury oraz regularne audyty technologiczne**. Wykładowca dał radę: "Jeżeli jest proces i da się usunąć czynnik ludzki z tego procesu w zakresie bezpieczeństwa, to należy to uczynić". Automatyzacja redukuje ryzyko błędu ludzkiego.

**Slajd 32: Związki w zarządzaniu ryzykiem (diagram z normy)**
Wstawić slajd o tytule: "Związki w zarządzaniu ryzykiem" z diagramem pokazującym powiązania między Zagrożeniem, Podatnością, Aktywem, Wartością, Wymaganiami i Ryzykiem.
To teoretyczne podsumowanie. Zarządzanie ryzykiem bezpieczeństwa informacji polega na:
1.  Identyfikacji **aktywów** (co chcemy chronić? dane klientów, kod źródłowy, reputacja).
2.  Określeniu ich **wartości** (co stracimy, jeśli aktyw zostanie naruszony?).
3.  Zidentyfikowaniu **zagrożeń** (kto/what może zaatakować?) i **podatności** (gdzie są słabe punkty?).
4.  Oszacowaniu **ryzyka** (prawdopodobieństwo ataku * potencjalna strata).
5.  Wprowadzeniu **zabezpieczeń** (kontrole), które redukują ryzyko do akceptowalnego poziomu.

Diagram pokazuje, że **wymagania zabezpieczeń** wynikają z **wartości** aktywu i **zagrożeń**. Zabezpieczenia mają **redukować ryzyko** poprzez oddziaływanie na **podatności**. Wykładowca podkreślił: zespół ds. bezpieczeństwa musi skupić się na **aktywie (informacji)** i jego wartości nie tylko dla firmy, ale też **na rynku**. Jeśli nasze dane są bardzo cenne, a nasze zabezpieczenia słabe, stajemy się priorytetowym celem ataku.

**Anegdota o Pokémon GO jako narzędziu szpiegowskim:**
Wykładowca żartobliwie, ale trafnie, porównał grę Pokémon GO do idealnego narzędzia do zbierania danych wywiadowczych. Gra zachęcała graczy do odwiedzania konkretnych lokalizacji (pokéstopy, gymy) w rzeczywistym świecie, często na terenach firm, instytucji, a nawet obiektów militarnych. Gracz (często nieświadomy) robił tam zdjęcia, kręcił się po okolicy. W teorii, służby mogłyby stworzyć podobną grę, by **zwerbować agentów** lub zebrać dane o trudno dostępnych miejscach. To ekstremalny przykład wykorzystania **czynnika ludzkiego** (chęci gry, rywalizacji) do celów wywiadowczych. "Bardzo korzystne, bo za punkty, które nic nie kosztują" – podsumował.

---

## **Podsumowanie i wnioski**

Wykład zakończył się refleksją nad przyszłością i kluczowymi przesłaniami.

1.  **BIG DATA jest wszechobecna.** Od mediów społecznościowych, przez reklamę, po systemy podatkowe. Zmienia sposób, w jaki biznes, państwo i technologia oddziałują na jednostkę.
2.  **Jesteśmy produktem.** Nasza uwaga, nasze dane, nasze zachowania są nieustannie śledzone, analizowane i sprzedawane w procesach typu Real-Time Bidding. Świadomość tego jest pierwszym krokiem do większej kontroli.
3.  **Socjotechnika to najpotężniejsza brona.** Zabezpieczenia techniczne są coraz lepsze, więc atakujący przenoszą się na człowieka. Znajomość podstawowych reguł wpływu społecznego (Cialdini) jest niezbędna do obrony przed manipulacją, zarówno w życiu prywatnym, jak i zawodowym.
4.  **Bezpieczeństwo to proces, a nie produkt.** Nie można kupić "bezpieczeństwa w pudełku". To ciągłe zarządzanie ryzykiem, które musi obejmować trzy filary: **technologię, procedury i ludzi**. Zaniedbanie któregokolwiek prowadzi do podatności.
5.  **Czynnik ludzki jest nieprzewidywalny i kluczowy.** Błędy ludzkie (jak pomyłka pracownika Idea Banku, który ujawnił wszystkie adresy e-mail) są źródłem ogromnej liczby incydentów. Dlatego **szkolenia, świadomość i kultura bezpieczeństwa** w organizacji są tak ważne.
6.  **Przyszłość należy do połączenia AI i socjotechniki.** Algorytmy analizujące nasze emocje, preferencje i zachowania pozwolą na tworzenie super-spersonalizowanych, niemal nie do wykrycia ataków socjotechnicznych. Jako przyszli specjaliści IT musimy być tego świadomi.

**Ostatnia myśl wykładowcy dotyczyła zabezpieczeń warstwowych** (model ISO/OSI). Zabezpieczanie tylko na najwyższej warstwie (aplikacji) jest ryzykowne. Prawdziwa ochrona polega na **zabezpieczeniu na wielu warstwach jednocześnie** (sieć, system operacyjny, aplikacja, procedury, ludzie), tak by pojedyncza podatność nie prowadziła do katastrofy.

Wykład był intensywnym przeglądem najważniejszych wyzwań współczesnej cyfryzacji: od potęgi danych, przez mechanizmy inwigilacji w reklamie, po psychologiczne podstawy ataków na człowieka. Łączył teorię z praktycznymi, często szokującymi przykładami, mając na celu nie tylko edukację, ale też **wykształcenie krytycznego i czujnego podejścia** u przyszłych inżynierów i menedżerów.

---
*Notatka sporządzona na podstawie wykładu. Zawiera odniesienia do wszystkich slajdów (1-33) oraz rozwinięcie tematów poruszanych przez wykładowcę. Cel: stworzenie kompletnego materiału edukacyjnego, który pozwoli zrozumieć omawiane zagadnienia bez potrzeby posiadania wcześniejszej wiedzy.*