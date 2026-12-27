# Functional Equations and Derivative Limit Problems

## Introduction

In JEE Main and JEE Advanced, calculus questions rarely ask you to just differentiate a formula you can already see. Instead, they often hide the function $f(x)$ inside a **limit expression**, an **inequality**, or a **functional equation** such as $2f(x+y) + f(x-y) = 3f(x) + 3f(y) + 2xy$. Your job is to recover $f'(x)$ or $f(x)$ directly from the definition of the derivative.

![Visual representation of the derivative as the slope of a tangent line on a two-dimensional curve](assets/derivative-tangent-slope.webp)
*Figure: Geometrical meaning of the derivative: the tangent line captures the instantaneous slope of the curve at a point.*

Think of the derivative as a **microscope** on a curve. Even if you do not know the formula for $f(x)$, knowing how $f(x+h) - f(x)$ behaves for tiny steps $h$ tells you the exact slope $f'(x)$ at every point and once you know the slope everywhere plus one starting value (a boundary condition), you can reconstruct the entire function.

**Prerequisites:**
- Basic evaluation of limits (including $\lim_{x \to 0} \frac{\sin x}{x} = 1$ and $\lim_{h \to 0} \frac{\ln(1+h)}{h} = 1$).
- Left-hand derivative (LHD) and right-hand derivative (RHD) at a point $x = a$.
- Basic indefinite integration ($\int x^n \, dx$, $\int \frac{1}{x} \, dx$).

---

## Derivative Limit Identities and Difference Quotients

The derivative of a function $f(x)$ at a point $x$ is defined as the limiting slope of the secant line joining $(x, f(x))$ and a nearby point:

![Diagram showing secant lines through a fixed point on a curve approaching the tangent line in the limit](content/jee/mathematics/differentiation/assets/lim-secant.webp)
*Figure: As the second point approaches the point of tangency, the secant lines converge to the tangent line whose slope is the derivative.*

$$
f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}
$$

Equivalently, setting $y = x + h$ (so $y \to x$ as $h \to 0$) gives the two-point **derivative limit identity**:

$$
\lim_{y \to x} \frac{f(x) - f(y)}{x - y} = f'(x)
$$

**Why this matters:** When a JEE limit problem has $0/0$ form involving $f(a + \alpha h) - f(a + \beta h)$ as $h \to 0$, you do **not** know $f(x)$ explicitly, so you cannot expand it. Instead, you **add and subtract $f(a)$** in the numerator to split the expression into standard difference quotients at $x = a$:

$$
\lim_{h \to 0} \frac{f(a + \alpha h) - f(a + \beta h)}{h} = \lim_{h \to 0} \left[ \alpha \cdot \frac{f(a + \alpha h) - f(a)}{\alpha h} - \beta \cdot \frac{f(a + \beta h) - f(a)}{\beta h} \right] = (\alpha - \beta) f'(a)
$$

Note that this step requires $f$ to be differentiable at $x = a$ (so both the left-hand and right-hand limits equal $f'(a)$).

### Example 1: Evaluating a Shifted Difference Quotient at $x = 0$

Let $f$ be differentiable at $x = 0$ and $f'(0) = 1$. Find the value of $\lim_{h \to 0} \frac{f(h) - f(-2h)}{h}$.

**Idea / Strategy:** Add and subtract $f(0)$ in the numerator so each part matches the definition of $f'(0) = \lim_{t \to 0} \frac{f(0 + t) - f(0)}{t}$.

1. Rewrite the numerator by inserting $-f(0) + f(0)$:

$$
L = \lim_{h \to 0} \frac{f(h) - f(0) - \bigl(f(-2h) - f(0)\bigr)}{h}
$$

2. Split into two limits and adjust the denominator of the second term to match the input shift $-2h$:

$$
L = \lim_{h \to 0} \frac{f(0 + h) - f(0)}{h} + \lim_{h \to 0} \frac{2\bigl(f(0 - 2h) - f(0)\bigr)}{-2h}
$$

3. Since $f$ is differentiable at $x = 0$, both limits exist and equal $f'(0)$:

$$
L = f'(0) + 2f'(0) = 3f'(0)
$$

4. Substitute $f'(0) = 1$:

$$
L = 3(1) = 3
$$

### Example 2: Finding $|f'(3)|$ from a Trigonometric-Shifted Limit

If $\lim_{x \to 0} \frac{f(3 - \sin x) - f(3 + x)}{x} = 8$ (assuming $f$ is differentiable at $x = 3$), find $|f'(3)|$.

**Idea / Strategy:** Add and subtract $f(3)$ in the numerator, then match each shifted difference with its exact step size ($-\sin x$ and $x$).

1. Rewrite the limit by adding and subtracting $f(3)$:

$$
\lim_{x \to 0} \frac{\bigl(f(3 - \sin x) - f(3)\bigr) - \bigl(f(3 + x) - f(3)\bigr)}{x} = 8
$$

2. Split the fraction into two terms:

$$
\lim_{x \to 0} \left[ \frac{f(3 - \sin x) - f(3)}{-\sin x} \cdot \left(-\frac{\sin x}{x}\right) - \frac{f(3 + x) - f(3)}{x} \right] = 8
$$

3. As $x \to 0$, we have $-\sin x \to 0$ and $\lim_{x \to 0} \frac{\sin x}{x} = 1$. Using differentiability at $x = 3$:

$$
f'(3) \cdot (-1) - f'(3) = 8
$$

4. Solve for $f'(3)$ and take the absolute value:

$$
-2f'(3) = 8 \implies f'(3) = -4 \implies |f'(3)| = 4
$$

---

## Functional Inequalities and Squeeze-to-Derivative Problems

Sometimes a problem gives an **inequality** for $f(x) - f(y)$ instead of an equation. You can still extract the exact derivative $f'(x)$ using two key techniques:

1. **Power-bound squeeze ($|f(x) - f(y)| \le C |x - y|^p$ with $p > 1$):**
   Replace $y$ with $x$ and $x$ with $x + h$ ($h \ne 0$). Dividing both sides by $|h|$ gives:

$$
\left| \frac{f(x + h) - f(x)}{h} \right| \le C |h|^{p - 1}
$$

   Because $p > 1$, $|h|^{p-1} \to 0$ as $h \to 0$. Therefore $|f'(x)| \le 0$, which forces $f'(x) = 0$ for all $x$, meaning $f(x)$ is a **constant function**.

2. **Two-sided inequality ($f(x) - f(y) \ge \phi(x, y)$):**
   Substitute $x = y + h$ (with $h > 0$) to get a **lower bound** on $f'(y)$, and then substitute $y = x + h$ (with $h > 0$) to get an **upper bound** on $f'(x)$. When both bounds match, $f'(x)$ is uniquely pinned down!

### Example 3: Proving a Function Is Constant from a Cubic Bound

Let $f: \mathbb{R} \to \mathbb{R}$ be a differentiable function such that $|f(x) - f(y)| \le |x - y|^3$ for all $x, y \in \mathbb{R}$. If $f(10) = 100$, find $f(20)$.

**Idea / Strategy:** Set $x \to x + h$ and $y \to x$, divide by $|h|$, and take the limit $h \to 0$ to trap $|f'(x)| \le 0$.

1. Replace $x$ by $x + h$ and $y$ by $x$ (with $h \ne 0$):

$$
|f(x + h) - f(x)| \le |h|^3
$$

2. Divide both sides by $|h| > 0$:

$$
\left| \frac{f(x + h) - f(x)}{h} \right| \le |h|^2
$$

3. Take the limit as $h \to 0$. Since $f$ is differentiable on $\mathbb{R}$:

$$
|f'(x)| \le \lim_{h \to 0} |h|^2 = 0
$$

4. Since $|f'(x)| \ge 0$ always, we must have $f'(x) = 0$ for all $x \in \mathbb{R}$. Thus $f(x)$ is a constant function.
5. Using the given condition $f(10) = 100$:

$$
f(x) = 100 \quad \forall x \in \mathbb{R} \implies f(20) = 100
$$

### Example 4: Pinning Down $f'(x)$ via Two-Sided Derivative Inequalities

A derivable function $f: \mathbb{R}^+ \to \mathbb{R}$ satisfies $f(x) - f(y) \ge \ln\left(\frac{x}{y}\right) + x - y$ for every $x, y \in \mathbb{R}^+$. If $g$ denotes the derivative of $f$, compute $\sum_{n=1}^{100} g\left(\frac{1}{n}\right)$.

**Idea / Strategy:** Use the inequality twice once with $x = y + h$ ($h > 0$) and once with $y = x + h$ ($h > 0$) to obtain both $f'(x) \ge \frac{1}{x} + 1$ and $f'(x) \le \frac{1}{x} + 1$.

1. **Lower bound:** Let $x = y + h$ with $h > 0$ (so $y + h \in \mathbb{R}^+$). Then:

$$
f(y + h) - f(y) \ge \ln(y + h) - \ln y + h
$$

   Divide by $h > 0$ and take $\lim_{h \to 0^+}$:

$$
\lim_{h \to 0^+} \frac{f(y + h) - f(y)}{h} \ge \lim_{h \to 0^+} \frac{\ln(y + h) - \ln y}{h} + 1
$$

   Since $f$ is derivable on $\mathbb{R}^+$ and $\frac{d}{dy}(\ln y) = \frac{1}{y}$:

$$
f'(y) \ge \frac{1}{y} + 1 \quad \text{--- (i)}
$$

2. **Upper bound:** Now put $y = x + h$ with $h > 0$ in the original inequality:

$$
f(x) - f(x + h) \ge \ln x - \ln(x + h) - h
$$

   Multiply by $-1$ (which reverses the inequality sign):

$$
f(x + h) - f(x) \le \ln(x + h) - \ln x + h
$$

   Divide by $h > 0$ and take $\lim_{h \to 0^+}$:

$$
\lim_{h \to 0^+} \frac{f(x + h) - f(x)}{h} \le \lim_{h \to 0^+} \frac{\ln(x + h) - \ln x}{h} + 1
$$

$$
f'(x) \le \frac{1}{x} + 1 \quad \text{--- (ii)}
$$

3. **Combine (i) and (ii):** For every $x \in \mathbb{R}^+$, we have $\frac{1}{x} + 1 \le f'(x) \le \frac{1}{x} + 1$, so:

$$
g(x) = f'(x) = \frac{1}{x} + 1
$$

4. **Evaluate the sum:** For $x = \frac{1}{n}$, we get $g\left(\frac{1}{n}\right) = n + 1$. Therefore:

$$
\sum_{n=1}^{100} g\left(\frac{1}{n}\right) = \sum_{n=1}^{100} (n + 1) = \frac{100 \times 101}{2} + 100 = 5050 + 100 = 5150
$$

---

## The Five-Step Method for Solving Functional Equations

When a differentiable function satisfies a functional equation (relating $f(x+y)$, $f(x-y)$, $f(x)$, and $f(y)$), follow this systematic five-step procedure:

```mermaid
flowchart TD
    A["Step 1: Write f'(x) = lim (h -> 0) [f(x+h) - f(x)] / h"] --> B["Step 2: Manipulate f(x+h) - f(x) to apply the functional rule"]
    B --> C["Step 3: Simplify RHS to get f'(x) (in terms of x and constants)"]
    C --> D["Step 4: Integrate f'(x) (or solve the DE) to get f(x) + C"]
    D --> E["Step 5: Use boundary conditions (e.g., f(0), f'(0)) to find C"]
```

**Alternative shortcut (Partial Differentiation):** Because $f$ is differentiable and the identity holds for all $x, y \in \mathbb{R}$, you can also differentiate the functional equation with respect to $y$ (treating $x$ as a constant) and then set $y = 0$. Always remember to find $f(0)$ directly from the original equation by setting $x = y = 0$ so you can determine the constant of integration!

### Example 5: Determining $f(x)$ from a Mixed Functional Equation

Let $f(x)$ be a differentiable function such that $2f(x + y) + f(x - y) = 3f(x) + 3f(y) + 2xy$ for all $x, y \in \mathbb{R}$, and $f'(0) = 0$. Find $f(10) + f'(10)$.

**Idea / Strategy:** Find $f(0)$ by setting $x = y = 0$, differentiate with respect to $y$ (keeping $x$ constant), set $y = 0$ to get $f'(x)$, and integrate with the boundary condition $f(0) = 0$.

1. **Find the boundary value $f(0)$:** Put $x = 0$ and $y = 0$ in the given equation:

$$
2f(0) + f(0) = 3f(0) + 3f(0) + 0 \implies 3f(0) = 6f(0) \implies f(0) = 0
$$

2. **Differentiate with respect to $y$** (treating $x$ as a constant):

$$
2f'(x + y) - f'(x - y) = 3f'(y) + 2x
$$

   *(Note the minus sign on $f'(x - y)$ from the chain rule: $\frac{\partial}{\partial y}(x - y) = -1$.)*

3. **Set $y = 0$** to isolate $f'(x)$:

$$
2f'(x) - f'(x) = 3f'(0) + 2x
$$

   Since $f'(0) = 0$, this simplifies to:

$$
f'(x) = 2x
$$

4. **Integrate $f'(x)$** to recover $f(x)$:

$$
f(x) = \int 2x \, dx = x^2 + \lambda
$$

5. **Apply the boundary condition $f(0) = 0$:**

$$
0^2 + \lambda = 0 \implies \lambda = 0 \implies f(x) = x^2
$$

6. **Compute $f(10) + f'(10)$:**

$$
f(10) = 10^2 = 100, \qquad f'(10) = 2(10) = 20
$$

$$
f(10) + f'(10) = 100 + 20 = 120
$$

---

## Implicit Relations and Piecewise Differentiability

Sometimes a relation between $x$ and $y$ involves $|y|$, which hides a piecewise definition of $y = f(x)$. To test continuity and differentiability:

1. **Split into cases** based on the sign of $y$ ($y \ge 0$ and $y < 0$).
2. **Solve for $y$ in terms of $x$** in each case, and translate the condition on $y$ into a domain condition on $x$.
3. **Check continuity and differentiability** at the boundary point where the pieces meet by comparing $\text{LHL}$, $\text{RHL}$, $f(a)$, and $\text{LHD}$ vs $\text{RHD}$.

### Example 6: Checking Differentiability of an Implicit Absolute-Value Relation

If $2x + 3|y| = 4y$, determine the continuity and differentiability of $y = f(x)$ on $\mathbb{R}$.

**Idea / Strategy:** Eliminate $|y|$ by splitting into $y \ge 0$ and $y < 0$, write $y = f(x)$ explicitly as a piecewise function, and compare LHD and RHD at $x = 0$.

1. **Case 1 ($y \ge 0$):** Here $|y| = y$, so:

$$
2x + 3y = 4y \implies y = 2x
$$

   Since $y \ge 0$, we need $2x \ge 0$, which means $x \ge 0$.

2. **Case 2 ($y < 0$):** Here $|y| = -y$, so:

$$
2x - 3y = 4y \implies 7y = 2x \implies y = \frac{2x}{7}
$$

   Since $y < 0$, we need $\frac{2x}{7} < 0$, which means $x < 0$.

3. **Write $y = f(x)$ explicitly:**

$$
f(x) = \begin{cases} 2x, & x \ge 0 \\ \frac{2x}{7}, & x < 0 \end{cases}
$$

4. **Check continuity at $x = 0$:**
   - $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} \frac{2x}{7} = 0$
   - $\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} 2x = 0$
   - $f(0) = 2(0) = 0$
   Since $\text{LHL} = \text{RHL} = f(0) = 0$, $f(x)$ is **continuous everywhere** (including at $x = 0$).

5. **Check differentiability at $x = 0$:**
   - For $x < 0$ and $x > 0$, $f(x)$ is linear, hence differentiable everywhere except possibly at $x = 0$.
   - At $x = 0$:

$$
\text{LHD} = \lim_{h \to 0^+} \frac{f(0 - h) - f(0)}{-h} = \lim_{h \to 0^+} \frac{\frac{-2h}{7} - 0}{-h} = \frac{2}{7}
$$

$$
\text{RHD} = \lim_{h \to 0^+} \frac{f(0 + h) - f(0)}{h} = \lim_{h \to 0^+} \frac{2h - 0}{h} = 2
$$

   Since $\text{LHD} = \frac{2}{7} \ne 2 = \text{RHD}$, $f(x)$ is **continuous everywhere, but non-differentiable at exactly one point ($x = 0$)**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Derivative as a two-point limit | $\lim_{y \to x} \frac{f(x) - f(y)}{x - y} = f'(x)$ | $f$ differentiable at $x$ |
| First-principle definition | $f'(x) = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$ | Limit exists and is finite |
| Shifted difference quotient | $\lim_{h \to 0} \frac{f(a + \alpha h) - f(a + \beta h)}{h} = (\alpha - \beta)f'(a)$ | $f$ differentiable at $x = a$ |
| Higher-order Lipschitz bound | $|f(x) - f(y)| \le C|x - y|^p \implies f'(x) = 0$ | $p > 1$ and $f$ differentiable |
| Functional equation recovery | Find $f'(x)$ via limit or $\frac{\partial}{\partial y}\big|_{y=0}$, then integrate | Use $f(0)$ or $f'(0)$ for constant $C$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming $|f(x) - f(y)| \le |x - y|$ (power $p = 1$) forces $f(x)$ to be constant.
   **Right:** Dividing by $|h|$ gives $\left|\frac{f(x+h)-f(x)}{h}\right| \le 1$, which only bounds $|f'(x)| \le 1$. You need an exponent $p > 1$ (like $|x-y|^2$ or $|x-y|^3$) so that $|h|^{p-1} \to 0$.

2. **Wrong:** Forgetting to flip the inequality when multiplying by $-1$ in $f(x) - f(x+h) \ge \dots$, or dividing by $h$ without checking the sign of $h$.
   **Right:** Always take $h > 0$ when dividing an inequality by $h$ so the inequality direction stays intact, and explicitly reverse the inequality when multiplying by $-1$.

3. **Wrong:** Integrating $f'(x)$ in a functional equation and forgetting the constant of integration $\lambda$ (or assuming $f(0) = 0$ without checking).
   **Right:** Always plug $x = y = 0$ into the original functional equation to prove the value of $f(0)$, then solve for $\lambda$.

4. **Wrong:** Assuming an absolute-value relation like $2x + 3|y| = 4y$ must be discontinuous at $x = 0$.
   **Right:** Check both $\text{LHL}$ and $\text{RHL}$ first; here both pieces meet at $(0, 0)$ with different slopes ($\frac{2}{7}$ and $2$), creating a sharp corner continuous, but non-differentiable at $x = 0$.

---

## Quick Check (Try It Yourself)

1. Let $f$ be differentiable at $x = 2$ with $f'(2) = 5$. Evaluate $\lim_{h \to 0} \frac{f(2 + 3h) - f(2 - h)}{h}$.

<details>
<summary>Show Answer & Explanation</summary>

Add and subtract $f(2)$ in the numerator:

$$\lim_{h \to 0} \frac{\bigl(f(2 + 3h) - f(2)\bigr) - \bigl(f(2 - h) - f(2)\bigr)}{h} = \lim_{h \to 0} \left[ 3 \cdot \frac{f(2 + 3h) - f(2)}{3h} + \frac{f(2 - h) - f(2)}{-h} \right]$$

Since $f$ is differentiable at $x = 2$, this equals $3f'(2) + f'(2) = 4f'(2) = 4(5) = 20$.

</details>

2. Let $f: \mathbb{R} \to \mathbb{R}$ be a differentiable function satisfying $|f(x) - f(y)| \le 4|x - y|^2$ for all $x, y \in \mathbb{R}$. If $f(1) = 7$, find $f(100)$.

<details>
<summary>Show Answer & Explanation</summary>

Set $x \to x + h$ and $y \to x$ ($h \ne 0$), then divide by $|h|$:

$$\left| \frac{f(x + h) - f(x)}{h} \right| \le 4|h|$$

Taking $h \to 0$ gives $|f'(x)| \le 0 \implies f'(x) = 0$ for all $x \in \mathbb{R}$. Thus $f(x)$ is constant, so $f(100) = f(1) = 7$.

</details>

3. If $x + 2|y| = 3y$, at how many points is $y = f(x)$ non-differentiable?

<details>
<summary>Show Answer & Explanation</summary>

Split into two cases:
- For $y \ge 0$: $x + 2y = 3y \implies y = x$ (valid for $x \ge 0$).
- For $y < 0$: $x - 2y = 3y \implies y = \frac{x}{5}$ (valid for $x < 0$).

At $x = 0$, $\text{LHL} = \text{RHL} = f(0) = 0$ (continuous), while $\text{LHD} = \frac{1}{5} \ne 1 = \text{RHD}$. Thus $y = f(x)$ is non-differentiable at **one point** ($x = 0$).

</details>

