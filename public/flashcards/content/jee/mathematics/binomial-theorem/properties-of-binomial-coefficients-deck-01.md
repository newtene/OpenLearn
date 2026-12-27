---
deckId: "jee-mathematics-binomial-theorem-properties-of-binomial-coefficients-deck-01"
lessonId: "jee-mathematics-binomial-theorem-properties-of-binomial-coefficients"
subject: "Mathematics"
chapter: "Binomial Theorem"
title: "Properties of Binomial Coefficients - Deck 1"
description: "Core combinatorial definitions, permutation links, symmetry, consecutive ratios, and Pascal's identity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [binomial-coefficients, factorials, definition]
- **Source:** notes

**Front:**
What is the standard algebraic definition of the binomial coefficient ${}^nC_r$ in terms of factorials, and what are the valid domain constraints on $n$ and $r$?

**Hint:**
Think of the formula for choosing $r$ unordered items from $n$ distinct items.

**Solution:**
**Answer:**
1. Formula: ${}^nC_r = \frac{n!}{r!(n-r)!}$.
2. Domain constraints: $n \in \mathbb{N} \cup \{0\}$, and $r$ is an integer such that $0 \le r \le n$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [permutation-link, factorials, property-1]
- **Source:** notes

**Front:**
State Property 1 connecting the combination ${}^nC_r$ and the permutation ${}^nP_r$. Give a one-sentence combinatorial explanation.

**Hint:**
Choosing $r$ items and then arranging them is the same as...

**Solution:**
**Answer:**
1. Formula: ${}^nC_r \cdot r! = {}^nP_r$.
2. Combinatorial meaning: Selecting $r$ distinct items from $n$ items (${}^nC_r$) and then arranging those $r$ selected items in order ($r!$ ways) yields the total number of ordered permutations (${}^nP_r$).

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [permutation-link, problem-solving, property-1]
- **Source:** notes

**Front:**
If ${}^nP_r = 720$ and ${}^nC_r = 120$, find the value of $r$.

**Hint:**
Use Property 1 (${}^nC_r \cdot r! = {}^nP_r$) to isolate $r!$ directly.

**Solution:**
**Answer:**
1. Apply Property 1: ${}^nC_r \cdot r! = {}^nP_r$.
2. Substitute the given values: $120 \cdot r! = 720 \implies r! = \frac{720}{120} = 6$.
3. Since $3! = 6$, we get $r = 3$.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [symmetry, property-2, binomial-coefficients]
- **Source:** notes

**Front:**
What does the symmetry property of binomial coefficients (${}^nC_r = {}^nC_{n-r}$) mean combinatorially?

**Hint:**
Relate selecting items to include versus items to leave behind.

**Solution:**
**Answer:**
1. Combinatorial meaning: Choosing $r$ items to include from a set of $n$ items is identical to choosing the $n - r$ items to leave behind.
2. Algebraic identity: ${}^nC_r = {}^nC_{n-r}$ for $0 \le r \le n$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [equality-rule, symmetry, property-2]
- **Source:** notes

**Front:**
State the equality rule derived from the symmetry property: if ${}^nC_x = {}^nC_y$ (where $x \neq y$), what is the algebraic relation between $x$, $y$, and $n$?

**Hint:**
Use ${}^nC_y = {}^nC_{n-y}$ and equate lower indices.

**Solution:**
**Answer:**
1. Equality rule: ${}^nC_x = {}^nC_y \implies x = y$ or $x + y = n$.
2. Condition: Valid for integers $0 \le x, y \le n$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equality-rule, quadratic-equations, property-2]
- **Source:** notes

**Front:**
Solve for $r$ given the binomial coefficient equation: ${}^{15}C_{3r} = {}^{15}C_{r+3}$.

**Hint:**
Apply the equality rule $3r = r + 3$ or $3r + (r + 3) = 15$, and reject invalid non-integer or out-of-range roots.

**Solution:**
**Answer:**
1. Apply symmetry equality rule: $3r = r + 3 \implies 2r = 3 \implies r = \frac{3}{2}$ (rejected, not an integer).
2. Second case: $3r + (r + 3) = 15 \implies 4r = 12 \implies r = 3$.
3. Domain check: For $r = 3$, $3r = 9$ and $r+3 = 6$, both within $[0, 15]$. Thus $r = 3$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [consecutive-ratio, property-3, algebraic-manipulation]
- **Source:** notes

**Front:**
State the formula for the ratio of two consecutive binomial coefficients, $\frac{{}^nC_r}{{}^nC_{r-1}}$, for $1 \le r \le n$.

**Hint:**
Write both coefficients as factorials and simplify.

**Solution:**
**Answer:**
1. Formula: $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$.
2. Derivation step: $\frac{n!}{r!(n-r)!} \times \frac{(r-1)!(n-r+1)!}{n!} = \frac{n - r + 1}{r}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [consecutive-ratio, summation, property-3]
- **Source:** notes

**Front:**
Show how Property 3 ($\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$) is used to evaluate the sum $\sum_{r=1}^{n} r \frac{{}^nC_r}{{}^nC_{r-1}}$.

**Hint:**
Substitute the ratio formula and cancel the factor $r$ in the numerator and denominator.

**Solution:**
**Answer:**
1. Substitute Property 3: $\sum_{r=1}^{n} r \cdot \frac{n - r + 1}{r}$.
2. Cancel $r$: $\sum_{r=1}^{n} (n - r + 1) = n + (n-1) + \dots + 1$.
3. Result: Sum of first $n$ natural numbers equals $\frac{n(n+1)}{2}$.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pascals-identity, property-4, Pascal-triangle]
- **Source:** notes

**Front:**
What is Pascal's Identity relating ${}^nC_r$, ${}^nC_{r+1}$, and ${}^{n+1}C_{r+1}$? Give its combinatorial interpretation.

**Hint:**
To choose $r+1$ objects from $n+1$ objects, fix one special object...

**Solution:**
**Answer:**
1. Formula: ${}^nC_r + {}^nC_{r+1} = {}^{n+1}C_{r+1}$.
2. Combinatorial meaning: To choose $r+1$ items from $n+1$ items, either include a specific item (${}^nC_r$ ways) or exclude it (${}^nC_{r+1}$ ways).

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [pascals-identity, proof, property-4]
- **Source:** notes

**Front:**
Outline the algebraic proof of Pascal's identity (${}^nC_r + {}^nC_{r+1} = {}^{n+1}C_{r+1}$) by factoring out common factorial terms.

**Hint:**
Write out factorials, expand $(n-r)!$ and $(r+1)!$, and factor out $\frac{n!}{r!(n-r-1)!}$.

**Solution:**
**Answer:**
1. Expand: $\frac{n!}{r!(n-r)!} + \frac{n!}{(r+1)!(n-r-1)!}$.
2. Factor common term $\frac{n!}{r!(n-r-1)!}$: leaves $\left[ \frac{1}{n-r} + \frac{1}{r+1} \right]$.
3. Combine fractions: $\frac{(r+1)+(n-r)}{(n-r)(r+1)} = \frac{n+1}{(r+1)!(n-r)!} = {}^{n+1}C_{r+1}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [hockey-stick, pascals-identity, property-4]
- **Source:** notes

**Front:**
How does Pascal's identity allow you to evaluate the diagonal sum ${}^rC_r + {}^{r+1}C_r + {}^{r+2}C_r + \dots + {}^nC_r$ (Hockey-Stick Identity)?

**Hint:**
Rewrite the first term ${}^rC_r$ as ${}^{r+1}C_{r+1}$ and chain Pascal's identity from left to right.

**Solution:**
**Answer:**
1. Rewrite ${}^rC_r = 1 = {}^{r+1}C_{r+1}$.
2. Combine ${}^{r+1}C_{r+1} + {}^{r+1}C_r = {}^{r+2}C_{r+1}$ using Pascal's identity.
3. Cascade step-by-step to the end: final result is ${}^{n+1}C_{r+1}$ (or ${}^{n+1}C_{n-r}$).

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [index-reduction, property-5, binomial-coefficients]
- **Source:** notes

**Front:**
State Property 5 (Index-Reduction Formula) for ${}^nC_r$ when $n \ge 1$ and $1 \le r \le n$.

**Hint:**
Pull $n$ and $r$ outside the combination symbol to reduce both indices by 1.

**Solution:**
**Answer:**
1. Formula: ${}^nC_r = \frac{n}{r} \cdot {}^{n-1}C_{r-1}$.
2. Extended product form: ${}^nC_r = \frac{n(n-1)(n-2)\cdots(n-r+1)}{r!}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [index-reduction, ratio, property-5]
- **Source:** notes

**Front:**
If $P = {}^{2n}C_n$ and $Q = {}^{2n-1}C_n$, find the ratio $\frac{P}{Q}$ using Property 5 and Property 2.

**Hint:**
First use symmetry on $Q$ to get ${}^{2n-1}C_{n-1}$, then apply index reduction on $P$.

**Solution:**
**Answer:**
1. Symmetry on $Q$: ${}^{2n-1}C_n = {}^{2n-1}C_{(2n-1)-n} = {}^{2n-1}C_{n-1}$.
2. Index reduction on $P$: ${}^{2n}C_n = \frac{2n}{n} \cdot {}^{2n-1}C_{n-1} = 2Q$.
3. Ratio: $\frac{P}{Q} = 2$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [property-5, gauss-pairing, weighted-sum]
- **Source:** notes

**Front:**
Compare the two primary methods for evaluating the weighted sum $\sum_{r=1}^{n} r \cdot {}^nC_r$: Index Reduction (Property 5) versus the Gauss Pairing Method.

**Hint:**
One replaces $r \cdot {}^nC_r$ with $n \cdot {}^{n-1}C_{r-1}$; the other pairs terms from both ends using symmetry.

**Solution:**
**Answer:**
1. Method 1 (Index Reduction): Uses $r \cdot {}^nC_r = n \cdot {}^{n-1}C_{r-1}$ to factor out $n$, reducing the sum to $\sum {}^{n-1}C_{r-1} = 2^{n-1}$.
2. Method 2 (Gauss Pairing): Writes the sum in reverse order using ${}^nC_{n-r} = {}^nC_r$, adds term-by-term to get $n \sum {}^nC_r = n \cdot 2^n$, and divides by $2$.
3. Both yield $n \cdot 2^{n-1}$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [index-increase, property-6, binomial-coefficients]
- **Source:** notes

**Front:**
State Property 6 (Index-Increase Identity) for $\frac{{}^nC_r}{r+1}$.

**Hint:**
Absorbs a denominator factor $r+1$ by increasing both $n$ and $r$ by 1.

**Solution:**
**Answer:**
1. Formula: $\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}$.
2. Condition: Valid for integers $n \ge 0$ and $0 \le r \le n$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [index-increase, proof, property-6]
- **Source:** notes

**Front:**
Briefly derive Property 6 ($\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}$) starting from Property 5 with indices $n+1$ and $r+1$.

**Hint:**
Apply ${}^{n+1}C_{r+1} = \frac{n+1}{r+1} \cdot {}^nC_r$ and rearrange.

**Solution:**
**Answer:**
1. Start with Property 5 index reduction: ${}^{n+1}C_{r+1} = \frac{n+1}{r+1} \cdot {}^nC_r$.
2. Divide both sides by $n+1$: $\frac{{}^{n+1}C_{r+1}}{n+1} = \frac{{}^nC_r}{r+1}$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [alternating-series, property-6, problem-solving]
- **Source:** notes

**Front:**
Evaluate the alternating rational sum $\sum_{r=0}^{n} (-1)^r \frac{{}^nC_r}{r+1}$ using Property 6.

**Hint:**
Convert $\frac{{}^nC_r}{r+1}$ to $\frac{{}^{n+1}C_{r+1}}{n+1}$ and use the binomial expansion of $(1-x)^{n+1}$ at $x=1$.

**Solution:**
**Answer:**
1. Apply Property 6: $\frac{1}{n+1} \sum_{r=0}^{n} (-1)^r {}^{n+1}C_{r+1}$.
2. Recognize the alternating sum of ${}^{n+1}C_k$ starting from index 1 equals ${}^{n+1}C_0 = 1$.
3. Result: $\frac{1}{n+1} \cdot 1 = \frac{1}{n+1}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, index-increase, summation-trap]
- **Source:** notes

**Front:**
What is the classic trap when evaluating $\sum_{r=0}^{n} \frac{{}^nC_r}{r+1}$ using Property 6, and what is the correct evaluation?

**Hint:**
Check which index term from the full sum $\sum_{k=0}^{n+1} {}^{n+1}C_k = 2^{n+1}$ is missing.

**Solution:**
**Answer:**
1. Trap: Assuming the sum equals $\frac{2^{n+1}}{n+1}$ by forgetting that ${}^{n+1}C_0 = 1$ is omitted.
2. Correct evaluation: $\frac{1}{n+1} \sum_{r=0}^{n} {}^{n+1}C_{r+1} = \frac{1}{n+1}\left(2^{n+1} - {}^{n+1}C_0\right) = \frac{2^{n+1} - 1}{n+1}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [pascals-triangle, visual-aid, assets]
- **Source:** assets/pascals-triangle.webp
- **Asset:** assets/pascals-triangle.webp

**Front:**
According to Pascal's triangle shown in the lesson diagram, what is the sum of the entries in row 3 ($n = 3$), and how does this illustrate the total coefficients sum formula $2^n$?

**Hint:**
Row 3 corresponds to $(1+x)^3 = 1 + 3x + 3x^2 + x^3$. Add $1 + 3 + 3 + 1$.

**Solution:**
**Answer:**
1. Row 3 coefficients: ${}^3C_0 = 1$, ${}^3C_1 = 3$, ${}^3C_2 = 3$, ${}^3C_3 = 1$.
2. Sum: $1 + 3 + 3 + 1 = 8 = 2^3$.
3. Illustration: Confirms $\sum_{r=0}^{n} {}^nC_r = 2^n$ for $n=3$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-adapter, equality-rule, property-2]
- **Source:** notes

**Front:**
If ${}^{18}C_r = {}^{18}C_{r+2}$, determine the numerical value of ${}^rC_5$.

**Hint:**
Apply the symmetry equality rule $r + (r+2) = 18$ to find $r$, then evaluate ${}^8C_5$.

**Solution:**
**Answer:**
1. Apply symmetry equality rule: $r + r + 2 = 18 \implies 2r = 16 \implies r = 8$.
2. Evaluate ${}^8C_5$: ${}^8C_5 = {}^8C_3 = \frac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$.
3. Final Answer: $56$.
