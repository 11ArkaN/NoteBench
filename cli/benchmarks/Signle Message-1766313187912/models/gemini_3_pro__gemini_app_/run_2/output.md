# Gemini 3 Pro (Gemini App) - Run 2

Token count: 6752
Word count: 2420
Character count: 18653

---

Oto szczegółowa, rozbudowana notatka z wykładu, opracowana tak, aby każda koncepcja była zrozumiała dla osoby bez wcześniejszej wiedzy technicznej. Notatka opiera się ściśle na transkrypcji, a wskazane slajdy służą do wizualizacji omawianych zagadnień.

---

# Kompleksowa notatka z wykładu: Big Data, Cyberbezpieczeństwo i Socjotechnika

## 1. Big Data i rola danych w nowoczesnej gospodarce

### Wprowadzenie do przetwarzania danych

Żyjemy w czasach, w których dostępne są ogromne ilości danych. Big Data to nie tylko "dużo informacji", ale przede wszystkim sposób ich wykorzystania do optymalizacji procesów. Podstawowym zastosowaniem tych zbiorów jest optymalizacja serwisów internetowych pod kątem **szybkości i responsywności**. Chodzi o to, aby użytkownik jak najszybciej uzyskiwał poszukiwane informacje.

[Image of: BIG DATA - przetwarzanie danych]
[Image of: Support Network or Outward Hub and Spoke Twitter Community Structure]

### Sprzężenie zwrotne (Feedback Loop) i pozycjonowanie produktu

Dane gromadzone od użytkowników (poprzez media społecznościowe, wyszukiwarki) tworzą pętlę sprzężenia zwrotnego. Jest to potężne narzędzie marketingowe i produkcyjne.

* **Testowanie produktów, które nie istnieją:** Firmy mogą stworzyć kampanię reklamową produktu, który fizycznie jeszcze nie powstał. Puszczając reklamę do sieci, bada się "feedback" z różnych źródeł (klikalność, zainteresowanie).
* **Decyzje biznesowe:** Na podstawie tego odzewu firma może podjąć decyzję o skali produkcji oraz – co kluczowe – ustalić cenę produktu, która może być różna w zależności od obszaru geograficznego (geolokalizacja).

### Cykl życia oprogramowania a dane

Żadne oprogramowanie w momencie wypuszczenia na rynek nie jest w 100% przetestowane i wolne od błędów – gdyby tak było, nigdy nie opuściłoby fazy produkcji.

* Produkt trafia do klienta "przetestowany na pewnym poziomie".
* Podatności i błędy (w tym te krytyczne, wpływające na bezpieczeństwo lub degradację sprzętu) ujawniają się w trakcie użytkowania.
* Zbieranie danych zwrotnych od użytkowników pozwala producentom na szybką reakcję i łatanie dziur (patchowanie).

### Wyszukiwanie obrazem

Współczesne wyszukiwarki (Google, Yandex) wykorzystują zaawansowane algorytmy do analizy treści wizualnych. Pozwalają one na:

* Indeksowanie obiektów znajdujących się na zdjęciach.
* Grupowanie podobnych obrazów.
* Wyszukiwanie informacji na podstawie wgranego zdjęcia (a nie tylko tekstu).

[Image of: BIG DATA - DARPA - algorytm przeszukiwania zdjec wg. cech]

---

## 2. Ewolucja systemów podatkowych i inwigilacja skarbowa

### Od kontroli fizycznej do czasu rzeczywistego

Systemy podatkowe przeszły ogromną ewolucję wymuszoną przez możliwości gromadzenia danych.

1. **Przeszłość:** Kontrole odbywały się rzadko, często w formie fizycznej weryfikacji papierów.
2. **JPK (Jednolity Plik Kontrolny):** Wprowadzono obowiązek przesyłania danych podatkowych w formie elektronicznej. Początkowo (ok. 5-6 lat temu) mankamentem było to, że JPK wysyłano raz na miesiąc. Uniemożliwiało to weryfikację w czasie rzeczywistym.
3. **KSeF (Krajowy System e-Faktur):** System docelowy (wdrażany sukcesywnie), w którym każda faktura w momencie "kliknięcia" (wystawienia) trafia do systemu Ministerstwa Finansów.

[Image of: Jednolity Plik Kontrolny Jednolity Plik Kontrolny - podmioty zobowiązane do stosowania]

### Cel uszczelniania systemu

Ministerstwo Finansów dąży do pełnego wglądu w przepływ towarów i usług. Dzięki analizie powiązań między fakturami, księgami rachunkowymi i wyciągami bankowymi, system może automatycznie wykrywać anomalie i luki podatkowe ("uszczelnianie VAT").

### Przyszłość: Dane jako waluta (Scenariusz "Czekolada")

Wykładowca przedstawia teoretyczny model (prognozę z przeszłości, która zaczyna się sprawdzać), w którym cena produktu zależy od profilu klienta i udostępnionych przez niego danych.

**Przykład Czekolady:**

* **Klient A (Uprzywilejowany/Sprzedał dane):** Kupuje czekoladę za **6 zł**.
* **Klient B (Anonimowy/Chroniący dane):** Kupuje tę samą czekoladę za **10 zł**.
* **Różnica:** 4 zł.

[Image of: BIG DATA - możliwości - jutro może zaskoczyć?]

**Interpretacja podatkowa (Zagrożenie):**
Jeżeli Klient A otrzymał zniżkę 4 zł w zamian za udostępnienie swoich danych (czyli "sprzedał" swoją prywatność), to de facto wykonał "pracę" lub transakcję sprzedaży danych.

* Ministerstwo Finansów może w przyszłości uznać, że te 4 zł to przychód, który należy opodatkować.
* Analiza paragonów (e-paragonów) w połączeniu z danymi o kliencie pozwoliłaby urzędnikom na wykrycie takich "ukrytych dochodów".

### E-paragon

Wprowadzenie e-paragonów to nie tylko wygoda, ale też potężne źródło danych dla banków, marketów i państwa. Dane o szczegółowych zakupach obywateli mają ogromną wartość handlową dla gigantów technologicznych (Big Tech).

[Image of: BIG DATA mozliwosci - jutro już jest dzisiaj?]

---

## 3. Handel danymi w Internecie i Real-Time Bidding (RTB)

### Użytkownik jako towar

Wchodząc na stronę internetową, nie jesteśmy tylko odbiorcą treści – stajemy się towarem. W momencie ładowania strony odbywa się **aukcja** naszego profilu.

### Proces 200 milisekund (Jak działa reklama w sieci)

Cały proces trwa około 200 milisekund (tyle czasu wystarczy komputerom na dogadanie się). Składa się z następujących elementów:

1. **Użytkownik wchodzi na stronę.**
2. **Broker danych:** Posiada profil użytkownika (zbudowany na podstawie historii przeglądania, ciasteczek, danych z formularzy).
3. **Aukcja (RTB - Real-Time Bidding):** Reklamodawcy licytują możliwość wyświetlenia reklamy temu konkretnemu użytkownikowi.
* Jeśli dopasowanie jest wysokie (np. szukałeś butów i reklamodawca sprzedaje buty) -> cena jest wyższa.
* Jeśli dopasowanie jest niskie -> cena spada.


4. **Wyświetlenie:** Zwycięzca aukcji wyświetla reklamę.

[Image of: 200 milisekund w sieci] *(Należy wstawić serię slajdów pokazującą schemat: Użytkownik -> Przeglądarka -> Serwer Reklam -> SSP -> Giełda -> DSP)*

[Image of: LICYTACJA NA GIEŁDZIE REKLAM (REAL-TIME BIDDING)]

### Profilowanie użytkownika

Dane przekazywane podczas aukcji obejmują m.in.:

* Identyfikator użytkownika.
* Płeć i rok urodzenia (często pozyskiwane, gdy użytkownik gdzieś się "wysypie" i poda prawdziwe dane).
* Numer IP i lokalizację.
* Historię wyszukiwania (co doprowadziło cię na stronę).

Kwoty za pojedyncze wyświetlenie są mikroskopijne (np. 0,005 dolara), ale przy milionach odsłon tworzą ogromny rynek.

[Image of: 210 milisekund w sieci]

### Synchronizacja Ciasteczek (Cookie Syncing)

Po zakończonej transakcji (aukcji) następuje synchronizacja danych między brokerem a reklamodawcą. Platformy wymieniają się informacjami, aby uaktualnić profil użytkownika ("Update jest ciągły").

* **Zalecenie:** Należy regularnie czyścić ciasteczka i zamykać karty w przeglądarce, aby przerywać ciągłość śledzenia.

[Image of: SYNCHRONIZOWANIE CIASTECZEK (COOKIE SYNCING/MATCHING)]

---

## 4. Mechanizmy śledzenia (Technikalia)

### Ciasteczka (Cookies) - nie tylko HTTP

Standardowo ciasteczka kojarzymy z protokołem HTTP (przeglądarki). Definiuje je dokument **RFC 6265** (wcześniej 2965).

[Image of: HTTP Cookie standaryzacja]

Jednak śledzenie odbywa się również na poziomie **DNS** (Domain Name System).

* Wpisując nazwę strony (np. onet.pl) zamiast adresu IP, korzystamy z serwera DNS.
* Serwery DNS mogą osadzać własne "ciasteczka" (identyfikatory) w zapytaniach, co pozwala na śledzenie ruchu użytkownika niezależnie od przeglądarki.

[Image of: DNS Cookie]

### Piksel śledzący (Tracking Pixel)

Jest to niewidoczny dla oka element graficzny umieszczony na stronie internetowej, służący do telemetrii (zbierania danych).

* **Forma:** Obrazek GIF o rozmiarze 1x1 piksel.
* **Waga:** Zazwyczaj 44 bajty (standard nagłówka GIF 89a).
* **Działanie:** Kiedy przeglądarka pobiera ten obrazek, serwer odnotowuje adres IP użytkownika, czas wejścia, rodzaj przeglądarki i stronę, z której nastąpiło wywołanie.
* **Przykład z "Niebezpiecznika":** Wykładowca pokazał przykład ze strony *Niebezpiecznik.pl*, która (mimo zajmowania się bezpieczeństwem) również posiadała zaszyty taki mechanizm śledzący (np. piksel Facebooka), raportujący wizyty użytkowników do zewnętrznych podmiotów.

[Image of: [https://www.facebook.com/tr/](https://www.facebook.com/tr/)?] *(Slajd pokazujący kod źródłowy z pikselem trackującym)*

---

## 5. Wywiad gospodarczy i profilowanie pracowników

Dzięki Big Data i mechanizmom śledzącym (takim jak wspomniane piksele), możliwe jest odtwarzanie tego, czym zajmuje się dana firma, poprzez analizę zachowań jej pracowników.

* Pracownicy szukają rozwiązań problemów w Internecie (fora, dokumentacje).
* Analizując ruch sieciowy grupy pracowników, można zrekonstruować projekty, nad którymi pracują (nawet te tajne).
* Jest to tańsza i prostsza metoda wywiadu gospodarczego niż klasyczne szpiegostwo (wysyłanie "kreta").

---

## 6. Śledzenie w serwisach publicznych (Raport 2019)

Wykładowca przywołuje raport (prawdopodobnie inicjatywa francuska), który badał obecność trackerów (skryptów śledzących) na stronach rządowych i publicznych w Europie.

* **Problem:** Serwisy finansowane z podatków (publiczne) posiadają wpięte trackery komercyjnych firm (Google, Facebook itp.).
* **Konsekwencja:** Obywatele są profilowani podczas korzystania z usług państwowych, a dane te trafiają do prywatnych gigantów.
* **Wrażliwe dane:** Raport wykazał, że śledzenie odbywało się na stronach dotyczących bardzo intymnych sfer:
* HIV / AIDS
* Ciąża i aborcja
* Choroby psychiczne
* Alkoholizm
* Nowotwory


* **Wniosek:** Użytkownik szukający pomocy w depresji czy chorobie jest profilowany, a informacja o jego stanie zdrowia staje się towarem reklamowym.

[Image of: Siec - serwisy w sieci] *(Slajd z tabelą pokazującą kategorie stron: HIV, Ciąża, Choroby psychiczne)*
[Image of: Cooklebot] *(Lista firm śledzących)*

---

## 7. Socjotechnika (Inżynieria społeczna)

Socjotechnika to atak na człowieka, a nie na technologię. Jest to najsłabsze ogniwo bezpieczeństwa. Metody ewoluowały (listy -> e-maile -> telefony -> wideo/deepfake), ale mechanizmy psychologiczne pozostają te same.

### Studium przypadku: Lex Superior (Szantaż prawami autorskimi)

Firma wysyłała pisma (fizyczne listy) do użytkowników sieci BitTorrent.

* **Treść:** Wezwanie do zapłaty (ugody) za rzekome udostępnianie filmów porno lub innych treści chronionych prawem autorskim.
* **Mechanizm:**
1. Firma sama udostępniała plik w sieci BitTorrent (honeypot).
2. Zbierała adresy IP osób pobierających (BitTorrent wysyła dane też przy pobieraniu).
3. Zgłaszała sprawę na policję (wymuszając na policji ustalenie danych osobowych właścicieli łączy).
4. Jako strona w postępowaniu uzyskiwała dostęp do akt (i danych osobowych).
5. Wysyłała pisma z żądaniem zapłaty (np. 750 zł) pod groźbą sprawy sądowej.


* **Elementy socjotechniczne w piśmie:**
* **Nazwa:** "Kancelaria Prawa Własności Intelektualnej LEX SUPERIOR" – brzmiąca poważnie, "dźwiękonaśladowcza" struktura, choć to zwykła spółka z o.o.
* **Presja czasu:** Termin 7 dni.
* **Zastraszanie:** Groźba kary pozbawienia wolności, sygnatury akt policyjnych (prawdziwe!).



[Image of: SOCJOTECHNIKA - zagadnienia podstawowe] *(Slajd z pismem Lex Superior)*

### Reguły wywierania wpływu (wg Cialdiniego)

Ataki socjotechniczne bazują na wyłączeniu logicznego myślenia poprzez emocje lub automatyzmy.

1. **Reguła Wzajemności:** Jeśli ktoś nam coś dał (prezent, darmową próbkę), czujemy nieodpartą chęć odwdzięczenia się.
2. **Reguła Konsekwencji:** Jeśli już się w coś zaangażowaliśmy (np. powiedzieliśmy "A"), dążymy do zrobienia "B", nawet wbrew logice. Kluczowy jest "impuls aktywujący".
3. **Reguła Dowodu Społecznego:** Robimy to, co inni ("wszyscy uciekają, to ja też"). Ewolucyjna pozostałość (na sawannie ten, kto nie uciekał z grupą przed lwem, nie przekazywał genów).
4. **Reguła Sympatii:** Chętniej ulegamy osobom, które lubimy (dlatego w reklamach grają znani aktorzy).
5. **Reguła Autorytetu:** Trudno sprzeciwić się komuś, kto wygląda na eksperta, lekarza, policjanta.
* *Obrona:* Zadawanie pytań. Pytania zmuszają do przejścia na poziom merytoryczny i łamią aurę autorytetu.


6. **Reguła Niedostępności / Wartości:** To, co rzadkie lub trudno dostępne, wydaje nam się bardziej wartościowe.

[Image of: Fundamentalne reguly socjotechniczne]

### Eksperyment uliczny (PESEL)

Wykładowca opisuje eksperyment (wideo), w którym dziennikarz prosi przechodniów o podanie numeru PESEL.

* Przy pytaniu wprost: ludzie odmawiają.
* Przy zastosowaniu socjotechniki (pośpiech, rywalizacja "kto szybciej zapamięta", zaskoczenie): ludzie podają PESEL z pamięci, nie zastanawiając się nad zagrożeniem.

---

## 8. Komunikacja niewerbalna i AI

Komunikacja to nie tylko słowa (werbalna), ale też gesty, mimika, ton głosu (niewerbalna).

* **Zagrożenie:** Algorytmy AI potrafią analizować komunikację niewerbalną przez kamerki internetowe i mikrofony.
* **Analiza emocji:** Systemy potrafią wykryć stres, agresję, radość.
* **Przykład:** AI w samochodzie, która po wykryciu agresji słownej kierowcy połączyła go z linią pomocy psychologicznej (zamiast kontynuować rozmowę).
* **Przyszłość:** Profilowanie psychologiczne pracowników w celu ataku spersonalizowanego (wywołanie określonej reakcji chemicznej w mózgu).

[Image of: Komunikacja niewerbalna]

---

## 9. Podatności i czynnik ludzki (Human Factor)

Podatność może wystąpić w trzech obszarach:

1. **Technologia** (błąd w kodzie).
2. **Procedura** (prawo, regulamin).
3. **Człowiek** (najtrudniejszy do zabezpieczenia).

[Image of: 1.1.1- wirus] *(Drzewo klasyfikacji zagrożeń)*

### Zarządzanie czynnikiem ludzkim

Ludzie są nieprzewidywalni. Jeśli da się wyeliminować człowieka z procesu bezpieczeństwa – należy to zrobić.

* **Rola HR:** Działy kadr muszą rozumieć, że świetny fachowiec (dużo certyfikatów) może nie nadawać się do pracy w bezpieczeństwie ze względu na cechy charakteru (np. zazdrość, chęć zemsty, podatność na manipulację).
* **Teoria "Pokemon GO":** Wykładowca pół-żartem sugeruje, że gra Pokemon GO mogła być idealnym narzędziem wywiadowczym. Gracze (zwerbowani "agenci" za wirtualne punkty) wchodzili z kamerami w miejsca niedostępne dla Google Street View, fotografując wnętrza firm i prywatnych posesji.

[Image of: - zarządzanie czynnikiem ludzkim z przymrużeniem oka] *(Profile: Aktualizator, Antysystemowy anarchista itp.)*

---

## 10. Wpadki i incydenty (Case Studies)

### Idea Bank i Pan Krzysztof

Błąd ludzki. Pracownik wysłał maila do klientów, wpisując wszystkie adresy w pole "Do" (zamiast ukrytego "UDW"). Wszyscy klienci zobaczyli nawzajem swoje adresy.

* **Wina:** Zarówno pracownika (brak wiedzy/nieuwaga), jak i informatyków (brak blokady systemowej na wysyłkę do zbyt wielu odbiorców w polu jawnym).

### BZ WBK (obecnie Santander) - Phishing i Błąd Konfiguracji

1. **Atak Phishingowy (2016):** Klienci dostali maila o blokadzie konta. Strona fałszywa wyłudzała login, hasło, a w kolejnych krokach dane karty kredytowej i kod CVV. Wtedy (2016) brak 2FA (dwuskładnikowego uwierzytelniania) dla kart pozwalał na kradzież pieniędzy samym kodem CVV.
[Image of: Ostrzeżenie ze strony httpstaniebezpiecznik.pl data 11-05-2016]
2. **Błąd "Przelew24" (2015/2016):** Bank zmienił system. Nowa funkcja (płatności bez SMS do 10 000 zł) domyślnie została włączona lub źle skonfigurowana ("Nie wymagaj potwierdzenia").
* Informatyk prawdopodobnie "źle policzył pola" w bazie danych lub chciał "ułatwić życie" klientom, wyłączając zabezpieczenia domyślnie.
* Odpowiedź banku na reklamacje była kuriozalna: twierdzili, że to "ułatwienie", o którym informowali na blogu.
[Image of: Ostrzeżenie ze strony https:/niebezpiecznik.pl - data 03-03-2016]



### mBank i Tracker Gemius

W serwisie transakcyjnym (po zalogowaniu!) znaleziono skrypt śledzący firmy Gemius (`get.2u.pl`).

* **Zasada:** W strefie bezpiecznej (po zalogowaniu do banku) nie ma prawa znajdować się żaden kod zewnętrzny.
* **Ryzyko:** Firma trzecia mogłaby teoretycznie poznać saldo klienta i profilować go pod kątem zamożności (np. różnicowanie cen w sklepach internetowych w zależności od stanu konta).

[Image of: Skrypt z fazy post-produkcyjnej ?]

### KNF (Komisja Nadzoru Finansowego) - Infekcja

Serwer KNF został zainfekowany. Pracownicy banków wchodzili na stronę nadzoru, aby pobrać oficjalne wytyczne.

* **Atak:** Złośliwy kod przekierowywał ruch przez serwery w Chinach, infekując komputery bankowców.
* **Wniosek:** Nawet regulator rynku może stać się źródłem zagrożenia.

[Image of: Przyczyny, konsekwencje, wpadki...] *(Kod infekcji strony KNF)*

---

## 11. Podstawy zarządzania bezpieczeństwem

### Analiza Ryzyka (Norma PN-ISO/IEC 27001)

Podstawą bezpieczeństwa jest zrozumienie relacji między elementami:

1. **Aktywo (Informacja/Wartość):** To, co chronimy. Musimy znać jego wartość nie tylko dla nas, ale i rynkową (dla złodzieja).
2. **Zagrożenie:** Coś, co może wykorzystać słabość.
3. **Podatność:** Słabość systemu/człowieka.
4. **Ryzyko:** Prawdopodobieństwo wystąpienia zdarzenia.
5. **Zabezpieczenie:** Redukuje ryzyko.

*Zasada:* Jeśli koszt zabezpieczenia przewyższa wartość informacji, a atak jest nieopłacalny (koszt ataku > zysk), to teoretycznie jesteśmy bezpieczni (chyba że atak jest celowy/polityczny, wtedy ekonomia nie gra roli).

[Image of: Bezpieczeństwo: normy i zalecenia]

### Model ISO/OSI a bezpieczeństwo

Zabezpieczenia należy stosować warstwowo (Defense in Depth).

* Najłatwiej wdrożyć bezpieczeństwo na warstwie **7 (Aplikacji)**.
* Należy jednak pamiętać o niższych warstwach modelu ISO/OSI, aby pojedyncza luka nie położyła całego systemu.

[Image of: Rozmieszczenie usług z zakresu] *(Tabela usług ochrony na warstwach ISO/OSI)*

---

## 12. Bezpieczeństwo mobilne (Zakończenie)

Wykładowca poruszył temat kradzieży tożsamości cyfrowej wraz ze smartfonem.

* **Problem:** Jak zablokować skradziony telefon?
* **Rozwiązania:**
* "Find My iPhone" (Apple) / "Find My Device" (Android).
* Problemem jest logowanie się do tych usług z innego urządzenia (często wymaga 2FA, który przychodzi... na skradziony telefon).


* **Sugestia:** Posiadanie smartwatcha z eSIM, który jest niezależnym urządzeniem i pozwala na zablokowanie telefonu nawet po jego utracie (koszt ok. 9 zł/miesięcznie – "cena dwóch piw").