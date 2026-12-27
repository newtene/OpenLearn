---
deckId: "jee-mathematics-sequences-and-series-sigma-notation-and-special-series-deck-01"
lessonId: "jee-mathematics-sequences-and-series-sigma-notation-and-special-series"
title: "Sigma Notation and Standard Summation Results"
subject: "Mathematics"
chapter: "Sequences and Series"
description: "Master sigma notation components, linearity theorems, standard summation formulas for natural numbers, squares, cubes, and fourth powers, and advanced JEE problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [sigma-notation, definitions, fundamentals]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** What do the components $r$, $1$, $n$, and $a_r$ represent in the sigma notation expression $\sum_{r=1}^{n} a_r$?

**Hint:** Think of sigma notation as a loop instruction in programming that iterates over indices.

**Solution:**
**Answer:**
1. $r$: The **index of summation** (counting variable).
2. $1$: The **lower limit** (starting value of $r$).
3. $n$: The **upper limit** (ending value of $r$).
4. $a_r$: The **general term** ($r^{\text{th}}$ term) of the series being summed.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sigma-notation, linearity, sum-difference-rule]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/sigma-notation-parts.webp

**Front:** State the Sum and Difference Rule (linearity theorem) for sigma notation.

**Hint:** Splitting a sum of two terms into two separate sums.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} (a_r \pm b_r) = \sum_{r=1}^{n} a_r \pm \sum_{r=1}^{n} b_r$$
The sum of a sum/difference is equal to the sum/difference of the individual sums.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sigma-notation, linearity, constant-multiple-rule]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** State the Constant Multiple Rule for sigma notation where $k$ is independent of $r$.

**Hint:** Factors that do not depend on the summation index can be moved outside the $\Sigma$ symbol.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} k a_r = k \sum_{r=1}^{n} a_r$$
A constant factor multiplies the entire evaluated sum.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sigma-notation, constant-sum]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** Evaluate $\sum_{r=1}^{n} k$, where $k$ is a constant independent of $r$.

**Hint:** Adding the same number $k$ to itself $n$ times.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} k = nk$$
Adding $k$ from $r=1$ to $n$ produces $n$ terms of $k$, totaling $nk$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [natural-numbers, arithmetic-progression, proofs]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/triangular-number-rectangle.webp

**Front:** Outline the classic reverse-addition proof for the sum of the first $n$ natural numbers, $\sum_{r=1}^{n} r = \frac{n(n+1)}{2}$.

**Hint:** Write the sum $S$ forward, write it backward below it, and add the two equations term by term.

**Solution:**
**Answer:**
1. Let $S = 1 + 2 + \dots + n$.
2. Write in reverse: $S = n + (n-1) + \dots + 1$.
3. Adding both gives $2S = (n+1) + (n+1) + \dots + (n+1)$ ($n$ times).
4. Thus $2S = n(n+1) \implies S = \frac{n(n+1)}{2}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [natural-numbers, odd-numbers, corollaries]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** What is the formula for the sum of the first $n$ odd natural numbers, $\sum_{r=1}^{n} (2r-1)$?

**Hint:** Express it in terms of $\sum r$ and $\sum 1$ using linearity.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} (2r-1) = n^2$$
Derived as $2\sum r - \sum 1 = 2\frac{n(n+1)}{2} - n = n^2 + n - n = n^2$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [natural-numbers, even-numbers, corollaries]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** What is the formula for the sum of the first $n$ even natural numbers, $\sum_{r=1}^{n} 2r$?

**Hint:** Factor out the constant $2$ and apply $\sum r$.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} 2r = n(n+1)$$
Derived as $2\sum_{r=1}^{n} r = 2 \cdot \frac{n(n+1)}{2} = n(n+1)$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sum-of-squares, telescoping-identity, proofs]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/square-pyramidal-sum.webp

**Front:** Explain how the algebraic identity $(r+1)^3 - r^3 = 3r^2 + 3r + 1$ is used to derive the sum of squares formula $\sum_{r=1}^{n} r^2 = \frac{n(n+1)(2n+1)}{6}$.

**Hint:** Sum both sides from $r=1$ to $n$ and observe how the left side telescopes.

**Solution:**
**Answer:**
1. Summing $(r+1)^3 - r^3$ telescopes the LHS to $(n+1)^3 - 1^3 = n^3 + 3n^2 + 3n$.
2. Equate to $3\sum r^2 + 3\sum r + \sum 1$.
3. Substitute $\sum r = \frac{n(n+1)}{2}$ and $\sum 1 = n$.
4. Isolate $\sum r^2$ to obtain $\frac{n(n+1)(2n+1)}{6}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sum-of-squares, standard-results]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** State the closed-form formula for the sum of squares of the first $n$ natural numbers, $\sum_{r=1}^{n} r^2$.

**Hint:** It involves a product of three linear terms in $n$ divided by $6$.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} r^2 = \frac{n(n+1)(2n+1)}{6}$$
Valid for all natural numbers $n \ge 1$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sum-of-cubes, nicomachus-theorem, proofs]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/nicomachus-sum-of-cubes.webp

**Front:** State Nicomachus's theorem relating the sum of the first $n$ cubes to the sum of the first $n$ natural numbers.

**Hint:** The sum of cubes equals the square of another known sum.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} r^3 = \left(\sum_{r=1}^{n} r\right)^2 = \frac{n^2(n+1)^2}{4}$$
The sum of the first $n$ cubes is identically equal to the square of the sum of the first $n$ natural numbers.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sum-of-fourth-powers, standard-results]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** State the closed-form formula for the sum of fourth powers of the first $n$ natural numbers, $\sum_{r=1}^{n} r^4$.

**Hint:** Denominator is $30$, and numerator has four factors including $(3n^2 + 3n - 1)$.

**Solution:**
**Answer:**
$$\sum_{r=1}^{n} r^4 = \frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}$$
Derived via telescoping $(r+1)^5 - r^5$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-sum, worked-examples]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** Find the sum of the series to $n$ terms whose general term is $T_n = 3n + 2$.

**Hint:** Apply linearity theorems to split $\sum (3r + 2)$ into $3\sum r + \sum 2$.

**Solution:**
**Answer:**
1. $S_n = \sum_{r=1}^{n} (3r + 2) = 3\sum r + \sum 2$.
2. Substitute $3\frac{n(n+1)}{2} + 2n$.
3. Combine over common denominator: $\frac{3n^2 + 3n + 4n}{2} = \frac{n(3n+7)}{2}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [method-of-differences, quadratic-series]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/square-pyramidal-sum.webp

**Front:** How do you determine the $n^{\text{th}}$ term $T_n$ of a series whose first differences form an Arithmetic Progression?

**Hint:** Use the method of differences by writing $S_n$ and shifting it by one term.

**Solution:**
**Answer:**
1. Write $S_n = a_1 + a_2 + \dots + a_n$ and $S_n = 0 + a_1 + \dots + a_{n-1} + a_n$.
2. Subtracting yields $0 = a_1 + [d_1 + d_2 + \dots + d_{n-1}] - T_n$, where differences $d_k$ form an A.P.
3. Sum the bracketed A.P. to isolate $T_n$ as a quadratic polynomial in $n$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [functional-equations, jee-advanced]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** If $\sum_{k=1}^{n} f(a+k) = 16(2^n - 1)$ where $f(x+y)=f(x)f(y)$ and $f(1)=2$, what is the strategy to find $a$?

**Hint:** Determine $f(k) = 2^k$, factor $f(a)$ out of the summation, and sum the resulting geometric progression.

**Solution:**
**Answer:**
1. Functional equation gives $f(k) = 2^k$ and $f(a) = 2^a$.
2. $\sum_{k=1}^{n} f(a+k) = 2^a \sum_{k=1}^{n} 2^k = 2^a \cdot 2(2^n - 1) = 2^{a+1}(2^n - 1)$.
3. Equate $2^{a+1}(2^n - 1) = 16(2^n - 1) \implies 2^{a+1} = 2^4 \implies a = 3$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [algebraic-simplification, ratio-of-sums, jee-level]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/nicomachus-sum-of-cubes.webp

**Front:** When evaluating the sum $\sum \frac{1^3 + 2^3 + \dots + r^3}{1 + 3 + \dots + (2r-1)}$, how should you simplify the general term $t_r$ before summing?

**Hint:** Replace numerator with $\frac{r^2(r+1)^2}{4}$ and denominator with $r^2$.

**Solution:**
**Answer:**
1. Numerator $= \sum_{k=1}^{r} k^3 = \frac{r^2(r+1)^2}{4}$.
2. Denominator $= \sum_{k=1}^{r} (2k-1) = r^2$.
3. Divide: $t_r = \frac{r^2(r+1)^2 / 4}{r^2} = \frac{(r+1)^2}{4} = \frac{r^2}{4} + \frac{r}{2} + \frac{1}{4}$, then apply linearity.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [linearity, common-mistakes]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** Compare the incorrect operation $\sum_{r=1}^{n} r a_r = r \sum_{r=1}^{n} a_r$ with the correct Constant Multiple Rule.

**Hint:** Can an expression containing the summation index $r$ be factored out of $\Sigma$?

**Solution:**
**Answer:**
1. **Incorrect:** Pulling an $r$-dependent term outside the sum ($r$ is not a constant).
2. **Correct:** Only constants $k$ independent of $r$ can be factored: $\sum_{r=1}^{n} k a_r = k \sum_{r=1}^{n} a_r$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [limits, index-bounds, common-mistakes]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** Compare evaluating $\sum_{r=1}^{n} k$ versus $\sum_{r=0}^{n} k$ where $k$ is a constant.

**Hint:** Count the exact number of terms from $r=1$ to $n$ versus $r=0$ to $n$.

**Solution:**
**Answer:**
1. $\sum_{r=1}^{n} k = nk$ ($n$ terms from $1$ to $n$).
2. $\sum_{r=0}^{n} k = (n+1)k$ ($n+1$ terms from $0$ to $n$, inclusive). Number of terms equals upper limit minus lower limit plus one.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, constant-sum, common-mistakes]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

**Front:** What is the most common beginner error when evaluating $\sum_{r=1}^{n} c$ (where $c$ is a constant number like $5$), and what is the correct result?

**Hint:** Beginners often write the single constant value instead of multiplying by $n$.

**Solution:**
**Answer:**
1. **Trap:** Writing $\sum_{r=1}^{n} 5 = 5$ (treating it as a single term).
2. **Correct:** $\sum_{r=1}^{n} 5 = 5n$ because the constant $5$ is added $n$ times ($5 + 5 + \dots + 5$).

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [sigma-notation, visual-aids, diagrams]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.md

## Asset: assets/sigma-notation-parts.webp

**Front:** According to the diagram illustrating sigma notation parts, what is the positioning of the lower limit, upper limit, and general term relative to the $\Sigma$ symbol?

**Hint:** Check top, bottom, and right side of capital sigma.

**Solution:**
**Answer:**
1. Lower limit ($r=1$) is placed directly **below** the $\Sigma$ symbol.
2. Upper limit ($n$) is placed directly **above** the $\Sigma$ symbol.
3. General term ($a_r$) is placed immediately to the **right** of the $\Sigma$ symbol.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-quiz, summation-evaluation, jee-level]
- **Source:** public/openlearn/content/jee/mathematics/sequences-and-series/sigma-notation-and-special-series.quiz.json

**Front:** Evaluate the numerical sum $\sum_{r=1}^{10} (2r + 3)$ step by step.

**Hint:** Split into $2\sum_{r=1}^{10} r + \sum_{r=1}^{10} 3$ and use standard formulas.

**Solution:**
**Answer:**
1. Split sum: $2\sum_{r=1}^{10} r + \sum_{r=1}^{10} 3$.
2. Calculate $\sum_{r=1}^{10} r = \frac{10 \times 11}{2} = 55$, so $2 \times 55 = 110$.
3. Calculate $\sum_{r=1}^{10} 3 = 3 \times 10 = 30$.
4. Total sum $= 110 + 30 = 140$.
