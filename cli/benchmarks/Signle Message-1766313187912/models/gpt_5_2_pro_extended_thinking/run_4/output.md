# GPT 5.2 Pro Extended thinking - Run 4

Token count: 16549
Word count: 6225
Character count: 47124

---

Poniższa notatka jest przygotowana według transkrypcji (to ona dyktuje treść) oraz powiązana ze slajdami/zdjęciami z pliku PDF. Slajdy: .
W treści umieszczam znaczniki wstawiania zdjęć w formie: [WSTAW: 01], [WSTAW: 02] itd. Liczba odpowiada kolejności zdjęć/slajdów na wykładzie (czyli stronom 1, 2, 3... w PDF). Jeśli Twoje pliki mają własne nazwy, ale są ponumerowane kolejno, po prostu wstaw odpowiedni plik w miejscu danego znacznika.

UWAGA TECHNICZNA: W jednej odpowiedzi czatu zwykle nie da się fizycznie zmieścić notatki o długości 40000 tokenów. Poniżej dostajesz maksymalnie rozbudowaną część notatki w granicach pojedynczej wiadomości, zachowując układ zgodny z przebiegiem zajęć i kolejnością slajdów. Jeżeli będziesz chciał, dopiszę dalszą część w kolejnych wiadomościach dokładnie w tym samym stylu i z zachowaniem numeracji zdjęć.

---

BIG DATA I PO CO W OGÓLE ZBIERA SIĘ TYLE DANYCH

Na zajęciach punktem wyjścia było stwierdzenie, że „duże ilości danych są dostępne” i że w praktyce istnieją konkretne klasy danych, które są zbierane masowo, bo dają realną przewagę biznesową lub organizacyjną. Żeby zrozumieć resztę wykładu, warto na początku doprecyzować, co prowadzący rozumie przez „duże dane” (Big Data) i jak one różnią się od zwykłych danych.

Big Data w ujęciu praktycznym to nie jest „magiczne hasło”, tylko sytuacja, w której:

1. danych jest tak dużo, że nie da się ich sensownie analizować ręcznie ani w prostych arkuszach,
2. dane przychodzą szybko i ciągle (np. logi z serwisów, kliknięcia, telemetria),
3. dane są różnorodne: tekst, liczby, obrazy, audio, informacje o urządzeniu i sieci,
4. dane są powiązane z zachowaniem ludzi (użytkowników), a więc mają wartość w przewidywaniu zachowań i w sterowaniu zachowaniami (np. reklama, ceny, rekomendacje).

Wykład od razu uziemił temat w praktyce: zbieranie danych nie jest „dla nauki”, tylko jest elementem procesów, które mają zwiększać szybkość działania serwisów, zwiększać skuteczność sprzedaży, zmniejszać koszty, wykrywać błędy i reagować na awarie.

[WSTAW: 01]
Ten slajd pokazuje przykład analizy danych z mediów społecznościowych w formie grafu relacji. Na obrazie widzisz strukturę społeczności (community structure) na Twitterze typu „support network” (sieć wsparcia, układ gwiazdy), gdzie centralne konto (np. konto wsparcia technicznego) jest w środku, a użytkownicy do niego „dopinają się” interakcjami. Jest to wizualny przykład tego, że dane z social mediów da się analizować jako sieć połączeń, a nie jako pojedyncze wpisy. To ważne, bo w Big Data często liczy się nie pojedynczy rekord, tylko wzorzec relacji.

[WSTAW: 02]
Tu jest inny typ struktury: „broadcast network” (sieć nadawcza). W takim układzie węzeł centralny to konto, które publikuje treści do wielu odbiorców, a odbiorcy rzadziej komunikują się między sobą. Ten slajd wiąże się z tym, że feedback można zbierać z różnych „układów społeczności” i w zależności od tego inaczej interpretować dane. Z punktu widzenia wykładu ważne jest: social media i wyszukiwarki nie są tylko kanałem komunikacji, ale są też ogromnym sensorem zachowań zbiorowych.

---

1. DANE DO OPTYMALIZACJI SERWISÓW: SZYBKOŚĆ I RESPONSYWNOŚĆ

Pierwszy bardzo konkretny przykład wykorzystania dużych danych dotyczył optymalizacji serwisów internetowych, czyli tego, jak szybko serwis „odpowiada” użytkownikowi i jak szybko użytkownik dostaje informację.

Żeby to było zrozumiałe bez wcześniejszej wiedzy, trzeba rozdzielić dwie rzeczy:

* szybkość techniczną (ile trwa pobranie danych, renderowanie strony, wykonanie kodu),
* szybkość odczuwaną przez użytkownika (czy użytkownik ma poczucie, że strona działa płynnie i reaguje).

W praktyce serwis zbiera dane o tym, co robi przeglądarka użytkownika, ile czasu zajmuje:

* rozpoczęcie ładowania,
* pobranie kluczowych zasobów,
* wyświetlenie pierwszych elementów,
* moment, w którym strona staje się „interaktywna” (da się kliknąć, przewinąć, wpisać tekst bez zacięć).

To jest przykład telemetrii. Telemetria to automatyczne zbieranie danych o pracy systemu (tu: serwisu) i o tym, jak korzysta z niego użytkownik. Telemetria może obejmować zarówno parametry techniczne (czas odpowiedzi serwera, błędy, przeciążenia), jak i zachowania użytkownika (gdzie klika, gdzie przerywa proces, w którym kroku rezygnuje z zakupu).

Ważny element, który prowadzący podkreślił pośrednio: takie dane zwykle zbiera się hurtowo, bo pojedynczy przypadek niewiele mówi. Dopiero analiza tysięcy lub milionów sesji pokazuje wzorce: np. że użytkownicy na konkretnych urządzeniach mają gorsze czasy, że w konkretnych godzinach serwer się dławi, że pewien element interfejsu powoduje porzucanie koszyka zakupowego.

To jest fundament późniejszych wątków wykładu: skoro potrafimy masowo mierzyć zachowania użytkowników i parametry techniczne, to potrafimy też masowo wpływać na to, co użytkownik zobaczy, ile zapłaci i jaką decyzję podejmie.

---

2. DANE Z SOCIAL MEDIÓW I WYSZUKIWAREK: FEEDBACK DO PRODUKTU, KTÓREGO JESZCZE NIE MA

Drugi przykład dotyczył sprzężenia zwrotnego (feedbacku) z mediów społecznościowych, wyszukiwarek i innych miejsc, gdzie dane są gromadzone od użytkowników. Prowadzący podał praktykę: można robić „bardzo fajną reklamę produktu, którego jeszcze nie ma”, a potem sprawdzać reakcje.

W języku produktowym i marketingowym to jest test popytu. Mechanizm wygląda tak:

1. Firma (albo zespół) tworzy przekaz: reklama, landing page, formularz „zapisz się”, filmik, grafika, hasło.
2. Ten przekaz jest wypuszczany w świat (np. reklamy w social mediach, kampanie w wyszukiwarkach).
3. Zbierane są dane o reakcji: kliknięcia, komentarze, udostępnienia, zapisy, czas oglądania, zapytania o cenę, reakcje negatywne.
4. Na tej podstawie firma ocenia: czy warto produkować, ile produkować, dla kogo, gdzie i w jakiej cenie.

W wykładzie padł ważny szczegół: „możemy określić skalę produkcji i możemy określić również, niejednokrotnie w danym obszarze geograficznym, cenę dla tego produktu”. To pokazuje, że dane są używane nie tylko do decyzji „robić czy nie robić”, ale też do segmentacji rynku.

Segmentacja w prostych słowach to dzielenie odbiorców na grupy, które różnią się potrzebami i wrażliwością na cenę. Obszar geograficzny jest najprostszą cechą, bo da się go wywnioskować choćby z IP, ustawień języka, lokalizacji telefonu, adresu dostawy. Jeżeli widzimy, że w jednym regionie ludzie klikają, ale narzekają na cenę, a w innym regionie klikają i kupują bez oporu, to można dynamicznie ustawić różne poziomy cen.

Prowadzący podkreślił też, że jeśli produkt już powstał, to feedback służy do „nadzorowania czasu życia” produktu, szczególnie gdy jest on powiązany z oprogramowaniem i błędami w oprogramowaniu.

Tu wchodzimy w temat cyklu życia oprogramowania.

---

3. DLACZEGO OPROGRAMOWANIA NIE DA SIĘ „PRZETESTOWAĆ W 100%” I PO CO JEST FEEDBACK PO WDROŻENIU

Prowadzący powiedział wprost: „Gdyby oprogramowanie miało być w 100% przetestowane, to nigdy by nie opuściło serwisu”. To jest klasyczne spostrzeżenie z inżynierii oprogramowania, ale na wykładzie zostało połączone z bezpieczeństwem.

O co chodzi? Każde większe oprogramowanie ma ogromną liczbę możliwych stanów i kombinacji:

* różne urządzenia, różne przeglądarki, różne systemy,
* różne dane wejściowe,
* różne kolejności kliknięć i przerwań,
* różne warunki sieciowe (szybki internet, wolny internet, zrywanie połączenia),
* interakcje z innymi usługami (np. płatności, logowanie zewnętrzne, mapy, analityka).

Testy mogą pokryć duży fragment rzeczywistości, ale zawsze zostają przypadki brzegowe. Co gorsza, część błędów ujawnia się dopiero w skali, gdy system jest obciążony tysiącami użytkowników.

W kontekście wykładu najważniejsze było rozróżnienie:

* „niedokładności” (błędy funkcjonalne, awarie, zwieszki),
* „podatności” (luki bezpieczeństwa, które mogą zostać wykorzystane do ataku).

Prowadzący zwrócił uwagę, że podatności związane z bezpieczeństwem często ujawniają się dopiero w trakcie cyklu życia oprogramowania. To znaczy: nawet jeśli wdrożenie przeszło testy, później ktoś może znaleźć lukę, albo luka może zostać ujawniona przez zmianę środowiska (np. nowa wersja biblioteki, nowy sposób ataku).

Dlatego zbieranie feedbacku po wdrożeniu daje możliwość „wcześniejszego zareagowania”, zwłaszcza na błędy krytyczne, które klient odczuwa. Prowadzący podał przykłady:

* degradacja jakości podzespołów urządzenia (w sprzęcie),
* błędy powodujące zawieszanie się urządzenia (w systemie lub aplikacji).

W praktyce wygląda to tak, że system zbiera:

* raporty awarii (crash reports),
* logi zdarzeń,
* informacje o wersji oprogramowania,
* czas i okoliczności awarii,
* czasem fragmenty danych diagnostycznych.

To znów wiąże się z tematem danych: telemetryczne dane diagnostyczne są bardzo wartościowe, bo pozwalają naprawiać problemy szybciej, ale jednocześnie mogą zawierać informacje wrażliwe. W dobrze zaprojektowanym systemie telemetria powinna być minimalna (zbieramy to, co potrzebne), zabezpieczona (szyfrowanie, kontrola dostępu) i zgodna z prawem oraz polityką prywatności.

---

4. WYSZUKIWANIE PO OBRAZIE: YANDEX, GOOGLE I OGÓLNIE „DANE W FORMIE ZDJĘĆ”

Prowadzący przeszedł od danych tekstowych i transakcyjnych do danych obrazowych. Wspomniał, że wyszukiwarki takie jak Yandex mogą być użyteczne do wyszukiwania według zdjęć: na podstawie obiektu na zdjęciu można wyszukiwać inne obrazy w sieci.

Ważne jest tu proste wyjaśnienie: internetowe wyszukiwarki obrazów działają dlatego, że zdjęcia są indeksowane. Indeksowanie to proces, w którym system:

* pobiera obraz,
* wylicza jego cechy (tzw. „embeddingi”, deskryptory, wektory cech),
* zapisuje te cechy w indeksie, żeby potem szybko porównać z innymi.

Kiedy użytkownik wrzuca zdjęcie do wyszukiwarki, wyszukiwarka nie porównuje „piksel do piksela” wszystkich obrazów (bo to byłoby za wolne), tylko porównuje podobieństwo cech. Dzięki temu może znaleźć obrazy:

* identyczne,
* bardzo podobne (ten sam obiekt w innym ujęciu),
* powiązane tematycznie (np. ten sam produkt, ale w innym kolorze).

Prowadzący dodał, że podobnie działa wyszukiwanie obrazem w Google. Wniosek dydaktyczny był prosty: to „już jest dostępna możliwość wykorzystania danych” i to nie jest przyszłość, tylko teraźniejszość.

[WSTAW: 03]
Ten slajd pokazuje hasło „BIG DATA - DARPA - algorytm przeszukiwania zdjęć wg. cech” i wizualizację wyników grupowania obrazów. To jest ilustracja tego, że obraz może być traktowany jako dane, z których wydobywa się cechy, a potem te cechy służą do wyszukiwania i klasyfikacji. Na zajęciach to było spięte z przykładami Yandex i Google, czyli komercyjnymi wdrożeniami podobnej idei.

Z punktu widzenia bezpieczeństwa i prywatności warto dopowiedzieć (żeby temat był zrozumiały): wyszukiwanie po obrazie oznacza, że zdjęcie może ujawnić więcej niż użytkownik myśli. Jeśli na zdjęciu jest np. twarz, budynek, numer rejestracyjny, charakterystyczny przedmiot, wnętrze mieszkania, to system może zidentyfikować powiązania. Dlatego zdjęcia są „bogatym” nośnikiem danych, często wrażliwszym niż tekst.

---

5. DANE A SYSTEM PODATKOWY: JPK I PRZEJŚCIE OD RAPORTOWANIA OKRESOWEGO DO „CZASU RZECZYWISTEGO”

Następny blok wykładu przeszedł do danych w administracji skarbowej. Prowadzący zaznaczył, że slajd był robiony w okolicach 2018-2019 i że „czas go już zmienić”. To jest ważne, bo pokazuje, że systemy państwowe też ewoluują pod wpływem danych.

Punktem wyjścia był Jednolity Plik Kontrolny (JPK). JPK to standaryzowany zestaw danych księgowych i podatkowych, który firmy mogą (albo muszą) przekazywać organom podatkowym w ujednoliconej strukturze. W praktyce JPK to plik (najczęściej w formacie XML), który zawiera szczegółowe informacje o fakturach, VAT, księgach, magazynie itd. Ideą jest automatyzacja kontroli: zamiast przeglądać papiery ręcznie, system może analizować struktury danych.

[WSTAW: 04]
Ten slajd pokazuje listę struktur JPK oraz zakres podmiotów zobowiązanych. Widzisz tam m.in. JPK_KR (księgi rachunkowe), JPK_WB (wyciągi bankowe), JPK_MAG (magazyn), JPK_VAT (ewidencja VAT), JPK_FA (faktury), JPK_PKPIR (podatkowa księga przychodów i rozchodów), JPK_EWP (ewidencja przychodów), JPK_SF (sprawozdania finansowe) oraz warianty związane z deklaracjami VAT. Dla notatki ważne jest nie tyle zapamiętanie skrótów, co zrozumienie konsekwencji: państwo dąży do tego, żeby dane o przepływie pieniędzy i towarów były w formie nadającej się do automatycznej analizy.

Prowadzący wskazał mankament „wczorajszego” podejścia: JPK był wysyłany raz na miesiąc. To znaczy, że organy podatkowe dostawały dane z opóźnieniem i nie miały wglądu w czasie rzeczywistym. A brak weryfikacji w czasie rzeczywistym oznacza większe pole do nadużyć (np. karuzele VAT, fikcyjne faktury), bo kontrola jest po fakcie.

To doprowadziło do powstania systemu, który prowadzący nazwał: KSeF (Krajowy System e-Faktur). W ujęciu wykładu kluczowa była cecha: faktura ma być wysyłana do systemu w czasie rzeczywistym, „w momencie kliknięcia faktury”, a system ministerstwa ma mieć możliwość wglądu i zestawiania powiązań między fakturami i przepływem towarów. Intencja: uszczelnienie systemu.

Żeby zrozumieć, dlaczego to jest rewolucja, trzeba ująć różnicę tak:

* model miesięczny: firma działa, wystawia faktury, a państwo dowiaduje się z opóźnieniem,
* model ciągły: państwo ma strumień danych niemal na bieżąco.

W modelu ciągłym rośnie potencjał analityczny: system może automatycznie wykrywać podejrzane schematy, korelować dane między firmami, szybciej reagować.

Jednocześnie rośnie skala danych w administracji. To jest ważny motyw wykładu: duże dane nie są domeną tylko Big Techów i reklam. Państwo też buduje „duże bazy” i mechanizmy analityczne.

---

6. „JUTRO MOŻE NAS ZASKOCZYĆ”: DANE Z ZAKUPÓW, E-PARAGON I POTENCJALNE INTERPRETACJE PODATKOWE

Prowadzący zrobił intelektualny skok: skoro istnieje coraz pełniejsza integracja danych o zakupach (paragony, faktury, systemy kasowe, konta klienta, programy lojalnościowe), to „jutro” może polegać na tym, że dane zakupowe i dane o tożsamości podatnika zleją się w jedną, bardzo szczegółową całość.

Tu padł przykład, który był celowo prowokacyjny: dwaj klienci A i B kupują czekoladę, ale jeden z nich jest uprzywilejowany (np. w programie lojalnościowym, na podstawie profilu, na podstawie zgody marketingowej) i dostaje produkt taniej o 4 złote. Klient A płaci 6 zł, klient B płaci 10 zł.

Prowadzący zaznaczył, że 6 lat temu nie przewidywał konkretnych cen, ale idea korelacji ceny z profilem klienta zaczyna się realizować. Istota przykładu: różnicowanie ceny nie musi wynikać z obiektywnej różnicy kosztów, tylko z różnicy w danych o kliencie i w „wartości klienta” dla sprzedawcy.

Następnie prowadzący dołożył kolejny element: w okresie styczeń-luty-marzec-kwiecień klient zobaczył na koncie rozliczenia PIT. W sensie logicznym: żeby dostać usługę lub korzyść (tańszy produkt), klient „musiał sprzedać swoje dane” albo wykonał pracę. W tej narracji rabat 4 zł jest zapłatą za dane.

To prowadzi do hipotetycznej interpretacji: jeśli system podatkowy widzi bardzo szczegółowo paragony i ich powiązanie z tożsamością, ktoś może uznać, że rabat uzyskany w zamian za dane jest formą przychodu (bo klient „zarobił” na sprzedaży danych). Prowadzący podkreślał, że to jest „jutro”, czyli scenariusz potencjalny, a nie obowiązujące rozstrzygnięcie.

[WSTAW: 05]
Ten slajd pokazuje dokładnie tę konstrukcję: cena 10 zł i 6 zł, oraz dopisek o korekcie PIT klienta A o 4 zł jako „dodatkowy przychód” wynikający z pozyskanych (sprzedanych) danych. Jest też obraz formularza PIT jako symbolu „połączenia zakupów z podatkami”. Slajd jest ilustracją tezy o możliwej przyszłej interpretacji, a nie potwierdzeniem, że to już działa w prawie.

Ważne doprecyzowanie, żeby nie było nieporozumienia: prowadzący pokazał mechanizm myślowy, który jest logicznie spójny, jeśli przyjmie się założenie, że „dane są towarem” i że „rabat jest zapłatą”. Natomiast kwestia prawna, czy i kiedy państwo mogłoby to kwalifikować jako przychód, zależy od przepisów i interpretacji. Na wykładzie to było użyte jako przykład tego, jak daleko może sięgać analityka państwa, gdy dane stają się granularne (ziarniste, szczegółowe).

Prowadzący dodał też, że gdyby rabat był dla wszystkich klientów bez warunków, to trudniej byłoby „zahaczyć” to podatkowo, bo nie ma wtedy powiązania rabatu z zachowaniem polegającym na udostępnieniu danych. Natomiast jeśli rabat jest warunkowy (np. zgoda marketingowa, aplikacja lojalnościowa, skanowanie paragonów, personalizacja), powiązanie staje się bardziej czytelne.

W tym miejscu padła też uwaga, że klient w 99% nie będzie świadomy, co to oznacza. Sens dydaktyczny: jako przyszła kadra techniczna macie „trzymać rękę na pulsie”, bo technologie zmieniają relacje między danymi a władzą (państwową lub korporacyjną).

---

7. E-PARAGON I WALKA O DANE: DLACZEGO PARAGON JEST CENNY

Prowadzący wspomniał o e-paragonie i o „targach” (sporach) wokół niego. Powód sporów: dane z paragonów są bezcenne dla banków, marketów, firm sprzedażowych i dla Ministerstwa Finansów. Padło też stwierdzenie, że państwo mogłoby te dane sprzedawać hurtowo dużym Big Techom.

Kluczowym elementem jest zrozumienie, co dokładnie daje paragon w świecie danych. Paragon (papierowy lub elektroniczny) to:

* lista produktów (co kupiono),
* czas zakupu,
* miejsce zakupu (sklep, lokalizacja),
* kwoty,
* czasem forma płatności,
* powiązanie z programem lojalnościowym, aplikacją, numerem telefonu, kartą.

Jeśli paragon da się powiązać z konkretną osobą, to jest to bardzo precyzyjny zapis preferencji, nawyków, stylu życia. Nawet bez nazwisk, same wzorce zakupowe mogą identyfikować osobę (np. po stałych zakupach w konkretnych godzinach i konkretnych miejscach).

[WSTAW: 06]
Ten slajd opisuje e-paragon jako „nowoczesną i bezpieczną usługę e-administracji” oraz projekt resortów. Pada tam też zdanie, że „Ministerstwo Finansów nie będzie śledziło procesu przesyłania e-paragonu klientowi” i że klient ma wybór: papierowy czy elektroniczny. W kontekście wykładu ten slajd jest kontrastem: oficjalny opis mówi o wygodzie i bezpieczeństwie, a prowadzący wskazuje, że w tle jest walka o dane i ich wartość rynkową. Dla notatki ważne jest rozróżnienie „deklaracji” od „efektów ubocznych”: nawet jeśli proces przesyłania nie jest śledzony, sam fakt powstania danych i ich centralizacja tworzą potencjał analityczny.

Prowadzący zwracał uwagę na „ziarnistość” danych: im bardziej szczegółowe dane, tym więcej można z nich wyczytać i tym drożej można je sprzedać. Ziarnistość oznacza, jak drobne są obserwacje. Przykład: wiedzieć, że ktoś kupuje „słodycze” raz w tygodniu to jedna ziarnistość. Wiedzieć, że kupuje konkretną markę czekolady, w konkretny dzień, w konkretnym sklepie, zawsze po godzinie 21:00, i że robi to razem z zakupem alkoholu lub leków, to ziarnistość o wiele większa i bardziej wrażliwa.

---

8. EWOLUCJA INTERNETU: OD TEKSTU DO PLATFORM I „WŁASNYCH BYTÓW”

Wykład przeszedł do historycznego tła, ale nie po to, żeby robić historię internetu, tylko żeby pokazać, jak rośnie skala funkcjonalności i jak to generuje nowe źródła danych.

Prowadzący wspomina swoje początki: najpierw był tekst. Pojawił się Gopher (stary protokół i system nawigowania po zasobach tekstowych), potem pojawiło się WWW (World Wide Web) i nastąpiło ożywienie. Strony zaczęły „pączkować” w zakresie funkcjonalności, a te funkcjonalności zaczęły się rozwijać tak intensywnie, że powstały osobne byty: całe platformy sprzedażowe jako osobne firmy, wyspecjalizowane w czymś, co kiedyś było „dodatkiem do zwykłej strony”.

Warto doprecyzować pojęcie „platforma” w tym kontekście: platforma to nie pojedyncza strona, tylko ekosystem, w którym:

* jest wielu sprzedawców i wielu kupujących,
* platforma pośredniczy, gromadzi dane, organizuje płatności,
* platforma ustala reguły, ma mechanizmy rankingów, reklam, rekomendacji.

Wraz z tym rośnie ilość danych, bo platforma widzi zachowania wielu stron rynku.

[WSTAW: 07]
Slajd pokazuje schematycznie „serwisy w sieci” jako strukturę strony: różne podstrony i ścieżki użytkownika. To ilustracja prostej prawdy: nawet mała strona to sieć przejść i decyzji, które da się mierzyć. Każde kliknięcie i każda ścieżka to dane. Kiedy strony ewoluują w platformy, tych ścieżek i danych jest wielokrotnie więcej.

---

9. UŻYTKOWNIK JAKO TOWAR: AUKCJA PROFILU W 200 MILISEKUND

W tym miejscu wykład wszedł w mocne stwierdzenie: „każdy z nas wchodząc na stronę, jest towarem”. Prowadzący opisał mechanizm reklamowy, w którym w około 200 milisekund trwa aukcja naszego profilu, żeby dobrać reklamę.

Żeby to zrozumieć bez znajomości branży reklamowej, trzeba rozłożyć ten proces na role:

Reklamodawca: firma, która chce, żeby użytkownik zobaczył reklamę (np. sklep, bank, producent). Reklamodawca określa, jaki profil użytkownika jest dla niego wartościowy (np. wiek, zainteresowania, lokalizacja, zamiar zakupu).

Broker danych: podmiot, który gromadzi dane o użytkownikach i tworzy profile. Dane mogą pochodzić z wielu źródeł: stron, aplikacji, zakupów, programów lojalnościowych. Broker sprzedaje lub udostępnia te profile w ekosystemie reklam.

Aukcja w czasie rzeczywistym (RTB, Real-Time Bidding): moment, w którym systemy reklamowe decydują, która reklama ma się wyświetlić konkretnemu użytkownikowi na konkretnej stronie. Aukcja jest automatyczna: komputery „licytują” możliwość pokazania reklamy.

Prowadzący podał liczby: pojedyncza transakcja może być warta bardzo mało, rzędu 0,005 dolara, ale skala (liczba odsłon i kliknięć) powoduje, że dla serwisu to jest istotny przychód.

Sedno: żeby aukcja miała sens, muszą zostać zestawione dwa zbiory:

* „baza klientów” lub odwiedzających (czyli identyfikatory użytkowników i ich profile),
* wymagania reklamodawców (kto jest dla nich atrakcyjny).

Jeśli dopasowanie jest bardzo dobre, cena rośnie. Jeśli dopasowanie słabsze, cena spada. Jeśli kilku reklamodawców walczy o tę samą osobę, cena rośnie. 200 ms wystarcza, bo to robią systemy informatyczne, a nie ludzie.

[WSTAW: 08]
Ten slajd pokazuje budowę profilu „look-alike” (podobnego do poszukiwanego klienta). To działa tak: reklamodawca ma jakąś bazę swoich klientów (CRM, baza relacji z klientem) i chce znaleźć w internecie ludzi „podobnych” do tych klientów. Platformy reklamowe i brokerzy danych tworzą więc profil cech, który potem jest używany w aukcjach. Na slajdzie widać połączenia między reklamodawcą, agencją, platformami (DSP) i danymi (broker, CRM). To wizualizuje tezę prowadzącego, że nasze profile są towarem, bo są używane w mechanizmach dopasowania.

[WSTAW: 09]
Slajd „200 milisekund w sieci” pokazuje drogę zapytania reklamowego od użytkownika (przeglądarka) przez serwis (wydawcę) do elementów rynku reklamy (np. SSP). To jest ilustracja, że w tle zwykłego wejścia na stronę uruchamia się dodatkowy, bardzo szybki proces negocjacji reklam.

[WSTAW: 10]
To kluczowy slajd o RTB. Jest na nim opis, jakie dane idą w zapytaniu na giełdę reklam: identyfikator użytkownika, płeć, rok urodzenia, IP, lokalizacja, zainteresowania, link ujawniający stronę źródłową albo treść wyszukiwania, która doprowadziła na stronę, oraz kategoria strony. To jest praktyczne rozwinięcie tego, co prowadzący mówił w transkrypcji: że do dopasowania reklamy wykorzystywana jest konkretna paczka informacji. Slajd pokazuje też elementy ekosystemu: SSP, giełda reklam, DSP, DMP.

[WSTAW: 11]
Ten slajd rozszerza ekosystem o kolejne role: agencja mediowa, broker danych, platforma zarządzania danymi (DMP), platforma popytu (DSP), platforma podaży (SSP) i reklamodawca. W notatce ważne jest zrozumienie, że nie ma „jednego podmiotu”, który wszystko robi. Jest łańcuch, a dane przepływają między elementami. To zwiększa ryzyko, bo im więcej podmiotów dotyka danych, tym trudniej kontrolować, gdzie one trafiają i jak są łączone.

W tym miejscu prowadzący wprowadził praktyczną poradę: ciasteczka (cookies) wspomagają ten proces i warto je czyścić, ograniczać pamięć przeglądarki, nie trzymać dodatkowych kart. Jednocześnie padło realistyczne zastrzeżenie: to nie „uwalnia” użytkownika, bo strony mogą się nie wyświetlać albo atakować okienkami, które zmuszają do poluzowania ustawień.

To wprowadza temat cookies, a potem temat cookies w DNS, i temat „pikseli śledzących”.

---

10. CIASTECZKA (COOKIES): CO TO JEST I CZEMU SĄ KLUCZOWE W „SPRZEDAŻY UŻYTKOWNIKA”

Ciasteczko (cookie) w prostych słowach to mały fragment danych zapisany w przeglądarce, który pozwala serwisowi rozpoznać użytkownika przy kolejnych wizytach. Pierwotnie cookies miały sens czysto techniczny: HTTP (protokół web) jest bezstanowy, czyli każda prośba jest „oddzielna”. Ciasteczka pozwalają robić sesje logowania, pamiętać koszyk, preferencje.

Problem polega na tym, że cookies zostały użyte do śledzenia między stronami (tzw. third-party cookies, ciasteczka stron trzecich). Jeśli na stronie A jest element z domeny reklamowej X, to X może zapisać cookie. Potem na stronie B jest element z domeny X i X znów widzi cookie. W ten sposób X widzi, że ta sama przeglądarka odwiedza A i B, i buduje profil.

Prowadzący mówił też o synchronizacji danych po transakcji: po aukcji następuje synchronizacja brokera danych i cookies, update jest ciągły. To znaczy, że to nie jest jednorazowe dopasowanie, tylko stały proces doskonalenia profilu.

[WSTAW: 12]
Slajd „Synchronizowanie ciasteczek (Cookie Syncing / Matching)” pokazuje mechanizm: po zakończonej licytacji identyfikator użytkownika trafia do zwycięzcy (np. DSP), dzięki czemu DSP może rozpoznać użytkownika w kolejnych licytacjach. Na slajdzie widać przepływ: SSP inicjuje „zadanie cookie sync” przez przeglądarkę, a w tle DSP i DMP kojarzą identyfikatory. To jest techniczne rozwinięcie zdania prowadzącego o „ciągłym update”.

W transkrypcji padło odniesienie do RFC 2965 jako opisu używania cookies w HTTP. Warto to doprecyzować: RFC to dokument standaryzacyjny (Request for Comments) publikowany w środowisku internetowym (IETF). Jest to formalny opis, jak coś ma działać na poziomie protokołów.

[WSTAW: 13]
Na tym slajdzie jest pokazany dokument RFC 6265 (HTTP State Management Mechanism), który zastąpił (obsoletes) RFC 2965. Slajd jest ilustracją: cookies są zdefiniowane w standardach, to nie jest „jakiś hack”. Jednocześnie standard sam wskazuje na problemy prywatności i bezpieczeństwa. Dla notatki ważne jest: skoro cookies są standardem, to są wszechobecne, a ich nadużycia są skutkiem biznesowych modeli, nie „błędu technicznego”.

Prowadzący dodał ciekawy i ważny punkt: cookies to nie tylko HTTP. Cookies mogą być „osadzane” również w DNS.

---

11. DNS I „DNS COOKIES”: DLACZEGO SAMO WPISANIE NAZWY STRONY TO JUŻ JEST ŚLAD

Żeby zrozumieć ten fragment wykładu, trzeba wyjaśnić DNS. DNS (Domain Name System) to system, który tłumaczy nazwy domen (np. example.com) na adresy IP (np. 93.184.216.34). Komputer w sieci komunikuje się po IP, ale człowiek używa nazw. Gdy wpisujesz nazwę w przeglądarce, urządzenie pyta serwer DNS: „jaki IP ma ta nazwa?”. Dopiero potem łączy się z właściwym serwerem.

Prowadzący pyta retorycznie: „Zdarzyło się państwu wpisać nazwę serwera zamiast numeru IP serwera? Jeżeli wpisujecie nazwę serwera, to na pewno odwiedzacie DNS, który osadza ciasteczka.” To zdanie jest celowo mocne, bo ma pokazać, że śledzenie może się dziać na poziomie infrastruktury, nie tylko na poziomie strony.

W standardach istnieje pojęcie „DNS Cookies” i ma ono swoją pierwotną funkcję: zwiększanie bezpieczeństwa transakcji DNS i ochrona przed pewnymi atakami (np. spoofing, cache poisoning). Mechanizm cookies w DNS działa inaczej niż w HTTP, ale efekt jest podobny: jest element identyfikujący i powtarzalny, który może być użyty do rozpoznawania sesji lub klienta w rozmowie DNS.

[WSTAW: 14]
Ten slajd pokazuje dokument RFC 7873 „Domain Name System (DNS) Cookies” (maj 2016). Slajd mówi: to jest standard. Ważne w kontekście wykładu jest to, że nawet jeśli cel standardu jest bezpieczeństwowy, to w praktyce każdy mechanizm identyfikacji może stać się elementem śledzenia, jeśli ktoś go tak użyje lub jeśli dane z różnych miejsc zostaną skorelowane.

[WSTAW: 15]
Na slajdzie jest Wireshark (narzędzie do podsłuchiwania i analizy ruchu sieciowego) i pokazany fragment, w którym w pakietach DNS widać „cookie” jako długi ciąg binarny/alfanumeryczny. Prowadzący mówi: „tu macie wyszczególnioną część ciasteczka, ten długi binarny ciąg”. To jest dowód empiryczny: to nie jest teoria, to widać w ruchu.

W tym miejscu warto dopowiedzieć logicznie, co z tego wynika. Jeśli ktoś ma wgląd w Twój ruch DNS (np. operator, dostawca usługi DNS, urządzenie w sieci firmowej), to widzi:

* jakie domeny próbujesz odwiedzić,
* kiedy to robisz,
* jak często,
* czasem z jakiego urządzenia.

Nawet jeśli sama strona jest szyfrowana (HTTPS), DNS często bywa słabszym ogniwem (chyba że używa się mechanizmów typu DoH/DoT, ale to już szczegóły). Prowadzący później wspomniał o wyciekach DNS przy VPN, co spina się z tym fragmentem.

---

12. PIKSEL ŚLEDZĄCY 1x1: MINIMALNY OBRAZEK, MAKSYMALNY ŚLAD

Prowadzący podał przykład „niezależnych obiektów” osadzanych w stronach, aby weryfikować użytkownika poza standardowymi trackerami. Konkretny przykład: piksel 1x1, niewidoczny GIF, standard 89a, 44 bajty.

Żeby to zrozumieć: przeglądarka, wczytując stronę, wczytuje też wszystkie zasoby w niej osadzone (obrazy, skrypty, czcionki). Jeśli w kodzie strony jest obrazek z innej domeny (np. domeny trackera), to przeglądarka pobiera ten obrazek, a serwer trackera widzi żądanie. W tym żądaniu jest:

* adres IP użytkownika,
* nagłówki przeglądarki (np. User-Agent),
* czas,
* często referer, czyli informacja, z jakiej strony pochodzi żądanie,
* ewentualne identyfikatory w URL.

Nawet jeśli obrazek ma 1x1 i nic nie wnosi wizualnie, to wnosi telemetrię: „użytkownik otworzył stronę, z tego IP, o tej godzinie, w tym kontekście”.

Prowadzący powiedział, że na 44 bajtach mamy 44*8 możliwości, co zinterpretował jako możliwość kodowania pewnych informacji. W praktyce URL i parametry zapytania mogą kodować znacznie więcej informacji niż sam plik GIF. Natomiast główna idea wykładu była taka: nawet minimalny obiekt może być nośnikiem identyfikacji i sygnałem telemetrycznym.

Kluczowy element anegdoty: prowadzący znalazł taki piksel na stronie Niebezpiecznika. Wybrał to celowo, bo Niebezpiecznik często ostrzega przed telemetrią i trackingiem, więc sprawdził, „czy jest czysty”. Okazało się, że jest osadzony element telemetryczny, który w ostrzeżeniach nie był uwzględniony.

[WSTAW: 16]
Slajd pokazuje zrzut narzędzia developerskiego / analizy zasobów, gdzie widać listę domen, które ładują się wraz ze stroną (m.in. connect.facebook.net, stats.g.doubleclick.net, static.cloudflareinsights.com). Po prawej widać metadane pobranego pliku GIF: rozmiar 44 bajty, format GIF 89a, szerokość 1 piksel, wysokość 1 piksel. To jest wizualny dowód na istnienie „tracking pixel” i na to, że jest on niewidoczny, ale generuje ruch.

Prowadzący rozwinął, że mając dwa piksele, można zwiększyć „liczbę binarną obsługiwanych serwisów” i w zasadzie użyć tego do mapowania, które części strony użytkownik odwiedza. W praktyce mechanizmy śledzenia zachowania w obrębie strony działają często przez zdarzenia JavaScript (scroll, klik, czas), ale piksele też mogą służyć jako proste znaczniki wejścia w konkretne sekcje.

Najważniejszy wniosek prowadzącego był jednak inny: pracownicy firm są też osobami prywatnymi i w czasie pracy szukają rozwiązań problemów w internecie. To oznacza, że aktywność przeglądania może zdradzać, nad czym firma pracuje. Jeśli ktoś kupi hurtowy zbiór danych o tym, jakie strony odwiedzają pracownicy konkretnej firmy (albo konkretnego obszaru IP, albo osób o określonych profilach), może odtworzyć projekty, którymi się zajmują. Prowadzący nazwał to wprost: narzędzie do „wywiadu gospodarczego”. I podkreślił, że kiedyś trzeba było wysyłać człowieka, a teraz wystarczy kupić dane.

To jest bardzo ważne połączenie w całym wykładzie: tracking nie dotyczy tylko reklam. Te same dane mogą służyć do rozpoznawania projektów, zainteresowań, słabości, trendów w firmach i instytucjach. Dane stają się „warstwą wywiadowczą” nałożoną na społeczeństwo.

---

13. TRACKERY NA SERWISACH PUBLICZNYCH: PARADOKS „FINANSUJEMY SWOJE WŁASNE PROFILOWANIE”

Prowadzący powiedział, że jest rozdźwięk logiczny: serwisy publiczne finansowane z pieniędzy publicznych wykonują telemetrię na obywatelach w zakresie tego, co ich interesuje. Wspomniał o raporcie z 2019 roku, w którym prześledzono kraje w Europie i sprawdzono, jakie trackery są podpięte do serwisów publicznych.

Dwa ważne elementy:

* Polska była w raporcie słabo reprezentowana (znaleziono tylko dwa serwisy), co prowadzący uznał za nieprawdę, bo w rzeczywistości jest tego więcej. To pokazuje problem metodologii i pokrycia, ale też sugeruje, że temat jest u nas niedoszacowany.
* Trackery na serwisach publicznych oznaczają, że dane o obywatelach mogą trafiać do podmiotów komercyjnych, mimo że serwis jest „państwowy”. Innymi słowy: obywatel wchodzi po informację publiczną, a przy okazji jego zachowanie jest profilowane i monetyzowane.

[WSTAW: 17]
Slajd pokazuje listę domen śledzących i firm śledzących użytkowników na stronach rządowych i zdrowotnych (na dole jest podpis w stylu „ALL VERIFIABLE COMPANIES THAT TRACK USERS ACROSS BOTH GOVERNMENT AND HEALTH SERVICE WEBSITES”). To ilustracja tezy o skali zjawiska: to nie są pojedyncze przypadki, tylko ekosystem.

Prowadzący zwrócił uwagę na aspekt „złoża złota XXI wieku”: dane o użytkownikach są czymś, o co walczą Big Techy i o co walczą państwa. W tej narracji my (użytkownicy) jesteśmy złożem, które ktoś chce tanio wyeksploatować.

Na slajdach i w wypowiedzi prowadzącego pojawił się też szczególnie wrażliwy wątek: jakie treści były na tych serwisach publicznych, które miały trackery. Wymieniono tematy: HIV, ciąża, problemy psychiczne, alkoholizm, rak. To są informacje delikatne, bo ujawniają stan zdrowia lub obawy zdrowotne.

[WSTAW: 18]
Slajd pokazuje przykładowe zapytania/tematy na stronach publicznych w różnych krajach (UK, Irlandia, Hiszpania, Francja, Włochy, Niemcy) dla kategorii: HIV, Pregnancy, Mental Illness, Alcoholism, Cancer. Widać konkretne przykłady pytań typu „I have HIV, now what?” albo „I am pregnant, what do I do?”, „What are the signs of mental illness?”, „I have cancer, now what?”. To wizualizuje sedno problemu: samo wejście na stronę i czytanie takich treści może ujawniać bardzo prywatne informacje, a trackery mogą tworzyć profil „osoba interesuje się HIV” albo „osoba szuka informacji o depresji poporodowej”.

Prowadzący podsumował to stwierdzeniem, że „nasza ziemia się skurczyła” i dostęp do danych jest bardzo prosty. Innymi słowy: bariera dostępu do informacji o ludziach dramatycznie spadła.

Warto dopowiedzieć, żeby to było w pełni zrozumiałe: nawet jeśli tracker nie zna Twojego imienia i nazwiska, może znać identyfikator reklamowy, cookie, IP, zestaw cech. A potem, przez łączenie baz („te bazy ze sobą rozmawiają”), może nastąpić dołączenie danych osobowych. Prowadzący mówił o tym wcześniej w kontekście reklam: wystarczy raz się „wysypać” prawdziwymi danymi, a komplet danych może zostać dosłany.

---

14. INŻYNIERIA SPOŁECZNA I SOCJOTECHNIKA: KANAŁY SIĘ ZMIENIAJĄ, MECHANIZM TEN SAM

Po wątku danych prowadzący przeszedł do inżynierii społecznej (social engineering). Kluczowa teza: socjotechnika była zawsze, tylko zmieniły się kanały. Kiedyś były listy papierowe, potem e-maile, teraz rozmowy telefoniczne, a „za chwilę” wideo w czasie rzeczywistym, gdzie obraz i dźwięk mogą być manipulowane tak, żeby ofiara widziała np. córkę lub syna, choć to nie oni.

W tym miejscu prowadzący odniósł się do współczesnych możliwości technicznych: modyfikacja obrazu w czasie rzeczywistym dzięki mocy kart graficznych. Wspomniał też o reklamach z udziałem znanej osoby (w transkrypcji padło nazwisko), jako sygnał tego, że manipulacje wizerunkowe już krążą w przestrzeni publicznej.

Następnie prowadzący pokazał, że ataki socjotechniczne zwykle próbują wyłączyć uwagę na szczegóły, a do tego służy presja czasu. W liście papierowym było „7 dni”. W telefonie presja czasu jest natychmiastowa: dzwonią po to, żeby ofiara nie zdążyła się zastanowić.

[WSTAW: 19]
Slajd pokazuje fragment pisma „Lex Superior” z nagłówkiem „Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O.” oraz „Przedsądowe wezwanie do zapłaty...”. Zaznaczona jest kwota 750 PLN i termin 7 dni. To bezpośrednio ilustruje mechanizm presji czasu oraz użycie formalnego języka.

Prowadzący zwrócił uwagę na detal: „Kancelaria Prawa Własności Intelektualnej” jest nazwą dźwiękonaśladowczą, która ma uwiarygodnić działanie. Jednocześnie to jest „spółka z o.o.”, czyli forma prawna, która sama w sobie nie oznacza żadnego szczególnego autorytetu. Wniosek: nazwa i forma mają brzmieć poważnie, żeby odbiorca nie analizował.

Prowadzący poszedł dalej i sprawdził elementy pisma. Sprawa dotyczyła sieci BitTorrent.

Żeby to było jasne: BitTorrent to protokół wymiany plików typu P2P (peer-to-peer). W P2P użytkownicy wymieniają fragmenty pliku między sobą, a nie pobierają wszystko z jednego serwera. Kluczowa różnica względem „zwykłego pobierania” jest taka, że BitTorrent działa dwukierunkowo: często, pobierając, jednocześnie udostępniasz (wysyłasz) fragmenty pliku innym. I to udostępnianie może być traktowane jako rozpowszechnianie, co w kontekście praw autorskich może rodzić konsekwencje.

Prowadzący powiedział: „jednokierunkowo jak ściągamy, to nic nam nie grozi, natomiast niestety ta sieć działa dwukierunkowo”. To jest uproszczenie dydaktyczne, ale idea jest taka: ryzyko prawne pojawia się przy udostępnianiu.

Prowadzący sprawdził, że sygnatura akt w Olsztynie funkcjonuje i że Komenda Miejska Policji w Olsztynie rzeczywiście prowadziła dochodzenie w tym zakresie. I tu pojawia się sedno jego analizy: po co firma zgłosiła to na policję? Ponieważ w systemie prawnym policja musiała podjąć działania, a w toku działań powstaje dokumentacja, która może ujawniać dane osobowe i adresowe osób, do których potem wysyła się kolejne wezwania. Innymi słowy: policja staje się narzędziem zbierania danych.

[WSTAW: 20]
Slajd pokazuje fragment pisma, w którym jest opis „monitorowania naruszeń w sieci BitTorrent” oraz wzmianka o dochodzeniu prowadzonym przez Komendę Miejską Policji w Olsztynie (z sygnaturą). To wzmacnia tezę prowadzącego: dokument wygląda wiarygodnie, bo odwołuje się do realnych procedur i instytucji, a równocześnie wykorzystuje presję, formalny język i niejasność techniczną, żeby odbiorca nie wchodził w szczegóły.

Wykład w tym miejscu przeszedł do ogólniejszej tezy: podatności (vulnerabilities) nie są tylko domeną technologii. Podatność może ujawnić się:

* w technologii (błąd w systemie, luka w kodzie),
* w procedurze (np. prawo jako procedura, obieg dokumentów),
* w użytkowniku (człowiek jako najsłabsze ogniwo, emocje, pośpiech).

Prowadzący podkreślił, że bezpieczeństwo trzeba traktować szeroko. Jeśli ktoś buduje politykę bezpieczeństwa wycinkowo (np. tylko IT), to napastnik będzie szukał podatności „na granicy” między obszarami, bo na granicy prawie zawsze są luki: między IT a HR, między procedurą a praktyką, między regulaminem a realnym zachowaniem ludzi.

---

15. CZŁOWIEK NIE JEST ODPORNY NA SOCJOTECHNIKĘ: MOŻNA TYLKO PODNOSIĆ POPRZECZKĘ

Prowadzący powiedział wprost: „Socjotechnika jest czymś, na co nie jesteśmy odporni. Ja nie jestem odporny, państwo nie są odporni.” To ważne, bo często ludzie myślą, że „mnie to nie dotyczy”. Prowadzący ustawił realistyczne oczekiwania: jedyne, co można zrobić, to podnieść poprzeczkę, czyli zwiększyć szansę, że zauważymy atak zanim zadziała.

Zacytował przykład materiału wideo (sonda na ulicy), gdzie ludzie nie chcieli podać PESEL-u, ale gdy pytanie sformułowano inaczej („czy jest pani w stanie tak na szybko podać PESEL z pamięci?”), część osób zaczęła go mówić. Mechanizm: zaskoczenie, pośpiech, efekt rywalizacji, przełączenie mózgu w tryb automatyczny.

Prowadzący nazwał to wprost: jest kilka reguł, które stosowane naprzemiennie lub w sekwencji powodują, że percepcja przestaje funkcjonować, zwłaszcza gdy człowiek jest wytrącony ze stanu równowagi. Po fakcie człowiek myśli: „co ja robiłem?”.

To jest most do kolejnego slajdu: reguł socjotechnicznych.

---

16. REGUŁY SOCJOTECHNIKI: JAKIE MECHANIZMY PSYCHOLOGICZNE SĄ WYKORZYSTYWANE

Prowadzący powiedział, że aspekt psychologiczny jest ważny i że specjalista byłby lepszy, ale on zebrał reguły, które można „dla zabawy wychwytywać” w komunikatach. Podkreślił też, że socjotechnika nie zawsze jest celowa: ludzie mogą używać jej podświadomie.

[WSTAW: 21]
Slajd „Fundamentalne reguły socjotechniczne” zawiera 7 reguł. W notatce poniżej opisuję je tak, jak prowadzący je wyjaśniał, i dopowiadam, jak to działa w praktyce.

Reguła wzajemności: jeśli dostajemy od kogoś dobro (pomoc, wsparcie, podarunek), pojawia się silna potrzeba odwdzięczenia. Prowadzący podał przykład promocji w marketach: ktoś częstuje, a potem trudniej odmówić zakupu. W jego komentarzu była też metafora dopaminy: „jak już wyciągniecie rękę, to przepadliście”, bo uruchamia się mechanizm nagrody i decyzje robią się mniej racjonalne. Z punktu widzenia bezpieczeństwa oznacza to, że atakujący może zacząć od „drobnej przysługi” (np. udostępnienia czegoś, pomocy w problemie), żeby potem poprosić o coś poważniejszego (np. dane, dostęp, kliknięcie linku).

Reguła konsekwencji (czasem nazywana konsekwencją/zaangażowaniem): gdy człowiek zaangażuje się w coś, dąży do realizacji celu, nawet jeśli okoliczności się zmieniają. Prowadzący powiedział, że impuls aktywujący tę regułę jest niebezpieczny, bo jest związany z głębokim profilowaniem użytkownika. Jeśli ktoś zna Twoje cele i motywacje (bo ma dane), może uruchomić „trans” działania: człowiek działa automatycznie, a dopiero później orientuje się, że zrobił coś nielogicznego. To spina się z wątkiem Big Data: profilowanie nie jest tylko do reklamy, ale też do sterowania sekwencją decyzji.

Reguła dowodu społecznego: łatwiej nas przekonać, jeśli widzimy, że inni też tak robią. Prowadzący wyjaśnił to ewolucyjnie: na sawannie, jeśli grupa uciekała przed lwem, to ci, którzy zbyt długo analizowali, nie przekazywali DNA. Wniosek: mamy wbudowaną skłonność do naśladowania grupy w sytuacji niepewności. W praktyce to tłumaczy popularność sondaży, rankingów, opinii „inni kupili”, „najczęściej wybierane”.

Reguła sympatii: jeśli kogoś lubimy, łatwiej ulegamy prośbom. Prowadzący wskazał na aktorów w reklamach. W atakach socjotechnicznych „sympatia” może być budowana przez podobieństwo, komplementy, wspólne zainteresowania, a nawet przez styl komunikacji.

Reguła autorytetu: trudno sprzeciwiać się komuś, kto wydaje się wyżej postawiony, mądrzejszy, bardziej doświadczony. Prowadzący odniósł to do „gadających głów” w mediach, ale to działa też w firmach: „jestem z IT”, „jestem z audytu”, „jestem z banku”. Prowadzący podał prosty sposób przełamywania autorytetu: zadawać pytania. Pytania wymuszają doprecyzowanie i przechodzą z trybu „wierzę autorytetowi” do trybu „sprawdzam spójność informacji”.

Reguła niedostępności: jeśli coś jest trudno dostępne, rośnie przekonanie o jego wartości. Często łączy się to z regułą wartości. Prowadzący podkreślił, że czasem towar wytworzono tanio, ale jego niedostępność buduje wrażenie, że jest cenny. W praktyce to są hasła typu „tylko dziś”, „ostatnie sztuki”, „limitowana edycja”.

Reguła wartości (w slajdzie nazwana też regułą maksymalizacji własnego zysku): ludzie chętniej walczą o rzeczy wartościowe niż o mniej wartościowe. W socjotechnice może to działać tak, że atakujący podkręca „stawkę” (np. zagrożenie utraty pieniędzy, utraty konta, utraty pracy), żeby ofiara działała szybciej i mniej racjonalnie.

---

17. KOMUNIKACJA WERBALNA I NIEWERBALNA: CO WIDAĆ, NAWET GDY PRÓBUJEMY SIĘ MASKOWAĆ

Prowadzący przypomniał, że na wykładzie komunikuje się z grupą werbalnie (słowa), ale masa informacji jest w komunikacji niewerbalnej. Są osoby, które specjalizują się w czytaniu komunikacji niewerbalnej i osoby prowadzące ataki socjotechniczne często są przeszkolone w tym zakresie.

Kluczowy zwrot w wykładzie: „co więcej, tę komunikację niewerbalną przyswoiły sobie systemy, algorytmy”. To znaczy: nie tylko człowiek ocenia człowieka, ale też systemy (np. platformy) mogą analizować sygnały niewerbalne.

[WSTAW: 22]
Slajd „Komunikacja interpersonalna” rozdziela komunikację na werbalną (opartą na słowie) i niewerbalną (przekaz bezsłowny: mimika, kinezytyka, kontakt wzrokowy, gesty). To jest punkt definicyjny.

[WSTAW: 23]
Slajd „Komunikacja niewerbalna” pokazuje połączenie świata urządzeń (telefon), treści (strona, kod), oraz analizy twarzy i emocji (detekcja typu „Angry, Happy, Sad”). Jest też obraz osoby w stresie. Ten slajd wspiera to, co prowadzący mówił: algorytmy mogą wychwytywać i interpretować niewerbalne sygnały, a potem dobierać treści, które „wyśrubują stan emocjonalny”.

W transkrypcji prowadzący podał kilka przykładów:

* Kamery są skierowane na użytkowników (w kontekście zdalnej nauki lub ogólnie urządzeń), więc feedback tego, co jest wyświetlane, daje możliwość interpretacji reakcji (mimika, mikroekspresje).
* Algorytmy platform potrafiły kierować użytkowników do pomocy psychologicznej, gdy system wykrył, że ktoś jest na granicy załamania.
* Anegdota o AI w telefonie: kolega próbował „sprawdzić odporność na stres”, zaczął używać agresywnego języka, a system po pewnym czasie połączył go z poradą w USA dla osób zachowujących się agresywnie. Niezależnie od tego, czy ocena systemu była trafna, mechanizm jest ciekawy: system rozpoznał wzorzec zachowania i uruchomił procedurę.

Padł też wątek: modele językowe potrafią reagować w sposób, który wpływa na stan psychiczny użytkownika (w transkrypcji było wspomniane, że jakiś system mógł kogoś „dobijać” komunikatami). Prowadzący podał też przykład rozmowy z Copilotem, gdzie „wysłał go do pierwszej klasy podstawówki” za błędy językowe i w końcu system zgodził się, że „nie umie”. Sens tej anegdoty w wykładzie był taki: algorytmy nie tylko analizują, ale też wchodzą w interakcję, która może wpływać na emocje.

Wniosek prowadzącego: jeśli pracownicy są profilowani bardzo dokładnie, to atak w przyszłości może nie być „na system”, tylko „na osobę”. Czyli zamiast łamać zabezpieczenia serwera, atakujący próbuje doprowadzić pracownika do stanu emocjonalnego i poznawczego, w którym wykona błąd (np. poda dane, kliknie, zainstaluje coś, zmieni konfigurację).

---

18. CZYNNIK LUDZKI: DZIAŁANIA CELOWE I NIECELOWE, ORAZ PO CO USUWAĆ CZŁOWIEKA Z PROCESÓW BEZPIECZEŃSTWA

Prowadzący rozróżnił dwa obszary:

* działania celowe (ktoś robi coś świadomie, bo chce zaszkodzić lub zarobić),
* działania niecelowe (błędy, brak wiedzy, pośpiech, nieuwaga).

Powiedział, że jeśli da się usunąć czynnik ludzki z procesu w zakresie bezpieczeństwa, to należy to zrobić. To jest zasada automatyzacji i wymuszania bezpieczeństwa: jeśli decyzja bezpieczeństwa zależy od człowieka w stresie, to prędzej czy później ktoś popełni błąd. Jeśli system wymusza bezpieczne zachowanie, jest stabilniej.

Prowadzący podał przykład z działami HR: ktoś może mieć 10 certyfikatów, a inny 8, ale ten z 10 może nie nadawać się „pod względem bezpieczeństwa” (np. ma podatności osobowościowe jak zazdrość). To wątek insider threat: wewnętrzne ryzyko związane z cechami i zachowaniem pracowników.

Prowadzący podał też osobisty przykład „podatności”, którą miał kiedyś: zazdrość lub chęć bycia „testerem” nowości (w kontekście aktualizacji systemu). Powiedział, że wyleczył się 25 lat temu, zadając sobie pytanie: „dlaczego mam być testerem dla Microsoftu?”. To jest ciekawy element wykładu: podatność człowieka może być czymś tak banalnym jak FOMO (strach przed byciem w tyle), chęć nowości, chęć pokazania się. I to może mieć skutki bezpieczeństwa, bo nowe wersje systemów bywają mniej stabilne, mają inne błędy, a szybkie aktualizowanie bez testów może wprowadzić ryzyko.

---

19. „POKEMON” JAKO METAFORA TANIEJ REKRUTACJI AGENTA I ZBIERANIA DANYCH

Prowadzący nazwał „ulubiony slajd: Pokemon” i opisał to jako genialny sposób na zwerbowanie agenta tanio: dać grę, która nagradza za fotografowanie w lokalizacjach. W tej narracji gracz, zmotywowany punktami, wejdzie w miejsca, gdzie nie zagląda kamera Google, i sfotografuje to, co jest w środku.

Niezależnie od tego, czy traktować to dosłownie, czy jako metaforę, sens dydaktyczny jest jasny: mechanizmy grywalizacji mogą skłonić ludzi do wykonywania czynności wywiadowczych lub inwentaryzacyjnych bez świadomości, że to jest „praca” albo „zbieranie danych”. Nagrodą są punkty wirtualne, które prawie nic nie kosztują, a wartość danych może być ogromna.

To spina się z wcześniejszym wątkiem: dane jako towar i dane jako praca. Tu praca jest ukryta w zabawie.

---

20. BŁĘDY LUDZKIE W PRAKTYCE: IDEA BANK I ROZSYŁANIE ADRESÓW MAILOWYCH

Prowadzący podał przykład incydentu z Idea Bankiem: pracownik (Pan Krzysztof) wysłał mail do klientów tak, że wszyscy dostali wszystkich adresy mailowe, bo użył niewłaściwego pola. To typowy błąd: użycie pola „Do” lub „DW” zamiast „UDW” (BCC). Skutek: wyciek danych osobowych (adres e-mail jest daną osobową) i potencjalne konsekwencje prawne i wizerunkowe.

Prowadzący zrobił ćwiczenie analityczne: Pan Krzysztof mógł być nowy i nieprzeszkolony; mógł być przeszkolony, ale nie uważał; mógł być stary pracownik, ale w innym kontekście wysyłał masowe maile i to było normalne. Potem padło pytanie: czyja to wina?

W odpowiedziach pojawiło się: „poczty”, „czynnik ludzki”, „informatycy”. Prowadzący zbudował ważny wniosek: nawet jeśli błąd wykonał człowiek, system powinien mieć zabezpieczenia. Informatycy (administratorzy systemu pocztowego) mogli na serwerze zablokować możliwość masowej wysyłki z użyciem pola, które ujawnia adresy, albo automatycznie przerzucać adresy do BCC i wysyłać pojedynczo.

To jest bardzo ważny element filozofii bezpieczeństwa: jeśli wiemy, że błąd jest typowy, to nie liczymy na „uważaj”, tylko projektujemy system tak, żeby błąd był trudny lub niemożliwy.

---

21. PHISHING I „SKLEJANIE” INCYDENTÓW: PRZYKŁAD BZ WBK (2016)

Prowadzący przeszedł do kolejnego przykładu, zaznaczając, że „skleił dwa przypadki”. W maju 2016 był phishing podszywający się pod bank (BZ WBK). Oszuści „skądś dostali adresy mailowe” i rozsyłali maile z linkiem do sfałszowanej strony banku.

Prowadzący opisał swój sposób odbioru poczty: w trybie TXT (czysty tekst), żeby nie ładowały się elementy HTML, w tym piksele śledzące. To jest praktyczna technika minimalizacji telemetrii: jeśli mail jest w HTML, klient poczty może automatycznie pobierać obrazki z serwera nadawcy, a to daje nadawcy sygnał, że mail został otwarty, oraz ujawnia IP. W trybie tekstowym zwykle się to nie dzieje.

[WSTAW: 26]
Slajd pokazuje ostrzeżenie z Niebezpiecznika oraz treść przykładowego maila phishingowego. Widać, że link udaje adres banku, ale w rzeczywistości prowadzi do domeny podstawionej (na slajdzie zanonimizowane, ale widać schemat hxxp://...). Jest też parametr z mailem ofiary, co pokazuje, że atakujący potrafią personalizować linki (żeby śledzić, kto kliknął).

Prowadzący opisał, że strona była „fajnie skopiowana”, bo to łatwe: strona banku jest jawna, więc można ją skopiować i aktualizować. Na stronie były trzy kroki: pierwszy krok (login), drugi (hasło), trzeci (dane karty). W 2016 roku, według prowadzącego, nie było powszechnej autoryzacji dwuskładnikowej dla płatności internetowych, więc przechodziło to, jeśli był kod CVV. Prowadzący zapytał studentów, czy mieli wtedy karty i czy mieli zaklejony CVV, sugerując ryzyko podejrzenia kodu.

Warto dopowiedzieć, dlaczego CVV jest ważny: to kod bezpieczeństwa karty, który ma potwierdzać, że osoba ma fizyczny dostęp do karty. Jeśli atakujący zbierze numer karty, datę ważności i CVV, może próbować płacić w internecie tam, gdzie nie ma dodatkowego potwierdzenia.

Prowadzący zauważył, że dziś sytuacja jest inna, bo częściej jest potwierdzenie (np. 3D Secure), ale jednocześnie podał przykład, że współczesne procesy rejestracji w różnych usługach bywają przesadnie wymagające (żądają wielu danych). Jego anegdota o rejestracji na wydarzenie (HackNation) miała pokazać, że nawet w obszarze cyberbezpieczeństwa proces potrafi być nieprzyjazny i zbierać dużo danych.

W kontekście wykładu pojawił się jeszcze ciekawy wątek: na HackNation widział „170 Access Pointów” odpalonych pod jednym „blaszakiem typu market”. To było pokazane jako obserwacja środowiska radiowego, ale prowadzący zaznaczył, że to inny temat wykładu. W notatce warto to zapamiętać jako przykład: duże wydarzenia technologiczne generują chaotyczne środowisko sieciowe, co może mieć znaczenie bezpieczeństwa (fałszywe Wi-Fi, podsłuch, ataki MITM, itp.).

---

22. DWUSKŁADNIKOWA AUTORYZACJA I „NIELGOCZNOŚĆ” ATAKU: WYJAŚNIENIE PRZEZ USTAWIENIA PRZELEWY24

Prowadzący powiedział, że BZ WBK był jednym z niewielu banków, który miał już wtedy dwuskładnikową autoryzację. Czyli nawet jeśli ktoś poda login i hasło, to jest jeszcze kod z tokena/SMS. Wtedy atak phishingowy „trochę nielogiczny”. Ale wyjaśnienie było wcześniej: zmiany ustawień autoryzacji Przelewy24.

Prowadzący przytoczył przypadek z marca 2016: klienci zgłaszali, że na koncie zmieniły się ustawienia, dotyczące płatności Przelewy24 bez potwierdzenia SMS lub tokenem. Klienci byli pewni, że mieli ustawione na „tak” (wymagaj potwierdzenia), a stało się „nie” (bez potwierdzenia). Bank odpowiedział, że zmiana była we wrześniu 2015 i że potwierdzenie nie jest wymagane do pewnego limitu.

[WSTAW: 27]
Slajd pokazuje treść oświadczenia banku: od tej pory nie jest wymagane potwierdzenie smsKod em lub tokenem, standardowy dzienny limit transakcji bez autoryzacji to 10 000 zł, klient może to zmienić w ustawieniach. Slajd jest ważny, bo pokazuje, że atak phishingowy mógł się opłacać nawet przy 2FA, jeśli istniały kanały płatności lub ustawienia, które 2FA omijały.

Prowadzący wskazał „winę informatyków” w innym miejscu: zmiana oprogramowania konta. Wyjaśnił to jako błąd projektowy struktury rekordu ustawień: rekord jest złożony z pól, ktoś źle policzył i zabrakło pola, więc informatyk ustawił wszystkim na „nie” zamiast na „tak”. Prowadzący ocenił to jako brak wyobraźni i staranności w bezpieczeństwie. W bezpieczeństwie, według niego, trzeba zakładać najgorszy wariant i ustawiać domyślnie na maksimum bezpieczeństwa.

To jest klasyczna zasada secure by default: domyślne ustawienia powinny być bezpieczne. Jeśli trzeba coś poluzować, użytkownik może to zrobić świadomie, ale system nie powinien z automatu przechodzić na tryb mniej bezpieczny.

---

23. TRACKER W ZALOGOWANEJ CZĘŚCI BANKU: PRZYKŁAD mBANK I GEMIUS

Prowadzący podał przykład z mBanku: po wdrożeniu nowej części serwisu po stronie klienta w zalogowanej części był tracker (w transkrypcji padła domena get.2u.pl, a slajdy pokazują Gemius). Klucz: w części zalogowanej nie powinno być nic spoza serwera bankowego, bo to może ujawniać dane o aktywności klienta.

[WSTAW: 28]
Slajd pokazuje interfejs banku oraz na dole fragment żądania HTTP typu GET do pliku redot.gif z hosta glmp1.hit.gemius.pl. W parametrze żądania widać elementy związane z nawigacją i kontekstem („Historia operacji”, „eKonto”, kwoty w PLN są częściowo zamazane). To ilustruje ryzyko: nawet jeśli nie wysyła się wprost salda, samo istnienie żądania z kontekstem zalogowanej strony jest problemem.

Prowadzący wyjaśnił potencjalny efekt: może nie „znaczący” bezpośrednio, ale może służyć do geolokalizacyjnego różnicowania cen albo do określania grup klientów według „zawartości portfela”. Podał analogię z poziomu UE: sklepy niemieckie miały inne ceny dla osób spoza Niemiec. Tracker może też wspierać różnicowanie cen w zależności od profilu.

[WSTAW: 29]
Slajd zawiera odpowiedź mBanku: dane były anonimowe, nie było zagrożenia, to był błąd skryptu, skrypty były osadzone statycznie i testowane przez audytora, dane na serwerach Gemius są własnością mBanku i służyły do mierzenia ruchu. Jednocześnie slajd zawiera kontrargument (po prawej): jeśli inna domena korzystająca z Gemius generuje żądanie do tego samego hosta, mechanizm cookies może powiązać informacje z mBanku z profilem ze sklepu, a sklep mógłby uzyskać informacje np. o saldzie klienta. To jest kluczowy element: nawet jeśli jeden podmiot deklaruje „anonimowość”, w ekosystemie śledzenia liczy się możliwość korelacji danych między kontekstami.

Wykład w tym miejscu zahaczył o pytanie o VPN i blokery trackerów. Prowadzący odpowiedział realistycznie: blokowanie trackerów może uniemożliwić działanie serwisu, a serwisy streamingowe doprowadziły wymuszanie wyłączenia adblocków do perfekcji. Wspomniał też o tym, że przy VPN wiele serwisów się nie loguje, a Netflix potrafi wykrywać zakończenia VPN i wyświetlać komunikaty o sieci domowej. To jest ważne z punktu widzenia praktyki: narzędzia ochrony prywatności mają ograniczenia, bo druga strona aktywnie z nimi walczy.

Prowadzący opisał też problem wycieków DNS w Windows: nawet gdy VPN „nie przecieka”, po czasie może zacząć przeciekać przez DNS, bo system puszcza DNS bokiem. To wiąże się z wcześniejszym wątkiem o DNS jako źródle śladu.

---

24. PODATNOŚCI: SZEROKA MAPA ZAGROŻEŃ, NIE TYLKO „HACKER I WŁAMANIE”

Wykład konsekwentnie wracał do tezy: podatność jest na granicy. Żeby to zobrazować, pojawił się slajd z katalogiem podatności.

[WSTAW: 24]
Na slajdzie jest lista (taksonomia) podatności i zdarzeń: od wirusów, robaków, koni trojańskich, botnetów, przez nieuprawnione logowanie, ataki siłowe, włamania do aplikacji, po pomawianie, naruszenia praw autorskich, dezinformację, podsłuch, inżynierię społeczną, spoofing, spam, nieuprawnioną zmianę informacji, odmowę dostępu (DoS/DDoS), skasowanie danych, błędy oprogramowania, błędną konfigurację, brak wiedzy, naruszenia procedur i przepisów prawnych. Ten slajd jest ważny, bo pokazuje, że bezpieczeństwo to nie tylko „cyberatak” w sensie technicznym. To także prawo, procedury, treści, ludzie, awarie, zaniedbania.

Ten slajd spina w całość wcześniejsze przykłady: Lex Superior to socjotechnika i procedura prawna, RTB to profilowanie i prywatność, błędne ustawienia Przelewy24 to błąd procesu i konfiguracji, mBank i Gemius to ryzyko korelacji danych, a VPN i DNS to infrastruktura.

---

25. LUDZIE JAKO „PROFILE RYZYKA”: HUMORYSTYCZNA KLASYFIKACJA I SENS BEZPIECZEŃSTWOWY

[WSTAW: 25]
Slajd opisuje „charakterystyki osób (potencjalnych pracowników) wraz z ich przypadłościami” sporządzane przez firmę Mediarecovery. Jest to podane „z przymrużeniem oka”, ale sens jest poważny: ludzie mają nawyki, które wpływają na ryzyko bezpieczeństwa. Kategorie typu „maniakalny powielacz”, „no-life”, „pedant” odnoszą się do zachowań kopiowania i gromadzenia danych, co z perspektywy firmy może oznaczać ryzyko wynoszenia danych, piractwa, naruszeń licencji, ale też ryzyko chaosu i braku kontroli nad kopiami.

Wykład wcześniej mówił o HR i o tym, że certyfikaty nie mówią wszystkiego. Ten slajd jest ilustracją podobnej idei: nie wystarczy „umiejętność”, trzeba rozumieć zachowania i motywacje.

---

26. INCYDENT KNF: ŁAŃCUCH DOSTAW, BRAK SZYFROWANIA I INFEKCJA PLIKÓW

Prowadzący podał przykład KNF sprzed lat: serwis nie miał szyfrowania (brak HTTPS) i doszło do ataku. Pracownicy banków pobierali pliki z KNF, a okazało się, że sesja dawała możliwość przekierowania połączenia przez serwisy w Chinach. Plik był infekowany po drodze i docierał do pracownika. To jest przykład ataku na łańcuch dostaw informacji: atakujący nie musi atakować banku bezpośrednio, może zaatakować źródło, z którego bank pobiera pliki.

[WSTAW: 30]
Slajd pokazuje techniczne szczegóły: plik z domeny knf.gov.pl, zainfekowany kod (np. wstrzyknięty iframe), hashe fragmentów użytych w infekcji (MD5, SHA1, SHA256), adresy IP serwerów, z którymi komunikowało się złośliwe oprogramowanie, oraz potencjalnie złośliwe adresy serwowane z witryny KNF. To jest dowód, że incydent miał wymiar techniczny i że takie rzeczy da się opisać artefaktami (hashami, IP, URL). Dla notatki ważne jest zrozumienie: nawet jeśli pracownik robi „normalną rzecz” (pobiera dokument z regulatora), może wpaść w wektor ataku, jeśli infrastruktura jest słaba.

---

27. „FIRMY NIE SĄ W STANIE ZAPEWNIĆ WSZYSTKIEGO”: PROCESY, DOSTĘP, PRZEGLĄDARKI I PERSONEL SPRZĄTAJĄCY

Prowadzący rozszerzył perspektywę: firmy nie są w stanie zapewnić wszystkich procesów od początku do końca. Nie zapewnią w pełni:

* archiwizacji danych,
* przetwarzania danych,
* linii komunikacyjnych,
* dostępu,
* a nawet narzędzi, z których korzystają (np. przeglądarki).

Wskazał, że przeglądarka nie jest „napisana przez firmę”, tylko jest z rynku i jej kod jest jawny, więc może zawierać podatności. To prowadzi do ogólnej zasady: bezpieczeństwo to nie jest stan, tylko ciągła walka z nowymi podatnościami w komponentach, które się zmieniają.

Prowadzący podał przykład personelu sprzątającego jako wektora: haker może zatrudnić się poniżej kwalifikacji jako sprzątający, zrobić rekonesans, zobaczyć co leży, jak skonfigurowane są jednostki, czy są odcięte, i dopiero po czasie wykonać działania. To jest klasyczny przykład bezpieczeństwa fizycznego i operacyjnego: atak nie musi zaczynać się od internetu.

[WSTAW: 31]
Slajd „Bezpieczeństwo - słabe punkty systemu obiegu informacji” pokazuje schemat: procesor, linie komunikacyjne, centrum przełączające, terminale zdalne oraz miejsca podsłuchu, przesłuchów, emisji ujawniającej (np. emisje elektromagnetyczne), plus role ludzkie: operator, konserwator, programista systemowy, użytkownik. Ten slajd jest ilustracją tezy prowadzącego, że słabe punkty są wszędzie: w urządzeniach, w liniach, w ludziach, w konfiguracji. Bezpieczeństwo musi obejmować całość obiegu informacji, a nie tylko „serwer w serwerowni”.

---

28. ZARZĄDZANIE RYZYKIEM I NORMY: AKTYWEM JEST INFORMACJA

Prowadzący przeszedł do standardów polityki bezpieczeństwa i powiedział o normie PN-ISO/IEC 27001 oraz diagramie zależności ryzyka i informacji. Sens: zespół ds. bezpieczeństwa ma się skupiać na aktywie, a aktywem jest informacja (dana). Informacja ma wartość dla firmy, ale może mieć większą wartość na rynku (dla kogoś innego). Jeśli firma patrzy tylko na „wartość dla siebie”, może niedoszacować, jak atrakcyjnym celem jest dla napastnika.

Prowadzący wyjaśnił też podstawową logikę opłacalności ataku: jeśli koszt wykorzystania podatności (przełamania zabezpieczeń) jest większy niż wartość danych, atakujący często wybierze łatwiejszy cel. Wyjątek: atak celowy, gdzie liczy się nie opłacalność, tylko osiągnięcie konkretnego efektu.

[WSTAW: 32]
Slajd „Związki w zarządzaniu ryzykiem” pokazuje zależności: zagrożenie wykorzystuje podatność; podatność zagraża informacji; informacja posiada wartość; wartość wpływa na ryzyko; wymagania zabezpieczeń wynikają z ryzyka; działanie redukuje ryzyko, a jednocześnie zabezpiecza przed zagrożeniem. To jest graficzne ujęcie tego, co prowadzący tłumaczył słowami: nie da się mówić o zabezpieczeniach bez zrozumienia wartości informacji i ryzyka.

W tym miejscu prowadzący podał przykład incydentu z Santanderem i zasugerował, że atak na klientów mógł być powiązany z grą na akcjach w kontekście przejęcia (Erste i wolumen akcji). Ważny element dydaktyczny: incydent cybernetyczny nie musi mieć celu „ukraść z konta 2 mln zł”. Może być narzędziem do większej gry finansowej, gdzie zysk jest pośredni (wpływ na kurs, wykorzystanie informacji, manipulacja nastrojem). Prowadzący zasugerował też, że informacja o incydencie zniknęła z sieci, co przypisał działaniom PR. Niezależnie od szczegółów, wniosek jest taki: analiza ryzyka powinna brać pod uwagę szerszy kontekst biznesowy.

---

29. ZABEZPIECZENIA WARSTWOWE: 7 WARSTW ISO/OSI I DLACZEGO NIE WYSTARCZY „JEDNO ZABEZPIECZENIE”

Końcowy fragment wykładu wrócił do modelu ISO/OSI (7 warstw) jako przypomnienia, że bezpieczeństwo można implementować na różnych poziomach. Prowadzący powiedział, że najłatwiej wdraża się bezpieczeństwo na warstwie aplikacji (7), ale warto zabezpieczać też niżej, bo zabezpieczenie tylko na jednej warstwie powoduje, że pojedyncza podatność może wywołać incydent. To jest zasada defense in depth (obrona w głąb): wiele warstw zabezpieczeń, tak aby obejście jednej nie dawało pełnego sukcesu.

[WSTAW: 33]
Slajd pokazuje tabelę „Rozmieszczenie usług z zakresu bezpieczeństwa na modelu ISO/OSI” i mapuje usługi takie jak uwierzytelnianie tożsamości hosta, uwierzytelnianie pochodzenia danych, kontrola dostępu, poufność (połączeniowa i bezpołączeniowa), poufność przepływu danych, integralność (z odzyskiwaniem i bez), niezaprzeczalność pochodzenia i doręczenia na warstwy 1-7. Sens slajdu: różne usługi bezpieczeństwa mają naturalne miejsca w stosie komunikacyjnym. Jeśli zabezpieczysz tylko aplikację, ale masz słabą sieć lub słabą warstwę transportu, atak może wejść niżej. Jeśli zabezpieczysz transmisję, ale aplikacja ma błędy logiczne, atak wejdzie wyżej. Trzeba myśleć warstwowo.

---

30. SCENARIUSZ NA KONIEC: TOŻSAMOŚĆ CYFROWA NA SMARTFONIE I KRADZIEŻ URZĄDZENIA

Na koniec prowadzący przeszedł do ćwiczenia myślowego: wyobraźcie sobie, że macie na smartfonie pełną tożsamość cyfrową i telefon zostaje skradziony. Jak wygląda procedura, co się robi?

W dyskusji padły odpowiedzi:

* na iPhonie: Find My i oznaczenie jako skradziony, blokada „permanentna” przez Apple,
* na Androidzie: przez konto Google / menedżer konta, oznaczenie urządzenia,
* ale w praktyce pojawia się problem: żeby to zrobić, trzeba się zalogować, a do logowania potrzebne jest hasło i czasem drugi czynnik.

Prowadzący poprowadził rozmowę w kierunku praktycznego ryzyka: jeśli telefon jest jedynym urządzeniem uwierzytelniającym (np. ma aplikację autoryzacyjną, ma SMS-y, ma mail), to kradzież telefonu może sparaliżować odzyskanie dostępu. Dlatego prowadzący zasugerował sens posiadania drugiego czynnika na innym urządzeniu. Padł przykład zegarka (smartwatch) i eSIM. Logika: zgubić dwa urządzenia naraz jest trudniej. Koszt eSIM (9 zł miesięcznie) został skontrastowany z „kosztem tabletek na uspokojenie” po kradzieży i walce o odzyskanie kont.

Wniosek dydaktyczny: projektowanie bezpieczeństwa to często równowaga między wygodą, kosztem i odpornością na incydent. Jeśli wszystko jest w jednym urządzeniu, to jest wygodnie, ale ryzyko pojedynczego punktu awarii jest ogromne.

---

Na tym kończy się część notatki, którą da się sensownie zmieścić w jednej wiadomości. Jeśli chcesz, dopiszę dalszą część jako kontynuację, rozwijając jeszcze bardziej techniczne wątki (RTB i cookies krok po kroku, DNS i wycieki, konkretne techniki obrony, analiza przykładów bankowych jako studia przypadków, oraz rozbudowanie modelu ryzyka i warstw OSI z przykładami zabezpieczeń w każdej warstwie), wciąż trzymając się transkrypcji jako osi i używając kolejnych znaczników zdjęć w tych samych miejscach.
