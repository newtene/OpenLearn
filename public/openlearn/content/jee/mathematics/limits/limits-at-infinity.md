# Limits at Infinity

## Introduction

When we study a function $f(x)$, we often want to know what happens as $x$ approaches a finite number $a$. Just as important, however, is understanding **end behavior**: what happens to $f(x)$ when $x$ grows without bound ($x \to \infty$)? In calculus and JEE Mathematics, limits at infinity tell us whether a rational function settles down toward a steady horizontal value, blows up, or approaches a slant line.

Think of it like zooming out on a map. Up close, a function such as $\frac{x^2 + x + 1}{3x^2 + 2x - 5}$ has bumps, roots, and vertical jumps. As you zoom out further and further ($x \to \infty$), the smaller terms ($x$, $1$, $2x$, $-5$) become negligible compared to $x^2$, and the graph flattens toward a single horizontal line.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Basic algebraic simplification of polynomials and rational expressions.
- The **Fundamental Theorems on Limits** (Sum, Difference, Product, Quotient, and Constant Multiple rules, provided individual limits exist finitely and the denominator's limit is non-zero).
- Recognizing **indeterminate forms** such as $\frac{\infty}{\infty}$ and $\infty - \infty$.

---

## Understanding $x \to \infty$ and Indeterminate Forms

In mathematics, **infinity ($\infty$) is a symbol, not a number**. You cannot plot $\infty$ on a number line, and it does not obey the ordinary laws of elementary algebra. For instance, while $\infty + \infty \to \infty$ and $\infty \times \infty \to \infty$, expressions like $\frac{\infty}{\infty}$ and $\infty - \infty$ are **indeterminate forms**: you cannot tell their value just by looking at the form alone.

![Graph showing a function approaching a horizontal asymptote as x grows toward infinity](assets/limit-at-infinity-graph.webp)
*Figure: As x increases without bound, the function values settle closer and closer to a finite horizontal limit.*

When $x \to \infty$, the reciprocal $\frac{1}{x}$ shrinks closer and closer to $0$:

$$
\lim_{x \to \infty} \frac{1}{x} = 0
$$

More generally, for any positive integer $k \ge 1$ and any constant $c$:

$$
\lim_{x \to \infty} \frac{c}{x^k} = 0
$$

Why does this matter? Because whenever we have a polynomial or rational expression where $x \to \infty$, direct substitution gives $\frac{\infty}{\infty}$ or $\infty - \infty$. Our entire goal in this lesson is to rewrite the expression so that every $x$ appears in a denominator as $\frac{1}{x^k}$ (which vanishes as $x \to \infty$), or to transform the limit into a standard limit at $0$.

---

## Method 1: Dividing by the Greatest Power of $x$

### Intuition and Derivation

Suppose you want to evaluate the limit of a rational function $\frac{P(x)}{Q(x)}$ as $x \to \infty$, where both the numerator $P(x)$ and denominator $Q(x)$ grow toward $\infty$ (giving the $\frac{\infty}{\infty}$ indeterminate form).

**Idea:** Identify the highest power of $x$ present in the numerator and denominator let us call it $x^n$. Divide **every term** in both the numerator and the denominator by $x^n$ (valid because $x \to \infty$ implies $x \neq 0$).

After dividing by $x^n$:
1. The leading term(s) of degree $n$ become constants.
2. Every lower-degree term becomes a constant divided by a positive power of $x$, such as $\frac{c}{x}$ or $\frac{c}{x^2}$.
3. As $x \to \infty$, every term of the form $\frac{c}{x^k}$ ($k \ge 1$) approaches $0$.
4. Apply the Quotient Rule for limits (provided the denominator's limit is non-zero).

### Example 1: Evaluating a Rational Limit by Dividing by the Greatest Power of $x$

Evaluate:

$$
\lim_{x \to \infty} \frac{x^2 + x + 1}{3x^2 + 2x - 5}
$$

**Idea / Strategy:** Direct substitution as $x \to \infty$ yields the $\frac{\infty}{\infty}$ indeterminate form. The highest power of $x$ in both the numerator and denominator is $x^2$, so divide every term in the numerator and denominator by $x^2$.

**Step 1: Check the form and domain.**
As $x \to \infty$, both $x^2 + x + 1 \to \infty$ and $3x^2 + 2x - 5 \to \infty$, so the limit is of the $\frac{\infty}{\infty}$ form. For sufficiently large $x$, $3x^2 + 2x - 5 > 0$, so the denominator is non-zero.

**Step 2: Divide numerator and denominator by $x^2$.**
Since $x \to \infty$, we have $x \neq 0$ and $x^2 \neq 0$. Dividing every term by $x^2$:

$$
\lim_{x \to \infty} \frac{x^2 + x + 1}{3x^2 + 2x - 5} = \lim_{x \to \infty} \frac{\frac{x^2}{x^2} + \frac{x}{x^2} + \frac{1}{x^2}}{\frac{3x^2}{x^2} + \frac{2x}{x^2} - \frac{5}{x^2}}
$$

$$
= \lim_{x \to \infty} \frac{1 + \frac{1}{x} + \frac{1}{x^2}}{3 + \frac{2}{x} - \frac{5}{x^2}}
$$

**Step 3: Apply the limit as $x \to \infty$.**
Since $\lim_{x \to \infty} \frac{1}{x} = 0$ and $\lim_{x \to \infty} \frac{1}{x^2} = 0$, both the numerator and denominator approach finite limits, and the denominator's limit is $3 \neq 0$:

$$
= \frac{1 + 0 + 0}{3 + 0 - 0} = \frac{1}{3}
$$

---

## Method 2: Substituting $x = \frac{1}{y}$ and Taking $y \to 0$

![Graph of the reciprocal function y = 1/x approaching zero as x tends to infinity](assets/hyperbola-one-over-x-svg.webp)
*Figure: The reciprocal function y = 1/x approaches 0 as x grows toward infinity, motivating the substitution x = 1/y.*

### Intuition and Derivation

Sometimes it feels much more natural to evaluate a limit as a variable approaches $0$ rather than $\infty$. Since $\infty$ is not a number, we can convert any limit as $x \to \infty$ into a limit at $0$ using the substitution:

$$
x = \frac{1}{y}
$$

As $x \to \infty$, the variable $y = \frac{1}{x}$ approaches $0$ (specifically $y \to 0^+$). After substituting $x = \frac{1}{y}$, multiply the numerator and denominator by the highest power of $y$ in the denominators to clear all fractions, and then directly evaluate at $y \to 0$.

### Example 2: Evaluating the Rational Limit via Substitution $x = \frac{1}{y}$

Evaluate using the substitution method:

$$
\lim_{x \to \infty} \frac{x^2 + x + 1}{3x^2 + 2x - 5}
$$

**Idea / Strategy:** Confirm the $\frac{\infty}{\infty}$ form, substitute $x = \frac{1}{y}$ so that $y \to 0$, clear the complex fractions by multiplying numerator and denominator by $y^2$, and evaluate the resulting limit at $y = 0$.

**Step 1: Confirm the indeterminate form.**
As $x \to \infty$, the expression takes the $\frac{\infty}{\infty}$ form.

**Step 2: Substitute $x = \frac{1}{y}$.**
As $x \to \infty$, $y = \frac{1}{x} \to 0$:

$$
\lim_{x \to \infty} \frac{x^2 + x + 1}{3x^2 + 2x - 5} = \lim_{y \to 0} \frac{\left(\frac{1}{y}\right)^2 + \frac{1}{y} + 1}{3\left(\frac{1}{y}\right)^2 + 2\left(\frac{1}{y}\right) - 5}
$$

**Step 3: Clear the denominators inside the fraction.**
Multiply both the numerator and the denominator by $y^2$ (since $y \to 0$ means $y \neq 0$):

$$
= \lim_{y \to 0} \frac{1 + y + y^2}{3 + 2y - 5y^2}
$$

**Step 4: Evaluate the limit as $y \to 0$.**
Now the denominator approaches $3 \neq 0$, so we can substitute $y = 0$ directly:

$$
= \frac{1 + 0 + 0}{3 + 0 - 0} = \frac{1}{3}
$$

Both Method 1 and Method 2 produce the exact same result, $\frac{1}{3}$, and notice that the simplified expression $\frac{1 + y + y^2}{3 + 2y - 5y^2}$ is identical to $\frac{1 + \frac{1}{x} + \frac{1}{x^2}}{3 + \frac{2}{x} - \frac{5}{x^2}}$ with $y = \frac{1}{x}$.

---

## Handling $\infty - \infty$ Forms and Finding Unknown Constants

### Intuition and Strategy

In JEE problems, limits at infinity often appear as a difference of two terms that both tend to $\infty$, creating the **$\infty - \infty$ indeterminate form**. You **cannot** evaluate each term separately and subtract $\infty - \infty$.

Instead, follow this workflow:

```mermaid
flowchart TD
    A["Limit at infinity in infinity - infinity form"] --> B["Combine into a single fraction using a common denominator"]
    B --> C["Group like powers of x in the numerator"]
    C --> D["Divide numerator and denominator by highest power of x in denominator"]
    D --> E{"Is the limit given as a finite number L?"}
    E -- Yes --> F["Set coefficients of all positive powers of x in numerator to 0"]
    F --> G["Equate the remaining constant term ratio to L and solve"]
    E -- No --> H["Evaluate remaining terms as 1/x^k -> 0"]
```

Why must the coefficients of positive powers of $x$ be zero? Suppose after dividing by the highest power of $x$ in the denominator, the numerator still contains a term like $x(1 - a)$. As $x \to \infty$, $x(1 - a)$ will blow up to $+\infty$ or $-\infty$ **unless** its coefficient $(1 - a)$ is strictly equal to $0$.

### Example 3: Finding Unknown Constants from a Finite Limit at Infinity (JEE Level)

If

$$
\lim_{x \to \infty} \left(\frac{x^3 + 1}{x^2 + 1} - (ax + b)\right) = 2
$$

then find the values of $a$ and $b$.

**Idea / Strategy:** As $x \to \infty$, $\frac{x^3 + 1}{x^2 + 1} \to \infty$ and (for $a \neq 0$) $ax + b \to \infty$, giving an $\infty - \infty$ indeterminate form. Combine both terms over the common denominator $x^2 + 1$, simplify the numerator by grouping powers of $x$, divide by $x^2$, and force any positive-power $x$ term to have a zero coefficient so the limit can equal the finite value $2$.

**Step 1: Combine into a single fraction.**
Take $x^2 + 1$ as the common denominator (note $x^2 + 1 \ge 1 > 0$ for all real $x$, so the denominator is never zero):

$$
\lim_{x \to \infty} \left(\frac{x^3 + 1}{x^2 + 1} - (ax + b)\right) = \lim_{x \to \infty} \frac{(x^3 + 1) - (ax + b)(x^2 + 1)}{x^2 + 1}
$$

**Step 2: Expand and group like powers of $x$ in the numerator.**
First expand $(ax + b)(x^2 + 1) = ax^3 + bx^2 + ax + b$:

$$
= \lim_{x \to \infty} \frac{x^3 + 1 - (ax^3 + bx^2 + ax + b)}{x^2 + 1}
$$

Group terms by powers of $x$:

$$
= \lim_{x \to \infty} \frac{x^3(1 - a) - bx^2 - ax + (1 - b)}{x^2 + 1}
$$

**Step 3: Divide numerator and denominator by $x^2$.**
The highest power of $x$ in the denominator is $x^2$. Dividing every term in the numerator and denominator by $x^2$:

$$
= \lim_{x \to \infty} \frac{x(1 - a) - b - \frac{a}{x} + \frac{1 - b}{x^2}}{1 + \frac{1}{x^2}}
$$

**Step 4: Analyze the limit as $x \to \infty$.**
We are given that this limit equals $2$ (a finite number):

$$
\lim_{x \to \infty} \frac{x(1 - a) - b - \frac{a}{x} + \frac{1 - b}{x^2}}{1 + \frac{1}{x^2}} = 2
$$

As $x \to \infty$, the terms $-\frac{a}{x}$, $\frac{1 - b}{x^2}$, and $\frac{1}{x^2}$ all approach $0$, so the denominator approaches $1 + 0 = 1$.

However, the numerator has the term $x(1 - a)$. If $1 - a \neq 0$, then $x(1 - a) \to \pm\infty$, making the entire limit $\pm\infty$ instead of $2$. Therefore, for the limit to be finite, the coefficient of $x$ must be zero:

$$
1 - a = 0 \implies a = 1
$$

With $a = 1$, the $x(1 - a)$ term vanishes, and the remaining limit becomes:

$$
\frac{-b - 0 + 0}{1 + 0} = 2 \implies -b = 2 \implies b = -2
$$

Thus, $a = 1$ and $b = -2$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| Basic reciprocal limit | $\lim_{x \to \infty} \frac{c}{x^k} = 0$ | $c \in \mathbb{R}$, $k \ge 1$ |
| Method 1 (Greatest power) | Divide numerator & denominator by $x^n$ | $x^n$ is highest power of $x$; $x \neq 0$ |
| Method 2 (Substitution) | Put $x = \frac{1}{y}$ and take $y \to 0$ | $y \neq 0$ during simplification |
| $\infty - \infty$ form | Combine into one fraction, then divide by $x^n$ | Must be finite if limit $= L \in \mathbb{R}$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails & Right Approach |
| :--- | :--- |
| Treating $\infty$ as a number and cancelling $\frac{\infty}{\infty} = 1$ or $\infty - \infty = 0$. | $\infty$ is a symbol, not a number. Both $\frac{\infty}{\infty}$ and $\infty - \infty$ are **indeterminate forms**. Always divide by the highest power of $x$ or combine fractions first. |
| Evaluating $\lim_{x \to \infty} \frac{x^3 + 1}{x^2 + 1}$ and $\lim_{x \to \infty} (ax + b)$ separately in an $\infty - \infty$ limit. | The Difference Rule $\lim [f(x) - g(x)] = \lim f(x) - \lim g(x)$ **only applies when both limits exist finitely**. Combine them into a single fraction first. |
| In Example 3, setting $b = 2$ instead of $-b = 2$. | When subtracting $(ax + b)(x^2 + 1)$, the $x^2$ term in the numerator is $-bx^2$, not $+bx^2$. Keep track of the minus sign carefully: $-b = 2 \implies b = -2$. |

---

## Quick Check (Try It Yourself)

**Question 1:** Evaluate $\lim_{x \to \infty} \frac{4x^2 - 3x + 2}{2x^2 + 5x - 1}$ by dividing by the greatest power of $x$.

<details>
<summary>Show Answer & Explanation</summary>

The expression is in the $\frac{\infty}{\infty}$ form. Divide every term in the numerator and denominator by $x^2$:

$$
\lim_{x \to \infty} \frac{4 - \frac{3}{x} + \frac{2}{x^2}}{2 + \frac{5}{x} - \frac{1}{x^2}} = \frac{4 - 0 + 0}{2 + 0 - 0} = 2
$$

</details>

**Question 2:** Evaluate $\lim_{x \to \infty} \frac{5x + 3}{x^2 + 1}$ using the substitution $x = \frac{1}{y}$.

<details>
<summary>Show Answer & Explanation</summary>

Put $x = \frac{1}{y}$. As $x \to \infty$, $y \to 0$:

$$
\lim_{y \to 0} \frac{\frac{5}{y} + 3}{\frac{1}{y^2} + 1}
$$

Multiply numerator and denominator by $y^2$:

$$
= \lim_{y \to 0} \frac{5y + 3y^2}{1 + y^2} = \frac{0 + 0}{1 + 0} = 0
$$

</details>

**Question 3:** If $\lim_{x \to \infty} \left(\frac{2x^3 + 3}{x^2 + 2} - (ax + b)\right) = 5$, find the values of $a$ and $b$.

<details>
<summary>Show Answer & Explanation</summary>

Combine into a single fraction:

$$
\lim_{x \to \infty} \frac{2x^3 + 3 - (ax + b)(x^2 + 2)}{x^2 + 2} = \lim_{x \to \infty} \frac{x^3(2 - a) - bx^2 - 2ax + (3 - 2b)}{x^2 + 2} = 5
$$

Divide numerator and denominator by $x^2$:

$$
\lim_{x \to \infty} \frac{x(2 - a) - b - \frac{2a}{x} + \frac{3 - 2b}{x^2}}{1 + \frac{2}{x^2}} = 5
$$

For the limit to be finite, the coefficient of $x$ must be $0$:

$$
2 - a = 0 \implies a = 2
$$

The remaining limit gives:

$$
\frac{-b}{1} = 5 \implies b = -5
$$

Thus, $a = 2$ and $b = -5$.

</details>

