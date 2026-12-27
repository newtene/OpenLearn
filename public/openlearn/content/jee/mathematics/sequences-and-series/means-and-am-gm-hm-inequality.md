# Means and the AM GM HM Inequality

## Introduction

Whenever you average two test scores, calculate a compound annual growth rate, or find the average speed of a round trip, you are using a **mean**. In JEE Mathematics, means are far more than just descriptive statistics: they are the bridge between progressions (A.P., G.P., H.P.) and algebraic inequalities.

Three classical means the **Arithmetic Mean (A.M.)**, the **Geometric Mean (G.M.)**, and the **Harmonic Mean (H.M.)** correspond directly to the three classical progressions. Even more importantly, for any collection of positive real numbers, these three means obey a rigid hierarchy:

$$
A \ge G \ge H
$$

This single inequality is one of the fastest problem-solving tools in JEE Main and JEE Advanced for finding minimum and maximum values without calculus, proving algebraic inequalities, and constraining roots of polynomials.

**Prerequisites:** Before starting, you should be comfortable with the definitions and $n$-th term formulas of an Arithmetic Progression (A.P.), Geometric Progression (G.P.), and Harmonic Progression (H.P.), as well as Vieta's formulas for roots of polynomials.

---

## Arithmetic Mean (A.M.) and Insertion of $n$ A.M.s

### Single Arithmetic Mean

If three numbers $a, b, c$ are in A.P., the middle term $b$ is called the **Arithmetic Mean (A.M.)** between $a$ and $c$.

Intuitively, in an A.P., consecutive terms are equally spaced on the number line, so $b$ sits exactly halfway between $a$ and $c$. Since $b - a = c - b$:

$$
2b = a + c \implies A = b = \frac{a + c}{2}
$$

### Insertion of $n$ Arithmetic Means Between $a$ and $b$

Suppose we want to insert $n$ numbers $A_1, A_2, \dots, A_n$ between two given numbers $a$ and $b$ so that the entire sequence

$$
a, A_1, A_2, \dots, A_n, b
$$

forms an A.P. Notice that there are $n + 2$ terms in total, with $a$ as the first term and $b$ as the $(n+2)$-th term. Let $d$ be the common difference of this A.P. Using the $(n+2)$-th term formula:

$$
b = a + (n + 2 - 1)d = a + (n + 1)d \implies d = \frac{b - a}{n + 1}
$$

Therefore, the $r$-th inserted A.M. (which is the $(r+1)$-th term of the A.P.) is:

$$
A_r = a + rd = a + \frac{r(b - a)}{n + 1} \quad \text{for } r = 1, 2, \dots, n
$$

In particular, $A_1 = a + d$, $A_2 = a + 2d$, and $A_n = a + nd = b - d$.

### Sum of $n$ Inserted A.M.s

The sum of the $n$ inserted A.M.s between $a$ and $b$ is equal to $n$ times the single A.M. between $a$ and $b$:

$$
\sum_{r=1}^{n} A_r = nA = n\left(\frac{a + b}{2}\right)
$$

**Proof:** Since $A_1, A_2, \dots, A_n$ themselves form an A.P. with first term $A_1 = a + d$ and last term $A_n = b - d$:

$$
\sum_{r=1}^{n} A_r = \frac{n}{2}(A_1 + A_n) = \frac{n}{2}\big((a + d) + (b - d)\big) = n\left(\frac{a + b}{2}\right) = nA
$$

### Example 1: Inserting A.M.s and Verifying Their Sum (Easy)

Insert $4$ arithmetic means between $3$ and $23$, and verify that their sum equals $4$ times the single A.M. between $3$ and $23$.

**Idea / Strategy:** Find the common difference $d = \frac{b-a}{n+1}$, generate $A_1, A_2, A_3, A_4$ by adding $d$ repeatedly, and check $\sum_{r=1}^4 A_r = 4A$.

**Step 1:** Identify $a = 3$, $b = 23$, and $n = 4$. Compute the common difference:

$$
d = \frac{23 - 3}{4 + 1} = \frac{20}{5} = 4
$$

**Step 2:** Compute the $4$ arithmetic means:

$$
A_1 = 3 + 4 = 7, \quad A_2 = 7 + 4 = 11, \quad A_3 = 11 + 4 = 15, \quad A_4 = 15 + 4 = 19
$$

**Step 3:** Verify the sum property:

$$
\sum_{r=1}^{4} A_r = 7 + 11 + 15 + 19 = 52
$$

The single A.M. between $3$ and $23$ is $A = \frac{3 + 23}{2} = 13$, and $4A = 4 \times 13 = 52$. Both match.

### Example 2: Finding $n$ from a Ratio of Inserted A.M.s (Medium)

If $n$ arithmetic means are inserted between $20$ and $80$ such that the ratio of the first mean to the last mean is $1 : 3$, find the value of $n$.

**Idea / Strategy:** Express $A_1 = a + d$ and $A_n = b - d$ in terms of $d = \frac{b-a}{n+1}$, then solve the ratio equation for $n$.

**Step 1:** Here $a = 20$ and $b = 80$, so:

$$
d = \frac{80 - 20}{n + 1} = \frac{60}{n + 1}
$$

**Step 2:** Write $A_1$ and $A_n$:

$$
A_1 = 20 + \frac{60}{n + 1}, \qquad A_n = 80 - \frac{60}{n + 1}
$$

**Step 3:** Use the given ratio $\frac{A_1}{A_n} = \frac{1}{3}$ (note $A_n > 0$ since $n \ge 1$ and $d \le 30$):

$$
3\left(20 + \frac{60}{n + 1}\right) = 80 - \frac{60}{n + 1}
$$

$$
60 + \frac{180}{n + 1} = 80 - \frac{60}{n + 1}
$$

$$
\frac{240}{n + 1} = 20 \implies n + 1 = 12 \implies n = 11
$$

Thus, $11$ arithmetic means are inserted.

---

## Geometric Mean (G.M.) and Insertion of $n$ G.M.s

### Single Geometric Mean

If three numbers $a, b, c$ are in G.P., the middle term $b$ is called the **Geometric Mean (G.M.)** between $a$ and $c$.

In a G.P., consecutive terms have a constant ratio, so $\frac{b}{a} = \frac{c}{b}$, which gives $b^2 = ac$. For positive numbers $a$ and $c$, the positive G.M. is:

$$
G = \sqrt{ac}
$$

### Insertion of $n$ Geometric Means Between Positive $a$ and $b$

Let $a, b$ be two given **positive** numbers, and let $G_1, G_2, \dots, G_n$ be $n$ geometric means inserted between them so that

$$
a, G_1, G_2, \dots, G_n, b
$$

is a G.P. of $n + 2$ terms. Let $r$ be the common ratio. Since $b$ is the $(n+2)$-th term:

$$
b = a r^{n + 1} \implies r = \left(\frac{b}{a}\right)^{\frac{1}{n + 1}}
$$

Hence, the $r$-th inserted G.M. (for $k = 1, 2, \dots, n$, using index $k$ to avoid confusion with common ratio $r$) is:

$$
G_k = a r^k = a\left(\frac{b}{a}\right)^{\frac{k}{n + 1}}
$$

In particular, $G_1 = a\left(\frac{b}{a}\right)^{\frac{1}{n+1}} = ar$, $G_2 = a\left(\frac{b}{a}\right)^{\frac{2}{n+1}} = ar^2$, and $G_n = a\left(\frac{b}{a}\right)^{\frac{n}{n+1}} = \frac{b}{r}$.

### Product of $n$ Inserted G.M.s

The product of $n$ G.M.s inserted between positive $a$ and $b$ equals the $n$-th power of the single G.M. between $a$ and $b$:

$$
\prod_{r=1}^{n} G_r = G^n = \left(\sqrt{ab}\right)^n = (ab)^{n/2}
$$

**Proof:** Using $G_k = a r^k$ and $r^{n+1} = \frac{b}{a}$:

$$
\prod_{k=1}^{n} G_k = (ar)(ar^2)\cdots(ar^n) = a^n r^{1 + 2 + \dots + n} = a^n r^{\frac{n(n+1)}{2}} = a^n \left(r^{n+1}\right)^{\frac{n}{2}} = a^n \left(\frac{b}{a}\right)^{\frac{n}{2}} = (ab)^{\frac{n}{2}} = G^n
$$

### Example 3: Inserting G.M.s and Verifying Their Product (Easy)

Insert $3$ geometric means between $2$ and $162$, and verify that their product equals $G^3$.

**Idea / Strategy:** Compute the common ratio $r = (b/a)^{1/(n+1)}$ using positive $a, b$, list $G_1, G_2, G_3$, and check $\prod_{k=1}^3 G_k = (\sqrt{ab})^3$.

**Step 1:** Here $a = 2$, $b = 162$, and $n = 3$. Find the positive common ratio:

$$
r = \left(\frac{162}{2}\right)^{\frac{1}{3 + 1}} = 81^{1/4} = 3
$$

**Step 2:** Compute the $3$ geometric means:

$$
G_1 = 2 \times 3 = 6, \quad G_2 = 6 \times 3 = 18, \quad G_3 = 18 \times 3 = 54
$$

**Step 3:** Verify the product property:

$$
G_1 G_2 G_3 = 6 \times 18 \times 54 = 5832
$$

The single G.M. is $G = \sqrt{2 \times 162} = \sqrt{324} = 18$, and $G^3 = 18^3 = 5832$. Both match.

### Example 4: Reconstructing Two Numbers from Their A.M. and G.M. (Medium)

Find two positive numbers whose A.M. is $15$ and G.M. is $9$.

**Idea / Strategy:** Convert A.M. and G.M. into $a + b$ and $ab$, then form the quadratic equation $t^2 - (a+b)t + ab = 0$ whose roots are $a$ and $b$.

**Step 1:** Translate the given means into sum and product:

$$
A = \frac{a + b}{2} = 15 \implies a + b = 30
$$

$$
G = \sqrt{ab} = 9 \implies ab = 81
$$

**Step 2:** Form the quadratic equation with roots $a$ and $b$:

$$
t^2 - 30t + 81 = 0
$$

**Step 3:** Factorize:

$$
(t - 3)(t - 27) = 0 \implies t = 3 \text{ or } t = 27
$$

Both roots are positive, so the two numbers are $3$ and $27$.

---

## Harmonic Mean (H.M.) and Insertion of $n$ H.M.s

### Single Harmonic Mean

If three non-zero numbers $a, b, c$ are in H.P., the middle term $b$ is called the **Harmonic Mean (H.M.)** between $a$ and $c$.

By definition of H.P., their reciprocals $\frac{1}{a}, \frac{1}{b}, \frac{1}{c}$ are in A.P. Therefore:

$$
\frac{2}{b} = \frac{1}{a} + \frac{1}{c} = \frac{a + c}{ac} \implies H = b = \frac{2ac}{a + c}
$$

**Domain check:** No term of an H.P. can be zero, so $a \ne 0$, $c \ne 0$, and $a + c \ne 0$.

### Insertion of $n$ Harmonic Means Between $a$ and $b$

To insert $n$ harmonic means $H_1, H_2, \dots, H_n$ between two non-zero numbers $a$ and $b$, we require

$$
a, H_1, H_2, \dots, H_n, b \quad \text{to be in H.P.}
$$

Taking reciprocals converts this directly into an A.P. problem:

$$
\frac{1}{a}, \frac{1}{H_1}, \frac{1}{H_2}, \dots, \frac{1}{H_n}, \frac{1}{b} \quad \text{are in A.P.}
$$

Let $D$ be the common difference of this reciprocal A.P. Since $\frac{1}{b}$ is the $(n+2)$-th term:

$$
\frac{1}{b} = \frac{1}{a} + (n + 1)D \implies D = \frac{\frac{1}{b} - \frac{1}{a}}{n + 1}
$$

Thus, for any $r = 1, 2, \dots, n$, and specifically for the $n$-th mean $H_n$:

$$
\frac{1}{H_r} = \frac{1}{a} + r\left(\frac{\frac{1}{b} - \frac{1}{a}}{n + 1}\right), \qquad \frac{1}{H_n} = \frac{1}{a} + n\left(\frac{\frac{1}{b} - \frac{1}{a}}{n + 1}\right)
$$

### Example 5: Inserting H.M.s Between Two Fractions (Easy)

Insert $2$ harmonic means between $\frac{1}{2}$ and $\frac{1}{11}$.

**Idea / Strategy:** Take reciprocals to get an A.P. between $2$ and $11$, find the common difference $D$, compute the A.M.s, and invert them back.

**Step 1:** Here $a = \frac{1}{2}$, $b = \frac{1}{11}$, and $n = 2$. Compute the common difference $D$ of the reciprocal A.P.:

$$
D = \frac{\frac{1}{b} - \frac{1}{a}}{n + 1} = \frac{11 - 2}{2 + 1} = \frac{9}{3} = 3
$$

**Step 2:** Find the reciprocals of the two H.M.s:

$$
\frac{1}{H_1} = 2 + 3 = 5, \qquad \frac{1}{H_2} = 2 + 2(3) = 8
$$

**Step 3:** Invert to obtain $H_1$ and $H_2$:

$$
H_1 = \frac{1}{5}, \qquad H_2 = \frac{1}{8}
$$

### Example 6: Symmetric Identity for the Harmonic Mean (Medium)

If $H$ is the harmonic mean between two non-zero numbers $a$ and $b$ (with $a + b \ne 0$), find the value of $\frac{H}{a} + \frac{H}{b}$.

**Idea / Strategy:** Substitute $H = \frac{2ab}{a+b}$ directly into $\frac{H}{a} + \frac{H}{b}$ and simplify.

**Step 1:** Using $H = \frac{2ab}{a + b}$ (valid since $a, b \ne 0$ and $a + b \ne 0$):

$$
\frac{H}{a} + \frac{H}{b} = \frac{2ab}{a(a + b)} + \frac{2ab}{b(a + b)}
$$

**Step 2:** Cancel $a$ in the first term and $b$ in the second term:

$$
\frac{H}{a} + \frac{H}{b} = \frac{2b}{a + b} + \frac{2a}{a + b} = \frac{2(a + b)}{a + b} = 2
$$

This is a useful identity: $\frac{1}{a} + \frac{1}{b} = \frac{2}{H}$.

---

## Relationship Between AM, GM, and HM (Two Positive Numbers)

Let $A, G, H$ be respectively the A.M., G.M., and H.M. between two **positive** numbers $a$ and $b$:

![Geometric proof on a semicircle showing the arithmetic mean as the radius and the geometric mean as the perpendicular altitude](assets/am-gm-semicircle.webp)
*Figure: Geometric visualization of the AM-GM inequality on a semicircle: the radius represents the arithmetic mean (a + b)/2, while the perpendicular chord segment represents the geometric mean sqrt(ab).*

$$
A = \frac{a + b}{2}, \qquad G = \sqrt{ab}, \qquad H = \frac{2ab}{a + b}
$$

Three fundamental properties hold:

1. **$G^2 = AH$ (so $A, G, H$ constitute a G.P.)**

   **Proof:** Multiply $A$ and $H$:

   

$$
AH = \left(\frac{a + b}{2}\right)\left(\frac{2ab}{a + b}\right) = ab = G^2
$$

2. **$A \ge G \ge H$**

   **Proof of $A \ge G$:** Since $a, b > 0$, $\sqrt{a}$ and $\sqrt{b}$ are real. Consider their difference:

   

$$
A - G = \frac{a + b}{2} - \sqrt{ab} = \frac{a + b - 2\sqrt{ab}}{2} = \frac{(\sqrt{a} - \sqrt{b})^2}{2} \ge 0
$$

   Thus $A \ge G$.

   **Proof of $G \ge H$:** Since $G^2 = AH$ and $A, G, H > 0$, we have $\frac{G}{H} = \frac{A}{G}$. Because $A \ge G$, it follows that $\frac{A}{G} \ge 1$, so $\frac{G}{H} \ge 1$, giving $G \ge H$.

3. **Equality condition: $A = G = H \iff a = b$**

   From $A - G = \frac{(\sqrt{a} - \sqrt{b})^2}{2}$, equality $A = G$ holds if and only if $\sqrt{a} = \sqrt{b}$, i.e., $a = b$. When $a = b$, $G^2 = AH$ forces $H = G = A$ as well.

### Example 7: Minimum Value Using Two-Term $AM \ge GM$ (Medium)

Find the minimum value of $4x + \frac{9}{x}$ for $x > 0$, and determine the value of $x$ at which this minimum occurs.

**Idea / Strategy:** Because $x > 0$, both terms $4x$ and $\frac{9}{x}$ are positive, and their product is independent of $x$. Apply $A \ge G$.

**Step 1:** Check the positivity condition: for $x > 0$, $4x > 0$ and $\frac{9}{x} > 0$.

**Step 2:** Apply $A \ge G$ to the two positive numbers $4x$ and $\frac{9}{x}$:

$$
\frac{4x + \frac{9}{x}}{2} \ge \sqrt{4x \cdot \frac{9}{x}} = \sqrt{36} = 6
$$

$$
4x + \frac{9}{x} \ge 12
$$

**Step 3:** Check the equality condition: equality holds if and only if the two numbers are equal:

$$
4x = \frac{9}{x} \implies x^2 = \frac{9}{4} \implies x = \frac{3}{2} \quad (\text{since } x > 0)
$$

Hence, the minimum value is $12$, attained at $x = \frac{3}{2}$.

---

## General AM-GM-HM Inequality for $n$ Positive Numbers

Let $a_1, a_2, \dots, a_n$ be $n$ **positive real numbers**. Their arithmetic mean ($A$), geometric mean ($G$), and harmonic mean ($H$) are defined as:

![Geometric proof without words comparing the quadratic, arithmetic, geometric, and harmonic means of two positive lengths](assets/qm-am-gm-hm-proof.webp)
*Figure: Visual comparison of the Pythagorean means showing the ordering A >= G >= H (with equality only when the two segments are equal).*

$$
A = \frac{a_1 + a_2 + \dots + a_n}{n}, \qquad G = (a_1 a_2 \cdots a_n)^{\frac{1}{n}}, \qquad H = \frac{n}{\frac{1}{a_1} + \frac{1}{a_2} + \dots + \frac{1}{a_n}}
$$

The general inequality states:

$$
A \ge G \ge H
$$

Moreover, equality holds at either place **if and only if** all the numbers are equal:

$$
a_1 = a_2 = \dots = a_n
$$

```mermaid
flowchart TD
    A["Problem asks to prove inequality or find min/max"] --> B{"Are all terms strictly positive?"}
    B -- "No" --> C["Cannot apply AM-GM directly; substitute or check signs first"]
    B -- "Yes" --> D{"Is product of terms constant?"}
    D -- "Yes" --> E["Apply AM >= GM to bound the sum from below"]
    D -- "No" --> F{"Is sum of reciprocals or sum constant?"}
    F -- "Sum constant" --> G["Apply AM >= GM to bound product from above, or AM >= HM for reciprocal sum"]
    F -- "Neither" --> H["Split or repeat terms so product/sum becomes constant"]
```

### Example 8: Cubic Equation with Three Real Roots (JEE Level)

If $2x^3 + ax^2 + bx + 4 = 0$ (where $a$ and $b$ are positive real numbers) has $3$ real roots, prove that

$$
a + b \ge 6\left(2^{1/3} + 4^{1/3}\right)
$$

**Idea / Strategy:** Because all coefficients of the cubic are positive, no root can be positive or zero so all three roots are negative. Negating them gives three positive numbers to which we can apply Vieta's formulas and $AM \ge GM$.

**Step 1:** Let $\alpha, \beta, \gamma$ be the three real roots of $2x^3 + ax^2 + bx + 4 = 0$. Since $a > 0$ and $b > 0$, for any $x \ge 0$ we have $2x^3 + ax^2 + bx + 4 \ge 4 > 0$, so none of the roots can be non-negative. Thus, all three roots $\alpha, \beta, \gamma$ are negative.

**Step 2:** Define positive numbers $\alpha_1 = -\alpha > 0$, $\alpha_2 = -\beta > 0$, and $\alpha_3 = -\gamma > 0$. By Vieta's formulas on $2x^3 + ax^2 + bx + 4 = 0$:

$$
\alpha + \beta + \gamma = -\frac{a}{2} \implies \alpha_1 + \alpha_2 + \alpha_3 = \frac{a}{2}
$$

$$
\alpha\beta + \beta\gamma + \gamma\alpha = \frac{b}{2} \implies \alpha_1\alpha_2 + \alpha_2\alpha_3 + \alpha_3\alpha_1 = \frac{b}{2}
$$

$$
\alpha\beta\gamma = -\frac{4}{2} = -2 \implies \alpha_1\alpha_2\alpha_3 = 2
$$

**Step 3:** Apply $AM \ge GM$ to the three positive numbers $\alpha_1, \alpha_2, \alpha_3$:

$$
\frac{\alpha_1 + \alpha_2 + \alpha_3}{3} \ge (\alpha_1 \alpha_2 \alpha_3)^{1/3}
$$

$$
\frac{a/2}{3} \ge 2^{1/3} \implies a \ge 6 \times 2^{1/3}
$$

**Step 4:** Apply $AM \ge GM$ to the three positive pairwise products $\alpha_1\alpha_2, \alpha_2\alpha_3, \alpha_1\alpha_3$:

$$
\frac{\alpha_1\alpha_2 + \alpha_2\alpha_3 + \alpha_1\alpha_3}{3} \ge \big((\alpha_1\alpha_2)(\alpha_2\alpha_3)(\alpha_1\alpha_3)\big)^{1/3} = (\alpha_1\alpha_2\alpha_3)^{2/3}
$$

$$
\frac{b/2}{3} \ge 2^{2/3} = 4^{1/3} \implies b \ge 6 \times 4^{1/3}
$$

**Step 5:** Add the two inequalities:

$$
a + b \ge 6\left(2^{1/3} + 4^{1/3}\right)
$$

*(Note: Equality is achieved when $\alpha_1 = \alpha_2 = \alpha_3 = 2^{1/3}$, i.e., when the cubic has a triple root at $x = -2^{1/3}$.)*

### Example 9: Product of $(1 + a_i)$ with Unit Product (JEE Level)

If $a_i > 0$ for all $i \in \mathbb{N}$ such that $\prod_{i=1}^{n} a_i = 1$, prove that

$$
(1 + a_1)(1 + a_2)(1 + a_3)\cdots(1 + a_n) \ge 2^n
$$

**Idea / Strategy:** Apply $AM \ge GM$ individually to each pair $(1, a_i)$ to turn each sum $(1 + a_i)$ into a product term, then multiply all $n$ inequalities together.

**Step 1:** Since $1 > 0$ and $a_i > 0$ for every $i = 1, 2, \dots, n$, applying $AM \ge GM$ to $1$ and $a_i$ gives:

$$
\frac{1 + a_i}{2} \ge \sqrt{1 \cdot a_i} \implies 1 + a_i \ge 2\sqrt{a_i}
$$

**Step 2:** Write this for $i = 1, 2, \dots, n$:

$$
1 + a_1 \ge 2\sqrt{a_1}
$$

$$
1 + a_2 \ge 2\sqrt{a_2}
$$

$$
\vdots
$$

$$
1 + a_n \ge 2\sqrt{a_n}
$$

**Step 3:** Since every side of every inequality is strictly positive, we can multiply all $n$ inequalities together:

$$
(1 + a_1)(1 + a_2)\cdots(1 + a_n) \ge 2^n (a_1 a_2 \cdots a_n)^{1/2}
$$

**Step 4:** Substitute the given condition $a_1 a_2 \cdots a_n = 1$:

$$
(1 + a_1)(1 + a_2)\cdots(1 + a_n) \ge 2^n (1)^{1/2} = 2^n
$$

### Example 10: Proving $\frac{a^x}{x} + \frac{b^y}{y} \ge ab$ by Repeating Terms (JEE Level)

If $a, b, x, y$ are positive natural numbers such that $\frac{1}{x} + \frac{1}{y} = 1$, prove that

$$
\frac{a^x}{x} + \frac{b^y}{y} \ge ab
$$

**Idea / Strategy:** Notice that $\frac{1}{x} + \frac{1}{y} = 1$ means $x + y = xy$. To make the exponents $x$ and $y$ cancel in the geometric mean, repeat $a^x$ a total of $y$ times and $b^y$ a total of $x$ times, then apply $AM \ge GM$ to all $x + y$ positive numbers.

**Step 1:** Rewrite the condition $\frac{1}{x} + \frac{1}{y} = 1$:

$$
\frac{x + y}{xy} = 1 \implies x + y = xy
$$

**Step 2:** Consider the $x + y$ positive numbers consisting of $a^x$ repeated $y$ times and $b^y$ repeated $x$ times:

$$
\underbrace{a^x, a^x, \dots, a^x}_{y \text{ times}}, \quad \underbrace{b^y, b^y, \dots, b^y}_{x \text{ times}}
$$

**Step 3:** Compute their Arithmetic Mean ($AM$) and Geometric Mean ($GM$):

$$
AM = \frac{\{a^x + a^x + \dots \text{ ($y$ times)}\} + \{b^y + b^y + \dots \text{ ($x$ times)}\}}{x + y} = \frac{y a^x + x b^y}{x + y}
$$

$$
GM = \big((a^x \cdot a^x \cdots \text{$y$ times})(b^y \cdot b^y \cdots \text{$x$ times})\big)^{\frac{1}{x+y}} = \left(a^{xy} b^{xy}\right)^{\frac{1}{x+y}} = (ab)^{\frac{xy}{x+y}}
$$

**Step 4:** Apply $AM \ge GM$ and use $x + y = xy$:

$$
\frac{y a^x + x b^y}{x + y} \ge (ab)^{\frac{xy}{x+y}} = ab
$$

Replace $x + y$ in the denominator on the left-hand side with $xy$:

$$
\frac{y a^x + x b^y}{xy} \ge ab \implies \frac{a^x}{x} + \frac{b^y}{y} \ge ab
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Single A.M. of $a, c$ | $A = \frac{a + c}{2}$ | $a, c \in \mathbb{R}$ |
| $r$-th inserted A.M. between $a, b$ | $A_r = a + \frac{r(b - a)}{n + 1}$, $d = \frac{b - a}{n + 1}$ | $n \in \mathbb{N}$, $1 \le r \le n$ |
| Sum of $n$ inserted A.M.s | $\sum_{r=1}^n A_r = nA = n\left(\frac{a+b}{2}\right)$ | $a, b \in \mathbb{R}$ |
| Single G.M. of $a, c$ | $G = \sqrt{ac}$ | $a, c > 0$ |
| $r$-th inserted G.M. between $a, b$ | $G_r = a\left(\frac{b}{a}\right)^{\frac{r}{n + 1}}$, $r_{\text{ratio}} = \left(\frac{b}{a}\right)^{\frac{1}{n + 1}}$ | $a, b > 0$, $1 \le r \le n$ |
| Product of $n$ inserted G.M.s | $\prod_{r=1}^n G_r = G^n = (ab)^{n/2}$ | $a, b > 0$ |
| Single H.M. of $a, c$ | $H = \frac{2ac}{a + c}$ | $a, c \ne 0$, $a + c \ne 0$ |
| $n$-th inserted H.M. between $a, b$ | $\frac{1}{H_n} = \frac{1}{a} + n\left(\frac{\frac{1}{b} - \frac{1}{a}}{n + 1}\right)$ | $a, b \ne 0$, no term zero |
| Two-number A-G-H relations | $G^2 = AH$; $A \ge G \ge H$; equality iff $a = b$ | $a, b > 0$ |
| $n$-number A-G-H inequality | $A \ge G \ge H$; equality iff $a_1 = a_2 = \dots = a_n$ | $a_1, \dots, a_n > 0$ |

---

## Common Mistakes and JEE Traps

1. **Using $n$ instead of $n + 1$ in the denominator when inserting means:**
   - **Wrong:** Writing $d = \frac{b - a}{n}$ or $r = (b/a)^{1/n}$ when inserting $n$ means between $a$ and $b$.
   - **Right:** With $a$ and $b$ included, there are $n + 2$ terms, so the gap from $a$ to $b$ has $n + 1$ steps: $d = \frac{b - a}{n + 1}$ and $r = (b/a)^{\frac{1}{n+1}}$.

2. **Applying $AM \ge GM$ without checking positivity:**
   - **Wrong:** Applying $\frac{x + 1/x}{2} \ge 1$ for all real $x \ne 0$ and concluding $x + \frac{1}{x} \ge 2$ everywhere (which fails for $x = -1$, where $x + \frac{1}{x} = -2$).
   - **Right:** Verify every term is strictly positive ($a_i > 0$). If terms are negative (as in Example 8), negate them first or handle signs separately.

3. **Assuming the minimum is achieved when equality cannot hold:**
   - **Wrong:** Finding a lower bound via $AM \ge GM$ and assuming it is the minimum without checking whether all terms can actually be equal simultaneously.
   - **Right:** Always solve $a_1 = a_2 = \dots = a_n$ to confirm that a valid point in the domain achieves equality.

---

## Quick Check (Try It Yourself)

1. If $7$ arithmetic means are inserted between $5$ and $37$, what is the sum of all $7$ arithmetic means?

<details>
<summary>Show Answer & Explanation</summary>

The sum of $n$ inserted A.M.s between $a$ and $b$ is $nA = n\left(\frac{a + b}{2}\right)$. Here $n = 7$, $a = 5$, and $b = 37$:

$$\sum_{r=1}^{7} A_r = 7 \times \frac{5 + 37}{2} = 7 \times 21 = 147$$

</details>

2. If the A.M. and G.M. of two positive numbers are $25$ and $20$ respectively, find their H.M.

<details>
<summary>Show Answer & Explanation</summary>

Using $G^2 = AH$ for two positive numbers:

$$20^2 = 25 \times H \implies H = \frac{400}{25} = 16$$

Notice that $A = 25 \ge G = 20 \ge H = 16$.

</details>

3. For $x > 0$, find the minimum value of $\frac{x^2 + 16}{x}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the expression as $x + \frac{16}{x}$. Since $x > 0$, both terms are positive. Applying $AM \ge GM$:

$$\frac{x + \frac{16}{x}}{2} \ge \sqrt{x \cdot \frac{16}{x}} = 4 \implies x + \frac{16}{x} \ge 8$$

Equality holds when $x = \frac{16}{x} \implies x = 4$ (since $x > 0$). Thus, the minimum value is $8$.

</details>

