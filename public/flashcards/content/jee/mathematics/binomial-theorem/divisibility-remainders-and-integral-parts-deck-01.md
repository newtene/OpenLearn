---
deckId: "jee-mathematics-binomial-theorem-divisibility-remainders-and-integral-parts-deck-01"
lessonId: "jee-mathematics-binomial-theorem-divisibility-remainders-and-integral-parts"
title: "Divisibility, Remainders, and Integral Parts Deck 1"
subject: "Mathematics"
chapter: "Binomial Theorem"
description: "Core principles of divisibility, remainder reduction using binomial expansions, last digits, and conjugate radical methods for integral parts."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [divisibility, remainder, basics]
- **Source:** lesson notes introduction and integer division principle

**Front:**
What is the fundamental algebraic representation of integer division when an integer $a$ is divided by a positive integer divisor $d$?

**Hint:**
Think of quotient and remainder relationship with $0 \le r < d$.

**Solution:**
**Answer:**
1. For any integer $a$ and positive integer $d$, $a = dI + r$.
2. Here, $I$ represents the integer quotient.
3. The remainder $r$ satisfies the strict inequality $0 \le r < d$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integral-part, fractional-part, definitions]
- **Source:** lesson prerequisites and real number properties

**Front:**
How is any real number $x$ uniquely decomposed into its integral part $I$ and fractional part $F$, and what are the strict bounds on $F$?

**Hint:**
$I$ is in $\mathbb{Z}$ and $F$ is a proper non-negative fraction.

**Solution:**
**Answer:**
1. Any real number $x$ can be expressed as $x = I + F$.
2. The integral part $I = [x]$ is an integer belonging to $\mathbb{Z}$.
3. The fractional part $F = \{x\}$ satisfies $0 \le F < 1$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [binomial-theorem, expansion, positive-index]
- **Source:** prerequisite binomial expansion formula

**Front:**
State the complete binomial expansion formula for $(x + y)^n$ where $n \in \mathbb{N}$.

**Hint:**
Sum from $r = 0$ to $n$ involving binomial coefficients ${}^nC_r$.

**Solution:**
**Answer:**
1. $(x + y)^n = \sum_{r=0}^{n} {}^nC_r x^{n-r}y^r$.
2. Explicitly: ${}^nC_0 x^n + {}^nC_1 x^{n-1}y + {}^nC_2 x^{n-2}y^2 + \dots + {}^nC_n y^n$.
3. There are $n + 1$ terms in total.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [divisibility, binomial-remainder, strategy]
- **Source:** Binomial Expansion & Remainder Problems section

**Front:**
When finding the remainder of $a^n$ divided by $d$ using the binomial theorem, how should the base $a$ be rewritten in terms of $d$?

**Hint:**
Express $a$ as a multiple of $d$ plus or minus a small integer $r$.

**Solution:**
**Answer:**
1. Rewrite the base as $a = kd \pm r$.
2. Choose $r$ to be as small as possible, ideally $r = 1$ or $r = -1$.
3. Expand $(kd \pm r)^n$ so that all terms except the last contain at least one factor of $d$.

## Card 5
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [remainders, negative-remainder, edge-case]
- **Source:** Crucial Edge-Case Check & Example 1

**Front:**
If an algebraic binomial expansion yields $8I - 1$ when dividing by $8$, why is $-1$ invalid as a remainder, and what is the correct corrected remainder?

**Hint:**
Remainders must be non-negative integers strictly less than the divisor. Borrow one multiple of $8$.

**Solution:**
**Answer:**
1. A remainder $R$ when dividing by $8$ must satisfy $0 \le R < 8$, so $-1$ is invalid.
2. Rewrite $8I - 1$ by borrowing $8$: $8(I - 1) + 8 - 1 = 8(I - 1) + 7$.
3. The correct non-negative remainder is $7$.

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [divisibility, proof, binomial-expansion]
- **Source:** Example 2 proof that $2^{3n} - 1$ is divisible by $7$

**Front:**
Show the key steps in proving that $2^{3n} - 1$ is divisible by $7$ for all $n \in \mathbb{N}$ using binomial expansion.

**Hint:**
Rewrite $2^{3n}$ as $(2^3)^n = 8^n = (1 + 7)^n$.

**Solution:**
**Answer:**
1. Express $2^{3n} - 1 = (8)^n - 1 = (1 + 7)^n - 1$.
2. Expand $(1 + 7)^n$ via Binomial Theorem: $1 + {}^nC_1(7) + {}^nC_2(7)^2 + \dots + {}^nC_n(7)^n - 1$.
3. The constant $1$ cancels out, leaving $7\left[{}^nC_1 + {}^nC_2(7) + \dots + {}^nC_n(7)^{n-1}\right] = 7I$, proving divisibility by $7$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [remainders, powers, base-splitting]
- **Source:** Example 3 remainder of $5^{99}$ divided by $8$

**Front:**
How do you find the remainder when $5^{99}$ is divided by $8$ given that $5$ is not $1$ away from a multiple of $8$?

**Hint:**
Check small powers of $5$. Notice $5^2 = 25 = 24 + 1$, where $24$ is a multiple of $8$.

**Solution:**
**Answer:**
1. Factor out one $5$ to make the exponent even: $5^{99} = 5 \times (5^2)^{49} = 5 \times (25)^{49}$.
2. Rewrite $25 = 24 + 1 = 3(8) + 1$, so $5(24 + 1)^{49}$.
3. Expanding gives $5(24I + 1) = 8(15I) + 5$, yielding a remainder of $5$.

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [fractional-part, binomial-expansion, remainders]
- **Source:** Example 4 fractional part of $\frac{3^{1001}}{82}$

**Front:**
What is the strategy to evaluate $82\left\{\frac{3^{1001}}{82}\right\}$ using binomial expansion?

**Hint:**
Express $3^4 = 81 = 82 - 1$, write $3^{1001} = 3 \times (81)^{250}$, and expand $(82 - 1)^{250}$.

**Solution:**
**Answer:**
1. Rewrite $3^{1001} = 3 \times (3^4)^{250} = 3(82 - 1)^{250}$.
2. Expand $(82 - 1)^{250}$ to get $3(82I + 1) = 82(3I) + 3$.
3. Dividing by $82$ gives $3I + \frac{3}{82}$, so the fractional part is $\frac{3}{82}$, and multiplying by $82$ yields $3$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [last-digits, modulo-100, powers]
- **Source:** Finding the Last Digits of Large Powers section

**Front:**
Finding the last two digits of a positive integer $N$ is equivalent to finding what mathematical quantity or remainder?

**Hint:**
Think about place value and division by powers of $10$.

**Solution:**
**Answer:**
1. Finding the last two digits of $N$ is equivalent to finding the remainder when $N$ is divided by $100$.
2. Similarly, finding the last three digits is equivalent to finding the remainder when $N$ is divided by $1000$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [last-digits, binomial-expansion, high-powers]
- **Source:** Example 5 last digits of $(17)^{10}$

**Front:**
Explain how to determine the last three digits of $(17)^{10}$ by rewriting $17^2$ near a multiple of $10$.

**Hint:**
$17^2 = 289 = 290 - 1$. Expand $(290 - 1)^5$ and identify terms divisible by $1000$.

**Solution:**
**Answer:**
1. Rewrite $(17)^{10} = (17^2)^5 = (289)^5 = (290 - 1)^5$.
2. Expand using binomial theorem: terms up to ${}^5C_3(290)^2$ contain at least $1000$ as a factor (since $-10(290)^2 = -841000$).
3. The remaining terms give $1450 - 1 = 1449$, leading to $1000I + 1449 = 1000(I + 1) + 449$, so the last three digits are $449$.

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [integral-part, conjugate, irrational-numbers]
- **Source:** Integral and Fractional Part ($I + F$) Problems section

**Front:**
What is the primary role of the conjugate expression $F' = (a - \sqrt{b})^n$ when analyzing the integral part of an irrational number $N = (a + \sqrt{b})^n$?

**Hint:**
It eliminates all irrational radical terms when combined through addition or subtraction.

**Solution:**
**Answer:**
1. Direct expansion of $(a + \sqrt{b})^n$ leaves alternating odd radical terms.
2. The conjugate $F' = (a - \sqrt{b})^n$ matches the binomial coefficients while providing alternating signs.
3. Combining $N$ and $F'$ cancels out all irrational $\sqrt{b}$ terms, leaving an exact integer.

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [conjugate-method, sum-vs-difference, parity]
- **Source:** Conjugate Sum vs Difference table and bounds analysis

**Front:**
Compare the conjugate sum method ($I + F + F'$) and conjugate difference method ($I + F - F'$): when is each used and what parity does the integral part $I$ have in each case?

**Hint:**
Check whether the radical is second ($a + \sqrt{b}$) with even/odd power or first ($a\sqrt{b} + c$).

**Solution:**
**Answer:**
1. **Sum ($I + F + F'$):** Used for $(a + \sqrt{b})^n$. Here $F + F' = 1$, $I$ is **odd**, and $N(1-F) = (a^2-b)^n$.
2. **Difference ($I + F - F'$):** Used for $(\sqrt{a} + b)^{2n+1}$ (radical first, odd exponent). Here $F - F' = 0 \implies F = F'$, $I$ is **even**, and $NF = (a-b^2)^{2n+1}$.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [conjugate-sum, proof, integral-part]
- **Source:** Example 6 derivation for $(3 + \sqrt{7})^n$

**Front:**
Derive why $F + F' = 1$ and why the integral part $I$ of $N = (3 + \sqrt{7})^n$ must be an odd integer.

**Hint:**
Show $I + F + F'$ is an even integer, and use $0 < F < 1$ and $0 < F' < 1$.

**Solution:**
**Answer:**
1. Let $I + F = (3 + \sqrt{7})^n$ and $F' = (3 - \sqrt{7})^n \in (0, 1)$.
2. Adding gives $I + F + F' = 2 \times (\text{integer})$, which is an even integer.
3. Since $0 < F + F' < 2$ and $F + F'$ must be an integer, $F + F' = 1$.
4. Thus $I + 1 = \text{even integer}$, making $I$ an **odd integer**.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [conjugate-product, integral-part, algebraic-simplification]
- **Source:** Example 6 conclusion $N(1 - F) = 2^n$

**Front:**
If $N = (3 + \sqrt{7})^n = I + F$, evaluate $N(1 - F)$ in terms of $n$.

**Hint:**
Use $1 - F = F'$ where $F' = (3 - \sqrt{7})^n$, then multiply $N$ and $F'$.

**Solution:**
**Answer:**
1. Since $F + F' = 1$, we have $1 - F = F'$.
2. $N(1 - F) = NF' = (3 + \sqrt{7})^n (3 - \sqrt{7})^n$.
3. Using difference of squares: $(3^2 - 7)^n = (9 - 7)^n = 2^n$.

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [conjugate-difference, odd-exponent, integral-part]
- **Source:** Example 7 derivation for $(3\sqrt{3} + 5)^{2n+1}$

**Front:**
Explain why the conjugate **difference** $I + F - F'$ is used for $N = (3\sqrt{3} + 5)^{2n+1}$, and prove that $F = F'$.

**Hint:**
Radical is first, exponent is odd $2n+1$. Subtracting eliminates odd powers of $3\sqrt{3}$ (irrational terms).

**Solution:**
**Answer:**
1. Subtracting $F' = (3\sqrt{3} - 5)^{2n+1}$ eliminates all irrational terms containing odd powers of $3\sqrt{3}$, leaving an even integer.
2. Since $I$ is an integer, $F - F'$ must be an integer.
3. Given $0 < F < 1$ and $0 < F' < 1$, we have $-1 < F - F' < 1$.
4. The only integer strictly between $-1$ and $1$ is $0$, so $F - F' = 0 \implies F = F'$.

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [conjugate-product, integral-part, algebraic-simplification]
- **Source:** Example 7 conclusion $NF = 2^{2n+1}$

**Front:**
If $N = (3\sqrt{3} + 5)^{2n+1} = I + F$, evaluate the product $NF$ in terms of $n$.

**Hint:**
Use $F = F'$, so $NF = NF' = (3\sqrt{3} + 5)^{2n+1}(3\sqrt{3} - 5)^{2n+1}$.

**Solution:**
**Answer:**
1. Since $F = F'$, $NF = (3\sqrt{3} + 5)^{2n+1}(3\sqrt{3} - 5)^{2n+1}$.
2. Apply difference of squares: $\left((3\sqrt{3})^2 - 5^2\right)^{2n+1}$.
3. Evaluate inner terms: $(27 - 25)^{2n+1} = 2^{2n+1}$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [conjugate-method, trap, fractional-part]
- **Source:** Common Mistakes & JEE Traps item 2 & 3

**Front:**
What is the critical danger in blindly assuming $F + F' = 1$ or $F = F'$ without verifying the size of the conjugate base $a - \sqrt{b}$?

**Hint:**
The conjugate base must lie strictly between $0$ and $1$ for $0 < F' < 1$ to hold.

**Solution:**
**Answer:**
1. If the conjugate base $|a - \sqrt{b}| \ge 1$, then $F'$ does not lie between $0$ and $1$.
2. Consequently, the bounding inequalities $0 < F + F' < 2$ or $-1 < F - F' < 1$ become invalid.
3. Always verify $0 < a \pm \sqrt{b} < 1$ before applying conjugate integral part theorems.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [classification, conjugate-methods, summary]
- **Source:** Conjugate methods decision flow summary

**Front:**
Describe the decision workflow for choosing between the sum method ($F + F' = 1$) and difference method ($F = F'$) when analyzing $(a \pm \sqrt{b})^n$.

**Hint:**
Check term order and exponent parity.

**Solution:**
**Answer:**
1. **Step 1:** Check if the irrational term is second ($a + \sqrt{b}$) or first ($\sqrt{a} + b$ with odd exponent).
2. **Step 2:** If second, use sum $I + F + F'$ $\implies F + F' = 1$ ($I$ odd).
3. **Step 3:** If first with odd exponent, use difference $I + F - F'$ $\implies F = F'$ ($I$ even).

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [remainders, divisibility, modular-arithmetic]
- **Source:** Quick Check Question 1 & 2 summary

**Front:**
Compare finding the remainder of $7^{13}$ divided by $8$ versus $9^{15}$ divided by $8$: how does the choice of binomial sign ($\pm 1$) affect the remainder calculation?

**Hint:**
$(8 - 1)^{13}$ gives $8I - 1 \implies 7$, whereas $(8 + 1)^{15}$ gives $8I + 1 \implies 1$.

**Solution:**
**Answer:**
1. When base is $7 = 8 - 1$, the binomial expansion ends with $(-1)^{13} = -1$, requiring a borrow step ($8I - 1 = 8(I-1) + 7$) to get remainder $7$.
2. When base is $9 = 8 + 1$, the expansion ends with $(+1)^{15} = +1$, directly yielding remainder $1$ with no adjustment needed.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, divisibility, binomial]
- **Source:** Adapted from quiz question div-2 and lesson notes

**Front:**
**Practice MCQ:** For any positive integer $n$, the expression $4^{n} - 3n - 1$ is always divisible by which integer?

**Hint:**
Expand $(3 + 1)^n$ using the Binomial Theorem.

**Solution:**
**Answer:**
1. Write $4^n = (3 + 1)^n = 1 + n(3) + {}^nC_2(3)^2 + \dots + {}^nC_n(3)^n$.
2. Subtract $3n + 1$: $4^n - 3n - 1 = 3^2\left[{}^nC_2 + {}^nC_3(3) + \dots + {}^nC_n(3)^{n-2}\right] = 9I$.
3. Thus, $4^n - 3n - 1$ is always divisible by **$9$** (Option: $9$).
