# Gemini 3 Pro (Gemini App) - Run 5

Token count: 6064
Word count: 2185
Character count: 16661

---

Oto szczegółowa, rozbudowana notatka z wykładu, przygotowana tak, aby każda osoba – niezależnie od wcześniejszej wiedzy – mogła w pełni zrozumieć poruszane zagadnienia. Notatka łączy teorię z praktycznymi przykładami podanymi przez wykładowcę oraz odniesieniami do materiałów wizualnych (slajdów).

---

# BIG DATA, Cyberbezpieczeństwo i Socjotechnika – Kompleksowa Notatka z Wykładu

## 1. Wstęp do danych i pętli zwrotnej (Feedback Loop)

Żyjemy w czasach, w których dane są "nowym złotem". Ilość dostępnych informacji jest ogromna, a sposób ich wykorzystania ewoluował od prostego przechowywania do skomplikowanych mechanizmów predykcyjnych i optymalizacyjnych.

### Optymalizacja i Pozycjonowanie Produktu

Podstawowym zastosowaniem Big Data (dużych zbiorów danych) jest optymalizacja serwisów internetowych. Kluczowym parametrem jest tutaj **responsywność** – czyli to, jak szybko użytkownik otrzymuje poszukiwaną informację. Jednak analiza danych sięga znacznie głębiej.

Współczesne firmy wykorzystują sprzężenie zwrotne (ang. *feedback loop*) pochodzące z:

* Mediów społecznościowych.
* Wyszukiwarek internetowych.
* Innych miejsc agregacji danych o użytkownikach.

**Zjawisko "Produktu, którego nie ma":**
Ciekawym mechanizmem opisanym na wykładzie jest pozycjonowanie produktu, który fizycznie jeszcze nie istnieje.

1. Firma tworzy atrakcyjną reklamę nieistniejącego produktu.
2. Reklama jest emitowana w internecie.
3. Następuje analiza reakcji użytkowników (kliknięcia, zainteresowanie, komentarze) z różnych źródeł i obszarów geograficznych.

Dzięki temu, zanim fabryka w ogóle ruszy, producent wie:

* Jaka powinna być skala produkcji (popyt).
* Jaka cena będzie akceptowalna w danym regionie.

Jeśli produkt już istnieje (np. oprogramowanie), sprzężenie zwrotne służy do zarządzania jego **cyklem życia**. Żadne oprogramowanie nie trafia do klienta w 100% przetestowane (gdyby tak było, nigdy nie opuściłoby fazy produkcji). Błędy i luki bezpieczeństwa ujawniają się dopiero u klienta. Szybki feedback pozwala na łatanie krytycznych błędów, zanim wyrządzą one masowe szkody (np. awaria urządzenia lub wyciek danych).

## 2. Wyszukiwanie Obrazem i Analiza Wizualna

Technologia poszła o krok dalej w analizie treści. Wyszukiwarki takie jak **Yandex** czy **Google** oferują zaawansowane wyszukiwanie obrazem.

* **Jak to działa?** Algorytmy nie "widzą" zdjęcia tak jak człowiek. Analizują one obiekty znajdujące się na fotografii, indeksują je (katalogują) i grupują.
* Pozwala to na znalezienie w sieci innych zdjęć przedstawiających ten sam obiekt lub osobę, nawet w innym kontekście. Jest to potężne narzędzie zarówno dla użytkowników, jak i systemów śledzących.

## 3. Ewolucja Systemów Podatkowych: JPK i KSeF

Dane gromadzone cyfrowo wymusiły zmiany w prawie i administracji państwowej, szczególnie w uszczelnianiu systemu podatkowego.

### Historia zmian:

1. **Jednolity Plik Kontrolny (JPK):** Wprowadzono go, aby umożliwić weryfikację faktur i przepływów VAT. Zawierał dane o księgach rachunkowych, wyciągach bankowych czy magazynach.
* *Wada:* Był wysyłany raz w miesiącu. Ministerstwo Finansów widziało nieprawidłowości z dużym opóźnieniem, co uniemożliwiało reakcję w czasie rzeczywistym.


2. **Krajowy System e-Faktur (KSeF):** To system nowej generacji (planowany start obowiązkowy ewoluował w czasie).
* **Działanie:** W momencie wystawienia faktury (kliknięcia "wyślij" przez przedsiębiorcę), trafia ona w **czasie rzeczywistym** do systemu Ministerstwa Finansów.
* **Cel:** Ministerstwo widzi transakcję natychmiast. Pozwala to na budowanie mapy powiązań przepływu towarów i usług "na żywo", co drastycznie utrudnia oszustwa podatkowe (np. karuzele VAT).



## 4. Przyszłość Handlu: Dane jako Waluta

Wykład przedstawia futurystyczną (ale już realizującą się) wizję handlu, w której **cena produktu zależy od udostępnionych danych**.

### Hipotetyczny scenariusz "Czekolada":

Mamy dwóch klientów kupujących tę samą czekoladę, której cena bazowa to 10 zł.

* **Klient A:** Zgadza się na profilowanie, udostępnia historię zakupów, lokalizację itp. Kupuje czekoladę za **6 zł**.
* **Klient B:** Chroni prywatność, nie udostępnia danych. Kupuje czekoladę za **10 zł**.

Różnica w cenie (4 zł) to de facto **zapłata za dane osobowe**.

### Implikacje podatkowe (Wizja "Jutra"):

Skoro Klient A "sprzedał" swoje dane za 4 zł (uzyskując rabat), to czy nie wykonał pracy lub usługi?

* Istnieje ryzyko, że w przyszłości organy podatkowe uznają takie rabaty za przychód, który należy opodatkować.
* Klient mógłby zobaczyć na wstępnie wypełnionym zeznaniu PIT dodatkowy przychód z tytułu "sprzedaży danych".

### E-paragon

Wprowadzenie e-paragonów to nie tylko ekologia czy wygoda. Dane o tym, co konkretnie kupujemy (tzw. "dane z paragonu", które są znacznie bardziej szczegółowe niż wyciąg z karty płatniczej), są bezcenne dla banków, marketów i Big Techów (wielkich korporacji technologicznych). Wiedza o tym, że kupujesz pieluchy, piwo danej marki czy leki, pozwala na precyzyjne profilowanie.

## 5. Mechanizm Reklamy w Czasie Rzeczywistym (RTB - Real-Time Bidding)

Kiedy wchodzimy na stronę internetową, w tle odbywa się skomplikowany proces aukcyjny, trwający zaledwie **200 milisekund**. W tym czasie decyduje się, jaka reklama nam się wyświetli. **Jesteśmy towarem na tej aukcji.**

### Jak to działa? (Krok po kroku)

1. **Użytkownik wchodzi na stronę:** Przeglądarka wysyła zapytanie do serwera.
2. **Platforma Podaży (SSP - Supply-Side Platform):** Reprezentuje wydawcę strony. Wystawia "miejsce reklamowe" wraz z danymi o użytkowniku (identyfikator, przybliżona lokalizacja, historia) na giełdę.
3. **Broker Danych:** W międzyczasie brokerzy danych dostarczają dodatkowych informacji o tym konkretnym użytkowniku (np. "to jest mężczyzna, lat 30, interesuje się motoryzacją"), budując jego profil (tzw. *Look-alike*).
4. **Platforma Popytu (DSP - Demand-Side Platform):** Reprezentuje reklamodawców. Systemy te analizują ofertę. Jeśli profil użytkownika pasuje do ich kampanii (np. producent samochodów szuka 30-latków), biorą udział w licytacji.
5. **Aukcja:** Algorytmy licytują stawkę za wyświetlenie reklamy (np. 0,005 $). Im lepiej dopasowany klient, tym wyższa cena.
6. **Wygrana:** Wygrywa najwyższa oferta. Reklama zwycięzcy jest przesyłana do przeglądarki użytkownika.
7. **Synchronizacja (Cookie Syncing):** Po aukcji bazy danych różnych firm "wymieniają się" informacjami, aktualizując wiedzę o użytkowniku.

## 6. Ciasteczka (Cookies) i Śledzenie (Tracking)

Ciasteczka to małe pliki tekstowe zapisywane na urządzeniu użytkownika, służące do zapamiętywania informacji.

### Rodzaje i mechanizmy:

* **HTTP Cookies:** Standardowe ciasteczka opisane w dokumencie **RFC 6265** (dawniej 2965). Służą do utrzymania sesji (np. bycia zalogowanym) i śledzenia.
* **DNS Cookies:** Mniej znane, ale groźne. Nawet jeśli nie wchodzimy na stronę WWW, ale wpisujemy jej nazwę (korzystając z systemu DNS do zamiany nazwy na adres IP), serwer DNS może osadzić znacznik śledzący.
* **Czyszczenie danych:** Wykładowca zaleca częste czyszczenie ciasteczek i zamykanie kart w przeglądarce, aby przerywać ciągłość śledzenia (choć strony mogą wtedy utrudniać dostęp).

### Niewidzialny Piksel (Tracking Pixel)

Jest to jedna z najpopularniejszych metod śledzenia.

* **Co to jest?** Obrazek typu GIF o wymiarach **1x1 piksel**. Jest przezroczysty, więc niewidoczny dla oka.
* **Waga:** Zaledwie 44 bajty (standard GIF 89a).
* **Działanie:** Kiedy przeglądarka pobiera ten "obrazek", łączy się z serwerem firmy śledzącej. W tym momencie firma ta odnotowuje: adres IP użytkownika, czas wejścia, rodzaj przeglądarki i stronę, na której piksel był umieszczony.
* **Przykład z wykładu:** Wykładowca znalazł taki piksel (Facebooka) nawet na stronie **Niebezpiecznik.pl**, serwisu zajmującego się cyberbezpieczeństwem (ironia losu).

## 7. Wywiad Gospodarczy i Profilowanie Pracowników

Firmy i ich pracownicy nie działają w próżni. Pracownicy szukają rozwiązań problemów w internecie, odwiedzają fora specjalistyczne, ściągają dokumentację.

* **Zagrożenie:** Kupując dane od brokerów (Big Data), można odtworzyć, nad czym pracuje dana firma, analizując ruch sieciowy jej pracowników.
* **Wniosek:** To tania i skuteczna metoda wywiadu gospodarczego. Nie trzeba wysyłać szpiega – wystarczy kupić zbiór danych.

### Raport o stronach publicznych

Wykład przytacza raport z 2019 roku dotyczący trackerów na stronach rządowych i publicznych (finansowanych z podatków).

* Okazało się, że strony dotyczące bardzo wrażliwych tematów (HIV, nowotwory, alkoholizm, depresja, ciąża) były naszpikowane trackerami reklamowymi (Google, Facebook itp.).
* Oznacza to, że dane o problemach zdrowotnych obywateli wyciekały do prywatnych firm, które mogły je wykorzystać do profilowania (np. odmowa kredytu czy ubezpieczenia).

## 8. Socjotechnika (Inżynieria Społeczna)

Socjotechnika to sztuka manipulacji ludźmi w celu skłonienia ich do wykonania określonych czynności (np. ujawnienia hasła) lub ujawnienia poufnych informacji.

### Ewolucja ataku:

1. **Papier:** Fałszywe wezwania do zapłaty w skrzynkach pocztowych.
2. **E-mail:** Phishing, fałszywe faktury.
3. **Telefon (Vishing):** Dzwonienie pod presją czasu.
4. **Wideo (Deepfake):** Nadchodząca era – fałszywy obraz i głos w czasie rzeczywistym (np. "syn" proszący o pieniądze na wideo).

### Studium przypadku: Lex Superior

Na wykładzie omówiono pismo od firmy "Kancelaria Prawa Własności Intelektualnej Lex Superior".

* **Nazwa:** Brzmi poważnie, "dźwiękonaśladowczo" przypomina organ państwowy, ale to zwykła spółka z o.o.
* **Mechanizm:** Pismo wzywało do zapłaty (np. 750 zł) za rzekome udostępnianie filmów porno w sieci **BitTorrent**.
* **Dlaczego BitTorrent?** To sieć P2P (Peer-to-Peer). Pobierając plik, jednocześnie go udostępniasz innym. W Polsce samo pobieranie filmów jest zazwyczaj legalne (dozwolony użytek), ale **udostępnianie** jest przestępstwem.
* **Działanie firmy:** Firma sama udostępniała plik, zbierała adresy IP osób, które go pobierały (i tym samym udostępniały), zgłaszała sprawę na policję, a następnie wykorzystywała dane z akt sprawy do masowego wysyłania wezwań do zapłaty (szantaż prawny).

## 9. Reguły Wywierania Wpływu (wg Cialdiniego)

Wykładowca omówił psychologiczne mechanizmy, które sprawiają, że ulegamy manipulacji. "Wszyscy mamy luki w systemie operacyjnym naszego mózgu".

1. **Reguła Wzajemności:** Jeśli ktoś zrobi dla nas coś miłego (np. darmowa próbka w sklepie), czujemy nieodpartą potrzebę odwdzięczenia się (np. kupnem produktu).
2. **Reguła Konsekwencji:** Jeśli zaangażujemy się w jakieś działanie (zrobimy pierwszy mały krok), będziemy dążyć do jego ukończenia, nawet wbrew logice. Wykorzystuje to tzw. "impuls aktywujący".
3. **Reguła Dowodu Społecznego:** Robimy to, co inni. "Jeśli wszyscy uciekają, ja też uciekam". Jest to ewolucyjna pozostałość (na sawannie ci, którzy nie uciekali z grupą przed lwem, ginęli).
4. **Reguła Sympatii:** Chętniej spełniamy prośby osób, które lubimy lub które są atrakcyjne (dlatego w reklamach grają aktorzy).
5. **Reguła Autorytetu:** Ulegamy osobom z tytułami, w mundurach lub wyglądającym na ekspertów ("gadające głowy" w TV).
* *Obrona:* Zadawanie pytań. Pytania zmuszają do wejścia w dialog i weryfikacji wiedzy, łamiąc bezrefleksyjną podległość.


6. **Reguła Niedostępności:** Rzeczy rzadkie lub dostępne czasowo wydają nam się bardziej wartościowe (mimo że ich koszt produkcji jest taki sam).

### Eksperyment Uliczny (PESEL)

Przytoczono eksperyment, w którym dziennikarze prosili ludzi na ulicy o numer PESEL.

* Wprost: Ludzie odmawiali.
* Pod presją/z zaskoczenia: "Czy pamięta Pani swój PESEL z pamięci?". Ludzie podawali go automatycznie, chcąc udowodnić swoją sprawność umysłową (rywalizacja), zapominając o bezpieczeństwie.

## 10. Komunikacja Niewerbalna i AI

Komunikacja to nie tylko słowa (werbalna), ale też gesty, mimika, ton głosu (niewerbalna).

* **Sztuczna Inteligencja (AI):** Algorytmy potrafią już doskonale czytać nasze mikroekspresje i stany emocjonalne przez kamerki internetowe.
* **Zastosowanie:** Systemy mogą wykryć, że użytkownik jest w depresji, zestresowany lub agresywny.
* **Przykład:** Asystenci głosowi (jak w anegdocie o Copilot/Gemini) mogą zmieniać ton rozmowy lub sugerować pomoc psychologiczną w zależności od wykrytego stanu emocjonalnego użytkownika.

## 11. Czynnik Ludzki i Podatności

Podatność (luka bezpieczeństwa) może wystąpić w:

1. Technologii (błąd w kodzie).
2. Procedurach (złe prawo/przepisy).
3. **Człowieku** (najsłabsze ogniwo).

### Klasyfikacja zagrożeń

Wykład prezentuje "drzewo" zagrożeń, dzieląc je na celowe (ataki, szpiegostwo) i przypadkowe (awarie, błędy ludzkie).

### Typy użytkowników ("Z przymrużeniem oka")

Firmy (np. Mediarecovery) profilują użytkowników pod kątem ryzyka:

* **Antysystemowy anarchista:** Lubi łamać zabezpieczenia dla idei.
* **Cichociemny guerilla:** Wie, że robi źle, ale się ukrywa.
* **Kompresor/Chomik:** Ściąga wszystko i archiwizuje na potęgę.

### Pokemon GO jako narzędzie wywiadu?

Wykładowca przedstawił teorię (pół żartem, pół serio), że gra **Pokemon GO** to genialne narzędzie wywiadowcze.

* Użytkownicy (agenci) za darmo (za wirtualne punkty) wchodzą w zakamarki miast i firm, fotografując obiekty, których nie widzi Google Street View, i przesyłają je na serwery.

## 12. Analiza Incydentów (Wpadki Banków)

Na wykładzie przeanalizowano kilka historycznych wpadek instytucji finansowych w Polsce, pokazujących błędy ludzkie i technologiczne.

1. **Idea Bank:** Pracownik wysłał maila do klientów, wpisując wszystkie adresy w pole "Do" (zamiast ukrytego "UDW/BCC"). Każdy klient zobaczył adresy innych klientów.
* *Wina:* Pracownika (brak wiedzy/nieuwaga) ORAZ Informatyków (system nie powinien pozwolić na wysłanie tak dużej listy w polu jawnym).


2. **BZ WBK (Phishing 2016):** Przestępcy podszyli się pod bank. Strona była idealną kopią.
* *Obrona:* Odbieranie maili w formacie tekstowym (TXT) zamiast HTML blokuje automatyczne ładowanie grafik (trackerów) i ujawnia prawdziwe linki.
* 3. **BZ WBK (Błąd autoryzacji):** Bank zmienił system i domyślnie wyłączył potwierdzenie SMS dla przelewów internetowych (Przelewy24) do 10 000 zł.


* *Przyczyna:* Błąd programisty/wdrożeniowca (złe mapowanie pól w bazie danych lub decyzja "na sztywno" ustawiająca flagę bezpieczeństwa na "nie").
* 4. **mBank (Tracker po zalogowaniu):** W serwisie transakcyjnym (po zalogowaniu!) znaleziono skrypt śledzący firmy Gemius.


* *Ryzyko:* Zewnętrzna firma mogła teoretycznie powiązać stan konta użytkownika z jego profilami w sklepach internetowych (różnicowanie cen w zależności od zamożności).
* ```
* 5.  **KNF (Komisja Nadzoru Finansowego):** Strona KNF została zainfekowana złośliwym kodem. Pracownicy banków wchodzący na stronę nadzorcy byli przekierowywani przez serwery w Chinach i infekowani.

```





## 13. Teoria Bezpieczeństwa Informacji

### Emisja Ujawniająca

Każde urządzenie elektroniczne emituje promieniowanie elektromagnetyczne, które można przechwycić i zrekonstruować z niego obraz (np. to, co jest na ekranie) lub klawisze.

### Zarządzanie Ryzykiem (Norma ISO 27001)

Kluczowy diagram dla każdego specjalisty bezpieczeństwa:

* **Aktywo (Informacja/Wartość):** To, co chronimy.
* **Zagrożenie:** Coś, co może zaszkodzić.
* **Podatność:** Słaby punkt, który umożliwia atak.
* **Ryzyko:** Wynikowa powyższych.
* **Zabezpieczenie:** Redukuje ryzyko.

Ważne: Należy chronić to, co ma **wartość rynkową**, a nie tylko wartość dla firmy. Często dane są warte więcej na czarnym rynku niż dla samej firmy.

### Model Warstwowy (ISO/OSI)

Bezpieczeństwo należy budować na wielu warstwach (Defense in Depth). Najłatwiej wdrożyć je na warstwie aplikacji (7), ale warto zabezpieczać też niższe warstwy sieciowe.

## 14. Zakończenie: Tożsamość Cyfrowa

Wykład zakończył się dyskusją o kradzieży smartfona. Smartfon to dziś nasza tożsamość cyfrowa (bank, maile, zdjęcia, 2FA).

* **Problem:** Jak zablokować skradziony telefon ("Find My iPhone/Android"), jeśli do zalogowania się na konto na komputerze potrzebujemy... potwierdzenia SMS, które przyjdzie na skradziony telefon?
* **Wniosek:** Konieczność posiadania alternatywnych metod odzyskiwania dostępu (np. kody zapasowe, zaufane urządzenia, smartwatch z eSIM).

---

*Notatka sporządzona na podstawie transkrypcji wykładu oraz załączonych materiałów wizualnych.*