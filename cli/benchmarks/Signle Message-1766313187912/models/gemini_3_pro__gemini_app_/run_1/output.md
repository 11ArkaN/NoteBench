# Gemini 3 Pro (Gemini App) - Run 1

Token count: 7644
Word count: 2813
Character count: 21648

---

Oto bardzo szczegółowa i rozbudowana notatka sporządzona na podstawie wykładu oraz załączonych materiałów wizualnych. Notatka została opracowana tak, aby zagadnienia były w pełni zrozumiałe dla osoby nieposiadającej wcześniejszej wiedzy technicznej, z uwzględnieniem chronologii i logiki wywodu prowadzącego.

---

### Wstęp do Big Data: Od gromadzenia do optymalizacji

Współczesny świat technologii opiera się na danych. Nie chodzi już tylko o ich posiadanie, ale o ich aktywne wykorzystywanie w celach optymalizacyjnych. Kluczowym aspektem, na który zwraca się uwagę, jest szybkość i responsywność serwisów – czyli to, jak sprawnie użytkownik uzyskuje dostęp do poszukiwanych informacji.

Jednak Big Data (wielkie zbiory danych) ma znacznie szersze zastosowanie niż tylko optymalizacja techniczna serwerów. Jedną z głównych implementacji jest sprzężenie zwrotne (feedback) pochodzące z mediów społecznościowych, wyszukiwarek oraz innych miejsc gromadzenia danych o aktywności użytkowników. Mechanizm ten pozwala na realizację strategii biznesowych, które jeszcze kilka dekad temu wydawałyby się niemożliwe.

**Przykład: Pozycjonowanie produktu, który nie istnieje**
Dzięki analizie danych możliwe jest pozycjonowanie i reklamowanie produktu, który fizycznie jeszcze nie powstał. Firma może stworzyć kampanię reklamową wirtualnego produktu i na podstawie reakcji użytkowników (kliknięć, zapytań, komentarzy) określić popyt. Pozwala to na precyzyjne zaplanowanie skali produkcji oraz – co kluczowe – ustalenie ceny adekwatnej dla danego obszaru geograficznego, zanim pierwsza sztuka zjedzie z taśmy produkcyjnej.

*Powyższy schemat obrazuje, jak firmy (na przykładzie Dell) analizują strukturę społeczności wokół marki. Widoczne są grupy "hub and spoke" (centrum i szprychy), gdzie konto wsparcia technicznego łączy się z wieloma użytkownikami, którzy nie komunikują się między sobą, oraz grupy gęste, gdzie użytkownicy dyskutują o marce między sobą.*

### Cykl życia oprogramowania i rola feedbacku

Gdy produkt (zwłaszcza oprogramowanie) trafi już na rynek, rola danych się nie kończy. Żadne oprogramowanie nie opuszcza firmy w stanie w 100% przetestowanym, ponieważ nigdy by nie zostało wydane. Trafia ono do klienta przetestowane na określonym, akceptowalnym poziomie. Dopiero w trakcie cyklu życia produktu, czyli podczas jego użytkowania przez klientów, ujawniają się niedokładności oraz podatności związane z bezpieczeństwem.

Zbierany z rynku feedback pozwala producentom na szybką reakcję, zwłaszcza w przypadku błędów krytycznych – takich, które powodują degradację podzespołów, zawieszanie się urządzeń lub luki bezpieczeństwa.

Wyszukiwarki internetowe (jak Yandex czy Google) wykorzystują zgromadzone dane do zaawansowanych funkcji, takich jak wyszukiwanie obrazem. Systemy te indeksują obiekty znajdujące się na zdjęciach, grupują je i umożliwiają odnalezienie podobnych obrazów w sieci, co jest kolejnym przykładem praktycznego wykorzystania gigantycznych zbiorów danych.

### Ewolucja systemów podatkowych: Od papieru do czasu rzeczywistego

Analiza danych wymusiła i umożliwiła rewolucyjne zmiany w systemach państwowych, w tym w ordynacji podatkowej. Ewolucja ta pokazuje, jak państwo dąży do uszczelnienia systemu poprzez coraz dokładniejsze i szybsze zbieranie danych.

**Jednolity Plik Kontrolny (JPK)**
Początkowym etapem było wprowadzenie Jednolitego Pliku Kontrolnego. System ten wymagał od przedsiębiorców raportowania danych z ksiąg rachunkowych, wyciągów bankowych oraz ewidencji przychodów i rozchodów. Mankamentem JPK było to, że dane były wysyłane zazwyczaj raz na miesiąc. Dla organów kontrolnych oznaczało to brak możliwości weryfikacji transakcji w czasie rzeczywistym – kontrola odbywała się post factum.

*Ilustracja przedstawia rodzaje plików JPK (JPK_KR, JPK_WB, JPK_VAT itd.), które przedsiębiorcy muszą składać, co pozwala urzędom na krzyżową analizę danych.*

**Krajowy System e-Faktur (KSeF)**
W odpowiedzi na ograniczenia JPK, Ministerstwo Finansów rozpoczęło wdrażanie systemu KSeF (planowanego obligatoryjnie od 1 stycznia w pewnych okresach). Jest to system działający w czasie rzeczywistym. W momencie wystawienia (kliknięcia) faktury przez przedsiębiorcę, trafia ona natychmiast do systemu Ministerstwa Finansów.

Daje to organom państwowym potężne narzędzie:

1. 
**Pełny wgląd w czasie rzeczywistym:** Urząd widzi fakturę w momencie jej powstania.


2. 
**Analiza przepływów:** Możliwość zestawienia powiązań przepływu towarów i usług pomiędzy podmiotami, co drastycznie uszczelnia system podatkowy i utrudnia oszustwa (np. karuzele VAT-owskie).



### Przyszłość (i teraźniejszość) profilowania cenowego

Rozwój systemów śledzenia transakcji prowadzi do scenariuszy, które jeszcze kilka lat temu wydawały się fantastyką, a dziś stają się rzeczywistością. Mowa tu o głębokiej integracji danych o zakupach klienta z jego profilem podatkowym i cenami, jakie płaci.

**Eksperyment myślowy: Cena czekolady**
Wyobraźmy sobie sytuację, w której dwóch klientów (Klient A i Klient B) kupuje ten sam produkt – na przykład czekoladę.

* **Klient B** płaci cenę standardową: 10 zł.
* 
**Klient A**, będący "uprzywilejowany" (np. udostępnił swoje dane, posiada kartę lojalnościową, należy do określonej grupy profilowej), płaci za ten sam produkt 6 zł.



*Schemat obrazujący różnicowanie cen dla Klienta A i Klienta B oraz potencjalne konsekwencje podatkowe (korekta zeznania rocznego).*

Różnica w cenie wynosi 4 złote. Z perspektywy analizy danych i systemów podatkowych (w scenariuszu "jutra", który może nadejść), te 4 złote zniżki nie biorą się znikąd. Klient A de facto "sprzedał" swoje dane lub wykonał pewną "pracę" (np. marketingową, godząc się na śledzenie), za co otrzymał gratyfikację w postaci niższej ceny.

Gdyby Ministerstwo Finansów połączyło te kropki w systemie typu KSeF zintegrowanym z danymi detalicznymi (e-paragon), mogłoby uznać te 4 złote za **przychód** klienta. Skoro klient "zarobił" 4 złote zniżki sprzedając swoją prywatność, powinien od tego zapłacić podatek dochodowy (PIT). Choć brzmi to abstrakcyjnie, techniczna możliwość takiej analizy już istnieje, a korelacja cenowa zaczyna być widoczna na rynku.

**E-paragon i walka o dane**
Wprowadzanie e-paragonów to nie tylko kwestia ekologii czy wygody, ale przede wszystkim walka o bezcenne dane. Informacje o tym, co, gdzie i kiedy kupujemy, są kluczowe dla banków, marketów i firm Big Tech. Dane te mają wymierną wartość finansową, a ich hurtowa sprzedaż lub analiza pozwala na tworzenie niezwykle precyzyjnych profili konsumenckich. Klient zazwyczaj nie jest świadomy, że będąc beneficjentem wygody (e-paragon w telefonie), staje się jednocześnie dostawcą danych o wysokiej wartości rynkowej.

*Informacja o usłudze e-paragonu, przedstawiana jako nowoczesna i bezpieczna usługa administracji, która w tle wiąże się z gromadzeniem danych o zachowaniach konsumenckich.*

---

### Mechanika Śledzenia w Sieci: Jak stajemy się towarem

Ewolucja Internetu przeszła długą drogę – od prostego tekstu (Gopher), przez statyczne strony WWW, aż po dzisiejsze zaawansowane platformy, które żyją z handlu danymi użytkowników. Każde wejście na stronę internetową uruchamia skomplikowany proces handlowy, którego przedmiotem jest uwaga i profil użytkownika.

#### Real-Time Bidding (RTB) – Aukcja w 200 milisekund

W momencie, gdy użytkownik wchodzi na stronę internetową, w czasie około **200 milisekund** (szybciej niż mrugnięcie okiem) odbywa się aukcja o jego profil. Jest to proces znany jako Real-Time Bidding.

*Schemat procesu licytacji reklam w czasie rzeczywistym. Pokazuje drogę od użytkownika, przez wydawcę, aż do giełdy reklam.*

Proces ten wygląda następująco:

1. **Wejście na stronę:** Użytkownik odwiedza witrynę (Wydawcę).
2. 
**Broker danych:** Systemy śledzące identyfikują użytkownika i tworzą jego profil (identyfikator, płeć, wiek, lokalizacja, zainteresowania).


3. **Aukcja:** Profil ten jest wystawiany na giełdzie. Reklamodawcy określają, ile są w stanie zapłacić za wyświetlenie reklamy temu konkretnemu użytkownikowi.


4. **Dopasowanie:** Cena zależy od dopasowania. Jeśli profil użytkownika idealnie pasuje do grupy docelowej reklamodawcy (np. 30-latek z Warszawy szukający kredytu), cena za wyświetlenie reklamy rośnie.


5. 
**Wyświetlenie:** Wygrywa reklamodawca, który dał najwyższą stawkę (często są to kwoty rzędu tysięcznych części dolara, np. 0,005$, ale przy skali milionów odsłon dają ogromne zyski), a jego reklama pojawia się na stronie.



Wszystko to dzieje się automatycznie, bez wiedzy użytkownika, zanim strona zdąży się w pełni załadować.

#### Ciasteczka (Cookies) i ich synchronizacja

Kluczową rolę w tym procesie odgrywają "ciasteczka" (cookies). Są to małe pliki zapisywane na urządzeniu użytkownika, służące do identyfikacji i śledzenia.

*Diagram przedstawiający synchronizację ciasteczek (Cookie Syncing) pomiędzy różnymi platformami (SSP, DSP, DMP), co pozwala na wymianę informacji o użytkowniku.*

Ważne jest zrozumienie mechanizmu **synchronizacji ciasteczek (Cookie Syncing)**. Różne podmioty (np. sklep internetowy, portal informacyjny, broker danych) wymieniają się informacjami zawartymi w ciasteczkach. Dzięki temu, jeśli użytkownik szukał butów na jednej stronie, informacja ta trafia do wspólnej puli wiedzy (DMP - Data Management Platform), a reklama butów "ściga" go na innych portalach. Nawet zamknięcie karty w przeglądarce nie kasuje natychmiastowo tej wiedzy w sieci reklamowej – dlatego zaleca się częste czyszczenie ciasteczek i zamykanie nieużywanych sesji.

Warto wiedzieć, że ciasteczka to nie tylko domena stron WWW (protokół HTTP, opisany w RFC 6265, dawniej 2965). Istnieją również **ciasteczka DNS**.

*Dokument techniczny (RFC) opisujący standard ciasteczek, wskazujący na ich szerokie i sformalizowane zastosowanie w sieci.*

Gdy wpisujemy nazwę strony (np. "google.com") zamiast jej adresu IP, korzystamy z serwera DNS. Serwery te również mogą osadzać znaczniki śledzące, co pozwala na identyfikację użytkownika na poziomie infrastruktury sieciowej, a nie tylko przeglądarki.

#### Piksel śledzący (Tracking Pixel)

Jeszcze bardziej podstępną metodą weryfikacji użytkownika jest tzw. piksel śledzący. Jest to obrazek o rozmiarze **1x1 pikseli**, zazwyczaj przezroczysty GIF.

*Analiza pliku graficznego GIF o rozmiarze 1x1 piksela. Widać, że plik waży zaledwie 44 bajty, co czyni go niemal niewidzialnym dla użytkownika i łącza.*

Cechy piksela śledzącego:

* **Niewidoczność:** Jest zbyt mały, by go zobaczyć gołym okiem.
* 
**Waga:** Standardowy nagłówek GIF89a sprawia, że plik ma około 44 bajty.


* 
**Funkcja:** Pobranie tego obrazka z serwera reklamowego wymusza na przeglądarce wysłanie zapytania, które ujawnia adres IP użytkownika, czas odwiedzin, typ przeglądarki oraz stronę, na której piksel był umieszczony.



Piksele te są masowo stosowane w mailach (dlatego warto wyłączyć automatyczne pobieranie obrazków w programach pocztowych) oraz na stronach internetowych. Pozwalają one tworzyć mapy aktywności użytkownika – np. umieszczając różne piksele w różnych sekcjach strony, właściciel serwisu wie, jak głęboko użytkownik przewinął artykuł.

---

### Prywatność a Sektor Publiczny

Paradoksem współczesnego Internetu jest to, że serwisy publiczne, finansowane z podatków obywateli, również uczestniczą w procedurze śledzenia i profilowania.

Raport z 2019 roku, obejmujący kraje europejskie (w tym Polskę), wykazał obecność trackerów (skryptów śledzących) na stronach rządowych i publicznych serwisach zdrowotnych. Oznacza to, że obywatele szukający informacji na wrażliwe tematy, takie jak:

* HIV,
* ciąża i aborcja,
* problemy psychiczne,
* alkoholizm,
* nowotwory,

byli profilowani przez prywatne firmy reklamowe.

*Zestawienie tematów wyszukiwanych na stronach publicznych (HIV, rak, ciąża), które były monitorowane przez skrypty śledzące, ujawniając intymne problemy obywateli.*

Informacja o tym, że dana osoba szuka pomocy w związku z alkoholizmem lub leczeniem raka, trafiała do brokerów danych. Jest to sytuacja etycznie wątpliwa – publiczne pieniądze finansują serwisy, które zamiast chronić obywatela, "sprzedają" jego najbardziej intymne problemy firmom technologicznym (Big Tech), traktując ludzi jak "złoża złota XXI wieku".

---

### Socjotechnika i Inżynieria Społeczna

Technologia to tylko jedno oblicze bezpieczeństwa. Drugim, często słabszym ogniwem, jest człowiek. Socjotechnika (inżynieria społeczna) to sztuka manipulacji ludźmi w celu uzyskania informacji lub dostępu do systemów.

Metody socjotechniczne ewoluują wraz z technologią:

1. 
**Listy papierowe:** Dawniej oszuści wysyłali fałszywe wezwania do zapłaty pocztą tradycyjną.


2. **E-maile:** Następnie przenieśli się do skrzynek elektronicznych (phishing).
3. **Telefon (Vishing):** Obecnie popularne są ataki głosowe, gdzie presja czasu jest kluczowa.
4. 
**Wideo (Deepfake):** Przyszłością są ataki z wykorzystaniem modyfikacji obrazu i głosu w czasie rzeczywistym (np. "wnuczek" na wideo, który w rzeczywistości jest wygenerowany przez AI).



#### Studium przypadku: Lex Superior i BitTorrent

Doskonałym przykładem ataku socjotechnicznego (z pogranicza szarej strefy prawa) była sprawa firmy Lex Superior.

*Kopia pisma od firmy Lex Superior. Wygląda ono jak oficjalne pismo urzędowe/prawnicze, używa trudnego języka i powołuje się na paragrafy, by wywołać strach.*

Firma ta wysyłała pisma z wezwaniem do zapłaty (ugody) za rzekome udostępnianie filmów pornograficznych w sieci BitTorrent.

* **Mechanizm:** Sieć BitTorrent działa dwukierunkowo – pobierając plik, jednocześnie go udostępniamy (co jest karalne). Firma ta prawdopodobnie sama udostępniała pliki, łapała adresy IP pobierających, a następnie zgłaszała sprawę na policję.


* **Rola Policji:** Policja, działając zgodnie z prawem, musiała wszcząć dochodzenie i ustalić dane osobowe właścicieli łączy. Firma, jako poszkodowany, uzyskiwała wgląd do akt – czyli dostawała gotową listę nazwisk i adresów od samej policji.


* **Manipulacja:** Pismo zawierało nazwę "Kancelaria Prawa Własności Intelektualnej Lex Superior", co jest nazwą dźwiękonaśladowczą, mającą budować autorytet. Używano trudnego języka prawniczego i grożono wysokimi karami, oferując "tanią" ugodę (np. 750 zł) w zamian za uniknięcie sądu.



#### Reguły wywierania wpływu (wg Cialdiniego)

Ataki socjotechniczne bazują na błędach poznawczych i automatyzmach w ludzkim mózgu. Wyróżniamy kilka kluczowych reguł:

1. **Reguła wzajemności:** Jeśli ktoś zrobi dla nas coś miłego (da prezent, darmową próbkę w sklepie), czujemy silną potrzebę odwdzięczenia się. Oszuści mogą to wykorzystać, oferując "pomoc".


2. **Reguła konsekwencji:** Jeśli zaangażujemy się w jakieś działanie (np. odpowiemy na niewinne pytanie w ankiecie), będziemy dążyć do jego kontynuacji, nawet wbrew logice. Działa tu tzw. impuls aktywujący.


3. **Reguła dowodu społecznego:** Łatwiej nas przekonać, jeśli inni też tak robią. To mechanizm ewolucyjny – na sawannie ten, kto uciekał razem ze stadem przed lwem, przeżywał. Dziś wykorzystuje się to w fałszywych opiniach czy "sztucznym tłumie".


4. 
**Reguła sympatii:** Chętniej ulegamy osobom, które lubimy lub które są do nas podobne (atrakcyjni aktorzy w reklamach).


5. **Reguła autorytetu:** Trudno sprzeciwić się komuś w mundurze, lekarzowi czy profesorowi. Przełamanie tej reguły wymaga zadawania pytań i weryfikacji.


6. **Reguła niedostępności:** Towar limitowany wydaje się bardziej wartościowy. "Ostatnie sztuki", "promocja tylko dziś".



*Slajd wymieniający fundamentalne reguły socjotechniczne: wzajemności, konsekwencji, dowodu społecznego, sympatii, autorytetu, niedostępności.*

#### Komunikacja niewerbalna i AI

Maszyny uczą się rozpoznawać nie tylko to, co mówimy (komunikacja werbalna), ale także to, jak się zachowujemy (komunikacja niewerbalna). Algorytmy analizują ton głosu, mikroekspresje twarzy, gesty.

*Zdjęcie pokazujące algorytm rozpoznawania twarzy, który klasyfikuje emocje osoby (złość, radość, smutek) na podstawie obrazu z kamery.*

Systemy te są w stanie wykryć stres, wahanie czy kłamstwo lepiej niż człowiek. Przykładem mogą być systemy call center lub asystenci AI, którzy potrafią dostosować ton rozmowy do stanu emocjonalnego rozmówcy – lub, jak w przypadku pewnego eksperymentu z AI w samochodzie, skierować agresywnego kierowcę do linii wsparcia psychologicznego.

---

### Zagrożenia, Wpadki i Podatności (Case Studies)

Podatność to słaby punkt w systemie, procedurze lub człowieku. Historia cyberbezpieczeństwa pełna jest przykładów, gdzie błąd ludzki lub źle zaprojektowana procedura doprowadziły do wycieków.

#### Pokemon GO jako narzędzie wywiadowcze

Gra Pokemon GO została przedstawiona jako genialne narzędzie wywiadowcze. Gracze, w zamian za wirtualne punkty, dobrowolnie fotografowali obiekty, wchodzili w zaułki i rejestrowali obszary, do których kamery Google Street View nie miały dostępu. Jest to przykład wykorzystania tzw. "czynnika ludzkiego" w sposób masowy i niezwykle tani.

#### Wpadki bankowe

1. **Idea Bank (Pan Krzysztof):** Pracownik banku wysłał e-mail do klientów, wpisując wszystkie adresy w pole "Do" (zamiast "UDW" - ukryte do wiadomości). W ten sposób ujawnił bazę klientów wszystkim odbiorcom. Błąd wynikał z braku szkolenia lub błędu systemu, który na to pozwolił.


2. **BZ WBK (Słynne "NIE" zamiast "TAK"):** Informatyk, zmieniając system autoryzacji przelewów (Przelew24), omyłkowo ustawił domyślną wartość potwierdzenia SMS na "NIE" dla transakcji do 10 000 zł. Oznaczało to, że złodziej, znając login i hasło, mógł wyczyścić konto bez potrzeby posiadania telefonu ofiary. Bank tłumaczył to "udogodnieniem", podczas gdy był to ewidentny błąd wdrożeniowy i brak wyobraźni w zakresie bezpieczeństwa ("security by design").



*Zrzut ekranu fałszywego maila podszywającego się pod bank BZ WBK, informującego o blokadzie konta – przykład ataku phishingowego wykorzystującego wizerunek banku.*

3. **mBank i tracker Gemius:** W części transakcyjnej banku (po zalogowaniu!) wykryto skrypty śledzące zewnętrznej firmy (Gemius). Jest to niedopuszczalne, ponieważ dane o finansach klienta mogły wyciekać do podmiotów trzecich i służyć np. do profilowania cen w sklepach internetowych (osoba bogatsza może widzieć wyższe ceny).



*Analiza ruchu sieciowego (Wireshark/narzędzia developerskie) pokazująca, że po zalogowaniu do mBanku wysyłane są zapytania do domeny gemius.pl.*

4. **KNF (Komisja Nadzoru Finansowego):** Serwer KNF został zainfekowany, a złośliwy kod był serwowany pracownikom banków odwiedzającym stronę regulatora. Co ciekawe, ruch był przekierowywany przez serwery w Chinach.



*Fragment kodu źródłowego strony KNF, w którym wstrzyknięto złośliwy skrypt (iframe) prowadzący do zewnętrznego serwera infekującego komputery.*

---

### Zarządzanie Ryzykiem i Standardy Bezpieczeństwa

Bezpieczeństwo informacji to nie tylko technologia, ale proces. Norma **PN-ISO/IEC 27001** definiuje podejście do zarządzania bezpieczeństwem.

#### Diagram Ryzyka

Kluczowe pojęcia to:

* **Aktywo (Informacja):** To, co chronimy. Ma wartość dla firmy, ale często jeszcze większą wartość na rynku dla przestępców.


* **Podatność:** Słabość systemu, którą można wykorzystać.
* **Zagrożenie:** Potencjalne zdarzenie, które może wykorzystać podatność.
* 
**Ryzyko:** Prawdopodobieństwo wystąpienia zdarzenia pomnożone przez jego skutki.



*Diagram przepływu w zarządzaniu ryzykiem wg normy ISO. Pokazuje relacje: Zagrożenie wykorzystuje Podatność -> to zwiększa Ryzyko -> Ryzyko zagraża Informacji (Wartości) -> Wymagania zabezpieczeń redukują Ryzyko.*

Celem polityki bezpieczeństwa jest dobranie takich zabezpieczeń, aby koszt ataku przewyższył wartość zdobytej informacji. Jeśli atak jest zbyt drogi w stosunku do zysku, przestępca (zazwyczaj) odpuszcza – chyba że jest to atak celowany.

#### Model ISO/OSI a bezpieczeństwo

Ochrona musi być wielowarstwowa. Model ISO/OSI składa się z 7 warstw. Często skupiamy się tylko na warstwie 7 (Aplikacji), zapominając o niższych warstwach (np. Sieci, Łącza Danych). Skuteczne zabezpieczenie wymaga podejścia "w głąb" (defense in depth).

*Tabela przedstawiająca rozmieszczenie usług bezpieczeństwa (np. uwierzytelnianie, poufność, integralność) w poszczególnych warstwach modelu ISO/OSI.*

---

### Tożsamość Cyfrowa i Procedury Awaryjne

Na zakończenie warto wspomnieć o procedurach związanych z kradzieżą urządzenia mobilnego, które w dzisiejszych czasach jest kluczem do naszej cyfrowej tożsamości (bank, e-obywatel, poczta).

W przypadku kradzieży telefonu kluczowe jest szybkie działanie:

1. **Blokada urządzenia:** Przez usługi typu "Find My iPhone" lub "Find My Device" (Android).
2. 
**Problem:** Często do zalogowania się na komputerze, aby zablokować telefon, wymagane jest uwierzytelnienie dwuskładnikowe (2FA), które przychodzi... na skradziony telefon.


3. 
**Rozwiązanie:** Warto posiadać alternatywne metody autoryzacji (np. kody zapasowe wydrukowane i schowane w bezpiecznym miejscu, zaufane urządzenie domowe) lub wykorzystać inne urządzenie połączone z ekosystemem, np. smartwatch, z którego poziomu również można zablokować telefon.



Świadomość tych zagrożeń i mechanizmów – od piksela śledzącego, przez socjotechnikę, aż po procedury awaryjne – jest niezbędna dla każdego użytkownika sieci, a w szczególności dla przyszłej kadry technicznej.