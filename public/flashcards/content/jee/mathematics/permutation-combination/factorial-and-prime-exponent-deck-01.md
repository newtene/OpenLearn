---
deckId: "jee-mathematics-permutation-combination-factorial-and-prime-exponent-deck-01"
lessonId: "jee-mathematics-permutation-combination-factorial-and-prime-exponent"
title: "Factorial Notation and Prime Exponents Deck 1"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core definitions, factorial recurrence relations, special values like 0!, basic factorial equations, Legendre's prime exponent formula, and trailing zero calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [factorial, definition, natural-numbers]
- **Source:** lesson notes (Factorial Notation and Basic Values)

**Front:** What is the mathematical definition of $n!$ (n factorial) for a positive integer $n$?
**Hint:** Consider the continued product of all integers from $1$ up to $n$.
**Solution:**
**Answer:**
1. $n!$ is defined as the continued product of the first $n$ natural numbers.
2. Written explicitly: $n! = n(n - 1)(n - 2) \dots 3 \times 2 \times 1$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [factorial, zero-factorial]
- **Source:** lesson notes (Special Results: 0! and Negative Factorials)

**Front:** What is the numerical value of $0!$, and how is it justified using the factorial recurrence relation?
**Hint:** Use the property $n! = n \times (n - 1)!$ with $n = 1$.
**Solution:**
**Answer:**
1. $0! = 1$.
2. Substituting $n = 1$ into $n! = n(n - 1)!$ yields $1! = 1 \times 0!$, which simplifies to $0! = 1$.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [factorial, negative-factorial, domain]
- **Source:** lesson notes (Special Results: 0! and Negative Factorials)

**Front:** Why is the factorial of a negative integer (such as $(-1)!$) undefined?
**Hint:** Rearrange the recurrence relation to express $(n - 1)!$ in terms of $n!$ and set $n = 0$.
**Solution:**
**Answer:**
1. Rearranging $n! = n(n - 1)!$ gives $(n - 1)! = \frac{n!}{n}$.
2. Setting $n = 0$ gives $(-1)! = \frac{0!}{0} = \frac{1}{0}$.
3. Since division by zero is undefined, factorials of negative integers do not exist.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [factorial, recurrence-relation]
- **Source:** lesson notes (Factorial Notation and Basic Values)

**Front:** State the recurrence relation that allows peeling off factors from $n!$.
**Hint:** Express $n!$ by pulling out the leading factor $n$.
**Solution:**
**Answer:**
1. $n! = n \times (n - 1)!$
2. It can also be extended: $n! = n(n - 1)(n - 2)!$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [factorial, standard-values]
- **Source:** lesson notes (Factorial Notation and Basic Values)

**Front:** What are the values of $4!$, $5!$, and $6!$?
**Hint:** Multiply successive integers starting from $1$ up to $4$, $5$, and $6$.
**Solution:**
**Answer:**
1. $4! = 4 \times 3 \times 2 \times 1 = 24$
2. $5! = 5 \times 24 = 120$
3. $6! = 6 \times 120 = 720$

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [factorial-equations, algebraic-simplification]
- **Source:** lesson notes (Algebra of Factorials)

**Front:** What is the standard strategic approach when solving algebraic equations involving factorials?
**Hint:** Avoid expanding all terms to $1$; look for ways to cancel common terms.
**Solution:**
**Answer:**
1. Never expand everything down to $1$.
2. Expand the larger factorial down to the smaller factorial.
3. Factor out and cancel the common factorial from both sides to form a polynomial equation.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [factorial-equations, quadratic-equations]
- **Source:** Example 1 (Solving a Factorial Equation)

**Front:** Solve for positive integer $n$ if $(n + 1)! = 12(n - 1)!$.
**Hint:** Expand $(n + 1)!$ in terms of $(n - 1)!$ and cancel $(n - 1)!$.
**Solution:**
**Answer:**
1. Write $(n + 1)n(n - 1)! = 12(n - 1)!$.
2. Cancel $(n - 1)!$ to get $(n + 1)n = 12 \implies n^2 + n - 12 = 0$.
3. Factor as $(n + 4)(n - 3) = 0$, giving $n = 3$ (rejecting $n = -4$).

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [factorial-equations, quadratic-equations]
- **Source:** Example 2 (Solving a Larger Factorial Ratio)

**Front:** Solve for $n$ if $(n + 2)! = 2550\,n!$.
**Hint:** Expand $(n + 2)!$ as $(n + 2)(n + 1)n!$ and solve the resulting quadratic equation.
**Solution:**
**Answer:**
1. Expand to $(n + 2)(n + 1)n! = 2550\,n!$ and divide by $n!$.
2. Obtain $n^2 + 3n + 2 = 2550 \implies n^2 + 3n - 2548 = 0$.
3. Factorize as $(n + 52)(n - 49) = 0$. Since $n \ge 0$, $n = 49$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [legendre-formula, prime-exponent, theory]
- **Source:** lesson notes (Exponent of a Prime Number $p$ in $n!$)

**Front:** Explain the intuition behind the first term $\left[\frac{n}{p}\right]$ in Legendre's formula for $E_p(n!)$.
**Hint:** Count how many integers among $1, 2, \dots, n$ are multiples of $p$.
**Solution:**
**Answer:**
1. Every $p$-th integer in $1, 2, \dots, n$ is divisible by $p$.
2. The number of such multiples is given by the greatest integer function $\left[\frac{n}{p}\right]$.
3. Each of these multiples contributes at least one factor of $p$ to $n!$.

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [legendre-formula, prime-exponent]
- **Source:** lesson notes (Exponent of a Prime Number $p$ in $n!$)

**Front:** State Legendre's formula for the exponent of a prime $p$ dividing $n!$, denoted $E_p(n!)$.
**Hint:** Sum the integer parts of $n$ divided by successive powers of $p$ up to $p^s \le n < p^{s+1}$.
**Solution:**
**Answer:**
1. $E_p(n!) = \left[\frac{n}{p}\right] + \left[\frac{n}{p^2}\right] + \left[\frac{n}{p^3}\right] + \dots + \left[\frac{n}{p^s}\right]$
2. The sum terminates when $p^s > n$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [prime-exponent, legendre-formula]
- **Source:** Example 3 (Exponent of 2 in 100!)

**Front:** Find the exponent of $2$ in $100!$, i.e., $E_2(100!)$.
**Hint:** Sum $\left[\frac{100}{2^k}\right]$ for $k = 1$ to $6$ (since $2^6 = 64 \le 100 < 128$).
**Solution:**
**Answer:**
1. Compute terms: $\left[\frac{100}{2}\right] + \left[\frac{100}{4}\right] + \left[\frac{100}{8}\right] + \left[\frac{100}{16}\right] + \left[\frac{100}{32}\right] + \left[\frac{100}{64}\right]$.
2. Evaluate: $50 + 25 + 12 + 6 + 3 + 1 = 97$.
3. Thus $E_2(100!) = 97$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [prime-exponent, legendre-formula]
- **Source:** Example 4 (Exponent of 3 in 100!)

**Front:** Find the exponent of $3$ in $100!$, i.e., $E_3(100!)$.
**Hint:** Compute terms up to $3^4 = 81$ since $3^5 = 243 > 100$.
**Solution:**
**Answer:**
1. Compute terms: $\left[\frac{100}{3}\right] + \left[\frac{100}{9}\right] + \left[\frac{100}{27}\right] + \left[\frac{100}{81}\right]$.
2. Evaluate: $33 + 11 + 3 + 1 = 48$.
3. Thus $E_3(100!) = 48$.

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trailing-zeros, prime-factors]
- **Source:** lesson notes (Counting Trailing Zeros in $n!$)

**Front:** Why does the number of trailing zeros in $n!$ depend solely on the exponent of $5$, $E_5(n!)$?
**Hint:** A trailing zero requires a factor of $10 = 2 \times 5$. Compare the frequency of $2$ and $5$.
**Solution:**
**Answer:**
1. Trailing zeros correspond to factors of $10 = 2 \times 5$.
2. In any factorial $n!$, factors of $2$ appear much more frequently than factors of $5$ ($E_2(n!) > E_5(n!)$).
3. Therefore, the number of pairs $(2, 5)$ is limited by the number of $5$s, making trailing zeros equal to $E_5(n!)$.

## Card 14
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trailing-zeros, factorial]
- **Source:** lesson notes (Quick Formula Summary)

**Front:** State the formula for the number of trailing zeros in $n!$.
**Hint:** Relate trailing zeros to prime exponent $E_5(n!)$.
**Solution:**
**Answer:**
1. $\text{Number of trailing zeros} = E_5(n!)$
2. Computed as $\left[\frac{n}{5}\right] + \left[\frac{n}{25}\right] + \left[\frac{n}{125}\right] + \dots$

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trailing-zeros, legendre-formula]
- **Source:** Example 5 (Number of Zeros at the End of 1000!)

**Front:** Find the number of trailing zeros at the end of $1000!$.
**Hint:** Apply Legendre's formula for prime $p = 5$ up to $5^4 = 625$.
**Solution:**
**Answer:**
1. Compute $E_5(1000!) = \left[\frac{1000}{5}\right] + \left[\frac{1000}{25}\right] + \left[\frac{1000}{125}\right] + \left[\frac{1000}{625}\right]$.
2. Evaluate: $200 + 40 + 8 + 1 = 249$.
3. Thus $1000!$ ends with $249$ zeros.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [prime-exponent, composite-numbers, legendre-trap]
- **Source:** Common Mistakes and JEE Traps (Trap 2)

**Front:** Can Legendre's formula $E_p(n!)$ be applied directly to a composite number like $10$? Explain.
**Hint:** Legendre's formula requires the base to be a prime number.
**Solution:**
**Answer:**
1. No, Legendre's formula only works when $p$ is prime.
2. For a composite number like $10 = 2 \times 5$, you must factorize into primes and find $\min\big(E_2(n!), E_5(n!)\big)$.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [factorial-equations, domain-checks]
- **Source:** Common Mistakes and JEE Traps (Trap 1)

**Front:** What is the classic beginner trap when solving factorial equations like $(n + 1)! = 12(n - 1)!$?
**Hint:** Check whether all algebraic roots satisfy the domain of factorials.
**Solution:**
**Answer:**
1. Solving the quadratic gives $n = 3$ and $n = -4$.
2. Beginners often forget that factorials of negative integers are undefined.
3. Since $n - 1 \ge 0$, $n$ must be at least $1$, so $n = -4$ must be rejected.

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [factorial, visualization]
- **Source:** lesson notes (Factorial Notation and Basic Values)

**Front:** What asset figure illustrates the rapid growth of factorials from $1!$ to $5!$ in the lesson notes?
**Hint:** Check the asset reference under the Factorial Notation section.
**Solution:**
**Answer:**
- **Asset:** assets/factorial-1-5.webp
1. The figure visually compares the numerical values from $1! = 1$ up to $5! = 120$.

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [prime-exponent, highest-power-composite]
- **Source:** Practice MCQ 5 (Highest power of 12 in 50!)

**Front:** To find the highest power of $12$ dividing $50!$, what prime factorization and comparison steps are required?
**Hint:** $12 = 2^2 \times 3$. Compare $E_2(50!)$ divided by $2$ with $E_3(50!)$.
**Solution:**
**Answer:**
1. Factorize $12 = 2^2 \times 3$.
2. Compute $E_2(50!) = 47$, so the maximum power of $2^2$ is $\left[\frac{47}{2}\right] = 23$.
3. Compute $E_3(50!) = 22$.
4. Take $\min(23, 22) = 22$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-rephrase, factorial-properties]
- **Source:** rephrased from quiz question fac-1

**Front:** If $n = 0$, explain why $0! = 1$ is consistent algebraically with the relation $(n - 1)! = \frac{n!}{n}$ as $n \to 0$.
**Hint:** Take the limit or analyze the recurrence relation backwards from $1!$.
**Solution:**
**Answer:**
1. The recurrence relation is $n! = n \times (n - 1)!$.
2. For $n = 1$, $1! = 1 \times 0! \implies 1 = 0!$.
3. Thus defining $0! = 1$ preserves the consistency of factorial formulas for lower integers.
