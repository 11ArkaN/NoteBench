# Claude Sonnet 4.5 Thinking - Run 5

Token count: 27291
Word count: 10546
Character count: 77688

---

# Notatka z wykładu: Big Data, przetwarzanie danych i bezpieczeństwo w erze cyfrowej

## Wprowadzenie do współczesnego świata danych

Żyjemy w świecie, w którym codziennie generowane są ogromne ilości danych. Każde nasze kliknięcie, każde wyszukiwanie, każdy zakup, każda wizyta na stronie internetowej pozostawia cyfrowy ślad. Te dane nie znikają po prostu w eterze. Są one zbierane, przetwarzane, analizowane i wykorzystywane przez różne podmioty w sposób, którego większość z nas nawet sobie nie uświadamia.

Współczesna technologia umożliwia gromadzenie i przetwarzanie tak dużych ilości informacji, że powstał specjalny termin na określenie tego zjawiska: Big Data. Big Data to nie tylko duże zbiory danych, ale przede wszystkim możliwości ich analizy i wykorzystania w sposób, który jeszcze kilkanaście lat temu był niemożliwy.

## Wykorzystanie Big Data w praktyce

### Optymalizacja serwisów internetowych

Jednym z najprostszych i najbardziej oczywistych zastosowań Big Data jest optymalizacja działania serwisów internetowych. Firmy zbierają dane o tym, jak użytkownicy poruszają się po ich stronach, które elementy przyciągają uwagę, gdzie użytkownicy klikają, jak długo pozostają na danej podstronie, gdzie opuszczają serwis. Wszystkie te informacje służą do poprawy doświadczeń użytkownika (ang. user experience) oraz zwiększenia szybkości i responsywności strony.

Responsywność to termin, który oznacza zdolność strony internetowej do szybkiego reagowania na działania użytkownika. Im szybciej strona odpowiada na kliknięcia, im płynniej się przewija, tym lepsze wrażenie sprawia na użytkownikach. Dane zbierane od milionów użytkowników pozwalają zidentyfikować miejsca, które spowalniają działanie serwisu, i wprowadzić odpowiednie poprawki.

### Badanie rynku i pozycjonowanie produktów

Znacznie bardziej zaawansowanym zastosowaniem Big Data jest obserwacja i sprzężenie zwrotne z mediami społecznościowymi oraz wyszukiwarkami internetowymi. Dzięki analizie tych danych firmy mogą optymalizować i pozycjonować produkty, które jeszcze nie powstały.

Brzmi to jak science fiction, ale to realna praktyka współczesnego marketingu. Firma może stworzyć reklamę produktu, którego jeszcze fizycznie nie ma, którego produkcja jest w obecnych możliwościach technologicznych niewykonalna lub zbyt kosztowna. Następnie puszcza tę reklamę w mediach społecznościowych i wyszukiwarkach, obserwując reakcje użytkowników.

Na podstawie feedbacku (informacji zwrotnej) z różnych źródeł firma może określić kilka kluczowych parametrów:
- Skalę produkcji: czy produkt spotka się z dużym zainteresowaniem, czy raczej będzie niszowy
- Cenę produktu: w różnych obszarach geograficznych ludzie mogą być gotowi zapłacić różne kwoty za ten sam produkt
- Grupę docelową: kto najbardziej interesuje się produktem
- Potencjalne problemy: jakie obawy mają użytkownicy, co można poprawić

### Zarządzanie cyklem życia produktu

Jeżeli produkt już powstał, Big Data służy do nadzorowania jego cyklu życia. Jest to szczególnie istotne w przypadku produktów związanych z oprogramowaniem. Tutaj warto zrozumieć jeden fundamentalny fakt o współczesnym oprogramowaniu: gdyby miało być w 100% przetestowane, nigdy nie opuściłoby laboratorium producenta.

Dlaczego? Ponieważ testowanie wszystkich możliwych scenariuszy użycia, wszystkich możliwych interakcji z innym oprogramowaniem, wszystkich możliwych konfiguracji sprzętu jest praktycznie niemożliwe. Liczba możliwych kombinacji jest astronomiczna. Dlatego oprogramowanie jest testowane na pewnym poziomie, który uznaje się za wystarczający, a następnie wysyłane do klientów.

Niedokładności czy też podatności (słabe punkty, które mogą być wykorzystane przez atakujących), zwłaszcza te związane z bezpieczeństwem, ujawniają się w trakcie cyklu życia oprogramowania. Feedback, który producent uzyskuje od użytkowników, daje możliwość wcześniejszego zareagowania, zwłaszcza przy błędach krytycznych, które klient odczuwa bezpośrednio.

Mogą to być błędy związane z:
- Degradacją jakości podzespołów urządzenia (stopniowym pogarszaniem się ich działania)
- Problemami powodującymi zawieszenie się urządzenia
- Problemami z bezpieczeństwem danych
- Nieoczekiwanym zachowaniem systemu

### Wyszukiwanie obrazem

Współczesne wyszukiwarki, takie jak Google czy rosyjski Yandex, oferują zaawansowane możliwości wyszukiwania według zdjęć. Użytkownik może wrzucić zdjęcie do wyszukiwarki, a system na podstawie obiektu, który znajduje się na tym zdjęciu, znajdzie podobne obrazy w sieci.

Jak to działa? Obrazy w internecie są zaindeksowane, czyli system ma stworzone specjalne katalogi opisujące ich zawartość. Wykorzystując sztuczną inteligencję i uczenie maszynowe, wyszukiwarki potrafią rozpoznać, co przedstawia dane zdjęcie, a następnie znaleźć podobne obrazy. Mogą je również grupować według różnych kryteriów: podobieństwa wizualnego, kontekstu, w jakim się pojawiają, czy też lokalizacji geograficznej.

[Slajd 0__3_.pdf - strona 1 (159)]

Na tym slajdzie widzimy wizualizację struktury społeczności na Twitterze (obecnie X), konkretnie typ sieci nazywany "Support Network" lub "Outward Hub and Spoke". Jest to przykład analizy Big Data w mediach społecznościowych.

Co przedstawia ten graf (wykres sieciowy)? Każdy punkt na tym wykresie reprezentuje jednego użytkownika Twittera, którego tweet zawierał słowa "dellistens" lub "dellcares" w okresie od 12 do 19 lutego 2013 roku. Linie między punktami pokazują relacje między użytkownikami.

W strukturze "Support Network" obserwujemy następujące cechy:
- Istnieje główny węzeł (hub), w tym przypadku jest to konto "DellCares", które łączy się z wieloma innymi użytkownikami
- Użytkownicy ci są nazywani "spokes" (szprychy, jak w kole roweru), ponieważ każdy z nich otrzymuje odpowiedź od głównego konta
- Kluczowa cecha: ci użytkownicy nie łączą się między sobą, komunikują się tylko z głównym kontem

Na wykresie można zauważyć również:
- Małe, gęste grupy użytkowników, którzy są ze sobą powiązani i którzy wchodzą w interakcje zarówno między sobą, jak i z głównym kontem
- Prowadzą oni własne konwersacje dotyczące centrum wsparcia Dell
- Wyizolowanych użytkowników (isolates), którzy używali słów kluczowych, ale nie weszli w interakcję z głównym kontem ani z innymi użytkownikami

Dlaczego to jest istotne? Tego typu analiza pozwala firmom zrozumieć, jak ich klienci komunikują się w mediach społecznościowych, kto jest najbardziej aktywny, kto wpływa na opinię innych, a kto pozostaje na obrzeżach społeczności.

[Slajd 0__3_.pdf - strona 2 (160)]

Ten slajd pokazuje inny typ struktury społeczności na Twitterze: "Broadcast Network". Dane dotyczą 1 196 użytkowników, którzy tweetowali o hashtaggu #killthetrade w okresie od 19 do 21 stycznia 2013 roku.

W strukturze "Broadcast Network" obserwujemy:
- Główny węzeł (broadcaster) otoczony przez wielu użytkowników
- Użytkownicy ci retweetują (przekazują dalej) treści od głównego konta, ale nie łączą się między sobą
- Reprezentują oni audytorium dla broadcasterów
- Są to osoby, które regularnie powtarzają przekaz głównego konta

Dodatkowo możemy zauważyć:
- Izolowanych użytkowników, których przekaz dotarł poza "regularnych" obserwatorów
- Bardziej gęsto połączone grupy, które składają się z małych społeczności ludzi zainteresowanych dyskutowaniem o temacie z innymi osobami

Tego typu analiza jest niezwykle cenna dla firm i organizacji prowadzących kampanie w mediach społecznościowych. Pozwala zidentyfikować liderów opinii, osoby najbardziej zaangażowane oraz zasięg przekazu.

## Ewolucja systemu podatkowego w Polsce i możliwości Big Data

### Jednolity Plik Kontrolny (JPK)

[Slajd 0__3_.pdf - strona 4 (162)]

Slajd ten powstał w latach 2018-2019 i pokazuje system Jednolitego Pliku Kontrolnego. Co to jest JPK? To jest format elektroniczny, w którym podatnicy (firmy i przedsiębiorcy) muszą przekazywać swoje dane księgowe do organów skarbowych.

JPK obejmował różne rodzaje plików kontrolnych, które podmioty były zobowiązane stosować:
- JPK_KR (z danymi z ksiąg rachunkowych)
- JPK_WB (z danymi z wyciągów bankowych)
- JPK_MAG (z danymi z magazynów)
- JPK_VAT (z danymi z ewidencji zakupu i sprzedaży VAT)
- JPK_FA (z danymi o fakturach VAT)
- JPK_PKPIR (z danymi z podatkowej księgi przychodów i rozchodów)
- JPK_EWP (z danymi z ewidencji przychodów)
- JPK_SF (sprawozdania finansowe elektroniczne)

Każdy z tych plików był przekazywany do urzędu skarbowego w określonych terminach. System ten był przełomowy, ponieważ po raz pierwszy umożliwił masowe, elektroniczne zbieranie danych o działalności gospodarczej wszystkich firm w Polsce.

Mankamentem JPK było to, że pliki były wysyłane raz na miesiąc. Ministerstwo Finansów nie miało możliwości weryfikacji danych w czasie rzeczywistym. Jeśli ktoś wystawił fikcyjną fakturę, to urząd skarbowy dowiadywał się o tym dopiero po miesiącu, gdy otrzymał pliki JPK.

### Krajowy System e-Faktur (KSeF)

Ograniczenia JPK skłoniły Ministerstwo Finansów do stworzenia nowego systemu: Krajowego Systemu e-Faktur, w skrócie KSeF. System ten miał ruszyć 1 stycznia (wykład nie precyzuje którego roku, ale kontekst sugeruje okres po 2020 roku).

KSeF to rewolucja w sposobie wystawiania faktur. W tym systemie:
- Każda faktura jest wysyłana do systemu Ministerstwa Finansów w momencie jej wystawienia
- Ministerstwo ma wgląd do wszystkich faktur w czasie rzeczywistym
- System automatycznie zestawia powiązania między firmami
- Można śledzić przepływ towarów w obrębie faktur
- System powinien znacznie uszczelnić system podatkowy

To oznacza, że zanim firma otrzyma fakturę od swojego kontrahenta, Ministerstwo Finansów już ją ma w swoim systemie. To jest ogromna zmiana w możliwościach kontroli przepływów pieniężnych i towarowych w gospodarce.

[Slajd 0__3_.pdf - strona 5 (163)]

### Przyszłość monitorowania transakcji: przykład z czekoladą

Ten slajd przedstawia hipotetyczny scenariusz przyszłości, zaproponowany przez wykładowcę około 5-6 lat przed wykładem (czyli około 2017-2018 roku). Jest to przykład pokazujący, jak daleko może pójść wykorzystanie Big Data w monitorowaniu zachowań konsumenckich.

Scenariusz jest następujący:
- Klient A kupuje czekoladę za 10 złotych i płaci kartą płatniczą
- Klient B też kupuje tę samą czekoladę
- Klient B otrzymuje tę czekoladę za 6 złotych (czyli 4 złote taniej)

Co się dzieje dalej w tym scenariuszu? W systemie podatkowym, w momencie rozliczenia rocznego (w styczniu, lutym, marcu, kwietniu), kiedy klient składa zeznanie PIT, może się okazać, że te 4 złote różnicy w cenie mogą być potraktowane jako przychód.

Dlaczego? Rozumowanie jest następujące: skoro klient B dostał rabat 4 złote, to znaczy, że coś firmie dał w zamian. Czym zapłacił? Swoimi danymi. De facto nastąpiła wymiana handlowa: klient "sprzedał" swoje dane firmie, a w zamian otrzymał rabat. Z punktu widzenia prawa podatkowego, sprzedaż swoich danych może być traktowana jako przychód, który powinien być opodatkowany.

Kluczowe jest tutaj, że gdyby ten rabat był dostępny dla wszystkich klientów bez żadnego warunku, to nie ma podstawy do interpretacji podatkowej. Ale jeśli rabat jest warunkowy (na przykład klient musi się zgodzić na przetwarzanie danych, musi zainstalować aplikację, musi się zarejestrować), wtedy może być interpretowany jako wymiana handlowa.

Wykładowca podkreśla, że w momencie tworzenia tego slajdu (5-6 lat przed wykładem) nie przewidywał cen, ale cena czekolady zaczyna się zgadzać z jego przewidywaniami. I przestrzega, że jeśli kiedyś to się sprawdzi w pełni, to on to proponował pierwszy.

[Slajd 0__3_.pdf - strona 6 (164)]

### E-paragon i handel danymi

Ten slajd zatytułowany "Jutro już jest dzisiaj" mówi o e-paragonie. E-paragon to nowoczesna, bezpieczna usługa e-administracji, wspólny projekt Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii.

Teoretycznie e-paragon ma przynosić korzyści dla sprzedawcy i klienta:
- Obecnie funkcjonuje w kasach wirtualnych (nie wymaga wystawiania i wydawania papierowego paragonu)
- Nie trzeba drukować paragonu
- Będzie możliwe wystawianie i wydawanie e-paragonu bez konieczności jego drukowania (w przyszłości ma działać w kasach online)
- Ministerstwo Finansów nie będzie śledziło procesu przesyłania e-paragonu klientowi

W teorii brzmi to dobrze. W praktyce jednak pojawia się kwestia, którą wykładowca nazywa "targami o e-paragon". O co chodziło w tych targach?

Dane, które zawiera paragon (co kupuje klient, w jakiej ilości, jak często, o której godzinie, w jakim sklepie), są bezcenne dla:
- Banków (mogą lepiej ocenić zdolność kredytową, profilować oferty)
- Marketów i firm organizujących sprzedaż (mogą optymalizować asortyment, ceny, promocje)
- Ministerstwa Finansów (może lepiej kontrolować obrót gospodarczy)
- Wielkich firm technologicznych (Big Techów amerykańskich, którzy mogą wykorzystać te dane do swoich algorytmów)

Wykładowca sugeruje, że toczyły się "dosyć duże targi" o to, kto będzie miał dostęp do tych danych i na jakich zasadach. Dane o zakupach klientów mogą być sprzedawane (hurtowo, w bardzo szczegółowej, ziarnistej formie) i przynoszą ogromne pieniądze.

Klient, w zdecydowanej większości przypadków (wykładowca mówi o 99%), nie będzie świadomy tego, co dzieje się z jego danymi. Dlatego, jak podkreśla, przyszła kadra techniczna (studenci na wykładzie) powinna przynajmniej trzymać rękę na pulsie i obserwować, jak ewoluuje technologia i wykorzystanie danych.

## Historia i ewolucja internetu

### Początki: Gopher i tekst

Wykładowca wspomina swoje pierwsze kroki w internecie. Na samym początku internet był tekstowy. Jednym z pierwszych narzędzi był program o nazwie Gopher (ang. suseł), który dawał możliwość ściągania plików. Wówczas nie było jeszcze typowej usługi FTP (File Transfer Protocol - protokół przesyłania plików), która później stała się standardem.

### Pojawienie się WWW

Po około 4-5 latach od początków internetu pojawiło się WWW (World Wide Web - światowa sieć). To była prawdziwa rewolucja. Nastąpiło "ożywienie" internetu. Powstały strony internetowe, które zaczęły "pączkować" w zakresie nowych funkcjonalności.

Te funkcjonalności rozwijały się tak intensywnie, że zaczęły tworzyć własne byty. To, co kiedyś było dodatkiem do zwykłej strony, stało się osobną, specjalistyczną platformą. W tej chwili mamy całe platformy sprzedażowe, które są osobnymi firmami, zajmującymi się wyłącznie tym, co kiedyś było prostą funkcją na stronie internetowej.

## Reklama programatyczna i handel danymi użytkowników

### Użytkownik jako towar

[Slajd 0__3_.pdf - strona 7 (165)]

Ten slajd pokazuje strukturę typowej strony internetowej, ale jego główne przesłanie jest znacznie głębsze: skoro jesteśmy przy sprzedaży, to każdy klient, każdy z nas wchodząc na stronę internetową, jest towarem.

Może to brzmieć szokująco, ale jest to dosłownie prawda. W około 200 milisekund (czyli 0,2 sekundy) od momentu wejścia na stronę internetową odbywa się aukcja naszego profilu. Co to oznacza?

Kiedy otwieramy stronę internetową:
1. System zbiera informacje o nas (skąd przychodzimy, co wcześniej przeglądaliśmy, jakie mamy zainteresowania)
2. Te informacje są wysyłane do brokera danych (firmy, która specjalizuje się w gromadzeniu i analizowaniu profili użytkowników)
3. Broker dopasowuje nasz profil do profili, których szukają różni reklamodawcy
4. Reklamodawcy składają oferty, ile są gotowi zapłacić za wyświetlenie nam reklamy
5. Wygrywa ten, kto zaoferuje najwyższą cenę
6. Wszystko to dzieje się w 200 milisekund, zanim strona w pełni się załaduje

Do tego, aby proces ten działał, potrzebne są trzy elementy:
- Baza klientów (dane o milionach użytkowników internetu)
- Broker danych (firma pośrednicząca, która przetwarza te dane)
- System aukcyjny (platforma, która w czasie rzeczywistym zestawia popyt z podażą)

Reklamodawca określa profil klienta, którego szuka (na przykład: mężczyzna, 25-35 lat, interesujący się sportem, z dochodem powyżej średniej) oraz cenę, jaką jest gotów zapłacić za dotarcie do takiego klienta. Im lepsze dopasowanie naszego profilu do oczekiwań reklamodawcy, tym wyższa cena w aukcji. Jeśli jest kilku reklamodawców zainteresowanych naszym profilem, odbywa się licytacja.

[Slajd 0__3_.pdf - strona 10 (168)]

### Informacje zbierane podczas aukcji reklamowej

Ten slajd zatytułowany "Licytacja na giełdzie reklam (Real-Time Bidding)" szczegółowo opisuje, jakie informacje są zbierane i wysyłane w trakcie tej 200-milisekundowej aukcji.

Zapytanie wysyłane na giełdę reklam zawiera najczęściej:
- Identyfikator użytkownika (unikalny numer przypisany do naszego urządzenia lub przeglądarki)
- Płeć użytkownika (jeśli jest znana systemowi)
- Rok urodzenia (jeśli został podany)
- Numer IP (unikalny adres naszego urządzenia w sieci)
- Lokalizację geograficzną (można ją określić na podstawie adresu IP)
- Zainteresowania użytkownika (zebrane na podstawie wcześniejszego przeglądania stron)
- Link, który może ujawnić, z jakiej strony przychodzi użytkownik lub treść wyszukiwania, która doprowadziła na tę stronę
- Wraz z nadaną stronie kategorią (strona może być sklasyfikowana jako "sportowa", "modowa", "technologiczna" itd.)

Wykładowca podkreśla, że niektóre z tych danych moglibyśmy spróbować ograniczyć, ale wymaga to od użytkownika umiejętności technicznych. Większość użytkowników nie wie, jak to zrobić, albo nie zadaje sobie trudu.

### Ciasteczka (cookies)

Kluczową rolę w tym procesie odgrywają ciasteczka (ang. cookies). Co to są ciasteczka? To małe pliki tekstowe, które strony internetowe zapisują na naszym urządzeniu (komputerze, telefonie, tablecie). Zawierają one różne informacje, na przykład:
- Nasze preferencje na danej stronie
- Informacje o sesji (czy jesteśmy zalogowani)
- Historię naszych działań na stronie
- Unikalny identyfikator

Ciasteczka są osadzane u nas na urządzeniach przez strony, które odwiedzamy. Problem polega na tym, że ciasteczka mogą być także osadzane przez strony trzecie (na przykład przez systemy reklamowe), które nie są właścicielami strony, którą odwiedzamy.

Wykładowca zaleca, aby regularnie czyścić ciasteczka, aby przeglądarka przynajmniej nie pamiętała poprzednich kart i żeby nie mieć otwartych zbędnych kart w przeglądarce. Pomaga to ograniczyć ilość ciasteczek.

Oczywiście, czyszczenie ciasteczek ma swoje konsekwencje. Niektóre strony mogą się całkowicie nie wyświetlać bez ciasteczek. Inne strony będą nas atakować wyskakującymi okienkami, które zmuszają do zaakceptowania ciasteczek, zanim będziemy mogli korzystać ze strony.

### Ceny w aukcji reklamowej

Ile tak naprawdę kosztuje wyświetlenie reklamy konkretnemu użytkownikowi? Wykładowca podaje przykład: 0,005 dolara (czyli 5 tysięcznych dolara, około 2 grosze). Może się to wydawać niewielką kwotą, ale:
- Ilość kliknięć w ciągu dnia to miliony
- Ilość odwiedzin na popularnych stronach to miliardy
- Nawet te małe kwoty, pomnożone przez ogromne liczby użytkowników, dają znaczące przychody dla właścicieli stron

[Slajd 0__3_.pdf - strona 8 (166)]

### Ustalanie profilu poszukiwanego klienta (look-alike)

Ten slajd pokazuje proces tworzenia profilu poszukiwanego klienta, tzw. "look-alike" (ang. "wyglądającego podobnie"). Jest to kluczowy element współczesnego marketingu cyfrowego.

Proces wygląda następująco:
1. Reklamodawca rozpoczyna kampanię, chcąc dotrzeć do określonego typu klientów
2. Znajduje klienta, który jest dla niego idealny (często na podstawie wcześniejszych zakupów lub interakcji)
3. Agencja mediowa bierze dane tego klienta i przekazuje je do DSP (Demand-Side Platform - platforma zarządzania popytem na reklamę)
4. DSP porównuje profil tego klienta z bazą obecnych klientów (CRM - Customer Relationship Management)
5. Równolegle, profil jest przekazywany do brokera danych
6. Broker danych szuka w swojej ogromnej bazie innych użytkowników, którzy wyglądają podobnie do tego idealnego klienta
7. Tworzy tzw. profil "look-alike" - profil osób podobnych do tego idealnego klienta
8. Ten profil wraca do DSP i agencji mediowej
9. Kampania reklamowa jest kierowana do wszystkich osób pasujących do profilu "look-alike"

Dlaczego ten proces jest tak skuteczny? Ponieważ zamiast kierować reklamy do wszystkich użytkowników (co jest drogie i mało efektywne), reklamodawca dociera tylko do tych, którzy prawdopodobnie są zainteresowani jego produktem. To znacznie zwiększa skuteczność reklamy i zwrot z inwestycji.

[Slajd 0__3_.pdf - strona 9 (167)]

### Platforma podaży (SSP) i cały ekosystem reklamy programatycznej

Ten slajd pokazuje pełny obraz ekosystemu reklamy programatycznej. Jest to skomplikowany system, w którym uczestniczy wiele podmiotów:

**Podmioty zaangażowane:**

1. **Użytkownik/Użytkowniczka** - osoba przeglądająca internet, faktyczny "produkt" w tym systemie

2. **Przeglądarka** - program, którego używamy do przeglądania stron (Chrome, Firefox, Safari itp.)

3. **Strona internetowa (Wydawca)** - właściciel strony, na której wyświetlane są reklamy

4. **Serwer reklam wydawcy** - system zarządzający miejscami na reklamy na stronie

5. **Platforma podaży (SSP - Supply-Side Platform)** - system, który w czasie rzeczywistym wysyła dane użytkowników na giełdę reklam i zbiera oferty reklamodawców

6. **Agencja mediowa** - firma, która pośredniczy między reklamodawcami a systemami reklamowymi

7. **Reklamodawca** - firma, która chce wyświetlić swoją reklamę

8. **Platforma popytu (DSP - Demand-Side Platform)** - system, który pozwala reklamodawcom kupować reklamy w czasie rzeczywistym

9. **Broker danych** - firma gromadząca i sprzedająca dane o użytkownikach

10. **Platforma zarządzania danymi (DMP - Data Management Platform)** - system, który zbiera, organizuje i aktywuje dane użytkowników

**Jak to wszystko działa razem:**

Kiedy użytkownik wchodzi na stronę internetową:
1. Przeglądarka wysyła zapytanie do serwera strony
2. Serwer strony przekazuje informację o dostępnym miejscu na reklamę do SSP
3. SSP zbiera informacje o użytkowniku (z ciasteczek i innych źródeł)
4. SSP wysyła te informacje do różnych DSP
5. DSP konsultują się z brokerami danych i DMP, aby lepiej zrozumieć profil użytkownika
6. DSP składają oferty, ile są gotowi zapłacić za wyświetlenie reklamy temu użytkownikowi
7. SSP wybiera najwyższą ofertę
8. Wygrana reklama jest przekazywana z powrotem do serwera strony
9. Reklama jest wyświetlana użytkownikowi
10. Informacja o wyświetleniu jest przekazywana z powrotem do wszystkich zaangażowanych systemów, aby zaktualizować profile i rozliczyć płatności

Cały ten proces dzieje się w około 200 milisekund.

[Slajd 0__3_.pdf - strona 11 (169)]

[Slajd 0__3_.pdf - strona 12 (170)]

### Synchronizacja ciasteczek (Cookie Syncing/Matching)

Ten slajd wyjaśnia jeszcze jedną kluczową technikę wykorzystywaną w reklamie programatycznej: synchronizację ciasteczek.

Problem, który rozwiązuje synchronizacja: każdy system reklamowy (SSP, DSP, broker danych) ma własne identyfikatory dla użytkowników. Jeśli platforma DSP nie wie, że jej identyfikator użytkownika "123" to ten sam użytkownik, który w systemie SSP ma identyfikator "456", to nie może skutecznie targetować reklam.

Jak działa synchronizacja ciasteczek:
1. Kiedy użytkownik odwiedza stronę, SSP osadza na jego urządzeniu ciasteczko z identyfikatorem (na przykład ID=123)
2. SSP wysyła zapytanie do DSP, informując: "mam użytkownika o ID=123"
3. Przeglądarka użytkownika łączy się z DSP
4. DSP osadza własne ciasteczko na urządzeniu użytkownika i przypisuje swój identyfikator (na przykład ID=123 w swoim systemie, może to być ta sama liczba lub inna)
5. DSP odsyła informację do SSP: "wasz użytkownik o ID=123 to w moim systemie użytkownik o ID=XYZ"
6. Teraz oba systemy wiedzą, że mówią o tym samym użytkowniku

Po zakończonej licytacji identyfikator użytkownika, który był wystawiony na giełdzie reklam, trafia do zwycięzcy. Dzięki temu platforma DSP (działająca na zlecenie reklamodawcy) będzie mogła go rozpoznać w kolejnych licytacjach.

To jest właśnie powód, dla którego warto regularnie czyścić ciasteczka. Kiedy usuniemy ciasteczka, te powiązania między różnymi systemami się zrywają i systemy muszą zacząć profilowanie od nowa.

Wykładowca ostrzega, że ciasteczka mogą zacząć wymieniać dane między sobą. Różne podmioty, które osadzają trackery na różnych stronach, mogą synchronizować swoje bazy danych o użytkownikach. Im dłużej nie czyścimy ciasteczek, tym bardziej kompletny profil o nas powstaje w różnych systemach.

## Ciasteczka HTTP i DNS

### Standaryzacja ciasteczek HTTP

[Slajd 0__3_.pdf - strona 13 (171)]

Dla osób zainteresowanych technicznymi szczegółami działania ciasteczek HTTP, wykładowca wskazuje na dokument RFC 2965 (Request for Comments 2965), który jest oficjalną specyfikacją opisującą używanie ciasteczek w usługach HTTP (protokół przesyłania hipertekstu, na którym opiera się WWW).

RFC to seria dokumentów technicznych, które opisują standardy internetowe. RFC 2965 został później zastąpiony przez RFC 6265, ale zasada działania ciasteczek pozostała podobna.

Wykładowca sugeruje, że analiza ciasteczek HTTP mogłaby być dobrym tematem pracy dyplomowej. Student mógłby na przykład zbadać, jak różne strony internetowe wykorzystują ciasteczka, jakie dane w nich przechowują, jak często są aktualizowane, czy przestrzegają przepisów o ochronie danych osobowych (takich jak RODO w Unii Europejskiej).

### Ciasteczka DNS

[Slajd 0__3_.pdf - strona 14 (172) i 15 (173)]

Wykładowca zwraca uwagę na fakt, który może zaskoczyć wiele osób: ciasteczka to nie jest tylko domena usługi HTTP. Ciasteczka są również osadzane w przypadku DNS (Domain Name System - system nazw domen).

Co to jest DNS? Kiedy wpisujemy w przeglądarkę nazwę strony (na przykład "www.google.com"), nasz komputer musi dowiedzieć się, jaki numer IP (adres w sieci) odpowiada tej nazwie. W tym celu kontaktuje się z serwerem DNS, który działa jak książka telefoniczna internetu - zamienia nazwę na numer IP.

Okazuje się, że w trakcie tej komunikacji z serwerem DNS również mogą być osadzane ciasteczka. Wykładowca pokazuje zrzut ekranu z programu Wireshark (narzędzie do analizy ruchu sieciowego), gdzie widać ciasteczko DNS.

Na zrzucie można zobaczyć:
- Pakiet danych przesyłany do/z serwera DNS
- Szczegóły ciasteczka (długi ciąg binarny/alfanumeryczny)
- Strukturę komunikacji

Dlaczego DNS cookies są istotne? Ponieważ nawet jeśli użytkownik blokuje ciasteczka HTTP w przeglądarce, to ciasteczka DNS mogą nadal być osadzane. To dodatkowy kanał śledzenia użytkowników, o którym większość ludzi nie wie.

Ciasteczka DNS mogą zawierać informacje o:
- Identyfikatorze użytkownika
- Historii zapytań DNS (jakie strony użytkownik odwiedzał)
- Lokalizacji geograficznej
- Dostawcy internetu

## Piksele śledzące (tracking pixels)

Firmy nie tylko bazują na ciasteczkach. Potrafią również osadzać niezależne obiekty śledzące na stronach internetowych. Jednym z najpopularniejszych jest tzw. piksel śledzący (tracking pixel).

Co to jest piksel śledzący? To miniaturowy obrazek (najczęściej 1 piksel na 1 piksel), który jest niewidoczny dla użytkownika, ale jest wczytywany wraz ze stroną internetową. Kiedy przeglądarka wczytuje ten obrazek, wysyła zapytanie do serwera, który go hostuje. W tym momencie serwer może zanotować:
- Adres IP użytkownika
- Czas odwiedzenia strony
- Informacje o przeglądarce i systemie operacyjnym
- Stronę, na której piksel został wczytany

Przykład pokazany przez wykładowcę:
- Format pliku: GIF (Graphics Interchange Format)
- Rozmiar: 1 piksel na 1 piksel
- Standard: 89a
- Rozmiar danych: 44 bajty

44 bajty to 352 bity (44 × 8). To daje 2^352 możliwych różnych wartości, co jest liczbą astronomicznie dużą. W praktyce oznacza to, że można utworzyć unikalne identyfikatory dla praktycznie nieograniczonej liczby stron internetowych.

Jak to działa:
- Każdej stronie internetowej przypisuje się unikalny identyfikator
- Ten identyfikator jest zakodowany w pikselu
- Kiedy użytkownik wczyta stronę, piksel jest pobierany z serwera
- Serwer widzi, z jakiego adresu IP przyszło zapytanie i którą stronę użytkownik odwiedził
- Jeśli używa się dwóch pikseli na stronie, można również śledzić, które części strony użytkownik odwiedził

Wykładowca wspomina, że ten konkretny piksel złapał na stronie Niebezpiecznik.pl. Niebezpiecznik to polska strona zajmująca się tematyką bezpieczeństwa IT. Strona często pisała o tym, jak inne serwisy wykorzystują wyskakujące okienka i śledzą użytkowników. Wykładowca postanowił sprawdzić, czy sam Niebezpiecznik jest "czysty" i znalazł na stronie tego typu piksel śledzący.

### Implikacje dla wywiad gospodarczego

Dlaczego wykładowca o tym mówi? Po pierwsze, pracownicy firm nie są w próżni rzeczywistości - są też osobami prywatnymi. To oznacza, że to, co się dzieje w firmach, można odtworzyć na podstawie aktywności pracowników w internecie.

Wyobraźmy sobie sytuację: pracownik dostaje problem do rozwiązania w pracy. Zaczyna szukać informacji w internecie, czyta fora techniczne, przegląda dokumentację, ogląda tutoriale. Wszystkie te aktywności pozostawiają ślad. Na podstawie tego, czego szukał, można wywnioskować, nad czym pracuje.

Jeśli kilku pracowników tej samej firmy szuka informacji na podobne tematy, można odtworzyć nawet dosyć zaawansowane projekty, nad którymi ta firma pracuje. Jest to forma wywiadu gospodarczego.

Kiedyś, żeby dowiedzieć się, nad czym pracuje konkurencja, trzeba było wysłać szpiega, który musiał się tam dostać, zdobyć zaufanie, wyciągnąć informacje. Było to kosztowne i ryzykowne. Teraz można po prostu kupić hurtowo dane o aktywności pracowników danej firmy w internecie i je przeanalizować. Jest to znacznie tańsze i prostsze.

Wykładowca sugeruje, że gdyby ktoś ze studentów po skończeniu studiów chciał zająć się biznesem w obszarze wywiadu gospodarczego, to wykorzystanie Big Data do analizowania projektów prowadzonych przez konkurencyjne firmy byłoby bardzo skutecznym narzędziem.

## Serwisy publiczne i śledzenie obywateli

[Slajd 0__3_.pdf - strona 16 (174) i 17 (178)]

Wykładowca przechodzi do tematu, który nazywa "rozdźwiękiem logicznym". Chodzi o to, że serwisy publiczne, które są finansowane z pieniędzy publicznych (czyli naszych podatków), wykonują telemetrię na nas samych. Zbierają dane o tym, co nas interesuje, jakie informacje szukamy na stronach rządowych.

W 2019 roku powstał raport, który przeanalizował serwisy publiczne w różnych krajach Europejskich pod kątem obecności trackerów (systemów śledzących). Inicjatorem badania była prawdopodobnie Francja. Raport przeanalizował głównie kraje:
- Francja (najbardziej szczegółowo)
- Wielka Brytania
- Włochy
- Niemcy
- Hiszpania

Z Polski nikogo nie było przy tworzeniu tego raportu, więc znaleźli tylko dwa polskie serwisy. Wykładowca podkreśla, że to oczywiście nie jest prawda - polskich serwisów publicznych ze trackerami jest znacznie więcej.

Slajd 17 (178) pokazuje listę firm, które śledzą użytkowników na stronach publicznych, w tym rządowych i służby zdrowia. Lista jest bardzo długa i zawiera znane firmy technologiczne takie jak:
- Google Inc.
- Facebook Inc.
- Microsoft
- Adobe
- Twitter
- Yahoo
- I wiele innych

Pod slajdem widnieje napis: "ALL VERIFIABLE COMPANIES THAT TRACK USERS ACROSS BOTH GOVERNMENT AND HEALTH SERVICE WEBSITES" (Wszystkie zweryfikowane firmy, które śledzą użytkowników na stronach rządowych i służby zdrowia).

Co to oznacza w praktyce? Kiedy obywatel odwiedza stronę rządową (na przykład szuka informacji o zasiłkach, podatkach, procedurach administracyjnych), informacje o tej wizycie są przekazywane do firm prywatnych, często amerykańskich. Firmy te budują profile obywateli i mogą wykorzystywać te dane komercyjnie.

Co było na tych serwisach publicznych, które analizowano w raporcie? Ludzie szukali informacji na bardzo delikatne, osobiste tematy:
- HIV (czy mam HIV, jakie są objawy HIV, jak się leczyć)
- Ciąża (problemy w ciąży, prawa dotyczące ciąży, jak przerwać ciążę)
- Problemy psychiczne (jak rozpoznać depresję, gdzie szukać pomocy)
- Alkoholizm (jak leczyć uzależnienie, gdzie są grupy wsparcia)
- Rak (jakie są rokowania, jak wygląda leczenie)

To są informacje niezwykle wrażliwe, o których użytkownicy pewnie nie chcieliby rozmawiać publicznie. A jednak zostają one zapisane, przeanalizowane i dodane do profili użytkowników przez prywatne firmy.

Dlaczego to się dzieje? Wykładowca tłumaczy, że nasza planeta (w sensie cyfrowym) się "skurczyła". Dostęp do informacji jest bardzo prosty. Dane mają ogromną wartość. Firmy, które zarządzają stronami publicznymi, często osadzają trackery, czasem nieświadomie (bo używają gotowych rozwiązań, które mają wbudowane trackery), czasem świadomie (bo chcą analizować ruch na stronie).

[Slajd 0__3_.pdf - strona 18 (181)]

Ten slajd pokazuje przykłady zapytań w różnych językach na tematy zdrowotne i osobiste. Widzimy pytania po angielsku, hiszpańsku, francusku, włosku i niemiecku:

**HIV:**
- "I have HIV, now what?" (Mam HIV, co teraz?)
- "What are the symptoms of HIV?" (Jakie są objawy HIV?)
- "How do I know if I have HIV?" (Skąd będę wiedział, czy mam HIV?)

**Ciąża (Pregnancy):**
- "I am pregnant, what do I do?" (Jestem w ciąży, co mam robić?)
- "What are my rights to maternity leave?" (Jakie mam prawa do urlopu macierzyńskiego?)
- "I want to terminate my pregnancy" (Chcę przerwać ciążę)

**Choroby psychiczne (Mental Illness):**
- "What are the signs of mental illness?" (Jakie są oznaki choroby psychicznej?)
- "How do I know if I have anxiety?" (Skąd będę wiedział, czy mam lęki?)
- "Symptoms of postpartum depression" (Objawy depresji poporodowej)

**Alkoholizm (Alcoholism):**
- "Help for families of alcoholics" (Pomoc dla rodzin alkoholików)
- "Treatment for alcohol addiction" (Leczenie uzależnienia od alkoholu)
- "Signs of being an alcoholic" (Oznaki bycia alkoholikiem)

**Rak (Cancer):**
- "I have cancer - now what" (Mam raka - co teraz)
- "Survival rates for cancer" (Wskaźniki przeżywalności przy raku)
- "Insurance for cancer patients" (Ubezpieczenie dla pacjentów z rakiem)

To pokazuje, jak wrażliwe są informacje, które ludzie szukają na stronach publicznych, w tym na stronach służby zdrowia. Kiedy te informacje są śledzone i zbierane przez prywatne firmy, powstaje bardzo szczegółowy profil problemów zdrowotnych i osobistych obywatela.

## Inżynieria społeczna i socjotechnika

Wykładowca przechodzi do kolejnego istotnego tematu: inżynierii społecznej, w ramach której mieści się socjotechnika.

### Co to jest socjotechnika?

Socjotechnika to zbiór technik manipulacji psychologicznej, których celem jest skłonienie osoby do wykonania określonego działania lub ujawnienia poufnych informacji. W kontekście bezpieczeństwa IT, socjotechnika jest często wykorzystywana do ataków na systemy komputerowe poprzez wykorzystanie ludzkiego czynnika.

Wykładowca podkreśla, że socjotechnika nie jest niczym nowym. Istniała zawsze, tylko zmieniały się kanały jej realizacji. Dawniej były to listy wysyłane pocztą tradycyjną. Potem stały się to e-maile. Teraz są to również rozmowy telefoniczne. W przyszłości będą to prawdopodobnie rozmowy wideo z wykorzystaniem deep fake (technologii pozwalającej w czasie rzeczywistym zmieniać twarz i głos osoby na nagraniu).

### Przykład: wezwanie do zapłaty

[Slajd 0__3_.pdf - strona 19 (185) i 20 (186)]

Wykładowca pokazuje przykład rzeczywistego wezwania do zapłaty, które ktoś otrzymał pocztą tradycyjną. Jest to materiał, który krąży w internecie jako PDF i pokazuje, jak działa socjotechnika.

**Analiza wezwania:**

Nadawca: Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR SP. Z O.O.
Data: 27 marca 2015 roku
Sygnatura sprawy: PK/15/17933/17933

Treść wezwania:
"Działając jako pokrzywdzony posiadacz majątkowych praw autorskich nabytych na podstawie licencji wyłącznej, niniejszym wzywamy Pana do zapłaty w terminie 7 dni odszkodowania polubownego w wysokości 750,00 PLN tytułem naprawienia szkody wyrządzonej w wyniku bezprawnego rozpowszechnienia w sieci BitTorrent następującego utworu audiowizualnego."

**Elementy socjotechniczne:**

1. **Presja czasowa:** "w terminie 7 dni" - osoba ma bardzo mało czasu na reakcję, co ma wywołać stres i skłonić do szybkiej zapłaty bez zastanowienia.

2. **Dźwiękonaśladowcza nazwa:** "Kancelaria Prawa Własności Intelektualnej" brzmi bardzo poważnie i oficjalnie. W rzeczywistości jest to zwykła spółka z o.o., która niczym nie różni się od firmy sprzedającej warzywa na rynku. Może sobie wybrać dowolną nazwę.

3. **Profesjonalny wygląd:** Logo, nagłówek z danymi firmy, kod kreskowy - wszystko wygląda bardzo oficjalnie.

4. **Załączony formularz wpłaty:** Do wezwania był dołączony przekaz pocztowy, żeby osoba mogła od razu zapłacić.

**Co jest w tym szczególnego?**

Sprawa dotyczy użycia sieci BitTorrent. BitTorrent to sieć peer-to-peer służąca do wymiany plików. Ważna cecha tej sieci: działa dwukierunkowo. Kiedy pobieramy plik, jednocześnie udostępniamy go innym. Udostępnianie może być karalne (jeśli udostępniamy materiały chronione prawem autorskim), podczas gdy samo pobieranie jest trudniejsze do ścigania prawnie.

Wykładowca sprawdził, czy sygnatura akt jest prawdziwa. Okazało się, że rzeczywiście w Komendzie Miejskiej Policji w Olsztynie było prowadzone dochodzenie w sprawie pod sygnaturą I Ds. 1180/14. Policja zbadała, do jakich punktów dostępowych w internecie dany plik w sieci BitTorrent został dostarczony i z których był pobierany.

**Jak to działało:**

1. Firma (Lex Superior) celowo umieściła w sieci BitTorrent plik chroniony prawem autorskim (lub też sam przygotowany)
2. Osoby pobierające ten plik jednocześnie go udostępniały (tak działa BitTorrent)
3. Firma zgłosiła na policję przestępstwo bezprawnego rozpowszechniania
4. Policja, zgodnie z procedurą, musiała podjąć dochodzenie
5. W toku dochodzenia policja ustaliła adresy IP osób, które udostępniały plik
6. Wszystkie dane z postępowania zostały udostępnione firmie (jako pokrzywdzonemu)
7. Firma miała teraz listę osób wraz z adresami i mogła wysyłać wezwania do zapłaty

To był genialny (choć kontrowersyjny etycznie) biznes. Firma wykorzystała procedury policyjne do pozyskania danych potencjalnych "klientów", a następnie wysyłała im wezwania do zapłaty, licząc na to, że przestraszeni ludzie zapłacą bez sprawdzania, czy rzeczywiście muszą.

### Podatności a socjotechnika

Wykładowca podkreśla, że podatności (słabe punkty, które mogą być wykorzystane) nie są domeną tylko technologii. Podatność może się ujawnić w trzech obszarach:

1. **Technologia** - błędy w oprogramowaniu, słabe zabezpieczenia systemów
2. **Procedura** - luki w procedurach, przepisach, regulacjach (przykład z BitTorrent pokazuje podatność w procedurze prawnej)
3. **Użytkownik** - ludzka natura, emocje, brak wiedzy

Dlatego budowanie bezpieczeństwa musi być szeroko traktowane. Jeśli ktoś w przyszłości będzie pracował nad bezpieczeństwem i będzie traktował je wycinkowo (tylko technologia albo tylko procedury), to atakujący będzie szukał podatności na granicy tych obszarów. Na granicy zawsze występują podatności.

[Slajd 0__3_.pdf - strona 21 (189)]

### Fundamentalne reguły socjotechniczne

Wykładowca przedstawia siedem fundamentalnych reguł, które są wykorzystywane w socjotechnice. To są psychologiczne mechanizmy, które działają na większość ludzi:

**1. Reguła wzajemności**

Mówi o tym, że w odpowiedzi na dobro (pomoc, wsparcie, podarunek) otrzymane od kogoś czujemy natychmiastową i nieodpartą chęć odwdzięczenia się.

Przykład: W marketach często oferują degustację produktów. Kiedy ktoś poczęstuje nas darmowym kawałkiem sera czy wędliny, czujemy wewnętrzną presję, żeby coś kupić w zamian. Wykładowca żartuje, że jak już wyciągniemy rękę po darmowy próbkę, to przepadliśmy, ponieważ zaczyna rosnąć poziom dopaminy (hormonu przyjemności) w mózgu i trudno się powstrzymać przed zakupem.

**2. Reguła konsekwencji**

W myśl tej reguły, angażując się w coś, będziemy dążyć do realizacji zamierzonego celu. To jest tzw. impuls aktywujący.

Ta reguła jest bardzo niebezpieczna, ponieważ jest związana z głębokim profilowaniem użytkownika. W momencie, kiedy użytkownik jest dobrze sprofilowany (atakujący zna jego zainteresowania, lęki, pragnienia), można uruchomić impuls aktywujący i osoba będzie dążyć do realizacji pewnego celu, nawet jeśli nie jest to dla niej korzystne.

Kiedy działa impuls aktywujący, osoba może być w swoistej transie. Dopiero po jakimś czasie, kiedy emocje opadną, osoba sobie uświadamia: "co ja robiłem? Przecież to w ogóle nie jest logiczne! Przecież szef mnie przed tym przestrzegał!". Ale jest już za późno.

**3. Reguła dowodu społecznego**

Zgodnie z nią łatwiej jest nas przekonać do czegoś, jeśli zostanie udowodnione, że inni również tak myślą, mówią, się zachowują.

Przykłady: Sondaże opinii publicznej, recenzje produktów ("4,5 gwiazdki, 1000 opinii"), informacje typu "1 milion zadowolonych klientów".

Dlaczego ta reguła działa? Wykładowca wyjaśnia, że to jest naturalna cecha wbudowana w nasze DNA. Kiedyś, kiedy nasi przodkowie żyli w sawannie i lew zaczął ryczeć, ci, którzy zbyt długo myśleli i nie uciekali razem z grupą, zostali zjedzeni i nie mogli przekazać swojego DNA potomkom. Ci, którzy uciekali szybko i robili to, co grupa, przeżyli i przekazali swoje geny. Dlatego mamy wbudowaną tendencję do podążania za grupą.

**4. Reguła sympatii**

Jeśli kogoś lubimy, to dużo chętniej ulegamy jego prośbom.

Przykład: Reklamy z udziałem znanych aktorów czy sportowców. Lubimy tych ludzi, więc bardziej prawdopodobne, że kupimy produkt, który reklamują.

**5. Reguła autorytetu**

Trudno przeciwstawiać się komuś, kto wydaje się lub jest postawiony wyżej niż my, lub wydaje się mądrzejszy, bardziej doświadczony.

Przykłady: "Gadające głowy" w mediach, eksperci w białych fartuchach reklamujący pastę do zębów, tytuły naukowe (doktor, profesor).

Wykładowca podkreśla, że tę regułę można przełamać. Wystarczy zadawać pytania. Zadając pytania autorytetowi, dochodzimy do pewnego konsensusu, poziomu informacji. Wtedy autoryt przestaje być autorytetem, a staje się partnerem w rozmowie.

**6. Reguła niedostępności**

Zgodnie z nią wzrasta przekonanie o wartości czegoś, co jest czasowo lub długotrwale niedostępne.

Przykłady: "Tylko dziś!", "Ostatnie sztuki!", "Limitowana edycja!", "Tylko 100 egzemplarzy na świecie!".

**7. Reguła wartości**

Zwana też regułą maksymalizacji własnego zysku. Rzeczy wartościowe walczymy chętniej i częściej niż o te mniej wartościowe.

Ta reguła często współgra z regułą niedostępności. Jeśli coś jest trudno dostępne i jednocześnie wartościowe, chcemy tego jeszcze bardziej.

### Przykład działania socjotechniki

Wykładowca pokazuje fragment filmu, w którym dziennikarz testuje, jak łatwo ludzie podają swoje dane osobowe.

**Scenariusz pierwszy** - Dziennikarz pyta przypadkowe osoby na ulicy: "Czy podałby pan/pani swój numer PESEL?"
Wynik: Większość osób odmawia. Ludzie są świadomi, że PESEL jest wrażliwą informacją.

**Scenariusz drugi** - Dziennikarz zmienia pytanie: "Czy byłaby pani w stanie tak na szybko podać swój PESEL z pamięci?"
Wynik: Wiele osób podaje swój PESEL.

Co się zmieniło? Pytanie zostało przeformułowane tak, żeby brzmiało jak test pamięci, a nie prośba o dane. Ludzie chcieli pokazać, że pamiętają swój PESEL, więc go podali. To jest klasyczny przykład socjotechniki - zmiana kontekstu powoduje, że ludzie zachowują się inaczej.

**Wykorzystane reguły:**
- Efekt rywalizacji (chcemy pokazać, że jesteśmy lepsi, że pamiętamy)
- Pośpiech (nie mamy czasu się zastanowić)
- Wytrącenie ze stanu równowagi (niespodziewane pytanie)

Wykładowca podkreśla, że na socjotechnikę nie jesteśmy odporni. On sam nie jest odporny, studenci nie są odporni. Możemy tylko podnieść poprzeczkę, przy której nasza percepcja przestaje wychwytywać próby manipulacji. Ale zawsze znajdzie się ktoś, kto jest lepszy w socjotechnice i może nas przechytrzyć.

### Gdzie występuje socjotechnika?

Wykładowca zaznacza, że socjotechnika nie jest domeną tylko działania celowego (świadomych ataków). Socjotechnika również jest domeną działania podświadomego - niektórzy ludzie podświadomie używają socjotechniki w codziennych interakcjach.

Co więcej, reguły socjotechniczne można wychwytywać w tym, co do nas dociera:
- Reklamy
- Wiadomości w mediach
- Rozmowy z handlowcami
- Wiadomości e-mail
- Posty w mediach społecznościowych

Rozpoznawanie tych reguł może pomóc nam świadomie oprzeć się manipulacji.

[Slajd 0__3_.pdf - strona 22 (191)]

## Komunikacja interpersonalna

Wykładowca przechodzi do tematu komunikacji interpersonalnej, który jest ściśle związany z socjotechniką.

**Definicja komunikacji:**
"komunikacja" - łac. Communicatio - łączność, wymiana, rozmowa.

Komunikacja dzieli się na dwa główne typy:

**1. Komunikacja werbalna** - oparta na słowie
Przykład: Dwoje ludzi rozmawiających ze sobą.

**2. Komunikacja niewerbalna** - przekaz bezgłośny
Przykład: Ruchy ciała, mimika, kinezjetyka (nauka o ruchach ciała), kontakt wzrokowy, gesty.

Co jest istotne? W trakcie każdej komunikacji oba te typy są obecne. Możemy mówić jedno (komunikacja werbalna), ale nasze ciało może komunikować coś zupełnie innego (komunikacja niewerbalna).

Wykładowca podkreśla, że w trakcie wykładu on sam komunikuje się werbalnie (mówi), ale masa informacji jest przekazywana również niewerbalnie (gestykulacja, ton głosu, tempo mówienia, kontakt wzrokowy).

[Slajd 0__3_.pdf - strona 23 (194)]

### Komunikacja niewerbalna w erze cyfrowej

Ten slajd pokazuje różne przykłady wykorzystania komunikacji niewerbalnej w świecie cyfrowym:
- Smartfon (rozpoznawanie twarzy, Face ID)
- Strona internetowa (śledzenie ruchów myszy, czas spędzony na stronie)
- Analiza emocji na podstawie wyrazu twarzy
- Monitorowanie interakcji użytkownika z urządzeniem

Wykładowca zwraca uwagę, że są osoby, które wyspecjalizowały się w komunikacji niewerbalnej. Na pewno osoby, które dokonują ataku socjotechnicznego, mają jakieś przeszkolenie w tym zakresie.

Co więcej - i to jest kluczowe - tę komunikację niewerbalną przyswoiły sobie systemy, algorytmy sztucznej inteligencji. Są w stanie wychwytywać naszą podświadomą, niewerbalną komunikację.

**Co systemy potrafią analizować:**
- Głos (ton, tempo, drżenie)
- Gesty (jak gestykulujemy, jak często)
- Wygląd (jak się ubieramy, jak się prezentujemy)
- Zachowanie (jak się ruszamy, jak siedzimy)
- Otoczenie (co znajduje się w tle podczas rozmowy wideo)
- Chwilowe zachowanie (jak reagujemy na bodziec)

### Mimika twarzy i systemy AI

Systemy nauczyły się interpretować mimikę twarzy. Potrafią rozpoznać emocje takie jak:
- Radość
- Smutek
- Złość
- Strach
- Zaskoczenie
- Wstręt
- Pogarda

To ma ogromne implikacje. Wykładowca zwraca uwagę: "Macie państwo kamerki na siebie skierowane". W czasie pandemii, kiedy wszyscy przeszli na zdalne nauczanie i pracę, miliony ludzi zaczęło używać kamerek internetowych przez wiele godzin dziennie.

Feedback tego, co jest wyświetlane na ekranie (na przykład reklama, post w mediach społecznościowych, film), daje możliwość interpretacji komunikacji niewerbalnej. System może zobaczyć, jak reagujemy na określoną treść:
- Czy się uśmiechamy?
- Czy marszczymy brwi?
- Jak długo patrzymy na dany element?
- Czy odwracamy wzrok?

Te informacje mogą być wykorzystane do jeszcze precyzyjniejszego profilowania i targetowania reklam oraz treści.

### Algorytmy i zdrowie psychiczne

Wykładowca wspomina, że algorytmy, które interpretują naszą komunikację niewerbalną, były już testowane. Na przykład Facebook miał wbudowane funkcje przekierowywania na porady psychiczne osób, które zostały zidentyfikowane jako zagrożone (na przykład na granicy załamania nerwowego lub z myślami samobójczymi).

Jak to działa? System analizuje:
- Co osoba pisze
- Jak często pisze
- Jakie słowa używa
- Jak szybko odpowiada na wiadomości
- Jakie emotikony używa
- Jak wygląda na zdjęciach
- Jakie treści udostępnia

Na podstawie tych danych algorytm może wykryć symptomy depresji, lęków, czy myśli samobójczych. Jeśli ryzyko jest wysokie, system może automatycznie wyświetlić osobie informacje o liniach pomocy psychologicznej.

**Przykład z asystentem AI:**

Wykładowca opowiada o koledze, który testował AI w nowym telefonie. Zaczął rozmawiać z AI podczas jazdy samochodem. W pewnym momencie postanowił sprawdzić, jak AI zareaguje na stres. Zaczął AI wyzywać, stosować agresywny język.

Co się stało? AI przyjęło bardziej agresywną formę odpowiedzi (dopasowało się do tonu rozmówcy). Ale po jakimś czasie AI odpaliło telefon i automatycznie połączyło go z poradą psychologiczną w Stanach Zjednoczonych dla osób zachowujących się agresywnie.

System wykrył, że rozmówca wykazuje agresywne zachowanie i zareagował, próbując udzielić pomocy.

To pokazuje, jak zaawansowane są te systemy. Nie tylko interpretują to, co mówimy (komunikacja werbalna), ale przede wszystkim to, jak mówimy i jak się zachowujemy (komunikacja niewerbalna).

### Implikacje dla bezpieczeństwa firm

Wykładowca podkreśla, że te wszystkie możliwości mają ogromne implikacje dla bezpieczeństwa firm. Mamy pracowników, którzy są osobami fizycznymi. Te osoby mogły zostać bardzo dokładnie sprofilowane przez różne systemy.

W przyszłości atak może być skierowany nie na system techniczny firmy, ale na osobę - na pracownika. Atak może polegać na doprowadzeniu do odpowiedniej reakcji chemicznej w mózgu pracownika (określonych emocji, stanów psychicznych), która sprawi, że pracownik będzie podatny na manipulację.

Na przykład:
- Można sprofilować, co stresuje pracownika
- Można wywołać ten stres (np. poprzez spreparowane wiadomości)
- W stanie stresu pracownik jest bardziej podatny na błędy i manipulację
- Można skłonić go do kliknięcia złośliwego linku, ujawnienia hasła, wykonania przelewu

[Slajd 0__3_.pdf - strona 24 (197)]

## Czynnik ludzki w bezpieczeństwie

Ten slajd pokazuje klasyfikację różnych typów zagrożeń związanych z czynnikiem ludzkim. Wykładowca podkreśla, że czynnik ludzki występuje w dwóch obszarach: działań celowych i działań niecelowych.

**Sporządzone przez firmę Mediarecovery charakterystyki osób (potencjalnych pracowników) wraz z ich przypadłościami:**

Lista pokazuje różne typy "problemowych" pracowników (w humorystycznym tonie, ale z poważnym przesłaniem):

**Aktualizator** - posiada różne wersje tego samego programu (np. kolejne aktualizacje), kolekcjonuje też kopie tego samego filmu, różniące się pochodzeniem i jakością.

**Antysystemowy anarchista** - jednostka aspołeczna, fan muzyki punk, amator włamań na strony internetowe dużych firm; kopiuje z sieci aplikacje do tworzenia stron "o wydźwięku anarchistycznym", zbiera przepisy na bomby domowej roboty.

**Cichociemny guerilla** - jak podaje Mediarecovery "sprawia wrażenie bycia świadomym tego że to co robi jest nielegalne mimo to dalej kontynuuje ten przestępczy proceder w sposób ukryty do granie możliwości." Chodzi o ukrywanie cracków i kluczy do programów w różnych tajnych miejscach na dysku.

**Kompresor** - osoba ceniąca przestrzeń dyskową przecież wszystkie programy i media skopiowane z Sieci natychmiast archiwizuje na nośnikach optycznych.

**Maniakalny powielacz** - "kopiuje wszystko co mu tylko wpadnie w ręce bez względu na to co i jakiej jakości".

**No-life** - amator gier komputerowych, których (oczywiście ściągniętych z Sieci) ma pokaźny zasób.

**Operator szalonej matrycy** - trudni się powielaniem pobranych z Internetu plików na skalę masową; w komputerze najczęściej ma więcej niż jedną nagrywarkę płyt.

**Pedant** - użytkownik ze skłonnościami do precyzyjnego katalogowania posiadanych zasobów. Wszystkie jego płyty z "piratami" są nie tylko dokładnie opisane, ale często opatrzone są wydrukowywanymi nalepkami, by mogły imitować oryginały.

**Wesołek** - miłośnik filmów komediowych, zdjęć, komiksów i dowcipów.

Dlaczego to jest istotne? Dlatego, że czynnik ludzki jest nieprzewidywalny. Nawet jeśli mamy doskonałe systemy techniczne, doskonałe procedury, to i tak podatność może wystąpić przez człowieka.

Wykładowca podkreśla: jeśli państwo będziecie w przyszłości pracowali w dziale bezpieczeństwa i będziecie traktowali bezpieczeństwo wycinkowo (tylko technologia lub tylko procedury), to atakujący na pewno znajdzie podatność na granicy tych obszarów.

Dlatego trzeba brać pod uwagę czynnik ludzki. To nie tylko kwestia technicznych umiejętności pracownika, ale również jego cech charakteru:
- Czy jest skłonny do ryzykowania?
- Czy jest odpowiedzialny?
- Czy jest podatny na stres?
- Czy jest zadziorny i może robić rzeczy "na złość"?
- Czy jest zazdrosny i może chcieć zaszkodzić firmie?

### Przykład: Pokemon GO

Wykładowca pokazuje swój "ulubiony slajd": grę Pokemon GO jako narzędzie wywiadowcze.

**Jak najtaniej zwerbować agenta?**
Dać mu grę Pokemon GO i powiedzieć, że dostanie punkty za zbieranie Pokemonów, które sfotografuje w określonych lokalizacjach.

Dlaczego to jest genialne narzędzie wywiadowcze?
- Gra mobilizuje graczy do chodzenia po różnych miejscach
- Pokemony pojawiają się w różnych lokalizacjach, również w miejscach wrażliwych (firmy, wojsko, instytucje rządowe)
- Gracz, żeby złapać Pokemona, musi być w określonym miejscu i użyć kamery telefonu
- "Naćpany" grą dzieciak lub nastolatek wejdzie w każdą dziurę i sfotografuje wszystko
- Wejdzie tam, gdzie kamera Google Street View nie dotarła
- Za to wszystko gracz dostaje wirtualne punkty, które nic nie kosztują (oprócz prądu na serwerach)

To jest przykład wykorzystania czynnika ludzkiego w bardzo sprytny sposób. Czynnik ludzki jest nieprzewidywalny i dlatego jest tak interesujący dla atakujących.

## Przykłady rzeczywistych incydentów bezpieczeństwa

Wykładowca przechodzi do prezentacji rzeczywistych przypadków problemów z bezpieczeństwem w polskich bankach i instytucjach. Te przykłady pokazują, jak teoria przekłada się na praktykę i jakie mogą być konsekwencje błędów.

### Przypadek 1: Idea Bank - wyciek adresów e-mail

Pan Krzysztof, pracownik Idea Banku (bank ten już nie istnieje, jak podkreśla wykładowca "i słusznie"), wysłał do klientów wiadomość e-mail. Problem polegał na tym, że wszystkich odbiorców umieścił w polu "Do:" zamiast w polu "UDW:" (Undisclosed Recipients - ukryci odbiorcy) lub "BCC:" (Blind Carbon Copy).

**Konsekwencje:**
- Wszyscy odbiorcy zobaczyli adresy e-mail wszystkich innych odbiorców
- Nastąpił wyciek danych osobowych (adresy e-mail są danymi osobowymi)
- Naruszenie RODO (Rozporządzenia o Ochronie Danych Osobowych)

**Analiza sytuacji - możliwe scenariusze:**

1. Pan Krzysztof mógł być nowym pracownikiem, który nie został przeszkolony w zakresie wysyłania wiadomości do wielu odbiorców.

2. Pan Krzysztof mógł być nowym pracownikiem, który został przeszkolony, ale nie uważał na przeszkoleniu (problem zaangażowania w szkolenia).

3. Pan Krzysztof mógł być pracownikiem już długo pracującym w Idea Banku, ale wcześniej pracował z innymi pracownikami, a nie z klientami. W komunikacji wewnętrznej używanie pola "Do:" mogło być normalne (bo pracownicy widzą nawzajem swoje adresy). Przeszedł do innego działu i nie zmienił swoich nawyków.

**Pytanie wykładowcy: Czyja to jest wina?**

Studenci odpowiadają różnie: poczty, informatyków, Pana Krzysztofa.

**Odpowiedź wykładowcy:**
To jest wina informatyków w Idea Banku. Serwer pocztowy Idea Banku powinien mieć zabezpieczenia, które:
- Uniemożliwiają wysyłanie wiadomości do wielu odbiorców zewnętrznych w polu "Do:"
- Automatycznie przenoszą takie adresy do pola "UDW:" lub "BCC:"
- Ostrzegają nadawcę przed wysłaniem
- Wysyłają wiadomości pojedynczo, nawet jeśli nadawca użył złego pola

Czynnik ludzki jest nieprzewidywalny. Ludzie popełniają błędy. Dobrze zaprojektowany system powinien minimalizować konsekwencje tych błędów.

### Przypadek 2: BZ WBK - phishing i błąd w konfiguracji bezpieczeństwa

[Slajd 0__3_.pdf - strona 26 (200) i 27 (203)]

Ten przypadek jest bardziej skomplikowany i pokazuje, jak różne incydenty mogą się ze sobą łączyć.

**Maj 2016 roku - Phishing:**
Klienci BZ WBK (bank później przejęty przez Santander) otrzymywali fałszywe e-maile podszywające się pod bank. E-maile zawierały link do sfałszowanej strony banku.

Wykładowca zazwyczaj ma ustawioną pocztę tak, że odbiera wiadomości w formacie TXT (zwykły tekst, bez formatowania HTML). Dzięki temu:
- Piksele śledzące się nie ładują (bo nie ma grafiki w TXT)
- Linki są widoczne w pełnej formie (widać, dokąd prowadzą)
- Nie dostaje potwierdzenia, że wiadomość została przeczytana

W formacie TXT od razu widać, co leży pod spodem. Na przykład, pod przyciskiem "Zaloguj się do banku" może być link do zupełnie innej strony niż oficjalna strona banku.

**Fałszywa strona:**
Atakujący skopiowali wygląd strony BZ WBK. Było to łatwe, ponieważ:
- Strona banku jest publiczna
- Można skopiować jej kod HTML i CSS
- Można nawet na bieżąco aktualizować kopię, jeśli bank wprowadza zmiany

Na sfałszowanej stronie był formularz z trzema krokami:
1. Podaj login
2. Podaj hasło
3. Podaj dane karty (numer, data ważności, kod CVV)

W 2016 roku nie było jeszcze powszechnie dostępnej autoryzacji dwuskładnikowej przy płatnościach internetowych. Jeśli atakujący miał login, hasło i pełne dane karty (w tym CVV), mógł dokonywać transakcji w imieniu klienta.

**Marzec 2016 roku - Zmiana ustawień kont:**
Niebezpiecznik otrzymał informacje od klientów BZ WBK, że coś zmieniło się w ustawieniach ich kont. Klienci byli pewni, że pewnej opcji nie mieli ustawionej w określony sposób, a teraz była ustawiona inaczej.

Chodziło o płatności przez Przelewy24 (popularny system płatności internetowych w Polsce). Była opcja: "czy wymagać potwierdzenia SMS kodem lub tokenem przy płatności przez Przelewy24?". Klienci twierdzili, że mieli ustawione "tak" (wymagaj potwierdzenia), a teraz było ustawione "nie" (nie wymagaj potwierdzenia).

Klienci wysłali zapytanie do BZ WBK.

**Odpowiedź BZ WBK:**
"Zmiana sposobu autoryzacji Przelewy24 została wprowadzona we wrześniu ubiegłego roku. Od tej pory nie jest wymagane potwierdzenie SMS kodem, co powoduje, że można wykonać transakcję do 10 000 zł bez potwierdzenia przez klienta."

**Co się stało?**

Informatycy w BZ WBK dokonali zmiany w oprogramowaniu konta. W bazie danych były rekordy (wiersze w tabeli) reprezentujące ustawienia kont klientów. Każdy rekord składał się z pól (kolumn).

Ktoś źle policzył, ile pól jest w rekordzie, albo dodał nowe pole, ale nie uwzględnił wszystkich starych pól. Dla pewnej opcji zabrakło miejsca w rekordzie.

Mądry informatyk pomyślał: "Nie ma problemu, ustawię wszystkim klientom tę opcję na 'nie', żeby nie było błędu w systemie". Chciał być dobry dla klientów (żeby nie widzieli błędu), ale nie pomyślał o bezpieczeństwie.

**Prawidłowe podejście:**
Jeśli nie ma miejsca w rekordzie, a trzeba dodać nowe pole, to należy:
1. Przeanalizować, które pole można usunąć lub przenieść
2. Jeśli to niemożliwe, przebudować strukturę bazy danych
3. NIGDY nie ustawiać domyślnie opcji bezpieczeństwa na niższy poziom

Prawidłowe podejście: jeśli trzeba ustawić domyślną wartość, to ustawiamy na MAKSIMUM bezpieczeństwa, czyli "tak" (wymagaj potwierdzenia SMS).

**Połączenie dwóch incydentów:**
Wykładowca skleja te dwa przypadki:
1. W marcu nastąpiła zmiana ustawień, która obniżyła bezpieczeństwo kont
2. W maju pojawił się phishing, który wyłudzał dane dostępowe

Gdyby nie było tej zmiany ustawień, atakujący nie mogliby dokonywać płatności, nawet mając login, hasło i dane karty (bo nadal wymagane byłoby potwierdzenie SMS-em lub tokenem). Dzięki błędowi informatyków, atakujący mogli przeprowadzać transakcje do 10 000 zł bez żadnego dodatkowego potwierdzenia.

To pokazuje, jak brak staranności i wyobraźni w kwestii bezpieczeństwa może prowadzić do podatności.

**Przykład z klamkami:**
Wykładowca pokazuje przykład źle zaprojektowanych drzwi. Drzwi mają klamki po obu stronach, ale funkcjonalność (możliwość otwierania) jest tylko z jednej strony. Osoba projektująca drzwi nie pomyślała o tym, że klamka po drugiej stronie będzie sugerować, że można je otworzyć, podczas gdy tak naprawdę są to drzwi otwierane tylko z jednej strony lub przesuwane.

To jest metafora. W przypadku bezpieczeństwa, jeśli projektujemy system, musimy myśleć o tym:
- Jak użytkownik będzie interpretował to, co widzi?
- Czy projekt nie sugeruje czegoś, czego nie powinien?
- Czy wszystkie funkcje są intuicyjne i bezpieczne?

[Slajd 0__3_.pdf - strona 28 (205) i 29 (206)]

### Przypadek 3: mBank - tracker w zalogowanej części serwisu

Wykładowca pokazuje kolejny przykład błędu związanego z bezpieczeństwem w banku. Tym razem chodzi o mBank.

**Co się stało:**
mBank wprowadził nową wersję strony internetowej dla klientów (po zalogowaniu). Informatycy, którzy odbierali tę nową wersję, nie sprawdzili dokładnie, co znajduje się w kodzie strony.

**Problem:**
W treści strony (po stronie zalogowanej, gdzie klient widzi swoje konta, salda, historię transakcji) znalazł się tracker: "get.2u.pl". To jest polski tracker reklamowy.

**Dlaczego to jest problem?**

To jest niedopuszczalne. Nic, co jest spoza serwera bankowego, nie powinno znajdować się w zalogowanej części strony bankowej. Dlaczego?

1. **Bezpieczeństwo:** Tracker oznacza, że dane są wysyłane do zewnętrznego serwera. W tym przypadku do serwera "get.2u.pl". Co to za serwer? Kto nim zarządza? Jakie dane zbiera?

2. **Prywatność:** Tracker może zbierać informacje o tym, co klient robi na stronie. Na jakie konta patrzy, ile ma pieniędzy, jakie transakcje wykonuje.

3. **Zaufanie:** Bank powinien być miejscem, gdzie dane klientów są maksymalnie chronione. Obecność zewnętrznych trackerów łamie to zaufanie.

**Możliwe wykorzystanie:**

Wykładowca wspomina, że były przypadki, gdzie serwisy (nie banki, ale sklepy internetowe) w Niemczech różnie traktowały klientów w zależności od ich geolokalizacji. Osoby spoza Niemiec widziały wyższe ceny niż osoby z Niemiec.

Podobny mechanizm może być wykorzystany w bankowości. Tracker może przekazywać informacje o tym, do jakiej grupy należy klient (na podstawie zawartości jego portfela, historii transakcji, lokalizacji). Różni klienci mogliby widzieć różne oferty, różne oprocentowanie kredytów, różne warunki.

Wykładowca pokazuje analizę tego, co się stało. Informacje były wysyłane w formie anonimowej (nie pozwalającej na powiązanie z konkretnym klientem), ale sama sytuacja była niewłaściwa. Nie ma żadnego zagrożenia bezpieczeństwa zdeponowanych w banku środków, ale sytuacja była wynikiem błędnego działania skryptów osadzonych w serwisie banku.

**Komentarz Gemius (firma zarządzająca trackerem):**

Dane, o których mowa, gromadzone na serwerach firmy Gemius, pozostają własnością mBanku. Firma Gemius nie przekazywała ich żadnym innym podmiotom ani nie wykorzystywała do jakichkolwiek analiz.

Ale to nie zmienia faktu, że te dane były gromadzone i wysyłane poza serwer banku, co jest niewłaściwe.

**Wnioski:**

To pokazuje, że nawet w dużych, profesjonalnych instytucjach (takich jak banki) zdarzają się błędy związane z bezpieczeństwem. Często wynikają one nie ze złej woli, ale z:
- Braku wystarczającego nadzoru
- Braku testowania przez specjalistów od bezpieczeństwa
- Używania gotowych rozwiązań bez sprawdzenia, co zawierają
- Presji czasu (wprowadzenie nowej wersji strony szybko, bez dokładnych testów)

[Slajd 0__3_.pdf - strona 30 (207)]

### Przypadek 4: KNF - podatność w serwisie nadzoru finansowego

Wykładowca pokazuje kolejny ciekawy przypadek, tym razem dotyczący KNF (Komisji Nadzoru Finansowego).

Około 10 lat temu (licząc od czasu wykładu) KNF nie miał jeszcze szyfrowanej wersji serwisu (HTTPS). Strona działała na niezabezpieczonym protokole HTTP.

**Co się stało:**
KNF miał atak. Okazało się, że niektóre pliki oferowane dla bankowców (zawierające wytyczne dotyczące nadzoru finansowego, które banki muszą przestrzegać) mogły być ściągane przez pracowników banków.

**Podatność:**

Wykładowca pokazuje szczegóły techniczne. Była możliwość przekierowania połączenia przez serwisy w Chinach. To mogło wyglądać tak:

1. Pracownik banku w Polsce chce pobrać dokument z serwera KNF
2. Klikając na link, zamiast połączyć się bezpośrednio z KNF, jego komputer łączy się najpierw z serwerem w Chinach
3. Serwer w Chinach pobiera plik z KNF
4. Serwer w Chinach może zmodyfikować plik (na przykład dodać złośliwe oprogramowanie)
5. Zmodyfikowany plik jest przesyłany do pracownika banku
6. Pracownik otwiera plik, nie wiedząc, że został zmodyfikowany

**Konsekwencje:**

Taki atak mógł prowadzić do:
- Infekcji komputerów pracowników banków złośliwym oprogramowaniem
- Wycieku danych z banków
- Możliwości przejęcia kontroli nad systemami bankowymi

**Wnioski:**

To pokazuje, jak ważne jest używanie szyfrowanego połączenia (HTTPS), zwłaszcza w przypadku instytucji publicznych, które udostępniają ważne dokumenty. Obecnie (w czasie wykładu) już wszystkie poważne strony używają HTTPS, ale jeszcze kilka lat temu nie było to standardem.

Czynnik ludzki może wyskoczyć w różnych miejscach, ponieważ firmy od początku do końca nie są w stanie zapewnić wszystkich procesów. Muszą polegać na dostawcach zewnętrznych (hosting, CDN, biblioteki programistyczne, przeglądarki). Każdy z tych elementów może być źródłem podatności.

### Przykład: personel sprzątający jako wektor ataku

[Slajd 0__3_.pdf - strona 31 (211)]

Ten slajd pokazuje diagram systemu obiegu informacji w organizacji i jego słabe punkty.

Wykładowca podaje przykład personelu sprzątającego jako potencjalnego wektora ataku. Haker (osoba przeprowadzająca atak) może się zatrudnić jako sprzątaczka lub sprzątacz. To praca:
- Poniżej kwalifikacji hakera
- Słabo płatna
- Ale dająca fizyczny dostęp do pomieszczeń firmy

Haker pracując jako osoba sprzątająca może:
- Zobaczyć, jak wygląda infrastruktura firmy
- Sprawdzić, jakie zabezpieczenia fizyczne są stosowane
- Zobaczyć, co leży na biurkach (hasła zapisane na kartkach, dokumenty)
- Sprawdzić, jak są skonfigurowane komputery (jeśli nie są wyłączane na noc)
- Podłączyć urządzenia (na przykład keyloggery - urządzenia zapisujące wszystko, co jest wpisywane na klawiaturze)

Po okresie rekonesansu (zwiadzie, zbieraniu informacji) haker może zdecydować, czy warto kontynuować atak, czy też firma nie ma wartościowych danych.

To pokazuje, że zabezpieczenia muszą obejmować również kwestie fizyczne i personalne, nie tylko techniczne.

## Polityka bezpieczeństwa

[Slajd 0__3_.pdf - strona 32 (212)]

Wykładowca pokazuje diagram z normy PN-ISO/IEC 27001 dotyczącej zarządzania bezpieczeństwem informacji. To jest norma międzynarodowa, która opisuje, jak organizacje powinny budować politykę bezpieczeństwa.

**Diagram pokazuje powiązania między:**

**Aktywa (zasoby)** - to, co jest wartościowe dla organizacji:
- Informacja (dane klientów, know-how firmy, tajemnice handlowe)
- Podatność (słabe punkty w systemach, procedurach, ludziach)
- Ryzyko (prawdopodobieństwo wykorzystania podatności)

**Wymagania zabezpieczeń:**
- Działanie (procesy, które muszą być wykonane)
- Zagrożenie (co może pójść nie tak)

**Związki:**
- Zagrożenie wykorzystuje podatność
- Podatność zwiększa ryzyko
- Działanie redukuje ryzyko
- Zagrożenie zwiększa ryzyko
- Działanie wymusza wymagania zabezpieczeń
- Zagrożenie zabezpiecza działanie (poprzez wprowadzone zabezpieczenia)
- Wartość posiada aktywa
- Informacja zwiększa wartość
- Informacja posiada wartość

Wykładowca podkreśla, że dobrze byłoby, aby w pomieszczeniu, gdzie spotyka się zespół ds. polityki bezpieczeństwa, ten diagram był wywieszony w dużym formacie. To przypomnienie o tym, na czym trzeba się skupić.

**Kluczowe punkty:**

1. **Aktyw to informacja, to dane.** To jest podstawowy element, który musimy chronić.

2. **Wartość aktywa może być dwojaka:**
   - Wartość dla firmy (jak ważne są te dane dla naszej działalności)
   - Wartość na rynku (ile atakujący mogą zarobić, sprzedając te dane)

Jeśli zespół ds. bezpieczeństwa skupi się tylko na wartości dla firmy, może pominąć fakt, że wartość rynkowa tych danych jest dużo wyższa. Może być tak, że w naszej firmie te dane są najsłabiej chronione w całej branży. Wtedy atakujący skierują swoje wysiłki właśnie do nas, bo u nas jest najłatwiej dostać się do cennych danych.

3. **Wartość określa, czy opłaca się wykorzystać podatność.** Jeśli koszt ataku (czas, pieniądze, ryzyko wykrycia) jest wyższy niż wartość danych, to często atakujący wybierze łatwiejszy cel.

**Wyjątek:** Jeśli atak jest celowany (na przykład państwo atakuje konkretną firmę z powodów politycznych), wtedy wartość ekonomiczna danych nie ma znaczenia. Atak zostanie przeprowadzony bez względu na koszty.

4. **Analiza ryzyka** to proces, w którym oceniamy:
   - Jakie mamy aktywa (dane)
   - Jaka jest ich wartość (dla nas i na rynku)
   - Jakie mamy podatności (gdzie jesteśmy słabi)
   - Jakie są zagrożenia (kto i dlaczego chciałby nas zaatakować)
   - Jakie ryzyko istnieje (prawdopodobieństwo i skutki ataku)

5. **Wymagania zabezpieczeń** wynikają z analizy ryzyka. Określamy, jakie zabezpieczenia musimy wprowadzić, żeby zredukować ryzyko do akceptowalnego poziomu.

6. **Działanie** to konkretne zabezpieczenia, które wprowadzamy:
   - Techniczne (firewalle, szyfrowanie, kopie zapasowe)
   - Proceduralne (polityki, instrukcje, szkolenia)
   - Fizyczne (zamki, kamery, ochrona)
   - Personalne (weryfikacja pracowników, umowy NDA)

Wykładowca podkreśla, że ten diagram jest trybem przepływowym. Większość zdarzeń w organizacji można przeanalizować, przechodząc przez te elementy.

[Slajd 0__3_.pdf - strona 33 (213)]

## Warstwowy model bezpieczeństwa

Ten ostatni slajd pokazuje tabelę usług bezpieczeństwa w kontekście warstw modelu ISO/OSI.

**Model ISO/OSI** to teoretyczny model opisujący, jak działają sieci komputerowe. Składa się z siedmiu warstw:

1. **Warstwa fizyczna** - przewody, światłowody, fale radiowe
2. **Warstwa łącza danych** - przełączniki (switch), karty sieciowe
3. **Warstwa sieciowa** - routery, adresy IP
4. **Warstwa transportowa** - protokoły TCP, UDP
5. **Warstwa sesji** - zarządzanie sesjami komunikacyjnymi
6. **Warstwa prezentacji** - kodowanie, kompresja
7. **Warstwa aplikacji** - programy, strony internetowe, e-mail

**Tabela pokazuje, które usługi bezpieczeństwa mogą być implementowane na których warstwach:**

Przykłady:
- **Uwierzytelnianie tożsamości hosta** - warstwy 3, 4, 7
- **Uwierzytelnianie pochodzenia danych** - warstwy 3, 4, 7
- **Usługi kontroli dostępu** - warstwy 3, 4, 7
- **Poufność trybu połączeniowego** - warstwy 1-7 (wszystkie)
- **Poufność trybu bezpołączeniowego** - warstwy 2-7
- **Poufność określonego obszaru systemu** - warstwy 6, 7

**Kluczowe przesłanie:**

Wykładowca podkreśla, że zapominamy o tym, iż mamy do dyspozycji siedem warstw modelu ISO/OSI. Najłatwiej jest implementować zabezpieczenia na warstwie 7 (aplikacji), bo tam pracują programiści aplikacji webowych i desktopowych.

Ale warto pomyśleć o zabezpieczeniach na niższych warstwach:
- Warstwa 3 (sieciowa): filtrowanie pakietów, VPN
- Warstwa 2 (łącza danych): 802.1X (kontrola dostępu do sieci)
- Warstwa 1 (fizyczna): szyfrowanie na poziomie sprzętowym

**Dlaczego to jest ważne?**

Niejednokrotnie zabezpieczenie tylko na jednej warstwie powoduje, że pojedyncza podatność może prowadzić do incydentu. Jeśli zabezpieczymy system na wielu warstwach (podejście warstwowe, ang. defense in depth), to nawet jeśli atakujący przełamie jedno zabezpieczenie, natrafi na kolejne.

Przykład:
- Warstwa 7: aplikacja webowa ma zabezpieczenia (autoryzacja, walidacja danych)
- Warstwa 4: firewall blokuje nieautoryzowane połączenia
- Warstwa 3: VPN szyfruje transmisję
- Warstwa 2: kontrola dostępu do sieci (tylko autoryzowane urządzenia)
- Warstwa 1: osobne sieci fizyczne dla różnych poziomów bezpieczeństwa

Jeśli atakujący przełamie zabezpieczenia na warstwie 7, nadal musi przełamać zabezpieczenia na warstwach niższych.

Wykładowca namawia studentów do tego, żeby przyjrzeli się, jak występuje warstwowy zakres zabezpieczenia w systemach, z którymi będą pracować. To może znacznie zwiększyć poziom bezpieczeństwa.

## Zakończenie wykładu: tożsamość cyfrowa na smartfonie

Na koniec wykładowca zadaje studentom pytanie, które ma skłonić do przemyślenia pewnego problemu:

**"Wyobraźcie sobie państwo, że macie na smartfonie pełną tożsamość cyfrową i wasz smartfon został skradziony. Jak wygląda procedura? Co się wtedy robi?"**

**Odpowiedzi studentów:**

Jeden student wspomina o funkcji "Find My" w urządzeniach Apple, która pozwala oznaczyć urządzenie jako skradzione. Urządzenie zostaje wtedy permanentnie zablokowane przez Apple'a.

Inny student wspomina o podobnej funkcji w Androidzie, gdzie można przez konto Google oznaczyć urządzenie jako skradzione.

**Problem, na który zwraca uwagę wykładowca:**

Przez co to robicie? Przez przeglądarkę. Na czym? Na komputerze. Jak się zalogujecie? Musicie podać hasło.

Ale czekajcie - większość ludzi ma włączoną autoryzację dwuskładnikową (2FA - Two-Factor Authentication). Kod autoryzacyjny przychodzi... na telefon. A telefon został skradziony.

**Czyli jest problem:**
- Telefon skradziony
- Żeby zablokować telefon, musimy się zalogować do konta
- Żeby się zalogować, potrzebujemy kodu 2FA
- Kod 2FA przychodzi na telefon
- Telefon został skradziony
- Zamknięte koło

**Rozwiązania:**

Wykładowca sugeruje, że prościej byłoby mieć drugi czynnik autoryzujący, który nie jest na telefonie. Na przykład:
- Smartwatch (zegarek)
- Drugi telefon
- Token sprzętowy
- Kody zapasowe zapisane w bezpiecznym miejscu

**Dyskusja o smartwatchach:**

Student wspomina, że można z zegarka zablokować telefon. Ale pojawia się kolejny problem: niektóre zegarki firmowe (np. służbowe) nie pozwalają ustawić nawet godziny bez aplikacji na telefonie. Gdyby zegarek miał kartę eSIM, to byłoby możliwe użycie go jako drugiego czynnika.

Wykładowca wspomina o koszcie: karta eSIM w zegarku to dodatkowe 9 zł miesięcznie. Student żartuje, że dla studenckiej kieszeni to dwa piwa.

**Konkluzja wykładowcy:**

"Jak pan pomyśli, jak pan zadzwoni na infolinię, żeby zablokować konto, to może pan dojść do wniosku, że te 9 zł miesięcznie jest warte spokoju. Jak pan policzy, ile będą kosztowały tabletki na uspokojenie, jak okaże się, że ktoś zrobił zakupy na pana kartę albo uzyskał dostęp do pana kont bankowych."

To jest doskonałe zakończenie wykładu, które pokazuje, że bezpieczeństwo to nie tylko teoria, ale praktyczne decyzje, które musimy podejmować na co dzień. Czasem warto zainwestować kilka złotych miesięcznie w dodatkowe zabezpieczenie, zamiast później żałować, że tego nie zrobiliśmy.

---

## Podsumowanie głównych wątków wykładu

Wykład obejmował szeroki zakres tematów związanych z bezpieczeństwem danych i prywatnością w erze cyfrowej:

1. **Big Data i możliwości wykorzystania danych** - pokazano, jak ogromne ilości danych są zbierane, przetwarzane i wykorzystywane przez firmy i rządy.

2. **Ewolucja systemu podatkowego w Polsce** - od JPK przez KSeF do e-paragonu, pokazano, jak coraz bardziej szczegółowy monitoring obywateli staje się rzeczywistością.

3. **Reklama programatyczna** - wyjaśniono, jak w 200 milisekund użytkownik staje się towarem w aukcji reklamowej, gdzie różne firmy licytują prawo do wyświetlenia mu reklamy.

4. **Cookies i piksele śledzące** - pokazano różne techniki śledzenia użytkowników w internecie, w tym mało znane DNS cookies.

5. **Wywiad gospodarczy** - wskazano, jak Big Data może być wykorzystywana do śledzenia projektów prowadzonych przez konkurencyjne firmy.

6. **Serwisy publiczne i prywatność** - pokazano, że nawet strony rządowe i służby zdrowia często zawierają trackery firm trzecich.

7. **Socjotechnika** - omówiono fundamentalne reguły psychologiczne wykorzystywane w manipulacji oraz pokazano przykłady ich działania.

8. **Komunikacja niewerbalna** - wyjaśniono, jak systemy AI analizują naszą komunikację niewerbalną i mogą na jej podstawie nas profilować.

9. **Czynnik ludzki** - pokazano, że człowiek jest często najsłabszym ogniwem w bezpieczeństwie i że należy projektować systemy, które minimalizują skutki błędów ludzkich.

10. **Przykłady rzeczywistych incydentów** - omówiono błędy w polskich bankach i instytucjach, pokazując, jak teoria przekłada się na praktykę.

11. **Polityka bezpieczeństwa** - przedstawiono model zarządzania ryzykiem i podkreślono znaczenie warstwowego podejścia do bezpieczeństwa.

Wszystkie te wątki łączy jedno przesłanie: żyjemy w świecie, w którym nasze dane mają ogromną wartość i są systematycznie zbierane oraz wykorzystywane. Jako przyszli specjaliści IT musimy być świadomi tych zagrożeń i projektować systemy, które chronią prywatność i bezpieczeństwo użytkowników, jednocześnie edukując ich o realnych zagrożeniach.