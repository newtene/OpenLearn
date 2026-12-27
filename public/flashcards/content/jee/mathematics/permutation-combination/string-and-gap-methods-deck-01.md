---
deckId: "jee-mathematics-permutation-combination-string-and-gap-methods-deck-01"
lessonId: "jee-mathematics-permutation-combination-string-and-gap-methods"
title: "Restricted Permutations String and Gap Methods Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core concepts, string method, gap method, positional constraints, and inclusion-exclusion in permutations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [permutation, restrictions, core-concepts]
- **Source:** lesson-intro

**Front:** What is the primary purpose of the String Method and Gap Method in permutation problems?

**Hint:** Think about how objects are grouped or separated when they have adjacency constraints.

**Solution:**
**Answer:** They systematically handle positional and adjacency restrictions—such as keeping specific items together (String Method) or ensuring certain items are never adjacent (Gap Method)—avoiding double-counting or missed cases.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [string-method, formula, adjacency]
- **Source:** string-method

**Front:** What is the exact formula for arranging $n$ distinct items when $k$ specific items must always stay together in a block?

**Hint:** Consider the number of effective units formed by tying the $k$ items together, and their internal permutations.

**Solution:**
**Answer:** The formula is $(n - k + 1)! \times k!$, where $(n - k + 1)$ represents the total blocks formed and $k!$ accounts for the internal arrangements of the tied items.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [string-method, derivation, proof]
- **Source:** string-method

**Front:** Derive the formula $(n - k + 1)! \times k!$ for $k$ items staying together among $n$ distinct items.

**Hint:** Step 1: Tie $k$ items into $1$ super-block. Step 2: Combine with remaining $n - k$ items. Step 3: Permute inside the block.

**Solution:**
**Answer:** 
1. Tying the $k$ items reduces them to $1$ single unit.
2. With the remaining $n - k$ free items, we have $(n - k) + 1 = n - k + 1$ units to arrange in $(n - k + 1)!$ ways.
3. The $k$ tied items can permute among themselves in $k!$ ways. By the Multiplication Principle, total ways $= (n - k + 1)! \times k!$.

---

## Card 4
- **Type:** application
- **Difficulty:** easy
- **Tags:** [string-method, application, computation]
- **Source:** example-5

**Front:** How many words can be formed using all letters of **JODHPUR** if all vowels (O, U) must always come together?

**Hint:** Count total letters, identify vowels and consonants, and apply the string method.

**Solution:**
**Answer:** 
1. **JODHPUR** has $7$ letters: $5$ consonants (J, D, H, P, R) and $2$ vowels (O, U).
2. Tie (O, U) into $1$ block, giving $5 + 1 = 6$ units to arrange in $6! = 720$ ways.
3. Vowels rearrange internally in $2! = 2$ ways. Total words $= 720 \times 2 = 1440$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gap-method, definition, separation]
- **Source:** gap-method

**Front:** Describe the Gap Method and when it is used in permutation problems.

**Hint:** Think about spacing out elements so no two of them touch each other.

**Solution:**
**Answer:** The Gap Method is used when no two items from a specific group are allowed to be adjacent. It involves arranging all other items first to create gaps, and then selecting and placing the restricted items into those gaps.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gap-method, formula, combinations]
- **Source:** gap-method

**Front:** If $m$ distinct consonants are arranged in a line, how many total gaps (including ends) are created for placing $v$ vowels such that no two vowels are adjacent ($m \ge v - 1$)?

**Hint:** Count spaces before the first letter, between consecutive letters, and after the last letter.

**Solution:**
**Answer:** $m$ consonants create $m + 1$ total gaps (two extreme ends plus gaps between adjacent consonants). The number of ways to place $v$ vowels into these gaps is given by ${}^{m+1}P_v = {}^{m+1}C_v \times v!$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [gap-method, application, jodhpur]
- **Source:** quiz-2

**Front:** Find the number of arrangements of all letters of **JODHPUR** in which no two vowels are together.

**Hint:** Arrange consonants first, count the gaps, and choose gaps for the vowels O and U.

**Solution:**
**Answer:** 
1. Arrange $5$ consonants in $5! = 120$ ways, creating $6$ gaps.
2. Choose $2$ gaps out of $6$ for the $2$ vowels in ${}^6C_2 = 15$ ways.
3. Arrange vowels in chosen gaps in $2! = 2$ ways. Total $= 120 \times 15 \times 2 = 3600$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [string-method, exact-order, comparison]
- **Source:** example-6

**Front:** What is the difference between requiring letters **P, U, R** to be together in *any order* versus requiring the exact substring **PUR** to appear?

**Hint:** Look at whether internal rearrangement of the letters is permitted.

**Solution:**
**Answer:** 
- **Substring PUR (fixed order):** Treated as $1$ fixed block ($1$ internal arrangement), so total ways $= (n - 3 + 1)! \times 1!$.
- **Letters together (any order):** Treated as $1$ block that can permute internally in $3! = 6$ ways, so total ways $= (n - 3 + 1)! \times 3!$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inclusion-exclusion, formula, sets]
- **Source:** positional-constraints

**Front:** State the Inclusion-Exclusion formula for the union of two conditions $A$ and $B$, $n(A \cup B)$.

**Hint:** Remember to account for the intersection of both sets that gets counted twice.

**Solution:**
**Answer:** 
$$
n(A \cup B) = n(A) + n(B) - n(A \cap B)
$$
where $n(A)$ and $n(B)$ are individual condition counts, and $n(A \cap B)$ is the overlap.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inclusion-exclusion, application, endpoints]
- **Source:** example-2

**Front:** Find the number of words from **JODHPUR** that start with **J** or end with **R**.

**Hint:** Compute words starting with J ($n(A)$), ending with R ($n(B)$), and both ($n(A \cap B)$), then apply inclusion-exclusion.

**Solution:**
**Answer:** 
1. Starts with J ($n(A)$): $1 \times 6! = 720$.
2. Ends with R ($n(B)$): $6! \times 1 = 720$.
3. Starts with J and ends with R ($n(A \cap B)$): $1 \times 5! \times 1 = 120$.
4. Total $= 720 + 720 - 120 = 1320$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complement-rule, formula, negation]
- **Source:** positional-constraints

**Front:** How do you calculate the number of arrangements satisfying *neither* condition $A$ nor condition $B$, given total unrestricted arrangements $n(U)$?

**Hint:** Use De Morgan's law and subtract the union from the universal set.

**Solution:**
**Answer:** 
$$
n(\text{neither } A \text{ nor } B) = n(U) - n(A \cup B)
$$
where $n(U)$ is the total unrestricted permutations.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [complement-rule, application, jodhpur]
- **Source:** example-2

**Front:** Calculate the number of words from **JODHPUR** that *neither* start with **J** *nor* end with **R**.

**Hint:** Subtract the number of words starting with J or ending with R from the total unrestricted words.

**Solution:**
**Answer:** 
1. Total unrestricted words $n(U) = 7! = 5040$.
2. Words starting with J or ending with R: $n(A \cup B) = 1320$.
3. Neither condition $= 5040 - 1320 = 3720$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [relative-position, derivation, identical-objects]
- **Source:** example-4

**Front:** Explain why arranging the letters of **AEROPLANE** ($9$ letters: $5$ vowels, $4$ consonants) without altering relative positions gives $\frac{5!}{2!2!} \times 4!$.

**Hint:** Vowels and consonants can only move within their respective assigned slots.

**Solution:**
**Answer:** 
1. The $4$ distinct consonants must occupy their original $4$ consonant slots in $4! = 24$ ways.
2. The $5$ vowels (A, E, O, A, E) have repetitions ($2$ A's, $2$ E's) and must occupy their original $5$ vowel slots in $\frac{5!}{2!2!} = 30$ ways.
3. Multiplying gives $24 \times 30 = 720$ ways.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [slot-constraints, application, odd-places]
- **Source:** example-3

**Front:** Find the number of words from **JODHPUR** where all vowels occupy odd-numbered positions.

**Hint:** Count odd positions in a $7$-letter word, choose slots for the $2$ vowels, and arrange remaining letters.

**Solution:**
**Answer:** 
1. Odd positions in $7$ slots are $\{1, 3, 5, 7\}$ ($4$ slots for $2$ vowels).
2. Choose $2$ odd slots out of $4$: ${}^4C_2 = 6$ ways.
3. Arrange $2$ vowels in chosen slots: $2! = 2$ ways.
4. Arrange $5$ consonants in remaining $5$ slots: $5! = 120$ ways. Total $= 6 \times 2 \times 120 = 1440$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, string-gap, forbidden-adjacency]
- **Source:** quiz-4

**Front:** **JEE Trap:** When combining the String Method and Gap Method (e.g., block $PUR$ together, but letter $J$ never adjacent to $PUR$), why must you exclude gaps immediately adjacent to the tied block?

**Hint:** Think about what happens if $J$ is placed in a gap touching the tied block $PUR$.

**Solution:**
**Answer:** Placing $J$ in either of the $2$ gaps directly touching the tied block $PUR$ would force $J$ to be adjacent to $PUR$, violating the restriction. Those adjacent gaps must be excluded, leaving only the remaining outer gaps for $J$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [string-gap, application, advanced]
- **Source:** quiz-4

**Front:** How many words from **JODHPUR** have letters $P, U, R$ together, but $J$ never adjacent to $PUR$?

**Hint:** Tie $(PUR)$, arrange with remaining units, and compute valid gaps for $J$.

**Solution:**
**Answer:** 
1. Tie $(PUR)$ into $1$ block, arrange with O, D, H ($4$ units) in $4! = 24$ ways, with $3! = 6$ internal arrangements of $(PUR)$.
2. The $4$ units create $5$ gaps around them. The $2$ gaps touching $(PUR)$ are forbidden for $J$, leaving ${}^3C_1 = 3$ valid gaps for $J$.
3. Total $= 4! \times 3! \times {}^3C_1 = 24 \times 6 \times 3 = 432$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [relative-order, derivation, symmetry]
- **Source:** quiz-5

**Front:** Why do we divide by $2!$ when arranging $8$ people where $A$ and $B$ must be together and $C$ must be somewhere behind $D$?

**Hint:** Consider the symmetry of relative order between any two distinct elements in permutations.

**Solution:**
**Answer:** 
1. Tie $A$ and $B$ to get $7$ units, arranged in $7! \times 2!$ ways.
2. For any arrangement, exactly half have $C$ before $D$ and half have $C$ behind $D$ due to equal likelihood by symmetry. Dividing by $2! = 2$ extracts only the valid configurations where $C$ is behind $D$, yielding $7! = 5040$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, identical-vs-distinct, wording]
- **Source:** quiz-6

**Extra Asset:** content/jee/mathematics/probability/assets/venn-union.webp
**Front:** **JEE Trap:** In fruit arrangement problems (or identical letter problems), why does dividing by item factorials correctly transition from distinct objects to identical objects?

**Hint:** Identical objects eliminate overcounting from permuting indistinguishable items among themselves.

**Solution:**
**Answer:** When objects are distinct, their internal permutations are counted ($m!$ or $n!$). Since identical objects cannot be distinguished when swapped, we divide by the factorial of the count of each identical group to remove redundant permutations.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, inclusion-exclusion, visualization]
- **Source:** positional-constraints
- **Asset:** content/jee/mathematics/probability/assets/venn-union.webp

**Front:** Refer to the Venn diagram above. Explain how the intersection region $A \cap B$ relates to the formula $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.

**Hint:** Look at how many times the overlap area is covered when adding $n(A)$ and $n(B)$.

**Solution:**
**Answer:** The overlapping region $A \cap B$ is included once when counting $n(A)$ and once when counting $n(B)$, resulting in it being counted twice. Subtracting $n(A \cap B)$ once corrects the sum so each element in the union is counted exactly once.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, summary, review]
- **Source:** lesson-summary

**Front:** Summary Quiz: If $4$ boys and $3$ girls are arranged in a row such that no two girls sit together, what is the core method and final expression used?

**Hint:** Use the Gap Method: arrange the $4$ boys first, then place girls in the resulting gaps.

**Solution:**
**Answer:** 
1. **Method:** Gap Method.
2. Arrange $4$ boys in $4! = 24$ ways, creating $5$ gaps.
3. Place $3$ girls into the $5$ gaps in ${}^5P_3 = 60$ ways.
4. Total arrangements $= 24 \times 60 = 1440$.
