# Gemini 3 Pro Preview (Ai Studio) - Run 3

Token count: 8694
Word count: 3160
Character count: 23714

---

Oto kompleksowa, bardzo szczegółowa notatka akademicka sporządzona na podstawie dostarczonej transkrypcji wykładu oraz załączonych materiałów wizualnych. Notatka została opracowana z myślą o osobie, która nie posiada żadnej wcześniejszej wiedzy z zakresu Big Data, cyberbezpieczeństwa, psychologii społecznej czy protokołów sieciowych. Każde pojęcie zostało zdefiniowane i szeroko omówione, a kontekst wykładu uzupełniony o niezbędną wiedzę teoretyczną.

---

# KOMPLEKSOWA NOTATKA Z WYKŁADU: BIG DATA, CYBERBEZPIECZEŃSTWO I SOCJOTECHNIKA

## WSTĘP: Rola Danych we Współczesnym Świecie

Współczesna technologia opiera się na danych. Nie są to już tylko suche informacje zapisane w bazach, ale paliwo napędzające całe gałęzie gospodarki, systemy bezpieczeństwa oraz mechanizmy kontroli państwowej. Wykład rozpoczyna się od fundamentalnego stwierdzenia: **dane są dostępne w ogromnych ilościach**, a kluczem do sukcesu jest umiejętność ich przetwarzania i wykorzystania w tzw. pętli sprzężenia zwrotnego (feedback loop).

### 1. Optymalizacja serwisów i produktów
Pierwszym obszarem wykorzystania Big Data jest optymalizacja.
*   **Wydajność serwisów:** Administratorzy analizują dane, aby sprawdzić, jak szybko użytkownik uzyskuje informację. Jeśli strona ładuje się o 200 milisekund za wolno, użytkownik może z niej uciec.
*   **Produkt, którego nie ma:** Fascynującym przykładem wykorzystania danych jest testowanie rynku dla produktów, które fizycznie jeszcze nie istnieją. Firma może stworzyć reklamę fikcyjnego produktu, puścić ją w mediach społecznościowych i sprawdzić reakcję (feedback). Na podstawie liczby kliknięć i zaangażowania określa się:
    *   Skalę przyszłej produkcji.
    *   Cenę produktu (często różnicowaną geograficznie).
    *   Czy w ogóle warto rozpoczynać produkcję.

### 2. Cykl życia oprogramowania a feedback
W inżynierii oprogramowania istnieje zasada: **gdyby oprogramowanie miało być przetestowane w 100%, nigdy nie trafiłoby na rynek**. Dlatego programy są wypuszczane w stanie "wystarczająco dobrym", a błędy (w tym luki bezpieczeństwa) są łatane na bieżąco dzięki informacjom zwrotnym od użytkowników.
*   **Błędy krytyczne:** Feedback pozwala szybko reagować na awarie, np. zawieszanie się urządzeń lub degradację podzespołów.

---

## CZĘŚĆ I: ANALIZA SIECI SPOŁECZNYCH I STRUKTUR DANYCH

Wykładowca prezentuje, w jaki sposób można wizualizować dane pochodzące z mediów społecznościowych, aby zrozumieć relacje między użytkownikami. Służą do tego grafy sieciowe.

### Struktura typu "Hub and Spoke" (Piasta i Szprychy)

Proszę spojrzeć na poniższy diagram. Przedstawia on strukturę wsparcia technicznego na Twitterze (obecnie X).

==Screenshot for page 1==
[WSTAW ZDJĘCIE: Screenshot for page 1]

**Analiza grafu (Support Network):**
*   **Hub (Piasta):** Centralnym punktem (duża kropka po lewej stronie z wieloma liniami) jest konto firmowe, np. `DellCares`. To konto jest "węzłem", który łączy się z wieloma użytkownikami.
*   **Spokes (Szprychy):** To linie wychodzące od huba do pojedynczych użytkowników. Oznaczają one interakcję (np. odpowiedź na skargę).
*   **Izolaci (Isolates):** Większość użytkowników w tej strukturze nie łączy się ze sobą nawzajem. Piszą tylko do firmy Dell i otrzymują odpowiedź. Nie tworzą społeczności między sobą.
*   **Wnioski:** Taka struktura jest typowa dla obsługi klienta. Jest to komunikacja "jeden do wielu" (one-to-many), ale w kontekście rozwiązywania indywidualnych problemów.

### Struktura typu "Broadcast" (Rozgłoszeniowa)

Dla porównania, spójrzmy na inny typ sieci, który tworzy się wokół popularnych tematów lub celebrytów.

==Screenshot for page 2==
[WSTAW ZDJĘCIE: Screenshot for page 2]

**Analiza grafu (Broadcast Network):**
*   **Centralny Hub:** Tutaj również mamy centrum (np. konto serwisu informacyjnego lub celebryty), które nadaje komunikat.
*   **Publiczność (Audience):** W przeciwieństwie do wsparcia technicznego, tutaj użytkownicy często "retweetują" (podają dalej) treść huba.
*   **Grupy połączone (Dense groups):** Po prawej stronie widać mniejsze, gęste skupiska. To grupy użytkowników, którzy dyskutują między sobą na temat nadawany przez Huba. Tworzą się małe społeczności.
*   **Znaczenie:** Taka analiza pozwala firmom zrozumieć, czy ich przekaz tylko dociera do ludzi (broadcast), czy też wywołuje dyskusję i zaangażowanie (community).

### Przeszukiwanie obrazem (DARPA i Google)
Kolejnym aspektem przetwarzania danych jest analiza obrazu.

==Screenshot for page 3==
[WSTAW ZDJĘCIE: Screenshot for page 3]

Technologia ta, rozwijana m.in. przez DARPA (amerykańską agencję zaawansowanych projektów badawczych obrony) oraz komercyjne firmy jak Yandex czy Google, pozwala na:
1.  **Indeksowanie:** Każdy obiekt na zdjęciu jest opisywany przez algorytmy.
2.  **Grupowanie:** System potrafi znaleźć wszystkie zdjęcia w internecie, na których znajduje się ten sam obiekt (np. ten sam model samochodu, ta sama osoba).
3.  **Wyszukiwanie:** Użytkownik nie musi wpisywać tekstu – wrzuca zdjęcie, a system znajduje podobne. To potężne narzędzie inwigilacji i analizy danych (OSINT - Open Source Intelligence).

---

## CZĘŚĆ II: EWOLUCJA SYSTEMÓW PODATKOWYCH I KONTROLI (POLSKA)

Big Data to nie tylko domena prywatnych korporacji. To również (a może przede wszystkim) narzędzie państwa do uszczelniania systemu podatkowego.

### Jednolity Plik Kontrolny (JPK)
W przeszłości kontrola skarbowa wymagała fizycznej wizyty urzędnika w firmie i przeglądania papierów. Było to powolne i nieskuteczne. Wprowadzenie JPK zmieniło wszystko.

==Screenshot for page 4==
[WSTAW ZDJĘCIE: Screenshot for page 4]

**Co to jest JPK?** To zbiór danych finansowych generowany bezpośrednio z systemów informatycznych firmy i wysyłany do Ministerstwa Finansów.
*   **JPK_VAT:** Rejestr zakupów i sprzedaży VAT.
*   **JPK_FA:** Faktury.
*   **JPK_MAG:** Ruchy magazynowe.
*   **JPK_WB:** Wyciągi bankowe.

**Problem JPK:** Był wysyłany raz w miesiącu (do 25. dnia następnego miesiąca). Dla państwa to wciąż było za wolno. Oszustwa (tzw. karuzele VAT) mogły wydarzyć się w trakcie miesiąca, zanim urzędnik zobaczył dane.

### KSeF – Krajowy System e-Faktur
Odpowiedzią na opóźnienia JPK jest system KSeF (planowany jako obowiązkowy).
*   **Czas rzeczywisty:** Faktura nie jest wysyłana do kontrahenta "z ręki do ręki". Jest wysyłana do systemu Ministerstwa Finansów, tam walidowana i dopiero stamtąd udostępniana kupującemu.
*   **Pełna inwigilacja przepływów:** Ministerstwo widzi w czasie rzeczywistym, co, kto, komu i za ile sprzedał. Pozwala to na natychmiastowe wykrycie anomalii (np. firma kupuje 10 ton stali, a sprzedaje drewno).

### e-Paragon i uszczelnianie detalu

==Screenshot for page 6==
[WSTAW ZDJĘCIE: Screenshot for page 6]

Kolejnym krokiem jest likwidacja papierowych paragonów na rzecz e-paragonów.
*   **Korzyść dla klienta:** Nie gubi paragonów, łatwiejsza reklamacja, ekologia.
*   **Korzyść dla państwa i banków:** Papierowy paragon to "czarna dziura" informacyjna. E-paragon to dane cyfrowe. Wiadomo dokładnie, co kupił konkretny Kowalski płacący kartą.
*   **Wartość danych:** Informacja o tym, że kupujesz codziennie rano kawę i gazetę, jest bezcenna dla reklamodawców i banków (ocena zdolności kredytowej, profilowanie).

---

## CZĘŚĆ III: JUTRO – DYNAMICZNE CENY I MONETYZACJA PRACY UŻYTKOWNIKA

Wykładowca przedstawia wizję przyszłości (częściowo już teraźniejszości), w której cena produktu nie jest stała, lecz zależy od tego, kim jest klient.

==Screenshot for page 5==
[WSTAW ZDJĘCIE: Screenshot for page 5]

### Scenariusz: Czekolada i Dane
Wyobraźmy sobie dwóch klientów:
1.  **Klient A:** Zgodził się na profilowanie, udostępnił swoje dane lojalnościowe, historię zakupów.
2.  **Klient B:** Dba o prywatność, płaci gotówką, nie ma aplikacji.

System ustala cenę czekolady:
*   Dla Klienta B: **10 zł** (cena bazowa).
*   Dla Klienta A: **6 zł** (rabat za udostępnienie danych).

**Ukryty koszt:** Klient A "zyskał" 4 złote, ale w rzeczywistości **sprzedał swoje dane** o wartości 4 złotych.
*   **Interpretacja podatkowa (Futurystyka):** Wykładowca stawia tezę, że w przyszłości Ministerstwo Finansów może uznać udostępnienie danych za "wykonanie pracy" lub "odpłatne zbycie praw". Skoro uzyskałeś korzyść majątkową (rabat 4 zł) w zamian za coś (dane), to czy nie powinieneś zapłacić od tego podatku dochodowego (PIT)? Technicznie systemy (KSeF, e-Paragon) będą miały dane, by to wyliczyć.

---

## CZĘŚĆ IV: EKOSYSTEM REKLAMOWY INTERNETU (ADTECH)

Przechodzimy do mechanizmów, które sprawiają, że internet jest "darmowy", ale tak naprawdę płacimy naszą uwagą i danymi.

### Ewolucja Internetu
1.  **Tekst (Gopher):** Początki internetu, proste przesyłanie plików tekstowych.
2.  **WWW (World Wide Web):** Strony graficzne, interakcja.
3.  **Platformy:** Wyodrębnienie się usług. Sklepy internetowe stały się potężnymi systemami, serwisy społecznościowe stały się brokerami tożsamości.

==Screenshot for page 7==
[WSTAW ZDJĘCIE: Screenshot for page 7]

### Aukcja w czasie rzeczywistym (Real-Time Bidding - RTB)
To serce dzisiejszego internetu. Proces ten trwa około **200 milisekund** – tyle czasu mija od momentu, gdy klikasz w link, do momentu załadowania się strony z reklamą. W tym ułamku sekundy odbywa się skomplikowana aukcja o Twoją uwagę.

Proces krok po kroku (zrozumienie slajdów 8-12):

1.  **Użytkownik (Ty):** Wchodzisz na stronę, np. portal informacyjny (Wydawca).
2.  **SSP (Supply-Side Platform):** Serwer wydawcy (portalu) mówi: "Mam wolne miejsce na reklamę. Odwiedza mnie mężczyzna, lat 30, z Warszawy, interesuje się technologią".
3.  **Giełda Reklam (Ad Exchange):** Informacja trafia na giełdę.
4.  **Brokerzy Danych (DMP - Data Management Platform):** Wzbogacają ten profil. "Wiemy, że ten użytkownik szukał wczoraj butów sportowych".
5.  **DSP (Demand-Side Platform):** To systemy reprezentujące reklamodawców (np. Nike, Adidas). DSP decydują: "Chcemy tego klienta! Dajemy 0.005 dolara za wyświetlenie mu reklamy".
6.  **Aukcja:** Wygrywa ten, kto da najwięcej.
7.  **Wyświetlenie:** Zwycięska reklama trafia na stronę użytkownika.

Wszystko to dzieje się automatycznie, miliony razy na sekundę.

==Screenshot for page 10==
[WSTAW ZDJĘCIE: Screenshot for page 10]

==Screenshot for page 11==
[WSTAW ZDJĘCIE: Screenshot for page 11]

### Look-alike (Profile Bliźniacze)
Reklamodawcy często nie szukają konkretnej osoby, ale "profilu".
*   "Znajdź mi ludzi podobnych do moich najlepszych klientów".
*   Algorytmy analizują cechy (wiek, zachowanie, lokalizacja) i znajdują w sieci osoby pasujące do wzorca (Look-alike).

==Screenshot for page 8==
[WSTAW ZDJĘCIE: Screenshot for page 8]

### Cookie Syncing (Synchronizacja Ciasteczek)
Aby system działał, różne firmy muszą wiedzieć, że "Użytkownik X" na portalu Onet to ten sam "Użytkownik Y" na Facebooku.
*   Dlatego po aukcji następuje wymiana identyfikatorów (ID). Zwycięzca aukcji (DSP) i wydawca (SSP) wymieniają się informacjami, zapisując je w ciasteczkach przeglądarki. Dzięki temu powstaje spójny profil użytkownika w całej sieci.

==Screenshot for page 12==
[WSTAW ZDJĘCIE: Screenshot for page 12]

---

## CZĘŚĆ V: TECHNICZNE ASPEKTY ŚLEDZENIA (TRACKING)

Większość ludzi kojarzy śledzenie z ciasteczkami (cookies) w przeglądarce. Wykład pokazuje, że inwigilacja sięga znacznie głębiej.

### 1. Ciasteczka HTTP (RFC 2965)
Standardowy mechanizm. Serwer wysyła plik tekstowy, przeglądarka go zapisuje i odsyła przy każdym kolejnym zapytaniu. Pozwala to na "pamiętanie" sesji logowania, ale też na śledzenie.

==Screenshot for page 13==
[WSTAW ZDJĘCIE: Screenshot for page 13]

### 2. Ciasteczka DNS (RFC 7873) – Egzotyka
Mało kto wie, że śledzenie może odbywać się na poziomie zapytania o nazwę domeny (DNS).
*   Kiedy wpisujesz `www.google.com`, Twój komputer pyta serwer DNS "jaki to adres IP?".
*   W tym zapytaniu i odpowiedzi można "przemycić" unikalny identyfikator (ciasteczko DNS).
*   **Wireshark:** To narzędzie do analizy pakietów sieciowych. Na slajdzie widać zrzut z Wiresharka, który pokazuje pakiety DNS zawierające długie ciągi binarne – to właśnie ciasteczka DNS. Działa to niezależnie od przeglądarki!

==Screenshot for page 14==
[WSTAW ZDJĘCIE: Screenshot for page 14]

==Screenshot for page 15==
[WSTAW ZDJĘCIE: Screenshot for page 15]

### 3. Piksele Śledzące (Tracking Pixels)
Jest to technika polegająca na umieszczeniu na stronie obrazka o rozmiarze **1x1 piksel**.
*   Jest on niewidoczny dla oka (często przezroczysty GIF).
*   Aby go pobrać, przeglądarka musi połączyć się z serwerem firmy śledzącej.
*   Przy tym połączeniu przekazuje: **Adres IP użytkownika**, czas wejścia, typ przeglądarki, system operacyjny.
*   **Przykład z wykładu:** Wykładowca znalazł taki piksel na stronie serwisu "Niebezpiecznik" (portal o bezpieczeństwie!). Piksel ten przekazywał dane do zewnętrznych podmiotów (np. Facebooka, Google), co pokazuje, że nawet strony dbające o prywatność stosują telemetrię.

==Screenshot for page 16==
[WSTAW ZDJĘCIE: Screenshot for page 16]

---

## CZĘŚĆ VI: INWIGILACJA W SEKTORZE PUBLICZNYM I GOSPODARCZYM

### Lista Firm Śledzących
Na slajdzie przedstawiono ogromną listę firm, które zajmują się wyłącznie śledzeniem użytkowników (AdRoll, AppNexus, Criteo, Google, Facebook itd.). Jest to gigantyczny przemysł.

==Screenshot for page 17==
[WSTAW ZDJĘCIE: Screenshot for page 17]

### Raport o serwisach publicznych (2019)
Wstrząsający przykład dotyczy serwisów państwowych w Europie (Francja, Niemcy, UK, Polska).
*   Są to strony finansowane z podatków.
*   Raport wykazał, że na tych stronach zaimplementowane są trackery komercyjnych firm (Google, Facebook).
*   **Dane wrażliwe:** Użytkownicy szukali informacji o: **HIV, niechcianej ciąży, problemach psychicznych, alkoholizmie, raku.**
*   Te dane trafiały do brokerów danych. Oznacza to, że firma reklamowa wiedziała, że konkretna osoba (zidentyfikowana po IP i cookies) ma problem z alkoholem lub podejrzewa u siebie raka. To dane o najwyższym stopniu wrażliwości, które zostały "upublicznione" komercyjnym podmiotom przez niefrasobliwość administratorów stron rządowych.

==Screenshot for page 18==
[WSTAW ZDJĘCIE: Screenshot for page 18]

---

## CZĘŚĆ VII: SOCJOTECHNIKA I INŻYNIERIA SPOŁECZNA

Technologia to jedno, ale najsłabszym ogniwem jest zawsze człowiek.

### Case Study: Lex Superior (Copyright Trolling)
Wykładowca omawia mechanizm oszustwa (lub naciągania granic prawa) na masową skalę.

1.  **Mechanizm BitTorrent:** Sieć P2P (Peer-to-Peer) działa tak, że pobierając plik, jednocześnie go udostępniasz innym. W Polsce pobieranie filmów jest zazwyczaj dozwolone (dozwolony użytek osobisty), ale **udostępnianie jest przestępstwem**.
2.  **Pułapka:** Firma celowo udostępniała film (często filmy pornograficzne lub klasy B) w sieci Torrent.
3.  **Zbieranie IP:** Firma rejestrowała adresy IP osób, które od niej pobierały (i tym samym udostępniały dalej).
4.  **Rola Policji:** Firma zgłaszała przestępstwo na policję w Olsztynie. Policja, z urzędu, musiała ustalić dane osobowe właścicieli adresów IP u dostawców internetu.
5.  **Dostęp do akt:** Firma, jako pokrzywdzony, uzyskiwała wgląd do akt sprawy, otrzymując gotową bazę danych osobowych (imię, nazwisko, adres) tysięcy ludzi.
6.  **Wezwanie do zapłaty:** Do tych ludzi wysyłano pismo (widoczne na slajdzie) z żądaniem zapłaty **750 PLN** w terminie **7 dni** w zamian za odstąpienie od roszczeń.

==Screenshot for page 19==
[WSTAW ZDJĘCIE: Screenshot for page 19]

==Screenshot for page 20==
[WSTAW ZDJĘCIE: Screenshot for page 20]

**Elementy socjotechniczne w piśmie:**
*   **Nazwa:** "Lex Superior" brzmi jak poważna kancelaria prawna ("Lex" - prawo). W rzeczywistości to zwykła spółka z o.o.
*   **Presja czasu:** "7 dni". Ma to wywołać panikę i zablokować logiczne myślenie.
*   **Wstyd:** Sprawy często dotyczyły pornografii, więc ofiary wolały zapłacić niż tłumaczyć się rodzinie czy w sądzie.
*   **Sygnatury akt:** Prawdziwe numery spraw policyjnych (np. z Olsztyna) uwiarygadniały pismo.

### Reguły Wywierania Wpływu (Cialdini)
Socjotechnika opiera się na błędach poznawczych naszego mózgu. Robert Cialdini zdefiniował kluczowe reguły:

==Screenshot for page 21==
[WSTAW ZDJĘCIE: Screenshot for page 21]

1.  **Reguła wzajemności:** Jeśli ktoś da ci prezent (darmowa próbka w sklepie), czujesz presję, by się odwdzięczyć (kupić produkt).
2.  **Reguła konsekwencji:** Jeśli zgodzisz się na małą prośbę, chętniej spełnisz kolejną, większą, by pozostać spójnym w swoich działaniach.
3.  **Dowód społeczny:** "Wszyscy tak robią". Ewolucyjny mechanizm przetrwania (ucieczka stada przed lwem).
4.  **Reguła sympatii:** Chętniej ulegamy ludziom, których lubimy (ładni aktorzy w reklamach).
5.  **Autorytet:** Mundur, tytuł profesora, "gadająca głowa" w TV sprawia, że wyłączamy krytyczne myślenie.
6.  **Niedostępność:** "Ostatnie sztuki!", "Promocja tylko dziś!". Towar rzadki wydaje się cenniejszy.
7.  **Maksymalizacja zysku:** Chęć zdobycia czegoś taniej/za darmo.

### Komunikacja Niewerbalna i AI
Algorytmy potrafią już czytać nasze emocje lepiej niż my sami.
*   **Analiza twarzy:** Kamerki w laptopach/telefonach mogą śledzić mikromimikę (zadowolenie, złość, znudzenie).
*   **Reakcja AI:** Wykładowca podał przykład, gdzie asystent AI wykrył agresję u kierowcy i połączył go z linią wsparcia psychologicznego w USA.
*   **Głos:** Ton głosu, drżenie – to wszystko są dane dla algorytmów profilujących.

==Screenshot for page 22==
[WSTAW ZDJĘCIE: Screenshot for page 22]

==Screenshot for page 23==
[WSTAW ZDJĘCIE: Screenshot for page 23]

---

## CZĘŚĆ VIII: CZYNNIK LUDZKI W ORGANIZACJI

### Typy pracowników (zagrożeń)
Firma Mediarecovery stworzyła profile pracowników pod kątem bezpieczeństwa:
*   **Aktualizator:** Ciągle coś instaluje, ściąga update'y (ryzyko malware).
*   **Antysystemowy anarchista:** Próbuje łamać zabezpieczenia, szuka dziur.
*   **Kompresor/Chomik:** Kopiuje wszystkie dane firmowe na prywatne dyski "na wszelki wypadek" (wyciek danych).
*   **No-life:** Gra w pracy (ryzyko zainfekowania sieci firmowej przez serwery gier).

==Screenshot for page 25==
[WSTAW ZDJĘCIE: Screenshot for page 25]

### "Pokemon GO" jako narzędzie wywiadu
Wykładowca przytacza teorię (pół-żartem, pół-serio), że gra Pokemon GO jest genialnym narzędziem wywiadowczym.
*   **Mechanizm:** Użytkownicy chodzą z włączonymi kamerami i GPS w miejsca, gdzie samochody Google Street View nie wjadą (wnętrza biurowców, obiekty wojskowe, prywatne posesje).
*   **Efekt:** Za wirtualne punkty (koszt bliski zeru) miliony ludzi na świecie mapują dokładnie otoczenie w 3D dla twórców aplikacji.

---

## CZĘŚĆ IX: STUDIA PRZYPADKÓW (FAILURES)

### 1. Idea Bank (CC vs BCC)
Pracownik wysłał maila do wielu klientów, wpisując ich adresy w pole **DW (Do Wiadomości / CC)** zamiast **UDW (Ukryte Do Wiadomości / BCC)**.
*   **Skutek:** Każdy odbiorca widział adresy mailowe wszystkich innych klientów. To wyciek danych osobowych.
*   **Wina:** Zarówno pracownika (brak uwagi), jak i systemu IT (brak blokady wysyłki do >10 osób w polu jawnym).

### 2. BZ WBK (Phishing i błędy domyślne)
Dwa powiązane incydenty:
*   **Atak phishingowy:** Przestępcy stworzyli kopię strony banku. Wyłudzali login, hasło, a w trzecim kroku... dane karty kredytowej i kod CVV (co było podejrzane, ale w 2016 roku jeszcze przechodziło).
*   **Błąd konfiguracyjny banku:** Klienci zauważyli, że mają **wyłączone** potwierdzenia SMS dla transakcji kartą w internecie (Przelewy24).
    *   Okazało się, że bank zmieniał system i "domyślnie" ustawił tę opcję na NIE (brak bezpieczeństwa).
    *   Informatyk, któremu "zabrakło pola" w bazie, podjął decyzję za wszystkich klientów, obniżając poziom bezpieczeństwa. Zasada *Security by Default* została złamana.

==Screenshot for page 26==
[WSTAW ZDJĘCIE: Screenshot for page 26]

==Screenshot for page 27==
[WSTAW ZDJĘCIE: Screenshot for page 27]

### 3. mBank (Tracker po zalogowaniu)
Użytkownicy odkryli, że po zalogowaniu się na konto bankowe (wewnątrz bezpiecznej sesji HTTPS), ładowany był skrypt z domeny `get.2u.pl`.
*   **Zagrożenie:** Zewnętrzna firma (tracker) teoretycznie mogła widzieć ruchy użytkownika wewnątrz banku.
*   **Tłumaczenie:** Bank twierdził, że dane są anonimowe, ale zasada separacji środowiska bezpiecznego została naruszona.

==Screenshot for page 28==
[WSTAW ZDJĘCIE: Screenshot for page 28]

==Screenshot for page 29==
[WSTAW ZDJĘCIE: Screenshot for page 29]

### 4. KNF (Komisja Nadzoru Finansowego)
Strona najważniejszego regulatora finansowego w Polsce została zainfekowana.
*   Użytkownicy (głównie pracownicy banków!) wchodząc na stronę KNF, byli przekierowywani przez serwery w Chinach.
*   Pobierali złośliwy kod, który miał na celu atakowanie systemów bankowych od wewnątrz (tzw. atak typu *Watering Hole* - zatrucie wodopoju).

==Screenshot for page 30==
[WSTAW ZDJĘCIE: Screenshot for page 30]

---

## CZĘŚĆ X: ZARZĄDZANIE RYZYKIEM I BEZPIECZEŃSTWO

### Mapa podatności systemu
Diagram pokazuje, jak wiele punktów wejścia ma system informatyczny.
*   **Emisja ujawniająca:** Każde urządzenie elektroniczne emituje fale elektromagnetyczne, które można podsłuchać (np. obraz z monitora czytany z sąsiedniego pokoju - technika TEMPEST).
*   **Linie komunikacyjne:** Podsłuch na kablach.
*   **Ludzie:** Operatorzy, konserwatorzy, sprzątaczki (którzy mają fizyczny dostęp do serwerowni).

==Screenshot for page 31==
[WSTAW ZDJĘCIE: Screenshot for page 31]

### Norma PN-ISO/IEC 27001
Jest to standard zarządzania bezpieczeństwem informacji.
Kluczowy diagram relacji:
1.  **Aktywa (Wartość):** To informacja. Ma wartość dla firmy, ale często większą wartość na czarnym rynku.
2.  **Zagrożenie:** Coś, co może zaszkodzić (haker, pożar, błąd ludzki). Wykorzystuje **Podatność**.
3.  **Podatność:** Luka w zabezpieczeniach (słabe hasło, dziura w oprogramowaniu, naiwny pracownik).
4.  **Ryzyko:** Prawdopodobieństwo wykorzystania podatności przez zagrożenie.
5.  **Zabezpieczenie (Działanie):** Redukuje ryzyko.

==Screenshot for page 32==
[WSTAW ZDJĘCIE: Screenshot for page 32]

### Model Warstwowy (ISO/OSI)
Bezpieczeństwo musi być realizowane na wielu poziomach (Defence in Depth).
*   Nie wystarczy antywirus (warstwa aplikacji).
*   Trzeba szyfrować łącza (warstwa sieci/transportu).
*   Trzeba fizycznie chronić dostęp do kabli (warstwa fizyczna).

==Screenshot for page 33==
[WSTAW ZDJĘCIE: Screenshot for page 33]

---

## CZĘŚĆ XI: PODSUMOWANIE I PORADY PRAKTYCZNE

### VPN a prywatność
Wykładowca przestrzega przed bezgranicznym zaufaniem do VPN.
*   **Wycieki DNS:** Nawet jeśli ruch idzie przez VPN, zapytania o nazwy domen mogą "wyciekać" bokiem przez system Windows.
*   **Blokady:** Serwisy streamingowe (Netflix) i rządowe (gov.pl) aktywnie blokują znane adresy serwerów VPN.

### Co robić, gdy ukradną telefon?
Dyskusja na koniec wykładu dotyczyła procedur po kradzieży smartfona (który jest dziś naszą cyfrową tożsamością).
*   **Find My iPhone / Google Find My Device:** Pozwala zablokować telefon.
*   **Problem:** Aby zalogować się do usługi "Znajdź telefon" na komputerze, często trzeba podać kod SMS... który przychodzi na skradziony telefon.
*   **Rozwiązanie:** Należy posiadać **zaufane urządzenia** lub zapasowe kody (backup codes) wydrukowane i schowane w bezpiecznym miejscu, aby móc odzyskać dostęp do konta bez posiadania telefonu.

---
*Koniec notatki.*