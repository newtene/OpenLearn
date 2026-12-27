# Method of Differences and Telescoping Series

## Introduction

When you look at a series like $3 + 7 + 14 + 24 + 37 + \dots$ or $\frac{1}{1 \times 2 \times 3} + \frac{1}{2 \times 3 \times 4} + \dots$, you quickly notice that it is neither an Arithmetic Progression (A.P.) nor a Geometric Progression (G.P.). Standard A.P. and G.P. sum formulas cannot be applied directly because neither the difference nor the ratio between consecutive terms is constant.

The **Method of Differences** and **Telescoping Series** solve this exact problem. Think of the Method of Differences like peeling an onion: if the sequence itself does not follow a simple pattern, you look at the *gap* (difference) between consecutive terms, and if needed, the gap between those gaps, until a familiar A.P. or G.P. emerges. **Telescoping** is the reverse idea rewriting each term as a difference of two consecutive terms of another sequence, $V_r - V_{r+1}$, so that when you add them all up, every intermediate term cancels out like a folding telescope, leaving only the first and last terms.

**Prerequisites:**
- Finding the $n$-th term and sum of $n$ terms of an A.P. and a G.P.
- Standard sigma ($\Sigma$) summation formulas: $\sum_{r=1}^n r = \frac{n(n+1)}{2}$, $\sum_{r=1}^n r^2 = \frac{n(n+1)(2n+1)}{6}$, and $\sum_{r=1}^n r^3 = \left(\frac{n(n+1)}{2}\right)^2$.
- The fundamental relation between the $n$-th term and partial sums: $T_n = S_n - S_{n-1}$ (for $n \ge 2$, with $T_1 = S_1$).

---

## Successive Differences and the Shift-Subtraction Technique

Let $T_1, T_2, T_3, \dots, T_n$ be the terms of a sequence whose $n$-th term cannot be spotted directly. We compute the **first-order differences**:

$$
d_1 = T_2 - T_1, \quad d_2 = T_3 - T_2, \quad d_3 = T_4 - T_3, \quad \dots, \quad d_{n-1} = T_n - T_{n-1}
$$

If these differences form a recognizable A.P. or G.P., we can recover $T_n$ in two ways:
1. **Shift-Subtraction Method:** Write $S_n = T_1 + T_2 + T_3 + \dots + T_n$, write $S_n$ again shifted one position to the right, and subtract the second equation from the first:

$$
S_n = T_1 + T_2 + T_3 + \dots + T_{n-1} + T_n
$$

$$
S_n = \phantom{T_1 + {}} T_1 + T_2 + \dots + T_{n-2} + T_{n-1} + T_n
$$

Subtracting gives:

$$
0 = T_1 + (T_2 - T_1) + (T_3 - T_2) + \dots + (T_n - T_{n-1}) - T_n
$$

$$
T_n = T_1 + \sum_{k=1}^{n-1} (T_{k+1} - T_k)
$$

Once $T_n$ is known, we compute the sum using $S_n = \sum_{k=1}^n T_k$.

2. **Undetermined Coefficients (Aliter Method):** Use the degree or exponential form of $T_n$ directly (covered in Case 1 and Case 2 below) and solve for the constants using $T_1, T_2, T_3, \dots$.

```mermaid
flowchart TD
    A["Given series T1 + T2 + T3 + ..."] --> B["Compute first differences: T2 - T1, T3 - T2, ..."]
    B --> C{"Are first differences in A.P. or G.P.?"}
    C -->|"A.P."| D["Case 1(i): Tn = a n^2 + b n + c"]
    C -->|"G.P. with ratio r"| E["Case 2(i): Tn = a r^n + b"]
    C -->|"Neither"| F["Compute second differences"]
    F --> G{"Are second differences in A.P. or G.P.?"}
    G -->|"A.P."| H["Case 1(ii): Tn = a n^3 + b n^2 + c n + d"]
    G -->|"G.P. with ratio r"| I["Case 2(ii): Tn = a r^n + b n + c"]
```

---

## Case 1: Differences Forming an Arithmetic Progression (A.P.)

**Intuition:** Every time you take differences of a polynomial in $n$, its degree drops by $1$.
- If the **first differences** are in A.P. (linear in $n$), then $T_n$ must be a **quadratic** in $n$:

$$
T_n = an^2 + bn + c
$$

- If the **second differences** (differences of differences) are in A.P., then $T_n$ must be a **cubic** in $n$:

$$
T_n = an^3 + bn^2 + cn + d
$$

**Proof Sketch (First Differences in A.P.):**
If $T_{k+1} - T_k = A + (k-1)D$ is an A.P., then by shift-subtraction:

$$
T_n = T_1 + \sum_{k=1}^{n-1} [A + (k-1)D] = T_1 + \frac{n-1}{2}[2A + (n-2)D]
$$

Expanding the right-hand side produces a polynomial of degree $2$ in $n$, which has the general form $T_n = an^2 + bn + c$ for constants $a, b, c$. Repeating this summation one more time when the second differences are in A.P. raises the degree to $3$, giving $T_n = an^3 + bn^2 + cn + d$.

### Example 1: First Differences in A.P. (Easy)
Find the $n$-th term and the sum of $n$ terms of the series $3 + 7 + 14 + 24 + 37 + \dots$

**Idea / Strategy:** Compute the successive differences $T_2 - T_1, T_3 - T_2, \dots$ to check if they form an A.P. Then use both the shift-subtraction method and the polynomial form $T_n = an^2 + bn + c$ to verify $T_n$, and sum using $\Sigma$ formulas.

**Method 1: Shift-Subtraction**
The differences between successive terms are:
$7 - 3 = 4$, $14 - 7 = 7$, $24 - 14 = 10$, $37 - 24 = 13$.
Clearly, $4, 7, 10, 13, \dots$ is an A.P. with first term $4$ and common difference $3$.

Let $S_n = 3 + 7 + 14 + 24 + \dots + T_n$. Shifting by one term and subtracting:

$$
S_n = 3 + 7 + 14 + 24 + \dots + T_n
$$

$$
S_n = \phantom{3 + {}} 3 + 7 + 14 + \dots + T_{n-1} + T_n
$$

Subtracting gives:

$$
0 = 3 + [4 + 7 + 10 + 13 + \dots \text{ to } (n-1) \text{ terms}] - T_n
$$

For $n \ge 2$, $T_n$ equals $3$ plus the sum of $(n-1)$ terms of the A.P. with first term $4$ and common difference $3$:

$$
T_n = 3 + \frac{n-1}{2}[2(4) + (n-2)(3)]
$$

$$
T_n = 3 + \frac{(n-1)(3n + 2)}{2} = \frac{6 + 3n^2 - n - 2}{2} = \frac{3n^2 - n + 4}{2}
$$

**Edge-case check ($n = 1$):** Substituting $n = 1$ gives $T_1 = \frac{3(1)^2 - 1 + 4}{2} = 3$, which matches the first term.

Now, summing from $k = 1$ to $n$:

$$
S_n = \sum_{k=1}^n T_k = \frac{1}{2}\left(3\sum_{k=1}^n k^2 - \sum_{k=1}^n k + 4\sum_{k=1}^n 1\right)
$$

$$
S_n = \frac{1}{2}\left[3\frac{n(n+1)(2n+1)}{6} - \frac{n(n+1)}{2} + 4n\right]
$$

$$
S_n = \frac{n}{4}[(n+1)(2n+1) - (n+1) + 8] = \frac{n}{4}[(n+1)(2n) + 8]
$$

$$
S_n = \frac{n}{4}(2n^2 + 2n + 8) = \frac{n(n^2 + n + 4)}{2}
$$

**Method 2: Aliter (Undetermined Coefficients)**
Since the first differences are in A.P., let $T_n = an^2 + bn + c$. Using $T_1 = 3$, $T_2 = 7$, and $T_3 = 14$:

$$
a + b + c = 3 \quad \text{--- (i)}
$$

$$
4a + 2b + c = 7 \quad \text{--- (ii)}
$$

$$
9a + 3b + c = 14 \quad \text{--- (iii)}
$$

Subtracting (i) from (ii) gives $3a + b = 4$. Subtracting (ii) from (iii) gives $5a + b = 7$.
Subtracting these two results gives $2a = 3 \implies a = \frac{3}{2}$.
Then $b = 4 - 3\left(\frac{3}{2}\right) = -\frac{1}{2}$, and $c = 3 - \frac{3}{2} + \frac{1}{2} = 2$.
Hence $T_n = \frac{1}{2}(3n^2 - n + 4)$, and summing via $\Sigma$ gives $S_n = \frac{n(n^2 + n + 4)}{2}$.

### Example 2: Second Differences in A.P. (Medium)
Find the general term and the sum of $n$ terms of the series $1 + 5 + 19 + 49 + 101 + 181 + 295 + \dots$

**Idea / Strategy:** Compute first differences, and since they are not in A.P. or G.P., compute second differences. When the second differences form an A.P., set $T_n = an^3 + bn^2 + cn + d$ and determine $a, b, c, d$ from the first four terms.

**Step 1: Compute first and second differences**
- First differences: $5 - 1 = 4$, $19 - 5 = 14$, $49 - 19 = 30$, $101 - 49 = 52$, $181 - 101 = 80$, $295 - 181 = 114$.
- Second differences: $14 - 4 = 10$, $30 - 14 = 16$, $52 - 30 = 22$, $80 - 52 = 28$, $114 - 80 = 34$.

Clearly, $10, 16, 22, 28, 34, \dots$ is an A.P. with common difference $6$.

**Step 2: Find $T_n$**
Let $T_n = an^3 + bn^2 + cn + d$. Substituting $n = 1, 2, 3, 4$:

$$
a + b + c + d = 1 \quad \text{--- (i)}
$$

$$
8a + 4b + 2c + d = 5 \quad \text{--- (ii)}
$$

$$
27a + 9b + 3c + d = 19 \quad \text{--- (iii)}
$$

$$
64a + 16b + 4c + d = 49 \quad \text{--- (iv)}
$$

Subtracting consecutive equations:
- (ii) $-$ (i): $7a + 3b + c = 4$
- (iii) $-$ (ii): $19a + 5b + c = 14$
- (iv) $-$ (iii): $37a + 7b + c = 30$

Subtracting again:
- $12a + 2b = 10 \implies 6a + b = 5$
- $18a + 2b = 16 \implies 9a + b = 8$

From these two, $3a = 3 \implies a = 1$. Then $b = 5 - 6(1) = -1$, $c = 4 - 7(1) - 3(-1) = 0$, and $d = 1 - 1 - (-1) - 0 = 1$.
Thus, the general term is:

$$
T_n = n^3 - n^2 + 1
$$

**Edge-case check:** For $n = 5$, $T_5 = 5^3 - 5^2 + 1 = 101$, which matches the given fifth term.

**Step 3: Find $S_n$**

$$
S_n = \sum_{k=1}^n (k^3 - k^2 + 1) = \left(\frac{n(n+1)}{2}\right)^2 - \frac{n(n+1)(2n+1)}{6} + n
$$

Factoring out $\frac{n(n+1)}{12}$ from the first two terms:

$$
S_n = \frac{n(n+1)}{12}[3n(n+1) - 2(2n+1)] + n = \frac{n(n+1)}{12}(3n^2 - n - 2) + n
$$

Factoring $3n^2 - n - 2 = (n - 1)(3n + 2)$:

$$
S_n = \frac{n(n+1)(n-1)(3n+2)}{12} + n = \frac{n(n^2 - 1)(3n + 2)}{12} + n
$$

---

## Case 2: Differences Forming a Geometric Progression (G.P.)

**Intuition:** Taking differences of an exponential term $r^n$ reproduces $r^n$ scaled by $(r - 1)$.
- If the **first differences** are in G.P. with common ratio $r$ ($r \neq 1$), then $T_n$ has the form:

$$
T_n = a r^n + b
$$

- If the **second differences** are in G.P. with common ratio $r$ ($r \neq 1$), then $T_n$ has an extra linear part whose first difference is constant (and whose second difference vanishes):

$$
T_n = a r^n + bn + c
$$

**Proof Sketch (First Differences in G.P.):**
If $T_{k+1} - T_k = A r^{k-1}$, then by shift-subtraction:

$$
T_n = T_1 + \sum_{k=1}^{n-1} A r^{k-1} = T_1 + A\left(\frac{r^{n-1} - 1}{r - 1}\right) = \left(\frac{A}{r(r-1)}\right)r^n + \left(T_1 - \frac{A}{r - 1}\right)
$$

Setting $a = \frac{A}{r(r-1)}$ and $b = T_1 - \frac{A}{r - 1}$ gives $T_n = a r^n + b$.

### Example 3: First Differences in G.P. (Easy)
Find the sum of $n$ terms of the series $1 + 4 + 10 + 22 + \dots$

**Idea / Strategy:** Check the differences $4 - 1 = 3$, $10 - 4 = 6$, $22 - 10 = 12$. They form a G.P. with common ratio $r = 2$. Solve using both shift-subtraction and the Aliter formula $T_n = a r^n + b$.

**Method 1: Shift-Subtraction**
Let $S_n = 1 + 4 + 10 + 22 + \dots + T_n$. Shifting one term and subtracting:

$$
S_n = 1 + 4 + 10 + 22 + \dots + T_n
$$

$$
S_n = \phantom{1 + {}} 1 + 4 + 10 + \dots + T_{n-1} + T_n
$$

Subtracting gives:

$$
0 = 1 + (3 + 6 + 12 + \dots + (T_n - T_{n-1})) - T_n
$$

$$
T_n = 1 + 3\left(\frac{2^{n-1} - 1}{2 - 1}\right) = 1 + 3(2^{n-1}) - 3 = 3(2^{n-1}) - 2
$$

**Edge-case check ($n = 1$):** $T_1 = 3(2^0) - 2 = 1$, which matches.

Now sum from $k = 1$ to $n$:

$$
S_n = \sum_{k=1}^n T_k = 3\sum_{k=1}^n 2^{k-1} - \sum_{k=1}^n 2 = 3\left(\frac{2^n - 1}{2 - 1}\right) - 2n = 3(2^n) - 2n - 3
$$

**Method 2: Aliter ($T_n = a r^n + b$)**
Here the common ratio of the differences is $r = 2$, so let $T_n = a(2^n) + b$.
Using $T_1 = 1$ and $T_2 = 4$:

$$
2a + b = 1 \quad \text{--- (i)}
$$

$$
4a + b = 4 \quad \text{--- (ii)}
$$

Subtracting (i) from (ii) gives $2a = 3 \implies a = \frac{3}{2}$. Substituting into (i) gives $b = 1 - 3 = -2$.
Therefore:

$$
T_n = \frac{3}{2}(2^n) - 2 = 3(2^{n-1}) - 2
$$

Summing as above gives $S_n = 3(2^n) - 2n - 3$.

### Example 4: Functional Equation Leading to a G.P. Sum (Medium)
Find the natural number $a$ for which $\sum_{k=1}^n f(a + k) = 16(2^n - 1)$, where the function $f$ satisfies $f(x + y) = f(x) f(y)$ for all natural numbers $x, y$, and further $f(1) = 2$.

**Idea / Strategy:** Use the functional equation $f(x + y) = f(x)f(y)$ step by step for small natural numbers to identify the explicit formula for $f(k)$, then factor out $f(a)$ and sum the resulting G.P.

**Step 1: Determine $f(k)$ for natural numbers $k$**
Given $f(x + y) = f(x)f(y)$ and $f(1) = 2$:
- $f(2) = f(1 + 1) = f(1)f(1) = 2^2$
- $f(3) = f(1 + 2) = f(1)f(2) = 2 \times 2^2 = 2^3$
- $f(4) = f(2 + 2) = f(2)f(2) = 2^2 \times 2^2 = 2^4$

Similarly, for any natural number $k$, $f(k) = 2^k$, and in particular $f(a) = 2^a$.

**Step 2: Evaluate the summation**
Using $f(a + k) = f(a)f(k)$:

$$
\sum_{k=1}^n f(a + k) = \sum_{k=1}^n f(a)f(k) = f(a)\sum_{k=1}^n f(k) = 2^a \sum_{k=1}^n 2^k
$$

$$
= 2^a (2^1 + 2^2 + \dots + 2^n) = 2^a \left[2\left(\frac{2^n - 1}{2 - 1}\right)\right] = 2^{a+1}(2^n - 1)
$$

**Step 3: Solve for $a$**
We are given $\sum_{k=1}^n f(a + k) = 16(2^n - 1)$. Since $n \ge 1$, $2^n - 1 \neq 0$, so we can divide both sides by $(2^n - 1)$:

$$
2^{a+1} = 16 = 2^4 \implies a + 1 = 4 \implies a = 3
$$

---

## Telescoping Series ($V_r - V_{r+1}$ Cancellation)

**Intuition:** Suppose you can rewrite the $r$-th term of a series as the difference of two consecutive terms of an auxiliary sequence $V_r$:

![Diagram illustrating a telescoping series where intermediate terms cancel out](assets/telescoping-series.webp)
*Figure: Illustration of a telescoping series showing how intermediate terms cancel in pairs, leaving only the boundary terms.*

$$
T_r = V_r - V_{r+1} \quad \text{(or } T_r = V_r - V_{r-1}\text{)}
$$

When you add the terms from $r = 1$ to $n$, every middle term appears once with a $+$ sign and once with a $-$ sign, so they collapse:

$$
\sum_{r=1}^n (V_r - V_{r+1}) = (V_1 - V_2) + (V_2 - V_3) + (V_3 - V_4) + \dots + (V_n - V_{n+1}) = V_1 - V_{n+1}
$$

Similarly, if $T_r = V_r - V_{r-1}$, then $\sum_{r=1}^n T_r = V_n - V_0$.

### Example 5: Finding $T_n$ from $S_n$ and Telescoping the Reciprocal Series (JEE Level)
If $\sum_{r=1}^n T_r = \frac{n(n+1)(n+2)(n+3)}{8}$, then find $\sum_{r=1}^n \frac{1}{T_r}$.

**Idea / Strategy:** First recover $T_n$ using $T_n = S_n - S_{n-1}$ (checking $n = 1$ separately). Then split $\frac{1}{T_r}$ into $V_r - V_{r+1}$ by expressing the numerator as the difference of the outer factors $(r + 2) - r$.

**Step 1: Recover $T_n$ from the given sum**
Let $S_n = \sum_{r=1}^n T_r = \frac{n(n+1)(n+2)(n+3)}{8}$. For $n \ge 2$:

$$
T_n = S_n - S_{n-1} = \frac{n(n+1)(n+2)(n+3)}{8} - \frac{(n-1)n(n+1)(n+2)}{8}
$$

$$
T_n = \frac{n(n+1)(n+2)}{8}[(n+3) - (n-1)] = \frac{n(n+1)(n+2)}{8}(4) = \frac{n(n+1)(n+2)}{2}
$$

**Edge-case check ($n = 1$):** $T_1 = S_1 = \frac{1(2)(3)(4)}{8} = 3$, and the formula gives $\frac{1(2)(3)}{2} = 3$. Thus, $T_r = \frac{r(r+1)(r+2)}{2}$ holds for all $r \ge 1$ (and $T_r \neq 0$ for all $r \ge 1$).

**Step 2: Split $\frac{1}{T_r}$ into telescoping form**

$$
\frac{1}{T_r} = \frac{2}{r(r+1)(r+2)} = \frac{(r+2) - r}{r(r+1)(r+2)} = \frac{1}{r(r+1)} - \frac{1}{(r+1)(r+2)}
$$

Let $V_r = \frac{1}{r(r+1)}$. Then $\frac{1}{T_r} = V_r - V_{r+1}$.

**Step 3: Telescope the sum**
Summing from $r = 1$ to $n$:

$$
\sum_{r=1}^n \frac{1}{T_r} = \frac{1}{T_1} + \frac{1}{T_2} + \dots + \frac{1}{T_n} = V_1 - V_{n+1}
$$

$$
= \frac{1}{1 \times 2} - \frac{1}{(n+1)(n+2)} = \frac{(n+1)(n+2) - 2}{2(n+1)(n+2)} = \frac{n^2 + 3n}{2(n+1)(n+2)}
$$

### Example 6: Product of Consecutive Odd Factors (JEE Level)
Find the sum of $n$ terms of the series $1 \times 3 \times 5 + 3 \times 5 \times 7 + 5 \times 7 \times 9 + \dots$

**Idea / Strategy:** Write $T_r = (2r-1)(2r+1)(2r+3)$ and multiply by $\frac{(2r+5) - (2r-3)}{8} = 1$ so that $T_r$ becomes $\frac{1}{8}(V_r - V_{r-1})$ for a four-factor product $V_r$.

**Step 1: Express $T_r$ in $V_r - V_{r-1}$ form**
The $r$-th term is:

$$
T_r = (2r - 1)(2r + 1)(2r + 3)
$$

Notice that $(2r + 5) - (2r - 3) = 8$. Inserting $\frac{(2r+5) - (2r-3)}{8}$:

$$
T_r = \frac{1}{8}(2r - 1)(2r + 1)(2r + 3)[(2r + 5) - (2r - 3)]
$$

$$
T_r = \frac{1}{8}[(2r - 1)(2r + 1)(2r + 3)(2r + 5) - (2r - 3)(2r - 1)(2r + 1)(2r + 3)]
$$

Let $V_r = (2r - 1)(2r + 1)(2r + 3)(2r + 5)$. Then $V_{r-1} = (2r - 3)(2r - 1)(2r + 1)(2r + 3)$, so:

$$
T_r = \frac{1}{8}(V_r - V_{r-1})
$$

**Step 2: Telescope from $r = 1$ to $n$**

$$
S_n = \sum_{r=1}^n T_r = \frac{1}{8}(V_n - V_0)
$$

Here $V_0 = (-1)(1)(3)(5) = -15$. Therefore:

$$
S_n = \frac{(2n - 1)(2n + 1)(2n + 3)(2n + 5)}{8} - \frac{(-15)}{8}
$$

$$
S_n = \frac{(2n - 1)(2n + 1)(2n + 3)(2n + 5) + 15}{8} = n(2n^3 + 8n^2 + 7n - 2)
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Shift-subtraction identity | $T_n = T_1 + \sum_{k=1}^{n-1} (T_{k+1} - T_k)$ | $n \ge 2$; check $n = 1$ separately |
| First differences in A.P. | $T_n = an^2 + bn + c$ | $T_{k+1} - T_k$ is an A.P. |
| Second differences in A.P. | $T_n = an^3 + bn^2 + cn + d$ | Second differences form an A.P. |
| First differences in G.P. | $T_n = a r^n + b$ | First differences form a G.P. of ratio $r \neq 1$ |
| Second differences in G.P. | $T_n = a r^n + bn + c$ | Second differences form a G.P. of ratio $r \neq 1$ |
| Telescoping sum (forward) | $\sum_{r=1}^n (V_r - V_{r+1}) = V_1 - V_{n+1}$ | Valid for all $n \ge 1$ when $V_r$ is defined |
| Telescoping sum (backward) | $\sum_{r=1}^n (V_r - V_{r-1}) = V_n - V_0$ | Valid for all $n \ge 1$ when $V_r$ is defined |

---

## Common Mistakes and JEE Traps

| Mistake | Wrong Approach | Right Approach |
|---|---|---|
| Using $T_n = S_n - S_{n-1}$ without checking $n = 1$ | Assuming the formula for $T_n$ automatically holds at $n = 1$ | Compute $T_1 = S_1$ separately and verify whether the $n \ge 2$ formula matches $T_1$ |
| Miscounting terms in shift-subtraction | Summing $n$ terms of the difference sequence instead of $(n-1)$ terms | $T_n = T_1 + \sum_{k=1}^{n-1} (T_{k+1} - T_k)$ has exactly $(n - 1)$ difference terms |
| Dropping the denominator factor in telescoping | Writing $\frac{1}{r(r+1)(r+2)} = \frac{1}{r(r+1)} - \frac{1}{(r+1)(r+2)}$ | Since $(r+2) - r = 2$, you must divide by $2$: $\frac{1}{2}\left[\frac{1}{r(r+1)} - \frac{1}{(r+1)(r+2)}\right]$ |
| Confusing $V_0$ with $0$ in $V_r - V_{r-1}$ | Assuming $V_0 = 0$ automatically | Always evaluate $V_0$ explicitly (e.g., in Example 6, $V_0 = (-1)(1)(3)(5) = -15 \neq 0$) |

---

## Quick Check (Try It Yourself)

### Question 1
Find the $n$-th term $T_n$ of the series $2 + 5 + 10 + 17 + 26 + \dots$ using the Method of Differences.

<details>
<summary>Show Answer & Explanation</summary>

The first differences are $5 - 2 = 3$, $10 - 5 = 5$, $17 - 10 = 7$, $26 - 17 = 9$, which form an A.P. with $a = 3$ and $d = 2$.
By shift-subtraction:

$$T_n = 2 + [3 + 5 + 7 + \dots \text{ to } (n-1) \text{ terms}] = 2 + \frac{n-1}{2}[2(3) + (n-2)(2)]$$

$$T_n = 2 + (n-1)(n+1) = n^2 + 1$$

Check for $n = 1$: $1^2 + 1 = 2$. So $T_n = n^2 + 1$.

</details>

### Question 2
Evaluate $\sum_{r=1}^n \frac{1}{r(r+1)(r+2)(r+3)}$ using the telescoping method.

<details>
<summary>Show Answer & Explanation</summary>

Notice $(r + 3) - r = 3$, so:

$$\frac{1}{r(r+1)(r+2)(r+3)} = \frac{1}{3}\left[\frac{1}{r(r+1)(r+2)} - \frac{1}{(r+1)(r+2)(r+3)}\right]$$

Let $V_r = \frac{1}{r(r+1)(r+2)}$. Then the sum telescopes to $\frac{1}{3}(V_1 - V_{n+1})$:

$$\sum_{r=1}^n \frac{1}{r(r+1)(r+2)(r+3)} = \frac{1}{3}\left[\frac{1}{1 \times 2 \times 3} - \frac{1}{(n+1)(n+2)(n+3)}\right] = \frac{1}{18} - \frac{1}{3(n+1)(n+2)(n+3)}$$

</details>

### Question 3
If the first differences of a sequence $T_1, T_2, T_3, \dots$ are $2, 6, 18, 54, \dots$ and $T_1 = 5$, find $T_n$.

<details>
<summary>Show Answer & Explanation</summary>

The first differences form a G.P. with common ratio $r = 3$, so $T_n = a(3^n) + b$.
We have $T_1 = 5$ and $T_2 = T_1 + 2 = 7$:

$$3a + b = 5, \qquad 9a + b = 7$$

Subtracting gives $6a = 2 \implies a = \frac{1}{3}$, and $b = 5 - 1 = 4$.
Therefore:

$$T_n = \frac{1}{3}(3^n) + 4 = 3^{n-1} + 4$$

</details>

