# Algebraic Limits by Factorization and Rationalization

## Introduction

When you evaluate a limit $\lim_{x \to a} f(x)$ by plugging in $x = a$, you often hit $\frac{0}{0}$ or $\infty - \infty$. That does **not** mean the limit fails to exist. Instead, it means the numerator and denominator share a hidden zero factor like $(x - a)$ that vanishes at $x = a$ while canceling out everywhere nearby ($x \ne a$).

![Graph showing a function with a removable discontinuity (an open hole) where the limit exists even though the function value is missing or displaced](content/jee/mathematics/continuity/assets/removable-discontinuity.webp)
*Figure: A removable discontinuity illustrates why a 0/0 algebraic limit can still exist: the curve approaches a finite height from both sides even though the point itself is a hole.*

Think of $\frac{0}{0}$ like a tiny pinhole on an otherwise smooth road: the road approaches a clear height from both sides, even though the exact point at $x = a$ is missing. Because a limit $\lim_{x \to a} f(x)$ only cares about values of $x$ arbitrarily close to $a$ with $x \ne a$, we can algebraically rewrite $f(x)$ to cancel the troublesome factor and reveal the true limit.

**Prerequisites:**
- Basic definition of a limit: $\lim_{x \to a} f(x) = L$ depends on $x \to a$ with $x \ne a$.
- Fundamental theorems on limits (Sum, Difference, Product, Quotient rules).
- Familiarity with indeterminate forms $\frac{0}{0}$ and $\infty - \infty$.

```mermaid
flowchart TD
    A["Evaluate lim x -> a of f(x)"] --> B["Substitute x = a"]
    B --> C{"Indeterminate form 0/0 or inf - inf?"}
    C -- "No (finite L)" --> D["Limit is L"]
    C -- "Yes" --> E{"Expression type?"}
    E -- "Polynomials / rational fractions" --> F["Factorization: cancel (x - a) or use x^n - a^n"]
    E -- "Single radical in num. or den." --> G["Rationalization: multiply by conjugate"]
    E -- "Radicals in BOTH num. and den." --> H["Double Rationalization: multiply by both conjugates"]
    F --> I["Cancel common zero factor (x != a) and substitute x = a"]
    G --> I
    H --> I
```

---

## Factorization Methods for Algebraic Limits

### Important Factor Identities

When polynomials produce a $\frac{0}{0}$ form as $x \to a$, the Factor Theorem guarantees that $(x - a)$ is a factor of both the numerator and the denominator. Beyond quadratic factoring, two general power identities let us factor higher-degree binomials immediately:

1. **Difference of $n$-th powers (for any $n \in \mathbb{N}$):**

$$
x^n - a^n = (x - a)\left(x^{n-1} + a x^{n-2} + a^2 x^{n-3} + \dots + a^{n-1}\right)
$$

**Proof / Verification:** Multiply $(x - a)$ by the geometric-style sum $S = \sum_{k=0}^{n-1} a^k x^{n-1-k}$:

$$
(x - a)\left(x^{n-1} + a x^{n-2} + \dots + a^{n-1}\right) = \left(x^n + a x^{n-1} + \dots + a^{n-1} x\right) - \left(a x^{n-1} + a^2 x^{n-2} + \dots + a^n\right)
$$

Every intermediate term telescopes and cancels in pairs, leaving $x^n - a^n$.

2. **Sum of $n$-th powers (for any odd natural number $n$):**

$$
x^n + a^n = (x + a)\left(x^{n-1} - a x^{n-2} + a^2 x^{n-3} - \dots + a^{n-1}\right)
$$

**Proof / Verification:** Since $n$ is odd, replacing $a$ with $-a$ in the first identity gives $(-a)^n = -a^n$, so $x^n - (-a)^n = x^n + a^n$. The alternating signs $(-a)^k = (-1)^k a^k$ produce the exact alternating expansion above, ending with $(-1)^{n-1} a^{n-1} = +a^{n-1}$ because $n - 1$ is even.

---

### Standard Power Limit Result

Dividing both sides of the first identity by $(x - a)$ for $x \ne a$ yields the foundational algebraic limit formula:

$$
\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}
$$

**Step-by-step derivation:**
For $x \ne a$, we have:

$$
\frac{x^n - a^n}{x - a} = x^{n-1} + a x^{n-2} + a^2 x^{n-3} + \dots + a^{n-1}
$$

Notice there are exactly $n$ terms on the right-hand side. Taking $\lim_{x \to a}$, each term approaches $a^{n-1}$:

$$
\lim_{x \to a} \frac{x^n - a^n}{x - a} = \underbrace{a^{n-1} + a^{n-1} + \dots + a^{n-1}}_{n \text{ terms}} = n a^{n-1}
$$

### Example 1: Direct Power-Identity Limit (Easy)

Evaluate:

$$
\lim_{x \to 2} \frac{x^5 - 32}{x - 2}
$$

**Idea / Strategy:** Direct substitution gives $\frac{2^5 - 32}{2 - 2} = \frac{0}{0}$. Recognize $32 = 2^5$ and apply the standard power-limit formula $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$.

**Step 1 (Check form and domain):**
At $x = 2$, the expression is $\frac{0}{0}$. For all $x \ne 2$, the denominator $x - 2 \ne 0$.

**Step 2 (Factor using $x^n - a^n$):**

$$
\frac{x^5 - 2^5}{x - 2} = \frac{(x - 2)(x^4 + 2x^3 + 4x^2 + 8x + 16)}{x - 2}
$$

Since $x \to 2$ implies $x \ne 2$, cancel $(x - 2)$:

$$
\lim_{x \to 2} \frac{x^5 - 32}{x - 2} = \lim_{x \to 2} \left(x^4 + 2x^3 + 4x^2 + 8x + 16\right)
$$

**Step 3 (Evaluate):**

$$
2^4 + 2(2^3) + 4(2^2) + 8(2) + 16 = 16 + 16 + 16 + 16 + 16 = 80
$$

Equivalently, using $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$ with $n = 5$ and $a = 2$ gives $5(2)^4 = 80$.

---

### Example 2: Odd-Power Sum Factorization (Medium)

Evaluate:

$$
\lim_{x \to -a} \frac{x^5 + a^5}{x + a}
$$

**Idea / Strategy:** Substituting $x = -a$ gives $\frac{(-a)^5 + a^5}{-a + a} = \frac{0}{0}$. Because $n = 5$ is an odd natural number, factor $x^5 + a^5$ using the odd-power sum identity and cancel $(x + a)$ for $x \ne -a$.

**Step 1 (Apply the odd-power identity):**

$$
x^5 + a^5 = (x + a)\left(x^4 - a x^3 + a^2 x^2 - a^3 x + a^4\right)
$$

**Step 2 (Cancel and substitute):**
For $x \ne -a$,

$$
\lim_{x \to -a} \frac{x^5 + a^5}{x + a} = \lim_{x \to -a} \left(x^4 - a x^3 + a^2 x^2 - a^3 x + a^4\right)
$$

Substituting $x = -a$:

$$
(-a)^4 - a(-a)^3 + a^2(-a)^2 - a^3(-a) + a^4 = a^4 + a^4 + a^4 + a^4 + a^4 = 5a^4
$$

---

### Example 3: Combining Rational Terms Before Factoring (JEE Level)

Evaluate:

$$
\lim_{x \to 2} \left[\frac{1}{x - 2} - \frac{2(2x - 3)}{x^3 - 3x^2 + 2x}\right]
$$

**Idea / Strategy:** As $x \to 2$, both fractions blow up, creating an $\infty - \infty$ indeterminate form. Never evaluate the two terms separately! Factor the cubic denominator first, combine the two fractions over a common denominator to convert $\infty - \infty$ into $\frac{0}{0}$, and then factor the numerator to cancel $(x - 2)$.

**Step 1 (Factor the cubic denominator and check domain):**

$$
x^3 - 3x^2 + 2x = x(x^2 - 3x + 2) = x(x - 1)(x - 2)
$$

In a small neighborhood of $x = 2$ (with $x \ne 2$), $x \ne 0$, $x - 1 \ne 0$, and $x - 2 \ne 0$, so both fractions are well-defined.

**Step 2 (Combine over the common denominator):**

$$
\lim_{x \to 2} \left[\frac{1}{x - 2} - \frac{2(2x - 3)}{x(x - 1)(x - 2)}\right] = \lim_{x \to 2} \left[\frac{x(x - 1) - 2(2x - 3)}{x(x - 1)(x - 2)}\right]
$$

**Step 3 (Simplify and factor the numerator):**

$$
x(x - 1) - 2(2x - 3) = x^2 - x - 4x + 6 = x^2 - 5x + 6 = (x - 2)(x - 3)
$$

Substituting back:

$$
\lim_{x \to 2} \left[\frac{(x - 2)(x - 3)}{x(x - 1)(x - 2)}\right]
$$

**Step 4 (Cancel $(x - 2)$ for $x \ne 2$ and evaluate):**

$$
\lim_{x \to 2} \left[\frac{x - 3}{x(x - 1)}\right] = \frac{2 - 3}{2(2 - 1)} = -\frac{1}{2}
$$

---

## Rationalization and Double Rationalization

### Single and Double Rationalization

When a $\frac{0}{0}$ limit involves square roots such as $\sqrt{A(x)} - \sqrt{B(x)}$ or $c - \sqrt{A(x)}$, ordinary polynomial factoring cannot directly expose $(x - a)$. Instead, we multiply the numerator and denominator by the **conjugate** of the radical expression using the difference-of-squares identity:

$$
\left(\sqrt{P} - \sqrt{Q}\right)\left(\sqrt{P} + \sqrt{Q}\right) = P - Q
$$

- **Single Rationalization:** Used when only the numerator *or* only the denominator contains a radical difference.
- **Double Rationalization:** Used when **both** the numerator and the denominator contain radical differences that vanish at $x = a$. We multiply by *both* conjugates simultaneously so both radical differences convert into polynomial expressions whose common $(x - a)$ factor cancels.

**Domain & Sign Check:** Before multiplying by a conjugate $\sqrt{P} + \sqrt{Q}$, verify that $P \ge 0$ and $Q \ge 0$ in a neighborhood of $x = a$, and that the conjugate itself does not vanish at $x = a$ (which is automatic when $\sqrt{P} = \sqrt{Q} > 0$).

---

### Example 4: Single Rationalization Warm-Up (Easy)

Evaluate:

$$
\lim_{x \to 0} \frac{\sqrt{1 + x} - 1}{x}
$$

**Idea / Strategy:** Direct substitution yields $\frac{0}{0}$. Multiply numerator and denominator by the conjugate $\sqrt{1 + x} + 1$ to clear the radical in the numerator and cancel $x$.

**Step 1 (Check domain):**
For $x > -1$ (a neighborhood of $0$), $1 + x > 0$, so $\sqrt{1 + x}$ is real and $\sqrt{1 + x} + 1 > 0$.

**Step 2 (Multiply by the conjugate):**

$$
\lim_{x \to 0} \frac{\left(\sqrt{1 + x} - 1\right)\left(\sqrt{1 + x} + 1\right)}{x\left(\sqrt{1 + x} + 1\right)} = \lim_{x \to 0} \frac{(1 + x) - 1}{x\left(\sqrt{1 + x} + 1\right)} = \lim_{x \to 0} \frac{x}{x\left(\sqrt{1 + x} + 1\right)}
$$

**Step 3 (Cancel $x$ for $x \ne 0$ and evaluate):**

$$
\lim_{x \to 0} \frac{1}{\sqrt{1 + x} + 1} = \frac{1}{\sqrt{1} + 1} = \frac{1}{2}
$$

---

### Example 5: Double Rationalization with Linear Radicals (Medium)

Evaluate:

$$
\lim_{x \to 1} \frac{4 - \sqrt{15x + 1}}{2 - \sqrt{3x + 1}}
$$

**Idea / Strategy:** Plugging in $x = 1$ gives $\frac{4 - \sqrt{16}}{2 - \sqrt{4}} = \frac{0}{0}$. Since both the numerator and denominator contain square-root differences, apply **double rationalization** by multiplying by both conjugates $(4 + \sqrt{15x + 1})$ and $(2 + \sqrt{3x + 1})$.

**Step 1 (Check domain near $x = 1$):**
Both $15x + 1 > 0$ and $3x + 1 > 0$ hold for $x > -\frac{1}{15}$, so the radicals are well-defined around $x = 1$, and for $x \ne 1$ the denominator $2 - \sqrt{3x + 1} \ne 0$.

**Step 2 (Multiply by both conjugates):**

$$
\lim_{x \to 1} \frac{\left(4 - \sqrt{15x + 1}\right)\left(2 + \sqrt{3x + 1}\right)\left(4 + \sqrt{15x + 1}\right)}{\left(2 - \sqrt{3x + 1}\right)\left(4 + \sqrt{15x + 1}\right)\left(2 + \sqrt{3x + 1}\right)}
$$

**Step 3 (Simplify the differences of squares):**

$$
= \lim_{x \to 1} \frac{16 - (15x + 1)}{4 - (3x + 1)} \times \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}} = \lim_{x \to 1} \frac{15 - 15x}{3 - 3x} \times \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}}
$$

**Step 4 (Factor, cancel $(1 - x)$ for $x \ne 1$, and evaluate):**

$$
= \lim_{x \to 1} \frac{15(1 - x)}{3(1 - x)} \times \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}} = \lim_{x \to 1} 5 \times \frac{2 + \sqrt{3x + 1}}{4 + \sqrt{15x + 1}}
$$

$$
= 5 \times \frac{2 + \sqrt{4}}{4 + \sqrt{16}} = 5 \times \frac{4}{8} = \frac{5}{2}
$$

---

### Example 6: Double Rationalization with Quadratic Radicals (JEE Level)

Evaluate:

$$
\lim_{x \to 1} \frac{\sqrt{x^2 + 8} - \sqrt{10 - x^2}}{\sqrt{x^2 + 3} - \sqrt{5 - x^2}}
$$

**Idea / Strategy:** Substituting $x = 1$ gives $\frac{3 - 3}{2 - 2} = \frac{0}{0}$. Multiply both numerator and denominator by the conjugate of the numerator and the conjugate of the denominator to eliminate the hidden $(x - 1)$ factor.

**Step 1 (Check domain near $x = 1$):**
For $|x| \le \sqrt{5}$, all four expressions inside the square roots ($x^2 + 8$, $10 - x^2$, $x^2 + 3$, $5 - x^2$) are non-negative. Also, for $x > 0$ with $x \ne 1$, $\sqrt{x^2 + 3} \ne \sqrt{5 - x^2}$, so the denominator is non-zero in a punctured neighborhood of $1$.

**Step 2 (Multiply by both conjugates):**

$$
\lim_{x \to 1} \frac{\left(\sqrt{x^2 + 8} - \sqrt{10 - x^2}\right)\left(\sqrt{x^2 + 8} + \sqrt{10 - x^2}\right)\left(\sqrt{x^2 + 3} + \sqrt{5 - x^2}\right)}{\left(\sqrt{x^2 + 3} - \sqrt{5 - x^2}\right)\left(\sqrt{x^2 + 3} + \sqrt{5 - x^2}\right)\left(\sqrt{x^2 + 8} + \sqrt{10 - x^2}\right)}
$$

**Step 3 (Simplify the differences of squares):**

$$
= \lim_{x \to 1} \frac{(x^2 + 8) - (10 - x^2)}{(x^2 + 3) - (5 - x^2)} \times \frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}}
$$

$$
= \lim_{x \to 1} \frac{2x^2 - 2}{2x^2 - 2} \times \frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}}
$$

**Step 4 (Cancel $(2x^2 - 2)$ for $x \ne \pm 1$ and evaluate):**

$$
= \lim_{x \to 1} \left(\frac{\sqrt{x^2 + 3} + \sqrt{5 - x^2}}{\sqrt{x^2 + 8} + \sqrt{10 - x^2}} \times 1\right) = \frac{\sqrt{4} + \sqrt{4}}{\sqrt{9} + \sqrt{9}} = \frac{2 + 2}{3 + 3} = \frac{2}{3}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Difference of $n$-th powers | $x^n - a^n = (x - a)(x^{n-1} + a x^{n-2} + \dots + a^{n-1})$ | $n \in \mathbb{N}$ |
| Sum of $n$-th powers | $x^n + a^n = (x + a)(x^{n-1} - a x^{n-2} + \dots + a^{n-1})$ | $n$ is an odd natural number |
| Standard power limit | $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$ | $n \in \mathbb{N}$ |
| Conjugate rationalization | $(\sqrt{P} - \sqrt{Q})(\sqrt{P} + \sqrt{Q}) = P - Q$ | $P \ge 0, Q \ge 0$ near $x = a$ |

---

## Common Mistakes and JEE Traps

| Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| Splitting $\infty - \infty$ | Writing $\lim_{x \to 2} \frac{1}{x - 2} - \lim_{x \to 2} \frac{2(2x - 3)}{x^3 - 3x^2 + 2x}$ separately | Combine into a single fraction first, then factor and cancel $(x - 2)$ |
| Applying $x^n + a^n$ for even $n$ | Factoring $x^4 + a^4$ as $(x + a)(x^3 - a x^2 + a^2 x - a^3)$ | $x^n + a^n$ has $(x + a)$ as a factor **only when $n$ is odd** |
| Single rationalization on double-radical $\frac{0}{0}$ | Rationalizing only the numerator and leaving $\sqrt{P} - \sqrt{Q}$ in the denominator | Multiply by **both** conjugates so $(x - a)$ appears and cancels in both places |
| Forgetting $x \ne a$ during cancellation | Canceling $(x - a)$ as if $x = a$ were allowed | Cancellation is valid strictly because $x \to a$ means $x \ne a$ |

---

## Quick Check (Try It Yourself)

1. Evaluate $\lim_{x \to 3} \frac{x^4 - 81}{x - 3}$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\lim_{x \to a} \frac{x^n - a^n}{x - a} = n a^{n-1}$ with $n = 4$ and $a = 3$:

$$
\lim_{x \to 3} \frac{x^4 - 3^4}{x - 3} = 4(3)^3 = 4 \times 27 = 108
$$

</details>

2. Evaluate $\lim_{x \to -2} \frac{x^3 + 8}{x + 2}$.

<details>
<summary>Show Answer & Explanation</summary>

At $x = -2$, the expression is $\frac{0}{0}$. Since $n = 3$ is odd, factor $x^3 + 2^3 = (x + 2)(x^2 - 2x + 4)$:

$$
\lim_{x \to -2} \frac{(x + 2)(x^2 - 2x + 4)}{x + 2} = \lim_{x \to -2} (x^2 - 2x + 4) = (-2)^2 - 2(-2) + 4 = 4 + 4 + 4 = 12
$$

</details>

3. Evaluate $\lim_{x \to 0} \frac{\sqrt{4 + x} - 2}{\sqrt{9 + x} - 3}$.

<details>
<summary>Show Answer & Explanation</summary>

At $x = 0$, this is $\frac{0}{0}$. Multiply by both conjugates $(\sqrt{4 + x} + 2)$ and $(\sqrt{9 + x} + 3)$:

$$
\lim_{x \to 0} \frac{(4 + x - 4)(\sqrt{9 + x} + 3)}{(9 + x - 9)(\sqrt{4 + x} + 2)} = \lim_{x \to 0} \frac{x(\sqrt{9 + x} + 3)}{x(\sqrt{4 + x} + 2)} = \frac{3 + 3}{2 + 2} = \frac{6}{4} = \frac{3}{2}
$$

</details>

