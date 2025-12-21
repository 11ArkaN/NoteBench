# Deepeek V3.2 Thinking - Run 1

Token count: 11725
Word count: 4220
Character count: 32047

---

# **Notatka z Wykładu – Big Data, Bezpieczeństwo i Czynnik Ludzki**

## **Wprowadzenie i Cel Wykładu**

Wykład dotyczy szeroko pojętego zagadnienia **Big Data** (wielkich zbiorów danych), ich przetwarzania, wpływu na nasze życie codzienne, a także związanych z nimi wyzwań w zakresie bezpieczeństwa, prywatności i manipulacji społecznej. Prowadzący kładzie nacisk na praktyczne aspekty – jak dane są gromadzone, analizowane i wykorzystywane przez firmy, instytucje państwowe oraz osoby o złych intencjach. Wykład ma charakter przestrogi i uświadamiający, pokazując, że każdy użytkownik internetu jest "towarem" w wielkim systemie wymiany danych. Notatka powstała w oparciu o dokładną transkrypcję wystąpienia oraz slajdy wizualizujące treść. Została rozbudowana o wyjaśnienia pojęć i kontekstów, tak by była zrozumiała dla osoby bez wcześniejszej wiedzy na te tematy.

---

## **Część 1: Big Data – czym jest i do czego służy?**

**Big Data** to termin określający bardzo duże, złożone i szybko przyrastające zbiory danych, których przetwarzanie i analiza wymagają specjalnych technologii. Nie chodzi tylko o sam rozmiar, ale o wartość informacyjną, którą można z tych danych wyciągnąć.

**Podstawowe założenie:** Współczesny świat generuje ogromne ilości danych cyfrowych – każda nasza aktywność online, zakupy, przeglądanie stron, korzystanie z aplikacji, a nawet samo noszenie smartfona – pozostawia ślad. Te dane są zbierane, przechowywane i analizowane.

**Główne cele wykorzystania Big Data:**
1.  **Optymalizacja usług:** Dane służą do poprawy działania serwisów internetowych, aplikacji, sklepów online. Na podstawie analizy zachowań użytkowników można poprawić szybkość ładowania strony, układ treści (tzw. responsywność) czy ścieżki zakupowe, aby klient szybciej i łatwiej znalazł to, czego szuka.
2.  **Badanie rynku i sprzężenie zwrotne:** Firmy wykorzystują dane z mediów społecznościowych, forów i wyszukiwarek, aby testować pomysły na nowe produkty jeszcze przed ich wytworzeniem.
    *   **Przykład:** Firma może stworzyć atrakcyjną reklamę produktu, który jeszcze nie istnieje, i obserwować reakcje (tzw. feedback) w sieci. Na tej podstawie może oszacować potencjalne zainteresowanie, dostosować skalę produkcji, a nawet ustalić optymalną cenę w danym regionie.
3.  **Nadzór nad cyklem życia produktu:** Dotyczy to szczególnie oprogramowania. Żadne oprogramowanie nie jest w 100% wolne od błędów w momencie premiery. Testy odbywają się w ograniczonym zakresie, a pełna weryfikacja następuje dopiero, gdy produkt trafi do milionów użytkowników. Feedback od klientów (np. zgłoszenia błędów, awarii, zawieszeń systemu) pozwala producentom na szybkie reagowanie i naprawianie tzw. **krytycznych podatności** (błędów, które mogą prowadzić do utraty danych, awarii sprzętu lub poważnego dyskomfortu użytkownika).
4.  **Zaawansowane wyszukiwanie:** Nowoczesne wyszukiwarki (jak Google, Yandex) oferują nie tylko wyszukiwanie tekstowe, ale także wyszukiwanie za pomocą obrazu. Na podstawie przesłanego zdjęcia można znaleźć podobne obrazy w sieci, zidentyfikować obiekt, znaleźć pochodzenie. Technologia ta opiera się na **indeksowaniu** i **grupowaniu** miliardów obrazów za pomocą algorytmów rozpoznających cechy wizualne.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 3` (BIG DATA - DARPA - algorytm przeszukiwania zdjec wg. cech).** Slajd ten wizualizuje ideę wyszukiwania obrazem – algorytm analizuje cechy zdjęcia (kolory, kształty, tekstury, obiekty) i porównuje je z ogromną bazą danych, aby znaleźć podobne lub pasujące wyniki. Jest to praktyczny przykład wykorzystania Big Data w analizie treści niewerbalnych.

---

## **Część 2: Od danych do kontroli – Jednolity Plik Kontrolny (JPK) i systemy fiskalne**

Rozwój możliwości gromadzenia danych wymusił zmiany w systemach państwowych, np. w podatkach. W Polsce odpowiedzią na to był **Jednolity Plik Kontrolny (JPK)**.

**Co to jest JPK?** To ustandaryzowany, elektroniczny zestaw danych, który przedsiębiorcy są zobowiązani przekazywać do Ministerstwa Finansów. Zastępuje on w formie cyfrowej dotychczasowe dokumenty księgowe i deklaracje.

**Kto musi składać JPK?** Zgodnie z prawem, obowiązek ten dotyczy wszystkich przedsiębiorców, niezależnie od wielkości: mikro-, małych, średnich i dużych.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 4` (Jednolity Plik Kontrolny - podmioty zobowiązane do stosowania).** Slajd wymienia kategorie przedsiębiorców oraz (zgodnie z art. 193a ordynacji podatkowej) poszczególne typy plików JPK, np.:
*   **JPK_KR** – dane z ksiąg rachunkowych.
*   **JPK_WB** – dane z wyciągów bankowych.
*   **JPK_VAT** – dane z ewidencji zakupu i sprzedaży VAT.
*   **JPK_FA** – dane o fakturach VAT.
*   **JPK_PKPIR** – dane z podatkowej księgi przychodów i rozchodów.

**Ewolucja systemu:** Początkowo JPK był przesyłany okresowo (np. miesięcznie), co uniemożliwiało organom skarbowym **weryfikację w czasie rzeczywistym**. To był mankament. Dlatego Ministerstwo Finansów rozpoczęło prace nad systemem **Krajowym Systemem e-Faktur (KSeF)**, który ma działać w czasie rzeczywistym. W momencie wystawienia faktury, system sprzedawcy automatycznie przesyła ją do centralnej bazy Ministerstwa. Daje to organom skarbowym:
*   Natychmiastowy wgląd w transakcje.
*   Możliwość automatycznego zestawiania i analizowania powiązań między firmami (tzw. łańcuch dostaw).
*   Znaczne **uszczelnienie systemu podatkowego** i walkę z tzw. "karuzelą VAT".

Prowadzący zaznacza, że slajd pochodzi z lat 2018-2019, a od tego czasu system znacznie ewoluował w kierunku pełnej integracji i kontroli.

---

## **Część 3: Przyszłość – zaskakujące konsekwencje szczegółowej wiedzy o kliencie**

Prowadzący snuje prognozę na przyszłość, opartą o trend coraz większej inwigilacji danych klientów.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 5` (BIG DATA - możliwości - jutro może zaskoczyć?).** Slajd przedstawia hipotetyczną sytuację z dwóch klientów (A i B) kupujących czekoladę. Klient A płaci 6 zł, a Klient B 10 zł za ten sam produkt. Różnica 4 zł jest zakreślona i opisana jako "korekta zeznania rocznego", "dodatkowy przychód – wykonana praca; pozyskane (sprzedane) dane".

**Wyjaśnienie tej wizji:**
1.  **Personalizacja cen:** Systemy oparte na Big Data już teraz umożliwiają dynamiczne ustalanie cen (tzw. **dyskryminacja cenowa**). Cena może zależeć od Twojej historii zakupów, lokalizacji, urządzenia, z którego korzystasz, a nawet tego, jak pilnie potrzebujesz produktu (śledzenie czasu spędzonego na stronie produktu).
2.  **Potencjalna interpretacja fiskalna:** Prowadzący spekuluje, że w przyszłości organy podatkowe, mając tak szczegółowy wgląd w transakcje (dzięki JPK, KSeF i e-paragonom), mogą zacząć analizować, dlaczego niektóre osoby otrzymują rabaty. Jeśli rabat nie jest powszechny, a przyznawany za coś, może to być uznane za **przychód**.
3.  **"Zapłata danymi":** Klient A płaci mniej, bo w zamian "pracuje" dla sprzedawcy – jego dane (zachowanie, preferencje, lokalizacja) są zbierane, agregowane i sprzedawane dalej (brokerom danych, firmom marketingowym). Prowadzący sugeruje, że Ministerstwo Finansów mogłoby w pewnym momencie uznać tę wartość (4 zł) za **przychód klienta A z tytułu "sprzedaży danych"** i opodatkować. Choć brzmi to futurystycznie, pokazuje kierunek, w którym zmierza technologia i kontrola.

**Kontekst e-paragonu:** Wprowadzenie **e-paragonu** (elektronicznej wersji paragonu fiskalnego) było krokiem w tę stronę. Klient może wybrać, czy chce paragon papierowy, czy elektroniczny. Dla sprzedawcy to oszczędność czasu i papieru, dla klienta wygoda (nie gubi się). Jednak z punktu widzenia danych, e-paragon to kolejne źródło precyzyjnej informacji o nawykach zakupowych konkretnej osoby, powiązane z jej kontem/telefonem. Te dane są niezwykle cenne dla banków, sieci handlowych, a pośrednio również dla państwa, które mogłoby je agregować i sprzedawać podmiotom zewnętrznym (tzw. Big Tech). Prowadzący podkreśla, że większość klientów (ok. 99%) nie jest świadoma skali i wartości pozyskiwanych o nich danych.

---

## **Część 4: My – towar w sieci. Aukcje reklamowe w czasie rzeczywistym (Real-Time Bidding)**

Jednym z najbardziej dochodowych zastosowań Big Data jest reklama internetowa. Prowadzący ujmuje to wprost: **Każdy użytkownik internetu jest towarem.**

**Jak to działa?**
1.  **Gracze na rynku:**
    *   **Reklamodawca:** Firma, która chce wyświetlić reklamę.
    *   **Wydawca:** Właściciel strony internetowej (np. portal informacyjny), który ma wolne miejsce na reklamę (tzw. inventory).
    *   **Platforma Sprzedaży Reklam (SSP – Sell-Side Platform):** Reprezentuje interesy wydawcy, wystawia miejsce reklamowe na aukcję.
    *   **Platforma Zakupu Reklam (DSP – Demand-Side Platform):** Reprezentuje interesy reklamodawcy, automatycznie licytuje w jego imieniu.
    *   **Platforma Zarządzania Danymi (DMP – Data Management Platform) / Broker Danych:** Podmiot, który gromadzi, łączy i sprzedaje profile użytkowników. Zbiera dane z wielu stron (za pomocą tzw. ciasteczek – cookies) i tworzy szczegółowe portrety: kim jesteś, co lubisz, co kupujesz, gdzie bywasz.
2.  **Proces aukcji (Real-Time Bidding – RTB):** Gdy użytkownik wchodzi na stronę, w ciągu zaledwie **200 milisekund** odbywa się następująca sekwencja:
    *   Strona wysyła zapytanie na **giełdę reklamową** o to, jaką reklamę wyświetlić temu konkretnemu użytkownikowi.
    *   W zapytaniu znajduje się **identyfikator użytkownika** (zwykle z ciasteczka) oraz dane z nim powiązane (płeć, wiek, lokalizacja, zainteresowania, historia przeglądania).
    *   Różne DSP, reprezentujące różnych reklamodawców, otrzymują ten profil i automatycznie licytują. Każdy z nich ma określony budżet i preferencje (np. "chcę dotrzeć do kobiet 25-34 lat z dużych miast, interesujących się sportem").
    *   Zwycięzca aukcji (który zaoferował najwyższą cenę za wyświetlenie reklamy *tej* osobie) dostaje miejsce, a jego reklama ładowana jest na stronę.
    *   Użytkownik widzi reklamę dopasowaną do swojego profilu.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 10` (LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)).** Slajd schematycznie pokazuje przepływ: użytkownik na stronie wydawcy -> SSP -> Giełda Reklam -> DSP -> Reklamodawca. Podkreśla też, co zawiera zapytanie: identyfikator, płeć, rok urodzenia, IP, lokalizację, zainteresowania.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 8` (USTALANIE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)).** Slajd pokazuje drugą stronę procesu: jak reklamodawca, przy pomocy agencji mediowej i brokera danych (DMP), tworzy profil idealnego klienta ("look-alike") i na jego podstawie kieruje kampanię.

**Koszty:** Pojedyncza wygrana aukcja to niewielka kwota (np. ułamki centa). Jednak przy miliardach odsłon dziennie generuje to ogromne przychody dla platform pośredniczących i wydawców.

---

## **Część 5: Narzędzia śledzenia – ciasteczka (cookies) i synchronizacja profili**

Aby cały system RTB działał, potrzebny jest mechanizm rozpoznawania i śledzenia użytkownika w czasie pomiędzy wizytami na różnych stronach. Kluczowym narzędziem są **ciasteczka (cookies)**.

**Co to są ciasteczka?** To małe pliki tekstowe, które strona internetowa zapisuje w przeglądarce użytkownika. Zawierają unikalny identyfikator przypisany do danego urządzenia/przeglądarki. Dzięki nim strona "pamięta" nasze loginy, preferencje, zawartość koszyka, ale także śledzi nasze zachowanie.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 13` (HTTP Cookie standard).** Slajd pokazuje fragment oficjalnego dokumentu standaryzacyjnego **RFC 6265**, który definiuje mechanizm ciasteczek HTTP. To podkreśla, że ciasteczka są standardowym, a nie tajemniczym, elementem działania sieci.

**Synchronizacja ciasteczek (Cookie Syncing/Matching):** Ponieważ w sieci działa wielu różnych brokerów danych (DMP) i platform (DSP, SSP), muszą one "dowiedzieć się", że różnych identyfikatorów użytkownika (nadanych przez różne strony) dotyczą tej samej osoby. Proces łączenia tych identyfikatorów nazywa się **synchronizacją ciasteczek**.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 12` (SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)).** Slajd wyjaśnia ten proces:
1.  Użytkownik odwiedza stronę, która ma kod brokera danych A (DMP A).
2.  DMP A zapisuje w przeglądarce użytkownika swój identyfikator (np. ID=123).
3.  Podczas aukcji RTB, DMP A może wysłać do platformy zakupowej (DSP) żądanie synchronizacji: "Użytkownik o ID=123 u mnie to ten sam, co u ciebie. Dodaj go do swojego profilu".
4.  DSP przekierowuje przeglądarkę na swój serwer, który zapisuje swoje własne ciasteczko w tej samej przeglądarce, powiązane z tym samym użytkownikiem.
5.  Od tego momentu DMP A i DSP znają wzajemnie swoje identyfikatory tego użytkownika i mogą wymieniać się danymi na jego temat, tworząc bogatszy profil.

**Zalecenie prowadzącego:** Aby choć częściowo ograniczyć śledzenie, warto regularnie czyścić ciasteczka w przeglądarce, korzystać z trybu incognito/private oraz blokować ciasteczka stron trzecich. Prowadzący ostrzega jednak, że wiele stron w odpowiedzi "atakuje" użytkowników natrętnymi okienkami (tzw. cookie walls), które blokują dostęp do treści, jeśli nie zaakceptujemy wszystkich ciasteczek.

**Ciasteczka DNS:** Śledzenie nie ogranicza się tylko do protokołu HTTP (przeglądarki). Nawet korzystanie z usługi **DNS** (systemu tłumaczącego nazwy stron, np. google.com, na adresy IP serwerów) może wiązać się ze śledzeniem za pomocą **DNS Cookies**.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 14` (Domain Name System (DNS) Cookies).** Slajd pokazuje fragment dokumentu **RFC 7873** opisującego ciasteczka DNS. Służą one głównie zabezpieczeniu przed atakami, ale także mogą być wykorzystywane do identyfikacji i śledzenia zapytań pochodzących z danego adresu IP. Prowadzący pokazuje również zrzut z programu analizującego ruch sieciowy (Wireshark), gdzie widać binarną strukturę ciasteczka DNS przesyłanego w zapytaniu.

---

## **Część 6: Inwazyjne metody śledzenia – piksele śledzące i trackery**

Oprócz ciasteczek, strony używają innych, bardziej ukrytych metod zbierania danych.

**Piksel śledzący (tracking pixel):** To mały, zwykle niewidoczny obrazek (np. 1x1 piksel) osadzony w treści strony lub wiadomości e-mail. Jego załadowanie z zewnętrznego serwera jest rejestrowane i dostarcza informacji: kto (adres IP), kiedy i skąd (która strona/e-mail) go wywołał.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 16` (fragment z informacjami o pliku GIF).** W środkowej części slajdu widać analizę takiego pliku: "E:\pobrany plik gif", format GIF, rozmiar 44 bajtów, wymiary 1x1 piksel. Prowadzący wyjaśnia, że złapał ten piksel, analizując kod strony znanego polskiego portalu o bezpieczeństwie "Niebezpiecznik.pl". To ilustruje, że nawet serwisy edukujące o prywatności mogą (świadomie lub nie) wykorzystywać takie metody telemetrii.

**Działanie piksela:** Gdy strona się ładuje, przeglądarka wysyła żądanie do serwera, by pobrać ten malutki obrazek. Serwer odnotowuje to żądanie, zapisując adres IP użytkownika, rodzaj przeglądarki, stronę źródłową i czas. Jeden piksel (44 bajty * 8 bitów = 352 bity) może teoretycznie kodować informację o odwiedzeniu jednej z 2^352 stron – liczba astronomiczna. Dwa piksele mogłyby już śledzić, które konkretne części artykułu użytkownik przeczytał, jak długo nad nim przebywał itp.

**Globalna skala śledzenia – raport o trackerach na stronach rządowych:** Prowadzący wspomina o raporcie z 2019 roku, prawdopodobnie zainicjowanym we Francji, który badał, jakie firmy śledzące (tracking companies) mają wgląd w dane użytkowników odwiedzających **rządowe i publiczne serwisy dotyczące zdrowia** w różnych krajach Europy.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 17` (lista tracking domain i tracking company).** Slajd prezentuje ogromną tabelę firm śledzących (m.in. Google, Facebook, Adobe, Oracle, Amazon) i domen, przez które to śledzenie jest realizowane. Lista jest długa i obejmuje dziesiątki podmiotów. Raport ujawnił, że na stronach dotyczących wrażliwych tematów (HIV, ciąża, problemy psychiczne, alkoholizm, rak) instalowane były trackery firm komercyjnych. Oznacza to, że **prywatne, wrażliwe dane obywateli szukających pomocy były przekazywane podmiotom zewnętrznym**, często bez ich wiedzy i zgody. Prowadzący z ironią zauważa, że polskie serwisy w raporcie były niedoreprezentowane, co nie znaczy, że problem u nas nie istnieje.

---

## **Część 7: Wywiad gospodarczy oparty na danych**

Prowadzący zwraca uwagę na kolejne, bardziej strategiczne zastosowanie Big Data: **wywiad gospodarczy**. W przeszłości zdobycie informacji o konkurencyjnym projekcie wymagało wysłania szpiega, przekupienia pracownika, kradzieży dokumentów. Dziś może być prostsze i tańsze.

**Mechanizm:** Pracownicy firm, rozwiązując problemy zawodowe, szukają informacji w internecie – na forach specjalistycznych, portalach z kodem (GitHub), w dokumentacji, w mediach społecznościowych. Wszystkie te aktywności zostawiają ślady danych. Jeśli konkurent (lub podmiot specjalizujący się w wywiadzie) zakupi odpowiednio duży i szczegółowy zbiór danych (lub przeanalizuje publicznie dostępne dane), może na podstawie wzorców aktywności wielu pracowników jednej firmy **zrekonstruować, nad jakim projektem technologicznym ta firma pracuje**, jakie napotyka trudności, jakie technologie testuje.

**Wnioski dla przyszłych specjalistów:** Świadomość, że nasza codzienna, pozornie niewinna aktywność online (nawet prywatna) może być analizowana i wykorzystywana przeciwko naszej firmie, jest kluczowa. Prowadzący sugeruje, że analiza Big Data pod kątem wywiadu gospodarczego to interesujący temat na pracę dyplomową lub pomysł na biznes.

---

## **Część 8: Socjotechnika i inżynieria społeczna**

To jeden z kluczowych tematów wykładu. **Inżynieria społeczna** to manipulacja ludźmi w celu nakłonienia ich do ujawnienia poufnych informacji lub wykonania działań, które naruszają bezpieczeństwo. **Socjotechnika** to zestaw praktycznych metod wykorzystywanych w inżynierii społecznej, opartych na znajomości psychologii i mechanizmów społecznych.

Prowadzący podkreśla, że socjotechnika nie jest nowa – zmieniają się tylko kanały komunikacji. Kiedyś oszuści wysyłali listy, potem e-maile (phishing), dziś dzwonią (vishing), a w przyszłości będą używać spreparowanych wideorozmów w czasie rzeczywistym z użyciem sztucznej inteligencji (głębokie fałszerstwa – deepfakes).

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 19` (SOCJOTECHNIKA - zagadnienia podstawowe - Lex Superior).** Slajd przedstawia przykład **pisma przestępczego**. Jest to "przedsądowe wezwanie do zapłaty" od rzekomej "Kancelarii Prawa Własności Intelektualnej LEX SUPERIOR". Oskarża adresata o bezprawne rozpowszechnianie filmu w sieci BitTorrent i domaga się zapłaty 750 zł w ciągu 7 dni pod groźbą sprawy sądowej.

**Analiza przykładu:**
1.  **Presja czasu:** "7 dni" – typowa technika, by ofiara nie miała czasu na spokojną analizę, skonsultowanie się z prawnikiem.
2.  **Pozór autorytetu:** Nazwa kancelarii ("Lex Superior" – z łac. "prawo wyższe") i formalny język mają wzbudzać lęk i wrażenie legalności. Prowadzący wyjaśnia, że to zwykła spółka z o.o., taka sama jak sklep warzywniczy.
3.  **Konkretność:** Wskazanie konkretnego utworu i metody (BitTorrent) ma zwiększyć wiarygodność. Prowadzący sprawdził, że policja w Olsztynie rzeczywiście prowadziła takie śledztwo.
4.  **Cel oszustwa:** Wysłanie masy takich pism (na podstawie danych z policyjnego śledztwa) to czysty biznes. Nawet jeśli zapłaci 1% zastraszonych osób, to jest to zysk.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 21` (Fundamentalne reguły socjotechniczne).** Slajd definiuje 7 głównych reguł, którymi posługują się socjotechnicy. Prowadzący szczegółowo je omawia:

1.  **Reguła wzajemności:** Czujemy potrzebę odwzajemnienia otrzymanego dobra (pomocy, prezentu, ustępstwa). *Przykład: Oszust oferuje darmową pomoc lub prezent, a następnie prosi o "małą przysługę" – ujawnienie danych.*
2.  **Reguła konsekwencji (zaangażowania):** Lubimy być konsekwentni wobec swoich wcześniejszych deklaracji i działań. Oszust może nakłonić nas do małego, nieszkodliwego zobowiązania, by później prosić o większe. *Przykład: "Skoro już pan zgodził się na krótką ankietę, to czy mógłby pan podać też numer PESEL dla weryfikacji?"*
3.  **Reguła dowodu społecznego:** Kierujemy się zachowaniem innych, zwłaszcza w sytuacjach niepewnych. *Przykład: "Wszyscy Twoi znajomi już to polubili", "Tysiące klientów już skorzystało".*
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy (atrakcyjnym, podobnym do nas, które nas komplementują).
5.  **Reguła autorytetu:** Ulegamy osobom postrzeganym jako autorytety (w mundurach, tytułach naukowych, reprezentującym instytucje). *Przykład: Oszust podaje się za informatyka z banku, policjanta, pracownika urzędu.* Prowadzący radzi, by przełamywać tę regułę poprzez zadawanie szczegółowych pytań i weryfikowanie tożsamości.
6.  **Reguła niedostępności:** Pożądanie rośnie, gdy coś jest rzadkie, ograniczone czasowo lub trudno dostępne. *Przykład: "Tylko dzisiaj!", "Ostatnia sztuka!", "Oferta tylko dla wybranych".*
7.  **Reguła wartości (maksymalizacji zysku):** Dążymy do osiągnięcia jak największej korzyści przy jak najmniejszym wysiłku. Oszust obiecuje nieproporcjonalnie wysoką nagrodę za niewielką pracę lub inwestycję.

**Pokaz wideo – eksperyment uliczny:** Prowadzący odtwarza materiał, w którym dziennikarz na ulicy prosi przechodniów o podanie PESEL-u. Gdy pyta wprost, ludzie odmawiają. Gdy zmienia taktykę i pyta szybko, w formie rywalizacji ("czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?"), część osób ulega i podaje dane. To pokazuje, jak połączenie presji czasu, reguły rywalizacji i wytrącenia z równowagi (tzw. **cognitive load**) może wyłączyć naszą czujność.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 22` (Komunikacja interpersonalna).** Slajd rozróżnia komunikację werbalną (słowa) i niewerbalną (mowa ciała, gesty, mimika, ton głosu). Prowadzący rozwija tę myśl: współczesne algorytmy AI (np. w wideoczatach, podczas zdalnych rekrutacji) potrafią już analizować nie tylko to, **co** mówimy, ale też **jak** to mówimy – analizują mikroekspresje twarzy, ton głosu, wahania. Mogą wnioskować o naszym stanie emocjonalnym, stresie, szczerości. To otwiera nowe możliwości dla socjotechniki – atakujący może dostosować swój przekaz w czasie rzeczywistym, widząc naszą niewerbalną reakcję. Przytacza też anegdotę o asystencie AI w telefonie, który po agresywnej wymianie zdań z użytkownikiem... połączył go z amerykańską infolinią pomocy dla osób z problemami agresji. To pokazuje, jak systemy już "rozumieją" emocje i próbują na nie reagować.

---

## **Część 9: Czynnik ludzki – najsłabsze ogniwo bezpieczeństwa**

Niezależnie od zaawansowanych technologii, największym zagrożeniem dla bezpieczeństwa systemów jest **człowiek**. Podatności (słabości) występują nie tylko w oprogramowaniu, ale też w **procedurach** i w **ludziach**.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 24` (PODATNOŚCI).** Slajd to obszerna lista kategorii podatności, podzielona na:
*   **Złośliwe oprogramowanie** (wirusy, boty, trojany).
*   **Ataki na dostęp** (włamania, ataki słownikowe).
*   **Naruszenia treści** (obraźliwe, pomówienia, dezinformacja).
*   **Szpiegostwo i inżynieria społeczna.**
*   **Naruszenia integralności i dostępności danych** (nieuprawnione zmiany, ataki DDoS, kasowanie).
*   **Naruszenia procedur i przepisów.**
*   **Awarie sprzętowe i błędne konfiguracje.**

Prowadzący podkreśla, że budowanie bezpieczeństwa musi uwzględniać wszystkie te obszary. Skupianie się tylko na technologii (tzw. wycinkowe podejście) jest błędem – atakujący zawsze poszuka najsłabszego punktu, którym często jest ludzka nieuwaga, brak wiedzy lub zła procedura.

**Przykłady błędów ludzkich:**
*   **Przykład 1: "Operator szalonej matrycy" (z slajdu Page 25)** – slajd w żartobliwej formie opisuje typy użytkowników podatnych na zagrożenia, np. "Pedant", który pięknie kataloguje pirackie oprogramowanie, czy "No-life" gromadzący gry. Chodzi o to, że specyficzne nawyki pracowników mogą być wykorzystane (np. ktoś, kto zbiera wszystko, może przypadkiem przechowywać wrażliwe dane firmowe na prywatnym dysku).
*   **Przykład 2: Phishing na klientów banku BZWBK (2016) – Slajd Page 26.**
    *   **Schemat ataku:** Oszuści wysłali do klientów banku sfałszowany e-mail, który wyglądał jak oficjalna wiadomość z banku. Informował o zablokowaniu konta i zawierał link do "odblokowania" – `hxxp://centrum24.pw/...`. Link prowadził do doskonale podrobionej strony banku.
    *   **Cel:** Nakłonienie użytkowników do podania loginu, hasła, a potem danych karty płatniczej (CVV). W 2016 roku dwuskładnikowa autoryzacja nie była jeszcze powszechna.
    *   **Wskazówka bezpieczeństwa:** Prowadzący tłumaczy, jak sam się broni: otwiera e-maile w trybie tekstowym (TXT), by nie ładować obrazów i pikseli śledzących, a linki zawsze sprawdza, najadając na nie kursorem (by zobaczyć prawdziwy adres w pasku stanu) lub kopiując do notatnika.

*   **Przykład 3: Błąd banku BZWBK w ustawieniach bezpieczeństwa (2016) – Slajd Page 27.**
    *   **Problem:** Klienci zauważyli, że w ustawieniach ich konta opcja "wymagaj potwierdzenia SMS/tokenem dla płatności Przelewem24" została zmieniona z "TAK" na "NIE", bez ich wiedzy. Pozwalało to na dokonywanie transakcji do 10 000 zł bez dodatkowej autoryzacji!
    *   **Przyczyna (wg prowadzącego):** Błąd programistyczny. Podczas aktualizacji systemu informatykowi zabrakło "pola" w bazie danych na przechowanie ustawienia każdego klienta. Zamiast ustawić domyślnie najbezpieczniejszą opcję ("TAK"), ustawił wszystkich na "NIE", by "być dobrym dla klienta" i nie powodować ich dezorientacji.
    *   **Wniosek:** To klasyczny przykład **podatności wprowadzonej przez czynnik ludzki (programistę)**, który nie miał wyobraźni bezpieczeństwa ani odpowiedniego przeszkolenia. Brak staranności i zrozumienia konsekwencji doprowadził do krytycznej luki.

*   **Przykład 4: Wyciek danych z mBanku przez zewnętrznego trackera – Slajd Page 29.**
    *   **Problem:** W kodzie strony mBanku, w części **zalogowanej** (a więc dostępnej już po podaniu hasła), znajdował się kod śledzący (tracker) zewnętrznej firmy Gemius.
    *   **Skutek:** Każde załadowanie strony po zalogowaniu wysyłało informację do Gemiusa. Dzięki ciasteczkom, Gemius mógł powiązać tę anonimową wizytę z konkretnym profilem użytkownika, który wcześniej odwiedzał inne strony (np. sklepy) też korzystające z usług Gemiusa. Teoretycznie sklep mógłby się dowiedzieć, jakie saldo na koncie ma odwiedzający go klient.
    *   **Wniosek:** W bezpiecznych serwisach (banki, urzędy) **absolutnie nic** z zewnętrznych serwerów nie powinno być ładowane w strefie zalogowanej. To rażący błąd projektowy i kontrolny.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 31` (Bezpieczeństwo - słabe punkty systemu obiegu informacji).** Slajd w formie schematu pokazuje, w jakich punktach systemu informatycznego i przez jakie role (operator, konstruktor, programista, użytkownik) mogą pojawić się słabe punkty: awarie, zaniedbania, złe konfiguracje, celowe działania.

**Czynnik ludzki jako cel ataku (spekulacja przyszłości):** Prowadzący idzie o krok dalej. Mówi, że skoro algorytmy potrafią już nas precyzyjnie profilować i rozpoznawać stany emocjonalne, to przyszły atak może nie być skierowany na przełamanie zabezpieczeń systemu, ale na **manipulację konkretnym pracownikiem**. Atakujący, znając jego profil psychologiczny, mógłby tak dobrać socjotechniczne bodźce (wiadomości, informacje), by wywołać u niego określoną reakcję chemiczną w mózgu (np. silny stres, panikę, euforię), która doprowadzi go do podjęcia złej decyzji (np. zatwierdzenia fałszywego przelewu).

**Humor i przenikliwość: "Pokemony" jako tani szpieg.** Prowadzący przytacza żartobliwy, ale trafny przykład gry "Pokémon GO". Gra zachęcała do chodzenia po mieście i "łapania" wirtualnych stworzeń za pomocą kamery smartfona. Prowadzący spekuluje: "Jak najtaniej zwerbować agenta? Dać mu grę Pokemony i punkty za fotografowanie w określonych lokalizacjach." Osoba pochłonięta grą, szukając Pokemona, mogłaby bez świadomości wejść w niedozwolone miejsca (np. pod ogrodzenie zakładu) i zrobić zdjęcie, które trafi na serwery producenta gry. To hiperboliczny przykład wykorzystania **czynnika ludzkiego** (chęci gry, rywalizacji) do celów wywiadowczych.

---

## **Część 10: Analiza ryzyka i zarządzanie bezpieczeństwem**

Aby skutecznie bronić się przed zagrożeniami, firmy muszą świadomie zarządzać ryzykiem. Nie chodzi o stworzenie systemu "nie do zhakowania" (to niemożliwe), ale o taką ochronę, by **koszt ataku był wyższy niż potencjalna korzyść dla napastnika**.

**Tutaj należy wstawić slajd o nazwie: `0 (3).pdf - Page 32` (Związki w zarządzaniu ryzykiem).** Slajd przedstawia diagram z normy **PN-ISO/IEC 27001** (międzynarodowy standard zarządzania bezpieczeństwem informacji). Pokazuje kluczowe zależności:
*   **Aktyw (Informacja)** jest w centrum. Posiada **Wartość** (dla firmy i na rynku).
*   **Podatność** (słabość) aktywu może zostać wykorzystana przez **Zagrożenie** (np. hakera, błąd ludzki), co prowadzi do **Ryzyka** (prawdopodobieństwa wystąpienia incydentu i jego skutków).
*   Aby zmniejszyć ryzyko, wprowadza się **Działania zabezpieczające** (techniczne, proceduralne, prawne), które wynikają z **Wymagań bezpieczeństwa**.
*   **Wartość** informacji determinuje, jak duże wymagania i zabezpieczenia są potrzebne.

**Kluczowy wniosek:** Zespół ds. bezpieczeństwa musi skupić się na **aktywach (danych)** i ich **prawdziwej wartości**. Często błąd polega na tym, że chronimy dane tylko z perspektywy ich wartości dla naszej firmy, zapominając, że na zewnętrznym rynku (dla konkurenta, przestępcy) mogą być one warte znacznie więcej. Jeśli nasze zabezpieczenia są słabsze niż u innych posiadaczy podobnych danych, stajemy się **najłatwiejszym celem**.

**Przykład strategiczny: Atak na Santandera a wartość akcji.** Prowadzący łączy wątek ataku hakerskiego na klientów Santandera z szerszym kontekstem gospodarczym. W tym samym czasie austriacki bank Erste planował wykupić akcje Santandera za miliardy euro. Atak, który podkopał zaufanie do banku i mógł obniżyć cenę jego akcji, mógł być elementem gry giełdowej. Nawet jeśli klienci stracili "tylko" 2 mln zł (i bank im to zwrócił), to cel ataku mógł być zupełnie inny – wpłynięcie na wartość rynkową giganta. To pokazuje, że analiza ryzyka musi wychodzić poza bezpośredni, techniczny wektor ataku i brać pod uwagę szerszy kontekst biznesowy, polityczny czy finansowy.

---

## **Część 11: Zabezpieczenia warstwowe – model ISO/OSI**

Ostatnia część wykładu dotyczy technicznej strony ochrony. Prowadzący przypomina **model ISO/OSI** – teoretyczny model warstwowy opisujący funkcjonowanie sieci komputerowych. Składa się z 7 warstw (od fizycznej – kabli, po aplikacyjną – programy).

**Kluczowa myśl:** Zabezpieczenia najłatwiej implementuje się na **warstwie aplikacji** (7), czyli tam, gdzie działają programy (przeglądarka, serwer WWW, firewall aplikacyjny). Jednak **zabezpieczenie tylko na jednej warstwie jest niewystarczające**. Jeśli atakujący przełamie zabezpieczenia aplikacji, ma otwartą drogę do systemu.

**Zalecenie (tzw. "defense in depth" – obrona w głąb):** Należy budować zabezpieczenia na wielu warstwach jednocześnie. Na przykład:
*   **Warstwa 2 (łącza danych):** Zabezpieczenie sieci LAN (np. MAC filtering).
*   **Warstwa 3 (sieciowa):** Zapory sieciowe (firewall), szyfrowanie VPN.
*   **Warstwa 4 (transportowa):** Kontrola połączeń, ochron