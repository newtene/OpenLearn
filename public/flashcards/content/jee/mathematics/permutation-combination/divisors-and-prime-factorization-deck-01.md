---
deckId: "jee-mathematics-permutation-combination-divisors-and-prime-factorization-deck-01"
lessonId: "jee-mathematics-permutation-combination-divisors-and-prime-factorization"
title: "Divisors and Prime Factorization Fundamentals and Counting"
subject: "Mathematics"
chapter: "Permutation Combination"
description: "Core definitions of prime, composite, coprime, and twin prime numbers, alongside fundamental formulas for counting total and proper positive divisors using prime factorization."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [prime-numbers, number-types, divisibility]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types

**Front:**
What precise definition distinguishes a prime number from other natural numbers, and what is the smallest prime number?

**Hint:**
Think about the exact count of positive divisors that a natural number must possess to be classified as prime.

**Solution:**
**Answer:** A prime number is a natural number strictly greater than $1$ that has **exactly two** distinct positive divisors: $1$ and itself. The smallest prime number is $2$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [composite-numbers, number-types]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types

**Front:**
How are composite numbers defined in terms of their divisor counts, and what is notable about the number $2$ regarding this classification?

**Hint:**
Compare the divisor count of composite numbers with that of primes and consider whether $2$ fits the composite pattern.

**Solution:**
**Answer:** A composite number is a natural number having **more than two** positive divisors. The number $2$ is the unique even number that is **not** composite because it has exactly two divisors ($1$ and $2$).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [number-one, number-types]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types

**Front:**
Why is the number $1$ classified neither as a prime number nor as a composite number?

**Hint:**
Check the divisor count condition required for prime numbers versus composite numbers.

**Solution:**
**Answer:** The number $1$ has only **one** positive divisor ($1$ itself). Since prime numbers require exactly two divisors and composite numbers require more than two divisors, $1$ belongs to neither category.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [coprime-numbers, hcf, number-types]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types

**Front:**
What condition must two natural numbers satisfy to be termed coprime (or relatively prime), and must the individual numbers themselves be prime?

**Hint:**
Examine the role of the Highest Common Factor (HCF) and consider composite pairs like $4$ and $25$.

**Solution:**
**Answer:** Two natural numbers $a$ and $b$ are coprime if their Highest Common Factor is $\text{HCF}(a, b) = 1$. The individual numbers **need not be prime**; they can both be composite (e.g., $4$ and $25$).

---

## Card 5
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [twin-primes, number-types]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types

**Front:**
What is a twin prime pair, and what is the non-negative difference between the two numbers in such a pair?

**Hint:**
Think of prime numbers that sit immediately adjacent to each other with only one even number between them.

**Solution:**
**Answer:** A twin prime pair consists of two prime numbers whose non-negative difference is exactly $2$ (e.g., $5$ and $7$, or $17$ and $19$).

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [proper-divisors, divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types

**Front:**
What distinguishes a proper divisor of a positive integer $N$ from an ordinary positive divisor?

**Hint:**
Consider which specific divisor of $N$ is excluded when counting proper divisors.

**Solution:**
**Answer:** Proper divisors include all positive divisors of $N$ **except** the number $N$ itself. Thus, $1$ is a proper divisor, but $N$ is excluded.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [prime-factorization, total-divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Prime Factorization and Total Number of Positive Divisors

**Front:**
Given a natural number $N$ expressed in canonical prime factorization as $N = p^a q^b r^c \dots$, what is the formula for the total number of positive divisors?

**Hint:**
Relate choosing the exponent of each prime factor to the multiplication principle.

**Solution:**
**Answer:** The total number of positive divisors is given by the product of incremented exponents: $\text{Total Divisors} = (a + 1)(b + 1)(c + 1)\dots$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [proper-divisors, prime-factorization]
- **Source:** Divisors and Prime Factorization Counting - Section: Prime Factorization and Total Number of Positive Divisors

**Front:**
How do you modify the total divisor formula to find the number of **proper divisors** of $N = p^a q^b r^c \dots$?

**Hint:**
Recall which single divisor must be removed from the total count of positive divisors.

**Solution:**
**Answer:** Since proper divisors exclude $N$ itself, subtract $1$ from the total positive divisor count: $\text{Proper Divisors} = (a + 1)(b + 1)(c + 1)\dots - 1$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [combinatorial-proof, prime-factorization, divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Prime Factorization and Total Number of Positive Divisors

**Front:**
Explain the combinatorial reasoning (using the multiplication principle) behind why any divisor $d$ of $N = p^a q^b r^c$ has $(a+1)(b+1)(c+1)$ possible choices.

**Hint:**
Express an arbitrary divisor $d$ in the form $p^\alpha q^\beta r^\gamma$ and determine the independent range of choices for each exponent $\alpha, \beta, \gamma$.

**Solution:**
**Answer:** 
1. Any divisor $d$ must take the form $d = p^\alpha q^\beta r^\gamma$.
2. The exponent $\alpha$ can be any integer from $\{0, 1, \dots, a\}$, giving $a + 1$ choices.
3. Similarly, $\beta$ has $b + 1$ choices and $\gamma$ has $c + 1$ choices.
4. By the multiplication principle, the total combinations of independent choices give $(a+1)(b+1)(c+1)$ divisors.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sum-of-divisors, geometric-series]
- **Source:** Divisors and Prime Factorization Counting - Section: Sum of Positive Divisors and Sum of Proper Divisors

**Front:**
Show how the sum of all positive divisors of $N = p^a q^b$ is generated by expanding the product of geometric series $(1 + p + \dots + p^a)(1 + q + \dots + q^b)$.

**Hint:**
Use the distributive law on the product of sums to see what terms are formed.

**Solution:**
**Answer:**
1. Expanding the product $(1 + p + \dots + p^a)(1 + q + \dots + q^b)$ yields terms of the form $p^\alpha q^\beta$.
2. Every possible combination of $0 \le \alpha \le a$ and $0 \le \beta \le b$ appears exactly once as a term in the expansion.
3. Therefore, the expanded product equals the sum of all distinct positive divisors of $N$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [sum-of-divisors, formula]
- **Source:** Divisors and Prime Factorization Counting - Section: Sum of Positive Divisors and Sum of Proper Divisors

**Front:**
State the closed-form formula for the sum of all positive divisors of $N = p^a q^b r^c \dots$ using geometric progression sums.

**Hint:**
Write each bracket $(1 + p + \dots + p^a)$ using the sum formula for a geometric progression with common ratio $p$.

**Solution:**
**Answer:** The sum of all positive divisors is given by:
$$S = \left(\frac{p^{a+1}-1}{p-1}\right)\left(\frac{q^{b+1}-1}{q-1}\right)\left(\frac{r^{c+1}-1}{r-1}\right)\dots$$

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [sum-of-proper-divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Sum of Positive Divisors and Sum of Proper Divisors

**Front:**
How is the sum of **proper divisors** of $N$ computed once you have calculated the sum of all positive divisors $S$?

**Hint:**
Proper divisors exclude the number $N$ itself. Subtract $N$ from the total sum $S$.

**Solution:**
**Answer:** $\text{Sum of Proper Divisors} = S - N$, where $S$ is the sum of all positive divisors of $N$.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [divisors-count, prime-factorization]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 2

**Front:**
Find the number of positive divisors of $720 = 2^4 \times 3^2 \times 5^1$.

**Hint:**
Add $1$ to each prime exponent and multiply the resulting values.

**Solution:**
**Answer:** 
1. Exponents are $a = 4, b = 2, c = 1$.
2. Total divisors $= (4 + 1)(2 + 1)(1 + 1)$.
3. Calculation: $5 \times 3 \times 2 = 30$ positive divisors.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [proper-divisors, calculation]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 2

**Front:**
Calculate the number of proper divisors for $N = 38808$, given its prime factorization $38808 = 2^3 \times 3^2 \times 7^2 \times 11^1$.

**Hint:**
First find the total number of positive divisors by incrementing exponents and multiplying, then subtract $1$.

**Solution:**
**Answer:**
1. Total divisors $T = (3+1)(2+1)(2+1)(1+1) = 4 \times 3 \times 3 \times 2 = 72$.
2. Proper divisors $= T - 1 = 72 - 1 = 71$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sum-of-divisors, calculation]
- **Source:** Divisors and Prime Factorization Counting - Section: Example 3

**Front:**
Set up the product expression for the sum of positive divisors of $N = 72 = 2^3 \times 3^2$.

**Hint:**
Write out the geometric series sum for powers of $2$ up to $2^3$ and powers of $3$ up to $3^2$, then multiply them.

**Solution:**
**Answer:**
1. Sum expression $= (2^0 + 2^1 + 2^2 + 2^3)(3^0 + 3^1 + 3^2)$.
2. Evaluate brackets: $(1 + 2 + 4 + 8)(1 + 3 + 9) = 15 \times 13 = 195$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [prime-vs-composite, classification]
- **Source:** Divisors and Prime Factorization Counting - Section: Number Types
- **Asset:** assets/prime-decomposition-864-svg.webp

**Front:**
Compare the divisor characteristics of an even prime number ($2$) versus an even composite number (e.g., $6$). Why is $2$ unique among even numbers?

**Hint:**
Count the exact positive divisors for $2$ versus $6$.

**Solution:**
**Answer:** 
1. The number $2$ has exactly two divisors ($1$ and $2$), making it prime.
2. The number $6$ has four divisors ($1, 2, 3, 6$), making it composite.
3. $2$ is unique because it is the only even number that does not have additional divisors beyond $1$ and itself.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, proper-divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Common Mistakes and JEE Traps

**Front:**
What is the classic student trap when asked for the sum of *proper* divisors of a number $N$, and how do you avoid it?

**Hint:**
Do not forget to account for the number $N$ itself when summing all divisors.

**Solution:**
**Answer:** The trap is forgetting to subtract $N$ from the sum of all positive divisors $S$. Always remember that proper divisors exclude $N$, so the sum of proper divisors is strictly $S - N$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [factorization, visual-aid]
- **Source:** Divisors and Prime Factorization Counting - Section: Prime Factorization and Total Number of Positive Divisors
- **Asset:** assets/prime-decomposition-864-svg.webp

**Front:**
How does a prime factor tree (such as for $864 = 2^5 \times 3^3$) visually simplify the task of finding the total divisor count?

**Hint:**
Inspect how breaking a number down into prime factors separates independent prime bases.

**Solution:**
**Answer:** 
1. The factor tree breaks down composite splitting into fundamental prime leaves.
2. It isolates the exponents ($a=5, b=3$), directly yielding the independent choice factors $(5+1)$ and $(3+1)$ without listing any divisors.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-practice, divisibility]
- **Source:** Divisors and Prime Factorization Counting - Section: Quick Check Q1

**Front:**
Find the number of proper divisors of $720$, given that $720 = 2^4 \times 3^2 \times 5^1$.

**Hint:**
Calculate total divisors by multiplying $(4+1)(2+1)(1+1)$, then subtract $1$.

**Solution:**
**Answer:**
1. Total divisors $= 5 \times 3 \times 2 = 30$.
2. Proper divisors $= 30 - 1 = 29$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, sum-of-divisors]
- **Source:** Divisors and Prime Factorization Counting - Section: Quick Check Q2 / Notes

**Front:**
What is the sum of all positive divisors of $24 = 2^3 \times 3^1$?

**Hint:**
Compute $(2^0 + 2^1 + 2^2 + 2^3)(3^0 + 3^1)$.

**Solution:**
**Answer:**
1. Sum $= (1 + 2 + 4 + 8)(1 + 3) = 15 \times 4 = 60$.
