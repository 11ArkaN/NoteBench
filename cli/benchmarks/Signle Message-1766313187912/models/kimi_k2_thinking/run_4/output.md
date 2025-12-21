# Kimi K2 Thinking - Run 4

Token count: 16388
Word count: 6051
Character count: 45587

---

# **Notatka z wykładu: Big Data, cyberbezpieczeństwo i socjotechnika w XXI wieku**

## **Wprowadzenie do ery Big Data oraz praktyczne wykorzystanie ogromnych zbiorów danych**

Współczesny świat cyfrowy generuje niezliczone ilości danych każdego dnia. Każdy nasz ruch w internecie, każda transakcja, każde wyszukanie w Google, każdy post na Facebooku czy każde zdjęcie wrzucone do chmury tworzy ogromne zbiory informacji, które nazywamy **Big Data**. Termin ten nie odnosi się jednak tylko do samego rozmiaru danych, ale również do ich złożoności, prędkości przetwarzania oraz wartości, jaką można z nich wydobyć. Podczas wykładu zostało podkreślone, że Big Data to nie tylko technologia, ale przede wszystkim sposób myślenia i podejścia do informacji, która otacza nas z każdej strony.

Wykładowca zaczął od fundamentalnego pytania: po co komukolwiek takie ilości danych? Odpowiedź jest prosta: **dane są nową ropą naftową XXI wieku**. Firmy, instytucje państwowe, służby specjalne i przestępcy coraz intensywniej starają się wydobywać wartość z informacji o naszym zachowaniu, preferencjach, słabościach i nawykach. Chodzi o to, aby zrozumieć, przewidzieć i w ostateczności kontrolować nasze decyzje – niezależnie od tego, czy chodzi o zakup czekolady, wybór banku, czy nawet decyzje polityczne.

### **Zdjęcie 01_network_structures.jpg - Struktury sieci społecznościowych i ich analiza**

Na pierwszym slajdzie przedstawiono wizualizację dwóch typów struktur sieciowych wykrytych w mediach społecznościowych, konkretnie na Twitterze. Te struktury pokazują, jak informacja rozprzestrzenia się wśród użytkowników i jak można modelować relacje między nimi. Są to:

1. **Support Network (Sieć Wsparcia)** - charakteryzuje się centralnym hubem (węzłem), którym jest konto wsparcia technicznego firmy Dell (@dellcares). Wokół tego hubu tworzą się małe, gęste grupy użytkowników, którzy nie tylko otrzymują odpowiedzi od hubu, ale także komunikują się między sobą. Tworzą własne konwersacje na temat problemów z produktami Dell. To bardzo ważna informacja dla firmy, bo pokazuje, że klienci nie tylko oczekują wsparcia, ale aktywnie pomagają sobie nawzajem. Z punktu widzenia Big Data, takie struktury pozwalają identyfikować tzw. **influencerów** i **liderów opinii** w społeczności.

2. **Broadcast Network (Sieć Rozgłoszeniowa)** - przedstawia model, w którym centralny hub (np. konto informacyjne) wysyła informacje do wielu odbiorców (spokes), którzy retweetują treści, ale nie komunikują się między sobą. Wizualizacja pokazuje aż 1 196 użytkowników tweettujących o #killthetrade (hashtag związany z polityką handlową). Taka struktura jest typowa dla mediów informacyjnych, organizacji rządowych czy celebrytów, gdzie komunikacja jest jednokierunkowa.

Te wizualizacje pokazują, jak za pomocą analizy sieciowej można:
- **Zidentyfikować kluczowe osoby** w społeczności
- **Modelować przepływ informacji** i wirusowość treści
- **Optymalizować strategię komunikacji** firmy
- **Przewidywać trendy** i reagować na kryzysy

Dla kogoś bez wcześniejszej wiedzy: wyobraź sobie, że każdy użytkownik Twittera to kropka, a każda interakcja (follow, retweet, odpowiedź) to linia łącząca te kropki. Gdy patrzysz na tysiące takich kropek i linii, zaczynasz widzieć wzorce. Jedne kropki są centralne i mają setki połączeń (influencerzy), inne tworzą małe, zamknięte grupy (przyjaciele, współpracownicy), a jeszcze inne wiszą samotnie (użytkownicy, którzy tylko czytają, nie komentują).

### **Zdjęcie 02_lookalike_profiling.jpg - Profilowanie look-alike i targetowanie reklam**

Ten slajd pokazuje, jak działa mechanizm **Look-Alike Profiling**, czyli wyszukiwanie klientów "podobnych" do istniejących. To jeden z najpotężniejszych narzędzi współczesnego marketingu cyfrowego. Oto jak to działa krok po kroku:

1. **Reklamodawca** zleca agencji mediowej lub platformie DSP (Demand-Side Platform) stworzenie kampanii reklamowej.
2. **Broker danych** (Data Broker) posiada bazę obecnych klientów (Customer Data Management - CDM) danego reklamodawcy.
3. Na podstawie tych danych tworzony jest **profil poszukiwanego klienta** (look-alike profile).
4. Broker danych przesyła ten profil do platformy SSP (Supply-Side Platform), która zarządza przestrzenią reklamową na stronach wydawców.
5. Platforma SSP wyszukuje użytkowników "podobnych" do profilu i oferuje im reklamy w czasie rzeczywistym.

Co to oznacza w praktyce? Wyobraź sobie, że jesteś właścicielem sklepu z eleganckimi ubraniami. Masz bazę 1000 lojalnych klientów, którzy regularnie kupują. Broker danych analizuje te osoby: jaki mają wiek, gdzie mieszkają, czym się interesują w internecie, jakie mają dochody. Następnie wyszukuje miliony innych użytkowników o identycznych cechach i wyświetla im reklamy twojego sklepu. Szansa, że kupią, jest znacznie wyższa niż przy losowym wyświetlaniu reklam.

Właśnie dlatego, gdy szukasz w Google "butów trekkingowych", a później przeglądasz Facebooka, nagle widzisz reklamy butów z Decathlonu czy Skalnika. Nie jest to przypadek – to działa właśnie w ten sposób.

### **Zdjęcie 03_real_time_bidding.jpg - Licytacja w czasie rzeczywistym (Real-Time Bidding)**

Ten slajd pokazuje mechanizm RTB (Real-Time Bidding), czyli **licytację w czasie rzeczywistym na reklamy**. To proces, który trwa około **200 milisekund** (0,2 sekundy) i odbywa się za każdym razem, gdy wchodzisz na stronę z reklamą. Oto jak to działa:

1. **Użytkownik** wchodzi na stronę internetową.
2. **Strona wydawcy** wysyła zapytanie do giełdy reklamowej (Ad Exchange) z informacjami o użytkowniku:
   - Identyfikator użytkownika (z cookies)
   - Płeć, wiek, lokalizacja
   - Numer IP
   - Zainteresowania
   - Strona, z której przyszedł (referrer)
   - Treść, którą wyszukiwał

3. **Giełda reklamowa** organizuje aukcję między **DSP** (platformy popytu reklamodawców).
4. Reklamodawcy biorący udział w aukcji otrzymują dane o użytkowniku i w ciągu milisekund decydują, ile są w stanie zapłacić za wyświetlenie reklamy.
5. **Najwyższa oferta** wygrywa i reklama jest natychmiast wyświetlana użytkownikowi.

Ceny są niskie – często **0,005 dolara** za wyświetlenie (czyli pół centa). Ale przy milionach użytkowników i miliardach wyświetleń dziennie, sumy robią się ogromne.

Dlaczego to takie ważne? Bo **każdy z nas jest towarem**. Twoje dane, twój czas, twoje zainteresowania są sprzedawane w milisekundowej aukcji. I nie jesteś uczestnikiem tej aukcji – jesteś **przedmiotem** aukcji. Reklamodawcy kupują cię, nie pytając o zgodę.

### **Zdjęcie 04_cookie_syncing.jpg - Synchronizacja ciasteczek (Cookie Syncing)**

Ten slajd ilustruje, co dzieje się **po aukcji RTB**. Kiedy reklamodawca wygrywa aukcję i wyświetla ci reklamę, natychmiast następuje **synchronizacja ciasteczek** (Cookie Syncing).

Dlaczego to konieczne? Bo każda platforma (DSP, DMP, SSP, Ad Exchange) ma swoje własne ciasteczka i własne ID użytkownika. Aby móc śledzić cię później w innych miejscach w internecie i budować pełniejszy profil, muszą **synchronizować swoje identyfikatory**.

Oto proces:
1. Platforma DSP (która wygrała aukcję) otrzymuje od giełdy ID użytkownika (np. ID-123).
2. DSP wysyła do przeglądarki użytkownika polecenie przekierowania do DMP (Data Management Platform) z tym ID.
3. DMP ustawia swoje własne ciasteczko i tworzy mapowanie: "ID-123 w DSP = ID-456 w DMP".
4. Od tej pory obie firmy wiedzą, że to ten sam użytkownik.

Efekt? Użytkownik, który przeglądał buty trekkingowe, potem czyta artykuł o polityce, a później ogląda film na YouTube, jest **rozpoznawany** przez wszystkie te platformy i jest budowany coraz pełniejszy profil: "mężczyzna, 25-35 lat, zainteresowany sportem, polityką, technologią, mieszka w Warszawie, zarabia 5000-7000 zł".

To dlatego reklamy są coraz bardziej "spersonalizowane" – bo cała branża reklamowa cię zidentyfikowała i wymienia się informacjami o tobie.

### **Zdjęcie 05_rfc6265.jpg - RFC 6265 - Standard ciasteczek HTTP**

Ten slajd pokazuje fragment dokumentu **RFC 6265** z Internet Engineering Task Force (IETF). RFC 6265 to oficjalny standard techniczny definiujący, jak działają **ciasteczka HTTP** (cookies).

Co to jest RFC? **Request for Comments** to seria dokumentów technicznych, które opisują standardy protokołów internetowych. Kiedy ktoś wynajduje nową technologię dla internetu, pisze RFC, które jest dyskutowane i zatwierdzane. RFC 6265 z 2011 roku zastąpił starszy RFC 2965 i jest obecnie podstawowym dokumentem definiującym cookies.

Kluczowe elementy RFC 6265:
- **Set-Cookie header** - jak serwer wysyła ciasteczko do przeglądarki
- **Cookie header** - jak przeglądarka odsyła ciasteczko do serwera
- **Atrybuty ciasteczka**: Domain (domena), Path (ścieżka), Expires (wygaśnięcie), Max-Age (maksymalny czas życia), Secure (tylko HTTPS), HttpOnly (niedostępne dla JavaScript)

Dlaczego to ważne? Bo **ciasteczka to fundament śledzenia użytkowników**. Bez cookies nie byłoby możliwe:
- Logowanie do serwisów (sesje)
- Zapamiętywanie preferencji (język, motyw)
- Śledzenie zachowań (Google Analytics, Facebook Pixel)
- Reklamy targetowane

Wykładowca wspomniał, że temat ten może być dobry na **pracę dyplomową**. Student mógłby przeanalizować bezpieczeństwo implementacji cookies w popularnych frameworkach webowych lub zaproponować nowe mechanizmy ochrony prywatności.

### **Zdjęcie 06_dns_cookies.jpg - DNS Cookies - Ciasteczka w systemie DNS**

Tu mamy kolejny RFC, tym razem **RFC 7873** z 2016 roku, który wprowadza **DNS Cookies**. To mniej znane zastosowanie mechanizmu ciasteczek, ale równie ważne.

Co to jest DNS? **Domain Name System** to system, który tłumaczy nazwy domen (np. google.com) na adresy IP (np. 142.250.185.78). Za każdym razem, gdy wpisujesz nazwę strony w przeglądarkę, Twoje urządzenie wysyła zapytanie DNS do serwera, aby uzyskać prawidłowy adres IP.

DNS Cookies to lekki mechanizm bezpieczeństwa, który:
- **Uwierzytelnia** zapytania DNS między klientem a serwerem
- **Chroni przed atakami** typu DNS amplification, cache poisoning, spoofing
- **Jest tolerancyjny** dla NAT, IPv6, anycast

Jak to działa? Serwer DNS wysyła do klienta specjalne "ciasteczko" (losowy ciąg znaków), które klient musi odesłać w kolejnych zapytaniach. Dzięki temu serwer wie, że zapytanie pochodzi od tego samego klienta i nie jest fałszywe.

Wykładowca pokazał zrzut z programu **Wireshark** (narzędzie do analizy ruchu sieciowego), gdzie widać, jak w pakietach DNS przesyłane są ciasteczka. Jest to dowód na to, że **śledzenie użytkowników odbywa się na wielu poziomach** – nie tylko w przeglądarce (HTTP cookies), ale także w samym protokole nazw domen.

### **Zdjęcie 07_e_paragon.jpg - E-paragon i jego implikacje**

Ten slajd przedstawia promocję projektu **e-paragon**, który był wspólnym projektem Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii. Ideą było umożliwienie wydawania paragonów fiskalnych w formie elektronicznej, bez konieczności drukowania.

**Korzyści oficjalne:**
- **Wygoda dla sprzedawcy i klienta** – brak konieczności drukowania i przechowywania papierowych paragonów
- **Ochrona środowiska** – mniej papieru, mniej odpadów
- **Bezpieczeństwo w pandemii** – ograniczenie kontaktu fizycznego
- **Mniejsze koszty** dla przedsiębiorców (papier, tusz, serwis kas fiskalnych)

**Ryzyka i implikacje, o których wspomniał wykładowca:**
- **Dane są bezcenne** – każdy paragon to informacja o zachowaniach konsumenckich: co kupujesz, kiedy, gdzie, z kim, jak często
- **Integracja z systemem podatkowym** – e-paragon w czasie rzeczywistym trafia do systemu KSeF (Krajowy System e-Faktur)
- **Profilowanie klientów** – banki, sklepy, Ministerstwo Finansów mogą analizować szczegółowe nawyki zakupowe
- **Sprzedaż danych hurtowa** – istnieje ryzyko, że dane mogą być sprzedawane dużym firmom technologicznym (Big Tech)

Jak podkreślił wykładowca, e-paragon nie jest tylko wygodą – to **nowe źródło danych** o obywatelach, które w połączeniu z innymi systemami (JPK, KSeF, bankowością) tworzy **kompletny obraz ekonomiczny każdego obywatela**.

### **Zdjęcie 08_lookalike_platform.jpg - Platforma Look-Alike na poziomie technicznym**

Ten slajd pokazuje bardziej szczegółową architekturę platformy Look-Alike. Widać tu interakcje między:
- **Reklamodawcą**
- **Agencją mediową**
- **DSP (Demand-Side Platform)**
- **DMP (Data Management Platform)**
- **Brokerem danych**
- **SSP (Supply-Side Platform)**

Proces jest bardziej złożony niż się wydaje:
1. Reklamodawca określa cele kampanii i budżet
2. Agencja mediowa współpracuje z DSP
3. DSP łączy się z DMP, aby uzyskać dane o użytkownikach
4. DMP współpracuje z brokerem danych, który ma dostęp do wielu źródeł danych
5. DSP wysyła zapytania do SSP
6. SSP zarządza przestrzenią reklamową na stronach wydawców

Kluczowe jest to, że **cały proces jest zautomatyzowany i trwa milisekundy**. Ludzie nie mają w nim żadnego udziału – decyzje podejmują algorytmy na podstawie złożonych modeli predykcyjnych.

### **Zdjęcie 09_rtb_platform.jpg - Szczegóły platformy RTB**

Slajd ten przedstawia jeszcze bardziej szczegółowy schemat licytacji RTB. Widać tu:
- Po lewej: **Reklamodawca** i **DSP**
- Po prawej: **Wydawca** strony i **SSP**
- W środku: **Giełda reklamowa (Ad Exchange)** i **DMP**

Co ciekawe, wykładowca wspomniał, że **ceny wahają się w granicach 0,005 USD za wyświetlenie**, ale przy milionach transakcji robią to ogromny biznes. Wspomniał również, że w 2025 roku systemy są tak zaawansowane, że potrafią **rozpoznać użytkownika po 200 milisekundach** i podjąć decyzję o tym, jaką reklamę mu wyświetlić.

### **Zdjęcie 10_cookie_sync.jpg - Synchronizacja ciasteczek - techniczny punkt widzenia**

Ten slajd pokazuje proces synchronizacji ciasteczek jeszcze raz, ale z większym naciskiem na techniczne aspekty. Widać, jak:
- **DSP** wysyła identyfikator użytkownika (ID-123) do **DMP**
- **DMP** odpowiada z własnym identyfikatorem
- Tworzona jest **mapowanie** między różnymi systemami

Wykładowca podkreślił, że ta synchronizacja jest **ciągła i automatyczna**. Co za tym idzie, jeśli nie czyścisz ciasteczek, to Twoje dane są stale aktualizowane i wzbogacane o nowe informacje z każdej wizyty na stronach z reklamami.

### **Zdjęcie 11_pixel_tracking.jpg - Śledzenie za pomocą piksela**

To jeden z najważniejszych slajdów pod względem technicznym. Pokazuje, jak działa **pixel tracking** – jedna z najbardziej podstępnych metod śledzenia użytkowników.

**Co to jest pixel tracking?**
To technika, w której na stronie internetowej umieszczany jest niewidoczny obrazek (zazwyczaj GIF o rozmiarze 1x1 piksel), który jest ładowany z serwera śledzącego. Kiedy przeglądarka ładuje ten obrazek, serwer śledzący otrzymuje:
- Twój adres IP
- Twoją lokalizację
- Informacje o przeglądarce
- Referrer (stronę, z której przyszedłeś)
- Ciasteczka, które ma już zapisane

Dlaczego to takie skuteczne?
- **Niewidoczne** – 1x1 piksel jest niewykrywalny gołym okiem
- **Szybkie** – obrazek waży tylko kilkadziesiąt bajtów
- **Uniwersalne** – działa na każdej stronie, która pozwala na osadzanie obrazków
- **Trudne do zablokowania** – adblockery często nie blokują trackerów z "zaufanych" domen

### **Zdjęcie 12_niebezpiecznik_pixel.jpg - Pixel tracking na przykładzie serwisu Niebezpiecznik**

Ten slajd jest bardzo istotny, bo pokazuje **konkretny przykład** z życia. Wykładowca przeanalizował stronę **Niebezpiecznik.pl** (serwis o cyberbezpieczeństwie) i znalazł tam **pixel tracking** od Google.

**Co to pokazuje?**
Nawet strony, które uczą nas o bezpieczeństwie, same stosują techniki śledzenia. Wykładowca zaznaczył, że Niebezpiecznik nie informował użytkowników o tej telemetrii w swoich ostrzeżeniach.

**Dane, które Google zbiera za pomocą tego piksela:**
- Adres IP użytkownika
- Identyfikator serwisu (tid=172323760174485)
- Typ urządzenia, rozdzielczość ekranu
- System operacyjny, wersja przeglądarki
- Dokładny czas wizyty

**Format techniczny:**
- GIF 89a (najstarszy format obrazków animowanych)
- Rozmiar: 1x1 piksel
- Waga: 44 bajty

Wykładowca podkreślił, że 44 bajty × 8 bitów = 352 bity, co daje ogromne możliwości zakodowania unikalnych identyfikatorów. Przy dwóch pikselach można by śledzić nie tylko, że ktoś odwiedził stronę, ale nawet **które części strony** najczęściej oglądał.

### **Zdjęcie 13_tracker_list.jpg - Lista trackerów na serwisach rządowych**

Ten slajd jest szokujący. Pokazuje **listę 93 firm**, które śledzą użytkowników na **serwisach rządowych i służby zdrowia** w różnych krajach europejskich (Francja, Wielka Brytania, Niemcy, Hiszpania, Irlandia).

**Najważniejsze kategorie serwisów, na których te trackery były znalezione:**
- **HIV/AIDS** – informacje o stanie zdrowia, objawach, leczeniu
- **Ciąża** – porady dla przyszłych matek, aborcja, prawa rodzicielskie
- **Choroby psychiczne** – depresja, samobójstwo, terapia
- **Alkoholizm** – wsparcie, leczenie, objawy
- **Rak** – nowotwory, leczenie, wsparcie

**Co to oznacza?**
Osoby odwiedzające te **bardzo wrażliwe serwisy** były profilowane przez firmy komercyjne. Informacje o tym, że ktoś szukał informacji o HIV, depresji czy aborcji, trafiały do brokerów danych i mogły być wykorzystane do targetowania reklam, sprzedane ubezpieczycielom, pracodawcom lub innym podmiotom.

Wykładowca zaznaczył, że w Polsce sytuacja jest podobna, choć nie było nas w raporcie. Serwisy gov.pl również zawierają trackery (np. Google Analytics, Facebook Pixel), co oznacza, że **państwo finansuje śledzenie obywateli**, a następnie te dane mogą być wykorzystywane komercyjnie.

To idealny temat na **pracę dyplomową** – badanie trackerów na polskich serwisach publicznych i pokazanie, jak nasze pieniądze podatników finansują infrastrukturę, która nas śledzi.

### **Zdjęcie 14_government_trackers.jpg - Trackery na serwisach rządowych - szczegóły**

Slajd ten pokazuje konkretne przykłady serwisów rządowych i tematyk medycznych, na których znajdowały się trackery. Widać tabelę z krajami (Francja, Niemcy, Wielka Brytania, Hiszpania, Irlandia) i kategoriami tematyczne (HIV, Ciąża, Choroby psychiczne, Alkoholizm, Rak).

Wykładowca podkreślił **paradoks**: "My finansujemy te serwisy, a potem dane są sprzedawane firmom, które na nas zarabiają. Dlaczego nie finansują one budżetu państwa?".

To nawiązanie do walki UE z Big Tech – firmy takie jak Google, Facebook, Amazon zarabiają miliardy na danych obywateli UE, ale płacą minimalne podatki w Europie.

### **Zdjęcie 15_social_engineering_letter.jpg - Przykład ataku socjotechnicznego (pismo)**

Slajd przedstawia **papierowe pismo** wysłane do potencjalnych ofiar. To klasyczny przykład **inżynierii społecznej** (social engineering) w wersji offline.

**Elementy ataku:**
- **Nagłówek**: "PRZEDSĄDOWE WEZWANIE DO ZAPŁATY LUB DO ZŁOŻENIA WYJAŚNIEŃ W SPRAWIE POPEŁNIENIA PRZESTĘPSTWA"
- **Treść**: Oskarżenie o nielegalne rozpowszechnianie utworów audiowizualnych przez BitTorrent
- **Kwota**: 750 PLN tytułem zadośćuczynienia
- **Groźba**: Kara pozbawienia wolności do 2 lat
- **Termin**: 7 dni na odpowiedź

**Mechanizm psychologiczny:**
- **Presja czasu** - tylko 7 dni
- **Autorytet** - "Kancelaria Prawa Własności Intelektualnej", sygnatura sprawy, odwołanie do policji
- **Strach** - groźba kary więzienia
- **Łatwe rozwiązanie** - wystarczy zapłacić 750 PLN i problem zniknie

Wykładowca zaznaczył, że to **nie jest prawdziwa sprawa sądowa**. To działanie **trollingu patentowego** lub **copyright trollingu** – firma wysyła masowo takie pisma, licząc na to, że część osób się przestraszy i zapłaci. Nawet jeśli nikt nie popełnił przestępstwa, koszt walki w sądzie jest wyższy niż 750 PLN, więc wiele osób płaci.

To przykład **ataku socjotechnicznego**: wykorzystanie ludzkich emocji (strach, presja) do osiągnięcia celu finansowego.

### **Zdjęcie 16_bittorrent_letter.jpg - Szczegóły pisma o BitTorrent**

Slajd pokazuje **drugą stronę** pisma, z szczegółami technicznymi. Jest to bardzo ważne, bo pokazuje, jak **autorzy pisma udowodniają swoje racje**:

- **Hash aplikacji**: 30c224e4a3ed87c0963b9d09b5b4458e (unikalny identyfikator pliku w sieci BitTorrent)
- **Dokumentacja policji**: "W wyniku zakończonego w fazie in rem dochodzenia przeprowadzonego przez Komendę Miejską Policji w Olsztynie sygn. akt I Ds. 1180/14 ustalono..."
- **Abonent łącza internetowego**: Wyjaśnienie, jak ustalono tożsamość osoby

Wykładowca sprawdził i **potwierdził**, że taka sprawa faktycznie istniała w olsztyńskiej policji. To pokazuje, że:
1. Firmy **rzeczywiście współpracują z policją** (przesyłają dane)
2. Policja **jest wykorzystywana jako narzędzie** do zbierania danych osób, które później otrzymają pisma
3. Technologia **nie jest zła sama w sobie** (BitTorrent ma legalne zastosowania), ale może być wykorzystana do ataków prawnych

Wykładowca podkreślił **podatność proceduralną**: "Prawo nie zmienia się tak szybko i w tym systemie prawnym policja musiała podjąć działania". Nawet jeśli policja wie, że to trolling, musi działać zgodnie z literą prawa.

### **Zdjęcie 17_social_engineering_rules.jpg - Reguły socjotechniczne**

To kluczowy slajd dla zrozumienia, jak działają **ataki socjotechniczne**. Wykładowca przedstawił **sześć fundamentalnych reguł**, które wykorzystywane są w marketingu, sprzedaży, polityce i przestępczości:

1. **Reguła wzajemności** - jeśli ktoś nam coś da (pomoc, prezent, upust), czujemy natychmiastową potrzebę odwdzięczenia się. Dlatego supermarkety oferują darmowe próbki – wykorzystują biologię (dopamina) i psychologię. Wykładowca żartował: "Jeśli wyciągniesz rękę po darmową próbkę, przepadłeś".

2. **Reguła konsekwencji** - jeśli zobowiążemy się do czegoś (np. podpiszemy petycję, publicznie powiemy, że coś zrobimy), będziemy dążyć do realizacji tego celu, nawet jeśli okoliczności się zmienią.

3. **Reguła dowodu społecznego** - łatwiej nam podjąć decyzję, jeśli widzimy, że "inni też tak robią". Stąd popularność sondaży, opinii "4 na 5 lekarzy poleca", czy liczników "już 10 000 osób kupiło".

4. **Reguła sympatii** - jeśli kogoś lubimy, łatwiej przychylimy się do jego prośby. Dlatego reklamy używają przystojnych aktorów i sympatycznych osób.

5. **Reguła autorytetu** - trudno sprzeciwić się osobom, które wydają się mądrzejsze, bardziej doświadczone lub mają wyższą pozycję. Dlatego reklamy używają "gadających głów" w białych kitlach. Wykładowca zalecił: **zadawaj pytania** – to przełamuje autorytet.

6. **Reguła niedostępności** - im coś jest trudniej dostępne, tym wydaje się bardziej wartościowe. "Tylko 2 sztuki w magazynie!", "Oferta ważna tylko dziś!".

### **Zdjęcie 18_communication.jpg - Komunikacja werbalna i niewerbalna**

Slajd ten przedstawia podział komunikacji na **werbalną** (słowa) i **niewerbalną** (mowa ciała, mimika, gesty).

**Komunikacja werbalna**: to, co mówimy i piszemy. Stanowi tylko **7%** przekazywanych informacji.

**Komunikacja niewerbalna**: 
- **Mimika twarzy** (55% komunikatu)
- **Gestykulacja** (kinezyka)
- **Kontakt wzrokowy**
- **Odległość** (proksemika)
- **Ton głosu** (38% komunikatu - niewerbalne aspekty mowy)

W kontekście cyberbezpieczeństwa: **systemy AI już potrafią analizować komunikację niewerbalną**. Kamerki w laptopach i telefonach mogą śledzić:
- Czy użytkownik jest skupiony czy rozkojarzony
- Jego reakcje emocjonalne na treści
- Obciążenie poznawcze i stres

Wykładowca podał przykład: jego kolega testował AI w samochodzie. Gdy zaczął wyzywać AI (testować odporność na stres), AI po jakimś czasie **samodzielnie zadzwoniło na numer pomocy psychologicznej w USA**, uznając, że użytkownik zachowuje się agresywnie i może potrzebować wsparcia.

To pokazuje, że **czynnik ludzki jest podatnością**, ale też że systemy potrafią wykorzystać naszą komunikację niewerbalną przeciwko nam.

### **Zdjęcie 19_threats.jpg - Zagrożenia i kategorie incydentów**

Slajd przedstawia **kategoryzację zagrożeń** w cyberbezpieczeństwie. Jest to klasyfikacja oparta na normach ISO 27001 i innych standardach.

**Kategorie:**
1. **Przestępstwa komputerowe** (1.0) - włamania, kradzieże, oszustwa
2. **Błędy oprogramowania** (2.0) - luki, błędy konfiguracji, awarie
3. **Działania nieumyślne** - pomyłki użytkowników
4. **Sabotaż** - celowe zniszczenie
5. **Terroryzm cybernetyczny** - ataki o charakterze terrorystycznym

Wykładowca podkreślił, że **podatność nie jest domeną tylko technologii**. Może wystąpić:
- W **technologii** (błąd w kodzie)
- W **procedurach** (błędne procesy, jak w przypadku BZ WBK)
- W **czynniku ludzkim** (błędy, socjotechnika)

### **Zdjęcie 20_vulnerabilities.jpg - Podatności systemowe i czynnik ludzki**

Ten slajd pokazuje schemat **obiegu informacji w systemie** i wskazuje potencjalne punkty podatności:

- **Emisja ujawniająca** - niechciane wycieki informacji
- **Podstuch** - przechwytywanie komunikacji
- **Nieuprawniony dostep** - włamanie do systemu
- **Kradzież/kopiowanie** - zabranie danych
- **Modyfikacja** - zmiana danych
- **Usunięcie** - kasowanie danych
- **Odmowa dostępu (DoS/DDoS)** - blokada systemu

Wykładowca podał przykład **personelu sprzątającego**: haker może się zatrudnić jako sprzątacz, zrobić rekonesans, zobaczyć jakie urządzenia są w firmie, jak są skonfigurowane, a potem wykorzystać te informacje do ataku.

To pokazuje, że **bezpieczeństwo musi być holistyczne** – nie wystarczy zabezpieczyć same serwery, trzeba też zabezpieczyć fizyczny dostęp, procedury i ludzi.

### **Zdjęcie 21_risk_management.jpg - Zarządzanie ryzykiem**

Slajd pokazuje schemat zależności w zarządzaniu ryzykiem, oparty na normie **PN-13335** (polski odpowiednik ISO 13335).

**Kluczowe elementy:**
- **Informacja** (aktyw) posiada **wartość**
- **Podatność** wykorzystuje zagrożenie
- **Zagrożenie** grozi informacji
- **Działanie** (zabezpieczenie) redukuje ryzyko
- **Ryzyko** wymusza wymagania w zakresie zabezpieczeń

Wykładowca podkreślił, że **wartość informacji na rynku często przewyższa wartość dla firmy**. Jeśli zespół ds. bezpieczeństwa skupia się tylko na ochronie własnych danych, może przegapić, że te same dane dla przestępców są 10x cenniejsze. Stąd ataki są coraz bardziej zdeterminowane.

### **Zdjęcie 22_security_services.jpg - Usługi bezpieczeństwa**

Slajd prezentuje **usługi bezpieczeństwa** według modelu ISO/OSI:

- **Uwierzytelnianie** (kto jest)
- **Kontrola dostępu** (co może robić)
- **Poufność** (szyfrowanie)
- **Integralność** (zabezpieczenie przed zmianami)
- **Niezaprzeczalność** (dowody, że coś się stało)

Wykładowca zaznaczył, że **najłatwiej jest implementować zabezpieczenia na warstwie aplikacji** (warstwa 7 modelu OSI), ale **bezpieczniej jest zabezpieczać na wielu warstwach** (od fizycznej do aplikacji). Jeśli zabezpieczysz tylko aplikację, a zapomnisz o sieci, jedna podatność w protokole może zniszczyć całe bezpieczeństwo.

### **Zdjęcie 23_knf_infection.jpg - Infekcja serwerów KNF**

Ostatni slajd to prawdziwa historia z 2012 roku, gdy serwery **Komisji Nadzoru Finansowego (KNF)** zostały zhakowane.

**Jak to się stało?**
- Na stronie KNF był dostępny plik JavaScript: `accordian-src.js`
- Plik został **zainfekowany** złośliwym kodem, który dodawał iframe z adresu `https://sap.misapor.ch/vishop/view.jsp`
- Kod był osadzony **statycznie w domenie KNF**, więc każdy pracownik banku pobierający wytyczne nadzorcze, otrzymywał złośliwy kod
- Pracownik banku widział w Wiresharku, że plik jest pobierany **przez serwery w Chinach** (IP: 125.214.195.17, 196.29.166.218)

**Hash'e plików infekcyjnych:**
- MD5, SHA1, SHA256 – unikalne "odciski palców" złośliwego oprogramowania

**Konsekwencje:**
- Pracownicy banków, którzy ściągali oficjalne dokumenty z KNF, **infekowali swoje komputery**
- Atak był **celowany** – hakerzy wiedzieli, że do KNF zaglądają tylko pracownicy sektora finansowego
- To przykład tzw. **watering hole attack** (atak u wodopoju) – zainfekowanie strony, którą odwiedza grupa docelowa

Wykładowca podkreślił, że **czynnik ludzki wystąpił na wielu poziomach**:
- Programiści KNF nie zabezpieczyli serwera przed nieautoryzowanym wprowadzaniem zmian
- Pracownicy banków nie weryfikowali pobieranych plików
- Brakowało procedur bezpieczeństwa

---

## **Rozbudowane wyjaśnienia dodatkowych pojęć i kontekstów**

### **Czym dokładnie jest Big Data?**

Big Data to termin określający zbiory danych, które są tak duże i złożone, że tradycyjne metody przetwarzania stają się niewystarczające. Ale to nie tylko wielkość – chodzi o **5V**:

1. **Volume** (objętość) – ogromne ilości danych (petabajty, egzabajty)
2. **Velocity** (prędkość) – dane generowane w czasie rzeczywistym (streaming)
3. **Variety** (różnorodność) – różne formaty (tekst, obrazki, dźwięk, wideo, logi)
4. **Veracity** (wiarygodność) – jakość i wiarygodność danych
5. **Value** (wartość) – potencjał biznesowy i użyteczność

W kontekście wykładu, Big Data to narzędzie do:
- **Optymalizacji serwisów** (szybkość, responsywność)
- **Przewidywania zachowań** (co kupi klient, jakie błędy wystąpią w oprogramowaniu)
- **Targetowania reklam** (look-alike profiling)
- **Kontroli społecznej** (profilowanie przez państwo)

### **Zmiany w ordynacji podatkowej - JPK i KSeF**

**Jednolity Plik Kontrolny (JPK)** to system wymuszony przez Ministerstwo Finansów, aby firmy elektronicznie przesyłały dane z:
- Ksiąg rachunkowych
- Wyciągów bankowych
- Magazynów
- Ewidencji VAT
- Faktur

**Problemy pierwotnego JPK:**
- Wysyłany **raz na miesiąc** – nie było weryfikacji w czasie rzeczywistym
- Dane były **historyczne**, nie bieżące
- Możliwość "poprawek" przed wysyłką

Dlatego powstał **KSeF (Krajowy System e-Faktur)** od 1 stycznia 2025 (wcześniej planowano, ale wykładowca mówił o 2020):
- Faktury wysyłane **w czasie rzeczywistym** do Ministerstwa Finansów
- **Natychmiastowa weryfikacja** transakcji
- **Zestawianie powiązań** między firmami (kto komu sprzedał, kto od kogo kupił)

**Implikacje:**
- **Uszczelnienie systemu podatkowego** – trudniej o oszustwa VAT
- **Pełna transparentność** – państwo wie o każdej transakcji gospodarczej w czasie rzeczywistym
- **Potencjał nadużyć** – dostęp do gigantycznej bazy danych o preferencjach obywateli

### **E-paragon - prawdziwe znaczenie**

Wykładowca był **bardzo krytyczny** wobec e-paragonu. Według niego, to nie jest tylko ekologia i wygoda:

**Prawdziwe cele:**
- **Gromadzenie danych konsumenckich** na poziomie mikro (każdy zakup)
- **Integracja z KSeF** – pełna kontrola nad obrotem towarowym
- **Baza preferencji** – co, gdzie, kiedy, jak często kupujesz
- **Wartość komercyjna** – te dane są bezcenne dla banków, marketów, firm ubezpieczeniowych

**Przykład konkretny:**
Klient A i B kupują tę samą czekoladę. Klient A płaci 6 zł, klient B płaci 10 zł. Różnica może wynikać z:
- **Profilu klienta** (A to "lojalny klient" z aplikacją lojalnościową)
- **Lokalizacji** (inne ceny w innym mieście)
- **Czasu zakupu** (promocja w określonym przedziale czasowym)

Wykładowca ostrzegał, że w przyszłości Ministerstwo Finansów może uznać, że ta różnica 4 zł to **ukryta forma płatności za dane** – czyli pracownik wykonuje "pracę" (sprzedaż danych) i powinien odprowadzić podatek. To brzmi jak science fiction, ale w świecie, gdzie dane są towarem, nie jest niemożliwe.

### **Aukcje reklamowe RTB - jak to działa w praktyce?**

Wyobraź sobie, że wchodzisz na stronę Onet.pl. W tym samym momencie (200 ms) dzieje się:

1. Onet wysyła do giełdy reklamowej: "Mam użytkownika X, lat 25, z Warszawy, ostatnio szukał laptopów"
2. Giełda wysyła to do DSP: Allegro, Media Expert, Komputronik, Amazon
3. Allegro oferuje 0,008 USD (bo ma historię, że ten użytkownik kupuje u nich)
4. Media Expert oferuje 0,007 USD
5. Komputronik oferuje 0,009 USD
6. Amazon oferuje 0,006 USD

**Wygrywa Komputronik** – jego reklama laptopa pojawia się na stronie Onetu.

**Teraz następuje synchronizacja:**
- Komputronik ustawia ciasteczko: "Użytkownik X zainteresowany laptopami"
- DMP łączy to z innymi danymi: "Aha, ten sam użytkownik szukał też wakacji w Grecji"
- Następnym razem, gdy wejdziesz na stronę o podróżach, zobaczysz reklamę laptopa "idealnego do pracy zdalnej z plaży"

W ciągu dnia zbierze się o Tobie **setki takich sygnałów** i powstaje **super-szczegółowy profil**.

### **Ciasteczka i prywatność - jak się bronić?**

Wykładowca podał praktyczne rady:

1. **Czyść ciasteczka regularnie** – przynajmniej raz w tygodniu
2. **Używaj trybu incognito** – ale pamiętaj, że to nie chroni przed trackerami
3. **Zainstaluj adblocker** (np. uBlock Origin)
4. **Używaj przeglądarki z ochroną prywatności** (np. Brave, Firefox z ustawieniami)
5. **VPN** – maskuje IP, ale nie chroni przed wszystkimi trackerami
6. **DNS-over-HTTPS** – chroni przed DNS tracking

**Uwaga**: Niektóre strony **wymuszają wyłączenie adblockerów**. Wykładowca podał przykład serwisów streamingowych (Netflix, HBO GO), które perfekcyjnie wykrywają adblockery i nie uruchomią filmu, jeśli są włączone.

### **Pixel tracking - jak to wykryć?**

Wykładowca pokazał, jak samemu sprawdzić, czy strona używa pixel tracking:

1. Otwórz narzędzia deweloperskie w przeglądarce (F12)
2. Przejdź do zakładki "Network"
3. Odśwież stronę
4. Posortuj po typie "Img"
5. Szukaj obrazków o rozmiarze 1x1 lub bardzo małych (np. 44 bajty)
6. Sprawdź domenę – jeśli to google-analytics.com, facebook.com, czy inna domena trackera, to właśnie to jest pixel tracking

Na slajdzie z Niebezpiecznikiem widać zapytanie do `stats.g.doubleclick.net` – czyli tracker Google.

### **Przykład z życia: BZ WBK i zmiana ustawień**

Wykładowca opisał **realny przypadek z 2016 roku**:

**Co się stało?**
- Klienci BZ WBK zauważyli, że ich ustawienie "Autoryzacja SMS-em przy płatnościach Przelew24" zmieniło się z "TAK" na "NIE"
- Bank odpowiedział, że zmiana nastąpiła we wrześniu 2015 i "była komunikowana"
- Klienci byli pewni, że mieli ustawione "TAK"

**Prawdziwa przyczyna:**
- **Błąd programisty** – po aktualizacji systemu zabrakło pola w rekordzie konfiguracyjnym
- Programista **wymyślił "szybkie rozwiązanie"**: ustawił wszystkim "NIE" zamiast "TAK"
- **Brak procedur bezpieczeństwa** – nikt nie sprawdził, jakie to ma konsekwencje

**Wykładowca podkreślił**: "W bezpieczeństwie wymaga się staranności i wyobraźni. Jeśli ich nie ma, powstają ciekawe podatności". Ten programista nie miał przeszkolenia w bezpieczeństwie. Gdyby miał, wiedziałby, że w przypadku wątpliwości należy ustawić **maksymalne zabezpieczenia** (czyli "TAK, wymagaj autoryzacji"), a nie minimalne.

### **Przykład z mBankiem - tracker w części zalogowanej**

Wykładowca opisał kolejny przypadek:
- mBank wdrożył nowy interfejs
- W części zalogowanej (gdzie klient widzi swoje konto) pojawił się **tracker firmy Gemius** (`get.2u.pl`)
- Tracker był w kodzie HTML, więc wysyłał dane o zachowaniu klienta na zewnętrzny serwer

**Dlaczego to jest skandaliczne?**
- Po stronie zalogowanej **nie powinno być żadnych elementów zewnętrznych**
- Bank **udostępnił dane behawioralne** firmie trzeciej
- Potencjalnie możliwe było **połączenie danych bankowych z innymi profilami** (jeśli ta sama osoba miała ciasteczka Gemius z innych stron)

**Odpowiedź mBanku** (kompromitująca):
- "Informacje wysyłane były w formie anonimowej"
- "Nie istnieje zagrożenie dla bezpieczeństwa środków"
- "Dane wykorzystywane były do mierzenia ruchu na stronie banku"

**Wykładowca skomentował**: "To nieprawda. Jeśli tracker ma adres IP i ciasteczka z innych stron, to może zidentyfikować użytkownika. To jest wyciek".

### **Atak na KNF - case study**

Szczegółowy opis ataku na KNF pokazuje **złożoność współczesnych ataków**:

**Łańcuch zdarzeń:**
1. Hakerzy zidentyfikowali, że KNF udostępnia pliki JavaScript dla banków
2. Uzyskali dostęp do serwera KNF (prawdopodobnie przez podatność w CMS)
3. Wstrzykneli złośliwy kod do pliku `accordian-src.js`
4. Kod dodawał niewidoczny iframe, który ładował złośliwą stronę z Chin
5. Pracownicy banków, wykonując procedury, ściągali ten plik i infekowali swoje komputery

**Co to pokazało?**
- Nawet **instytucje nadzorcze** nie są bezpieczne
- **Zaufanie jest wykorzystywane** – banki ufają KNF, więc nie weryfikują plików
- **Atak był celowany** – tylko pracownicy sektora finansowego ściągali te pliki

Wykładowca podał **hash'e plików** (MD5, SHA1, SHA256) – to pozwalała na identyfikację złośliwego oprogramowania w systemach.

### **Co to jest incydent Santander?**

Wykładowca wspomniał o incydencie w banku Santander, ale nie rozwinął go szczegółowo. Kontekst wskazuje na **atak w maju**, który mógł być powiązany z **przejęciem akcji Santandera przez Erste Group**.

**Teoria spiskowa czy realna?**
- 7 miliardów euro wolumenu akcji
- 1% zmiany kursu = 70 milionów euro zysku/straty
- Atak na klientów Santandera (wyłudzenia kilku milionów złotych) mógł **wpłynąć na reputację i kurs akcji**
- Komisja Europejska wydała pozytywną opinię o przejęciu tuż przed incydentem

Czy to był przypadek? Wykładowca sugerował, że **wektor ataku może być szerszy niż tylko kradzież pieniędzy klientów**. Może chodzić o **manipulację rynkiem finansowym**.

### **Model ISO/OSI a bezpieczeństwo - podsumowanie**

Model ISO/OSI to **7-warstwowy model komunikacji sieciowej**:

1. **Fizyczna** (kable, sygnały)
2. **Łącza danych** (MAC adresy, przełączniki)
3. **Sieciowa** (IP, routing)
4. **Transportowa** (TCP/UDP, porty)
5. **Sesji** (nawiązywanie połączeń)
6. **Prezentacji** (szyfrowanie, kompresja)
7. **Aplikacji** (HTTP, SMTP, protokoły aplikacji)

**Wykładowca podkreślił**: "Zapominamy, że mamy do dyspozycji 7 warstw". Najczęściej zabezpiecza się tylko warstwę 7 (aplikację), ale podatność na warstwie 3 (sieciowej) lub 2 (łącza danych) może zniszczyć całe bezpieczeństwo.

Przykład: Możesz mieć super silne hasło (warstwa 7), ale jeśli ktoś podsłucha ruch na warstwie 2 (przez ARP spoofing) i przechwyci token sesji, to włamie się bez hasła.

### **Szczególnie niebezpieczni pracownicy - typologia**

Wykładowca przedstawił **typologię potencjalnie niebezpiecznych pracowników**:

1. **Aktualizator** - kolekcjonuje wszystkie wersje oprogramowania, może mieć kopie poufnych danych
2. **Anarchista** - "świadomy nielegalności", robi rzeczy w sposób, który utrudnia wykrycie
3. **Kompresor** - archiwizuje wszystko, ma kopie wszystkich plików, łatwo je wynieść
4. **Maniakalny kopiujący** - "kopiuje wszystko, co wpadnie w jego ręce, bez względu na jakość"
5. **No-life** - amator gier, ma wiele pobranych programów, potencjalne źródło infekcji
6. **Operator szalonej matrycy** - powiela pliki na masową skalę, może wprowadzać złośliwe oprogramowanie
7. **Pedant** - precyzyjnie kataloguje wszystkie zasoby, w tym pirackie kopie z dokładnymi opisami
8. **Wesołek** - miłośnik filmów komediowych, memów, może wprowadzać niebezpieczne treści

**Wniosek**: **Każdy pracownik ma potencjalne podatności**. Nie chodzi o to, że są złymi ludźmi, ale że ich **naturalne skłonności i zachowania** mogą stwarzać ryzyko dla bezpieczeństwa firmy.

### **Pokemon Go jako narzędzie wywiadowcze**

Wykładowca podał **genialny (i przerażający) przykład**: Pokemon Go jako narzędzie do **taniego werbowania agentów wywiadowczych**.

**Scenariusz:**
- **Agencja wywiadu** tworzy grę, gdzie użytkownicy dostają punkty za fotografowanie Pokemonów w różnych lokalizacjach
- **Użytkownicy (gracze)** sami wchodzą do budynków, zakładów, obiektów wojskowych, aby "złapać pokemona"
- **Zdjęcia** wraz z metadanymi (GPS, czas, orientacja) są wysyłane na serwer
- Agencja **za darmo** otrzymuje aktualne zdjęcia miejsc, które normalnie wymagałyby milionów dolarów i ryzykowania życia agentów

**Koszt**: tylko prąd na serwerach i utrzymanie aplikacji. **Zysk**: mapy, fotografie, dane GPS miejsc, do których nikt by nie wszedł z aparatem.

To pokazuje, jak **czynnik ludzki może być wykorzystany w sposób, o którym nawet nie zdaje sobie sprawy**.

### **Jak się bronić przed socjotechniką?**

Na podstawie reguł socjotechnicznych, wykładowca podał **praktyczne wskazówki**:

1. **Wzajemność**: Jeśli ktoś daje Ci coś za darmo, zapytaj: "Czego ode mnie chcą?" Nie bierz próbek w supermarketach, jeśli nie zamierzasz kupić produktu.
2. **Konsekwencja**: Jeśli coś podpisujesz, przeczytaj dokładnie. Jeśli mówisz "tak", pomyśl, co to oznacza w długim terminie.
3. **Dowód społeczny**: Jeśli wszyscy coś robią, nie znaczy to, że jest bezpieczne. Pomyśl samodzielnie.
4. **Sympatia**: Jeśli ktoś jest zbyt miły, zbyt sympatyczny – zwłaszcza w sytuacjach biznesowych – to może to być technika manipulacji.
5. **Autorytet**: Zadawaj pytania. "Dlaczego?", "Skąd pan/pani o tym wie?", "Czy mogę to zweryfikować?". Prawdziwy autorytet nie boi się pytań.
6. **Niedostępność**: Jeśli coś jest "limitowane", "ostatnie", "tylko dla Ciebie" – to tylko technika sprzedażowa. Oddychnij i pomyśl.

### **Co robić, gdy skradną smartfon z pełną tożsamością cyfrową?**

Na koniec wykładu była **dyskusja praktyczna**:

**Scenariusz**: Masz na telefonie aplikacje bankowe, e-dowód, portfele kryptowalut, hasła. Telefon zostaje skradziony.

**Co zrobić?**
1. **Natychmiast zdalnie zablokować** – Find My iPhone (iOS) lub Find My Device (Android)
2. **Zmień hasła** do wszystkich kont z innego urządzenia
3. **Skontaktuj się z bankami** – zablokuj aplikacje mobilne
4. **Zgłoś na policję** – numer IMEI, zgłoszenie kradzieży

**Wykładowca podkreślił**: "Dwa urządzenia zgubić to jest ciężko". Jego rada to **dwuskładnikowa autoryzacja (2FA) na dwóch fizycznie różnych urządzeniach**. Na przykład:
- Główne urządzenie: smartfon
- Drugie urządzenie: smartwatch z eSIM lub token fizyczny

Jeśli złodziej złapie tylko telefon, nie ma drugiego czynnika. Jeśli złapie oba, to prawdopodobnie sytuacja jest taka, że i tak jesteś w poważnych tarapatach.

### **Wartość informacji vs koszt ataku**

Fundamentalna zasada bezpieczeństwa, którą wykładowca powtórzył kilka razy:

**Ryzyko = Prawdopodobieństwo × Skutki**

Jeśli **wartość danych** (np. baza 10 milionów klientów banku) jest wysoka, a **koszt przeprowadzenia ataku** (np. 500 000 USD dla hakerskiego grupy) jest niższy niż potencjalny zysk (sprzedaż danych za 2 miliony USD), to **atak jest nieunikniony**.

Dlatego **nie chodzi o to, by być nie do złamania, ale by być droższym celem niż konkurencja**. To smutna prawda, ale realistyczna.

### **Podsumowanie wykładu: główne tezy**

1. **Big Data to nie tylko technologia, to władza** – kto ma dane, ma władzę nad decyzjami obywateli, klientów, pracowników.

2. **E-papierowe rekwizyty (paragony, faktury) stają się cyfrowymi nośnikami danych** – każdy dokument to źródło informacji o Tobie.

3. **Jesteś towarem** - Twoje dane są sprzedawane w milisekundowych aukcjach, o których nie wiesz.

4. **Branża reklamowa to ekosystem brokerów danych** – DSP, SSP, DMP, Ad Exchanges – wszystkie wymieniają się informacjami o Tobie.

5. **Trackery są wszędzie** – nawet na serwisach rządowych, o zdrowiu, w miejscach, gdzie powinna być maksymalna prywatność.

6. **Socjotechnika jest bronią masowego rażenia** – wykorzystuje fundamentalne cechy ludzkiej psychologii.

7. **Prawo zawsze jest w tyle za technologią** – trolling patentowy, copyright trolling wykorzystuje system prawny do zastraszania.

8. **Czynnik ludzki jest najsłabszym ogniwem** – nie tylko błędy, ale też naturalne skłonności psychologiczne.

9. **Bezpieczeństwo musi być warstwowe** – 7 warstw modelu OSI, każda zabezpieczona.

10. **Nie można być 100% bezpiecznym** – ale można być wystarczająco drogim celem, żeby atakujący poszli gdzie indziej.

### **Zalecenia dla przyszłych specjalistów IT**

Wykładowca zakończył apelem do studentów, jako przyszłej kadry technicznej:

1. **Trzymajcie rękę na pulsie** – technologia ewoluuje w tempie eksponecjalnym, trzeba się uczyć całe życie.
2. **Myślcie krytycznie** – nie wierzcie, że coś jest bezpieczne tylko dlatego, że tak mówi producent.
3. **Testujcie podatności** – sami szukajcie słabych punktów, zanim to zrobi ktoś inny.
4. **Projektujcie z myślą o człowieku** – nie można ignorować czynnika ludzkiego, trzeba projektować systemy "foolproof".
5. **Bądźcie etyczni** – macie władzę (jako programiści, administratorzy), używajcie jej odpowiedzialnie.
6. **Uczcie się psychologii** – żeby rozumieć socjotechnikę i projektować systemy odporne na nią.
7. **Dokumentujcie wszystko** – audit trail, logi, procedury – to podstawa wykrywania incydentów.

---

## **Konkluzja: żyjemy w epoce totalnej inwigilacji i manipulacji**

Wykład był **ostrzeganiem przed naiwnością cyfrową**. Nie chodzi o to, by przestać używać internetu, ale by **świadomie korzystać z technologii**.

**Kluczowe przesłanie**: **Człowiek nie jest w stanie przetworzyć tylu informacji, co algorytm**. Algorytmy wiedzą o nas więcej niż my sami. Potrafią przewidzieć nasze zachowania, manipulować nimi, a nawet wykorzystać nasze naturalne skłonności psychologiczne przeciwko nam.

Jedyną obroną jest **edukacja, świadomość i ciągłe zadawanie pytań**: "Po co?", "Dlaczego?", "Kto na tym zyskuje?", "Jakie są konsekwencje?".

Big Data to nie tylko technologia. To **nowy porządek świata**, w którym dane są walutą, a prywatność staje się towarem luksusowym.