# GPT 5.2 Pro Extended thinking - Run 2

Token count: 10033
Word count: 3948
Character count: 28352

---

Poniżej masz możliwie wierną i bardzo rozbudowaną notatkę z zajęć, opartą przede wszystkim na transkrypcji. Slajdy traktuję jako ilustracje do tego, co prowadzący mówił, i tylko tam, gdzie pomagają doprecyzować obraz, dopowiadam kontekst. Dla czytelności zakładam, że nazwy zdjęć odpowiadają numerom widocznym w prawym górnym rogu slajdów (np. 159, 160 itd.). Jeśli Twoje pliki mają inne nazwy, wstaw je w tej samej kolejności w miejscach oznaczonych “WSTAW ZDJĘCIE: …”.

Ze względu na limit długości jednej odpowiedzi nie da się zmieścić w jednym komunikacie tekstu o długości 40000 tokenów. W tej wiadomości dostajesz pierwszą, bardzo obszerną część notatki. Jeśli napiszesz “kontynuuj”, dopiszę kolejną część w tym samym stylu, aż całość osiągnie wymaganą długość.

Część 1

Zajęcia dotyczyły praktycznego sensu gromadzenia i przetwarzania danych w dużej skali (Big Data), tego jak dane są zbierane w internecie i w systemach publicznych, oraz jakie konsekwencje to ma dla bezpieczeństwa, prywatności, ryzyka i decyzji biznesowych. Prowadzący pokazywał też, że “podatności” nie dotyczą wyłącznie technologii, bo równie często wynikają z procedur (w tym prawa) i z zachowań ludzi. Duży nacisk był położony na mechanizmy profilowania użytkowników, reklamę w internecie (aukcje reklam w ułamku sekundy), telemetrię (czyli zbieranie danych o zachowaniu), a następnie na socjotechnikę oraz zarządzanie ryzykiem i zabezpieczeniami.

Big Data w praktyce: po co w ogóle zbiera się dane

Punkt startowy wykładu był bardzo prosty: danych jest dużo, a ich realna wartość pojawia się wtedy, gdy potrafimy je wykorzystać do podejmowania decyzji i do sterowania systemami. Big Data w tym ujęciu nie oznacza “dużych plików w bazie”, tylko zestaw technik i praktyk, które pozwalają zbierać, łączyć, analizować i wykorzystywać dane pochodzące z wielu źródeł, często w sposób ciągły.

Prowadzący podał kilka głównych obszarów zastosowań:

1. Optymalizacja serwisów (szybkość, responsywność, użyteczność)
   W prostym scenariuszu dane zbiera się po to, aby ulepszać działanie serwisu. “Szybkość” i “responsywność” oznaczają tu nie tylko szybkość ładowania strony, ale ogólnie czas, po którym użytkownik uzyskuje potrzebną informację lub wykonuje zadanie. W praktyce zbiera się więc dane o tym, które elementy strony są klikane, gdzie użytkownik “odpada” (np. porzuca formularz), jak długo czeka na odpowiedź serwera, czy aplikacja się nie zawiesza, czy pewne funkcje nie powodują błędów. To jest klasyczna telemetria.

Telemetria to zbieranie informacji o tym, jak system działa w realnym środowisku: na prawdziwych urządzeniach użytkowników, w prawdziwych sieciach, przy prawdziwych obciążeniach. Tego nie da się w pełni zasymulować w laboratorium.

2. Sprzężenie zwrotne z mediów społecznościowych, wyszukiwarek i innych źródeł
   Prowadzący przeszedł dalej: dane można zbierać nie tylko z własnego serwisu, ale również z miejsc, gdzie użytkownicy zostawiają ślady, czyli z mediów społecznościowych, wyszukiwarek, serwisów opinii, forów itp. Sens jest taki, żeby zrozumieć reakcję rynku. To sprzężenie zwrotne (feedback) może dotyczyć produktu, marki, kampanii, a nawet samej idei produktu.

3. Reklama produktu, którego jeszcze nie ma: testowanie popytu zanim powstanie produkt
   To był ważny fragment: można wypuścić reklamę produktu, który jeszcze nie istnieje, i sprawdzić reakcję odbiorców. Jeśli technologia lub produkcja “jeszcze nie dowozi”, to reklama pełni rolę testu rynku. Zbieramy feedback z różnych źródeł (kliknięcia, komentarze, zapisy na listę oczekujących, reakcje w social mediach) i na tej podstawie podejmujemy decyzje:
   czy produkować w ogóle, w jakiej skali, w jakich regionach, z jaką ceną.

To jest w praktyce badanie popytu prowadzone narzędziami cyfrowymi. Daje też możliwość segmentowania geograficznego: prowadzący podkreślił, że można nawet różnicować decyzje w zależności od regionu i tam ustalać cenę lub wielkość produkcji.

4. Nadzór nad “czasem życia” produktu i oprogramowania poprzez dane z użytkowania
   Gdy produkt już istnieje, dane służą do nadzorowania cyklu życia, szczególnie gdy produkt jest powiązany z oprogramowaniem.

Tu prowadzący wprowadził bardzo ważną intuicję: oprogramowania nie da się “przetestować w 100%” w sensie absolutnym. Gdybyśmy chcieli mieć gwarancję, że program jest przetestowany na wszystko, to nigdy by nie wyszedł do klienta. W realnym świecie wypuszcza się oprogramowanie przetestowane do pewnego poziomu, ale:
błędy, niedokładności i podatności bezpieczeństwa ujawniają się w trakcie cyklu życia.

Z tego wynika rola telemetrii i feedbacku: kiedy pojawiają się błędy krytyczne, szczególnie takie, które użytkownik odczuwa (np. zawieszenia, utrata danych, degradacja działania), dane z pola pozwalają:
wykryć problem wcześniej, oszacować skalę, priorytetyzować poprawki i zareagować zanim problem stanie się katastrofą wizerunkową lub finansową.

Prowadzący podawał przykłady błędów:
błędy degradacji jakości podzespołów (np. urządzenie psuje się, bo komponenty słabną lub się przegrzewają), błędy powodujące zawieszenia, błędy powodujące, że klient odczuwa spadek jakości.

Analiza sieci społecznościowych jako przykład Big Data: struktury społeczności i “kto jest w centrum”

WSTAW ZDJĘCIE: 159
WSTAW ZDJĘCIE: 160

Te slajdy pokazują, że w Big Data często analizujemy nie tylko “treść” (np. teksty), ale relacje i połączenia między obiektami. W mediach społecznościowych obiektami są konta, a połączeniami mogą być obserwacje, retweety, odpowiedzi, wzmianki itp.

Slajd 159 ilustruje strukturę typu “support network” (sieć wsparcia), gdzie widać centralne konto i wiele połączeń do niego. To jest typowe np. dla kont obsługi klienta. Interpretacja jest taka: użytkownicy przychodzą do centralnego punktu (konto wsparcia) z pytaniami i problemami, a relacje między użytkownikami są słabsze.

Slajd 160 ilustruje strukturę “broadcast network” (sieć nadawcza), gdzie jeden nadawca publikuje treści, a wiele kont je dalej rozprowadza (np. retweetuje). To jest model typowy dla mediów, influencerów, kont politycznych, kampanii informacyjnych. W takim układzie centralny węzeł ma ogromną moc dystrybucji.

Po co to jest w kontekście wykładu: bo analiza relacji daje wgląd w to, jak informacja rozchodzi się w sieci, kto wpływa na dyskusję, kto jest “hubem”, a kto jest “izolatem”. A skoro prowadzący mówił o sprzężeniu zwrotnym z mediów społecznościowych, to takie narzędzia pozwalają mierzyć nie tylko “czy ludzie mówią”, ale też “kto mówi” i “jak to się rozprzestrzenia”.

Wyszukiwanie obrazem i dane z obrazów

WSTAW ZDJĘCIE: 161

Prowadzący podał przykład wyszukiwarek, które potrafią wyszukiwać “według zdjęć”. W transkrypcji padł Yandex jako przykład użyteczny do wyszukiwania obrazem, ale zaznaczył też, że Google działa podobnie.

Co to znaczy “wyszukiwać według zdjęć” w praktyce:
użytkownik dostarcza obraz (np. zdjęcie obiektu), a system próbuje znaleźć w sieci:
identyczne lub podobne obrazy, strony gdzie ten obraz występuje, albo obiekty podobnego typu.

Od strony technicznej (żeby to było zrozumiałe bez wcześniejszej wiedzy) zwykle działa to tak:
system wyznacza “opis” obrazu w postaci cech. Może to być skrót percepcyjny (tzw. perceptual hash) odporny na drobne zmiany, albo wektor cech z sieci neuronowej (modelu uczącego się rozpoznawać wzorce w obrazach). Następnie porównuje to z ogromnym indeksem obrazów już zebranych i zaindeksowanych w sieci. Wynik to lista podobieństw i powiązań.

Dlaczego prowadzący o tym mówił w kontekście danych:
bo obraz jest kolejnym rodzajem danych, który można przetwarzać masowo. I to daje konkretne możliwości, np. identyfikację produktów, miejsc, osób, narzędzi, zdarzeń, fałszywych treści, powielanych zdjęć, a także analizę trendów.

W kontekście późniejszej części wykładu (bezpieczeństwo i socjotechnika) warto zauważyć: umiejętność wyszukiwania obrazem jest narzędziem weryfikacji. Jeśli ktoś wysyła zdjęcie “dokumentu”, “rzekomego pisma”, “rzekomej osoby”, to wyszukiwanie obrazem może ujawnić, że ten obraz krąży w sieci od lat i jest np. z banku zdjęć albo z artykułu.

Systemy publiczne i Big Data: podatki, faktury, uszczelnianie systemu

WSTAW ZDJĘCIE: 162

Prowadzący powiedział wprost, że slajd o możliwościach jest stary, bo powstał w latach 2018–2019 i “czas go zmienić”. To ważne, bo pokazuje tempo zmian: w administracji państwowej mechanizmy zbierania danych też ewoluują.

Na slajdzie jest mowa o Jednolitym Pliku Kontrolnym (JPK). Żeby było zrozumiałe bez wcześniejszej wiedzy:
JPK to standard, w którym firmy przekazują organom skarbowym dane księgowe w ustrukturyzowanej formie (plik, zwykle XML), tak aby dało się je automatycznie analizować. Ideą jest to, że urząd skarbowy nie musi “ręcznie” przeglądać papierów, tylko może wczytać dane do systemu i robić automatyczne kontrole, wykrywać niezgodności, łączyć fakty.

Prowadzący wskazał mankament wcześniejszego podejścia: JPK był wysyłany raz na miesiąc. To znaczy, że weryfikacja i reakcja są opóźnione, bo dane pojawiają się po czasie, a nie w czasie rzeczywistym. W praktyce, jeśli ktoś robi “kombinacje” na fakturach, to system dowiaduje się z opóźnieniem.

To miało zachęcić Ministerstwo Finansów do rozbudowy systemu w stronę rozwiązań bardziej “online”.

W transkrypcji pada nazwa KSeF, czyli Krajowy System e‑Faktur. Prowadzący opisał to w sposób obrazowy: w momencie “kliknięcia faktury” będzie ona wysyłana do systemu Ministerstwa Finansów, a Ministerstwo będzie miało wgląd, ale też możliwość zestawiania powiązań pomiędzy przepływem towarów w obrębie faktur. Cel: uszczelnienie systemu.

To jest sedno Big Data po stronie państwa: nie chodzi tylko o to, że “urząd ma więcej danych”, tylko że ma dane w formie, która pozwala automatycznie budować sieć zależności:
kto komu wystawia faktury, jakie towary przechodzą przez jakie firmy, jakie są łańcuchy transakcji, gdzie są “dziury” lub podejrzane wzorce.

WSTAW ZDJĘCIE: 163

Prowadzący płynnie przeszedł do slajdu “jutro może zaskoczyć?”. To była część bardziej prognozująca i prowokacyjna: jeśli system staje się coraz bardziej szczegółowy, to pojawiają się nowe możliwości, także takie, które mogą wejść w obszar kontrowersji.

Główna metafora:
dwóch klientów kupuje czekoladę, ale jeden ma cenę niższą o 4 zł. Klient A płaci 6 zł, klient B płaci 10 zł. Prowadzący mówił, że 6 lat wcześniej wymyślił ten przykład, nie przewidział inflacji i cen, ale “korelacja ceny czekolady” zaczyna działać, czyli realne ceny w sklepach rosną i temat “różnicowania ceny” staje się bardziej realny.

Klucz jest jednak inny: dlaczego A ma taniej? Bo w tym przykładzie A jest “bardziej uprzywilejowany” w systemie, co można interpretować jako:
A dostarcza coś w zamian. Prowadzący zasugerował, że tym “czymś” mogą być dane użytkownika.

I tu pojawia się ważna myśl, która była później rozwijana: dane osobowe i dane behawioralne (o zachowaniu) mają wartość ekonomiczną. Jeśli klient dostaje rabat “za dane”, to w sensie ekonomicznym dochodzi do transakcji:
klient płaci nie pieniędzmi, tylko informacją o sobie.

Prowadzący poszedł o krok dalej i użył pojęcia “wykonał pracę”: skoro sprzedał dane, to uzyskał przychód w naturze (rabat). Jeśli rabat wyniósł 4 zł, to można to potraktować jak “dodatkowy przychód” i teoretycznie mogłoby to trafić do rozliczeń podatkowych (na slajdzie jest mowa o korekcie zeznania rocznego dla klienta A o 4 zł).

To nie było przedstawione jako stan prawny “dziś”, tylko jako hipotetyczne “jutro”, czyli ostrzeżenie: gdy system ma dane bardzo szczegółowe, pojawia się pokusa, żeby interpretować nowe zjawiska i je opodatkowywać lub regulować.

Warto tu dopowiedzieć, żeby było zrozumiałe:
w podatkach kluczowe jest pytanie, co jest “przychodem” i czy rabat, który dostajesz, może być uznany za formę wynagrodzenia. W zwykłej promocji “dla wszystkich” problemu nie ma, bo to po prostu obniżka ceny. Prowadzący podkreślił to: gdyby każdy dostawał taniej bez warunku, to trudniej byłoby znaleźć “zahaczenie” interpretacyjne. Problem zaczyna się, gdy rabat jest warunkowy i powiązany z działaniem klienta, np. zgodą na śledzenie, zgodą marketingową, udziałem w programie lojalnościowym, przekazaniem dodatkowych danych, pozwoleniem na profilowanie.

To była część o tym, że Big Data zmienia relacje: klient nie jest tylko kupującym, ale staje się dostawcą zasobu.

WSTAW ZDJĘCIE: 164

Prowadzący wspomniał o e‑paragonie i o sporach wokół niego. W jego narracji e‑paragon jest kolejnym krokiem do pełnej integracji zakupów z rejestrowaniem transakcji. Dane o zakupach są “bezcenne” dla banków, sieci handlowych i firm organizujących sprzedaż, ale też dla państwa, bo agregowane dane o zachowaniach konsumenckich są bardzo wartościowe.

Prowadzący zasugerował (to była jego opinia i przypuszczenie), że w grze są duże pieniądze związane z tym, jak szczegółowo (“ziarnistość”) da się opisać preferencje zakupowe i komu te dane mogą być sprzedane. Wskazał też ryzyko, że przeciętny klient w większości przypadków nie będzie tego świadomy. I zwrócił uwagę do studentów, jako przyszłej kadry technicznej: trzeba “trzymać rękę na pulsie” i rozumieć, jak technologia ewoluuje.

Ewolucja internetu: od tekstu do platform i gospodarki danych

Prowadzący zrobił wtręt historyczny, żeby pokazać, że internet nie zawsze wyglądał tak jak dziś. Zaczynało się “niewinnie”: tekst, proste narzędzia, Gopher, pobieranie plików. Potem pojawiło się WWW i nastąpiło ożywienie: strony zaczęły powstawać i “pączkować” o nowe funkcjonalności. Te funkcjonalności rozwinęły się tak, że zaczęły tworzyć własne byty. Dziś mamy platformy sprzedażowe jako osobne firmy, wyspecjalizowane w czymś, co kiedyś było dodatkiem do strony.

WSTAW ZDJĘCIE: 165

Ten slajd jest dobrą ilustracją: pokazuje stronę główną i rozrost funkcji (oferta, blog, sklep, kontakt, regulaminy, integracje z mediami społecznościowymi itp.). Sens jest taki: nawet “zwykła strona” staje się z czasem systemem, który łączy treści, sprzedaż, marketing, analitykę, wsparcie, integracje. A im więcej integracji, tym więcej miejsc, w których dane wypływają albo są zbierane.

Najważniejsza teza prowadzącego w tym miejscu była bardzo mocna: w kontekście sprzedaży każdy klient jest towarem. To była metafora opisująca realny model biznesowy internetu reklamowego.

200 milisekund: jak działa handel uwagą użytkownika w reklamie internetowej

WSTAW ZDJĘCIE: 166
WSTAW ZDJĘCIE: 167
WSTAW ZDJĘCIE: 168
WSTAW ZDJĘCIE: 169
WSTAW ZDJĘCIE: 170

Prowadzący opisał mechanizm reklamowy, który w uproszczeniu wygląda tak:
gdy wchodzisz na stronę, w tle w czasie około 200 milisekund odbywa się aukcja dotycząca tego, jaką reklamę zobaczysz. Tę aukcję nazywa się Real Time Bidding (RTB). W praktyce “sprzedawana” jest możliwość wyświetlenia reklamy konkretnie Tobie, w konkretnej chwili, na konkretnej stronie.

Żeby zrozumieć, co się dzieje w te 200 ms, trzeba wprowadzić kilka pojęć. Prowadzący używał słów “reklamodawca”, “broker danych” i “aukcja”, ale na slajdach widać też elementy typowe dla rynku reklamowego.

Reklamodawca: firma, która chce dotrzeć z reklamą do określonego typu ludzi. Nie chodzi o “wszystkich”, tylko o profil: np. osoby w danym wieku, z danym zainteresowaniem, z danej lokalizacji, które wykazują sygnały, że mogą kupić produkt.

Broker danych: podmiot, który gromadzi dane o użytkownikach i buduje profil. Profil to zestaw cech opisujących użytkownika, np. identyfikator, kategorie zainteresowań, historię odwiedzanych stron, przybliżony wiek, lokalizacja, urządzenie, czasem dane deklaratywne (płeć, rok urodzenia), czasem dane zakupowe, czasem dane z wielu źródeł połączone.

Giełda reklam (Ad Exchange): miejsce, gdzie spotyka się podaż i popyt. Z jednej strony są właściciele powierzchni reklamowej (strony, aplikacje), z drugiej strony reklamodawcy i ich systemy. Giełda obsługuje aukcję.

SSP (Supply Side Platform): system po stronie wydawcy (właściciela strony), który “sprzedaje” miejsce na reklamę i zarządza, komu i za ile je udostępnić.

DSP (Demand Side Platform): system po stronie reklamodawcy, który “kupuje” wyświetlenia reklam. DSP podejmuje decyzję, czy licytować o pokazanie reklamy temu użytkownikowi i jaką stawkę zaoferować.

DMP (Data Management Platform): system zarządzania danymi, często łączący dane z różnych źródeł, służący do profilowania, segmentacji i dostarczania danych do decyzji reklamowych.

Agencja mediowa: pośrednik, który planuje i realizuje kampanie reklamowe. Na slajdzie 166 jest pokazane też pojęcie “look‑alike”, czyli dopasowywanie profilu “podobnego do” istniejących klientów.

Look‑alike w prostych słowach: jeśli firma ma bazę swoich klientów (CRM), to można spróbować znaleźć w internecie osoby podobne do tych klientów. Nie trzeba znać ich nazwisk. Wystarczy porównać cechy zachowania i cechy profilu. Wtedy reklama jest kierowana do osób, które “wyglądają” na takich, co kupują.

Na slajdzie 168 prowadzący zaakcentował, co trafia do zapytania wysyłanego na giełdę reklam. To jest ważne, bo pokazuje, że aukcja nie odbywa się “anonimowo” w potocznym sensie. Zwykle przekazywane są:
identyfikator użytkownika, płeć (jeśli przypisana), rok urodzenia, numer IP, lokalizacja i zainteresowania, a także link lub informacja, z jakiej strony przychodzi użytkownik, oraz treść wyszukiwania, która doprowadziła na stronę, plus kategoria przypisana stronie.

W praktyce wygląda to tak: gdy strona się ładuje, w tle wysyłane jest zapytanie do systemu reklamowego: “mam użytkownika o takich cechach, na takiej stronie, w takim kontekście, kto chce pokazać mu reklamę i ile zapłaci?”. Systemy reklamodawców odpowiadają stawkami. Jeśli dopasowanie jest wysokie, stawka rośnie. Jeśli niskie, stawka spada.

Prowadzący podał też przykład skali finansowej na pojedyncze wyświetlenie: rzędu tysięcznych części dolara. To się wydaje mało, ale gdy pomnożysz przez ogromną liczbę odsłon i kliknięć, powstaje realny biznes.

To prowadzi do bardzo ważnego wniosku z wykładu:
żeby ten model działał, musi istnieć mechanizm identyfikacji użytkownika i powiązania go z historią zachowań. Tym mechanizmem w klasycznym internecie są ciasteczka (cookies).

Ciasteczka (cookies): co to jest i dlaczego są kluczowe

Ciasteczko to mały fragment danych zapisywany w przeglądarce, który jest potem odsyłany do serwera przy kolejnych żądaniach. Najprościej:
serwer nadaje identyfikator, przeglądarka go pamięta, i przy następnej wizycie serwer rozpoznaje, że to “ten sam” użytkownik lub “to samo” urządzenie.

Prowadzący mówił o cookies w kontekście dwóch rzeczy:
po pierwsze, cookies wspomagają dopasowanie reklam i udział w aukcji RTB, bo bez rozpoznania użytkownika trudno budować profil.
po drugie, cookies są stale aktualizowane i synchronizowane między podmiotami, co powoduje, że dane mogą “krążyć” i łączyć się między firmami.

Prowadzący dał praktyczną radę: czyścić cookies, uważać na otwarte karty, ograniczać osadzanie ciasteczek. Zastrzegł jednak, że to nie jest proste, bo wiele stron po zablokowaniu cookies działa gorzej albo wcale, albo zaczyna nękać okienkami, które wymuszają zgodę na śledzenie.

To jest ważny element “gry” między użytkownikiem a rynkiem reklamowym:
użytkownik może próbować ograniczać śledzenie, ale serwisy mają bodźce ekonomiczne, żeby śledzenie wymuszać.

WSTAW ZDJĘCIE: 170

Slajd o synchronizacji ciasteczek pokazuje dodatkowy mechanizm. Nawet jeśli różne firmy nadają Ci różne identyfikatory, to po aukcji te identyfikatory mogą zostać ze sobą powiązane. Schemat:
po zakończonej licytacji identyfikator użytkownika, który “poszedł” na giełdę reklam, trafia do zwycięzcy. Dzięki temu platforma DSP będzie mogła rozpoznać użytkownika w kolejnych licytacjach. To jest praktyczna technika, by “dopasować” identyfikatory z różnych systemów: cookie syncing (cookie matching).

WSTAW ZDJĘCIE: 171

Prowadzący rzucił odniesienie do RFC 2965 jako opisu cookies w HTTP. Na slajdzie jest RFC 6265, który w praktyce jest późniejszym i szerzej przyjmowanym dokumentem standaryzującym mechanizm cookies w HTTP. Sens tego fragmentu na wykładzie był taki: cookies to nie “magia marketingu”, tylko konkretna mechanika protokołów i standardów. Da się to czytać, analizować i badać. Prowadzący zasugerował też, że temat cookies może być dobrym tematem pracy dyplomowej.

Ciasteczka poza HTTP: DNS i “egzotyczne” identyfikatory

WSTAW ZDJĘCIE: 172
WSTAW ZDJĘCIE: 173

Prowadzący powiedział coś, co miało wybrzmieć jako ostrzeżenie: jeśli ktoś myśli, że cookies to tylko domena HTTP, to się myli, bo “ciasteczka są osadzane również w przypadku DNS”.

Żeby to było zrozumiałe, najpierw DNS.
DNS (Domain Name System) to system tłumaczenia nazw typu “example.com” na adresy IP serwerów. Kiedy wpisujesz nazwę strony, komputer pyta serwer DNS: “jaki IP odpowiada tej nazwie?”. Bez DNS musiałbyś pamiętać numery IP, a to byłoby niewygodne. DNS jest więc fundamentem korzystania z internetu.

Na slajdzie 172 widać dokument o “DNS Cookies” (to konkretna technika opisana w standardach). W samym standardzie intencją DNS cookies jest wzmocnienie bezpieczeństwa transakcji DNS i ograniczenie pewnych ataków (np. fałszowania odpowiedzi, zatruwania cache, niektórych DoS). W treści standardu podkreśla się, że DNS cookies są zwracane do adresu IP, z którego przyszło uzasadnione żądanie, więc nie mają być ogólnym mechanizmem śledzenia użytkowników.

Jednocześnie, i to jest praktyczny sens ostrzeżenia prowadzącego:
DNS jako warstwa pośrednia widzi, jakie domeny odwiedzasz. Nawet bez “cookies” w sensie ścisłym, sam fakt wykonywania zapytań DNS może być używany do profilowania: lista domen, do których pytasz, jest bardzo mocnym sygnałem Twoich zainteresowań, aktywności i usług, z których korzystasz.

Slajd 173 pokazuje Wiresharka i przechwycony fragment, gdzie widać element opisany jako “DNS cookie” oraz ciąg binarny. Prowadzący użył tego, żeby pokazać studentom, że takie identyfikatory da się zobaczyć w ruchu sieciowym i że analiza pakietów (np. w Wiresharku) pozwala wykrywać, co naprawdę dzieje się “pod spodem”.

W praktyce dla bezpieczeństwa wniosek jest taki:
nie ograniczaj myślenia o śledzeniu do “okienek zgody na cookies” w przeglądarce. Dane o użytkowniku mogą wypływać również innymi kanałami, a część z nich jest niewidoczna dla przeciętnego użytkownika.

Tracking piksel: 1x1 GIF jako niewidoczny sensor

WSTAW ZDJĘCIE: 174

Prowadzący pokazał bardzo konkretne narzędzie śledzenia, niezależne od standardowych cookies: “piksel”, czyli maleńki obrazek 1x1 osadzony w treści strony. W skali strony jest niewidoczny, ale przeglądarka musi go pobrać z serwera. A skoro pobiera, to serwer dostaje informację:
kto pobrał (adres IP, parametry przeglądarki), kiedy pobrał, z jakiej strony pobrał (nagłówek referer), a często także dodatkowe parametry zaszyte w URL.

Na slajdzie widać, że:
to jest GIF 1 piksel na 1 piksel, standard 89a, rozmiar 44 bajty. Mały, ale wystarczający, żeby uruchomić żądanie HTTP i zostawić ślad.

Prowadzący zauważył też aspekt pojemności informacyjnej: 44 bajty to 44 razy 8 bitów, czyli 352 bity. W uproszczeniu: w samym żądaniu można zaszyć sporą liczbę wariantów identyfikatorów lub parametrów (np. identyfikator kampanii, strony, sekcji). W praktyce tracking piksel nie musi “nosić danych” w obrazie, bo chodzi o to, że samo pobranie jest zdarzeniem do logowania.

Prowadzący powiedział, że znalazł taki piksel na stronie Niebezpiecznika i użył tego jako przykładu ironii:
serwis ostrzegający przed zagrożeniami sam miał w sobie element telemetrii. Jego przekaz był następujący: telemetria jest powszechna, nawet tam, gdzie użytkownik mógłby się jej mniej spodziewać.

Dopowiedzenie, żeby było zrozumiałe: to nie musi oznaczać “złej woli” serwisu. Taki piksel może pochodzić z integracji statystycznych, zewnętrznych widgetów, przycisków społecznościowych, narzędzi analitycznych. Z perspektywy prywatności i bezpieczeństwa efekt jest jednak ten sam: dane o Twojej wizycie mogą trafiać do podmiotów trzecich.

Prowadzący rozwinął to w stronę pomysłu: gdyby użyć dwóch pikseli, można by śledzić nie tylko “czy ktoś był na stronie”, ale też “które zakładki i sekcje odwiedza” i jak często. W praktyce tak się robi: event tracking, heatmapy, mierzenie scrollowania. Piksel jest po prostu najprostszą formą “czujnika”.

Big Data jako narzędzie do odtwarzania aktywności firm: wywiad gospodarczy z danych

W pewnym momencie prowadzący zmienił perspektywę: dane nie służą tylko reklamie i optymalizacji serwisów. Mogą służyć do odtwarzania tego, nad czym pracują firmy, nawet jeśli firmy tego nie ujawniają.

Mechanizm, który opisał, opiera się na prostym fakcie: pracownicy firm są jednocześnie osobami prywatnymi. Szukają rozwiązań problemów, czytają dokumentacje, wpisują zapytania w wyszukiwarki, odwiedzają fora i repozytoria. Jeśli ktoś ma dostęp do zbiorów danych o zachowaniach użytkowników (np. z brokerów danych), to może próbować:
zestawić aktywność pojedynczych pracowników lub grup i odtworzyć, jakie projekty są realizowane.

Prowadzący porównał to do klasycznego szpiegostwa: kiedyś trzeba było wysłać człowieka, który “zakręci się” wokół firmy, pociągnie za język. Dziś może być taniej i prościej: kupić hurtowo dane i je przetwarzać.

To była wypowiedź pokazująca ryzyko, ale tu trzeba dopowiedzieć bardzo wyraźnie: takie działania w praktyce mogą wchodzić w obszary prawne i etyczne (ochrona danych osobowych, tajemnice przedsiębiorstwa, nieuczciwa konkurencja). Sens wykładu nie był zachętą do łamania prawa, tylko pokazaniem, że:
jeśli dane o zachowaniach ludzi są zbierane i sprzedawane, to da się je użyć w sposób, którego ofiary nie przewidują.

Serwisy publiczne i trackery: paradoks finansowania śledzenia z pieniędzy publicznych

WSTAW ZDJĘCIE: 178
WSTAW ZDJĘCIE: 181

Prowadzący wskazał “rozdźwięk logiczny”: serwisy publiczne finansowane z pieniędzy publicznych prowadzą telemetrię i profilowanie użytkowników za pomocą trackerów.

Powiedział, że powstał raport w 2019 roku, który przeglądał serwisy różnych krajów Europy pod kątem trackerów. Zwrócił uwagę, że Polska była słabo ujęta (jego zdaniem błędnie, bo trackerów jest więcej), ale sama idea jest istotna:
na stronach publicznych pojawiają się narzędzia śledzące, często należące do wielkich podmiotów technologicznych.

Slajd 178 pokazuje długą listę domen i firm śledzących użytkowników na stronach rządowych i zdrowotnych. To wizualnie wzmacnia tezę, że profilowanie w internecie jest systemowe, a nie incydentalne.

Slajd 181 pokazuje, jakie tematy pojawiały się na tych serwisach. Są to tematy bardzo wrażliwe:
HIV, ciąża, problemy psychiczne, alkoholizm, rak. Prowadzący podkreślił, że to są rzeczy, o których użytkownicy nie chcieliby “rozmawiać publicznie”, a jednak w wyniku działania trackerów mogą powstawać profile, które sugerują, że ktoś szuka informacji o konkretnym schorzeniu, sytuacji życiowej albo problemie.

Tu ważne dopowiedzenie dla zrozumienia: profilowanie nie musi oznaczać, że ktoś zna Twoje nazwisko. Wystarczy, że system zna identyfikator urządzenia lub przeglądarki i przypisuje do niego kategorie zainteresowań. Jeśli potem ten sam identyfikator pojawi się w innym kontekście (np. w sklepie, w banku, w serwisie społecznościowym), dane mogą zostać powiązane.

Prowadzący spiął to z większą narracją: dane to “złoże złota XXI wieku”. Jest presja, by to złoże wydobywać jak najtaniej. Wspomniał też o sporach UE z Big Techami. To była rama interpretacyjna: dane użytkowników są zasobem, o który toczy się gra ekonomiczna i polityczna.

Na tym etapie wykładu główna myśl była taka:
trzeba rozumieć, że śledzenie nie dotyczy wyłącznie prywatnych serwisów. Może dotyczyć też miejsc, w których użytkownik oczekuje neutralności lub publicznego interesu.

To jest koniec pierwszej części notatki. W następnej części przejdę szczegółowo przez socjotechnikę (przykład “Lex Superior”, mechanizm presji czasu, reguły wpływu), komunikację niewerbalną i profilowanie emocji, czynnik ludzki jako podatność, przykłady błędów bankowych (Idea Bank, BZ WBK, mBank), kwestie VPN i wycieków DNS, przykład KNF, oraz model zarządzania ryzykiem i warstwowe zabezpieczenia (ISO/IEC 27001, ISO/OSI).

