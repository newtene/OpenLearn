---
deckId: "jee-mathematics-sequences-and-series-properties-of-arithmetic-progression-deck-01"
lessonId: "jee-mathematics-sequences-and-series-properties-of-arithmetic-progression"
title: "Properties of Arithmetic Progression Deck 1"
subject: "Mathematics"
chapter: "Sequences and Series"
description: "Covers linear transformations of A.P., symmetric term choices, signs of common difference, and term extraction from ends."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** arithmetic-progression, scaling, linear-transformation
- **Source:** Property 1

**Front:** What happens to the common difference of an arithmetic progression when every term is multiplied by a nonzero constant $k$?

**Hint:** Consider how adjacent terms $a_{r+1}$ and $a_r$ scale under multiplication by $k$.

**Solution:**
**Answer:** The new common difference becomes $kd$.
1. Let the original A.P. have common difference $d$, so $a_{r+1} - a_r = d$.
2. Multiplying each term by $k$ gives $c_r = k a_r$.
3. The new difference is $c_{r+1} - c_r = k a_{r+1} - k a_r = k(a_{r+1} - a_r) = kd$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** arithmetic-progression, shifting, common-difference
- **Source:** Property 1

**Front:** If each term of an A.P. with common difference $d$ is increased by a constant $k$, what is the common difference of the new sequence?

**Hint:** Adding a constant shifts every term by the exact same amount.

**Solution:**
**Answer:** The common difference remains unchanged at $d$.
1. Let $b_r = a_r + k$.
2. The difference between consecutive new terms is $b_{r+1} - b_r = (a_{r+1} + k) - (a_r + k)$.
3. This simplifies to $a_{r+1} - a_r = d$, showing that uniform shifting alters neither the spacing nor the common difference.

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** arithmetic-progression, transformation, computation
- **Source:** Example 1

**Front:** An A.P. has first term $3$ and common difference $4$. If a new sequence is defined by $b_r = 5a_r - 2$, what is the common difference of $\{b_r\}$?

**Hint:** Scaling by $5$ multiplies the common difference, while subtracting $2$ has no effect on it.

**Solution:**
**Answer:** The common difference is $20$.
1. The original common difference is $d = 4$.
2. Transforming $a_r$ to $5a_r - 2$ scales the common difference by $5$ and shifts it by $0$.
3. Thus, the new common difference is $D = 5d = 5(4) = 20$.

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** arithmetic-progression, symmetric-choice, odd-terms
- **Source:** Property 2

**Front:** When solving problems involving the sum of an odd number of consecutive terms in an A.P. (such as $3$ or $5$ terms), what is the standard symmetric choice of terms?

**Hint:** Center the terms around $a$ with a common difference of $d$.

**Solution:**
**Answer:** Choose terms as $a - d, a, a + d$ (for $3$ terms) or $a - 2d, a - d, a, a + d, a + 2d$ (for $5$ terms).
1. Centering around $a$ ensures that adding the terms cancels all $d$ terms immediately.
2. This isolates $a$ as a single-variable equation upon summation.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** arithmetic-progression, symmetric-choice, even-terms
- **Source:** Property 2

**Front:** When setting up four consecutive terms in an A.P. symmetrically to find their sum, what common difference should be used between adjacent variables in the choice?

**Hint:** To keep coefficients symmetric and avoid fractions, the gap between consecutive terms in a $4$-term choice is $2d$.

**Solution:**
**Answer:** The common difference between adjacent terms in the symmetric choice is $2d$.
1. The four terms are chosen as $a - 3d, a - d, a + d, a + 3d$.
2. The difference between $(a - d)$ and $(a - 3d)$ is $(a - d) - (a - 3d) = 2d$.

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** arithmetic-progression, three-terms, sum-product
- **Source:** Example 3

**Front:** The sum of three numbers in A.P. is $15$ and their product is $80$. What is the middle term?

**Hint:** Use the symmetric choice $a-d, a, a+d$ and add them.

**Solution:**
**Answer:** The middle term is $5$.
1. Let the three numbers be $a - d, a, a + d$.
2. Their sum is $(a - d) + a + (a + d) = 3a = 15$.
3. Solving for $a$ gives $a = 5$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** arithmetic-progression, sum-of-squares, symmetric-terms
- **Source:** Example 4

**Front:** If four numbers in A.P. are chosen as $a - 3d, a - d, a + d, a + 3d$, how does the sum of their squares simplify algebraically?

**Hint:** Use the identity $(x - y)^2 + (x + y)^2 = 2(x^2 + y^2)$.

**Solution:**
**Answer:** The sum of their squares simplifies to $4a^2 + 20d^2$.
1. Expand $(a - 3d)^2 + (a - d)^2 + (a + d)^2 + (a + 3d)^2$.
2. Group pairs: $(a - 3d)^2 + (a + 3d)^2 = 2(a^2 + 9d^2)$ and $(a - d)^2 + (a + d)^2 = 2(a^2 + d^2)$.
3. Summing them yields $2(2a^2 + 10d^2) = 4a^2 + 20d^2$.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** arithmetic-progression, sign-of-d, increasing-decreasing
- **Source:** Property 3

**Front:** What condition on the common difference $d$ defines a strictly decreasing arithmetic progression?

**Hint:** Each subsequent term must be smaller than the preceding term.

**Solution:**
**Answer:** The common difference must be negative ($d < 0$).
1. In a decreasing A.P., $T_{r+1} < T_r$ for all $r \ge 1$.
2. Since $T_{r+1} - T_r = d$, this inequality forces $d < 0$.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** arithmetic-progression, first-negative-term, inequality
- **Source:** Example 5

**Front:** For the decreasing A.P. $24, 21, 18, 15, \dots$, what is the index $n$ of the first negative term?

**Hint:** Express $T_n$ as a linear function of $n$ and solve $T_n < 0$.

**Solution:**
**Answer:** The $10$-th term is the first negative term ($T_{10} = -3$).
1. Here $a = 24$ and $d = -3$, so $T_n = 24 + (n-1)(-3) = 27 - 3n$.
2. Set $27 - 3n < 0 \implies 3n > 27 \implies n > 9$.
3. The smallest integer strictly greater than $9$ is $10$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** arithmetic-progression, term-from-end, reverse-counting
- **Source:** Property 4

**Front:** In a finite arithmetic progression with $n$ terms and first term $a$, what is the formula for the $k$-th term measured from the end?

**Hint:** The $k$-th term from the end corresponds to the $(n - k + 1)$-th term from the beginning.

**Solution:**
**Answer:** $T_k\text{ (from end)} = a + (n - k)d$, or equivalently $\ell - (k - 1)d$.
1. Counting backwards from the end shifts the index from $n$ down by $k-1$ steps.
2. Thus $T_{n-k+1} = a + (n - k)d$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** arithmetic-progression, last-four-terms, number-of-terms
- **Source:** Example 6

**Front:** The sum of the first four terms of an A.P. with $a = 11$ is $56$. What is the common difference $d$?

**Hint:** Set up $T_1 + T_2 + T_3 + T_4 = 4a + 6d = 56$.

**Solution:**
**Answer:** The common difference is $d = 2$.
1. $4a + 6d = 56$.
2. Substitute $a = 11 \implies 4(11) + 6d = 56 \implies 44 + 6d = 56$.
3. $6d = 12 \implies d = 2$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** arithmetic-progression, equidistant-sum, pairing
- **Source:** Property 5

**Front:** What is the constant sum of two terms equidistant from the beginning and the end in a finite A.P. of $n$ terms with first term $a$ and last term $\ell$?

**Hint:** The $+d$ increments from the start cancel the $-d$ decrements from the end.

**Solution:**
**Answer:** $T_k + T_{n - k + 1} = a + \ell$.
1. $T_k = a + (k - 1)d$ and $T_{n - k + 1} = a + (n - k)d$.
2. Summing them yields $2a + (n - 1)d = a + [a + (n - 1)d] = a + \ell$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** arithmetic-progression, equidistant-shortcut, sum
- **Source:** Example 7

**Front:** In a $20$-term A.P., if $T_4 + T_{17} = 32$, what is the value of the sum of all $20$ terms ($S_{20}$)?

**Hint:** Note that $4 + 17 = 21 = 20 + 1$, making $(T_4, T_{17})$ an equidistant pair equal to $a + \ell$.

**Solution:**
**Answer:** $S_{20} = 320$.
1. By Property 5, $T_4 + T_{17} = a + \ell = 32$.
2. The sum of $20$ terms is $S_{20} = \frac{20}{2}(a + \ell) = 10 \times 32 = 320$.

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** arithmetic-progression, grouping, natural-numbers
- **Source:** Example 8

**Front:** When natural numbers are grouped as $(1), (2, 3, 4), (5, 6, 7, 8, 9), \dots$, how many terms are contained in the $n$-th group?

**Hint:** The number of terms in each group forms an A.P.: $1, 3, 5, \dots$.

**Solution:**
**Answer:** There are $2n - 1$ terms in the $n$-th group.
1. The sequence of group sizes is $1, 3, 5, \dots$, which is an A.P. with first term $1$ and common difference $2$.
2. The $n$-th term of this sequence is $1 + (n - 1)(2) = 2n - 1$.

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** arithmetic-progression, arithmetic-mean, three-terms
- **Source:** Property 7

**Front:** If three numbers $a, b, c$ are in arithmetic progression, what algebraic relation must hold between them?

**Hint:** The middle term is the arithmetic mean of the outer two.

**Solution:**
**Answer:** $2b = a + c$ (or $b = \frac{a + c}{2}$).
1. For consecutive terms in A.P., $b - a = c - b$.
2. Rearranging gives $2b = a + c$.

## Card 16
- **Type:** application
- **Difficulty:** easy
- **Tags:** arithmetic-progression, three-terms, unknown
- **Source:** Example 9

**Front:** If $(x + 1), 3x, (4x + 2)$ are the first three terms of an A.P., what is the value of $x$?

**Hint:** Apply the condition $2b = a + c$.

**Solution:**
**Answer:** $x = 3$.
1. Using $2(3x) = (x + 1) + (4x + 2)$:
2. $6x = 5x + 3 \implies x = 3$.

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** arithmetic-progression, equidistant-mean, general-property
- **Source:** Property 6

**Front:** What is the equidistant mean property expressing term $a_n$ in terms of two terms located $k$ steps before and after it?

**Hint:** $a_n$ is the average of $a_{n-k}$ and $a_{n+k}$.

**Solution:**
**Answer:** $a_n = \frac{1}{2}(a_{n - k} + a_{n + k})$.
1. $a_{n-k} = a_n - kd$ and $a_{n+k} = a_n + kd$.
2. Their sum is $2a_n$, so dividing by $2$ yields $a_n$.

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** arithmetic-progression, equidistant-mean, evaluation
- **Source:** Example 10

**Front:** If $a_1, a_2, \dots$ are in A.P. and $a_5 + a_{15} = 40$, what is the value of $a_{10}$?

**Hint:** Notice that $10$ is the exact midpoint between $5$ and $15$.

**Solution:**
**Answer:** $a_{10} = 20$.
1. By the equidistant mean property with $k = 5$, $a_{10} = \frac{1}{2}(a_5 + a_{15})$.
2. Substituting $a_5 + a_{15} = 40$ gives $a_{10} = \frac{40}{2} = 20$.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** arithmetic-progression, common-difference, symmetric-trap
- **Source:** Common Mistakes

**Front:** **JEE Trap:** When 4 terms in A.P. are chosen as $a - 3d, a - d, a + d, a + 3d$, what is the common difference of this progression?

**Hint:** Subtract the first term from the second term: $(a - d) - (a - 3d)$.

**Solution:**
**Answer:** The common difference is $2d$, not $d$.
1. Evaluating $T_2 - T_1 = (a - d) - (a - 3d) = 2d$.
2. Confusing this with $d$ is a frequent error when computing subsequent terms or formulas.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** arithmetic-progression, radical-telescoping, quiz-derivative
- **Source:** Example 2 / Quiz

**Front:** If $a_1, a_2, \dots, a_n$ are positive terms in A.P. with common difference $d \neq 0$, what does the sum $\sum_{k=1}^{n-1} \frac{1}{\sqrt{a_k} + \sqrt{a_{k+1}}}$ simplify to?

**Hint:** Rationalize each term's denominator to create telescoping radical differences.

**Solution:**
**Answer:** $\frac{n - 1}{\sqrt{a_1} + \sqrt{a_n}}$.
1. Rationalizing each term introduces $\frac{\sqrt{a_{k+1}} - \sqrt{a_k}}{d}$ in every summand.
2. Factoring out $\frac{1}{d}$ telescopes internal radicals to leave $\frac{\sqrt{a_n} - \sqrt{a_1}}{d}$, which simplifies to $\frac{n - 1}{\sqrt{a_1} + \sqrt{a_n}}$.
