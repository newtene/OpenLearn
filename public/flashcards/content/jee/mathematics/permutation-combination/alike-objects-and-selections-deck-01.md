---
deckId: "jee-mathematics-permutation-combination-alike-objects-and-selections-deck-01"
lessonId: "jee-mathematics-permutation-combination-alike-objects-and-selections"
title: "Permutations and Selections of Alike Objects Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core definitions, formulas, derivations, and applications of permutations and selections of alike objects."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [alike-objects, permutations, vocabulary]
- **Source:** lesson-intro

**Front:** What distinguishes the permutations of alike objects from standard permutations of distinct objects?

**Hint:** Think about what happens when two identical items swap positions in a line.

**Solution:**
**Answer:** When objects are alike (indistinguishable), swapping two identical items produces physically identical arrangements. Unlike distinct objects where $n!$ counts every unique swap, alike objects require dividing out the internal permutations of identical items to prevent massive overcounting.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [selections, identical-objects, concepts]
- **Source:** selections-identical

**Front:** Why does selecting $r$ objects out of $n$ identical objects ($0 \le r \le n$) always result in exactly $1$ way?

**Hint:** Consider whether you can tell one identical coin apart from another of the same type.

**Solution:**
**Answer:** Because all $n$ objects are completely indistinguishable, there is only one possible group of size $r$. You cannot choose "which specific copy" you are taking, so every group of $r$ identical items looks identical.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [subsets, combinations, binomial-theorem]
- **Source:** total-combinations

**Front:** What is the combinatorial interpretation of the total number of non-empty subsets $2^n - 1$ for $n$ distinct objects?

**Hint:** Think about the independent binary decision made for each of the $n$ distinct items.

**Solution:**
**Answer:** For each of the $n$ distinct objects, you make an independent binary choice: either include it or exclude it ($2$ choices per object). This gives $2^n$ total subsets; subtracting $1$ removes the single empty subset (choosing none).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [permutations, alike-objects, formula]
- **Source:** permutations-formula

**Front:** What is the general formula for the number of linear arrangements of $n$ items where $p$ are alike of one kind, $q$ are alike of a second kind, and the rest are distinct?

**Hint:** Start with $n!$ for labeled items and divide by the rearrangement factorials of identical items.

**Solution:**
**Answer:** The total number of permutations is given by:
$$
\frac{n!}{p! \, q!}
$$
where $p!$ and $q!$ divide out the redundant arrangements caused by swapping identical items among themselves.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [selections, alike-objects, formula]
- **Source:** mixed-selections

**Front:** What is the formula for the number of ways to select one or more things from $p$ alike objects of one kind, $q$ alike objects of a second kind, and $s$ distinct objects?

**Hint:** Multiply the independent choice counts for each category and subtract the empty selection.

**Solution:**
**Answer:** The total number of non-empty selections is:
$$
(p + 1)(q + 1)2^s - 1
$$
where $(p+1)$ accounts for choosing $0$ to $p$ alike items, $2^s$ accounts for choosing or skipping each of the $s$ distinct items, and $-1$ removes the empty selection.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [identical-objects, zero-or-more, formula]
- **Source:** selections-identical

**Front:** How many ways are there to select zero or more objects from $n$ identical objects?

**Hint:** Count the possible choices for how many objects you can take (from $0$ up to $n$).

**Solution:**
**Answer:** The number of ways is:
$$
n + 1
$$
This corresponds to choosing $0, 1, 2, \dots,$ or $n$ identical objects, giving exactly $n + 1$ possible quantities.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [permutations, proof, alike-objects]
- **Source:** permutations-formula

**Front:** Outline the step-by-step proof for the arrangement formula of $n$ objects with $p$ alike items of one kind.

**Hint:** Temporarily attach distinct subscripts to the identical items, then factor out their internal permutations.

**Solution:**
**Answer:** 
1. Temporarily treat all $n$ objects as distinct by adding subscripts; total linear arrangements equal $n!$.
2. For any unique arrangement, the $p$ identical items can be permuted among themselves in $p!$ ways without changing the visible arrangement.
3. If $x$ is the required number of distinct arrangements, then $x \cdot p! = n!$.
4. Dividing yields $x = \frac{n!}{p!}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [subsets, binomial-expansion, proof]
- **Source:** total-combinations

**Front:** Derive the identity ${}^nC_1 + {}^nC_2 + \dots + {}^nC_n = 2^n - 1$ using the Binomial Theorem.

**Hint:** Expand $(1 + x)^n$ using the binomial theorem and evaluate at a convenient value of $x$.

**Solution:**
**Answer:** 
1. Consider the binomial expansion of $(1 + x)^n$:
$$
(1 + x)^n = {}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n
$$
2. Substitute $x = 1$:
$$
(1 + 1)^n = {}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n
$$
3. Since ${}^nC_0 = 1$, subtract $1$ from both sides to obtain $2^n - 1 = \sum_{r=1}^n {}^nC_r$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [letters, permutations, calculation]
- **Source:** example-1

**Front:** Find the number of distinct arrangements of all letters in the word `BANANA`.

**Hint:** Count total letters and frequencies of repeated letters (`A` and `N`).

**Solution:**
**Answer:** 
1. Total letters $n = 6$, with $3$ `A`s and $2$ `N`s.
2. Apply the formula:
$$
\frac{6!}{3! \, 2!} = \frac{720}{6 \times 2} = 60
$$

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [selection, letters, math-problems]
- **Source:** example-6

**Front:** Find the number of ways to select one or more letters from the group containing $4$ `A`s, $2$ `B`s, and $3$ distinct letters `C`, `D`, `E`.

**Hint:** Use the mixed alike-and-distinct selection formula $(p+1)(q+1)2^s - 1$.

**Solution:**
**Answer:** 
1. Alike items: `A` ($4$ items $\implies 5$ choices), `B` ($2$ items $\implies 3$ choices).
2. Distinct items: $s = 3$ letters (`C`, `D`, `E` $\implies 2^3 = 8$ choices).
3. Calculate total ways:
$$
5 \times 3 \times 8 - 1 = 120 - 1 = 119
$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vowels, consonants, relative-positions]
- **Source:** example-4

**Front:** In how many ways can the letters of `AEROPLANE` be arranged without altering the relative positions of vowels and consonants?

**Hint:** Keep vowel slots and consonant slots fixed, and arrange vowels among vowel slots and consonants among consonant slots independently.

**Solution:**
**Answer:** 
1. Vowels ($5$ total: two `A`s, two `E`s, one `O`) occupy vowel slots in $\frac{5!}{2! \, 2!} = 30$ ways.
2. Consonants ($4$ distinct: `R`, `P`, `L`, `N`) occupy consonant slots in $4! = 24$ ways.
3. Total arrangements = $30 \times 24 = 720$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [at-least-one, selections, mixed-objects]
- **Source:** example-8

**Front:** Find the number of ways to make a selection from $5$ identical red balls, $3$ identical green balls, and $4$ identical black balls if at least one ball of each colour must be included.

**Hint:** Since at least one of each colour is required, pick $1$ of each colour first, then choose freely from the remainder.

**Solution:**
**Answer:** 
1. Required at least one of each colour: $1$ way to pick $1$ of each.
2. Remaining available balls: $4$ red, $2$ green, and $3$ black.
3. Total ways to select zero or more from remainder:
$$
(4 + 1)(2 + 1)(3 + 1) = 5 \times 3 \times 4 = 60
$$

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [alike-vs-distinct, selections, core-concepts]
- **Source:** example-9

**Front:** Compare the number of ways to select at least one fruit from $4$ identical apples vs. $4$ distinct apples.

**Hint:** For identical items, choice is count-based ($n$ ways); for distinct items, choice is subset-based ($2^n - 1$ ways).

**Solution:**
**Answer:** 
- **Identical apples ($4$ alike):** You can pick $1, 2, 3,$ or $4$ apples $\implies 4$ ways.
- **Distinct apples ($4$ distinct):** You can form non-empty subsets $\implies 2^4 - 1 = 15$ ways. Distinct items yield significantly more selection combinations than identical items.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [permutations-vs-combinations, definitions]
- **Source:** lesson-intro

**Front:** Why does swapping two identical items change a selection count of identical objects to $1$, but requires dividing by $p!$ in permutations?

**Hint:** Permutations care about linear order, whereas combinations/selections only care about group membership.

**Solution:**
**Answer:** 
- In **permutations**, linear order matters, so labeling identical items creates $p!$ duplicate linear sequences for every unique visual arrangement, requiring division by $p!$.
- In **selections**, order does not matter; a group of $r$ identical items is completely defined solely by its quantity, resulting in exactly $1$ way regardless of internal swaps.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, subtraction, empty-selection]
- **Source:** common-mistakes

**Front:** What common error occurs when calculating selections of "one or more" items using $(p+1)(q+1)2^s$, and how is it corrected?

**Hint:** Check what $(p+1)(q+1)2^s$ evaluates to when zero items are chosen from every category.

**Solution:**
**Answer:** 
- **Trap:** Forgetting that $(p+1)(q+1)2^s$ includes the case where $0$ items are chosen from every single category (the empty selection).
- **Correction:** Always subtract $1$ to get $(p+1)(q+1)2^s - 1$ when the question asks for *at least one* or *one or more* items.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, at-least-one-each, formula-misuse]
- **Source:** common-mistakes

**Front:** Why is subtracting $1$ incorrect when a problem explicitly demands "at least one object of each kind"?

**Hint:** Evaluate whether the empty selection is even mathematically possible when every category must contribute at least one item.

**Solution:**
**Answer:** 
- **Trap:** Mindlessly applying $-1$ to every formula.
- **Correction:** When the problem requires *at least one of each kind*, the empty selection (choosing zero total items) is already impossible. The formula is simply $p \cdot q \cdot r \dots$; subtracting $1$ here would incorrectly omit valid non-empty selections.

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [visuals, powerset, subsets]
- **Source:** total-combinations
- **Asset:** assets/powerset-colored-circles.webp

**Front:** Based on the powerset diagram for 3 distinct objects, why do non-empty combinations sum to $2^n - 1$?

**Hint:** Look at how subsets are grouped by size and recall that the total power set size is $2^n$.

**Solution:**
**Answer:** The visual grouping shows all subsets categorized by cardinality from size $0$ to $3$. Since the total power set size is $2^3 = 8$, removing the single empty set of size $0$ leaves $8 - 1 = 7$ non-empty combinations.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visuals, counting-principle, grid]
- **Source:** mixed-selections
- **Asset:** assets/counting-principle.webp

**Front:** How does the multiplication grid visual illustrate the formula $(p+1)(q+1)$ for selections of alike objects?

**Hint:** Think of each category's choices as orthogonal axes in a coordinate grid.

**Solution:**
**Answer:** The grid represents independent choices along perpendicular axes (e.g., $p+1$ choices horizontally and $q+1$ vertically). The total number of grid intersection points equals the product $(p+1)(q+1)$, demonstrating the Multiplication Principle.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, mcq, alike-objects]
- **Source:** lesson-quiz

**Front:** Find the number of ways of selecting at least one letter from the word `MISSISSIPPI`.

**Hint:** Count the frequency of `M`, `I`, `S`, and `P`, then apply the alike-selection product formula minus one.

**Solution:**
**Answer:** 
1. Frequencies in `MISSISSIPPI`: `M` ($1$), `I` ($4$), `S` ($4$), `P` ($2$).
2. Apply formula:
$$
(1 + 1)(4 + 1)(4 + 1)(2 + 1) - 1 = 2 \times 5 \times 5 \times 3 - 1 = 149
$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, advanced, jee-level]
- **Source:** lesson-quiz

**Front:** A shelf has $3$ identical Mathematics books, $2$ identical Physics books, and $4$ distinct Chemistry books. Find the number of ways to make a collection containing at least $2$ Mathematics books and at least $1$ Chemistry book.

**Hint:** Determine valid choices for Math (can pick $2$ or $3$), Physics ($0, 1,$ or $2$), and Chemistry ($\ge 1$).

**Solution:**
**Answer:** 
1. Math ($\ge 2$ out of $3$ identical): pick $2$ or $3 \implies 2$ ways.
2. Physics ($0, 1,$ or $2$ identical): $2 + 1 = 3$ ways.
3. Chemistry ($\ge 1$ out of $4$ distinct): $2^4 - 1 = 15$ ways.
4. Total ways = $2 \times 3 \times 15 = 90$.
