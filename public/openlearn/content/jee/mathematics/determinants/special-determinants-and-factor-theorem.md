# Special Determinants and Factor Theorem

## Introduction

In JEE Mathematics, expanding a $3 \times 3$ determinant by brute force is often slow and prone to arithmetic slips, especially when the entries are algebraic expressions, powers, or polynomials in $x$. **Special determinants** (such as cyclic, skew-symmetric, and Vandermonde-type determinants) and the **Factor Theorem for determinants** act like algebraic shortcuts: instead of expanding first and factoring later, they let you read off the factored form directly from the structure of the rows and columns.

Think of it like recognizing a perfect square trinomial $a^2 + 2ab + b^2$ instead of multiplying everything out every time. Once you spot the pattern whether entries shift cyclically, flip signs across the diagonal, or form powers $1, a, a^2, \dots$ you can write down the result in seconds.

**Prerequisites:**
- Expansion of a $3 \times 3$ determinant using cofactors or the Sarrus diagram
- Basic row and column operations ($R_i \to R_i + k R_j$, $C_i \to C_i + k C_j$)
- Property that a determinant is $0$ if two rows or columns are identical or proportional
- Cube roots of unity ($1 + \omega + \omega^2 = 0$ and $\omega^3 = 1$) and Vieta's formulas for cubic equations

---

## Cyclic Determinants

A **cyclic determinant** is a $3 \times 3$ determinant whose rows (or columns) are obtained by cyclically shifting the three elements $a, b, c$:

$$
D = \begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix}
$$

Notice that every row and every column has the exact same sum: $a + b + c$. That symmetry immediately guarantees that $(a + b + c)$ is a factor!

### Identity and Step-by-Step Proof

$$
\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = -(a^3 + b^3 + c^3 - 3abc)
$$

$$
= -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ac)
$$

$$
= -\frac{1}{2}(a + b + c)\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right]
$$

$$
= -(a + b + c)(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)
$$

where $\omega$ and $\omega^2$ are the non-real cube roots of unity.

**Proof:**
1. Apply $C_1 \to C_1 + C_2 + C_3$ and factor $(a + b + c)$ out of $C_1$:

$$
D = \begin{vmatrix} a+b+c & b & c \\ a+b+c & c & a \\ a+b+c & a & b \end{vmatrix} = (a + b + c)\begin{vmatrix} 1 & b & c \\ 1 & c & a \\ 1 & a & b \end{vmatrix}
$$

2. Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$ to create zeros in $C_1$:

$$
D = (a + b + c)\begin{vmatrix} 1 & b & c \\ 0 & c - b & a - c \\ 0 & a - b & b - c \end{vmatrix}
$$

3. Expand along $C_1$:

$$
D = (a + b + c)\left[(c - b)(b - c) - (a - c)(a - b)\right]
$$

$$
= (a + b + c)\left[-(b - c)^2 - (a^2 - ab - ac + bc)\right]
$$

$$
= (a + b + c)(-b^2 + 2bc - c^2 - a^2 + ab + ac - bc)
$$

$$
= -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ac)
$$

4. Expanding this product gives $-(a^3 + b^3 + c^3 - 3abc)$. Multiplying and dividing the quadratic factor by $2$ gives the sum-of-squares form:

$$
a^2 + b^2 + c^2 - ab - bc - ac = \frac{1}{2}\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right]
$$

5. For the complex-factor form, expand $(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega)$ using $\omega^3 = 1$ and $\omega + \omega^2 = -1$:

$$
(a + b\omega + c\omega^2)(a + b\omega^2 + c\omega) = a^2 + b^2\omega^3 + c^2\omega^3 + ab(\omega^2 + \omega) + bc(\omega^2 + \omega^4) + ac(\omega + \omega^2)
$$

$$
= a^2 + b^2 + c^2 - ab - bc - ac
$$

Hence all four forms are equivalent.

> **Sign Check:** For real $a, b, c$, the factor $\frac{1}{2}\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] \ge 0$, with equality if and only if $a = b = c$. Therefore, if $a, b, c$ are distinct real numbers and the cyclic determinant is $0$, then $a + b + c$ **must** be $0$.

---

### Example 1 (Easy): Proving a Cyclic Identity in $\alpha$

Prove that:

$$
\begin{vmatrix} 1 & \alpha & \alpha^2 \\ \alpha & \alpha^2 & 1 \\ \alpha^2 & 1 & \alpha \end{vmatrix} = -(1 - \alpha^3)^2
$$

**Idea / Strategy:** Recognize the determinant as a cyclic determinant with $a = 1$, $b = \alpha$, and $c = \alpha^2$, then apply the quadratic-factor form of the cyclic determinant identity.

**Solution:**
1. Substitute $a = 1$, $b = \alpha$, $c = \alpha^2$ into $D = -(a + b + c)(a^2 + b^2 + c^2 - ab - bc - ac)$:

$$
D = -(1 + \alpha + \alpha^2)\left(1 + \alpha^2 + \alpha^4 - \alpha - \alpha^3 - \alpha^2\right)
$$

2. Simplify the second bracket:

$$
1 + \alpha^2 + \alpha^4 - \alpha - \alpha^3 - \alpha^2 = 1 - \alpha - \alpha^3 + \alpha^4
$$

3. Factor $1 - \alpha - \alpha^3 + \alpha^4$ by grouping:

$$
1 - \alpha - \alpha^3(1 - \alpha) = (1 - \alpha)(1 - \alpha^3)
$$

Since $1 - \alpha^3 = (1 - \alpha)(1 + \alpha + \alpha^2)$, this becomes:

$$
(1 - \alpha)^2(1 + \alpha + \alpha^2)
$$

4. Substitute back into $D$:

$$
D = -(1 + \alpha + \alpha^2)(1 - \alpha)^2(1 + \alpha + \alpha^2) = -(1 - \alpha)^2(1 + \alpha + \alpha^2)^2 = -\left[(1 - \alpha)(1 + \alpha + \alpha^2)\right]^2 = -(1 - \alpha^3)^2
$$

**Edge-Case Check:** When $\alpha = 1$, all entries are $1$, so $D = 0$, matching $-(1 - 1^3)^2 = 0$.

---

### Example 2 (Medium): Evaluating a Cyclic Determinant Using Roots of a Cubic

If $\alpha, \beta,$ and $\gamma$ are the roots of the equation $x^3 + px + q = 0$, evaluate the determinant:

$$
D = \begin{vmatrix} \alpha & \beta & \gamma \\ \beta & \gamma & \alpha \\ \gamma & \alpha & \beta \end{vmatrix}
$$

**Idea / Strategy:** Use Vieta's formulas to find $\alpha + \beta + \gamma$ from the cubic equation, then apply $C_1 \to C_1 + C_2 + C_3$ (or the cyclic determinant identity).

**Solution:**
1. The cubic equation $x^3 + 0\cdot x^2 + px + q = 0$ has $x^2$-coefficient equal to $0$. By Vieta's formulas, the sum of the roots is:

$$
\alpha + \beta + \gamma = -\frac{0}{1} = 0
$$

2. Apply $C_1 \to C_1 + C_2 + C_3$ to $D$:

$$
D = \begin{vmatrix} \alpha + \beta + \gamma & \beta & \gamma \\ \alpha + \beta + \gamma & \gamma & \alpha \\ \alpha + \beta + \gamma & \alpha & \beta \end{vmatrix} = (\alpha + \beta + \gamma)\begin{vmatrix} 1 & \beta & \gamma \\ 1 & \gamma & \alpha \\ 1 & \alpha & \beta \end{vmatrix}
$$

3. Since $\alpha + \beta + \gamma = 0$, we obtain:

$$
D = 0 \times \begin{vmatrix} 1 & \beta & \gamma \\ 1 & \gamma & \alpha \\ 1 & \alpha & \beta \end{vmatrix} = 0
$$

**Edge-Case Check:** This holds regardless of whether the roots $\alpha, \beta, \gamma$ are real or complex, distinct or repeated, because $\alpha + \beta + \gamma = 0$ always holds when the $x^2$ term is absent.

---

## Other Important Determinants: Skew-Symmetric and Vandermonde-Type

### 1. $3 \times 3$ Skew-Symmetric Determinant

A determinant is **skew-symmetric** if its diagonal entries are $0$ and opposite entries across the main diagonal are negatives of each other ($a_{ij} = -a_{ji}$):

$$
D = \begin{vmatrix} 0 & b & -c \\ -b & 0 & a \\ c & -a & 0 \end{vmatrix} = 0
$$

**Intuition & Proof:**
- **Direct expansion along $R_1$:**

$$
D = 0 - b(0 - ac) - c(ab - 0) = abc - abc = 0
$$

- **Transpose property (works for any odd order $n$):** Interchanging rows and columns does not change the value of a determinant ($D = D^T$). In a $3 \times 3$ skew-symmetric determinant, transposing negates every row, which multiplies the determinant by $(-1)^3 = -1$:

$$
D = D^T = (-1)^3 D = -D \implies 2D = 0 \implies D = 0
$$

---

### 2. Vandermonde-Type Determinant Identities

Determinants whose rows (or columns) consist of consecutive or selected powers of $a, b, c$ appear constantly in JEE problems. Because swapping any two of $a, b, c$ swaps two columns and flips the sign, $(a - b)(b - c)(c - a)$ is always a factor.

1. **Standard $3 \times 3$ Vandermonde Determinant (and its $bc, ac, ab$ equivalent):**

$$
\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ bc & ac & ab \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (a - b)(b - c)(c - a)
$$

**Proof:**
- For the right determinant, apply $C_1 \to C_1 - C_2$ and $C_2 \to C_2 - C_3$:

$$
\begin{vmatrix} 0 & 0 & 1 \\ a - b & b - c & c \\ a^2 - b^2 & b^2 - c^2 & c^2 \end{vmatrix} = (a - b)(b - c)\begin{vmatrix} 0 & 0 & 1 \\ 1 & 1 & c \\ a + b & b + c & c^2 \end{vmatrix}
$$

Expanding along $R_1$ gives:

$$
(a - b)(b - c)\left[(b + c) - (a + b)\right] = (a - b)(b - c)(c - a)
$$

- For the left determinant, assume $a, b, c \neq 0$, multiply $C_1, C_2, C_3$ by $a, b, c$ respectively and divide outside by $abc$:

$$
\frac{1}{abc}\begin{vmatrix} a & b & c \\ a^2 & b^2 & c^2 \\ abc & abc & abc \end{vmatrix} = \frac{abc}{abc}\begin{vmatrix} a & b & c \\ a^2 & b^2 & c^2 \\ 1 & 1 & 1 \end{vmatrix}
$$

Performing two adjacent row swaps ($R_3 \leftrightarrow R_2$, then $R_2 \leftrightarrow R_1$) preserves the sign ($(-1)^2 = +1$), yielding $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (a - b)(b - c)(c - a)$. (By continuity, the identity also holds when any of $a, b, c$ is $0$.)

2. **Powers $1, a, a^3$:**

$$
\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^3 & b^3 & c^3 \end{vmatrix} = (a - b)(b - c)(c - a)(a + b + c)
$$

**Proof:** Apply $C_1 \to C_1 - C_2$ and $C_2 \to C_2 - C_3$, factor out $(a - b)(b - c)$, and expand along $R_1$:

$$
(a - b)(b - c)\begin{vmatrix} 1 & 1 \\ a^2 + ab + b^2 & b^2 + bc + c^2 \end{vmatrix} = (a - b)(b - c)\left[(c^2 - a^2) + b(c - a)\right]
$$

$$
= (a - b)(b - c)(c - a)(a + b + c)
$$

3. **Powers $1, a^2, a^3$:**

$$
\begin{vmatrix} 1 & 1 & 1 \\ a^2 & b^2 & c^2 \\ a^3 & b^3 & c^3 \end{vmatrix} = (a - b)(b - c)(c - a)(ab + bc + ca)
$$

**Proof:** Apply $C_1 \to C_1 - C_2$ and $C_2 \to C_2 - C_3$, factor out $(a - b)(b - c)$, and expand along $R_1$:

$$
(a - b)(b - c)\begin{vmatrix} a + b & b + c \\ a^2 + ab + b^2 & b^2 + bc + c^2 \end{vmatrix}
$$

Using $R_2 \to R_2 - b R_1$ (Wait: let's expand directly):

$$
(a + b)(b^2 + bc + c^2) - (b + c)(a^2 + ab + b^2)
$$

$$
= (ab^2 + abc + ac^2 + b^3 + b^2c + bc^2) - (a^2b + ab^2 + b^3 + a^2c + abc + b^2c)
$$

$$
= (ac^2 - a^2c) + (bc^2 - a^2b) = ac(c - a) + b(c^2 - a^2) = (c - a)(ac + bc + ab)
$$

Thus the determinant equals $(a - b)(b - c)(c - a)(ab + bc + ca)$.

4. **Powers $1, a, a^4$:**

$$
\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^4 & b^4 & c^4 \end{vmatrix} = (a - b)(b - c)(c - a)(a^2 + b^2 + c^2 + ab + bc + ca)
$$

**Proof:** Apply $C_1 \to C_1 - C_2$ and $C_2 \to C_2 - C_3$, factor out $(a - b)(b - c)$ using $a^4 - b^4 = (a - b)(a^3 + a^2b + ab^2 + b^3)$, and expand along $R_1$:

$$
(a - b)(b - c)\left[(b^3 + b^2c + bc^2 + c^3) - (a^3 + a^2b + ab^2 + b^3)\right]
$$

$$
= (a - b)(b - c)\left[(c^3 - a^3) + b(c^2 - a^2) + b^2(c - a)\right]
$$

$$
= (a - b)(b - c)(c - a)(c^2 + ca + a^2 + bc + ba + b^2)
$$

$$
= (a - b)(b - c)(c - a)(a^2 + b^2 + c^2 + ab + bc + ca)
$$

---

### Example 3 (Easy): Spotting a Skew-Symmetric Determinant in Disguise

Evaluate:

$$
D = \begin{vmatrix} 0 & x - y & x - z \\ y - x & 0 & y - z \\ z - x & z - y & 0 \end{vmatrix}
$$

**Idea / Strategy:** Check whether $a_{ji} = -a_{ij}$ for all $i, j$ and all diagonal elements are $0$. If so, the determinant is $3 \times 3$ skew-symmetric and immediately equals $0$.

**Solution:**
1. Diagonal entries are $0, 0, 0$.
2. Off-diagonal entries satisfy:
   - $a_{21} = y - x = -(x - y) = -a_{12}$
   - $a_{31} = z - x = -(x - z) = -a_{13}$
   - $a_{32} = z - y = -(y - z) = -a_{23}$
3. Therefore, $D$ is a $3 \times 3$ skew-symmetric determinant, so $D = 0$ for all $x, y, z$.

---

### Example 4 (Medium): Proving a Condition Using a Vandermonde-Style Reduction

If $\begin{vmatrix} 1 & 2a & a \\ 1 & 3b & b \\ 1 & 4c & c \end{vmatrix} = 0$, find the relation between $a, b,$ and $c$.

**Idea / Strategy:** Use row/column operations or direct expansion to reduce the determinant and isolate the relation among $a, b, c$.

**Solution:**
1. Apply $C_2 \to C_2 - 2C_3$ to simplify the second column:

$$
\begin{vmatrix} 1 & 0 & a \\ 1 & b & b \\ 1 & 2c & c \end{vmatrix} = 0
$$

2. Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:

$$
\begin{vmatrix} 1 & 0 & a \\ 0 & b & b - a \\ 0 & 2c & c - a \end{vmatrix} = 0
$$

3. Expand along $C_1$:

$$
b(c - a) - 2c(b - a) = 0 \implies bc - ab - 2bc + 2ac = 0 \implies 2ac = ab + bc
$$

**Edge-Case Check:** If $a, b, c \neq 0$, dividing by $abc$ gives $\frac{2}{b} = \frac{1}{c} + \frac{1}{a}$, meaning $a, b, c$ are in Harmonic Progression (H.P.).

---

### Example 5 (JEE Level): Vandermonde Determinant Squared via Multiplication of Determinants

Let $\alpha$ and $\beta$ be the roots of the equation $ax^2 + bx + c = 0$ ($a \neq 0$), and let $S_n = \alpha^n + \beta^n$ for $n \ge 1$. Evaluate the determinant:

$$
D = \begin{vmatrix} 3 & 1 + S_1 & 1 + S_2 \\ 1 + S_1 & 1 + S_2 & 1 + S_3 \\ 1 + S_2 & 1 + S_3 & 1 + S_4 \end{vmatrix}
$$

**Idea / Strategy:** Rewrite $3 = 1 + 1 + 1$ and $1 + S_k = 1 + \alpha^k + \beta^k$, then factor $D$ as the product of a Vandermonde determinant with itself!

**Solution:**
1. Express every entry as a sum of three terms:

$$
D = \begin{vmatrix} 1 + 1 + 1 & 1 + \alpha + \beta & 1 + \alpha^2 + \beta^2 \\ 1 + \alpha + \beta & 1 + \alpha^2 + \beta^2 & 1 + \alpha^3 + \beta^3 \\ 1 + \alpha^2 + \beta^2 & 1 + \alpha^3 + \beta^3 & 1 + \alpha^4 + \beta^4 \end{vmatrix}
$$

2. By row-by-row multiplication of determinants:

$$
D = \begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix} \times \begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ 1 & \alpha & \beta \\ 1 & \alpha^2 & \beta^2 \end{vmatrix}^2
$$

3. Using the Vandermonde identity with $(1, \alpha, \beta)$:

$$
D = \left[(1 - \alpha)(\alpha - \beta)(\beta - 1)\right]^2 = (\alpha - \beta)^2(1 - \alpha)^2(1 - \beta)^2
$$

4. Since $\alpha$ and $\beta$ are roots of $ax^2 + bx + c = 0$, we have $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$. Therefore:

$$
(\alpha - \beta)^2 = (\alpha + \beta)^2 - 4\alpha\beta = \frac{b^2 - 4ac}{a^2}
$$

$$
(1 - \alpha)(1 - \beta) = 1 - (\alpha + \beta) + \alpha\beta = 1 + \frac{b}{a} + \frac{c}{a} = \frac{a + b + c}{a}
$$

5. Substitute both expressions into $D$:

$$
D = \frac{b^2 - 4ac}{a^2} \cdot \left(\frac{a + b + c}{a}\right)^2 = \frac{(b^2 - 4ac)(a + b + c)^2}{a^4}
$$

**Edge-Case Check:** If $\alpha = \beta$ ($b^2 - 4ac = 0$) or if $1$ is a root ($a + b + c = 0$), two columns of the Vandermonde factor become identical, giving $D = 0$, which matches the final formula.

---

## Factor Theorem for Determinants

If the elements of a determinant $D(x)$ are polynomial (rational integral) functions of $x$, then $D(x)$ itself is a polynomial in $x$.

- **Core Theorem:** If two rows (or two columns) of $D(x)$ become identical (or proportional) when $x = a$, then $D(a) = 0$, so $(x - a)$ is a factor of $D(x)$.
- **Multiplicity Rule:** If $r$ rows (or $r$ columns) become identical when $x = a$ is substituted, then $(x - a)^{r - 1}$ is a factor of $D(x)$.

**Intuition for $(x - a)^{r - 1}$:**
Suppose $r$ rows become identical at $x = a$. Subtracting the first of those rows from each of the other $r - 1$ rows leaves $r - 1$ rows where every entry vanishes at $x = a$. Since every entry is a polynomial in $x$, each of those $r - 1$ rows has $(x - a)$ as a common factor. Factoring $(x - a)$ out of each of those $r - 1$ rows pulls out $(x - a)^{r - 1}$!

**Three-Step Workflow for Factor Theorem Problems:**
1. **Find linear factors:** Test simple substitutions ($x = a$, $x = y$, etc.) that make two or more rows/columns identical or proportional.
2. **Check the degree:** Compare the total degree of the determinant (maximum sum of degrees along any product of $n$ elements, one from each row and column) with the total degree of the factors found so far.
3. **Determine the remaining factor (constant $\lambda$ or linear factor):** Substitute convenient values (such as $x = 0$, or $(x, y, z) = (0, 1, 2)$) or compare leading coefficients to find the remaining constant.

---

### Example 6 (Easy): Factoring a $3 \times 3$ Determinant Using the Factor Theorem

Using the factor theorem, prove that:

$$
D(x) = \begin{vmatrix} a & a & x \\ m & m & m \\ b & x & b \end{vmatrix} = m(x - a)(x - b)
$$

**Idea / Strategy:** Substitute $x = a$ and $x = b$ to show two rows become proportional, determine the degree of $D(x)$ in $x$, and evaluate at $x = 0$ to find the constant multiplier $\lambda$.

**Solution:**
1. Put $x = a$:

$$
D(a) = \begin{vmatrix} a & a & a \\ m & m & m \\ b & a & b \end{vmatrix} = 0
$$

because $R_1$ and $R_2$ are proportional ($R_1 = \frac{a}{m}R_2$, or $mR_1 = aR_2$). Thus $(x - a)$ is a factor of $D(x)$.

2. Put $x = b$:

$$
D(b) = \begin{vmatrix} a & a & b \\ m & m & m \\ b & b & b \end{vmatrix} = 0
$$

because $R_2$ and $R_3$ are proportional. Thus $(x - b)$ is a factor of $D(x)$.

3. **Degree check:** $x$ appears in $R_1$ and $R_3$ (at most degree $1$ in each), so $D(x)$ is a polynomial in $x$ of degree at most $2$. Since we already have two linear factors $(x - a)$ and $(x - b)$, we can write:

$$
D(x) = \lambda (x - a)(x - b)
$$

for some constant $\lambda$ independent of $x$.

4. **Find $\lambda$:** Put $x = 0$ on both sides:

$$
\begin{vmatrix} a & a & 0 \\ m & m & m \\ b & 0 & b \end{vmatrix} = \lambda(-a)(-b) = \lambda ab
$$

Expand the left-hand side along $R_1$:

$$
a(mb - 0) - a(mb - mb) + 0 = amb
$$

Equating both sides gives $amb = \lambda ab$. Assuming $a \neq 0$ and $b \neq 0$, we get $\lambda = m$, so:

$$
D(x) = m(x - a)(x - b)
$$

**Edge-Case Check:** If $a = 0$ or $b = 0$, the identity still holds by continuity (and you can verify directly: if $a = 0$, $D = \begin{vmatrix} 0 & 0 & x \\ m & m & m \\ b & x & b \end{vmatrix} = x(mx - mb) = mx(x - b)$). If $m = 0$, $R_2$ is all zeros so $D = 0$, matching $0 \cdot (x - a)(x - b) = 0$.

---

### Example 7 (Medium): Proving the Vandermonde Determinant Using the Factor Property

Using the factor property of determinants, prove that:

$$
D = \begin{vmatrix} 1 & x & x^2 \\ 1 & y & y^2 \\ 1 & z & z^2 \end{vmatrix} = (x - y)(y - z)(z - x)
$$

**Idea / Strategy:** Treat $D$ as a polynomial in $x, y, z$, show $(x - y)$, $(y - z)$, and $(z - x)$ are factors by making two rows identical, check the total degree, and substitute $(x, y, z) = (0, 1, 2)$ to find the leading constant $\lambda$.

**Solution:**
1. Putting $x = y$ makes $R_1$ and $R_2$ identical, so $D = 0$. By the factor theorem, $(x - y)$ is a factor.
2. Similarly, putting $y = z$ makes $R_2$ and $R_3$ identical, and putting $z = x$ makes $R_3$ and $R_1$ identical. Thus $(y - z)$ and $(z - x)$ are also factors.
3. **Degree check:** Every term in the expansion of $D$ is a product of one element from $C_1$ (degree $0$), one from $C_2$ (degree $1$), and one from $C_3$ (degree $2$), so $D$ is a homogeneous polynomial of total degree $0 + 1 + 2 = 3$. Since $(x - y)(y - z)(z - x)$ also has total degree $3$, the remaining factor must be a constant $\lambda$:

$$
\begin{vmatrix} 1 & x & x^2 \\ 1 & y & y^2 \\ 1 & z & z^2 \end{vmatrix} = \lambda (x - y)(y - z)(z - x)
$$

4. **Find $\lambda$:** Put $x = 0$, $y = 1$, $z = 2$:

$$
\text{LHS} = \begin{vmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 1 & 2 & 4 \end{vmatrix} = 1(4 - 2) = 2
$$

$$
\text{RHS} = \lambda (0 - 1)(1 - 2)(2 - 0) = \lambda (-1)(-1)(2) = 2\lambda
$$

Equating LHS and RHS gives $2\lambda = 2 \implies \lambda = 1$. Hence:

$$
\begin{vmatrix} 1 & x & x^2 \\ 1 & y & y^2 \\ 1 & z & z^2 \end{vmatrix} = (x - y)(y - z)(z - x)
$$

---

### Example 8 (JEE Level): Multiplicity When Three Rows Become Identical

Factorize completely using the factor theorem:

$$
D(x) = \begin{vmatrix} x + 1 & 2 & 2 \\ 2 & x + 1 & 2 \\ 2 & 2 & x + 1 \end{vmatrix}
$$

**Idea / Strategy:** Check what happens at $x = 1$ (all $3$ rows become identical, so $(x - 1)^{3 - 1}$ is a factor) and check the row sum ($C_1 \to C_1 + C_2 + C_3$) for the remaining linear factor.

**Solution:**
1. Put $x = 1$:

$$
D(1) = \begin{vmatrix} 2 & 2 & 2 \\ 2 & 2 & 2 \\ 2 & 2 & 2 \end{vmatrix} = 0
$$

All $r = 3$ rows become identical. By the multiplicity rule of the factor theorem, $(x - 1)^{3 - 1} = (x - 1)^2$ is a factor of $D(x)$.

2. Notice that every row has the same sum: $(x + 1) + 2 + 2 = x + 5$. Putting $x = -5$ makes the sum of columns zero, so $C_1 + C_2 + C_3 = 0$, meaning $(x + 5)$ is also a factor.

3. **Degree check:** The leading term from the main diagonal is $(x + 1)^3$, which has degree $3$ and leading coefficient $1$. Since $(x - 1)^2(x + 5)$ also has degree $3$ and leading coefficient $1$, we conclude:

$$
D(x) = (x - 1)^2(x + 5)
$$

**Verification at $x = 0$:** $D(0) = \begin{vmatrix} 1 & 2 & 2 \\ 2 & 1 & 2 \\ 2 & 2 & 1 \end{vmatrix} = 1(1 - 4) - 2(2 - 4) + 2(4 - 2) = -3 + 4 + 4 = 5$, and $(0 - 1)^2(0 + 5) = 5$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Cyclic Determinant | $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = -(a^3 + b^3 + c^3 - 3abc) = -(a+b+c)(a^2+b^2+c^2-ab-bc-ac)$ | Any real or complex $a, b, c$ |
| Cyclic (Sum of Squares) | $-\frac{1}{2}(a+b+c)\left[(a-b)^2 + (b-c)^2 + (c-a)^2\right]$ | Useful for sign analysis ($a, b, c \in \mathbb{R}$) |
| Cyclic (Cube Roots of Unity) | $-(a+b+c)(a+b\omega+c\omega^2)(a+b\omega^2+c\omega)$ | $\omega, \omega^2$ are non-real cube roots of unity |
| $3 \times 3$ Skew-Symmetric | $\begin{vmatrix} 0 & b & -c \\ -b & 0 & a \\ c & -a & 0 \end{vmatrix} = 0$ | Any $a, b, c$ (holds for all odd-order skew-symmetric determinants) |
| Vandermonde ($1, a, a^2$) | $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ bc & ac & ab \end{vmatrix} = \begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^2 & b^2 & c^2 \end{vmatrix} = (a-b)(b-c)(c-a)$ | Any $a, b, c$ |
| Vandermonde ($1, a, a^3$) | $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^3 & b^3 & c^3 \end{vmatrix} = (a-b)(b-c)(c-a)(a+b+c)$ | Any $a, b, c$ |
| Vandermonde ($1, a^2, a^3$) | $\begin{vmatrix} 1 & 1 & 1 \\ a^2 & b^2 & c^2 \\ a^3 & b^3 & c^3 \end{vmatrix} = (a-b)(b-c)(c-a)(ab+bc+ca)$ | Any $a, b, c$ |
| Vandermonde ($1, a, a^4$) | $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^4 & b^4 & c^4 \end{vmatrix} = (a-b)(b-c)(c-a)(a^2+b^2+c^2+ab+bc+ca)$ | Any $a, b, c$ |
| Factor Theorem | $r$ rows (or columns) identical at $x = a \implies (x - a)^{r-1}$ divides $D(x)$ | Entries are polynomials in $x$; $r \ge 2$ |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Sign of the cyclic determinant** | Writing $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix} = +(a^3 + b^3 + c^3 - 3abc)$ | Always include the **minus sign**: $-(a^3 + b^3 + c^3 - 3abc)$. Check with $a=1, b=0, c=0$: the matrix has $1$ on the main diagonal? No, $R_1=(1,0,0), R_2=(0,0,1), R_3=(0,1,0)$, whose determinant is $-1$. |
| **Assuming cyclic det $= 0 \implies a+b+c = 0$ blindly** | Concluding $a + b + c = 0$ without checking whether $a = b = c$ or $a, b, c \in \mathbb{C}$ | For real numbers, cyclic det $= 0$ means **either** $a + b + c = 0$ **or** $a = b = c$. For complex numbers, $a + b\omega + c\omega^2 = 0$ is also possible. |
| **Forgetting the $(r - 1)$ exponent in Factor Theorem** | Seeing $3$ rows become identical at $x = a$ and writing only $(x - a)$ as a factor | When $r$ rows (or columns) become identical at $x = a$, $(x - a)^{r - 1}$ is a factor so $3$ identical rows give $(x - a)^2$. |
| **Substituting a root of $\lambda$ that makes $(x-a)$ zero** | Finding $\lambda$ in $D(x) = \lambda(x-a)(x-b)$ by plugging in $x = a$ | Plugging in $x = a$ gives $0 = 0$, which cannot determine $\lambda$. Always choose a value of $x$ that does **not** zero out any factor (e.g., $x = 0$ when $a, b \neq 0$). |

---

## Quick Check (Try It Yourself)

1. Without expanding by cofactors, evaluate $\begin{vmatrix} 0 & \sin\alpha & -\cos\alpha \\ -\sin\alpha & 0 & \tan\alpha \\ \cos\alpha & -\tan\alpha & 0 \end{vmatrix}$ (where $\cos\alpha \neq 0$).

<details>
<summary>Show Answer & Explanation</summary>

The determinant is $0$.

Every diagonal entry is $0$, and every pair of opposite off-diagonal entries satisfies $a_{ji} = -a_{ij}$. Therefore, it is a $3 \times 3$ skew-symmetric determinant, which is always $0$.

</details>

2. If $a = 2, b = 3, c = 5$, find the value of $\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^3 & b^3 & c^3 \end{vmatrix}$.

<details>
<summary>Show Answer & Explanation</summary>

Using the Vandermonde-type identity:

$$
\begin{vmatrix} 1 & 1 & 1 \\ a & b & c \\ a^3 & b^3 & c^3 \end{vmatrix} = (a - b)(b - c)(c - a)(a + b + c)
$$

Substitute $a = 2, b = 3, c = 5$:

$$
(2 - 3)(3 - 5)(5 - 2)(2 + 3 + 5) = (-1)(-2)(3)(10) = 60
$$

</details>

3. If $D(x) = \begin{vmatrix} x & a & a \\ a & x & a \\ a & a & x \end{vmatrix}$, use the factor theorem to express $D(x)$ in completely factored form.

<details>
<summary>Show Answer & Explanation</summary>

At $x = a$, all $r = 3$ rows become identical: $(a, a, a)$. By the factor theorem, $(x - a)^{3 - 1} = (x - a)^2$ is a factor.

Applying $C_1 \to C_1 + C_2 + C_3$ gives $(x + 2a)$ as a common factor in $C_1$. Since $D(x)$ is a cubic polynomial in $x$ with leading term $x^3$ (leading coefficient $1$):

$$
D(x) = (x - a)^2(x + 2a)
$$

</details>

