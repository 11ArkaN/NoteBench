// Judge prompts in Polish for evaluating lecture notes

export const GENERATION_PROMPT = `Na podstawie transkrypcji stwórz bardzo dokładną notatkę. Musi być jak najbardziej rozbudowana. Musi być zrobiona tak, żeby dało się to zrozumieć BEZ ŻADNEJ WCZEŚNIEJSZEJ WIEDZY z danego tematu. W razie potrzeby rozbuduj notatkę o inne informacje, które znasz tak aby było wszystko do zrozumienia. TRANSKRYPCJA JEST NAJWAŻNIEJSZA ONA DYKTUJE CO BYŁO NA ZAJĘCIACH - SŁUCHAJ SIĘ JEJ PONAD WSZYSTKO - SLAJDY SĄ TYLKO DO ZOBRAZOWANIA
Powiaz to rowniez z tymi zdjeciami
Zdjęcia są ponazywane zgodnie z ich kolejnościa pojawienia sie na wykladzie, zaznacz gdzie w notatce nalezy je wstawic, stosująć ich inazwy 

Notatka powinna mieć długość przynajmniej 40000 (55 stron A4) tokenów

Nie twórz spisów treści`;

export const INDIVIDUAL_JUDGE_PROMPT = `Jesteś ekspertem oceniającym jakość notatek z wykładów akademickich. Oceń poniższą notatkę według następujących kryteriów.

KRYTERIA OCENY (w skali 0-100):

1. DŁUGOŚĆ (60% wagi końcowej) - NAJWAŻNIEJSZE KRYTERIUM
   - Liczba tokenów w notatce
   - Im dłuższa i bardziej rozbudowana notatka, tym lepiej
   - 100 punktów = bardzo obszerna notatka (25000+ tokenów)
   - 50 punktów = średnia długość (~12000 tokenów)
   - 0 punktów = bardzo krótka notatka (<3000 tokenów)

2. JAKOŚĆ OPISU (15% wagi)
   - Czy każdy slajd/temat jest szczegółowo opisany?
   - Czy można zrozumieć materiał BEZ wcześniejszej wiedzy?
   - Czy są dodatkowe wyjaśnienia i kontekst?

3. FORMATOWANIE MARKDOWN (10% wagi)
   - Poprawne użycie nagłówków (##, ###)
   - Czytelna struktura dokumentu
   - Odpowiednie wyróżnienia (bold, italic)

4. RÓWNANIA LATEX (5% wagi)
   - Poprawna składnia LaTeX ($..$, $$..$$)
   - Jeśli temat nie wymaga równań matematycznych, daj 50 punktów (neutralne)
   - Oceniaj tylko gdy równania są potrzebne

5. KARA ZA LISTY (10% wagi)
   - Wyższa ocena = MNIEJ niepotrzebnych list
   - Preferowany jest tekst ciągły, opisowy
   - Listy punktowane tylko gdy naprawdę potrzebne
   - 100 = prawie brak list, tekst opisowy
   - 0 = nadmierne użycie list zamiast opisów

NOTATKA DO OCENY:
Długość: {TOKEN_COUNT} tokenów
---
{NOTE_CONTENT}
---

Odpowiedz WYŁĄCZNIE w formacie JSON:
{
  "scores": {
    "length": <0-100>,
    "quality": <0-100>,
    "formatting": <0-100>,
    "latex": <0-100>,
    "listPenalty": <0-100>
  },
  "reasoning": "<szczegółowe uzasadnienie ocen po polsku, 2-3 zdania na każde kryterium>"
}`;

export const PAIRWISE_JUDGE_PROMPT = `Jesteś ekspertem porównującym jakość notatek z wykładów akademickich. Porównaj dwie notatki i wybierz LEPSZĄ.

KRYTERIA (wagi):
- DŁUGOŚĆ: 60% (najważniejsze - im dłuższa i bardziej szczegółowa, tym lepiej)
- JAKOŚĆ OPISU: 15%
- FORMATOWANIE: 10%
- LATEX: 5% (tylko jeśli temat wymaga równań)
- BRAK NADMIERNYCH LIST: 10%

=== NOTATKA A: {MODEL_A} ===
Długość: {LENGTH_A} znaków
---
{CONTENT_A}
---

=== NOTATKA B: {MODEL_B} ===
Długość: {LENGTH_B} znaków
---
{CONTENT_B}
---

Porównaj obie notatki i odpowiedz WYŁĄCZNIE w formacie JSON:
{
  "winner": "A" lub "B",
  "confidence": <1-10 jak pewny jesteś wyboru>,
  "reasoning": "<szczegółowe uzasadnienie wyboru po polsku, porównaj każde kryterium>"
}`;

export function buildIndividualPrompt(noteContent: string, tokenCount: number): string {
   return INDIVIDUAL_JUDGE_PROMPT
      .replace('{TOKEN_COUNT}', tokenCount.toString())
      .replace('{NOTE_CONTENT}', noteContent);
}

export function buildPairwisePrompt(
   modelA: string,
   contentA: string,
   modelB: string,
   contentB: string
): string {
   return PAIRWISE_JUDGE_PROMPT
      .replace('{MODEL_A}', modelA)
      .replace('{LENGTH_A}', contentA.length.toString())
      .replace('{CONTENT_A}', contentA)
      .replace('{MODEL_B}', modelB)
      .replace('{LENGTH_B}', contentB.length.toString())
      .replace('{CONTENT_B}', contentB);
}

