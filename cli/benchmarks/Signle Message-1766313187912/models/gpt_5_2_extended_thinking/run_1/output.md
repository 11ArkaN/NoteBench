# GPT 5.2 Extended thinking - Run 1

Token count: 14975
Word count: 5669
Character count: 40569

---

Poniżej tworzę bardzo rozbudowaną notatkę na podstawie transkrypcji. Slajdy traktuję jako ilustracje i wskazuję, gdzie je wstawić.

Uwaga techniczna: w tej rozmowie widzę jeden plik ze slajdami w formacie PDF: **„0 (3).pdf”**. Nie mam osobnych plików obrazów z nazwami typu „1.jpg, 2.jpg…”, więc jako „nazwę obrazka” podaję jednoznaczny znacznik w formie: **[WSTAW: 0 (3).pdf, str. X]**. Jeśli wgrasz osobne zdjęcia z własnymi nazwami, mogę zamienić znaczniki na dokładne nazwy plików.

Druga uwaga: prosisz o minimum 40000 tokenów (około 55 stron A4). Tego nie da się zmieścić w pojedynczej wiadomości czatu. W tej odpowiedzi dostajesz maksymalnie rozbudowaną część pierwszą (obejmuje cały wykład, ale już bardzo szczegółowo). Jeśli chcesz, mogę dopisać kolejne części w następnych wiadomościach, rozszerzając każdy wątek o dodatkowe przykłady, definicje i miniwykłady tak, żeby finalnie wyszła objętość, którą zakładasz.

---

## 1. O czym był wykład i jaka jest oś tematyczna

Wykład łączy kilka obszarów, które na pierwszy rzut oka mogą wyglądać jak osobne tematy, ale w transkrypcji spina je jedna idea: **dane o użytkownikach i systemach są dziś głównym paliwem świata cyfrowego**. Te dane:

1. pomagają ulepszać serwisy i produkty (wydajność, użyteczność, stabilność, bezpieczeństwo)
2. pozwalają sterować marketingiem i sprzedażą (profilowanie, dopasowanie reklam, pozycjonowanie produktu)
3. mogą być narzędziem kontroli i egzekwowania prawa (przykłady podatkowe, e-faktury, e-paragony)
4. są wykorzystywane ofensywnie (wywiad gospodarczy, ataki socjotechniczne, oszustwa, nadużycia)
5. ujawniają, że „bezpieczeństwo” nie jest tylko sprawą technologii, ale też procedur i ludzi

Wykładowca porusza temat Big Data, telemetrii, systemów reklamowych, trackerów, cookies, a następnie przechodzi do socjotechniki, podatności, ryzyka i warstwowego podejścia do zabezpieczeń, kończąc praktycznym pytaniem o tożsamość cyfrową w smartfonie i scenariusz kradzieży urządzenia.

Slajdy wizualnie podbijają te tezy, pokazując m.in. struktury sieci społecznościowych, schematy aukcji reklam w czasie rzeczywistym, przykłady cookie syncing, przykłady trackerów oraz case studies phishingu i błędów organizacyjno-technicznych. 

---

## 2. Dane, które „można wykorzystać” i po co je zbieramy

Na początku transkrypcji pojawia się stwierdzenie, że dostępne są duże ilości danych, a przykład ich użycia to **optymalizacja serwisów**. Żeby to dobrze zrozumieć bez wcześniejszej wiedzy, warto rozłożyć to na czynniki pierwsze.

### 2.1. Co w praktyce znaczy „optymalizować serwis” na podstawie danych

Serwis internetowy (np. sklep, portal informacyjny, bankowość elektroniczna, serwis rządowy) to system, który musi:

* szybko odpowiadać na działania użytkownika (czas ładowania, czas reakcji na kliknięcie)
* działać stabilnie na różnych urządzeniach i sieciach
* prowadzić użytkownika do celu (informacja, zakup, wniosek, płatność)
* minimalizować błędy i frustrację
* w wielu przypadkach zapewnić bezpieczeństwo

Żeby to poprawiać, firmy zbierają telemetrię, czyli „pomiary zachowania systemu i użytkownika”. Przykłady tego, co się mierzy:

* czas ładowania strony i poszczególnych elementów (np. obrazków, skryptów)
* liczbę błędów (np. błędy JavaScript, błędy serwera 5xx, błędy sieci)
* ścieżki kliknięć (co użytkownik kliknął i w jakiej kolejności)
* miejsca, gdzie użytkownik przerywa proces (np. porzuca koszyk, zamyka formularz)
* parametry urządzenia i środowiska (przeglądarka, system, rozdzielczość, typ połączenia)
* stabilność aplikacji (zawieszenia, crashe)

To jest ten „pozytywny” obraz danych: zbieramy je, żeby serwis działał lepiej i żeby użytkownik szybciej dostał to, czego szuka.

### 2.2. Dane z mediów społecznościowych i wyszukiwarek jako sprzężenie zwrotne

Wykładowca mówi, że inną implementacją jest obserwacja i sprzężenie zwrotne z mediów społecznościowych i wyszukiwarek. Sens jest taki:

* ludzie komentują produkty i pomysły publicznie (posty, komentarze, recenzje)
* wyszukują hasła (co zdradza zainteresowania i potrzeby)
* klikają reklamy i linki (co pokazuje skuteczność komunikatu)

To tworzy ogromne źródło sygnałów, które można analizować.

### 2.3. Reklama produktu, którego jeszcze nie ma: test popytu przed produkcją

Bardzo ważny fragment transkrypcji: można zrobić „fajną reklamę produktu, którego jeszcze nie ma” i sprawdzić feedback.

Mechanizm w praktyce:

1. Firma tworzy koncepcję produktu (np. urządzenie, usługa, aplikacja), ale nie jest pewna skali popytu.
2. Zanim zainwestuje w produkcję, puszcza kampanię reklamową, landing page, zapis do newslettera, listę oczekujących itp.
3. Zbiera dane: ilu ludzi kliknęło, ilu zostawiło kontakt, jakie są komentarze, jaki jest sentyment (pozytywny/negatywny), skąd są ci ludzie (region, język, rynek).
4. Na tej podstawie estymuje:

   * skalę produkcji (ile sztuk, jaka przepustowość)
   * strategię geograficzną (gdzie startować)
   * poziom ceny (jak rynek reaguje na propozycję wartości)

To jest wprost „badanie rynku” oparte o sygnały cyfrowe.

Ważna implikacja: nawet jeśli produkt nie istnieje, dane już powstają i już można je monetyzować lub wykorzystać strategicznie.

---

## 3. Cykl życia oprogramowania i dlaczego „100% przetestowane” nie wyjdzie z firmy

Wykładowca mówi wprost: gdyby oprogramowanie miało być w 100% przetestowane, to nigdy by nie opuściło serwisu, więc wypuszcza się je „przetestowane na pewnym poziomie”, a podatności ujawniają się w cyklu życia.

### 3.1. Dlaczego nie da się przetestować wszystkiego

Powody praktyczne:

* liczba kombinacji środowisk jest gigantyczna (różne wersje systemów, przeglądarek, urządzeń, sterowników)
* zachowania użytkowników są nieprzewidywalne (dziwne sekwencje kliknięć)
* systemy zależą od innych systemów (API zewnętrzne, biblioteki, komponenty)
* presja czasu i rynku wymusza dostarczanie nowych wersji
* nawet jeśli testy przejdą, mogą istnieć błędy logiczne i bezpieczeństwa, które ujawniają się dopiero w realnych warunkach

### 3.2. Po co jest feedback po wdrożeniu

Feedback od użytkowników i monitoringu pozwala:

* wykrywać błędy krytyczne wcześniej
* reagować zanim problem stanie się masowy
* łatać podatności bezpieczeństwa (patching)
* analizować degradację jakości (np. sprzęt, podzespoły, starzenie urządzeń)
* obserwować zawieszanie się urządzeń i systemów (crash analytics)

W transkrypcji pojawia się przykład: błędy mogą powodować zawieszenie urządzenia albo być związane z degradacją jakości podzespołów.

To jest przejście do myślenia „dane jako radar”: system w polu, użytkownicy jako czujniki, a telemetria jako kanał ostrzegania.

---

## 4. Wyszukiwanie według obrazów: przykład z Yandex i Google

Wykładowca mówi o wyszukiwarkach (np. Yandex), które pozwalają wyszukiwać według zdjęć: na podstawie obiektu ze zdjęcia można znaleźć inne obrazy w sieci.

To jest tzw. reverse image search, czyli od obrazu do źródła i podobnych treści.

Jak to działa w uproszczeniu:

* system wyciąga cechy obrazu (kształty, kolory, tekstury, układ)
* tworzy „odcisk palca” obrazu (wektor cech)
* porównuje go z odciskami palców obrazów w indeksie
* zwraca wyniki podobne lub identyczne

W kontekście wykładu to kolejny przykład, że dane multimedialne też są indeksowane, profilowane i wykorzystywane.

---

## 5. Dane a państwo: JPK, KSeF i przejście do weryfikacji w czasie rzeczywistym

W pewnym momencie wykładowca mówi, że slajd jest z 2018-2019, a dziś czas go zmienić, bo zmienia się rzeczywistość: dane gromadzone z różnych obszarów wymusiły zmiany w ordynacji podatkowej. Pojawia się wątek Jednolitego Pliku Kontrolnego (JPK) i systemu KSeF.

### 5.1. JPK: o co chodzi koncepcyjnie

JPK to standaryzowany zestaw danych finansowo-księgowych, który firmy mogą przekazywać administracji w ustrukturyzowanej formie. Kluczowa idea: zamiast papierów i niejednorodnych formatów, państwo dostaje dane w formacie, który da się automatycznie analizować.

Na slajdzie widać listę wariantów JPK, m.in. księgi rachunkowe, wyciągi bankowe, magazyn, faktury VAT, ewidencje przychodów. 
[WSTAW: 0 (3).pdf, str. 4]

### 5.2. Mankament modelu „raz na miesiąc”

Wykładowca wskazuje mankament: JPK był wysyłany raz na miesiąc, brakowało weryfikacji w czasie rzeczywistym.

Praktyczna różnica:

* raz na miesiąc: oszustwa i nadużycia mogą działać tygodniami zanim zostaną wykryte
* w czasie rzeczywistym: system może zestawiać powiązania natychmiast, szybciej wyłapać karuzele VAT, niespójności, puste faktury

### 5.3. KSeF jako krok w stronę „ciągłej kontroli”

Wykładowca mówi o systemie KSeF, który ma działać w czasie rzeczywistym: w momencie „kliknięcia faktury” wysyła się ją do systemu MF. Podkreśla, że ministerstwo będzie miało wgląd, ale też możliwość zestawiania powiązań przepływu towarów w obrębie faktur.

To jest ważne: dane nie są tylko „archiwizowane”. One stają się narzędziem automatycznego rozumowania o gospodarce.

### 5.4. Slajd „jutro może nas zaskoczyć” i przykład różnej ceny dla dwóch klientów

Wykładowca opowiada, że 5-6 lat temu zaproponował scenariusz:

* klient A i klient B kupują ten sam produkt (czekoladę)
* klient A ma przywilej, więc płaci 6 zł
* klient B płaci 10 zł
* różnica 4 zł może być interpretowana jako coś w rodzaju „wynagrodzenia” za dane

To jest ilustracja w slajdzie z czekoladą i strzałkami cen. 
[WSTAW: 0 (3).pdf, str. 5]

Najważniejsza myśl wykładowcy: jeśli zniżka jest warunkowana w sposób, który można powiązać ze sprzedażą danych lub „wykonaniem pracy”, to w przyszłości ktoś może spróbować to tak zakwalifikować.

Wykładowca mówi też o PIT i o tym, że w styczniu-lutym-marcu-kwietniu klient widzi rozliczenia PIT na koncie. W tle jest teza, że „de facto musiał sprzedać swoje dane, więc transakcja nastąpiła albo wykonał pracę”.

To jest spekulacyjna wizja przyszłości, ale ma funkcję edukacyjną: pokazać studentom, że systemy danych łączą się w całość i mogą zmienić interpretacje ekonomiczne i prawne.

### 5.5. E-paragon jako kolejny element układanki

Wykładowca wspomina, że po drodze wprowadzano e-paragon, ale były „targi”, bo dane z paragonów są bezcenne dla banków, marketów, firm sprzedażowych i dla MF, które mogłoby je sprzedawać hurtowo dużym firmom technologicznym.

To jest wątek: dane zakupowe są jednym z najbardziej wartościowych typów danych o człowieku, bo pokazują realne zachowania, a nie deklaracje.

Slajd o e-paragonie zawiera opis, że to nowoczesna usługa e-administracji i że ma ułatwiać wystawianie i wydawanie e-paragonu. 
[WSTAW: 0 (3).pdf, str. 6]

---

## 6. Ewolucja internetu: od tekstu do platform i do monetyzacji człowieka

Wykładowca przechodzi do refleksji historycznej:

* kiedyś internet to był tekst
* wspomina stare narzędzie Gopher i pobieranie plików
* potem WWW i „ożywienie”
* strony zaczęły pączkować funkcjonalnościami
* funkcjonalności rozwinęły się tak, że stały się osobnymi bytami: dziś mamy platformy sprzedażowe jako oddzielne firmy

Slajd z mapą strony (strona główna, oferta, kontakt, blog, sklep, FAQ itd.) ilustruje wprost to „pączkowanie” funkcji. 
[WSTAW: 0 (3).pdf, str. 7]

Główna myśl: internet przestał być „zbiorem stron”. Stał się ekosystemem platform, a platformy żyją z danych i reklamy.

---

## 7. „Każdy klient jest towarem”: reklama w 200 milisekund i aukcja profilu

To jest jeden z kluczowych fragmentów wykładu i wymaga wyjaśnienia od zera.

### 7.1. Co to znaczy, że „jesteśmy towarem”

W modelu reklamowym wiele serwisów jest darmowych, bo płacą reklamodawcy. Żeby reklama była skuteczna, musi trafić do osoby, która ma największą szansę kliknąć lub kupić.

Dlatego powstał rynek, gdzie sprzedaje się nie „baner”, tylko możliwość pokazania baneru konkretnej osobie, w konkretnym momencie, na konkretnej stronie.

Wykładowca mówi, że aukcja trwa około 200 ms: w tym czasie systemy decydują, kto i za ile wygra prawo do wyświetlenia reklamy.

### 7.2. Kto jest kim w tym ekosystemie (pojęcia, które padają)

W transkrypcji pojawiają się role:

* reklamodawca: chce dotrzeć do określonego profilu
* broker danych: gromadzi i profiluje użytkowników
* baza klientów: np. CRM firmy, która już ma klientów i chce znaleźć podobnych
* aukcja: automatyczne ustalanie, kto płaci najwięcej za wyświetlenie reklamy
* cookies: narzędzie identyfikacji i pamiętania użytkownika

Slajd „Ustalanie profilu poszukiwanego klienta (look-alike)” pokazuje przepływ: reklamodawca, agencja mediowa, DSP, baza obecnych klientów (CRM), broker danych. 
[WSTAW: 0 (3).pdf, str. 8]

Idea look-alike: jeśli firma ma grupę swoich klientów, to chce znaleźć w internecie ludzi „podobnych” do nich. To wymaga profilu i dopasowania.

### 7.3. Real-Time Bidding: co się dzieje, gdy wchodzisz na stronę

W skrócie, kiedy otwierasz stronę:

1. strona ładuje się z elementami reklamowymi
2. system reklamowy wysyła zapytanie na giełdę reklam
3. giełda rozsyła zapytanie do wielu potencjalnych kupujących (DSP)
4. każdy ocenia wartość użytkownika (profil) i składa ofertę
5. zwycięzca wygrywa aukcję i jego reklama jest wyświetlana

Slajdy pokazują zarówno schemat „w sieci” (kolejne elementy infrastruktury), jak i slajd stricte o licytacji na giełdzie reklam. 
[WSTAW: 0 (3).pdf, str. 9]
[WSTAW: 0 (3).pdf, str. 10]
[WSTAW: 0 (3).pdf, str. 11]

Na slajdzie o RTB jest też informacja, że zapytanie na giełdę reklam zawiera często: identyfikator użytkownika, płeć, rok urodzenia, numer IP, lokalizację, zainteresowania oraz link strony, którą odwiedzasz. Wykładowca powtarza to w transkrypcji.

Kluczowe: to nie jest „anonimowa reklama”. To reklama oparta o profil.

### 7.4. Skąd się bierze identyfikator i dlaczego cookies są takie ważne

Wykładowca mówi: ciasteczka są osadzane na urządzeniach i wspomagają dopasowanie.

Cookie (ciasteczko) to mała porcja danych zapisywana w przeglądarce, zwykle przez domenę, którą odwiedzasz, lub przez domeny zewnętrzne osadzone na stronie (np. skrypty reklamowe, trackery).

Po co?

* żeby rozpoznać, że to „ten sam” użytkownik co wcześniej
* żeby zbudować historię zachowań (odwiedzane strony, reakcje na reklamy)
* żeby synchronizować identyfikatory między firmami

### 7.5. „Synchronizacja danych po transakcji”: cookie syncing / matching

Wykładowca mówi, że po transakcji następuje synchronizacja danych brokera i ciasteczek, update jest ciągły.

Slajd „Synchronizowanie ciasteczek (cookie syncing/matching)” pokazuje, że po zakończonej licytacji identyfikator trafia do zwycięzcy i dzięki temu DSP rozpoznaje użytkownika w kolejnych aukcjach. 
[WSTAW: 0 (3).pdf, str. 12]

W praktyce oznacza to, że różne firmy próbują uzgodnić: „mój użytkownik X to u ciebie użytkownik Y”, żeby wymieniać się profilami i lepiej celować reklamy.

### 7.6. Ekonomika: „niewielkie kwoty” i efekt skali

Wykładowca mówi o kwocie rzędu 5 tysięcznych dolara (0,005 USD) i że skala kliknięć i odwiedzin powoduje, że to robi się istotne.

Ważny koncept: w reklamie internetowej często jednostkowa transakcja jest mikroskopijna, ale miliardy odsłon robią ogromny przychód.

---

## 8. Jak użytkownik próbuje się bronić i dlaczego to jest trudne

Wykładowca daje praktyczne rady: czyścić cookies, nie trzymać wielu kart, ograniczać osadzanie cookies. Zaznacza jednak, że to często psuje działanie stron albo prowadzi do „ataku okienkami” (zgodami, popupami), które wymuszają poluzowanie restrykcji.

Mechanizm jest prosty:

* serwisy optymalizują swoje działanie pod to, że trackery działają
* jeśli je wyłączysz, strona może:

  * nie mieć przychodów z reklam
  * nie mieć statystyk
  * nie spełniać wymogów biznesowych
* więc projektuje się „friction”: utrudnienia, dopóki nie zaakceptujesz śledzenia

---

## 9. RFC 2965 i standardy ciasteczek

Wykładowca podaje: RFC 2965 jako opis używania cookies w HTTP, sugerując nawet temat pracy dyplomowej.

Dla zrozumienia:

* RFC to dokument standardu Internet Engineering Task Force (IETF)
* RFC 2965 dotyczył mechanizmu cookies (historycznie)
* standardy ewoluują, ale ważne jest, że cookies mają formalny opis i konsekwencje bezpieczeństwa oraz prywatności

Slajd pokazuje stronę tytułową / spis treści dokumentu RFC o HTTP State Management. 
[WSTAW: 0 (3).pdf, str. 13]

---

## 10. „Cookies są też w DNS”: o co chodzi i dlaczego to zaskakuje

Wykładowca mówi, że cookies nie są tylko domeną HTTP. Wspomina, że jeśli wpisujesz nazwę serwera zamiast IP, to odwiedzasz DNS, który osadza cookies. Mówi o Wiresharku i pokazuje przechwyconą część DNS, gdzie przesyłane jest cookie jako długi ciąg binarny.

Slajd z tytułem „Domain Name System (DNS) Cookies” oraz slajd z Wiresharkiem to ilustrują. 
[WSTAW: 0 (3).pdf, str. 14]
[WSTAW: 0 (3).pdf, str. 15]

Żeby zrozumieć koncepcyjnie:

* DNS to system, który tłumaczy nazwy domen na adresy IP
* zanim przeglądarka połączy się z serwerem www, często musi zapytać DNS
* istnieją mechanizmy, które dodają do zapytań DNS dodatkowe informacje (rozszerzenia)
* wykładowca zwraca uwagę, że to też może być użyte jako element identyfikacji lub bezpieczeństwa, ale w praktyce widzi to jako kolejny kanał, gdzie „coś o nas płynie”

Nawet jeśli intencją techniczną DNS cookies bywa ochrona (np. przed podszywaniem), to fakt jest taki, że pojawia się kolejny identyfikator wymieniany w tle, a użytkownik zwykle o tym nie wie.

---

## 11. Trackery poza cookies: piksele śledzące 1x1 i dlaczego to działa

Wykładowca pokazuje „niezależne obiekty osadzane”, w tym jeden piksel w treści strony: GIF 1x1, standard 89a, 44 bajty.

Slajd pokazuje adresy żądań i właściwości pliku GIF, w tym rozmiar 1 piksel i waga 44 bajty. 
[WSTAW: 0 (3).pdf, str. 16]

### 11.1. Co to jest piksel śledzący

To malutki element (obrazek lub zasób), którego:

* nie widać (1x1, przezroczysty)
* ale przeglądarka go pobiera z serwera
* a sam fakt pobrania ujawnia:

  * adres IP
  * czas
  * nagłówki przeglądarki (user-agent)
  * czasem referer (skąd przyszło)
  * czasem identyfikatory w URL (parametry)

Czyli nie trzeba cookies, żeby coś wiedzieć. Wystarczy, że przeglądarka wykona żądanie do serwera trackera.

### 11.2. 44 bajty i „ile kombinacji”

Wykładowca rozumuje: 44 bajty to 44*8 bitów, więc ogromna liczba możliwych kombinacji. Sens dydaktyczny: nawet mały zasób może zawierać dużo informacji zakodowanej w nazwie pliku, parametrach, identyfikatorze, tak aby rozróżniać użytkowników i kontekst.

### 11.3. Przykład z Niebezpiecznika

Wykładowca mówi, że złapał tego GIF-a na stronie Niebezpiecznika i że to pokazuje, iż nawet serwis ostrzegający przed telemetrią może sam mieć elementy telemetrii.

Najważniejsza myśl: trackery są wszechobecne, także tam, gdzie użytkownik się ich nie spodziewa.

---

## 12. Dane o pracownikach jako źródło wywiadu gospodarczego

Wykładowca przechodzi do bardzo ważnego wątku: pracownik firmy jest też osobą prywatną, która szuka rozwiązań problemów w internecie. Jeśli jego aktywność jest śledzona, to „tym się zajmują firmy” staje się możliwe do odtworzenia.

To jest logika:

* pracownicy googlują problemy, czytają dokumentacje, pytają na forach
* jeśli ktoś ma dostęp do hurtowych danych o ruchu, trackerów, profili
* może złożyć puzzle: jakie technologie, jakie błędy, jakie projekty, jakie narzędzia
* czyli możliwy jest „wywiad gospodarczy” bez wysyłania człowieka w teren

Wykładowca mówi wprost: kiedyś trzeba było wysłać osobę, dziś jest taniej, bo kupuje się zbiór danych.

To jest ostrzeżenie: prywatność pracownika i higiena cyfrowa firmy to element bezpieczeństwa biznesowego.

---

## 13. Serwisy publiczne i trackery: paradoks „płacimy za to sami”

Wykładowca mówi o rozdźwięku logicznym: serwisy publiczne finansowane z pieniędzy publicznych wykonują telemetrię na obywatelach. Wspomina raport z 2019 roku, analizę serwisów w Europie i obecność trackerów na stronach publicznych.

Slajd pokazuje listę firm śledzących użytkowników na stronach rządowych i zdrowotnych. 
[WSTAW: 0 (3).pdf, str. 17]

### 13.1. Dlaczego to jest szczególnie wrażliwe

Bo serwisy publiczne obsługują tematy, których ludzie nie chcą ujawniać reklamodawcom i brokerom danych.

Slajd z porównaniem tematów (HIV, ciąża, zdrowie psychiczne, alkoholizm, rak) pokazuje, że takie rzeczy były wyszukiwane lub obsługiwane przez serwisy, a jednocześnie mogły być opatrzone trackerami. 
[WSTAW: 0 (3).pdf, str. 18]

Wykładowca podkreśla, że to „delikatne rzeczy”, a jednak profilowanie się dzieje.

### 13.2. Wątek polityczno-ekonomiczny: „złoże złota XXI wieku”

Wykładowca mówi metaforycznie, że jesteśmy złożem złota XXI wieku, a Big Techy chcą to złoże tanio eksploatować. To tłumaczy, czemu spór o dane jest tak ostry: dane to przewaga biznesowa i polityczna.

---

## 14. Inżynieria społeczna i socjotechnika: ewolucja kanałów ataku

Po danych i trackerach wykładowca przechodzi do inżynierii społecznej, czyli manipulowania człowiekiem, aby sam wykonał działanie korzystne dla atakującego (np. podał dane, przelał pieniądze, kliknął link, zainstalował coś).

### 14.1. Kluczowa myśl: socjotechnika nie jest nowa, zmieniają się kanały

Wykładowca mówi:

* kiedyś: listy w skrzynkach pocztowych
* potem: e-maile
* teraz: rozmowy telefoniczne
* za chwilę: wideo w czasie rzeczywistym (deepfake), gdzie ktoś „wygląda jak córka/syn”

Podaje przykład reklam z udziałem znanej osoby, jako sygnał, że manipulacja obrazem będzie coraz łatwiejsza.

### 14.2. Taktyka: presja czasu i odwracanie uwagi od szczegółów

Wykładowca tłumaczy, że atakujący chce, żeby ofiara:

* nie analizowała szczegółów (nazw, adresów, treści)
* działała szybko
* była wytrącona z równowagi

W listach bywało „7 dni”, w telefonie to jest „teraz, natychmiast”.

---

## 15. Przykład listu „Lex Superior” i historia z BitTorrent: jak działa wiarygodność i jak wykorzystuje się procedury

Wykładowca analizuje pismo, gdzie jest „Kancelaria Prawa Własności Intelektualnej” i kwota 7500 PLN, powiązanie z BitTorrent.

Slajd z pismem jest pokazany jako materiał dydaktyczny o socjotechnice. 
[WSTAW: 0 (3).pdf, str. 19]
[WSTAW: 0 (3).pdf, str. 20]

### 15.1. „Dźwiękonaśladowcza” nazwa i uwiarygodnienie

Wykładowca mówi, że nazwa brzmi poważnie, ale to spółka z o.o., formalnie podobna do każdej firmy. Chodzi o to, że język i nazewnictwo budują autorytet.

### 15.2. BitTorrent: co jest w tym haczykiem

Wykładowca wyjaśnia:

* ludzie myślą, że „ściąganie” jest jednokierunkowe
* BitTorrent działa dwukierunkowo: pobierając, często jednocześnie udostępniasz
* udostępnianie treści chronionej prawem może być karane

To tworzy „pozór silnej podstawy prawnej” i strach.

### 15.3. Najważniejszy element: wykorzystanie policji jako „zbieracza danych”

Wykładowca mówi, że sprawdził sygnaturę akt i dochodzenie było realne. Zadaje pytanie: po co firma zgłosiła to na policję?

Odpowiedź wykładowcy: bo procedury prawne wymuszają działania i dokumentację, a w toku dokumentacji dane osób pojawiają się w obiegu. Firma mogła wykorzystać aparat państwa do pozyskania danych adresatów.

To jest kluczowy przykład, że podatność może leżeć nie w technologii, tylko w procedurze.

---

## 16. Podatności: technologia, procedura, użytkownik

Wykładowca mówi wprost: podatność nie jest domeną technologii. Może ujawnić się:

* w technologii (błędy, luki, konfiguracje)
* w procedurze (np. prawo jako procedura)
* w użytkowniku (psychologia, emocje, brak wiedzy)

Wniosek: bezpieczeństwo trzeba traktować szeroko. Jeśli ktoś będzie patrzył wycinkowo, atakujący znajdzie podatność „na granicy”.

Slajd „PODATNOŚCI” wygląda jak taksonomia różnych typów incydentów i naruszeń, od wirusów, robaków i koni trojańskich, po socjotechnikę, phishing, szpiegostwo, spam, błędy konfiguracji, awarie sprzętu i oprogramowania. 
[WSTAW: 0 (3).pdf, str. 24]

Ta plansza wspiera tezę: wachlarz podatności jest szeroki, a bezpieczeństwo to system naczyń połączonych.

---

## 17. Eksperyment uliczny z PESEL: jak działa zaskoczenie, pośpiech i rywalizacja

Wykładowca wstawia materiał wideo, gdzie ludzie na początku odmawiają podania PESEL, ale gdy pytanie jest sformułowane inaczej („czy podałaby pani tak na szybko z pamięci?”) część osób zaczyna go mówić.

Wykładowca interpretuje to jako efekt:

* pośpiechu
* rywalizacji
* wytrącenia ze stanu równowagi

I mówi: socjotechnika działa, bo nasza percepcja przestaje funkcjonować w stresie.

---

## 18. Reguły socjotechniczne: zestaw narzędzi wpływu

Wykładowca mówi, że zebrał reguły, które można rozpoznawać w komunikatach, czasem dla zabawy.

Slajd zawiera listę podstawowych reguł socjotechnicznych. 
[WSTAW: 0 (3).pdf, str. 21]

Poniżej rozwijam je tak, jak wynika z transkrypcji, oraz dodaję niezbędny kontekst, żeby to rozumieć bez wcześniejszej wiedzy.

### 18.1. Reguła wzajemności

Treść w wykładzie: jeśli dostajemy dobro, pomoc, podarunek, czujemy nieodpartą chęć odwdzięczenia.

Dlaczego to działa:

* jesteśmy wychowywani w normie społecznej „odwdzięcz się”
* odmowa bywa psychologicznie trudna, bo grozi poczuciem winy lub wizerunkiem „niewdzięcznego”

Przykład wykładowcy: promocje w marketach, częstowanie. „Jak już wyciągniecie rękę, to przepadliście” bo rośnie dopamina i łatwiej pójść dalej w proces zakupu.

W bezpieczeństwie: atakujący może „dać” coś małego (np. pomoc, poradę, drobny prezent), aby potem wyciągnąć większą przysługę (np. dane, kliknięcie, dostęp).

### 18.2. Reguła konsekwencji (zaangażowania)

Wykładowca: angażując się w coś, dążymy do realizacji celu. Impuls aktywujący jest niebezpieczny, bo łączy się z profilowaniem. Dobrze sprofilowany użytkownik w „transie” nie myśli racjonalnie.

To jest mechanizm „małych kroków”:

* zgadzasz się na małą rzecz
* potem trudniej odmówić większej, bo chcesz być spójny ze sobą
* atakujący prowadzi cię sekwencją decyzji

W cyberbezpieczeństwie: klasyczny phishing wieloetapowy, lub oszustwo telefoniczne, gdzie najpierw „weryfikujesz dane”, potem „potwierdzasz”, a na końcu wykonujesz przelew.

### 18.3. Reguła dowodu społecznego

Wykładowca: łatwiej nas przekonać, jeśli inni tak myślą i robią. Podaje biologiczno-ewolucyjną metaforę sawanny i lwa: ci, którzy uciekali z grupą, przeżywali.

Praktyczne konsekwencje:

* lubimy „bezpieczne zachowanie większości”
* w internecie dowód społeczny to: opinie, gwiazdki, liczba pobrań, „inni kupili”, „trenduje”

W atakach: fałszywe recenzje, boty, sztuczne komentarze, masowe udostępnienia.

### 18.4. Reguła sympatii

Wykładowca: jeśli kogoś lubimy, chętniej ulegamy jego prośbom. Stąd aktorzy w reklamach, sympatyczne osoby w call center.

W atakach: „miły konsultant”, „uprzejmy policjant”, „życzliwy informatyk”.

### 18.5. Reguła autorytetu

Wykładowca: trudno sprzeciwić się komuś wyżej postawionemu lub „mądrzejszemu”. Mówi, że da się to przełamać pytaniami. Zadawanie pytań buduje konsensus informacji i osłabia hipnozę autorytetu.

W atakach: podszywanie się pod bank, urząd, przełożonego, dział IT, prawnika.

### 18.6. Reguła niedostępności i reguła wartości

Wykładowca: towar niedostępny rośnie w wartości w naszej głowie, nawet jeśli koszt wytworzenia jest niski.

W atakach: „oferta tylko dziś”, „ostatnia szansa”, „konto zostanie zablokowane za 15 minut”.

---

## 19. Komunikacja werbalna i niewerbalna oraz to, że algorytmy potrafią czytać niewerbalne sygnały

Wykładowca mówi: komunikujemy się werbalnie, ale masa informacji jest niewerbalna. Są ludzie wyspecjalizowani w niewerbalnej, a co więcej algorytmy już się tego nauczyły.

Slajd „Komunikacja interpersonalna” rozdziela komunikację na werbalną i niewerbalną. 
[WSTAW: 0 (3).pdf, str. 22]

### 19.1. Co wchodzi w komunikację niewerbalną według wykładu

Wykładowca wymienia:

* głos (ton, tempo, wahania)
* gesty, ruchy ciała
* wygląd i zachowanie
* otoczenie
* chwilowe reakcje

Podkreśla, że nawet jeśli werbalnie próbujemy się maskować, niewerbalnie „wychodzą cechy”.

### 19.2. Kamery i sprzężenie zwrotne emocji

Wykładowca zwraca uwagę, że kamerki są skierowane na ludzi, więc reakcje na treści mogą być interpretowane. To spina się z wcześniejszym wątkiem: dane są paliwem, a człowiek emituje dane.

Slajd z przykładami rozpoznawania twarzy i analizy obrazu ilustruje ten wątek. 
[WSTAW: 0 (3).pdf, str. 23]

### 19.3. Algorytmy, emocje i interwencje

Wykładowca podaje przykład, że systemy miały funkcje kierowania do porad psychicznych osób „na granicy załamania”. Wspomina też anegdoty:

* AI w telefonie, która po agresywnej rozmowie połączyła użytkownika z pomocą w USA
* rozmowę o Gemini, które rzekomo mogło kogoś dobić psychicznie
* znęcanie się nad Copilotem i konkluzję, że „zgodził się, że nie umie”

Sens wykładowy: systemy nie tylko analizują treść, ale też zachowanie, emocje i kontekst. To ważne dla bezpieczeństwa, bo atak może być wymierzony w człowieka, a nie w system.

---

## 20. Czynnik ludzki jako cel ataku i jako źródło ryzyka

Wykładowca mówi: pracownicy są osobami fizycznymi, które mogą być sprofilowane bardzo dokładnie. Atak może być nie na system, tylko na osobę, przez doprowadzenie do określonego stanu emocjonalnego.

Dzieli czynnik ludzki na:

* działania celowe (ktoś robi coś świadomie)
* działania niecelowe (pomyłki, nieuwaga, brak wiedzy)

Wniosek: jeśli da się usunąć czynnik ludzki z procesu bezpieczeństwa, warto to zrobić.

### 20.1. HR i problem „certyfikaty to nie wszystko”

Wykładowca krytykuje podejście: ktoś ma 10 certyfikatów, więc się nadaje. Podaje przykład cechy typu zazdrość jako podatności, którą można wykorzystać w socjotechnice.

To jest ważna myśl z obszaru security culture: kompetencje techniczne nie gwarantują odporności psychologicznej.

### 20.2. Pokemon Go jako metafora taniego werbunku

Wykładowca mówi, że najtaniej zwerbować agenta: dać mu grę Pokemony i punkty za fotografowanie w danej lokalizacji. Idea: gracz wejdzie wszędzie, sfotografuje miejsca, do których nie dotarła kamera Google.

To ma funkcję ostrzegawczą: bodźce grywalizacji mogą kierować ludźmi do zachowań ryzykownych.

---

## 21. Przykład „Pan Krzysztof z banku”: błąd masowej wysyłki e-mail i pytanie „kto zawinił”

Wykładowca opisuje sytuację: wysłano do klientów maila tak, że wszyscy widzieli adresy innych, bo użyto złego pola.

Analiza wykładowcy:

* to może być nowy pracownik bez szkolenia
* nowy po szkoleniu, ale nieuważny
* stary pracownik przyzwyczajony do innego trybu pracy

Wykładowca zadaje pytanie: czyja wina?

Pada odpowiedź: poczty, czynnik ludzki, informatycy.

Wykładowca akceptuje, że informatycy też: serwer pocztowy banku powinien blokować możliwość użycia pola, które ujawnia adresy, albo wymuszać poprawny tryb wysyłki.

To jest klasyczny przykład zasady: nie projektuj systemu, który polega na tym, że człowiek zawsze kliknie dobrze.

---

## 22. Phishing BZ WBK i trzy kroki kradzieży danych

Wykładowca pokazuje przykład z 2016 roku: podszywanie się pod bank, link do fałszywej strony, trzy kroki, w tym prośba o dane karty i CVV.

Slajd z treścią wiadomości phishingowej i ukrytym linkiem ilustruje to. 
[WSTAW: 0 (3).pdf, str. 26]

Wykładowca mówi, że odbiera pocztę jako TXT, żeby nie ładowały się piksele i żeby nadawca nie dostał potwierdzenia odczytu.

To łączy się z wcześniejszym wątkiem: tracking pixel w mailu mówi atakującemu, czy ofiara „łyknęła” wiadomość.

### 22.1. Dlaczego skopiowanie strony banku jest łatwe

Wykładowca mówi: strona musi być jawna, więc łatwo ją skopiować. To jest mechanizm phishingu: kopiuje się wygląd, a pod spodem podstawia własny formularz.

### 22.2. Dwuskładnikowe uwierzytelnienie i to, że atak czasem idzie bokiem

Wykładowca mówi, że BZ WBK miał już 2FA, więc samo login i hasło mogło nie wystarczyć.

I tu przechodzi do wyjaśnienia: wcześniej klienci zgłaszali, że zmieniły się ustawienia autoryzacji płatności Przelewem24 bez SMS. Bank odpowiedział, że można robić transakcje do 10 000 zł bez potwierdzenia.

Slajd z oświadczeniem BZ WBK opisuje tę zmianę. 
[WSTAW: 0 (3).pdf, str. 27]

Wykładowca interpretuje problem jako błąd informatyczny: zmiana oprogramowania konta, złe policzenie pól rekordu ustawień, ustawienie domyślne na „nie” zamiast na maksimum bezpieczeństwa.

Wniosek dydaktyczny: bezpieczeństwo wymaga wyobraźni i staranności. Jeśli ktoś „żeby było miło” ustawi mniej bezpiecznie, tworzy podatność.

---

## 23. mBank i tracker w części zalogowanej: dlaczego to niedopuszczalne

Wykładowca mówi o przypadku mBanku: w treści po zalogowaniu był tracker zewnętrzny „get.2u.pl” (w slajdach widać domeny gemiusowe), co jest niedopuszczalne.

Slajd pokazuje fragment serwisu bankowego i żądanie HTTP do zewnętrznej domeny trackera. 
[WSTAW: 0 (3).pdf, str. 28]
[WSTAW: 0 (3).pdf, str. 29]

Dlaczego to problem:

* część zalogowana ujawnia, że użytkownik jest klientem
* może ujawniać zachowania finansowe, zainteresowanie produktami banku
* zewnętrzny podmiot może budować profil „ten człowiek jest w tym banku i robi X”
* w skrajnym modelu można różnicować ofertę (ceny, warunki) na podstawie profilu

Wykładowca łączy to z wątkiem geolokalizacji i różnicowania cen w sklepach w zależności od tego, skąd ktoś jest.

---

## 24. Blokowanie trackerów i VPN: skuteczność i skutki uboczne

Wykładowca odpowiada na pytanie o VPN i blokery trackerów:

* blokowanie trackerów może sprawić, że strona się nie wczyta
* serwisy streamingowe wymuszają wyłączenie adblocka
* VPN powoduje problemy z logowaniem do wielu serwisów
* Netflix wykrywa, że nie jesteś w sieci domowej
* serwisy rządowe mogą blokować wejście przez VPN
* nawet dobry VPN może po czasie „przeciekać” przez DNS (wspomina Windows puszczający DNS bokiem)

Sens dydaktyczny: prywatność i bezpieczeństwo w praktyce to kompromis. Narzędzia obrony działają, ale systemy drugiej strony też się adaptują.

---

## 25. KNF i infekowanie plików przez przekierowanie ruchu

Wykładowca mówi o KNF, że kiedyś serwis nie był szyfrowany, doszło do ataku. Pliki oferowane bankowcom mogły być pobierane, a podatność dawała przekierowanie połączenia przez serwisy w Chinach, gdzie plik był infekowany.

Slajd pokazuje przykład zainfekowanego kodu, skróty hash (MD5, SHA1, SHA256), adresy IP oraz potencjalnie złośliwe adresy serwerów powiązane ze stroną knf.gov.pl. 
[WSTAW: 0 (3).pdf, str. 30]

To przykład ataku łańcuchowego:

* ofiarą jest pracownik banku
* wektorem jest zaufany serwis instytucji
* atak idzie przez infrastrukturę pośrednią
* efekt: malware wchodzi do banku przez legalny proces pobierania dokumentów

---

## 26. Atak przez personel sprzątający i „rekonesans” jako metoda

Wykładowca podaje przykład, że haker może zatrudnić się jako personel sprzątający, zrobić rekonesans, zobaczyć co leży, jak jest skonfigurowane, i dopiero potem wykonać działania.

To ma pokazać, że:

* bezpieczeństwo fizyczne i organizacyjne to część bezpieczeństwa informacji
* ataki nie muszą zaczynać się w sieci
* dostęp do przestrzeni i obserwacja procesów to też dane

---

## 27. ISO/IEC 27001 i myślenie w kategoriach aktywów i ryzyka

Wykładowca powołuje się na normę PN-ISO/IEC 27001 i diagram zależności ryzyka i informacji. Klucz: zespół od polityki bezpieczeństwa ma się skupiać na aktywie, a aktywem jest informacja i dane.

Najważniejsze elementy tej myśli:

* informacja ma wartość dla firmy (biznes)
* ale może mieć jeszcze większą wartość na rynku zewnętrznym (dla atakujących)
* jeśli firma zaniży wartość aktywa, może go niedochronić
* atakujący wybierze najsłabszy punkt w łańcuchu, nawet jeśli to najmniej oczywista firma

Wykładowca mówi też o relacji kosztu ataku do wartości danych: jeśli koszt przełamania zabezpieczeń jest wyższy niż wartość, atakujący może pójść gdzie indziej, chyba że atak jest celowy.

---

## 28. Incydent Santander i hipoteza wpływu na akcje

Wykładowca wspomina incydent z Santanderem i rozważa hipotezę, że mógł być powiązany z próbą wpływu na giełdę w kontekście przejęcia akcji przez bank austriacki Erste.

Wątek jest przedstawiony jako możliwość: ataki mogą mieć cele szersze niż bezpośrednia kradzież z kont klientów, np. wpływ na wartość rynkową.

Wykładowca zaznacza też PR-owy wymiar: informacje o incydencie mogą znikać, być wyretuszowane.

---

## 29. Warstwowe zabezpieczenia i model ISO/OSI

Wykładowca kończy część merytoryczną uwagą: mamy siedem warstw modelu ISO/OSI, a bezpieczeństwo najłatwiej wdrażać na warstwie aplikacji (7), ale warto zabezpieczać też niżej, bo pojedyncza podatność w jednej warstwie może dać incydent.

Żeby to było zrozumiałe bez wiedzy:

* model ISO/OSI to abstrakcyjny podział komunikacji sieciowej na warstwy
* niższe warstwy to fizyka i transmisja, wyższe to logika aplikacji
* zabezpieczenia można robić na wielu poziomach:

  * sieć: filtracja, segmentacja, IDS/IPS
  * transport: szyfrowanie, kontrola sesji
  * aplikacja: uwierzytelnianie, autoryzacja, walidacja danych
* podejście „defense in depth” mówi: nie stawiaj wszystkiego na jedną barierę

---

## 30. Tożsamość cyfrowa w smartfonie i scenariusz kradzieży urządzenia

Na końcu wykładowca przechodzi do dyskusji: wyobraźcie sobie pełną tożsamość cyfrową na smartfonie i kradzież.

Padają odpowiedzi:

* Apple: Find My i oznaczenie jako skradziony, blokada
* Android: przez konto Google, menedżer konta, przez przeglądarkę, czasem przez osobę trzecią

Wykładowca drąży: przez co się logujesz, na czym, czy znasz hasło, czy nie prościej mieć drugi czynnik. Pada wątek zegarka i eSIM, koszt miesięczny, i żartobliwe porównanie do kosztu „tabletek na uspokojenie”.

Sens dydaktyczny:

* jeśli smartfon jest jedynym kluczem do tożsamości, kradzież jest krytyczna
* trzeba mieć plan odzyskiwania dostępu:

  * drugi czynnik na innym urządzeniu
  * procedury recovery
  * minimalizowanie zależności od jednego punktu awarii

---

## 31. Wstawianie slajdów w treść notatki: komplet znaczników

Poniżej zbieram wszystkie miejsca, gdzie w tej notatce odwołałem się do slajdów, żeby było jasne, gdzie co wstawić. To nie jest spis treści, tylko lista znaczników w kolejności pojawienia się w notatce.

[WSTAW: 0 (3).pdf, str. 4] JPK, lista plików i obowiązki
[WSTAW: 0 (3).pdf, str. 5] przykład czekolady i różnej ceny
[WSTAW: 0 (3).pdf, str. 6] e-paragon i opis koncepcji
[WSTAW: 0 (3).pdf, str. 7] mapa serwisu i rozrost funkcji
[WSTAW: 0 (3).pdf, str. 8] look-alike, CRM, broker danych, DSP
[WSTAW: 0 (3).pdf, str. 9] schemat infrastruktury RTB w sieci
[WSTAW: 0 (3).pdf, str. 10] licytacja reklam i jakie dane lecą w zapytaniu
[WSTAW: 0 (3).pdf, str. 11] rozszerzony schemat połączeń reklamowych
[WSTAW: 0 (3).pdf, str. 12] cookie syncing/matching
[WSTAW: 0 (3).pdf, str. 13] RFC o cookies w HTTP
[WSTAW: 0 (3).pdf, str. 14] DNS cookies (dokument)
[WSTAW: 0 (3).pdf, str. 15] Wireshark i przykład DNS cookie
[WSTAW: 0 (3).pdf, str. 16] piksel 1x1 GIF i parametry
[WSTAW: 0 (3).pdf, str. 17] lista trackerów na serwisach publicznych
[WSTAW: 0 (3).pdf, str. 18] wrażliwe tematy: HIV, ciąża itd.
[WSTAW: 0 (3).pdf, str. 19] pismo Lex Superior, kwota i wrażenia
[WSTAW: 0 (3).pdf, str. 20] dalsza strona pisma i sygnatura
[WSTAW: 0 (3).pdf, str. 21] reguły socjotechniczne
[WSTAW: 0 (3).pdf, str. 22] komunikacja werbalna i niewerbalna
[WSTAW: 0 (3).pdf, str. 23] analiza twarzy i sygnałów niewerbalnych
[WSTAW: 0 (3).pdf, str. 24] plansza „podatności”
[WSTAW: 0 (3).pdf, str. 26] phishing BZ WBK mail
[WSTAW: 0 (3).pdf, str. 27] oświadczenie BZ WBK i autoryzacje
[WSTAW: 0 (3).pdf, str. 28] mBank i tracker w części klienta
[WSTAW: 0 (3).pdf, str. 29] wyjaśnienie i kontekst techniczny trackera
[WSTAW: 0 (3).pdf, str. 30] KNF, infekcja pliku i wskaźniki

---

Jeśli chcesz, w kolejnej wiadomości rozbuduję tę notatkę do wersji „mega”, czyli: dopiszę osobne, długie rozwinięcia dla każdego dużego wątku (Big Data w praktyce, telemetria i cykl życia softu, RTB i techniczny przebieg aukcji, cookies i DNS, piksele i fingerprinting, trackery w sektorze publicznym, socjotechnika z dodatkowymi przykładami, podatności i ISO 27001, OSI i defense in depth, scenariusze kradzieży telefonu i procedury odzysku), tak aby docelowo objętość była zbliżona do wymaganej. 
