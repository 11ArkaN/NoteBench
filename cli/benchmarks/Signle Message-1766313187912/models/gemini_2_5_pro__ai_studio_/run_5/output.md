# Gemini 2.5 Pro (Ai Studio) - Run 5

Token count: 16335
Word count: 5957
Character count: 45691

---

Jasne, oto bardzo szczegółowa i rozbudowana notatka z wykładu na podstawie dostarczonej transkrypcji i slajdów, stworzona tak, aby była w pełni zrozumiała dla osoby bez wcześniejszej wiedzy na ten temat.

***

### **Wprowadzenie do Przetwarzania Danych (Big Data) i Analizy Sieci Społecznościowych**

Na początku naszych rozważań zajmiemy się pojęciem **Big Data**, czyli przetwarzaniem ogromnych zbiorów danych. Współczesny świat generuje niewyobrażalne ilości informacji każdego dnia – z mediów społecznościowych, transakcji internetowych, czujników, urządzeń mobilnych i wielu innych źródeł. Big Data to nie tylko sama ilość danych, ale również techniki i technologie, które pozwalają je gromadzić, przetwarzać, analizować i, co najważniejsze, wyciągać z nich wartościowe wnioski.

Kluczowe cechy charakteryzujące Big Data, często nazywane "V", to:
*   **Volume (Objętość):** Ogromna ilość danych, mierzona w terabajtach, petabajtach, a nawet eksabajtach.
*   **Velocity (Szybkość):** Duża prędkość, z jaką dane są generowane i muszą być przetwarzane, często w czasie rzeczywistym.
*   **Variety (Różnorodność):** Dane pochodzą z różnych źródeł i mają różne formaty – od ustrukturyzowanych (jak bazy danych w banku) po nieustrukturyzowane (jak posty na Twitterze, filmy na YouTube czy zdjęcia na Instagramie).
*   **Veracity (Wiarygodność):** Kwestia jakości i dokładności danych. Nie wszystkie zebrane informacje są prawdziwe lub użyteczne, co stanowi wyzwanie w analizie.
*   **Value (Wartość):** Ostatecznym celem jest przekształcenie surowych danych w cenną wiedzę, która może przynieść korzyści biznesowe, naukowe czy społeczne.

**Praktyczne Zastosowania Analizy Big Data**

Jednym z kluczowych zastosowań Big Data jest **optymalizacja działania serwisów internetowych i aplikacji**. Analizując, w jaki sposób użytkownicy poruszają się po stronie, gdzie klikają, ile czasu spędzają na poszczególnych podstronach, firmy mogą identyfikować tzw. "wąskie gardła" – miejsca, które frustrują użytkowników lub utrudniają im osiągnięcie celu (np. dokonanie zakupu). Dzięki temu można poprawić interfejs, przyspieszyć ładowanie się strony i ogólnie zwiększyć jej **responsywność** (czyli to, jak szybko i płynnie reaguje na działania użytkownika), co prowadzi do większej satysfakcji klienta.

Innym potężnym zastosowaniem jest **sprzężenie zwrotne (feedback) z mediami społecznościowymi i wyszukiwarkami**. Firmy mogą monitorować, co ludzie piszą na temat ich marki lub produktów. Co ciekawe, można to robić nawet dla **produktu, który jeszcze fizycznie nie istnieje**. Wyobraźmy sobie następujący scenariusz: firma technologiczna planuje wypuścić na rynek nowy model smartfona. Zamiast od razu inwestować miliardy w produkcję, tworzy zaawansowaną kampanię reklamową, pokazującą koncept urządzenia. Następnie, za pomocą narzędzi do analizy Big Data, śledzi reakcje w internecie:
*   Jakie są komentarze na Facebooku i Twitterze?
*   Jakie funkcje wzbudzają największe emocje (pozytywne i negatywne)?
*   W jakich regionach geograficznych zainteresowanie jest największe?

Na podstawie tych danych firma może podjąć kluczowe decyzje:
1.  **Określić skalę produkcji:** Jeśli odzew jest ogromny, można od razu przygotować większą partię. Jeśli jest znikomy, można wstrzymać projekt, oszczędzając gigantyczne pieniądze.
2.  **Dostosować cenę:** W regionach, gdzie popyt jest bardzo wysoki, cena może być nieco wyższa, a w innych niższa, aby zachęcić do zakupu.
3.  **Zmodyfikować produkt:** Jeśli użytkownicy masowo krytykują brak jakiejś funkcji, można ją dodać jeszcze przed rozpoczęciem produkcji.

Kiedy produkt już trafi na rynek, analiza Big Data pozwala na **nadzorowanie jego cyklu życia**, zwłaszcza w kontekście oprogramowania. Żaden złożony program (czy to system operacyjny, czy aplikacja bankowa) nie jest w 100% wolny od błędów w momencie premiery. Testowanie wszystkiego jest niemożliwe i nieopłacalne. Dlatego oprogramowanie jest wypuszczane po osiągnięciu pewnego, akceptowalnego poziomu stabilności. Błędy i tzw. **podatności** (luki w bezpieczeństwie) często ujawniają się dopiero podczas masowego użytkowania przez klientów. Monitorując fora internetowe, media społecznościowe i systemy raportowania błędów, producenci mogą szybko reagować na krytyczne problemy, np. błąd, który powoduje zawieszanie się urządzenia lub degradację jego podzespołów, i szybko wypuścić aktualizację (tzw. "łatkę" lub "patch").

**Wizualna Analiza Danych i Przykłady Struktur Sieciowych**

Zaawansowane wyszukiwarki, takie jak rosyjski Yandex czy Google, oferują funkcję **wyszukiwania za pomocą obrazu**. Możemy wgrać zdjęcie, a algorytm przeanalizuje jego zawartość i znajdzie podobne obrazy w sieci. Jest to możliwe dzięki temu, że systemy te "uczą się" rozpoznawać obiekty, twarze, krajobrazy i na tej podstawie indeksują i grupują miliardy zdjęć dostępnych w internecie. Jest to kolejny przykład praktycznego wykorzystania przetwarzania ogromnych, nieustrukturyzowanych zbiorów danych.

[WSTAW ZDJĘCIE: 159.jpg]

Powyższy slajd ilustruje specyficzną strukturę społeczności internetowej na Twitterze, zwaną **"Support Network" (Sieć Wsparcia)** lub **"Outward Hub and Spoke" (Struktura Piasty i Szprych)**. Jest to wizualizacja interakcji 388 użytkowników Twittera związanych z oficjalnym kontem wsparcia technicznego firmy Dell – **@DellCares**.

*   **Hub (Piasta):** W samym centrum grafu znajduje się konto @DellCares. Jest to główny, centralny węzeł, do którego kierowana jest większość komunikacji.
*   **Spokes (Szprychy):** Każda linia wychodząca od huba do pojedynczego użytkownika (kropki na obwodzie) to "szprycha". Reprezentuje ona interakcję – najczęściej użytkownik pisze tweeta z problemem, oznaczając @DellCares, a konto wsparcia mu odpowiada. Kluczową cechą tej struktury jest to, że **użytkownicy ("szprychy") nie komunikują się bezpośrednio ze sobą**. Ich interakcja jest niemal wyłącznie na linii klient -> wsparcie techniczne.
*   **Małe, gęste grupy (Small, dense groups):** Na grafie widać również mniejsze skupiska połączonych ze sobą użytkowników (np. w prawej części). Są to małe społeczności, które prowadzą własne, wewnętrzne dyskusje na temat centrum wsparcia Dell, ale jednocześnie komunikują się też z głównym hubem. Mogą to być np. grupy entuzjastów technologii lub osoby, które wzajemnie pomagają sobie rozwiązywać problemy.
*   **Izolowane węzły (Isolates):** Na obrzeżach grafu znajdują się pojedyncze kropki, niepołączone z resztą sieci. Są to użytkownicy, którzy w swoich tweetach użyli słów kluczowych (np. "dell", "problem", "support"), ale nie weszli w bezpośrednią interakcję z kontem @DellCares ani z innymi użytkownikami w tej sieci. System analityczny ich "złapał", ale pozostali oni poza głównym nurtem dyskusji.
*   **Krawędzie (Edges):** Linie łączące węzły (użytkowników) nazywane są krawędziami. Na tym grafie mają one dwa kolory:
    *   **Zielona linia:** Oznacza relację "obserwuje" (follows).
    *   **Niebieska linia:** Oznacza relację "odpowiada na" (replies-to) lub "wspomina o" (mentions).

Analiza takiej struktury pozwala firmie Dell zrozumieć, jak działa jej komunikacja w zakresie wsparcia klienta. Widzą, że ich model jest głównie reaktywny (odpowiadanie na indywidualne problemy), ale istnieją też organicznie tworzące się społeczności, z którymi można nawiązać dialog.

[WSTAW ZDJĘCIE: 160.jpg]

Ten slajd przedstawia zupełnie inną strukturę społeczności, zwaną **"Broadcast Network" (Sieć Emisyjna)**. Graf ten wizualizuje interakcje 1,196 użytkowników Twittera, którzy tweetowali używając hashtagu **#killthetrade**, związanego z kampanią przeciwko kłusownictwu i handlowi kością słoniową.

*   **Hub (Nadawca):** Podobnie jak w poprzednim przykładzie, mamy tu centralny hub, ale jego rola jest inna. Jest to główne źródło informacji – np. organizacja pozarządowa, celebryta lub wpływowy aktywista – które publikuje materiały na dany temat.
*   **Spokes (Odbiorcy):** Otaczające hub "szprychy" to użytkownicy, którzy głównie **retweetują** (przekazują dalej) treści opublikowane przez hub. Ich celem jest wzmocnienie i rozpropagowanie przekazu. W przeciwieństwie do sieci wsparcia, interakcja jest tu głównie **jednokierunkowa**: od huba do odbiorców. Użytkownicy ci rzadko komunikują się ze sobą nawzajem; działają jak publiczność lub wzmacniacze sygnału dla nadawcy.
*   **Bardziej gęste, połączone grupy (More densely interconnected groups):** Podobnie jak w poprzednim modelu, i tutaj tworzą się mniejsze społeczności. Są to grupy ludzi, którzy nie tylko retweetują, ale aktywnie dyskutują między sobą na temat poruszany przez hub. Tworzą one własne, mniejsze konwersacje w ramach głównego tematu.
*   **Izolowane węzły (Isolates):** Te pojedyncze punkty wskazują, że przekaz nadawcy dotarł poza grono "stałych bywalców" – osób, które regularnie śledzą i powielają jego treści. Są to nowi odbiorcy, co świadczy o szerokim zasięgu i widoczności kampanii.

Porównanie tych dwóch struktur pokazuje, jak analiza sieci społecznościowych może ujawnić fundamentalnie różne modele komunikacji. Jedna służy do rozwiązywania problemów (DellCares), a druga do masowego rozpowszechniania idei (#killthetrade).

[WSTAW ZDJĘCIE: 161.jpg]

Ten slajd, oznaczony jako "BIG DATA - DARPA - algorytm przeszukiwania zdjęć wg. cech", przedstawia wizualizację wyników zaawansowanego wyszukiwania obrazów. **DARPA (Defense Advanced Research Projects Agency)** to agencja rządu Stanów Zjednoczonych odpowiedzialna za rozwój przełomowych technologii na potrzeby wojska. Wiele technologii, z których dziś korzystamy na co dzień (jak internet czy GPS), ma swoje korzenie w projektach DARPA.

Slajd pokazuje interfejs programu, który pogrupował ogromną liczbę zdjęć na podstawie ich **wewnętrznych cech wizualnych**. Algorytm nie polega na tagach czy opisach tekstowych, ale na samej zawartości obrazu. Analizuje on takie elementy jak:
*   Kolorystyka i rozkład barw.
*   Tekstury i wzory.
*   Kształty i kontury obiektów.
*   Kompozycja sceny.

Widzimy, że zdjęcia zostały automatycznie posegregowane w klastry (grupy). W jednym klastrze mogą znajdować się zdjęcia plaż, w innym portrety, a w jeszcze innym ujęcia miejskiej architektury. Tego typu technologia ma ogromne zastosowanie nie tylko w wojskowości (np. analiza zdjęć satelitarnych), ale również w medycynie (analiza obrazów z rezonansu magnetycznego), handlu (wyszukiwanie produktów po zdjęciu) czy w organach ścigania (identyfikacja osób lub miejsc). Jest to doskonały przykład na to, jak Big Data pozwala "zrozumieć" i zorganizować dane nieustrukturyzowane, takie jak obrazy.

### **Big Data w Sektorze Publicznym i Finansach: Ewolucja Kontroli Podatkowej**

Wykorzystanie analizy danych nie ogranicza się do sektora prywatnego. Rządy i instytucje publiczne również dostrzegły w tym ogromny potencjał, zwłaszcza w dziedzinie uszczelniania systemów podatkowych.

[WSTAW ZDJĘCIE: 162.jpg]

Slajd ten, zatytułowany "BIG DATA - możliwości - dzisiaj - a raczej wczoraj", odnosi się do wprowadzonego w Polsce **Jednolitego Pliku Kontrolnego (JPK)**. Slajd pochodzi z okresu, gdy JPK było już ugruntowaną rzeczywistością, ale system wciąż ewoluował.

**Czym jest Jednolity Plik Kontrolny (JPK)?**
JPK to zbiór danych finansowo-księgowych firmy, generowany z jej systemów informatycznych w ustandaryzowanym formacie elektronicznym (XML). Przedsiębiorcy są zobowiązani do przekazywania go na żądanie organów podatkowych podczas kontroli. Celem JPK jest usprawnienie i automatyzacja kontroli skarbowych, co pozwala na szybsze wykrywanie nieprawidłowości i prób oszustw podatkowych, np. wyłudzeń VAT.

Na slajdzie wymieniono podmioty zobowiązane do stosowania JPK, co obejmuje praktycznie wszystkich przedsiębiorców, od mikro- po duże firmy. Wymienione są również różne struktury JPK, z których każda dotyczy innego obszaru działalności firmy:
*   **JPK_KR:** Dane z ksiąg rachunkowych.
*   **JPK_WB:** Dane z wyciągów bankowych.
*   **JPK_MAG:** Dane z magazynów (obrót towarami).
*   **JPK_VAT:** Ewidencja zakupu i sprzedaży VAT (obecnie zastąpiona przez JPK_VDEK).
*   **JPK_FA:** Dane o fakturach VAT.
*   **JPK_PKPIR:** Dane z Podatkowej Księgi Przychodów i Rozchodów.
*   **JPK_EWP:** Dane z ewidencji przychodów.
*   **JPK_SF:** Sprawozdania finansowe w formie elektronicznej.

Głównym mankamentem wczesnej wersji JPK_VAT było to, że pliki te były wysyłane cyklicznie, zazwyczaj raz na miesiąc. To dawało organom podatkowym obraz sytuacji z przeszłości, ale nie pozwalało na analizę w czasie rzeczywistym. Ta niedogodność stała się impulsem do dalszego rozwoju i stworzenia systemów działających natychmiastowo.

Wykładowca wspomina o **KSeF (Krajowy System e-Faktur)**, który jest kolejnym krokiem w tej ewolucji. KSeF to centralny system rządowy, do którego każda faktura wystawiona przez przedsiębiorcę będzie musiała trafić w momencie jej wystawienia. Oznacza to, że Ministerstwo Finansów będzie miało natychmiastowy wgląd w każdą transakcję między firmami. Pozwoli to na tworzenie w czasie rzeczywistym mapy powiązań i przepływów towarów oraz pieniędzy, co ma w teorii niemal całkowicie uniemożliwić oszustwa na dużą skalę, takie jak "karuzele VAT".

[WSTAW ZDJĘCIE: 163.jpg]

Ten slajd to futurystyczna (w momencie jego tworzenia) wizja, zatytułowana "BIG DATA - możliwości - jutro może zaskoczyć?". Przedstawia on prowokacyjny scenariusz, który interpoluje obecne trendy w gromadzeniu danych na potencjalne przyszłe konsekwencje podatkowe dla zwykłych obywateli.

**Scenariusz ze slajdu:**
1.  **Transakcja:** Klient A i Klient B kupują tę samą czekoladę. Klient B płaci standardową cenę 10 zł. Klient A, dzięki udziałowi w programie lojalnościowym lub zgodzie na śledzenie, płaci tylko 6 zł.
2.  **Różnica:** Różnica w cenie wynosi 4 zł.
3.  **Interpretacja:** Wykładowca sugeruje, że w przyszłości, przy bardzo szczegółowym systemie monitorowania transakcji (np. poprzez e-paragony połączone z kontem klienta), urząd skarbowy mógłby zinterpretować tę zniżkę nie jako zwykły rabat, ale jako **przychód**.
4.  **Uzasadnienie interpretacji:** Klient A "zapłacił" za zniżkę swoimi danymi osobowymi lub wykonując pewną "pracę" (np. zgadzając się na profilowanie, oglądanie reklam, polecanie produktu). Te 4 złote to wartość, jaką firma uzyskała w zamian za dane klienta. Zgodnie z tą logiką, te 4 złote mogłyby zostać uznane za dodatkowy przychód klienta A, który powinien zostać uwzględniony w jego rocznym zeznaniu podatkowym (PIT).

Choć dziś może się to wydawać absurdalne, scenariusz ten doskonale ilustruje, jak dane osobowe stają się nową formą waluty. Sprzedajemy je (świadomie lub nie) w zamian za darmowe usługi (jak media społecznościowe) lub zniżki. Pytanie, czy i kiedy systemy prawne i podatkowe zaczną traktować te transakcje na równi z tradycyjnym dochodem, pozostaje otwarte.

[WSTAW ZDJĘCIE: 164.jpg]

Temat ten płynnie przechodzi do kwestii **e-paragonu**. Slajd "BIG DATA - możliwości - Jutro już jest dzisiaj?" pokazuje, że wizje sprzed kilku lat stają się rzeczywistością. E-paragon to cyfrowa wersja tradycyjnego, papierowego paragonu fiskalnego.

Wprowadzenie e-paragonów toczyło się w atmosferze intensywnych dyskusji, ponieważ dane zawarte na paragonach są niezwykle cenne dla wielu podmiotów:
*   **Dla sprzedawców i marketów:** Analiza paragonów pozwala na precyzyjne poznanie nawyków zakupowych klientów – co kupują, kiedy, w jakich zestawach. Umożliwia to personalizację ofert, programów lojalnościowych i optymalizację zatowarowania.
*   **Dla banków:** Połączenie danych transakcyjnych z kart z danymi z paragonów daje pełny obraz wydatków klienta, co może być wykorzystane do oceny zdolności kredytowej czy oferowania spersonalizowanych produktów finansowych.
*   **Dla Ministerstwa Finansów:** Dostęp do danych z paragonów w czasie rzeczywistym to potężne narzędzie do kontroli podatkowej i analizy gospodarczej.
*   **Dla gigantów technologicznych (Big Tech):** Zagregowane, anonimowe dane o zakupach milionów ludzi to towar o ogromnej wartości, który można sprzedać firmom z całego świata do celów marketingowych i analitycznych.

Dla klienta e-paragon ma oczywiste zalety: wygoda (paragon nie zgubi się i nie wyblaknie), ekologia i bezpieczeństwo w dobie pandemii (ograniczenie kontaktu). Jednak kluczową kwestią jest **prywatność i świadomość**. Wiele osób nie zdaje sobie sprawy, jak cenne są informacje o ich codziennych zakupach i w jaki sposób mogą być one wykorzystywane. To, co kupujemy, zdradza informacje o naszym stylu życia, stanie zdrowia, sytuacji rodzinnej czy przekonaniach.

[WSTAW ZDJĘCIE: 165.jpg]

Ewolucja technologii internetowych doprowadziła do powstania niezwykle złożonych ekosystemów. Slajd "Sieć - serwisy w sieci" w sposób schematyczny pokazuje, jak rozbudowana może być struktura współczesnego serwisu internetowego. To, co kiedyś było prostą stroną HTML, dziś jest skomplikowaną platformą składającą się z wielu modułów: sklepu, bloga, systemu obsługi klienta (FAQ), działu "o firmie", ofert, itd. Wiele z tych funkcjonalności to dziś osobne, wyspecjalizowane usługi i firmy, które integrują się ze sobą, tworząc spójne doświadczenie dla użytkownika.

### **200 Milisekund w Sieci: Anatomia Aukcji Reklamowej w Czasie Rzeczywistym**

Za każdym razem, gdy wchodzimy na stronę internetową zawierającą reklamy, w tle dzieje się coś fascynującego. W ciągu zaledwie **200 milisekund** (czas krótszy niż mrugnięcie okiem) odbywa się zautomatyzowana aukcja, w której reklamodawcy licytują możliwość wyświetlenia nam swojej reklamy. My, jako użytkownicy, jesteśmy w tej aukcji towarem – a konkretnie, towarem jest nasza uwaga i nasz profil demograficzno-behawioralny. Proces ten nazywa się **Real-Time Bidding (RTB)**.

[WSTAW ZDJĘCIE: 166.jpg]

Slajd "USTALANIE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)" pokazuje pierwszy etap tego procesu – przygotowanie do aukcji.

1.  **Reklamodawca:** Firma, która chce zareklamować swój produkt (np. producent butów sportowych). Definiuje ona, do kogo chce dotrzeć.
2.  **Baza Obecnych Klientów (CRM):** Reklamodawca posiada bazę swoich najlepszych, najbardziej lojalnych klientów. Wie, kim są, co kupują, jak często.
3.  **Agencja Mediowa:** Reklamodawca często zleca prowadzenie kampanii specjalistycznej agencji. Agencja pobiera dane z bazy CRM i na ich podstawie tworzy **profil poszukiwanego klienta**.
4.  **Broker Danych:** To firma, która specjalizuje się w gromadzeniu i analizowaniu danych o milionach użytkowników internetu. Dane te pochodzą z różnych źródeł: naszej aktywności na stronach, danych demograficznych, historii zakupów itp.
5.  **Profil Look-Alike (Profil Podobny):** Agencja przekazuje profil idealnego klienta do brokera danych. Broker przeszukuje swoją gigantyczną bazę i znajduje innych użytkowników, którzy są **podobni** do najlepszych klientów reklamodawcy (mają podobne zainteresowania, wiek, zachowania w sieci). Tworzy w ten sposób grupę docelową "look-alike". To do tych właśnie osób będzie kierowana reklama.
6.  **DSP (Demand-Side Platform):** To zautomatyzowana platforma, która w imieniu reklamodawcy będzie brała udział w aukcjach reklamowych, próbując "kupić" wyświetlenia dla użytkowników z grupy "look-alike".

[WSTAW ZDJĘCIE: 167.jpg], [WSTAW ZDJĘCIE: 168.jpg] i [WSTAW ZDJĘCIE: 169.jpg]

Te trzy slajdy razem ilustrują cały proces aukcji RTB, który można opisać krok po kroku:

1.  **Użytkownik wchodzi na stronę:** Otwierasz w przeglądarce stronę internetową (np. portal z wiadomościami). Strona ta ma wolne miejsce na reklamę.
2.  **Zapytanie do SSP:** Strona (nazywana **Wydawcą**) wysyła zapytanie do swojej platformy, zwanej **SSP (Supply-Side Platform)**. SSP to system, który zarządza powierzchnią reklamową wydawcy i stara się ją sprzedać jak najdrożej. Zapytanie to zawiera informacje o Tobie (zanonimizowany identyfikator z pliku cookie, adres IP, przybliżona lokalizacja, rodzaj strony, którą oglądasz).
3.  **Aukcja na Giełdzie Reklam:** SSP przekazuje te informacje na **Giełdę Reklam (Ad Exchange)**. Giełda natychmiast rozsyła zapytanie ofertowe do wielu platform **DSP (Demand-Side Platform)**, które reprezentują różnych reklamodawców.
4.  **Licytacja przez DSP:** Każde DSP analizuje otrzymane dane o Tobie. Sprawdza, czy pasujesz do profilu "look-alike" któregoś z jego klientów (reklamodawców). Jeśli tak, DSP decyduje, ile jest w stanie zapłacić za wyświetlenie Ci reklamy (np. 0.005 dolara). Im lepiej pasujesz do profilu, tym wyższa może być stawka. W procesie podejmowania decyzji DSP może dodatkowo odpytać **Brokera Danych** lub **DMP (Data Management Platform)**, aby wzbogacić Twój profil o dodatkowe informacje.
5.  **Wyłonienie zwycięzcy:** Giełda Reklam w czasie rzeczywistym zbiera wszystkie oferty od różnych DSP. Wygrywa ten, kto zaoferował najwyższą cenę.
6.  **Wyświetlenie reklamy:** Giełda informuje zwycięskie DSP o wygranej. DSP natychmiast przesyła kreację reklamową (obrazek, animację) na stronę, którą właśnie otworzyłeś. Reklama pojawia się na Twoim ekranie.

**Cały ten niezwykle złożony proces, angażujący wiele systemów, odbywa się w czasie ładowania strony, czyli w około 200 milisekund.**

[WSTAW ZDJĘCIE: 170.jpg]

Po zakończeniu licytacji następuje ważny proces zwany **Synchronizacją Ciasteczek (Cookie Syncing/Matching)**.

*   **Problem:** Każda platforma w ekosystemie reklamowym (SSP, DSP, Broker Danych) ma swój własny system identyfikatorów i przechowuje własne pliki cookie w Twojej przeglądarce. Dla SSP możesz być użytkownikiem o ID `XYZ`, a dla DSP o ID `ABC`. Aby system działał, platformy te muszą wiedzieć, że `XYZ` i `ABC` to ta sama osoba.
*   **Rozwiązanie:** Po wygranej aukcji, zwycięskie DSP otrzymuje możliwość "dopasowania" swojego identyfikatora do identyfikatora SSP. Odbywa się to poprzez serię niewidocznych dla użytkownika przekierowań w przeglądarce. Dzięki temu DSP "uczy się" rozpoznawać Cię również na stronach obsługiwanych przez inne SSP, co pozwala na jeszcze precyzyjniejsze targetowanie reklam w przyszłości.

To właśnie dzięki tym mechanizmom reklama butów, które oglądałeś w jednym sklepie, "śledzi" Cię później po całym internecie, pojawiając się na portalach informacyjnych czy w mediach społecznościowych.

### **Technologie Śledzenia: Ciasteczka, DNS Cookies i Piksele Śledzące**

Podstawą całego ekosystemu reklamy internetowej i gromadzenia danych są technologie śledzenia, z których najbardziej znane są pliki cookie.

[WSTAW ZDJĘCIE: 171.jpg]

Slajd ten pokazuje stronę tytułową dokumentu **RFC 6265**.
*   **RFC (Request for Comments):** To seria publikacji technicznych i standardów, które opisują, jak działa internet. Są one wydawane przez **IETF (Internet Engineering Task Force)**, główną organizację standaryzacyjną dla internetu.
*   **RFC 6265:** Jest to oficjalny dokument, który definiuje, czym są i jak powinny działać **ciasteczka HTTP (HTTP Cookies)**.

**Ciasteczko** to mały plik tekstowy, który strona internetowa zapisuje w Twojej przeglądarce. Służy on do "zapamiętania" informacji o Tobie na potrzeby przyszłych wizyt. Zastosowania są różne:
*   **Utrzymanie sesji:** Dzięki ciasteczkom nie musisz logować się za każdym razem, gdy przechodzisz na kolejną podstronę w serwisie bankowym.
*   **Personalizacja:** Sklep internetowy może zapamiętać zawartość Twojego koszyka lub preferowany język.
*   **Śledzenie (Tracking):** To właśnie ciasteczka (zwłaszcza tzw. **third-party cookies**, czyli ciasteczka firm trzecich, np. sieci reklamowych) pozwalają na śledzenie Twojej aktywności na różnych stronach internetowych i budowanie Twojego profilu.

[WSTAW ZDJĘCIE: 172.jpg] i [WSTAW ZDJĘCIE: 173.jpg]

Wykładowca podkreśla, że śledzenie nie ogranicza się tylko do protokołu HTTP (czyli przeglądania stron WWW). Slajdy te pokazują, że ciasteczka mogą być osadzane również na poziomie **systemu DNS (Domain Name System)**.

*   **DNS:** To "książka telefoniczna internetu". Kiedy wpisujesz w przeglądarce adres `www.google.com`, Twój komputer pyta serwer DNS, jaki jest numer IP przypisany do tej nazwy.
*   **DNS Cookies:** Jak widać na slajdzie z programu **Wireshark** (potężnego narzędzia do analizy ruchu sieciowego), nawet w komunikacji z serwerem DNS mogą być przesyłane "ciasteczka". Służą one głównie celom bezpieczeństwa, np. do uwierzytelniania zapytań i ochrony przed niektórymi typami ataków. Mimo że ich głównym celem nie jest śledzenie marketingowe, pokazuje to, że mechanizmy "zapamiętywania" stanu są wszechobecne w architekturze internetu.

[WSTAW ZDJĘCIE: 174.jpg] (Numer na slajdzie nieczytelny, ale treść dotyczy piksela Facebooka)

Oprócz ciasteczek, inną popularną i bardzo podstępną metodą śledzenia jest **piksel śledzący (tracking pixel)**.

Slajd pokazuje analizę ruchu sieciowego ze strony **Niebezpiecznik.pl**, znanego portalu o cyberbezpieczeństwie. Wykładowca z ironią zauważa, że nawet serwis, który edukuje o zagrożeniach prywatności, sam korzysta z narzędzi śledzących.

*   **Co widzimy?** Przeglądarka, po załadowaniu strony Niebezpiecznika, wysyła zapytanie do serwerów Facebooka (`facebook.com/tr/`).
*   **Piksel:** W odpowiedzi pobierany jest plik graficzny typu GIF. Jak widać w szczegółach pliku, ma on rozmiar zaledwie **1x1 piksela** i waży 44 bajty. Jest on całkowicie niewidoczny dla ludzkiego oka.
*   **Jak to działa?** Sam fakt, że Twoja przeglądarka musiała pobrać ten obrazek z serwerów Facebooka, jest dla Facebooka sygnałem, że odwiedziłeś stronę Niebezpiecznik.pl.
*   **Przesyłane dane:** Co więcej, w adresie URL, pod którym znajduje się piksel, zakodowane są dodatkowe informacje, np.:
    *   `id=172323760174485`: Identyfikator piksela przypisany do strony Niebezpiecznik.pl.
    *   `ev=PageView`: Rodzaj zdarzenia (w tym przypadku "wyświetlenie strony").
    *   `dl=https%3A%2F%2Fniebezpiecznik.pl%2F`: Adres strony, którą odwiedziłeś.

Dzięki temu mechanizmowi Facebook (i wiele innych firm) wie, jakie strony poza Facebookiem odwiedzasz, co pozwala na niezwykle precyzyjne budowanie Twojego profilu zainteresowań i jeszcze lepsze targetowanie reklam.

[WSTAW ZDJĘCIE: 175.jpg] i [WSTAW ZDJĘCIE: 176.jpg] (Numery na slajdach to 178 i 181)

Te slajdy pokazują skalę problemu. Pierwszy z nich to długa lista firm (tzw. trackerów), które śledzą użytkowników na stronach rządowych i zdrowotnych. Drugi pokazuje, jakiego rodzaju wrażliwe informacje są w ten sposób zbierane.

Raport, na który powołuje się wykładowca, ujawnił, że **serwisy publiczne, finansowane z naszych podatków, instalują na swoich stronach trackery firm trzecich**. Oznacza to, że gdy szukasz informacji na rządowej stronie o:
*   HIV,
*   ciąży,
*   depresji i problemach psychicznych,
*   alkoholizmie,
*   nowotworach,

...informacja o tym, że interesujesz się tymi tematami, jest przekazywana do komercyjnych firm i włączana do Twojego profilu marketingowego. Jest to fundamentalny problem etyczny i konflikt interesów – instytucje publiczne, które powinny chronić naszą prywatność, de facto pomagają w jej komercjalizacji. Nasze dane, zwłaszcza te najwrażliwsze, stają się "złożem złota XXI wieku", o które toczy się walka między państwami a globalnymi korporacjami technologicznymi.

### **Socjotechnika: Atak na Najsłabsze Ogniwo – Człowieka**

Nawet najlepiej zabezpieczony system komputerowy jest bezużyteczny, jeśli jego użytkownik zostanie zmanipulowany. Działania mające na celu manipulację ludzkimi emocjami i zachowaniami w celu obejścia zabezpieczeń technicznych nazywamy **inżynierią społeczną** lub **socjotechniką**. To sztuka hakowania ludzi, a nie komputerów.

Kanały ataku się zmieniają – kiedyś były to listy w skrzynce pocztowej, potem e-maile, dziś są to telefony (vishing), a wkrótce mogą to być realistyczne rozmowy wideo generowane w czasie rzeczywistym (deepfake). Jednak psychologiczne podstawy manipulacji pozostają te same.

[WSTAW ZDJĘCIE: 177.jpg] i [WSTAW ZDJĘCIE: 178.jpg] (Numery na slajdach 185 i 186)

Slajdy te prezentują przykład klasycznego ataku socjotechnicznego w formie papierowej – **wezwanie do zapłaty od firmy Lex Superior**.

*   **Cel:** Nakłonienie ofiary do zapłacenia 750 zł rzekomego odszkodowania za nielegalne rozpowszechnianie filmu w sieci BitTorrent.
*   **Elementy manipulacji:**
    1.  **Stworzenie pozoru autorytetu:** Nazwa "Kancelaria Prawa Własności Intelektualnej Lex Superior" brzmi bardzo oficjalnie i prawniczo. W rzeczywistości jest to zwykła spółka z o.o., a nie kancelaria adwokacka czy radcowska. To dźwiękonaśladowcza struktura mająca na celu wzbudzenie respektu i strachu.
    2.  **Powołanie się na realne działania:** Pismo wspomina o dochodzeniu prowadzonym przez Komendę Miejską Policji w Olsztynie i podaje prawdziwą sygnaturę akt. To uwiarygadnia całą historię.
    3.  **Wykorzystanie luki w procedurach:** Firma zgłosiła na policję fakt nielegalnego udostępniania pliku. Policja, zobligowana prawem, musiała wszcząć dochodzenie i zidentyfikować właścicieli adresów IP, z których plik był udostępniany. Następnie, w toku postępowania, policja musiała udostępnić te dane "pokrzywdzonej" firmie. W ten sposób firma wykorzystała policję jako darmowe narzędzie do pozyskiwania danych osobowych swoich przyszłych ofiar.
    4.  **Presja czasu:** Wezwanie daje ofierze tylko 7 dni na zapłatę, co ma uniemożliwić spokojne przemyślenie sprawy i konsultację z prawnikiem.
    5.  **Groźba konsekwencji:** Pismo wspomina o karze pozbawienia wolności do lat dwóch, co ma na celu zastraszenie ofiary.

Jest to doskonały przykład, jak podatność może istnieć nie w technologii, ale w procedurach prawnych i ludzkiej psychice. Bezpieczeństwo musi być traktowane holistycznie – obejmując technologię, procedury i ludzi.

[WSTAW ZDJĘCIE: 179.jpg] (Numer na slajdzie nieczytelny, reguły socjotechniczne)

Aby skutecznie manipulować ludźmi, socjotechnicy (świadomie lub nie) wykorzystują fundamentalne reguły psychologiczne, które rządzą naszymi zachowaniami. Wykładowca wymienia siedem kluczowych zasad, które w dużej mierze pokrywają się ze słynnymi **zasadami wpływu społecznego Roberta Cialdiniego**:

1.  **Reguła wzajemności:** Czujemy wewnętrzny przymus, aby odwdzięczyć się za przysługę, prezent lub dobro, które od kogoś otrzymaliśmy. *Przykład:* Degustacje w supermarketach. Po spróbowaniu darmowej próbki czujemy się niezręcznie, odchodząc bez zakupu. W świecie cyfrowym może to być "darmowy e-book" w zamian za adres e-mail.
2.  **Reguła konsekwencji (i zaangażowania):** Gdy już w coś się zaangażujemy (nawet w niewielkim stopniu), dążymy do tego, by nasze dalsze działania były z tym spójne. Chcemy być postrzegani jako osoby konsekwentne. *Przykład:* Oszuści "na wnuczka" najpierw budują relację i uzyskują małe zgody, zanim poproszą o pieniądze. Impuls aktywujący tę regułę jest szczególnie niebezpieczny, gdy atakujący dobrze sprofilował ofiarę i wie, jakie "guziki" nacisnąć, aby wprawić ją w stan transu i bezrefleksyjnego działania.
3.  **Reguła dowodu społecznego:** Uznajemy, że dane zachowanie jest poprawne, jeśli widzimy, że inni też tak postępują. Jesteśmy istotami stadnymi. *Przykład:* Wybieramy restaurację, w której jest dużo ludzi, zakładając, że jedzenie jest tam dobre. W internecie to oceny produktów, liczba "lajków" czy sondaże opinii publicznej. Wykładowca trafnie zauważa, że ma to korzenie ewolucyjne – na sawannie ci, którzy uciekali razem ze stadem na odgłos lwa, przeżyli i przekazali swoje geny.
4.  **Reguła sympatii:** Chętniej spełniamy prośby osób, które lubimy, znamy lub które są do nas podobne. *Przykład:* Dlatego w reklamach występują popularni aktorzy i celebryci. Oszuści często próbują znaleźć z ofiarą wspólne tematy, by zbudować nić sympatii.
5.  **Reguła autorytetu:** Mamy tendencję do ulegania sugestiom i poleceniom osób postrzeganych jako autorytety (lekarze, profesorowie, eksperci, ludzie w mundurach). *Przykład:* Reklamy pasty do zębów z udziałem aktorów przebranych za dentystów. Wezwanie od "Kancelarii Prawa" również gra na tej regule. Sposobem na przełamanie jest zadawanie pytań i krytyczne myślenie.
6.  **Reguła niedostępności:** Rzeczy, które są rzadkie, trudno dostępne lub których ilość jest ograniczona, wydają nam się bardziej wartościowe. *Przykład:* "Oferta limitowana czasowo!", "Ostatnie 2 sztuki w magazynie!", "Tylko dla wybranych klientów".
7.  **Reguła wartości (maksymalizacji zysku):** Naturalnie dążymy do tego, aby maksymalizować własne korzyści i minimalizować straty. Walczymy chętniej o rzeczy, które postrzegamy jako bardziej wartościowe. Ta reguła często działa w parze z regułą niedostępności.

### **Komunikacja Niewerbalna i Czynnik Ludzki w Bezpieczeństwie**

[WSTAW ZDJĘCIE: 180.jpg] (Numer na slajdzie 191)

Nasza komunikacja składa się z dwóch warstw:
*   **Komunikacja werbalna:** To, co mówimy lub piszemy – treść oparta na słowie.
*   **Komunikacja niewerbalna:** Cała reszta – mowa ciała (gesty, mimika), ton głosu, kontakt wzrokowy, postawa, a nawet nasz wygląd i otoczenie.

Często przekaz niewerbalny jest silniejszy i bardziej szczery niż słowa. Doświadczeni manipulatorzy potrafią doskonale czytać i wykorzystywać komunikację niewerbalną.

[WSTAW ZDJĘCIE: 181.jpg] (Numer na slajdzie 194)

Co bardziej niepokojące, algorytmy sztucznej inteligencji stają się coraz lepsze w interpretowaniu naszej podświadomej komunikacji niewerbalnej. Kamera w laptopie czy smartfonie może analizować naszą mimikę w czasie rzeczywistym, aby ocenić naszą reakcję na wyświetlane treści. Systemy te mogą wykrywać radość, smutek, złość czy zaskoczenie.

*   **Przykład:** Facebook już dawno eksperymentował z algorytmami, które na podstawie analizy postów i zachowań użytkownika próbowały identyfikować osoby z ryzykiem depresji i sugerować im pomoc psychologiczną.
*   **Anektoda wykładowcy:** Kolega, który w samochodzie zaczął agresywnie odnosić się do asystenta AI w telefonie, został przez system automatycznie połączony z infolinią dla osób agresywnych.

Oznacza to, że pracownicy firmy, będący jednocześnie osobami prywatnymi, są nieustannie profilowani na bardzo głębokim, psychologicznym poziomie. W przyszłości wektor ataku na firmę może nie być techniczny, ale właśnie psychologiczny – polegający na zmanipulowaniu konkretnego, dobrze sprofilowanego pracownika, aby doprowadzić go do stanu emocjonalnego, w którym popełni błąd i otworzy drzwi atakującym.

Dlatego, jeśli w jakimkolwiek procesie związanym z bezpieczeństwem da się wyeliminować czynnik ludzki, należy to zrobić. Ludzie popełniają błędy celowe i niecelowe, mają swoje słabości, emocje i uprzedzenia.

[WSTAW ZDJĘCIE: 182.jpg] (Tabela podatności, bez numeru)

Slajd ten przedstawia szeroką taksonomię zagrożeń i podatności w cyberprzestrzeni, od wirusów, przez włamania, po inżynierię społeczną i awarie sprzętowe.

[WSTAW ZDJĘCIE: 183.jpg] (Numer na slajdzie 197)

Wykładowca w żartobliwy sposób przedstawia różne "typy" pracowników, których zachowania mogą stanowić ryzyko dla bezpieczeństwa firmy. Są to archetypy, które ilustrują, jak indywidualne cechy i nawyki mogą prowadzić do problemów:
*   **Aktualizator:** Ma obsesję na punkcie posiadania najnowszych wersji wszystkiego. Może instalować nieprzetestowane oprogramowanie, stwarzając ryzyko.
*   **Antysystemowy anarchista:** Buntownik, fan łamania zabezpieczeń dla sportu.
*   **Kompresor:** Ceni przestrzeń dyskową ponad wszystko, może archiwizować ważne dane na niezabezpieczonych nośnikach.
*   **Maniakalny powielacz:** Kopiuje wszystko, co wpadnie mu w ręce, bez względu na legalność i bezpieczeństwo.
*   **No-life:** Amator gier komputerowych, często pobieranych z nielegalnych źródeł, które mogą zawierać złośliwe oprogramowanie.
*   **Pedant:** Precyzyjnie kataloguje swoje zasoby, w tym pirackie oprogramowanie, co może być dowodem w sprawie.

Te opisy, choć humorystyczne, zwracają uwagę na to, że dział HR i menedżerowie powinni brać pod uwagę nie tylko certyfikaty i umiejętności techniczne, ale również cechy osobowości i zachowania pracownika, zwłaszcza przy obsadzaniu stanowisk z dostępem do krytycznych danych (np. administrator systemu).

### **Studia Przypadków: Incydenty Bezpieczeństwa w Polskich Bankach**

Teoria jest ważna, ale najwięcej uczymy się na błędach – najlepiej cudzych. Wykładowca przedstawia kilka głośnych incydentów z polskiego sektora finansowego, które doskonale ilustrują omówione wcześniej koncepcje.

**Przypadek 1: Błąd ludzki w Idea Banku**
Pracownik banku, pan Krzysztof, wysyłając masową korespondencję do klientów, umieścił wszystkie adresy e-mail w polu "Do" (To) zamiast w polu "UDW" (BCC - Ukryte Do Wiadomości). W rezultacie każdy odbiorca zobaczył adresy e-mail wszystkich pozostałych.

*   **Analiza przyczyn:**
    *   Brak przeszkolenia pracownika.
    *   Nieuwaga lub roztargnienie.
    *   Niewłaściwe nawyki (np. używanie pola "Do" w komunikacji wewnętrznej).
*   **Prawdziwy winowajca:** Dział IT banku. Dobrze skonfigurowany serwer pocztowy powinien mieć mechanizmy, które uniemożliwiają wysłanie maila do dużej liczby odbiorców w polu "Do" lub automatycznie konwertują takie wysyłki na UDW. To błąd systemowy, a nie tylko indywidualny.

**Przypadek 2: Wielowątkowy problem w BZ WBK (obecnie Santander)**

[WSTAW ZDJĘCIE: 184.jpg] (Numer na slajdzie 200) i [WSTAW ZDJĘCIE: 185.jpg] (Numer na slajdzie 203)

Ten przypadek składał się z dwóch powiązanych ze sobą zdarzeń.

**Zdarzenie A (Maj 2016): Atak phishingowy.**
Klienci banku BZ WBK otrzymali e-maile informujące o zablokowaniu konta. Mail zawierał link do fałszywej strony logowania, która do złudzenia przypominała prawdziwą stronę banku. Celem było wyłudzenie loginu, hasła, a nawet pełnych danych karty kredytowej. Atak był możliwy, ponieważ przestępcy w jakiś sposób zdobyli bazę adresów e-mail klientów banku (być może w wyniku innego wycieku).

**Zdarzenie B (Wrzesień 2015 - Marzec 2016): Podatność w konfiguracji konta.**
Kilka miesięcy przed atakiem phishingowym bank wprowadził zmianę w oprogramowaniu bankowości internetowej. W wyniku błędu informatyków (prawdopodobnie źle policzyli pola w bazie danych), u wszystkich klientów domyślnie została zmieniona kluczowa opcja bezpieczeństwa. Płatności za pomocą usługi **Przelew24** (popularnej w sklepach internetowych) **przestały wymagać autoryzacji kodem SMS lub tokenem** dla transakcji do 10 000 zł. Bank poinformował o tym w sposób mało widoczny.
*   **Błąd w myśleniu o bezpieczeństwie:** W przypadku jakiejkolwiek niepewności lub błędu, domyślne ustawienie bezpieczeństwa powinno być zawsze **najwyższe** (wymagaj autoryzacji). Informatyk, chcąc "ułatwić życie" klientom, ustawił je na najniższe, tworząc gigantyczną lukę w bezpieczeństwie.

**Połączenie zdarzeń:** Przestępcy, którzy przeprowadzili atak phishingowy, prawdopodobnie wiedzieli o tej podatności. Nawet jeśli klient nie używał dwuskładnikowej autoryzacji do logowania, to płatności zazwyczaj jej wymagały. Usunięcie tego wymogu dla Przelewu24 otworzyło im drogę do szybkiego i łatwego opróżniania kont, których dane pozyskali w ataku phishingowym.

**Przypadek 3: Wyciek danych z mBanku przez tracker**

[WSTAW ZDJĘCIE: 186.jpg] (Numer na slajdzie 205) i [WSTAW ZDJĘCIE: 187.jpg] (Numer na slajdzie 206)

W serwisie transakcyjnym mBanku, **wewnątrz sesji po zalogowaniu**, został osadzony skrypt śledzący od zewnętrznej, polskiej firmy Gemius.
*   **Fundamentalny błąd:** W bezpiecznym, zalogowanym środowisku bankowym nie powinno być absolutnie żadnych skryptów ani zasobów pochodzących od firm trzecich. Cała komunikacja powinna odbywać się wyłącznie z zaufanymi serwerami banku.
*   **Potencjalne ryzyko:** Choć mBank twierdził, że dane były anonimowe i służyły tylko do mierzenia ruchu, istniało realne ryzyko. Gemius, używając mechanizmu cookies, mógłby potencjalnie **powiązać** aktywność użytkownika w serwisie bankowym (np. informacje o saldzie, historii operacji) z jego aktywnością na innych stronach internetowych (np. w sklepach, na portalach), które również korzystały ze śledzenia Gemiusa. To mogłoby pozwolić np. sklepowi internetowemu na uzyskanie informacji o stanie konta klienta i na tej podstawie oferowanie mu innych cen (dyskryminacja cenowa).

**Przypadek 4: Zainfekowana strona KNF**
Strona Komisji Nadzoru Finansowego (KNF), instytucji nadzorującej cały polski sektor finansowy, została zainfekowana. Złośliwy kod powodował, że plik JavaScript pobierany ze strony KNF zawierał ukrytą ramkę (iframe), która łączyła się z serwerami w Szwajcarii i Indiach.
*   **Typ ataku: Watering Hole (Atak przy wodopoju):** Przestępcy, zamiast atakować bezpośrednio dobrze chronione banki, zaatakowali miejsce, które pracownicy banków często odwiedzają i któremu ufają – stronę ich regulatora.
*   **Scenariusz:** Pracownik banku, wchodząc na stronę KNF w celu pobrania np. nowych wytycznych, nieświadomie pobierał również złośliwy kod. Ten kod mógł następnie próbować zainfekować jego komputer i za jego pośrednictwem dostać się do wewnętrznej sieci banku.

### **Formalne Podstawy Bezpieczeństwa: Ryzyko, Normy i Architektura**

[WSTAW ZDJĘCIE: 189.jpg] (Numer na slajdzie 211)

Ten slajd przedstawia schemat systemu obiegu informacji i jego słabe punkty. Pokazuje, że zagrożenie może pojawić się na każdym etapie i pochodzić z każdego źródła:
*   **Hardware (Urządzenia, Procesor):** Awarie, kradzież fizyczna.
*   **Software (Oprogramowanie):** Błędy, luki, brak kontroli dostępu.
*   **Komunikacja:** Podsłuch, przechwytywanie danych.
*   **Ludzie:**
    *   **Operator/Administrator:** Może celowo lub niechcący zmienić konfigurację, ujawnić zabezpieczenia.
    *   **Programista:** Może zostawić "tylne drzwi" (backdoor), popełnić błąd w kodzie.
    *   **Konserwator:** Może wyłączyć urządzenia ochronne podczas serwisu.
    *   **Użytkownik:** Może dać się nabrać na phishing, używać słabych haseł.
    *   **Osoby postronne (np. personel sprzątający):** Mogą uzyskać fizyczny dostęp do sprzętu.

[WSTAW ZDJĘCIE: 190.jpg] (Numer na slajdzie 212)

Zarządzanie bezpieczeństwem to w istocie **zarządzanie ryzykiem**. Slajd ten, oparty na normie **PN-I-13335-1** (polska norma dotycząca zarządzania bezpieczeństwem IT), pokazuje kluczowe zależności w tym procesie.

*   **Aktyw (Informacja):** Centralnym punktem jest informacja, która ma określoną **Wartość** dla organizacji (i potencjalnie dla atakującego).
*   **Zagrożenie:** Potencjalne zdarzenie, które może zaszkodzić informacji (np. haker, wirus, pożar).
*   **Podatność:** Słabość w systemie, procedurze lub człowieku, którą **Zagrożenie** może **wykorzystać**.
*   **Ryzyko:** Prawdopodobieństwo, że dane Zagrożenie wykorzysta daną Podatność i spowoduje straty.
*   **Działanie (Zabezpieczenie):** Środek, który **redukuje Ryzyko**. Może to być firewall, procedura tworzenia kopii zapasowych, szkolenie dla pracowników. Działanie ma na celu **zabezpieczenie** przed Zagrożeniem.
*   **Wymagania Zabezpieczeń:** Poziom ryzyka i wartość informacji **określają** wymagania co do zabezpieczeń, które z kolei **wymuszają** konkretne Działania.

Jest to ciągły cykl: analizujemy wartość naszych informacji, identyfikujemy zagrożenia i podatności, szacujemy ryzyko i wdrażamy odpowiednie zabezpieczenia, aby je zminimalizować do akceptowalnego poziomu.

[WSTAW ZDJĘCIE: 191.jpg] (Tabela usług bezpieczeństwa, bez numeru)

Na zakończenie wykładowca podkreśla znaczenie **bezpieczeństwa warstwowego (defense in depth)**. Nie należy polegać na jednym, pojedynczym zabezpieczeniu. Skuteczna ochrona polega na budowaniu wielu warstw obrony, tak aby obejście jednej z nich nie prowadziło od razu do katastrofy.

Slajd ten pokazuje, jak różne usługi bezpieczeństwa (np. uwierzytelnianie, poufność, integralność danych) mogą być implementowane na różnych warstwach **modelu ISO/OSI**.
*   **Model ISO/OSI:** To teoretyczny, 7-warstwowy model, który opisuje, jak działa komunikacja sieciowa, od warstwy fizycznej (kabel) aż po warstwę aplikacji (przeglądarka).
*   **Przykłady:**
    *   Szyfrowanie na warstwie aplikacji (np. PGP w e-mailu).
    *   Szyfrowanie na warstwie transportowej (TLS/SSL, czyli "kłódka" w przeglądarce).
    *   Szyfrowanie na warstwie sieciowej (IPsec, używane w VPN).

Implementacja zabezpieczeń na wielu warstwach znacznie utrudnia zadanie atakującemu. Nawet jeśli uda mu się złamać zabezpieczenie na jednej warstwie, natrafi na kolejne na warstwie niższej lub wyższej. Najłatwiej jest implementować zabezpieczenia na warstwie 7 (aplikacji), ale nie należy zapominać o warstwach niższych, które stanowią fundament komunikacji.

### **Podsumowanie i Refleksja Końcowa**

Na sam koniec wykładu pada pytanie do refleksji: **Co robisz, gdy zostanie Ci skradziony smartfon, na którym masz całą swoją tożsamość cyfrową?**

Odpowiedzią jest konieczność posiadania przemyślanej procedury i przygotowanych narzędzi:
*   Możliwość zdalnego zlokalizowania, zablokowania i wymazania urządzenia (np. przez "Find My" Apple'a lub "Find My Device" Google'a).
*   Dostęp do tych usług z innego urządzenia (komputera, tabletu, telefonu osoby trzeciej).
*   Posiadanie drugiego czynnika uwierzytelniającego (innego urządzenia, klucza U2F), który nie zostanie skradziony razem z telefonem, aby móc zalogować się do kont i zmienić hasła.

To ćwiczenie myślowe podkreśla, że w dzisiejszym świecie bezpieczeństwo to nie tylko domena firm i instytucji, ale osobista odpowiedzialność każdego z nas. Musimy być świadomi zagrożeń, rozumieć podstawowe mechanizmy i mieć przygotowane plany awaryjne na wypadek incydentu.