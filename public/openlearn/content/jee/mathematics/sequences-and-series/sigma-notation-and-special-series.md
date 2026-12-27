# Sigma Notation and Standard Summation Results

## Introduction

In algebra and calculus, you often encounter long sums of numbers that follow a clear pattern, such as $1^2 + 2^2 + 3^2 + \dots + 100^2$. Writing out every term is impractical, and adding them one by one is slow. **Sigma notation** ($\Sigma$) gives us a compact, universal shorthand to write such sums, while **standard summation results** give us closed-form formulas to evaluate them in seconds.

Think of the $\Sigma$ symbol like a simple instruction loop: it tells you a formula for the $r^{\text{th}}$ term, where to start counting $r$, and where to stop. Once a messy series is expressed in terms of $\sum r$, $\sum r^2$, $\sum r^3$, or $\sum r^4$, you can break it apart using linearity rules and compute the exact sum for any number of terms $n$.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic algebraic expansions such as $(a+b)^2$, $(a+b)^3$, and $(a+b)^4$
- Finding the $n^{\text{th}}$ term and sum of an Arithmetic Progression (A.P.) and Geometric Progression (G.P.)

---

## Sigma Notation and Linearity Theorems

The Greek capital letter **Sigma** ($\sum$) represents summation. When we write:

![Diagram labeling the parts of capital-sigma summation notation](assets/sigma-notation-parts.webp)
*Figure: Components of capital-sigma notation: summation index, lower bound, upper bound, and general term.*

$$
\sum_{r=1}^{n} a_r = a_1 + a_2 + a_3 + \dots + a_n
$$

here $r$ is the **index of summation**, $1$ is the **lower limit**, $n$ is the **upper limit**, and $a_r$ is the **general term** (the $r^{\text{th}}$ term).

Three fundamental theorems govern how $\Sigma$ behaves with addition, subtraction, and constants.

### Theorem (a): Sum and Difference Rule

**Formula:**

$$
\sum_{r=1}^{n} (a_r \pm b_r) = \sum_{r=1}^{n} a_r \pm \sum_{r=1}^{n} b_r
$$

**Intuition:** Adding (or subtracting) two sequences term-by-term and then totaling them gives the exact same result as totaling each sequence separately and then adding (or subtracting) the two totals.

**Step-by-Step Proof:**

1. Expand the left-hand side from $r = 1$ to $r = n$:

$$
\sum_{r=1}^{n} (a_r \pm b_r) = (a_1 \pm b_1) + (a_2 \pm b_2) + \dots + (a_n \pm b_n)
$$

2. Group all the $a$-terms together and all the $b$-terms together (using commutativity and associativity of addition):

$$
= (a_1 + a_2 + \dots + a_n) \pm (b_1 + b_2 + \dots + b_n)
$$

3. Rewrite each grouped sum back in sigma notation:

$$
= \sum_{r=1}^{n} a_r \pm \sum_{r=1}^{n} b_r
$$

### Theorem (b): Constant Multiple Rule

**Formula:**

$$
\sum_{r=1}^{n} k a_r = k \sum_{r=1}^{n} a_r
$$

where $k$ is a constant (independent of the index $r$).

**Intuition:** If every term in a sum is multiplied by the same fixed number $k$, you can factor $k$ out front, sum the simpler terms first, and multiply by $k$ at the end.

**Step-by-Step Proof:**

1. Expand the left-hand side:

$$
\sum_{r=1}^{n} k a_r = k a_1 + k a_2 + k a_3 + \dots + k a_n
$$

2. Factor out the common constant $k$:

$$
= k(a_1 + a_2 + a_3 + \dots + a_n)
$$

3. Rewrite the sum inside the parentheses in sigma notation:

$$
= k \sum_{r=1}^{n} a_r
$$

### Theorem (c): Sum of a Constant

**Formula:**

$$
\sum_{r=1}^{n} k = nk
$$

where $k$ is a constant.

**Intuition:** Adding the same number $k$ to itself $n$ times (once for each value $r = 1, 2, \dots, n$) simply gives $n \times k$.

**Step-by-Step Proof:**

$$
\sum_{r=1}^{n} k = \underbrace{k + k + k + \dots + k}_{n \text{ times}} = nk
$$

### Example 1: Factoring Out a Constant Term in a Functional Sum (JEE Level)

Find the natural number $a$ for which $\sum_{k=1}^{n} f(a+k) = 16(2^n - 1)$, where the function $f$ satisfies $f(x+y) = f(x)f(y)$ for all natural numbers $x, y$, and $f(1) = 2$.

**Idea / Strategy:** Use the functional equation $f(x+y) = f(x)f(y)$ to find the explicit formula for $f(k)$ and to split $f(a+k) = f(a)f(k)$. Since $f(a)$ does not depend on the summation index $k$, Theorem (b) lets us pull $f(a)$ outside the $\Sigma$.

**Step 1: Determine $f(k)$ for natural numbers $k$.**

Given $f(1) = 2$ and $f(x+y) = f(x)f(y)$:

$$
f(2) = f(1+1) = f(1)f(1) = 2 \times 2 = 2^2
$$

$$
f(3) = f(1+2) = f(1)f(2) = 2 \times 2^2 = 2^3
$$

Continuing this pattern, for any natural number $k$:

$$
f(k) = 2^k \quad \text{and} \quad f(a) = 2^a
$$

**Step 2: Apply Theorem (b) to the summation.**

$$
\sum_{k=1}^{n} f(a+k) = \sum_{k=1}^{n} f(a) f(k) = f(a) \sum_{k=1}^{n} f(k)
$$

Substitute $f(a) = 2^a$ and $f(k) = 2^k$:

$$
= 2^a \sum_{k=1}^{n} 2^k = 2^a (2^1 + 2^2 + 2^3 + \dots + 2^n)
$$

**Step 3: Sum the Geometric Progression inside the parentheses.**

The series $2^1 + 2^2 + \dots + 2^n$ is a G.P. with first term $2$, common ratio $2$, and $n$ terms:

$$
2^a \left( \frac{2(2^n - 1)}{2 - 1} \right) = 2^a \times 2(2^n - 1) = 2^{a+1}(2^n - 1)
$$

**Step 4: Equate to the given value and solve for $a$.**

$$
2^{a+1}(2^n - 1) = 16(2^n - 1)
$$

Since $n$ is a natural number, $2^n - 1 \neq 0$, so we can divide both sides by $2^n - 1$:

$$
2^{a+1} = 16 = 2^4 \implies a + 1 = 4 \implies a = 3
$$

---

## Standard Summation Results

When the general term $T_r$ of a series is a polynomial in $r$, we can break it down using the linearity theorems above and evaluate it using the standard formulas for $\sum r$, $\sum r^2$, $\sum r^3$, and $\sum r^4$.

### 1. Sum of the First n Natural Numbers

**Formula:**

![Two identical triangular staircases of blocks combined to form a rectangle](assets/triangular-number-rectangle.webp)
*Figure: Geometric proof that doubling the sum 1 + 2 + ... + n forms an n by (n + 1) rectangle.*

$$
\sum_{r=1}^{n} r = 1 + 2 + 3 + \dots + n = \frac{n(n+1)}{2}
$$

**Intuition:** If you pair the first term ($1$) with the last term ($n$), the second term ($2$) with the second-to-last ($n-1$), and so on, every pair adds up to $n+1$. Visually, two identical staircases of $1 + 2 + \dots + n$ blocks fit together to form an $n \times (n+1)$ rectangle, so one staircase has area $\frac{n(n+1)}{2}$.

**Step-by-Step Proof:**

1. Let $S = 1 + 2 + 3 + \dots + (n-1) + n$.
2. Write the same sum in reverse order:

$$
S = n + (n-1) + (n-2) + \dots + 2 + 1
$$

3. Add the two equations term-by-term:

$$
2S = \underbrace{(n+1) + (n+1) + \dots + (n+1)}_{n \text{ times}} = n(n+1)
$$

4. Divide by $2$:

$$
S = \frac{n(n+1)}{2}
$$

**Two Immediate Corollaries:**

- **Sum of the first $n$ odd natural numbers:**

$$
\sum_{r=1}^{n} (2r - 1) = 2\sum_{r=1}^{n} r - \sum_{r=1}^{n} 1 = 2 \cdot \frac{n(n+1)}{2} - n = n^2 + n - n = n^2
$$

- **Sum of the first $n$ even natural numbers:**

$$
\sum_{r=1}^{n} 2r = 2\sum_{r=1}^{n} r = 2 \cdot \frac{n(n+1)}{2} = n(n+1)
$$

### Example 2: Sum of a Series with a Linear General Term (Easy)

Find the sum of the series to $n$ terms whose $n^{\text{th}}$ term is $T_n = 3n + 2$.

**Idea / Strategy:** Express the sum $S_n$ as $\sum_{r=1}^{n} T_r$, split it using Theorem (a) and Theorem (b), and apply the formulas for $\sum r$ and $\sum 1$.

**Step 1: Set up the summation.**

Here the $r^{\text{th}}$ term is $T_r = 3r + 2$. Therefore:

$$
S_n = \sum_{r=1}^{n} T_r = \sum_{r=1}^{n} (3r + 2)
$$

**Step 2: Apply linearity theorems.**

Using Theorem (a) and Theorem (b):

$$
S_n = 3\sum_{r=1}^{n} r + \sum_{r=1}^{n} 2
$$

**Step 3: Substitute standard results and simplify.**

Using $\sum_{r=1}^{n} r = \frac{n(n+1)}{2}$ and Theorem (c) ($\sum_{r=1}^{n} 2 = 2n$):

$$
S_n = 3 \cdot \frac{n(n+1)}{2} + 2n = \frac{3n(n+1) + 4n}{2} = \frac{n(3n + 3 + 4)}{2} = \frac{n}{2}(3n + 7)
$$

**Check for $n = 1$:** $T_1 = 3(1) + 2 = 5$, and $S_1 = \frac{1}{2}(3(1) + 7) = 5$.

---

### 2. Sum of Squares of the First n Natural Numbers

**Formula:**

![3D square pyramid of stacked spheres representing 1 + 4 + 9 + 16 = 30](assets/square-pyramidal-sum.webp)
*Figure: Visual representation of the sum of the first four squares as a square pyramidal number.*

$$
\sum_{r=1}^{n} r^2 = 1^2 + 2^2 + 3^2 + \dots + n^2 = \frac{n(n+1)(2n+1)}{6}
$$

**Intuition:** You can picture $1^2 + 2^2 + 3^2 + \dots + n^2$ as the total number of blocks in a square pyramid with layers of size $1 \times 1$, $2 \times 2$, $\dots$, $n \times n$. Algebraically, we find this sum by using a telescoping identity for cubes.

**Step-by-Step Proof:**

1. Start with the algebraic identity for $(r+1)^3 - r^3$:

$$
(r+1)^3 - r^3 = 3r^2 + 3r + 1
$$

2. Sum both sides from $r = 1$ to $r = n$:

$$
\sum_{r=1}^{n} \left[(r+1)^3 - r^3\right] = 3\sum_{r=1}^{n} r^2 + 3\sum_{r=1}^{n} r + \sum_{r=1}^{n} 1
$$

3. On the left-hand side, all intermediate terms cancel (telescope):

$$
(2^3 - 1^3) + (3^3 - 2^3) + \dots + ((n+1)^3 - n^3) = (n+1)^3 - 1^3 = n^3 + 3n^2 + 3n
$$

4. Substitute $\sum_{r=1}^{n} r = \frac{n(n+1)}{2}$ and $\sum_{r=1}^{n} 1 = n$ on the right-hand side:

$$
n^3 + 3n^2 + 3n = 3\sum_{r=1}^{n} r^2 + \frac{3n(n+1)}{2} + n
$$

5. Isolate $3\sum_{r=1}^{n} r^2$:

$$
3\sum_{r=1}^{n} r^2 = n^3 + 3n^2 + 3n - \frac{3n(n+1)}{2} - n
$$

$$
= \frac{2n^3 + 6n^2 + 4n - 3n^2 - 3n}{2} = \frac{2n^3 + 3n^2 + n}{2} = \frac{n(2n^2 + 3n + 1)}{2} = \frac{n(n+1)(2n+1)}{2}
$$

6. Divide both sides by $3$:

$$
\sum_{r=1}^{n} r^2 = \frac{n(n+1)(2n+1)}{6}
$$

### Example 3: Sum of a Quadratic Series via Method of Differences (Medium)

Find the sum of $n$ terms of the series $3 + 7 + 14 + 24 + 37 + \dots$.

**Idea / Strategy:** Look at the differences between consecutive terms: $7 - 3 = 4$, $14 - 7 = 7$, $24 - 14 = 10$, $37 - 24 = 13$. Since these first differences form an A.P., the $n^{\text{th}}$ term $T_n$ is a quadratic polynomial in $n$. Find $T_n$ first, then apply $\sum r^2$, $\sum r$, and $\sum 1$.

**Step 1: Find the $n^{\text{th}}$ term $T_n$.**

Write $S_n$ and shift it by one position to subtract:

$$
S_n = 3 + 7 + 14 + 24 + \dots + T_n
$$

$$
S_n = 0 + 3 + 7 + 14 + \dots + T_{n-1} + T_n
$$

Subtracting the second equation from the first gives:

$$
0 = 3 + [4 + 7 + 10 + 13 + \dots \text{ to } (n-1) \text{ terms}] - T_n
$$

The bracketed expression is an A.P. with first term $a = 4$, common difference $d = 3$, and $n-1$ terms:

$$
T_n = 3 + \frac{n-1}{2}\left[2(4) + (n-2)(3)\right] = 3 + \frac{n-1}{2}(3n + 2)
$$

$$
T_n = \frac{6 + 3n^2 - n - 2}{2} = \frac{1}{2}(3n^2 - n + 4)
$$

**Step 2: Sum $T_r$ from $r = 1$ to $n$.**

$$
S_n = \sum_{r=1}^{n} T_r = \frac{1}{2} \left( 3\sum_{r=1}^{n} r^2 - \sum_{r=1}^{n} r + \sum_{r=1}^{n} 4 \right)
$$

Substitute the standard results:

$$
S_n = \frac{1}{2} \left[ 3 \cdot \frac{n(n+1)(2n+1)}{6} - \frac{n(n+1)}{2} + 4n \right]
$$

$$
= \frac{1}{2} \left[ \frac{n(n+1)(2n+1)}{2} - \frac{n(n+1)}{2} + 4n \right]
$$

Factor out $\frac{n}{2}$ inside the brackets:

$$
= \frac{n}{4} \left[ (n+1)(2n+1) - (n+1) + 8 \right] = \frac{n}{4} \left[ (n+1)(2n) + 8 \right]
$$

$$
= \frac{n}{4} (2n^2 + 2n + 8) = \frac{n}{2}(n^2 + n + 4)
$$

**Check for $n = 2$:** $S_2 = \frac{2}{2}(4 + 2 + 4) = 10$, which matches $3 + 7 = 10$.

---

### 3. Sum of Cubes of the First n Natural Numbers

**Formula:**

![3D geometric proof of Nicomachus's theorem showing cubes arranged into a square prism](assets/nicomachus-sum-of-cubes.webp)
*Figure: Visual proof of Nicomachus's theorem: the sum of the first n cubes equals the square of the sum of the first n natural numbers.*

$$
\sum_{r=1}^{n} r^3 = 1^3 + 2^3 + 3^3 + \dots + n^3 = \frac{n^2(n+1)^2}{4} = \left(\sum_{r=1}^{n} r\right)^2
$$

**Intuition:** Remarkably, the sum of the first $n$ cubes is always equal to the square of the sum of the first $n$ natural numbers (known as Nicomachus's theorem). For example, $1^3 + 2^3 + 3^3 = 36 = (1+2+3)^2$.

**Step-by-Step Proof:**

1. Start with the identity for $(r+1)^4 - r^4$:

$$
(r+1)^4 - r^4 = 4r^3 + 6r^2 + 4r + 1
$$

2. Sum both sides from $r = 1$ to $r = n$. The left-hand side telescopes to $(n+1)^4 - 1^4$:

$$
(n+1)^4 - 1 = 4\sum_{r=1}^{n} r^3 + 6\sum_{r=1}^{n} r^2 + 4\sum_{r=1}^{n} r + \sum_{r=1}^{n} 1
$$

3. Substitute $\sum r^2 = \frac{n(n+1)(2n+1)}{6}$, $\sum r = \frac{n(n+1)}{2}$, and $\sum 1 = n$:

$$
(n+1)^4 - 1 = 4\sum_{r=1}^{n} r^3 + n(n+1)(2n+1) + 2n(n+1) + n
$$

4. Expand $(n+1)^4 - 1 = n^4 + 4n^3 + 6n^2 + 4n$ and simplify the known terms on the right:

$$
n(n+1)(2n+1) + 2n(n+1) + n = n\left[(n+1)(2n+3) + 1\right] = n(2n^2 + 5n + 4) = 2n^3 + 5n^2 + 4n
$$

5. Subtract this from the left-hand side:

$$
4\sum_{r=1}^{n} r^3 = (n^4 + 4n^3 + 6n^2 + 4n) - (2n^3 + 5n^2 + 4n) = n^4 + 2n^3 + n^2 = n^2(n+1)^2
$$

6. Divide by $4$:

$$
\sum_{r=1}^{n} r^3 = \frac{n^2(n+1)^2}{4} = \left[\frac{n(n+1)}{2}\right]^2 = \left(\sum_{r=1}^{n} r\right)^2
$$

**General Note for Polynomial $T_n$:** If the $n^{\text{th}}$ term of a sequence is given by $T_n = an^3 + bn^2 + cn + d$, where $a, b, c, d$ are constants, then:

$$
S_n = \sum T_n = a\sum n^3 + b\sum n^2 + c\sum n + \sum d
$$

### Example 4: Sum of a Cubic Series (Medium)

Find the general term and sum of $n$ terms of the series $1 + 5 + 19 + 49 + 101 + 181 + 295 + \dots$.

**Idea / Strategy:** Compute the first differences ($4, 14, 30, 52, 80, \dots$) and second differences ($10, 16, 22, 28, \dots$). Because the second-order differences form an A.P., the general term $T_n$ is a cubic polynomial $an^3 + bn^2 + cn + d$. Determine $a, b, c, d$ using the first four terms, then apply the standard summation formulas.

**Step 1: Set up equations for $T_n = an^3 + bn^2 + cn + d$.**

Substitute $n = 1, 2, 3, 4$:

$$
T_1 = a + b + c + d = 1 \quad \text{--- (i)}
$$

$$
T_2 = 8a + 4b + 2c + d = 5 \quad \text{--- (ii)}
$$

$$
T_3 = 27a + 9b + 3c + d = 19 \quad \text{--- (iii)}
$$

$$
T_4 = 64a + 16b + 4c + d = 49 \quad \text{--- (iv)}
$$

**Step 2: Solve for $a, b, c, d$.**

Subtracting consecutive equations:
- (ii) $-$ (i): $7a + 3b + c = 4$
- (iii) $-$ (ii): $19a + 5b + c = 14$
- (iv) $-$ (iii): $37a + 7b + c = 30$

Subtracting again:
- $12a + 2b = 10 \implies 6a + b = 5$
- $18a + 2b = 16 \implies 9a + b = 8$

Subtracting these gives $3a = 3 \implies a = 1$. Then $b = 5 - 6(1) = -1$, $c = 4 - 7(1) - 3(-1) = 0$, and $d = 1 - 1 - (-1) - 0 = 1$.

Thus, the general term is:

$$
T_n = n^3 - n^2 + 1
$$

**Step 3: Compute $S_n = \sum_{r=1}^{n} (r^3 - r^2 + 1)$.**

$$
S_n = \sum_{r=1}^{n} r^3 - \sum_{r=1}^{n} r^2 + \sum_{r=1}^{n} 1
$$

$$
= \frac{n^2(n+1)^2}{4} - \frac{n(n+1)(2n+1)}{6} + n
$$

Combine the first two fractions over a common denominator of $12$:

$$
= \frac{n(n+1)}{12}\left[3n(n+1) - 2(2n+1)\right] + n = \frac{n(n+1)(3n^2 - n - 2)}{12} + n
$$

Factor $3n^2 - n - 2 = (n - 1)(3n + 2)$:

$$
S_n = \frac{n(n+1)(n-1)(3n+2)}{12} + n = \frac{n(n^2 - 1)(3n+2)}{12} + n
$$

### Example 5: Ratio of Sum of Cubes to Sum of Odd Numbers (JEE Level)

Find the sum up to $16$ terms of the series:

$$
\frac{1^3}{1} + \frac{1^3 + 2^3}{1 + 3} + \frac{1^3 + 2^3 + 3^3}{1 + 3 + 5} + \dots
$$

**Idea / Strategy:** Do not try to add the fractions directly. Write the $n^{\text{th}}$ term $t_n$ cleanly by simplifying the numerator using $\sum r^3$ and the denominator using the sum of the first $n$ odd natural numbers.

**Step 1: Simplify the $n^{\text{th}}$ term $t_n$.**

For the $n^{\text{th}}$ term:
- Numerator $= 1^3 + 2^3 + 3^3 + \dots + n^3 = \frac{n^2(n+1)^2}{4}$
- Denominator $= 1 + 3 + 5 + \dots + (2n - 1) = \frac{n}{2}\left[2 + 2(n-1)\right] = n^2$

Divide the numerator by the denominator (note $n \ge 1$, so $n^2 \neq 0$):

$$
t_n = \frac{\frac{n^2(n+1)^2}{4}}{n^2} = \frac{(n+1)^2}{4} = \frac{n^2 + 2n + 1}{4} = \frac{n^2}{4} + \frac{n}{2} + \frac{1}{4}
$$

**Step 2: Sum $t_r$ from $r = 1$ to $n$.**

$$
S_n = \sum_{r=1}^{n} t_r = \frac{1}{4}\sum_{r=1}^{n} r^2 + \frac{1}{2}\sum_{r=1}^{n} r + \frac{1}{4}\sum_{r=1}^{n} 1
$$

$$
= \frac{1}{4} \cdot \frac{n(n+1)(2n+1)}{6} + \frac{1}{2} \cdot \frac{n(n+1)}{2} + \frac{1}{4} \cdot n
$$

**Step 3: Substitute $n = 16$.**

$$
S_{16} = \frac{16 \times 17 \times 33}{24} + \frac{16 \times 17}{4} + \frac{16}{4}
$$

Evaluate each term carefully:
- First term: $\frac{16 \times 17 \times 33}{24} = \frac{2 \times 17 \times 33}{3} = 2 \times 17 \times 11 = 374$
- Second term: $\frac{16 \times 17}{4} = 4 \times 17 = 68$
- Third term: $\frac{16}{4} = 4$

$$
S_{16} = 374 + 68 + 4 = 446
$$

---

### 4. Sum of Fourth Powers of the First n Natural Numbers

**Formula:**

$$
\sum_{r=1}^{n} r^4 = 1^4 + 2^4 + 3^4 + \dots + n^4 = \frac{n(n+1)(2n+1)(3n^2 + 3n - 1)}{30}
$$

**Intuition:** Notice that $\frac{n(n+1)(2n+1)}{6}$ (the formula for $\sum r^2$) appears right inside this formula, multiplied by $\frac{3n^2+3n-1}{5}$. Just like $\sum r^2$ and $\sum r^3$, it comes from telescoping the next higher power, $(r+1)^5 - r^5$.

**Step-by-Step Proof:**

1. Expand $(r+1)^5 - r^5$:

$$
(r+1)^5 - r^5 = 5r^4 + 10r^3 + 10r^2 + 5r + 1
$$

2. Sum both sides from $r = 1$ to $r = n$:

$$
(n+1)^5 - 1 = 5\sum_{r=1}^{n} r^4 + 10\sum_{r=1}^{n} r^3 + 10\sum_{r=1}^{n} r^2 + 5\sum_{r=1}^{n} r + \sum_{r=1}^{n} 1
$$

3. Substitute the known formulas for $\sum r^3$, $\sum r^2$, $\sum r$, and $\sum 1$:

$$
(n+1)^5 - 1 = 5\sum_{r=1}^{n} r^4 + \frac{5}{2}n^2(n+1)^2 + \frac{5}{3}n(n+1)(2n+1) + \frac{5}{2}n(n+1) + n
$$

4. Isolate $5\sum_{r=1}^{n} r^4$ and factor out $\frac{n(n+1)(2n+1)}{6}$:

$$
5\sum_{r=1}^{n} r^4 = \frac{n(n+1)(2n+1)(3n^2 + 3n - 1)}{6}
$$

5. Divide both sides by $5$:

$$
\sum_{r=1}^{n} r^4 = \frac{n(n+1)(2n+1)(3n^2 + 3n - 1)}{30}
$$

### Example 6: Sum of Products of Three Consecutive Odd Numbers (JEE Level)

Find the sum of $n$ terms of the series:

$$
1 \times 3 \times 5 + 3 \times 5 \times 7 + 5 \times 7 \times 9 + \dots
$$

**Idea / Strategy:** Write the $r^{\text{th}}$ term $T_r = (2r-1)(2r+1)(2r+3)$. You can either expand $T_r$ into a cubic polynomial and apply the standard summation formulas ($\sum r^3, \sum r^2, \sum r, \sum 1$), or rewrite $T_r$ as a telescoping difference. Let us solve it directly using the standard summation formulas!

**Step 1: Expand the $r^{\text{th}}$ term $T_r$.**

$$
T_r = (2r - 1)(2r + 1)(2r + 3) = (4r^2 - 1)(2r + 3) = 8r^3 + 12r^2 - 2r - 3
$$

**Step 2: Sum from $r = 1$ to $n$ using linearity.**

$$
S_n = 8\sum_{r=1}^{n} r^3 + 12\sum_{r=1}^{n} r^2 - 2\sum_{r=1}^{n} r - \sum_{r=1}^{n} 3
$$

**Step 3: Substitute the standard formulas.**

$$
S_n = 8 \cdot \frac{n^2(n+1)^2}{4} + 12 \cdot \frac{n(n+1)(2n+1)}{6} - 2 \cdot \frac{n(n+1)}{2} - 3n
$$

$$
= 2n^2(n+1)^2 + 2n(n+1)(2n+1) - n(n+1) - 3n
$$

**Step 4: Factor out $n$ and simplify.**

$$
S_n = n \left[ 2n(n^2 + 2n + 1) + 2(2n^2 + 3n + 1) - (n + 1) - 3 \right]
$$

$$
= n \left[ 2n^3 + 4n^2 + 2n + 4n^2 + 6n + 2 - n - 4 \right]
$$

$$
= n(2n^3 + 8n^2 + 7n - 2)
$$

**Check for $n = 1$ and $n = 2$:**
- $n = 1$: $S_1 = 1(2 + 8 + 7 - 2) = 15 = 1 \times 3 \times 5$.
- $n = 2$: $S_2 = 2(16 + 32 + 14 - 2) = 120 = 15 + 105$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Sum / Difference Rule | $\sum_{r=1}^{n} (a_r \pm b_r) = \sum_{r=1}^{n} a_r \pm \sum_{r=1}^{n} b_r$ | Finite $n \in \mathbb{N}$ |
| Constant Multiple Rule | $\sum_{r=1}^{n} k a_r = k \sum_{r=1}^{n} a_r$ | $k$ independent of $r$ |
| Sum of a Constant | $\sum_{r=1}^{n} k = nk$ | $k$ constant, $n \in \mathbb{N}$ |
| First $n$ Natural Numbers | $\sum_{r=1}^{n} r = \frac{n(n+1)}{2}$ | $n \in \mathbb{N}$ |
| First $n$ Odd Numbers | $\sum_{r=1}^{n} (2r-1) = n^2$ | $n \in \mathbb{N}$ |
| First $n$ Even Numbers | $\sum_{r=1}^{n} 2r = n(n+1)$ | $n \in \mathbb{N}$ |
| Squares of Natural Numbers | $\sum_{r=1}^{n} r^2 = \frac{n(n+1)(2n+1)}{6}$ | $n \in \mathbb{N}$ |
| Cubes of Natural Numbers | $\sum_{r=1}^{n} r^3 = \frac{n^2(n+1)^2}{4} = \left(\sum_{r=1}^{n} r\right)^2$ | $n \in \mathbb{N}$ |
| Fourth Powers of Natural Numbers | $\sum_{r=1}^{n} r^4 = \frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}$ | $n \in \mathbb{N}$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) | Why It Happens |
|---|---|---|
| Writing $\sum_{r=1}^{n} 5 = 5$ | $\sum_{r=1}^{n} 5 = 5n$ | Treating a constant inside $\Sigma$ as a single term instead of adding it $n$ times. |
| Pulling an $r$-dependent term out: $\sum_{r=1}^{n} r a_r = r \sum_{r=1}^{n} a_r$ | Only constants independent of $r$ can be factored out: $\sum_{r=1}^{n} k a_r = k \sum_{r=1}^{n} a_r$ | Forgetting that $r$ changes at every step of the sum. |
| Confusing $\sum r^3$ with $(\sum r^2)^2$ or forgetting the square | $\sum_{r=1}^{n} r^3 = \left(\sum_{r=1}^{n} r\right)^2 = \frac{n^2(n+1)^2}{4}$ | Mixing up the exponents in the denominators ($2$ vs $4$) and numerators. |
| Using $n$ terms when the sum starts at $r = 0$, e.g., $\sum_{r=0}^{n} k = nk$ | $\sum_{r=0}^{n} k = (n+1)k$ | The number of terms from $r = a$ to $r = b$ is $b - a + 1$, not $b - a$. |

---

## Quick Check (Try It Yourself)

**1.** Evaluate $\sum_{r=1}^{10} (2r + 3)$.

<details>
<summary>Show Answer & Explanation</summary>

Answer: $140$

Using linearity theorems:

$$
\sum_{r=1}^{10} (2r + 3) = 2\sum_{r=1}^{10} r + \sum_{r=1}^{10} 3 = 2 \cdot \frac{10 \times 11}{2} + 3 \times 10 = 110 + 30 = 140
$$

</details>

**2.** If $\sum_{r=1}^{n} r^3 = 3025$, find the value of $\sum_{r=1}^{n} r$.

<details>
<summary>Show Answer & Explanation</summary>

Answer: $55$

Since $\sum_{r=1}^{n} r^3 = \left(\sum_{r=1}^{n} r\right)^2$ and $\sum_{r=1}^{n} r > 0$:

$$
\sum_{r=1}^{n} r = \sqrt{3025} = 55
$$

</details>

**3.** Find the sum of the first $n$ terms of the series whose $r^{\text{th}}$ term is $T_r = 3r^2 + 2r + 1$.

<details>
<summary>Show Answer & Explanation</summary>

Answer: $\frac{n(2n^2 + 5n + 5)}{2}$

Apply linearity and standard summation results:

$$
S_n = 3\sum_{r=1}^{n} r^2 + 2\sum_{r=1}^{n} r + \sum_{r=1}^{n} 1 = 3 \cdot \frac{n(n+1)(2n+1)}{6} + 2 \cdot \frac{n(n+1)}{2} + n
$$

$$
= \frac{n}{2}\left[(n+1)(2n+1) + 2(n+1) + 2\right] = \frac{n}{2}(2n^2 + 5n + 5)
$$

</details>

