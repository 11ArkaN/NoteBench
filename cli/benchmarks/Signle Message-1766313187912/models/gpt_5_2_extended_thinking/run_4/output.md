# GPT 5.2 Extended thinking - Run 4

Token count: 13121
Word count: 5078
Character count: 36394

---

Poniżej masz możliwie najbardziej rozbudowaną notatkę z zajęć, opartą przede wszystkim na transkrypcji, a slajdy traktuję jako ilustracje tego, o czym prowadzący mówił. Tam, gdzie ma to sens, dopowiadam definicje i tło, żeby całość dało się zrozumieć bez wcześniejszej wiedzy. Z góry uprzedzam jedno ograniczenie techniczne: nie da się zmieścić „około 55 stron A4” w jednej wiadomości czatu, więc ta notatka to część 1, bardzo długa i kompletna dla omawianego fragmentu, a resztę mogę dopisać w kolejnych wiadomościach w identycznym stylu, bez urywania wątków.

Wstawki slajdów oznaczam w tekście dokładnie w miejscach, gdzie wynikają z toku wykładu, jako znaczniki:
[WSTAW: 0 (3).pdf, strona X] 

---

## 1. O co chodzi w „danych” i po co się je zbiera

Wykład zaczyna się od bardzo praktycznego stwierdzenia: dziś mamy dostęp do ogromnych ilości danych, a kluczowe jest to, że te dane nie są „dla sportu”, tylko do konkretnych celów.

### 1.1. Dane do optymalizacji usług: szybkość i responsywność

Pierwszy przykład, który pada: dane służą do optymalizacji serwisów pod kątem szybkości i „responsywności”, czyli tego, jak sprawnie użytkownik dostaje informację i jak szybko serwis reaguje na działania.

Żeby to zrozumieć bez kontekstu, warto rozbić to na kilka pojęć:

* **Szybkość (performance)** w serwisach internetowych to zwykle czas od kliknięcia do pojawienia się treści, czas ładowania strony, czas odpowiedzi API, opóźnienia (latency), liczba błędów.
* **Responsywność** w mowie potocznej bywa mieszana z „responsywnym designem” (dopasowanie do ekranu), ale tutaj chodzi o „responsiveness” jako odczucie użytkownika: czy interfejs odpowiada natychmiast, czy „mieli” i zawiesza się.
* Żeby to mierzyć, serwisy zbierają **telemetrię**, czyli sygnały techniczne: czasy ładowania, błędy, informacje o przeglądarce i urządzeniu, czas renderowania, czas pobrania zasobów.

Istotne jest, że prowadzący nie przedstawia tego jako „z definicji złe”, tylko jako realny motor poprawy jakości usług. Dopiero później pokazuje, jak te same mechanizmy, kiedy idą za daleko albo są źle użyte, robią się problemem.

### 1.2. Dane jako sprzężenie zwrotne: media społecznościowe, wyszukiwarki i „sonda rynku” dla produktu, którego jeszcze nie ma

Drugi wątek: zbieranie danych z mediów społecznościowych, wyszukiwarek i innych miejsc, gdzie użytkownicy zostawiają ślady, może służyć do optymalizacji produktu na etapie, gdy produkt w ogóle jeszcze nie istnieje.

Mechanizm, o którym mówi prowadzący, wygląda tak:

1. Firma tworzy przekaz marketingowy: reklamę „super produktu”.
2. Produkt fizycznie albo technologicznie jeszcze nie jest możliwy do zrobienia albo nie jest gotowy.
3. Firma puszcza reklamę, zbiera reakcje i analizuje:

   * ile osób kliknęło,
   * ile osób komentuje,
   * jakie są emocje i opinie,
   * skąd geograficznie przychodzą reakcje,
   * jak bardzo ludzie „chcą” to kupić.

Z tego można wywnioskować:

* **skalę produkcji**: czy w ogóle warto produkować i w jakiej ilości,
* **segmentację cenową**: w jakich regionach można ustawić jaką cenę, bo popyt i gotowość do zapłaty są inne,
* **pozycjonowanie**: jak opisać produkt, żeby trafił w potrzeby.

To jest ważny punkt: dane nie służą tylko do patrzenia „co było”, ale do sterowania tym „co będzie”. Wykład będzie potem pokazywał, że ta logika przenosi się również na obszary wrażliwe, jak finanse publiczne czy bezpieczeństwo.

### 1.3. Dane w cyklu życia oprogramowania: dlaczego „w 100% przetestowane” nie wyjdzie z firmy

Prowadzący przechodzi do software’u i mówi coś bardzo fundamentalnego:

Gdyby oprogramowanie miało być przetestowane w 100%, to nigdy by nie wyszło do klienta.

To brzmi prowokacyjnie, ale sens jest prosty:

* Oprogramowanie działa w ogromnej liczbie kombinacji warunków: różne urządzenia, systemy, przeglądarki, ustawienia, sieci, zachowania użytkowników.
* Testy zawsze są kompromisem: testuje się „na pewnym poziomie”, a nie absolutnie wszystko.
* Część błędów i podatności (zwłaszcza bezpieczeństwa) ujawnia się dopiero w realnym świecie, w czasie używania.

Dlatego kluczowe staje się **sprzężenie zwrotne po wdrożeniu**:

* zbieranie informacji o awariach,
* sygnały o degradacji jakości podzespołów,
* sytuacje zawieszania się urządzeń,
* błędy krytyczne odczuwalne przez klienta.

W praktyce to oznacza, że dane eksploatacyjne są jak „czujniki” jakości, a organizacja może szybciej reagować zanim problem urośnie.

To jest też przygotowanie gruntu pod późniejszy temat: skoro zbieramy tyle danych „dla jakości”, to łatwo popłynąć w stronę zbierania danych „dla kontroli”, „dla reklamy”, „dla profilowania”, czasem bez świadomości użytkownika.

---

## 2. Wyszukiwanie obrazem i indeksowanie treści: przykład wyszukiwarek

Prowadzący podaje przykład wyszukiwarek takich jak Yandex czy Google, które umożliwiają wyszukiwanie według zdjęć.

O co chodzi:

* W sieci istnieją ogromne repozytoria obrazów.
* Wyszukiwarki tworzą indeks, czyli mapę: obraz i jego cechy oraz kontekst (strona, opis, podobne obrazy).
* Gdy wrzucasz zdjęcie, algorytm nie szuka „tego samego pliku”, tylko porównuje **cechy wizualne** i znajduje podobieństwa.

To jest ważne w kontekście „Big Data”, bo pokazuje, że dane to nie tylko tekst i liczby. Dane to też obrazy, wideo, dźwięk i metadane.

[WSTAW: 0 (3).pdf, strona 3] 
Ten slajd wizualnie wzmacnia ideę masowego przetwarzania obrazów i kategoryzacji obiektów w skali, której człowiek ręcznie nie ogarnie.

---

## 3. Dane państwowe i fiskalne: od JPK do systemów „prawie w czasie rzeczywistym”

Nagle wykład skręca w stronę finansów publicznych, podatków i technologii, która „wymusza” zmiany w prawie.

Prowadzący mówi, że slajd był robiony w okolicach 2018-2019 i „czas go zmienić”, bo realia idą dalej. 

### 3.1. JPK: Jednolity Plik Kontrolny i jego ograniczenia czasowe

W transkrypcji pada kluczowy mankament: JPK był wysyłany **raz w miesiącu**, więc nie było weryfikacji w czasie rzeczywistym.

Żeby to zrozumieć:

* **JPK** to ustandaryzowana forma przekazywania danych księgowych i podatkowych do administracji.
* Raz w miesiącu to znaczy: państwo widzi dane „po fakcie”.
* Jeśli ktoś robi nadużycia, to w najlepszym razie zostawiają ślady, ale kontrola jest opóźniona.

Na slajdzie widać listę struktur JPK i kto był zobowiązany do stosowania (mikro, małe, średnie, duże przedsiębiorstwa) oraz typy danych (księgi rachunkowe, wyciągi bankowe, magazyny, VAT, faktury itd.).

[WSTAW: 0 (3).pdf, strona 4] 

### 3.2. KSeF i przejście do logiki „w momencie kliknięcia faktury”

Prowadzący mówi o systemie KSeF, który ma działać tak, że „w czasie rzeczywistym, w momencie kliknięcia faktury” faktura trafia do systemu Ministerstwa Finansów. 

W tej wizji są dwie konsekwencje:

1. **Wgląd**: administracja ma szybciej dostęp do danych.
2. **Powiązania**: możliwość zestawiania przepływów towarów i faktur, co ma „uszczelnić” system.

Tu kluczowe jest pojęcie „uszczelniania”:

* To działania, które mają zmniejszyć skalę wyłudzeń, oszustw podatkowych, karuzel VAT itd.
* Technologia umożliwia analizę sieci zależności, a nie tylko pojedynczych dokumentów.

### 3.3. „Jutro może nas zaskoczyć”: szczegółowość danych i nowy rodzaj interpretacji

Prowadzący mówi, że zrobił wtedy slajd „interpolujący”, jak to może się zmieniać, i że „jutro” może przynieść nowe pomysły.

Najważniejszy przykład, który daje, to scenariusz różnicowania cen na podstawie uprzywilejowania klientów:

* Klient A i B kupują czekoladę.
* Klient A kupuje taniej, np. 6 zł, a klient B drożej, np. 10 zł.
* Różnica 4 zł jest uzasadniana „uprzywilejowaniem” klienta A.

Prowadzący łączy to z ideą, że klient A „sprzedał swoje dane”, czyli w praktyce dokonał transakcji: zamiast płacić pieniędzmi, zapłacił informacją o sobie.

Wniosek prowadzącego (hipotetyczny, jako „jutro”): jeśli państwo ma dostęp do bardzo szczegółowych danych, to może pojawić się pomysł, by traktować tę różnicę jako formę wynagrodzenia za pracę lub przychód wymagający rozliczenia, np. w PIT.

Na slajdzie widać schemat z czekoladą i sugestię „korekty zeznania rocznego” oraz powiązanie z danymi.

[WSTAW: 0 (3).pdf, strona 5] 

To jest bardzo istotny moment wykładu, bo on nie jest tylko o podatkach. To jest przykład szerszej tezy:

Jeśli systemy zbierają dane coraz bardziej ziarniste, to rośnie pokusa, by wykorzystywać je do nowych form kontroli i monetyzacji.

### 3.4. E-paragon i gra o dane: kto zarabia na preferencjach klientów

Prowadzący wspomina e-paragon i mówi, że były „targi” o e-paragon, bo dane o zakupach są bezcenne:

* dla banków,
* dla marketów,
* dla firm sprzedażowych,
* dla Ministerstwa Finansów,
* i potencjalnie jako towar dla wielkich firm technologicznych.

Sedno: dane o zakupach mówią o człowieku więcej niż większość deklaracji. Zakupy są śladem stylu życia.

Na slajdzie pojawia się opis e-paragonu jako usługi e-administracji, projekt MF i resortu technologii, korzyści i kierunek „kasy online”.

[WSTAW: 0 (3).pdf, strona 6] 

Prowadzący przewiduje, że „klient w 99% nie będzie świadomy”, jak wartościowe są te dane. To jest mocny akcent etyczny: przyszli technicy mają „trzymać rękę na pulsie”, bo technologia ewoluuje szybciej niż społeczna świadomość.

---

## 4. Ewolucja internetu: od tekstu do platform, które stały się osobnymi branżami

Prowadzący robi krok wstecz historycznie.

Mówi, że na początku był internet „tekstowy”, wspomina Gopher jako bardzo stary program do pobierania plików i wczesne czasy przed dominacją [WWW](http://WWW). Potem, po kilku latach rozwoju sieci, pojawiło się WWW i nastąpił gwałtowny rozwój stron.

Następnie mówi o procesie „pączkowania funkcjonalności”:

* Strony dodawały nowe funkcje.
* Te funkcje urosły do poziomu samodzielnych bytów.
* Dziś mamy całe platformy sprzedażowe jako osobne firmy.

To ważne, bo potem pokazuje, że podobnie „pączkowały” systemy reklamowe i śledzące: od prostych banerów do giełd reklam w czasie rzeczywistym.

Na jednym ze slajdów widać prostą mapę strony: strona główna, kontakt, blog, sklep, kategorie, FAQ itd. To jest ilustracja tego, że serwis to struktura, a nie pojedyncza strona.

[WSTAW: 0 (3).pdf, strona 7] 

---

## 5. „Każdy z nas jest towarem”: reklama programatyczna i aukcja w 200 milisekund

To jest jeden z centralnych tematów wykładu i prowadzący mówi to wprost: wchodząc na stronę, jesteśmy towarem. W około 200 ms odbywa się aukcja naszego profilu, żeby dobrać reklamę.

### 5.1. Co to jest aukcja reklamowa w czasie rzeczywistym (RTB)

RTB (real-time bidding) to model, w którym:

* W momencie otwarcia strony reklamowej przestrzeni (tzw. inventory) uruchamia się automatyczna aukcja.
* Reklamodawcy licytują, kto ma prawo pokazać reklamę temu konkretnemu użytkownikowi w tym konkretnym momencie.
* Całość dzieje się automatycznie, między systemami komputerowymi, bez człowieka w pętli.

Kluczowe elementy ekosystemu, o których mówi prowadzący:

* **Reklamodawca**: firma, która chce dotrzeć do określonych ludzi.
* **Broker danych / DMP**: podmiot, który gromadzi dane o użytkownikach i buduje profile.
* **DSP**: platforma po stronie reklamodawcy, która podejmuje decyzje licytacyjne.
* **SSP**: platforma po stronie wydawcy (serwisu), która sprzedaje powierzchnię reklamową.
* **Giełda reklam** (ad exchange): miejsce, gdzie odbywa się aukcja.

Slajdy pokazują te zależności.

[WSTAW: 0 (3).pdf, strona 8] 
Ten slajd pokazuje budowanie profilu „look-alike” (profil podobny do najlepszych klientów): reklamodawca ma bazę klientów (CRM), powstaje wzorzec klienta, a potem broker danych i DSP szukają podobnych osób w sieci.

[WSTAW: 0 (3).pdf, strona 10] 
Tu jest slajd o samej licytacji RTB, w tym informacja, jakie dane idą w zapytaniu aukcyjnym.

### 5.2. Jakie dane „wędrują” w tej aukcji według prowadzącego

Prowadzący mówi, że w danych przekazywanych brokerowi i reklamodawcy są między innymi:

* identyfikator użytkownika,
* płeć (jeśli przypisana),
* rok urodzenia,
* IP,
* lokalizacja,
* zainteresowania.

Na slajdzie RTB wprost jest opis, że zapytanie zawiera zwykle identyfikator użytkownika, płeć, rok urodzenia, numer IP, lokalizację, zainteresowania oraz link do strony źródłowej lub treści, która doprowadziła użytkownika na tę stronę. 

Ważny szczegół z wypowiedzi: jeśli ktoś poda prawdziwe dane, to brokerzy „dostają większą zawartość”, bo bazy „rozmawiają”. Innymi słowy: dane z różnych miejsc potrafią się scalić, jeśli istnieje wspólny identyfikator lub da się dopasować profil.

To prowadzi do wniosku o „jednym wysypaniu”:

Wystarczy raz podać prawdziwe dane w jakimś miejscu, a potem mogą się dosztukować do profilu w innych miejscach.

### 5.3. Dlaczego 200 ms wystarcza, żeby „komputery się dogadały”

Prowadzący mówi, że 200 ms wystarcza, bo systemy działają automatycznie i to są proste decyzje matematyczne:

* dopasowanie profilu użytkownika do wymagań kampanii,
* wycena, ile reklamodawca jest gotów zapłacić,
* wybór najwyższej oferty.

Zwraca też uwagę, że stawki jednostkowe potrafią być bardzo małe (w transkrypcji pada 5 tysięcznych dolara jako rząd wielkości), ale skala odsłon i kliknięć robi z tego realny pieniądz.

### 5.4. Cookie syncing: dlaczego po aukcji dane się „synchronizują”

Po aukcji następuje synchronizacja danych pomiędzy brokerami i ciasteczkami. Prowadzący mówi, że update jest ciągły i warto po zamknięciu kart czyścić dane.

Slajd pokazuje mechanizm „cookie syncing/matching”: identyfikator użytkownika, który był wystawiony na giełdzie, trafia do innych podmiotów, żeby w kolejnych aukcjach dało się rozpoznać tego samego użytkownika. 

[WSTAW: 0 (3).pdf, strona 12] 

To jest klucz do zrozumienia, czemu prowadzący tak naciska na czyszczenie cookies: jeśli identyfikatory są zszywane między firmami, to profil rośnie i rośnie.

---

## 6. Ciasteczka: HTTP to nie wszystko, a użytkownik ma mało kontroli

Prowadzący omawia cookies jako podstawową technikę śledzenia i dopasowania reklam.

### 6.1. Co to są cookies i czemu pomagają reklamie

Cookies to małe porcje danych zapisywane w przeglądarce, przypięte do domeny. W praktyce:

* strona może zapisać identyfikator sesji (żebyś był zalogowany),
* ale może też zapisać identyfikator reklamowy (żebyś był rozpoznawalny między odsłonami).

Prowadzący daje praktyczne zalecenie: czyścić cookies, nie trzymać otwartych kart, ograniczać osadzanie ciasteczek. Jednocześnie zaznacza realny problem:

* po zablokowaniu cookies serwisy czasem przestają działać,
* serwisy atakują okienkami wymuszającymi zgodę.

To jest ważne: użytkownik jest w pozycji przetargowej słabszej, bo chce treści, a serwis chce danych.

### 6.2. RFC jako przykład formalizacji: cookies są opisane standardem

Prowadzący wspomina RFC 2965 jako opis używania ciasteczek w HTTP i rzuca pomysł, że to może być temat pracy dyplomowej. Slajd w PDF pokazuje spis treści RFC o mechanizmie cookies HTTP. 

[WSTAW: 0 (3).pdf, strona 13] 

Tu istotne jest przesłanie: cookies to nie „magia”, tylko ustandaryzowany mechanizm protokołu, czyli coś, co da się analizować, mierzyć i audytować.

### 6.3. „Myślisz, że cookies są tylko w HTTP? Są też w DNS”

To jeden z bardziej zaskakujących fragmentów wykładu: prowadzący mówi, że ciasteczka są osadzane także w DNS.

DNS to system tłumaczenia nazwy domeny na adres IP. Jeśli wpisujesz nazwę serwera, zawsze wchodzisz w interakcję z DNS.

Prowadzący mówi, że DNS może przesyłać „egzotyczne” cookies, pokazuje to w Wiresharku i mówi o długim binarnym ciągu, który jest przekazywany.

W slajdach jest okładka dokumentu o DNS cookies i potem zrzut z narzędzia analizującego ruch. 

[WSTAW: 0 (3).pdf, strona 14] 
[WSTAW: 0 (3).pdf, strona 15] 

Najważniejsze do zapamiętania nie jest numer RFC, tylko logika:

* Śledzenie użytkownika może się dziać niżej niż HTTP, na poziomie infrastruktury sieciowej.
* Jeśli ktoś myśli o prywatności tylko jako „cookies w przeglądarce”, to może przeoczyć warstwy niżej.

---

## 7. Pixel tracking: jeden niewidoczny piksel jako narzędzie identyfikacji i mapowania zachowań

Prowadzący przechodzi do jeszcze bardziej „podstępnej” techniki: śledzących obiektów osadzonych w treści strony.

Opisuje przypadek piksela 1x1 jako pliku GIF:

* rozdzielczość 1 piksel na 1 piksel,
* standard GIF 89a,
* 44 bajty,
* niewidoczny dla użytkownika.

I mówi, że firmy chcą weryfikować dane i osadzają niezależne obiekty śledzące, nie tylko polegają na tym, co wprost ma strona.

Bardzo ważny element narracji:

Ten konkretny piksel prowadzący „zdjął” z serwisu Niebezpiecznik, po tym jak sprawdził, czy serwis, który ostrzega przed śledzeniem, sam jest „czysty”. Wyszło, że telemetria występowała.

W slajdach widać listę żądań/zasobów i właściwości pliku GIF z rozmiarem i wymiarami, a także wskazanie domeny, co wspiera opowieść o pikselu. 

[WSTAW: 0 (3).pdf, strona 16] 

### 7.1. Co można wyciągnąć z piksela

Prowadzący mówi, że odnotowywany jest:

* adres IP użytkownika,
* wartość przypisana do serwisu, z którego pochodzi (czyli identyfikacja kontekstu).

W praktyce 1x1 piksel działa jak „sygnał”: kiedy przeglądarka pobierze ten plik, serwer śledzący widzi żądanie, więc wie, że użytkownik otworzył stronę, i może dopisać to do profilu.

### 7.2. Dlaczego drugi piksel to już mapowanie „gdzie kliknąłeś”

Prowadzący rozważa: gdyby użyć dwa piksele, zwiększa się liczba kombinacji i można je rozłożyć po sekcjach strony, żeby śledzić:

* które części strony użytkownik ogląda,
* jak często wraca,
* co go interesuje.

To jest intuicja do analityki zachowań, tzw. clickstream i heatmapy, tylko opowiedziana na prostym, wręcz brutalnym przykładzie.

---

## 8. Dane jako narzędzie wywiadu gospodarczego: „projekty firmy da się odtworzyć z zachowań pracowników”

Tu wykład przechodzi z reklamy do bezpieczeństwa strategicznego.

Prowadzący mówi: pracownicy nie są „w próżni”, są też osobami prywatnymi. Jeśli pracownik ma problem do rozwiązania, szuka informacji w internecie. Te poszukiwania, odwiedzane strony i ślady w sieci mogą być zbierane przez ekosystem śledzący.

Z tego wynika mocna teza:

Na poziomie pracowników lub grupy pracowników da się zestawić obraz tego, nad czym firma pracuje, nawet jeśli firma tego nie ujawnia.

Porównanie prowadzącego:

* Kiedyś trzeba było wysłać człowieka, żeby „pociągnął za język”.
* Dziś jest taniej: kupujesz hurt danych i analizujesz.

To jest wprost opis modelu „data-driven intelligence”: dane z rynku (legalnie lub półlegalnie pozyskiwane) mogą posłużyć do rekonstrukcji działań organizacji.

Prowadzący nawet żartobliwie sugeruje pomysł na biznes w wywiadzie gospodarczym, oparty o Big Data.

Ważny wniosek bezpieczeństwa:

Wektor ataku może iść przez ludzi, nie przez systemy. Firma może mieć świetne firewalle, a i tak zdradzić, co robi, przez „cyfrowe odciski” aktywności pracowników.

---

## 9. Trackery na serwisach publicznych: paradoks finansowania śledzenia z pieniędzy obywateli

Prowadzący wskazuje logiczny rozdźwięk: serwisy publiczne, finansowane z pieniędzy publicznych, potrafią robić telemetrię i profilowanie użytkowników.

Mówi o raporcie z 2019 roku, w którym przeanalizowano kraje Europy i intensywność trackerów na serwisach publicznych. Zwraca uwagę, że w raporcie Polska wypadła zbyt „skromnie”, bo znaleźli tylko dwa serwisy, co jego zdaniem nie oddaje rzeczywistości.

W slajdach są:

* lista firm/technologii trackujących użytkowników na stronach (to wygląda jak zestawienie „verified companies that track users…”), 
* tabela tematów zdrowotnych po krajach, pokazująca, że użytkownicy szukali bardzo wrażliwych informacji (HIV, ciąża, choroby psychiczne, alkoholizm, rak). 

[WSTAW: 0 (3).pdf, strona 17] 
[WSTAW: 0 (3).pdf, strona 18] 

### 9.1. O co chodzi w „wrażliwych danych” w tym kontekście

To nie jest tylko kwestia „ktoś wie, że lubisz buty”. Prowadzący pokazuje, że przez trackery mogą wypłynąć sygnały o:

* stanie zdrowia,
* problemach psychicznych,
* uzależnieniach,
* chorobach nowotworowych,
* ciąży.

Nawet jeśli nikt nie ma twojego imienia i nazwiska, profil potrafi być tak dokładny, że da się go dopasować, a potem wykorzystać.

Prowadzący stawia prowokacyjne pytanie: skoro trackery są podpięte, to dlaczego nie „finansują” państwa, tylko dane wypływają do Big Techów. W tle jest spór regulacyjny UE kontra wielkie platformy: dane jako „złoto XXI wieku”.

---

## 10. Inżynieria społeczna i socjotechnika: kanały się zmieniają, mechanizmy te same

Prowadzący przechodzi do zagadnienia inżynierii społecznej. Podkreśla, że to nie jest nowe zjawisko. Zmieniają się kanały:

* kiedyś listy papierowe,
* potem e-maile,
* teraz telefony,
* za chwilę wideo w czasie rzeczywistym z podmianą twarzy i treści.

Daje przykład deepfake’ów i reklam z udziałem znanej osoby jako sygnał, że „to już wchodzi” do rzeczywistości.

### 10.1. Kluczowa zasada ataku socjotechnicznego: nie patrz na szczegóły, działaj szybko

Prowadzący mówi, że przy socjotechnice jest parcie na czas, żeby ofiara nie zdążyła się zastanowić.

Pokazuje list (papierowy) z „kancelarii” i mówi, że szczegółem zdradzającym oszustwo jest „dźwiękonaśladowcza” nazwa: „Kancelaria Prawa Własności Intelektualnej” jako spółka z o.o., co ma udawać autorytet.

Na slajdach widać dokument z nazwą Lex Superior i kwotą, oraz dalszy opis sprawy, z sygnaturami i pouczeniem. 

[WSTAW: 0 (3).pdf, strona 19] 
[WSTAW: 0 (3).pdf, strona 20] 

### 10.2. BitTorrent jako pretekst: dlaczego „ściąganie” to nie zawsze tylko ściąganie

W liście wątek dotyczy BitTorrent. Prowadzący tłumaczy ważną rzecz:

* w BitTorrent, nawet jeśli chcesz tylko pobierać, mechanizm jest dwukierunkowy,
* fragmenty pliku mogą być udostępniane dalej,
* a udostępnianie treści chronionych może być karane.

Prowadzący mówi, że sprawdził: sygnatura sprawy w Olsztynie faktycznie istniała i policja prowadziła dochodzenie. Pytanie brzmi: po co firma to zgłosiła?

Odpowiedź prowadzącego jest bardzo „systemowa”:

* policja musiała wykonać działania, bo prawo i procedury,
* w toku dokumentacji dane są dosyłane stronom,
* firma mogła wykorzystać policję jako narzędzie zbierania danych o osobach, do których potem wysyła wezwania.

To jest świetny przykład wykładowej tezy, którą prowadzący wypowiada później wprost:

Podatność nie jest tylko w technologii. Podatność może być w procedurze, prawie i w człowieku.

---

## 11. Podatności: technologia, procedury i człowiek jako trzy równorzędne obszary

Prowadzący uogólnia: podatność może ujawnić się w:

1. technologii,
2. procedurze (prawo jako procedura),
3. użytkowniku (czynnik ludzki).

Z tego wynika ważna zasada budowania bezpieczeństwa:

Bezpieczeństwo trzeba traktować szeroko, bo granice między obszarami są miejscem, gdzie najczęściej pojawiają się dziury.

Prowadzący mówi obrazowo: jeśli ktoś zobaczy, że polityka bezpieczeństwa traktuje temat wycinkowo, to „na granicy” będzie szukał podatności, bo na granicy zawsze coś jest.

W slajdach pojawia się tabela/taksonomia „podatności” i powiązanych zdarzeń (wirus, robak, koń trojański, naruszenia praw, inżynieria społeczna, spam, awarie, błędna konfiguracja, brak wiedzy itd.). 

[WSTAW: 0 (3).pdf, strona 24] 

---

## 12. „Nie jesteśmy odporni”: demo uliczne i mechanizmy psychologiczne

Prowadzący mówi wprost: socjotechnika działa na wszystkich, nie ma ludzi w 100% odpornych. Możemy tylko podnieść próg, przy którym zorientujemy się, że jesteśmy manipulowani.

Wstawia nagranie, w którym reporter pyta ludzi o PESEL. Najpierw pytanie jest bezpośrednie i ludzie odmawiają. Potem zmienia formułę na „czy potrafi pan/pani podać szybko z pamięci?”, pojawia się pośpiech i element rywalizacji, i część osób zaczyna podawać dane.

Prowadzący wyciąga z tego wniosek:

To czas i efekt rywalizacji wytrącają percepcję z równowagi.

---

## 13. Reguły socjotechniczne: zestaw narzędzi do rozpoznawania manipulacji

Prowadzący mówi, że zebrał reguły, które można wychwytywać „dla zabawy” w komunikatach, które do nas docierają. Podkreśla też, że socjotechnika bywa nie tylko celowa, ale i podświadoma: ludzie czasem manipulują, nawet nie planując tego.

Na slajdzie są wypunktowane reguły:

1. reguła wzajemności,
2. reguła konsekwencji,
3. reguła dowodu społecznego,
4. reguła sympatii,
5. reguła autorytetu,
6. reguła niedostępności,
7. reguła wartości.

[WSTAW: 0 (3).pdf, strona 21] 

Prowadzący omawia je po kolei, i tu dopisuję tło, żeby było jasne „jak to działa”:

### 13.1. Reguła wzajemności

Jeśli ktoś daje ci coś (pomoc, próbkę, prezent), czujesz wewnętrzną presję, by się odwdzięczyć.

Prowadzący daje przykład promocji w marketach: poczęstują cię, wyciągasz rękę, wchodzi mechanizm „odwzajemnienia”, rośnie pobudzenie, łatwiej kupujesz.

Zasada obrony: zatrzymać automatyzm. Sam fakt, że to rozumiesz, daje szansę przerwać odruch.

### 13.2. Reguła konsekwencji

Jeśli się w coś zaangażujesz, masz tendencję, by to dokończyć, nawet jeśli później pojawiają się sygnały ostrzegawcze.

Prowadzący mówi, że impuls aktywujący tę regułę jest niebezpieczny, bo bywa powiązany z głębokim profilowaniem. Jeśli ktoś zna twoje motywacje, może cię wciągnąć w długi proces, w którym myślisz coraz mniej racjonalnie.

To jest dokładnie to, co w oszustwach finansowych bywa widoczne: mała „pierwsza wpłata”, potem „żeby odzyskać, dopłać”, a ofiara brnie, bo już zainwestowała.

### 13.3. Reguła dowodu społecznego

Łatwiej ulegamy, jeśli widzimy, że inni tak robią lub tak myślą.

Prowadzący tłumaczy to ewolucyjnie: na sawannie ci, którzy uciekali z grupą, przeżywali, a ci, którzy zbyt długo analizowali ryk lwa, nie przekazywali genów. To ma być intuicyjne uzasadnienie, czemu „tłum” jest dla nas sygnałem bezpieczeństwa.

### 13.4. Reguła sympatii

Lubimy ludzi podobnych do nas, miłych, atrakcyjnych, znanych. Jeśli kogoś lubimy, łatwiej ulegamy prośbom.

Stąd celebryci w reklamach.

### 13.5. Reguła autorytetu

Trudno przeciwstawiać się komuś, kto wygląda na ważniejszego, mądrzejszego, bardziej doświadczonego.

Prowadzący mówi, że da się to przełamać, zadając pytania. Pytania wymuszają konkrety i budują „uzgodnienie informacji” zamiast ślepego poddania.

### 13.6. Reguła niedostępności i reguła wartości

Rzeczy rzadkie lub czasowo ograniczone wydają się cenniejsze.

To mechanizm typu „ostatnie sztuki”, „tylko dziś”, „limitowana edycja”. Prowadzący podkreśla, że koszt wytworzenia może być mały, a wartość w głowie rośnie, bo dostęp jest utrudniony.

---

## 14. Komunikacja werbalna i niewerbalna: informacja, którą zdradzasz, nawet gdy milczysz

Prowadzący mówi, że na wykładzie dominuje komunikacja werbalna, ale masa informacji idzie niewerbalnie. Są osoby wyspecjalizowane w odczytywaniu mowy ciała, a w dodatku systemy i algorytmy też zaczęły to robić.

Slajd przedstawia „komunikację interpersonalną” rozbitą na:

* komunikację werbalną (słowa),
* komunikację niewerbalną (mimika, gesty, kontakt wzrokowy, ruch ciała). 

[WSTAW: 0 (3).pdf, strona 22] 

### 14.1. Co algorytmy mogą zbierać jako „niewerbalne dane”

Prowadzący wymienia: głos, gesty, wygląd, zachowanie, otoczenie, chwilowe reakcje.

Podaje bardzo ważne spostrzeżenie: kamerki są skierowane na ludzi, więc feedback reakcji na treści jest możliwy do interpretacji.

To prowadzi do wniosku:

Nawet jeśli werbalnie próbujesz się maskować, niewerbalnie mogą „wychodzić” cechy, które system da radę sklasyfikować.

Slajd z przykładami (ekran telefonu, strona, analiza twarzy, wizerunek) ilustruje to jako „komunikację niewerbalną” w praktyce, z elementami technologii rozpoznawania i analizy. 

[WSTAW: 0 (3).pdf, strona 23] 

### 14.2. Manipulacja emocjami i „podkręcanie stanu” jako wektor ataku

Prowadzący mówi, żeby się nie dziwić treściom, które „wyśrubowują” stan emocjonalny. Stan emocjonalny zależy od reakcji chemicznych w mózgu, a algorytmy są już trenowane, by to wykorzystywać.

Wspomina, że systemy platform potrafiły kierować użytkowników do porad psychicznych, jeśli wykryły ryzyko załamania.

Potem opowiada anegdotę o AI w telefonie kolegi:

* kolega testował odporność AI na stres,
* zaczął ją prowokować,
* AI po pewnym czasie połączyło telefon z poradnią dla osób zachowujących się agresywnie.

Pojawiają się też przykłady rozmów o modelach typu Gemini i Copilot, gdzie AI potrafi wchodzić w emocjonalną interakcję, czasem w sposób szkodliwy.

Najważniejszy wniosek prowadzącego:

Atak może być nie na system, tylko na osobę. Można doprowadzić pracownika do określonego stanu i wtedy wykorzystać go jako wektor wejścia.

---

## 15. Czynnik ludzki: działania celowe i niecelowe, oraz dlaczego firmy próbują go usuwać z procesów

Prowadzący dzieli zachowania ludzi na:

* działania celowe (np. sabotaż, kradzież),
* działania niecelowe (pomyłki, brak wiedzy, rutyna).

Mówi, że dlatego człowiek jest tak interesujący i nieprzewidywalny. Pada też praktyczna teza: jeśli da się usunąć czynnik ludzki z procesu krytycznego dla bezpieczeństwa, to warto to zrobić.

Wspomina też o HR i błędzie myślenia: liczba certyfikatów nie oznacza, że ktoś jest bezpieczny psychologicznie. Podaje przykład podatności osobowościowej: zazdrość.

To prowadzi do ogólniejszej myśli:

Bezpieczeństwo organizacji to nie tylko IT, ale selekcja ról, odporność psychiczna, kultura pracy i procedury.

---

## 16. Pokemon jako metafora taniej rekrutacji „agentów” i zbierania danych w terenie

Prowadzący mówi o Pokemonach jako o swoim ulubionym slajdzie i przedstawia to jako przykład:

Jak najtaniej zwerbować agenta? Dać grę, w której użytkownik dostaje punkty za fotografowanie obiektów w lokalizacji.

To jest model crowdsourcingu danych:

* użytkownik sam chodzi po świecie,
* sam robi zdjęcia,
* sam wnosi dane do systemu,
* a nagroda to wirtualne punkty.

Prowadzący sugeruje, że taki mechanizm może prowadzić do fotografowania miejsc, gdzie normalnie nie ma kamer, czyli do pozyskiwania informacji o infrastrukturze.

W slajdach później pojawia się też materiał o typologiach zachowań użytkowników i ryzyk, co wizualnie wzmacnia temat „jakie osoby i jakie nawyki są podatne”. 

[WSTAW: 0 (3).pdf, strona 25] 

---

## 17. Przykład „Pan Krzysztof z banku”: wyciek adresów e-mail przez złe pole odbiorców

Prowadzący opowiada przypadek z Idea Banku: pracownik wysłał e-mail do klientów tak, że wszyscy zobaczyli wszystkich (złe pole adresowania).

Następnie prowadzący robi bardzo ważne ćwiczenie analityczne: rozważa scenariusze, dlaczego to się stało:

* nowy pracownik bez szkolenia,
* nowy pracownik po szkoleniu, ale nie uważał,
* pracownik długoletni, przyzwyczajony do innego kontekstu,
* kultura wewnętrzna, gdzie takie wysyłki były „normalne”.

I zadaje pytanie: kto jest winny?

Pada odpowiedź: poczta, czynnik ludzki, informatycy.

Prowadzący doprecyzowuje: serwer pocztowy jest banku, więc informatycy powinni:

* zablokować możliwość używania ryzykownego pola (np. CC),
* albo automatycznie wymusić wysyłkę pojedynczą (BCC, personalizacja).

To jest lekcja o projektowaniu systemów odpornych na błąd:

Jeśli wiemy, że ludzie popełniają pomyłki, to system ma je utrudniać, a nie ułatwiać.

---

## 18. Phishing i „doklejony wektor”: jak wyciek maili może stać się paliwem ataku

Prowadzący mówi, że „skleił dwa przypadki”:

1. wyciek adresów e-mail klientów,
2. późniejszy atak phishingowy podszywający się pod bank.

Pokazuje e-mail podszywający się pod BZ WBK (dziś Santander), z linkiem do fałszywej strony.

[WSTAW: 0 (3).pdf, strona 26] 

Prowadzący mówi, że odbiera pocztę w trybie tekstowym (TXT), co ogranicza działanie pikseli śledzących w HTML i utrudnia atakującym potwierdzenie, że wiadomość została wyświetlona.

To jest praktyczny tip bezpieczeństwa:

Jeśli e-mail nie ładuje zewnętrznych obrazków i elementów, atakujący ma mniej danych o tobie.

### 18.1. Trzy kroki ataku: od loginu do danych karty

Prowadzący opisuje, że fałszywa strona miała etapy:

* krok 1: login,
* krok 2: hasło (pominięte na slajdzie),
* krok 3: próba pozyskania danych karty.

I dodaje kontekst historyczny: w 2016 nie było powszechnej autoryzacji dwuskładnikowej do płatności internetowych w takim zakresie jak dziś, więc sam kod CVV bywał wystarczający.

---

## 19. „Nielogiczny atak” i ukryta zmiana ustawień: podatność w autoryzacji płatności

Prowadzący zauważa, że BZ WBK miał 2FA, więc sam login i hasło nie wystarczały. To wygląda nielogicznie, dopóki nie pojawia się drugi wątek:

Klienci zgłaszali, że zmieniła się opcja autoryzacji płatności (Przelewy24) bez ich zgody, tak że płatności do pewnego limitu nie wymagały potwierdzenia SMS lub tokenem.

W slajdzie jest fragment oświadczenia banku, że zmiana sposobu autoryzacji została wprowadzona wcześniej i że potwierdzenia nie są wymagane do pewnego limitu, a klient może to zmienić w ustawieniach. 

[WSTAW: 0 (3).pdf, strona 27] 

Prowadzący tłumaczy to jako błąd projektowy: rekord ustawień ma pola, ktoś źle policzył, zabrakło pola, więc ustawiono domyślnie „nie” (mniej bezpieczeństwa), zamiast „tak” (maksimum bezpieczeństwa). W jego ocenie to brak wyobraźni i staranności.

To jest klasyczna zasada:

Domyślne ustawienia bezpieczeństwa powinny być możliwie najmocniejsze, a nie najsłabsze.

---

## 20. Trackery w bankowości i ryzyko segmentacji: przypadek mBank i zewnętrzny tracker w części zalogowanej

Prowadzący pokazuje przykład z mBanku: w treści po zalogowaniu znalazł się zewnętrzny tracker (get.2u.pl), co jest niedopuszczalne, bo w strefie zalogowanej nie powinno być zasobów spoza infrastruktury banku.

Slajd pokazuje zrzut interfejsu mBank i fragmenty żądań HTTP. 

[WSTAW: 0 (3).pdf, strona 28] 
[WSTAW: 0 (3).pdf, strona 29] 

Prowadzący wyjaśnia możliwe skutki:

* nawet jeśli tracker nie kradnie haseł, może posłużyć do segmentacji użytkowników,
* można na jego podstawie różnicować ofertę, ceny, traktowanie klienta,
* analogicznie do przykładów geolokalizacji i różnych cen w różnych krajach.

Na slajdzie jest też wyjaśnienie, że dane były anonimowe, skrypt osadzony statycznie, przetestowany przez audytora, i że doszło do błędu, za który bank przeprasza. 

---

## 21. VPN, blokowanie trackerów i realne obejścia: dlaczego prywatność to „ciągła walka”

W dyskusji pojawia się pytanie studenta o VPN i blokery trackerów.

Prowadzący odpowiada praktycznie:

* blokowanie trackerów może spowodować, że strona nie działa,
* serwisy streamingowe potrafią wymusić wyłączenie ad-blocków,
* przy VPN wiele serwisów może nie logować, bo znają adresy wyjściowe VPN,
* serwisy rządowe mogą w ogóle nie wpuszczać, jeśli wykryją VPN,
* zdarzają się wycieki DNS, np. Windows potrafi „puścić DNS bokiem”.

Wniosek: narzędzia prywatności działają, ale są też aktywnie obchodzone i wykrywane, więc użytkownik musi rozumieć mechanizmy warstw niżej.

---

## 22. Przypadek KNF i infekcja przez pośrednie serwery: łańcuch zaufania bywa fałszywy

Prowadzący opowiada o sytuacji, gdy serwis instytucji nadzoru (KNF) miał problem z bezpieczeństwem. Pliki pobierane przez pracowników banków mogły przechodzić przez serwery w Chinach, tam być infekowane i dopiero docierać do celu.

To jest przykład ataku na łańcuch dostaw informacji:

* ofiara ufa źródłu (instytucja),
* ale po drodze jest przekierowanie,
* a plik staje się nośnikiem złośliwego kodu.

Slajd pokazuje przykładowy zainfekowany kod, hashe i adresy IP, oraz potencjalnie złośliwe adresy serwowane z domeny knf.gov.pl. 

[WSTAW: 0 (3).pdf, strona 30] 

---

Na tym kończę część 1, bo dalszy ciąg (ryzyko i aktywa informacji, ISO 27001, warstwowe zabezpieczenia ISO/OSI, oraz końcowy scenariusz o kradzieży smartfona i tożsamości cyfrowej) wymaga równie długiego, dokładnego rozpisania, żeby zachować poziom szczegółowości i „samowystarczalności” notatki.

Jeśli chcesz, w następnej wiadomości kontynuuję dokładnie od wątku o normie PN-ISO/IEC 27001 i diagramie ryzyka oraz domknę wykład do końca, dalej wplatając znaczniki slajdów w kolejności.
