# Transformation of Quadratic and Cubic Equations

## Introduction

Suppose you already know the equation satisfied by two numbers $\alpha$ and $\beta$, say $ax^2 + bx + c = 0$, and a problem asks you to build a *new* equation whose roots are $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$, or $\alpha^2$ and $\beta^2$, or $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$.

![Graph of a quadratic function y = ax^2 + bx + c showing real roots, y-intercept, vertex, and axis of symmetry](assets/quadratic-key-values.webp)
*Figure: A quadratic function $y = ax^2 + bx + c$ ($a > 0$) with its real roots on the $x$-axis; transforming the roots shifts or scales where the curve crosses the $x$-axis.*

One way is to compute the new sum of roots and new product of roots using Vieta's formulas ($\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$). For simple expressions that works well, but for messy rational expressions or cubic equations ($ax^3 + bx^2 + cx + d = 0$), computing symmetric sums and products by hand quickly becomes slow and error-prone.

The **transformation of equations** gives you a faster, algebraic shortcut: instead of working with $\alpha$ and $\beta$ separately, you treat a single root as a variable, express the *old* root in terms of the *new* root, and substitute directly into the original equation. Think of it like changing units on a thermometer you do not re-measure the temperature; you just plug the conversion formula into the existing relationship.

**Prerequisites:**
- Standard form of a quadratic equation $ax^2 + bx + c = 0$ ($a \neq 0$) and cubic equation $ax^3 + bx^2 + cx + d = 0$ ($a \neq 0$).
- Relation between roots and coefficients: for $ax^2 + bx + c = 0$ with roots $\alpha, \beta$, we have $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$; for $ax^3 + bx^2 + cx + d = 0$ with roots $\alpha, \beta, \gamma$, we have $\alpha\beta\gamma = -\frac{d}{a}$.

---

## 1. The General Transformation Method ($y = f(\alpha)$)

Let $\alpha$ and $\beta$ be the roots of the quadratic equation

$$
ax^2 + bx + c = 0 \quad (a \neq 0)
$$

Because $\alpha$ and $\beta$ are roots, they satisfy $a\alpha^2 + b\alpha + c = 0$ and $a\beta^2 + b\beta + c = 0$. Now suppose we want to form a new quadratic equation whose roots are $f(\alpha)$ and $f(\beta)$, where $f$ is the *same* rule applied to both roots.

1. **Set the new root variable:** Let $y = f(\alpha)$.
2. **Invert the relation:** Solve for the old root $\alpha$ in terms of $y$ to get $\alpha = g(y)$.
3. **Substitute into the original equation:** Since $\alpha$ satisfies $a\alpha^2 + b\alpha + c = 0$, replacing $\alpha$ with $g(y)$ gives

$$
a\big(g(y)\big)^2 + b\big(g(y)\big) + c = 0
$$

4. **Clear denominators and rename:** Simplify the equation in $y$ into standard polynomial form, check any domain restrictions (such as denominators not being zero), and finally replace $y$ by $x$ to write the required equation.

```mermaid
flowchart LR
    A["Original equation: aα² + bα + c = 0"] --> B["Set new root: y = f(α)"]
    B --> C["Invert relation: α = g(y)"]
    C --> D["Substitute: a(g(y))² + b(g(y)) + c = 0"]
    D --> E["Simplify & replace y with x"]
```

Why does this work for *both* roots at once? Because $\alpha$ and $\beta$ obey the exact same original equation and undergo the exact same transformation $f$, so $y_1 = f(\alpha)$ and $y_2 = f(\beta)$ both satisfy the resulting equation in $y$.

### Example 1: Linear Shift Transformation   Roots $\alpha + 2$ and $\beta + 2$

If $\alpha$ and $\beta$ are the roots of $ax^2 + bx + c = 0$, find the equation whose roots are $\alpha + 2$ and $\beta + 2$.

**Idea / Strategy:** Set $y = \alpha + 2$, invert to express $\alpha$ in terms of $y$, and substitute directly into $a\alpha^2 + b\alpha + c = 0$.

**Step 1 (Set and invert):**
Let $y = \alpha + 2$. Solving for $\alpha$ gives:

$$
\alpha = y - 2
$$

**Step 2 (Substitute into the original equation):**
Since $a\alpha^2 + b\alpha + c = 0$, substitute $\alpha = y - 2$:

$$
a(y - 2)^2 + b(y - 2) + c = 0
$$

**Step 3 (Expand and collect like terms):**

$$
a(y^2 - 4y + 4) + by - 2b + c = 0
$$

$$
ay^2 - 4ay + 4a + by - 2b + c = 0
$$

$$
ay^2 - (4a - b)y + (4a - 2b + c) = 0
$$

**Step 4 (Domain check and final answer):**
The transformation $\alpha \mapsto \alpha + 2$ is defined for all real or complex $\alpha$, and the leading coefficient remains $a \neq 0$. Replacing $y$ with $x$, the required equation is:

$$
ax^2 - (4a - b)x + (4a - 2b + c) = 0
$$

---

### Example 2: Reciprocal-Scaled Transformation   Roots $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$

If the roots of $ax^2 + bx + c = 0$ are $\alpha$ and $\beta$, find the equation whose roots are $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$.

**Idea / Strategy:** Set $y = -\frac{2}{\alpha}$, invert to get $\alpha = -\frac{2}{y}$, and substitute into $a\alpha^2 + b\alpha + c = 0$, keeping track of when the roots are nonzero.

**Step 1 (Domain check):**
For $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$ to be defined, we need $\alpha \neq 0$ and $\beta \neq 0$, which means the constant term $c \neq 0$ (since $\alpha\beta = \frac{c}{a}$). Also $y = -\frac{2}{\alpha} \neq 0$.

**Step 2 (Set and invert):**
Put $y = -\frac{2}{\alpha}$. Solving for $\alpha$ gives:

$$
\alpha = -\frac{2}{y}
$$

**Step 3 (Substitute and clear denominators):**
Substitute $\alpha = -\frac{2}{y}$ into $a\alpha^2 + b\alpha + c = 0$:

$$
a\left(-\frac{2}{y}\right)^2 + b\left(-\frac{2}{y}\right) + c = 0
$$

$$
\frac{4a}{y^2} - \frac{2b}{y} + c = 0
$$

Multiply both sides by $y^2$ (valid since $y \neq 0$):

$$
cy^2 - 2by + 4a = 0
$$

**Step 4 (Final answer):**
Replacing $y$ by $x$, the required quadratic equation (for $c \neq 0$) is:

$$
cx^2 - 2bx + 4a = 0
$$

---

### Example 3: Rational Transformation   Roots $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$

If the roots of $ax^2 + bx + c = 0$ are $\alpha$ and $\beta$, find the equation whose roots are $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$.

**Idea / Strategy:** Set $y = \frac{\alpha}{\alpha + 1}$, cross-multiply to isolate $\alpha$ in terms of $y$, and substitute into $a\alpha^2 + b\alpha + c = 0$.

**Step 1 (Domain check):**
For $\frac{\alpha}{\alpha + 1}$ and $\frac{\beta}{\beta + 1}$ to be defined, we require $\alpha \neq -1$ and $\beta \neq -1$. That means $-1$ is not a root of $ax^2 + bx + c = 0$, so $a(-1)^2 + b(-1) + c = a - b + c \neq 0$. Also note that $y = \frac{\alpha}{\alpha + 1}$ can never equal $1$ for any finite $\alpha$.

**Step 2 (Set and invert):**
Put $y = \frac{\alpha}{\alpha + 1}$. Cross-multiplying:

$$
y(\alpha + 1) = \alpha \implies y\alpha + y = \alpha \implies y = \alpha(1 - y)
$$

Since $y \neq 1$, we can divide by $1 - y$:

$$
\alpha = \frac{y}{1 - y}
$$

**Step 3 (Substitute and clear denominators):**
Substitute $\alpha = \frac{y}{1 - y}$ into $a\alpha^2 + b\alpha + c = 0$:

$$
a\left(\frac{y}{1 - y}\right)^2 + b\left(\frac{y}{1 - y}\right) + c = 0
$$

Multiply both sides by $(1 - y)^2$ (nonzero since $y \neq 1$):

$$
ay^2 + by(1 - y) + c(1 - y)^2 = 0
$$

**Step 4 (Expand and collect like terms):**

$$
ay^2 + by - by^2 + c(1 - 2y + y^2) = 0
$$

$$
ay^2 + by - by^2 + c - 2cy + cy^2 = 0
$$

$$
(a + c - b)y^2 + (b - 2c)y + c = 0
$$

**Step 5 (Final answer):**
Since $a - b + c \neq 0$, the coefficient of $y^2$ is nonzero. Replacing $y$ by $x$, the required equation is:

$$
(a + c - b)x^2 + (b - 2c)x + c = 0
$$

---

## 2. Non-Linear Transformations and Squaring Roots ($\alpha^2, \beta^2$)

When the transformation is non-linear such as $y = \alpha^2$ inverting gives a square root: $\alpha = \sqrt{y}$ (or $\pm\sqrt{y}$). Substituting $\alpha = \sqrt{y}$ into $a\alpha^2 + b\alpha + c = 0$ leaves a radical term $b\sqrt{y}$ that prevents the equation from being a polynomial.

To remove the radical cleanly:
1. **Isolate the radical term** on one side of the equation.
2. **Square both sides** to eliminate $\sqrt{y}$.
3. **Collect terms** into a standard quadratic in $y$, then replace $y$ with $x$.

Notice also that sometimes a complicated-looking expression in $\alpha$ can be simplified *before* transforming by using the fact that $\alpha$ satisfies the original equation $a\alpha^2 + b\alpha + c = 0$.

### Example 4: Squared Roots   Finding the Equation with Roots $\alpha^2$ and $\beta^2$

If the roots of $ax^2 + bx + c = 0$ are $\alpha$ and $\beta$, find the equation whose roots are $\alpha^2$ and $\beta^2$.

**Idea / Strategy:** Set $y = \alpha^2$, substitute $\alpha = \sqrt{y}$ into $a\alpha^2 + b\alpha + c = 0$, isolate the $\sqrt{y}$ term, and square both sides to obtain a quadratic in $y$.

**Step 1 (Set and invert):**
Put $y = \alpha^2$, so $\alpha = \sqrt{y}$ (taking either sign leads to the same final polynomial).

**Step 2 (Substitute into the original equation):**

$$
ay + b\sqrt{y} + c = 0
$$

**Step 3 (Isolate the radical and square both sides):**
Move $ay + c$ to the right-hand side:

$$
b\sqrt{y} = -(ay + c)
$$

Square both sides:

$$
b^2 y = (ay + c)^2
$$

$$
b^2 y = a^2 y^2 + 2acy + c^2
$$

**Step 4 (Rearrange into standard form):**

$$
a^2 y^2 + (2ac - b^2)y + c^2 = 0
$$

**Step 5 (Check and final answer):**
Because $a \neq 0$, the leading coefficient $a^2 \neq 0$. Replacing $y$ by $x$, the required equation is:

$$
a^2 x^2 + (2ac - b^2)x + c^2 = 0
$$

*(Quick verification via Vieta's formulas: the sum of roots is $-\frac{2ac - b^2}{a^2} = \frac{b^2 - 2ac}{a^2} = (\alpha + \beta)^2 - 2\alpha\beta = \alpha^2 + \beta^2$, and the product of roots is $\frac{c^2}{a^2} = \alpha^2\beta^2$.)*

---

### Example 5: Polynomial Reduction Before Transformation   Roots $\alpha^2 - 3\alpha + 7$ and $\beta^2 - 3\beta + 7$

If $\alpha, \beta$ are the roots of the quadratic equation $x^2 - 3x + 5 = 0$, find the equation whose roots are $(\alpha^2 - 3\alpha + 7)$ and $(\beta^2 - 3\beta + 7)$.

**Idea / Strategy:** Instead of inverting a quadratic expression $y = \alpha^2 - 3\alpha + 7$, use the original equation $\alpha^2 - 3\alpha + 5 = 0$ to simplify the new roots directly into constants.

**Step 1 (Use the fact that $\alpha$ and $\beta$ are roots):**
Since $\alpha$ and $\beta$ satisfy $x^2 - 3x + 5 = 0$:

$$
\alpha^2 - 3\alpha + 5 = 0 \implies \alpha^2 - 3\alpha = -5
$$

$$
\beta^2 - 3\beta + 5 = 0 \implies \beta^2 - 3\beta = -5
$$

**Step 2 (Substitute into the new roots):**
Substitute $\alpha^2 - 3\alpha = -5$ and $\beta^2 - 3\beta = -5$ into the target expressions:

$$
\alpha^2 - 3\alpha + 7 = -5 + 7 = 2
$$

$$
\beta^2 - 3\beta + 7 = -5 + 7 = 2
$$

**Step 3 (Form the required equation):**
Both roots of the required equation are $2$ and $2$. Using $x^2 - (\text{sum of roots})x + (\text{product of roots}) = 0$:

$$
x^2 - (2 + 2)x + (2 \times 2) = 0
$$

$$
x^2 - 4x + 4 = 0
$$

---

## 3. Transforming Cubic Equations Using Product Relations

The transformation method works identically for a cubic equation

$$
ax^3 + bx^2 + cx + d = 0 \quad (a \neq 0)
$$

with roots $\alpha, \beta, \gamma$. The only new twist in JEE problems is that the new roots are often written in terms of *two* old roots such as $\frac{1}{\alpha\beta}$ or $\alpha + \beta$.

To use the single-variable substitution $y = f(\text{one root})$, use Vieta's relations for the cubic:
- $\alpha + \beta + \gamma = -\frac{b}{a}$
- $\alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}$
- $\alpha\beta\gamma = -\frac{d}{a}$

These identities let you rewrite a two-root expression (like $\frac{1}{\alpha\beta}$ or $\alpha + \beta$) in terms of the *third* root ($\gamma$), invert to solve for $\gamma$, and substitute into $a\gamma^3 + b\gamma^2 + c\gamma + d = 0$.

### Example 6: Pairwise Reciprocal-Product Roots   $\frac{1}{\alpha\beta}, \frac{1}{\beta\gamma}, \frac{1}{\gamma\alpha}$

If the roots of $ax^3 + bx^2 + cx + d = 0$ are $\alpha, \beta, \gamma$, find the equation whose roots are $\frac{1}{\alpha\beta}, \frac{1}{\beta\gamma}, \frac{1}{\gamma\alpha}$.

**Idea / Strategy:** Multiply numerator and denominator of $\frac{1}{\alpha\beta}$ by $\gamma$ so that $\alpha\beta\gamma = -\frac{d}{a}$ appears, turning $y = \frac{1}{\alpha\beta}$ into a linear relation between $y$ and $\gamma$.

**Step 1 (Domain check):**
For $\frac{1}{\alpha\beta}, \frac{1}{\beta\gamma}, \frac{1}{\gamma\alpha}$ to be defined, none of $\alpha, \beta, \gamma$ can be $0$, so $\alpha\beta\gamma = -\frac{d}{a} \neq 0$, which requires $d \neq 0$.

**Step 2 (Express the new root in terms of a single old root):**
Let $y = \frac{1}{\alpha\beta}$. Multiply top and bottom by $\gamma$:

$$
y = \frac{\gamma}{\alpha\beta\gamma}
$$

Since $\alpha\beta\gamma = -\frac{d}{a}$, substitute this into the denominator:

$$
y = \frac{\gamma}{-d/a} = -\frac{a\gamma}{d}
$$

**Step 3 (Invert to solve for $\gamma$):**

$$
\gamma = -\frac{dy}{a}
$$

(By symmetry, $\frac{1}{\beta\gamma} = -\frac{a\alpha}{d}$ and $\frac{1}{\gamma\alpha} = -\frac{a\beta}{d}$, so all three new roots follow the exact same rule.)

**Step 4 (Substitute into the original cubic equation):**
Since $\gamma$ is a root of $ax^3 + bx^2 + cx + d = 0$, substitute $x = -\frac{dy}{a}$:

$$
a\left(-\frac{dy}{a}\right)^3 + b\left(-\frac{dy}{a}\right)^2 + c\left(-\frac{dy}{a}\right) + d = 0
$$

$$
-\frac{d^3 y^3}{a^2} + \frac{bd^2 y^2}{a^2} - \frac{cdy}{a} + d = 0
$$

**Step 5 (Clear denominators and simplify):**
Multiply both sides by $-\frac{a^2}{d}$ (valid since $a \neq 0$ and $d \neq 0$):

$$
d^2 y^3 - bdy^2 + acy - a^2 = 0
$$

Replacing $y$ with $x$, the required cubic equation is:

$$
d^2 x^3 - bdx^2 + acx - a^2 = 0
$$

---

### Example 7: Pairwise Sum and Product Roots in a Depressed Cubic   $x^3 + qx + r = 0$

If $\alpha, \beta, \gamma$ are the roots of the equation $x^3 + qx + r = 0$, find the equation whose roots are:
(A) $\alpha + \beta,\ \beta + \gamma,\ \gamma + \alpha$
(B) $\alpha\beta,\ \beta\gamma,\ \gamma\alpha$

**Idea / Strategy:** Use Vieta's relations for $x^3 + 0x^2 + qx + r = 0$: $\alpha + \beta + \gamma = 0$, $\alpha\beta + \beta\gamma + \gamma\alpha = q$, and $\alpha\beta\gamma = -r$. For (A), $\alpha + \beta + \gamma = 0$ immediately turns $\alpha + \beta$ into $-\gamma$, allowing direct substitution; for (B), we can compute the symmetric coefficients directly from Vieta's formulas.

**Solution for (A): Roots $\alpha + \beta,\ \beta + \gamma,\ \gamma + \alpha$**

Since $\alpha + \beta + \gamma = 0$, we have $\alpha + \beta = -\gamma$. Setting $y = \alpha + \beta = -\gamma$ gives $\gamma = -y$.

Substituting $x = -y$ into $x^3 + qx + r = 0$:

$$
(-y)^3 + q(-y) + r = 0
$$

$$
-y^3 - qy + r = 0 \implies y^3 + qy - r = 0
$$

Replacing $y$ with $x$, the required equation is:

$$
x^3 + qx - r = 0
$$

*(We can also verify this using Vieta's formulas: the sum of the new roots is $2(\alpha + \beta + \gamma) = 0$; the pairwise product sum is $(\alpha + \beta + \gamma)^2 + (\alpha\beta + \beta\gamma + \gamma\alpha) = 0 + q = q$; and the product is $(\alpha + \beta)(\beta + \gamma)(\gamma + \alpha) = (-\gamma)(-\alpha)(-\beta) = -\alpha\beta\gamma = r$, giving $x^3 + qx - r = 0$.)*

**Solution for (B): Roots $\alpha\beta,\ \beta\gamma,\ \gamma\alpha$**

Let us compute the three elementary symmetric sums of the new roots $\alpha\beta, \beta\gamma, \gamma\alpha$:

1. **Sum of new roots:**

$$
S_1 = \alpha\beta + \beta\gamma + \gamma\alpha = q
$$

2. **Sum of pairwise products of new roots:**

$$
S_2 = (\alpha\beta)(\beta\gamma) + (\beta\gamma)(\gamma\alpha) + (\gamma\alpha)(\alpha\beta) = \alpha\beta\gamma(\alpha + \beta + \gamma) = (-r)(0) = 0
$$

3. **Product of new roots:**

$$
S_3 = (\alpha\beta)(\beta\gamma)(\gamma\alpha) = \alpha^2 \beta^2 \gamma^2 = (-r)^2 = r^2
$$

Using $x^3 - S_1 x^2 + S_2 x - S_3 = 0$, the required equation is:

$$
x^3 - qx^2 - r^2 = 0
$$

*(Note: when $r \neq 0$, the transformation $y = \alpha\beta = -\frac{r}{\gamma}$ also gives $\gamma = -\frac{r}{y}$, and substituting into $\gamma^3 + q\gamma + r = 0$ yields $-\frac{r^3}{y^3} - \frac{qr}{y} + r = 0$, which simplifies to $y^3 - qy^2 - r^2 = 0$.)*

---

## Quick Formula Summary

| Concept | Formula / Result | Condition / Domain |
| :--- | :--- | :--- |
| General Transformation | Set $y = f(\alpha)$, invert $\alpha = g(y)$, substitute into $a\big(g(y)\big)^2 + b\big(g(y)\big) + c = 0$ | $f$ invertible on the roots; check denominators $\neq 0$ |
| Roots $-\frac{2}{\alpha}, -\frac{2}{\beta}$ from $ax^2 + bx + c = 0$ | $cx^2 - 2bx + 4a = 0$ | $a \neq 0,\ c \neq 0$ (so $\alpha, \beta \neq 0$) |
| Roots $\frac{\alpha}{\alpha + 1}, \frac{\beta}{\beta + 1}$ from $ax^2 + bx + c = 0$ | $(a + c - b)x^2 + (b - 2c)x + c = 0$ | $\alpha, \beta \neq -1$, i.e., $a - b + c \neq 0$ |
| Roots $\alpha^2, \beta^2$ from $ax^2 + bx + c = 0$ | $a^2 x^2 + (2ac - b^2)x + c^2 = 0$ | $a \neq 0$ |
| Cubic roots $\frac{1}{\alpha\beta}, \frac{1}{\beta\gamma}, \frac{1}{\gamma\alpha}$ from $ax^3 + bx^2 + cx + d = 0$ | $d^2 x^3 - bdx^2 + acx - a^2 = 0$ | $a \neq 0,\ d \neq 0$ (so $\alpha, \beta, \gamma \neq 0$) |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Inverting in the wrong direction** | Replacing $x$ by $x + 2$ to get roots $\alpha + 2, \beta + 2$. | Set $y = \alpha + 2$, solve for $\alpha = y - 2$, and replace $x$ by $x - 2$. |
| **Ignoring domain exclusions** | Writing $(a + c - b)x^2 + (b - 2c)x + c = 0$ without checking whether $\alpha = -1$ is a root. | Check that $a - b + c \neq 0$ (otherwise $\frac{\alpha}{\alpha + 1}$ is undefined and the $x^2$ coefficient vanishes). |
| **Squaring without isolating the radical** | Squaring $ay + b\sqrt{y} + c = 0$ term-by-term as $a^2 y^2 + b^2 y + c^2 = 0$. | Isolate $b\sqrt{y} = -(ay + c)$ first, then square both sides to get $b^2 y = (ay + c)^2$. |

---

## Quick Check (Try It Yourself)

1. If $\alpha$ and $\beta$ are the roots of $2x^2 - 5x + 3 = 0$, find the quadratic equation whose roots are $-\frac{2}{\alpha}$ and $-\frac{2}{\beta}$.

<details>
<summary>Show Answer & Explanation</summary>

Set $y = -\frac{2}{\alpha}$, so $\alpha = -\frac{2}{y}$ ($y \neq 0$). Substituting into $2\alpha^2 - 5\alpha + 3 = 0$:

$$2\left(-\frac{2}{y}\right)^2 - 5\left(-\frac{2}{y}\right) + 3 = 0 \implies \frac{8}{y^2} + \frac{10}{y} + 3 = 0$$

Multiplying by $y^2$ and replacing $y$ with $x$ gives:

$$3x^2 + 10x + 8 = 0$$

</details>

2. If $\alpha$ and $\beta$ are the roots of $x^2 - 3x + 4 = 0$, find the quadratic equation whose roots are $\alpha^2$ and $\beta^2$.

<details>
<summary>Show Answer & Explanation</summary>

Set $y = \alpha^2$, so $\alpha = \sqrt{y}$. Substituting into $\alpha^2 - 3\alpha + 4 = 0$:

$$y - 3\sqrt{y} + 4 = 0 \implies 3\sqrt{y} = y + 4$$

Squaring both sides:

$$9y = y^2 + 8y + 16 \implies y^2 - y + 16 = 0$$

Replacing $y$ with $x$, the required equation is:

$$x^2 - x + 16 = 0$$

</details>

3. If $\alpha, \beta, \gamma$ are the roots of $x^3 + 2x^2 - 3x + 4 = 0$, find the cubic equation whose roots are $\frac{1}{\alpha\beta}, \frac{1}{\beta\gamma}, \frac{1}{\gamma\alpha}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1, b = 2, c = -3, d = 4$, and $\alpha\beta\gamma = -\frac{d}{a} = -4$. Setting $y = \frac{1}{\alpha\beta} = \frac{\gamma}{\alpha\beta\gamma} = -\frac{\gamma}{4}$ gives $\gamma = -4y$.

Substituting $x = -4y$ into $x^3 + 2x^2 - 3x + 4 = 0$:

$$(-4y)^3 + 2(-4y)^2 - 3(-4y) + 4 = 0 \implies -64y^3 + 32y^2 + 12y + 4 = 0$$

Dividing by $-4$ and replacing $y$ with $x$ gives:

$$16x^3 - 8x^2 - 3x - 1 = 0$$

</details>

