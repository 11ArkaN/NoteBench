# GLM-4.6 - Run 3

Token count: 4963
Word count: 1779
Character count: 13945

---



# Notatka z Wykładu: Big Data, Bezpieczeństwo i Społeczne Implikacje Technologii  
*Przygotowana na podstawie transkrypcji i slajdów, z uwzględnieniem kontekstu i dodatkowych wyjaśnień*


## Wprowadzenie: Big Data jako Narzędzie Transformacji  
Big Data to zbiory danych o ogromnej objętości, prędkości i zróżnicowaniu, które można analizować, aby uzyskać wartościowe informacje. Wykorzystuje się je do optymalizacji usług (np. szybkości serwisów), pozycjonowania produktów (nawet tych, które jeszcze nie powstały) oraz monitorowania cyklu życia oprogramowania. Kluczowe jest, że dane pochodzą z wielu źródeł: mediów społecznościowych, wyszukiwarek, systemów fiskalnych i interakcji użytkowników. Celem jest wykorzystanie tych danych do podejmowania lepszych decyzji biznesowych i technologicznych.


### 1. Analiza Społeczności w Mediach Społecznościowych (Obraz 159, 160)  
Wykład rozpoczyna się od analizy struktur społecznościowych w serwisie Twitter, ilustrowanej przez dwa slajdy:  
- **Obraz 159: Support Network (Sieć Wsparcia)**:  
  Struktura, gdzie główny konta (np. *DellCares*) pełni rolę "huba", łącząc się z wieloma "spokes" (użytkownikami). Użytkownicy otrzymują odpowiedzi od huba, ale nie komunikują się ze sobą bezpośrednio. Taka sieć jest typowa dla serwisów wsparcia klienta – np. gdy użytkownicy zgłaszają problemy, a firma odpowiada centralnie.  
- **Obraz 160: Broadcast Network (Sieć Nadawcza)**:  
  Struktura, gdzie "hub" (np. nadawca) jest otoczony "spokes", którzy retweetują jego treści, ale nie łączą się ze sobą. Grupy użytkowników mogą dyskutować o hubie, ale nie ze sobą. Ilustruje to, jak informacje rozprzestrzeniają się w mediach społecznościowych (np. kampanie marketingowe).  

Te struktury pomagają zrozumieć, jak dane przepływają między użytkownikami i jak firmy mogą wykorzystać te sieci do targetowania reklam lub zbierania informacji o preferencjach.


### 2. Wyszukiwanie Obrazów i Algorytmy (Obraz 161)  
Kolejny slajd (Obraz 161) pokazuje interfejs DARPA (Defense Advanced Research Projects Agency) do wyszukiwania obrazów według cech. Algorytm pozwala na:  
- **Grupowanie obrazów**: Na podstawie obiektów (np. samochody, zwierzęta) system automatycznie kategoryzuje zdjęcia.  
- **Wyszukiwanie wizualne**: Użytkownik może znaleźć obrazy podobne do podanego (np. "pokaż wszystkie zdjęcia psów").  

To pokazuje, jak technologia może analizować wizualne dane, co jest kluczowe dla identyfikacji obiektów (np. w systemach bezpieczeństwa, marketingu czy medycynie).


### 3. Systemy Fiskalne i Dane: Kontrola Podatkowa (Obraz 162-164)  
Wykład przechodzi do systemów fiskalnych, gdzie dane są kluczowe dla kontroli podatkowej:  
- **Obraz 162: Jednolity Plik Kontrolny (JPK)**:  
  JPK to plik, który firmy muszą przesyłać do Ministerstwa Finansów. Istnieje kilka typów JPK, w zależności od rodzaju danych:  
  - *JPK_KR*: Księgi rachunkowe  
  - *JPK_WB*: Wyciągi bankowe  
  - *JPK_MAG*: Magazyny  
  - *JPK_VAT*: Ewidencja zakupu i sprzedaży VAT  
  - *JPK_FA*: Faktury VAT  
  - *JPK_PKPIR*: Podatkowa księga przychodów i rozchodów  
  - *JPK_EWP*: Ewidencja przychodów  
  - *JPK_SF*: Sprawozdania finansowe  
  - *JPK_VDEK*: Nowy plik zastępujący *JPK_VAT* od 2020 roku (dla elektronicznych deklaracji VAT).  

  Mankamentem pierwotnego JPK było to, że przesyłano go raz na miesiąc – brakowało weryfikacji w czasie rzeczywistym. Dlatego powstał system KSeF (Kasa Serwisów Elektronicznych), który w czasie rzeczywistym wysyła faktury do Ministerstwa Finansów.  
- **Obraz 163: Jutro Może Zaskoczyć?**:  
  Ilustruje przykład cen czekolady dla dwóch klientów:  
  - Klient A: 6 zł (tańsza cena)  
  - Klient B: 10 zł (droższa cena)  

  Różnica wynika z danych, które klienci "sprzedali" (np. poprzez PIT). Wykład sugeruje, że Ministerstwo Finansów może w przyszłości wykorzystać dane do weryfikacji, czy klienci nie wykonują pracy poprzez sprzedaż danych (np. poprzez analizę transakcji i PIT).  
- **Obraz 164: E-paragon**:  
  Opisuje e-paragon jako usługę e-administracji, która pozwala na wydawanie paragonów elektronicznych. Ministerstwo Finansów nie śledzi procesu, ale dane z e-paragonów mogą być wykorzystane do analiz (np. do uszczelnienia systemu podatkowego).  

Te slajdy pokazują, jak dane fiskalne są kluczowe dla kontroli podatkowej i jak mogą wpływać na ceny produktów – nawet na poziomie indywidualnym.


### 4. Struktura Stron Internetowych i Reklama Online (Obraz 165-170)  
Następnie wykład omawia, jak strony internetowe są zbudowane i jak działa reklama online:  
- **Obraz 165: Struktura Strony Internetowej**:  
  Typowa struktura strony (główna, oferta, sklep, blog, FAQ) z ikonami reprezentującymi sekcje. Ilustruje, jak dane przepływają między sekcjami (np. użytkownik przechodzi z oferty do sklepu).  
- **Obraz 166: Ustalanie Profilu Klienta (Look-Alike)**:  
  Proces tworzenia profilu klienta, który jest "podobny" do istniejących użytkowników:  
  1. **Reklamodawca**: Znaczy klienta (np. z bazy CRM).  
  2. **Agencja medialna**: Tworzy profil (np. płeć, wiek, zainteresowania).  
  3. **DSP (Demand-Side Platform)**: Licytuje reklamę na giełdzie.  
  4. **Broker danych**: Dostarcza informacje o profilu.  

  Cel: Znaleźć nowych klientów podobnych do tych, którzy już kupili.  
- **Obraz 167: Proces Reklamy Online**:  
  Pokazuje, jak użytkownik przegląda stronę:  
  - Użytkownik → Przeglądarka → Strona internetowa (wydawca) → Serwer reklamowy → Platforma podażowa (SSP).  

  Dane (np. ciasteczka) są zbierane przez serwer reklamowy i przesyłane do SSP.  
- **Obraz 168: Licytacja Reklam (Real-Time Bidding)**:  
  Wyjaśnia, że SSP przesyła dane użytkownika (identyfikator, płeć, lokalizacja) na giełdę reklam. DSP licytuje reklamę, a DMP (Data Management Platform) zarządza danymi. Cena reklamy zależy od dopasowania (np. jeśli użytkownik jest zainteresowany sportem, cena rośnie).  
- **Obraz 169: Giełda Reklam**:  
  Pokazuje współpracę między SSP, DSP, agencją medialną i brokerem danych. Cel: Wyświetlić reklamę, która jest najbardziej odpowiednia dla użytkownika.  
- **Obraz 170: Synchronizacja Ciasteczek (Cookie Syncing)**:  
  Wyjaśnia, jak ciasteczka są synchronizowane między SSP a DSP, aby identyfikować użytkownika w kolejnych licytacjach. Po zakończonej licytacji identyfikator użytkownika trafia do "zwycięzcy", który może go rozpoznać w przyszłości.  

Te slajdy pokazują, jak reklama online działa w czasie rzeczywistym, wykorzystując dane użytkowników do targetowania – nawet w 200 milisekund.


### 5. Ciasteczka i DNS: Techniczne Aspekty Śledzenia (Obraz 171-173)  
Wykład omawia techniczne aspekty zbierania danych:  
- **Obraz 171: Standardy Ciasteczek (RFC 2965)**:  
  Opisuje, jak ciasteczka działają w protokole HTTP. Są to małe pliki przechowywane na urządzeniu użytkownika, które śledzą jego aktywność (np. odwiedzone strony). Kluczowe jest, że ciasteczka mogą być wykorzystane do profilowania – nawet jeśli użytkownik nie podaje danych.  
- **Obraz 172: Ciasteczka DNS**:  
  Wyjaśnia, że ciasteczka są również używane w DNS (Domain Name System), co może być niebezpieczne, ponieważ DNS jest kluczowy dla działania internetu. Atakujący mogą wykorzystać ciasteczka DNS do śledzenia użytkowników.  
- **Obraz 173: Przykład Ciasteczka DNS w Wiresharku**:  
  Pokazuje, jak ciasteczko DNS jest przesyłane w sieci. To ilustruje, jak atakujący mogą przechwycić dane użytkownika poprzez modyfikację DNS.  

Ciasteczka są kluczowe dla reklam online, ale również stanowią ryzyko dla prywatności – dlatego warto je czyścić (np. po zamknięciu kart przeglądarki).


### 6. Śledzenie Użytkowników na Stronach Rządowych i Zdrowotnych (Obraz 178)  
Obraz 178 listuje firmy, które śledzą użytkowników na stronach rządowych i zdrowotnych (np. *acuityplatform.com*, *google.com*, *facebook.com*). Wykład podkreśla, że nawet publiczne serwisy wykorzystują trackery do zbierania danych – co jest problematyczne, ponieważ dotyczy wrażliwych informacji (np. HIV, ciąża).  

To pokazuje, jak dane publiczne są wykorzystywane do celów komercyjnych, często bez wiedzy użytkowników.


### 7. Wrażliwe Dane i Śledzenie (Obraz 181)  
Obraz 181 pokazuje zapytania użytkowników o wrażliwe tematy (HIV, ciąża, choroby psychiczne) w różnych krajach (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy). Wykład wyjaśnia, że publiczne serwice często śledzą te dane, co narusza prywatność użytkowników.  

Na przykład, użytkownik, który szuka informacji o HIV, może otrzymać reklamy związane z chorobami wenerycznymi – co może być krzywdzące.


### 8. Socjotechnika: Manipulacja Psychologiczna (Obraz 185-190)  
Socjotechnika to wykorzystanie psychologii do manipulacji użytkownikami. Wykład omawia:  
- **Obraz 185-186: Przedsądowe Wezwanie do Zapłaty (BitTorrent)**:  
  Pokazuje, jak firma *Lex Superior* wysyłała wezwania do zapłaty za nielegalne udostępnianie treści w sieci BitTorrent. To przykład, jak dane z sieci BitTorrent są wykorzystywane do ścigania użytkowników.  
- **Obraz 190: Fundamentalne Reguły Socjotechniczne**:  
  Siedem reguł, które manipulatorzy wykorzystują:  
  1. **Wzajemność**: Chęć odwdzięczenia się za pomoc (np. darmowy produkt w sklepie).  
  2. **Konsekwencja**: Dążenie do realizacji celu (np. kontynuowanie akcji, nawet jeśli jest niebezpieczna).  
  3. **Dowód Społeczny**: Ufanie opinii innych (np. "wszyscy kupują ten produkt").  
  4. **Sympatia**: Uleganie osobom, które lubimy (np. aktorzy w reklamach).  
  5. **Autorytet**: Ufanie ekspertom (np. "lekarz poleca ten lek").  
  6. **Niedostępność**: Wartość tego, co jest trudno dostępne (np. limitowana edycja produktu).  
  7. **Wartość**: Dążenie do maksymalizacji zysku (np. tanie oferty, które wydają się korzystne).  

Te reguły są wykorzystywane w atakach (np. fałszywych mailach czy telefonach), gdzie atakujący starają się zmusić użytkownika do działania w pośpiechu.


### 9. Komunikacja Niewerbalna: Jak Systemy Czytają Nasze Ciało (Obraz 191, 194)  
Wykład omawia, jak systemy interpretują komunikację niewerbalną:  
- **Obraz 191: Komunikacja Interpersonalna**:  
  Rozróżnia komunikację werbalną (słowa) i niewerbalną (gesty, mimika, kontakt wzrokowy). Komunikacja niewerbalna jest kluczowa, ponieważ nawet jeśli użytkownik mówi coś innego, jego ciało może zdradzić prawdę.  
- **Obraz 194: Analiza Mimiki**:  
  Pokazuje, jak systemy (np. *Face.Front*) analizują mimikę twarzy, aby zrozumieć emocje użytkownika (np. złość, radość). To ilustruje, jak technologia może czytać niewerbalne sygnały – nawet jeśli użytkownik próbuje się zamaskować.  

Kamerki w urządzeniach (np. smartfony, komputery) zbierają te dane, a algorytmy interpretują je – co może wpływać na stan emocjonalny użytkownika (np. reklamy, które wywołują stres).


### 10. Podatności i Błędy: Przypadki Zabezpieczeń (Obraz 195-207)  
Wykład omawia różne podatności i przypadki:  
- **Obraz 195: Podatności**:  
  Lista podatności (wirusy, phishing, błędy konfiguracyjne, szpiegostwo). Pokazuje, że podatności mogą wystąpić w technologii, procedurach lub użytkownikach.  
- **Obraz 200-203: Przypadek BZ WBK**:  
  Bank zmienił ustawienia autoryzacji, co pozwoliło na transakcje bez potwierdzenia (np. przelewy do 10 000 zł). To błąd informatyka, który nie sprawdził ustawień – co doprowadziło do kradzieży pieniędzy z kont klientów.  
- **Obraz 205-206: Przypadek mBanku**:  
  Strona banku zawierała tracker zewnętrzny (*get.2u.pl*), co pozwoliło na śledzenie użytkowników. To naruszenie bezpieczeństwa, ponieważ tracker był umieszczony na stronie zalogowanej.  
- **Obraz 207: Przypadek KNF**:  
  Serwer KNF był zainfekowany, co pozwoliło na przechwycenie danych przez serwery w Chinach. To pokazuje, jak podatności w systemach rządowych mogą prowadzić do naruszeń.  

Te przypadki pokazują, jak błędy ludzkie i techniczne prowadzą do naruszeń bezpieczeństwa – nawet w dużych instytucjach.


### 11. Bezpieczeństwo i Zarządzanie Ryzykiem (Obraz 211-213)  
- **Obraz 211: Słabe Punkty Systemu**:  
  Pokazuje, gdzie mogą wystąpić naruszenia (procesor, linie komunikacyjne, użytkownicy, programiści). Kluczowe jest, że każdy element systemu może być podatny.  
- **Obraz 212: Zarządzanie Ryzykiem**:  
  Wyjaśnia, że ryzyko wynika z:  
  - **Zagrożeń**: Czymś, co może zaszkodzić (np. wirus).  
  - **Podatności**: Słabości, które można wykorzystać (np. błąd konfiguracyjny).  
  - **Wartości Danych**: Im więcej danych są warte, tym większe ryzyko.  

  Działania (np. zabezpieczenia) redukują ryzyko.  
- **Obraz 213: Warstwy Bezpieczeństwa (ISO/OSI)**:  
  Pokazuje, jak zabezpieczenia można implementować na różnych warstwach modelu ISO/OSI (np. aplikacja, sieć, fizyczna). Najłatwiej jest zabezpieczyć na warstwie aplikacji, ale kluczowe jest podejście wielowarstwowe.  

Bezpieczeństwo wymaga podejścia holistycznego – nie tylko technicznego, ale też proceduralnego i ludzkiego.


## Podsumowanie: Kluczowe Uwagi  
Wykład pokazuje, jak big data i technologie wpływają na nasze życie – od reklam online po systemy fiskalne. Kluczowe wnioski:  
1. **Dane są cenne**: Firmy i rządy chcą zbierać jak najwięcej danych, nawet wrażliwych.  
2. **Socjotechnika jest realna**: Manipulacja psychologiczna jest powszechna – trzeba być świadomym reguł, które atakujący wykorzystują.  
3. **Bezpieczeństwo wymaga uwagi**: Błędy ludzkie i techniczne prowadzą do naruszeń – trzeba stosować zabezpieczenia wielowarstwowe.  
4. **Prywatność jest zagrożona**: Nawet publiczne serwisy śledzą dane – warto dbać o swoją prywatność (np. czyścić ciasteczka, używać VPN).  

Jako przyszła kadra techniczna, należy trzymać rękę na pulsie – ewolucja technologii wymaga ciągłej nauki i adaptacji.  

---  
*Notatka została przygotowana z uwzględnieniem transkrypcji i slajdów, z dodatkowymi wyjaśnieniami dla lepszej zrozumiałości.*