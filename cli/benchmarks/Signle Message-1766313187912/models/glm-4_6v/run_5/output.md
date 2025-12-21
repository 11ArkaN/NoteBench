# GLM-4.6 - Run 5

Token count: 4986
Word count: 1779
Character count: 13707

---



# Szczegółowe Notatki z Wykładu: Big Data, Bezpieczeństwo i Społeczne Wpływy Technologiczne  

## Wstęp: Rola Danych w Ewolucji Technologicznej  
Wykład rozpoczyna się od analizy, jak **duże zbiory danych (Big Data)** przekształciły sposób, w jaki firmy, rządy i społeczeństwo funkcjonują. Kluczowe jest zrozumienie, że dane są dziś "złotem XXI wieku" – cennym zasobem, który determinuje decyzje biznesowe, polityczne i osobiste. Technologia ewoluowała od prostego tekstu (np. protokołu Gopher) do złożonych platform (np. WWW), a dziś dane są gromadzone, przetwarzane i monetyzowane na niespotykaną wcześniej skalę.  


### 1. Analiza Społecznych Sieci: Struktury Komunikacyjne (Image 159, 160)  
Wykład rozpoczyna analizę **struktur społecznych w mediach cyfrowych**, używając przykładów z Twittera.  

- **Image 159: Support Network or Outward Hub and Spoke Twitter Community Structure**  
  Ta struktura opisuje sieć, gdzie centralny "hub" (np. konto DellCares) łączy się z wieloma "spokes" (użytkownikami), którzy nie komunikują się bezpośrednio ze sobą. Hub odpowiada na zapytania, ale nie łączy użytkowników między sobą. "Izolaty" to użytkownicy, którzy używają słów kluczowych (np. "dellcares"), ale nie angażują się z hubem.  
  *Kluczowe wnioski*: Taka struktura jest typowa dla serwisów wsparcia klienta, gdzie firma centralizuje komunikację, ale użytkownicy nie tworzą społeczności.  

- **Image 160: Broadcast Network Twitter Community Structure**  
  Tutaj "hub" (np. nadawca) jest otoczony przez "spokes", którzy retweetują jego treści, ale nie łączą się ze sobą. "Izolaty" wskazują, że wiadomość nadawcy ma zasięg poza regularnymi odbiorcami. Gęściej powiązane grupy to małe społeczności dyskutujące o hubie.  
  *Kluczowe wnioski*: Struktura ta jest typowa dla influencerów lub marek, które chcą dotrzeć do szerokiej publiczności bez budowania relacji między użytkownikami.  


### 2. Przetwarzanie Danych Obrazowych: Algorytmy DARPA (Image 161)  
Wykład omawia, jak **algorytmy wyszukiwania obrazów** (np. DARPA) pozwalają na analizę danych wizualnych. Image 161 pokazuje interfejs, gdzie obrazy są grupowane według cech (np. koloru, kształtu).  
- *Jak to działa*: System indeksuje obrazy w sieci, umożliwiając wyszukiwanie podobnych treści. Przykłady: Yandex i Google pozwalają na wyszukiwanie "po obrazie" – użytkownik przesyła zdjęcie, a system znajduje podobne.  
- *Znaczenie*: Technologia ta jest używana w bezpieczeństwie (np. identyfikacja obiektów na zdjęciach) i marketingu (np. analizy konkurencji).  


### 3. Polityka Podatkowa i Dane: Jednolity Plik Kontrolny (JPK) (Image 162)  
Wykład przechodzi do **polskiej polityki podatkowej**, skupiając się na Jednolitym Pliku Kontrolnym (JPK) – systemie, który wymaga od firm przesyłania danych do Ministerstwa Finansów.  

- **Image 162: Jednolity Plik Kontrolny (JPK)**  
  Slajd wyjaśnia, że JPK jest obowiązkowy dla mikro-, małych, średnich i dużych firm. Typy JPK:  
  - JPK_KR: Księgi rachunkowe  
  - JPK_WB: Wyciągi bankowe  
  - JPK_MAG: Magazyny  
  - JPK_VAT: Ewidencja VAT  
  - JPK_VDEK: Nowy plik (od 2020 r.) zastępujący JPK_VAT i deklaracje VAT.  
- *Problem*: Początkowo JPK był przesyłany raz w miesiącu, co utrudniało weryfikację w czasie rzeczywistym. Dlatego powstał **KSeF** (Krajowy System e-Faktur), który w czasie rzeczywistym przesyła faktury do Ministerstwa Finansów.  
- *Znaczenie*: System ma "uszczelnić" podatki, ale budzi obawy o prywatność – rząd może teraz wglądać w transakcje w czasie rzeczywistym.  


### 4. Dynamiczne Ceny i Dane: Przykład Czekolady (Image 163)  
Wykład ilustruje, jak **dane są używane do dynamicznego ustalania cen**, używając przykładu czekolady:  
- Klient A kupuje czekoladę za 6 zł, Klient B za 10 zł (różnica 4 zł).  
- *Dlaczego?*: Klient A może być "uprzywilejowany" (np. ma lepszy profil w systemie).  
- *Konsekwencje*: Jeśli Ministerstwo Finansów zacznie analizować dane, może uznać, że różnica w cenie to "praca" klienta (sprzedaż danych), co wymagałoby opodatkowania.  
- *Image 163: Dynamiczne Ceny Czekolady*  
  Slajd pokazuje, jak dane transakcyjne mogą prowadzić do zmian w polityce podatkowej – "jutro może nas zaskoczyć".  


### 5. E-Paragon: Cyfrowa Rewolucja w Handlu (Image 164)  
Wykład omawia **e-paragon** – elektroniczny paragon fiskalny, projekt Ministerstwa Finansów i Rozwoju.  

- **Image 164: E-Paragon**  
  Slajd wyjaśnia, że e-paragon to wygodna usługa e-administracji, która pozwala na wybór między papierowym a elektronicznym paragonem. Ministerstwo nie śledzi procesu przesyłania, ale dane są gromadzone.  
- *Problem*: Dane z e-paragonów są bezcenne dla banków, marek i Big Techów (np. Google, Facebook), które chcą sprzedawać preferencje użytkowników.  
- *Znaczenie*: E-paragon to przykład, jak technologia może być użyta do monitorowania konsumentów – "dane są towarem".  


### 6. Struktura Stron Internetowych: Od Głównej do Sklepu (Image 165)  
Wykład analizuje, jak **strony internetowe są budowane**, używając mapy nawigacyjnej:  

- **Image 165: Struktura Strony Internetowej**  
  Slajd pokazuje, że strona główna łączy się z sekcjami: Oferta, O Firmie, Sklep, Blog, FAQ. Sklep dzieli się na podziały i produkty.  
- *Znaczenie*: Taka struktura jest kluczowa dla user experience (UX) – użytkownicy łatwo znajdują informacje, ale też dane o ich zachowaniach (np. które sekcje odwiedzają) są gromadzone.  


### 7. Reklama w Czasie Rzeczywistym: Aukcje Reklamowe (Images 166-170)  
Wykład przechodzi do **reklamy cyfrowej**, skupiając się na **real-time bidding (RTB)** – aukcjach reklamowych w czasie rzeczywistym.  

- **Image 166: Ustalanie Profilu Klienta (Look-Alike)**  
  Proces: Reklamodawca używa bazy klientów (CRM), by znaleźć "podobnych" użytkowników (look-alike) poprzez agencję medialną i brokera danych (DSP).  
- **Image 167: Przepływ Danych w Reklamie**  
  Użytkownik przegląda stronę → przeglądarka wysyła dane (ciasteczka) → strona internetowa łączy się z serwerem reklamowym → SSP (platforma podaży) organizuje aukcję.  
- **Image 168: Licytacja na Giełdzie Reklam**  
  SSP przesyła dane użytkownika (ID, płeć, lokalizacja) do giełdy. DSP (platforma popytu) licytuje, ile zapłaci za wyświetlenie reklamy. Koszt: ~$0.005 za kliknięcie.  
- **Image 169: Ekosystem Reklamy**  
  Diagram pokazuje relacje między SSP, DSP, agencją medialną, reklamodawcą i brokerem danych.  
- **Image 170: Synchronizacja Ciasteczek**  
  Po aukcji, DSP otrzymuje ID użytkownika, by go rozpoznać w przyszłych licytacjach.  

- *Kluczowe wnioski*: Reklama cyfrowa to złożony system, gdzie dane użytkownika są "towarem" – sprzedawane w 200 milisekundach. Ciasteczka (cookies) są kluczowe do śledzenia.  


### 8. Ciasteczka (Cookies): Standardy i Ryzyko (Images 171-174)  
Wykład omawia **ciasteczka** – małe pliki zapisywane na urządzeniach użytkowników, używane do śledzenia.  

- **Image 171: Standard HTTP Cookie (RFC 2965)**  
  Slajd pokazuje dokument IETF, który definiuje ciasteczka jako mechanizm przechowywania stanu w protokole HTTP.  
- **Image 172: Ciasteczka DNS**  
  Ciasteczka są również używane w DNS (systemie nazw domenowych) – przykład: Wireshark pokazuje ciasteczko przesyłane przez DNS.  
- **Image 173: Przykład DNS Cookie**  
  Wireshark przechwytuje ciasteczko z DNS, pokazując, jak serwery śledzą użytkowników.  
- **Image 174: Tracking Pixel (1x1 GIF)**  
  Slajd pokazuje 1x1 GIF z Niebezpiecznika – niewidoczny piksel, który śledzi użytkownika (adres IP, serwis).  

- *Ryzyko*: Ciasteczka pozwalają firmom na profilowanie użytkowników. Nawet jeśli użytkownik czyści przeglądarkę, strony mogą blokować dostęp lub atakować okienkami, by zmusić do akceptacji ciasteczek.  


### 9. Śledzenie na Stronach Rządowych: Dane Wrażliwe (Image 175)  
Wykład krytykuje, że **serwisy publiczne (finansowane z pieniędzy publicznych) śledzą użytkowników**, używając trackerów.  

- **Image 175: Trackery na Stronach Rządowych**  
  Slajd pokazuje listę firm śledzących użytkowników na stronach rządowych (np. NHS, Gov.uk). Trackery zbierają dane o HIV, ciąży, chorobach psychicznych.  
- *Problem*: Użytkownicy nie wiedzą, że ich dane wrażliwe są udostępniane – "nasze pieniądze idą na coś, na co byśmy nie chcieli".  


### 10. Inżynieria Społeczna: Reguły Psychologiczne (Images 176-179)  
Wykład przechodzi do **inżynierii społecznej** – techniki manipulacji, używane do wyłudzania danych lub nakłaniania do działania.  

- **Image 176: Wrażliwe Tematy na Stronach Rządowych**  
  Slajd pokazuje, jak trackery zbierają dane o HIV, ciąży, chorobach psychicznych – tematy, o których użytkownicy nie chcą rozmawiać.  
- **Image 177: Przedsiębiorcze Wezwanie do Zapłaty (Lex Superior)**  
  Slajd pokazuje fałszywe wezwanie do zapłaty od Lex Superior – firma używa socjotechniki, by wyłudzić pieniądze (750 zł) za rzekome naruszenie praw autorskich (BitTorrent).  
- **Image 178: Szczegóły Pisma Lex Superior**  
  Pismo twierdzi, że użytkownik użył "narzędzi popełnienia przestępstwa" (BitTorrent) i grozi karą. Policja w Olsztynie zbierała dane o użytkownikach.  
- **Image 179: Fundamentalne Reguły Socjotechniczne**  
  Wykład wyjaśnia 7 reguł:  
  1. **Wzajemności**: Chęć odwdzięczenia się za pomoc.  
  2. **Konsekwencji**: Angażowanie się w celu realizacji zadania.  
  3. **Dowodu Społecznego**: Ufanie, jeśli inni tak robią.  
  4. **Sympatii**: Uleganie osobom, które lubimy.  
  5. **Autorytetu**: Trudność przeciwstawiania się "mądrym" osobom.  
  6. **Niedostępności**: Wartość rzeczy wzrasta, jeśli jest trudno dostępna.  
  7. **Wartości**: Chęć maksymalizacji zysku.  

- *Przykład*: Fałszywe wezwanie do zapłaty używa reguły autorytetu (firma "Lex Superior" ma uwiarygodnić działanie) i reguły konsekwencji (groźba kary).  


### 11. Komunikacja Niewerbalna: AI i Mimika (Images 180-181)  
Wykład omawia, jak **technologia interpretuje komunikację niewerbalną** (głos, gesty, mimika).  

- **Image 180: Komunikacja Interpersonalna**  
  Slajd dzieli komunikację na werbalną (słowa) i niewerbalną (gesty, mimika).  
- **Image 181: Komunikacja Niewerbalna w Technice**  
  Slajd pokazuje, jak AI (np. Face.Front) analizuje mimikę twarzy, a algorytmy interpretują stan emocjonalny.  

- *Znaczenie*: Nawet jeśli użytkownik próbuje się zamaskować werbalnie, AI może odczytać jego emocje. Przykłady: Facebook używał algorytmów do kierowania użytkowników na porady psychiczne.  


### 12. Podatności i Błędy: Czynnik Ludzki (Images 182-188)  
Wykład podkreśla, że **podatności nie są tylko techniczne** – błędy popełniają ludzie (np. pracownicy) i procedury.  

- **Image 182: Typy Podatności**  
  Slajd listuje podatności: wirusy, phishing, włamania, błędy konfiguracji.  
- **Image 183: Typy Użytkowników (Mediarecovery)**  
  Slajd opisuje profile użytkowników:  
  - Aktualizator: Osoba aktualizująca oprogramowanie.  
  - Anarchista: Fan muzyki punk, włamujący się na strony.  
  - Cichociemny Guerilla: Użytkownik ukrywający działania.  
- **Image 184: Phishing BZ WBK**  
  Slajd pokazuje fałszywy email od BZ WBK, który prosi o weryfikację konta (link do sfałszowanej strony).  
- **Image 185: Szczegóły Phishingu BZ WBK**  
  Email twierdzi, że konto zostało zablokowane – link prowadzi do strony, która kradnie dane.  
- **Image 186: Tracker w mBanku**  
  Slajd pokazuje, że strona mBanku zawiera tracker (get.2u.pl) – naruszenie bezpieczeństwa, bo tracker pochodzi z zewnętrznego serwisu.  
- **Image 187: Odpowiedź mBanku**  
  Bank twierdzi, że dane były anonimowe, ale tracker mógł zbierać informacje o saldzie.  
- **Image 188: Infekcja KNF**  
  Slajd pokazuje, że plik z serwera KNF był zainfekowany – pracownik banku ściągnął plik przez serwery w Chinach.  

- *Kluczowe wnioski*: Błędy ludzkie (np. nieuwaga pracownika) i brak procedur (np. brak testowania oprogramowania) prowadzą do podatności.  


### 13. Bezpieczeństwo Systemów: Słabe Punkty i Zarządzanie Ryzykiem (Images 189-191)  
Wykład kończy się na **bezpieczeństwie systemów** – jak identyfikować i minimalizować ryzyko.  

- **Image 189: Słabe Punkty Systemu Informacyjnego**  
  Diagram pokazuje, że podatności występują w procesorze, liniach komunikacyjnych, centrum przełączającym i terminalach.  
- **Image 190: Zarządzanie Ryzykiem**  
  Slajd pokazuje, że ryzyko zależy od:  
  - Zagrożenia (np. atak hakerski)  
  - Podatności (np. błąd konfiguracji)  
  - Wartości danych (np. dane klientów są cenne)  
  - Działań (np. zabezpieczenia)  
- **Image 191: Warstwy Bezpieczeństwa (ISO/OSI)**  
  Slajd pokazuje, że bezpieczeństwo powinno być implementowane na wszystkich warstwach modelu ISO/OSI (np. warstwa aplikacji, sieci).  

- *Wniosek*: Bezpieczeństwo wymaga kompleksowego podejścia – nie wystarczy zabezpieczyć tylko jedną warstwę.  


## Podsumowanie: Kluczowe Wnioski  
Wykład podkreśla, że:  
1. **Dane są cennym zasobem** – używane do marketingu, polityki i kontroli.  
2. **Technologia ma dwie strony** – ułatwia życie, ale też pozwala na śledzenie i manipulację.  
3. **Czynnik ludzki jest kluczowy** – błędy pracowników i brak świadomości użytkowników prowadzą do podatności.  
4. **Bezpieczeństwo wymaga kompleksowego podejścia** – od technologii po procedury i edukację.  

Wykład zachęca do "trzymania ręki na pulsie" – śledzenia ewolucji technologii i dbania o prywatność.  


*Notatka została przygotowana na podstawie transkrypcji wykładu, z uwzględnieniem wszystkich slajdów i ich kolejności. Każdy slajd został opisany w kontekście treści wykładu, aby zapewnić zrozumienie bez wcześniejszej wiedzy.*