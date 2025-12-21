# GLM-4.6 - Run 4

Token count: 3893
Word count: 1485
Character count: 11359

---



# Szczegółowa notatka z wykładu na temat Big Data, bezpieczeństwa informacji i socjotechniki

## Wprowadzenie do Big Data i przetwarzania danych

Big Data to obszar analizy i przetwarzania ogromnych zbiorów danych, które są zbyt duże, zbyt złożone lub zbyt szybkie do przetwarzania za pomocą tradycyjnych metod. Przetwarzanie tych danych pozwala na wydobywanie wartościowych informacji, które mogą być wykorzystane do optymalizacji usług, podejmowania decyzji biznesowych i identyfikowania trendów. Współczesne technologie pozwalają na analizę danych w czasie rzeczywistym, co jest kluczowe w dynamicznie zmieniającym się świecie cyfrowym.

## Przykłady wykorzystania danych

Dane są wykorzystywane w wielu dziedzinach, w tym w optymalizacji serwisów internetowych. Firmy analizują szybkość i responsywność serwisów, aby zapewnić użytkownikom jak najlepsze doświadczenie. Innym przykładem jest obserwacja sprzężenia zwrotnego z mediami społecznościowymi i wyszukiwarkami, co pozwala na optymalizację produktów jeszcze przed ich wdrożeniem. Reklamy produktów, które jeszcze nie powstały, są testowane, a feedback od użytkowników pomaga określić skalę produkcji i cenę.

W przypadku produktów, które już istnieją, dane są wykorzystywane do monitorowania ich cyklu życia, zwłaszcza w kontekście oprogramowania. Błędy w oprogramowaniu, które nie zostały wykryte podczas testów, mogą ujawnić się w trakcie użytkowania. Feedback od użytkowników pozwala na wczesne reagowanie na krytyczne błędy, takie jak zawieszenia urządzeń czy degradacja jakości podzespołów.

## Wyszukiwanie według zdjęć i algorytmy DARPA

Wyszukiwarki, takie jak Yandex i Google, pozwalają na wyszukiwanie zdjęć na podstawie obiektów znajdujących się na nich. Algorytmy, takie jak te opracowane przez DARPA, umożliwiają analizę i grupowanie obrazów w sieci. To pozwala na szybkie znalezienie podobnych zdjęć i informacji związanych z danym obiektem.

**[Slajd 1: BIG DATA - przetwarzanie danych - struktura społeczności Twittera]**
Ten slajd przedstawia strukturę społeczności Twittera, pokazując, jak różne konta są ze sobą połączone. Struktura "Support Network" pokazuje główny hub (DellCares) połączony z wieloma "spokes" (użytkownikami), którzy nie łączą się ze sobą bezpośrednio. To ilustruje, jak dane z mediów społecznościowych mogą być analizowane w celu zrozumienia relacji między użytkownikami.

## Jednolity Plik Kontrolny (JPK) i KSeF

W Polsce istnieje system Jednolitego Pliku Kontrolnego (JPK), który wymaga od firm przesyłania danych do Ministerstwa Finansów. Początkowo JPK był wysyłany raz w miesiącu, co nie pozwalało na weryfikację danych w czasie rzeczywistym. Aby to zmienić, powstał KSeF (Krajowy System e-Faktur), który umożliwia przesyłanie faktur w czasie rzeczywistym. Ministerstwo Finansów może wglądać w przepływ towarów i usług, co ma uszczelnić system podatkowy.

**[Slajd 2: BIG DATA - możliwości - jutro może zaskoczyć?]**
Ten slajd ilustruje, jak różne podmioty (mikro, małe, średnie i duże przedsiębiorstwa) są zobowiązane do stosowania JPK. Różne typy JPK (np. JPK_KR, JPK_WB) zawierają dane z różnych obszarów, takich jak księgi rachunkowe, wyciągi bankowe czy ewidencja VAT.

**[Slajd 3: BIG DATA - możliwości - jutro może zaskoczyć?]**
Przykład z czekoladą pokazuje, jak różne ceny dla różnych klientów mogą prowadzić do problemów podatkowych. Klient A kupuje czekoladę za 6 zł, a klient B za 10 zł. Różnica w cenie może być interpretowana jako dodatkowy przychód (wykonana praca lub sprzedane dane), co może prowadzić do konsekwencji podatkowych.

## Ewolucja technologii internetowej

Technologia internetowa ewoluowała od prostego tekstu do złożonych platform. Początkowo internet oferował tylko tekst, ale z czasem pojawiło się WWW, które umożliwiło tworzenie stron internetowych z coraz to nowszymi funkcjonalnościami. Dziś istnieją całe platformy sprzedażowe, które są osobnymi firmami specjalizującymi się w sprzedaży online.

## Reklama i aukcje profilów użytkowników

Każdy użytkownik internetu jest towarem na aukcji, która trwa około 200 milisekund. Reklamodawcy określają profil klienta, a broker danych gromadzi i profiluje użytkowników. W tym czasie komputery ustalają, która reklama ma być wyświetlona. Ciasteczka (cookies) przechowują informacje o użytkownikach, co pozwala na personalizację reklam.

**[Slajd 4: BIG DATA - serwisy w sieci]**
Ten slajd przedstawia typową strukturę serwisu internetowego, pokazując główne sekcje takie jak oferta, kontakt, blog i sklep. Ilustruje, jak strony internetowe są zorganizowane, aby zapewnić łatwy dostęp do informacji.

**[Slajd 5: 200 milisekund w sieci - ustalanie profilu poszukiwanego klienta]**
Proces ustalania profilu klienta (tzw. look-alike) obejmuje współpracę między reklamodawcą, agencją medialną, DSP (Platforma Popytu) i brokerem danych. Reklamodawca dostarcza bazę obecnych klientów, a agencja medialna tworzy profil poszukiwanego klienta.

**[Slajd 6: 200 milisekund w sieci - licytacja na giełdzie reklam]**
Licytacja na giełdzie reklam (real-time bidding) polega na tym, że SSP (Platforma Podaży) przesyła dane o użytkowniku do giełdy, gdzie DSP (Platforma Popytu) licytuje o wyświetlenie reklamy. Cena za wyświetlenie reklamy może wynosić nawet 0,005 dolara, ale dzięki dużej liczbie kliknięć i odwiedzin suma ta staje się znacząca.

**[Slajd 7: 200 milisekund w sieci - synchronizowanie ciasteczek]**
Po zakończonej licytacji identyfikator użytkownika trafia do zwycięzcy, co pozwala na jego rozpoznanie w kolejnych licytacjach. To proces znany jako cookie syncing, który umożliwia spersonalizowaną reklamę.

## Ciasteczka (cookies) i ich działanie

Ciasteczka to małe pliki przechowywane na urządzeniu użytkownika, które zawierają informacje o jego aktywności w internecie. Służą do personalizacji doświadczenia użytkownika, ale także do śledzenia jego zachowań. Istnieją różne typy ciasteczek, w tym te wykorzystywane w protokole HTTP i DNS.

**[Slajd 8: Ciasteczka - standaryzacja]**
Ten slajd przedstawia dokument RFC 2965, który opisuje standardowe wykorzystanie ciasteczek w usługach HTTP. To ważny dokument dla programistów i analityków danych, którzy chcą zrozumieć, jak działają ciasteczka.

**[Slajd 9: DNS Cookie]**
Ciasteczka są również wykorzystywane w protokole DNS, co pozwala na śledzenie użytkowników podczas przeglądania internetu. To pokazuje, jak szeroko rozpowszechnione są metody śledzenia w sieci.

## Trackery na serwisach publicznych

Serwisy publiczne, finansowane z pieniędzy publicznych, często wykorzystują trackery do profilowania użytkowników. Raport z 2019 roku pokazał, że wiele europejskich serwisów publicznych zawierało trackery, które zbierały dane o użytkownikach, w tym informacje o HIV, ciąży, problemach psychicznych i alkoholizmie. To budzi obawy co do prywatności i wykorzystania danych publicznych.

**[Slajd 10: Trackery na serwisach publicznych]**
Ten slajd przedstawia listę firm śledzących użytkowników na serwisach rządowych i zdrowotnych. To ilustruje, jak powszechne jest śledzenie w internecie, nawet na stronach publicznych.

## Inżynieria społeczna i socjotechnika

Inżynieria społeczna to dziedzina, która wykorzystuje psychologiczne techniki do wpływania na zachowania ludzi. Socjotechnika to element oporu, który pomaga użytkownikom rozpoznać próby manipulacji. Istnieje kilka fundamentalnych reguł socjotechnicznych, takich jak reguła wzajemności, konsekwencji, dowodu społecznego, sympatii, autorytetu, niedostępności i wartości.

**[Slajd 11: Fundamentalne reguły socjotechniczne]**
Te reguły opisują, jak ludzie reagują na różne bodźce psychologiczne. Na przykład reguła wzajemności mówi, że ludzie czują potrzebę odwdzięczenia się za otrzymane dobro, co jest często wykorzystywane w marketingu.

## Podatności i bezpieczeństwo informacji

Podatności to słabe punkty w systemach, które mogą być wykorzystane przez atakujących. Mogą one wystąpić w technologii, procedurach lub w samych użytkownikach. Bezpieczeństwo informacji wymaga szerokiego podejścia, które obejmuje nie tylko techniczne zabezpieczenia, ale także edukację użytkowników i procedury postępowania.

**[Slajd 12: Podatności]**
Ten slajd przedstawia różne typy podatności, takie jak wirusy, trojany, ataki sieciowe i błędy konfiguracyjne. To pokazuje, jak wiele jest sposobów, w jakie systemy mogą być narażone na ataki.

## Czynnik ludzki w bezpieczeństwie

Czynnik ludzki jest jednym z największych ryzyk w bezpieczeństwie informacji. Pracownicy mogą być celowo lub niecelowo źródłem problemów, na przykład przez nieostrożność lub brak świadomości. Dlatego ważne jest, aby edukować pracowników i wprowadzać procedury, które minimalizują ryzyko związane z czynnikiem ludzkim.

**[Slajd 13: Charakterystyki osób według Mediarecovery]**
Ten slajd przedstawia różne typy użytkowników, takich jak "Antysystemowy anarchista" czy "Cichociemny guerilla", którzy mogą stanowić zagrożenie dla bezpieczeństwa informacji.

## Przykłady ataków

Istnieje wiele przykładów ataków, które wykorzystują podatności w systemach. Na przykład atak na bank BZ WBK w 2016 roku pozwolił na kradzież setek tysięcy złotych z kont klientów. Inny przykład to atak na mBank, gdzie tracker zewnętrzny był umieszczony na stronie banku, co mogło prowadzić do wycieku danych.

**[Slajd 14: Ostrzeżenie ze strony BZ WBK]**
Ten slajd przedstawia fałszywy e-mail od BZ WBK, który próbował wyłudzić dane logowania klientów. To ilustruje, jak atakujący wykorzystują socjotechnikę do oszustw.

**[Slajd 15: Problem z fazy post-produkcyjnej w mBanku]**
Tracker zewnętrzny na stronie mBanku mógł prowadzić do wycieku danych klientów. To pokazuje, jak ważne jest regularne testowanie i audytowanie systemów.

## Zarządzanie ryzykiem i normy bezpieczeństwa

Zarządzanie ryzykiem obejmuje identyfikację, ocenę i kontrolę ryzyka związanego z informacjami. Normy takie jak PN-ISO/IEC 27001 pomagają firmom w tworzeniu skutecznych polityk bezpieczeństwa. Ważne jest, aby zabezpieczenia były warstwowe, co oznacza, że ochrona powinna być zapewniona na różnych poziomach modelu ISO/OSI.

**[Slajd 16: Bezpieczeństwo - słabe punkty systemu obiegu informacji]**
Ten slajd przedstawia diagram słabych punktów w systemie obiegu informacji, pokazując, jak różne elementy (procesor, linie komunikacyjne, centrum przelączające) mogą być narażone na ataki.

**[Slajd 17: Bezpieczeństwo - normy i zalecenia]**
Diagram przedstawia relacje między zagrożeniem, podatnością, informacją i wartością. To pomaga zrozumieć, jak różne czynniki wpływają na ryzyko i jak można je minimalizować.

**[Slajd 18: Usługi z zakresu bezpieczeństwa na modelu ISO/OSI]**
Tabela pokazuje, na których warstwach modelu ISO/OSI należy implementować usługi bezpieczeństwa. To pomaga firmom w planowaniu zabezpieczeń w sposób kompleksowy.

## Podsumowanie

Big Data i bezpieczeństwo informacji to kluczowe obszary w dzisiejszym świecie cyfrowym. Analiza danych pozwala na podejmowanie lepszych decyzji, ale jednocześnie stwarza ryzyko związane z prywatnością i bezpieczeństwem. Socjotechnika i czynnik ludzki są ważnymi elementami, które należy brać pod uwagę przy tworzeniu polityk bezpieczeństwa. Regularne testowanie, audytowanie i edukacja użytkowników są niezbędne do zapewnienia skutecznej ochrony informacji.