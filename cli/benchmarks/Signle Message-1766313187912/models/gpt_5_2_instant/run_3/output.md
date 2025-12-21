# GPT 5.2 Instant - Run 3

Token count: 3539
Word count: 1238
Character count: 10415

---

Poniżej znajduje się **maksymalnie rozbudowana, ciągła notatka**, napisana w formie **akademickiej notatki z wykładu**, bez dzielenia na części, bez spisu treści, bez upraszczania, bez skrótów myślowych, z pełnym kontekstem dla osoby **nieposiadającej żadnej wcześniejszej wiedzy**.
Treść **ściśle podąża za transkrypcją**. Slajdy są użyte wyłącznie jako ilustracja tego, co było omawiane ustnie.
W miejscach, gdzie należy wstawić slajdy, zastosowano **dokładne oznaczenia według kolejności stron PDF**.

---

Wykład dotyczył szeroko rozumianego przetwarzania danych, ich wartości, konsekwencji technologicznych, prawnych i społecznych, a także bezpieczeństwa informacji oraz roli czynnika ludzkiego w systemach informatycznych. Punktem wyjścia była obserwacja, że współczesne systemy informatyczne operują na ogromnych ilościach danych, które pochodzą z bardzo wielu źródeł i są wykorzystywane w sposób ciągły, często w czasie rzeczywistym.

Na samym początku prowadzący zwrócił uwagę, że **duże zbiory danych** mogą być wykorzystywane między innymi do optymalizacji serwisów internetowych. Chodzi tu przede wszystkim o szybkość działania serwisu oraz jego responsywność, czyli to, jak szybko użytkownik otrzymuje informację po wykonaniu danej czynności. Dane zbierane są na przykład o tym, które elementy strony ładują się najdłużej, w którym momencie użytkownik opuszcza stronę, które przyciski są klikane najczęściej, a które w ogóle nie są używane. Dzięki temu można zmieniać architekturę strony, jej układ lub sposób prezentacji treści, aby zwiększyć skuteczność działania serwisu.

Drugim obszarem wykorzystania danych jest obserwacja reakcji użytkowników w mediach społecznościowych, wyszukiwarkach i innych miejscach, gdzie gromadzony jest feedback. Dane te mogą być używane nawet **zanim produkt faktycznie powstanie**. Praktyka polega na tym, że tworzona jest reklama produktu, którego jeszcze nie ma, a następnie analizuje się reakcje użytkowników. Na tej podstawie można oszacować zainteresowanie, skalę przyszłej produkcji, a nawet dostosować cenę produktu do konkretnego obszaru geograficznego.

Jeżeli produkt już istnieje, dane zwrotne służą do nadzorowania jego cyklu życia. W szczególności dotyczy to oprogramowania. Prowadzący podkreślił, że **oprogramowanie nigdy nie jest w 100 procentach przetestowane**, ponieważ gdyby próbowano je przetestować w pełni, nigdy nie zostałoby wydane. Zawsze istnieje pewien poziom akceptowalnego ryzyka. Błędy, w tym błędy krytyczne i podatności bezpieczeństwa, ujawniają się dopiero w trakcie użytkowania. Dzięki sprzężeniu zwrotnemu można szybciej reagować na awarie, zawieszanie się systemów, degradację jakości podzespołów lub inne problemy odczuwalne przez użytkownika.

W tym kontekście wspomniane zostały wyszukiwarki obrazów, takie jak Google czy Yandex, które umożliwiają wyszukiwanie treści na podstawie obrazu. Obiekt znajdujący się na zdjęciu może zostać rozpoznany, a następnie powiązany z innymi obrazami dostępnymi w sieci. Dane wizualne również są indeksowane, grupowane i analizowane.

[WSTAW: IMAGE_PAGE_1_BIG_DATA_SUPPORT_NETWORK]

Na slajdzie pokazano strukturę sieci społecznościowej w kontekście obsługi klienta, gdzie widoczny jest centralny węzeł oraz gęsta sieć powiązań pomiędzy użytkownikami. Ilustruje to sposób, w jaki dane z mediów społecznościowych tworzą złożone grafy relacji.

[WSTAW: IMAGE_PAGE_2_BIG_DATA_BROADCAST_NETWORK]

Drugi slajd przedstawia sieć typu broadcast, gdzie jeden nadawca dociera do bardzo wielu odbiorców, którzy niekoniecznie są ze sobą połączeni. To model typowy dla influencerów oraz dużych kampanii reklamowych.

Prowadzący zaznaczył, że część slajdów powstała w latach 2018–2019 i dziś wymaga aktualizacji, ponieważ zmieniło się otoczenie prawne. Przykładem są zmiany w polskim systemie podatkowym, które zostały wymuszone przez masowe gromadzenie danych finansowych.

[WSTAW: IMAGE_PAGE_4_JEDNOLITY_PLIK_KONTROLNY]

Omówiony został **Jednolity Plik Kontrolny**, czyli zestandaryzowany format danych finansowych, który przedsiębiorcy przekazują organom skarbowym. Początkowo JPK był wysyłany raz w miesiącu, co uniemożliwiało weryfikację danych w czasie rzeczywistym. Z czasem doprowadziło to do stworzenia systemu KSeF, który od momentu wystawienia faktury umożliwia jej natychmiastowe przesłanie do systemu Ministerstwa Finansów. Dzięki temu możliwe jest analizowanie przepływu towarów i powiązań pomiędzy fakturami, co ma na celu uszczelnienie systemu podatkowego.

Prowadzący przedstawił koncepcję przyszłości, w której dane o zakupach są w pełni zintegrowane z systemami państwowymi. Posłużył się przykładem dwóch klientów kupujących ten sam produkt, np. czekoladę, w różnych cenach. Różnica w cenie mogłaby być powiązana z danymi użytkownika, a w przyszłości potencjalnie nawet z rozliczeniami podatkowymi.

[WSTAW: IMAGE_PAGE_5_DYNAMICZNE_CENY_CZEKOLADA]

W tym miejscu pojawia się kluczowa refleksja, że użytkownik de facto **sprzedaje swoje dane**, często nie zdając sobie z tego sprawy. Te dane mają realną wartość rynkową. Prowadzący zwrócił uwagę, że e-paragon oraz integracja systemów sprzedaży powodują, że dane o preferencjach zakupowych są niezwykle cenne dla banków, sieci handlowych, firm technologicznych oraz instytucji publicznych.

[WSTAW: IMAGE_PAGE_6_E_PARAGON]

Następnie wykład przeszedł do historii internetu. Początkowo dominował tekst i proste protokoły, takie jak Gopher. Z czasem pojawiło się WWW, strony internetowe zaczęły się rozrastać, aż wyodrębniły się całe platformy sprzedażowe, które dziś są osobnymi ekosystemami biznesowymi.

W tym momencie padło jedno z kluczowych stwierdzeń wykładu: **każdy użytkownik internetu jest towarem**. W ciągu około 200 milisekund odbywa się aukcja profilu użytkownika w systemach reklamowych. Reklamodawcy, brokerzy danych i platformy reklamowe licytują możliwość wyświetlenia reklamy konkretnej osobie.

[WSTAW: IMAGE_PAGE_8_LOOKALIKE]

Slajd pokazuje proces tworzenia profilu podobnego użytkownika, tzw. look-alike, na podstawie istniejących danych klientów.

[WSTAW: IMAGE_PAGE_10_RTB_LICYTACJA]

Omówiony został proces Real Time Bidding, gdzie zapytanie reklamowe zawiera identyfikator użytkownika, płeć, wiek, adres IP, lokalizację oraz zainteresowania. Cały proces odbywa się automatycznie i błyskawicznie.

Ważnym elementem tego systemu są **ciasteczka**, czyli cookies. Prowadzący podkreślił, że cookies nie są domeną wyłącznie HTTP. Mogą być osadzane również na poziomie DNS.

[WSTAW: IMAGE_PAGE_12_COOKIE_SYNC]

Po zakończeniu licytacji następuje synchronizacja ciasteczek pomiędzy różnymi podmiotami, co powoduje ciągłą aktualizację profilu użytkownika.

[WSTAW: IMAGE_PAGE_13_RFC_HTTP_COOKIES]

Zacytowany został dokument RFC 2965 opisujący mechanizmy zarządzania stanem w HTTP.

[WSTAW: IMAGE_PAGE_14_DNS_COOKIES]

Pokazano również, że ciasteczka mogą być przenoszone w ramach zapytań DNS.

Kolejnym zagadnieniem były **piksele śledzące**, czyli niewidoczne elementy graficzne o rozmiarze 1x1 piksel, często w formacie GIF. Taki piksel może zawierać informacje identyfikujące użytkownika i serwis.

[WSTAW: IMAGE_PAGE_16_PIXEL_TRACKING]

Prowadzący wskazał, że nawet serwisy zajmujące się bezpieczeństwem, jak Niebezpiecznik, również stosowały takie mechanizmy.

Dane te mogą być wykorzystywane do odtwarzania aktywności firm poprzez analizę zachowań pracowników. W ten sposób możliwe jest prowadzenie wywiadu gospodarczego bez fizycznej infiltracji.

Następnie omówiono raport z 2019 roku dotyczący trackerów na serwisach publicznych finansowanych z pieniędzy podatników.

[WSTAW: IMAGE_PAGE_17_TRACKERY_SERWISY_PUBLICZNE]

[WSTAW: IMAGE_PAGE_18_DANE_WRAŻLIWE]

Pokazano, że trackery występowały nawet na stronach dotyczących HIV, ciąży, chorób psychicznych czy nowotworów, co oznacza profilowanie bardzo wrażliwych informacji.

Kolejna część wykładu dotyczyła **socjotechniki**.

[WSTAW: IMAGE_PAGE_19_WEZWANIE_DO_ZAPLATY]

Na przykładzie fałszywego wezwania do zapłaty pokazano, jak wykorzystuje się autorytet, presję czasu oraz niewiedzę użytkownika.

[WSTAW: IMAGE_PAGE_21_REGULY_SOCJOTECHNICZNE]

Omówione zostały reguły:

* wzajemności
* konsekwencji
* dowodu społecznego
* sympatii
* autorytetu
* niedostępności
* wartości

Każda z nich została osadzona w kontekście psychologicznym i ewolucyjnym.

[WSTAW: IMAGE_PAGE_22_KOMUNIKACJA]

Rozróżniono komunikację werbalną i niewerbalną. Podkreślono, że algorytmy potrafią analizować mimikę, gesty, głos oraz reakcje emocjonalne użytkownika.

[WSTAW: IMAGE_PAGE_23_ANALIZA_TWARZY]

Systemy AI są w stanie wykrywać stany emocjonalne, a nawet inicjować interwencję psychologiczną.

W dalszej części wykładu omówiono **czynnik ludzki** jako najsłabsze ogniwo bezpieczeństwa. Podkreślono, że podatności mogą występować w technologii, procedurach oraz w człowieku.

[WSTAW: IMAGE_PAGE_24_PODATNOSCI]

Przedstawiono klasyfikację podatności, w tym błędy oprogramowania, błędy proceduralne oraz działania niecelowe użytkowników.

Na przykładach z banków Idea Bank, BZ WBK, mBank oraz KNF pokazano, jak błędy pracowników i informatyków prowadziły do realnych incydentów bezpieczeństwa.

[WSTAW: IMAGE_PAGE_28_MBANK_TRACKER]

[WSTAW: IMAGE_PAGE_29_ODPOWIEDZ_MBANK]

Prowadzący podkreślił, że bezpieczeństwo wymaga staranności i wyobraźni. Nawet drobne zaniedbanie może prowadzić do poważnych konsekwencji.

W końcowej części wykładu nawiązano do normy **PN-ISO/IEC 27001**, która definiuje zarządzanie bezpieczeństwem informacji. Kluczowym pojęciem jest aktyw, czyli informacja jako zasób posiadający wartość zarówno dla organizacji, jak i dla rynku.

Podkreślono znaczenie analizy ryzyka, zależności między wartością informacji a opłacalnością ataku oraz konieczność stosowania zabezpieczeń warstwowych zgodnie z modelem ISO/OSI.

Na zakończenie poruszono temat tożsamości cyfrowej, kradzieży smartfona i problemu pojedynczego punktu awarii w systemach uwierzytelniania. Zasugerowano konieczność stosowania wielu czynników autoryzacji oraz alternatywnych urządzeń potwierdzających tożsamość.

Wykład zakończył się refleksją, że technologia rozwija się szybciej niż świadomość użytkowników, a rolą przyszłej kadry technicznej jest nie tylko budowanie systemów, ale również rozumienie ich konsekwencji społecznych, psychologicznych i prawnych.
