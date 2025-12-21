# Deepeek V3.2 Thinking - Run 3

Token count: 7507
Word count: 2587
Character count: 20702

---

# **Notatka z wykładu: Big Data, bezpieczeństwo danych, socjotechnika i zarządzanie ryzykiem**

---

## **Wprowadzenie do Big Data i przetwarzania danych**

Wykład rozpoczął się od omówienia koncepcji **Big Data** – czyli ogromnych zbiorów danych, które są zbierane, przechowywane i analizowane w celu wyciągania wniosków, optymalizacji procesów oraz podejmowania decyzji. Dane te pochodzą z różnych źródeł: mediów społecznościowych, transakcji finansowych, czujników, logów systemowych, zachowań użytkowników w internecie i wielu innych.

**Dlaczego Big Data jest ważne?**  
Ponieważ pozwala na:
*   **Optymalizację serwisów i usług:** np. szybsze ładowanie stron, lepsze dopasowanie treści.
*   **Analizę sprzężenia zwrotnego z mediów społecznościowych i wyszukiwarek:** firmy mogą testować pomysły na produkty jeszcze przed ich wytworzeniem, obserwować reakcje i dostosowywać strategię.
*   **Prognozowanie popytu i ustalanie cen:** na podstawie reakcji można oszacować skalę produkcji i optymalną cenę w danym regionie.
*   **Monitorowanie cyklu życia oprogramowania:** feedback od użytkowników pomaga w szybkim wykrywaniu i naprawianiu błędów, zwłaszcza krytycznych, które wpływają na działanie systemu.

**Przykład praktyczny:** Wyszukiwarki obrazów (jak Yandex czy Google) wykorzystują Big Data do indeksowania i wyszukiwania zdjęć na podstawie ich zawartości. Algorytmy rozpoznają obiekty na obrazach i potrafią znaleźć podobne.

**Slajd: BIG DATA - przetwarzanie danych** [Slajd: BIG DATA - przetwarzanie danych]

---

## **Struktury społecznościowe w mediach społecznościowych (na przykładzie Twittera)**

Wykładowca przedstawił dwie główne struktury społecznościowe obserwowane w sieciach takich jak Twitter.

### **1. Sieć Wsparcia (Support Network / Outward Hub and Spoke)**
[Slajd: Support Network or Outward Hub and Spoke Twitter Community Structure]
*   **Struktura:** Centralną rolę pełni konto-hub (np. konto wsparcia firmy, jak `@DellCares`). To konto odpowiada na wpisy wielu użytkowników („szprych”), ale ci użytkownicy nie wchodzą ze sobą w interakcje.
*   **Małe, gęste grupy:** Część użytkowników jest ze sobą połączona i prowadzi własne rozmowy na temat huba (np. o centrum wsparcia Della).
*   **Izolaci (Isolates):** Użytkownicy, którzy używali słów kluczowych, ale nie zostali zaangażowani przez konto wsparcia ani innych.
*   **Źródło:** Badanie Pew Research Center z 2013 roku dotyczące sieci Twittera wokół haseł `delllistens` i `dellcares`.

### **2. Sieć Nadawcza (Broadcast Network)**
[Slajd: Broadcast Network Twitter Community Structure]
*   **Struktura:** Centralny hub (np. konto mediów, organizacji) jest otoczony przez wiele „szprych” – użytkowników, którzy retweetują materiał huba, ale nie wchodzą ze sobą w interakcje. Stanowią oni publiczność nadawcy.
*   **Widoczność poza „stałymi bywalcami”:** Izolaci wskazują, że przekaz trafia do szerszego grona.
*   **Gęste podgrupy:** Powstają małe, połączone społeczności, które chcą dyskutować między sobą na temat huba.
*   **Źródło:** Analiza sieci użytkowników Twittera dyskutujących o `#MillNetrade` w 2013 r.

**Wnioski:** Mapowanie takich sieci jest przykładem analizy Big Data, która pozwala zrozumieć dynamikę komunikacji, wpływ kont i sposób rozprzestrzeniania się informacji.

---

## **Jednolity Plik Kontrolny (JPK) i cyfryzacja fiskalna**

### **Czym jest Jednolity Plik Kontrolny (JPK)?**
[Slajd: Jednolity Plik Kontrolny]
To ustandaryzowany, elektroniczny format przekazywania danych księgowych i podatkowych do Ministerstwa Finansów. Został wprowadzony, aby uszczelnić system podatkowy i ułatwić kontrolę.

**Kto musi go stosować?** Wszystkie przedsiębiorstwa: mikro, małe, średnie i duże.

**Rodzaje plików JPK (według art. 193a ordynacji podatkowej):**
*   **JPK_KR:** dane z ksiąg rachunkowych.
*   **JPK_WB:** dane z wyciągów bankowych.
*   **JPK_MAG:** dane magazynowe.
*   **JPK_VAT:** dane z ewidencji VAT.
*   **JPK_FA:** dane o fakturach VAT.
*   **JPK_PKPIR:** dane z podatkowej księgi przychodów i rozchodów.
*   **JPK_EWP:** dane z ewidencji przychodów.
*   **JPK_SF:** elektroniczne sprawozdania finansowe.
*   **JPK_VDEK:** (obecnie **KSeF**) – system mający zastąpić JPK_VAT i deklarację VAT, umożliwiający przesyłanie faktur w czasie rzeczywistym.

**Ewolucja i znaczenie:** Początkowo JPK przesyłano miesięcznie, co utrudniało kontrolę w czasie rzeczywistym. Rozwój systemu doprowadził do powstania **Krajowego Systemu e-Faktur (KSeF)**, który pozwala na natychmiastowe przesyłanie faktur do MF. Daje to Ministerstwu możliwość śledzenia przepływu towarów i uszczelniania systemu podatkowego.

### **E-paragon**
[Slajd: E-paragon]
To elektroniczny odpowiednik paragonu fiskalnego, będący częścią projektu e-administracji.
*   **Korzyści:** Wygoda (brak konieczności drukowania), oszczędność czasu, mniej papieru, ograniczenie kontaktów (ważne w czasie pandemii).
*   **Wybór klienta:** Klient może zdecydować, czy chce paragon papierowy, czy elektroniczny.
*   **Znaczenie danych:** Dane z e-paragonów są niezwykle cenne dla sklepów, banków, firm marketingowych, a także dla państwa. Precyzyjne dane o zakupach pozwalają na głębokie profilowanie konsumentów.

**Slajd: BIG DATA - możliwości - jutro może zaskoczyć?**
[Slajd: BIG DATA - możliwości - jutro może zaskoczyć?]
Wykładowca przedstawił hipotetyczny scenariusz sprzed 6 lat: klient A kupuje czekoladę za 6 zł, a klient B za 10 zł. Różnica 4 zł może wynikać z „upustu” za udostępnienie danych lub wykonanie „pracy” polegającej na byciu przedmiotem profilowania. Wykładowca spekulował, że w przyszłości MF mogłoby uznać taką różnicę cenową za przychód klienta A i opodatkować, argumentując, że klient „sprzedał” swoje dane lub wykonał pracę. Choć na razie to teoria, pokazuje, jak daleko może sięgać interpretacja szczegółowych danych transakcyjnych.

---

## **Śledzenie użytkowników, Real-Time Bidding i świat reklamy online**

### **Użytkownik jako towar**
Wchodząc na stronę internetową, w ciągu około **200 milisekund** odbywa się aukcja naszego profilu. Proces ten nazywa się **Real-Time Bidding (RTB)** – licytacja w czasie rzeczywistym.

**Slajd: LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)**
[Slajd: LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)]
**Główne podmioty w ekosystemie RTB:**
1.  **DMP (Data Management Platform):** Broker danych. Zbiera i profiluje dane o użytkownikach z wielu źródeł (ciasteczka, logowania, zachowania).
2.  **SSP (Supply-Side Platform):** Reprezentuje wydawcę (właściciela strony). Oferuje miejsce reklamowe na aukcję.
3.  **DSP (Demand-Side Platform):** Reprezentuje reklamodawcę. Uczestniczy w aukcji, aby kupić miejsce reklamowe dla odpowiedniego użytkownika.
4.  **Giełda reklam (Ad Exchange):** Platforma, na której odbywa się aukcja.

**Co jest licytowane?** Możliwość wyświetlenia reklamy **konkretnemu użytkownikowi** w danym momencie na danej stronie.

**Jakie dane są używane?** Zapytanie na giełdę zawiera m.in.:
*   Identyfikator użytkownika (np. z ciasteczka)
*   Płeć, rok urodzenia (jeśli znane)
*   Adres IP i lokalizacja
*   Zainteresowania (na podstawie historii przeglądania)
*   Referer (adres strony, z której przyszedł użytkownik) lub fraza wyszukiwania

**Slajd: USYALANE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)**
[Slajd: USYALANE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)]
Reklamodawca określa profil idealnego klienta. Agencja mediowa i DMP używają danych z CRM do znalezienia użytkowników o podobnych cechach (**look-alike modeling**). Na tej podstawie tworzone są wytyczne do targetowania reklam.

### **Rola ciasteczek (cookies) i synchronizacja**
**Ciasteczka (cookies)** to małe pliki zapisywane przez przeglądarkę, które pozwalają stronom rozpoznawać użytkownika i śledzić jego aktywność.

**Slajd: SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)**
[Slajd: SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)]
Po aukcji, identyfikator użytkownika trafia do zwycięskiego DSP. Aby inne platformy (DMP, inne DSP) też mogły go rozpoznać w przyszłości, odbywa się **synchronizacja ciasteczek**. Polega ona na wymianie identyfikatorów między różnymi podmiotami za pomocą przekierowań w przeglądarce użytkownika. Dzięki temu powstaje bogatszy, wspólny profil użytkownika.

**Slajd: HTTP Cookie.standard (RFC 6265)**
[Slajd: HTTP Cookie.standard]
To dokument IETF definiujący standard ciasteczek HTTP. Omawia ich składnię, semantykę, wymagania dotyczące przechowywania oraz kwestie prywatności i bezpieczeństwa (np. ciasteczka stron trzecich).

**Ciasteczka DNS (DNS Cookies) – RFC 7873**
[Slajd: Domain Name System (DNS) Cookies]
Ciasteczka nie są domeną tylko HTTP. Protokół DNS również używa mechanizmu ciasteczek (DNS Cookies) jako lekkiej metody zabezpieczenia transakcji DNS przed atakami typu denial-of-service czy zatruwaniem cache’u. Ciasteczko DNS jest przesyłane w formie binarnej w zapytaniach i odpowiedziach DNS.

### **Zaawansowane metody śledzenia: piksel śledzący**
[Slajd zawierający informacje o pliku GIF 1x1 piksel]
Niektóre metody śledzenia są bardzo dyskretne. **Piksel śledzący** to przezroczysty obrazek o rozmiarze 1x1 piksela (np. w formacie GIF), osadzony w treści strony lub e-maila. Gdy przeglądarka ładuje ten piksel, wysyła żądanie do serwera trackerów, ujawniając adres IP użytkownika, czas, stronę źródłową itp. Jeden piksel (44 bajty) może identyfikować użytkownika dla jednego serwisu. Wiele takich pikseli może mapować całą aktywność na stronie.

**Wykładowca podał przykład:** Nawet serwisy zajmujące się bezpieczeństwem (jak Niebezpiecznik.pl) mogą używać takich mechanizmów telemetrii, często nieinformując o tym wprost użytkowników.

### **Skala śledzenia: raport o trackerach na serwisach publicznych**
[Slajd: Sites – serwisy w sieci (lista trackerów)]
Wykładowca wspomniał o raporcie (prawdopodobnie z 2019 r.), który badał obecność trackerów na **rządowych i publicznych serwisach zdrowotnych** w całej Europie. Raport ujawnił, że na stronach zawierających wrażliwe informacje (o HIV, ciąży, zdrowiu psychicznym, nowotworach) instalowane były trackery firm zewnętrznych (Google, Facebook, DoubleClick, ScorecardResearch i wiele innych). Oznacza to, że pieniądze publiczne finansują profilowanie obywateli, a ich wrażliwe dane zdrowotne mogą być nieświadomie udostępniane korporacjom reklamowym. Wykładowca zaznaczył, że Polska nie brała udziału w tym raporcie, ale problem jest równie powszechny.

---

## **Socjotechnika i inżynieria społeczna**

Socjotechnika to manipulacja ludźmi w celu nakłonienia ich do ujawnienia informacji lub wykonania określonych działań, często z pogwałceniem procedur bezpieczeństwa. Wykorzystuje słabości ludzkiej psychiki, a nie luki w oprogramowaniu.

**Slajd: SOCJOTECHNIKA - zagadnienia podstawowe / PRZEDSĄDOWE WEZWANIE DO ZAPŁATY**
[Slajd: SOCJOTECHNIKA - zagadnienia podstawowe]
Wykładowca omówił przykład „listu hodowcy” – fałszywego przedsądowego wezwania do zapłaty za rzekome pobranie pliku w sieci BitTorrent. List nadany był przez fikcyjną „Kancelarię Prawa Własności Intelektualnej LEX SUPERIOR”. Chociaż firma istniała w KRS, jej nazwa miała wzbudzić autorytet („lex superior” = prawo nadrzędne). Celem było wyłudzenie 750 zł. Wykładowca sprawdził, że sprawa rzeczywiście trafiła na policję w Olsztynie, co pokazuje, jak przestępcy wykorzystują powolność systemu prawnego i strach odbiorcy. Kluczowe elementy ataku: presja czasu (7 dni), fałszywy autorytet, groźba konsekwencji prawnych.

### **7 fundamentalnych reguł socjotechnicznych**
[Slajd: Fundamentalne reguły socjotechniczne]
1.  **Reguła wzajemności:** Czujemy potrzebę odwzajemnienia otrzymanego dobra (pomocy, prezentu, ustępstwa). *Przykład: Darmowa próbka w markecie.*
2.  **Reguła konsekwencji (zaangażowania):** Po podjęciu decyzji lub publicznym zobowiązaniu, dążymy do bycia konsekwentnym. *Przykład: Po podpisaniu petycji chętniej damy na zbiórkę.*
3.  **Reguła dowodu społecznego:** W sytuacji niepewności patrzymy, jak zachowują się inni, i naśladujemy ich. *Przykład: Wybieramy restaurację, w której jest więcej ludzi. Głęboko zakorzeniona ewolucyjnie (bezpieczeństwo w stadzie).*
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy (atrakcyjne, podobne do nas, znajome). *Przykład: Reklamy z lubianymi celebrytami.*
5.  **Reguła autorytetu:** Ulegamy osobom postrzeganym jako autorytety (w mundurach, tytułach naukowych, stanowiskach). *Przykład: „Gadające głowy” w mediach, fałszywy policjant.* Sposobem na przełamanie jest zadawanie pytań i weryfikacja.
6.  **Reguła niedostępności:** Pożądanie rośnie, gdy coś jest rzadkie, limitowane lub trudno dostępne. *Przykład: „Ostatnie sztuki”, „oferta czasu ograniczonego”.*
7.  **Reguła wartości (maksymalizacji zysku):** Dążymy do uzyskania jak największej korzyści przy jak najmniejszym wysiłku. *Przykład: „Darmowy iPhone”, „wygraj milion”.*

**Pokaz wideo:** Wykładowca pokazał materiał, w którym dziennikarz na ulicy prosił ludzi o podanie PESEL-u. Gdy pytał wprost – odmawiali. Gdy zmienił taktykę na szybszą, z elementem rywalizacji („czy byłaby pani w stanie tak na szybko podać PESEL z pamięci?”) – niektórzy ulegali. Pokazuje to, jak połączenie presji czasu i reguł (autorytetu, dowodu społecznego) może wytrącić z równowagi i osłabić czujność.

### **Komunikacja interpersonalna w kontekście socjotechniki**
[Slajd: Komunikacja interpersonalna]
Ataki socjotechniczne wykorzystują nie tylko komunikację werbalną (słowa), ale też **niewerbalną**:
*   **Mimika, gesty, postawa ciała, kontakt wzrokowy, ton głosu.**
Wykładowca zaznaczył, że algorytmy AI są już szkolone w interpretacji tej komunikacji niewerbalnej (np. analiza mimiki przez kamerę). W przyszłości ataki mogą być kierowane nie tylko na systemy, ale na konkretnych pracowników, aby wywołać u nich określone stany emocjonalne (stres, zaufanie) prowadzące do ujawnienia informacji.

---

## **Podatności, czynnik ludzki i zarządzanie ryzykiem**

### **Podatności – szerokie spektrum**
[Slajd: PODATNOŚCI]
Podatność to słaby punkt, który może zostać wykorzystany do naruszenia bezpieczeństwa. Nie dotyczy tylko technologii!
*   **Technologiczne:** Wirusy, boty, luki w oprogramowaniu, błędy konfiguracji.
*   **Proceduralne:** Naruszenie przepisów, brak wiedzy, zaniedbania.
*   **Ludzkie (czynnik ludzki):** Inżynieria społeczna, błędy użytkowników, nieostrożność.

**Kluczowy wniosek:** Budowanie bezpieczeństwa musi uwzględniać wszystkie trzy obszary. Zabezpieczenie tylko technologii pozostawia ogromną lukę w postaci ludzi i procedur.

### **Czynnik ludzki – nieprzewidywalny element**
[Slajd: Piractwo - zarządzanie czynnikiem ludzkim z przymrużeniem oka]
Wykładowca przytoczył żartobliwą, ale trafną typologię „pracowników-piratów” opracowaną przez firmę Mediarecovery, ilustrującą różne postawy i zachowania, które mogą stanowić ryzyko:
*   **Aktualizator, Kompresor, Pedant:** Osoby gromadzące nielegalne oprogramowanie w sposób zorganizowany.
*   **Antysystemowy anarchista, Cichociemny guerilla:** Świadomie łamiący prawo, ukrywający działania.
*   **Maniakalny powielacz, Operator szalonej matrycy:** Kopiujący wszystko na masową skalę.
*   **No-life, Wesołek:** Skupieni na konkretnym typie treści (gry, rozrywka).

Pokazuje to, że **człowiek w systemie jest jego najsłabszym, ale i najbardziej zróżnicowanym ogniwem**. Polityka bezpieczeństwa musi brać pod uwagę ludzkie zachowania i motywacje.

**Przykłady incydentów z życia:**
1.  **Idea Bank:** Pracownik rozesłał wiadomość do klientów, używając pola „DW” (UDW – Ukryta Do Wiadomości) zamiast „UDW” (Ukryta Do Wiadomości), ujawniając wszystkim adresy e-mail wszystkich odbiorców. **Winę ponoszą:** czynnik ludzki (błąd pracownika) **i** czynnik technologiczny (system pocztowy powinien blokować lub ostrzegać przed takim użyciem pola „DW”).
2.  **Atak phishingowy na BZ WBK (2016):** Klienci dostawali maile podszywające się pod bank, z linkiem do fałszywej strony logowania. Strona była dobrze podrobiona, a atak był skuteczny, bo w tamtym czasie wiele transakcji nie wymagało jeszcze silnego uwierzytelnienia dwuskładnikowego.
3.  **Błąd konfiguracyjny BZ WBK (2015/2016):** Po aktualizacji systemu, domyślne ustawienie autoryzacji przelewów Przelewem24 zmieniono z wymagania kodu SMS/token na **brak wymagania** dla transakcji do 10 000 zł. Klienci nie byli świadomi tej zmiany. Był to błąd programistyczny i proceduralny (brak komunikacji, brak wyobraźni bezpieczeństwa – bezpieczniej było ustawić domyślnie wymaganie potwierdzenia).
4.  **Tracker w mBanku:** W części serwisu bankowego po zalogowaniu znaleziono kod trackerów firmy zewnętrznej (Gemius). Jest to niedopuszczalne, bo pozwala stronie trzeciej kojarzyć aktywność w banku z konkretnym użytkownikiem. Dane te mogłyby posłużyć np. do dyskryminacji cenowej.
5.  **Atak na stronę KNF:** Pliki udostępniane przez Komisję Nadzoru Finansowego były infekowane złośliwym kodem podczas pobierania, przekierowując połączenie przez serwery w Chinach. Pokazuje to, że nawet oficjalne, państwowe serwisy mogą stać się wektorami ataku.

**Slajd: Bezpieczeństwo - słabe punkty systemu obiegu informacji**
[Slajd: Bezpieczeństwo - słabe punkty systemu obiegu informacji]
Schemat pokazuje, jak podatności mogą występować na każdym etapie obiegu informacji i w każdej roli (operator, programista, użytkownik, konstruktor). Np. personel sprzątający, zatrudniony poniżej kwalifikacji, może przeprowadzić rekonesans fizyczny w firmie.

### **Zarządzanie ryzykiem – podejście systemowe**
[Slajd: Związki w zarządzaniu ryzykiem]
Kluczem jest myślenie o bezpieczeństwie jako o zarządzaniu ryzykiem. Schemat (powiązany z normą PN-ISO/IEC 27001) ilustruje zależności:
*   **Aktywem jest INFORMACJA.** Ma ona **WARTOŚĆ** (dla firmy i na rynku).
*   Wartość informacji określa **WYMAGANIA ZABEZPIECZEŃ**.
*   **PODATNOŚĆ** to słaby punkt aktywu.
*   **ZAGROŻENIE** to potencjalne źródło incydentu, które może wykorzystać podatność.
*   **RYZYKO** to prawdopodobieństwo, że zagrożenie wykorzysta podatność, powodując stratę w wartości informacji.
*   **DZIAŁANIA** zabezpieczające (kontrolki) są wdrażane, aby **ZREDUKOWAĆ** ryzyko do akceptowalnego poziomu.

**Wniosek:** Jeśli koszt wykorzystania podatności (przeprowadzenia ataku) jest wyższy niż wartość informacji, atak prawdopodobnie nie będzie opłacalny. Dlatego ważne jest prawidłowe oszacowanie wartości aktywów.

**Przykład ataku spekulacyjnego:** Wykładowca zasugerował, że atak na Santander mógł mieć na celu nie tylko kradzież z kont, ale także wpływ na kurs akcji banku w kluczowym momencie (przed wyrażeniem zgody KE na przejęcie części akcji przez Erste Bank). Nawet niewielkie wahania przy transakcjach wartych miliardy euro mogą generować ogromne zyski.

---

## **Podsumowanie i wnioski**

1.  **Big Data zmienia wszystko:** Od marketingu, przez fiskus, po bezpieczeństwo. Jesteśmy nieustannie śledzeni, a nasze dane są cennym towarem. Jako przyszli specjaliści IT musimy rozumieć te procesy i ich konsekwencje etyczne, prawne i społeczne.
2.  **Bezpieczeństwo to nie tylko technologia:** To połączenie **technologii, procedur i ludzi (czynnika ludzkiego)**. Najsłabszym ogniwem jest najczęściej człowiek, na którego celują ataki socjotechniczne.
3.  **Socjotechnika jest skuteczna, bo wykorzystuje naszą naturę.** Znajomość jej reguł (wzajemność, autorytet, dowód społeczny) jest kluczowa do obrony. Należy zachować czujność, zwłaszcza pod presją czasu, i weryfikować żądania.
4.  **Podatności są wszędzie:** Mogą tkwić w kodzie, konfiguracji, procedurach lub ludziach. Zarządzanie bezpieczeństwem to ciągły proces identyfikacji ryzyk i wdrażania środków zaradczych.
5.  **Myślenie warstwowe:** Zabezpieczenia należy implementować na wielu warstwach (nie tylko aplikacji), zgodnie z modelem ISO/OSI. Jedna warstwa obrony może zawieść.
6.  **Wartość informacji napędza ataki:** Analiza ryzyka musi zaczynać się od identyfikacji najcenniejszych aktywów (danych) organizacji. To one wymagają najsilniejszej ochrony.

**Ostatnia refleksja wykładowcy:** W świecie cyfrowych tożsamości (e-dowód, aplikacje bankowe) utrata smartfona staje się katastrofą. Należy znać i przygotować procedury blokowania dostępu do kont (przez inne urządzenie, zaufane konto) **zanim** straci się telefon.

---
*Notatka sporządzona na podstawie transkrypcji wykładu, zintegrowana z treścią slajdów. Ma na celu wyjaśnienie kompleksowych zagadnień związanych z Big Data, bezpieczeństwem cyfrowym i psychologią ataku w sposób przystępny dla osób bez wcześniejszego przygotowania.*