# Deepeek V3.2 Thinking - Run 2

Token count: 13467
Word count: 4582
Character count: 36610

---

# **SZCZEGÓŁOWA NOTATKA Z WYKŁADU – BIG DATA, BEZPIECZEŃSTWO, SOCJOTECHNIKA**

## **Wstęp: Era danych i ich przetwarzanie**

Współczesny świat jest zdominowany przez dane. Każda nasza aktywność w sieci, transakcja, a nawet zwykłe przeglądanie stron internetowych generuje ogromne ilości informacji. Ten wykład poświęcony jest zagadnieniom związanym z przetwarzaniem tych danych – od ich gromadzenia i analizy (Big Data) poprzez mechanizmy śledzenia w sieci, aż po zagrożenia związane z inżynierią społeczną (socjotechniką) i bezpieczeństwem systemów informatycznych. Celem jest zrozumienie, jak działają te mechanizmy, jakie niosą ze sobą możliwości, a jakie zagrożenia, oraz jak można się przed nimi chronić. Notatka została napisana w sposób umożliwiający zrozumienie tematu bez wcześniejszej wiedzy, z rozbudowanymi wyjaśnieniami każdego pojęcia.

---

## **1. BIG DATA – przetwarzanie danych i struktury społecznościowe w mediach**

### **1.1. Czym jest Big Data?**
Big Data (duże zbiory danych) to termin opisujący tak duże, złożone i szybko przyrastające zbiory danych, że ich przetwarzanie tradycyjnymi metodami staje się trudne lub niemożliwe. Kluczowe cechy to tzw. **3V (lub więcej V)**:
*   **Volume (Objętość):** Ogromna ilość danych (terabajty, petabajty).
*   **Velocity (Prędkość):** Dane napływają bardzo szybko i wymagają natychmiastowej lub niemal natychmiastowej analizy (np. dane z czujników, transakcje finansowe).
*   **Variety (Różnorodność):** Dane pochodzą z różnych źródeł i mają różne formaty (strukturalne – jak bazy danych, półstrukturalne – jak XML, JSON, oraz nieustrukturyzowane – jak obrazy, filmy, posty na social media).

Analiza Big Data pozwala na wyciąganie wniosków, odkrywanie trendów, korelacji i wzorców, które byłyby niedostrzegalne przy mniejszych zbiorach.

### **1.2. Przykład analizy sieci społecznościowej: Twitter**

**Tutaj należy wstawić zdjęcie: `Support Network or Outward Hub and Spoke Twitter Community Structure` (Rysunek 44 z transkrypcji).**

Przykład z Twittera świetnie ilustruje, jak analiza dużych zbiorów danych (w tym przypadku relacji między użytkownikami) pozwala zrozumieć strukturę i dynamikę społeczności. Analizowano użytkowników, którzy w lutym 2013 roku używali hashtagów `#delllistens` lub `#dellcares` (dotyczących wsparcia technicznego firmy Dell).

Na podstawie grafu sieciowego 388 użytkowników wyodrębniono kilka kluczowych struktur społecznych:
*   **Support Network (Sieć Wsparcia) / Hub and Spoke („Piącha i szprychy”):** Dominującą strukturą jest duża grupa skupiona wokół konta centralnego – huba (w tym przypadku `@DellCares`). Konto to odpowiada na wpisy wielu pojedynczych użytkowników („szprych”), ale ci użytkownicy zazwyczaj nie wchodzą ze sobą w interakcje. Hub pełni rolę centralnego punktu wsparcia.
*   **Małe, gęste grupy (Small, dense groups):** W obrębie sieci istnieją również mniejsze, bardziej zwarte grupy wzajemnie połączonych użytkowników, którzy aktywnie dyskutują między sobą na temat centrum wsparcia Dell. Tworzą one własne, równoległe konwersacje.
*   **Izolaty (Isolates):** To użytkownicy, którzy użyli słów kluczowych, ale nie zostali zaangażowani ani przez konto wsparcia, ani przez innych użytkowników. Ich wpisy pozostają bez odpowiedzi, co może wskazywać na nieskuteczność komunikacji lub brak zainteresowania ze strony huba.

**Interpretacja:** Taka analiza pozwala firmie ocenić skuteczność swojej obsługi klienta w mediach społecznościowych. Czy `@DellCares` faktycznie angażuje się z klientami? Czy powstają negatywne, odizolowane grupki niezadowolonych użytkowników? Dzięki temu można optymalizować strategię komunikacji.

**Tutaj należy wstawić zdjęcie: `Broadcast Network Twitter Community Structure` (Rysunek 40 z transkrypcji).**

Innym przykładem jest analiza sieci wokół hashtagu `#MillNetrade` (dotyczącego kłusownictwa na słonie) z stycznia 2013 roku. Tutaj zaobserwowano strukturę **Broadcast Network (Sieć Nadawcza)**.
*   **Hub (Nadawca):** Centralne konto (np. organizacja ekologiczna, dziennikarz) publikuje materiały.
*   **Spokes (Publiczność):** Wielu użytkowników („szprychy”) retweetuje (udostępnia) materiały huba, ale nie wchodzi w interakcje między sobą. Stanowią oni bierną, choć zaangażowaną w rozpowszechnianie, publiczność.
*   **Gęste grupy dyskusyjne:** Obok głównej struktury istnieją mniejsze, aktywne grupy, które nie tylko udostępniają treść, ale także dyskutują na jej temat między sobą.
*   **Izolaty:** Ponownie, użytkownicy, którzy widzieli wiadomość (użyli hashtagu), ale nie weszli w żadną interakcję, co pokazuje zasięg przekazu poza krąg stałych odbiorców.

**Wniosek:** Analiza Big Data w mediach społecznościowych pozwala mapować wpływy, identyfikować liderów opinii, mierzyć zasięg i zaangażowanie oraz rozumieć, jak informacje (lub dezinformacja) rozprzestrzeniają się w sieci.

### **1.3. Algorytmy przeszukiwania obrazów**

**Tutaj należy wstawić zdjęcie: `BIG DATA - DARPA - algorytm przeszukiwania zdjec wg. cech` (Strona 3).**

Kolejnym zastosowaniem zaawansowanego przetwarzania danych są algorytmy wyszukiwania obrazów. Dzięki technologiom uczenia maszynowego i rozpoznawania wzorców, systemy (jak np. wyszukiwarka obrazów Google, Yandex) potrafią analizować zawartość obrazu – rozpoznawać obiekty, twarze, kolory, tekstury – a następnie wyszukiwać podobne obrazy w ogromnych, zaindeksowanych zbiorach.
*   **Zastosowania:** Wyszukiwanie produktów po zdjęciu, identyfikacja miejsc, rozpoznawanie osób, filtrowanie treści, wsparcie dla osób niedowidzących (opis obrazu), a nawet analiza zdjęć satelitarnych w celach badawczych lub militarnych (stąd wspomnienie DARPA – amerykańskiej agencji zajmującej się rozwojem technologii wojskowej).
*   **Implikacje:** Ta technologia, choć użyteczna, rodzi pytania o prywatność (rozpoznawanie twarzy) oraz o wiarygodność informacji (głębokie fałszerstwa – deepfakes).

---

## **2. JEDNOLITY PLIK KONTROLNY (JPK) – rewolucja w kontroli podatkowej**

**Tutaj należy wstawić zdjęcie: `Jednolity Plik Kontrolny` (Strona 4).**

W Polsce gromadzenie i analiza danych na masową skalę znalazły bardzo praktyczne zastosowanie w systemie podatkowym poprzez wprowadzenie **Jednolitego Pliku Kontrolnego (JPK)**. JPK to ustandaryzowany, elektroniczny zestaw danych księgowych i podatkowych, który przedsiębiorcy są zobowiązani okresowo przesyłać do Ministerstwa Finansów.

### **2.1. Kto musi stosować JPK?**
Zgodnie z prawem, obowiązek ten dotyczy wszystkich przedsiębiorców, niezależnie od wielkości: mikro-, małych, średnich i dużych.

### **2.2. Struktura JPK – moduły danych**
JPK nie jest jednym plikiem, lecz zestawem dedykowanych plików (modułów), z których każdy zawiera inne dane:
*   **JPK_KR:** Dane z ksiąg rachunkowych.
*   **JPK_WB:** Dane z wyciągów bankowych.
*   **JPK_MAG:** Dane magazynowe (stan towarów).
*   **JPK_VAT:** Dane z ewidencji zakupu i sprzedaży VAT (obecnie zastąpiony przez JPK_VAT z deklaracją).
*   **JPK_FA:** Dane o fakturach VAT.
*   **JPK_PKPIR:** Dane z podatkowej księgi przychodów i rozchodów (dla mniejszych firm).
*   **JPK_EWP:** Dane z ewidencji przychodów (np. dla ryczałtowców).
*   **JPK_SF:** Elektroniczne sprawozdania finansowe.
*   **JPK_VDEK:** Nowy, ujednolicony plik, który ma zastąpić JPK_VAT i deklarację VAT, przesyłany w czasie rzeczywistym lub bliskim rzeczywistemu.

### **2.3. Cel i skutki wprowadzenia JPK**
Początkowo JPK przesyłano miesięcznie lub kwartalnie. To już stanowiło rewolucję, dając fiskusowi wgląd w dane przedsiębiorcy wcześniej dostępne tylko podczas kontroli na miejscu. Jednak prawdziwym przełomem jest **Krajowy System e-Faktur (KSeF)** i **JPK w czasie rzeczywistym**.
*   **KSeF:** System, w którym faktury VAT wystawiane są i przesyłane do centralnej bazy MF w momencie ich wystawienia. Uniemożliwia to istnienie „szarej strefy” faktur.
*   **Analiza Big Data przez MF:** Ministerstwo Finansów, dysponując tak szczegółowymi, ujednoliconymi i aktualnymi danymi od wszystkich podmiotów gospodarczych, może prowadzić zaawansowaną analizę:
    *   **Automatyczne wykrywanie nieprawidłowości:** Niespójności między sprzedażą a zakupami, podejrzane łańcuchy transakcyjne (karuzele VAT).
    *   **Profilowanie podatników:** Identyfikacja modeli biznesowych i związanych z nimi ryzyk.
    *   **Kontrola prewencyjna:** System może automatycznie blokować zwrot VAT w przypadku wykrycia anomalii.

**Wniosek:** JPK i KSeF to polski przykład, jak Big Data służy do uszczelniania systemu podatkowego, zwiększania efektywności kontroli i walki z oszustwami. Dla przedsiębiorców oznacza to większą transparentność, ale też konieczność bezwzględnej dbałości o prawidłowość księgowania.

### **2.4. Przyszłość: personalizacja cen i sprzedaż danych**

**Tutaj należy wstawić zdjęcie: `BIG DATA - możliwości - jutro może zaskoczyć ?` (Strona 5).**

Wykładowca przedstawił hipotetyczny, ale bardzo prawdopodobny scenariusz przyszłości, oparty na coraz ściślejszej integracji systemów.
*   **Scenariusz:** Klient A i Klient B kupują tę samą czekoladę. Dla Klienta A kosztuje ona 6 zł, a dla Klienta B – 10 zł. Różnica 4 zł zostaje zaksięgowana jako **dodatkowy przychód Klienta A**.
*   **Interpretacja:** Różnica w cenie może wynikać z tzw. **personalizacji cenowej** (dynamic pricing), gdzie cena zależy od historii zakupów, profilu, gotowości do zapłaty. Ale w tym scenariuszu sugeruje się coś więcej: że Klient A „zapracował” na niższą cenę lub **sprzedał swoje dane**.
*   **Połączenie z JPK i e-paragonem:** System fiskalny, znając cenę transakcji z paragonu (e-paragonu) i profilując klienta (np. przez dane z banku, lojalnościowe), mógłby teoretycznie uznać, że różnica między ceną rynkową a ceną rzeczywiście zapłaconą stanowi **przychód klienta** z tytułu wykonanej pracy (np. wypełniania ankiet) lub sprzedaży danych osobowych.
*   **Obecna rzeczywistość:** Na razie tak nie jest, ale trend jest jasny: dane są nową walutą. Firmy zbierają je na masową skalę, a systemy państwowe zyskują coraz większą zdolność do ich agregacji i analizy. **Jutro może zaskoczyć** nowymi interpretacjami prawnymi lub podatkowymi dotyczącymi wartości danych osobowych.

---

## **3. E-PARAGON – wygoda, ekologia i… dane**

**Tutaj należy wstawić zdjęcie treści o e-paragonie (Strona 6).**

E-paragon to elektroniczny odpowiednik tradycyjnego paragonu fiskalnego. Klient może wybrać, czy chce otrzymać go w formie papierowej, czy na e-mail lub w aplikacji.
*   **Korzyści deklarowane:**
    *   **Dla klienta:** Wygoda (nie gubi się), łatwość archiwizacji, ekologia.
    *   **Dla sprzedawcy:** Oszczędność czasu i papieru, szybsza obsługa.
    *   **Dla środowiska:** Mniejsze zużycie papieru.
    *   **W czasie pandemii:** Ograniczenie kontaktu fizycznego.
*   **Korzyści niewidoczne (dla firm i państwa):**
    *   **Big Data w skali mikro:** Każdy e-paragon to zbiór danych: co, kiedy, gdzie, za ile i **przez kogo** (jeśli paragon jest powiązany z profilem lojalnościowym lub kontem) zostało kupione.
    *   **Profilowanie klienta:** Sieci handlowe mogą tworzyć niezwykle szczegółowe profile zakupowe klientów, przewidywać ich potrzeby i personalizować oferty.
    *   **Wartość dla państwa:** Ministerstwo Finansów, poprzez systemy typu JPK, zyskuje pełny, cyfrowy obraz obrotu detalicznego w czasie niemal rzeczywistym.
    *   **Wartość dla Big Techów:** Anonimizowane lub zagregowane dane o preferencjach zakupowych całych społeczeństw mają ogromną wartość rynkową. Istnieje ryzyko, że dane te mogą być przedmiotem handlu.

**Podsumowanie:** E-paragon to nie tylko wygoda. To kolejne, potężne źródło danych, które zasila systemy Big Data firm i państwa, zmieniając fundamenty marketingu, sprzedaży i kontroli gospodarczej.

---

## **4. ŚWIAT REKLAMY INTERNETOWEJ: GIEŁDY, REAL-TIME BIDDING I ŚLEDZENIE**

### **4.1. Użytkownik jako towar: Real-Time Bidding (RTB)**

**Tutaj należy wstawić zdjęcie: `LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)` (Strona 10).**

Gdy odwiedzasz stronę internetową, w ciągu zaledwie **200 milisekund** odbywa się cicha aukcja, której przedmiotem jest **Twoja uwaga**. Proces ten nazywa się **Real-Time Bidding (RTB)** – licytacja w czasie rzeczywistym.
1.  **Użytkownik** wchodzi na stronę.
2.  **Strona** wysyła zapytanie na **giełdę reklamową** (Ad Exchange). Zapytanie zawiera dane o użytkowniku pobrane z tzw. **Data Management Platform (DMP)** – brokera danych. Są to m.in.:
    *   Identyfikator użytkownika (np. z ciasteczka).
    *   Szacowana płeć, wiek.
    *   Lokalizacja (z adresu IP).
    *   Historia przeglądania, zainteresowania.
    *   Adres URL strony, z której pochodzi użytkownik.
3.  **Giełda** rozsyła te informacje do wielu **platform zakupowych (DSP – Demand-Side Platform)**, które reprezentują reklamodawców.
4.  **Reklamodawcy** (przez swoje DSP) w ułamku sekundy analizują profil użytkownika. Jeśli pasuje do ich grupy docelowej, składają ofertę (bid) – deklarują, ile są gotowi zapłacić za pokazanie mu swojej reklamy.
5.  **Giełda** wybiera zwycięską ofertę (najczęściej najwyższą).
6.  **Reklama** zwycięzcy jest natychmiast wczytywana i wyświetlana użytkownikowi na stronie.

**Kluczowy wniosek:** Jesteś **towarem**. Twoja uwaga jest sprzedawana w czasie rzeczywistym najwyżej licytującemu. Cena za jedną taką aukcję (wyświetlenie reklamy) jest bardzo niska (często ułamki grosza), ale pomnożona przez miliardy wyświetleń dziennie tworzy wielomiliardowy przemysł.

**Tutaj należy wstawić zdjęcie: `10. Mieszandów sieci` (Strona 11) – pokazujące schemat uczestników rynku (SSP, Giełda, DSP, DMP).**

### **4.2. Synchronizacja ciasteczek (Cookie Syncing/Matching)**

**Tutaj należy wstawić zdjęcie: `SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)` (Strona 12).**

Aby system RTB działał sprawnie, różne platformy (DMP, DSP) muszą „wiedzieć”, że chodzi o tego samego użytkownika. Używają do tego **ciasteczek (cookies)**. Jednak każde ciasteczko jest przypisane tylko do domeny, która je ustawiła.
*   **Problem:** Platforma A (DMP) ma ciasteczko `ID=123` dla użytkownika X. Platforma B (DSP) ma dla tego samego użytkownika ciasteczko `ID=456`. Na giełdzie reklamowej muszą się rozpoznać, że `123` i `456` to ta sama osoba.
*   **Rozwiązanie – Cookie Syncing:** Po aukcji, zwycięska DSP otrzymuje od giełdy identyfikator użytkownika używany przez DMP (`ID=123`). DSP może wtedy wysłać do przeglądarki użytkownika żądanie przekierowania (np. przez piksel 1x1) na swój serwer, podając w adresie URL ten identyfikator (`?ID=123`). Kiedy przeglądarka ładuje ten piksel, serwer DSP ustawia swoje własne ciasteczko dla użytkownika i **łączy w swojej bazie danych, że jego ID=456 odpowiada ID=123 z DMP**.
*   **Skutek:** Przy następnej wizycie użytkownika, DMP i DSP mają już zsynchronizowane identyfikatory i mogą skuteczniej współpracować, tworząc jeszcze dokładniejszy profil. To pozwala na **cross-device tracking** (śledzenie między urządzeniami) i **retargeting** (wyświetlanie reklamy produktu, który wcześniej oglądałeś).

### **4.3. Czym są ciasteczka (cookies)? – Standardy HTTP i DNS**

**Tutaj należy wstawić zdjęcie: `HTTP Cookie.standard` (Strona 13).**

Ciasteczka to małe fragmenty danych wysyłane przez serwer WWW i przechowywane w przeglądarce użytkownika. Pozwalają serwisom „pamiętać” informacje o użytkowniku między sesjami (np. login, zawartość koszyka, preferencje).
*   **RFC 6265:** To oficjalny dokument IETF (Internet Engineering Task Force) definiujący standard ciasteczek HTTP. Opisuje nagłówki `Set-Cookie` (ustawienie) i `Cookie` (wysłanie), ich atrybuty (`Expires`, `Domain`, `Path`, `Secure`, `HttpOnly`) oraz model przechowywania.
*   **Atrybuty kluczowe dla bezpieczeństwa:**
    *   `Secure:` Ciasteczko jest wysyłane tylko po połączeniu HTTPS.
    *   `HttpOnly:` Blokuje dostęp do ciasteczka przez JavaScript (chroni przed kradzieżą przez skrypty XSS).
    *   `SameSite:` Ogranicza wysyłanie ciasteczek w żądaniach cross-site (chroni przed atakami CSRF).

**Tutaj należy wstawić zdjęcie: `Domain Name System (DNS) Cookies` (Strona 14).**

Ciasteczka istnieją nie tylko w protokole HTTP. **DNS Cookies** to mechanizm zabezpieczający serwery DNS przed atakami typu Denial-of-Service (DoS) i fałszowaniem odpowiedzi (cache poisoning). Są to krótkie, kryptograficzne wartości wymieniane między klientem DNS a serwerem, które pozwalają zweryfikować autentyczność komunikacji. **Ważne:** DNS Cookies nie służą do śledzenia użytkowników pomiędzy stronami, bo są zwracane tylko na adres IP, z którego przyszło oryginalne zapytanie.

### **4.4. Inne metody śledzenia: piksele śledzące (tracking pixels)**

**Tutaj należy wstawić zrzut z Niebezpiecznika (Strona 16, dolna część z plikiem GIF).**

Oprócz ciasteczek, powszechnie używa się **pikseli śledzących** (lub beaconów). To maleńkie, niewidoczne obrazki (np. 1x1 piksel) osadzone w treści strony lub e-maila.
*   **Jak działają:** Gdy przeglądarka ładuje stronę, próbuje załadować także ten obrazek, wysyłając żądanie HTTP do serwera firmy śledzącej. To żądanie zawiera automatycznie informacje takie jak: adres IP, typ przeglądarki, strona, z której pochodzi użytkownik, oraz identyfikator z ciasteczka (jeśli istnieje).
*   **Przykład z wykładu:** Na stronie Niebezpiecznika znaleziono plik GIF o rozmiarze 1x1 piksela, 44 bajtów. Jego celem było potwierdzenie otwarcia strony/wiadomości i powiązanie tej czynności z konkretnym użytkownikiem.
*   **Skala śledzenia:** Wykładowca pokazał ogromną listę domen i firm śledzących (Strona 17), które monitorują użytkowników na tysiącach stron, w tym na stronach rządowych i służby zdrowia. Dane te są następnie agregowane, profilowane i sprzedawane.

**Wykorzystanie danych z publicznych serwisów:** Raport z 2019 roku (wspomniany na wykładzie) wykazał, że wiele oficjalnych, państwowych serwisów (np. dotyczących zdrowia, podatków) osadzało trackery firm zewnętrznych. Oznacza to, że **prywatne firmy mogły zbierać dane o obywatelach przeglądających wrażliwe strony rządowe** (o HIV, ciąży, chorobach psychicznych), a społeczeństwo, poprzez podatki, finansowało ten mechanizm inwigilacji.

---

## **5. SOCJOTECHNIKA (INŻYNIERIA SPOŁECZNA) – SZTUKA MANIPULACJI**

Socjotechnika to zbiór technik manipulacyjnych, które wykorzystują psychologiczne słabości, nawyki i zasady społeczne, aby nakłonić osobę do ujawnienia informacji, wykonania określonej czynności lub podjęcia decyzji korzystnej dla atakującego.

### **5.1. Przykład ataku: „listy z Olsztyna”**

**Tutaj należy wstawić zdjęcie: `SOCJOTECHNIKA - zagadnienia podstawowe` oraz `PRZEDSĄDOWE WEZWANIE DO ZAPŁATY` (Strona 19).**

Klasycznym przykładem jest fala fałszywych wezwań do zapłaty odsyłanych w związku z rzekomym naruszeniem praw autorskich w sieci BitTorrent.
*   **Mechanizm:** Osoba otrzymuje oficjalnie wyglądający list (lub e-mail) od „Kancelarii Prawa Własności Intelektualnej LEX SUPERIOR”. Dokument zawiera dane personalne, informację o rzekomym udostępnianiu pliku (np. filmu) i żąda zapłaty 750 zł „odszkodowania polubownego” w ciągu 7 dni, grożąc doniesieniem do policji.
*   **Analiza socjotechniczna:**
    1.  **Reguła autorytetu:** Nazwa kancelarii, sygnatura sprawy, odwołanie do paragrafów – mają wzbudzić wrażenie legalności i autorytetu.
    2.  **Presja czasu:** Krótki, 7-dniowy termin ma wywołać stres i uniemożliwić racjonalne sprawdzenie sytuacji.
    3.  **Strach i konsekwencje:** Groźba policyjna i postępowania karnego ma przestraszyć, szczególnie osoby, które faktycznie korzystały z nielegalnych źródeł.
    4.  **Pozory legalności:** Sprawa była oparta na prawdziwym zgłoszeniu na policję, co nadawało listom wiarygodności. Atakujący wykorzystali system prawny jako „darmową usługę” zbierania danych potencjalnych ofiar.
*   **Rzeczywistość:** Wiele z tych kancelarii to firmy-fikcje. Nawet jeśli ktoś rzeczywiście udostępniał plik, kwota „odszkodowania” jest wygórowana, a procedura niezgodna z prawem. Prawdziwe wezwania do zapłaty wysyłają sądy, a nie kancelarie.

### **5.2. Podstawowe reguły socjotechniczne Roberta Cialdiniego**

**Tutaj należy wstawić zdjęcie: `Fundamentalne reguły socjotechniczkie` (Strona 21).**

Psycholog Robert Cialdini zidentyfikował 6 (czasem 7) podstawowych zasad wpływu społecznego, które są używane w marketingu, sprzedaży i atakach socjotechnicznych.

1.  **Reguła wzajemności:** Czujemy psychologiczny przymus, aby odwzajemnić przysługę, prezent lub ustępstwo. *Przykład: Próbka w markecie, darmowy ebook – tworzą poczucie długu, które zwiększa szansę na zakup.*
2.  **Reguła zaangażowania i konsekwencji:** Lubimy być postrzegani jako osoby konsekwentne. Po podjęciu małego zobowiązania (np. wyrażeniu opinii, podpisaniu petycji) trudniej nam się wycofać z większego. *Przykład: „Czy zależy Panu na środowisku?” (tak) -> „Czy zatem wesprze Pan naszą ekologiczną inicjatywę datkiem?”.*
3.  **Reguła dowodu społecznego:** W sytuacjach niepewności patrzymy, jak zachowują się inni, i naśladujemy ich. *Przykład: „Najczęściej wybierany produkt”, „10 000 zadowolonych klientów”, sztucznie napędzana popularność produktu w mediach społecznościowych.*
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy. Lubienie wynika z atrakcyjności fizycznej, podobieństw (pochodzenie, hobby), komplementów, współpracy. *Przykład: Przyjazny telemarketer próbujący nawiązać nić porozumienia przed przedstawieniem oferty.*
5.  **Reguła autorytetu:** Mamy głęboko zakorzeniony szacunek dla autorytetów (mundur, tytuł naukowy, ekspertyza, status). *Przykład: „Lekarze polecają”, aktor w kitlu reklamujący pastę, phishingowy mail rzekomo od prezesa firmy.*
6.  **Reguła niedostępności:** Pragniemy tego, co jest rzadkie, limitowane lub tymczasowo niedostępne. Obawa przed utratą okazji (FOMO – Fear Of Missing Out) jest silnym motywatorem. *Przykład: „Ostatnia sztuka w magazynie!”, „Promocja tylko do północy!”, „Limitowana edycja”.*
7.  **Reguła wartości (maksymalizacji zysku):** Dodana przez wykładowcę. Wybieramy to, co postrzegamy jako najbardziej wartościowe, często utożsamiając wyższą cenę z lepszą jakością. Łączy się z regułą niedostępności.

### **5.3. Komunikacja interpersonalna jako narzędzie**

**Tutaj należy wstawić zdjęcie: `Komunikacja interpersonalna` (Strona 22).**

Ataki socjotechniczne wykorzystują nie tylko słowa, ale całą komunikację.
*   **Komunikacja werbalna:** To, CO mówimy. Atakujący starannie konstruują przekaz, używając odpowiedniego słownictwa, tonu głosu, tworząc narrację.
*   **Komunikacja niewerbalna:** To, JAK mówimy i co „mówi” nasze ciało. Stanowi nawet 70-90% przekazu. Obejmuje:
    *   **Mimikę** (wyraz twarzy).
    *   **Kinezykę** (gesty, postawa ciała).
    *   **Proksemikę** (dystans fizyczny).
    *   **Parajęzyk** (ton, tempo, głośność mówienia, wypełniacze typu „yyyy”, „eee”).
    *   **Wygląd zewnętrzny** (strój, fryzura).

**Nowe zagrożenie – AI:** Współczesne systemy sztucznej inteligencji uczą się nie tylko rozumieć mowę, ale także analizować komunikację niewerbalną. Kamery internetowe mogą analizować mimikę twarzy użytkownika w czasie rzeczywistym, by ocenić jego reakcję emocjonalną na treść (np. podczas rozmowy rekrutacyjnej online, oglądania reklamy). Algorytmy social media już teraz potrafią identyfikować oznaki depresji lub agresji na podstawie aktywności i kierować do odpowiednich porad. To rodzi pytania o granice inwigilacji i możliwość przyszłych ataków, które będą celowo wywoływać określone stany emocjonalne u ofiar.

### **5.4. Praktyczny eksperyment: wyłudzanie danych na ulicy**

Na wykładzie pokazano nagranie eksperymentu, gdzie dziennikarz prosił przypadkowych przechodniów o podanie numeru PESEL.
*   **Pierwsze podejście (prośba bez kontekstu):** Praktycznie nikt nie podawał. Wynik 0:1 dla przechodniów.
*   **Drugie podejście (socjotechnika):** Dziennikarz zmieniał taktykę, używając kombinacji reguł:
    *   **Autorytet/Pilność:** „Dziennikarz, ważna sprawa”.
    *   **Presja czasu/Rywalizacja:** „Czy byłaby Pani w stanie tak NA SZYBKO podać PESEL z pamięci?”.
    *   **Dowód społecznego/Sympatia:** Uprzejmy, uśmiechnięty, w grupie.
*   **Efekt:** Wielu przechodniów, wytrąconych z równowagi przez pośpiech i formę pytania, podawało swój PESEL, a nawet imię panieńskie matki.

**Wniosek:** Nawet świadomi ludzie, poddani odpowiedniej kombinacji presji psychologicznej i w warunkach zaburzonej percepcji (stres, pośpiech), mogą ujawnić poufne dane.

---

## **6. PODATNOŚCI (VULNERABILITIES) – SŁABE PUNKTY SYSTEMU**

**Tutaj należy wstawić zdjęcie: `PODATNOSCI` (Strona 24).**

Podatność to słabość w systemie (technicznym, proceduralnym lub ludzkim), która może zostać wykorzystana do naruszenia bezpieczeństwa. Wykładowca przedstawił rozbudowaną klasyfikację.

### **6.1. Klasyfikacja podatności (przykłady):**
*   **1.1. Złośliwe oprogramowanie:** Wirusy, robaki, konie trojańskie, botnety.
*   **1.2. Nieuprawniony dostęp:** Włamania na konta, ataki siłowe na hasła, exploity aplikacji.
*   **1.3. Nadużycia treści:** Mowa nienawiści, pomówienia, naruszenie praw autorskich, dezinformacja.
*   **1.4. Szpiegostwo i inwigilacja:** Skanowanie portów, podsłuch, inżynieria społeczna, spam.
*   **1.5. Ataki na integralność i dostępność:** Zmiana danych, ataki DDoS/DoS, kasowanie danych, wykorzystanie bugów w urządzeniach i oprogramowaniu.
*   **1.6. Naruszenia proceduralne i prawne:** Niespełnienie wymogów bezpieczeństwa, łamanie przepisów (np. RODO).
*   **1.7. Cyberterroryzm.**
*   **2.1. Awarie:** Sprzętu, łącz, oprogramowania.
*   **2.2. Błędy ludzkie i proceduralne:** Zaniedbania, błędna konfiguracja, brak wiedzy.

**Kluczowy wniosek:** Podatności to nie tylko błędy w kodzie. To również **ludzie, procesy i prawo**. Budując bezpieczeństwo, trzeba patrzeć **holistycznie**.

### **6.2. Czynnik ludzki – najsłabsze ogniwo**

**Tutaj należy wstawić zdjęcie: `Pionaceństwo - zarządzanie czynnikiem ludzkim z przymrużeniem oka` (Strona 25).**

Ludzie są nieprzewidywalni i podatni na błędy. Przykłady „profili” potencjalnych pracowników/ użytkowników pokazują, jak różne skłonności mogą tworzyć ryzyko:
*   **Pedant:** Skrupulatnie katalogujący piratowane treści – ryzyko ujawnienia całej kolekcji.
*   **„No-life”:** Gromadzący gry – może nieświadomie zainfekować sieć firmową.
*   **Operator szalonej matrycy:** Masowo kopiujący dane – ryzyko wycieku lub infekcji nośników.
*   **Aktualizator/Cichocienny guerilla:** Przechowujący cracki i klucze w ukrytych miejscach – utrudnia kontrolę administracyjną.

**Zasada:** Jeśli w procesie bezpieczeństwa można wyeliminować lub zminimalizować czynnik ludzki (np. przez automatyzację, podwójną kontrolę), należy to zrobić.

### **6.3. Fizyczne słabości systemu**

**Tutaj należy wstawić zdjęcie: `Bezpieczeństwo - słabe punkty systemu obiegu informacji` (Strona 31).**

Schemat pokazuje, że każdy element systemu informatycznego i każda rola w organizacji może wprowadzić podatność:
*   **Sprzęt (Procesor, urządzenia):** Emisja ujawniająca (np. ataki TEMPEST), awarie.
*   **Oprogramowanie:** Błędy, luki, złośliwy kod.
*   **Operator/Administrator:** Błędna konfiguracja, zmiana systemu.
*   **Programista:** Celowe lub przypadkowe tworzenie luk (backdoor), ujawnianie zabezpieczeń.
*   **Użytkownik:** Słabe uwierzytelnianie, podatność na phishing.
*   **Sieć i terminale:** Podsłuch, nieautoryzowany dostęp.
*   **Konstruktor/Integrator:** Użycie niekompatybilnych lub słabych komponentów.

**Zalecenie:** Zabezpieczenia muszą być **warstwowe** (obrona w głąb – defense in depth), obejmując wszystkie poziomy: fizyczny, sieciowy, systemowy, aplikacyjny i ludzki.

---

## **7. PRAKTYCZNE INIDENTY BEZPIECZEŃSTWA – STUDIA PRZYPADKU**

### **7.1. Phishing na klientów banków (BZ WBK)**

**Tutaj należy wstawić zdjęcie: `Zagębile 25 Słrony https://niebezpiecznik.pl` (Strona 26).**

*   **Scenariusz (Maj 2016):** Klienci banku BZ WBK otrzymali fałszywe e-maile, podszywające się pod bank. Wiadomość informowała o „zablokowaniu konta” z powodu „nieautoryzowanego dostępu” i nakazywała pilne odblokowanie poprzez kliknięcie w link.
*   **Analiza ataku:**
    1.  **Społeczny inżynieria:** Wykorzystanie strachu (blokada konta), pilności (natychmiastowa reakcja) i autorytetu (logo, stylistyka banku).
    2.  **Technika:** Link w e-mailu prowadził do **fałszywej strony** łudząco podobnej do prawdziwego serwisu banku (`centrum24.pw` zamiast `centrum24.pl`).
    3.  **Cel:** Wyłudzenie loginu, hasła, a w dalszych krokach – danych karty płatniczej (CVV). W tym czasie bank nie wymagał jeszcze powszechnie dwuskładnikowego uwierzytelniania dla wszystkich transakcji.
*   **Obrona:** Sprawdzenie nadawcy, najazd myszką na link (bez klikania!) by zobaczyć prawdziwy adres, brak logowania przez linki z maili, korzystanie z aplikacji mobilnej banku.

### **7.2. Niebezpieczna zmiana ustawień bez wiedzy klienta (BZ WBK)**

**Tutaj należy wstawić zdjęcie: `Ostrzeżenie ze strony https://niebezpiecznik.pl - data 03-03-2016` (Strona 27).**

*   **Scenariusz (Marzec 2016):** Klienci odkryli, że w ich ustawieniach bankowości opcja „wymagaj potwierdzenia SMS/tokenem dla Przelewu24” została zmieniona z **TAK** na **NIE**. Oznaczało to, że transakcje do 10 000 zł (domyślny limit) mogły być autoryzowane **tylko loginem i hasłem**.
*   **Przyczyna (błąd ludzki/proceduralny):** We wrześniu 2015 bank wprowadził zmianę w oprogramowaniu. Informatyk, napotykając problem z brakiem miejsca w strukturze danych na przechowanie ustawienia klienta, **dla „łatwego życia” ustawił wartość domyślną na „NIE”** zamiast na bezpieczniejsze „TAK”.
*   **Skutek:** Utworzona została **ogromna podatność** na wiele miesięcy. Atakujący, którzy wyłudziliby login i hasło (np. przez phishing), mogliby od razu wykonać przelewy do 10 tys. zł.
*   **Wniosek:** Brak wyobraźni bezpieczeństwa u programistów i testerów, pośpiech oraz niedostateczne testy po wdrożeniu zmian to częste przyczyny poważnych incydentów.

### **7.3. Wyciek danych przez tracker w banku (mBank)**

**Tutaj należy wstawić zdjęcie z analizą żądania HTTP do Gemiusa (Strona 29).**

*   **Scenariusz:** W kodzie strony mBanku (w części **zalogowanej**, po zalogowaniu klienta) znaleziono kod śledzący firmy zewnętrznej (Gemius).
*   **Dlaczego to poważne?** Tracker w części publicznej strony mierzy ruch. Tracker w części zalogowanej **może przesyłać zewnętrznemu podmiotowi dane powiązane z konkretnym, zalogowanym użytkownikiem**. W żądaniu HTTP do Gemiusa mógł znaleźć się identyfikator sesji lub inne parametry, które pozwoliłyby powiązać aktywność użytkownika w banku z jego profilem w innych serwisach (np. sklepach).
*   **Potencjalny scenariusz ataku:** Sklep internetowy również używa Gemiusa. Dzięki synchronizacji ciasteczek, Gemius mógłby powiązać wizytę osoby X w banku (gdzie znał jej saldo) z wizytą tej samej osoby X w sklepie. Sklep mógłby wtedy **dostosować ceny** do zasobności klienta.
*   **Wniosek:** Wprowadzanie zewnętrznych skryptów do krytycznych systemów (bankowość, medycyna) musi podlegać ścisłej kontroli bezpieczeństwa. Zasada: nic z zewnątrz nie powinno mieć dostępu do chronionych danych sesji.

### **7.4. Zaatakowana strona regulatora (KNF)**

**Tutaj należy wstawić zdjęcie: `Plik: http://www.knf.gov.pl/...` (Strona 30).**

*   **Scenariusz:** Oficjalna strona Komisji Nadzoru Finansowego (KNF) została zhakowana. Atakujący wstrzyknęli złośliwy kod JavaScript do jednego z plików (`accordian-src.js`).
*   **Mechanizm:** Plik ten był ładowany przez wiele podstron KNF. Gdy pracownik banku (lub inny użytkownik) odwiedzał stronę KNF, by pobrać np. okólnik, jego przeglądarka wykonywała złośliwy kod.
*   **Działanie kodu:** Kod przekierowywał połączenie przez serwery w Chinach (`sap.misap.ch`), gdzie prawdopodobnie do pobieranego pliku (lub do przeglądarki) dołączane było złośliwe oprogramowanie (tzw. drive-by download).
*   **Cel ataku:** **Watering hole** („wodopój”). Atakujący nie atakuje bezpośrednio banków, ale infekuje stronę, którą regularnie odwiedzają ich pracownicy. Skuteczna metada na obejście zabezpieczeń peryferyjnych banku.
*   **Wniosek:** Nawet strony rządowe i regulacyjne są celem. Pobieranie plików, nawet z zaufanych źródeł, zawsze niesie ryzyko. Konieczne są aktualne systemy antywirusowe i ostrożność.

---

## **8. ZARZĄDZANIE RYZYKIEM – MODEL I ZALEŻNOŚCI**

**Tutaj należy wstawić zdjęcie: `Związki w zarządzaniu ryzykiem` (Strona 32).**

Bezpieczeństwo to zarządzanie ryzykiem. Diagram (zgodny z duchem normy ISO/IEC 27001) pokazuje kluczowe zależności:
*   **Centralny punkt: RYZYKO.** Jest funkcją **zagrożeń** (kto/co może zaatakować), **podatności** (jak może zaatakować) i **wartości aktywu** (co jest do stracenia).
*   **Aktyw (Informacja/Dane):** To co chronimy. Ma dla organizacji określoną **wartość** (finansową, wizerunkową, operacyjną).
*   **Wartość aktywu** określa **wymagania dotyczące zabezpieczeń**. Im cenniejsze dane, tym wyższe wymagania.
*   **Wymagania zabezpieczeń** wymuszają podjęcie **działań** (kontrole, procedury, technologie).
*   **Działania** mają na celu **zabezpieczenie** aktywu, co **redukuje** ryzyko i **wpływa na** podatności.
*   **Zagrożenie** wykorzystuje **podatność**, co **zwiększa** ryzyko.

**Kluczowe przesłanie:** Bezpieczeństwo to nie technologia, a **proces ciągłej oceny i redukcji ryzyka**. Należy zaczynać od identyfikacji **najcenniejszych aktywów** i budować zabezpieczenia proporcjonalne do ich wartości i poziomu zagrożenia. Czasem atak nie jest opłacalny, jeśli koszt jego przeprowadzenia przewyższa wartość skradzionych danych – ale nigdy nie można na tym polegać, zwłaszcza przy atakach celowych.

---

## **9. PODSUMOWANIE I ZALECENIA**

1.  **Świadomość:** Jesteś źródłem danych (Big Data). Twoje zachowanie w sieci jest śledzone, profilowane i sprzedawane. Poczta, zakupy, social media – wszystko to zasila ogromne bazy.
2.  **Ochrona prywatności (środki podstawowe):**
    *   **Przeglądarka:** Używaj trybu prywatnego, regularnie czyść ciasteczka i historię. Rozważ blokery reklam i trackerów (uBlock Origin, Privacy Badger).
    *   **Hasła:** Używaj menedżera haseł i unikalnych, silnych haseł do każdej usługi. Włącz **uwierzytelnianie dwuskładnikowe (2FA)** wszędzie, gdzie to możliwe.
    *   **E-maile i linki:** Nie klikaj w linki z nieznanych lub podejrzanych maili. Sprawdzaj adres nadawcy i prawdziwy adres URL.
    *   **Dane osobowe:** Zastanów się dwa razy, zanim podasz swój PESEL, numer dowodu czy dane karty. Czy serwis tego naprawdę potrzebuje?
3.  **Odporność na socjotechnikę:**
    *   **Zwalniaj:** Presja czasu to czerwona flaga. Jeśli coś jest „pilne”, zwolnij i przemyśl.
    *   **Weryfikuj:** Niezależnie od autorytetu (mail od szefa, policjant na komendzie) – zweryfikuj informację innym kanałem (telefon, osobiste spotkanie).
    *   **Pytaj:** Zadawaj szczegółowe pytania. Osoba manipulująca często nie ma wszystkich odpowiedzi.
    *   **Ufaj instynktowi:** Jeśli coś brzmi zbyt pięknie lub zbyt strasznie, by było prawdziwe, prawdopodobnie takie jest.
4.  **Perspektywa zawodowa (dla przyszłych specjalistów IT):**
    *   **Bezpieczeństwo od początku (Security by Design):** Myśl o bezpieczeństwie na etapie projektowania systemów, a nie doklejaj je na końcu.
    *   **Czynnik ludzki:** Projektuj systemy tak, aby były odporne na błędy użytkowników (foolproof). Automatyzuj, gdzie to możliwe.
    *   **Warstwowa obrona (Defense in Depth):** Nie polegaj na jednej linii obrony. Stosuj zabezpieczenia na wielu poziomach (sieć, system, aplikacja, dane).
    *   **Ciągłe uczenie się:** Świat cyberzagrożeń zmienia się błyskawicznie. Bądź na bieżąco.

**Końcowa refleksja z wykładu:** Wykładowca poruszył też temat **cyfrowej tożsamości** w smartfonie. Co się stanie, gdy zgubisz lub ukradną ci telefon będący kluczem do twojego cyfrowego życia? Miej plan: znajdź usługę „Znajdź mój telefon”, miej zapasowe urządzenie do 2FA, wiedz, jak zdalnie zablokować urządzenie i wyczyścić dane. W XXI wieku ochrona cyfrowego „ja” jest tak samo ważna jak ochrona mieszkania czy portfela.

---
*Notatka została opracowana na podstawie szczegółowej transkrypcji wykładu, z rozbudową kluczowych pojęć dla pełnej zrozumiałości. Uwzględniono wszystkie wskazane slajdy i omówione studia przypadków. Celem było stworzenie kompleksowego źródła wiedzy dla osoby bez wcześniejszego przygotowania w temacie.*