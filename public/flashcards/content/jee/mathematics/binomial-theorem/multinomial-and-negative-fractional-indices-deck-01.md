---
deckId: "jee-mathematics-binomial-theorem-multinomial-and-negative-fractional-indices-deck-01"
lessonId: "jee-mathematics-binomial-theorem-multinomial-and-negative-fractional-indices"
title: "Multinomial Theorem and Any Index - Deck 1: Fundamentals & Multinomial Expansions"
subject: "Mathematics"
chapter: "Binomial Theorem"
description: "Covers foundational concepts of multinomial expansions, trinomial coefficients, general terms, term counting, and binomial grouping."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, definitions]
- **Source:** openlearn-lesson

**Front:** What is the fundamental concept behind the multinomial expansion of $(x_1 + x_2 + \dots + x_k)^n$ compared to a standard binomial expansion?

**Hint:** Think about how terms are formed when choosing from $k$ options instead of 2 across $n$ brackets.

**Solution:**
**Answer:** In a binomial expansion $(x+y)^n$, each bracket offers 2 choices ($x$ or $y$). In a multinomial expansion $(x_1 + x_2 + \dots + x_k)^n$, each of the $n$ brackets offers $k$ choices, representing the distribution of $n$ items into $k$ distinct bins.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, coefficients]
- **Source:** openlearn-lesson

**Front:** What does the multinomial coefficient $\frac{n!}{r_1! r_2! \dots r_k!}$ represent combinatorially?

**Hint:** Think of permutations of multination items where items in each group are identical.

**Solution:**
**Answer:** It represents the number of ways to arrange $n$ items into $k$ distinct groups of sizes $r_1, r_2, \dots, r_k$ such that $r_1 + r_2 + \dots + r_k = n$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, expansion-formula]
- **Source:** openlearn-lesson

**Front:** State the general expansion formula for $(x_1 + x_2 + \dots + x_k)^n$ where $n \in \mathbb{N}$.

**Hint:** Sum over all non-negative integer solutions of $r_1 + r_2 + \dots + r_k = n$.

**Solution:**
**Answer:** $\sum_{r_1 + r_2 + \dots + r_k = n} \frac{n!}{r_1! r_2! \dots r_k!} x_1^{r_1} x_2^{r_2} \dots x_k^{r_k}$, where $r_i \ge 0$ for all $i$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, general-term]
- **Source:** openlearn-lesson

**Front:** What is the expression for the general term of a multinomial expansion $(x_1 + x_2 + \dots + x_k)^n$?

**Hint:** It contains the multinomial coefficient and the product of powers $x_1^{r_1} \dots x_k^{r_k}$.

**Solution:**
**Answer:** $T = \frac{n!}{r_1! r_2! \dots r_k!} x_1^{r_1} x_2^{r_2} \dots x_k^{r_k}$, subject to the constraint $r_1 + r_2 + \dots + r_k = n$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, trinomial]
- **Source:** openlearn-lesson

**Front:** Write down the multinomial expansion formula specifically for a trinomial $(x + y + z)^n$.

**Hint:** Here $k = 3$, so the summation indices are $r, s, t$ summing to $n$.

**Solution:**
**Answer:** $(x + y + z)^n = \sum_{r + s + t = n} \frac{n!}{r! s! t!} x^r y^s z^t$, where $r, s, t \ge 0$ are integers.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, term-counting]
- **Source:** openlearn-lesson

**Front:** How do you derive the total number of terms in the expansion of a trinomial $(x + y + z)^n$ using binomial grouping?

**Hint:** Rewrite $(x + y + z)^n$ as $[(x + y) + z]^n$ and expand using standard binomial theorem.

**Solution:**
**Answer:** 
1. Group as $[(x+y) + z]^n = \sum_{r=0}^{n} {}^nC_r (x+y)^{n-r} z^r$.
2. The $(x+y)^{n-r}$ term contributes $(n-r+1)$ terms.
3. Summing from $r=0$ to $n$ gives $(n+1) + n + \dots + 1 = \frac{(n+1)(n+2)}{2} = {}^{n+2}C_2$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, term-counting]
- **Source:** openlearn-lesson

**Front:** What is the formula for the total number of dissimilar terms in the expansion of $(x_1 + x_2 + \dots + x_k)^n$?

**Hint:** It is given by combinations with repetition, equivalent to non-negative integer solutions.

**Solution:**
**Answer:** The total number of terms is ${}^{n + k - 1}C_{k - 1}$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, trinomial-coefficient]
- **Source:** openlearn-lesson

**Front:** Find the coefficient of $x^2 y^3 z^5$ in the expansion of $(x + y + z)^{10}$.

**Hint:** Match $r=2, s=3, t=5$ in $\frac{10!}{r!s!t!}$.

**Solution:**
**Answer:** 
1. Identify $r=2, s=3, t=5$ such that $2+3+5 = 10$.
2. Compute coefficient $\frac{10!}{2! 3! 5!}$.
3. Result: $\frac{3628800}{2 \times 6 \times 120} = 2520$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, coefficient-extraction]
- **Source:** openlearn-lesson

**Front:** Find the coefficient of $x^2 y^2 z^3$ in the expansion of $(x - 2y + z)^7$.

**Hint:** Include the negative sign and constant coefficient factors in the general term.

**Solution:**
**Answer:** 
1. General term: $\frac{7!}{r! s! t!} x^r (-2y)^s z^t = \frac{7!}{r! s! t!} (-2)^s x^r y^s z^t$.
2. Set $r=2, s=2, t=3$.
3. Compute $\frac{7!}{2! 2! 3!} (-2)^2 = 210 \times 4 = 840$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, pitfall]
- **Source:** openlearn-lesson

**Front:** Why must you be extremely careful before applying the term count formula ${}^{n+k-1}C_{k-1}$ to expressions like $(1 + 2x + x^2)^n$?

**Hint:** Check whether like terms combine after expansion.

**Solution:**
**Answer:** 
1. The formula ${}^{n+k-1}C_{k-1}$ assumes all variables are independent and no terms combine.
2. Here, $(1 + 2x + x^2)^n = [(1+x)^2]^n = (1+x)^{2n}$, which collapses to a binomial with only $2n + 1$ terms.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, common-mistakes]
- **Source:** openlearn-lesson

**Front:** What is the error in finding the number of terms in $(x + 2y + 3z)^6$ by just counting the variables and plugging into ${}^{n+k-1}C_{k-1}$ directly without checking coefficients?

**Hint:** Are $x, y, z$ independent variables with no linear dependencies?

**Solution:**
**Answer:** In this case $x, y, z$ are independent variables, so direct application of ${}^{6+3-1}C_{3-1} = {}^8C_2 = 28$ is correct. The trap is failing to check for variable dependencies or collapsed polynomial bases when terms share common factors.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, term-counting]
- **Source:** openlearn-lesson

**Front:** Find the number of dissimilar terms in the expansion of $(x + 2y + z)^8$.

**Hint:** Use $n = 8$ and $k = 3$ in ${}^{n+k-1}C_{k-1}$.

**Solution:**
**Answer:** 
1. Here $n = 8, k = 3$.
2. Number of terms = ${}^{8 + 3 - 1}C_{3 - 1} = {}^{10}C_2$.
3. Result: $\frac{10 \times 9}{2} = 45$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, simplification]
- **Source:** openlearn-lesson

**Front:** Find the number of dissimilar terms in $(1 + 4x + 6x^2 + 4x^3 + x^4)^{10}$.

**Hint:** Recognize the coefficients $1, 4, 6, 4, 1$ as Pascal's triangle row 4.

**Solution:**
**Answer:** 
1. Recognize $1 + 4x + 6x^2 + 4x^3 + x^4 = (1+x)^4$.
2. The expression simplifies to $[(1+x)^4]^{10} = (1+x)^{40}$.
3. Number of terms in $(1+x)^{40}$ is $40 + 1 = 41$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, simplification]
- **Source:** openlearn-lesson

**Front:** Find the number of dissimilar terms in the expansion of $(1 - 3x + 3x^2 - x^3)^{15}$.

**Hint:** Identify the cubic binomial expansion inside the brackets.

**Solution:**
**Answer:** 
1. Recognize $1 - 3x + 3x^2 - x^3 = (1-x)^3$.
2. Rewrite as $[(1-x)^3]^{15} = (1-x)^{45}$.
3. Number of terms is $45 + 1 = 46$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, conceptual]
- **Source:** openlearn-lesson

**Front:** Describe how multinomial coefficient symmetry manifests when indices are permuted.

**Hint:** What happens to $\frac{n!}{r_1! r_2! \dots r_k!}$ if you swap $r_1$ and $r_2$?

**Solution:**
**Answer:** The multinomial coefficient is invariant under any permutation of its lower indices $(r_1, r_2, \dots, r_k)$, reflecting the symmetric nature of distributing items among equivalent partition bins.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [multinomial-theorem, proof]
- **Source:** openlearn-lesson

**Front:** Outline the combinatorial proof for the total number of terms ${}^{n+k-1}C_{k-1}$ using the stars-and-bars method.

**Hint:** Think of distributing $n$ identical items (degree sum $n$) into $k$ distinct variable boxes.

**Solution:**
**Answer:** 
1. We seek non-negative integer solutions to $r_1 + r_2 + \dots + r_k = n$.
2. By stars and bars, this is equivalent to arranging $n$ identical stars and $k-1$ bars.
3. Total positions = $n + k - 1$, choosing $k-1$ positions for bars gives ${}^{n+k-1}C_{k-1}$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, four-term]
- **Source:** openlearn-lesson

**Front:** Write down the general term and summation formula for a four-term multinomial $(x + y + z + u)^n$.

**Hint:** Four variables means indices $p, q, r, s$ summing to $n$.

**Solution:**
**Answer:** 
Expansion: $\sum_{p + q + r + s = n} \frac{n!}{p! q! r! s!} x^p y^q z^r u^s$.
General term: $T = \frac{n!}{p! q! r! s!} x^p y^q z^r u^s$ where $p+q+r+s=n$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [multinomial-theorem, binomial-comparison]
- **Source:** openlearn-lesson

**Front:** How does the multinomial theorem reduce to the standard binomial theorem when $k = 2$?

**Hint:** Set $k = 2$ in the multinomial summation formula.

**Solution:**
**Answer:** 
1. For $k = 2$, the sum is $r_1 + r_2 = n$, so $r_2 = n - r_1$.
2. Setting $r_1 = r$, the coefficient becomes $\frac{n!}{r! (n-r)!} = {}^nC_r$.
3. The sum reduces to $\sum_{r=0}^{n} {}^nC_r x_1^r x_2^{n-r}$, which is the standard binomial theorem.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [multinomial-theorem, negative-exponents-trap]
- **Source:** openlearn-lesson

**Front:** Can the multinomial theorem be applied directly when powers in the bracket are negative or fractional (e.g., $(x^{-1} + y + z)^5$)?

**Hint:** Check the definition of multinomial exponents $r_i$.

**Solution:**
**Answer:** 
1. Standard multinomial theorem requires $r_i$ to be non-negative integers summing to $n$.
2. If terms have negative or fractional powers, you must treat them carefully or convert them using negative index series expansions rather than direct multinomial coefficient counting.

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [multinomial-theorem, self-test]
- **Source:** openlearn-lesson

**Front:** What is the total number of terms in the expansion of $(x + y + z)^{10}$? (Self-Test MCQ Anchor)

**Hint:** Use the trinomial term count formula with $n = 10, k = 3$.

**Solution:**
**Answer:** 
1. Use ${}^{n+k-1}C_{k-1}$ with $n = 10, k = 3$.
2. ${}^{10 + 3 - 1}C_{3 - 1} = {}^{12}C_2 = \frac{12 \times 11}{2} = 66$.
3. **Answer:** 66.
