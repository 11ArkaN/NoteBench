# GPT 5.2 Pro Extended thinking - Run 5

Token count: 21973
Word count: 8515
Character count: 62145

---

Poniżej jest notatka maksymalnie rozbudowana na podstawie transkrypcji, z dopowiedzeniami wyjaśniającymi pojęcia tak, żeby dało się to zrozumieć bez wcześniejszej wiedzy. Slajdy traktuję jako materiał ilustracyjny i osadzam je w miejscach, w których pasują do wątku z transkrypcji. Wstawki zdjęć oznaczam nazwami zgodnymi z kolejnością pojawienia się na wykładzie, czyli 01, 02, 03 itd.

[WSTAW ZDJĘCIE: 01]

Temat otwierający dotyczył Big Data, czyli przetwarzania bardzo dużych zbiorów danych, pochodzących z wielu źródeł i zwykle powstających „przy okazji” działania usług cyfrowych. Najprościej: każde kliknięcie, każde wyświetlenie strony, każde wyszukiwanie, a czasem nawet sam fakt, że użytkownik zatrzymał się na danym fragmencie, generuje ślad. Gdy takich śladów zbierze się miliony lub miliardy, można z nich wyciągać wzorce. Prowadzący od początku podkreślał praktyczny sens tego typu danych: nie chodzi o „dane dla samych danych”, tylko o to, że na ich podstawie da się optymalizować procesy, podejmować decyzje biznesowe i szybciej reagować na problemy techniczne.

Na pierwszych slajdach pojawia się przykład analizy sieci społecznościowych (Twitter). Widać na nim, że dane z mediów społecznościowych nie są tylko treścią postów, ale też relacjami między kontami, czyli kto z kim wchodzi w interakcje, kto jest „węzłem” łączącym innych, a kto jest na obrzeżu. Taki graf sieciowy pokazuje strukturę społeczności. W praktyce ma to znaczenie np. przy analizie, jak rozchodzą się informacje, jak wygląda wsparcie techniczne w social media, kto wpływa na dyskusję i gdzie tworzą się skupiska tematyczne.

Warto dopowiedzieć podstawowe pojęcia, bo później te idee wracają w reklamie, profilowaniu i bezpieczeństwie:

Sieć społeczna w analizie danych to graf, gdzie węzłami są konta (albo osoby, urządzenia, firmy), a krawędziami relacje typu „obserwuje”, „odpowiada”, „wspomina”, „retweetuje”. Na takim grafie można wykrywać:
konta centralne (huby), które mają dużo połączeń i często są punktem dystrybucji informacji,
klastry (gęste grupy), gdzie użytkownicy intensywnie komunikują się między sobą,
izolaty (pojedyncze konta), które występują w danych, ale są słabo połączone.

Dla Big Data ważne jest, że takie relacje są liczbami i strukturą, a więc nadają się do automatycznej analizy, a nie tylko do „ręcznego czytania internetu”.

[WSTAW ZDJĘCIE: 02]

Drugi slajd pokazuje inną strukturę społeczności: sieć nadawczą. W takiej strukturze jest jedno konto lub kilka kont, które nadają komunikaty, a reszta głównie powiela (np. retweetuje) i niekoniecznie kontaktuje się między sobą. Dla analityka to różnica fundamentalna, bo oznacza inny typ przepływu informacji. W sieci wsparcia (support network) chodzi o relację „klient pyta, konto wsparcia odpowiada”. W sieci nadawczej chodzi o relację „nadawca publikuje, odbiorcy powtarzają”.

Dlaczego to jest ważne w kontekście wykładu? Bo te same techniki rozumienia struktury sieci można stosować do analizy:
opinii o produkcie,
skuteczności kampanii reklamowej,
rozchodzenia się plotki lub dezinformacji,
wykrywania, kto inicjuje określone trendy,
wykrywania, gdzie „zbiera się” niezadowolenie użytkowników.

Prowadzący przeszedł do bardzo praktycznego zastosowania: dane służą do optymalizowania serwisów internetowych, głównie pod kątem szybkości i responsywności. Responsywność w tym kontekście nie znaczy tylko „strona się dopasowuje do ekranu”, ale szerzej: jak szybko użytkownik otrzymuje informację, jak szybko reaguje interfejs, czy użytkownik czuje, że „to działa”.

To prowadzi do pojęcia telemetrii. Telemetria w usługach cyfrowych to zbieranie metryk z działania systemu i zachowań użytkownika, najczęściej automatycznie i w sposób ciągły. Przykłady telemetrii, o których warto myśleć, nawet jeśli nie były nazwane wprost:
czas ładowania strony (np. w ms),
czas do pierwszego wyrenderowania treści,
liczba błędów w przeglądarce,
które elementy interfejsu są klikane,
w którym miejscu użytkownicy porzucają formularz,
jak często aplikacja się zawiesza i w jakich warunkach.

W wielu firmach telemetria jest połączona z tzw. obserwowalnością (observability), czyli zdolnością do diagnozowania, co się dzieje w systemie na podstawie logów, metryk i śladów (traces). Z perspektywy wykładu to istotne, bo później prowadzący pokazuje, że podobne mechanizmy zbierania danych mogą być wykorzystywane do reklam, profilowania, a nawet do działań niebezpiecznych.

Kolejny duży wątek dotyczył obserwacji i sprzężenia zwrotnego (feedback loop) z mediów społecznościowych, wyszukiwarek i innych miejsc, gdzie dane są gromadzone o użytkownikach. Prowadzący podał przykład zastosowania, które jest szczególnie „mocne” biznesowo: optymalizacja i pozycjonowanie produktu, który jeszcze nie powstał.

Chodzi o sytuację, w której firma tworzy reklamę produktu, którego realnie nie ma albo którego nie da się jeszcze wytworzyć w obecnych możliwościach technologicznych. Reklama jest jednak wypuszczana, a potem mierzy się reakcję ludzi:
czy klikają,
czy komentują,
czy dzielą się,
jak oceniają,
czy szukają dodatkowych informacji,
jakie pytania zadają,
w jakich regionach jest największe zainteresowanie.

W praktyce takie działanie to test popytu, zanim firma poniesie koszty produkcji. Z danych zwrotnych można wywnioskować:
skalę produkcji, czyli czy warto produkować masowo, czy niszowo,
geografię popytu, czyli gdzie produkt ma największą szansę,
wrażliwość na cenę, czyli jaką cenę rynek zaakceptuje.

To jest klasyczny mechanizm „zanim zbudujesz, sprawdź”. Prowadzący podkreślił też, że gdy produkt już powstał, dane zwrotne nadal są kluczowe, bo pozwalają nadzorować czas życia produktu, szczególnie wtedy, gdy produkt jest powiązany z oprogramowaniem.

Tutaj pojawia się ważna obserwacja z inżynierii oprogramowania: nie da się przetestować oprogramowania w 100 procentach w praktycznym sensie, bo wtedy „nigdy by nie opuściło serwisu”. To jest intuicja o eksplozji stanów i przypadków testowych. Nawet jeśli napiszesz bardzo dużo testów, zawsze zostają:
nietypowe konfiguracje użytkowników,
inne wersje systemów,
inne sterowniki,
inne interakcje z siecią,
nieprzewidziane kombinacje działań.

Dlatego oprogramowanie jest dostarczane w stanie „przetestowane na pewnym poziomie”, a dopiero w cyklu życia (u użytkowników) ujawniają się błędy, w tym podatności bezpieczeństwa. I tu wraca feedback: telemetria, zgłoszenia użytkowników, logi z awarii, raporty o błędach dają możliwość wcześniejszej reakcji, zwłaszcza gdy błąd jest krytyczny i dotyka klienta wprost.

Prowadzący podał przykłady, jakie błędy mogą wystąpić w cyklu życia:
błędy powodujące zawieszanie się urządzenia,
problemy wynikające z degradacji jakości podzespołów,
błędy powodujące spadek stabilności,
podatności bezpieczeństwa wykrywane dopiero po wdrożeniu.

To jest dobry moment, żeby dopowiedzieć, jak w praktyce wygląda „cykl życia” oprogramowania i dlaczego błędy ujawniają się późno. Typowy cykl to:
projektowanie,
implementacja,
testy (automatyczne i ręczne),
wdrożenie,
monitoring,
utrzymanie,
poprawki,
aktualizacje,
wycofanie wsparcia.

W części wdrożeniowej często pojawia się konflikt celów: biznes chce szybko, bezpieczeństwo chce pewnie. Jeśli organizacja wypuszcza aktualizacje szybko, a monitoruje dobrze, może szybciej łatać błędy, ale ryzykuje, że wypuści coś niedopracowanego. Jeśli testuje długo, zmniejsza ryzyko, ale traci przewagę rynkową. Wykładowca wprost wskazywał, że te „niedokładności” i podatności wychodzą dopiero w trakcie życia systemu i dlatego feedback jest tak ważny.

Wątek Big Data został rozszerzony o dane wizualne. Prowadzący mówił o wyszukiwarkach, takich jak Yandex, które mogą być użyteczne w wyszukiwaniu według zdjęć, czyli tzw. reverse image search. Idea jest prosta: zamiast wpisywać tekst, podajesz obraz, a system próbuje znaleźć:
dokładnie ten sam obraz w internecie,
obrazy podobne (np. inny kadr, inna rozdzielczość),
obrazy przedstawiające ten sam obiekt,
strony, na których obraz występuje.

Wyszukiwarki robią to, ponieważ obrazy są indeksowane. W praktyce oznacza to, że systemy komputerowe tworzą „opis cech” obrazu (np. kształty, tekstury, kolory, wzorce) i porównują go z bazą. Prowadzący zauważył, że Google również tak działa, więc jest to już dostępna możliwość wykorzystania danych.

[WSTAW ZDJĘCIE: 03]

Na trzecim slajdzie pojawia się przykład wyszukiwania zdjęć wg cech (slajd odnosi się do Big Data i algorytmu przeszukiwania zdjęć). Niezależnie od szczegółów źródła, sens dydaktyczny jest taki: obrazy też są danymi, a nie tylko „ładnymi obrazkami”. W praktyce ma to zastosowania:
bezpieczeństwo (rozpoznawanie obiektów, analiza incydentów),
marketing (wyszukiwanie, gdzie pojawia się logo),
prawo autorskie (wykrywanie kopii),
wywiad gospodarczy (o tym później),
OSINT, czyli pozyskiwanie informacji z otwartych źródeł.

Po tym prowadzący przeszedł do wątku administracyjno prawnego i podatkowego, który w tej notatce wymaga szczególnie dobrego wytłumaczenia, bo jest „z innej bajki” niż typowe IT, ale na wykładzie był mocno powiązany z Big Data.

Prowadzący zwrócił uwagę, że slajd pochodzi z lat 2018-2019 i „czas go już zmienić”, bo zmiany w państwowych systemach zbierania danych zaszły bardzo daleko. Punkt wyjścia: dane gromadzone z różnych obszarów wymusiły zmiany w ordynacji podatkowej. Następnie pojawił się Jednolity Plik Kontrolny (JPK) oraz tablice sprawdzające faktury. JPK to format ustandaryzowanego pliku z danymi księgowymi, który przedsiębiorcy przesyłają do administracji skarbowej. Idea: ułatwić kontrolę i automatyczne wykrywanie nieprawidłowości.

Problem, który wskazał prowadzący: JPK był wysyłany raz na miesiąc. To oznacza brak możliwości weryfikacji w czasie rzeczywistym. Jeśli system widzi dane po miesiącu, to:
nie wykryje szybko wyłudzeń,
nie zareaguje natychmiast,
nie połączy łatwo bieżących przepływów.

To zachęciło Ministerstwo Finansów do stworzenia systemu bardziej „na żywo”. Prowadzący mówił o KSeF, który ma działać od 1 stycznia i ma wysyłać faktury w czasie rzeczywistym do systemu Ministerstwa Finansów.

Żeby zrozumieć, co to oznacza, trzeba wyjaśnić, czym jest faktura i co znaczy „w czasie rzeczywistym”. Faktura to dokument sprzedaży, który opisuje transakcję: kto sprzedał, komu sprzedał, co sprzedał, w jakiej ilości i za ile, z jakim podatkiem VAT. W tradycyjnym modelu faktury są wystawiane i przechowywane w systemach firm, a urząd skarbowy widzi je dopiero w ramach kontroli albo zestawień okresowych. Model KSeF (w ujęciu z wykładu) ma przesunąć ciężar na centralny system, do którego faktura trafia od razu. Czyli państwo ma dostęp do danych „tu i teraz”, a nie po miesiącu.

Prowadzący podkreślił, że Ministerstwo będzie miało możliwość wglądu, ale też zestawienia powiązań pomiędzy przepływem towarów w obrębie faktur. To oznacza, że można budować graf powiązań: firma A kupiła od B, B kupiła od C, itd. W kontekście VAT takie grafy są istotne, bo wyłudzenia często polegają na łańcuchach transakcji, w których część podmiotów znika albo nie odprowadza podatku. Jeśli dane są centralnie, da się szybciej wykrywać anomalia.

[WSTAW ZDJĘCIE: 04]

Na slajdzie 04 widać listę elementów związanych z JPK i źródłami danych: faktury, księgi rachunkowe, wyciągi bankowe, ewidencje przychodów i rozchodów. Sens slajdu, zgodny z wypowiedzią prowadzącego, jest taki, że systemy podatkowe coraz bardziej integrują różne „światy danych” z działalności gospodarczej.

Prowadzący dołożył własny slajd pokazujący „jutro” i jak to może się zmienić. Powiedział wprost: „jutro może nas zaskoczyć”. Następnie przeszedł do hipotetycznego scenariusza, który jest kluczowy dla zrozumienia, jak dane z systemów fiskalnych mogą zostać wykorzystane nie tylko do poboru podatków, ale też do profilowania zachowań.

Scenariusz: klient A i klient B kupują czekoladę. Jeden klient jest w jakiś sposób bardziej uprzywilejowany i może kupić taniej o 4 zł. Przykładowo:
klient A płaci 6 zł,
klient B płaci 10 zł.

Prowadzący zaznaczył, że nie przewidywał cen 6 lat temu, ale „powoli zaczyna korelacja tej ceny czekolady działać”. Ten fragment należy rozumieć jako komentarz do rosnącej personalizacji i dynamicznego ustalania cen, czyli sytuacji, w której cena nie jest dla wszystkich taka sama, tylko zależy od profilu klienta. W e-commerce takie praktyki są technicznie możliwe od dawna, a im więcej danych, tym łatwiej je wdrażać.

Następna część scenariusza dotyczy podatków PIT i danych o dochodach. Prowadzący mówił, że w styczniu, lutym, marcu i kwietniu klient zobaczył na swoim koncie rozliczenia PIT. Z punktu widzenia „danych” oznacza to, że system zna informacje o dochodach, które wynikają z pracy lub innej aktywności. Prowadzący użył sformułowania: „de facto musiał sprzedać swoje dane, więc transakcja nastąpiła albo wykonał pracę”. Jest tu myśl o tym, że w gospodarce cyfrowej dane osobowe i behawioralne mogą być traktowane jak towar, a nawet jak forma „zapłaty” lub „wkładu”.

Prowadzący zasugerował możliwość interpretacji, że jeśli klient dostaje zniżkę w zamian za to, że udostępnia swoje dane, to być może w przyszłości ktoś mógłby to potraktować jak formę wynagrodzenia albo transakcji, którą da się opodatkować lub uregulować. W jego słowach: „warto byłoby sprawdzić, czy klienci przypadkiem nie wykonują pracy poprzez sprzedaż produktu, jakim są ich dane”.

To jest przykład myślenia o możliwych konsekwencjach technicznych możliwości systemu fiskalnego. Prowadzący nie mówił, że tak będzie na pewno, tylko że to jest potencjalne „jutro”, które może nadejść, gdy system ma już bardzo szczegółowe dane, nawet na poziomie paragonów.

[WSTAW ZDJĘCIE: 05]

Slajd 05 wizualizuje scenariusz z czekoladą i nawiązaniem do rozliczenia PIT. W notatce warto zapamiętać sens dydaktyczny: gdy systemy zbierają dane bardzo granularnie (szczegółowo), pojawia się pokusa, żeby używać ich do nowych zastosowań, których wcześniej nie dało się wprowadzić, bo brakowało danych albo były opóźnione.

Prowadzący przeszedł do e-paragonu. Powiedział, że e-paragon był wprowadzany, ale były „duże targi” o e-paragon, bo dane kupowane przez klienta są bezcenne dla banków, marketów i firm sprzedażowych, a także dla Ministerstwa Finansów, bo hurtowo może to sprzedać dla dużych Big Techów amerykańskich. W tej części trzeba wyraźnie zaznaczyć, że prowadzący formułuje podejrzenie dotyczące wartości danych i interesów ekonomicznych wokół nich. Kluczowy przekaz jest jednak niezależny od tego, czy tak się stanie: dane o zakupach są jednym z najbardziej wartościowych typów danych, bo pokazują realne zachowania ekonomiczne.

Dlaczego dane o zakupach są tak cenne?
Bo są „twarde”. W przeciwieństwie do deklaracji („interesuję się sportem”) zakup pokazuje, że człowiek rzeczywiście wydał pieniądze w określonej kategorii. To daje:
profil konsumencki (co kupuje, w jakich ilościach, jak często),
profil ekonomiczny (ile wydaje, w jakich sklepach),
profil potrzeb i stylu życia (np. dieta, leki, hobby),
wskazówki do reklamy i ofert,
potencjalne wskaźniki ryzyka dla instytucji finansowych.

Prowadzący zauważył też aspekt świadomości: „klient pewnie, jak to klient, w 99% nie będzie świadomy”. To jest ważne w kontekście edukacyjnym: technologia może zmieniać relację między użytkownikiem a systemem, nawet jeśli użytkownik nie rozumie mechanizmów.

[WSTAW ZDJĘCIE: 06]

Slajd 06 pokazuje opis e-paragonu jako „nowoczesnej i bezpiecznej usługi e-administracji” oraz projekt Ministerstwa Finansów i Ministerstwa Rozwoju i Technologii. W kontekście wykładu slajd jest kontrastem: z jednej strony oficjalna narracja o wygodzie i bezpieczeństwie, z drugiej strony pytanie o wartość danych i możliwe wykorzystania.

Po tym wątku prowadzący zrobił krok wstecz i opowiedział o ewolucji technologii oraz internetu, podkreślając, że zaczęło się „niewinnie”. Wspomniał swoje pierwsze kroki w internecie, gdy dominował tekst. Przywołał Gopher, bardzo stary protokół i system dystrybucji treści, który umożliwiał pobieranie plików w sposób uporządkowany (menu i katalogi) zanim WWW stało się standardem. Wspomniał też, że wtedy nie było typowej usługi FTP w takim sensie, jak później kojarzono w powszechnym użyciu. Po kilku latach pojawiło się WWW i nastąpiło ożywienie: strony zaczęły powstawać masowo, a ich funkcjonalności „pączkowały”.

To prowadzi do obserwacji: funkcjonalności stron internetowych tak się rozwinęły, że zaczęły tworzyć własne byty, czyli całe platformy sprzedażowe, osobne firmy i ekosystemy. Co kiedyś było dodatkiem do strony, dziś jest oddzielną gałęzią gospodarki. To jest ważne tło dla kolejnego wątku: monetyzacji uwagi użytkownika i reklamy.

Prowadzący powiedział wprost: skoro jesteśmy przy sprzedaży, to każdy klient, każdy z nas wchodząc na stronę, jest towarem. Następnie podał konkret: w około 200 milisekund trwa aukcja naszego profilu w zakresie dopasowania go do reklamodawców.

To zdanie streszcza fundamentalny mechanizm współczesnej reklamy internetowej, znany jako Real-Time Bidding (RTB), czyli licytacja w czasie rzeczywistym. Warto to bardzo dokładnie rozwinąć, bo bez tego trudno zrozumieć, skąd biorą się cookies, trackery i „dziwne” elementy na stronach.

Model RTB działa tak (uproszczenie, ale zgodne z tym, co prowadzący opowiadał):

1. Użytkownik wchodzi na stronę wydawcy (np. portal informacyjny). Strona ma miejsce na reklamę.

2. W momencie ładowania strony system reklamowy wysyła zapytanie o reklamę. W tym zapytaniu są informacje o użytkowniku i kontekście. Prowadzący wymienił typowe elementy:
   identyfikator użytkownika,
   płeć (jeżeli jest przypisana),
   rok urodzenia,
   numer IP,
   lokalizacja,
   zainteresowania,
   czasem link referencyjny (skąd użytkownik przyszedł),
   czasem kategoria strony.

3. Po drugiej stronie jest broker danych, który gromadzi i profiluje użytkowników, oraz reklamodawcy, którzy chcą kupić możliwość pokazania reklamy konkretnemu profilowi.

4. W ciągu tych około 200 ms różne strony składają oferty, ile są w stanie zapłacić za wyświetlenie reklamy temu konkretnemu użytkownikowi w tym konkretnym momencie.

5. Wygrywa najwyższa oferta, a reklama jest wyświetlana.

Prowadzący podkreślił, że cena zależy od dopasowania. Jeśli dopasowanie jest duże, cena rośnie. Jeśli mniejsze, jest gradacja. W praktyce aukcja jest automatyczna i wykonywana przez systemy, nie przez ludzi. 200 ms wystarcza, bo komputery potrafią w tym czasie wykonać wiele operacji sieciowych i decyzyjnych.

[WSTAW ZDJĘCIE: 07]

Zanim przejdziemy do slajdów stricte reklamowych, slajd 07 pokazuje ogólnie „serwisy w sieci” i strukturę stron. To jest dobra ilustracja, że użytkownik porusza się między różnymi serwisami, a systemy reklamowe i trackingowe próbują zachować ciągłość identyfikacji użytkownika mimo tego, że zmienia on strony. Ta potrzeba ciągłości jest jednym z powodów, dla których powstały cookies i mechanizmy synchronizacji identyfikatorów.

[WSTAW ZDJĘCIE: 08]

Slajd 08 pokazuje ustalanie profilu poszukiwanego klienta (look-alike). Warto wyjaśnić, co to znaczy. Look-alike to technika marketingowa, w której firma ma już jakąś bazę klientów (np. CRM, Customer Relationship Management, czyli system zarządzania relacjami z klientami, gdzie są dane o klientach, zakupach, kontaktach). Firma mówi: „chcę znaleźć nowych klientów podobnych do tych, którzy już kupują”.

Proces, w dużym uproszczeniu, wygląda tak:
firma bierze cechy obecnych klientów (wiek, lokalizacja, zachowania zakupowe, kategorie zainteresowań),
tworzy profil statystyczny „typowego dobrego klienta”,
a potem system reklamowy szuka w internecie użytkowników, którzy mają podobny profil behawioralny i demograficzny,
następnie kieruje do nich reklamy.

Na slajdzie pojawiają się role:
Reklamodawca i Agencja Mediowa, które zlecają kampanię.
DSP (Demand-Side Platform) - platforma popytu, czyli narzędzie, które „kupuje” reklamy w imieniu reklamodawcy w systemach RTB.
Broker danych - podmiot zbierający dane z wielu źródeł, budujący profile.
CRM - baza obecnych klientów, punkt wyjścia do look-alike.

W kontekście wykładu to ważne, bo pokazuje, że reklama nie jest tylko „wyświetlaniem banerów”. To jest skomplikowany system handlu informacją o użytkownikach, gdzie dane są paliwem.

[WSTAW ZDJĘCIE: 09]

Slajd 09 jest podpisany „200 milisekund w sieci” i pokazuje przepływ żądań i odpowiedzi, typowy dla RTB. Warto zrozumieć, co oznacza 200 ms. To czas porównywalny do mrugnięcia oka. Użytkownik widzi stronę jako „ładuje się”, ale pod spodem w tej krótkiej chwili może wydarzyć się:
wysłanie zapytań do wielu serwerów reklamowych,
pobranie informacji o profilu użytkownika,
aukcja między wieloma reklamodawcami,
wybór zwycięzcy,
pobranie kreacji reklamowej,
uruchomienie trackerów i pomiarów.

To też tłumaczy, dlaczego strony potrafią być ciężkie i dlaczego optymalizacja wydajności jest trudna, bo strona to często nie jeden serwer, tylko wiele zewnętrznych zasobów.

[WSTAW ZDJĘCIE: 10]

Slajd 10 opisuje RTB i wyszczególnia dane, które mogą być w zapytaniu do giełdy reklam. Prowadzący mówił o bardzo małych kwotach, rzędu 5 tysięcznych dolara (0,005 USD) za pojedyncze wyświetlenie lub interakcję, ale podkreślił efekt skali: ilość kliknięć i odwiedzin powoduje, że dla serwisu robi się to kwota istotna.

To jest istotna intuicja ekonomiczna internetu: nawet jeśli pojedynczy użytkownik jest „tani”, miliardy użytkowników dziennie generują ogromne przychody. Dlatego firmy tak walczą o dane i o profilowanie.

Prowadzący wskazał, że tym procesom wspomagają ciasteczka (cookies). Cookies to małe porcje danych zapisywane przez przeglądarkę na urządzeniu użytkownika na potrzeby danej domeny (w uproszczeniu). Najczęściej są używane do:
utrzymania sesji logowania (żebyś nie musiał się logować na każdej stronie),
zapamiętania preferencji (język, koszyk, ustawienia),
śledzenia (identyfikator użytkownika dla reklamy i analityki).

Prowadzący dał praktyczną radę: czyścić cookies, nie mieć otwartych dodatkowych kart, ograniczać osadzanie cookies. Zastrzegł jednak, że nie zawsze to „uwalnia”, bo strony mogą się nie wyświetlać albo atakować okienkami, które wymuszają zgodę.

Tu warto dopowiedzieć, dlaczego strony czasem „walczą” z blokowaniem. Wiele serwisów ma model biznesowy oparty na reklamach, a reklamy opierają się na pomiarze. Jeśli nie mogą mierzyć, mają problem z rozliczeniami i optymalizacją. Stąd presja na akceptację cookies i trackerów.

W wykładzie pojawia się też wątek ciągłej synchronizacji danych po transakcji reklamowej. Prowadzący powiedział: po transakcji następuje synchronizacja danych między brokerem danych a cookies, update jest ciągły. To oznacza, że identyfikator użytkownika nie jest „jednorazowy”. Jest aktualizowany i mapowany między różnymi podmiotami.

[WSTAW ZDJĘCIE: 11]

Slajd 11 pokazuje szerzej ekosystem: SSP, giełda reklam, DSP, agencja mediowa, reklamodawca, broker danych, DMP. Warto wyjaśnić te skróty, bo często się je myli:

SSP (Supply-Side Platform) - platforma podaży. To narzędzie po stronie wydawcy (np. portalu), które sprzedaje powierzchnię reklamową. Optymalizuje przychód wydawcy.

DSP (Demand-Side Platform) - platforma popytu. To narzędzie po stronie reklamodawcy/agencji, które kupuje reklamy. Optymalizuje efektywność kampanii.

DMP (Data Management Platform) - platforma zarządzania danymi. Służy do gromadzenia, segmentacji i wykorzystywania danych o użytkownikach do celów reklamowych.

Broker danych - podmiot, który łączy dane z wielu źródeł (strony, aplikacje, partnerzy, czasem dane offline) i buduje profile użytkowników.

Giełda reklam (ad exchange) - miejsce, gdzie spotyka się popyt i podaż w modelu aukcyjnym.

Agencja mediowa - firma pośrednicząca w planowaniu i zakupie mediów.

Reklamodawca - firma, która chce coś sprzedać lub budować markę.

Wykładowca mówił o tym, że jesteśmy towarem, a aukcja profilu trwa 200 ms. Te slajdy dokładnie to ilustrują. Technicznie ważne jest też to, że w tym procesie wymieniane są identyfikatory, a identyfikatory są potem wykorzystywane do rozpoznawania użytkownika w kolejnych aukcjach.

[WSTAW ZDJĘCIE: 12]

Slajd 12 opisuje synchronizowanie ciasteczek (cookie syncing/matching). To jest mechanizm, który bywa trudny do zrozumienia, więc warto go wyłożyć krok po kroku.

Problem: różne firmy mają różne identyfikatory dla tego samego użytkownika. Np. strona A zna cię jako ID=123, a platforma reklamowa B zna cię jako ID=XYZ. Jeśli chcą współpracować, muszą „uzgodnić”, że 123 to jest ta sama osoba co XYZ.

Cookie syncing działa często przez przekierowania i zapytania w tle. Najprostszy wariant:
użytkownik ładuje stronę,
strona w tle wywołuje zasób z domeny partnera (np. pixel),
partner zapisuje lub odczytuje cookie i przesyła swój identyfikator w parametrach,
druga strona zapisuje mapowanie: „u mnie to 123, u partnera to XYZ”.

To mapowanie pozwala później łączyć dane: jeśli partner wie, że użytkownik jest zainteresowany sportem, a wydawca wie, że użytkownik czyta o finansach, to po zsynchronizowaniu ID można połączyć te informacje w jeden profil.

Prowadzący podkreślił, że update jest ciągły. To spójne z cookie syncing, bo takie mapowania są odświeżane i rozszerzane.

Prowadzący podał też, jakie dane mogą być przekazywane: identyfikator użytkownika, płeć, rok urodzenia, IP, lokalizacja. Zwrócił uwagę na problem „wysypania się” danych: jeśli użytkownik raz poda prawdziwe dane (np. w jednym serwisie), brokerzy mogą to powiązać z innymi bazami i komplet danych może zostać dosłany.

To prowadzi do pojęcia łączenia danych (data linkage). W praktyce łączenie danych może odbywać się po:
adresie e-mail (np. haszowanym),
numerze telefonu,
identyfikatorze reklamowym urządzenia,
cookie ID,
adresie IP i wzorcach zachowania,
fingerprintingu (zestawie cech przeglądarki i urządzenia).

Nawet jeśli użytkownik próbuje się ograniczać, to często wymaga to wiedzy technicznej i dyscypliny.

Prowadzący odniósł się do standardów: wspomniał RFC 2965 jako opis używania cookies w HTTP i rzucił pomysł, że to mógłby być temat pracy dyplomowej. Na slajdzie widać też współczesny dokument dotyczący cookies.

[WSTAW ZDJĘCIE: 13]

Slajd 13 pokazuje standaryzację cookies w HTTP (widać dokument RFC 6265, który zastąpił starsze podejścia). Sens dydaktyczny: cookies to nie jest „hack” ani przypadkowa funkcja przeglądarek. To formalnie opisany mechanizm protokołu HTTP, z konsekwencjami dla prywatności i bezpieczeństwa (np. third-party cookies, bezpieczeństwo, integralność, poufność).

Prowadzący dodał ważny wątek: cookies to nie tylko domena HTTP. Powiedział, że cookies są osadzane również w przypadku DNS.

Żeby to zrozumieć, trzeba wyjaśnić, czym jest DNS. DNS (Domain Name System) to system tłumaczący nazwy domen (np. example.com) na adresy IP (np. 93.184.216.34). Kiedy wpisujesz nazwę serwera, twoje urządzenie pyta serwer DNS o adres IP. To jest konieczne, bo internet działa na adresach IP, a ludzie używają nazw.

Prowadzący zauważył, że jeśli wpisujesz nazwę zamiast IP, to „na pewno odwiedzasz DNS” i DNS może osadzać cookies. W praktyce chodzi o mechanizm DNS Cookies, opisany w standardach IETF, który pierwotnie ma sens bezpieczeństwa (ochrona przed pewnymi typami ataków na DNS), ale z perspektywy użytkownika to kolejny kanał, którym można przenosić identyfikatory.

[WSTAW ZDJĘCIE: 14]

Slajd 14 pokazuje dokument dotyczący DNS Cookies. Prowadzący mówił, że takie cookies mogą być „egzotyczne”. Wykładowo sens jest taki: nawet warstwa infrastruktury, która kojarzy się z „technicznym tłumaczeniem nazw”, może przenosić identyfikatory.

[WSTAW ZDJĘCIE: 15]

Slajd 15 pokazuje Wiresharka, czyli narzędzie do analizy ruchu sieciowego. Prowadzący opisywał, że w Wiresharku widać fragment, gdzie DNS przesyła cookie, oraz długi ciąg binarny, który jest przekazywany. W praktyce Wireshark pozwala zobaczyć „gołym okiem”, co tak naprawdę wysyła komputer, a nie tylko to, co użytkownik widzi w przeglądarce.

Warto dopowiedzieć, czemu Wireshark jest istotny w kontekście bezpieczeństwa i prywatności. Jeśli chcesz zweryfikować, czy aplikacja/strona:
łączy się z zewnętrznymi domenami,
wysyła identyfikatory,
przesyła dane w tle,
używa dziwnych protokołów,
to analiza ruchu sieciowego jest jednym z najpewniejszych sposobów. Prowadzący użył go, żeby pokazać, że cookies i identyfikatory mogą „żyć” nie tylko w poziomie aplikacji.

Następnie przeszedł do trackingu bardziej agresywnego, czyli osadzania niezależnych obiektów na stronach. Powiedział, że firmy mają taką „chęć na dane”, że nie bazują tylko na trackerach, ale potrafią osadzać niezależne obiekty. Przykład: jeden piksel osadzony w treści strony.

To klasyczny mechanizm śledzący, znany jako tracking pixel, web beacon lub 1x1 pixel GIF. Z perspektywy przeglądarki to po prostu obrazek, który trzeba pobrać. Z perspektywy firmy zbierającej dane to sygnał: „użytkownik otworzył stronę, z konkretnego IP, o konkretnej godzinie, z konkretną przeglądarką, być może z konkretną referencją”.

Prowadzący podał konkrety techniczne: jest to GIF 1x1, standard 89a, zawiera 44 bajty. Podkreślił, że jest niewidoczny, bo to jeden piksel.

Tutaj pojawia się ważna intuicja o pojemności informacji: 44 bajty to 44*8 = 352 bity. W sensie czysto informacyjnym 352 bity pozwalają zakodować astronomicznie wiele unikalnych wartości (2^352). Prowadzący mówił o „44 razy 8 możliwościach numerów przydzielania”, co należy rozumieć jako to, że nawet mały plik może nieść identyfikator, który jednoznacznie oznacza użytkownika albo zdarzenie.

Prowadzący podał też źródło przykładu: piksel był z serwisu Niebezpiecznik. Powiedział, że sprawdzał, czy serwis jest „czysty” i znalazł GIF, czyli telemetrię. Wskazał, że w takim przypadku odnotowywany jest adres IP użytkownika i przypisana wartość serwisu, z którego pochodzi zdarzenie.

[WSTAW ZDJĘCIE: 16]

Slajd 16 pokazuje praktyczny widok z narzędzi deweloperskich przeglądarki, gdzie widać domeny pobierane przy ładowaniu strony, oraz informacje o pliku GIF (44 bajty, 1x1). Widać też, że na stronie występują połączenia do dużych domen (np. facebook, google) oraz innych usług. To dokładnie ilustruje tezę prowadzącego: nawet strony, które uchodzą za „bezpieczne” lub edukacyjne, mogą mieć elementy telemetrii.

Prowadzący rozwinął tę myśl: gdyby użyć dwóch pikseli, zwiększa się zakres informacji. Drugi piksel mógłby być wykorzystany do mierzenia, które części strony użytkownik odwiedza i jak często. To w praktyce jest odpowiednik analityki zachowania: heatmapy, scroll tracking, click tracking. Prowadzący łączy to z zainteresowaniem treścią lub produktem.

Następnie przeszedł do wątku wywiadu gospodarczego i rekonstrukcji działań firm na podstawie danych. To ważny fragment, bo pokazuje, że tracking nie dotyczy tylko „prywatnego użytkownika”.

Prowadzący mówił: pracownicy firm są osobami prywatnymi i gdy dostają problem do rozwiązania, szukają rozwiązań w różnych miejscach w internecie. Jeśli w tych miejscach są trackery i telemetria, to powstają dane o tym, czym interesują się pracownicy. A jeśli zestawi się dane z wielu pracowników, można odtworzyć, nad jakimi projektami pracuje firma.

To jest sedno tezy: „to, czym się zajmują firmy, jest możliwe do odtworzenia”, bo na poziomie pojedynczego pracownika lub grupy można zestawić nawet zaawansowane projekty. Prowadzący porównał to do tradycyjnego szpiegostwa: kiedyś trzeba było wysłać człowieka, który kręcił się w firmie i wyciągał informacje. Teraz jest taniej: kupujesz hurtowe dane i przetwarzasz.

W tym miejscu warto dopowiedzieć, jak takie odtwarzanie projektów może wyglądać technicznie. Jeśli ktoś ma dostęp do danych typu:
jakie strony odwiedzają pracownicy (np. dokumentacja, fora, github),
jakie wyszukania wykonują,
jakie reklamy im się wyświetlają (co wskazuje na segmenty profilu),
z jakich IP i lokalizacji,
w jakich godzinach,
to można próbować wnioskować:
jaką technologię wdrażają,
jakie problemy rozwiązują,
czy pracują nad konkretną branżą (np. fintech, medtech),
czy mają kryzys (np. nagły wzrost wejść na strony o błędach i awariach),
czy przygotowują ofertę (np. poszukiwania o compliance i normach).

Prowadzący nawet zasugerował pomysł na biznes po studiach: wykorzystać Big Data do wywiadu gospodarczego. W notatce warto to zapisać jako przykład etycznego ryzyka technologii: te same narzędzia analityczne mogą służyć do optymalizacji usług, ale też do działań naruszających tajemnicę przedsiębiorstwa.

Po tym prowadzący chciał skupić się na „rozdźwięku logicznym”: serwisy publiczne, finansowane z pieniędzy publicznych, wykonują telemetrię na obywatelach. Wspomniał raport z 2019 roku, w którym prześledzono różne kraje w Europie i sprawdzono, jakie trackery są podpięte pod serwisy publiczne.

Prowadzący powiedział, że z Polski „nikogo nie było przy tworzeniu raportu”, więc znaleźli tylko dwa serwisy, co nie jest prawdą, bo jest więcej. To jest jego komentarz o niedoszacowaniu w raporcie i o tym, że Polska nie odbiega od innych krajów.

Kluczowy przekaz: trackery na serwisach publicznych powodują profilowanie użytkowników odwiedzających te serwisy, a więc obywatele finansują mechanizmy, które ich śledzą. Prowadzący stawia tu pytanie o sens i interes: skoro trackery zarabiają na danych, to czemu nie finansują budżetu państwa, skoro państwo im te dane „dostarcza” przez własne serwisy.

W tym miejscu pojawia się metafora „złoża złota XXI wieku”: dane o użytkownikach są jak surowiec, który Big Techy chcą wydobyć jak najtaniej. To jest istotne tło dla sporów regulacyjnych (Unia Europejska kontra Big Techy), choć prowadzący nie wchodził w szczegóły prawne, tylko wskazał kierunek.

[WSTAW ZDJĘCIE: 17]

Slajd 17 pokazuje listę firm i domen śledzących użytkowników na serwisach rządowych i zdrowotnych (w opisie jest, że to „all verifiable companies that track users across both government and health service websites”). To wizualnie wzmacnia tezę prowadzącego: tracking na serwisach publicznych nie jest abstrakcją, tylko ma konkretnych dostawców.

[WSTAW ZDJĘCIE: 18]

Slajd 18 pokazuje kategorie treści, które były na tych serwisach: HIV, ciąża, problemy psychiczne, alkoholizm, rak. Prowadzący podkreślił, że to są delikatne rzeczy, o których użytkownicy nie chcieliby rozmawiać, a które stają się częścią profilu, bo następuje profilowanie. Ten fragment jest bardzo ważny, bo łączy technologię trackingu z realnym ryzykiem naruszenia prywatności w obszarach wrażliwych.

Warto dopowiedzieć, co oznacza „wrażliwe” w kontekście danych. W języku potocznym to informacje, które mogą prowadzić do:
stygmatyzacji (np. choroby, zdrowie psychiczne),
dyskryminacji (np. w ubezpieczeniach),
nacisku lub manipulacji (np. podatność emocjonalna),
szantażu (w skrajnych przypadkach).

Prowadzący powiedział też, że „ziemia się skurczyła” i dostęp jest prosty. To obrazowe stwierdzenie: dzięki internetowi, globalnym platformom i automatyzacji, informacja o człowieku może być zbierana i przetwarzana na dużą skalę bez fizycznej obecności.

Po tej części prowadzący przeszedł do inżynierii społecznej i socjotechniki. Zaczął od kontekstu: gromadzenie informacji umożliwia manipulację. Socjotechnika to zbiór metod wpływania na ludzi, często przez wykorzystanie emocji, heurystyk i automatycznych reakcji.

Prowadzący zauważył, że socjotechnika jako zjawisko była zawsze, tylko zmieniły się kanały. Kiedyś były listy papierowe, potem e-maile, potem telefon, a „za chwilę” może być wideo w czasie rzeczywistym (deepfake), gdzie obraz i głos zostaną zmienione tak, by ofiara myślała, że rozmawia z bliską osobą.

Prowadzący odniósł się do przykładów reklam i materiałów z wizerunkiem znanych osób, które pokazują, że manipulacja wideo staje się coraz łatwiejsza.

Kluczowa zasada, którą wskazał: ataki socjotechniczne starają się, żebyśmy nie zwracali uwagi na szczegóły. Dlatego jest nacisk na czas, presję i wytrącenie z równowagi. W wersji papierowej „czas” był np. 7 dni. W wersji telefonicznej czas jest jeszcze bardziej agresywny: rozmówca naciska, żeby nie dać ci zebrać myśli.

[WSTAW ZDJĘCIE: 19]

Slajd 19 pokazuje pismo typu „wezwanie do zapłaty” od firmy podszywającej się pod kancelarię, z kwotą 750 PLN i terminem 7 dni. Prowadzący zwrócił uwagę na nazwę „Kancelaria Prawa Własności Intelektualnej” i powiedział, że to jest „dźwiękonaśladowcza struktura”, która ma uwiarygodnić działanie. Chodzi o to, że nazwa brzmi poważnie, ale formalnie może to być zwykła spółka z o.o., taka sama jak każda inna firma. Sama nazwa nie gwarantuje autorytetu.

Prowadzący sprawdził dalej i mówił o sprawie związanej z BitTorrent. Wyjaśnił ważną rzecz: BitTorrent jest siecią P2P (peer-to-peer), która działa dwukierunkowo. To znaczy, że gdy pobierasz plik, jednocześnie możesz go udostępniać innym. I to „udostępnianie” może być traktowane jako naruszenie praw autorskich i może podlegać karze.

Prowadzący powiedział, że jednokierunkowe ściąganie „nic nam nie grozi” (w sensie jego narracji), ale problemem jest fakt, że w BitTorrent często następuje upload, a ten element bywa podstawą do działań prawnych.

[WSTAW ZDJĘCIE: 20]

Slajd 20 to fragment pisma z odniesieniami do artykułów i sygnatury. Prowadzący powiedział, że sprawdził sygnaturę akt w Olsztynie i że Komenda Miejska Policji rzeczywiście prowadziła dochodzenie. Następnie padło pytanie: po co firma zgłosiła sprawę na policję? Prowadzący zaproponował mechanizm: prawo działa wolno, ale policja musiała podjąć działania, a w toku dokumentacji dane osób zainteresowanych są dosyłane. W efekcie firma mogła wykorzystać policję jako narzędzie do zbierania danych osób, do których potem wysyła pisma.

Tu jest ważny wątek: podatności nie są tylko domeną technologii. Prowadzący powiedział, że podatność może ujawnić się:
w technologii,
w procedurze (prawo jako procedura),
w użytkowniku.

To jest jeden z centralnych wniosków wykładu: bezpieczeństwo trzeba traktować szeroko. Jeśli ktoś buduje politykę bezpieczeństwa „wycinkowo”, atakujący szuka podatności na granicy między obszarami. Granice są słabe, bo tam często brakuje jasnej odpowiedzialności.

Prowadzący zakończył fragment o socjotechnice stwierdzeniem, że nie jesteśmy na nią odporni. On nie jest odporny, studenci nie są odporni. Możemy tylko podnieść poprzeczkę, czyli zwiększyć świadomość i procedury, żeby trudniej było nas oszukać.

W transkrypcji pojawia się wstawka wideo, w której dziennikarz pyta ludzi na ulicy o PESEL i inne dane. Najpierw ludzie odmawiają, ale potem zmienia się pytanie: „czy jest pani w stanie tak na szybko podać swój PESEL z pamięci?” i część osób zaczyna podawać. Prowadzący tłumaczy to mechanizmem pośpiechu i efektu rywalizacji. To klasyczna technika: zmienić ramę sytuacji z „czy podasz mi PESEL” na „sprawdźmy, czy potrafisz”, co uruchamia inne odruchy.

Prowadzący powiedział, że jest kilka reguł, które stosowane naprzemiennie lub w sekwencji powodują, że percepcja przestaje funkcjonować. Potem człowiek się zastanawia, co zrobił.

Następnie prowadzący zebrał reguły socjotechniczne w postaci listy. Powiedział też, że socjotechnika może być celowa, ale może też być podświadoma, bo ludzie czasem używają takich mechanizmów nieintencjonalnie.

[WSTAW ZDJĘCIE: 21]

Slajd 21 zawiera listę reguł i odpowiada treści z transkrypcji. Poniżej rozwijam każdą regułę, z wyjaśnieniem, jak działa i jak się łączy z profilowaniem i technologią.

1. Reguła wzajemności. Jeśli ktoś daje nam dobro (pomoc, wsparcie, prezent), czujemy przymus odwdzięczenia. Prowadzący podał przykład promocji w marketach: ktoś częstuje, a wtedy rośnie skłonność do zakupu. W realnym ataku cybernetycznym „prezentem” może być:
   darmowy dostęp do czegoś,
   „pomoc” techniczna,
   fałszywa informacja, że ktoś załatwił coś za nas,
   kupon, zniżka, bonus.

Warto zauważyć związek z danymi: w internecie „prezentem” bywa darmowa usługa, za którą płacimy danymi i uwagą. To też jest wzajemność, tylko ukryta: serwis daje treść, a użytkownik daje dane i czas.

2. Reguła konsekwencji. Jeśli już w coś weszliśmy i się zaangażowaliśmy, dążymy do domknięcia. Prowadzący nazwał impuls aktywujący bardzo niebezpiecznym, bo jest powiązany z głębokim profilowaniem. To ważne: jeśli system wie, jakie są cele i nawyki użytkownika, może dobrać komunikat tak, by uruchomić sekwencję zaangażowania. Przykład prosty: jeśli ktoś zacznie proces „weryfikacji konta”, to będzie chciał go dokończyć, nawet gdy pojawią się czerwone flagi.

3. Reguła dowodu społecznego. Łatwiej nas przekonać, jeśli widzimy, że inni też tak robią. Prowadzący podał ewolucyjne wytłumaczenie: na sawannie opłacało się uciec z grupą. To mechanizm szybkiej decyzji. W internecie dowód społeczny to:
   liczba lajków,
   opinie,
   rankingi,
   sondaże,
   komentarze typu „wszyscy już korzystają”.

4. Reguła sympatii. Jeśli kogoś lubimy, łatwiej ulegamy. Stąd aktorzy i influencerzy w reklamach. W atakach socjotechnicznych często wykorzystuje się:
   udawanie znajomego,
   miły ton,
   budowanie relacji,
   podszycie pod osobę „podobną do nas”.

5. Reguła autorytetu. Trudno przeciwstawić się komuś, kto wygląda na ważnego albo kompetentnego. Prowadzący mówił o „gadających głowach” w mediach i o tym, że regułę autorytetu można przełamać przez zadawanie pytań. W praktyce atak wykorzystuje autorytet przez:
   podszycie pod bank, urząd, policję,
   użycie formalnego języka,
   logo, pieczątki,
   straszenie konsekwencjami.

6. Reguła niedostępności. Jeśli coś jest dostępne tylko przez chwilę lub trudno dostępne, wydaje się cenniejsze. To mechanizm „ostatnia szansa”, „tylko dziś”, „zostało 5 sztuk”. W cyberoszustwach to bywa „konto zostanie zablokowane za 30 minut”.

7. Reguła wartości. Prowadzący wspomniał o „maksymalizacji własnego zysku” i o tym, że o rzeczy wartościowe walczymy częściej. W połączeniu z niedostępnością to szczególnie mocne.

Po regułach prowadzący przeszedł do komunikacji interpersonalnej, podkreślając, że w trakcie semestru komunikował się werbalnie, ale masa informacji jest w komunikacji niewerbalnej.

[WSTAW ZDJĘCIE: 22]

Slajd 22 tłumaczy pojęcie komunikacji i rozróżnia komunikację werbalną (słowa) i niewerbalną (gesty, mimika, kontakt wzrokowy, ruchy). Prowadzący wskazał, że osoby dokonujące ataków socjotechnicznych mogą być przeszkolone w czytaniu sygnałów niewerbalnych, ale co ważniejsze: tę komunikację nauczyły się interpretować algorytmy.

To jest punkt styku psychologii i technologii. Jeśli system ma dostęp do sygnałów takich jak:
głos (intonacja, tempo),
gesty,
mimika twarzy,
postawa,
wygląd otoczenia,
reakcje na treść na ekranie,
to może próbować wyciągać wnioski o stanie emocjonalnym.

Prowadzący zwrócił uwagę na kamerki skierowane na użytkownika i na możliwość interpretacji reakcji na treści. W tym kontekście powiedział, żeby się nie dziwić treściom, które „wyśrubują stan emocjonalny”. Zasugerował, że algorytmy są ćwiczone w kierunku utrzymania uwagi i wywoływania reakcji. Wspomniał też o funkcjach platform, które identyfikują osoby na granicy załamania i kierują je do pomocy psychicznej.

[WSTAW ZDJĘCIE: 23]

Slajd 23 pokazuje różne przykłady „komunikacji niewerbalnej” w kontekście technologii: smartfon, strony zakupowe, kod, rozpoznawanie twarzy i emocji (np. angry/happy/sad). To pasuje do wypowiedzi prowadzącego: systemy uczą się interpretować mimikę i inne sygnały.

Prowadzący podał anegdoty o asystentach AI w telefonach. Opowiedział, że kolega testował AI w trakcie jazdy samochodem, a gdy zaczął ją wyzywać, AI po pewnym czasie połączyło go z poradą w USA dla osób zachowujących się agresywnie. Padły też komentarze o innych modelach (Gemini, Copilot) i o tym, że modele potrafią reagować emocjonalnie lub eskalować negatywny ton. Sens dydaktyczny tego fragmentu jest taki: algorytmy analizują nie tylko treść, ale też ton, emocje, zachowania. Mogą wyciągać wnioski o stanie użytkownika.

Prowadzący przeniósł to na bezpieczeństwo organizacji: pracownicy są profilowani bardzo dokładnie i w przyszłości atak może być nie na system, tylko na osobę. Nie chodzi tylko o klasyczne „podaj hasło”, ale o doprowadzenie pracownika do określonego stanu emocjonalnego, który zwiększa podatność na manipulację.

W tej części pojawiła się teza o dwóch obszarach czynnika ludzkiego: działania celowe i niecelowe. Działania celowe to np. zdrada, sabotaż, świadome omijanie zasad. Działania niecelowe to błędy, roztargnienie, brak wiedzy, presja czasu.

Prowadzący powiedział, że jeśli da się usunąć czynnik ludzki z procesu bezpieczeństwa, to należy to zrobić. To jest idea automatyzacji i „secure by design”: zamiast liczyć, że człowiek zawsze kliknie dobrze, projektuje się system tak, by człowiek nie mógł łatwo popełnić krytycznego błędu albo by błąd nie miał dużych skutków.

W tym kontekście padł przykład HR i doboru pracowników. Prowadzący krytykował podejście „ma 10 certyfikatów, więc się nadaje”. Wskazał, że ktoś może mieć dużo certyfikatów, ale nie nadawać się do roli administratora pod względem bezpieczeństwa, bo ma podatności psychologiczne (np. zazdrość). Prowadzący podał też osobistą refleksję o własnej podatności i o tym, że „wyleczył się” 25 lat temu, np. przez zmianę podejścia do aktualizacji systemów (nie bycie testerem, wybór alternatyw jak Linux). Sens: emocje i cechy charakteru mogą stać się wektorem ataku, jeśli atakujący je rozpozna i wykorzysta.

Tu pojawia się słynny slajd o Pokemonach, który prowadzący nazwał ulubionym. W transkrypcji mówił o tym jako o przykładzie taniej rekrutacji agenta: dajesz grę, dajesz punkty za fotografowanie w danej lokalizacji, a użytkownik sam robi rekonesans. Prowadzący nazwał to „genialną grą wyprodukowaną przez służby” i opisał mechanizm: osoba zmotywowana grą wejdzie w miejsca, których nie ma w Street View, i zrobi zdjęcia infrastruktury.

W notatce warto zachować sens przykładu bez wchodzenia w to, kto konkretnie „wyprodukował”: gry geolokalizacyjne potrafią motywować ludzi do zbierania danych terenowych za bardzo niską cenę (wirtualne punkty). Dla bezpieczeństwa firm to ryzyko, bo pracownik albo gość może „przy okazji” utrwalić coś, co nie powinno wyjść na zewnątrz.

Wykładowca wrócił do konkretów „czynnika ludzkiego” na przykładzie wpadek. Opisał przypadek z Idea Banku, gdzie pracownik wysłał e-mail do klientów, ujawniając wszystkim wszystkich adresy e-mail, bo użył niewłaściwego pola. Prowadzący zrobił analizę możliwych przyczyn:
nowy pracownik bez szkolenia,
pracownik po szkoleniu, ale nieuważny,
pracownik doświadczony, ale przyzwyczajony do innego kontekstu, gdzie takie pole było normalne.

Następnie padło pytanie: czyja to wina? W dyskusji pojawiło się: poczty, czynnik ludzki, informatycy. Prowadzący podsumował, że informatycy powinni na serwerze pocztowym zablokować możliwość używania pola, które ujawnia adresy, albo automatycznie przerzucać wysyłkę do trybu bezpiecznego (np. wysyłka pojedyncza). To ważny wniosek: system powinien wymuszać bezpieczne zachowanie, nie tylko liczyć na człowieka.

Prowadzący następnie połączył to z phishingiem. Powiedział, że „skleił dwa przypadki”: wyciek adresów e-mail plus późniejsze podszycie się pod bank. Przywołał przykład BZ WBK (2016), gdzie przestępcy rozsyłali link ukryty pod banerem do fałszywej strony banku. Prowadzący wskazał praktykę odbierania poczty w trybie tekstowym (TXT), żeby piksele śledzące się nie ładowały i żeby było widać, co jest pod banerem.

[WSTAW ZDJĘCIE: 26]

Slajd 26 pokazuje przykład e-maila phishingowego dotyczącego BZWBK, z linkiem prowadzącym do fałszywej domeny (widać, że link jest inny niż deklarowana strona). To ilustracja zasady: w phishingu liczy się na to, że użytkownik nie sprawdzi szczegółów, tylko kliknie pod presją.

Prowadzący opisał też, że fałszywa strona była dobrze skopiowana, bo strona banku jest jawna i da się ją kopiować. Podał, że atak był wieloetapowy: pierwszy krok login, drugi hasło, trzeci dane karty. Wtedy (2016) nie było powszechnego wymuszania dwuskładnikowej autoryzacji dla płatności w internecie, więc CVV mógł wystarczyć.

Prowadzący zapytał studentów, czy mieli wtedy karty i czy mieli zaklejony CVV. Wskazał ryzyko podglądu kodu CVV np. kamerą przy czytnikach. Dodał, że dziś „nie ma problemu” w tym sensie, że jest potwierdzenie (ale to uogólnienie wykładowe: wiele systemów wzmocniło autoryzację, ale ryzyko nadal istnieje w innych formach).

Prowadzący przeszedł do innego przykładu: Santander jako bank oferujący szkolenia, gdzie przy rejestracji trzeba podać bardzo dużo danych, prawie jak przy zakładaniu konta. Porównał to do rejestracji na HackNation, gdzie formalności były rozbudowane. Podał też ciekawostkę z HackNation: pod blaszakiem typu market było odpalonych 170 Access Pointów, ma zrzuty i pliki z rejestracją aktywnych AP. Wspomniał też o polskim modelu językowym dostępnym do wykorzystania na wydarzeniu. Ten fragment pokazuje dwa rzeczy:
duże wydarzenia technologiczne generują skomplikowane środowisko radiowe i sieciowe,
formalności i zbieranie danych w rejestracjach są realnym problemem użyteczności i prywatności.

Prowadzący wrócił do BZ WBK i powiedział, że bank miał już dwuskładnikową autoryzację, więc atak z loginem i hasłem wydawał się nielogiczny. Wyjaśnienie pojawiło się wcześniej: w marcu 2016 klienci informowali, że zmieniło się ustawienie konta dotyczące płatności Przelewem24 bez potwierdzenia SMS lub tokenem. Opcja była ustawiona na „nie”, choć klienci byli przekonani, że mieli „tak”.

Prowadzący opisał odpowiedź banku: zmiana autoryzacji była we wrześniu 2015 i od tej pory nie jest wymagane potwierdzenie SMS lub tokenem dla transakcji do 10 000 zł. Następnie podał interpretację techniczną: zmieniło się oprogramowanie, rekord ustawień miał pola i ktoś źle policzył, zabrakło pola dla wartości, więc „mądry informatyk” ustawił wszystkim na „nie”, zamiast na maksimum bezpieczeństwa „tak”. Prowadzący podkreślił, że to przykład braku wyobraźni i staranności, które są kluczowe w bezpieczeństwie.

[WSTAW ZDJĘCIE: 27]

Slajd 27 pokazuje fragment oświadczenia dotyczącego autoryzacji i limitu 10 000 zł. To ilustracja tego, że decyzje projektowe i błędy implementacji mogą stworzyć podatność.

Następnie prowadzący podał przykład z mBanku: w nowej wersji serwisu bankowego w części zalogowanej był tracker zewnętrzny. Powiedział, że to niedopuszczalne: nic spoza serwera bankowego nie powinno trafić do części zalogowanej.

[WSTAW ZDJĘCIE: 28]

Slajd 28 pokazuje interfejs mBanku i żądanie HTTP do domeny związanej z analityką (widać host typu hit.gemius.pl). To dokładnie ilustruje problem: w części zalogowanej jest wywołanie do zewnętrznej domeny, co tworzy ryzyko wycieku informacji o aktywności użytkownika.

Prowadzący tłumaczył, jaki może być efekt. Powiedział, że może nie być „bardzo znaczący”, ale podał przykład geolokalizacji i różnicowania cen, gdzie serwisy inaczej traktowały osoby spoza kraju. Następnie powiedział, że tracker może być wykorzystany do określenia, do jakiej grupy klient należy, np. w zależności od zawartości portfela, i że dwie osoby mogą mieć różne ceny.

Tu warto dopowiedzieć mechanizm techniczny ryzyka: jeśli ten sam dostawca trackingu obsługuje wiele stron, a użytkownik ma u niego cookie, to ten dostawca może widzieć, że ten sam użytkownik odwiedził:
serwis banku (w części zalogowanej),
sklep internetowy,
inne serwisy.

Jeśli da się to powiązać, powstaje możliwość wnioskowania o cechach wrażliwych, np. o zasobności, zainteresowaniach, stanie konta. Prowadzący wprost zasugerował możliwość, że sklep mógłby uzyskać informację o saldzie, jeśli mechanizm łączenia danych byłby źle zaprojektowany.

[WSTAW ZDJĘCIE: 29]

Slajd 29 pokazuje odpowiedź mBanku, który twierdził, że dane były anonimowe i służyły do pomiaru ruchu, a skrypt był w domenie banku i testowany. Slajd zawiera też komentarz o ryzyku cookie matching: inna domena korzystająca z usług tego samego dostawcy mogłaby potencjalnie powiązać informacje z banku z profilem ze sklepu. To jest bardzo ważna lekcja: nawet jeśli intencją jest „tylko analityka”, architektura ekosystemu reklamowego i trackingowego tworzy ryzyko korelacji danych.

Prowadzący został zapytany o skuteczność blokowania trackerów przez VPN i przeglądarki. Odpowiedział, że blokowanie może uniemożliwić wczytanie strony. Podał przykład serwisów streamingowych, które wymuszają wyłączenie adblocków i podobnych mechanizmów. Wspomniał też, że przy VPN wiele serwisów nie loguje, Netflix potrafi wykrywać, że użytkownik nie jest w sieci domowej, bo zakończenia VPN są znane. Podał też przykład, że serwisy rządowe mogą nie działać przez VPN, jeśli dobrze działa i nie przecieka, bo serwis wymaga identyfikacji.

Prowadzący wspomniał też o wycieku DNS w Windows: nawet jeśli VPN nie przecieka „normalnie”, może przeciekać przez DNS, bo system operacyjny potrafi wysyłać zapytania DNS poza tunel. To jest ważne pojęcie: DNS leak. Jeśli DNS leak występuje, to mimo VPN ktoś może zobaczyć, jakie domeny odwiedzasz, bo zapytania DNS idą do twojego zwykłego serwera DNS.

Pojawił się też wątek o pakietach VPN w antywirusach i o tym, że produkt został kupiony przez Nortona. Prowadzący wyraził sceptycyzm wobec produktów dla osób indywidualnych, sugerując, że mogą być nastawione na zbieranie informacji do „strojenia” systemów.

Następnie podał przykład KNF (Komisja Nadzoru Finansowego) i ataku wynikającego z braku szyfrowania strony (historycznie). Powiedział, że KNF miał atak, a niektóre pliki oferowane bankowcom mogły być pobierane przez pracowników banku. Okazało się, że była podatność: sesja dawała możliwość przekierowania połączenia przez serwisy w Chinach, gdzie plik był infekowany i docierał do pracownika. Sens dydaktyczny: nawet zaufany serwis instytucji publicznej może stać się wektorem infekcji, jeśli po drodze jest możliwość wstrzyknięcia złośliwego kodu.

[WSTAW ZDJĘCIE: 30]

Slajd 30 pokazuje techniczne szczegóły zainfekowanego kodu i adresy, z którymi komunikowało się złośliwe oprogramowanie. Niezależnie od szczegółów, wniosek jest taki: podatność w łańcuchu dostarczania treści (supply chain) lub w zabezpieczeniu połączenia może sprawić, że użytkownik pobiera „zaufany” plik, a dostaje zainfekowany.

Prowadzący wrócił do szerszej tezy: firmy nie są w stanie zapewnić wszystkich procesów od początku do końca. Nie są w stanie zapewnić:
archiwizacji,
przetwarzania,
linii komunikacyjnych,
dostępu,
bezpiecznych komponentów.

Nawet przeglądarka nie jest „nasza”, tylko rynkowa, a jej kod jest jawny i potencjalnie podatny. To znaczy, że bezpieczeństwo jest zawsze zarządzaniem ryzykiem, a nie eliminacją ryzyka do zera.

Prowadzący podał przykład personelu sprzątającego jako potencjalnego wektora: haker może zatrudnić się poniżej kwalifikacji, zrobić rekonesans, zobaczyć konfiguracje, a potem zdecydować, czy atak jest opłacalny. To pokazuje, że bezpieczeństwo fizyczne i organizacyjne jest równie ważne jak cyfrowe.

[WSTAW ZDJĘCIE: 31]

Slajd 31 pokazuje „słabe punkty systemu obiegu informacji” w klasycznym ujęciu: procesor, linie komunikacyjne, centrum przełączające, terminale, emisje ujawniające, podsłuch, dostęp, role operatora, konserwatora, programisty systemowego i użytkownika. To ilustracja, że podatność może pojawić się w wielu miejscach: w urządzeniu, w łączu, w konfiguracji, w człowieku.

Prowadzący przeszedł do norm i zarządzania ryzykiem. Wspomniał normę PN-ISO/IEC 27001 i diagram zależności w obrębie ryzyka i informacji. Na slajdzie źródło jest wskazane jako PN-I-13335-1, ale sens pozostaje ten sam: model ryzyka w bezpieczeństwie informacji.

[WSTAW ZDJĘCIE: 32]

Slajd 32 pokazuje zależności: zagrożenie wykorzystuje podatność, podatność zagraża informacji, informacja ma wartość, wartość zwiększa ryzyko, działania redukują ryzyko, ryzyko określa wymagania zabezpieczeń. To jest bardzo ważny fragment wykładu, bo porządkuje myślenie o bezpieczeństwie.

Warto rozwinąć definicje tych pojęć:

Informacja (aktywo) to wszystko, co ma wartość dla organizacji: dane klientów, dane finansowe, know-how, konfiguracje, plany, dokumenty.

Wartość to nie tylko wartość „dla firmy”, ale też wartość rynkowa. Prowadzący powiedział, że zespół bezpieczeństwa ma się skupić na aktywie i pamiętać, że wartość na rynku może być większa niż wartość wewnętrzna. To ważne, bo atakujący może chcieć ukraść dane nie dlatego, że są ważne dla ciebie, tylko dlatego, że są drogie na czarnym rynku lub przydatne konkurencji.

Podatność to słaby punkt, błąd, luka, niepoprawna konfiguracja, brak procedury, brak kontroli.

Zagrożenie to coś, co może wykorzystać podatność. Może to być człowiek (atakujący), złośliwe oprogramowanie, awaria, błąd procesu.

Ryzyko to połączenie prawdopodobieństwa i skutku. Jeśli podatność jest łatwa do wykorzystania i informacja jest cenna, ryzyko rośnie.

Działania (kontrole) to środki, które zmniejszają ryzyko: techniczne (szyfrowanie, MFA), organizacyjne (procedury, szkolenia), fizyczne (kontrola dostępu).

Wymagania zabezpieczeń wynikają z ryzyka: im większe ryzyko, tym mocniejsze zabezpieczenia trzeba wdrożyć.

Prowadzący podał też przykład incydentu z Santanderem i zasugerował hipotezę o szerszym tle giełdowym (potencjalny wpływ na akcje w kontekście przejęcia). Zaznaczył, że klienci stracili około 2 mln zł, co nie jest wielkie, a bank zrekompensował, a informacje o incydencie zniknęły z przestrzeni publicznej (PR). Ten fragment należy zapisać jako przykład myślenia o ryzyku w szerokim kontekście: atak może mieć cele inne niż bezpośrednia kradzież z konta. Może chodzić o reputację, o wpływ na rynek, o manipulację akcjami.

Na końcu prowadzący wrócił do modelu ISO/OSI i zasady warstwowego zabezpieczenia. Powiedział, że mamy siedem warstw modelu ISO/OSI i łatwo implementować bezpieczeństwo na warstwie aplikacji (7), ale warto zabezpieczać też niżej. Jeśli zabezpieczenie jest tylko na jednej warstwie, pojedyncza podatność może spowodować incydent. Zachęcał do myślenia o zabezpieczeniach warstwowo.

[WSTAW ZDJĘCIE: 33]

Slajd 33 pokazuje rozmieszczenie usług bezpieczeństwa na warstwach ISO/OSI. Żeby to zrozumieć bez wiedzy wstępnej, trzeba wyjaśnić, czym jest model OSI.

Model OSI to teoretyczny podział komunikacji sieciowej na 7 warstw, od fizycznej do aplikacyjnej. Warstwy:
1 fizyczna (sygnał, kabel, fale),
2 łącza danych (ramki, MAC, sieć lokalna),
3 sieci (IP, routowanie),
4 transportowa (TCP/UDP, porty),
5 sesji (zarządzanie sesją),
6 prezentacji (format danych, szyfrowanie na poziomie prezentacji),
7 aplikacji (HTTP, SMTP, aplikacje).

W praktyce internet nie jest dokładnie OSI, ale model pomaga myśleć, gdzie wprowadzać zabezpieczenia. Warstwowość w bezpieczeństwie to idea „defense in depth”: jeśli jedna warstwa zawiedzie, inna nadal chroni. Przykłady:
szyfrowanie na warstwie 4/6/7 (TLS) chroni treść,
firewall na warstwie 3/4 filtruje ruch,
uwierzytelnianie w aplikacji (warstwa 7) chroni dostęp,
monitoring na wielu warstwach wykrywa anomalie.

Slajd 33 pokazuje, że różne usługi bezpieczeństwa można realizować na różnych warstwach, np. uwierzytelnianie, kontrola dostępu, poufność, integralność, niezaprzeczalność.

Na sam koniec wykładu prowadzący przeszedł do krótkiej dyskusji o tożsamości cyfrowej na smartfonie i o procedurze po kradzieży telefonu. Zadał pytanie: wyobraźcie sobie, że macie na smartfonie pełną tożsamość cyfrową i smartfon został skradziony. Co robicie?

Padły odpowiedzi o Find My (Apple) i blokowaniu urządzenia, oraz o koncie Google w Androidzie. Prowadzący dopytywał, przez co oznaczacie telefon jako skradziony, i na czym. Odpowiedź: przez przeglądarkę na komputerze lub przez osobę trzecią. Prowadzący zwrócił uwagę na problem: żeby to zrobić, trzeba się zalogować, czyli znać hasło, a w sytuacji stresowej to może być trudne. Zasugerował, że prościej byłoby mieć drugi czynnik, który autoryzuje. Idea: zgubienie dwóch urządzeń naraz jest trudniejsze.

Wspomniał też o zegarku i eSIM jako potencjalnym dodatkowym urządzeniu, ale zauważył, że niektóre zegarki są tak zależne od telefonu, że nawet godziny nie da się ustawić bez aplikacji. Padł też humorystyczny komentarz o koszcie 9 zł miesięcznie i o „tabletki na uspokojenie” po kradzieży telefonu. Sens dydaktyczny: bezpieczeństwo to nie tylko technologia, ale realne procedury odzyskiwania kontroli po incydencie. Jeśli procedura jest zbyt trudna, ludzie jej nie wykonają albo wykonają źle.

W tym miejscu warto dopowiedzieć praktycznie, jakie elementy zwykle składają się na „tożsamość cyfrową” na telefonie:
aplikacje bankowe,
aplikacje mObywatel i dokumenty,
e-mail (który jest kluczem do resetów haseł),
menedżer haseł,
SMS (kody, potwierdzenia),
aplikacje 2FA (kody jednorazowe),
dostęp do chmury (zdjęcia, dokumenty).

Jeśli telefon jest skradziony, krytyczne są dwa cele:
odciąć dostęp złodziejowi,
odzyskać dostęp dla właściciela.

Dlatego drugi czynnik (np. osobne urządzenie, klucz sprzętowy, backup kody) bywa kluczowy. To łączy się z wcześniejszą tezą prowadzącego: jeśli da się usunąć czynnik ludzki lub ograniczyć ryzyko błędu, należy to zrobić, czyli projektować systemy tak, żeby odzyskiwanie było możliwe i bezpieczne nawet w stresie.

To jest kompletna, spójna narracja z tej części wykładu: od Big Data i telemetrii, przez reklamę i profilowanie, przez trackery, cookies i piksele, aż do socjotechniki, czynnika ludzkiego, podatności w organizacji i zarządzania ryzykiem oraz zabezpieczeń warstwowych.

Jeżeli chcesz, mogę dopisać dalsze, jeszcze bardziej rozbudowane rozwinięcia każdego wątku (np. osobno: mechanizmy RTB krok po kroku, rodzaje cookies i ich konsekwencje, przykładowe scenariusze ataków socjotechnicznych i procedury obrony, szczegółowe wyjaśnienie norm i procesu analizy ryzyka, oraz szczegółowe mapowanie zabezpieczeń na warstwy OSI), ale bez dopisywania faktów sprzecznych z transkrypcją.

