# Deepeek V3.2 Thinking - Run 4

Token count: 10127
Word count: 3638
Character count: 27987

---

# **Kompleksowa notatka z zajęć dotyczących Big Data, śledzenia w sieci, socjotechniki i bezpieczeństwa informacji**

## **Wstęp: Cel zajęć i kluczowe zagadnienia**

Zajęcia poświęcone są współczesnym wyzwaniom i możliwościom związanym z danymi (Big Data), ich przetwarzaniem, oraz szeroko pojętym bezpieczeństwem w cyberprzestrzeni. Głównym celem jest zrozumienie, w jaki sposób dane są gromadzone, analizowane i wykorzystywane – zarówno w celach komercyjnych (marketing, optymalizacja produktów), jak i przez instytucje państwowe. Równie istotna jest druga strona tego medalu: poznanie mechanizmów, za pomocą których jesteśmy jako użytkownicy śledzeni, oraz technik socjotechnicznych, które wykorzystują ludzką psychologię do osiągania określonych celów. Wreszcie, analizujemy słabe punkty systemów (podatności) i rolę czynnika ludzkiego w bezpieczeństwie. Notatka została stworzona tak, aby osoba bez wcześniejszej wiedzy w tych obszarach mogła zrozumieć wszystkie poruszane kwestie. Opiera się przede wszystkim na transkrypcji wykładu, a slajdy (udostępnione w formie pliku PDF) służą jako ilustracja omawianych tematów.

---

## **Część 1: Big Data – co to jest i jak się ją wykorzystuje?**

### **Podstawowa idea**
"Big Data" (duże zbiory danych) to nie tylko ogromna ilość informacji, ale przede wszystkim możliwość ich analizy w celu wyciągnięcia wniosków, przewidywania trendów i optymalizacji działań. Dane są dziś uważane za "surowiec" lub "złoże złota" XXI wieku.

### **Przykłady zastosowań**
Prowadzący podał kilka kluczowych przykładów:

1.  **Optymalizacja serwisów internetowych:** Duże zbiory danych służą do mierzenia, jak szybko użytkownik znajduje informacje na stronie (responsywność). Analiza tego pozwala udoskonalać interfejsy i poprawiać doświadczenia użytkownika.
2.  **Sprzężenie zwrotne z mediami społecznościowymi i wyszukiwarkami:** Zanim produkt fizyczny lub oprogramowanie zostanie wypuszczone na rynek, można przeprowadzić kampanię reklamową lub zapowiedź i zbierać reakcje (feedback) z sieci. Na podstawie tych danych można:
    *   Określić potencjalne zainteresowanie i skalę produkcji.
    *   Dostosować cenę do konkretnego regionu geograficznego.
    *   Przewidzieć i nadzorować "czas życia" produktu, zwłaszcza oprogramowania. Prowadzący podkreśla, że żadne oprogramowanie nie jest w 100% wolne od błędów w momencie premiery. Błędy (w tym dotyczące bezpieczeństwa) ujawniają się w trakcie użytkowania. Zbieranie zwrotnych informacji od klientów pozwala na szybkie reagowanie i wydawanie łat (poprawek), szczególnie w przypadku błędów krytycznych, które powodują np. zawieszanie się urządzeń.
3.  **Wyszukiwanie za pomocą obrazu:** Współczesne wyszukiwarki (jak Google czy Yandex) pozwalają na przeszukiwanie internetu na podstawie załadowanego zdjęcia. Algorytmy identyfikują obiekty na zdjęciu i znajdują podobne obrazy lub informacje z nimi związane. To przykład praktycznego wykorzystania przetwarzania dużych, indeksowanych zbiorów danych wizualnych.

**Slajd do zobrazowania:** Slajd 3 z pliku PDF zatytułowany "BIG DATA - DARPA - algorytm przeszukiwania zdjec wg. cech" odnosi się właśnie do zaawansowanych technik analizy obrazu, rozwijanych m.in. przez agencje rządowe.

---

## **Część 2: Państwo a dane – Jednolity Plik Kontrolny (JPK) i e-paragon**

### **Kontekst i ewolucja**
Prowadzący zaznacza, że slajd o JPK pochodzi sprzed lat (2018/2019), ale proces, który opisuje, wciąż ewoluuje i jest bardzo aktualny. Gromadzenie ogromnych ilości danych z różnych obszarów gospodarki wymusiło zmiany w prawie podatkowym.

### **Czym jest Jednolity Plik Kontrolny (JPK)?**
JPK to ustandaryzowany, elektroniczny zestaw danych, który przedsiębiorcy (mikro, mali, średni i duzi) są zobowiązani przesyłać do organów podatkowych. Jego celem jest usprawnienie i uszczelnienie kontroli podatkowych.

**Slajd do zobrazowania:** Slajd 4 z pliku PDF szczegółowo wymienia rodzaje JPK:
*   **JPK_KR** – dane z ksiąg rachunkowych.
*   **JPK_WB** – dane z wyciągów bankowych.
*   **JPK_MAG** – dane magazynowe.
*   **JPK_VAT** – dane z ewidencji VAT.
*   **JPK_FA** – dane o fakturach VAT.
*   **JPK_PKPIR** – dane z podatkowej księgi przychodów i rozchodów.
*   **JPK_EWP** – dane z ewidencji przychodów.
*   **JPK_SF** – elektroniczne sprawozdania finansowe.
*   **JPK_VDEK** – nowy plik, który ma zastąpić JPK_VAT i deklarację VAT (obowiązywał od 2020 r.).

Początkowo JPK przesyłano raz na miesiąc, co uniemożliwiało kontrolę w czasie rzeczywistym. To był mankament systemu.

### **Krajowy System e-Faktur (KSeF) – kolejny krok**
Obecnie wprowadzany jest **Krajowy System e-Faktur (KSeF)**, który jest logicznym rozwinięciem idei JPK. W KSeF fakturowanie ma odbywać się w czasie rzeczywistym – w momencie jej wystawienia, faktura trafia do centralnego systemu Ministerstwa Finansów. Daje to ministerstwu:
*   Natychmiastowy wgląd w transakcje.
*   Możliwość automatycznego zestawiania powiązań między przepływem towarów i usług w całej gospodarce.
*   Znacznie większe możliwości wykrywania nieprawidłowości i oszustw podatkowych.

### **E-paragon – wygoda i… dane**
Równolegle do systemów fakturowania rozwija się system **e-paragonów**.

**Slajd do zobrazowania:** Slajd 6 z pliku PDF opisuje e-paragon jako nowoczesną, bezpieczną usługę e-administracji, będącą wspólnym projektem Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii.

*   **Dla klienta:** Możliwość wyboru między paragonem papierowym a elektronicznym (otrzymywanym np. mailem lub SMS-em). Nie trzeba przechowywać papierowych paragonów.
*   **Dla sprzedawcy:** Oszczędność czasu i papieru.
*   **Dla środowiska:** Ograniczenie marnowania papieru.
*   **Dla systemu podatkowego:** Każda transakcja detaliczna rejestrowana jest w systemie, co daje niespotykaną wcześniej szczegółowość danych o konsumpcji.

Prowadzący zwraca uwagę na **kontrowersje** związane z e-paragonem. Dane z paragonów, które pokazują precyzyjnie, kto, co, gdzie i za ile kupuje, są niezwykle cenne:
*   Dla **banków** i **sieci handlowych** – do dogłębnego profilowania klientów i targetowania reklam.
*   Dla **Ministerstwa Finansów** – które mogłoby takie zanonimizowane, ale bardzo szczegółowe zbiory danych sprzedawać dużym firmom technologicznym (Big Tech).
Prowadzący podkreśla, że w grę wchodzą ogromne pieniądze, a klient często nie jest świadomy wartości i dalszych losów swoich danych zakupowych.

### **Wizja przyszłości: dane jako waluta**
Prowadzący na zajęciach zaprezentował hipotetyczny scenariusz przyszłości, który dziś wydaje się coraz mniej odległy.

**Slajd do zobrazowania:** Slajd 5 z pliku PDF ("BIG DATA - możliwości - jutro może zaskoczyć ?") ilustruje ten przykład:
*   **Klient A** kupuje czekoladę za **6 zł**.
*   **Klient B** kupuje tę samą czekoladę za **10 zł**.
Różnica w cenie (**4 zł**) może być interpretowana na dwa sposoby:
1.  Klient A **wykonał pracę** na rzecz sklepu (np. wypełnił ankietę).
2.  Klient A **sprzedał swoje dane** (np. zgadzając się na ich profilowanie).

Prowadzący spekuluje, że w przyszłości Ministerstwo Finansów, mając dostęp do tak szczegółowych danych transakcyjnych (przez KSeF i e-paragony), mogłoby uznać, że otrzymanie rabatu w zamian za dane jest formą **przychodu**. W takim przypadku klient A musiałby rozliczyć te 4 zł w zeznaniu podatkowym (PIT). To pokazuje, jak technologia może zaskoczyć i stworzyć zupełnie nowe konteksty prawne i ekonomiczne.

---

## **Część 3: Śledzenie użytkownika w sieci – mechanizmy, aukcje reklamowe i ciasteczka**

### **Użytkownik jako towar**
Podstawowe przesłanie tej części wykładu jest następujące: **każdy użytkownik odwiedzający stronę internetową jest towarem na rynku reklamowym.** Proces sprzedaży naszej uwagi jest w pełni zautomatyzowany i trwa ułamki sekund.

### **Real-Time Bidding (RTB) – aukcja w czasie rzeczywistym**
Gdy wchodzimy na stronę internetową, w tle, w ciągu zaledwie **około 200 milisekund**, odbywa się cicha aukcja. Jej celem jest ustalenie, jaka reklama zostanie nam wyświetlona.

**Slajd do zobrazowania:** Slajd 10 z pliku PDF ("LICYTACJA NA GIEŁDZIE REKLAM") pokazuje schemat tego procesu.
*   **Uczestnicy aukcji:**
    *   **SSP (Sell-Side Platform):** Platforma reprezentująca właściciela strony (wydawcę), który ma wolne miejsce na reklamę.
    *   **Giełda reklam (Ad Exchange):** Centralny "rynek", na którym spotykają się kupujący i sprzedający uwagę użytkownika.
    *   **DSP (Demand-Side Platform):** Platforma działająca w imieniu reklamodawcy, który chce kupić reklamę.
    *   **DMP (Data Management Platform):** Platforma zarządzająca danymi o użytkownikach. To "broker danych", który zbiera i tworzy profile użytkowników z wielu źródeł.
*   **Przebieg aukcji:**
    1.  Użytkownik wchodzi na stronę.
    2.  SSP wysyła na giełdę zapytanie o reklamę, zawierające **identyfikator użytkownika** oraz dane z jego profilu (z DMP).
    3.  Różne DSP (reprezentujące różnych reklamodawców) otrzymują ten identyfikator i profil.
    4.  Reklamodawcy, na podstawie dopasowania profilu użytkownika do ich targetu (np. "kobiety 25-35 lat, zainteresowane fitnessem, z Warszawy"), składają swoje oferty cenowe. Im lepsze dopasowanie, tym wyższą cenę są skłonni zapłacić.
    5.  Giełda wybiera zwycięzcę aukcji (najwyższa oferta).
    6.  Zwycięska reklama jest wyświetlana użytkownikowi na stronie.

**Co znajduje się w profilu użytkownika wysyłanym na aukcję?** Slajd 10 wymienia:
*   Identyfikator użytkownika (np. ID ciasteczka).
*   Płeć.
*   Rok urodzenia.
*   Adres IP.
*   Lokalizacja (geolokalizacja).
*   Zainteresowania (wywnioskowane z odwiedzanych stron).
*   Referer (link, z którego użytkownik przyszedł) lub treść wyszukiwania, która go tu doprowadziła.

### **Rola ciasteczek (cookies) i synchronizacja**
Kluczowym narzędziem do śledzenia użytkowników i budowania ich profili są **ciasteczka (cookies)**.

**Slajd do zobrazowania:** Slajd 13 z pliku PDF to fragment oficjalnego dokumentu RFC 6265, który definiuje standard HTTP Cookie. To podstawa techniczna działania mechanizmu.

**Czym są ciasteczka?** To małe pliki tekstowe zapisywane przez przeglądarkę na komputerze użytkownika. Służą do zapamiętywania informacji o użytkowniku i jego sesji (np. zawartość koszyka, preferencje językowe, dane logowania).

**Jak są używane do śledzenia?** Reklamodawcy i brokerzy danych (DMP) używają tzw. **ciasteczek stron trzecich (third-party cookies)**. Gdy odwiedzamy stronę, która ma w sobie elementy z innych domen (np. przycisk "Lubię to" z Facebooka, piksel śledzący Google Analytics), te zewnętrzne serwisy mogą zapisać lub odczytać swoje ciasteczka w naszej przeglądarce. Dzięki temu mogą śledzić naszą aktywność na wielu różnych stronach, budując kompleksowy profil.

**Cookie Syncing (synchronizacja ciasteczek):** To zaawansowana technika, która pozwala różnym platformom reklamowym (DMP, DSP) na wymianę identyfikatorów tego samego użytkownika.

**Slajd do zobrazowania:** Slajd 12 z pliku PDF ("SYNCHRONIZOWANIE CIASTECZEK") ilustruje ten proces.
1.  Użytkownik jest rozpoznany przez DMP platformy A (ma ID=123).
2.  Platforma A wygrywa aukcję i wyświetla reklamę.
3.  W treści reklamy znajduje się żądanie do przeglądarki użytkownika, aby odwiedziła też platformę B (DSP).
4.  Przeglądarka ładuje piksel lub skrypt z platformy B, przekazując jej identyfikator użytkownika (ID=123).
5.  Platforma B (DSP) zapisuje teraz u siebie, że ID=123 to ten sam użytkownik, którego zna platforma A. Dzięki temu w przyszłych aukcjach platforma B będzie mogła korzystać z pełnego profilu tego użytkownika, zwiększając szansę na wygranie aukcji.

**Jak się bronić?** Prowadzący sugeruje:
*   Regularne czyszczenie ciasteczek w przeglądarce.
*   Korzystanie z trybu prywatnego/incognito.
*   Używanie rozszerzeń blokujących trackery (ad-blockers).
*   Należy być świadomym, że wiele stron będzie wymuszało akceptację ciasteczek, grożąc brakiem dostępu do treści.

### **Ciasteczka nie tylko w HTTP**
Ciasteczka to nie tylko domena protokołu HTTP. Istnieją też **DNS Cookies**.

**Slajd do zobrazowania:** Slajd 14 z pliku PDF to fragment RFC 7873 opisujący DNS Cookies. Służą one głównie do zabezpieczenia serwerów DNS przed atakami (np. fałszowaniem odpowiedzi), a nie do śledzenia użytkowników w celach marketingowych. Mechanizm jest podobny – serwer DNS może dołączyć specjalny "znacznik" (ciasteczko) do odpowiedzi, aby zweryfikować autentyczność kolejnych zapytań od tego samego klienta.

### **Trackery i niewidzialne piksele**
Oprócz ciasteczek, do śledzenia służą tzw. **trackery** – niewidoczne elementy osadzone na stronach, często w postaci obrazka o rozmiarze **1x1 piksela** (nazywanego "pikselem śledzącym" lub "web bugiem").

**Slajd do zobrazowania:** Analiza slajdu 16 z pliku PDF pokazuje praktyczny przykład:
*   Złapany plik to **GIF o rozmiarze 1x1 piksel** (Format: GIF, Szerokość: 1 pixel, Wysokość: 1 pixel).
*   Jego rozmiar to zaledwie **44 bajty**.
*   Mimo mikroskopijnych rozmiarów, spełnia ważną funkcję: gdy przeglądarka ładuje ten piksel z serwera zewnętrznego, wysyła do niego automatycznie informacje, takie jak adres IP użytkownika, strona, na której się znajduje, data i godzina, rodzaj przeglądarki itp. Serwer zewnętrzny (firma śledząca) rejestruje ten "odwiedziny".

Prowadzący przytacza, że znalazł taki piksel na stronie portalu "Niebezpiecznik.pl", który sam często krytykuje praktyki śledzące. To pokazuje, jak powszechny jest ten mechanizm.

**Slajd do zobrazowania:** Slajd 17 z pliku PDF to obszerna lista firm śledzących (Tracking company) i ich domen (Tracking domain). Lista zawiera gigantów jak Google, Facebook (Meta), Amazon, Microsoft (via LinkedIn), ale także dziesiątki mniej znanych firm specjalizujących się w gromadzeniu i sprzedaży danych. Tytuł slajdu brzmi: "ALL VERIFIABLE COMPANIES THAT TRACK USERS ACROSS BOTH GOVERNMENT AND HEALTH SERVICE WEBSITES" ("Wszystkie weryfikowalne firmy, które śledzą użytkowników zarówno na stronach rządowych, jak i służby zdrowia"). To prowadzi do kolejnego, niepokojącego zjawiska.

### **Śledzenie na stronach publicznych (rządowych, zdrowotnych)**
Prowadzący odnosi się do raportu (prawdopodobnie z 2019 r.), który ujawnił, że wiele oficjalnych, publicznych serwisów rządowych i zdrowotnych w Europie (w tym m.in. we Francji, Włoszech, Wielkiej Brytanii) zawierało trackery firm zewnętrznych. Oznacza to, że gdy obywatel szukał wrażliwych informacji na temat HIV, ciąży, problemów psychicznych, alkoholizmu czy raka, jego wizyta była rejestrowana i profilowana przez komercyjne podmioty. W raporcie z Polski wykryto tylko dwa takie serwisy, co – jak zaznacza prowadzący – jest mocno niedoszacowane. Finansując te serwisy z podatków, nieświadomie finansowaliśmy też zbieranie naszych najbardziej intymnych danych przez korporacje.

---

## **Część 4: Socjotechnika i inżynieria społeczna**

### **Definicja i ewolucja kanałów**
**Socjotechnika** to zespół technik wykorzystujących wiedzę o psychologii i socjologii do wywierania wpływu na ludzi, nakłaniania ich do określonych zachowań, ujawniania informacji lub wykonywania działań, często wbrew ich własnemu interesowi. **Inżynieria społeczna** to szersze pojęcie, obejmujące planowe wykorzystanie socjotechniki w atakach, np. hakerskich.

Prowadzący podkreśla, że techniki te są stare, zmieniły się tylko kanały komunikacji:
*   **Dawniej:** Fałszywe listy i pisma dostarczane pocztą tradycyjną.
*   **Obecnie:** Phishing mailowy, wiadomości SMS (smishing), telefony (vishing).
*   **Przyszłość:** Ataki z użyciem **głębokich fałszerstw (deepfakes)** w czasie rzeczywistym – np. rozmowa wideo, w której atakujący podszywa się pod bliską osobę (córkę, syna), wykorzystując zmodyfikowany w czasie rzeczywistym obraz i głos.

### **Przykład ataku: "list od kancelarii"**
**Slajd do zobrazowania:** Slajd 19 z pliku PDF pokazuje przykład dokumentu, który pojawiał się w fizycznych skrzynkach pocztowych.
*   Nadawca to **"Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O."**. Prowadzący zwraca uwagę, że nazwa brzmi poważnie i "dźwiękonaśladowczo" (ma uwiarygodnić), ale w rzeczywistości to zwykła spółka z o.o., taka sama jak każda inna.
*   Dokument to **"przedsądowe wezwanie do zapłaty"** za rzekome bezprawne rozpowszechnianie utworu w sieci **BitTorrent**.
*   Żąda zapłaty **750 zł** w ciągu **7 dni** (presja czasu).
*   Sprawa dotyczy sieci P2P, gdzie udostępnianie plików może być podstawą do odpowiedzialności.
*   Prowadzący sprawdził, że sygnatura sprawy na policji w Olsztynie była prawdziwa. Firma zgłosiła sprawę na policję, a policja w toku dochodzenia zebrała dane osób, które mogły pobrać plik. Te dane zostały następnie wykorzystane przez firmę do wysyłki masowych wezwań. Było to wykorzystanie aparatu państwa do celów komercyjnego zastraszania.

### **Podstawowe reguły socjotechniczne**
Prowadzący przedstawił 7 fundamentalnych reguł, które wykorzystują socjotechnicy.

**Slajd do zobrazowania:** Slajd 21 z pliku PDF ("Fundamentalne reguły socjotechniczkie") zawiera ich listę. Poniżej rozwinięte wyjaśnienia z wykładu:

1.  **Reguła wzajemności:** Czujemy silny przymus odwzajemnienia przysługi, prezentu czy pomocy. *Przykład:* Ktoś poczęstuje nas cukierkiem (drobny prezent), a później prosi o wykonanie ankiety. Jesteśmy bardziej skłonni się zgodzić.
2.  **Reguła konsekwencji (zaangażowania):** Gdy już się w coś zaangażujemy (nawet w drobną sprawę), będziemy dążyć do dokończenia tego, aby zachować spójność własnego wizerunku. *Przykład:* Atakujący może najpierw poprosić o małą, nieszkodliwą informację, a później, powołując się na wcześniejszą współpracę, poprosić o coś poważniejszego.
3.  **Reguła dowodu społecznego:** Jesteśmy bardziej skłonni coś zrobić, jeśli widzimy, że robią to inni. To naturalny mechanizm stadny, mający ewolucyjne korzenie (w grupie jest bezpieczniej). *Przykład:* Fałszywe komentarze pod produktem ("Wszyscy kupują!"), sondaże, liczba "lajków".
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy, które są atrakcyjne, podobne do nas lub które nas chwalą. *Przykład:* Aktorzy lub influencerzy w reklamach, miły głos w telefonie od "konsultanta banku".
5.  **Reguła autorytetu:** Mamy tendencję do ulegania osobom postrzeganym jako autorytety (lekarz, policjant, dyrektor, ekspert w garniturze). *Przykład:* Atakujący może podszyć się w mailu lub telefonie pod pracownika działu IT, żądając hasła "do aktualizacji systemu".
6.  **Reguła niedostępności:** Rzeczy, które są rzadkie, ograniczone czasowo lub trudno dostępne, wydają nam się bardziej wartościowe. *Przykład:* "Tylko dziś!", "Ostatnie sztuki!", "Oferta tylko dla wybranych klientów".
7.  **Reguła wartości (maksymalizacji zysku):** Dążymy do osiągnięcia jak największej korzyści przy jak najmniejszym wysiłku. *Przykład:* "Kliknij tutaj, aby wygrać iPhone'a!", "Darmowy kredyt 0%!".

Prowadzący przytoczył również materiał wideo (pokazany na zajęciach), w którym dziennikarz na ulicy prosił przypadkowych ludzi o podanie swojego PESEL-u. Gdy pytał wprost, większość odmawiała. Gdy jednak zmienił taktykę, wplatając pośpiech i element rywalizacji ("Czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?"), wiele osób bezwiednie ujawniało tę poufną informację. To pokazuje, jak połączenie presji czasu i wytrącenia z równowagi (łamanie rutyny) może dezaktywować naszą czujność.

### **Komunikacja werbalna i niewerbalna**
Ataki socjotechniczne opierają się nie tylko na słowach.

**Slajd do zobrazowania:** Slajd 22 z pliku PDF ("Komunikacja interpersonalna") dzieli komunikację na:
*   **Werbalną** (oparta na słowie).
*   **Niewerbalną** (przekaz bezsłowny): mimika, gesty, postawa ciała, kontakt wzrokowy, ton głosu.

Wykładowca zaznacza, że algorytmy sztucznej inteligencji są już szkolone w interpretacji naszej komunikacji niewerbalnej, np.:
*   Analizując mimikę twarzy przez kamerę internetową podczas oglądania treści.
*   Wykrywając zmiany w tonie głosu podczas rozmowy.

Przytoczył anegdotę o koledze, który "obrażał" asystenta głosowego w telefonie. Po pewnym czasie asystent automatycznie połączył go z linią pomocy psychologicznej dla osób agresywnych w USA. To pokazuje, jak systemy mogą reagować na emocjonalną treść komunikacji.

---

## **Część 5: Podatności i czynnik ludzki w bezpieczeństwie**

### **Podatność – szerokie rozumienie**
Podatność (luka) to nie tylko błąd w oprogramowaniu. Może się ujawnić w trzech obszarach:
1.  **Technologia** (błąd w kodzie, zła konfiguracja urządzenia).
2.  **Procedura** (wadliwe prawo, niejasne regulaminy).
3.  **Użytkownik/Człowiek** (brak wiedzy, nieuwaga, uległość).

Prowadzący podkreśla, że budowanie bezpieczeństwa musi uwzględniać wszystkie te trzy obszary. Zabezpieczenia techniczne można obejść, atakując najsłabsze ogniwo – człowieka.

**Slajd do zobrazowania:** Slajd 24 z pliku PDF ("PODATNOSCI") to obszerna, ustrukturyzowana lista różnych typów podatności, pogrupowanych w kategorie takie jak: złośliwe oprogramowanie, nieuprawniony dostęp, treści szkodliwe, szpiegostwo, ataki typu DoS, błędy ludzkie, awarie sprzętu i wiele innych. To ilustracja, jak szerokie jest to pojęcie.

### **Czynnik ludzki – celowe i niecelone działania**
Ludzie w organizacji mogą stanowić zagrożenie zarówno nieumyślnie (przez błąd), jak i celowo (np. niezadowolony pracownik).

**Przykłady podane na wykładzie:**

1.  **"Pan Krzysztof z Idea Banku":** Pracownik rozesłał wiadomość do klientów, używając pola "DW" (do wiadomości) zamiast "UDW" (ukryte do wiadomości). W efekcie wszyscy adresaci widzieli maile wszystkich innych klientów, ujawniając tym samym ich adresy e-mail. **Czyja to wina?** Prowadzący wskazuje, że wina leży po stronie:
    *   **Pracownika** (niewłaściwe użycie narzędzia).
    *   **Informatyków** (system pocztowy nie powinien pozwalać na takie użycie pola "DW" w masowej korespondencji; powinien automatycznie konwertować je na "UDW").
    *   **Procedur** (brak odpowiedniego szkolenia).

2.  **Phishing na klientów BZ WBK (2016):** Klienci otrzymywali maile, które doskonale imitowały komunikaty z banku, z linkiem prowadzącym do fałszywej strony logowania. Atak był skuteczny, mimo że bank miał już wtedy uwierzytelnianie dwuskładnikowe (SMS/token). Dlaczego? Kilka miesięcy wcześniej bank **cichaczem zmienił ustawienia domyślne** dla płatności Przelewem24, wyłączając konieczność potwierdzania transakcji do 10 000 zł. Klienci nie byli o tym informowani w jasny sposób. Gdy padli ofiarą phishingu i atakujący pozyskali ich login i hasło, mogli bez problemu wykonać przelew bez potrzeby podawania kodu z SMS-a. **Czyja to wina?** Prowadzący wskazuje na błąd informatyków, którzy przy zmianie systemu źle przeliczyli pola w bazie danych i ustawili domyślną wartość na "nie wymagaj potwierdzenia" zamiast na "wymagaj". Brakowało wyobraźni i zrozumienia konsekwencji bezpieczeństwa.

3.  **Tracker w serwisie mBanku:** Pewnego dnia w kodzie zalogowanej części serwisu internetowego mBanku znaleziono tracker firmy zewnętrznej (Gemius). To poważne naruszenie, ponieważ do zalogowanej strefy banku nie powinny trafiać żadne skrypty stron trzecich. Dane o tym, jakie strony w banku przeglądamy (saldo, historia transakcji), mogłyby wyciekać. mBank tłumaczył to błędem skryptu. Prowadzący zwraca uwagę, że takie dane mogłyby być wykorzystane np. przez sklep internetowy współpracujący z tym samym trackerem do ustalania zróżnicowanych cen w zależności od zasobności klienta.

4.  **Infekcja przez stronę KNF:** Kilkanaście lat temu strona Komisji Nadzoru Finansowego (KNF) została wykorzystana do ataku. Pracownicy banków pobierali z niej oficjalne dokumenty (np. wytyczne), które w rzeczywistości były przekierowywane przez serwery w Chinach i infekowane złośliwym oprogramowaniem. Atakujący wykorzystali podatność na stronie KNF do ataku na instytucje finansowe.

**Slajd do zobrazowania:** Slajd 30 z pliku PDF pokazuje konkretne hashe plików i adresy IP związane z taką infekcją.

### **Profilowanie pracowników jako cel ataku**
Prowadzący zwraca uwagę na niebezpieczny trend: skoro algorytmy potrafią tak dokładnie profilować zwykłych użytkowników, to tym bardziej mogą profilować **pracowników konkretnych firm**, zwłaszcza tych zajmujących kluczowe stanowiska (administratorzy, kadra zarządcza). Atak na system może zacząć się od **ataku na osobę** – np. poprzez doprowadzenie jej za pomocą spersonalizowanej socjotechniki (targetowany phishing, zwany "spear phishingiem") do stanu emocjonalnego, w którym podejmie ryzykowne działania (kliknie w link, poda dane).

### **Zarządzanie ryzykiem – podejście systemowe**
Bezpieczeństwo to nie tylko technologia, ale zarządzanie ryzykiem.

**Slajd do zobrazowania:** Slajd 32 z pliku PDF ("Związki w zarządzaniu ryzykiem") przedstawia uproszczony diagram zależności pomiędzy kluczowymi pojęciami zgodny z normą PN-ISO/IEC 27001:
*   **Aktywem** jest **Informacja** (dana).
*   Informacja **posiada Wartość** (dla firmy i na rynku).
*   Wartość **określa Wymagania zabezpieczeń**.
*   Wymagania zabezpieczeń **wymuszają** określone **Działania** (zabezpieczenia).
*   Działania **redukują Ryzyko**.
*   **Ryzyko** powstaje, gdy **Zagrożenie** (np. haker) **wykorzystuje Podatność**.
*   Podatność **zagraża** Informacji.

**Kluczowy wniosek:** Jeśli wartość informacji jest niska, a koszt pokonania zabezpieczeń (wykorzystania podatności) wysoki, atak jest mało prawdopodobny. Jeśli jednak informacja jest bardzo cenna (np. dane kart kredytowych, know-how technologiczne), atakujący są skłonni zainwestować więcej, by ją zdobyć. Dlatego analiza ryzyka musi brać pod uwagę rzeczywistą wartość aktywów.

### **Warstwowe zabezpieczenia (Model ISO/OSI)**
Prowadzący kończy tę część, przypominając o modelu ISO/OSI, który dzieli komunikację sieciową na 7 warstw (od fizycznej po aplikacyjną). Najczęściej zabezpieczenia wdrażane są na najwyższej, 7. warstwie (aplikacji), np. firewalle aplikacyjne, szyfrowanie SSL. Jednak **prawdziwa ochrona wymaga myślenia o wszystkich warstwach**. Podatność na niższej warstwie (np. fizycznej – ktoś podłączy urządzenie podsłuchowe do kabla; lub sieciowej – atak na protokół) może zniweczyć wszystkie zabezpieczenia z góry. Należy dążyć do **obrony w głąb (defense in depth)**.

---

## **Podsumowanie i wnioski**

Zajęcia ukazały wielowymiarowy obraz świata zdominowanego przez dane:
1.  **Dane napędzają gospodarkę** – pozwalają optymalizować produkty, targetować reklamy i tworzyć nowe usługi.
2.  **Państwo coraz głębiej sięga po dane** – systemy jak JPK, KSeF i e-paragon dają mu bezprecedensowy wgląd w gospodarkę, co ma zarówno zalety (walka z szarą strefą), jak i rodzi pytania o granice kontroli i przyszłe interpretacje podatkowe.
3.  **Jesteśmy nieustannie śledzeni w sieci** – za pomocą ciasteczek, trackerów i skomplikowanych aukcji RTB nasza uwaga jest sprzedawana w czasie rzeczywistym. Nawet publiczne, wrażliwe serwisy mogą być źródłem danych dla korporacji.
4.  **Socjotechnika jest potężnym narzędziem** – wykorzystuje nasze wbudowane psychologiczne mechanizmy. Świadomość reguł (wzajemności, autorytetu, niedostępności) jest pierwszym krokiem do obrony.
5.  **Najsłabszym ogniwem jest często człowiek** – błędy pracowników, zła konfiguracja, brak wyobraźni przy projektowaniu systemów tworzą podatności, które są chętnie wykorzystywane. Bezpieczeństwo to kwestia technologii, procedur i edukacji.
6.  **Bezpieczeństwo to proces zarządzania ryzykiem** – należy identyfikować cenne aktywa (informacje), analizować zagrożenia i podatności, oraz wdrażać adekwatne, wielowarstwowe zabezpieczenia.

Prowadzący zachęca do krytycznego myślenia, zadawania pytań i śledzenia rozwoju technologii, ponieważ jako przyszła kadra techniczna, będziemy zarówno twórcami, jak i strażnikami tego cyfrowego ekosystemu.