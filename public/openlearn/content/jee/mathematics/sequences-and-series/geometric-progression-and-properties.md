# Geometric Progression and Its Properties

## Introduction

In an Arithmetic Progression (A.P.), you move from one term to the next by **adding** a fixed number. In a **Geometric Progression (G.P.)**, you move from one term to the next by **multiplying** by a fixed non-zero number.

Think of a bouncing ball that rebounds to $\frac{3}{4}$ of its previous height after each bounce, compound interest where your money grows by a factor of $(1 + i)$ every year, or a viral message where each person forwards it to $3$ new people. Whenever quantities scale by a constant factor growing exponentially or decaying toward zero a Geometric Progression is at work.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic laws of exponents ($r^m \cdot r^n$ style operations written as $r^m r^n = r^{m+n}$)
- Solving quadratic equations
- The definition of an Arithmetic Progression (A.P.) and basic logarithm rules ($\log(xy) = \log x + \log y$)

---

## Geometric Progression: Definition and nth Term

A **Geometric Progression (G.P.)** is a sequence of **non-zero** numbers in which each succeeding term is equal to the preceding term multiplied by a fixed constant. This constant factor is called the **common ratio** ($r$) and is obtained by dividing any term by its immediately preceding term:

$$
r = \frac{T_2}{T_1} = \frac{T_3}{T_2} = \dots = \frac{T_n}{T_{n-1}}
$$

If $a$ is the first term ($a \neq 0$) and $r$ is the common ratio ($r \neq 0$), the general form of a G.P. is:

$$
a,\ ar,\ ar^2,\ ar^3,\ ar^4,\ \dots
$$

### Deriving the $n^{\text{th}}$ Term ($T_n$)

Look at the exponent of $r$ in each term:
- $1^{\text{st}}$ term: $T_1 = a = a r^0 = a r^{1-1}$
- $2^{\text{nd}}$ term: $T_2 = ar = a r^{2-1}$
- $3^{\text{rd}}$ term: $T_3 = ar^2 = a r^{3-1}$

Continuing this pattern, the $n^{\text{th}}$ term of a G.P. is:

$$
T_n = a r^{n-1}
$$

> **Domain Check:** Neither $a$ nor $r$ can be $0$ in a G.P., because if $a = 0$ or $r = 0$, subsequent terms become $0$, making the ratio $\frac{T_{k+1}}{T_k}$ undefined.

### Example 1: Finding a Specific Term in a G.P. (Easy)

Find the $8^{\text{th}}$ term of the G.P. $3, 6, 12, 24, \dots$

**Idea / Strategy:** Identify the first term $a$ and the common ratio $r = \frac{T_2}{T_1}$, then apply $T_n = a r^{n-1}$ for $n = 8$.

1. Here, the first term is $a = 3$.
2. Compute the common ratio:

$$
r = \frac{6}{3} = 2
$$

   Check with the next pair: $\frac{12}{6} = 2$ and $\frac{24}{12} = 2$, so the sequence is indeed a G.P. with $r = 2 \neq 0$.
3. Substitute $a = 3$, $r = 2$, and $n = 8$ into $T_n = a r^{n-1}$:

$$
T_8 = 3 \times 2^{8-1} = 3 \times 2^7 = 3 \times 128 = 384
$$

**Answer:** $384$.

### Example 2: Finding Unknowns When Three Terms Are in G.P. (Medium)

If $x - 2$, $x$, and $x + 3$ are consecutive terms of a G.P., find $x$ and the common ratio $r$.

**Idea / Strategy:** Use the definition of a G.P. that the ratio of consecutive terms is constant: $\frac{T_2}{T_1} = \frac{T_3}{T_2}$, and verify that none of the resulting terms is zero.

1. Equate the ratios of consecutive terms:

$$
\frac{x}{x - 2} = \frac{x + 3}{x}
$$

2. Cross-multiply (noting $x \neq 0$ and $x \neq 2$):

$$
x^2 = (x - 2)(x + 3)
$$

$$
x^2 = x^2 + x - 6
$$

3. Cancel $x^2$ from both sides:

$$
x - 6 = 0 \implies x = 6
$$

4. Check the domain: the terms are $6 - 2 = 4$, $6$, and $6 + 3 = 9$, all of which are non-zero.
5. Find the common ratio:

$$
r = \frac{6}{4} = \frac{3}{2}
$$

**Answer:** $x = 6$ and $r = \frac{3}{2}$.

### Example 3: Three-Digit Number Whose Digits Form a G.P. (JEE Level)

A number consists of three digits which are in G.P. The sum of the right-hand and left-hand digits exceeds twice the middle digit by $1$, and the sum of the left-hand and middle digits is two-thirds of the sum of the middle and right-hand digits. Find the number.

**Idea / Strategy:** Represent the three digits (from left to right) as $a, ar, ar^2$ so the number is $100a + 10ar + ar^2$. Translate both conditions into equations, solve for $r$ and $a$, and reject any solution that does not produce valid single digits ($0$ to $9$ with $a \ge 1$).

1. Let the three digits from left to right (hundreds, tens, units) be $a, ar, ar^2$. The three-digit number is:

$$
N = 100a + 10ar + ar^2
$$

2. **First condition:** The sum of the right-hand and left-hand digits exceeds twice the middle digit by $1$:

$$
a + ar^2 = 2ar + 1
$$

$$
a(r^2 - 2r + 1) = 1
$$

$$
a(r - 1)^2 = 1
$$

3. **Second condition:** The sum of the left-hand and middle digits is $\frac{2}{3}$ of the sum of the middle and right-hand digits:

$$
a + ar = \frac{2}{3}(ar + ar^2)
$$

   Since $a \neq 0$ (the hundreds digit cannot be zero), divide both sides by $a$:

$$
1 + r = \frac{2}{3}(r + r^2)
$$

$$
3 + 3r = 2r + 2r^2
$$

$$
2r^2 - r - 3 = 0
$$

   Factor the quadratic:

$$
(r + 1)(2r - 3) = 0 \implies r = -1 \text{ or } r = \frac{3}{2}
$$

4. **Check digit constraints for each value of $r$:**
   - **Case 1 ($r = -1$):** Substituting into $a(r - 1)^2 = 1$ gives:

$$
a(-1 - 1)^2 = 1 \implies 4a = 1 \implies a = \frac{1}{4}
$$

     Since a digit must be an integer, $a = \frac{1}{4}$ is invalid. Thus $r \neq -1$.
   - **Case 2 ($r = \frac{3}{2}$):** Substituting into $a(r - 1)^2 = 1$ gives:

$$
a\left(\frac{3}{2} - 1\right)^2 = 1 \implies a\left(\frac{1}{2}\right)^2 = 1 \implies \frac{a}{4} = 1 \implies a = 4
$$

   The three digits are $a = 4$, $ar = 4 \times \frac{3}{2} = 6$, and $ar^2 = 4 \times \frac{9}{4} = 9$. All three are valid integers between $1$ and $9$.

5. Compute the number:

$$
N = 100(4) + 10(6) + 9 = 469
$$

**Answer:** $469$.

---

## Sum of First $n$ Terms of a G.P.

Let $S_n$ denote the sum of the first $n$ terms of a G.P. with first term $a$ and common ratio $r$:

![Diagram illustrating three geometric sequences and their partial sums approaching the infinite sum](assets/geometric-sequences.webp)
*Figure: Geometric sequences with different common ratios, showing how partial sums build up toward a limiting value.*

$$
S_n = a + ar + ar^2 + \dots + ar^{n-1}
$$

### Step-by-Step Derivation

Multiply both sides by $r$:

$$
r S_n = ar + ar^2 + ar^3 + \dots + ar^{n-1} + ar^n
$$

Subtract the first equation from the second. Almost every intermediate term cancels out (a telescoping cancellation):

$$
r S_n - S_n = ar^n - a
$$

$$
S_n(r - 1) = a(r^n - 1)
$$

For $r \neq 1$, dividing by $(r - 1)$ gives:

$$
S_n = \frac{a(r^n - 1)}{r - 1}, \quad r \neq 1
$$

Equivalently, when $r < 1$, it is often cleaner to multiply numerator and denominator by $-1$:

$$
S_n = \frac{a(1 - r^n)}{1 - r}, \quad r \neq 1
$$

> **Edge Case ($r = 1$):** If $r = 1$, every term of the G.P. equals $a$, so the formula $\frac{a(r^n - 1)}{r - 1}$ gives $\frac{0}{0}$. Instead, the sum is simply $S_n = \underbrace{a + a + \dots + a}_{n \text{ times}} = na$.

### Example 4: Computing the Sum of a Finite G.P. (Easy)

Find the sum of the first $6$ terms of the G.P. $2, 6, 18, 54, \dots$

**Idea / Strategy:** Identify $a$, $r$, and $n$, verify $r \neq 1$, and substitute into $S_n = \frac{a(r^n - 1)}{r - 1}$.

1. Here $a = 2$, $r = \frac{6}{2} = 3 \neq 1$, and $n = 6$.
2. Apply the sum formula:

$$
S_6 = \frac{2(3^6 - 1)}{3 - 1} = \frac{2(729 - 1)}{2} = 728
$$

**Answer:** $728$.

### Example 5: Finding the Number of Terms from a Given Sum (Medium)

How many terms of the G.P. $3, \frac{3}{2}, \frac{3}{4}, \dots$ are needed to give a sum of $\frac{3069}{512}$?

**Idea / Strategy:** Identify $a$ and $r$, set $S_n = \frac{3069}{512}$ using $S_n = \frac{a(1 - r^n)}{1 - r}$ (since $r < 1$), and solve for $n$ by matching powers of $2$.

1. Here $a = 3$ and $r = \frac{3/2}{3} = \frac{1}{2} \neq 1$.
2. Substitute into the sum formula:

$$
S_n = \frac{3\left(1 - \left(\frac{1}{2}\right)^n\right)}{1 - \frac{1}{2}} = 6\left(1 - \frac{1}{2^n}\right)
$$

3. Set this equal to $\frac{3069}{512}$:

$$
6\left(1 - \frac{1}{2^n}\right) = \frac{3069}{512}
$$

$$
1 - \frac{1}{2^n} = \frac{3069}{6 \times 512} = \frac{1023}{1024}
$$

4. Solve for $\frac{1}{2^n}$:

$$
\frac{1}{2^n} = 1 - \frac{1023}{1024} = \frac{1}{1024} = \frac{1}{2^{10}}
$$

   Hence $n = 10$.

**Answer:** $10$ terms.

---

## Sum of an Infinite G.P.

What happens if we add infinitely many terms of a G.P.?

![Nested squares illustrating the infinite geometric series 1/4 + 1/16 + 1/64 + ...](assets/geometric-squares.webp)
*Figure: Nested squares where each shaded square has one-fourth the area of the previous square, illustrating convergence of an infinite G.P.*

![Visual derivation of the sum of an infinite geometric series](assets/infinite-geometric-series-sum.webp)
*Figure: Visual derivation of the infinite geometric series sum formula.*

Look at the finite sum formula $S_n = \frac{a(1 - r^n)}{1 - r}$ as $n \to \infty$:
- If $|r| < 1$ (including $0 < r < 1$), then as $n$ grows without bound, $r^n \to 0$.
- Therefore, the term $r^n$ vanishes, and the infinite sum converges to:

$$
S_\infty = \frac{a}{1 - r}, \quad |r| < 1 \text{ (or } 0 < r < 1 \text{)}
$$

> **Domain Check:** If $|r| \ge 1$ (for example $r = 1, 2, -1$), $r^n$ does **not** approach $0$ as $n \to \infty$, so the infinite G.P. does not have a finite sum. Never apply $\frac{a}{1 - r}$ unless $|r| < 1$!

### Example 6: Sum of an Infinite G.P. with Alternating Signs (Easy)

Find the sum to infinity of the series $1 - \frac{1}{3} + \frac{1}{9} - \frac{1}{27} + \dots$

**Idea / Strategy:** Check that $|r| < 1$ so the infinite sum exists, then apply $S_\infty = \frac{a}{1 - r}$.

1. Here $a = 1$ and $r = -\frac{1}{3}$.
2. Since $|r| = \frac{1}{3} < 1$, the infinite G.P. converges.
3. Substitute into $S_\infty = \frac{a}{1 - r}$:

$$
S_\infty = \frac{1}{1 - \left(-\frac{1}{3}\right)} = \frac{1}{1 + \frac{1}{3}} = \frac{1}{\frac{4}{3}} = \frac{3}{4}
$$

**Answer:** $\frac{3}{4}$.

### Example 7: Evaluating a Recurring Decimal via Two Methods (Medium)

Find the rational value of $0.32\overline{58} = 0.32585858\dots$

**Idea / Strategy:** You can evaluate a recurring decimal either by shifting the decimal point algebraically to cancel the repeating tail, or by splitting the non-repeating part from an infinite G.P. We show both methods.

#### Method 1: Algebraic Shifting Method

1. Let $R = 0.32585858\dots$
2. There are $2$ non-recurring digits ($32$) and $2$ recurring digits ($58$). Multiply by $10^2 = 100$ to move the non-recurring part to the left of the decimal point:

$$
100R = 32.585858\dots \quad \text{(i)}
$$

3. Multiply $R$ by $10^{2+2} = 10000$ to move one full recurring block past the decimal point:

$$
10000R = 3258.5858\dots \quad \text{(ii)}
$$

4. Subtract (i) from (ii) so the infinite repeating tails cancel:

$$
10000R - 100R = 3258.5858\dots - 32.5858\dots
$$

$$
9900R = 3226
$$

$$
R = \frac{3226}{9900} = \frac{1613}{4950}
$$

#### Method 2: Infinite G.P. Method

1. Separate the non-recurring part from the repeating blocks:

$$
R = 0.32 + 0.0058 + 0.000058 + 0.00000058 + \dots
$$

2. Factor out $\frac{58}{10^4}$ from the repeating terms:

$$
R = 0.32 + \frac{58}{10^4}\left(1 + \frac{1}{10^2} + \frac{1}{10^4} + \dots \infty\right)
$$

3. Inside the parentheses is an infinite G.P. with first term $1$ and common ratio $r = \frac{1}{100}$ (where $0 < r < 1$):

$$
R = \frac{32}{100} + \frac{58}{10^4}\left(\frac{1}{1 - \frac{1}{100}}\right)
$$

$$
R = \frac{32}{100} + \frac{58}{10^4} \times \frac{100}{99} = \frac{32}{100} + \frac{58}{9900}
$$

$$
R = \frac{3168 + 58}{9900} = \frac{3226}{9900} = \frac{1613}{4950}
$$

**Answer:** $\frac{1613}{4950}$.

---

## Key Properties of Geometric Progressions

Properties of G.P.s allow you to simplify algebraic manipulations, choose convenient variables, and spot hidden progressions in JEE problems.

### 1. Scaling by a Non-Zero Quantity and Raising to a Power

- **Property (1):** If each term of a G.P. is multiplied or divided by some non-zero quantity $k$, the resulting sequence is also a G.P. with the **same common ratio** $r$.
  - *Why:* If the original terms are $a, ar, ar^2, \dots$, multiplying by $k \neq 0$ gives $ka, kar, kar^2, \dots$, whose ratio is $\frac{kar^{n}}{kar^{n-1}} = r$.
- **Property (5):** If each term of a G.P. is raised to the same power $p$, the resulting sequence is also a G.P. with common ratio $r^p$.
  - *Why:* $(a)^p, (ar)^p, (ar^2)^p, \dots = a^p, a^p r^p, a^p (r^p)^2, \dots$, which has first term $a^p$ and common ratio $r^p$.

### 2. Choosing Symmetric Terms in a G.P.

- **Property (2):** When the **product** of consecutive terms in a G.P. is given, choose symmetric terms so that $r$ cancels out upon multiplication:
  - **3 consecutive terms in G.P.:** $\frac{a}{r},\ a,\ ar$ (product $= a^3$)
  - **4 consecutive terms in G.P.:** $\frac{a}{r^3},\ \frac{a}{r},\ ar,\ ar^3$ (product $= a^4$, common ratio $= r^2$)

### 3. Middle-Term Square and Equidistant Products

- **Property (3):** If $a, b, c$ are in G.P., then $b^2 = ac$.
  - *Why:* $\frac{b}{a} = \frac{c}{b} \implies b^2 = ac$.
- **Property (4):** In a finite G.P. of $n$ terms with first term $a$ and last term $\ell = a r^{n-1}$, the product of two terms equidistant from the beginning and end is constant and equal to $a\ell$:

$$
T_k T_{n-k+1} = (a r^{k-1})(a r^{n-k}) = a^2 r^{n-1} = a(a r^{n-1}) = a \ell
$$

- **Property (6):** Any term's square equals the product of two terms equidistant from it:

$$
T_r^2 = T_{r-k} T_{r+k}, \quad k < r,\ r \neq 1
$$

  - *Why:* $T_{r-k} T_{r+k} = (a r^{r-k-1})(a r^{r+k-1}) = a^2 r^{2r-2} = (a r^{r-1})^2 = T_r^2$.

### 4. Regular Intervals, Logarithms, and Termwise Products/Quotients

- **Property (7):** If terms of a given G.P. are chosen at regular intervals (for example $T_1, T_4, T_7, \dots$), the new sequence is also a G.P. (if the step size is $m$, the new common ratio is $r^m$).
- **Property (8):** If $a_1, a_2, a_3, \dots, a_n$ is a G.P. of **positive** terms, then $\log a_1, \log a_2, \dots, \log a_n$ are in **A.P.**, and vice versa.
  - *Why:* Since $a_k = a_1 r^{k-1}$ with $a_1 > 0, r > 0$, taking logs gives $\log a_k = \log a_1 + (k - 1)\log r$, which is an A.P. with first term $\log a_1$ and common difference $\log r$.
- **Property (9):** If $a_1, a_2, a_3, \dots$ and $b_1, b_2, b_3, \dots$ are two G.P.s (with common ratios $r_1$ and $r_2$), then their termwise products $a_1 b_1, a_2 b_2, a_3 b_3, \dots$ (common ratio $r_1 r_2$) and termwise quotients $\frac{a_1}{b_1}, \frac{a_2}{b_2}, \frac{a_3}{b_3}, \dots$ (common ratio $\frac{r_1}{r_2}$) are also in G.P.

### Example 8: Finding Three Numbers in G.P. Using Symmetry (Easy)

The product of three numbers in G.P. is $216$ and their sum is $21$. Find the numbers.

**Idea / Strategy:** Because the product is given, choose the symmetric representation $\frac{a}{r}, a, ar$ so that $r$ cancels immediately to give $a$.

1. Let the three numbers be $\frac{a}{r}, a, ar$.
2. From the product condition:

$$
\frac{a}{r} \times a \times ar = 216 \implies a^3 = 216 \implies a = 6
$$

3. From the sum condition:

$$
\frac{6}{r} + 6 + 6r = 21 \implies \frac{6}{r} + 6r = 15
$$

   Divide by $3$:

$$
\frac{2}{r} + 2r = 5 \implies 2r^2 - 5r + 2 = 0
$$

   Factor:

$$
(2r - 1)(r - 2) = 0 \implies r = 2 \text{ or } r = \frac{1}{2}
$$

4. For $r = 2$, the numbers are $3, 6, 12$. For $r = \frac{1}{2}$, the numbers are $12, 6, 3$.

**Answer:** $3, 6, 12$ (or $12, 6, 3$).

### Example 9: Proving a G.P. from a Sum-of-Squares Inequality (JEE Level)

If $a, b, c, d$ and $p$ are distinct real numbers such that

$$
(a^2 + b^2 + c^2)p^2 - 2p(ab + bc + cd) + (b^2 + c^2 + d^2) \le 0
$$

then show that $a, b, c, d$ are in G.P.

**Idea / Strategy:** Regroup the expanded expression into three perfect squares of the form $(xp - y)^2$. Since a sum of squares of real numbers can never be negative, the inequality $\le 0$ forces each square to be zero.

1. Expand and regroup the left-hand side by pairing $(a^2 p^2, -2abp, b^2)$, $(b^2 p^2, -2bcp, c^2)$, and $(c^2 p^2, -2cdp, d^2)$:

$$
(a^2 p^2 - 2abp + b^2) + (b^2 p^2 - 2bcp + c^2) + (c^2 p^2 - 2cdp + d^2) \le 0
$$

$$
(ap - b)^2 + (bp - c)^2 + (cp - d)^2 \le 0
$$

2. Since $a, b, c, d, p$ are real numbers, each squared term is $\ge 0$. Their sum can be $\le 0$ if and only if every single term is $0$:

$$
ap - b = 0, \quad bp - c = 0, \quad cp - d = 0
$$

3. Since $a, b, c, d$ are distinct real numbers, none of $a, b, c$ can be $0$ (if $a = 0$, then $b = ap = 0$, contradicting distinctness). Dividing gives:

$$
p = \frac{b}{a} = \frac{c}{b} = \frac{d}{c}
$$

4. Because the ratio of consecutive terms is constant and equal to $p$, $a, b, c, d$ are in G.P.

**Answer:** $a, b, c, d$ are in G.P.

### Example 10: Common Root of Two Quadratics with G.P. Coefficients (JEE Level)

If positive real numbers $a, b, c$ are in G.P., show that the equations $ax^2 + 2bx + c = 0$ and $dx^2 + 2ex + f = 0$ have a common root if $\frac{d}{a}, \frac{e}{b}, \frac{f}{c}$ are in A.P.

**Idea / Strategy:** Use $b^2 = ac$ (Property 3) to rewrite $ax^2 + 2bx + c = 0$ as a perfect square, find its unique repeated root, and substitute that root into the second quadratic.

1. Since $a, b, c$ are positive real numbers in G.P., Property (3) gives:

$$
b^2 = ac \implies b = \sqrt{ac}
$$

2. Substitute $b = \sqrt{ac}$ into the first equation $ax^2 + 2bx + c = 0$:

$$
ax^2 + 2\sqrt{ac}x + c = 0
$$

$$
\left(\sqrt{a}x + \sqrt{c}\right)^2 = 0
$$

   This equation has equal roots:

$$
x = -\sqrt{\frac{c}{a}}, \quad -\sqrt{\frac{c}{a}}
$$

3. If the two equations have a common root, that common root must be $x = -\sqrt{\frac{c}{a}}$. Substitute this into $dx^2 + 2ex + f = 0$:

$$
d\left(-\sqrt{\frac{c}{a}}\right)^2 + 2e\left(-\sqrt{\frac{c}{a}}\right) + f = 0
$$

$$
\frac{dc}{a} - 2e\sqrt{\frac{c}{a}} + f = 0
$$

$$
\frac{dc}{a} + f = 2e\sqrt{\frac{c}{a}}
$$

4. Divide both sides by $c$ (valid since $c > 0$):

$$
\frac{d}{a} + \frac{f}{c} = \frac{2e}{c}\sqrt{\frac{c}{a}} = \frac{2e}{\sqrt{ac}}
$$

5. Since $\sqrt{ac} = b$, this becomes:

$$
\frac{d}{a} + \frac{f}{c} = \frac{2e}{b}
$$

   This is precisely the condition for $\frac{d}{a}, \frac{e}{b}, \frac{f}{c}$ to be in A.P.

**Answer:** $\frac{d}{a}, \frac{e}{b}, \frac{f}{c}$ are in A.P.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| General G.P. | $a, ar, ar^2, ar^3, \dots$ | $a \neq 0,\ r \neq 0$ |
| $n^{\text{th}}$ term | $T_n = a r^{n-1}$ | $n \ge 1,\ a \neq 0,\ r \neq 0$ |
| Sum of first $n$ terms ($r \neq 1$) | $S_n = \frac{a(r^n - 1)}{r - 1} = \frac{a(1 - r^n)}{1 - r}$ | $r \neq 1$ |
| Sum of first $n$ terms ($r = 1$) | $S_n = na$ | $r = 1$ |
| Sum of infinite G.P. | $S_\infty = \frac{a}{1 - r}$ | $|r| < 1$ (including $0 < r < 1$) |
| Three numbers in G.P. | $\frac{a}{r}, a, ar$ or $b^2 = ac$ | Non-zero terms |
| Four numbers in G.P. | $\frac{a}{r^3}, \frac{a}{r}, ar, ar^3$ | Non-zero terms |
| Equidistant product | $T_k T_{n-k+1} = a\ell$ | Finite G.P. of $n$ terms |
| Generalized middle term | $T_r^2 = T_{r-k} T_{r+k}$ | $k < r,\ r \neq 1$ |
| Log-G.P. connection | $\log a_1, \log a_2, \dots$ in A.P. | $a_i > 0$ for all $i$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails | Correct Approach (Right) |
| :--- | :--- | :--- |
| Using $S_\infty = \frac{a}{1 - r}$ when $r = 2$ or $r = -1$ | The series diverges when $|r| \ge 1$; $r^n$ does not go to $0$. | Check $|r| < 1$ before applying $S_\infty = \frac{a}{1 - r}$. |
| Plugging $r = 1$ into $\frac{a(r^n - 1)}{r - 1}$ | Gives the indeterminate form $\frac{0}{0}$. | Use $S_n = na$ whenever $r = 1$ is possible. |
| Assuming $b^2 = ac$ guarantees $a, b, c$ are in G.P. even if $a = b = 0$ | A G.P. consists of **non-zero** numbers; $0, 0, 5$ satisfies $0^2 = 0 \times 5$ but is not a G.P. | Always check that $a, b, c \neq 0$ (and $r \neq 0$). |
| Taking $\log a_k$ for a G.P. with negative or alternating terms | Logarithms are only real-valued for strictly positive numbers. | Only apply the G.P.-to-A.P. logarithm property when all terms are positive ($a_i > 0$). |

---

## Quick Check (Try It Yourself)

### Question 1
Find the $6^{\text{th}}$ term and the sum of the first $6$ terms of the G.P. $5, 10, 20, 40, \dots$

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 5$ and $r = \frac{10}{5} = 2$.

- **$6^{\text{th}}$ term:**

$$
T_6 = a r^{6-1} = 5 \times 2^5 = 5 \times 32 = 160
$$

- **Sum of first $6$ terms:**

$$
S_6 = \frac{5(2^6 - 1)}{2 - 1} = 5(64 - 1) = 5 \times 63 = 315
$$

</details>

### Question 2
Evaluate $S_\infty = 4 + \frac{4}{5} + \frac{4}{25} + \frac{4}{125} + \dots$

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 4$ and $r = \frac{1}{5}$. Since $0 < r < 1$, the infinite sum exists:

$$
S_\infty = \frac{a}{1 - r} = \frac{4}{1 - \frac{1}{5}} = \frac{4}{\frac{4}{5}} = 5
$$

</details>

### Question 3
If $a_1, a_2, a_3, \dots$ is a G.P. of positive terms such that $a_2 a_8 = 64$, find $a_5$.

<details>
<summary>Show Answer & Explanation</summary>

By Property (6), $T_r^2 = T_{r-k} T_{r+k}$. Taking $r = 5$ and $k = 3$:

$$a_5^2 = a_{5-3} a_{5+3} = a_2 a_8 = 64$$

Since the G.P. consists of positive terms, $a_5 > 0$, so:

$$a_5 = \sqrt{64} = 8$$

</details>

