# Gemini 3 Flash Preview (Ai Studio) - Run 1

Token count: 6914
Word count: 2566
Character count: 19530

---

Oto bardzo szczegółowa, rozbudowana notatka z wykładu, sporządzona na podstawie dostarczonej transkrypcji oraz materiałów wizualnych (slajdów). Notatka została skonstruowana w taki sposób, aby osoba bez żadnej wiedzy wstępnej mogła w pełni zrozumieć omawiane zagadnienia, łącząc teorię z praktycznymi przykładami i analizą przypadków.

---

# ARCHITEKTURA I BEZPIECZEŃSTWO DANYCH W DOBIE BIG DATA

## 1. Wprowadzenie do Big Data i optymalizacji procesów

Big Data to termin odnoszący się do zbiorów danych, które są tak duże, szybkie lub złożone, że są trudne lub niemożliwe do przetworzenia przy użyciu tradycyjnych metod. Jednak to nie sama ilość danych jest najważniejsza, ale to, co organizacje z nimi robią. Na wykładzie omówiono, jak te dane służą do optymalizacji serwisów i produktów.

### Optymalizacja responsywności i feedbacku
Jednym z podstawowych zastosowań analizy dużych zbiorów danych jest poprawa szybkości i responsywności serwisów internetowych. Chodzi o to, jak szybko użytkownik otrzymuje informacje. Dane pozwalają monitorować opóźnienia i dostosowywać infrastrukturę tak, aby doświadczenie użytkownika (User Experience) było jak najlepsze.

### Projektowanie produktów na podstawie "feedbacku z przyszłości"
Niezwykle interesującym aspektem Big Data jest możliwość pozycjonowania produktów, które jeszcze fizycznie nie istnieją. Proces ten wygląda następująco:
1.  **Tworzenie reklamy nieistniejącego produktu:** Firma przygotowuje atrakcyjną kampanię marketingową produktu, który jest dopiero w fazie koncepcyjnej.
2.  **Analiza feedbacku:** Puszcza się reklamę w mediach społecznościowych i wyszukiwarkach, a następnie zbiera dane o reakcjach użytkowników.
3.  **Określanie skali i ceny:** Na podstawie tych danych (kliknięć, zapytań, komentarzy) można precyzyjnie określić, jak duża powinna być produkcja oraz jaką cenę są w stanie zapłacić klienci w konkretnych regionach geograficznych.

### Cykl życia oprogramowania i błędy
Współczesne oprogramowanie rzadko trafia do klienta w 100% przetestowane. Gdyby firmy chciały wyeliminować każdy błąd, produkt nigdy nie opuściłby fazy testów. Dlatego:
*   Oprogramowanie jest wysyłane na rynek po osiągnięciu "pewnego poziomu" stabilności.
*   Podatności (luki w bezpieczeństwie) i błędy ujawniają się w trakcie użytkowania.
*   Dzięki Big Data i mechanizmom raportowania błędów, producenci otrzymują natychmiastowy sygnał o problemach (np. degradacja podzespołów, zawieszanie się urządzeń) i mogą szybko reagować, wydając aktualizacje.

---

## 2. Analiza struktur społecznościowych w sieci

Analiza danych z mediów społecznościowych (np. Twittera) pozwala na zrozumienie, jak formują się grupy i jak przepływa informacja.

**==Screenshot for page 1==**

### Struktura sieci wsparcia (Support Network)
Na powyższym slajdzie widzimy strukturę typu **Hub and Spoke** (Piasta i Szprychy). Przykładem jest konto `DellCares`. 
*   **Hub (Piasta):** To centralne konto firmowe (w tym przypadku wsparcie techniczne Della).
*   **Spokes (Szprychy):** To użytkownicy, którzy zgłaszają problemy.
*   **Charakterystyka:** Większość użytkowników łączy się tylko z centralnym kontem (dostają odpowiedź od Della), ale nie wchodzą w interakcje między sobą. Istnieją jednak małe, gęste grupy użytkowników, którzy rozmawiają ze sobą o problemach z serwisem, tworząc własne minispołeczności. "Isolates" to osoby, które użyły słów kluczowych, ale nie nawiązały bezpośredniej interakcji z kontem wsparcia.

**==Screenshot for page 2==**

### Struktura sieci transmisyjnej (Broadcast Network)
Ten graf przedstawia sieć wokół hasztagu `#killthetrade` (związanego z ochroną słoni i nosorożców).
*   **Centrum:** Potężny "nadawca" (Hub), który publikuje treści.
*   **Audytorium:** Ogromna liczba użytkowników, którzy podają dalej (retweetują) materiał, ale nie komunikują się ze sobą nawzajem. Stanowią oni bierną publiczność dla nadawcy.
*   **Gęste grupy:** W tej strukturze również występują małe społeczności ludzi żywo zainteresowanych tematem, którzy dyskutują ze sobą nawzajem, a nie tylko z głównym źródłem informacji.

---

## 3. Przetwarzanie i wyszukiwanie wizualne

Współczesne algorytmy Big Data pozwalają na zaawansowane wyszukiwanie informacji na podstawie obrazów.

**==Screenshot for page 3==**

### Algorytmy wyszukiwania zdjęć (DARPA i inni)
Na slajdzie przedstawiono algorytm przeszukiwania zdjęć według cech. Wykorzystuje się to w systemach takich jak Google Lens czy rosyjski Yandex.
*   **Indeksowanie:** Obiekty na zdjęciach są rozpoznawane i kategoryzowane.
*   **Grupowanie:** Systemy potrafią znaleźć podobne obrazy w całej sieci na podstawie kształtów, kolorów czy zidentyfikowanych obiektów. Jest to narzędzie o ogromnym znaczeniu zarówno dla marketingu, jak i dla służb bezpieczeństwa (np. DARPA – amerykańska agencja zajmująca się zaawansowanymi projektami obronnymi).

---

## 4. Dane w służbie państwa: Od JPK do KSeF

Ewolucja technologiczna wymusiła zmiany w prawie podatkowym. Państwo wykorzystuje Big Data do uszczelniania systemu finansowego.

**==Screenshot for page 4==**

### Jednolity Plik Kontrolny (JPK)
Wprowadzenie JPK było milowym krokiem w zbieraniu danych o przedsiębiorstwach. JPK obejmuje dane z:
*   Ksiąg rachunkowych (JPK_KR)
*   Wyciągów bankowych (JPK_WB)
*   Magazynów (JPK_MAG)
*   Ewidencji zakupu i sprzedaży VAT (JPK_VAT)
*   Faktur (JPK_FA)

Początkowo mankamentem JPK było to, że dane przesyłano raz w miesiącu, co uniemożliwiało weryfikację w czasie rzeczywistym.

### KSeF – Następca JPK w czasie rzeczywistym
Od 1 stycznia 2024 (w transkrypcji wspomniany jako system, który będzie obowiązywał) wchodzi KSeF (Krajowy System e-Faktur). W momencie wystawienia faktury, informacja o niej natychmiast trafia do Ministerstwa Finansów. Pozwala to na:
*   Wgląd w przepływ towarów i pieniędzy w czasie rzeczywistym.
*   Zestawianie powiązań między kontrahentami.
*   Błyskawiczne wykrywanie oszustw (np. karuzel VAT-owskich).

**==Screenshot for page 5==**

### "Jutro może zaskoczyć" – Dane jako praca
Wykładowca przedstawił ciekawą hipotezę (wysuniętą już 6 lat temu). Jeśli klient A kupuje czekoladę taniej (za 6 zł zamiast 10 zł) w zamian za udostępnienie swoich danych (np. przez kartę lojalnościową), to różnica 4 zł może zostać zinterpretowana przez urząd skarbowy jako **przychód z wykonanej pracy** (sprzedaży swoich danych). Skoro systemy są już tak szczegółowe, że widzą każdy paragon (e-paragon), fiskus może w przyszłości chcieć opodatkować takie "uprzywilejowane" transakcje.

**==Screenshot for page 6==**

### E-paragon
E-paragon to wspólny projekt Ministerstwa Finansów oraz Ministerstwa Rozwoju. Jest to nowoczesna usługa e-administracji, która pozwala na rezygnację z papierowych wydruków. Dane z paragonów są niezwykle cenne dla banków, marketów i Big Techów, ponieważ pozwalają na bardzo "ziarnistą" analizę preferencji zakupowych każdego obywatela.

---

## 5. Ekonomia 200 milisekund: Jak sprzedaje się użytkownika

Wchodząc na dowolną stronę internetową, nie jesteśmy tylko gościem – jesteśmy towarem. W ciągu zaledwie 200 milisekund (ułamek sekundy) odbywa się skomplikowany proces aukcyjny.

**==Screenshot for page 7==**
**==Screenshot for page 8==**

### Ustalanie profilu klienta (Look-alike)
Reklamodawca nie chce wyświetlać reklamy komukolwiek. Szuka osób o konkretnym profilu.
*   **Reklamodawca:** Określa, kogo szuka.
*   **Agencja Mediowa:** Zarządza kampanią.
*   **Broker Danych:** Gromadzi i profiluje nas na podstawie naszej aktywności w sieci.
*   **Profil Look-alike:** To modelowanie osób podobnych do obecnych klientów firmy.

**==Screenshot for page 9==**
**==Screenshot for page 10==**

### Licytacja w czasie rzeczywistym (Real-Time Bidding - RTB)
Kiedy otwierasz stronę, wysyłane jest zapytanie na giełdę reklam. Zawiera ono: Twój identyfikator, płeć, rok urodzenia, IP, lokalizację, zainteresowania oraz informację, z jakiej strony przychodzisz.
*   **SSP (Supply-Side Platform):** Platforma wydawcy strony, która wystawia nas na sprzedaż.
*   **Giełda (Ad Exchange):** Tu odbywa się licytacja.
*   **DSP (Demand-Side Platform):** Platforma kupująca, działająca w imieniu reklamodawcy.
*   **DMP (Data Management Platform):** Magazyn danych o użytkownikach, który podpowiada, czy warto nas kupić.

Cena za jedno takie wyświetlenie jest minimalna (np. 0,005 dolara), ale przy skali milionów kliknięć generuje to ogromne zyski.

**==Screenshot for page 11==**
**==Screenshot for page 12==**

### Synchronizowanie ciasteczek (Cookie Syncing)
Aby różne firmy wiedziały, że "użytkownik 123" na stronie A to ten sam "użytkownik 123" na stronie B, stosuje się synchronizację ciasteczek. Po wygranej aukcji, identyfikator trafia do zwycięzcy, co pozwala na rozpoznawanie nas w kolejnych licytacjach. Wykładowca zaleca regularne czyszczenie ciasteczek i zamykanie kart, by ograniczyć ten proceder.

---

## 6. Technologie śledzenia: HTTP, DNS i "Piksele Śmierci"

Śledzenie użytkownika nie ogranicza się tylko do standardowych ciasteczek w przeglądarce.

**==Screenshot for page 13==**
**==Screenshot for page 14==**

### Ciasteczka w DNS (RFC 7873)
Większość ludzi kojarzy ciasteczka z protokołem HTTP (strony WWW). Jednak istnieją również ciasteczka DNS. DNS to system, który zamienia nazwy domen (np. google.com) na adresy IP. Za każdym razem, gdy wpisujesz nazwę strony, odwiedzasz serwer DNS, który również może osadzać ciasteczka, śledząc Twoje zapytania.

**==Screenshot for page 15==**

### Analiza w Wiresharku
Na powyższym slajdzie widzimy zrzut ekranu z programu Wireshark (narzędzie do analizy ruchu sieciowego). Strzałka wskazuje na **DNS Cookies** – długi binarny ciąg przekazywany w pakietach danych. To dowód na to, że telemetria odbywa się na bardzo głębokim poziomie technicznym.

**==Screenshot for page 16==**

### Tracking Pixel (Piksel śledzący)
Firmy używają tzw. "transparentnych GIF-ów" o wymiarach 1x1 piksel. Są one niewidoczne dla ludzkiego oka.
*   **Jak to działa?** Strona ładuje obrazek o rozmiarze 44 bajtów z zewnętrznego serwera.
*   **Efekt:** Serwer odnotowuje Twój adres IP oraz fakt wczytania konkretnej podstrony.
*   Wykładowca podał przykład strony `Niebezpiecznik.pl`, która (mimo że zajmuje się bezpieczeństwem) również posiadała takie elementy śledzące, nie informując o tym wprost w ostrzeżeniach.

---

## 7. Telemetria w służbie publicznej i wywiad gospodarczy

Śledzenie danych ma również wymiar etyczny i polityczny, zwłaszcza gdy dotyczy serwisów publicznych.

**==Screenshot for page 17==**

### Raport o trackerach w serwisach rządowych
W 2019 roku powstał raport pokazujący, że serwisy publiczne (finansowane z podatków) w wielu krajach Europy posiadają wbudowane trackery komercyjnych firm (np. Google, Facebook). Oznacza to, że nasze dane o wizytach w urzędach czy szpitalach są przekazywane do prywatnych gigantów technologicznych.

**==Screenshot for page 18==**

### Wrażliwe dane
Na slajdzie widzimy, że śledzenie dotyczyło stron zawierających informacje o:
*   HIV
*   Ciąży
*   Problemach psychicznych
*   Alkoholizmie
*   Raku

Są to dane o najwyższym stopniu wrażliwości, które mimo to są profilowane przez algorytmy reklamowe.

### Wywiad gospodarczy przez Big Data
Big Data pozwala na prowadzenie taniego wywiadu gospodarczego. Śledząc zapytania i aktywność pracowników danej firmy w sieci, można odtworzyć zaawansowane projekty, nad którymi pracują. Kiedyś wymagało to szpiega, dziś wystarczy kupić odpowiedni zbiór danych.

---

## 8. Socjotechnika – Inżynieria społeczna w praktyce

Socjotechnika to metoda manipulacji ludźmi w celu wyłudzenia informacji lub skłonienia do określonych działań. Nie atakuje się tu komputera, lecz jego użytkownika.

**==Screenshot for page 19==**
**==Screenshot for page 20==**

### Studium przypadku: Lex Superior
Wykładowca omówił przykład pism wysyłanych przez firmę "Lex Superior". 
*   **Metoda:** Pismo wyglądało jak oficjalne wezwanie przedprocesowe. Użyto "dźwiękonaśladowczej" nazwy (Kancelaria Prawa Własności Intelektualnej), by uwiarygodnić oszustwo.
*   **Mechanizm:** Firma zgłosiła na policję sprawę udostępniania plików w sieci BitTorrent. Dzięki temu legalnie uzyskała od policji dane osób (adresy), do których następnie rozesłała wezwania do zapłaty (750 zł) w celu "polubownego rozwiązania sprawy".
*   **Podatność:** Wykorzystano lukę w procedurach prawnych i strach użytkowników przed konsekwencjami karnymi.

**==Screenshot for page 21==**

### 7 Fundamentalnych reguł socjotechnicznych (według Cialdiniego)
Wykładowca przedstawił kluczowe reguły psychologiczne wykorzystywane w manipulacji:
1.  **Reguła wzajemności:** Czujemy przymus odwdzięczenia się za otrzymane dobro (np. darmowa próbka w markecie).
2.  **Reguła konsekwencji:** Jeśli zaangażujemy się w coś małego, dążymy do kontynuacji, by nie wyjść na niekonsekwentnych. Bardzo niebezpieczne przy długofalowym profilowaniu.
3.  **Dowód społeczny:** Robimy to, co inni (instynkt stadny, ewolucyjnie powiązany z przetrwaniem na sawannie).
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy (dlatego w reklamach grają znani aktorzy).
5.  **Reguła autorytetu:** Trudno sprzeciwić się komuś, kto wydaje się mądrzejszy lub wyżej postawiony (np. "lekarz" w reklamie suplementów).
6.  **Reguła niedostępności:** Rzeczy trudne do zdobycia wydają się nam bardziej wartościowe.
7.  **Reguła wartości:** Chętniej walczymy o rzeczy, które uważamy za cenne.

---

## 9. Komunikacja niewerbalna i AI

Komunikacja to nie tylko słowa (komunikacja werbalna), ale przede wszystkim mowa ciała, gesty i mimika (komunikacja niewerbalna).

**==Screenshot for page 22==**
**==Screenshot for page 23==**

### Interpretacja emocji przez algorytmy
Współczesne systemy AI potrafią analizować mimikę twarzy przez kamerki internetowe. Algorytmy interpretują nasz stan emocjonalny (złość, radość, smutek) w reakcji na wyświetlane treści. Wykładowca podał przykłady:
*   **Facebook:** Systemy potrafią identyfikować osoby na granicy załamania nerwowego i podsuwać im porady psychologiczne.
*   **AI w telefonach:** Przykład kolegi wykładowcy, który zaczął agresywnie wyzywać asystenta AI w samochodzie, a ten w odpowiedzi połączył go z linią wsparcia dla osób agresywnych w USA.
*   **Copilot/Gemini:** Algorytmy te nie tylko przetwarzają tekst, ale uczą się interakcji z emocjami użytkownika (choć czasem same mogą wpływać na nastrój użytkownika negatywnie).

---

## 10. Bezpieczeństwo IT i błędy ludzkie (Human Factor)

Bezpieczeństwo systemu to nie tylko zapory ogniowe (firewalle), to przede wszystkim ludzie.

**==Screenshot for page 24==**

### Tabela podatności
Slajd przedstawia szeroką gamę zagrożeń: od wirusów i robaków, przez inżynierię społeczną (1.4.3), po awarie sprzętu i błędy oprogramowania. Kluczowym przesłaniem jest to, że **podatności zawsze występują na granicach** – między technologią, procedurą a człowiekiem.

**==Screenshot for page 25==**

### Typologia użytkowników (z przymrużeniem oka)
Firma Mediarecovery przygotowała charakterystyki osób, które mogą stanowić zagrożenie w firmie:
*   **Aktualizator:** Kolekcjonuje wersje programów.
*   **Maniakalny powielacz:** Kopiuje wszystko bez opamiętania.
*   **No-life:** Amator gier z ogromnymi zasobami ściągniętymi z sieci.
*   **Pedant:** Precyzyjnie kataloguje zasoby (nawet te nielegalne).
Wykładowca wspomniał też o grze **Pokemon Go** jako genialnym narzędziu wywiadowczym – ludzie za wirtualne punkty wchodzą w każdą dziurę i fotografują miejsca, gdzie nie dotarły kamery Google Street View.

---

## 11. Analiza incydentów bankowych

Wykładowca omówił kilka głośnych wpadek polskich banków, które pokazują, jak czynnik ludzki zawodzi.

**==Screenshot for page 26==**

### Błąd w Idea Banku – Wyciek adresów e-mail
Pracownik banku wysłał maila do wielu klientów, umieszczając ich adresy w polu "DW" (Do Wiadomości) zamiast "UDW" (Ukryte Do Wiadomości). W efekcie każdy klient widział adresy wszystkich pozostałych. To błąd ludzki, ale również błąd informatyków, którzy nie zablokowali takiej możliwości na serwerze pocztowym.

**==Screenshot for page 27==**

### Błąd w BZ WBK – Zmiana ustawień autoryzacji
W 2015/2016 roku bank zmienił oprogramowanie. Informatyk, prawdopodobnie przez błąd w liczeniu pól w bazie danych, ustawił wszystkim klientom opcję "płatność bez potwierdzenia SMS do 10 000 zł" na "NIE" (czyli wyłączył zabezpieczenie), choć klienci wcześniej mieli ją włączoną. Była to potężna podatność stworzona przez brak wyobraźni personelu technicznego.

**==Screenshot for page 28==**
**==Screenshot for page 29==**

### mBank i trackery wewnątrz panelu
Po zalogowaniu do mBanku odkryto polski tracker `get.2u.pl`. Jest to niedopuszczalne w bezpiecznej sesji bankowej, ponieważ pozwala podmiotom trzecim na profilowanie klientów banku.

**==Screenshot for page 30==**

### Atak na KNF (Komisja Nadzoru Finansowego)
Około 10 lat temu serwer KNF został zainfekowany. Pliki PDF z wytycznymi dla banków, które pobierali pracownicy sektora finansowego, były przekierowywane przez serwery w Chinach, tam infekowane złośliwym kodem i dopiero trafiały do celu. Pozwalało to na szpiegowanie całego sektora bankowego w Polsce.

---

## 12. Zarządzanie ryzykiem i warstwy zabezpieczeń

Na koniec wykładu omówiono ramy teoretyczne budowania bezpieczeństwa.

**==Screenshot for page 31==**

### Słabe punkty systemu obiegu informacji
Schemat pokazuje, że zagrożenie może czaić się wszędzie: u operatora, konserwatora (który wyłączy ochronę), programisty (który dopisze "tylne wejście" – backdoor), czy przez emisję ujawniającą (promieniowanie elektromagnetyczne monitora). Wykładowca wspomniał, że haker może zatrudnić się jako personel sprzątający, by przeprowadzić rekonesans.

**==Screenshot for page 32==**

### Związki w zarządzaniu ryzykiem (Norma PN-ISO/IEC 27001)
*   **Aktywem jest INFORMACJA.** To ona ma wartość.
*   Wartość informacji określa, czy hakerowi opłaca się atakować.
*   Jeśli koszt przełamania zabezpieczeń jest wyższy niż wartość danych, haker zazwyczaj odpuszcza (chyba że jest to atak celowy, polityczny).
*   Polityka bezpieczeństwa ma na celu redukcję ryzyka poprzez odpowiednie zabezpieczenia.

**==Screenshot for page 33==**

### Model ISO/OSI i warstwowość zabezpieczeń
Bezpieczeństwo powinno być realizowane na każdej z 7 warstw modelu ISO/OSI:
1.  Fizycznej
2.  Łącza danych
3.  Sieciowej
4.  Transportowej
5.  Sesji
6.  Prezentacji
7.  Aplikacji (tu najłatwiej wprowadzać zabezpieczenia, ale to za mało).

Tylko warstwowe podejście (Defense in Depth) zapewnia realną ochronę. Jedna podatność na jednej warstwie nie powinna prowadzić do całkowitego złamania systemu.

---

## 13. Dygresja: Smartfony i tożsamość cyfrowa

Wykładowca zakończył pytaniem o sytuację zgubienia smartfona, na którym mamy pełną tożsamość cyfrową.
*   Zablokowanie przez "Find My" (Apple) lub konto Google (Android) wymaga dostępu do komputera i pamiętania hasła.
*   Pojawia się problem autoryzacji dwuskładnikowej – jeśli jedyny kod przychodzi na zgubiony telefon, jesteśmy zablokowani.
*   Warto mieć drugi czynnik (np. zegarek z eSIM lub drugi telefon), by móc szybko zareagować. Koszt dodatkowej usługi (np. 9 zł za eSIM) jest niczym w porównaniu z kosztem stresu i potencjalnych strat przy kradzieży tożsamości.