# GLM-4.6 - Run 1

Token count: 7440
Word count: 2693
Character count: 21090

---



Na podstawie dostarczonej transkrypcji wykładu oraz materiałów wizualnych, poniżej znajduje się szczegółowa notatka, która ma na celu przedstawienie omawianych zagadnień w sposób kompleksowy i zrozumiały dla osoby, która nie posiada wcześniejszej wiedzy na dany temat. Notatka jest rozbudowana, aby zapewnić pełne zrozumienie kontekstu i mechanizmów opisywanych przez prelegenta.

---

### **Wielkie Dane (Big Data) i Ich Zastosowanie: Od Optymalizacji po Ryzyko**

Wykład rozpoczyna się od omówienia fundamentalnej roli, jaką odgrywają duże ilości danych (Big Data) w nowoczesnym świecie. Dane te nie są tylko zbiorem informacji, ale surowym materiałem, który można przetwarzać, aby uzyskać cenne wnioski i podejmować lepsze decyzje. Kluczowe zastosowania Big Data obejmują:

1.  **Optymalizacja serwisów:** Analiza danych pozwala na poprawę szybkości i responsywności serwisów internetowych. Firmy analizują, jak szybko użytkownicy uzyskują informacje, co pozwala na identyfikację i eliminację wąskich gardeł w działaniu systemów.
2.  **Sprzężenie zwrotne z użytkownikami:** Dane pochodzące z mediów społecznościowych, wyszukiwarek i innych interaktywnych platform stanowią cenne źródło informacji zwrotnej. Pozwalają one na:
    *   **Optymalizację produktów:** Nawet przed ich fizycznym stworzeniem. Firmy mogą przetestować reklamę produktu, który dopiero ma powstać, i na podstawie zebranego feedbacku (np. zainteresowania, komentarzy) określić skalę produkcji, docelowy rynek czy optymalną cenę.
    *   **Nadzór nad cyklem życia produktu:** W szczególności w przypadku oprogramowania. Ponieważ pełne przetestowanie oprogramowania jest niemożliwe (zawsze mogą istnieć ukryte błędy lub podatności), dane zwrotne od użytkowników (np. zgłaszane błędy, problemy z zawieszeniem się urządzenia) pozwalają na szybką reakcję, zwłaszcza na krytyczne usterki, które mogą wpłynąć na doświadczenie klienta.
3.  **Wyszukiwanie za pomocą obrazów:** Nowoczesne wyszukiwarki, takie jak Yandex czy Google, oferują możliwość wyszukiwania zdjęć na podstawie samego obrazu. Technologie te analizują obiekty na zdjęciu i znajdują podobne obrazy w sieci, co jest przykładem zaawansowanej analizy danych wizualnych. Prelegent wspomina o algorytmie opracowanym przez DARPA, który umożliwia takie wyszukiwanie.

**[Wstawienie Obrazu 1: "BIG DATA - przetwarzanie danych" - Support Network or Outward Hub and Spoke Twitter Community Structure]**
*   *Ten slajd ilustruje, jak można analizować struktury społeczne w serwisach takich jak Twitter. Pokazuje sieć powiązań między użytkownikami, gdzie istnieje centralne konto (hub) i wiele kont połączonych z nim (spokes), które nie komunikują się ze sobą bezpośrednio. To przykład analizy danych z mediów społecznościowych w celu zrozumienia dynamiki interakcji.*

**[Wstawienie Obrazu 2: "BIG DATA - przetwarzanie danych" - Broadcast Network Twitter Community Structure]**
*   *Ten slajd przedstawia inny model społeczności na Twitterze – sieć nadawczą. Tutaj centralny nadawca (hub) jest otoczony przez wielu użytkowników (spokes), którzy go cytują lub retweetują, ale rzadko komunikują się ze sobą. Analiza takich struktur pozwala zrozumieć, jak informacje rozprzestrzeniają się w sieci.*

**[Wstawienie Obrazu 3: "BIG DATA - DARPA - algorytm przeszukiwania zdjęc wg. cech"]**
*   *To wizualizacja interfejsu systemu do wyszukiwania obrazów według cech, opracowanego przez DARPA. Pokazuje, jak zaawansowane algorytmy mogą kategoryzować i grupować duże zbiory obrazów, co jest kluczową technologią w analizie Big Data.*

---

### **Ewolucja Systemów Kontroli Podatkowej w Polsce: Od JPK do KSeF**

Prelegent przechodzi do omówienia, jak gromadzenie i analiza danych wpłynęły na zmiany w polskiej ordynacji podatkowej, szczególnie w kontekście uszczelniania systemu podatkowego.

1.  **Jednolity Plik Kontrolny (JPK):** Początkowo pliki te były wysyłane do urzędów raz w miesiącu. Był to system, który pozwalał na weryfikację danych, ale z opóźnieniem.
2.  **KSeF (Kasa Samorządów i Ewidencja Faktur):** Od 1 stycznia wprowadzono system, który w czasie rzeczywistym, w momencie wystawienia faktury, przesyła ją do systemu Ministerstwa Finansów. To rewolucyjna zmiana, ponieważ:
    *   Ministerstwo Finansów ma natychmiastowy wgląd w transakcje.
    *   System pozwala na automatyczne zestawianie powiązań między przepływem towarów opisanym na fakturach, co znacznie utrudnia unikanie opodatkowania.
    *   Integracja z innymi dokumentami, takimi jak księgi rachunkowe, wyciągi bankowe, czy ewidencje przychodów i rozchodów, tworzy spójny i "uszczelniony" system.

**[Wstawienie Obrazu 4: "BIG DATA - możliwości - dziś - a raczej wczoraj" - Jednolity Plik Kontrolny]**
*   *Slajd wyjaśnia, jakie pliki kontrolne (JPK_KR, JPK_WB, JPK_MAG, JPK_VAT itd.) są obowiązkowe dla różnych podmiotów gospodarczych. Ilustruje to, jak szczegółowe dane muszą być przekazywane do systemu fiskalnego.*

Prelegent przywołuje również hipotetyczny scenariusz z przeszłości (5-6 lat temu), w którym zaproponował różnicowanie cen produktu (np. czekolady) dla różnych klientów (Klient A płaci 6 zł, Klient B 10 zł) na podstawie analizy danych. W tamtym czasie wydawało się to futurystyczne, ale dziś korelacja cen z danymi klienta jest coraz bardziej realna. Może to prowadzić do sytuacji, w której dane osobowe klienta (sprzedawane np. podczas rozliczenia PIT) są traktowane jak forma "wykonanej pracy", co mogłoby teoretycznie podlegać opodatkowaniu. To pokazuje, jak daleko może zajść integracja danych i jak dynamicznie zmienia się prawo w odpowiedzi na nowe możliwości technologiczne.

**[Wstawienie Obrazu 5: "BIG DATA - możliwości - jutro może zaskoczyć?"]**
*   *Ten slajd wizualizuje hipotetyczny przykład różnicowania cen. Klient A kupuje czekoladę taniej (6 zł) niż Klient B (10 zł). Następnie pokazuje, jak ta różnica może być powiązana z korektą deklaracji PIT, sugerując, że "dodatkowy przychód" (4 zł) może być traktowany jako uzyskany przez sprzedaż danych. To ilustruje potencjalne przyszłe implikacje fiskalne analizy Big Data.*

Kolejnym elementem jest wprowadzenie **e-paragonu**, projektu Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii. E-paragon to elektroniczna forma paragonu fiskalnego, która ma być wygodna dla sprzedawcy i klienta. Chociaż Ministerstwo deklaruje, że nie będzie śledzić procesu przesyłania e-paragonu klientowi, sam fakt jego istnienia i gromadzenia danych jest przedmiotem dyskusji. Dane te (np. co, gdzie, kiedy kupujemy) są bezcenne dla banków, marketów, firm i potencjalnie mogą być hurtowo sprzedawane dużym korporacjom technologicznym (Big Tech). To kolejny przykład walki o kontrolę nad "złożem złota XXI wieku", jakim są dane użytkowników.

**[Wstawienie Obrazu 6: "BIG DATA - możliwości - jutro już jest dziś?"]**
*   *Slajd opisuje e-paragon jako nowoczesną usługę e-administracji. Mimo deklaracji o braku śledzenia, jego istnienie budzi obawy co do prywatności i potencjalnego wykorzystania zebranych danych przez podmioty trzecie.*

---

### **Użytkownik jako Towar: Aukcja w 200 Milisekund**

Wykład przechodzi do analizy, jak działają nowoczesne serwisy internetowe, w których sam użytkownik staje się towarem.

1.  **Ewolucja Internetu:** Prelegent przypomina, że internet ewoluował od prostego tekstu (np. protokołu Gopher) do dynamicznych stron WWW, a dziś do złożonych platform sprzedażowych, które są samodzielnymi firmami.
2.  **Aukcja Profilu Użytkownika:** Każdy użytkownik, przeglądając stronę internetową, bierze udział w aukcji swojego profilu. Proces ten trwa około 200 milisekund i wygląda następująco:
    *   **Reklamodawca** określa profil klienta, którego chce dotrzeć.
    *   **Broker danych** gromadzi i profiluje użytkowników.
    *   W aukcji biorą udział różni reklamodawcy, którzy licytują, ile są w stanie zapłacić za wyświetlenie swojej reklamy danemu użytkownikowi.
    *   **Cena** zależy od stopnia dopasowania: im lepsze dopasowanie, tym wyższa cena. Jeśli jest kilku chętnych, komputery dogadują się w ułamku sekundy, która strona reklamowa ma zostać wyświetlona.
3.  **Rola Ciasteczek (Cookies):** Cały ten proces jest możliwy dzięki ciasteczkom (cookies) zapisywanym na urządzeniach użytkowników. Służą one do identyfikacji i śledzenia zachowań online. Prelegent radzi, aby regularnie czyścić ciasteczka, aby ograniczyć śledzenie, choć strony internetowe mogą wtedy działać wolniej lub wyświetlać więcej reklam.

**[Wstawienie Obrazu 7: "BIG DATA - serwisy w sieci"]**
*   *Slajd przedstawia typową strukturę serwisu internetowego (strona główna, oferta, sklep, blog, FAQ) oraz złożoność nowoczesnych serwisów, które integrują wiele funkcji i narzędzi.*

**[Wstawienie Obrazu 8: "200 milisekund w sieci" - Ustalenie profilu poszukiwanego klienta (tzw. Look-alike)]**
*   *Diagram wyjaśnia proces tworzenia profilu klienta docelowego. Reklamodawca dostarcza bazę swoich obecnych klientów (CRM) do agencji medialnej, która tworzy profil i wyszukuje podobnych klientów (look-alike) za pomocą brokera danych.*

**[Wstawienie Obrazu 9: "200 milisekund w sieci" - Przepływ danych podczas ładowania strony]**
*   *Ilustruje sekwencję zdarzeń: użytkownik ładuje stronę przez przeglądarkę, która wysyła zapytanie. Strona internetowa (wydawca) kontaktuje się z serwerem reklamowym, a ten z platformą podażową (SSP), która przeprowadza aukcję.*

**[Wstawienie Obrazu 10: "200 milisekund w sieci" - Licytacja na giełdzie reklam (Real-Time Bidding)]**
*   *Ten slajd szczegółowo opisuje aukcję reklamową. Zapytanie zawiera dane o użytkowniku (ID, płeć, wiek, lokalizacja). Platforma podażowa (SSP) organizuje aukcję, w której biorą udział platformy popytu (DSP) i menedżerowie danych (DMP). Zwycięzca płaci określoną kwotę (np. $0.005) za wyświetlenie reklamy.*

**[Wstawienie Obrazu 11: "200 milisekund w sieci" - Synchronizowanie ciasteczek (Cookie Syncing / Matching)]**
*   *Po zakończonej aukcji identyfikator użytkownika trafia do zwycięzcy (DSP). Dzięki synchronizacji ciasteczek, platforma DSP może go rozpoznać w przyszłych aukcjach, co pozwala na spersonalizowaną reklamę.*

**[Wstawienie Obrazu 12: "Ciasteczka - standaryzacja" - RFC 2965]**
*   *Prezentuje dokument standaryzujący używanie ciasteczek w usługach HTTP. To fundamentalny standard, na którym opiera się wiele mechanizmów śledzenia online.*

Ciasteczka nie są jednak ograniczone do protokołu HTTP. Mogą być również osadzane w systemie DNS (Domain Name System), który tłumaczy nazwy domen na adresy IP. To oznacza, że nawet podczas prostego wpisania adresu strony, nasze urządzenie może otrzymać ciasteczko.

**[Wstawienie Obrazu 13: "Ciasteczka - standaryzacja" - Domain Name System (DNS) Cookies]**
*   *Opisuje mechanizm ciasteczek DNS, który zapewnia ograniczoną ochronę przed atakami, ale jednocześnie może być wykorzystany do śledzenia.*

**[Wstawienie Obrazu 14: "DNS Cookie"]**
*   *Zrzut ekranu z Wiresharka pokazujący, jak można przechwycić ciasteczko DNS podczas przeglądania strony. Pokazuje to, jak technicznie działa śledzenie na tym poziomie.*

**[Wstawienie Obrazu 15: "BIG DATA - serwisy w sieci"]**
*   *Długa lista firm śledzących użytkowników na stronach rządowych i służby zdrowia w Europie. To wizualizuje skalę problemu i zakres, w jakim nasze dane są zbierane, nawet podczas korzystania z usług publicznych.*

---

### ** Prywatność, Etyka i Ryzyko: Gdzie Idą Nasze Dane?**

Gromadzenie tak ogromnych ilości danych budzi poważne obawy dotyczące prywatności i etyki.

1.  **Profileowanie na Serwisach Publicznych:** Raport z 2019 roku (prawdopodobnie zainicjowany przez Francję) wykazał, że wiele europejskich serwisów publicznych (finansowanych z pieniędzy publicznych) zawierało trackery, które profilowały użytkowników. Dane dotyczyły wrażliwych tematów, takich jak HIV, ciąża, choroby psychiczne, alkoholizm czy rak. To oznacza, że podatnicy finansowali systemy, które potencjalnie naruszały ich prywatność.
2.  **Konflikt Interesów:** Istnieje fundamentalny konflikt między wartością danych dla firm (Big Tech) a dobrem publicznym. Unia Europejska i Polska próbują walczyć o to, by te "złoża złota" były eksploatowane w sposób uczciwy i zgodny z prawem, a nie tylko dla maksymalizacji zysku korporacji.

**[Wstawienie Obrazu 16: "BIG DATA - serwisy w sieci"]**
*   *Slajd pokazuje wrażliwe zapytania wyszukiwawcze (dotyczące HIV, ciąży, chorób psychicznych, alkoholizmu, raka) w różnych językach europejskich. To wizualizuje typ wrażliwych informacji, które mogą być profilowane na serwisach publicznych.*

---

### **Socjotechnika: Ataki Ukierunkowane na Człowieka**

Kolejna część wykładu koncentruje się na **socjotechnice** – sztuce manipulacji ludźmi w celu uzyskania dostępu do informacji lub zmuszenia do określonych działań. Techniki te nie są nowością, ale kanały ich dystrybucji ewoluują (od listów przez e-maile po telefony i potencjalnie deepfake'y wideo).

1.  **Podstawowe Reguły Socjotechniczne:** Prelegent wymienia kluczowe reguły, które sprawiają, że jesteśmy podatni na manipulację:
    *   **Reguła wzajemności:** Chęć odwdzięczenia się za otrzymane dobro.
    *   **Reguła konsekwencji:** Dążenie do realizacji podjętego celu.
    *   **Reguła dowodu społecznego:** Uleganie presji grupy.
    *   **Reguła sympatii:** Uleganie osobom, które lubimy.
    *   **Reguła autorytetu:** Trudność w przeciwstawianiu się osobom uznawanym za autorytety.
    *   **Reguła niedostępności i wartości:** Towar niedostępny wydaje się cenniejszy.
2.  **Przykład Ataku:** Prelegent przywołuje przykład listu od "Kancelarii Prawa Własności Intelektualnej LEX SUPERIOR", który używał strachu i pozornej autorytetu, by zmusić ofiarę do zapłaty grzywny za rzekome naruszenie praw autorskich poprzez sieć BitTorrent. Firma udostępniła plik, a następnie zgłosiła to na policję, uzyskując dostęp do danych abonentów.

**[Wstawienie Obrazu 17: "SOCJOTECHNIKA - zagadnienia podstawowe" - List od Lex Superior]**
*   *Przykładowy list z wezwaniem do zapłaty, który jest klasycznym przykładem ataku socjotechnicznego. Używa on pozornej autorytetu i strachu, by zmusić ofiarę do działania.*

**[Wstawienie Obrazu 18: "SOCJOTECHNIKA - zagadnienia podstawowe" - Wyjaśnienie zarzutów Lex Superior]**
*   *Dalsza część listu, która szczegółowo opisuje "dowody" i grozi dalszymi konsekwencjami, wzmacniając presję psychologiczną na ofiarę.*

**[Wstawienie Obrazu 19: "Podstawowe reguły socjotechniczne"]**
*   *Slajd podsumowujący siedem fundamentalnych reguł psychologicznych, które są wykorzystywane w atakach socjotechnicznych.*

---

### **Komunikacja Niewerbalna i Sztuczna Inteligencja**

Ważnym elementem jest rosnąca rola komunikacji niewerbalnej, którą systemy i algorytmy uczą się interpretować.

1.  **Komunikacja Niewerbalna:** Obejmuje głos, gesty, mimikę twarzy, kontakt wzrokowy. Nawet jeśli werbalnie próbujemy się zamaskować, nasza podświadoma komunikacja niewerbalna może zdradzić nasze emocje i stanowisko.
2.  **Sztuczna Inteligencja:** Systemy AI są coraz lepiej w stanie analizować te sygnały. Na przykład, kamery w laptopach mogą rejestrować reakcje użytkownika, a algorytmy interpretować jego stan emocjonalny. Prelegent wspomina, że niektóre systemy (np. Facebook) mają wbudowane funkcje identyfikacji osób znajdujących się na granicy załamania psychicznego. Inny przykład to AI w samochodowym asystencie głosowym, która po serii obraźliwych komend sama zadzwoniła na linię pomocniczą dla osób agresywnych.

**[Wstawienie Obrazu 20: "Komunikacja w sieci wcześniej niż powstało to pojęcie" - Komunikacja interpersonalna]**
*   *Podział komunikacji na werbalną (opartą na słowie) i niewerbalną (przekaz bezsłowny).*

**[Wstawienie Obrazu 21: "Komunikacja niewerbalna"]**
*   *Slajd pokazuje, jak AI może analizować mimikę twarzy (np. "Face.Front" wykrywający emocje) oraz reakcje użytkownika na treści (np. kobieta patrząca na telefon). To wizualizuje, jak systemy uczą się interpretować nasze niewerbalne sygnały.*

---

### **Podatności i Czynnik Ludzki: Najsłabsze Ognivo Systemu**

Bezpieczeństwo nie zależy tylko od technologii, ale w dużej mierze od ludzi.

1.  **Klasyfikacja Podatności:** Podatności można podzielić na techniczne (np. wirusy, błędy w oprogramowaniu), proceduralne (np. błędy w procesach) i związane z czynnikiem ludzkim.
2.  **Czynnik Ludzki:** To najnieprzewidywalny element. Przykłady:
    *   **Błędy pracowników:** Nieświadome lub celowe działania, które prowadzą do naruszenia bezpieczeństwa (np. wysłanie wszystkich adresów mailowych klientów zamiast jednego).
    *   **Socjotechnika:** Ataki ukierunkowane na pracowników w celu uzyskania dostępu do wewnętrznych systemów.
    *   **Przykłady:** Atak na Idea Bank (wysłanie wszystkich adresów mailowych), atak na BZ WBK (phishing), problem z trackerem na stronie mBanku.
3.  **Wartość Danych:** Analiza ryzyka musi uwzględniać wartość posiadanych informacji. Jeśli koszt włamania się do systemu jest wyższy niż wartość danych, atakujący mogą szukać łatwiejszego celu. Jednak w przypadku ataku celowego (np. na konkurencję), wartość nie gra roli.

**[Wstawienie Obrazu 22: "PODATNOŚCI"]**
*   *Szczegółowa klasyfikacja różnych typów podatności, od wirusów i trojanów po błędy konfiguracyjne i naruszenia procedur bezpieczeństwa.*

**[Wstawienie Obrazu 23: "Bezpieczeństwo - zarządzanie czynnikiem ludzkim z przymrużeniem oka"]**
*   *Humorystyczna, ale celna klasyfikacja typów użytkowników (np. "Antysystemowy anarchista", "Cichociemny guerilla", "Maniakalny powielacz"), która ilustruje różne postawy i potencjalne ryzyko, jakie niosą ze sobą ludzie w organizacji.*

**[Wstawienie Obrazu 24: "Ostrzeżenie ze strony https://niebezpiecznik.pl" - Email phishingowy BZ WBK]**
*   *Przykładowy email phishingowy, który udawał komunikat z banku BZ WBK, mający na celu wyłudzenie danych logowania. To realny przykład ataku socjotechnicznego.*

**[Wstawienie Obrazu 25: "Ostrzeżenie ze strony https://niebezpiecznik.pl" - Wyjaśnienie błędu BZ WBK]**
*   *Slajd wyjaśniający, jaki błąd w oprogramowaniu BZ WBK (zmiana ustawień autoryzacji Przelew24 na "nie" dla wszystkich klientów) umożliwił atak. To klasyczny przykład podatności wynikającej z błędu ludzkiego (programisty).*

**[Wstawienie Obrazu 26: "Co się stało z fazy post-produkcyjnej?"]**
*   *Przykład problemu z trzecim stroną (tracker `get.2u.pl` od Gemiusa) na stronie zalogowanej mBanku. Pokazuje, jak element zewnętrzny może stanowić zagrożenie dla bezpieczeństwa serwisu bankowego.*

---

### **Zarządzanie Ryzykiem i Warstwy Bezpieczeństwa**

Aby skutecznie zarządzać bezpieczeństwem, nie wystarczy skupić się tylko na jednym elemencie. Konieczna jest całościowa, warstwowa approach.

1.  **Model Zarządzania Ryzykiem:** Ryzyko wynika z interakcji między zagrożeniem a podatnością. Działania (np. zabezpieczenia) mają na celu jego redukcję. Ważne jest również określenie wartości informacji, która jest narażona.
2.  **Model OSI:** Bezpieczeństwo należy implementować na wielu warstwach modelu OSI, a nie tylko na najwyższej (aplikacji). Zabezpieczenia na niższych warstwach (np. sieci, transport) mogą zapobiec wielu atakom.

**[Wstawienie Obrazu 27: "Bezpieczeństwo - słabe punkty systemu obiegu informacji"]**
*   *Diagram pokazujący słabe punkty w systemie przepływu informacji, od urządzeń po użytkowników, oraz potencjalne zagrożenia (np. emisja ujawniająca, podsłuch, przestępcy).*

**[Wstawienie Obrazu 28: "Bezpieczeństwo: normy i zalecenia" - Związki w zarządzaniu ryzykiem]**
*   *Schemat przedstawiający zależności między zagrożeniem, podatnością, informacją, wartością i działaniami w zarządzaniu ryzykiem. Pokazuje, jak każde działanie wpływa na poziom ryzyka.*

**[Wstawienie Obrazu 29: "Bezpieczeństwo: normy i zalecenia" - Usługi bezpieczeństwa w modelu OSI]**
*   *Tabela pokazująca, na których warstwach modelu OSI można implementować różne usługi bezpieczeństwa (np. uwierzytelnianie, poufność, integralność). Podkreśla to potrzebę wielowarstwowego podejścia do bezpieczeństwa.*

---

### **Podsumowanie i Praktyczne Wskazówki**

Wykład kończy się podkreśleniem, że bezpieczeństwo to ciągły proces, a nie stan docelowy. Kluczowe wnioski to:

*   **Holistyczne podejście:** Bezpieczeństwo musi uwzględniać technologie, procesy i przede wszystkim ludzi.
*   **Ciągła edukacja:** Wiedza o zagrożeniach (zwłaszcza socjotechnicznych) i mechanizmach działania systemów jest kluczowa.
*   **Zarządzanie tożsamością cyfrową:** Pytanie "Co się stanie, jeśli skradziono mi smartfon?" ilustruje złożoność zarządzania tożsamością cyfrową. Odpowiedź wymaga użycia funkcji zdalnego zablokowania (Find My iPhone, Google Find My Device) oraz, w idealnym świecie, uwierzytelniania wieloskładnikowego (np. drugi telefon, smartwatch z eSIM).

Prelegent zachęca przyszłą kadrę techniczną do bycia na bieżąco z ewolucją technologii i mechanizmów bezpieczeństwa, aby móc aktywnie uczestniczyć w budowaniu bardziej bezpiecznego cyfrowego świata.