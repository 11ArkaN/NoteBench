# Grok 4.1 - Run 1

Token count: 5245
Word count: 2012
Character count: 14794

---

### Wykorzystanie Big Data w Optymalizacji Serwisów i Produktów

Wykład rozpoczyna się od omówienia praktycznych zastosowań dużych zbiorów danych, znanych jako Big Data. Big Data to termin opisujący ogromne ilości informacji generowanych przez użytkowników internetu, urządzenia, systemy i inne źródła, które są zbyt duże, zbyt złożone lub zbyt szybko zmieniające się, aby przetwarzać je tradycyjnymi metodami. Te dane obejmują wszystko – od kliknięć myszką po transakcje finansowe – i mogą być analizowane w celu wyciągania wniosków. Jednym z kluczowych przykładów jest optymalizacja serwisów internetowych. Na przykład, dane pozwalają mierzyć szybkość ładowania stron, responsywność (czyli jak dobrze strona dostosowuje się do różnych urządzeń, takich jak smartfony czy komputery) oraz czas, w jakim użytkownik uzyskuje potrzebne informacje. Wyobraź sobie, że wchodzisz na stronę sklepu online – jeśli strona ładuje się zbyt wolno, możesz ją opuścić, co prowadzi do straty dla firmy. Analizując dane z milionów wizyt, firmy mogą identyfikować bottlenecks (wąskie gardła), takie jak wolne serwery czy zbyt ciężkie grafiki, i je usuwać. To nie jest nowa koncepcja; już w latach 90. XX wieku, gdy internet się rozwijał, firmy jak Amazon zaczęły używać danych do personalizacji rekomendacji, co zwiększało sprzedaż o nawet 35% według wczesnych badań. Dziś narzędzia jak Google Analytics czy Apache Hadoop pozwalają przetwarzać te dane w czasie rzeczywistym, co oznacza, że zmiany można wprowadzać na bieżąco, bez czekania na raporty kwartalne.

Innym zastosowaniem jest sprzężenie zwrotne (feedback) z mediów społecznościowych, wyszukiwarek i innych platform. Sprzężenie zwrotne to proces, w którym informacje zwrotne od użytkowników wpływają na decyzje firmy. Na przykład, zanim produkt zostanie wyprodukowany, firmy mogą uruchomić kampanię reklamową dla fikcyjnego lub prototypowego produktu. Reklama jest puszczana online, a dane z reakcji użytkowników – kliknięcia, komentarze, udostępnienia – są zbierane. To pozwala określić potencjalny popyt, skalę produkcji i nawet cenę w różnych regionach geograficznych. Weźmy hipotetyczny przykład: firma chce wprowadzić nowy smartfon. Puszcza reklamę na Facebooku i Google, targetując grupy wiekowe 18-35 lat w Europie Wschodniej. Jeśli dane pokazują wysoki engagement (zaangażowanie) w Polsce, ale niskie w Niemczech, mogą dostosować cenę – niższą w Polsce, by przyciągnąć więcej klientów. To opiera się na analizie sentymentu (sentiment analysis), gdzie algorytmy AI klasyfikują komentarze jako pozytywne, negatywne czy neutralne. Narzędzia jak IBM Watson czy open-source'owe biblioteki Pythona (np. NLTK) umożliwiają to. Historycznie, ta metoda wywodzi się z marketingu testowego z lat 50., ale Big Data uczyniła ją globalną i natychmiastową.

Jeśli produkt już istnieje, dane pomagają monitorować jego cykl życia, szczególnie w przypadku oprogramowania. Cykl życia oprogramowania (Software Development Life Cycle, SDLC) obejmuje fazy: planowanie, projektowanie, implementację, testowanie, wdrożenie i utrzymanie. Oprogramowanie nigdy nie jest w 100% przetestowane przed wydaniem, bo to byłoby zbyt kosztowne i czasochłonne – testy mogłyby trwać lata. Zamiast tego, jest wypuszczane z pewnym poziomem jakości, a błędy (bugs) lub podatności (vulnerabilities) ujawniają się w użytkowaniu. Podatności to słabości, które mogą być wykorzystane do ataków, np. luki w kodzie pozwalające na włamanie. Feedback od użytkowników – raporty błędów, recenzje w app store'ach czy dane z crash logs – pozwala szybko reagować. Na przykład, jeśli aplikacja mobilna zawiesza się na urządzeniach z niską pamięcią RAM, dane z milionów instalacji pokazują wzorzec, enabling patch (łatkę) w aktualizacji. To kluczowe dla błędów krytycznych, wpływających na użytkowników, jak degradacja jakości (np. bateria w smartfonie szybko się rozładowuje) czy zawieszanie się. Firmy jak Microsoft używają telemetrii w Windows, zbierając anonimowe dane o błędach, co pomaga w szybkich fixach. Bez Big Data, firmy polegałyby na zgłoszeniach telefonicznych, co było wolne i niekompletne.

[Wstaw zdjęcie: 1.jpg] – Tutaj wstawiamy slajd ilustrujący strukturę społecznościową na Twitterze (obecnie X), pokazujący, jak dane z mediów społecznościowych tworzą sieci hub-and-spoke, co pomaga w analizie feedbacku. Slajd przedstawia graf sieciowy z centralnym hubem (kontem wsparcia Dell) i spoke'ami (użytkownikami), demonstrując, jak dane z interakcji mogą być używane do optymalizacji produktów.

Podobnie, wyszukiwarki jak Yandex czy Google umożliwiają wyszukiwanie po obrazach. To funkcja reverse image search: uploadujesz zdjęcie, a algorytm znajduje podobne obrazy w indeksie sieci. Na przykład, jeśli masz zdjęcie obiektu (np. zabytku), system grupuje i wyszukuje podobne, używając AI do rozpoznawania cech (kolory, kształty). Google Images używa do tego sieci neuronowych jak Convolutional Neural Networks (CNN), trenowanych na miliardach obrazów. To wywodzi się z badań w computer vision z lat 80., ale Big Data uczyniło to dostępnym dla wszystkich. Praktycznie, firmy używają tego do monitorowania marki – np. wyszukując nieautoryzowane użycia logo.

[Wstaw zdjęcie: 2.jpg] – Slajd z inną strukturą sieciową na Twitterze, pokazujący broadcast network z hubem i spoke'ami w kontekście kampanii przeciwko polowaniom na słonie. Ilustruje, jak dane z social media mogą być analizowane do feedbacku, z izolowanymi użytkownikami i gęstymi grupami dyskusyjnymi.

[Wstaw zdjęcie: 3.jpg] – Ekran z algorytmem DARPA do wyszukiwania zdjęć według cech, pokazujący matrycę miniatur obrazów. To demonstruje, jak wojskowe technologie Big Data (DARPA to agencja USA ds. zaawansowanych projektów) są używane do przetwarzania wizualnych danych, podobnych do reverse image search.

### Jednolity Plik Kontrolny (JPK) i Zmiany w Ordynacji Podatkowej

Slajd o Jednolitym Pliku Kontrolnym (JPK) pochodzi z 2018-2019, ale jest aktualizowany. JPK to standardowy format pliku XML, w którym polscy przedsiębiorcy przesyłają dane podatkowe do urzędu skarbowego. Wprowadzony w 2016 r. w odpowiedzi na rosnące ilości danych z transakcji, by uszczelnić system podatkowy i walczyć z wyłudzeniami VAT. Podmioty zobowiązane: mikroprzedsiębiorcy (do 10 pracowników, obrót do 2 mln euro), mali (do 50 pracowników, 10 mln euro), średni (do 250, 50 mln euro) i duzi. Zgodnie z art. 193a § 2 Ordynacji Podatkowej, JPK obejmuje typy: JPK_KR (księgi rachunkowe), JPK_WB (wyciągi bankowe), JPK_MAG (magazyny), JPK_VAT (ewidencja VAT), JPK_FA (faktury VAT), JPK_PKPiR (księga przychodów i rozchodów), JPK_EWP (ewidencja przychodów), JPK_SF (sprawozdania finansowe). Od 2020 r. JPK_VDEK zastąpił JPK_VAT i deklaracje VAT, integrując je.

Początkowo JPK wysyłano miesięcznie, co uniemożliwiało weryfikację w czasie rzeczywistym. To doprowadziło do KSeF (Krajowy System e-Faktur), obowiązkowego od 1 stycznia 2024 r. (opóźniony z 2023), gdzie faktury wysyłane są w czasie rzeczywistym do Ministerstwa Finansów. System pozwala na wgląd w transakcje, zestawianie powiązań towarowych, redukując oszustwa jak karuzele VAT (fikcyjne transakcje do wyłudzeń zwrotu podatku). Historycznie, podobne systemy istnieją w Portugalii czy Meksyku, ale polski jest zaawansowany dzięki Big Data – analizuje miliardy faktur rocznie. Mankament: obciąża małe firmy kosztami oprogramowania.

[Wstaw zdjęcie: 4.jpg] – Slajd o JPK, listing podmioty zobowiązane i typy plików, z kalkulatorem fiskalnym. Ilustruje strukturę JPK i zmiany, jak JPK_VDEK.

### Przyszłość: Personalizowane Ceny i Podatki od Danych

Wykładowca interpoluje przyszłość: integracja zakupów z systemami podatkowymi. Na przykład, klient A (uprzywilejowany, np. lojalny) kupuje czekoladę za 6 zł, klient B za 10 zł. Różnica 4 zł to potencjalny "dodatkowy przychód" z danych klienta A (sprzedane dane lub wykonana praca). W PIT-ach 2023 r. (styczeń-kwiecień 2024), klienci widzieli rozliczenia – wykładowca żartuje, że to "sprzedaż danych". Jeśli systemy jak KSeF zajrzą w paragony, mogą opodatkować takie "przychody". To hipotetyczne, ale oparte na trendach: w USA IRS analizuje dane z Venmo do podatków od transakcji peer-to-peer. Wykładowca twierdzi, że przewidział to 6 lat temu.

Po drodze e-paragon: elektroniczny paragon, projekt Ministerstw Finansów i Rozwoju. Działa w kasach wirtualnych, wkrótce w on-line bez drukowania. Klient wybiera format – papierowy czy elektroniczny. Zalety: oszczędność czasu, ekologia, bezpieczeństwo w pandemii (mniej kontaktu). Ministerstwo nie śledzi przesyłania, ale dane z paragonów są cenne dla banków, marketów i Big Tech (preferencje zakupowe). Targi o sprzedaż tych danych – ziarnistość (dokładność) determinuje wartość. Historycznie, paragony papierowe blakły, e-paragon rozwiązuje to. Ewolucja: od kas fiskalnych z lat 80. do cyfrowych.

[Wstaw zdjęcie: 5.jpg] – Slajd z przykładem korekty zeznania dla klienta A, diagramem czekolad i PIT-em. Pokazuje hipotetyczną personalizację cen i podatkowe implikacje.

[Wstaw zdjęcie: 6.jpg] – Slajd o e-paragonie, z ręką naciskającą klawiaturę kasy. Opisuje korzyści i projekt ministerialny.

### Ewolucja Internetu i Serwisów

Ewolucja technologii: zaczynała się od tekstu (Gopher – protokół z 1991 r. do pobierania plików, przed FTP). Po 4-5 latach (ok. 1993) WWW (World Wide Web, wynalazek Tima Berners-Lee) ożywiło internet stronami. Strony ewoluowały, dodając funkcjonalności, tworząc platformy sprzedażowe jak eBay (1995) czy Amazon (1994 jako księgarnia). Dziś to specjalistyczne firmy, np. Shopify do e-commerce.

[Wstaw zdjęcie: 7.jpg] – Mapa serwisu internetowego, z główną stroną, ofertą, sklepem, blogiem itp. Ilustruje strukturę nowoczesnych stron, ewolucję od prostych do złożonych.

### Profilowanie Użytkowników i Aukcje Reklam

Każdy użytkownik jest "towarem": w 200 ms trwa aukcja profilu do reklam (Real-Time Bidding, RTB). Reklamodawca definiuje profil (np. kobieta 25-35 lat, zainteresowana modą). Broker danych profiluje użytkowników. Aukcja: SSP (Sell-Side Platform) sprzedaje miejsce reklamowe, DSP (Demand-Side Platform) kupuje dla reklamodawcy, DMP (Data Management Platform) zarządza danymi. Cena zależy od dopasowania – wysoka dla idealnego klienta. Kwoty małe (0.005 USD za wyświetlenie), ale skala czyni je znaczącymi.

Profilowanie: baza klientów (CRM) + broker danych tworzy "look-alike" (podobnych do istniejących klientów).

[Wstaw zdjęcie: 8.jpg] – Diagram ustalania profilu look-alike, z reklamodawcą, agencją, DSP i brokerem.

[Wstaw zdjęcie: 9.jpg] – Schemat RTB z przeglądarką, stroną, serwerem reklam, giełdą, DSP i DMP.

[Wstaw zdjęcie: 10.jpg] – Inny schemat giełdy reklam, z SSP, giełdą, DSP, DMP i aukcją.

Dane w zapytaniu: ID użytkownika, płeć, rok urodzenia, IP, lokalizacja, zainteresowania, link strony (z kategorią).

### Synchronizacja Cookies

Po aukcji, ID użytkownika synchronizowane via cookie syncing. SSP żąda sync od DSP via przeglądarkę. Cookies to małe pliki tekstowe przechowywane przez przeglądarkę, używane do śledzenia sesji. RFC 6265 (2011) definiuje standard: Set-Cookie od serwera, Cookie od klienta. Atrybuty: Expires, Max-Age, Domain, Path, Secure, HttpOnly. Problemy: privacy, third-party cookies (z innych domen).

[Wstaw zdjęcie: 11.jpg] – Diagram synchronizacji cookies, z SSP, przeglądarką, DSP i DMP.

[Wstaw zdjęcie: 12.jpg] – Dokument RFC 6265 o HTTP Cookies, abstrakt i spis treści.

Cookies w DNS: RFC 7873 (2016) – DNS Cookies dla bezpieczeństwa transakcji DNS, przeciw DoS i forgery. Lekki mechanizm, tolerancyjny na NAT, anycast.

Dalej, tracking pixels: 1x1 GIF osadzony na stronie, śledzi wizyty (IP, serwis). Przykładowo z Niebezpiecznika. Z 1 pikselem – 2^352 możliwości (44 bajty), z 2 – więcej. Używane do mapowania zachowań.

Wywiad gospodarczy: dane pracowników ujawniają projekty firm. Kupując Big Data, można rekonstruować tajne info taniej niż szpiegostwo tradycyjne.

Serwisy publiczne: raport 2019 o trackerach na stronach rządowych w Europie (Francja, Włochy, UK, Irlandia, Niemcy). Trackery profilują użytkowników szukających info o HIV, ciąży, zdrowiu psychicznym, alkoholizmie, raku. Finansowane z podatków, ale dane idą do Big Tech. Polska: co najmniej 2 serwisy, ale więcej. Temat na pracę dyplomową – raport dla PL.

### Inżynieria Społeczna i Socjotechnika

Inżynieria społeczna: manipulacja ludźmi do ujawniania info. Socjotechnika: techniki wpływu, kiedyś listy, maile, teraz telefony, wkrótce wideo z deepfake (fałszywe wideo AI). Przykład: listy o naruszeniu praw autorskich via BitTorrent (p2p sieć, dwukierunkowa – udostępnianie karane). Firma używa policji do zbierania danych (sygn. 1 Ds. 1180/14, Olsztyn). Podatności w prawie, procedurach, ludziach.

Wideo eksperyment: ludzie podają PESEL, imię matki, PIN pod presją czasu/rivalizacji.

Reguły wpływu (z Cialdiniego "Influence"):

1. Wzajemności: dobro rodzi odwzajemnienie (np. próbki w sklepach).

2. Konsekwencji: zaangażowanie pcha do końca (impuls aktywujący po profilowaniu).

3. Dowodu społecznego: inni tak robią (sondaże, DNA z sawanny – uciekaj z grupą).

4. Sympatii: ulegamy lubianym (aktorzy w reklamach).

5. Autorytetu: posłuszeństwo wyższym (gadające głowy; przełamywać pytaniami).

6. Niedostępności: rzadkie cenniejsze.

7. Wartości: walczymy o cenne.

[Wstaw zdjęcie: 13.jpg] – Slajd z regułami, lista 1-7.

Komunikacja interpersonalna: werbalna (słowa), niewerbalna (gesty, mimika, głos, otoczenie). AI interpretuje niewerbalną (np. Facebook kieruje do pomocy psychicznej). Przykłady: AI w telefonie łączy z poradnią po agresji; Gemini/Grok/Copilot reagują na znęcanie.

Czynnik ludzki: celowy (wirusy, włamania, dezinformacja, SPAM, DDoS) i niecelowy (awarie, błędy konfiguracji). Profile pracowników z Mediarecovery: Aktualizator, Anarchista, etc. – cechy ujawniające ryzyka.

Przykłady błędów: Idea Bank – mail z adresami wszystkich klientów (złe pole CC). BZ WBK phishing (fałszywe maile z linkami do fake stron, proszące o dane karty). Zmiana ustawień w BZ WBK – limit 10k bez autoryzacji, błąd programisty. mBank – tracker Gemius po logowaniu, ryzykujący wyciek danych (np. saldo do sklepów).

KNF atak: pliki infekowane via chińskie serwery.

Analiza ryzyka: ISO 27001 – diagram aktywów (info), zagrożeń, podatności. Wartość info determinuje ataki. Redukcja ryzyka via zabezpieczenia.

Warstwy OSI: zabezpieczać na wszystkich 7 (fizyczna do aplikacji). Tabela usług bezpieczeństwa per warstwa (uwierzytelnianie, poufność, integralność, niezaprzeczalność).

[Wstaw zdjęcie: 14.jpg] – Tabela warstw OSI z usługami bezpieczeństwa.

Końcowa dyskusja: kradzież smartfona z tożsamością cyfrową – blokada via Find My/Google, ale potrzeba drugiego urządzenia. Sugestia: eSIM w zegarku dla redundancji.