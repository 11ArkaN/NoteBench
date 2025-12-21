# GLM-4.6 - Run 2

Token count: 5226
Word count: 1885
Character count: 14664

---



# Szczegółowe Notatki z Wykładu: Big Data, Bezpieczeństwo i Socjotechnika

## Wstęp: Big Data i Przetwarzanie Danych
Wykład rozpoczyna się od omówienia **Big Data** – dużych zbiorów danych, które są kluczowe dla optymalizacji usług, analizy zachowań użytkowników i podejmowania decyzji biznesowych. Dane są gromadzone z różnych źródeł: serwisów internetowych, mediów społecznościowych, wyszukiwarek, a nawet urządzeń (np. czujników w smartfonach). Ich analiza pozwala na personalizację ofert, przewidywanie trendów i identyfikację problemów (np. błędów w oprogramowaniu).

### Obraz 159: Sieć Wsparcia na Twitterze
Pierwszy slajd przedstawia **strukturę sieci wsparcia na Twitterze** (tytuł: *Support Network or Outward Hub and Spoke Twitter Community Structure*). Wyjaśnia, że sieć składa się z:
- **Huba** (np. *DellCares*), który łączy się z wieloma "szprychami" (użytkownikami), którzy otrzymują odpowiedzi, ale nie łączą się ze sobą.
- **Izolatów** – użytkowników, którzy używają słów kluczowych (np. *dellcares*), ale nie angażują się z kontem wsparcia.
- **Gęstych grup** – małych, połączonych użytkowników, którzy rozmawiają o centrum wsparcia.

**Kluczowa informacja**: Sieci społecznościowe to nie tylko miejsce do komunikacji, ale też źródło danych do analizy zachowań i budowania profili użytkowników.

### Obraz 160: Sieć Nadawcza na Twitterze
Następny slajd pokazuje **strukturę sieci nadawczej** (tytuł: *Broadcast Network Twitter Community Structure*). Różni się od sieci wsparcia tym, że:
- **Hub** (np. nadawca) jest otoczony przez "szprychy" (użytkowników), którzy retweetują jego treści, ale nie łączą się ze sobą.
- **Izolaty** wskazują, że wiadomość nadawcy ma zasięg poza "regularnymi" użytkownikami.
- **Gęste grupy** to małe społeczności, które dyskutują o hubie.

**Kluczowa informacja**: Sieci nadawcze służą do rozprzestrzeniania treści (np. reklam, wiadomości), a dane z nich pomagają zrozumieć, kto jest odbiorcą i jak reaguje na komunikaty.

## DARPA i Wyszukiwanie Zdjęć
### Obraz 161: Algorytm DARPA do Wyszukiwania Zdjęć
Slajd przedstawia interfejs **algorytmu DARPA do wyszukiwania zdjęć według cech** (tytuł: *BIG DATA - DARPA - algorytm przeszukiwania zdjęc wg. cech*). Wyjaśnia, że system potrafi:
- Grupować zdjęcia na podstawie wizualnych cech (np. kolor, kształt, obiekt).
- Wyszukiwać podobne obrazy w sieci.

**Kluczowa informacja**: Technologie takie jak wyszukiwanie obrazów (np. w Google, Yandex) pozwalają na analizę danych wizualnych, co ma zastosowanie w bezpieczeństwie (np. identyfikacja obiektów) i marketingu (np. dopasowanie reklam do zdjęć).

## Jednolity Plik Kontrolny (JPK) i E-paragon
### Obraz 162: Jednolity Plik Kontrolny (JPK)
Slajd omawia **JPK** – system wymuszony przez Ministerstwo Finansów w Polsce, który wymaga od firm przesyłania danych finansowych (np. ksiąg rachunkowych, wyciągów bankowych) w formacie elektronicznym. Typy JPK:
- *JPK_KR*: Księgi rachunkowe.
- *JPK_WB*: Wyciągi bankowe.
- *JPK_MAG*: Magazyny.
- *JPK_VAT*: Ewidencja VAT.
- *JPK_VDEK*: Nowy plik (od 2020 r.) zastępujący JPK_VAT i deklaracje VAT.

**Kluczowa informacja**: JPK ma na celu uszczelnienie systemu podatkowego, ale początkowo był wysyłany raz na miesiąc – brakowało weryfikacji w czasie rzeczywistym.

### Obraz 163: Przykład Ceny Czekolady
Slajd pokazuje **różnicę cenową dla dwóch klientów** (Klient A: 6 zł, Klient B: 10 zł) i jej konsekwencje podatkowe. Wyjaśnia, że:
- Klient A, kupując taniej, może mieć do ujawnienia dodatkowy przychód (4 zł) w zeznaniu PIT (np. jako "sprzedaż danych").
- Ministerstwo Finansów może w przyszłości uznać takie różnice za "sprzedaż danych" i nałożyć podatki.

**Kluczowa informacja**: Big Data pozwala na dynamiczne ustalanie cen, ale może prowadzić do nieoczekiwanych konsekwencji podatkowych.

### Obraz 164: E-paragon
Slajd omawia **e-paragon** – elektroniczny paragon fiskalny, projekt Ministerstwa Finansów i Rozwoju. Jego cechy:
- Wygodny dla sprzedawcy i klienta.
- Funkcjonuje w kasach wirtualnych (bez drukowania).
- Ministerstwo nie śledzi procesu przesyłania e-paragonu.

**Kluczowa informacja**: E-paragon to krok w kierunku cyfrowej administracji, ale budzi kontrowersje (np. o dostęp do danych przez Big Tech).

## Struktura Serwisów Internetowych i Reklama
### Obraz 165: Struktura Serwisu Internetowego
Slajd przedstawia typową strukturę serwisu (tytuł: *BIG DATA - serwisy w sieci*):
- **Strona główna** z sekcjami: oferta, kontakt, blog, sklep.
- **Sklep** z podziałami (np. produkty, kategorie).
- **Ikony** symbolizujące media społecznościowe i narzędzia.

**Kluczowa informacja**: Serwisy internetowe to złożone systemy, które gromadzą dane o użytkownikach (np. kliknięcia, preferencje).

### Obraz 166: Ustalanie Profilów "Look-Alike"
Slajd wyjaśnia proces **tworzenia profili "look-alike"** (podobnych do istniejących klientów):
1. **Reklamodawca** dostarcza bazę obecnych klientów (CRM).
2. **Agencja medialna** analizuje dane i tworzy profil.
3. **Broker danych** dostarcza dane o podobnych użytkownikach.
4. **DSP** (Platforma Popytu) licytuje reklamę.

**Kluczowa informacja**: Reklamodawcy chcą dotrzeć do użytkowników podobnych do swoich obecnych klientów, co zwiększa skuteczność kampanii.

### Obraz 167: Przepływ Danych w Reklamie
Slajd pokazuje **przepływ danych w czasie rzeczywistym** (tytuł: *200 milisekund w sieci*):
- **Użytkownik** przegląda stronę internetową.
- **Przeglądarka** wysyła dane (np. ciasteczka) do **serwera reklamowego**.
- **Platforma Podażowa (SSP)** zbiera dane i przesyła je do **giełdy reklam**.
- **DSP** licytuje reklamę, a **DMP** (Platforma Zarządzania Danymi) dostarcza profil użytkownika.

**Kluczowa informacja**: Cały proces trwa ~200 ms – tyle czasu zajmuje komputerom ustalenie, którą reklamę wyświetlić.

### Obraz 168: Licytacja Reklam (Real-Time Bidding)
Slajd wyjaśnia **proces licytacji reklam**:
- **SSP** przesyła dane użytkownika (ID, płeć, lokalizacja, zainteresowania).
- **Giełda** organizuje aukcję.
- **DSP** licytuje reklamę (np. 0,005 $).
- **DMP** dostarcza dane o profilu.

**Kluczowa informacja**: Reklamy są sprzedawane w czasie rzeczywistym, a cena zależy od dopasowania użytkownika do profilu.

### Obraz 169: Ekosystem Reklamy
Slajd przedstawia **ekosystem reklamowy**:
- **Reklamodawca** → **Agencja medialna** → **DSP** → **Broker danych**.
- **SSP** → **Giełda** → **DSP**.
- **DMP** łączy wszystkie elementy.

**Kluczowa informacja**: Ekosystem reklamowy to złożona sieć podmiotów, które handlują danymi użytkowników.

### Obraz 170: Synchronizacja Ciasteczek
Slajd omawia **synchronizację ciasteczek** (Cookie Syncing):
- Po licytacji, **SSP** wysyła żądanie synchronizacji do **przeglądarki**.
- **Przeglądarka** przesyła ID użytkownika do **DSP**.
- **DSP** może rozpoznać użytkownika w przyszłych licytacjach.

**Kluczowa informacja**: Ciasteczka to małe pliki, które śledzą użytkownika w sieci – synchronizacja pozwala na spójne profilowanie.

### Obraz 171: Standard RFC 2965 dla Ciasteczek
Slajd przedstawia **dokument RFC 2965** (tytuł: *HTTP State Management Mechanism*), który definiuje:
- Jak serwery HTTP używają ciasteczek do przechowywania stanu.
- Bezpieczeństwo i prywatność ciasteczek.

**Kluczowa informacja**: Ciasteczka to standardowy mechanizm, ale mają wady (np. śledzenie przez strony trzecie).

### Obraz 172: Ciasteczka DNS
Slajd omawia **ciasteczka DNS** (tytuł: *Domain Name System (DNS) Cookies*):
- Lekki mechanizm bezpieczeństwa dla serwerów DNS.
- Chroni przed atakami (np. poisoning).

**Kluczowa informacja**: Ciasteczka nie są tylko dla HTTP – DNS też je używa.

### Obraz 173: Wireshark i Ciasteczka DNS
Slajd pokazuje **zrzut ekranu Wiresharka** z danymi DNS, w tym ciasteczkami.

**Kluczowa informacja**: Narzędzia takie jak Wireshark pozwalają na analizę ruchu sieciowego i identyfikację ciasteczek.

### Obraz 174: 1x1 GIF Tracker
Slajd przedstawia **1x1 GIF tracker** (tytuł: *niebezpiecznik.com*):
- Niewidoczny piksel na stronie, który śledzi użytkownika.
- Zbiera dane (np. adres IP, serwis).

**Kluczowa informacja**: Trackery to małe pliki, które monitorują zachowanie użytkowników – nawet na "czystych" stronach.

### Obraz 175: Firmy Śledzące Użytkowników
Slajd listuje **firmy śledzące użytkowników** (np. Google, Facebook, Adobe) na serwisach rządowych i zdrowotnych.

**Kluczowa informacja**: Rządy i instytucje zdrowotne również używają trackerów – dane użytkowników (np. o HIV, ciąży) są udostępniane firmom.

### Obraz 176: Wrażliwe Tematy na Serwisach
Slajd pokazuje **wrażliwe tematy** (HIV, ciąża, choroby psychiczne) na serwisach w różnych krajach (UK, Francja, Niemcy).

**Kluczowa informacja**: Trackery na serwisach publicznych mogą ujawniać wrażliwe dane – użytkownicy często nie wiedzą, że są śledzeni.

## Socjotechnika i Ataki
### Obraz 177: Wezwanie do Zapłaty od Lex Superior
Slajd przedstawia **dokument od Lex Superior** – kancelarii prawnej, która żąda zapłaty (750 zł) za nielegalne udostępnianie utworu w sieci BitTorrent.

**Kluczowa informacja**: Socjotechnika to wykorzystanie psychologii do manipulacji – w tym przypadku, strach przed karą.

### Obraz 178: Podstawa Prawna Wezwania
Slajd wyjaśnia **podstawę prawną** wezwania:
- Ustawa o prawie autorskim (art. 116).
- Policja Olsztyn zidentyfikowała użytkownika przez sieć BitTorrent.

**Kluczowa informacja**: Ataki socjotechniczne często używają oficjalnych dokumentów, by zmusić ofiarę do działania.

### Obraz 179: Podstawowe Reguły Socjotechniczne
Slajd listuje **7 reguł socjotechnicznych**:
1. **Wzajemności**: Chęć odwdzięczenia się za pomoc.
2. **Konsekwencji**: Dążenie do realizacji celu (np. w transie).
3. **Dowodu społecznego**: Ufność w opinii innych.
4. **Sympatii**: Uleganie osobom lubianym.
5. **Autorytetu**: Trudność w przeciwstawianiu się "mądrym".
6. **Niedostępności**: Wzrost wartości czegoś, co jest trudno dostępne.
7. **Wartości**: Chęć maksymalizacji zysku.

**Kluczowa informacja**: Socjotechnika to nie tylko celowe ataki –许多 podświadome zachowania (np. promocje w marketach) wykorzystują te reguły.

### Obraz 180: Komunikacja Interpersonalna
Slajd dzieli **komunikację interpersonalną** na:
- **Werbalną**: Oparta na słowie (mowa).
- **Niewerbalną**: Przekaz bez słów (gesty, mimika).

**Kluczowa informacja**: Komunikacja niewerbalna jest kluczowa – systemy AI potrafią ją interpretować (np. mimika twarzy).

### Obraz 181: Komunikacja Niewerbalna
Slajd pokazuje **przykłady komunikacji niewerbalnej** (np. gesty, mimika) i narzędzia do jej analizy (np. Face.Front).

**Kluczowa informacja**: Kamerki w urządzeniach (smartfony, komputery) rejestrują komunikację niewerbalną – algorytmy potrafią odczytać emocje.

## Podatności i Bezpieczeństwo
### Obraz 182: Typy Podatności
Slajd listuje **podatności** (np. wirusy, phishing, ataki siłowe, dezinformacja):
- **1.1.1**: Wirus.
- **1.2.1**: Nieuprawnione logowanie.
- **1.3.3**: Naruszenie praw autorskich.
- **1.5.2**: Nieuprawniony dostęp do informacji.

**Kluczowa informacja**: Podatności mogą wystąpić w technologii, procedurach lub użytkownikach – bezpieczeństwo wymaga analizy wszystkich warstw.

### Obraz 183: Typy Użytkowników (Mediarecovery)
Slajd przedstawia **typy użytkowników** (np. anarchista, kompresor, maniakalny powielacz) według firmy Mediarecovery.

**Kluczowa informacja**: Użytkownicy mają różne motywacje – niektórzy mogą nieświadomie stanowić zagrożenie (np. udostępniając dane).

### Obraz 184: Phishing w BZ WBK
Slajd pokazuje **email phishingowy** od BZ WBK, który prosi o weryfikację konta przez link do fałszywej strony.

**Kluczowa informacja**: Phishing to popularny atak socjotechniczny – ofiara podaje dane logowania.

### Obraz 185: Zmiana w BZ WBK (Przelew24)
Slajd wyjaśnia **zmianę w BZ WBK**:
- Od 2015 r. transakcje Przelew24 nie wymagają potwierdzenia SMS.
- Ustawienie domyślne: "nie" – podatność na ataki.

**Kluczowa informacja**: Błędy w konfiguracji oprogramowania mogą prowadzić do podatności – informatycy muszą być staranni.

### Obraz 186: Tracker w mBanku
Slajd pokazuje **tracker w serwisie mBanku** (get.2u.pl), który zbiera dane o użytkownikach.

**Kluczowa informacja**: Trackery na stronach bankowych mogą być wykorzystane do profilowania klientów (np. ustalania cen).

### Obraz 187: Odpowiedź mBanku
Slajd przedstawia **odpowiedź mBanku** na zarzuty:
- Dane są anonimowe.
- Skrypty były testowane przez audytora.

**Kluczowa informacja**: Firmy często bronią się, że dane są "anonimowe" – ale łączenie danych może zdemaskować tożsamość.

### Obraz 188: Infekcja w KNF
Slajd pokazuje **zainfekowany kod** na stronie KNF:
- Kod przekierowuje na złośliwe serwery (np. w Chinach).
- Policja Olsztyn zidentyfikowała infekcję.

**Kluczowa informacja**: Serwisy rządowe też są podatne – ataki mogą pochodzić z zewnętrznych źródeł.

## Bezpieczeństwo Systemów
### Obraz 189: Słabe Punkty Systemu
Slajd przedstawia **słabe punkty systemu informacyjnego**:
- **Procesor**: Awaria, kradzież danych.
- **Linie komunikacyjne**: Podsłuch, przestępcy.
- **Użytkownicy**: Identyfikacja, modyfikacja programów.

**Kluczowa informacja**: Bezpieczeństwo wymaga ochrony wszystkich elementów systemu – od sprzętu po użytkowników.

### Obraz 190: Zarządzanie Ryzykiem
Slajd pokazuje **diagram zarządzania ryzykiem**:
- **Zagrożenie** wykorzystuje **podatność**.
- **Działanie** redukuje **ryzyko**.
- **Wartość informacji** zwiększa ryzyko.

**Kluczowa informacja**: Analiza ryzyka pomaga ustalić, gdzie inwestować w bezpieczeństwo.

### Obraz 191: Usługi Bezpieczeństwa według Modelu OSI
Slajd listuje **usługi bezpieczeństwa** (np. uwierzytelnianie, poufność) w poszczególnych warstwach modelu OSI (1-7).

**Kluczowa informacja**: Bezpieczeństwo powinno być implementowane na wszystkich warstwach – nie tylko na aplikacji.

## Podsumowanie
Wykład podkreśla, że **Big Data** to potężne narzędzie, ale niesie ryzyko (śledzenie, podatności, socjotechnika). Kluczowe wnioski:
- Dane są cenne – firmy i rządy chcą je gromadzić.
- Bezpieczeństwo wymaga analizy wszystkich warstw (technologia, procedury, użytkownicy).
- Socjotechnika to zagrożenie – należy znać reguły, by się bronić.
- Ciasteczka, trackery i sieci społecznościowe to źródła danych – należy je kontrolować.

**Ostatnia uwaga**: Użytkownicy powinni dbać o prywatność (np. czyszczenie ciasteczek), a firmy o bezpieczeństwo (np. testowanie oprogramowania). Technologia ewoluuje – trzeba trzymać rękę na pulsie.