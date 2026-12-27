## Introduction

Understanding how a straight line interacts with a hyperbola is one of the most important skills in coordinate geometry for JEE Main and Advanced. Whether you are finding a tangent with a given slope, proving a geometric property of foci, or locating a common tangent to two curves, the entire theory rests on a single algebraic idea: substituting the line into the hyperbola and analyzing the resulting quadratic equation.

Think of sliding a straight line $y = mx + c$ across the coordinate plane while keeping its slope $m$ fixed and varying its $y$-intercept $c$. Depending on $c$ and $m$, the line can slice through the hyperbola at two distinct points (a **secant**), just graze one branch at a single point (a **tangent**), or miss the curve altogether.

Before starting this lesson, make sure you are comfortable with:
- The standard equation of a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ (with $a > 0, b > 0$).
- The discriminant $D = B^2 - 4AC$ of a quadratic equation $Ax^2 + Bx + C = 0$.
- Parametric coordinates of a point on the hyperbola: $P(a\sec\theta, b\tan\theta)$.

---

## Line Intersection and the Condition of Tangency

To find where a non-vertical line $y = mx + c$ meets the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, we solve both equations simultaneously by eliminating $y$.

![Standard hyperbola showing its two branches, foci, directrices, and dashed asymptotes](assets/hyperbola-asymptotes.webp)
*Figure: Standard hyperbola with its two branches, foci, directrices, and asymptotes the asymptote slopes bound which lines can be tangent.*

### Step-by-Step Derivation

Substitute $y = mx + c$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$:

$$
\frac{x^2}{a^2} - \frac{(mx + c)^2}{b^2} = 1
$$

Multiply both sides by $a^2b^2$:

$$
b^2x^2 - a^2(m^2x^2 + 2mcx + c^2) = a^2b^2
$$

Group like powers of $x$:

$$
(b^2 - a^2m^2)x^2 - 2a^2mcx - a^2(b^2 + c^2) = 0
$$

When $b^2 - a^2m^2 \neq 0$, this is a quadratic equation in $x$ with:
- $A = b^2 - a^2m^2$
- $B = -2a^2mc$
- $C = -a^2(b^2 + c^2)$

Its discriminant $D = B^2 - 4AC$ is:

$$
D = (-2a^2mc)^2 - 4(b^2 - a^2m^2)\bigl(-a^2(b^2 + c^2)\bigr)
$$

$$
D = 4a^4m^2c^2 + 4a^2(b^2 - a^2m^2)(b^2 + c^2)
$$

$$
D = 4a^2\bigl[a^2m^2c^2 + b^4 + b^2c^2 - a^2m^2b^2 - a^2m^2c^2\bigr]
$$

$$
D = 4a^2b^2(b^2 + c^2 - a^2m^2)
$$

Because $4a^2b^2 > 0$, the sign of $D$ depends solely on the factor $b^2 + c^2 - a^2m^2$.

| Discriminant $D$ | Algebraic Condition | Geometric Meaning |
|---|---|---|
| $D > 0$ | $b^2 + c^2 - a^2m^2 > 0$ | Two distinct real roots; the line is a **secant** |
| $D = 0$ | $c^2 = a^2m^2 - b^2$ | One repeated real root; the line is a **tangent** |
| $D < 0$ | $b^2 + c^2 - a^2m^2 < 0$ | No real roots; the line **does not intersect** the hyperbola |

**Edge Case ($b^2 - a^2m^2 = 0$):** If $m = \pm \frac{b}{a}$, the $x^2$ term vanishes and the equation reduces to $-2a^2mcx - a^2(b^2 + c^2) = 0$. If $c \neq 0$, the line is parallel to an asymptote and cuts the hyperbola at **one** point (not a tangent!). If $c = 0$, the line is an **asymptote** itself ($y = \pm \frac{b}{a}x$), which never meets the hyperbola at any finite point.

Thus, for a line $y = mx + c$ to be tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the **condition of tangency** is:

$$
c^2 = a^2m^2 - b^2
$$

### Example 1: Finding Tangents of a Given Slope

Find the equations of the tangents to the hyperbola $x^2 - 4y^2 = 36$ that have slope $m = -1$.

**Idea / Strategy:** Rewrite the hyperbola in standard form $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ to identify $a^2$ and $b^2$, check that $a^2m^2 - b^2 > 0$, and apply the tangency condition $c^2 = a^2m^2 - b^2$.

1. Divide $x^2 - 4y^2 = 36$ by $36$:

$$
\frac{x^2}{36} - \frac{y^2}{9} = 1
$$

2. Comparing with $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, we get $a^2 = 36$ and $b^2 = 9$.

3. Check the slope domain: here $m = -1$, so $a^2m^2 - b^2 = 36(-1)^2 - 9 = 27 > 0$. Real tangents exist.

4. By the condition of tangency:

$$
c = \pm\sqrt{a^2m^2 - b^2} = \pm\sqrt{27} = \pm 3\sqrt{3}
$$

5. Substitute $m = -1$ and $c = \pm 3\sqrt{3}$ into $y = mx + c$:

$$
y = -x \pm 3\sqrt{3} \implies x + y \pm 3\sqrt{3} = 0
$$

### Example 2: Proving the Tangency Condition in Normal Form

Show that the line $x\cos\alpha + y\sin\alpha = p$ touches the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ if $a^2\cos^2\alpha - b^2\sin^2\alpha = p^2$.

**Idea / Strategy:** Convert the line from normal form to slope-intercept form $y = mx + c$ (handling $\sin\alpha = 0$ separately), then substitute $m$ and $c$ into $c^2 = a^2m^2 - b^2$.

1. **Case 1 ($\sin\alpha \neq 0$):** Rewrite $x\cos\alpha + y\sin\alpha = p$ as:

$$
y\sin\alpha = -x\cos\alpha + p \implies y = -x\cot\alpha + p\csc\alpha
$$

2. Comparing with $y = mx + c$, we have:

$$
m = -\cot\alpha, \qquad c = p\csc\alpha
$$

3. For the line to touch the hyperbola, $c^2 = a^2m^2 - b^2$:

$$
p^2\csc^2\alpha = a^2\cot^2\alpha - b^2
$$

4. Multiply both sides by $\sin^2\alpha$ (since $\sin\alpha \neq 0$):

$$
p^2 = a^2\cos^2\alpha - b^2\sin^2\alpha
$$

5. **Case 2 ($\sin\alpha = 0$):** Then $\cos\alpha = \pm 1$, and the line is vertical: $x = \pm p$. Vertical tangents to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ occur at the vertices $(\pm a, 0)$, so $x = \pm a$, which gives $p^2 = a^2$. Substituting $\sin\alpha = 0$ and $\cos^2\alpha = 1$ into $a^2\cos^2\alpha - b^2\sin^2\alpha = p^2$ also yields $a^2 = p^2$.

Hence, the condition $a^2\cos^2\alpha - b^2\sin^2\alpha = p^2$ holds in all cases.

---

## Equations of Tangents to a Hyperbola

Depending on whether you know the **point of contact**, the **slope**, or the **eccentric angle**, the tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ takes three standard forms.

![Tangent line touching a hyperbola at a point on one branch](assets/hyperbola-tangent.webp)
*Figure: A tangent line grazing a hyperbola at a single point of contact on one branch.*

### 1. Point Form

If $P(x_1, y_1)$ is a point **on** the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the equation of the tangent at $P$ is obtained by replacing $x^2 \to xx_1$ and $y^2 \to yy_1$:

$$
\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1
$$

**Derivation (via differentiation):** Differentiating $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ implicitly with respect to $x$ gives $\frac{2x}{a^2} - \frac{2y}{b^2}\frac{dy}{dx} = 0$, so at $(x_1, y_1)$ (with $y_1 \neq 0$), the slope is $\frac{dy}{dx} = \frac{b^2x_1}{a^2y_1}$. The tangent line is:

$$
y - y_1 = \frac{b^2x_1}{a^2y_1}(x - x_1) \implies \frac{yy_1}{b^2} - \frac{y_1^2}{b^2} = \frac{xx_1}{a^2} - \frac{x_1^2}{a^2}
$$

Rearranging gives $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} = 1$ because $(x_1, y_1)$ lies on the hyperbola. At the vertices $(\pm a, 0)$ where $y_1 = 0$, the formula gives $x = \pm a$, which are indeed the vertical tangents.

**Domain Check:** Always verify that $\frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} = 1$ before calling $T = 0$ a tangent; if $(x_1, y_1)$ is not on the curve, $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$ represents the chord of contact, not a tangent.

### Example 3: Tangent at a Specific Point on the Hyperbola

Find the equation of the tangent to the hyperbola $16x^2 - 9y^2 = 144$ at the point $\left(5, \frac{16}{3}\right)$.

**Idea / Strategy:** Put the hyperbola in standard form, verify that the given point lies on the hyperbola, and apply the point-form tangent equation $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$.

1. Divide $16x^2 - 9y^2 = 144$ by $144$:

$$
\frac{x^2}{9} - \frac{y^2}{16} = 1
$$

Here $a^2 = 9$ and $b^2 = 16$.

2. Verify the point $\left(5, \frac{16}{3}\right)$ lies on the curve:

$$
\frac{5^2}{9} - \frac{(16/3)^2}{16} = \frac{25}{9} - \frac{16}{9} = \frac{9}{9} = 1
$$

3. Apply $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$ with $x_1 = 5$ and $y_1 = \frac{16}{3}$:

$$
\frac{5x}{9} - \frac{y(16/3)}{16} = 1 \implies \frac{5x}{9} - \frac{y}{3} = 1
$$

4. Multiply through by $9$:

$$
5x - 3y = 9
$$

---

### 2. Slope Form

From the tangency condition $c^2 = a^2m^2 - b^2$, we get $c = \pm\sqrt{a^2m^2 - b^2}$. Substituting this into $y = mx + c$ gives the **slope form** of the tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$:

$$
y = mx \pm \sqrt{a^2m^2 - b^2}
$$

**Domain Check:** For a real tangent with finite slope $m$, we require $a^2m^2 - b^2 > 0$, which means:

$$
|m| > \frac{b}{a}
$$

Geometrically, no tangent to the hyperbola can have a slope flatter than the asymptotes $y = \pm \frac{b}{a}x$. When $|m| > \frac{b}{a}$, there are always **two** parallel tangents of slope $m$, one touching each branch.

### Example 4: Common Tangents to a Hyperbola and a Circle

Find all common tangents to the hyperbola $9x^2 - 16y^2 = 144$ and the circle $x^2 + y^2 = 9$.

**Idea / Strategy:** Write the slope-form tangent for the hyperbola and the slope-form tangent for the circle with the same slope $m$, equate their $y$-intercepts, and solve for $m$.

1. Rewrite the hyperbola in standard form by dividing by $144$:

$$
\frac{x^2}{16} - \frac{y^2}{9} = 1
$$

Here $a^2 = 16$ and $b^2 = 9$. Its tangent of slope $m$ is:

$$
y = mx \pm \sqrt{16m^2 - 9}
$$

2. For the circle $x^2 + y^2 = 9$ (radius $r = 3$), the tangent of slope $m'$ is:

$$
y = m'x \pm 3\sqrt{1 + m'^2}
$$

3. For a line to be a common tangent, both slope and intercept must match: $m = m'$ and

$$
\sqrt{16m^2 - 9} = 3\sqrt{1 + m^2}
$$

4. Square both sides:

$$
16m^2 - 9 = 9(1 + m^2) = 9 + 9m^2
$$

$$
7m^2 = 18 \implies m = \pm \frac{3\sqrt{2}}{\sqrt{7}}
$$

5. Check the hyperbola slope domain $|m| > \frac{b}{a} = \frac{3}{4}$: since $m^2 = \frac{18}{7} > \frac{9}{16}$, the condition $16m^2 - 9 > 0$ is satisfied.

6. Compute the intercept $c$:

$$
c = \pm 3\sqrt{1 + \frac{18}{7}} = \pm 3\sqrt{\frac{25}{7}} = \pm \frac{15}{\sqrt{7}}
$$

7. Therefore, there are four common tangents:

$$
y = \pm \frac{3\sqrt{2}}{\sqrt{7}}x \pm \frac{15}{\sqrt{7}}
$$

---

### 3. Parametric Form

Any point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ can be written in parametric form as $P(\theta) \equiv (a\sec\theta, b\tan\theta)$, where $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$ is the eccentric angle.

Substituting $x_1 = a\sec\theta$ and $y_1 = b\tan\theta$ into the point-form tangent $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$:

$$
\frac{x(a\sec\theta)}{a^2} - \frac{y(b\tan\theta)}{b^2} = 1
$$

Simplifying gives the **parametric form** of the tangent at $P(\theta)$:

$$
\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1
$$

Notice that at $\theta = 0$ or $\theta = \pi$, $\tan\theta = 0$ and $\sec\theta = \pm 1$, which cleanly recovers the vertical tangents $x = \pm a$ at the vertices.

### Example 5: Tangent at a Parametric Point and Its Axis Intercepts

Find the equation of the tangent to $\frac{x^2}{3} - \frac{y^2}{27} = 1$ at the point $P\left(\frac{\pi}{6}\right)$, and also find the $y$-intercept of the tangent at a general point $P(\theta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

**Idea / Strategy:** Use the parametric tangent formula $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$ directly, and set $x = 0$ for the $y$-intercept.

1. For $\frac{x^2}{3} - \frac{y^2}{27} = 1$, we have $a = \sqrt{3}$ and $b = 3\sqrt{3}$. At $\theta = \frac{\pi}{6}$:

$$
\sec\frac{\pi}{6} = \frac{2}{\sqrt{3}}, \qquad \tan\frac{\pi}{6} = \frac{1}{\sqrt{3}}
$$

The point of contact is $P\left(\sqrt{3}\cdot\frac{2}{\sqrt{3}}, \, 3\sqrt{3}\cdot\frac{1}{\sqrt{3}}\right) = (2, 3)$.

2. Substitute into $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$:

$$
\frac{x}{\sqrt{3}}\left(\frac{2}{\sqrt{3}}\right) - \frac{y}{3\sqrt{3}}\left(\frac{1}{\sqrt{3}}\right) = 1 \implies \frac{2x}{3} - \frac{y}{9} = 1
$$

Multiplying by $9$ gives the tangent equation:

$$
6x - y = 9
$$

3. For a general point $P(\theta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, setting $x = 0$ in $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$ gives:

$$
-\frac{y}{b}\tan\theta = 1 \implies y = -b\cot\theta \quad (\tan\theta \neq 0)
$$

So the tangent meets the $y$-axis at $(0, -b\cot\theta)$ whenever $\theta \neq 0, \pi$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Line-Hyperbola Discriminant | $D = 4a^2b^2(b^2 + c^2 - a^2m^2)$ | $y = mx + c$, $b^2 - a^2m^2 \neq 0$ |
| Secant / Tangent / No Intersection | $D > 0$ / $D = 0$ / $D < 0$ | Two points / One point / Zero points |
| Condition of Tangency | $c^2 = a^2m^2 - b^2$ | Real tangent requires $\|m\| > \frac{b}{a}$ |
| Tangent (Point Form) | $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = 1$ | $(x_1, y_1)$ lies on the hyperbola |
| Tangent (Slope Form) | $y = mx \pm \sqrt{a^2m^2 - b^2}$ | $\|m\| > \frac{b}{a}$ |
| Tangent (Parametric Form) | $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$ | $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the hyperbola and ellipse tangency conditions:**
   - **Wrong:** Writing $c^2 = a^2m^2 + b^2$ (that is for the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$).
   - **Right:** For the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, replace $b^2$ with $-b^2$ to get $c^2 = a^2m^2 - b^2$.

2. **Forgetting the slope restriction $|m| > \frac{b}{a}$:**
   - **Wrong:** Assuming every slope $m \in \mathbb{R}$ gives a tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.
   - **Right:** If $|m| < \frac{b}{a}$, then $a^2m^2 - b^2 < 0$, so $\sqrt{a^2m^2 - b^2}$ is not real and no tangent of slope $m$ exists. If $|m| = \frac{b}{a}$ and $c = 0$, the line is an asymptote, not a finite-point tangent.

3. **Dropping one of the $\pm$ signs in common tangent problems:**
   - **Wrong:** Writing only $y = mx + \sqrt{a^2m^2 - b^2}$ and reporting two common tangents when there are four.
   - **Right:** Both $c = +\sqrt{a^2m^2 - b^2}$ and $c = -\sqrt{a^2m^2 - b^2}$ are valid tangents for each valid slope $m$, giving four symmetric common tangents in problems like $\frac{x^2}{16} - \frac{y^2}{9} = 1$ and $x^2 + y^2 = 9$.

---

## Quick Check (Try It Yourself)

1. For what values of $k$ does the line $y = 2x + k$ touch the hyperbola $\frac{x^2}{9} - \frac{y^2}{4} = 1$?

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 9$, $b^2 = 4$, $m = 2$, and $c = k$. By the condition of tangency $c^2 = a^2m^2 - b^2$:

$$k^2 = 9(2)^2 - 4 = 36 - 4 = 32 \implies k = \pm 4\sqrt{2}$$

</details>

2. Does the hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$ have any real tangent with slope $m = \frac{1}{2}$? Explain why or why not.

<details>
<summary>Show Answer & Explanation</summary>

**No.** Here $a = 4$, $b = 3$, and $m = \frac{1}{2}$. For a real tangent to exist, we need $a^2m^2 - b^2 > 0$ (equivalently $|m| > \frac{b}{a} = \frac{3}{4}$). Since

$$a^2m^2 - b^2 = 16\left(\frac{1}{2}\right)^2 - 9 = 4 - 9 = -5 < 0$$

no real tangent of slope $\frac{1}{2}$ exists.

</details>

3. Find the equation of the tangent to $\frac{x^2}{4} - \frac{y^2}{9} = 1$ at the parametric point $\theta = \frac{\pi}{4}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 2$, $b = 3$, $\sec\frac{\pi}{4} = \sqrt{2}$, and $\tan\frac{\pi}{4} = 1$. Using $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$:

$$\frac{x}{2}\sqrt{2} - \frac{y}{3}(1) = 1 \implies \frac{x}{\sqrt{2}} - \frac{y}{3} = 1 \implies 3x - \sqrt{2}y = 3\sqrt{2}$$

</details>

