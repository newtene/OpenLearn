# Continuity Over a Countable Set

## Introduction

Most functions you encounter in introductory calculus are continuous almost everywhere perhaps breaking at one or two isolated points like $x = 1$ or $x = -2$. However, it is also possible to construct functions that behave in the exact opposite way: functions that are **continuous only over a countable set** (such as a single point, or a countable collection of points) and **discontinuous everywhere else**.

Why does this matter? First-time learners often assume that continuity at a point $x = a$ requires the function to be smooth or unbroken on a whole interval around $a$. By studying functions defined separately on **rational numbers** ($\mathbb{Q}$) and **irrational numbers** ($\mathbb{R} \setminus \mathbb{Q}$), you will see that continuity is strictly a *local* property at a point: even if a function jumps wildly between two branches near every number on the real line, it can still be continuous at the exact point(s) where the two branches agree.

**Prerequisites:**
- Definition of continuity at a point $x = a$: $\lim_{x \to a} f(x) = f(a) = \text{finite quantity}$, or equivalently $\text{LHL}|_{x=a} = \text{RHL}|_{x=a} = f(a)$.
- Basic familiarity with rational numbers ($\mathbb{Q}$) and irrational numbers ($\mathbb{R} \setminus \mathbb{Q}$), and the fact that near any real number $a$, there are both rational and irrational numbers arbitrarily close to $a$.

---

## Continuity of Functions Defined on Rational and Irrational Numbers

### Intuition and Core Principle

Imagine two separate curves, $y = g(x)$ and $y = h(x)$, drawn on the same coordinate plane. Now build a new function $f(x)$ that follows $g(x)$ whenever $x$ is rational ($x \in \mathbb{Q}$) and follows $h(x)$ whenever $x$ is irrational ($x \notin \mathbb{Q}$):

![Plot of the Dirichlet function showing two separate horizontal levels for rational and irrational inputs](assets/dirichlet-function.webp)
*Figure: A function defined with one rule on rational numbers and another on irrational numbers: when the two branches never meet, the function is discontinuous everywhere.*

$$
f(x) = \begin{cases} g(x), & \text{if } x \in \mathbb{Q} \\ h(x), & \text{if } x \notin \mathbb{Q} \end{cases}
$$

Because both rational numbers and irrational numbers are packed densely along the entire real line, any tiny neighborhood around *any* point $x = a$ contains infinitely many rational numbers and infinitely many irrational numbers. Therefore, as $x$ approaches $a$:
- If you approach $a$ **through rational numbers**, $f(x)$ approaches $\lim_{x \to a} g(x)$.
- If you approach $a$ **through irrational numbers**, $f(x)$ approaches $\lim_{x \to a} h(x)$.

For $\lim_{x \to a} f(x)$ to exist and equal $f(a)$, the limit cannot depend on whether $x$ approaches $a$ through rational or irrational values!

### Step-by-Step Criterion

Suppose $x = a$ is a point at which $f(x)$ is continuous, where $g(x)$ and $h(x)$ are continuous functions at $x = a$.

1. **Condition for the limit to exist at $x = a$:**
   Equate the limit through rational sequences and the limit through irrational sequences:

   

$$
\lim_{\substack{x \to a \\ x \in \mathbb{Q}}} f(x) = \lim_{\substack{x \to a \\ x \notin \mathbb{Q}}} f(x)
$$

2. **Evaluate both limits:**
   Since $g$ and $h$ are continuous at $x = a$, this gives:

   

$$
g(a) = h(a)
$$

3. **Check equality with $f(a)$:**
   Whether $a$ is rational ($f(a) = g(a)$) or irrational ($f(a) = h(a)$), the condition $g(a) = h(a)$ guarantees that:

   

$$
\lim_{x \to a} f(x) = f(a)
$$

4. **Conclusion:**
   - At every $x = a$ where $g(a) = h(a)$, the two branches meet, so $f(x)$ is **continuous**.
   - At every $x = a$ where $g(a) \neq h(a)$, the function jumps between two different values in every neighborhood of $a$, so $\lim_{x \to a} f(x)$ does not exist and $f(x)$ is **discontinuous**.

```mermaid
flowchart TD
    A["Given f(x) = g(x) for x in Q, h(x) for x not in Q"] --> B["Test continuity at x = a"]
    B --> C["Compute limit through rational x -> a: g(a)"]
    B --> D["Compute limit through irrational x -> a: h(a)"]
    C --> E{"Does g(a) = h(a)?"}
    D --> E
    E -- "Yes" --> F["f(x) is continuous at x = a"]
    E -- "No" --> G["Limit does not exist; f(x) is discontinuous at x = a"]
```

| Scenario at $x = a$ | Rational Limit | Irrational Limit | Continuity at $x = a$ |
| :--- | :--- | :--- | :--- |
| $g(a) = h(a)$ (finite) | $g(a)$ | $h(a) = g(a)$ | **Continuous** at $x = a$ |
| $g(a) \neq h(a)$ | $g(a)$ | $h(a)$ | **Discontinuous** at $x = a$ |

---

### Example 1: Finding Points of Continuity for a Rational-Irrational Piecewise Function

If

$$
f(x) = \begin{cases} x, & \text{if } x \in \mathbb{Q} \\ -x, & \text{if } x \notin \mathbb{Q} \end{cases}
$$

find the points where $f(x)$ is continuous.

**Idea / Strategy:**
Near any real number $a$, $x$ can approach $a$ along rational values or along irrational values. For $f(x)$ to be continuous at $x = a$, the limit along rational values must equal the limit along irrational values (and both must equal $f(a)$).

**Step 1: Assume $f(x)$ is continuous at $x = a$.**
Let $x = a$ be a point at which $f(x)$ is continuous. By the definition of continuity, $\lim_{x \to a} f(x)$ must exist and equal $f(a)$.

**Step 2: Equate the limits through rational and irrational sequences.**

$$
\lim_{\substack{x \to a \\ \text{through rational}}} f(x) = \lim_{\substack{x \to a \\ \text{through irrational}}} f(x)
$$

Substitute the corresponding branch formulas:
- For rational $x$, $f(x) = x$, so the limit as $x \to a$ is $a$.
- For irrational $x$, $f(x) = -x$, so the limit as $x \to a$ is $-a$.

Thus:

$$
a = -a
$$

**Step 3: Solve for $a$ and verify $f(a)$.**

$$
2a = 0 \implies a = 0
$$

Check at $x = 0$: Since $0 \in \mathbb{Q}$, we have $f(0) = 0$. Both the rational limit ($0$) and the irrational limit ($-0 = 0$) equal $f(0) = 0$, which is a finite quantity.

**Step 4: State the final conclusion.**
The function $f(x)$ is **continuous only at $x = 0$** (a countable set consisting of a single point) and **discontinuous everywhere else** ($\mathbb{R} \setminus \{0\}$).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Continuity at $x = a$ | $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$ | $f(a)$ must be a finite quantity and $a$ in domain |
| Rational vs. Irrational Split | $\lim_{x \to a,\, x \in \mathbb{Q}} f(x) = \lim_{x \to a,\, x \notin \mathbb{Q}} f(x)$ | Necessary for $\lim_{x \to a} f(x)$ to exist |
| Meeting Point of Two Branches | $g(a) = h(a)$ | When $f(x) = g(x)$ on $\mathbb{Q}$ and $h(x)$ on $\mathbb{R} \setminus \mathbb{Q}$ (with $g, h$ continuous) |

---

## Common Mistakes and JEE Traps

1. **Checking only LHL and RHL on one branch instead of rational vs. irrational limits**
   - **Wrong:** Thinking $\lim_{x \to 2^-} f(x) = 2$ and $\lim_{x \to 2^+} f(x) = 2$ using only $f(x) = x$, and concluding $f$ is continuous at $x = 2$.
   - **Right:** Any interval $(2 - \delta, 2 + \delta)$ contains both rational and irrational numbers. At $x = 2$, the rational limit is $2$ while the irrational limit is $-2$, so $f(x)$ is discontinuous at $x = 2$.

2. **Assuming a function that jumps between $\mathbb{Q}$ and $\mathbb{R} \setminus \mathbb{Q}$ must be discontinuous everywhere**
   - **Wrong:** Concluding that because rational and irrational numbers are intertwined everywhere, $f(x)$ can never be continuous at any point.
   - **Right:** Wherever the two branch formulas give the exact same finite value ($g(a) = h(a)$), the jump shrinks to zero as $x \to a$, making $f(x)$ continuous at $x = a$ (for example, at $x = 0$ in $f(x) = x$ on $\mathbb{Q}$ and $-x$ on $\mathbb{R} \setminus \mathbb{Q}$).

---

## Quick Check (Try It Yourself)

1. For the function

$$
f(x) = \begin{cases} x, & \text{if } x \in \mathbb{Q} \\ -x, & \text{if } x \notin \mathbb{Q} \end{cases}
$$

why is $f(x)$ discontinuous at $x = 1$?

<details>
<summary>Show Answer & Explanation</summary>

At $x = 1$:
- Approaching $1$ through rational numbers gives $\lim_{x \to 1,\, x \in \mathbb{Q}} f(x) = 1$.
- Approaching $1$ through irrational numbers gives $\lim_{x \to 1,\, x \notin \mathbb{Q}} f(x) = -1$.

Since $1 \neq -1$, $\lim_{x \to 1} f(x)$ does not exist, so $f(x)$ is discontinuous at $x = 1$.

</details>

2. Using the same method of equating limits through rational and irrational sequences, at which point(s) is the following function continuous?

$$
f(x) = \begin{cases} x, & \text{if } x \in \mathbb{Q} \\ 2 - x, & \text{if } x \notin \mathbb{Q} \end{cases}
$$

<details>
<summary>Show Answer & Explanation</summary>

Let $x = a$ be a point of continuity. Equating the rational and irrational limits as $x \to a$:

$$
a = 2 - a
$$

$$
2a = 2 \implies a = 1
$$

At $x = 1 \in \mathbb{Q}$, $f(1) = 1$, and both limits equal $1$. Therefore, $f(x)$ is continuous only at $x = 1$.

</details>

3. What happens if $f(x) = 1$ for $x \in \mathbb{Q}$ and $f(x) = 0$ for $x \notin \mathbb{Q}$? At how many points is $f(x)$ continuous?

<details>
<summary>Show Answer & Explanation</summary>

Equating the rational and irrational limits at any point $x = a$ gives:

$$
1 = 0
$$

which has no solution. Therefore, $f(x)$ is continuous at **zero** points (it is discontinuous everywhere on $\mathbb{R}$).

</details>

