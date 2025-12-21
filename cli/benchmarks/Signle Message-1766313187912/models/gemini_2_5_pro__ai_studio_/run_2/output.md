# Gemini 2.5 Pro (Ai Studio) - Run 2

Token count: 13349
Word count: 4962
Character count: 37918

---

Jasne, oto bardzo rozbudowana i dokładna notatka z wykładu na temat Big Data, bezpieczeństwa i socjotechniki, stworzona na podstawie dostarczonej transkrypcji i zdjęć slajdów. Notatka została opracowana tak, aby była w pełni zrozumiała dla osoby bez jakiejkolwiek wcześniejszej wiedzy w tym temacie, z licznymi wyjaśnieniami i dodatkowym kontekstem.

***

### **Wprowadzenie do Przetwarzania Danych (Big Data) i Analizy Sieci Społecznościowych**

Na początku wykładu poruszony został temat wszechobecnych danych i możliwości, jakie stwarza ich analiza. Żyjemy w erze informacyjnej, gdzie dane generowane są na niespotykaną dotąd skalę przez każdego z nas – korzystając z internetu, mediów społecznościowych, smartfonów czy nawet robiąc zakupy. To zjawisko określane jest mianem **Big Data**.

**Czym jest Big Data?**
Pojęcie "Big Data" nie odnosi się jedynie do dużej ilości danych. Charakteryzuje się kilkoma kluczowymi cechami, często nazywanymi "V":
*   **Volume (Objętość):** Ogromna ilość danych, mierzona w terabajtach, petabajtach, a nawet eksabajtach.
*   **Velocity (Szybkość):** Dane są generowane i muszą być przetwarzane w bardzo szybkim tempie, często w czasie rzeczywistym. Przykładem mogą być transakcje kartą kredytową, dane z sensorów czy wpisy w mediach społecznościowych.
*   **Variety (Różnorodność):** Dane pochodzą z wielu różnych źródeł i mają różne formaty. Mogą to być dane ustrukturyzowane (jak bazy danych w banku), częściowo ustrukturyzowane (jak pliki XML) oraz nieustrukturyzowane (jak tekst, obrazy, filmy, posty na Facebooku).
*   **Veracity (Wiarygodność):** Odnosi się do jakości i dokładności danych. W ogromnych zbiorach danych często znajdują się informacje niepewne, niekompletne lub błędne, co stanowi wyzwanie analityczne.
*   **Value (Wartość):** Ostatecznym celem przetwarzania Big Data jest wydobycie z nich cennych informacji, które można przekuć na konkretne korzyści biznesowe, naukowe czy społeczne.

Wykładowca podkreślił, że jednym z praktycznych zastosowań analizy Big Data jest **optymalizacja serwisów internetowych**. Analizując, jak użytkownicy poruszają się po stronie, gdzie klikają, ile czasu spędzają na poszczególnych podstronach, firmy mogą poprawiać responsywność (szybkość działania) i użyteczność swoich platform, co przekłada się na zadowolenie klienta i większe zyski.

Innym, bardziej zaawansowanym przykładem jest **wykorzystanie danych z mediów społecznościowych i wyszukiwarek do celów marketingowych i produktowych, nawet w odniesieniu do produktów, które jeszcze nie istnieją**. Firma może rozpocząć kampanię reklamową hipotetycznego produktu, a następnie analizować reakcje (tzw. "feedback" lub sprzężenie zwrotne) potencjalnych klientów. Na podstawie sentymentu (pozytywnych, negatywnych, neutralnych opinii), liczby udostępnień, komentarzy i zapytań, można oszacować potencjalne zainteresowanie, określić optymalną cenę, a nawet zdecydować, w jakich regionach geograficznych produkt ma największe szanse na sukces. To pozwala na minimalizację ryzyka biznesowego i lepsze dopasowanie oferty do rynku.

Analiza danych jest również kluczowa w **cyklu życia produktu**, zwłaszcza oprogramowania. Wykładowca słusznie zauważył, że gdyby oprogramowanie miało być w 100% przetestowane przed wypuszczeniem na rynek, nigdy by go nie opuściło. Zawsze istnieją jakieś błędy lub luki (podatności). Dlatego produkty są testowane do pewnego, akceptowalnego poziomu, a następnie trafiają do użytkowników. Sprzężenie zwrotne od nich – w postaci zgłoszeń błędów, opinii na forach, a nawet analizy awarii urządzeń – pozwala producentom na szybkie reagowanie, wydawanie poprawek (tzw. "łat" lub "patchy"), a w przypadku krytycznych błędów bezpieczeństwa, na natychmiastowe informowanie klientów i wdrażanie rozwiązań.

W kontekście analizy danych wizualnych, wspomniano o wyszukiwarkach takich jak Yandex czy Google, które oferują funkcję **wyszukiwania obrazem**. Użytkownik może wgrać zdjęcie, a algorytm przeszukuje internet w poszukiwaniu podobnych lub identycznych obrazów. Jest to możliwe dzięki zaawansowanym technikom uczenia maszynowego, które "uczą się" rozpoznawać obiekty, twarze i wzory na zdjęciach, a następnie indeksują je w ogromnych bazach danych.

[W tym miejscu należy wstawić zdjęcie: `159.jpg`]

Na slajdzie przedstawiono graficzną wizualizację sieci społecznościowej na Twitterze, która jest doskonałym przykładem analizy Big Data. Slajd nosi tytuł "Support Network or Outward Hub and Spoke Twitter Community Structure" (Sieć Wsparcia lub Struktura Społeczności Twittera typu Piasta i Szprychy).

**Analiza Grafu Sieciowego – Co widzimy na slajdzie?**
Graf ten przedstawia interakcje między 388 użytkownikami Twittera, którzy w swoich wpisach (tweetach) użyli słów kluczowych "delllistens" lub "dellcares". Jest to analiza komunikacji wokół oficjalnego konta wsparcia technicznego firmy Dell (@DellCares).

*   **Węzły (Nodes):** Każda kropka na grafie reprezentuje pojedynczego użytkownika Twittera.
*   **Krawędzie (Edges):** Linie łączące kropki reprezentują interakcje. Zielone linie oznaczają relację "obserwuje" (follows), a niebieskie linie oznaczają relację "odpowiada na" (replies-to) lub "wspomina o" (mentions).
*   **Centralny Hub (Piasta):** W samym centrum grafu znajduje się duży, wyraźny węzeł – to konto @DellCares. Jest to tzw. "hub", czyli centralny punkt sieci.
*   **Szprychy (Spokes):** Od centralnego huba rozchodzą się liczne linie do mniejszych węzłów. Te mniejsze węzły to indywidualni użytkownicy, którzy kontaktują się z pomocą techniczną Della. Każdy z nich otrzymuje odpowiedź od @DellCares (stąd połączenie), ale ci użytkownicy zazwyczaj nie komunikują się między sobą. Tworzy to strukturę przypominającą koło z piastą i szprychami. Taka struktura jest typowa dla kont firmowych, infolinii czy centrów wsparcia.
*   **Małe, gęste grupy (Dense Groups):** Na grafie widać również mniejsze, ale gęsto połączone skupiska użytkowników (np. w prawej części). Są to grupy osób, które nie tylko komunikują się z centralnym hubem (@DellCares), ale także intensywnie rozmawiają między sobą. Prawdopodobnie prowadzą własne dyskusje na temat problemów ze sprzętem Della, jakości obsługi itp. Tworzą one małe, zamknięte społeczności w ramach większej sieci.
*   **Izolaty (Isolates):** Na obrzeżach grafu znajdują się pojedyncze, niepołączone z nikim węzły. Są to użytkownicy, którzy użyli w swoich tweetach kluczowych słów, ale nie weszli w żadną interakcję ani z kontem @DellCares, ani z innymi użytkownikami w tej sieci. Ich wiadomości nie wywołały żadnej dyskusji.

Analiza takich grafów pozwala firmom zrozumieć, jak rozprzestrzeniają się informacje o ich marce, kto jest kluczowym "influencerem" (osobą wpływową), jakie są główne tematy rozmów i gdzie tworzą się społeczności klientów.

[W tym miejscu należy wstawić zdjęcie: `160.jpg`]

Drugi slajd przedstawia inny typ struktury sieciowej: "Broadcast Network Twitter Community Structure" (Struktura Społeczności Twittera typu Sieć Rozgłoszeniowa). Graf ten analizuje połączenia między 1196 użytkownikami, którzy tweetowali na temat #killthetrade, prawdopodobnie kampanii społecznej.

**Struktura Sieci Rozgłoszeniowej – Co widzimy na slajdzie?**
*   **Centralny Hub i Szprychy:** Podobnie jak w poprzednim przypadku, mamy tu centralny hub (prawdopodobnie konto organizatora kampanii) i wiele "szprych" – użytkowników, którzy odbierają i przekazują dalej (retweetują) jego komunikaty.
*   **Brak połączeń między szprychami:** Kluczową różnicą jest to, że użytkownicy-odbiorcy praktycznie nie komunikują się ze sobą. Ich główną interakcją jest odbieranie i powielanie treści od centralnego nadawcy. Reprezentują oni publiczność, audytorium dla nadawcy. Jest to struktura typowa dla mediów, celebrytów, polityków czy organizacji, których głównym celem jest jednokierunkowe przekazywanie informacji do jak najszerszego grona odbiorców.
*   **Gęste grupy dyskusyjne:** Podobnie jak w poprzednim modelu, i tutaj istnieją mniejsze, gęsto połączone grupy, które dyskutują na tematy poruszane przez centralny hub. Są to społeczności ludzi żywo zainteresowanych danym tematem.
*   **Izolaty:** Obecność izolatów wskazuje, że przekaz nadawcy dotarł poza grono jego stałych odbiorców ("regulars"), czyli osób, które regularnie powielają jego wiadomości.

Te dwa przykłady doskonale ilustrują, jak analiza Big Data w postaci grafów sieciowych pozwala na głębokie zrozumienie dynamiki społecznej i przepływu informacji w internecie.

[W tym miejscu należy wstawić zdjęcie: `161.jpg`]

Ten slajd, zatytułowany "BIG DATA - DARPA - algorytm przeszukiwania zdjęć wg. cech", wizualizuje zaawansowany system do analizy i kategoryzacji obrazów. DARPA (Defense Advanced Research Projects Agency) to amerykańska agencja rządowa odpowiedzialna za rozwój przełomowych technologii na potrzeby wojska.

Widzimy na nim interfejs programu, który automatycznie grupuje tysiące zdjęć na podstawie ich zawartości. Algorytmy rozpoznawania obrazu analizują każde zdjęcie i identyfikują na nim kluczowe cechy – np. czy na zdjęciu jest budynek, samochód, osoba, zwierzę, krajobraz, jaka jest dominująca kolorystyka, pora dnia itp. Następnie, na podstawie tych cech, zdjęcia są grupowane w klastry tematyczne. Użytkownik może w ten sposób błyskawicznie przeszukiwać ogromne zbiory danych wizualnych, nie na podstawie nazw plików czy dat, ale na podstawie tego, co faktycznie się na nich znajduje. Jest to technologia leżąca u podstaw wspomnianego wcześniej wyszukiwania obrazem w Google, ale również stosowana w monitoringu, analizie danych wywiadowczych czy medycynie (np. do analizy zdjęć rentgenowskich).

### **Big Data w Służbie Administracji Publicznej – Polski Kontekst**

Wykład przechodzi następnie do przykładów wykorzystania analizy danych w polskiej administracji, koncentrując się na systemach podatkowych.

[W tym miejscu należy wstawić zdjęcie: `162.jpg`]

Slajd ten, opatrzony nagłówkiem "BIG DATA - możliwości - dzisiaj - a raczej wczoraj", przedstawia **Jednolity Plik Kontrolny (JPK)**.

**Czym jest Jednolity Plik Kontrolny?**
JPK to zbiór danych finansowo-księgowych, generowany z systemów informatycznych firmy w ustandaryzowanym formacie XML. Przedsiębiorcy są zobowiązani do przekazywania go organom podatkowym (na żądanie lub cyklicznie). Celem JPK jest usprawnienie i automatyzacja kontroli podatkowych, a przede wszystkim uszczelnienie systemu podatkowego, głównie w zakresie podatku VAT.

Slajd wymienia podmioty zobowiązane do stosowania JPK (mikro, małe, średnie i duże przedsiębiorstwa) oraz różne struktury JPK, z których każda zawiera inny rodzaj danych:
*   **JPK_KR:** Dane z ksiąg rachunkowych.
*   **JPK_WB:** Dane z wyciągów bankowych.
*   **JPK_MAG:** Dane z magazynów (obrót towarami).
*   **JPK_VAT:** Ewidencja zakupu i sprzedaży VAT (obecnie zastąpiony przez JPK_V7).
*   **JPK_FA:** Dane o fakturach VAT.
*   **JPK_PKPIR:** Dane z podatkowej księgi przychodów i rozchodów.
*   **JPK_EWP:** Dane z ewidencji przychodów (dla ryczałtowców).
*   **JPK_SF:** Sprawozdania finansowe w formie elektronicznej.

Wykładowca zaznaczył, że pierwotnym mankamentem JPK było to, że pliki te były wysyłane cyklicznie, np. raz na miesiąc. To uniemożliwiało analizę danych w czasie rzeczywistym. Ta niedogodność stała się impulsem do dalszego rozwoju systemów i stworzenia **Krajowego Systemu e-Faktur (KSeF)**, który od 2024 roku (z pewnymi okresami przejściowymi) staje się obowiązkowy dla przedsiębiorców. W systemie KSeF każda faktura w momencie wystawienia będzie przesyłana do centralnego systemu Ministerstwa Finansów. Daje to administracji skarbowej potężne narzędzie do analizy przepływów finansowych i towarowych w czasie rzeczywistym, co ma na celu dalsze ograniczenie oszustw podatkowych, zwłaszcza tzw. "karuzel VAT".

[W tym miejscu należy wstawić zdjęcie: `163.jpg`]

Kolejny slajd, zatytułowany "BIG DATA - możliwości - jutro może zaskoczyć?", przedstawia hipotetyczny, prowokacyjny scenariusz, który jest interpolacją (przewidywaniem przyszłych trendów) obecnych możliwości.

**Scenariusz "Czekolady":**
1.  Klient A i Klient B kupują tę samą czekoladę.
2.  Klient B płaci standardową cenę 10 zł.
3.  Klient A, dzięki posiadaniu jakiejś karty lojalnościowej ("MOJA"), płaci tylko 6 zł. Otrzymuje więc zniżkę w wysokości 4 zł.
4.  Wykładowca stawia tezę: co, jeśli ta zniżka nie jest zwykłym rabatem, ale formą zapłaty za coś, co klient A "sprzedał" sklepowi? Tym towarem są jego **dane osobowe i preferencje zakupowe**.
5.  Idąc dalej tym tropem, skoro klient A otrzymał korzyść majątkową (4 zł), można by to potraktować jako **przychód**, który powinien zostać opodatkowany. Slajd sugeruje, że w przyszłości, przy jeszcze większej integracji systemów, urząd skarbowy mógłby dokonać "korekty zeznania rocznego dla klienta A" i doliczyć mu 4 zł do przychodu.

Choć scenariusz ten wydaje się dziś fantastyczny, doskonale ilustruje kierunek, w którym zmierzamy. Dane stają się towarem, a transakcje "dane za usługę" lub "dane za zniżkę" są na porządku dziennym. Wykład zwraca uwagę, że granica między promocją a zapłatą za dane może stać się płynna, co może mieć w przyszłości nieoczekiwane konsekwencje prawne i podatkowe.

[W tym miejscu należy wstawić zdjęcie: `164.jpg`]

Ten slajd dotyczy **e-paragonu**, czyli cyfrowej wersji tradycyjnego, papierowego paragonu fiskalnego.

Wprowadzenie e-paragonów to kolejny krok w cyfryzacji administracji i handlu. Ma on wiele zalet:
*   **Wygoda dla klienta:** E-paragon nie niszczy się, nie blaknie i jest łatwy do archiwizacji (np. na potrzeby gwarancji czy rozliczeń).
*   **Korzyści dla sprzedawcy:** Oszczędność na papierze i eksploatacji drukarek fiskalnych.
*   **Ochrona środowiska:** Zmniejszenie zużycia papieru.
*   **Bezpieczeństwo w czasie pandemii:** Ograniczenie kontaktu fizycznego.

Jednak, jak zauważył wykładowca, wprowadzenie e-paragonów było przedmiotem "targów", ponieważ dane na nich zawarte są niezwykle cenne.
*   **Dla marketów i firm:** Analiza paragonów pozwala na niezwykle dokładne profilowanie klientów – co, gdzie, kiedy i za ile kupują. To złota żyła informacji dla działów marketingu.
*   **Dla banków:** Banki, oferując aplikacje do przechowywania e-paragonów, mogą powiązać dane transakcyjne z konkretnymi produktami, zyskując jeszcze głębszy wgląd w finanse i nawyki swoich klientów.
*   **Dla Ministerstwa Finansów:** Centralna baza paragonów to kolejne potężne narzędzie do analizy gospodarki i kontroli podatkowej.
*   **Dla gigantów technologicznych (Big Tech):** Zagregowane, anonimowe dane o zakupach Polaków to cenny towar, który rząd mógłby sprzedawać, generując dodatkowe przychody do budżetu.

Kluczowym problemem jest **świadomość użytkowników**. Większość osób, zgadzając się na otrzymanie e-paragonu, nie zdaje sobie sprawy, jak wiele informacji o sobie udostępnia i kto może być ostatecznym odbiorcą tych danych.

### **200 Milisekund w Sieci: Anatomia Reklamy Online**

Następna część wykładu poświęcona jest mechanizmom działania współczesnej reklamy internetowej, która jest jednym z głównych motorów napędowych gospodarki opartej na danych. Proces ten jest niezwykle szybki i skomplikowany, a wszystko dzieje się w czasie, gdy strona internetowa ładuje się w naszej przeglądarce.

[W tym miejscu należy wstawić zdjęcie: `165.jpg`]

Slajd ten przedstawia mapę myśli typowego serwisu internetowego, ukazując jego złożoną strukturę: strona główna, oferta, sklep, blog, kontakt, FAQ itp. Kiedyś strony były prostymi wizytówkami. Dziś są to rozbudowane platformy, a wiele ich elementów (np. systemy sprzedaży, analityka) to wyspecjalizowane usługi dostarczane przez zewnętrzne firmy. Właśnie w tej złożonej strukturze kryją się mechanizmy śledzenia i personalizacji reklam.

[W tym miejscu należy wstawić zdjęcie: `166.jpg`]

Ten slajd, "USTALANIE PROFILU POSZUKIWANEGO KLIENTA (TZW. LOOK-ALIKE)", rozpoczyna wyjaśnianie procesu aukcji reklamowej.

**Koncepcja "Look-alike":**
Reklamodawca (np. sklep z butami) nie chce wyświetlać swoich reklam przypadkowym osobom. Chce dotrzeć do tych, którzy najprawdopodobniej kupią jego produkt. Jedną z najskuteczniejszych metod jest stworzenie publiczności "look-alike" (podobnej).
1.  **Reklamodawca** posiada bazę swoich obecnych, najlepszych klientów (tzw. **CRM - Customer Relationship Management**).
2.  Przekazuje te dane (w formie zanonimizowanej, np. jako zaszyfrowane adresy e-mail) do agencji mediowej lub platformy reklamowej.
3.  Platforma analizuje profile tych najlepszych klientów, szukając ich wspólnych cech: demografii (wiek, płeć), zainteresowań, zachowań w sieci, lokalizacji itp.
4.  Następnie platforma przeszukuje całą swoją bazę użytkowników internetu (pozyskaną od **Brokera Danych**) w poszukiwaniu osób, które mają bardzo podobny profil do najlepszych klientów reklamodawcy. W ten sposób powstaje grupa "look-alike".
5.  Reklama jest kierowana właśnie do tej nowej, wysoce sprofilowanej grupy, co znacząco zwiększa jej skuteczność.

[W tym miejscu należy wstawić zdjęcie: `167.jpg`, `168.jpg`, `169.jpg`]

Te trzy slajdy ilustrują cały proces, który dzieje się w ciągu ok. 200 milisekund – czyli szybciej niż mrugnięcie okiem. Jest to tzw. **Real-Time Bidding (RTB)**, czyli licytacja powierzchni reklamowej w czasie rzeczywistym.

**Krok po kroku – Jak działa aukcja RTB?**
1.  **Użytkownik** wpisuje w przeglądarce adres strony internetowej (np. portalu z wiadomościami).
2.  Gdy strona zaczyna się ładować, kod na niej umieszczony wysyła zapytanie do **Platformy Podaży (SSP - Supply-Side Platform)**. SSP to system, którego używa wydawca strony, by sprzedać swoje miejsce reklamowe.
3.  Zapytanie to zawiera informację o wolnym miejscu reklamowym oraz dane o użytkowniku, który właśnie wszedł na stronę. Dane te są zbierane głównie za pomocą **ciasteczek (cookies)**. Zapytanie zawiera m.in.: unikalny identyfikator użytkownika, jego lokalizację (z adresu IP), historię przeglądania, przybliżony wiek i płeć, zainteresowania, a nawet słowa kluczowe, które wpisał w wyszukiwarkę, by trafić na tę stronę.
4.  SSP przekazuje to zapytanie na **Giełdę Reklam (Ad Exchange)**, zapraszając do licytacji.
5.  Giełda rozsyła zapytanie do wielu **Platform Popytu (DSP - Demand-Side Platform)**. DSP to systemy, których używają reklamodawcy, by kupować miejsce reklamowe.
6.  Każde DSP w ułamku sekundy analizuje zapytanie. Sprawdza, czy profil użytkownika pasuje do którejś z kampanii reklamowych, którymi zarządza (np. czy użytkownik pasuje do grupy "look-alike" sklepu z butami). Wzbogaca też profil, odpytując **Brokera Danych** lub własną **Platformę Zarządzania Danymi (DMP - Data Management Platform)**.
7.  Jeśli profil pasuje, DSP składa na giełdzie ofertę, np. "Jestem gotów zapłacić 0.005 dolara za wyświetlenie mojej reklamy temu konkretnemu użytkownikowi".
8.  Giełda zbiera oferty od wszystkich zainteresowanych DSP, przeprowadza błyskawiczną aukcję i wybiera najwyższą ofertę.
9.  Informacja o zwycięzcy jest przesyłana z powrotem do SSP, a następnie do przeglądarki użytkownika.
10. Przeglądarka wyświetla zwycięską reklamę. Cały proces od kroku 2 do 10 trwa około 200 milisekund.

Jesteśmy więc, jak to ujął wykładowca, "towarem". Nasza uwaga i nasz profil demograficzno-behawioralny są przedmiotem nieustannych, zautomatyzowanych licytacji za każdym razem, gdy otwieramy nową stronę w internecie.

[W tym miejscu należy wstawić zdjęcie: `170.jpg`]

Slajd ten wyjaśnia kluczowy element techniczny tego procesu: **Synchronizowanie Ciasteczek (Cookie Syncing/Matching)**.

Każda platforma w ekosystemie reklamowym (SSP, DSP, DMP) ma własny system identyfikowania użytkowników i nadaje im własne, unikalne ID przechowywane w ciasteczku. Aby DSP mogło rozpoznać użytkownika, o którym informuje SSP, ich identyfikatory muszą zostać "zmapowane" lub "dopasowane". Proces ten polega na tym, że platformy przekierowują przeglądarkę użytkownika między sobą, aby odczytać i zapisać w specjalnej tabeli, że `ID_użytkownika_123` w systemie SSP odpowiada `ID_użytkownika_ABC` w systemie DSP. Dzięki temu, gdy ten sam użytkownik pojawi się na innej stronie, DSP od razu będzie wiedziało, kim on jest, bez konieczności ponownej identyfikacji.

**Czym są ciasteczka (cookies)?**
To małe pliki tekstowe, które strona internetowa zapisuje na komputerze lub urządzeniu mobilnym użytkownika. Służą do przechowywania informacji, np. o tym, że jesteśmy zalogowani, co mamy w koszyku zakupowym, jakie są nasze preferencje językowe. Ale są też **ciasteczka śledzące (third-party cookies)**, umieszczane przez domeny inne niż ta, którą odwiedzamy (np. przez sieci reklamowe). To one umożliwiają śledzenie naszej aktywności na różnych stronach i budowanie szczegółowego profilu na nasz temat. Wykładowca radzi, aby regularnie czyścić ciasteczka w przeglądarce, aby utrudnić to profilowanie.

[W tym miejscu należy wstawić zdjęcie: `171.jpg` i `173.jpg`]

Slajdy te pokazują, że technologia ciasteczek jest formalnie ustandaryzowana. Widzimy dokument **RFC 6265** (Request for Comments), który jest oficjalnym standardem internetowym opisującym działanie ciasteczek HTTP. RFC to seria publikacji technicznych, które definiują, jak działa internet.

Co ciekawe, ciasteczka nie są domeną wyłącznie stron WWW. Drugi slajd pokazuje, że istnieją również **DNS Cookies (RFC 7873)**. DNS (Domain Name System) to system, który tłumaczy zrozumiałe dla nas nazwy domen (np. www.google.com) na adresy IP zrozumiałe dla komputerów. Okazuje się, że nawet na tym fundamentalnym poziomie działania internetu mogą być osadzane mechanizmy identyfikujące, choć ich celem jest głównie zabezpieczenie przed atakami, a nie śledzenie. Slajd z programem **Wireshark** (analizatorem ruchu sieciowego) pokazuje przechwycony pakiet DNS zawierający takie właśnie ciasteczko.

### **Techniki Śledzenia i Implikacje dla Prywatności**

[W tym miejscu należy wstawić zdjęcie: `176.jpg`]

Wykład w tym momencie przechodzi do bardziej subtelnych technik śledzenia. Slajd ten pokazuje, jak firma może śledzić użytkowników za pomocą **piksela śledzącego (tracking pixel)**.

**Jak działa piksel śledzący?**
Jest to obrazek, najczęściej w formacie GIF, o wymiarach 1x1 piksela. Jest on przezroczysty lub ma kolor tła strony, dzięki czemu jest całkowicie niewidoczny dla użytkownika. Ten mikroskopijny obrazek nie jest jednak przechowywany na serwerze strony, którą odwiedzamy, ale na serwerze firmy śledzącej (w tym przypadku Facebooka, na co wskazuje adres URL).
Kiedy nasza przeglądarka wczytuje stronę, musi również pobrać ten piksel. W tym celu wysyła żądanie do serwera Facebooka. Serwer, otrzymując to żądanie, rejestruje cenne informacje:
*   Nasz adres IP (a więc przybliżoną lokalizację).
*   Typ przeglądarki i systemu operacyjnego.
*   Adres strony, na której piksel został umieszczony.
*   Informacje z ciasteczek Facebooka, jeśli jesteśmy na niego zalogowani.

Dzięki temu Facebook wie, jakie strony poza swoim serwisem odwiedzamy, co pozwala mu na jeszcze dokładniejsze profilowanie naszych zainteresowań. Wykładowca podkreśla, że ten konkretny piksel został znaleziony na stronie **niebezpiecznik.pl**, popularnego portalu o bezpieczeństwie IT, co pokazuje, że nawet serwisy świadome zagrożeń prywatności korzystają z takich narzędzi do celów analitycznych lub marketingowych.

**Wywiad gospodarczy XXI wieku:**
Wykładowca zwraca uwagę na bardzo ważną implikację tych mechanizmów. Pracownicy firm, szukając w internecie rozwiązań problemów zawodowych, zostawiają cyfrowe ślady. Analizując, z jakich adresów IP (należących do danej firmy) pochodzą zapytania, jakie strony odwiedzają pracownicy, jakie dokumentacje techniczne czytają, można z dużą dozą prawdopodobieństwa odtworzyć, nad jakimi projektami – nawet tajnymi – pracuje dana firma. To nowoczesna forma wywiadu gospodarczego, znacznie tańsza i mniej ryzykowna niż tradycyjne metody.

[W tym miejscu należy wstawić zdjęcie: `178.jpg` i `181.jpg`]

Te slajdy pokazują skalę problemu. Pierwszy z nich to lista firm (tzw. trackerów) zidentyfikowanych przez serwis Cookebot jako podmioty śledzące użytkowników na stronach rządowych i służby zdrowia. Widzimy tu gigantów jak Google, Facebook, Microsoft, ale też wiele mniejszych, wyspecjalizowanych firm.

Drugi slajd jest jeszcze bardziej niepokojący. Pokazuje, jakie tematy były wyszukiwane na stronach rządowych w różnych krajach europejskich, na których jednocześnie zidentyfikowano trackery. Są to niezwykle wrażliwe dane dotyczące zdrowia i życia prywatnego obywateli: HIV, ciąża, choroby psychiczne, alkoholizm, rak. Oznacza to, że prywatne firmy mogły pozyskiwać informacje o najintymniejszych problemach osób odwiedzających publiczne, zaufane serwisy. Jest to ogromne naruszenie prywatności, zwłaszcza że serwisy te są finansowane z pieniędzy publicznych. Pojawia się pytanie, dlaczego publiczne instytucje pozwalają na takie profilowanie swoich obywateli.

### **Socjotechnika: Inżynieria Umysłu**

Dane i profilowanie to jedno, ale ostatecznym celem często jest wpłynięcie na nasze decyzje i zachowania. Tym zajmuje się **inżynieria społeczna**, a jej praktycznym narzędziem jest **socjotechnika**.

**Czym jest socjotechnika?**
To sztuka manipulowania ludźmi w celu skłonienia ich do wykonania określonych czynności lub ujawnienia poufnych informacji. Socjotechnika wykorzystuje nasze naturalne skłonności, błędy poznawcze i emocje, takie jak zaufanie, strach, chciwość czy chęć pomocy. Wykładowca podkreśla, że socjotechnika istniała od zawsze – zmieniły się tylko kanały komunikacji: od listów papierowych, przez e-maile, po dzisiejsze rozmowy telefoniczne (vishing) i, wkrótce, manipulacje wideo w czasie rzeczywistym (deepfake).

[W tym miejscu należy wstawić zdjęcie: `185.jpg` i `186.jpg`]

Slajdy te przedstawiają klasyczny przykład ataku socjotechnicznego w formie papierowej – pismo od firmy "Lex Superior".

**Analiza pisma "Lex Superior":**
*   **Kreowanie autorytetu:** Nazwa "Kancelaria Prawa Własności Intelektualnej Lex Superior" brzmi bardzo oficjalnie i profesjonalnie. W rzeczywistości jest to zwykła spółka z o.o., ale nazwa ma na celu onieśmielenie odbiorcy i wywołanie wrażenia, że ma do czynienia z organem prawa.
*   **Zastraszanie:** Pismo to "przedsądowe wezwanie do zapłaty" w sprawie "popełnionego przestępstwa", którym jest rzekome bezprawne rozpowszechnianie filmu w sieci BitTorrent. Groźba kary pozbawienia wolności ma wywołać strach.
*   **Presja czasu:** Odbiorca ma tylko **7 dni** na zapłatę. Krótki termin ma uniemożliwić spokojne przeanalizowanie sytuacji, konsultację z prawnikiem i skłonić do impulsywnego działania.
*   **Uwiarygodnienie:** Pismo powołuje się na "specjalistyczne narzędzie informatyki śledczej" i dochodzenie przeprowadzone przez Komendę Miejską Policji w Olsztynie, podając prawdziwą sygnaturę akt.

**Jak działał ten mechanizm?**
Firma sama udostępniała w sieci BitTorrent plik z filmem. Następnie monitorowała, kto ten plik pobiera (i jednocześnie udostępnia, co jest naturą działania sieci P2P). Zgłaszała sprawę na policję, która w ramach dochodzenia była zobowiązana do ustalenia abonentów numerów IP, z których następowało udostępnianie. Policja, prowadząc postępowanie, udostępniała akta sprawy stronom, w tym firmie "Lex Superior". W ten sposób firma w majestacie prawa, wykorzystując lukę proceduralną, pozyskiwała dane osobowe internautów, których następnie mogła szantażować wezwaniami do zapłaty. Jest to przykład wykorzystania podatności nie w systemie komputerowym, ale w systemie prawnym.

**Podatności mogą istnieć w trzech obszarach:**
1.  **Technologia:** Błędy w oprogramowaniu, słabe hasła, brak szyfrowania.
2.  **Procedury:** Niedoskonałe przepisy prawne, niejasne regulaminy wewnętrzne w firmie.
3.  **Ludzie:** Brak świadomości, podatność na manipulację, błędy.

Kompleksowe bezpieczeństwo musi uwzględniać wszystkie te trzy obszary.

[W tym miejscu należy wstawić zdjęcie: `191.jpg`]

Slajd ten wymienia fundamentalne reguły socjotechniczne, często oparte na badaniach psychologa Roberta Cialdiniego. Świadomość ich istnienia to pierwszy krok do obrony.

1.  **Reguła wzajemności:** Czujemy wewnętrzny przymus, by odwdzięczyć się za otrzymaną przysługę. Dlatego w marketach dostajemy darmowe próbki – czujemy się zobowiązani, by chociaż rozważyć zakup.
2.  **Reguła konsekwencji (i zaangażowania):** Gdy już w coś się zaangażujemy (nawet w niewielkim stopniu), dążymy do tego, by być konsekwentni. Oszust może najpierw poprosić o małą, łatwą do spełnienia prośbę, a następnie eskalować żądania.
3.  **Reguła dowodu społecznego:** Uważamy, że dane zachowanie jest poprawne, jeśli widzimy, że inni też tak postępują. Jesteśmy stadni. Dlatego tak skuteczne są fałszywe opinie w internecie czy sondaże.
4.  **Reguła sympatii (lubienia):** Chętniej spełniamy prośby osób, które lubimy, które są do nas podobne lub które prawią nam komplementy. Dlatego oszuści często próbują budować fałszywą więź z ofiarą.
5.  **Reguła autorytetu:** Jesteśmy skłonni do ulegania poleceniom osób postrzeganych jako autorytety (lekarz, policjant, profesor, prezes). Oszuści podszywają się pod takie osoby (np. "dzwonię z działu bezpieczeństwa banku").
6.  **Reguła niedostępności:** Rzeczy, które są rzadkie, unikalne lub ograniczone czasowo, wydają nam się bardziej wartościowe ("oferta ważna tylko dziś!", "ostatnie sztuki").
7.  **Reguła wartości (maksymalizacji zysku):** Dążymy do maksymalizacji własnych korzyści. Oszuści wykorzystują naszą chciwość, obiecując niezwykłe zyski z inwestycji lub wygraną na loterii.

Wykładowca podkreślił, że **nikt nie jest w 100% odporny na socjotechnikę**. Możemy jedynie podnosić swój poziom świadomości, by rozpoznawać te techniki i w krytycznych momentach włączyć racjonalne myślenie.

### **Komunikacja Niewerbalna i Czynnik Ludzki w Bezpieczeństwie**

[W tym miejscu należy wstawić zdjęcie: `192.jpg` i `193.jpg`]

Komunikacja międzyludzka dzieli się na **werbalną** (opartą na słowie) i **niewerbalną** (przekaz bezsłowny). Komunikacja niewerbalna to m.in. mimika twarzy, gesty, postawa ciała, kontakt wzrokowy, ton głosu. Często zdradza ona więcej niż nasze słowa.

Współczesne systemy sztucznej inteligencji (AI) są coraz lepsze w interpretowaniu tej komunikacji. Kamery w laptopach i smartfonach, analizując naszą twarz, mogą w czasie rzeczywistym oceniać nasze emocje (radość, złość, smutek) w reakcji na wyświetlane treści. To daje firmom potężne narzędzie do testowania skuteczności reklam czy interfejsów. Wykładowca przytoczył anegdotę o koledze, który, testując AI w samochodzie, zaczął na nią krzyczeć. W odpowiedzi system automatycznie połączył go z infolinią dla osób z problemami z agresją. To pokazuje, jak blisko jesteśmy systemów, które nie tylko słuchają, co mówimy, ale też analizują, *jak* to mówimy.

Ta zdolność AI do profilowania emocjonalnego ma poważne implikacje dla bezpieczeństwa. Pracownik, który jest zestresowany, sfrustrowany lub ma problemy osobiste, jest znacznie bardziej podatny na ataki socjotechniczne. W przyszłości ataki mogą być kierowane nie na systemy, ale na konkretnych, sprofilowanych emocjonalnie ludzi, w momencie ich największej słabości.

[W tym miejscu należy wstawić zdjęcie: `200.jpg` i `203.jpg`]

Ta para slajdów stanowi doskonałe studium przypadku, jak czynnik ludzki i błędy proceduralne prowadzą do powstania luki bezpieczeństwa. Sprawa dotyczy banku BZ WBK (obecnie Santander Bank Polska).

**Incydent w BZ WBK – Rekonstrukcja:**
1.  **Wrzesień 2015:** Bank dokonuje zmiany w oprogramowaniu bankowości internetowej. Jedna ze zmian dotyczy autoryzacji płatności w systemie Przelew24. Domyślnie, dla wszystkich klientów, zostaje wyłączona konieczność potwierdzania transakcji (do 10 000 zł) kodem SMS lub tokenem. Informatyk, który wprowadził zmianę, prawdopodobnie popełnił błąd i zamiast ustawić domyślnie opcję maksymalnie bezpieczną ("wymagaj potwierdzenia"), ustawił opcję wygodniejszą, ale niebezpieczną. To stworzyło **podatność**.
2.  **Marzec 2016:** Klienci zaczynają zauważać, że ustawienie autoryzacji na ich kontach jest inne niż je zapamiętali. Zgłaszają sprawę m.in. do portalu Niebezpiecznik.pl.
3.  **Maj 2016:** Rozpoczyna się **atak phishingowy**. Przestępcy, wiedząc o istniejącej podatności, rozsyłają do klientów banku fałszywe e-maile. E-mail informuje o rzekomym zablokowaniu konta i konieczności weryfikacji danych poprzez kliknięcie w link.
4.  Link prowadzi do fałszywej strony, która jest idealną kopią strony logowania banku.
5.  Ofiara, niczego nie podejrzewając, wpisuje na fałszywej stronie swój login i hasło.
6.  Przestępcy przechwytują te dane. Dzięki luce stworzonej we wrześniu 2015, w wielu przypadkach mogą teraz dokonywać transakcji do 10 000 zł bez potrzeby przechwytywania kodów SMS.

Ten incydent pokazuje łańcuch błędów: błąd programisty, błąd w procedurze wdrożenia zmiany (brak odpowiedniego audytu bezpieczeństwa), a na końcu wykorzystanie tego przez przestępców do ataku na najsłabsze ogniwo – nieświadomego klienta.

[W tym miejscu należy wstawić zdjęcie: `205.jpg` i `206.jpg`]

Kolejny przykład dotyczy **mBanku** i obecności trackera firmy **Gemius** w serwisie transakcyjnym, czyli po zalogowaniu się na konto.

Jest to fundamentalne naruszenie zasad bezpieczeństwa, ponieważ w środowisku, gdzie przetwarzane są dane finansowe, nie powinien znajdować się żaden kod pochodzący z zewnętrznych, niezaufanych źródeł. Nawet jeśli celem trackera było tylko mierzenie ruchu na stronie (jak tłumaczył się bank), stwarzało to potencjalne ryzyko. Gemius, jako firma analityczna, umieszcza swoje trackery na tysiącach stron. Dzięki mechanizmowi ciasteczek, mogłaby potencjalnie powiązać informacje o aktywności użytkownika w banku (np. że jest klientem segmentu premium) z jego aktywnością na innych stronach (np. w sklepie internetowym). Sklep mógłby wtedy uzyskać informację o zamożności klienta i np. dynamicznie zmieniać ceny produktów, oferując mu droższe wersje. To ryzyko korelacji danych z różnych źródeł, które nigdy nie powinno mieć miejsca w kontekście bankowości.

[W tym miejscu należy wstawić zdjęcie: `20.jpg`]

Ostatni przykład dotyczy ataku na stronę **Komisji Nadzoru Finansowego (KNF)**.

Był to tzw. **atak typu watering hole (atak przy wodopoju)**. Polega on na tym, że atakujący nie atakuje bezpośrednio swojego celu (np. banku), ale infekuje stronę internetową, którą pracownicy tego banku często odwiedzają (ich "wodopój"). W tym przypadku zainfekowano jeden z plików JavaScript na stronie KNF.
1.  Pracownik banku wchodził na zaufaną stronę knf.gov.pl.
2.  Jego przeglądarka, wczytując stronę, pobierała również zainfekowany plik.
3.  Złośliwy kod w pliku przekierowywał część ruchu przez serwery w Chinach.
4.  Tam do pobieranych przez pracownika plików (np. dokumentów z wytycznymi KNF) mogło być dołączane złośliwe oprogramowanie (malware).
5.  W ten sposób komputer pracownika banku zostawał zainfekowany, co otwierało przestępcom drogę do wewnętrznej sieci instytucji finansowej.

### **Podsumowanie: Zintegrowane Podejście do Bezpieczeństwa**

[W tym miejscu należy wstawić zdjęcie: `211.jpg`]

Ten slajd przedstawia schemat systemu obiegu informacji i jego słabe punkty. Zagrożenia mogą pojawić się na każdym etapie:
*   **Zbiory danych:** Kradzież, nieautoryzowane kopiowanie.
*   **Procesor (serwer):** Awarie sprzętu, błędy oprogramowania.
*   **Linie komunikacyjne:** Podsłuch, przechwytywanie danych.
*   **Personel:** Błędy operatora, celowe działania programisty, niedbałość konserwatora.
*   **Użytkownik końcowy:** Słabe hasła, podatność na phishing.

Bezpieczeństwo to proces, a nie produkt. Wymaga ochrony na każdym poziomie.

[W tym miejscu należy wstawić zdjęcie: `212.jpg`]

Diagram ten, oparty na normie **PN-I-13335-1 (obecnie seria norm ISO/IEC 27000)**, wizualizuje związki w zarządzaniu ryzykiem.

*   **Informacja** ma **Wartość**. Im cenniejsza informacja, tym większe jest **Zagrożenie**, że ktoś będzie chciał ją pozyskać.
*   Zagrożenie wykorzystuje **Podatność** (słabość) w systemie, procedurze lub człowieku.
*   Połączenie zagrożenia i podatności tworzy **Ryzyko**.
*   Analiza ryzyka określa **Wymagania Zabezpieczeń**.
*   Wdrożone zabezpieczenia (np. techniczne, organizacyjne) stają się **Działaniem**, które redukuje ryzyko, zabezpieczając przed zagrożeniami.

Kluczowe jest, aby oceniając wartość informacji, brać pod uwagę nie tylko jej wartość dla naszej firmy, ale także jej potencjalną wartość na czarnym rynku. Czasem dane, które dla nas są mało istotne, dla kogoś innego mogą być warte fortunę.

[W tym miejscu należy wstawić zdjęcie: `213.jpg`]

Na zakończenie wykładu pojawia się slajd przedstawiający tabelę usług bezpieczeństwa w odniesieniu do **7 warstw modelu ISO/OSI**.

**Model ISO/OSI** to teoretyczny model opisujący, jak dane przemieszczają się w sieci komputerowej. Składa się z 7 warstw, od fizycznej (kable, sygnały elektryczne) po aplikację (przeglądarka, program pocztowy).

Wykładowca podkreśla, że zabezpieczenia można i należy implementować na różnych warstwach. Najczęściej myślimy o bezpieczeństwie na warstwie aplikacji (7), np. stosując silne hasła. Ale można też szyfrować dane na niższych warstwach (np. warstwa prezentacji - SSL/TLS), kontrolować dostęp na warstwie sieci (firewall) czy zabezpieczać fizycznie sprzęt (warstwa fizyczna).

Takie **warstwowe podejście do bezpieczeństwa (defense in depth)** jest znacznie skuteczniejsze. Jeśli jedno zabezpieczenie zawiedzie, istnieje szansa, że atak zostanie zatrzymany przez zabezpieczenie na innej warstwie. To jak zamek w średniowieczu – miał nie tylko mury, ale też fosę, most zwodzony i strażników na wieżach. Każda warstwa obrony zwiększała ogólne bezpieczeństwo.