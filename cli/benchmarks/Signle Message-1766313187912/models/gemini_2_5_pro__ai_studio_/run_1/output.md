# Gemini 2.5 Pro (Ai Studio) - Run 1

Token count: 14733
Word count: 5361
Character count: 41277

---

Jasne, oto bardzo szczegółowa i rozbudowana notatka z wykładu na podstawie dostarczonej transkrypcji i zdjęć, stworzona z myślą o osobie bez żadnej wcześniejszej wiedzy na ten temat.

***

### Wprowadzenie do Przetwarzania Danych (Big Data) i Analizy Społeczności

Wykład rozpoczyna się od omówienia potężnego i wszechobecnego zjawiska, jakim jest **Big Data**, czyli przetwarzanie ogromnych zbiorów danych. W dzisiejszym świecie generujemy niewyobrażalne ilości informacji – poprzez naszą aktywność w internecie, korzystanie z mediów społecznościowych, zakupy online, a nawet przemieszczanie się z telefonem w kieszeni. Big Data to dziedzina informatyki, która zajmuje się nie tylko gromadzeniem tych danych, ale przede wszystkim ich analizą w celu wyciągania wniosków, odkrywania wzorców i podejmowania lepszych decyzji.

Jednym z kluczowych zastosowań analizy Big Data jest optymalizacja usług i produktów. Firmy nieustannie monitorują, jak użytkownicy wchodzą w interakcję z ich serwisami internetowymi czy aplikacjami. Analizują, które funkcje są najczęściej używane, gdzie użytkownicy napotykają problemy, jak szybko ładują się strony. Wszystko to służy jednemu celowi: ulepszeniu doświadczenia klienta (ang. *User Experience*, UX) oraz zwiększeniu wydajności i responsywności systemów.

#### Sprzężenie Zwrotne z Mediami Społecznościowymi

Szczególnie cennym źródłem danych są media społecznościowe. To tam ludzie wyrażają swoje opinie, dzielą się frustracjami i chwalą produkty. Firmy wykorzystują te informacje jako bezcenne sprzężenie zwrotne (*feedback*). Analizując dyskusje na platformach takich jak Twitter, Facebook czy Instagram, mogą one:

1.  **Pozycjonować produkt, który jeszcze nie istnieje:** To jedna z bardziej zaawansowanych strategii. Firma może uruchomić kampanię reklamową produktu-widmo, który fizycznie jeszcze nie powstał. Następnie obserwuje reakcje potencjalnych klientów: czy pomysł się podoba? Jakie są najczęstsze pytania i wątpliwości? Jak duży jest zasięg dyskusji? Na podstawie tych danych można oszacować potencjalny popyt, określić optymalną skalę produkcji, a nawet dostosować cenę produktu do konkretnego regionu geograficznego, zanim jeszcze pierwsza sztuka zjedzie z linii produkcyjnej.
2.  **Zarządzać cyklem życia istniejącego produktu:** Każdy produkt, a zwłaszcza oprogramowanie, ma swój cykl życia. Niemożliwe jest stworzenie w 100% idealnego i bezbłędnego oprogramowania od razu. Gdyby firmy czekały na osiągnięcie perfekcji, żaden produkt nigdy nie trafiłby na rynek. Dlatego oprogramowanie jest wypuszczane po przejściu testów na pewnym, akceptowalnym poziomie. Błędy, niedokładności i luki bezpieczeństwa (podatności) ujawniają się dopiero w trakcie jego użytkowania przez miliony osób. Analiza zgłoszeń i dyskusji w mediach społecznościowych pozwala firmom szybko identyfikować krytyczne problemy – takie jak błędy powodujące zawieszanie się urządzenia czy problemy wynikające z degradacji podzespołów – i reagować na nie, wypuszczając aktualizacje i poprawki.

[**WSTAW ZDJĘCIE 159**]

Powyższy slajd doskonale ilustruje, jak wygląda analiza społeczności w praktyce. Jest to **graf sieciowy** (ang. *network graph*) przedstawiający interakcje między użytkownikami Twittera a oficjalnym kontem wsparcia technicznego firmy Dell (@DellCares).

*   **Co widzimy na grafie?**
    *   **Węzły (kropki):** Każda kropka to pojedynczy użytkownik Twittera.
    *   **Krawędzie (linie):** Linie łączące użytkowników symbolizują interakcje. Zielona linia oznacza, że jeden użytkownik "obserwuje" (ang. *follows*) drugiego. Niebieska linia oznacza interakcję w tweecie, taką jak odpowiedź ("replies-to") lub wzmianka ("mentions").
    *   **Struktura "Piasty i Szprych" (Hub and Spoke):** W centrum grafu znajduje się duży węzeł – to konto **@DellCares**. Działa ono jak "piasta" (hub), do której podłączonych jest wiele mniejszych węzłów – "szprych" (spokes). Te "szprychy" to indywidualni klienci, którzy piszą do Della z problemem. @DellCares odpowiada każdemu z nich, ale ci klienci zazwyczaj nie komunikują się między sobą. Jest to typowa struktura dla kont wsparcia technicznego.
    *   **Gęste grupy (klastry):** Na grafie widać również mniejsze, ale gęsto połączone grupy użytkowników. Są to społeczności ludzi, którzy nie tylko kontaktują się z @DellCares, ale także intensywnie dyskutują między sobą na temat problemów z produktami Della. Analiza słów kluczowych w tych grupach (np. "poorcustomerservice", "moreproblems") daje firmie bezpośredni wgląd w naturę i skalę problemów.
    *   **Izolaty (Isolates):** Na obrzeżach grafu znajdują się pojedyncze kropki, niepołączone z resztą sieci. Są to użytkownicy, którzy użyli słów kluczowych (np. "dellcares"), ale nikt (ani Dell, ani inni użytkownicy) nie wszedł z nimi w interakcję.

Taki graf to wizualizacja Big Data w czystej postaci. Pozwala on analitykom zrozumieć dynamikę społeczności, zidentyfikować kluczowe problemy i wpływowe osoby (tzw. influencerów) oraz ocenić skuteczność komunikacji firmy.

[**WSTAW ZDJĘCIE 160**]

Ten slajd przedstawia inny typ struktury społecznościowej, zwany **"Siecią Nadawczą" (Broadcast Network)**.

*   **Jak to działa?** Podobnie jak w poprzednim modelu, mamy tu centralną "piastę" (hub), która jest źródłem informacji. Jednak w tym przypadku interakcje są głównie jednokierunkowe. "Szprychy" (spokes) – czyli publiczność – odbierają komunikat od nadawcy i go powielają (np. poprzez retweetowanie), ale nie wchodzą w liczne interakcje między sobą.
*   **Przykład z życia:** Slajd pokazuje sieć dyskusji wokół hashtagu `#killthetrade`, dotyczącego walki z kłusownictwem i handlem kością słoniową. Centralnym punktem jest tu organizator kampanii lub wpływowa osoba, która publikuje treść, a reszta użytkowników ją udostępnia, szerząc zasięg komunikatu. Jest to model typowy dla mediów, organizacji pozarządowych, celebrytów czy polityków. Ich celem jest maksymalne rozpowszechnienie informacji, a nie prowadzenie dwustronnej dyskusji.
*   **Rola "Izolatów":** W tym modelu "izolaty" mają inne znaczenie. Wskazują one, że komunikat nadawcy dotarł poza grupę jego stałych obserwatorów ("regulars"), co świadczy o dużym zasięgu i skuteczności kampanii.

Porównanie tych dwóch slajdów pokazuje, jak analiza struktury sieci może ujawnić różne cele i dynamiki komunikacji w internecie.

#### Wyszukiwanie Wizualne i Analiza Obrazów

Kolejnym obszarem, w którym Big Data rewolucjonizuje nasze możliwości, jest analiza i wyszukiwanie danych wizualnych. Tradycyjne wyszukiwarki opierały się na tekście – wpisywaliśmy słowa kluczowe, a algorytm szukał pasujących stron. Dziś, dzięki rozwojowi **sztucznej inteligencji (AI)**, a w szczególności **widzenia komputerowego (Computer Vision)**, możemy wyszukiwać za pomocą obrazów.

Wyszukiwarki takie jak Google Images czy Yandex pozwalają na tzw. **wyszukiwanie odwrotne**. Możemy wgrać zdjęcie lub podać do niego link, a algorytm przeanalizuje jego zawartość – kształty, kolory, tekstury, a nawet rozpoznane obiekty czy twarze – i znajdzie podobne obrazy w internecie, a także informacje o tym, gdzie dany obraz się już pojawił.

[**WSTAW ZDJĘCIE 161**]

Slajd ten prezentuje zaawansowany interfejs do przeszukiwania ogromnych baz zdjęć według ich cech wizualnych. Jest to przykład systemu rozwijanego przez **DARPA (Defense Advanced Research Projects Agency)** – amerykańską agencję rządową odpowiedzialną za rozwój przełomowych technologii na potrzeby wojska. Systemy takie jak ten nie polegają na tagach czy opisach tekstowych. One "rozumieją" zawartość obrazu i potrafią grupować zdjęcia na podstawie faktycznych podobieństw wizualnych, co jest niezwykle potężnym narzędziem analitycznym. Konsumenckie wersje tej technologii, jak wspomniane wyszukiwanie obrazem w Google, są uproszczonym, ale powszechnie dostępnym zastosowaniem tych samych fundamentalnych zasad.

### Big Data w Służbie Administracji Publicznej: Przypadek Polski

Zdolność do gromadzenia i analizowania ogromnych ilości danych nie umknęła uwadze rządów i administracji publicznej, zwłaszcza w kontekście systemów podatkowych. W Polsce obserwujemy dynamiczną ewolucję w tym zakresie, która ma na celu uszczelnienie systemu i walkę z oszustwami podatkowymi, w szczególności z wyłudzeniami podatku VAT.

#### Od Jednolitego Pliku Kontrolnego (JPK) do Krajowego Systemu e-Faktur (KSeF)

[**WSTAW ZDJĘCIE 162**]

Slajd ten, mimo że pochodzi sprzed kilku lat (stworzony w okolicach 2018-2019 roku), doskonale ukazuje fundamenty cyfrowej transformacji polskiej skarbówki. Kluczowym elementem tej transformacji był **Jednolity Plik Kontrolny (JPK)**.

*   **Czym jest JPK?** JPK to ustandaryzowany format pliku XML, w którym przedsiębiorcy są zobowiązani przekazywać organom podatkowym szczegółowe dane ze swoich systemów księgowych. Zamiast tradycyjnych, papierowych kontroli, urzędnicy mogą teraz w sposób zautomatyzowany analizować dane z całej Polski.
*   **Struktury JPK:** Jak widać na slajdzie, JPK ma różne struktury, każda przeznaczona do innego rodzaju ewidencji:
    *   **JPK_KR:** Dane z ksiąg rachunkowych.
    *   **JPK_WB:** Dane z wyciągów bankowych.
    *   **JPK_MAG:** Dane z ewidencji magazynowej (obrót towarami).
    *   **JPK_VAT:** Szczegółowa ewidencja zakupów i sprzedaży na potrzeby podatku VAT.
    *   **JPK_FA:** Dane o wystawionych fakturach VAT.
    *   **JPK_PKPIR:** Dane z podatkowej księgi przychodów i rozchodów.
*   **Ograniczenie JPK:** Głównym mankamentem pierwotnej wersji JPK, na który zwraca uwagę wykładowca, był fakt, że pliki te były wysyłane okresowo, zazwyczaj raz na miesiąc. To oznaczało, że administracja skarbowa działała z opóźnieniem i nie miała możliwości weryfikacji transakcji w czasie rzeczywistym.

Ta niedoskonałość stała się impulsem do stworzenia znacznie bardziej zaawansowanego systemu: **Krajowego Systemu e-Faktur (KSeF)**. System ten, wdrażany stopniowo, docelowo ma zrewolucjonizować obieg faktur w Polsce. W modelu KSeF każda faktura wystawiona między przedsiębiorcami będzie musiała przejść przez centralny system Ministerstwa Finansów. W momencie kliknięcia "Wystaw fakturę" w programie księgowym, zostanie ona natychmiast wysłana do KSeF, gdzie otrzyma unikalny numer identyfikacyjny i dopiero wtedy zostanie uznana za prawnie wystawioną i będzie mogła trafić do odbiorcy.

Dla Ministerstwa Finansów jest to narzędzie o ogromnym potencjale. Pozwoli na:
*   **Analizę w czasie rzeczywistym:** Urzędnicy będą widzieć transakcje niemal natychmiast po ich zawarciu.
*   **Automatyczne krzyżowe weryfikacje:** System będzie mógł automatycznie zestawiać faktury zakupu u jednego przedsiębiorcy z fakturami sprzedaży u jego kontrahenta, co błyskawicznie wykryje tzw. "puste faktury" i próby wyłudzenia VAT.
*   **Głęboką analizę przepływów towarowych i finansowych:** Dane z KSeF, połączone z danymi z JPK_MAG (magazyny) i JPK_WB (banki), stworzą kompletny obraz gospodarki, pozwalający na identyfikację skomplikowanych łańcuchów oszustw.

#### Wizja Przyszłości: Czy Twoje Dane to Przychód?

Wykładowca, patrząc w przyszłość, przedstawia intrygujący scenariusz, który ilustruje, jak daleko może sięgać analiza danych w systemie podatkowym.

[**WSTAW ZDJĘCIE 163**]

Na tym slajdzie widzimy hipotetyczną sytuację:

*   Klient A i Klient B kupują tę samą czekoladę.
*   Klient B płaci standardową cenę 10 zł.
*   Klient A, dzięki posiadaniu aplikacji lojalnościowej ("MOJA"), płaci tylko 6 zł.

Różnica wynosi 4 zł. Skąd się wzięła ta zniżka? Z punktu widzenia klienta, to po prostu promocja. Ale z perspektywy Big Data, sytuacja jest bardziej złożona. Klient A, instalując aplikację i zgadzając się na jej warunki, de facto **sprzedał swoje dane**: informacje o swoich zakupach, preferencjach, a być może także lokalizacji i danych demograficznych. Firma (w tym przypadku sieć sklepów) zapłaciła mu za te dane, udzielając rabatu w wysokości 4 zł.

Wykładowca stawia prowokacyjną tezę: czy Ministerstwo Finansów, mając dostęp do tak szczegółowych danych o transakcjach (dzięki e-paragonom i KSeF), mogłoby pewnego dnia zinterpretować te 4 zł jako **dodatkowy przychód** dla Klienta A? Przychód uzyskany z tytułu "wykonanej pracy" (udostępnienia danych) lub "sprzedaży" tychże danych. W takim scenariuszu, przy rocznym rozliczeniu podatkowym (PIT), urząd skarbowy mógłby automatycznie dokonać korekty zeznania, doliczając sumę wszystkich takich "rabatów" do dochodu klienta i nakazując zapłatę podatku.

Choć dziś wydaje się to futurystyczne, pokazuje to potencjalne konsekwencje życia w świecie, w którym każda transakcja jest cyfrowo rejestrowana i analizowana.

[**WSTAW ZDJĘCIE 164**]

Wprowadzenie **e-paragonu** jest kolejnym krokiem w tej cyfrowej rewolucji. E-paragon to cyfrowa wersja tradycyjnego, papierowego paragonu fiskalnego, którą klient może otrzymać np. w aplikacji mobilnej.

*   **Korzyści dla klienta i sprzedawcy:** Wygoda, oszczędność papieru, łatwość archiwizacji dowodów zakupu.
*   **Korzyści dla analityków (i rządu):** E-paragony tworzą gigantyczny zbiór danych o tym, co, gdzie, kiedy i za ile kupują konsumenci. Jak słusznie zauważa wykładowca, te dane są bezcenne dla banków (które mogą lepiej oceniać zdolność kredytową), dla sieci handlowych (które mogą optymalizować ofertę i marketing), a także dla samego Ministerstwa Finansów. Istnieje ogromny rynek handlu takimi zagregowanymi i zanonimizowanymi danymi, a firmy z sektora Big Tech są gotowe płacić za nie ogromne pieniądze.

Kwestia, kto i na jakich zasadach będzie miał dostęp do tych danych, oraz jak będzie chroniona prywatność konsumentów, jest jednym z największych wyzwań technologicznych i prawnych naszej epoki. Jako przyszli specjaliści techniczni, musicie być świadomi tych trendów i potrafić oceniać ich implikacje.

### Anatomia Reklamy Cyfrowej: 200 Milisekund z Życia Użytkownika

Internet, który znamy dzisiaj, jest w dużej mierze finansowany przez reklamę. Kiedyś strony internetowe były prostymi dokumentami tekstowymi. Z czasem ewoluowały, dodając grafikę, interaktywność, a w końcu stały się złożonymi platformami, które oferują szeroki wachlarz usług. Wiele z tych usług, które kiedyś były tylko dodatkiem, dziś stanowi rdzeń działalności potężnych firm technologicznych.

Każdy z nas, wchodząc na stronę internetową, staje się częścią niewidzialnego, ale niezwykle szybkiego i złożonego procesu. Stajemy się towarem, a dokładniej – okazją do wyświetlenia reklamy. W ciągu zaledwie **200 milisekund** (0,2 sekundy) – czyli krócej niż mrugnięcie okiem – od momentu, gdy klikniemy link, w tle rozgrywa się zautomatyzowana aukcja. Reklamodawcy z całego świata licytują w czasie rzeczywistym prawo do wyświetlenia nam swojej reklamy.

[**WSTAW ZDJĘCIE 165**]

Ten slajd pokazuje typową, rozbudowaną strukturę nowoczesnego serwisu internetowego. Składa się on z wielu połączonych ze sobą elementów: strony głównej, oferty, bloga, sklepu, sekcji FAQ. Każda z tych podstron to potencjalne miejsce na wyświetlenie reklamy.

#### Proces Licytacji w Czasie Rzeczywistym (Real-Time Bidding, RTB)

Cały ekosystem reklamy cyfrowej jest skomplikowany, ale można go rozbić na kilka kluczowych elementów i kroków.

[**WSTAW ZDJĘCIE 166**]

**Krok 0: Ustalenie Profilu Klienta (tzw. Look-alike)**

Zanim dojdzie do aukcji, reklamodawca musi wiedzieć, do kogo chce dotrzeć. Jedną z najskuteczniejszych metod jest tworzenie tzw. **grup odbiorców podobnych (look-alike audiences)**.

1.  **Reklamodawca** posiada bazę swoich najlepszych, obecnych klientów (w systemie **CRM - Customer Relationship Management**).
2.  Przekazuje te dane (w formie zanonimizowanej, np. zahaszowanych adresów e-mail) do **agencji mediowej**.
3.  Agencja, korzystając z usług **Brokera Danych** lub platformy **DMP (Data Management Platform)**, szuka w internecie innych użytkowników, którzy mają cechy wspólne z najlepszymi klientami reklamodawcy. Te cechy to m.in. demografia (wiek, płeć), lokalizacja, zainteresowania, historia przeglądania, historia zakupów.
4.  W ten sposób powstaje profil poszukiwanego klienta – osoba, która z dużym prawdopodobieństwem również będzie zainteresowana produktem. Ten profil staje się podstawą do licytacji.

[**WSTAW ZDJĘCIE 167**] & [**WSTAW ZDJĘCIE 169**]

**Kroki 1-5: Aukcja**

Teraz prześledźmy, co dzieje się w te 200 milisekund, gdy użytkownik wchodzi na stronę.

1.  **Użytkownik/Użytkowniczka** wpisuje adres strony w **przeglądarce**.
2.  Strona internetowa (**Wydawca**) ładuje się. W jej kodzie znajduje się skrypt, który informuje **Serwer Reklam Wydawcy**, że jest wolne miejsce na reklamę i że właśnie pojawił się na nim użytkownik.
3.  Serwer Reklam wysyła zapytanie do **Platformy Podaży (Supply-Side Platform, SSP)**. Zadaniem SSP jest sprzedaż powierzchni reklamowej wydawcy po jak najwyższej cenie.
4.  SSP wysyła na **Giełdę Reklam (Ad Exchange)** zapytanie o licytację (ang. *bid request*). To zapytanie zawiera zanonimizowane informacje o użytkowniku i stronie, na której się on znajduje.
5.  Giełda rozsyła to zapytanie do wielu **Platform Popytu (Demand-Side Platform, DSP)**. Zadaniem DSP jest kupowanie powierzchni reklamowej w imieniu reklamodawców po jak najkorzystniejszej cenie, docierając do właściwych użytkowników.

[**WSTAW ZDJĘCIE 168**]

Slajd ten szczegółowo opisuje, jakie dane zawiera zapytanie wysyłane na giełdę reklam:

*   **Identyfikator użytkownika:** Unikalny numer przypisany do przeglądarki użytkownika (zapisany w pliku cookie).
*   **Płeć, rok urodzenia:** Jeśli użytkownik kiedykolwiek podał te dane w którymś z serwisów wchodzących w skład sieci reklamowej.
*   **Numer IP:** Pozwala na przybliżoną geolokalizację.
*   **Lokalizacja:** Czasem bardziej precyzyjna, jeśli użytkownik wyraził na to zgodę.
*   **Zainteresowania:** Wywnioskowane na podstawie historii przeglądanych stron.
*   **Link/treść wyszukiwania:** Informacja, skąd użytkownik trafił na stronę (np. z jakiego wyszukiwania w Google), co jest silnym sygnałem jego bieżących intencji.
*   **Kategoria strony:** Np. "sport", "motoryzacja", "wiadomości".

**Kroki 6-9: Decyzja i Wyświetlenie Reklamy**

1.  Każdy DSP analizuje otrzymane dane. Może je dodatkowo wzbogacić informacjami od **Brokera Danych** lub z własnej **Platformy Zarządzania Danymi (DMP)**.
2.  Na podstawie profilu poszukiwanego klienta (określonego wcześniej przez **Reklamodawcę** i **Agencję Mediową**), DSP decyduje, czy ten konkretny użytkownik na tej konkretnej stronie jest wart licytacji.
3.  Jeśli tak, DSP składa ofertę, np. 0.005 dolara, za wyświetlenie reklamy.
4.  Giełda Reklam w ułamku sekundy zbiera oferty od wszystkich DSP, wybiera najwyższą i informuje zwycięzcę. Zwycięska reklama jest przesyłana z powrotem przez cały łańcuch (DSP -> Giełda -> SSP -> Serwer Reklam) i ostatecznie wyświetla się w przeglądarce użytkownika.

Cały ten proces jest w pełni zautomatyzowany i powtarza się miliardy razy dziennie na całym świecie.

#### Rola Ciasteczek (Cookies)

Kluczowym elementem, który spaja cały ten system, są **ciasteczka (cookies)**. Są to małe pliki tekstowe, które strony internetowe zapisują na naszym komputerze lub smartfonie. Służą one do "pamiętania" nas między kolejnymi wizytami. W kontekście reklamy, każda platforma (SSP, DSP, DMP) przypisuje naszej przeglądarce unikalny identyfikator w swoim ciasteczku.

[**WSTAW ZDJĘCIE 170**]

**Synchronizowanie Ciasteczek (Cookie Syncing / Matching)**

Po wygranej licytacji dochodzi do ważnego procesu zwanego **synchronizacją ciasteczek**.

*   **Problem:** Platforma SSP zna użytkownika pod swoim ID (np. ID-SSP = 123). Zwycięska platforma DSP zna tego samego użytkownika pod swoim, zupełnie innym ID (np. ID-DSP = ABC). Aby DSP mogło w przyszłości rozpoznać tego użytkownika na innych stronach (i np. nie pokazywać mu w kółko tej samej reklamy), musi dowiedzieć się, że jego ID "ABC" odpowiada ID "123" w systemie SSP.
*   **Rozwiązanie:** SSP, poprzez specjalne przekierowanie w przeglądarce użytkownika, wysyła do DSP informację: "Użytkownik, którego znasz jako ID-SSP=123, to ten sam, którego ty powinieneś znać". DSP zapisuje to powiązanie w swojej bazie.

Dzięki temu procesowi różne firmy w ekosystemie reklamowym budują coraz bardziej kompletny profil naszej aktywności w sieci, co pozwala na coraz precyzyjniejsze targetowanie reklam. Dlatego tak ważne jest regularne czyszczenie ciasteczek w przeglądarce, aby utrudnić to profilowanie.

[**WSTAW ZDJĘCIE 171**]

Dla osób zainteresowanych technicznymi szczegółami, działanie ciasteczek jest precyzyjnie zdefiniowane w oficjalnych dokumentach standaryzacyjnych internetu, zwanych **RFC (Request for Comments)**. Slajd pokazuje dokument **RFC 6265**, który jest techniczną biblią dla każdego, kto chce zrozumieć, jak działają ciasteczka HTTP. Definiuje on m.in. takie atrybuty ciasteczka jak:
*   `Domain` i `Path`: Określają, dla jakich stron ciasteczko jest ważne.
*   `Expires` / `Max-Age`: Określają, jak długo ciasteczko ma być przechowywane.
*   `Secure`: Wymusza przesyłanie ciasteczka tylko przez szyfrowane połączenie HTTPS.
*   `HttpOnly`: Uniemożliwia dostęp do ciasteczka skryptom JavaScript, co chroni przed niektórymi atakami.

[**WSTAW ZDJĘCIE 174**] & [**WSTAW ZDJĘCIE 175**]

Wykładowca podkreśla, że ciasteczka nie są domeną wyłącznie przeglądarek internetowych. Wykorzystywane są również w innych protokołach, na przykład w **DNS (Domain Name System)** – systemie, który tłumaczy zrozumiałe dla nas nazwy stron (np. `www.google.com`) na adresy IP zrozumiałe dla komputerów. W DNS ciasteczka (zgodnie z **RFC 7873**) pełnią funkcję zabezpieczającą, pomagając serwerom weryfikować, czy zapytanie pochodzi od uprawnionego klienta, co chroni przed pewnymi typami ataków. Slajd z programem **Wireshark** (narzędziem do analizy ruchu sieciowego) pokazuje surowe dane pakietu DNS, w którym wyraźnie widać przesyłane "ciasteczko DNS".

### Niewidzialni Szpiedzy: Zaawansowane Techniki Śledzenia

Firmy analityczne i reklamowe nieustannie poszukują nowych, coraz bardziej subtelnych sposobów na śledzenie aktywności użytkowników. Jedną z klasycznych i wciąż popularnych metod jest tzw. **piksel śledzący (tracking pixel)**.

[**WSTAW ZDJĘCIE 176**]

Slajd ten przedstawia analizę takiego piksela.

*   **Czym jest piksel śledzący?** Jest to miniaturowy, najczęściej przezroczysty obrazek o wymiarach 1x1 piksela, umieszczony w kodzie strony internetowej lub w wiadomości e-mail. Jest on dla ludzkiego oka całkowicie niewidoczny.
*   **Jak działa śledzenie?** Magia nie tkwi w samym obrazku, ale w fakcie, że aby go wyświetlić, przeglądarka musi wysłać żądanie do serwera, na którym ten obrazek jest przechowywany (w tym przypadku serwera Facebooka, na co wskazuje adres `https://www.facebook.com/tr/...`). To żądanie, podobnie jak w przypadku licytacji reklam, zawiera szereg informacji:
    *   Adres IP użytkownika.
    *   Informacje o przeglądarce i systemie operacyjnym.
    *   **Adres URL strony, na której piksel został załadowany** (w tym przypadku `dl=https%3A%2F%2Fniebezpiecznik.pl...`).
*   **Wnioski:** Samo wysłanie tego żądania informuje właściciela piksela (np. Facebooka), że użytkownik o danym IP odwiedził konkretną stronę. To pozwala budować historię przeglądania nawet poza własnym serwisem. Wykładowca z nutą ironii zauważa, że ten konkretny piksel został znaleziony na stronie `niebezpiecznik.pl` – popularnym polskim portalu o bezpieczeństwie IT, co pokazuje, jak wszechobecne jest to zjawisko. Nawet ci, którzy uczą o prywatności, są częścią ekosystemu śledzenia.

Możliwości są ogromne. Używając dwóch różnych pikseli na stronie, można by śledzić nie tylko samą wizytę, ale też to, w które konkretnie sekcje strony użytkownik zaglądał, co daje jeszcze głębszy wgląd w jego zainteresowania.

#### Skutki Śledzenia w Świecie Rzeczywistym

Konsekwencje tego masowego zbierania danych wykraczają poza personalizację reklam.

*   **Wywiad gospodarczy:** Pracownicy firm, szukając w internecie rozwiązań problemów zawodowych, nieświadomie ujawniają, nad czym pracuje ich firma. Analizując zapytania i odwiedzane strony przez grupę pracowników z danej firmy, można z dużą precyzją odtworzyć, jakie projekty są tam prowadzone, jakie technologie są wykorzystywane i z jakimi problemami się borykają. To potężne i stosunkowo tanie narzędzie dla konkurencji.
*   **Śledzenie w serwisach publicznych:** Szczególnie niepokojące jest zjawisko umieszczania trackerów w serwisach rządowych i publicznych, które są finansowane z naszych podatków.

[**WSTAW ZDJĘCIE 177**] & [**WSTAW ZDJĘCIE 181**]

Te slajdy pochodzą z raportu, który analizował obecność firm śledzących na stronach rządowych i zdrowotnych w różnych krajach Europy. Wyniki są alarmujące. Okazuje się, że serwisy publiczne, na których obywatele szukają informacji na bardzo wrażliwe tematy (HIV, ciąża, choroby psychiczne, alkoholizm, nowotwory), są naszpikowane trackerami komercyjnych firm. Oznacza to, że nasza aktywność na tych stronach jest monitorowana i wykorzystywana do budowania profili, które następnie mogą być użyte w celach komercyjnych. Powstaje fundamentalne pytanie: dlaczego instytucje publiczne, które sami finansujemy, uczestniczą w procederze profilowania obywateli na rzecz prywatnych korporacji, zamiast chronić ich prywatność?

### Inżynieria Społeczna: Atak na Najsłabsze Ogniwo

Do tej pory omawialiśmy głównie techniczne aspekty gromadzenia danych i bezpieczeństwa. Jednak najsłabszym ogniwem w każdym systemie zabezpieczeń bardzo często nie jest technologia, ale człowiek. **Inżynieria społeczna (socjotechnika)** to sztuka manipulowania ludźmi w celu skłonienia ich do wykonania określonych działań lub ujawnienia poufnych informacji. Atakujący wykorzystują nasze naturalne skłonności, emocje i błędy poznawcze.

Socjotechnika nie jest nowym zjawiskiem. Zmieniają się tylko kanały komunikacji. Kiedyś były to oszustwa "na wnuczka" przekazywane listownie, potem przez e-mail, a dziś przez telefon (vishing) i SMS (smishing). Wkrótce, dzięki rozwojowi AI i technologii deepfake, możemy spodziewać się ataków wideo w czasie rzeczywistym, gdzie oszust będzie podszywał się pod członka naszej rodziny.

[**WSTAW ZDJĘCIE 185**] & [**WSTAW ZDJĘCIE 186**]

Te slajdy prezentują klasyczny przykład ataku socjotechnicznego w formie papierowego wezwania do zapłaty. Przeanalizujmy użyte w nim techniki manipulacji:

1.  **Kreowanie autorytetu:** Nazwa "Kancelaria Prawa Własności Intelektualnej Lex Superior SP. Z O.O." brzmi bardzo oficjalnie i profesjonalnie, choć w rzeczywistości jest to zwykła spółka z o.o., jak każda inna. Użycie prawniczej terminologii ("sygnatura sprawy", "przestępstwo", "art. 116 Ustawy o prawie autorskim") ma na celu onieśmielenie odbiorcy.
2.  **Wywoływanie strachu:** Pismo mówi o "popełnionym przestępstwie" i grozi "karą pozbawienia wolności do lat dwóch". To silny bodziec emocjonalny, który paraliżuje racjonalne myślenie.
3.  **Tworzenie presji czasu:** Odbiorca ma tylko "7 dni" na zapłatę. To celowe działanie, aby uniemożliwić mu spokojne zastanowienie się, konsultację z kimś mądrzejszym czy weryfikację informacji.
4.  **Uwiarygodnienie:** Atakujący wykorzystują realne działania. Firma faktycznie udostępniła w sieci BitTorrent plik chroniony prawem autorskim, a następnie zgłosiła sprawę na policję. Policja, działając zgodnie z prawem, przeprowadziła dochodzenie i ustaliła adresy IP osób, które ten plik pobierały i udostępniały. Następnie, w toku postępowania, firma uzyskała dostęp do danych osobowych tych osób. W ten sposób oszuści wykorzystali aparat państwa jako darmowe narzędzie do zbierania danych swoich przyszłych ofiar.

Ten przykład pokazuje, że podatności mogą istnieć nie tylko w technologii, ale także w procedurach (w tym w prawie) i w psychice ludzkiej. Budowanie bezpieczeństwa musi obejmować wszystkie te trzy obszary.

#### Fundamentalne Reguły Socjotechniczne

Istnieje kilka uniwersalnych zasad psychologicznych, na których bazują ataki socjotechniczne. Ich znajomość pozwala lepiej się przed nimi bronić. Wykładowca przedstawia je jako "fundamentalne reguły socjotechniczne", które w dużej mierze pokrywają się ze słynnymi zasadami wpływu społecznego Roberta Cialdiniego.

[**WSTAW ZDJĘCIE 21**]

1.  **Reguła wzajemności:** Czujemy wewnętrzny przymus, by odwdzięczyć się za otrzymaną przysługę, prezent czy pomoc. Dlatego w marketach częstują nas darmowymi próbkami – czujemy się zobowiązani do zakupu.
2.  **Reguła konsekwencji (i zaangażowania):** Gdy już w coś się zaangażujemy (nawet w niewielkim stopniu), dążymy do tego, by być konsekwentni w swoich działaniach. Oszuści często stosują technikę "stopy w drzwiach" – proszą najpierw o małą przysługę, a potem o coraz większe.
3.  **Reguła dowodu społecznego:** Uznajemy, że jakieś zachowanie jest poprawne, jeśli widzimy, że inni też tak postępują. Jesteśmy istotami stadnymi. Wykładowca trafnie zauważa, że to ewolucyjna spuścizna – na sawannie ci, którzy bez zastanowienia uciekali razem z resztą stada na widok lwa, mieli większe szanse na przetrwanie i przekazanie genów.
4.  **Reguła sympatii (lubienia):** Chętniej ulegamy prośbom osób, które znamy i lubimy. Dlatego w reklamach występują popularni aktorzy i celebryci. Oszuści starają się szybko zbudować nić sympatii, udając, że mają z nami coś wspólnego.
5.  **Reguła autorytetu:** Mamy tendencję do ulegania poleceniom osób postrzeganych jako autorytety (lekarze, profesorowie, policjanci, eksperci). Oszuści często podszywają się pod takie osoby (np. "dzwonię z działu bezpieczeństwa banku"). Najlepszą obroną jest zadawanie pytań i weryfikacja.
6.  **Reguła niedostępności:** Rzeczy, które są rzadkie, unikalne lub ograniczone czasowo, wydają nam się bardziej wartościowe. Stąd hasła marketingowe typu "ostatnie sztuki", "oferta ważna tylko do północy".
7.  **Reguła wartości (maksymalizacji zysku):** Naturalnie dążymy do tego, by podejmować decyzje, które przyniosą nam największą korzyść. Walczymy chętniej o rzeczy postrzegane jako bardziej wartościowe.

#### Komunikacja Niewerbalna i AI

[**WSTAW ZDJĘCIE 191**] & [**WSTAW ZDJĘCIE 194**]

Komunikacja międzyludzka to nie tylko słowa (komunikacja werbalna). Ogromną część informacji przekazujemy w sposób niewerbalny – poprzez mimikę twarzy, gesty, postawę ciała, ton głosu, a nawet wygląd i otoczenie.

Przełom polega na tym, że dziś algorytmy sztucznej inteligencji potrafią analizować tę komunikację niewerbalną na masową skalę. Kamerka w naszym laptopie czy smartfonie może śledzić naszą mimikę i ruchy gałek ocznych, analizując w czasie rzeczywistym nasze reakcje emocjonalne na wyświetlane treści. Mikrofon może analizować ton głosu, wykrywając stres, ekscytację czy zniecierpliwienie.

To otwiera zupełnie nowe możliwości manipulacji. System może dynamicznie dostosowywać treść, by wywołać w nas pożądane emocje. Wykładowca przytacza przykład kolegi, który testując AI w swoim telefonie, zaczął zachowywać się agresywnie, a system automatycznie połączył go z infolinią dla osób z problemami z agresją. To pokazuje, że algorytmy już teraz potrafią interpretować nasze stany emocjonalne i podejmować na tej podstawie działania.

Implikacje dla bezpieczeństwa są ogromne. Atak na firmę w przyszłości może nie polegać na szukaniu luki w oprogramowaniu, ale na precyzyjnym, długofalowym ataku socjotechnicznym na sprofilowanego pracownika, mającym na celu doprowadzenie go do stanu emocjonalnego, w którym popełni krytyczny błąd.

### Czynnik Ludzki w Bezpieczeństwie IT: Błędy Celowe i Niecelowe

Człowiek w systemie bezpieczeństwa może być źródłem problemów na dwa sposoby: poprzez działania niecelowe (błędy, zaniedbania, brak wiedzy) oraz działania celowe (sabotaż, kradzież danych).

[**WSTAW ZDJĘCIE 24**]

Ten slajd przedstawia taksonomię, czyli klasyfikację, różnego rodzaju incydentów i zagrożeń w cyberprzestrzeni. Wiele z nich, jak np. "zaniedbanie" (2.2.2) czy "brak wiedzy" (2.2.4), jest bezpośrednio związanych z czynnikiem ludzkim. Dlatego jeśli w jakimś procesie można wyeliminować czynnik ludzki (np. poprzez automatyzację), z punktu widzenia bezpieczeństwa często warto to zrobić.

[**WSTAW ZDJĘCIE 25**]

Slajd ten w humorystyczny sposób przedstawia różne typologie "pracowników-piratów", czyli osoby, których nawyki i skłonności mogą stwarzać zagrożenie dla firmy:

*   **Aktualizator:** Ma obsesję na punkcie posiadania najnowszych wersji oprogramowania, często pobieranych z niezaufanych źródeł.
*   **Kompresor:** Oszczędza miejsce na dysku za wszelką cenę, archiwizując wszystko, co może prowadzić do utraty danych lub problemów z ich odzyskaniem.
*   **No-life:** Gromadzi ogromne ilości gier, często pirackich, które mogą zawierać złośliwe oprogramowanie.
*   **Pedant:** Precyzyjnie kataloguje swoje zbiory pirackich multimediów, co samo w sobie jest działalnością nielegalną i ryzykowną.

Choć przedstawione w żartobliwej formie, te archetypy ilustrują realne ryzyka. Działy HR, rekrutując pracowników na wrażliwe stanowiska (np. administratora systemów), powinny brać pod uwagę nie tylko certyfikaty i umiejętności techniczne, ale także cechy osobowości i potencjalne słabości, które mogłyby zostać wykorzystane w ataku socjotechnicznym.

#### Studia Przypadków: Błędy, które Kosztowały Miliony

Wykładowca przedstawia kilka autentycznych przypadków, które doskonale ilustrują, jak błędy ludzkie prowadzą do poważnych incydentów bezpieczeństwa.

*   **Przypadek Idea Banku:** Pracownik, wysyłając masową korespondencję do klientów, umieścił wszystkie adresy e-mail w polu "Do" (lub "DW") zamiast w polu "UDW" (Ukryte Do Wiadomości). W rezultacie każdy odbiorca zobaczył adresy e-mail wszystkich pozostałych, co stanowiło poważne naruszenie danych osobowych. Kto zawinił?
    *   **Pracownik:** Popełnił błąd. Mógł być nowy, źle przeszkolony lub po prostu rozkojarzony.
    *   **Dział IT:** Przede wszystkim zawinił dział IT. Dobrą praktyką jest konfigurowanie firmowych serwerów pocztowych w taki sposób, aby blokowały możliwość wysyłania wiadomości do dużej liczby odbiorców w polach "Do"/"DW" lub automatycznie konwertowały je na wysyłkę indywidualną. Technologia powinna chronić przed takimi prostymi, ludzkimi błędami.

*   **Przypadek BZ WBK (obecnie Santander):**
    1.  **Atak phishingowy (maj 2016):** Przestępcy, mając bazę adresów e-mail klientów banku (być może z wcześniejszego wycieku, jak ten w Idea Banku), rozesłali fałszywe wiadomości o zablokowaniu konta, kierujące na sklonowaną stronę banku w celu wyłudzenia danych logowania.
    2.  **Prawdziwa przyczyna podatności (marzec 2016):** Kilka miesięcy wcześniej bank wdrożył aktualizację systemu bankowości internetowej. Jedną ze zmian było wprowadzenie opcji płatności "Przelewem24" bez dodatkowej autoryzacji SMS-em lub tokenem dla transakcji do 10 000 zł. Programista odpowiedzialny za migrację danych użytkowników popełnił błąd – prawdopodobnie źle policzył pola w strukturze danych ustawień konta. Zamiast ustawić nową opcję na domyślnie najbezpieczniejszą wartość ("wymagaj autoryzacji"), ustawił ją wszystkim klientom na wartość najmniej bezpieczną ("nie wymagaj autoryzacji"). Chciał być może "dobry dla klientów" lub ukryć swój błąd, ale w rzeczywistości stworzył gigantyczną lukę bezpieczeństwa, którą później wykorzystali przestępcy. To klasyczny przykład braku wyobraźni i myślenia o bezpieczeństwie na etapie projektowania i wdrażania oprogramowania.

*   **Przypadek mBanku:**
    [**WSTAW ZDJĘCIE 28**] & [**WSTAW ZDJĘCIE 29**]
    W serwisie transakcyjnym mBanku, czyli w części dostępnej **po zalogowaniu**, znaleziono tracker firmy Gemius (polskiej firmy analitycznej). Jest to niedopuszczalne z punktu widzenia bezpieczeństwa. Żadne zewnętrzne skrypty ani zasoby nie powinny być ładowane w bezpiecznej, uwierzytelnionej sesji bankowej.
    *   **Potencjalne ryzyko:** Choć mBank tłumaczył, że dane były anonimowe i służyły tylko do mierzenia ruchu, istniało realne ryzyko. Gemius, jako firma obecna na wielu stronach (np. w sklepach internetowych), mogłaby za pomocą mechanizmu ciasteczek powiązać aktywność użytkownika w banku z jego aktywnością w innych miejscach. Sklep internetowy mógłby teoretycznie uzyskać informację o tym, jakie saldo na koncie ma odwiedzający go klient, i na tej podstawie dynamicznie zmieniać ceny produktów.

*   **Przypadek KNF (Komisja Nadzoru Finansowego):**
    [**WSTAW ZDJĘCIE 30**]
    Strona internetowa KNF, która nie była wtedy szyfrowana (działała po HTTP, a nie HTTPS), została zainfekowana złośliwym kodem. Kod ten przekierowywał ruch użytkowników przez serwery w Azji. Pracownik banku, pobierając ze strony KNF oficjalny dokument (np. z wytycznymi nadzoru), w rzeczywistości pobierał plik, który po drodze został zainfekowany złośliwym oprogramowaniem. Był to tzw. **atak typu "watering hole" (wodopój)** – atakujący nie uderzają bezpośrednio w swój cel (bank), ale zatruwają miejsce, do którego cel regularnie przychodzi (strona KNF).

### Systemowe Podejście do Bezpieczeństwa

Incydenty te pokazują, że bezpieczeństwo to nie pojedynczy produkt (np. antywirus), ale złożony proces, który musi obejmować całą organizację.

[**WSTAW ZDJĘCIE 31**]

Ten schemat ilustruje słabe punkty w typowym systemie obiegu informacji. Zagrożenia mogą pojawić się na każdym etapie:

*   **Podsłuch i przesłuchy** na liniach komunikacyjnych.
*   **Kradzież lub nieautoryzowane kopiowanie** danych ze zbiorów.
*   **Ataki na urządzenia** (awarie, niewłaściwe połączenia).
*   **Manipulacje ze strony personelu:**
    *   **Operator:** Może celowo zmienić system operacyjny na wersję z lukami.
    *   **Konserwator/Serwisant:** Może wyłączyć zabezpieczenia lub użyć niekompatybilnych narzędzi.
    *   **Programista systemowy:** Może celowo zneutralizować zabezpieczenia lub dodać tzw. "backdoora" (tylne wejście).
    *   **Użytkownik końcowy:** Może paść ofiarą phishingu i ujawnić swoje dane uwierzytelniające.
*   Nawet **personel sprzątający** może stanowić zagrożenie, jeśli zostanie zwerbowany przez atakujących do przeprowadzenia rekonesansu lub fizycznego podłączenia złośliwego urządzenia.

#### Zarządzanie Ryzykiem

Podstawą profesjonalnego podejścia do bezpieczeństwa jest **zarządzanie ryzykiem**. Nie da się wyeliminować wszystkich zagrożeń. Celem jest zredukowanie ryzyka do akceptowalnego poziomu.

[**WSTAW ZDJĘCIE 32**]

Ten diagram, oparty na normie **PN-I-13335-1 (obecnie seria ISO/IEC 27000)**, pokazuje kluczowe zależności w zarządzaniu ryzykiem:

1.  Najważniejszym elementem jest **Informacja**, która dla organizacji stanowi **Wartość** (jest aktywem).
2.  Istnieje **Zagrożenie**, czyli potencjalne zdarzenie, które może zaszkodzić tej informacji.
3.  Zagrożenie **wykorzystuje Podatność**, czyli słabość w systemie, procedurze lub człowieku.
4.  Połączenie zagrożenia i podatności tworzy **Ryzyko** – prawdopodobieństwo wystąpienia straty.
5.  Ryzyko **zagraża** Informacji.
6.  Aby zredukować ryzyko, wdrażamy **Działanie** (zabezpieczenie, kontrola).
7.  Działanie to wynika z **Wymagań zabezpieczeń**, które są określane na podstawie analizy ryzyka i wartości informacji.

Kluczowe jest, aby oceniając wartość informacji, brać pod uwagę nie tylko jej wartość dla naszej firmy, ale także jej potencjalną wartość na czarnym rynku. Czasem dane, które dla nas są mało istotne, dla kogoś innego mogą być warte fortunę, co czyni nas atrakcyjnym celem ataku.

#### Bezpieczeństwo Warstwowe (Defense in Depth)

[**WSTAW ZDJĘCIE 33**]

Na zakończenie wykładowca przypomina o fundamentalnej koncepcji w architekturze sieci i bezpieczeństwa – **modelu warstwowym ISO/OSI**. Model ten dzieli złożony proces komunikacji sieciowej na siedem abstrakcyjnych warstw, od fizycznej (kable) po aplikację (przeglądarka).

Największym błędem jest myślenie o bezpieczeństwie tylko na jednej warstwie, najczęściej na warstwie aplikacji (7). Profesjonalne podejście, zwane **"obroną w głąb" (Defense in Depth)**, polega na implementowaniu zabezpieczeń na wielu warstwach jednocześnie. Na przykład:

*   **Warstwa 7 (Aplikacji):** Walidacja danych wejściowych, bezpieczne uwierzytelnianie.
*   **Warstwa 6 (Prezentacji) / 5 (Sesji):** Szyfrowanie danych (SSL/TLS).
*   **Warstwa 4 (Transportu):** Firewall stanowy.
*   **Warstwa 3 (Sieci):** Filtrowanie pakietów (listy kontroli dostępu, ACL), VPN.
*   **Warstwa 2 (Łącza danych):** Bezpieczeństwo portów na przełącznikach.

Jeśli jedno zabezpieczenie zawiedzie, inne wciąż chronią system. To tak jak z zamkami w domu – mamy zamek w drzwiach, alarm, a może i psa stróżującego. Każda warstwa utrudnia zadanie atakującemu.

Na koniec wykładu pojawia się praktyczne pytanie: co zrobić w przypadku kradzieży smartfona, na którym mamy całą naszą cyfrową tożsamość? Procedura powinna być przećwiczona: natychmiast z innego urządzenia (komputera, zegarka, telefonu znajomego) zalogować się na swoje konto (Google dla Androida, Apple ID dla iPhone'a) i zdalnie zablokować lub wymazać urządzenie. To podkreśla, jak ważne jest posiadanie drugiego, niezależnego czynnika uwierzytelniającego i znajomość procedur awaryjnych, zanim dojdzie do incydentu.