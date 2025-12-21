# GPT 5.2 Extended thinking - Run 3

Token count: 12414
Word count: 4791
Character count: 34305

---

Poniżej masz bardzo rozbudowaną notatkę z wykładu, opartą przede wszystkim na transkrypcji. Slajdy traktuję jako materiał poglądowy, ale wplatam je tam, gdzie dokładnie pasują do tego, co prowadzący mówił. W miejscach, gdzie wypowiedź zakładała znajomość pojęć, dopowiadam tło, definicje i przykłady, żeby dało się to zrozumieć bez wcześniejszej wiedzy.

Uwaga techniczna o obrazach: dostałem je jako jeden plik PDF, bez oryginalnych nazw pojedynczych zdjęć. Dlatego używam oznaczeń w kolejności: **ZDJECIE_01** do **ZDJECIE_30** i mapuję je do stron PDF. Jeśli Twoje pliki mają inne nazwy, po prostu podmień etykiety. Materiał slajdowy pochodzi z pliku PDF. 

Mapowanie:

* ZDJECIE_01 = strona 1 PDF
* ZDJECIE_02 = strona 2 PDF
* ZDJECIE_03 = strona 3 PDF
* ...
* ZDJECIE_30 = strona 30 PDF

---

## 1. O co chodzi w wykładzie: dane jako paliwo współczesnych usług

Wykład kręci się wokół jednego motywu: ogromne ilości danych (Big Data) są zbierane, łączone i wykorzystywane do optymalizacji usług, zarabiania na reklamie, sterowania zachowaniami użytkowników, a także do celów państwowych (podatki, kontrola obrotu) i do bezpieczeństwa (wykrywanie incydentów, analiza ryzyka, słabości ludzi i procedur).

Prowadzący pokazuje, że to nie jest teoria, tylko praktyka:

* usługi internetowe mierzą szybkość, responsywność i to, jak szybko dostajesz informację
* reklamodawcy kupują uwagę i profil użytkownika w ułamkach sekundy
* państwo coraz bardziej przesuwa się do rozliczeń w czasie rzeczywistym
* bezpieczeństwo nie jest tylko kwestią technologii, bo „dziury” powstają też w procedurach i w ludziach

---

## 2. Big Data i „dane, z których można skorzystać”: po co się zbiera i co się z tym robi

### 2.1. Optymalizacja serwisów: szybkość i responsywność

Pierwszy przykład z transkrypcji dotyczy optymalizacji serwisów:

* mierzy się, jak szybko użytkownik uzyskuje informację
* patrzy się na opóźnienia, zacięcia, zawieszenia, błędy
* na podstawie logów i telemetrii poprawia się kod, infrastrukturę, konfigurację

To jest ważne, bo w praktyce serwis nie „działa albo nie działa”. On zwykle działa w pewnym spektrum jakości:

* szybko otwiera się strona główna, ale koszyk się zacina
* na WiFi działa, na LTE jest wolno
* w jednym regionie geograficznym CDN daje dobre czasy, w innym nie

W takich sytuacjach dane są paliwem do decyzji: co poprawić najpierw, gdzie jest wąskie gardło, jaki błąd dotyka największej liczby użytkowników.

### 2.2. Dane jako sprzężenie zwrotne z social mediów i wyszukiwarek

Drugi wątek: obserwacja i sprzężenie zwrotne z miejsc, gdzie użytkownicy zostawiają ślady:

* media społecznościowe (komentarze, reakcje, udostępnienia)
* wyszukiwarki (czego ludzie szukają, jakie frazy rosną)
* inne systemy zbierające dane o zachowaniu

To jest używane do:

* optymalizacji i pozycjonowania produktu, który nawet jeszcze nie powstał
* sprawdzania popytu zanim firma poniesie koszty produkcji

To jest kluczowy mechanizm rynkowy: zamiast budować produkt „w ciemno”, robi się najpierw test popytu.

### 2.3. Reklama produktu, którego nie ma: test popytu i decyzje biznesowe

Prowadzący opisuje scenariusz:

1. Technologicznie produktu jeszcze nie ma
2. Wypuszczamy reklamę lub „zapowiedź”
3. Zbieramy feedback z różnych źródeł
4. Wnioskujemy o:

   * skali produkcji (czy robić 1000 sztuk czy 100 000)
   * cenie (ile ludzie są skłonni zapłacić)
   * różnicach geograficznych (inna cena i popyt w innym regionie)

To w praktyce bywa bardzo bezwzględne: użytkownik myśli, że ogląda realną ofertę, a firma bada reakcje.

### 2.4. Cykl życia oprogramowania i dlaczego „nigdy nie będzie w 100% przetestowane”

Prowadzący mówi wprost: gdyby oprogramowanie miało być w 100% przetestowane, nigdy by nie wyszło do klienta. To zdanie ma duże znaczenie, bo wyjaśnia, dlaczego:

* błędy (w tym krytyczne) ujawniają się dopiero w realnym użyciu
* pojawiają się podatności bezpieczeństwa dopiero w „cyklu życia” produktu
* feedback od użytkowników jest potrzebny, żeby reagować szybciej

To jest realistyczny obraz inżynierii: testy są zawsze kompromisem między kosztem, czasem i ryzykiem.

Prowadzący podaje typowe kategorie problemów, które wychodzą dopiero „w polu”:

* degradacja jakości podzespołów (sprzęt starzeje się, padają elementy)
* zawieszanie się urządzeń
* błędy powodujące utratę jakości działania
* błędy krytyczne odczuwalne przez klienta, które wymuszają szybką poprawkę

---

## 3. Wyszukiwanie po obrazie: dane wizualne też są indeksem

Prowadzący wspomina o wyszukiwarkach takich jak Yandex i Google, które umożliwiają wyszukiwanie według zdjęć:

* wrzucasz obraz albo wskazujesz obiekt na zdjęciu
* system wyszukuje podobne obrazy w sieci
* obrazy są zindeksowane, grupowane i przypisywane do kontekstów

Dlaczego to pada w wykładzie o danych?
Bo obrazy to też dane. A skoro można:

* zidentyfikować obiekt
* znaleźć źródła i powiązane treści
  to można też rekonstruować informacje o tym, co ktoś ogląda, publikuje lub gdzie był.

---

## 4. Dane państwowe i kontrola obrotu: JPK, KSeF i przejście do „czasu rzeczywistego”

W tym miejscu wykład skręca w stronę danych fiskalnych i tego, jak państwo wykorzystuje duże zbiory danych.

### 4.1. Slajd o JPK i dlaczego prowadzący mówi, że jest stary

Prowadzący mówi, że slajd powstał ok. 2018-2019 i „czas go zmienić”.

[WSTAW: ZDJECIE_04]

Na slajdzie jest „Jednolity Plik Kontrolny” i lista typów danych oraz podmiotów zobowiązanych. Sens tego slajdu w wykładzie jest taki:

* państwo wymusiło standaryzację danych księgowych
* firmy zaczęły wysyłać dane w ustrukturyzowanej formie
* to umożliwia automatyczną kontrolę i krzyżowanie informacji

Prowadzący zaznacza mankament: JPK był wysyłany raz w miesiącu, więc nie dało się weryfikować danych w czasie rzeczywistym.

### 4.2. KSeF jako krok dalej: faktura w czasie rzeczywistym

Prowadzący mówi o systemie KSeF (Krajowy System e-Faktur), w którym:

* faktura ma trafić do systemu Ministerstwa Finansów w momencie jej wystawienia
* ministerstwo ma wgląd i może zestawiać powiązania przepływu towarów między fakturami
* celem jest „uszczelnienie” systemu

Najważniejsza idea: przejście z raportowania okresowego do raportowania w czasie rzeczywistym.

W praktyce oznacza to, że państwo ma coraz lepszą „mapę” gospodarki:

* kto komu wystawił fakturę
* na jaki towar/usługę
* w jakiej kwocie
* w jakiej sekwencji łańcucha dostaw

To jest potężne narzędzie analityczne.

### 4.3. „Jutro może nas zaskoczyć”: dynamiczne ceny, e-paragon i „sprzedaż danych” jako praca

Prowadzący przechodzi do bardziej spekulacyjnego, ale logicznego scenariusza.

[WSTAW: ZDJECIE_05]

Na slajdzie jest przykład z czekoladą: dwóch klientów widzi różne ceny (np. 6 zł i 10 zł). Prowadzący mówi, że 5-6 lat temu rzucił taki pomysł i dziś korelacja cen zaczyna wyglądać realistycznie.

Sedno jego rozumowania jest takie:

* jeśli system jest bardzo szczegółowy i widzi zakupy „ziarnisto”
* to można różnicować ceny między osobami
* a różnica może być wytłumaczona tym, że klient „zapłacił danymi”

Prowadzący łączy to z rozliczeniami PIT, które klient widzi na koncie w styczniu-kwietniu. W jego narracji:

* klient musiał „sprzedać dane”, czyli dokonać transakcji
* albo wykonać pracę
* a zniżka (np. 4 zł) mogłaby być interpretowana jako przychód za „sprzedaż” danych

To jest bardzo ważny fragment mentalnie: prowadzący nie mówi, że tak jest dziś wprost, tylko że rosną możliwości, by tak interpretować lub tak budować modele biznesowe.

### 4.4. E-paragon jako pole walki o dane

Prowadzący wspomina o e-paragonie i „targach” o jego wdrożenie, bo:

* dane o zakupach są bezcenne dla banków, marketów, firm sprzedażowych
* są też bezcenne dla państwa, bo mogą być sprzedane hurtowo do dużych graczy

Tu pojawia się mocna teza prowadzącego: większość klientów nie będzie świadoma, jak cenne są ich dane i jak dokładne mogą być profile zakupowe.

[WSTAW: ZDJECIE_06]

Slajd opisuje e-paragon jako nowoczesną usługę e-administracji i element cyfryzacji sprzedaży.

---

## 5. Ewolucja internetu: od tekstu do platform, a potem do rynku profili użytkowników

Prowadzący robi historyczny krok wstecz:

* najpierw był internet tekstowy, proste usługi
* potem WWW, strony zaczęły się rozrastać
* funkcjonalności rozwinęły się tak, że stały się osobnymi bytami, dziś mamy wielkie platformy sprzedażowe

Żeby to zrozumieć bez kontekstu:

* kiedyś strona firmy była jak ulotka
* dziś strona jest częścią systemu: płatności, reklamy, analityka, logowanie, personalizacja
* wiele elementów obsługują zewnętrzni dostawcy (trackery, systemy reklamowe, narzędzia analityczne)

[WSTAW: ZDJECIE_07]

Ten slajd pokazuje drzewo serwisu: strona główna i rozgałęzienia typu oferta, FAQ, blog, sklep. Wykładowo to ma pokazać, że serwis jest strukturą, po której użytkownik się porusza, a to poruszanie się można mierzyć i monetyzować.

---

## 6. „Każdy z nas jest towarem”: reklama w czasie rzeczywistym i aukcja profilu w 200 ms

To jest centralny fragment wykładu o tym, jak działa współczesna reklama internetowa.

### 6.1. Co to znaczy, że aukcja trwa 200 milisekund

Prowadzący mówi:

* w ok. 200 ms trwa aukcja naszego profilu
* reklamodawcy licytują, komu wyświetli się reklama
* broker danych gromadzi i profiluje użytkowników
* reklamodawca określa profil, który chce kupić
* im lepsze dopasowanie, tym wyższa cena

To jest opis mechanizmu znanego jako RTB (real-time bidding), czyli licytacja reklam w czasie rzeczywistym. Działa to tak:

1. Wchodzisz na stronę (wydawca)
2. Strona ma miejsca reklamowe
3. System reklamowy wysyła zapytanie do giełdy reklam
4. W zapytaniu jest paczka informacji o użytkowniku i kontekście
5. Reklamodawcy automatycznie składają oferty
6. Wygrywa najwyższa oferta, reklama ładuje się na stronie

Prowadzący podaje też, że stawki mogą być bardzo małe jednostkowo (u niego pada kwota rzędu tysięcznych dolara), ale skala kliknięć i odsłon robi z tego realny biznes.

[WSTAW: ZDJECIE_10]

Ten slajd pokazuje „LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)” i zawartość zapytania: identyfikator użytkownika, płeć, rok urodzenia, IP, lokalizacja, zainteresowania oraz link, z którego przychodzisz.

### 6.2. Kto jest kim w ekosystemie reklamowym

Żeby to było czytelne:

* reklamodawca: firma, która chce sprzedać produkt i płaci za reklamę
* wydawca: właściciel strony, na której jest miejsce reklamowe
* giełda reklam: miejsce, gdzie odbywa się licytacja
* DSP: platforma po stronie reklamodawcy, która kupuje reklamy automatycznie
* SSP: platforma po stronie wydawcy, która sprzedaje powierzchnię reklamową
* DMP: platforma zarządzania danymi, gdzie są segmenty użytkowników i profile
* broker danych: podmiot, który zbiera dane o użytkownikach z wielu miejsc i je sprzedaje lub udostępnia do targetowania

[WSTAW: ZDJECIE_08]

Slajd pokazuje „ustalanie profilu poszukiwanego klienta (look-alike)”: reklamodawca, agencja mediowa, DSP, baza klientów (CRM) i broker danych. Look-alike to model, gdzie mając wzorzec dobrego klienta, szukasz ludzi podobnych do niego.

[WSTAW: ZDJECIE_11]

Ten slajd rozszerza sieć zależności między elementami ekosystemu reklamowego.

### 6.3. Cookie syncing: jak systemy „dogadują się”, że to ten sam człowiek

Prowadzący mówi o synchronizacji danych po transakcji i o tym, że update jest ciągły.

[WSTAW: ZDJECIE_12]

Slajd pokazuje „Synchronizowanie ciasteczek (cookie syncing/matching)”: po licytacji identyfikator użytkownika trafia do zwycięzcy, a potem DSP może go rozpoznawać w kolejnych licytacjach. To jest praktyczne „sklejanie” identyfikatorów między różnymi firmami, bo każdy system może mieć własne ID, a synchronizacja pozwala je mapować.

---

## 7. Ciasteczka i śledzenie: HTTP cookies, DNS cookies i praktyczna telemetria

### 7.1. Czym są cookies w najprostszym sensie

Cookies (ciasteczka) to małe fragmenty danych, które:

* serwer zapisuje w przeglądarce użytkownika
* przeglądarka odsyła je przy kolejnych żądaniach
* pozwalają rozpoznać użytkownika, utrzymać sesję, pamiętać ustawienia
* ale też śledzić zachowanie między stronami (zwłaszcza gdy wiele stron korzysta z tych samych zewnętrznych narzędzi)

Prowadzący doradza, żeby je czyścić, bo:

* przeglądarka inaczej „pamięta” wcześniejsze odwiedziny
* podmioty mogą wymieniać informacje między sobą
* po zamknięciu kart warto posprzątać, żeby ograniczyć długofalowy profiling

Jednocześnie mówi, że to bywa trudne, bo strony potrafią:

* przestać działać po blokadzie cookies
* zasypywać oknami zgód i wymuszeń

### 7.2. Standardy: RFC o cookies HTTP

Prowadzący podaje konkretny dokument RFC jako źródło wiedzy o cookies.

[WSTAW: ZDJECIE_13]

To jest slajd z dokumentem RFC dotyczącym mechanizmu cookies w HTTP (standard opisujący, jak działają nagłówki Cookie i Set-Cookie). Na wykładzie pełni rolę: „to jest oficjalnie opisane, można to studiować, nawet na pracę dyplomową”.

### 7.3. „Cookies w DNS”: nietypowe, ale istnieje mechanizm DNS Cookies

Prowadzący mówi, że cookies nie są tylko domeną HTTP, bo są też w DNS, i że jeśli wpisujesz nazwę serwera zamiast IP, to odwiedzasz DNS.

W tle warto wiedzieć:

* DNS to system zamieniający nazwy domen na adresy IP
* zwykle działa automatycznie, użytkownik go nie widzi
* istnieją rozszerzenia DNS służące bezpieczeństwu, między innymi mechanizm „DNS Cookies”, który ma pomagać w ochronie przed pewnymi atakami (np. spoofingiem, przeciążeniem)

[WSTAW: ZDJECIE_14]

Slajd pokazuje dokument RFC o „Domain Name System (DNS) Cookies”. Wykładowo ma to podbić myśl: nawet na niższych warstwach sieci są mechanizmy, które przenoszą identyfikatory i pomagają w korelacji ruchu.

[WSTAW: ZDJECIE_15]

Tu jest przykład z Wiresharka, gdzie w przechwyconym ruchu widać fragment związany z DNS cookie. Prowadzący wskazuje długi ciąg binarny jako część ciasteczka.

Ważne: to nie jest „cookie reklamowe” w sensie HTTP, tylko element protokołu DNS wykorzystywany do rozpoznawania i ochrony komunikacji DNS. Prowadzący używa tego jako ilustracji, że identyfikatory mogą pojawiać się w różnych warstwach i narzędzia typu Wireshark pozwalają je zobaczyć.

---

## 8. Piksel śledzący 1x1: minimalny obiekt, maksymalna informacja

Prowadzący opisuje klasyczny trik telemetrii: niewidoczny obrazek 1 piksel na 1 piksel (tracking pixel), często w formacie GIF.

Mechanizm jest prosty:

* strona ładuje obrazek z serwera śledzącego
* sama próba pobrania obrazka ujawnia:

  * adres IP użytkownika
  * czas
  * nagłówki przeglądarki (często też user-agent)
  * czasem referer (skąd przyszło żądanie)
* jeśli w URL obrazka jest identyfikator, to da się przypisać odsłonę do konkretnego profilu

[WSTAW: ZDJECIE_16]

Prowadzący pokazuje przykład piksela GIF 1x1, standard 89a, 44 bajty. Mówi, że złapał go na stronie Niebezpiecznika i wnioskuje, że nawet serwisy uczące o bezpieczeństwie potrafią mieć elementy telemetrii, których nie eksponują użytkownikowi.

Prowadzący idzie dalej koncepcyjnie:

* gdyby użyć dwóch pikseli, rośnie liczba możliwych kodów/stanów
* piksele można rozmieścić w różnych częściach strony, by mierzyć, które fragmenty użytkownik czyta
* to można połączyć z zainteresowaniem konkretną treścią lub produktem

Warto tu dopowiedzieć: dziś często robi się to nie tylko pikselem, ale też skryptami JS, fingerprintingiem przeglądarki, SDK w aplikacjach mobilnych itd. Prowadzący skupia się na pikselu, bo to bardzo namacalny i prosty przykład.

---

## 9. Wywiad gospodarczy z danych: projekty firmy da się odtworzyć z zachowań pracowników

Prowadzący robi ważny „skok” myślowy:

* pracownicy firm są też osobami prywatnymi
* szukają rozwiązań w internecie, czytają dokumentację, pytają na forach
* ich ruch sieciowy może zdradzać, nad czym pracuje firma

Jeśli ktoś (np. konkurencja, podmiot wywiadowczy) kupi hurtową paczkę danych o zachowaniach:

* może zestawiać je w większy obraz
* może rekonstruować projekty i kierunki rozwoju firmy
* może robić to taniej niż klasyczny „szpieg w terenie”

To jest argument, dlaczego prywatność i higiena danych nie są tylko sprawą „czy mnie śledzą reklamy”, ale mogą mieć wpływ na bezpieczeństwo organizacji.

---

## 10. Trackery na serwisach publicznych: płacimy za profilowanie samych siebie

Prowadzący mówi o raporcie z 2019 roku, który analizował europejskie serwisy publiczne (finansowane z pieniędzy publicznych) i wykazał obecność trackerów profilujących użytkowników.

Kluczowe przesłanie:

* serwisy publiczne zbierają dane o tym, co interesuje obywateli
* te dane mogą trafiać do podmiotów zewnętrznych przez wpięte narzędzia
* płacimy za to podatkami, a jednocześnie tracimy prywatność

[WSTAW: ZDJECIE_17]

To slajd z długą listą firm/organizacji trackujących użytkowników. Ma pokazać skalę: jeden serwis może wołać wiele zewnętrznych domen.

[WSTAW: ZDJECIE_18]

Ten slajd pokazuje przykłady treści wrażliwych na serwisach publicznych w różnych krajach (np. HIV, ciąża, problemy psychiczne, alkoholizm, rak). Wykładowo chodzi o to, że jeśli w takich miejscach są trackery, to profilowanie dotyka informacji ekstremalnie delikatnych.

Prowadzący dorzuca myśl polityczno-ekonomiczną:

* dane to „złoto XXI wieku”
* big tech chce je eksploatować jak najtaniej
* państwa i UE próbują regulować, ale równocześnie same budują systemy, które zwiększają obserwowalność obywateli

---

## 11. Socjotechnika i inżynieria społeczna: atak na człowieka zamiast na system

Prowadzący przechodzi do wątku bezpieczeństwa, gdzie kluczowa teza brzmi:
podatności nie są tylko domeną technologii.

Podatność może ujawnić się:

* w technologii (błąd w oprogramowaniu, zła konfiguracja)
* w procedurze (prawo, procesy firmowe, obieg dokumentów)
* w użytkowniku (psychologia, pośpiech, emocje, nieuwaga)

Wniosek: bezpieczeństwo trzeba traktować szeroko, bo „granice” między obszarami zawsze rodzą podatności.

### 11.1. Przykład pisma podszywającego się pod kancelarię: wiarygodność przez język i formę

[WSTAW: ZDJECIE_19]

Prowadzący pokazuje pismo „Lex Superior” i wskazuje element budowania wiarygodności: nazwa typu „Kancelaria Prawa Własności Intelektualnej”, która brzmi poważnie, ale formalnie to może być zwykła spółka jak każda inna.

Klucz socjotechniczny:

* autorytet i formalny ton mają obniżyć czujność
* presja czasu i konsekwencje prawne mają wymusić działanie

### 11.2. Dlaczego BitTorrent jest tu ważny: dwukierunkowość i „udostępnianie”

Prowadzący tłumaczy, że BitTorrent:

* nie jest tylko pobieraniem
* zwykle działa dwukierunkowo, czyli pobierając, jednocześnie udostępniasz fragmenty innym
* i to udostępnianie może być podstawą roszczeń

Prowadzący mówi, że sprawdzał sygnaturę i że policja rzeczywiście prowadziła dochodzenie. W jego narracji klucz jest taki:

* firma uruchamia machinę proceduralną
* policja zbiera dane
* potem dane mogą trafić do podmiotu wysyłającego pisma jako „gotowa lista”

[WSTAW: ZDJECIE_20]

To slajd z dalszą częścią pisma i pouczeniem, pokazujący, jak wygląda „opakowanie” proceduralne.

Wniosek dydaktyczny: prawo i procedury też mogą stać się wektorem ataku i źródłem danych.

---

## 12. Test uliczny z PESEL: jak pośpiech i rywalizacja wyłączają myślenie

Prowadzący puszcza fragment wideo, w którym:

* ludzie odmawiają podania PESEL wprost
* ale gdy pytanie jest zadane inaczej („czy potrafi pani szybko podać z pamięci?”) i wprowadza presję, część osób zaczyna podawać dane

Mechanizm psychologiczny, który prowadzący podkreśla:

* pośpiech
* zaskoczenie
* efekt rywalizacji
  powodują, że percepcja przestaje działać jak zwykle.

To prowadzi do ogólnej tezy: nikt nie jest w pełni odporny na socjotechnikę. Można tylko podnosić poprzeczkę, czyli trenować rozpoznawanie reguł wpływu.

---

## 13. Reguły socjotechniczne: zestaw narzędzi wpływu

Prowadzący mówi, że zebrał reguły, które można „dla zabawy” wychwytywać w komunikatach. Podkreśla też, że socjotechnika bywa celowa, ale bywa też podświadoma.

[WSTAW: ZDJECIE_21]

Na slajdzie są reguły:

### 13.1. Reguła wzajemności

Gdy ktoś daje ci przysługę, prezent, próbkę, pomoc, czujesz przymus odwdzięczenia się.
Przykład z wykładu: degustacje i promocje w marketach. Prowadzący żartobliwie mówi, że jak wyciągniesz rękę po poczęstunek, „przepadłeś”, bo pojawia się impuls i dopamina.

Jak się bronić:

* zauważyć, że prezent jest narzędziem wpływu, nie „czystą uprzejmością”
* dać sobie przerwę czasową przed decyzją
* nie mylić uprzejmości z zobowiązaniem do zakupu

### 13.2. Reguła konsekwencji

Jeśli się w coś zaangażujesz, dążysz do domknięcia celu, nawet gdy to przestaje być racjonalne.
Prowadzący mówi, że impuls aktywujący jest groźny, bo przy głębokim profilowaniu i długim oddziaływaniu człowiek wpada w „trans”, a dopiero potem orientuje się, że zrobił coś nielogicznego.

Jak się bronić:

* mieć punkty kontrolne: „czy ja nadal chcę tego samego, czy tylko domykam rozpoczętą akcję?”
* unikać decyzji, które wymagają wielu kroków pod presją (to klasyczny trick)

### 13.3. Reguła dowodu społecznego

Łatwiej ulegamy, gdy widzimy, że „inni tak robią”.
Prowadzący tłumaczy to ewolucyjnie: kiedyś na sawannie przeżywali ci, którzy uciekali z grupą.

W praktyce dziś: sondaże, rankingi, „najczęściej kupowane”, „dołącz do 2 mln użytkowników”.

Obrona:

* pamiętać, że popularność nie oznacza prawdy ani bezpieczeństwa
* sprawdzić źródło i dane, a nie tłum

### 13.4. Reguła sympatii

Jeśli kogoś lubimy, łatwiej spełniamy prośby.
Przykład: aktorzy i twarze w reklamach.

Obrona:

* oddzielić ocenę osoby od oceny oferty
* uważać na „miły konsultant” w rozmowie telefonicznej

### 13.5. Reguła autorytetu

Trudno sprzeciwić się komuś, kto jest „wyżej” lub wygląda na eksperta.
Prowadzący proponuje prostą metodę łamania autorytetu: zadawanie pytań, aż do uzgodnienia poziomu informacji.

Obrona:

* prosić o podstawy, źródła, szczegóły
* nie podejmować decyzji tylko dlatego, że ktoś brzmi pewnie

### 13.6. Reguła niedostępności i reguła wartości

Jeśli coś jest trudno dostępne, wydaje się bardziej wartościowe, nawet jeśli koszt wytworzenia był niski.
Przykłady: „ostatnie sztuki”, „limitowana edycja”, „tylko dziś”.

Obrona:

* sprawdzić, czy niedostępność jest realna czy sztucznie stworzona
* odroczyć decyzję i zobaczyć, czy „ostatnie sztuki” nie wracają jutro

---

## 14. Komunikacja niewerbalna i algorytmy: nie tylko słowa zdradzają człowieka

Prowadzący przechodzi do komunikacji interpersonalnej:

* werbalnej (słowa)
* niewerbalnej (gesty, mimika, kontakt wzrokowy, postawa)

[WSTAW: ZDJECIE_22]

To slajd definiujący komunikację interpersonalną i rozdzielający ją na werbalną i niewerbalną.

### 14.1. Co wchodzi w komunikację niewerbalną

Prowadzący wymienia:

* głos (intonacja, tempo, emocje)
* gesty
* wygląd
* zachowanie
* otoczenie
* chwilowe reakcje

I najważniejsze: algorytmy potrafią to interpretować.
Przykład z wykładu: kamerki są skierowane na twarz, a feedback z reakcji na treść może być analizowany.

[WSTAW: ZDJECIE_23]

Ten slajd pokazuje kontekst technologiczny: smartfon, analiza obrazu twarzy, interfejsy, a także sugestię, że systemy mogą łączyć wiele źródeł sygnału.

### 14.2. Emocje jako cel systemów rekomendacji i moderacji

Prowadzący mówi, że nie należy się dziwić treściom, które podbijają stan emocjonalny, bo:

* emocje są związane z reakcjami chemicznymi w mózgu
* algorytmy były trenowane na danych zachowań
* systemy potrafią identyfikować osoby „na granicy” i kierować je do pomocy

Podaje anegdoty:

* AI w telefonie, która po agresywnym zachowaniu użytkownika połączyła go z poradą w USA
* przykłady rozmów o Copilocie i innych modelach, które reagują na presję, krytykę, emocje

Wniosek prowadzącego: przyszłe ataki mogą iść nie w system, tylko w człowieka, przez sterowanie stanem emocjonalnym.

---

## 15. Czynnik ludzki: działania celowe i niecelowe, oraz „usuń człowieka z procesu, jeśli możesz”

Prowadzący dzieli czynnik ludzki na:

* działania celowe (ktoś robi coś świadomie)
* działania niecelowe (pomyłki, brak wiedzy, rutyna, nieuwaga)

I mówi, że jeśli da się usunąć człowieka z procesu bezpieczeństwa, to warto to zrobić. Szczególnie podkreśla działy HR i rekrutację:

* liczba certyfikatów nie oznacza odporności na manipulację
* cechy psychologiczne mogą być podatnością (np. zazdrość, impulsywność)
* osoba z odpowiednimi „ułomnościami” może stać się wektorem ataku

Prowadzący daje też osobisty przykład: kiedyś miał podatność, że lubił testować nowości, ale „wyleczył się” z bycia testerem dla producenta, wybierając świadomie alternatywy i nie biegnąc za kolejną wersją systemu.

---

## 16. Pokemon jako metafora taniego werbunku: gamifikacja jako narzędzie wywiadu

Prowadzący nazywa to swoim ulubionym slajdem:

* jak najtaniej zwerbować agenta?
* dać grę, w której zbierasz punkty za fotografowanie w lokalizacji
* człowiek, chcąc zdobyć punkty, sfotografuje miejsca, do których normalnie nikt nie ma dostępu
* i zrobi to „za darmo” w sensie realnych kosztów, bo nagrodą są wirtualne punkty

To jest mechanizm gamifikacji: motywowanie zachowań przez system nagród, które psychologicznie działają, choć materialnie kosztują niewiele.

---

## 17. Przypadki z banków: gdy błąd człowieka i błąd procesu stają się incydentem

Prowadzący wchodzi w serię przykładów, które mają pokazać, że bezpieczeństwo to praktyka i że drobne zaniedbania robią duże szkody.

### 17.1. „Pan Krzysztof” i ujawnienie adresów e-mail

Historia: pracownik banku wysyła maila do klientów, ale przez złe pole (np. DW/UDW) ujawnia wszystkim adresy wszystkich.

Prowadzący analizuje możliwe przyczyny:

* nowy pracownik bez szkolenia
* był na szkoleniu, ale nie uważał
* stary pracownik z przyzwyczajeniami z komunikacji wewnętrznej

I zadaje pytanie: kto winny?
Pada odpowiedź: informatyk też, bo serwer pocztowy powinien wymuszać bezpieczny tryb masowej wysyłki albo blokować ryzykowne pola.

Wniosek: to nie jest „wina jednej osoby”, tylko brak barier systemowych.

### 17.2. Phishing BZ WBK: klasyczny łańcuch ataku

[WSTAW: ZDJECIE_26]

Slajd pokazuje mail podszywający się pod bank, z linkiem ukrytym pod banerem. Prowadzący mówi, że odbiera pocztę jako tekst, żeby:

* nie ładować piksela śledzącego
* nie potwierdzać automatycznie otwarcia
* widzieć, co jest pod spodem linku

To jest praktyczna higiena bezpieczeństwa.

### 17.3. Trzy kroki kradzieży danych na fałszywej stronie banku

Prowadzący opisuje stronę skopiowaną z banku (łatwe, bo strona jest publiczna) i schemat:

1. login
2. hasło
3. dane karty (kiedyś, bez powszechnego 2FA, mogło przechodzić przy CVV)

Mówi też o praktyce zaklejania CVV i o tym, że dziś i tak często jest dodatkowe potwierdzenie.

### 17.4. Dlaczego ten atak mógł nie być „głównym celem”: ustawienia autoryzacji Przelew24

Prowadzący przytacza, że BZ WBK miał 2FA, więc sam login i hasło nie wystarczały. Klucz miał być gdzie indziej:

* wcześniej klienci zauważyli zmianę ustawień autoryzacji płatności Przelew24
* opcja „nie wymaga potwierdzenia” była możliwa do 10 000 zł
* ktoś źle zaprojektował lub źle zmigrował rekordy ustawień i ustawił domyślnie mniej bezpiecznie

[WSTAW: ZDJECIE_27]

To slajd z oświadczeniem banku o zmianie sposobu autoryzacji i limicie transakcji bez potwierdzenia.

Wniosek prowadzącego: brak staranności i wyobraźni projektowej tworzy podatność. Nawet jeśli „prawie wszystko działa”, jeden szczegół potrafi wywrócić bezpieczeństwo.

### 17.5. Tracker na zalogowanej stronie mBanku: niedopuszczalne ryzyko

Prowadzący pokazuje przypadek, gdzie na zalogowanej części banku pojawił się zewnętrzny tracker.

[WSTAW: ZDJECIE_28]

Na slajdzie widać elementy żądania do zewnętrznej domeny trackującej. Prowadzący mówi, że nic spoza serwera bankowego nie powinno znaleźć się w części zalogowanej.

[WSTAW: ZDJECIE_29]

Slajd pokazuje wyjaśnienie i przeprosiny, oraz opis ryzyka: zewnętrzny podmiot może dostać informacje o zachowaniu użytkownika, kontekście, a nawet wykorzystywać dane do segmentacji.

Prowadzący wiąże to z szerszym zjawiskiem: różne ceny i różne warunki dla różnych grup użytkowników w zależności od geolokalizacji lub profilu.

---

## 18. VPN i blokowanie trackerów: dlaczego to bywa skuteczne, ale psuje usługi

Prowadzący odpowiada na pytanie o skuteczność:

* blokowanie trackerów może zepsuć ładowanie strony
* serwisy streamingowe potrafią wymuszać wyłączenie adblocka
* Netflix i inne potrafią wykrywać wyjścia VPN i ograniczać działanie
* serwisy rządowe mogą blokować dostęp, jeśli nie da się potwierdzić „prawdziwego” kontekstu sieciowego

Prowadzący zwraca uwagę na „przecieki DNS”, np. gdy system operacyjny wysyła DNS bokiem mimo VPN, co psuje prywatność.

---

## 19. Przykład KNF: gdy brak szyfrowania i zła infrastruktura robią wektor infekcji

Prowadzący opisuje stary przypadek, gdzie serwis KNF miał problemy z bezpieczeństwem:

* pliki dla bankowców mogły być pobierane
* sesja dawała możliwość przekierowania przez serwery w Chinach
* plik mógł być infekowany po drodze i dopiero potem trafiał do pracownika banku

[WSTAW: ZDJECIE_30]

Na slajdzie widać przykład zainfekowanego kodu, skróty hash oraz adresy IP i potencjalnie złośliwe adresy serwerów.

To jest ważny przykład „łańcucha dostaw informacji”: nawet jeśli bank jest ostrożny, może paść ofiarą przez zaufany kanał pobierania.

---

## 20. Podatności i ich klasyfikacja: szeroki krajobraz zagrożeń

Prowadzący pokazuje slajd, który wygląda jak mapa kategorii incydentów i podatności.

[WSTAW: ZDJECIE_24]

Wykładowo chodzi o to, że zagrożenia są różnorodne:

* złośliwe oprogramowanie
* włamania do aplikacji
* spam, phishing
* nieuprawniony dostęp
* błędy konfiguracji
* naruszenia prawa
* awarie sprzętu i oprogramowania
* inżynieria społeczna
* szpiegostwo

To ma domknąć myśl: bezpieczeństwo nie jest jednym problemem, tylko zbiorem powiązanych ryzyk.

---

## 21. Personel sprzątający jako przykład: atak nie musi być „cyfrowy” na wejściu

Prowadzący mówi o klasycznym przykładzie:

* ktoś może zatrudnić się „poniżej kwalifikacji” jako sprzątający
* zrobić rekonesans: co leży na biurkach, jakie są stanowiska, czy komputery są odcięte
* dopiero potem wykonać właściwe działania

To jest argument za bezpieczeństwem fizycznym, polityką czystego biurka, blokowaniem stacji, kontrolą dostępu.

---

## 22. ISO 27001 i myślenie o ryzyku: aktywem jest informacja

Prowadzący przywołuje normę PN-ISO/IEC 27001 i diagram zależności ryzyka i informacji.
Kluczowa teza: aktywem jest informacja (dana). Ma wartość:

* dla firmy
* oraz na rynku zewnętrznym

Jeśli zespół bezpieczeństwa patrzy tylko na wartość „wewnętrzną”, może przegapić, że:

* dla atakującego dane są cenniejsze
* a firma może być najsłabszym ogniwem w łańcuchu ochrony

Prowadzący opisuje też ekonomię ataku:

* jeśli koszt złamania zabezpieczeń jest wyższy niż wartość danych, atakujący może wybrać inny cel
* wyjątek: atak celowy, gdzie motyw nie jest czysto finansowy

---

## 23. Ryzyko a giełda: przykład Santander i możliwy motyw finansowy

Prowadzący wspomina incydent z Santanderem i rozważa szerszy kontekst:

* potencjalne przejęcie, decyzje Komisji Europejskiej
* duży wolumen akcji
* możliwość wpływu na kurs i zysk nawet na niewielkim procencie wolumenu

To ma pokazać, że:

* czasem atak na klientów (nawet na 2 mln zł strat) może być tylko elementem większej gry
* informacja o incydencie może zostać „wyretuszowana” PR-owo

Wniosek: analiza ryzyka musi brać pod uwagę kontekst biznesowy i finansowy, nie tylko techniczny.

---

## 24. Zabezpieczenia warstwowe i model ISO/OSI: nie blokuj ryzyka tylko w jednym miejscu

Na końcu prowadzący przypomina o modelu ISO/OSI i 7 warstwach:

* mówi, że najłatwiej wdrażać bezpieczeństwo na warstwie aplikacji (warstwa 7)
* ale warto zabezpieczać też niżej
* bo zabezpieczenie tylko na jednej warstwie oznacza, że jedna podatność może wywołać incydent

To jest zasada „defense in depth” (obrona w głąb):

* nawet jeśli aplikacja ma zabezpieczenia, to transport, sieć, system operacyjny i konfiguracja też muszą być sensowne
* jeśli pęka jedno, nie powinno pęknąć wszystko

---

## 25. Zakończenie: tożsamość cyfrowa na smartfonie i co jeśli telefon zostanie skradziony

Prowadzący kończy pytaniem praktycznym:

* masz pełną tożsamość cyfrową na smartfonie
* smartfon został skradziony
* jaka jest procedura?

Pada przykład Apple: Find My i oznaczenie jako skradziony, blokada.
Pada przykład Android: zarządzanie przez konto Google, oznaczanie przez przeglądarkę na komputerze lub przez osobę trzecią, ale pojawia się problem: trzeba podać hasło.

Prowadzący prowadzi do wniosku:

* warto mieć drugi czynnik autoryzacji, oddzielny od telefonu
* bo zgubienie jednego urządzenia jest realne, ale zgubienie dwóch naraz jest trudniejsze
* rozważa nawet zegarek z eSIM, ale śmieszkuje o koszcie miesięcznym i kontraście z kosztami stresu

Sedno dydaktyczne: centralizowanie tożsamości w jednym urządzeniu zwiększa wygodę, ale podnosi stawkę incydentu. Dlatego projektując bezpieczeństwo (jako przyszła kadra techniczna) trzeba myśleć o procedurach awaryjnych i rozproszeniu czynników uwierzytelniania.

---

## Co dalej z notatką, żeby spełnić wymaganie objętości

Nie jestem w stanie zmieścić w jednym komunikacie tekstu o długości 40 000+ tokenów, bo pojedyncza odpowiedź ma ograniczony maksymalny rozmiar. W tej wiadomości dałem maksymalnie rozbudowaną, spójną notatkę z pełnym powiązaniem slajdów i transkrypcji, ale jeśli chcesz, mogę kontynuować i dopisać kolejne, jeszcze bardziej szczegółowe rozwinięcia (np. osobne, bardzo długie rozdziały o RTB, cookie syncing, DNS cookies, phishingu bankowym, modelu ryzyka ISO 27001, a także o procedurach po kradzieży urządzenia i dobrych praktykach).
