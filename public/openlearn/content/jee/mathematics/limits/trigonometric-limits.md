## Introduction

When you plug $x = 0$ directly into $\frac{\sin x}{x}$, you get $\frac{0}{0}$ an indeterminate form that tells you nothing on its own. Yet trigonometric limits appear everywhere in JEE calculus: in finding derivatives of $\sin x$ and $\cos x$, in evaluating complicated rational-trigonometric ratios, and in testing continuity at a point.

Think of $\frac{\sin x}{x}$ near $x = 0$ as comparing the vertical height of a point on a unit circle ($\sin x$) with the arc length along the circle ($x$ in radians). For very small angles, the curved arc and the straight vertical drop are almost identical in length, so their ratio settles toward $1$.

**Prerequisites from earlier sections:**
- **Indeterminate forms:** Recognizing $\frac{0}{0}$ so you know when direct substitution fails.
- **Fundamental Theorems on Limits:** Using the product rule, quotient rule, and composite function rule when individual limits exist finitely.
- **Squeeze Play (Sandwich) Theorem:** Bounding a function between two functions that share the same limit.

---

## The Four Standard Trigonometric Limits

In Section 7, four foundational limits form the building blocks for almost every trigonometric limit problem when **$x$ is measured in radians**:

![Graph of y = sin(x)/x showing the curve approaching 1 as x approaches 0](assets/sinc-function-graph.webp)
*Figure: Graph of y = sin(x)/x illustrating that the function approaches 1 as x approaches 0 from both sides.*

![Unit circle geometric construction comparing triangle and sector areas to prove cos(x) <= sin(x)/x <= 1](assets/limit-sin-x-over-x-unit-circle.webp)
*Figure: Geometric comparison on the unit circle used with the Squeeze Theorem to prove that lim_{x->0} sin(x)/x = 1.*

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1 = \lim_{x \to 0} \frac{\tan x}{x} = \lim_{x \to 0} \frac{\tan^{-1} x}{x} = \lim_{x \to 0} \frac{\sin^{-1} x}{x}
$$

Note that the reciprocals also evaluate to $1$ by the quotient rule:

$$
\lim_{x \to 0} \frac{x}{\sin x} = 1, \quad \lim_{x \to 0} \frac{x}{\tan x} = 1, \quad \lim_{x \to 0} \frac{x}{\tan^{-1} x} = 1, \quad \lim_{x \to 0} \frac{x}{\sin^{-1} x} = 1
$$

### Why $x$ Must Be in Radians

The identity $\lim_{x \to 0} \frac{\sin x}{x} = 1$ holds **only** when $x$ is measured in radians, because the arc length of a unit circle subtended by angle $x$ is $x$ only in radian measure. If an angle is given in degrees, say $x^\circ$, you must first convert it to radians using $x^\circ = \frac{\pi x}{180}$ radians before applying the formula.

### Step-by-Step Derivations of the Four Limits

1. **Proving $\lim_{x \to 0} \frac{\sin x}{x} = 1$:**
   For an acute angle $x \in \left(0, \frac{\pi}{2}\right)$ on a unit circle, comparing the areas of the inner triangle, the circular sector, and the outer right triangle gives:

$$
\frac{1}{2} \sin x \cos x \le \frac{1}{2} x \le \frac{1}{2} \tan x
$$

   Dividing through by $\frac{1}{2}\sin x > 0$ and taking reciprocals (which reverses inequalities) yields:

$$
\cos x \le \frac{\sin x}{x} \le \frac{1}{\cos x} \quad \text{and similarly} \quad \cos x \le \frac{\sin x}{x} \le 1
$$

   Because $\frac{\sin(-x)}{-x} = \frac{\sin x}{x}$ is an even function, the same inequality holds for $x \in \left(-\frac{\pi}{2}, 0\right)$. Since $\lim_{x \to 0} \cos x = 1$ and $\lim_{x \to 0} 1 = 1$, the Squeeze Play Theorem gives:

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1
$$

2. **Proving $\lim_{x \to 0} \frac{\tan x}{x} = 1$:**
   Rewrite $\tan x = \frac{\sin x}{\cos x}$ and apply the product rule:

$$
\lim_{x \to 0} \frac{\tan x}{x} = \lim_{x \to 0} \left(\frac{\sin x}{x} \cdot \frac{1}{\cos x}\right) = 1 \cdot \frac{1}{1} = 1
$$

3. **Proving $\lim_{x \to 0} \frac{\sin^{-1} x}{x} = 1$:**
   Let $\theta = \sin^{-1} x$, so $x = \sin \theta$. As $x \to 0$, $\theta \to 0$:

$$
\lim_{x \to 0} \frac{\sin^{-1} x}{x} = \lim_{\theta \to 0} \frac{\theta}{\sin \theta} = \frac{1}{\lim_{\theta \to 0} \frac{\sin \theta}{\theta}} = 1
$$

4. **Proving $\lim_{x \to 0} \frac{\tan^{-1} x}{x} = 1$:**
   Let $\theta = \tan^{-1} x$, so $x = \tan \theta$. As $x \to 0$, $\theta \to 0$:

$$
\lim_{x \to 0} \frac{\tan^{-1} x}{x} = \lim_{\theta \to 0} \frac{\theta}{\tan \theta} = \frac{1}{\lim_{\theta \to 0} \frac{\tan \theta}{\theta}} = 1
$$

### Example 1: Handling $1 - \cos x$ and $\cot x$ Together

Evaluate:

$$
\lim_{x \to 0} \frac{x^3 \cot x}{1 - \cos x}
$$

**Idea / Strategy:** Direct substitution gives $\frac{0}{0}$ (with $\cot x \to \infty$, so $0 \cdot \infty$ in the numerator). Convert $\cot x$ into $\frac{\cos x}{\sin x}$ and multiply numerator and denominator by $(1 + \cos x)$ to turn $1 - \cos x$ into $\sin^2 x$, allowing us to group $\frac{x^3}{\sin^3 x}$.

**Step-by-Step Solution:**

1. Check the domain near $x = 0$: For $x \neq 0$ in a small neighborhood of $0$, $\sin x \neq 0$ and $1 - \cos x \neq 0$, so the expression is well-defined.
2. Rewrite $\cot x = \frac{\cos x}{\sin x}$:

$$
\lim_{x \to 0} \frac{x^3 \cot x}{1 - \cos x} = \lim_{x \to 0} \frac{x^3 \cos x}{\sin x (1 - \cos x)}
$$

3. Multiply numerator and denominator by $(1 + \cos x)$ (note that $1 + \cos x \to 2 \neq 0$ as $x \to 0$):

$$
= \lim_{x \to 0} \frac{x^3 \cos x (1 + \cos x)}{\sin x (1 - \cos^2 x)} = \lim_{x \to 0} \frac{x^3 \cos x (1 + \cos x)}{\sin x \cdot \sin^2 x}
$$

4. Group the terms into standard limit blocks:

$$
= \lim_{x \to 0} \left(\frac{x}{\sin x}\right)^3 \cdot \cos x (1 + \cos x)
$$

5. Apply the product and power rules using $\lim_{x \to 0} \frac{x}{\sin x} = 1$ and $\lim_{x \to 0} \cos x = 1$:

$$
= (1)^3 \cdot 1 \cdot (1 + 1) = 2
$$

---

## Generalized Trigonometric Limit Form

You do not need the variable itself to be $x \to 0$. Any expression $f(x)$ inside $\sin$, $\tan$, $\sin^{-1}$, or $\tan^{-1}$ works as long as **$f(x)$ approaches $0$** as $x \to a$ (and $f(x) \neq 0$ in a punctured neighborhood of $a$).

**Generalized Form:**

If $\lim_{x \to a} f(x) = 0$, then:

$$
\lim_{x \to a} \frac{\sin(f(x))}{f(x)} = 1
$$

The same generalization holds for $\tan(f(x))$, $\sin^{-1}(f(x))$, and $\tan^{-1}(f(x))$:

$$
\lim_{x \to a} \frac{\tan(f(x))}{f(x)} = 1, \quad \lim_{x \to a} \frac{\sin^{-1}(f(x))}{f(x)} = 1, \quad \lim_{x \to a} \frac{\tan^{-1}(f(x))}{f(x)} = 1
$$

**Why it works:** Substitute $u = f(x)$. As $x \to a$, $u \to 0$, transforming $\lim_{x \to a} \frac{\sin(f(x))}{f(x)}$ directly into $\lim_{u \to 0} \frac{\sin u}{u} = 1$.

### Example 2: Applying the Generalized Form to a Logarithmic Argument

Evaluate:

$$
\lim_{x \to 1} \frac{\sin(\ln x)}{\ln x}
$$

**Idea / Strategy:** Here $x$ approaches $1$, not $0$. Check what the inner expression $f(x) = \ln x$ approaches as $x \to 1$.

**Step-by-Step Solution:**

1. Check the domain: $\ln x$ is defined for $x > 0$, and for $x \neq 1$ near $1$, $\ln x \neq 0$.
2. Evaluate the limit of the inner function $f(x) = \ln x$:

$$
\lim_{x \to 1} \ln x = \ln 1 = 0
$$

3. Since $\lim_{x \to 1} f(x) = 0$, apply the generalized form $\lim_{x \to a} \frac{\sin(f(x))}{f(x)} = 1$ with $a = 1$ and $f(x) = \ln x$:

$$
\lim_{x \to 1} \frac{\sin(\ln x)}{\ln x} = 1
$$

### Example 3: Algebraic Splitting and Sum-to-Product Identity

Evaluate:

$$
\lim_{x \to 0} \frac{(2 + x)\sin(2 + x) - 2\sin 2}{x}
$$

**Idea / Strategy:** Direct substitution at $x = 0$ gives $\frac{2\sin 2 - 2\sin 2}{0} = \frac{0}{0}$. Expand $(2 + x)\sin(2 + x)$ into $2\sin(2 + x) + x\sin(2 + x)$ so we can group the $\sin(2 + x) - \sin 2$ terms and apply the trigonometric identity $\sin C - \sin D = 2\cos\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)$ to create $\sin\left(\frac{x}{2}\right)$, where $\frac{x}{2} \to 0$.

**Step-by-Step Solution:**

1. Expand $(2 + x)\sin(2 + x)$ in the numerator:

$$
\lim_{x \to 0} \frac{(2 + x)\sin(2 + x) - 2\sin 2}{x} = \lim_{x \to 0} \frac{2(\sin(2 + x) - \sin 2) + x\sin(2 + x)}{x}
$$

2. Split the fraction into two separate terms:

$$
= \lim_{x \to 0} \left(\frac{2(\sin(2 + x) - \sin 2)}{x} + \sin(2 + x)\right)
$$

3. Apply $\sin C - \sin D = 2\cos\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)$ with $C = 2 + x$ and $D = 2$:

$$
\sin(2 + x) - \sin 2 = 2\cos\left(2 + \frac{x}{2}\right)\sin\left(\frac{x}{2}\right)
$$

4. Substitute this back into the limit and rearrange the denominator $x$ as $2 \cdot \frac{x}{2}$:

$$
= \lim_{x \to 0} \left(\frac{2 \cdot 2\cos\left(2 + \frac{x}{2}\right)\sin\left(\frac{x}{2}\right)}{x} + \sin(2 + x)\right)
$$

$$
= \lim_{x \to 0} \left(2\cos\left(2 + \frac{x}{2}\right) \cdot \frac{\sin(x/2)}{x/2}\right) + \lim_{x \to 0} \sin(2 + x)
$$

5. Since $\frac{x}{2} \to 0$ as $x \to 0$, the generalized form gives $\lim_{x \to 0} \frac{\sin(x/2)}{x/2} = 1$. Evaluating the remaining continuous factors gives:

$$
= 2\cos(2 + 0) \cdot 1 + \sin(2 + 0) = 2\cos 2 + \sin 2
$$

### Example 4: Trigonometric Limits at Infinity ($n \to \infty$)

Evaluate:

$$
\lim_{n \to \infty} \frac{\sin\left(\frac{a}{n}\right)}{\tan\left(\frac{b}{n + 1}\right)} \quad (b \neq 0)
$$

**Idea / Strategy:** Even though $n \to \infty$, the arguments $\frac{a}{n}$ and $\frac{b}{n + 1}$ both approach $0$. Multiply and divide by $\frac{a}{n}$ and $\frac{b}{n + 1}$ to match the generalized standard limit form $\frac{\sin f(n)}{f(n)}$ and $\frac{g(n)}{\tan g(n)}$, then simplify the leftover algebraic ratio as $n \to \infty$.

**Step-by-Step Solution:**

1. Check the behavior of the arguments as $n \to \infty$:
   As $n \to \infty$, $\frac{1}{n} \to 0$, so $\frac{a}{n} \to 0$ and $\frac{b}{n + 1} \to 0$. Because $b \neq 0$, $\tan\left(\frac{b}{n + 1}\right) \neq 0$ for sufficiently large $n$.
2. Multiply and divide to create the exact standard forms for both $\sin\left(\frac{a}{n}\right)$ and $\tan\left(\frac{b}{n + 1}\right)$:

$$
\lim_{n \to \infty} \frac{\sin\left(\frac{a}{n}\right)}{\tan\left(\frac{b}{n + 1}\right)} = \lim_{n \to \infty} \left(\frac{\sin\left(\frac{a}{n}\right)}{\frac{a}{n}}\right) \left(\frac{\frac{b}{n + 1}}{\tan\left(\frac{b}{n + 1}\right)}\right) \cdot \frac{a(n + 1)}{n \cdot b}
$$

   *(Note: If $a = 0$, the numerator is identically $0$ for all $n$, so the limit is $0 = \frac{0}{b}$, which matches the final formula.)*
3. Rewrite the algebraic factor $\frac{a(n + 1)}{n \cdot b}$ by dividing numerator and denominator by $n$:

$$
= \lim_{n \to \infty} \left(\frac{\sin\left(\frac{a}{n}\right)}{\frac{a}{n}}\right) \left(\frac{\frac{b}{n + 1}}{\tan\left(\frac{b}{n + 1}\right)}\right) \cdot \frac{a}{b}\left(1 + \frac{1}{n}\right)
$$

4. Evaluate each factor's limit as $n \to \infty$ (where $\frac{a}{n} \to 0$, $\frac{b}{n + 1} \to 0$, and $\frac{1}{n} \to 0$):

$$
= 1 \times 1 \times \frac{a}{b}(1 + 0) = \frac{a}{b}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Standard Sine Limit | $\lim_{x \to 0} \frac{\sin x}{x} = 1$ | $x$ must be in radians |
| Standard Tangent Limit | $\lim_{x \to 0} \frac{\tan x}{x} = 1$ | $x$ must be in radians |
| Standard Inverse Sine Limit | $\lim_{x \to 0} \frac{\sin^{-1} x}{x} = 1$ | $x \in [-1, 1] \setminus \{0\}$ |
| Standard Inverse Tangent Limit | $\lim_{x \to 0} \frac{\tan^{-1} x}{x} = 1$ | $x \neq 0$ |
| Generalized Sine Form | $\lim_{x \to a} \frac{\sin(f(x))}{f(x)} = 1$ | $\lim_{x \to a} f(x) = 0$ and $f(x) \neq 0$ near $a$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Angles in degrees** | Writing $\lim_{x \to 0} \frac{\sin x^\circ}{x} = 1$. | Convert degrees to radians first: $x^\circ = \frac{\pi x}{180}$, so $\lim_{x \to 0} \frac{\sin(\pi x / 180)}{x} = \frac{\pi}{180}$. |
| **Argument does not tend to $0$** | Claiming $\lim_{x \to \infty} \frac{\sin x}{x} = 1$ or $\lim_{x \to \pi} \frac{\sin x}{x} = 1$. | Check where the argument goes! As $x \to \infty$, $\frac{\sin x}{x} \to 0$ (by Squeeze Theorem since $-1 \le \sin x \le 1$). At $x \to \pi$, $\frac{\sin x}{x} \to \frac{0}{\pi} = 0$. |
| **Mismatching denominator** | Writing $\lim_{x \to 0} \frac{\sin(3x)}{x} = 1$ without balancing the $3$. | Match the denominator to the exact argument: $\frac{\sin(3x)}{3x} \cdot 3 \to 1 \cdot 3 = 3$. |
| **Forgetting $\cos x \to 1$ vs $1 - \cos x \to 0$** | Treating $\lim_{x \to 0} \frac{1 - \cos x}{x}$ as $1$ or ignoring $1 - \cos x$ factors. | Rewrite $1 - \cos x = 2\sin^2(x/2)$ or multiply by $(1 + \cos x)$ to get $\sin^2 x$, then balance powers of $x$. |

---

## Quick Check (Try It Yourself)

1. Evaluate $\lim_{x \to 0} \frac{\sin(5x)}{\tan(2x)}$.

<details>
<summary>Show Answer & Explanation</summary>

Divide numerator and denominator by $x$ (or balance each standard form directly):

$$
\lim_{x \to 0} \frac{\sin(5x)}{\tan(2x)} = \lim_{x \to 0} \left(\frac{\sin(5x)}{5x}\right) \left(\frac{2x}{\tan(2x)}\right) \cdot \frac{5x}{2x}
$$

As $x \to 0$, both $5x \to 0$ and $2x \to 0$, so both trigonometric ratios approach $1$:

$$
= 1 \cdot 1 \cdot \frac{5}{2} = \frac{5}{2}
$$

</details>

2. Evaluate $\lim_{x \to 0} \frac{\tan^{-1}(3x)}{\sin^{-1}(4x)}$.

<details>
<summary>Show Answer & Explanation</summary>

As $x \to 0$, both $3x \to 0$ and $4x \to 0$. Balance the arguments using the generalized inverse trigonometric limits:

$$
\lim_{x \to 0} \frac{\tan^{-1}(3x)}{\sin^{-1}(4x)} = \lim_{x \to 0} \left(\frac{\tan^{-1}(3x)}{3x}\right) \left(\frac{4x}{\sin^{-1}(4x)}\right) \cdot \frac{3x}{4x}
$$

Since $\lim_{u \to 0} \frac{\tan^{-1} u}{u} = 1$ and $\lim_{v \to 0} \frac{v}{\sin^{-1} v} = 1$:

$$
= 1 \cdot 1 \cdot \frac{3}{4} = \frac{3}{4}
$$

</details>

3. Evaluate $\lim_{n \to \infty} n \sin\left(\frac{3}{n}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

As $n \to \infty$, $\frac{3}{n} \to 0$. Rewrite $n$ as $\frac{3}{3/n}$ so the denominator matches the argument $\frac{3}{n}$:

$$
\lim_{n \to \infty} n \sin\left(\frac{3}{n}\right) = \lim_{n \to \infty} 3 \cdot \frac{\sin(3/n)}{3/n} = 3 \cdot 1 = 3
$$

</details>

