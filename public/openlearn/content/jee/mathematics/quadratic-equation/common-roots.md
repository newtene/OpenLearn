## Introduction

Suppose you are solving two different quadratic equations say, from two different physics constraints or two intersecting curves and you want to know whether they share **one solution** or **both solutions**. Instead of solving both equations separately with the quadratic formula (which gets messy fast when coefficients contain unknown parameters like $a$, $p$, or $k$), we can test for common roots directly using the coefficients!

![Graph of a quadratic function y = ax^2 + bx + c showing real roots as x-intercepts, y-intercept, vertex, and axis of symmetry](assets/quadratic-key-values.webp)
*Figure: Geometrically, the real roots of a quadratic equation are the x-intercepts of its parabola; a common root means two parabolas cross the x-axis at the same point.*

Think of a root $\alpha$ as a key that unlocks an equation $f(x) = 0$. If $\alpha$ is a **common root** of two equations $f(x) = 0$ and $g(x) = 0$, it unlocks both doors at the same time. In JEE Main and Advanced, common root problems are a staple because they blend algebra, symmetry of roots, and clever degree-reduction tricks.

**Prerequisites:** Before diving in, you should be comfortable with:
- Standard form of a quadratic equation $ax^2 + bx + c = 0$ ($a \neq 0$)
- Sum and product of roots ($\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$)
- Discriminant $D = b^2 - 4ac$ and the nature of roots (real, equal, or imaginary)

---

## Linear Combination Property of Common Roots

If two polynomial equations $f(x) = 0$ and $g(x) = 0$ share a common root $\alpha$, then $\alpha$ must also be a root of any linear combination:

$$
h(x) \equiv a f(x) + b g(x) = 0
$$

where $a$ and $b$ are constants (or even polynomials in $x$, as long as no division by zero occurs).

**Why does this work?** Since $\alpha$ is a root of both equations, substituting $x = \alpha$ gives $f(\alpha) = 0$ and $g(\alpha) = 0$. Therefore:

$$
h(\alpha) = a f(\alpha) + b g(\alpha) = a(0) + b(0) = 0
$$

**Why is this so useful?** By choosing $a$ and $b$ smartly, you can **eliminate the highest power of $x$**! For two quadratics, eliminating $x^2$ gives a simple linear equation that immediately reveals the common root. For a cubic and a quadratic, multiplying the quadratic by $x$ and subtracting eliminates $x^3$, reducing the problem to two quadratics.

### Example 1: Finding the Parameter for a Common Factor

Determine $a$ such that $x^2 - 11x + a$ and $x^2 - 14x + 2a$ have a common factor.

**Idea / Strategy:** A common linear factor $(x - \alpha)$ means $x = \alpha$ is a common root of both polynomials set to zero. Subtract the two equations to eliminate $\alpha^2$ and solve for $\alpha$ in terms of $a$, then substitute back.

**Step 1:** Let $(x - \alpha)$ be a common factor of $x^2 - 11x + a$ and $x^2 - 14x + 2a$. Then $x = \alpha$ satisfies both equations:

$$
\alpha^2 - 11\alpha + a = 0 \quad \text{...(1)}
$$

$$
\alpha^2 - 14\alpha + 2a = 0 \quad \text{...(2)}
$$

**Step 2:** Subtract equation (2) from equation (1) to eliminate $\alpha^2$:

$$
(\alpha^2 - 11\alpha + a) - (\alpha^2 - 14\alpha + 2a) = 0
$$

$$
3\alpha - a = 0 \implies \alpha = \frac{a}{3}
$$

**Step 3:** Substitute $\alpha = \frac{a}{3}$ back into equation (1):

$$
\left(\frac{a}{3}\right)^2 - 11\left(\frac{a}{3}\right) + a = 0
$$

$$
\frac{a^2}{9} - \frac{11a}{3} + a = 0
$$

Multiply through by $9$:

$$
a^2 - 33a + 9a = 0 \implies a^2 - 24a = 0
$$

$$
a(a - 24) = 0 \implies a = 0 \text{ or } a = 24
$$

**Edge-Case Check:**
- If $a = 0$, the polynomials become $x^2 - 11x = x(x - 11)$ and $x^2 - 14x = x(x - 14)$, which share the common factor $x$.
- If $a = 24$, the polynomials become $x^2 - 11x + 24 = (x - 3)(x - 8)$ and $x^2 - 14x + 48 = (x - 6)(x - 8)$, which share the common factor $(x - 8)$.

Thus, $a = 0$ or $a = 24$.

### Example 2: Common Root Between a Cubic and a Quadratic

Find the condition on $a, b, c,$ and $d$ such that the equations $2ax^3 + bx^2 + cx + d = 0$ and $2ax^2 + 3bx + 4c = 0$ have a common root (assuming $a \neq 0$).

**Idea / Strategy:** We cannot directly apply the quadratic-only formula to a cubic. Instead, multiply the quadratic by $\alpha$ and subtract the cubic to eliminate the $\alpha^3$ term, leaving two quadratics with the common root $\alpha$.

**Step 1:** Let $\alpha$ be a common root of the given equations:

$$
2a\alpha^3 + b\alpha^2 + c\alpha + d = 0 \quad \text{...(1)}
$$

$$
2a\alpha^2 + 3b\alpha + 4c = 0 \quad \text{...(2)}
$$

**Step 2:** Multiply equation (2) by $\alpha$ and subtract equation (1) from it:

$$
(2a\alpha^3 + 3b\alpha^2 + 4c\alpha) - (2a\alpha^3 + b\alpha^2 + c\alpha + d) = 0
$$

$$
2b\alpha^2 + 3c\alpha - d = 0 \quad \text{...(3)}
$$

**Step 3:** Now equations (2) and (3) are both quadratics in $\alpha$ sharing the common root $\alpha$. Applying the cross-multiplication method to $2a\alpha^2 + 3b\alpha + 4c = 0$ and $2b\alpha^2 + 3c\alpha - d = 0$:

$$
\frac{\alpha^2}{(3b)(-d) - (4c)(3c)} = \frac{\alpha}{(4c)(2b) - (2a)(-d)} = \frac{1}{(2a)(3c) - (2b)(3b)}
$$

$$
\frac{\alpha^2}{-3bd - 12c^2} = \frac{\alpha}{8bc + 2ad} = \frac{1}{6ac - 6b^2}
$$

**Step 4:** Express $\alpha^2$ and $\alpha$ separately (assuming $b^2 - ac \neq 0$):

$$
\alpha^2 = \frac{-3(bd + 4c^2)}{-6(b^2 - ac)} = \frac{bd + 4c^2}{2(b^2 - ac)}
$$

$$
\alpha = \frac{2(4bc + ad)}{-6(b^2 - ac)} = \frac{4bc + ad}{3(ac - b^2)}
$$

**Step 5:** Eliminate $\alpha$ using $(\alpha)^2 = \alpha^2$:

$$
\left(\frac{4bc + ad}{3(ac - b^2)}\right)^2 = \frac{bd + 4c^2}{2(b^2 - ac)}
$$

$$
\frac{(4bc + ad)^2}{9(b^2 - ac)^2} = \frac{bd + 4c^2}{2(b^2 - ac)}
$$

Multiplying both sides by $9(b^2 - ac)^2$:

$$
(4bc + ad)^2 = \frac{9}{2}(bd + 4c^2)(b^2 - ac)
$$

**Edge-Case Check:** If $b^2 - ac = 0$, the denominator in cross-multiplication vanishes, meaning equations (2) and (3) have proportional $x^2$ and $x$ terms; in that case, we must also have $4bc + ad = 0$ and $bd + 4c^2 = 0$, which still satisfies the derived condition $0 = 0$.

---

## Condition for Both Roots Common

Consider two quadratic equations:

![Visualization of complex conjugate roots of a quadratic equation when the discriminant is negative](assets/quadratic-complex-roots-svg.webp)
*Figure: When a real-coefficient quadratic has a negative discriminant, its roots form a complex conjugate pair; sharing one imaginary root forces both equations to share both roots.*

$$
a_1 x^2 + b_1 x + c_1 = 0 \quad (a_1 \neq 0)
$$

$$
a_2 x^2 + b_2 x + c_2 = 0 \quad (a_2 \neq 0)
$$

If **both roots** $\alpha$ and $\beta$ are common to both equations, then the two equations are essentially the same quadratic scaled by a non-zero constant.

**Proof:** By factor theorem, the two equations can be written as:

$$
a_1(x - \alpha)(x - \beta) = 0 \quad \text{and} \quad a_2(x - \alpha)(x - \beta) = 0
$$

Comparing the ratios of corresponding coefficients using sum and product of roots:

$$
\alpha + \beta = -\frac{b_1}{a_1} = -\frac{b_2}{a_2} \implies \frac{a_1}{a_2} = \frac{b_1}{b_2}
$$

$$
\alpha\beta = \frac{c_1}{a_1} = \frac{c_2}{a_2} \implies \frac{a_1}{a_2} = \frac{c_1}{c_2}
$$

Combining these gives the **condition for both roots common**:

$$
\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}
$$

**Crucial JEE Insight (Hidden Both-Roots-Common Case):** Even if a problem says *"have a common root"*, you might actually have **both roots common**!
- If both equations have **real coefficients** and one of them has **imaginary roots** ($D < 0$), then the common root is imaginary. Since imaginary roots of real-coefficient quadratics always occur in conjugate pairs ($p + iq$ and $p - iq$), the other conjugate root must also be common! Thus, **both roots are common**.
- Similarly, if both equations have **rational coefficients** and one has **irrational roots** ($p + \sqrt{q}$), the conjugate $p - \sqrt{q}$ forces **both roots to be common**.

### Example 3: Finding Unknown Coefficients When Both Roots Are Common

Find $p$ and $q$ such that $px^2 + 5x + 2 = 0$ and $3x^2 + 10x + q = 0$ have both roots in common.

**Idea / Strategy:** Since both roots are common, the coefficients of $x^2$, $x$, and the constant terms must be in the same proportion.

**Step 1:** Identify the coefficients of the two equations:
- $a_1 = p$, $b_1 = 5$, $c_1 = 2$
- $a_2 = 3$, $b_2 = 10$, $c_2 = q$

**Step 2:** Apply the condition for both roots common ($\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$):

$$
\frac{p}{3} = \frac{5}{10} = \frac{2}{q}
$$

**Step 3:** Solve for $p$ and $q$ using the known middle ratio $\frac{5}{10} = \frac{1}{2}$:

$$
\frac{p}{3} = \frac{1}{2} \implies p = \frac{3}{2}
$$

$$
\frac{2}{q} = \frac{1}{2} \implies q = 4
$$

**Domain Check:** Since $p = \frac{3}{2} \neq 0$ and $a_2 = 3 \neq 0$, both equations remain valid quadratics. Thus, $p = \frac{3}{2}$ and $q = 4$.

### Example 4: Imaginary Common Root Forcing Identical Equations

If $a, b, c \in \mathbb{R}$ and the equations $ax^2 + bx + c = 0$ and $x^2 + 2x + 9 = 0$ have a common root, show that $a : b : c = 1 : 2 : 9$.

**Idea / Strategy:** Always check the discriminant of the equation with known coefficients first! If $D < 0$ and all coefficients are real, a single common root automatically forces both roots to be common.

**Step 1:** Check the discriminant of $x^2 + 2x + 9 = 0$:

$$
D = (2)^2 - 4(1)(9) = 4 - 36 = -32 < 0
$$

**Step 2:** Because $D < 0$, the roots of $x^2 + 2x + 9 = 0$ are imaginary (non-real complex conjugates).

**Step 3:** Since $a, b, c \in \mathbb{R}$ and the two equations share a common root, that common root must be imaginary. For any quadratic with real coefficients, imaginary roots always occur in conjugate pairs. Therefore, the second conjugate root must also be common to both equations.

**Step 4:** Since both roots are common, the two equations are identical up to a scalar multiple:

$$
\frac{a}{1} = \frac{b}{2} = \frac{c}{9}
$$

Hence, $a : b : c = 1 : 2 : 9$.

---

## Condition for One Common Root

Suppose the two quadratic equations $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$ share **one common root** $\alpha$. Then:

$$
a_1 \alpha^2 + b_1 \alpha + c_1 = 0
$$

$$
a_2 \alpha^2 + b_2 \alpha + c_2 = 0
$$

### Method 1: Cross-Multiplication and the General Resultant

Treating $\alpha^2$ and $\alpha$ as two unknowns and applying Cramer's rule (cross-multiplication):

$$
\frac{\alpha^2}{b_1 c_2 - b_2 c_1} = \frac{\alpha}{c_1 a_2 - c_2 a_1} = \frac{1}{a_1 b_2 - a_2 b_1}
$$

From the first and third ratios, and the second and third ratios (assuming $a_1 b_2 - a_2 b_1 \neq 0$):

$$
\alpha^2 = \frac{b_1 c_2 - b_2 c_1}{a_1 b_2 - a_2 b_1} \quad \text{and} \quad \alpha = \frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}
$$

Notice also from the first two ratios that $\alpha = \frac{b_1 c_2 - b_2 c_1}{c_1 a_2 - c_2 a_1}$ (when $c_1 a_2 - c_2 a_1 \neq 0$). Equating the two expressions for $\alpha$ (or using $(\alpha)^2 = \alpha^2$):

$$
\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1} = \frac{b_1 c_2 - b_2 c_1}{c_1 a_2 - c_2 a_1}
$$

Cross-multiplying gives the **general condition for a common root**:

$$
(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)
$$

**Edge-Case Check:** What if $a_1 b_2 - a_2 b_1 = 0$? That happens when $\frac{a_1}{a_2} = \frac{b_1}{b_2}$. In that case, eliminating $x^2$ leaves $c_1 a_2 - c_2 a_1 = 0$ (meaning $\frac{c_1}{c_2} = \frac{a_1}{a_2}$ as well, so **both** roots are common) or a contradiction (no common root).

### Method 2: Symmetric Root-Product Proof for Monic Quadratics

For two monic quadratics $x^2 + px + q = 0$ and $x^2 + rx + s = 0$, the general formula simplifies to:

$$
(q - s)^2 = (p - r)(rq - sp)
$$

We can also derive this directly using symmetric functions of the roots! Let $\alpha, \beta$ be the roots of $x^2 + px + q = 0$, and $\gamma, \delta$ be the roots of $x^2 + rx + s = 0$. Let us evaluate the product:

$$
P = (\alpha - \gamma)(\alpha - \delta)(\beta - \gamma)(\beta - \delta)
$$

**Step 1:** Note the Vieta relations:

$$
\alpha + \beta = -p, \quad \alpha\beta = q
$$

$$
\gamma + \delta = -r, \quad \gamma\delta = s
$$

**Step 2:** Group the factors by $\alpha$ and $\beta$:

$$
P = \left[\alpha^2 - \alpha(\gamma + \delta) + \gamma\delta\right]\left[\beta^2 - \beta(\gamma + \delta) + \gamma\delta\right]
$$

Substitute $\gamma + \delta = -r$ and $\gamma\delta = s$:

$$
P = (\alpha^2 + r\alpha + s)(\beta^2 + r\beta + s)
$$

**Step 3:** Expand the product carefully:

$$
P = \alpha^2\beta^2 + r\alpha\beta(\alpha + \beta) + r^2\alpha\beta + s(\alpha^2 + \beta^2) + sr(\alpha + \beta) + s^2
$$

Rewrite $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$:

$$
P = (\alpha\beta)^2 + r\alpha\beta(\alpha + \beta) + r^2\alpha\beta + s\left[(\alpha + \beta)^2 - 2\alpha\beta\right] + sr(\alpha + \beta) + s^2
$$

**Step 4:** Substitute $\alpha + \beta = -p$ and $\alpha\beta = q$:

$$
P = q^2 - pqr + r^2 q + s(p^2 - 2q) - prs + s^2
$$

Group $q^2 - 2qs + s^2 = (q - s)^2$:

$$
P = (q - s)^2 - rpq + r^2 q + sp^2 - prs
$$

Factor out $-rq$ from $(-rpq + r^2 q)$ and $sp$ from $(sp^2 - prs)$:

$$
P = (q - s)^2 - rq(p - r) + sp(p - r)
$$

$$
P = (q - s)^2 + (p - r)(sp - rq)
$$

**Step 5:** Deduce the common root condition. The two equations have a common root if and only if at least one of $\alpha$ or $\beta$ equals $\gamma$ or $\delta$, which means $P = 0$:

$$
(q - s)^2 + (p - r)(sp - rq) = 0
$$

$$
(q - s)^2 = (p - r)(rq - sp)
$$

### Example 5: Common Root with an Equal-Roots Quadratic

If $x^2 - ax + b = 0$ and $x^2 - px + q = 0$ have a root in common and the second equation has equal roots, show that $b + q = \frac{ap}{2}$.

**Idea / Strategy:** Because the second equation has equal roots, its two roots are both $\alpha$ (the common root). Writing both equations in terms of $\alpha$ and the other root $\beta$ of the first equation makes the identity effortless.

**Step 1:** Let $\alpha$ be the common root. Since $x^2 - px + q = 0$ has equal roots, its roots are $\alpha$ and $\alpha$. Let $\beta$ be the other root of $x^2 - ax + b = 0$, so its roots are $\alpha$ and $\beta$.

**Step 2:** Write the sum and product of roots for both equations:
From $x^2 - ax + b = 0$:

$$
\alpha + \beta = a \quad \text{...(1)}
$$

$$
\alpha\beta = b \quad \text{...(2)}
$$

From $x^2 - px + q = 0$:

$$
\alpha + \alpha = 2\alpha = p \quad \text{...(3)}
$$

$$
\alpha \cdot \alpha = \alpha^2 = q \quad \text{...(4)}
$$

**Step 3:** Evaluate the Left-Hand Side (L.H.S.) and Right-Hand Side (R.H.S.) using (1)–(4):

$$
\text{L.H.S.} = b + q = \alpha\beta + \alpha^2 = \alpha(\alpha + \beta)
$$

$$
\text{R.H.S.} = \frac{ap}{2} = \frac{(\alpha + \beta)(2\alpha)}{2} = \alpha(\alpha + \beta)
$$

Since $\text{L.H.S.} = \text{R.H.S.}$, we have proved that $b + q = \frac{ap}{2}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Linear Combination Property** | $h(x) \equiv a f(x) + b g(x) = 0$ shares the common root(s) of $f(x) = 0$ and $g(x) = 0$ | Valid for any polynomials $f(x), g(x)$ |
| **Both Roots Common** | $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ | $a_1, a_2 \neq 0$; also forced if one root is imaginary/irrational with real/rational coefficients |
| **Common Root Value (Cross-Multiplication)** | $\alpha = \frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1} = \frac{b_1 c_2 - b_2 c_1}{c_1 a_2 - c_2 a_1}$ | $a_1 b_2 - a_2 b_1 \neq 0$ and $c_1 a_2 - c_2 a_1 \neq 0$ |
| **One Common Root (General)** | $(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)$ | $a_1, a_2 \neq 0$ |
| **One Common Root (Monic)** | $(q - s)^2 = (p - r)(rq - sp)$ | For $x^2 + px + q = 0$ and $x^2 + rx + s = 0$ |

---

## Common Mistakes and JEE Traps

1. **Assuming "a common root" means ONLY one common root:**
   - **Wrong:** Immediately jumping into the determinant/cross-multiplication formula when one of the equations has imaginary roots and real coefficients.
   - **Right:** Always check $D$ of any known quadratic first! If $D < 0$ (and coefficients are real), a single common root forces **both** roots to be common, making $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$ much faster and safer.

2. **Forgetting to check $a_1 b_2 - a_2 b_1 = 0$ in cross-multiplication:**
   - **Wrong:** Dividing by $a_1 b_2 - a_2 b_1$ without checking if it can be zero.
   - **Right:** If $a_1 b_2 - a_2 b_1 = 0$, the two equations have proportional $x^2$ and $x$ coefficients; check whether they are identical (both roots common) or parallel/inconsistent (no common root).

3. **Sign errors in the cross-multiplication order:**
   - **Wrong:** Writing $\frac{\alpha^2}{b_1 c_2 + b_2 c_1}$ or flipping the middle term sign to $-\alpha$ without adjusting the denominator.
   - **Right:** Write the coefficients in cyclic order $(b, c, a, b)$ and take $(b_1 c_2 - b_2 c_1)$, $(c_1 a_2 - c_2 a_1)$, and $(a_1 b_2 - a_2 b_1)$ consistently. Even better, for monic quadratics ($a_1 = a_2 = 1$), just subtract the two equations directly!

---

## Quick Check (Try It Yourself)

1. Find the values of $p$ and $q$ if the equations $2x^2 + px + 6 = 0$ and $qx^2 + 12x + 18 = 0$ have both roots in common.

<details>
<summary>Show Answer & Explanation</summary>

Since both roots are common, the coefficients must be in proportion:

$$\frac{2}{q} = \frac{p}{12} = \frac{6}{18} = \frac{1}{3}$$

From $\frac{2}{q} = \frac{1}{3}$, we get $q = 6$.

From $\frac{p}{12} = \frac{1}{3}$, we get $p = 4$.

So $p = 4$ and $q = 6$.

</details>

2. If $a, b, c \in \mathbb{R}$ and the equations $x^2 + 3x + 5 = 0$ and $ax^2 + bx + c = 0$ have a common root, find the value of $\frac{a + b}{c}$.

<details>
<summary>Show Answer & Explanation</summary>

Check the discriminant of $x^2 + 3x + 5 = 0$:

$$D = 3^2 - 4(1)(5) = 9 - 20 = -11 < 0$$

Since $D < 0$ and $a, b, c \in \mathbb{R}$, the common root is imaginary, so its complex conjugate must also be common. Thus both roots are common:

$$\frac{a}{1} = \frac{b}{3} = \frac{c}{5} = k \quad (k \neq 0)$$

Therefore:

$$\frac{a + b}{c} = \frac{k + 3k}{5k} = \frac{4}{5}$$

</details>

3. Find the value of $k$ for which the equations $x^2 - 5x + k = 0$ and $x^2 - 7x + 2k = 0$ have a common root.

<details>
<summary>Show Answer & Explanation</summary>

Let $\alpha$ be the common root. Then:

$$\alpha^2 - 5\alpha + k = 0 \quad \text{...(1)}$$

$$\alpha^2 - 7\alpha + 2k = 0 \quad \text{...(2)}$$

Subtract (2) from (1):

$$2\alpha - k = 0 \implies \alpha = \frac{k}{2}$$

Substitute $\alpha = \frac{k}{2}$ into (1):

$$\frac{k^2}{4} - \frac{5k}{2} + k = 0 \implies k^2 - 10k + 4k = 0 \implies k^2 - 6k = 0$$

Thus, $k = 0$ or $k = 6$.

</details>

