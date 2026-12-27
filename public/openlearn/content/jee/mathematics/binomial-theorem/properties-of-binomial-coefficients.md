# Properties of Binomial Coefficients

## Introduction

When you expand $(1 + x)^n$ for a positive integer $n$, the numbers multiplying each power of $x$ are called **binomial coefficients**, written as ${}^nC_0, {}^nC_1, {}^nC_2, \dots, {}^nC_n$. These numbers do far more than just sit inside polynomial expansions they count selections in combinatorics, form the rows of Pascal's triangle, and satisfy algebraic identities that let you collapse intimidating series in seconds.

![Pascal's triangle showing rows 0 through 5 of binomial coefficients](assets/pascals-triangle.webp)
*Figure: Pascal's triangle (rows 0 to 5), where each entry gives the binomial coefficient for $(x + y)^n$.*

Before diving in, make sure you are comfortable with two prerequisites:
- **Factorial notation:** $n! = n(n-1)(n-2)\cdots 1$ for $n \in \mathbb{N}$, with $0! = 1$.
- **Combination formula and Binomial Theorem:** For $n \in \mathbb{N}$ and integer $r$ with $0 \le r \le n$,
  

$$
{}^nC_r = \frac{n!}{r!(n-r)!}
$$

  and the standard expansion is

$$
(1 + x)^n = {}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + \dots + {}^nC_n x^n = \sum_{r=0}^{n} {}^nC_r x^r
$$

In JEE (Main + Advanced), questions on binomial coefficients frequently combine these combinatorial identities with series summation. Mastering the six core properties and the standard sum identities below will give you a complete toolkit for tackling them.

---

## Combinatorial Properties of Binomial Coefficients

### Property 1: Connecting Combinations and Permutations (${}^nC_r \cdot r! = {}^nP_r$)

**Intuition:** Choosing and arranging $r$ distinct items out of $n$ distinct items (${}^nP_r$) can be done in two steps: first **choose** the $r$ items (${}^nC_r$ ways), and then **arrange** those $r$ chosen items among themselves ($r!$ ways).

**Formula:** For integers $n \ge 1$ and $0 \le r \le n$,

$$
{}^nC_r \cdot r! = {}^nP_r
$$

**Proof:**
From the definition of ${}^nC_r$,

$$
{}^nC_r = \frac{n!}{r!(n-r)!}
$$

Multiply both sides by $r!$:

$$
{}^nC_r \cdot r! = \frac{n!}{r!(n-r)!} \times r! = \frac{n!}{(n-r)!} = {}^nP_r
$$

#### Example 1: Finding $r$ from ${}^nP_r$ and ${}^nC_r$

**Idea / Strategy:** Use ${}^nC_r \cdot r! = {}^nP_r$ to isolate $r!$ directly without solving for $n$ first.

If ${}^nP_r = 720$ and ${}^nC_r = 120$, find the value of $r$.

**Solution:**
1. Apply Property 1:

$$
{}^nC_r \cdot r! = {}^nP_r
$$

2. Substitute the given values (${}^nC_r = 120 \ne 0$):

$$
120 \cdot r! = 720 \implies r! = \frac{720}{120} = 6
$$

3. Since $3! = 3 \times 2 \times 1 = 6$, we get:

$$
r = 3
$$

*(Edge-case check: $r = 3$ is a non-negative integer, and $n \ge 3$ is satisfied since ${}^{10}P_3 = 720$ and ${}^{10}C_3 = 120$.)*

---

### Property 2: Symmetry of Binomial Coefficients (${}^nC_r = {}^nC_{n-r}$)

**Intuition:** Choosing $r$ items to **include** from a group of $n$ items is identical to choosing $n - r$ items to **leave behind**. Therefore, the coefficients equidistant from the beginning and the end of $(x + y)^n$ are always equal.

**Formula:** For integers $n \ge 0$ and $0 \le r \le n$,

$$
{}^nC_r = {}^nC_{n-r}
$$

**Consequence (Equality Rule):**

$$
{}^nC_x = {}^nC_y \implies x = y \quad \text{or} \quad x + y = n
$$

**Proof:**
Start with the right-hand side and substitute $n - r$ in place of $r$ in the definition of ${}^nC_r$:

$$
{}^nC_{n-r} = \frac{n!}{(n-r)!(n - (n-r))!} = \frac{n!}{(n-r)!(n - n + r)!} = \frac{n!}{(n-r)!r!} = {}^nC_r
$$

For the equality rule, if ${}^nC_x = {}^nC_y$, then because ${}^nC_y = {}^nC_{n-y}$, the lower index $x$ must match either $y$ or $n - y$:
- Case 1: $x = y$
- Case 2: $x = n - y \implies x + y = n$

#### Example 2: Solving a Binomial Coefficient Equation

**Idea / Strategy:** Apply the equality rule ${}^nC_x = {}^nC_y \implies x = y$ or $x + y = n$, then check which root is a valid non-negative integer within $[0, n]$.

Find the value of $r$ if ${}^{15}C_{3r} = {}^{15}C_{r+3}$.

**Solution:**
1. Using Property 2's equality rule with $n = 15$, $x = 3r$, and $y = r + 3$:

$$
3r = r + 3 \quad \text{or} \quad 3r + (r + 3) = 15
$$

2. Solve the first case:

$$
2r = 3 \implies r = \frac{3}{2}
$$

   Since the lower index of a binomial coefficient must be a non-negative integer, $r = \frac{3}{2}$ is rejected.

3. Solve the second case:

$$
4r + 3 = 15 \implies 4r = 12 \implies r = 3
$$

4. Check domain: For $r = 3$, $3r = 9$ and $r + 3 = 6$, both satisfying $0 \le 9 \le 15$ and $0 \le 6 \le 15$. Thus, $r = 3$.

---

### Property 3: Ratio of Consecutive Binomial Coefficients ($\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$)

**Intuition:** Comparing two adjacent coefficients tells you how fast the coefficients grow or shrink as you move across a row of Pascal's triangle without ever computing huge factorials.

**Formula:** For integers $n \ge 1$ and $1 \le r \le n$,

$$
\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - (r - 1)}{r} = \frac{n - r + 1}{r}
$$

**Proof:**
Write both ${}^nC_r$ and ${}^nC_{r-1}$ in factorial form:

$$
\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n!}{r!(n-r)!} \times \frac{(r-1)!(n-r+1)!}{n!}
$$

Cancel $n!$, expand $r! = r \cdot (r-1)!$, and expand $(n - r + 1)! = (n - r + 1)(n - r)!$:

$$
\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{(r-1)! \cdot (n - r + 1)(n-r)!}{r(r-1)! \cdot (n-r)!} = \frac{n - r + 1}{r}
$$

#### Example 3: Weighted Sum of Consecutive Coefficient Ratios

**Idea / Strategy:** Replace each ratio $\frac{{}^nC_r}{{}^nC_{r-1}}$ using Property 3 so the factor $r$ in the numerator cancels the $r$ in the denominator, turning the sum into a simple arithmetic progression.

Prove that

$$
\frac{{}^nC_1}{{}^nC_0} + 2\frac{{}^nC_2}{{}^nC_1} + 3\frac{{}^nC_3}{{}^nC_2} + \dots + n\frac{{}^nC_n}{{}^nC_{n-1}} = \frac{n(n+1)}{2}
$$

**Solution:**
1. Write the left-hand side in sigma notation:

$$
\text{LHS} = \sum_{r=1}^{n} r \cdot \frac{{}^nC_r}{{}^nC_{r-1}}
$$

2. Substitute $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$ from Property 3 (valid for $1 \le r \le n$):

$$
\text{LHS} = \sum_{r=1}^{n} r \cdot \frac{n - r + 1}{r} = \sum_{r=1}^{n} (n - r + 1)
$$

3. Expand the sum term by term:

$$
\text{LHS} = n + (n - 1) + (n - 2) + \dots + 2 + 1
$$

4. This is the sum of the first $n$ natural numbers:

$$
\text{LHS} = \frac{n(n+1)}{2}
$$

---

### Property 4: Pascal's Identity (${}^nC_r + {}^nC_{r+1} = {}^{n+1}C_{r+1}$)

**Intuition:** Every number inside Pascal's triangle is the sum of the two numbers immediately above it to the left and right. Combinatorially, to choose $r+1$ objects from $n+1$ objects, fix one special object: either you **include** it (and choose $r$ more from the remaining $n$, giving ${}^nC_r$ ways) or you **exclude** it (and choose all $r+1$ from the remaining $n$, giving ${}^nC_{r+1}$ ways).

![Combinatorial illustration of Pascal's rule showing C(4,1) + C(4,2) = C(5,2)](assets/pascals-rule.webp)
*Figure: Combinatorial proof of Pascal's identity for $n = 4, r = 1$: ${}^4C_1 + {}^4C_2 = {}^5C_2$.*

**Formula:** For integers $n \ge 1$ and $0 \le r \le n - 1$,

$$
{}^nC_r + {}^nC_{r+1} = {}^{n+1}C_{r+1}
$$

**Proof:**
Express both terms on the left-hand side using factorials:

$$
{}^nC_r + {}^nC_{r+1} = \frac{n!}{r!(n-r)!} + \frac{n!}{(r+1)!(n-r-1)!}
$$

Rewrite $(n-r)! = (n-r)(n-r-1)!$ and $(r+1)! = (r+1)r!$ to factor out the common part $\frac{n!}{r!(n-r-1)!}$:

$$
{}^nC_r + {}^nC_{r+1} = \frac{n!}{r!(n-r-1)!} \left[ \frac{1}{n-r} + \frac{1}{r+1} \right]
$$

Combine the fractions inside the bracket:

$$
= \frac{n!}{r!(n-r-1)!} \left[ \frac{(r+1) + (n-r)}{(n-r)(r+1)} \right] = \frac{n! \cdot (n+1)}{(r+1)r! \cdot (n-r)(n-r-1)!}
$$

Simplify the numerator and denominator into factorials:

$$
= \frac{(n+1)!}{(r+1)!(n-r)!} = {}^{n+1}C_{r+1}
$$

#### Example 4: Collapsing a Diagonal Sum (Hockey-Stick Identity)

**Idea / Strategy:** Replace the first term ${}^rC_r$ (which equals $1$) with ${}^{r+1}C_{r+1}$ (which also equals $1$) so that Pascal's identity triggers a chain reaction from left to right.

Evaluate ${}^rC_r + {}^{r+1}C_r + {}^{r+2}C_r + \dots + {}^nC_r$ for $0 \le r \le n$.

**Solution:**
1. Rewrite ${}^rC_r = 1 = {}^{r+1}C_{r+1}$:

$$
S = {}^{r+1}C_{r+1} + {}^{r+1}C_r + {}^{r+2}C_r + \dots + {}^nC_r
$$

2. Apply Pascal's identity (${}^kC_r + {}^kC_{r+1} = {}^{k+1}C_{r+1}$) to the first two terms:

$$
{}^{r+1}C_{r+1} + {}^{r+1}C_r = {}^{r+2}C_{r+1}
$$

3. Now the sum becomes:

$$
S = {}^{r+2}C_{r+1} + {}^{r+2}C_r + \dots + {}^nC_r
$$

4. Apply Pascal's identity again to the new first two terms to get ${}^{r+3}C_{r+1}$, and continue cascading until the final term ${}^nC_r$:

$$
S = {}^nC_{r+1} + {}^nC_r = {}^{n+1}C_{r+1}
$$

5. By Property 2 (${}^{n+1}C_{r+1} = {}^{n+1}C_{(n+1)-(r+1)}$), this can also be written as:

$$
S = {}^{n+1}C_{r+1} = {}^{n+1}C_{n-r}
$$

---

### Property 5: Index-Reduction Formula (${}^nC_r = \frac{n}{r} \cdot {}^{n-1}C_{r-1}$)

**Intuition:** This identity lets you pull $n$ and $r$ outside the binomial coefficient, reducing both indices by $1$. It is the go-to tool whenever a binomial series has $r$ multiplying ${}^nC_r$.

**Formula:** For integers $n \ge 1$ and $1 \le r \le n$,

$$
{}^nC_r = \frac{n}{r} \cdot {}^{n-1}C_{r-1} = \frac{n(n-1)(n-2)\cdots(n-r+1)}{r!}
$$

**Proof:**
Factor $n$ out of $n!$ and $r$ out of $r!$:

$$
{}^nC_r = \frac{n!}{r!(n-r)!} = \frac{n \cdot (n-1)!}{r \cdot (r-1)!((n-1) - (r-1))!} = \frac{n}{r} \cdot {}^{n-1}C_{r-1}
$$

Applying this same reduction repeatedly to ${}^{n-1}C_{r-1}$, ${}^{n-2}C_{r-2}$, and so on down to ${}^{n-r+1}C_0 = 1$ gives:

$$
{}^nC_r = \frac{n}{r} \cdot \frac{n-1}{r-1} \cdot {}^{n-2}C_{r-2} = \dots = \frac{n(n-1)(n-2)\cdots(n-r+1)}{r(r-1)(r-2)\cdots 1} = \frac{n(n-1)\cdots(n-r+1)}{r!}
$$

#### Example 5: Comparing Coefficients in $(1+x)^{2n}$ and $(1+x)^{2n-1}$

**Idea / Strategy:** Express both coefficients in terms of $n$, use symmetry (Property 2) to match the lower index, and apply Property 5 to find their ratio immediately.

Let the coefficients of $x^n$ in $(1 + x)^{2n}$ and $(1 + x)^{2n-1}$ be $P$ and $Q$ respectively. Find the value of $\left(\frac{P + Q}{Q}\right)^5$.

**Solution:**
1. Identify $P$ and $Q$ from the general expansion of $(1 + x)^m$:

$$
P = {}^{2n}C_n, \qquad Q = {}^{2n-1}C_n
$$

2. Apply Property 2 to $Q$:

$$
Q = {}^{2n-1}C_n = {}^{2n-1}C_{(2n-1) - n} = {}^{2n-1}C_{n-1}
$$

3. Apply Property 5 to $P = {}^{2n}C_n$:

$$
P = \frac{2n}{n} \cdot {}^{2n-1}C_{n-1} = 2Q \implies \frac{P}{Q} = 2
$$

4. Substitute $\frac{P}{Q} = 2$ into the required expression:

$$
\left(\frac{P + Q}{Q}\right)^5 = \left(\frac{P}{Q} + 1\right)^5 = (2 + 1)^5 = 3^5 = 243
$$

#### Example 6: Linearly Weighted Binomial Sum

**Idea / Strategy:** Rewrite $r \cdot {}^nC_r = n \cdot {}^{n-1}C_{r-1}$ using Property 5 to eliminate $r$ from the summation, or pair terms from both ends using Property 2 (Gauss's method).

Prove that

$$
{}^nC_1 + 2\cdot{}^nC_2 + 3\cdot{}^nC_3 + \dots + n\cdot{}^nC_n = n \cdot 2^{n-1}
$$

**Solution (Method 1   Using Property 5):**
1. Write the sum in sigma notation:

$$
S = \sum_{r=1}^{n} r \cdot {}^nC_r
$$

2. From Property 5, $r \cdot {}^nC_r = n \cdot {}^{n-1}C_{r-1}$ for $1 \le r \le n$:

$$
S = \sum_{r=1}^{n} n \cdot {}^{n-1}C_{r-1} = n \sum_{r=1}^{n} {}^{n-1}C_{r-1}
$$

3. Let $k = r - 1$. As $r$ goes from $1$ to $n$, $k$ goes from $0$ to $n-1$:

$$
S = n \left( {}^{n-1}C_0 + {}^{n-1}C_1 + \dots + {}^{n-1}C_{n-1} \right) = n \cdot 2^{n-1}
$$

**Solution (Method 2   Gauss Pairing Method):**
1. Write $S$ including the $r = 0$ term ($0 \cdot {}^nC_0 = 0$), and write $S$ again in reverse order using ${}^nC_{n-r} = {}^nC_r$:

$$
S = 0 \cdot {}^nC_0 + 1 \cdot {}^nC_1 + 2 \cdot {}^nC_2 + \dots + n \cdot {}^nC_n
$$

$$
S = n \cdot {}^nC_0 + (n - 1) \cdot {}^nC_1 + (n - 2) \cdot {}^nC_2 + \dots + 0 \cdot {}^nC_n
$$

2. Add the two equations term by term:

$$
2S = n({}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n) = n \cdot 2^n \implies S = n \cdot 2^{n-1}
$$

---

### Property 6: Index-Increase Identity ($\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}$)

**Intuition:** Just as Property 5 absorbs a multiplier $r$ in the numerator, Property 6 absorbs a divisor $r + 1$ in the denominator by bumping both $n$ and $r$ up by $1$. This lets you evaluate series with $\frac{{}^nC_r}{r+1}$ algebraically without needing integration.

**Formula:** For integers $n \ge 0$ and $0 \le r \le n$,

$$
\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}
$$

**Proof:**
Apply Property 5 with upper index $n + 1$ and lower index $r + 1$:

$$
{}^{n+1}C_{r+1} = \frac{n+1}{r+1} \cdot {}^nC_r
$$

Divide both sides by $n + 1$:

$$
\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}
$$

#### Example 7: Alternating Series with Denominators $r + 1$

**Idea / Strategy:** Use Property 6 to convert every $\frac{{}^nC_r}{r+1}$ into $\frac{{}^{n+1}C_{r+1}}{n+1}$, then complete the alternating sum of $(n+1)$-index coefficients.

Prove that

$$
{}^nC_0 - \frac{{}^nC_1}{2} + \frac{{}^nC_2}{3} - \frac{{}^nC_3}{4} + \dots + (-1)^n \frac{{}^nC_n}{n+1} = \frac{1}{n+1}
$$

**Solution:**
1. Write the left-hand side in sigma notation:

$$
\text{LHS} = \sum_{r=0}^{n} (-1)^r \frac{{}^nC_r}{r+1}
$$

2. Apply Property 6 ($\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}$):

$$
\text{LHS} = \frac{1}{n+1} \sum_{r=0}^{n} (-1)^r {}^{n+1}C_{r+1} = \frac{1}{n+1} \left( {}^{n+1}C_1 - {}^{n+1}C_2 + {}^{n+1}C_3 - \dots + (-1)^n {}^{n+1}C_{n+1} \right)
$$

3. Recall that for $(1 + x)^{n+1}$ at $x = -1$:

$$
{}^{n+1}C_0 - {}^{n+1}C_1 + {}^{n+1}C_2 - {}^{n+1}C_3 + \dots + (-1)^{n+1} {}^{n+1}C_{n+1} = 0
$$

   Rearranging gives:

$$
{}^{n+1}C_1 - {}^{n+1}C_2 + {}^{n+1}C_3 - \dots + (-1)^n {}^{n+1}C_{n+1} = {}^{n+1}C_0 = 1
$$

4. Substitute this back:

$$
\text{LHS} = \frac{1}{n+1} (1) = \frac{1}{n+1}
$$

#### Example 8: Combined Linear-Rational Binomial Sum

**Idea / Strategy:** Split the rational expression $\frac{2r+3}{r+1}$ into a constant plus $\frac{1}{r+1}$ so that the first part uses the sum of all coefficients and the second part uses Property 6.

If $\sum_{r=0}^{n} \frac{2r+3}{r+1} {}^nC_r = \frac{(n+k)2^{n+1} - 1}{n+1}$, find the value of $k$.

**Solution:**
1. Rewrite the fraction $\frac{2r+3}{r+1}$:

$$
\frac{2r + 3}{r + 1} = \frac{2(r + 1) + 1}{r + 1} = 2 + \frac{1}{r + 1}
$$

2. Split the summation into two parts:

$$
\sum_{r=0}^{n} \frac{2r+3}{r+1} {}^nC_r = 2 \sum_{r=0}^{n} {}^nC_r + \sum_{r=0}^{n} \frac{{}^nC_r}{r+1}
$$

3. Evaluate the first sum using $\sum_{r=0}^{n} {}^nC_r = 2^n$, and transform the second sum using Property 6:

$$
= 2 \cdot 2^n + \frac{1}{n+1} \sum_{r=0}^{n} {}^{n+1}C_{r+1}
$$

4. Notice that $\sum_{r=0}^{n} {}^{n+1}C_{r+1} = {}^{n+1}C_1 + {}^{n+1}C_2 + \dots + {}^{n+1}C_{n+1}$ is missing only ${}^{n+1}C_0 = 1$ from the full sum $2^{n+1}$:

$$
= 2^{n+1} + \frac{2^{n+1} - 1}{n+1}
$$

5. Combine over the common denominator $n + 1$:

$$
= \frac{(n + 1)2^{n+1} + 2^{n+1} - 1}{n + 1} = \frac{(n + 2)2^{n+1} - 1}{n + 1}
$$

6. Comparing with $\frac{(n + k)2^{n+1} - 1}{n + 1}$, we get $k = 2$.

---

## Standard Sum Identities from $(1 + x)^n$

Starting from the fundamental identity

$$
(1 + x)^n = {}^nC_0 + {}^nC_1 x + {}^nC_2 x^2 + {}^nC_3 x^3 + \dots + {}^nC_n x^n = \sum_{r=0}^{n} {}^nC_r x^r, \quad n \in \mathbb{N}
$$

we can generate three cornerstone sum identities simply by substituting strategic values of $x$.

### Sum of All Binomial Coefficients ($x = 1$)

**Intuition:** Every subset of an $n$-element set has some size $r$ from $0$ to $n$. Adding ${}^nC_0 + {}^nC_1 + \dots + {}^nC_n$ counts all possible subsets of an $n$-element set, which is $2^n$ (since each of the $n$ elements has $2$ choices: in or out).

**Formula:** For $n \in \mathbb{N}$,

$$
{}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n = \sum_{r=0}^{n} {}^nC_r = 2^n
$$

**Proof:**
Put $x = 1$ in $(1 + x)^n = \sum_{r=0}^{n} {}^nC_r x^r$:

$$
(1 + 1)^n = {}^nC_0 + {}^nC_1(1) + {}^nC_2(1)^2 + \dots + {}^nC_n(1)^n
$$

$$
2^n = {}^nC_0 + {}^nC_1 + {}^nC_2 + \dots + {}^nC_n
$$

#### Example 9: Evaluating a Shifted Power Sum

**Idea / Strategy:** Distribute ${}^{10}C_r$ over $(2^r - 1)$ to separate the sum into two standard $(1+x)^{10}$ evaluations: one at $x = 2$ and one at $x = 1$.

If $T_r = {}^{10}C_r(2^r - 1)$, find $\sum_{r=0}^{10} T_r$.

**Solution:**
1. Split the summation:

$$
\sum_{r=0}^{10} T_r = \sum_{r=0}^{10} {}^{10}C_r(2^r - 1) = \sum_{r=0}^{10} {}^{10}C_r 2^r - \sum_{r=0}^{10} {}^{10}C_r
$$

2. Recognize the first sum as $(1 + x)^{10}$ at $x = 2$ and the second sum as $(1 + x)^{10}$ at $x = 1$:

$$
= (1 + 2)^{10} - (1 + 1)^{10} = 3^{10} - 2^{10}
$$

#### Example 10: Half-Range Sum of Binomial Coefficients

**Idea / Strategy:** When a sum stops halfway through an odd-power row (here $n = 23$, which has $24$ terms, and the sum has the first $12$ terms), use symmetry (${}^nC_r = {}^nC_{n-r}$) to show the first half equals the second half.

Evaluate $\sum_{r=0}^{11} {}^{23}C_r$.

**Solution:**
1. Put $x = 1$ in $(1 + x)^{23}$:

$$
2^{23} = \left({}^{23}C_0 + {}^{23}C_1 + \dots + {}^{23}C_{11}\right) + \left({}^{23}C_{12} + {}^{23}C_{13} + \dots + {}^{23}C_{23}\right)
$$

2. By Property 2 (${}^{23}C_r = {}^{23}C_{23-r}$), we have ${}^{23}C_{12} = {}^{23}C_{11}$, ${}^{23}C_{13} = {}^{23}C_{10}$, ..., ${}^{23}C_{23} = {}^{23}C_0$:

$$
2^{23} = \left({}^{23}C_0 + {}^{23}C_1 + \dots + {}^{23}C_{11}\right) + \left({}^{23}C_{11} + {}^{23}C_{10} + \dots + {}^{23}C_0\right)
$$

3. Combine the two identical sums:

$$
2^{23} = 2\left({}^{23}C_0 + {}^{23}C_1 + \dots + {}^{23}C_{11}\right)
$$

4. Divide by $2$:

$$
\sum_{r=0}^{11} {}^{23}C_r = \frac{2^{23}}{2} = 2^{22}
$$

---

### Alternating Sum of Binomial Coefficients ($x = -1$)

**Intuition:** Because the even-position coefficients and odd-position coefficients balance each other out, giving them alternating $+$ and $-$ signs makes the entire sum cancel to zero.

**Formula:** For $n \in \mathbb{N}$ ($n \ge 1$),

$$
{}^nC_0 - {}^nC_1 + {}^nC_2 - {}^nC_3 + \dots + (-1)^n {}^nC_n = \sum_{r=0}^{n} (-1)^r {}^nC_r = 0
$$

*(Edge-case note: For $n = 0$, the single term ${}^0C_0 = 1 \ne 0$, so $n \ge 1$ is required.)*

**Proof:**
Put $x = -1$ in $(1 + x)^n = \sum_{r=0}^{n} {}^nC_r x^r$:

$$
(1 - 1)^n = {}^nC_0 - {}^nC_1 + {}^nC_2 - {}^nC_3 + \dots + (-1)^n {}^nC_n
$$

Since $n \ge 1$, $0^n = 0$, giving:

$$
\sum_{r=0}^{n} (-1)^r {}^nC_r = 0
$$

#### Example 11: Alternating Factorial Sum

**Idea / Strategy:** Whenever you see $k!(n-k)!$ in the denominator, multiply and divide by $n!$ to convert the terms into ${}^nC_k$, then match the sum to $(1 + x)^n$.

If $\sum_{k=1}^{19} \frac{(-2)^k}{k!(19-k)!} = \frac{-\lambda}{19!}$, find $\lambda$.

**Solution:**
1. Multiply and divide the sum by $19!$:

$$
\sum_{k=1}^{19} \frac{(-2)^k}{k!(19-k)!} = \frac{1}{19!} \sum_{k=1}^{19} \frac{19!}{k!(19-k)!} (-2)^k = \frac{1}{19!} \sum_{k=1}^{19} {}^{19}C_k (-2)^k
$$

2. Notice the sum starts at $k = 1$, so add and subtract the $k = 0$ term (${}^{19}C_0 (-2)^0 = 1$):

$$
= \frac{1}{19!} \left[ \left( {}^{19}C_0 - {}^{19}C_1 \cdot 2 + {}^{19}C_2 \cdot 2^2 - \dots - {}^{19}C_{19} \cdot 2^{19} \right) - 1 \right]
$$

3. Recognize the expression in parentheses as $(1 - 2)^{19}$:

$$
= \frac{1}{19!} \left[ (1 - 2)^{19} - 1 \right] = \frac{(-1)^{19} - 1}{19!} = \frac{-1 - 1}{19!} = \frac{-2}{19!}
$$

4. Comparing with $\frac{-\lambda}{19!}$, we obtain $\lambda = 2$.

---

### Sum of Even-Position and Odd-Position Coefficients ($2^{n-1}$)

**Intuition:** Out of the $2^n$ total subsets of an $n$-element set, exactly half have an even number of elements and half have an odd number of elements each group sums to $\frac{2^n}{2} = 2^{n-1}$.

**Formula:** For $n \in \mathbb{N}$ ($n \ge 1$),

$$
{}^nC_0 + {}^nC_2 + {}^nC_4 + \dots = {}^nC_1 + {}^nC_3 + {}^nC_5 + \dots = 2^{n-1}
$$

**Proof:**
Start with the two identities we just proved:

$$
{}^nC_0 + {}^nC_1 + {}^nC_2 + {}^nC_3 + \dots + {}^nC_n = 2^n \qquad \text{(i)}
$$

$$
{}^nC_0 - {}^nC_1 + {}^nC_2 - {}^nC_3 + \dots + (-1)^n {}^nC_n = 0 \qquad \text{(ii)}
$$

- **Adding (i) and (ii):** All odd-index terms cancel, leaving:

$$
2({}^nC_0 + {}^nC_2 + {}^nC_4 + \dots) = 2^n \implies {}^nC_0 + {}^nC_2 + {}^nC_4 + \dots = 2^{n-1}
$$

- **Subtracting (ii) from (i):** All even-index terms cancel, leaving:

$$
2({}^nC_1 + {}^nC_3 + {}^nC_5 + \dots) = 2^n \implies {}^nC_1 + {}^nC_3 + {}^nC_5 + \dots = 2^{n-1}
$$

#### Example 12: Product of Two Binomial Sums

**Idea / Strategy:** Evaluate each factor independently using $(1 + x)^{10}$ at $x = 1$ and $x = -\frac{1}{2}$, then multiply the results.

Find the value of

$$
\left(\sum_{r=0}^{10} {}^{10}C_r\right) \left(\sum_{k=0}^{10} (-1)^k \frac{{}^{10}C_k}{2^k}\right)
$$

**Solution:**
1. Evaluate the first factor using $x = 1$ in $(1 + x)^{10}$:

$$
\sum_{r=0}^{10} {}^{10}C_r = {}^{10}C_0 + {}^{10}C_1 + \dots + {}^{10}C_{10} = 2^{10}
$$

2. Evaluate the second factor using $x = -\frac{1}{2}$ in $(1 + x)^{10}$:

$$
\sum_{k=0}^{10} (-1)^k \frac{{}^{10}C_k}{2^k} = {}^{10}C_0 - \frac{{}^{10}C_1}{2} + \frac{{}^{10}C_2}{2^2} - \dots + \frac{{}^{10}C_{10}}{2^{10}} = \left(1 - \frac{1}{2}\right)^{10} = \left(\frac{1}{2}\right)^{10}
$$

3. Multiply the two factors:

$$
2^{10} \times \left(\frac{1}{2}\right)^{10} = 1
$$

#### Example 13: Weighted Sum ${}^nC_0 + 2\cdot{}^nC_1 + 3\cdot{}^nC_2 + \dots + (n+1){}^nC_n$

**Idea / Strategy:** Split $(r + 1){}^nC_r$ into $r \cdot {}^nC_r + {}^nC_r$, then combine Property 5 with the sum of all binomial coefficients.

Show that

$$
{}^nC_0 + 2\cdot{}^nC_1 + 3\cdot{}^nC_2 + \dots + (n+1){}^nC_n = 2^{n-1}(n + 2)
$$

**Solution:**
1. Write the left-hand side in sigma notation and split $(r + 1)$:

$$
\text{LHS} = \sum_{r=0}^{n} (r + 1) {}^nC_r = \sum_{r=0}^{n} r \cdot {}^nC_r + \sum_{r=0}^{n} {}^nC_r
$$

2. In the first sum, the $r = 0$ term is $0$, so it starts at $r = 1$. Apply Property 5 ($r \cdot {}^nC_r = n \cdot {}^{n-1}C_{r-1}$):

$$
\text{LHS} = n \sum_{r=1}^{n} {}^{n-1}C_{r-1} + \sum_{r=0}^{n} {}^nC_r
$$

3. Evaluate both sums using $\sum_{k=0}^{m} {}^mC_k = 2^m$:

$$
\text{LHS} = n \cdot 2^{n-1} + 2^n
$$

4. Factor out $2^{n-1}$ (since $2^n = 2 \cdot 2^{n-1}$):

$$
\text{LHS} = 2^{n-1}(n + 2)
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Property 1 (Permutation Link)** | ${}^nC_r \cdot r! = {}^nP_r$ | $n \in \mathbb{N},\ 0 \le r \le n$ |
| **Property 2 (Symmetry)** | ${}^nC_r = {}^nC_{n-r}$ | $n \ge 0,\ 0 \le r \le n$ |
| **Property 2 (Equality Rule)** | ${}^nC_x = {}^nC_y \implies x = y \text{ or } x + y = n$ | $0 \le x, y \le n$ |
| **Property 3 (Consecutive Ratio)** | $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$ | $n \ge 1,\ 1 \le r \le n$ |
| **Property 4 (Pascal's Identity)** | ${}^nC_r + {}^nC_{r+1} = {}^{n+1}C_{r+1}$ | $n \ge 1,\ 0 \le r \le n - 1$ |
| **Property 5 (Index Reduction)** | ${}^nC_r = \frac{n}{r} \cdot {}^{n-1}C_{r-1} = \frac{n(n-1)\cdots(n-r+1)}{r!}$ | $n \ge 1,\ 1 \le r \le n$ |
| **Property 6 (Index Increase)** | $\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}$ | $n \ge 0,\ 0 \le r \le n$ |
| **Sum of All Coefficients** | $\sum_{r=0}^{n} {}^nC_r = 2^n$ | $n \ge 0$ |
| **Alternating Sum** | $\sum_{r=0}^{n} (-1)^r {}^nC_r = 0$ | $n \ge 1$ |
| **Even / Odd Position Sums** | ${}^nC_0 + {}^nC_2 + \dots = {}^nC_1 + {}^nC_3 + \dots = 2^{n-1}$ | $n \ge 1$ |

---

## Common Mistakes and JEE Traps

1. **Assuming ${}^nC_x = {}^nC_y$ implies only $x = y$**
   - **Wrong:** Solving ${}^{15}C_{3r} = {}^{15}C_{r+3}$ by writing only $3r = r + 3$ and concluding no integer solution exists.
   - **Right:** Always check **both** $x = y$ and $x + y = n$, and verify that $x, y \in \{0, 1, \dots, n\}$.

2. **Forgetting the missing ${}^{n+1}C_0 = 1$ term after applying Property 6**
   - **Wrong:** Writing $\sum_{r=0}^{n} \frac{{}^nC_r}{r+1} = \frac{1}{n+1}\sum_{r=0}^{n} {}^{n+1}C_{r+1} = \frac{2^{n+1}}{n+1}$.
   - **Right:** The index $r + 1$ runs from $1$ to $n + 1$, so ${}^{n+1}C_0 = 1$ is missing. The sum is $\frac{2^{n+1} - 1}{n+1}$.

3. **Off-by-one errors in the consecutive ratio (Property 3)**
   - **Wrong:** Writing $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r}{r}$.
   - **Right:** The numerator is $n - (r - 1) = n - r + 1$, so $\frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n - r + 1}{r}$. (Quick sanity check: for $r = 1$, $\frac{{}^nC_1}{{}^nC_0} = \frac{n}{1} = n$.)

4. **Applying $\sum_{r=0}^n (-1)^r {}^nC_r = 0$ when $n = 0$**
   - **Wrong:** Assuming the alternating sum is $0$ for all non-negative integers $n \ge 0$.
   - **Right:** For $n = 0$, ${}^0C_0 = 1 \ne 0$. The identity holds for $n \ge 1$.

---

## Quick Check (Try It Yourself)

**Question 1:** If ${}^{20}C_{r+1} = {}^{20}C_{3r-5}$, find all possible integer values of $r$.

<details>
<summary>Show Answer & Explanation</summary>

Using Property 2 (${}^nC_x = {}^nC_y \implies x = y$ or $x + y = n$):
- Case 1: $r + 1 = 3r - 5 \implies 2r = 6 \implies r = 3$. Check: $r + 1 = 4$ and $3r - 5 = 4$, both in $[1]$.
- Case 2: $(r + 1) + (3r - 5) = 20 \implies 4r - 4 = 20 \implies 4r = 24 \implies r = 6$. Check: $r + 1 = 7$ and $3r - 5 = 13$, both in $[1]$.

**Answer:** $r = 3$ or $r = 6$.

</details>

**Question 2:** Evaluate the sum ${}^{12}C_0 + {}^{12}C_2 + {}^{12}C_4 + \dots + {}^{12}C_{12}$.

<details>
<summary>Show Answer & Explanation</summary>

This is the sum of all even-position binomial coefficients for $n = 12$. Using the even-position sum identity:

$$
{}^{12}C_0 + {}^{12}C_2 + \dots + {}^{12}C_{12} = 2^{12 - 1} = 2^{11} = 2048
$$

**Answer:** $2^{11} = 2048$.

</details>

**Question 3:** Find the value of $\sum_{r=0}^{n} \frac{{}^nC_r}{r + 1}$.

<details>
<summary>Show Answer & Explanation</summary>

Using Property 6 ($\frac{{}^nC_r}{r+1} = \frac{{}^{n+1}C_{r+1}}{n+1}$):

$$
\sum_{r=0}^{n} \frac{{}^nC_r}{r + 1} = \frac{1}{n+1} \sum_{r=0}^{n} {}^{n+1}C_{r+1} = \frac{1}{n+1}\left({}^{n+1}C_1 + {}^{n+1}C_2 + \dots + {}^{n+1}C_{n+1}\right)
$$

Since $\sum_{k=0}^{n+1} {}^{n+1}C_k = 2^{n+1}$ and ${}^{n+1}C_0 = 1$:

$$
\sum_{r=0}^{n} \frac{{}^nC_r}{r + 1} = \frac{2^{n+1} - 1}{n + 1}
$$

**Answer:** $\frac{2^{n+1} - 1}{n + 1}$.

</details>

