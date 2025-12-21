# Gemini 3 Flash Preview (Ai Studio) - Run 4

Token count: 5673
Word count: 2090
Character count: 15900

---

Poniżej znajduje się niezwykle szczegółowa i rozbudowana notatka z wykładu, sporządzona na podstawie dostarczonej transkrypcji oraz materiałów wizualnych (slajdów). Notatka została skonstruowana w taki sposób, aby wyjaśniać wszystkie pojęcia od podstaw, nie wymagając od czytelnika żadnej wiedzy wstępnej.

---

# KOMPLEKSOWA NOTATKA Z WYKŁADU: BIG DATA, SOCJOTECHNIKA I BEZPIECZEŃSTWO INFORMACJI

## 1. Wstęp do Big Data i Przetwarzania Danych

Pojęcie **Big Data** (Wielkie Zbiory Danych) odnosi się do sytuacji, w której dysponujemy tak ogromną ilością informacji, że tradycyjne metody ich obróbki przestają wystarczać. Kluczowe jest nie tylko posiadanie tych danych, ale przede wszystkim umiejętność ich przetwarzania w celu wyciągnięcia użytecznych wniosków.

### Optymalizacja serwisów i responsywność
Jednym z podstawowych zastosowań analizy dużych zbiorów danych jest optymalizacja serwisów internetowych. Firmy badają, jak szybko i w jaki sposób użytkownik uzyskuje informacje. Celem jest zwiększenie **responsywności**, czyli szybkości reakcji systemu na działania człowieka. Im szybciej strona "odpowiada", tym lepsze doświadczenie użytkownika.

### Sprzężenie zwrotne z mediami społecznościowymi
Nowoczesny marketing opiera się na tzw. **sprzężeniu zwrotnym** (feedbacku). Firmy gromadzą dane z mediów społecznościowych i wyszukiwarek, aby monitorować nastroje społeczne. 

Ciekawą strategią jest **pozycjonowanie produktu, który jeszcze nie istnieje**. Dzięki technologii Big Data można wypuścić kampanię reklamową nieistniejącego jeszcze towaru i obserwować reakcje (feedback) z różnych źródeł. Pozwala to na:
*   Określenie skali produkcji (ile sztuk wyprodukować, by nie zostać z towarem w magazynie).
*   Ustalenie ceny w zależności od obszaru geograficznego (różne ceny dla różnych regionów na podstawie ich siły nabywczej).

### Cykl życia oprogramowania i błędy
W świecie IT istnieje zasada, że oprogramowanie w 100% przetestowane nigdy nie opuściłoby serwisu producenta. Dlatego programy są wysyłane do klientów po osiągnięciu "pewnego poziomu" stabilności. 
*   **Podatności** (luki w bezpieczeństwie) i błędy ujawniają się dopiero w trakcie użytkowania. 
*   Dzięki Big Data producenci otrzymują zwrotne raporty o błędach (np. o zawieszaniu się urządzeń lub degradacji podzespołów), co pozwala na szybszą reakcję i wydanie poprawki (patcha).

### Analiza struktur społecznościowych na Twitterze
Analizując dane z mediów społecznościowych, można wyróżnić różne struktury komunikacyjne.

**==Screenshot for page 1==**
Na tym slajdzie widzimy strukturę typu **Support Network** (Sieć Wsparcia). Charakteryzuje się ona centralnym kontem (hubem), np. @DellCares, które łączy się z wieloma użytkownikami (szprychami - *spokes*). Użytkownicy ci otrzymują odpowiedzi od centrum, ale zazwyczaj nie komunikują się między sobą. Wyróżniamy tu również:
*   **Isolates (Izolaty):** Użytkownicy, którzy użyli słów kluczowych, ale nie weszli w interakcję z centrum.
*   **Małe, gęste grupy:** Użytkownicy, którzy rozmawiają zarówno z centrum, jak i między sobą.

**==Screenshot for page 2==**
Ten slajd przedstawia strukturę **Broadcast Network** (Sieć Nadawcza). Tutaj centralny hub (nadawca) publikuje treści, które są masowo podawane dalej (retweetowane) przez publiczność. Widzowie (szprychy) rzadko łączą się ze sobą – są jedynie odbiorcami przekazu. W tym modelu "izolaty" wskazują na to, że wiadomość nadawcy dotarła daleko poza krąg stałych odbiorców.

### Wyszukiwanie obrazem i algorytmy DARPA
Nowoczesne wyszukiwarki (Google, Yandex) pozwalają na wyszukiwanie informacji na podstawie przesłanego zdjęcia. Algorytmy analizują obiekt na zdjęciu i znajdują w sieci zaindeksowane obrazy o podobnych cechach.

**==Screenshot for page 3==**
Slajd ten prezentuje zaawansowany algorytm przeszukiwania zdjęć według cech (prawdopodobnie powiązany z projektami DARPA – amerykańskiej agencji zajmującej się zaawansowanymi technologiami obronnymi). Widzimy tu pogrupowane miniatury zdjęć, które system automatycznie sklasyfikował na podstawie ich zawartości (np. krajobrazy, twarze, obiekty).

---

## 2. Ingerencja Państwa w Dane: Od JPK do KSeF

Dane gromadzone z różnych obszarów wymusiły zmiany w polskim prawie podatkowym.

### Jednolity Plik Kontrolny (JPK)
**==Screenshot for page 4==**
JPK to zestaw informacji o operacjach gospodarczych firmy za dany okres. Został wprowadzony, by uszczelnić system podatkowy. Podmioty zobowiązane to mikro, mali, średni i duzi przedsiębiorcy. Wyróżniamy różne rodzaje JPK, m.in.:
*   **JPK_KR:** Księgi rachunkowe.
*   **JPK_WB:** Wyciągi bankowe.
*   **JPK_VAT:** Ewidencja zakupu i sprzedaży VAT.
*   **JPK_FA:** Faktury VAT.

Pierwotnym mankamentem JPK było to, że dane przesyłano raz w miesiącu, co uniemożliwiało weryfikację w czasie rzeczywistym.

### Krajowy System e-Faktur (KSeF)
Ewolucją tego systemu jest KSeF. Od 1 stycznia 2024 (z planami na przyszłość) każda faktura w momencie wystawienia ("kliknięcia") trafia natychmiast do systemu Ministerstwa Finansów. Państwo zyskuje wgląd w przepływ towarów w czasie rzeczywistym, co ma na celu całkowite uszczelnienie systemu.

### Wizja "Jutra": Sprzedaż danych za tańszą czekoladę
**==Screenshot for page 5==**
Wykładowca przedstawia futurystyczną (ale już realizującą się) wizję:
Wyobraźmy sobie dwóch klientów: A i B. Obaj kupują czekoladę. Klient A płaci 6 zł, a Klient B – 10 zł. Dlaczego? Klient A zgodził się na pełną profilację i udostępnienie swoich danych (poprzez aplikację, kartę lojalnościową itp.). 
Z punktu widzenia Ministerstwa Finansów te 4 zł różnicy to zapłata za pracę lub sprzedaż danych. Jeśli systemy staną się odpowiednio "ziarniste" (dokładne), państwo może uznać, że takie rabaty powinny być opodatkowane jako dodatkowy przychód klienta.

### E-paragon i walka o dane
**==Screenshot for page 6==**
E-paragon to wspólny projekt Ministerstwa Finansów oraz Ministerstwa Rozwoju i Technologii. Pozwala on na rezygnację z papierowego wydruku na rzecz cyfrowego potwierdzenia. 
Choć oficjalnie chodzi o wygodę i ekologię, w tle toczy się walka o dane. Informacje o tym, co dokładnie kupujemy (poziom "ziarnistości" danych – np. nie tylko "nabiał", ale konkretna marka jogurtu), są bezcenne dla banków, marketów i wielkich korporacji technologicznych (Big Techów).

---

## 3. Handel Użytkownikiem w Sieci: 200 Milisekund

Wchodząc na dowolną stronę internetową, stajemy się "towarem". W ciągu zaledwie 200 milisekund (jedna piąta sekundy) odbywa się aukcja naszego profilu.

### Mechanizm Real-Time Bidding (RTB)
**==Screenshot for page 7==**
Struktura typowej strony internetowej (Strona Główna, Sklep, Oferta, Blog) to tylko wierzchołek góry lodowej. Pod spodem działają systemy wymiany danych.

**==Screenshot for page 8==**
Proces zaczyna się od ustalenia profilu poszukiwanego klienta (**Look-alike**). Reklamodawca zleca agencji mediowej znalezienie osób podobnych do jego obecnych klientów (dane z systemów CRM). Brokerzy danych dostarczają brakujące puzzle do tego profilu.

**==Screenshot for page 9==**
Kiedy użytkownik (Ty) wchodzi na stronę za pomocą przeglądarki, serwer wydawcy wysyła informację do platformy podaży (SSP).

**==Screenshot for page 10==**
Następuje licytacja na giełdzie reklam (**Real-Time Bidding**). Zapytanie wysłane na giełdę zawiera:
*   Identyfikator użytkownika.
*   Płeć i rok urodzenia.
*   Numer IP i lokalizację.
*   Zainteresowania.
*   Treść wyszukiwania, która doprowadziła użytkownika na stronę.

Wygrywa ten reklamodawca (platforma popytu - DSP), który zaoferuje najwyższą stawkę (np. 0,005 dolara). Wszystko to dzieje się, zanim strona zdąży się wczytać.

**==Screenshot for page 11==**
Ten slajd to zbiorczy schemat całej giełdy reklam, pokazujący powiązania między Reklamodawcą, Agencją, Brokerem Danych, Platformą Zarządzania Danymi (DMP), giełdą oraz użytkownikiem.

### Ciasteczka (Cookies) – nie tylko w przeglądarce
Ciasteczka to małe fragmenty danych zapisywane na naszym urządzeniu. 
*   **RFC 2965** to dokument techniczny opisujący standard ciasteczek w HTTP (**==Screenshot for page 13==**).
*   **Cookie Syncing:** Po aukcji następuje synchronizacja ciasteczek, aby platforma reklamowa mogła rozpoznać nas przy kolejnej wizycie (**==Screenshot for page 12==**).
*   **DNS Cookies:** Mało kto wie, że ciasteczka mogą być osadzane również na poziomie protokołu DNS (systemu tłumaczącego nazwy stron, np. google.pl, na adresy IP). 
    *   **==Screenshot for page 14 i 15==** pokazują standard DNS Cookies oraz ich binarną postać przechwyconą w programie Wireshark (narzędzie do analizy ruchu sieciowego).

### Piksele śledzące – niewidzialni szpiedzy
**==Screenshot for page 16==**
Firmy używają tzw. **trackingu 1-pikselowego**. To przezroczysty obrazek GIF o rozmiarze 1x1 piksel, który jest całkowicie niewidoczny dla oka. Gdy przeglądarka go pobiera, serwer firmy śledzącej odnotowuje nasz adres IP oraz fakt odwiedzenia konkretnej podstrony. Wykładowca podaje przykład serwisu *Niebezpiecznik.pl*, który mimo pisania o bezpieczeństwie, również stosował taką telemetrię.

---

## 4. Inwigilacja w Służbie Publicznej i Wywiadzie

### Raport o trackerach w serwisach publicznych
**==Screenshot for page 17==**
W 2019 roku powstał raport (inicjatywa francuska) analizujący trackery (skrypty śledzące) w oficjalnych serwisach rządowych. Okazało się, że strony publiczne, finansowane z naszych podatków, profilują nas i przesyłają dane do Big Techów.

**==Screenshot for page 18==**
Co gorsza, śledzenie to dotyczyło bardzo wrażliwych tematów, takich jak:
*   HIV, Rak, Alkoholizm.
*   Ciąża, Problemy psychiczne.
Użytkownik szukający pomocy na stronie rządowej jest profilowany pod kątem swoich chorób przez komercyjne firmy.

### Wywiad gospodarczy
Big Data to potężne narzędzie wywiadowcze. Analizując ruch sieciowy pracowników danej firmy (co wyszukują, jakie błędy próbują naprawić), można zrekonstruować tajne projekty, nad którymi pracują. Jest to znacznie tańsze i skuteczniejsze niż tradycyjne szpiegostwo.

---

## 5. Socjotechnika: Atak na Czynnika Ludzkiego

Socjotechnika (inżynieria społeczna) to manipulowanie ludźmi w celu wyłudzenia informacji lub podjęcia przez nich określonych działań.

### Przykład: Lex Superior i BitTorrent
**==Screenshot for page 19 i 20==**
Pisma od firmy "Lex Superior" były klasycznym przykładem socjotechniki. 
1.  Używano nazwy brzmiącej jak poważna kancelaria (budowanie autorytetu).
2.  Wywierano presję czasu (7 dni na zapłatę).
3.  Wykorzystywano strach (oskarżenie o nielegalne udostępnianie plików w sieci BitTorrent).
Firma ta najpierw zgłaszała sprawę na policję, by uzyskać legalnie dane abonentów, a następnie masowo wysyłała do nich wezwania do zapłaty "ugody".

### 7 Fundamentalnych Reguł Socjotechnicznych (według Cialdiniego)
**==Screenshot for page 21==**
1.  **Reguła wzajemności:** Czujemy potrzebę odwdzięczenia się za otrzymane dobro (np. darmowa próbka w markecie).
2.  **Reguła konsekwencji:** Gdy już się w coś zaangażujemy, dążymy do końca, nawet jeśli jest to nielogiczne.
3.  **Reguła dowodu społecznego:** Robimy to, co inni (instynkt stadny, ewolucyjnie powiązany z przetrwaniem na sawannie).
4.  **Reguła sympatii:** Chętniej ulegamy osobom, które lubimy.
5.  **Reguła autorytetu:** Trudno odmówić komuś, kto wydaje się mądrzejszy lub wyżej postawiony (np. "lekarz" w reklamie).
6.  **Reguła niedostępności:** Towar, którego jest mało, wydaje się cenniejszy.
7.  **Reguła wartości (maksymalizacji zysku):** Chętniej walczymy o rzeczy wartościowe.

### Komunikacja niewerbalna i AI
**==Screenshot for page 22 i 23==**
Komunikacja to nie tylko słowa (werbalna), ale też gesty, mimika i ton głosu (niewerbalna). Algorytmy sztucznej inteligencji (AI) potrafią dziś analizować naszą mimikę przez kamerkę internetową, by sprawdzać nasz stan emocjonalny.
*   **Przykład:** Systemy Facebooka mogą wykryć myśli samobójcze lub załamanie nerwowe na podstawie postów i zachowania.
*   Wykładowca wspomina o AI, która po agresywnym zachowaniu użytkownika... sama zadzwoniła po pomoc psychologiczną.

---

## 6. Podatności i Błędy w Praktyce

Bezpieczeństwo zależy od trzech filarów: technologii, procedur i człowieka. Na ich styku zawsze powstają podatności.

### Typologia zagrożeń
**==Screenshot for page 24==**
Widzimy tu tabelę podatności: od wirusów i koni trojańskich, przez włamania do kont, po błędy konfiguracji i brak wiedzy pracowników.

### Profile "Pirackie" pracowników
**==Screenshot for page 25==**
Firma Mediarecovery stworzyła humorystyczną, ale celną listę typów użytkowników/pracowników i ich "przypadłości":
*   **Aktualizator:** Kolekcjonuje wersje programów.
*   **No-life:** Amator gier z ogromnymi zasobami z sieci.
*   **Pedant:** Precyzyjnie kataloguje nielegalne zasoby.
*   **Wesolek:** Miłośnik memów i żartów.
Każdy z tych profili niesie inne ryzyko dla firmy (np. pobieranie zainfekowanych plików).

### Wpadki Bankowe i KNF
*   **Idea Bank:** Pracownik wysłał maila do wszystkich klientów, wpisując ich adresy w pole do wiadomości (widoczne dla wszystkich), zamiast w pole ukryte. To błąd zarówno człowieka, jak i informatyków, którzy nie zablokowali takiej możliwości na serwerze.
*   **BZ WBK:**
    *   **==Screenshot for page 26==** – podszywanie się pod bank (phishing).
    *   **==Screenshot for page 27==** – zmiana oprogramowania spowodowała, że domyślnie ustawiono brak konieczności autoryzacji SMS dla przelewów do 10 000 zł. Informatyk "chciał dobrze", a stworzył ogromną lukę.
*   **mBank:**
    *   **==Screenshot for page 28 i 29==** – po zalogowaniu do banku, w kodzie strony znajdował się zewnętrzny tracker firmy Gemius. Dane o tym, co robimy w banku, wyciekały do zewnętrznej firmy marketingowej.
*   **KNF (Komisja Nadzoru Finansowego):**
    *   **==Screenshot for page 30==** – atak na serwer KNF. Pliki instruktażowe dla banków zostały zainfekowane. Gdy pracownik banku pobierał wytyczne, jego komputer łączył się z serwerami w Chinach i zostawał zainfekowany.

---

## 7. Zarządzanie Ryzykiem i Modele Bezpieczeństwa

### Słabe punkty systemu obiegu informacji
**==Screenshot for page 31==**
Schemat ten pokazuje, że zagrożenie może przyjść z każdej strony: od programisty, konserwatora, operatora, a nawet przez emisję elektromagnetyczną (podsłuch z odległości).

### Diagram Ryzyka (Norma ISO 27001)
**==Screenshot for page 32==**
Kluczowe jest zrozumienie zależności:
**Zagrożenie** wykorzystuje **Podatność**, co zagraża **Aktywom (Informacji)** i zwiększa **Ryzyko**. 
Zadaniem polityki bezpieczeństwa jest wprowadzenie **Działań**, które redukują ryzyko. Najważniejsza jest **Wartość** informacji – jeśli koszt włamania jest wyższy niż wartość danych, haker prawdopodobnie odpuści (chyba że jest to atak celowy).

### Warstwy modelu ISO/OSI
**==Screenshot for page 33==**
Model ISO/OSI dzieli komunikację sieciową na 7 warstw. 
*   Większość zabezpieczeń (antywirusy, hasła) działa na warstwie 7 (aplikacji). 
*   Prawdziwe bezpieczeństwo wymaga ochrony na wielu warstwach jednocześnie (tzw. ochrona wielowarstwowa).

---

## 8. Podsumowanie Praktyczne

Wykład kończy się refleksją nad naszą tożsamością cyfrową.
*   **Utrata smartfona:** Jeśli stracisz telefon, tracisz dostęp do banku, maila i tożsamości (np. mObywatel).
*   **Procedury:** Należy znać procedury zdalnego blokowania urządzeń ("Find My iPhone" lub menedżer urządzeń Google).
*   **MFA (Multi-Factor Authentication):** Warto mieć drugi czynnik autoryzacji (np. zegarek, klucz bezpieczeństwa), bo "dwa urządzenia zgubić jest ciężko". 
*   W dobie Big Data i wszechobecnej socjotechniki, największą podatnością pozostaje człowiek – jego pośpiech, strach i nieświadomość procesów zachodzących w "tle" internetu.