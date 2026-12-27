# Graphs of Logarithmic Function and Logarithmic Inequalities

## Introduction

Solving an equation like $\log_2(x) = 3$ gives a single point: $x = 8$. In JEE Mathematics, however, you are far more often asked to find an entire **interval** of values satisfying an inequality such as $\log_{1/3}(\log_4(x^2 - 5)) > 0$ or $x^{\log_5 x} > 5$. Unlike linear or polynomial inequalities, logarithmic inequalities have two built-in traps: the **domain** restricts where the expression even exists, and the **base** decides whether the inequality sign stays the same or flips.

Think of the base $a$ as a directional switch:
- When $a > 1$, the logarithmic curve climbs steadily from left to right, so larger inputs always give larger outputs.
- When $0 < a < 1$, the curve falls from left to right, so larger inputs give smaller outputs.

Before diving in, make sure you are comfortable with:
- **Definition of logarithm**: $\log_a N = x \iff a^x = N$, valid only when $a > 0$, $a \neq 1$, and $N > 0$.
- **Principal properties & base-change theorem**: $\log_a(mn) = \log_a m + \log_a n$, $\log_a(m^k) = k \log_a m$, and $\log_{a^k} m = \frac{1}{k}\log_a m$.
- **Quadratic inequalities and the wavy-curve method** for sign analysis.

---

## Graphs of the Logarithmic Function

The graph of $y = \log_a x$ has two distinct shapes depending on whether the base $a$ is greater than $1$ or lies between $0$ and $1$. In both cases:
- The **domain** is $(0, \infty)$ because the argument $x$ must be strictly positive.
- The **range** is $(-\infty, \infty)$.
- Every graph $y = \log_a x$ passes through the point **$(1, 0)$** because $\log_a 1 = 0$ for every valid base $a$.

![Graphs of logarithmic functions for bases 2, e, 10, and 1/2 passing through (1, 0)](assets/logarithm-plots.webp)
*Figure: Graphs of y = log_a(x) for bases a > 1 (bases 2, e, 10, strictly increasing) and 0 < a < 1 (base 1/2, strictly decreasing), all passing through (1, 0).*

### Case 1: Base $a > 1$ (Strictly Increasing)
As $x$ increases from $0$ toward $\infty$, $y = \log_a x$ rises continuously from $-\infty$ to $+\infty$, crossing the $x$-axis at $(1, 0)$.
- For $0 < x < 1$, $\log_a x < 0$.
- For $x = 1$, $\log_a x = 0$.
- For $x > 1$, $\log_a x > 0$.

### Case 2: Base $0 < a < 1$ (Strictly Decreasing)
As $x$ increases from $0$ toward $\infty$, $y = \log_a x$ falls continuously from $+\infty$ to $-\infty$, crossing the $x$-axis at $(1, 0)$.
- For $0 < x < 1$, $\log_a x > 0$.
- For $x = 1$, $\log_a x = 0$.
- For $x > 1$, $\log_a x < 0$.

### Comparing Values and Determining the Sign of $\log_a N$

From the two graphs, we get two immediate rules that save huge amounts of time in JEE problems:

1. **Monotonicity Comparison**:
   - If the base is **greater than $1$**, the logarithm of a greater number is **greater**. For example, $\log_2 8 = 3 > \log_2 4 = 2$.
   - If the base is **between $0$ and $1$**, the logarithm of a greater number is **smaller**. For example, $\log_{1/2} 8 = -3 < \log_{1/2} 4 = -2$.

2. **Sign of $\log_a N$ (Unity Rule)**:
   - Whenever the number $N$ and the base $a$ lie on the **same side of unity ($1$)** (either both $> 1$, or both in $(0, 1)$), $\log_a N$ is **positive**.
   - Whenever the number $N$ and the base $a$ lie on **opposite sides of unity ($1$)** (one $> 1$ and the other in $(0, 1)$), $\log_a N$ is **negative**.

| Expression | Base $a$ vs. $1$ | Argument $N$ vs. $1$ | Position Relative to $1$ | Value & Sign |
| :--- | :--- | :--- | :--- | :--- |
| $\log_{10} \sqrt[1]{10}$ | $10 > 1$ | $\sqrt[1]{10} > 1$ | Same side of $1$ | $\frac{1}{3} > 0$ (Positive) |
| $\log_{\sqrt{7}} 49$ | $\sqrt{7} > 1$ | $49 > 1$ | Same side of $1$ | $4 > 0$ (Positive) |
| $\log_{1/2}\left(\frac{1}{8}\right)$ | $0 < \frac{1}{2} < 1$ | $0 < \frac{1}{8} < 1$ | Same side of $1$ | $3 > 0$ (Positive) |
| $\log_2\left(\frac{1}{32}\right)$ | $2 > 1$ | $0 < \frac{1}{32} < 1$ | Opposite sides of $1$ | $-5 < 0$ (Negative) |
| $\log_{10}(0.001)$ | $10 > 1$ | $0 < 0.001 < 1$ | Opposite sides of $1$ | $-3 < 0$ (Negative) |

---

## Inequality Rules for Logarithms

Because $y = \log_a x$ is strictly monotonic, we can remove the logarithm from an inequality provided we respect the **domain** and the **direction of the base**.

### Comparing Two Logarithms with the Same Base

$$
\log_a x < \log_a y \iff \begin{cases} x < y & \text{if } a > 1 \quad (\text{sign preserved, with } x > 0, y > 0) \\ x > y & \text{if } 0 < a < 1 \quad (\text{sign reversed, with } x > 0, y > 0) \end{cases}
$$

**Derivation:**
- If $a > 1$, $f(t) = \log_a t$ is strictly increasing on $(0, \infty)$. Thus $\log_a x < \log_a y$ holds if and only if $x < y$ (with $x > 0$ and $y > 0$).
- If $0 < a < 1$, $f(t) = \log_a t$ is strictly decreasing on $(0, \infty)$. Thus $\log_a x < \log_a y$ holds if and only if $x > y$ (with $x > 0$ and $y > 0$).

### Comparing a Logarithm with a Constant $p$

Writing $p = \log_a(a^p)$ and applying the monotonicity rule (along with the domain $x > 0$) gives:

- **When $a > 1$**:
  

$$
\log_a x < p \implies 0 < x < a^p
$$

  

$$
\log_a x > p \implies x > a^p
$$

- **When $0 < a < 1$**:
  

$$
\log_a x < p \implies x > a^p
$$

  

$$
\log_a x > p \implies 0 < x < a^p
$$

```mermaid
flowchart TD
    A["Start: Inequality with log_a(f(x))"] --> B["Step 1: Domain Check (f(x) > 0, base > 0, base != 1)"]
    B --> C{"Step 2: Check Base a"}
    C -->|"a > 1"| D["Keep inequality sign when removing log"]
    C -->|"0 < a < 1"| E["Flip inequality sign when removing log"]
    D --> F["Step 3: Solve algebraic inequality"]
    E --> F
    F --> G["Step 4: Take intersection with Domain"]
```

### Example 1: Direct Same-Base Inequality (Easy)
Solve for $x$: $\log_3(2x + 1) < \log_3 5$.

**Idea / Strategy:** First find the domain so the logarithm is defined. Since the base $3 > 1$, preserve the inequality sign when dropping $\log_3$, then intersect with the domain.

**Step 1: Check existence (domain)**
The argument of $\log_3(2x + 1)$ must be strictly positive:

$$
2x + 1 > 0 \implies x > -\frac{1}{2}
$$

**Step 2: Solve the inequality**
Since the base is $3 > 1$, the inequality sign stays the same:

$$
2x + 1 < 5 \implies 2x < 4 \implies x < 2
$$

**Step 3: Intersect with the domain**
Combining $x > -\frac{1}{2}$ and $x < 2$ gives:

$$
x \in \left(-\frac{1}{2}, 2\right)
$$

### Example 2: Combining Logarithms with Reciprocal Bases (Medium)
Solve for $x$: $\log_3\big((x + 2)(x + 4)\big) + \log_{1/3}(x + 2) < \frac{1}{2}\log_3 7$ (note: as solved in the standard coaching text, the right-hand side is taken as $\log_3 7$).

**Idea / Strategy:** Check the domain of every logarithmic term first. Convert $\log_{1/3}(x + 2)$ to base $3$ using the base-power formula $\log_{a^k} m = \frac{1}{k}\log_a m$, combine the logarithms on the left, and drop $\log_3$.

**Step 1: Check existence (domain)**
Both arguments must be strictly positive:
1. $(x + 2)(x + 4) > 0 \implies x < -4$ or $x > -2$
2. $x + 2 > 0 \implies x > -2$

The intersection of these domain conditions is:

$$
x > -2
$$

**Step 2: Simplify to a single base-$3$ logarithm**
Using $\log_{1/3}(x + 2) = \log_{3^{-1}}(x + 2) = -\log_3(x + 2)$:

$$
\log_3\big((x + 2)(x + 4)\big) - \log_3(x + 2) < \log_3 7
$$

Using $\log_3 m - \log_3 n = \log_3\left(\frac{m}{n}\right)$ (valid since $x + 2 > 0$):

$$
\log_3(x + 4) < \log_3 7
$$

**Step 3: Solve and intersect with the domain**
Since the base $3 > 1$, the inequality sign is preserved:

$$
x + 4 < 7 \implies x < 3
$$

Intersecting $x < 3$ with the domain $x > -2$:

$$
-2 < x < 3 \implies x \in (-2, 3)
$$

---

## Quadratic and Substitution-Based Logarithmic Inequalities

Many JEE problems disguise a quadratic inequality inside logarithms either by placing $x$ in both the base and exponent, or by repeating $\log_a x$ in multiple terms. The standard technique is:
1. Enforce the domain ($x > 0$, etc.).
2. Take $\log$ of both sides (if $x$ is in the base and exponent) or substitute $u = \log_a x$.
3. Solve the resulting quadratic inequality for $u$, then convert back to $x$.

### Example 3: Variable in Both Base and Exponent (Medium)
Solve for $x$: $x^{\log_5 x} > 5$.

**Idea / Strategy:** Because $\log_5 x$ is in the exponent, take $\log_5$ on both sides (base $5 > 1$, so the inequality sign is preserved) to turn the left-hand side into $(\log_5 x)^2$.

**Step 1: Check existence (domain)**
For $\log_5 x$ to exist, we must have:

$$
x > 0
$$

**Step 2: Take $\log_5$ on both sides**
Since $5 > 1$, applying $\log_5$ preserves the $>$ sign:

$$
\log_5\left(x^{\log_5 x}\right) > \log_5 5
$$

$$
\log_5 x \cdot \log_5 x > 1 \implies (\log_5 x)^2 - 1 > 0
$$

**Step 3: Factor and solve for $\log_5 x$**

$$
(\log_5 x - 1)(\log_5 x + 1) > 0
$$

$$
\implies \log_5 x < -1 \quad \text{or} \quad \log_5 x > 1
$$

**Step 4: Convert back to $x$ and intersect with domain**
Since base $5 > 1$:
- $\log_5 x > 1 \implies x > 5^1 = 5$
- $\log_5 x < -1 \implies 0 < x < 5^{-1} = \frac{1}{5}$ (using $x > 0$)

Combining both intervals:

$$
x \in \left(0, \frac{1}{5}\right) \cup (5, \infty)
$$

### Example 4: Quadratic Inequality via Substitution (Medium-Hard)
Solve for $x$: $(\log_{10} 100x)^2 + (\log_{10} 10x)^2 + \log_{10} x \le 14$.

**Idea / Strategy:** Expand $\log_{10}(100x)$ and $\log_{10}(10x)$ into constants plus $\log_{10} x$, substitute $u = \log_{10} x$, and solve the quadratic inequality in $u$.

**Step 1: Check existence (domain)**
For $\log_{10} x$, $\log_{10}(10x)$, and $\log_{10}(100x)$ to exist:

$$
x > 0
$$

**Step 2: Substitute $u = \log_{10} x$**
Notice that:

$$
\log_{10}(100x) = \log_{10} 100 + \log_{10} x = 2 + u
$$

$$
\log_{10}(10x) = \log_{10} 10 + \log_{10} x = 1 + u
$$

Substituting into the inequality:

$$
(2 + u)^2 + (1 + u)^2 + u \le 14
$$

$$
(u^2 + 4u + 4) + (u^2 + 2u + 1) + u \le 14
$$

$$
2u^2 + 7u - 9 \le 0
$$

**Step 3: Factor the quadratic**

$$
2u^2 + 9u - 2u - 9 \le 0
$$

$$
u(2u + 9) - 1(2u + 9) \le 0 \implies (2u + 9)(u - 1) \le 0
$$

Thus, $u$ lies between the roots $-\frac{9}{2}$ and $1$:

$$
-\frac{9}{2} \le u \le 1
$$

**Step 4: Convert back to $x$**

$$
-\frac{9}{2} \le \log_{10} x \le 1
$$

Since base $10 > 1$, raising $10$ to each part preserves the inequality:

$$
10^{-9/2} \le x \le 10
$$

(All values in $[10^{-9/2}, 10]$ satisfy $x > 0$.)

---

## Nested Logarithms and Rational Logarithmic Inequalities

When logarithms are nested inside one another or appear in both numerator and denominator domain checks become multi-layered. Never skip a layer: every inner expression must keep all outer logarithms valid.

### Example 5: Nested Logarithmic Inequality (JEE Level)
Solve for $x$: $\log_{1/3}\big(\log_4(x^2 - 5)\big) > 0$.

**Idea / Strategy:** List the domain conditions for **both** the outer $\log_{1/3}$ and the inner $\log_4$. Then peel off the logarithms from the outside in, flipping the inequality sign when removing $\log_{1/3}$ (base $< 1$) and keeping it when removing $\log_4$ (base $> 1$).

**Step 1: Check existence (domain)**
1. For $\log_{1/3}(\log_4(x^2 - 5))$ to exist, its argument must be positive:
   

$$
\log_4(x^2 - 5) > 0 \implies x^2 - 5 > 4^0 = 1 \implies x^2 - 6 > 0
$$

   

$$
(x - \sqrt{6})(x + \sqrt{6}) > 0 \implies x \in (-\infty, -\sqrt{6}) \cup (\sqrt{6}, \infty) \quad \text{--- (i)}
$$

2. For $\log_4(x^2 - 5)$ to exist, its argument must be positive:
   

$$
x^2 - 5 > 0 \implies x \in (-\infty, -\sqrt{5}) \cup (\sqrt{5}, \infty) \quad \text{--- (ii)}
$$

**Step 2: Solve the inequality from outside in**

$$
\log_{1/3}\big(\log_4(x^2 - 5)\big) > 0
$$

Since the outer base $\frac{1}{3} \in (0, 1)$, removing $\log_{1/3}$ reverses the inequality sign:

$$
\log_4(x^2 - 5) < \left(\frac{1}{3}\right)^0 = 1
$$

Now the base $4 > 1$, so removing $\log_4$ preserves the inequality sign:

$$
x^2 - 5 < 4^1 = 4 \implies x^2 - 9 < 0 \implies (x - 3)(x + 3) < 0
$$

$$
x \in (-3, 3) \quad \text{--- (iii)}
$$

**Step 3: Intersect (i), (ii), and (iii)**
Taking the intersection of all three intervals:

$$
x \in (-3, -\sqrt{6}) \cup (\sqrt{6}, 3)
$$

### Example 6: Ratio of Two Logarithms (JEE Level)
Solve for $x$: $\dfrac{\log_2(4x^2 - x - 1)}{\log_2(x^2 + 1)} > 1$.

**Idea / Strategy:** Check that the denominator is non-zero and the numerator's argument is positive. Notice that for $x \neq 0$, $x^2 + 1 > 1$, so $\log_2(x^2 + 1) > 0$ (both base and argument are $> 1$). Because the denominator is strictly positive, we can multiply both sides by $\log_2(x^2 + 1)$ without flipping the inequality sign!

**Step 1: Check existence (domain)**
1. Denominator non-zero: $\log_2(x^2 + 1) \neq 0 \implies x^2 + 1 \neq 1 \implies x \neq 0$.
2. Numerator argument positive: $4x^2 - x - 1 > 0$.

**Step 2: Clear the denominator safely**
For all $x \neq 0$, we have $x^2 + 1 > 1$. Since the base $2 > 1$, $\log_2(x^2 + 1) > 0$ (positive). Multiplying both sides by $\log_2(x^2 + 1)$ preserves the $>$ sign:

$$
\log_2(4x^2 - x - 1) > \log_2(x^2 + 1)
$$

$$
\log_2(4x^2 - x - 1) - \log_2(x^2 + 1) > 0
$$

$$
\log_2\left(\frac{4x^2 - x - 1}{x^2 + 1}\right) > 0
$$

**Step 3: Remove $\log_2$ and solve the quadratic inequality**
Since base $2 > 1$:

$$
\frac{4x^2 - x - 1}{x^2 + 1} > 2^0 = 1
$$

Since $x^2 + 1 > 0$:

$$
4x^2 - x - 1 > x^2 + 1 \implies 3x^2 - x - 2 > 0
$$

$$
3x^2 - 3x + 2x - 2 > 0 \implies 3x(x - 1) + 2(x - 1) > 0
$$

$$
(x - 1)(3x + 2) > 0 \implies x < -\frac{2}{3} \quad \text{or} \quad x > 1
$$

**Step 4: Verify domain conditions**
For $x \in (-\infty, -2/3) \cup (1, \infty)$:
- $x \neq 0$ is satisfied.
- Since $4x^2 - x - 1 > x^2 + 1 > 1 > 0$, the condition $4x^2 - x - 1 > 0$ is automatically satisfied.

Hence:

$$
x \in \left(-\infty, -\frac{2}{3}\right) \cup (1, \infty)
$$

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| Graph of $y = \log_a x$ | Passes through $(1, 0)$; increasing if $a > 1$, decreasing if $0 < a < 1$ | $x > 0$, $a > 0$, $a \neq 1$ |
| Sign of $\log_a N$ | $\log_a N > 0$ if $a, N$ on same side of $1$; $< 0$ if on opposite sides | $N > 0$, $a > 0$, $a \neq 1$ |
| Same-base comparison | $\log_a x < \log_a y \iff x < y$ (if $a > 1$) or $x > y$ (if $0 < a < 1$) | $x > 0$, $y > 0$ |
| Constant bound ($a > 1$) | $\log_a x < p \implies 0 < x < a^p$; $\log_a x > p \implies x > a^p$ | $a > 1$, $x > 0$ |
| Constant bound ($0 < a < 1$) | $\log_a x < p \implies x > a^p$; $\log_a x > p \implies 0 < x < a^p$ | $0 < a < 1$, $x > 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the lower bound $0 < x$ when $a > 1$**:
   - **Wrong:** $\log_2(x - 1) < 3 \implies x - 1 < 8 \implies x < 9$.
   - **Right:** You must also enforce $x - 1 > 0$, giving $0 < x - 1 < 8 \implies x \in (1, 9)$.

2. **Not flipping the sign for fractional bases ($0 < a < 1$)**:
   - **Wrong:** $\log_{1/2} x > -2 \implies x > (1/2)^{-2} = 4$.
   - **Right:** Base $\frac{1}{2} \in (0, 1)$ reverses the inequality, and domain requires $x > 0$, giving $0 < x < 4$.

3. **Cross-multiplying a logarithmic denominator without checking its sign**:
   - **Wrong:** Assuming $\frac{\log_2 A}{\log_2 B} > 1 \implies \log_2 A > \log_2 B$ for all $B > 0$.
   - **Right:** If $0 < B < 1$, then $\log_2 B < 0$, which flips the inequality! Always check whether the denominator is positive, negative, or changes sign (or bring $1$ to the LHS and use the wavy-curve method).

---

## Quick Check (Try It Yourself)

1. Determine whether $\log_{0.3}(0.09)$ and $\log_{0.3}(5)$ are positive or negative, without using a calculator.

<details>
<summary>Show Answer & Explanation</summary>

- For $\log_{0.3}(0.09)$: Both the base $0.3$ and the argument $0.09$ lie in $(0, 1)$ (on the **same side of unity $1$**), so $\log_{0.3}(0.09) > 0$ (in fact, $0.3^2 = 0.09$, so it equals $2$).
- For $\log_{0.3}(5)$: The base $0.3 < 1$ and the argument $5 > 1$ lie on **opposite sides of unity $1$**, so $\log_{0.3}(5) < 0$.

</details>

2. Solve for $x$: $\log_{1/2}(3x - 2) > -1$.

<details>
<summary>Show Answer & Explanation</summary>

**Domain:** $3x - 2 > 0 \implies x > \frac{2}{3}$.

**Inequality:** Since the base $\frac{1}{2} \in (0, 1)$, the inequality sign flips when removing $\log_{1/2}$:
$$3x - 2 < \left(\frac{1}{2}\right)^{-1} = 2 \implies 3x < 4 \implies x < \frac{4}{3}$$

Intersecting with $x > \frac{2}{3}$ gives $x \in \left(\frac{2}{3}, \frac{4}{3}\right)$.

</details>

3. Solve for $x$: $\log_2\big(\log_{1/3}(x - 1)\big) > 0$.

<details>
<summary>Show Answer & Explanation</summary>

**Domain:**
1. $x - 1 > 0 \implies x > 1$
2. $\log_{1/3}(x - 1) > 0 \implies 0 < x - 1 < \left(\frac{1}{3}\right)^0 = 1 \implies 1 < x < 2$

**Inequality:** Since outer base $2 > 1$:
$$\log_{1/3}(x - 1) > 2^0 = 1$$

Since inner base $\frac{1}{3} \in (0, 1)$, the sign flips:
$$0 < x - 1 < \left(\frac{1}{3}\right)^1 = \frac{1}{3} \implies 1 < x < \frac{4}{3}$$

Intersecting with the domain $1 < x < 2$ gives $x \in \left(1, \frac{4}{3}\right)$.

</details>

