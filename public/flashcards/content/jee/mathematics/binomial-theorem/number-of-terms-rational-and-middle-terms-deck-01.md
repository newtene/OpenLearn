---
deckId: "jee-mathematics-binomial-theorem-number-of-terms-rational-and-middle-terms-deck-01"
lessonId: "jee-mathematics-binomial-theorem-number-of-terms-rational-and-middle-terms"
title: "Number of Terms, Rational Terms, and Middle Terms - Deck 1"
subject: "Mathematics"
chapter: "Binomial Theorem"
description: "Core flashcards covering standard binomial terms, sums/differences of binomials, trinomial expansions, and collapsed polynomial counting."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [binomial-theorem, number-of-terms, definition]
- **Source:** lesson-notes

**Front:**
What is the total number of distinct terms in the standard binomial expansion of $(x + a)^n$ where $n \in \mathbb{N}$ and $x, a$ are distinct variables?

**Hint:**
Think about the range of the summation index $r$ as it goes from its lower bound to its upper bound.

**Solution:**
**Answer:** $n + 1$ terms.
1. The general binomial expansion is given by $\sum_{r=0}^{n} {}^nC_r x^{n-r} a^r$.
2. The index $r$ takes all integer values from $0$ to $n$ inclusive.
3. Counting the number of values in $\{0, 1, 2, \dots, n\}$ gives $n - 0 + 1 = n + 1$ terms.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [binomial-theorem, number-of-terms, formula]
- **Source:** lesson-notes

**Front:**
Write down the exact formula for the number of terms in the sum expansion $(x + a)^n + (x - a)^n$ when $n$ is an even natural number.

**Hint:**
When adding $(x+a)^n$ and $(x-a)^n$, all odd powers of $a$ cancel out. How many even values of $r$ exist from $0$ to $n$?

**Solution:**
**Answer:** $\frac{n}{2} + 1$ terms.
1. Addition eliminates all odd-indexed terms ($r = 1, 3, 5, \dots$).
2. Only even values of $r$ ($0, 2, 4, \dots, n$) survive and double.
3. The number of terms from $0$ to $n$ in steps of $2$ is $\frac{n}{2} + 1$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [binomial-theorem, number-of-terms, formula]
- **Source:** lesson-notes

**Front:**
Write down the formula for the number of terms in the difference expansion $(x + a)^n - (x - a)^n$ when $n$ is an even natural number.

**Hint:**
When subtracting $(x-a)^n$ from $(x+a)^n$, which indexed terms survive ($r$ even or $r$ odd)?

**Solution:**
**Answer:** $\frac{n}{2}$ terms.
1. Subtraction eliminates all even-indexed terms ($r = 0, 2, 4, \dots$).
2. Only odd values of $r$ ($1, 3, 5, \dots, n-1$) survive and double.
3. The number of odd integers from $1$ to $n-1$ when $n$ is even is exactly $\frac{n}{2}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [binomial-theorem, number-of-terms, formula]
- **Source:** lesson-notes

**Front:**
What is the number of terms in the difference expansion $(x + a)^n - (x - a)^n$ when $n$ is an odd natural number?

**Hint:**
Consider how the upper limit $n$ affects the last surviving odd index when $n$ is odd.

**Solution:**
**Answer:** $\frac{n + 1}{2}$ terms.
1. Subtraction eliminates all even-indexed terms ($r = 0, 2, 4, \dots$).
2. Surviving terms correspond to odd indices $r = 1, 3, 5, \dots, n$.
3. Counting odd integers from $1$ to an odd upper bound $n$ gives $\frac{n + 1}{2}$ terms.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [binomial-theorem, trinomial, formula]
- **Source:** lesson-notes

**Front:**
What is the formula for the total number of terms in the trinomial expansion $(x + y + z)^n$?

**Hint:**
Group two variables together as a single binomial term and apply the summation of natural numbers or multinomial combinations.

**Solution:**
**Answer:** $\frac{(n + 1)(n + 2)}{2}$ terms.
1. Group as $\{(x + y) + z\}^n$ and expand using binomial theorem to get $\sum_{r=0}^{n} {}^nC_r (x + y)^{n-r} z^r$.
2. Each term $(x + y)^{n-r}$ contributes $(n - r + 1)$ terms.
3. Summing $(n+1) + n + (n-1) + \dots + 1$ yields $\frac{(n + 1)(n + 2)}{2} = {}^{n+2}C_2$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [binomial-theorem, trinomial, derivation]
- **Source:** lesson-notes

**Front:**
Explain how the multinomial coefficient perspective yields $\frac{(n+1)(n+2)}{2}$ terms for $(x + y + z)^n$.

**Hint:**
Express a general term of $(x + y + z)^n$ as $\frac{n!}{r!s!t!} x^r y^s z^t$ and state the constraint on non-negative integers $r, s, t$.

**Solution:**
**Answer:** Equivalent to non-negative integer solutions of $r + s + t = n$.
1. Every term in $(x + y + z)^n$ has the form $x^r y^s z^t$ where $r, s, t \ge 0$ and $r + s + t = n$.
2. By stars and bars combinatorics, the number of non-negative integer solutions to $r + s + t = n$ is ${}^{n + 3 - 1}C_{3 - 1}$.
3. This simplifies to ${}^{n+2}C_2 = \frac{(n+1)(n+2)}{2}$.

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [binomial-theorem, number-of-terms, application]
- **Source:** lesson-notes

**Front:**
Find the number of terms in the expansion of $(x + 2)^{10} - (x - 2)^{10}$.

**Hint:**
Identify $n = 10$ (even) and recall whether addition or subtraction of binomials retains even or odd indices.

**Solution:**
**Answer:** $5$ terms.
1. Here $n = 10$ is even, and the operation is subtraction: $(x+a)^n - (x-a)^n$.
2. Subtraction keeps only odd indices $r = 1, 3, 5, 7, 9$.
3. The number of terms is $\frac{n}{2} = \frac{10}{2} = 5$.

---

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [binomial-theorem, trinomial, application]
- **Source:** lesson-notes

**Front:**
Calculate the number of terms in the expansion of $(x + 2y + z)^8$.

**Hint:**
Use the trinomial term-count formula directly with $n = 8$.

**Solution:**
**Answer:** $45$ terms.
1. The variables $x$, $2y$, and $z$ are algebraically independent.
2. Apply the formula $\frac{(n + 1)(n + 2)}{2}$ with $n = 8$.
3. Result $= \frac{(8 + 1)(8 + 2)}{2} = \frac{9 \times 10}{2} = 45$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [binomial-theorem, simplification, application]
- **Source:** lesson-notes

**Front:**
Find the number of terms in the expansion of $(1 + 4x + 6x^2 + 4x^3 + x^4)^{10}$.

**Hint:**
Inspect the coefficients inside the parenthesis ($1, 4, 6, 4, 1$). What binomial power do they represent?

**Solution:**
**Answer:** $41$ terms.
1. Recognize the inner polynomial as Pascal's row $4$: $1 + 4x + 6x^2 + 4x^3 + x^4 = (1 + x)^4$.
2. Substitute into the expression: $\left[(1 + x)^4\right]^{10} = (1 + x)^{40}$.
3. The number of terms in $(1 + x)^{40}$ is $40 + 1 = 41$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [binomial-theorem, comparison]
- **Source:** lesson-notes

**Front:**
Compare the number of terms in $(x + a)^n + (x - a)^n$ versus $(x + a)^n - (x - a)^n$ when $n = 12$ (even).

**Hint:**
Compute $\frac{n}{2} + 1$ for addition and $\frac{n}{2}$ for subtraction when $n = 12$.

**Solution:**
**Answer:** Addition has $7$ terms while subtraction has $6$ terms.
1. For $n = 12$ (even), $(x+a)^n + (x-a)^n$ keeps even $r$ ($0, 2, \dots, 12$), giving $\frac{12}{2} + 1 = 7$ terms.
2. $(x+a)^n - (x-a)^n$ keeps odd $r$ ($1, 3, \dots, 11$), giving $\frac{12}{2} = 6$ terms.

---

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [binomial-theorem, trap, simplification]
- **Source:** lesson-notes

**Front:**
Why is it incorrect to evaluate the number of terms in $(1 + 2x + x^2)^{15}$ using the trinomial formula $\frac{(n+1)(n+2)}{2}$?

**Hint:**
Check whether the terms inside the parenthesis are distinct independent variables or powers of the same base.

**Solution:**
**Answer:** Because $1 + 2x + x^2 = (1 + x)^2$ collapses into a single binomial power.
1. The trinomial formula assumes independent variables $x, y, z$ whose products do not combine.
2. Here $(1 + 2x + x^2)^{15} = \{(1+x)^2\}^{15} = (1 + x)^{30}$.
3. The actual number of terms is $30 + 1 = 31$, not $\frac{17 \times 18}{2} = 153$.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [binomial-theorem, pascals-triangle, diagram]
- **Asset:** assets/pascals-triangle.webp
- **Source:** lesson-notes

**Front:**
Referring to Pascal's Triangle (Row 0 to 5), what geometric symmetry property explains why middle terms have the largest coefficients?

**Hint:**
Look at how entries mirror each other from left to right in any given row of Pascal's triangle.

**Solution:**
**Answer:** Horizontal symmetry of binomial coefficients (${}^nC_r = {}^nC_{n-r}$).
1. Each row is symmetric because ${}^nC_r = {}^nC_{n-r}$.
2. Coefficients increase monotonically from the ends toward the center, peaking at the exact midpoint(s).

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [binomial-theorem, general-term, definition]
- **Source:** lesson-notes

**Front:**
What is the formula for the general term $T_{r+1}$ in the binomial expansion of $(x + y)^n$?

**Hint:**
Involves the binomial coefficient ${}^nC_r$, the first term raised to $(n-r)$, and the second term raised to $r$.

**Solution:**
**Answer:** $T_{r+1} = {}^nC_r x^{n-r} y^r$, where $0 \le r \le n$.
1. This formula gives any specific term in the expansion without writing out all intermediate terms.
2. The index $r$ ranges from $0$ to $n$, meaning $T_1$ corresponds to $r = 0$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [binomial-theorem, general-term, formula]
- **Source:** lesson-notes

**Front:**
If the expansion is $(x - y)^n$, how should you write the general term $T_{r+1}$ to correctly account for alternating signs?

**Hint:**
Include the negative sign inside the second term or write $(-1)^r$ explicitly.

**Solution:**
**Answer:** $T_{r+1} = {}^nC_r x^{n-r} (-y)^r = (-1)^r {}^nC_r x^{n-r} y^r$.
1. Treating the second term as $(-y)$ ensures that every even power of $r$ is positive and every odd power is negative.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [binomial-theorem, general-term, application]
- **Source:** lesson-notes

**Front:**
Find the coefficient of $x^5$ in the expansion of $\left(x^2 + \frac{1}{x}\right)^{10}$.

**Hint:**
Write the general term $T_{r+1}$, collect all powers of $x$, and equate the resulting exponent of $x$ to $5$.

**Solution:**
**Answer:** ${}^{10}C_5 = 252$.
1. $T_{r+1} = {}^{10}C_r (x^2)^{10-r} (x^{-1})^r = {}^{10}C_r x^{20 - 2r} x^{-r} = {}^{10}C_r x^{20 - 3r}$.
2. Set $20 - 3r = 5 \implies 3r = 15 \implies r = 5$.
3. Coefficient $= {}^{10}C_5 = \frac{10 \times 9 \times 8 \times 7 \times 6}{5 \times 4 \times 3 \times 2 \times 1} = 252$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [binomial-theorem, independent-term, application]
- **Source:** lesson-notes

**Front:**
Find the term independent of $x$ (constant term) in the expansion of $\left(x - \frac{2}{x^2}\right)^{9}$.

**Hint:**
Set the net exponent of $x$ in the general term $T_{r+1}$ equal to $0$.

**Solution:**
**Answer:** $-84 \times 2^3 = -672$.
1. $T_{r+1} = {}^9C_r x^{9-r} \left(-\frac{2}{x^2}\right)^r = (-1)^r {}^9C_r 2^r x^{9 - 3r}$.
2. For independence from $x$, set $9 - 3r = 0 \implies r = 3$.
3. $T_4 = (-1)^3 {}^9C_3 2^3 = -84 \times 8 = -672$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [binomial-theorem, multinomial, derivation]
- **Source:** lesson-notes

**Front:**
How many terms are in the expansion of a quadrinomial $(w + x + y + z)^n$? Derive the general formula using multinomial logic.

**Hint:**
Extend the $3$-variable star-and-bars formula to $4$ variables ($k = 4$).

**Solution:**
**Answer:** ${}^{n+3}C_3 = \frac{(n+1)(n+2)(n+3)}{6}$.
1. Each term has the form $\frac{n!}{a!b!c!d!} w^a x^b y^c z^d$ with $a+b+c+d = n$ and non-negative integers $a,b,c,d$.
2. By combinatorial distribution (stars and bars), the number of non-negative solutions to sum to $n$ with $4$ variables is ${}^{n + 4 - 1}C_{4 - 1} = {}^{n+3}C_3$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [binomial-theorem, comparison]
- **Source:** lesson-notes

**Front:**
Compare the total number of terms in $(x + y)^n$ versus $(x + y + z)^n$ for the same exponent $n$.

**Hint:**
Binomial has $n+1$ terms; trinomial has $\frac{(n+1)(n+2)}{2}$ terms.

**Solution:**
**Answer:** Binomial has $n+1$ terms, while trinomial has quadratically more terms: $\frac{(n+1)(n+2)}{2}$.
1. For $n = 5$, binomial gives $6$ terms, whereas trinomial gives $\frac{6 \times 7}{2} = 21$ terms.

---

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [binomial-theorem, trap]
- **Source:** lesson-notes

**Front:**
Why might someone incorrectly count $12$ terms in $(x^2 + 2x + 1)^5$, and what is the correct count?

**Hint:**
They might treat $x^2, 2x, 1$ as three distinct variables in $(a+b+c)^5$ without simplifying first.

**Solution:**
**Answer:** Incorrectly treating it as a trinomial gives 21 terms; the correct count is 11 terms.
1. $x^2 + 2x + 1 = (x+1)^2$.
2. The expression is $\left[(x+1)^2\right]^5 = (x+1)^{10}$.
3. Number of terms $= 10 + 1 = 11$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [binomial-theorem, quiz]
- **Source:** lesson-notes

**Front:**
*(Quiz Practice)* If the difference expansion $(x + a)^n - (x - a)^n$ has 6 terms when $n$ is even, what is the value of $n$?

**Hint:**
For even $n$, the number of terms in $(x+a)^n - (x-a)^n$ is given by $\frac{n}{2}$.

**Solution:**
**Answer:** $n = 12$.
1. For even $n$, the number of terms in $(x+a)^n - (x-a)^n$ is $\frac{n}{2}$.
2. Given that this equals $6$, we have $\frac{n}{2} = 6 \implies n = 12$.
