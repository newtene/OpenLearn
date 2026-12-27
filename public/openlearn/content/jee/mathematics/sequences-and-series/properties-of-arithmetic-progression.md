# Properties of Arithmetic Progression

## Introduction

In an Arithmetic Progression (A.P.), every step forward adds the exact same constant $d$, called the common difference. Because this step size never changes, an A.P. behaves like a uniformly spaced staircase: every step has the same height, whether you climb up ($d > 0$), walk on flat ground ($d = 0$), or walk down ($d < 0$).

Why do the **properties** of an A.P. matter so much for JEE? In competitive exams, you rarely just plug numbers into $T_n = a + (n-1)d$ or $S_n = \frac{n}{2}[2a + (n-1)d]$. Instead, problems give you conditions on sums, squares, reciprocals, or pairs of terms. Knowing the structural symmetries of an A.P. how terms pair up from the ends, how choosing symmetric terms cancels $d$ immediately, and how transforming every term preserves the progression turns messy multi-variable algebra into two-line solutions.

**Prerequisites:** You should already know the definition of an A.P., its $n$-th term $T_n = a + (n-1)d$, and the sum of its first $n$ terms $S_n = \frac{n}{2}(a + \ell) = \frac{n}{2}[2a + (n-1)d]$, where $a$ is the first term and $\ell = T_n$ is the last term.

---

## Property 1: Adding, Subtracting, Multiplying, or Dividing by a Nonzero Constant

**Intuition:** Imagine everyone in a queue is standing $2$ meters apart. If everyone steps $5$ meters forward, the spacing between adjacent people is still $2$ meters. If everyone doubles their distance from the origin, the spacing between adjacent people simply doubles to $4$ meters it is still constant!

**Statement:** If each term of an A.P. is increased, decreased, multiplied, or divided by the same nonzero constant $k$, the resulting sequence is also an A.P.

**Proof:**
Let $a_1, a_2, a_3, \dots, a_n$ be an A.P. with common difference $d$, so $a_{r+1} - a_r = d$ for all $r \ge 1$.

1. **Addition or Subtraction of $k$:** Let $b_r = a_r \pm k$. Then:

$$
b_{r+1} - b_r = (a_{r+1} \pm k) - (a_r \pm k) = a_{r+1} - a_r = d
$$

The difference is still the constant $d$, so the new sequence is an A.P. with the same common difference $d$.

2. **Multiplication by $k$ ($k \neq 0$):** Let $c_r = k a_r$. Then:

$$
c_{r+1} - c_r = k a_{r+1} - k a_r = k(a_{r+1} - a_r) = kd
$$

The difference is the constant $kd$, so the new sequence is an A.P. with common difference $kd$.

3. **Division by $k$ ($k \neq 0$):** Let $p_r = \frac{a_r}{k}$. Then:

$$
p_{r+1} - p_r = \frac{a_{r+1}}{k} - \frac{a_r}{k} = \frac{d}{k}
$$

The difference is the constant $\frac{d}{k}$, so the new sequence is an A.P. with common difference $\frac{d}{k}$. (Division by $0$ is undefined, which is why $k \neq 0$ is essential.)

### Example 1: Transforming an A.P. by Scaling and Shifting (Easy)

Suppose $a_1, a_2, a_3, \dots, a_{10}$ is an A.P. with first term $a_1 = 3$ and common difference $d = 4$. A new sequence is defined by $b_r = 5a_r - 2$ for $r = 1, 2, \dots, 10$. Find the first term, common difference, and $10$-th term of the sequence $\{b_r\}$.

**Idea / Strategy:** Apply Property 1 directly: multiplying by $5$ scales the common difference by $5$, and subtracting $2$ shifts every term without changing the common difference.

**Step 1: Verify $\{b_r\}$ is an A.P. and find its common difference.**
For any $r \in \{1, 2, \dots, 9\}$:

$$
b_{r+1} - b_r = (5a_{r+1} - 2) - (5a_r - 2) = 5(a_{r+1} - a_r) = 5d = 5(4) = 20
$$

Since $b_{r+1} - b_r = 20$ is constant, $\{b_r\}$ is an A.P. with common difference $D = 20$.

**Step 2: Find the first term $b_1$ and $10$-th term $b_{10}$.**

$$
b_1 = 5a_1 - 2 = 5(3) - 2 = 13
$$

$$
b_{10} = b_1 + (10 - 1)D = 13 + 9(20) = 13 + 180 = 193
$$

### Example 2: Telescoping Sum of Radical Reciprocals in an A.P. (JEE Level)

If $a_1, a_2, a_3, \dots, a_n$ are in A.P. where $a_i > 0$ for all $i$, show that:

$$
\frac{1}{\sqrt{a_1} + \sqrt{a_2}} + \frac{1}{\sqrt{a_2} + \sqrt{a_3}} + \dots + \frac{1}{\sqrt{a_{n-1}} + \sqrt{a_n}} = \frac{n - 1}{\sqrt{a_1} + \sqrt{a_n}}
$$

**Idea / Strategy:** Rationalize each denominator so that $a_{k+1} - a_k$ appears in every denominator. Because the terms are in A.P., every denominator becomes the constant $d$, allowing us to factor out $\frac{1}{d}$ and telescope the numerator.

**Step 1: Check the domain and the $d = 0$ edge case.**
Since $a_i > 0$ for all $i$, $\sqrt{a_k}$ is real and positive, so $\sqrt{a_k} + \sqrt{a_{k+1}} > 0$ and every denominator is nonzero.
If the common difference $d = 0$, then $a_1 = a_2 = \dots = a_n$. Each of the $(n-1)$ terms on the LHS equals $\frac{1}{2\sqrt{a_1}}$, so:

$$
\text{LHS} = \frac{n - 1}{2\sqrt{a_1}} = \frac{n - 1}{\sqrt{a_1} + \sqrt{a_n}} = \text{RHS}
$$

**Step 2: Rationalize each term for $d \neq 0$.**
Rewrite the LHS by placing the larger index first in each denominator and multiplying numerator and denominator by the conjugate:

$$
\text{LHS} = \frac{1}{\sqrt{a_2} + \sqrt{a_1}} + \frac{1}{\sqrt{a_3} + \sqrt{a_2}} + \dots + \frac{1}{\sqrt{a_n} + \sqrt{a_{n-1}}}
$$

$$
= \frac{\sqrt{a_2} - \sqrt{a_1}}{a_2 - a_1} + \frac{\sqrt{a_3} - \sqrt{a_2}}{a_3 - a_2} + \dots + \frac{\sqrt{a_n} - \sqrt{a_{n-1}}}{a_n - a_{n-1}}
$$

**Step 3: Factor out $\frac{1}{d}$ and telescope.**
Since $a_2 - a_1 = a_3 - a_2 = \dots = a_n - a_{n-1} = d$:

$$
\text{LHS} = \frac{1}{d}\left[(\sqrt{a_2} - \sqrt{a_1}) + (\sqrt{a_3} - \sqrt{a_2}) + \dots + (\sqrt{a_n} - \sqrt{a_{n-1}})\right]
$$

Every intermediate radical cancels in pairs, leaving only:

$$
\text{LHS} = \frac{\sqrt{a_n} - \sqrt{a_1}}{d}
$$

**Step 4: Rationalize the numerator back to match the RHS.**
Multiply numerator and denominator by $\sqrt{a_n} + \sqrt{a_1}$ (which is positive):

$$
\text{LHS} = \frac{(\sqrt{a_n} - \sqrt{a_1})(\sqrt{a_n} + \sqrt{a_1})}{d(\sqrt{a_n} + \sqrt{a_1})} = \frac{a_n - a_1}{d(\sqrt{a_n} + \sqrt{a_1})}
$$

Using $a_n = a_1 + (n - 1)d$, we have $a_n - a_1 = (n - 1)d$:

$$
\text{LHS} = \frac{(n - 1)d}{d(\sqrt{a_1} + \sqrt{a_n})} = \frac{n - 1}{\sqrt{a_1} + \sqrt{a_n}} = \text{RHS}
$$

---

## Property 2: Symmetric Choice of Terms in an A.P.

**Intuition:** When a problem gives you the **sum** of a fixed number of consecutive terms in an A.P. (say 3, 4, 5, or 6 terms), choosing $a, a+d, a+2d, \dots$ forces you to solve two coupled equations in $a$ and $d$. Instead, if you center the terms symmetrically around $a$, the $+d$ and $-d$ parts cancel out immediately when you add them, giving you $a$ in one step!

| Number of Terms | Symmetric Choice | Common Difference | Sum of Terms |
|---|---|---|---|
| $3$ terms | $a - d,\; a,\; a + d$ | $d$ | $3a$ |
| $4$ terms | $a - 3d,\; a - d,\; a + d,\; a + 3d$ | $2d$ | $4a$ |
| $5$ terms | $a - 2d,\; a - d,\; a,\; a + d,\; a + 2d$ | $d$ | $5a$ |
| $6$ terms | $a - 5d,\; a - 3d,\; a - d,\; a + d,\; a + 3d,\; a + 5d$ | $2d$ | $6a$ |

Notice the pattern:
- For an **odd** number of terms, the middle term is $a$ and the common difference is $d$.
- For an **even** number of terms, there is no single middle term, so we use $a - d$ and $a + d$ as the two middle terms, making the common difference $2d$.

### Example 3: Three Numbers in A.P. Given Sum and Product (Easy)

The sum of three numbers in A.P. is $15$ and their product is $80$. Find the three numbers.

**Idea / Strategy:** Use the symmetric choice $a - d, a, a + d$ so the sum immediately gives $a$, reducing the product equation to a single variable $d$.

**Step 1: Use the sum condition.**
Let the three numbers be $a - d, a, a + d$.

$$
(a - d) + a + (a + d) = 15 \implies 3a = 15 \implies a = 5
$$

**Step 2: Use the product condition.**

$$
(5 - d)(5)(5 + d) = 80 \implies 5(25 - d^2) = 80
$$

$$
25 - d^2 = 16 \implies d^2 = 9 \implies d = \pm 3
$$

**Step 3: Write the numbers.**
- If $d = 3$: $2, 5, 8$.
- If $d = -3$: $8, 5, 2$.

In both cases, the three numbers are $2, 5, 8$.

### Example 4: Four Numbers in A.P. Given Sum and Sum of Squares (Medium)

Four numbers are in A.P. If their sum is $20$ and the sum of their squares is $120$, find the middle two terms.

**Idea / Strategy:** Choose the four terms symmetrically as $a - 3d, a - d, a + d, a + 3d$. Adding them cancels $d$ immediately, and squaring them cancels all odd-power $d$ cross-terms!

**Step 1: Set up the symmetric terms and apply the sum condition.**
Let the four numbers be $a - 3d, a - d, a + d, a + 3d$ (common difference $2d$).

$$
(a - 3d) + (a - d) + (a + d) + (a + 3d) = 20 \implies 4a = 20 \implies a = 5
$$

**Step 2: Apply the sum-of-squares condition.**

$$
(a - 3d)^2 + (a - d)^2 + (a + d)^2 + (a + 3d)^2 = 120
$$

Expanding using $(x - y)^2 + (x + y)^2 = 2(x^2 + y^2)$:

$$
2(a^2 + 9d^2) + 2(a^2 + d^2) = 120 \implies 4a^2 + 20d^2 = 120
$$

**Step 3: Substitute $a = 5$ and solve for $d$.**

$$
4(5)^2 + 20d^2 = 120 \implies 100 + 20d^2 = 120 \implies 20d^2 = 20 \implies d^2 = 1 \implies d = \pm 1
$$

**Step 4: Find the four numbers and identify the middle terms.**
- For $d = 1$: $5 - 3, 5 - 1, 5 + 1, 5 + 3$, which is $2, 4, 6, 8$.
- For $d = -1$: $8, 6, 4, 2$.

In either order, the middle two terms are $4$ and $6$.

---

## Property 3: Sign of the Common Difference

**Intuition:** An A.P. does not have to grow! Depending on whether the constant step $d$ is positive, zero, or negative, the sequence can climb, stay completely flat, or descend.

**Statement:** The common difference $d$ of an A.P. can be **positive** ($d > 0$), **zero** ($d = 0$), or **negative** ($d < 0$).

| Type of A.P. | Condition on $d$ | Behavior of Terms | Example |
|---|---|---|---|
| Increasing A.P. | $d > 0$ | $T_1 < T_2 < T_3 < \dots$ | $2, 5, 8, 11, \dots$ ($d = 3$) |
| Constant A.P. | $d = 0$ | $T_1 = T_2 = T_3 = \dots$ | $7, 7, 7, 7, \dots$ ($d = 0$) |
| Decreasing A.P. | $d < 0$ | $T_1 > T_2 > T_3 > \dots$ | $10, 6, 2, -2, \dots$ ($d = -4$) |

### Example 5: Finding the First Negative Term of a Decreasing A.P. (Easy)

For the A.P. $24, 21, 18, 15, \dots$, find the common difference and determine which term is the first negative term.

**Idea / Strategy:** Here $d < 0$, so the terms decrease steadily. Set $T_n < 0$ and solve the inequality for the smallest positive integer $n$.

**Step 1: Identify $a$ and $d$.**

$$
a = 24, \qquad d = 21 - 24 = -3
$$

**Step 2: Solve $T_n < 0$.**

$$
T_n = a + (n - 1)d = 24 + (n - 1)(-3) = 27 - 3n
$$

We require:

$$
27 - 3n < 0 \implies 3n > 27 \implies n > 9
$$

**Step 3: Check the smallest integer $n > 9$.**
At $n = 9$, $T_9 = 27 - 3(9) = 0$. At $n = 10$, $T_{10} = 27 - 3(10) = -3 < 0$.
Thus, the $10$-th term is the first negative term.

---

## Property 4: Finding the $k$-th Term from the End

**Intuition:** Suppose there are $n = 10$ people standing in a line. Who is $1$st from the end? Person $10 = 10 - 1 + 1$. Who is $2$nd from the end? Person $9 = 10 - 2 + 1$. Notice why we add $1$: if you just subtract $k$ from $n$, you step past the $k$-th person from the end!

**Formula:** In a finite A.P. with $n$ total terms, the $k$-th term from the end is the $(n - k + 1)$-th term from the beginning (where $1 \le k \le n$):

$$
T_k\text{ (from end)} = T_{n - k + 1}\text{ (from beginning)} = a + (n - k)d
$$

Alternatively, if the last term $\ell$ is known, counting backwards from $\ell$ makes the common difference $-d$, so:

$$
T_k\text{ (from end)} = \ell + (k - 1)(-d) = \ell - (k - 1)d
$$

**Verification:** Since $\ell = a + (n - 1)d$, we have $\ell - (k - 1)d = a + (n - 1)d - (k - 1)d = a + (n - k)d = T_{n - k + 1}$.

### Example 6: Finding the Number of Terms Using First and Last Four Terms (Medium)

The sum of the first four terms of an A.P. is $56$ and the sum of its last four terms is $112$. If its first term is $11$, find the number of terms in the A.P.

**Idea / Strategy:** Express the last four terms using $(n-3)$-th, $(n-2)$-th, $(n-1)$-th, and $n$-th terms from the beginning (Property 4), then solve for $d$ from the first condition and $n$ from the second.

**Step 1: Use the sum of the first four terms to find $d$.**

$$
T_1 + T_2 + T_3 + T_4 = a + (a + d) + (a + 2d) + (a + 3d) = 56
$$

$$
4a + 6d = 56
$$

Substitute $a = 11$:

$$
44 + 6d = 56 \implies 6d = 12 \implies d = 2
$$

**Step 2: Write the last four terms in terms of $n$.**
Let total number of terms be $n$ ($n \ge 4$). The $1$st, $2$nd, $3$rd, and $4$th terms from the end are $T_n, T_{n-1}, T_{n-2}, T_{n-3}$ from the beginning:

$$
T_{n-3} + T_{n-2} + T_{n-1} + T_n = [a + (n - 4)d] + [a + (n - 3)d] + [a + (n - 2)d] + [a + (n - 1)d] = 112
$$

$$
4a + (4n - 10)d = 112
$$

**Step 3: Substitute $a = 11$ and $d = 2$ to find $n$.**

$$
44 + (4n - 10)(2) = 112 \implies 2(4n - 10) = 68 \implies 4n - 10 = 34 \implies 4n = 44 \implies n = 11
$$

Thus, there are $11$ terms in the A.P.

---

## Property 5: Sum of Terms Equidistant from Beginning and End

**Intuition:** As you move one step inward from the start ($T_1 \to T_2 \to T_3$), the term increases by $+d$. As you move one step inward from the end ($T_n \to T_{n-1} \to T_{n-2}$), the term decreases by $-d$. When you add the two equidistant terms together, the $+d$ and $-d$ cancel out completely!

![Visual proof showing an arithmetic progression paired with a rotated copy of itself so every column sums to the first term plus the last term](assets/arithmetic-progression-sum.webp)
*Figure: Pairing each term with its equidistant counterpart from the end produces constant-height columns equal to a + l.*

**Formula:** In a finite A.P. with $n$ terms, first term $a$, and last term $\ell = T_n$, the sum of two terms equidistant from the beginning and the end is constant and equal to the sum of the first and last terms:

$$
T_k + T_{n - k + 1} = a + \ell \qquad (1 \le k \le n)
$$

**Proof:**

$$
T_k = a + (k - 1)d
$$

$$
T_{n - k + 1} = a + (n - k)d
$$

Adding both equations:

$$
T_k + T_{n - k + 1} = 2a + (n - 1)d = a + [a + (n - 1)d] = a + \ell
$$

Notice how this immediately proves the sum formula $S_n = \frac{n}{2}(a + \ell)$: writing $S_n$ forwards and backwards and adding term-by-term gives $2S_n = n(a + \ell)$.

### Example 7: Shortcut on Equidistant Pairs in an A.P. (Medium)

In a $20$-term A.P., $T_4 + T_8 + T_{13} + T_{17} = 64$. Find the sum of all $20$ terms of the A.P.

**Idea / Strategy:** Check the indices! Notice $4 + 17 = 21 = 20 + 1$ and $8 + 13 = 21 = 20 + 1$. That means $(T_4, T_{17})$ and $(T_8, T_{13})$ are both equidistant pairs from the ends!

**Step 1: Group into equidistant pairs using Property 5.**
Here $n = 20$, so for any $k$, $T_k + T_{21 - k} = a + \ell$:

$$
T_4 + T_{17} = a + \ell \quad \text{and} \quad T_8 + T_{13} = a + \ell
$$

**Step 2: Solve for $a + \ell$.**

$$
(T_4 + T_{17}) + (T_8 + T_{13}) = 2(a + \ell) = 64 \implies a + \ell = 32
$$

**Step 3: Compute $S_{20}$.**

$$
S_{20} = \frac{20}{2}(a + \ell) = 10 \times 32 = 320
$$

### Example 8: Sum of the $n$-th Group of Natural Numbers (JEE Level)

The series of natural numbers is divided into groups: $(1), (2, 3, 4), (5, 6, 7, 8, 9), \dots$ and so on. Show that the sum of the numbers in the $n$-th group is $n^3 + (n - 1)^3$.

**Idea / Strategy:** Find how many terms are in the $n$-th group, identify its last term by counting total terms up to the $n$-th group, and then sum the $n$-th group as an A.P. by counting backwards from the last term (Property 4) with common difference $-1$.

**Step 1: Count the number of terms in the $n$-th group.**
The number of terms in the $1$st, $2$nd, $3$rd, $\dots$ groups are $1, 3, 5, \dots$, which is an A.P. with first term $1$ and common difference $2$.
Therefore, the number of terms in the $n$-th group is:

$$
m = 1 + (n - 1)(2) = 2n - 1
$$

**Step 2: Find the last term of the $n$-th group.**
Because the groups contain consecutive natural numbers starting from $1$, the last term of the $n$-th group equals the total number of terms in the first $n$ groups:

$$
1 + 3 + 5 + \dots + (2n - 1) = \frac{n}{2}[2(1) + (n - 1)(2)] = n^2
$$

So the last term of the $n$-th group is $n^2$. (Check: Group 1 ends at $1^2 = 1$, Group 2 ends at $2^2 = 4$, Group 3 ends at $3^2 = 9$.)

**Step 3: Sum the $n$-th group by counting from the last term.**
The $n$-th group is an A.P. of $(2n - 1)$ consecutive natural numbers. Counting backwards from its last term $n^2$, the first term in reverse order is $n^2$ and the common difference is $-1$:

$$
S_{\text{group } n} = \frac{2n - 1}{2}\left[2n^2 + ((2n - 1) - 1)(-1)\right]
$$

$$
= \frac{2n - 1}{2}\left[2n^2 - (2n - 2)\right] = (2n - 1)(n^2 - n + 1)
$$

**Step 4: Expand and match $n^3 + (n - 1)^3$.**

$$
(2n - 1)(n^2 - n + 1) = 2n^3 - 2n^2 + 2n - n^2 + n - 1 = 2n^3 - 3n^2 + 3n - 1
$$

Since $(n - 1)^3 = n^3 - 3n^2 + 3n - 1$, we can rewrite this as:

$$
S_{\text{group } n} = n^3 + (n^3 - 3n^2 + 3n - 1) = n^3 + (n - 1)^3
$$

---

## Property 6 & Property 7: Equidistant Mean Property and the 3-Term Condition

**Intuition:** On a number line, every term of an A.P. sits exactly halfway between the term just before it and the term just after it and in fact halfway between any two terms at equal distances $k$ to its left and right!

**Property 6 (General Equidistant Mean):** Any term $a_n$ of an A.P. (except the first term) is equal to half the sum of two terms equidistant from it:

$$
a_n = \frac{1}{2}(a_{n - k} + a_{n + k}) \qquad (1 \le k < n)
$$

- For $k = 1$: $a_n = \frac{1}{2}(a_{n-1} + a_{n+1})$
- For $k = 2$: $a_n = \frac{1}{2}(a_{n-2} + a_{n+2})$, and so on.

**Proof:**

$$
\frac{1}{2}(a_{n - k} + a_{n + k}) = \frac{1}{2}\left[(a_n - kd) + (a_n + kd)\right] = \frac{1}{2}(2a_n) = a_n
$$

**Property 7 (3-Term A.P. Condition):** Setting $n = 2, k = 1$ for three consecutive terms $a, b, c$ gives the most frequently used condition in JEE:

$$
a, b, c \text{ are in A.P.} \iff 2b = a + c
$$

Here $b$ is the **Arithmetic Mean (A.M.)** of $a$ and $c$.

### Example 9: Finding Unknowns When Three Terms Are in A.P. (Easy)

If $(x + 1)$, $3x$, and $(4x + 2)$ are the first three terms of an A.P., find its $5$-th term.

**Idea / Strategy:** Use Property 7 ($2b = a + c$) to solve for $x$, then compute $a$, $d$, and $T_5$.

**Step 1: Apply $2b = a + c$.**

$$2(3x) = (x + 1) + (4x + 2)$$

$$6x = 5x + 3 \implies x = 3$$

**Step 2: Find the first term $a$, common difference $d$, and $T_5$.**
Substituting $x = 3$ gives the first three terms:

$$
T_1 = 3 + 1 = 4, \qquad T_2 = 3(3) = 9, \qquad T_3 = 4(3) + 2 = 14
$$

So $a = 4$ and $d = 9 - 4 = 5$. Thus:

$$
T_5 = a + 4d = 4 + 4(5) = 24
$$

### Example 10: Proving an A.P. Identity Using Equidistant Means (Medium)

If $a_1, a_2, a_3, \dots$ are in A.P. and $a_5 + a_{15} = 40$, find $a_{10}$ and $a_8 + a_{12}$.

**Idea / Strategy:** Notice that $10$ is exactly halfway between $5$ and $15$ ($10 - 5 = 5$ and $15 - 10 = 5$), and also halfway between $8$ and $12$ ($10 - 2 = 8$ and $10 + 2 = 12$). Apply Property 6 directly.

**Step 1: Find $a_{10}$ using $k = 5$.**

$$a_{10} = \frac{1}{2}(a_{10 - 5} + a_{10 + 5}) = \frac{1}{2}(a_5 + a_{15}) = \frac{1}{2}(40) = 20$$

**Step 2: Find $a_8 + a_{12}$ using $k = 2$.**

$$a_{10} = \frac{1}{2}(a_8 + a_{12}) \implies a_8 + a_{12} = 2a_{10} = 2(20) = 40$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Linear transformation of A.P. | $b_r = k a_r + c \implies D = kd$ | $k \neq 0$ (for scaling/division); any $c \in \mathbb{R}$ |
| Symmetric choice ($3$ terms) | $a - d,\; a,\; a + d$ | Common difference $= d$, sum $= 3a$ |
| Symmetric choice ($4$ terms) | $a - 3d,\; a - d,\; a + d,\; a + 3d$ | Common difference $= 2d$, sum $= 4a$ |
| Symmetric choice ($5$ terms) | $a - 2d,\; a - d,\; a,\; a + d,\; a + 2d$ | Common difference $= d$, sum $= 5a$ |
| Symmetric choice ($6$ terms) | $a - 5d,\; a - 3d,\; a - d,\; a + d,\; a + 3d,\; a + 5d$ | Common difference $= 2d$, sum $= 6a$ |
| $k$-th term from the end | $T_{n - k + 1} = a + (n - k)d = \ell - (k - 1)d$ | Finite A.P. of $n$ terms; $1 \le k \le n$ |
| Equidistant pair sum | $T_k + T_{n - k + 1} = a + \ell$ | Finite A.P. of $n$ terms; $1 \le k \le n$ |
| Equidistant mean | $a_n = \frac{1}{2}(a_{n - k} + a_{n + k})$ | $1 \le k < n$ |
| $3$-term A.P. condition | $2b = a + c$ | $a, b, c$ are consecutive terms in A.P. |

---

## Common Mistakes and JEE Traps

1. **Wrong common difference in even symmetric choices:**
   - **Wrong:** Taking $4$ terms in A.P. as $a - 3d, a - d, a + d, a + 3d$ and writing the common difference as $d$.
   - **Right:** The difference between $(a - d)$ and $(a - 3d)$ is **$2d$**, not $d$! Always double-check whether a question asks for the common difference ($2d$) or just the terms themselves.

2. **Off-by-one error for the $k$-th term from the end:**
   - **Wrong:** Saying the $k$-th term from the end in an $n$-term A.P. is $T_{n - k}$.
   - **Right:** It is $T_{n - k + 1}$. Quick sanity check: for $k = 1$ (the last term), $T_{n - 1 + 1} = T_n$, whereas $T_{n - 1}$ would be the second-to-last term.

3. **Dividing an A.P. by a variable expression that could be zero:**
   - **Wrong:** Assuming $\frac{a_1}{x}, \frac{a_2}{x}, \dots$ is always an A.P. without checking $x \neq 0$.
   - **Right:** Property 1 only guarantees preservation when multiplying or dividing by a **nonzero** constant. Always check $x \neq 0$ (and if multiplying by $0$, the sequence collapses to $0, 0, 0, \dots$, which is a trivial constant A.P. with $d = 0$).

---

## Quick Check (Try It Yourself)

**Question 1:** Three numbers are in A.P. with sum $24$ and sum of squares $200$. Find the three numbers.

<details>
<summary>Show Answer & Explanation</summary>

Let the three numbers be $a - d, a, a + d$.

From the sum: $(a - d) + a + (a + d) = 24 \implies 3a = 24 \implies a = 8$.

From the sum of squares:

$$(8 - d)^2 + 8^2 + (8 + d)^2 = 200$$

$$2(64 + d^2) + 64 = 200 \implies 192 + 2d^2 = 200 \implies 2d^2 = 8 \implies d = \pm 2$$

Hence the three numbers are **$6, 8, 10$** (or $10, 8, 6$).

</details>

**Question 2:** In a $15$-term A.P., the $4$-th term is $12$ and the $12$-th term is $44$. Find the sum of the first and last terms, and hence find $S_{15}$.

<details>
<summary>Show Answer & Explanation</summary>

Notice that $4 + 12 = 16 = 15 + 1$, so $T_4$ and $T_{12}$ are equidistant from the beginning and the end.

By Property 5:

$$a + \ell = T_4 + T_{12} = 12 + 44 = 56$$

Therefore, the sum of all $15$ terms is:

$$S_{15} = \frac{15}{2}(a + \ell) = \frac{15}{2}(56) = 15 \times 28 = 420$$

</details>

**Question 3:** Find the $5$-th term from the end of the finite A.P. $7, 11, 15, \dots, 83$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 7$, $d = 11 - 7 = 4$, and the last term is $\ell = 83$.

Using the reverse-counting formula from Property 4 (with common difference $-d = -4$ from the end):

$$T_5\text{ (from end)} = \ell - (5 - 1)d = 83 - 4(4) = 83 - 16 = 67$$

(Alternatively, $83 = 7 + (n - 1)4 \implies n = 20$, so the $5$-th term from the end is $T_{20 - 5 + 1} = T_{16} = 7 + 15(4) = 67$.)

</details>

