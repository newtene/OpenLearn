# Maximum and Minimum Values of Trigonometric Expressions

## Introduction

In physics, engineering, and JEE mathematics, we often do not just want to evaluate a trigonometric expression at one specific angle we want to know its **extreme values** (its **maximum** and **minimum**) and its complete **range** over all real angles. Whether you are finding the maximum horizontal range of a projectile, the peak current in an AC circuit, or the bounds of a trigonometric inequality, the core question is the same: *how high and how low can this expression go?*

![Unit circle showing the geometric definitions of all six trigonometric functions for an angle theta](assets/unit-circle-six-trig.webp)
*Figure: Geometric representation of the six trigonometric ratios on the unit circle, illustrating why sine and cosine stay bounded within [-1, 1].*

Think of trigonometric functions like waves trapped inside a canyon. No matter how fast the angle $x$ spins around the unit circle, $\sin x$ and $\cos x$ can never climb above $+1$ or drop below $-1$. By combining this natural boundedness with algebraic identities, auxiliary angles, completing the square, and perfect-square inequalities, we can pin down the exact range of almost any trigonometric expression without needing calculus.

### Prerequisites

Before diving in, make sure you are comfortable with:

- The definitions and signs of the six trigonometric ratios ($\sin, \cos, \tan, \cot, \sec, \operatorname{cosec}$) on the unit circle.
- Fundamental identities: $\sin^2\theta + \cos^2\theta = 1$, $\sec^2\theta - \tan^2\theta = 1$, and $\operatorname{cosec}^2\theta - \cot^2\theta = 1$.
- Double-angle and compound-angle identities: $\sin 2x = 2\sin x \cos x$, $\cos 2x = \cos^2 x - \sin^2 x = 1 - 2\sin^2 x = 2\cos^2 x - 1$, and $\sin(A + B) = \sin A \cos B + \cos A \sin B$.

```mermaid
flowchart TD
    A["Trigonometric Expression"] --> B{"Single T-ratio or direct identity?"}
    B -- Yes --> C["Type-I: Use Boundedness of T-ratios"]
    B -- No --> D{"Linear form a sin x + b cos x?"}
    D -- Yes --> E["Type-II: Use ±√(a² + b²)"]
    D -- No --> F{"Quadratic in sin/cos or differing arguments?"}
    F -- Yes --> G["Type-III: Convert to 1 ratio & Complete the Square"]
    F -- No --> H{"Reciprocal pair (tan/cot, sec/cos, sin/cosec)?"}
    H -- Yes --> I["Type-IV: Rewrite as (A - B)² + 2AB"]
```

---

## Type-I: Boundedness of Trigonometric Ratios

Because $\sin x$ and $\cos x$ represent the $y$-coordinate and $x$-coordinate of a point on the unit circle, their values are strictly trapped between $-1$ and $1$. Every other trigonometric ratio inherits its range directly from this geometry.

![Graphs of sine and cosine oscillating between -1 and 1](content/jee/physics/simple-harmonic-motion-shm/assets/sine-and-cosine-waves.webp)
*Figure: Graphs of sin(x) and cos(x) oscillating strictly between -1 and 1 across multiple periods.*

| Trigonometric Term | Range / Interval | Key Domain Condition |
| :--- | :--- | :--- |
| $\sin x, \cos x$ | $[-1, 1]$ | Defined for all $x \in \mathbb{R}$ |
| $\tan x, \cot x$ | $(-\infty, \infty)$ | $\cos x \neq 0$ for $\tan x$; $\sin x \neq 0$ for $\cot x$ |
| $\sec x, \operatorname{cosec} x$ | $(-\infty, -1] \cup [1, \infty)$ | $\cos x \neq 0$ for $\sec x$; $\sin x \neq 0$ for $\operatorname{cosec} x$ |
| $\sin^2 x, \cos^2 x$ | $[1]$ | Defined for all $x \in \mathbb{R}$ |
| $\sec^2 x, \operatorname{cosec}^2 x$ | $[1, \infty)$ | $\cos x \neq 0$ for $\sec^2 x$; $\sin x \neq 0$ for $\operatorname{cosec}^2 x$ |
| $\tan^2 x, \cot^2 x$ | $[0, \infty)$ | $\cos x \neq 0$ for $\tan^2 x$; $\sin x \neq 0$ for $\cot^2 x$ |

Notice how scaling and squaring affect these intervals:

- Multiplying $\sin x$ by a positive constant $k$ scales the range to $[-k, k]$.
- Changing the linear argument from $x$ to $ax + b$ (with $a \neq 0$) shifts and stretches the wave horizontally, which **does not** change its vertical range.
- **Domain check is mandatory:** If you simplify an expression by cancelling a denominator (such as $\tan x \cos x = \sin x$), any value of $x$ where the original expression was undefined must still be excluded from the final range.

### Example 1: Scaling, Shifting Arguments, and Squaring Basic Ratios

Find the range of each of the following expressions:
(i) $\sin x$, $\sin(2x + 3)$, and $\sin\frac{x}{2}$
(ii) $4\sin x$ and $4\cos(3x + 2)$
(iii) $3\sec^2 x$

**Idea / Strategy:** Changing the argument linearly ($2x + 3$, $\frac{x}{2}$, $3x + 2$) covers all real values as $x$ varies over $\mathbb{R}$, so the base range of sine and cosine stays $[-1, 1]$. For $\sec^2 x$, use the squared bound $\sec^2 x \ge 1$.

**Solution:**

1. For **(i)**: As $x \in \mathbb{R}$, the arguments $x$, $2x + 3$, and $\frac{x}{2}$ all take every real value. Therefore, each of $\sin x$, $\sin(2x + 3)$, and $\sin\frac{x}{2}$ has the range:

$$
[-1, 1]
$$

2. For **(ii)**: Since $-1 \le \sin x \le 1$, multiplying the inequality by $4$ gives $-4 \le 4\sin x \le 4$. Similarly, $-1 \le \cos(3x + 2) \le 1$ gives $-4 \le 4\cos(3x + 2) \le 4$. Thus, both expressions have the range:

$$
[-4, 4]
$$

3. For **(iii)**: Since $\sec x \in (-\infty, -1] \cup [1, \infty)$, squaring gives $\sec^2 x \ge 1$ (where $\cos x \neq 0$). Multiplying by $3$ yields $3\sec^2 x \ge 3$, so the range is:

$$
[3, \infty)
$$

### Example 2: Difference of Fourth Powers

Find the range of $y = \cos^4 x - \sin^4 x$.

**Idea / Strategy:** Factor the difference of fourth powers using $a^4 - b^4 = (a^2 + b^2)(a^2 - b^2)$ and apply $\sin^2 x + \cos^2 x = 1$ to reduce it to a single cosine term.

**Solution:**

Factor the expression:

$$
y = (\cos^2 x + \sin^2 x)(\cos^2 x - \sin^2 x)
$$

Since $\cos^2 x + \sin^2 x = 1$ and $\cos^2 x - \sin^2 x = \cos 2x$, this simplifies to:

$$
y = 1 \times \cos 2x = \cos 2x
$$

Since $\cos 2x$ takes all values in $[-1, 1]$ as $x$ varies over $\mathbb{R}$, the range of $y$ is:

$$
[-1, 1]
$$

### Example 3: Cancelling Terms Without Losing Domain Restrictions

Find the range of $y = 4\tan x \cos x$.

**Idea / Strategy:** Rewrite $\tan x = \frac{\sin x}{\cos x}$ and simplify, but keep track of the domain restriction $\cos x \neq 0$ before stating the range.

**Solution:**

The expression $\tan x$ is defined only when $\cos x \neq 0$, meaning:

$$
x \neq \frac{\pi}{2}, \frac{3\pi}{2}, \dots \quad \text{i.e., } x \neq (2n + 1)\frac{\pi}{2}, \; n \in \mathbb{Z}
$$

For all $x$ in this domain:

$$
y = 4\left(\frac{\sin x}{\cos x}\right)\cos x = 4\sin x
$$

Normally, $4\sin x \in [-4, 4]$, achieving $+4$ and $-4$ only when $\sin x = \pm 1$. However, $\sin x = \pm 1$ occurs precisely when $\cos x = 0$, which is **excluded** from the domain. Hence $y$ can approach $4$ and $-4$ arbitrarily closely, but never reach them:

$$
y \in (-4, 4)
$$

### Example 4: Range of a Shifted Tangent Squared

Find the range of $y = \tan^2\left(x - \frac{\pi}{4}\right)$.

**Idea / Strategy:** Any real square is non-negative, and $\tan\theta$ takes all real values on its domain.

**Solution:**

Since $y$ is the square of $\tan\left(x - \frac{\pi}{4}\right)$, its minimum value is $0$ (attained when $x - \frac{\pi}{4} = n\pi$, i.e., $x = n\pi + \frac{\pi}{4}$). Because $\tan\left(x - \frac{\pi}{4}\right)$ is unbounded above as $x - \frac{\pi}{4}$ approaches odd multiples of $\frac{\pi}{2}$, its square can take any value in $[0, \infty)$:

$$
y \in [0, \infty)
$$

---

## Type-II: Linear Combination $a\sin x + b\cos x$

When $\sin x$ and $\cos x$ appear linearly with the **same argument** $x$, their individual extremes do not occur at the same angle (when $\sin x = 1$, $\cos x = 0$). So we cannot simply add $|a| + |b|$. Instead, we combine them into a single sine or cosine wave using an **auxiliary angle**.

### Theorem and Proof

For any real constants $a$ and $b$ (not both zero):

$$
-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}
$$

**Proof (Auxiliary Angle Method):**

Let $y = a\sin x + b\cos x$. Factor out $\sqrt{a^2 + b^2}$:

$$
y = \sqrt{a^2 + b^2}\left(\frac{a}{\sqrt{a^2 + b^2}}\sin x + \frac{b}{\sqrt{a^2 + b^2}}\cos x\right)
$$

Consider a right-angled triangle with perpendicular $a$, base $b$, and hypotenuse $\sqrt{a^2 + b^2}$. Define the acute angle $\phi$ (or general angle $\phi$ matching the signs of $a$ and $b$) such that:

$$
\sin\phi = \frac{a}{\sqrt{a^2 + b^2}}, \qquad \cos\phi = \frac{b}{\sqrt{a^2 + b^2}}
$$

Substituting these into $y$ gives:

$$
y = \sqrt{a^2 + b^2}\left(\sin x \sin\phi + \cos x \cos\phi\right) = \sqrt{a^2 + b^2}\cos(x - \phi)
$$

Since $-1 \le \cos(x - \phi) \le 1$ for all $x \in \mathbb{R}$, multiplying by $\sqrt{a^2 + b^2} > 0$ yields:

$$
y_{\max} = \sqrt{a^2 + b^2}, \qquad y_{\min} = -\sqrt{a^2 + b^2}
$$

### Example 5: Linear Combination Plus a Constant

Find the range of $y = 3\sin x + 4\cos x + 5$.

**Idea / Strategy:** Apply the Type-II bound to $3\sin x + 4\cos x$ first, then shift the entire inequality by $+5$.

**Solution:**

Here $a = 3$ and $b = 4$, so $\sqrt{a^2 + b^2} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$. Thus:

$$
-5 \le 3\sin x + 4\cos x \le 5
$$

Adding $5$ to all three parts:

$$
-5 + 5 \le 3\sin x + 4\cos x + 5 \le 5 + 5
$$

$$
0 \le y \le 10
$$

Hence, $y \in [2]$.

### Example 6: Homogeneous Degree-2 Expression via Double Angles

If $b \le 3\sin^2 x + 6\cos^2 x - 4\sin x \cos x + 5 \le a$ for all $x \in \mathbb{R}$, find $a$ and $b$.

**Idea / Strategy:** Use $\sin^2 x + \cos^2 x = 1$, $\cos^2 x = \frac{1 + \cos 2x}{2}$, and $2\sin x \cos x = \sin 2x$ to convert the degree-2 expression into a Type-II linear combination in $2x$.

**Solution:**

Let $E = 3\sin^2 x + 6\cos^2 x - 4\sin x \cos x + 5$. Split $6\cos^2 x = 3\cos^2 x + 3\cos^2 x$:

$$
E = 3(\sin^2 x + \cos^2 x) + 3\cos^2 x - 2(2\sin x \cos x) + 5
$$

$$
E = 3 + 3\left(\frac{1 + \cos 2x}{2}\right) - 2\sin 2x + 5
$$

Combine the constant terms:

$$
E = \frac{3}{2}\cos 2x - 2\sin 2x + \frac{19}{2}
$$

Now apply the Type-II bound to $\frac{3}{2}\cos 2x - 2\sin 2x$:

$$
\sqrt{\left(\frac{3}{2}\right)^2 + (-2)^2} = \sqrt{\frac{9}{4} + 4} = \sqrt{\frac{25}{4}} = \frac{5}{2}
$$

Therefore:

$$
E_{\max} = \frac{5}{2} + \frac{19}{2} = \frac{24}{2} = 12, \qquad E_{\min} = -\frac{5}{2} + \frac{19}{2} = \frac{14}{2} = 7
$$

Comparing with $b \le E \le a$, we get $a = 12$ and $b = 7$.

### Example 7: Combining Shifted Arguments

Find the range of $y = 5\sin\left(x + \frac{\pi}{6}\right) + 3\cos x$.

**Idea / Strategy:** The arguments $x + \frac{\pi}{6}$ and $x$ are different, so Type-II cannot be applied directly. Expand $\sin\left(x + \frac{\pi}{6}\right)$ first to bring everything to the common argument $x$.

**Solution:**

Using $\sin(A + B) = \sin A \cos B + \cos A \sin B$:

$$
y = 5\left(\sin x \cos\frac{\pi}{6} + \cos x \sin\frac{\pi}{6}\right) + 3\cos x
$$

$$
y = 5\left(\frac{\sqrt{3}}{2}\sin x + \frac{1}{2}\cos x\right) + 3\cos x
$$

Group the $\sin x$ and $\cos x$ terms:

$$
y = \frac{5\sqrt{3}}{2}\sin x + \left(\frac{5}{2} + 3\right)\cos x = \frac{5\sqrt{3}}{2}\sin x + \frac{11}{2}\cos x
$$

Now apply the Type-II bound with $a = \frac{5\sqrt{3}}{2}$ and $b = \frac{11}{2}$:

$$
\sqrt{a^2 + b^2} = \sqrt{\frac{75}{4} + \frac{121}{4}} = \sqrt{\frac{196}{4}} = \sqrt{49} = 7
$$

Thus, $y_{\max} = 7$ and $y_{\min} = -7$, so the range is $[-7, 7]$.

### Example 8: Rational Function of a Linear Combination

Find the maximum and minimum values of:

$$
y = \frac{17 + (5\sin x + 12\cos x)}{17 - (5\sin x + 12\cos x)}
$$

**Idea / Strategy:** Let $t = 5\sin x + 12\cos x$. Find the interval of $t$, check that the denominator $17 - t$ never vanishes, and see how $y = \frac{17 + t}{17 - t}$ behaves as $t$ varies.

**Solution:**

First, bound $t = 5\sin x + 12\cos x$:

$$
\sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13 \implies -13 \le t \le 13
$$

Since $t \le 13$, the denominator satisfies $17 - t \ge 17 - 13 = 4 > 0$, so $y$ is defined for all $x \in \mathbb{R}$.

Rewrite $y$ to see its monotonicity in $t$:

$$
y = \frac{17 + t}{17 - t} = \frac{-(17 - t) + 34}{17 - t} = -1 + \frac{34}{17 - t}
$$

As $t$ increases from $-13$ to $13$, $17 - t$ decreases (while staying positive), so $\frac{34}{17 - t}$ increases. Thus $y$ attains its maximum at $t = 13$ and its minimum at $t = -13$:

$$
y_{\max} = \frac{17 + 13}{17 - 13} = \frac{30}{4} = \frac{15}{2}, \qquad y_{\min} = \frac{17 - 13}{17 + 13} = \frac{4}{30} = \frac{2}{15}
$$

---

## Type-III: Quadratics in $\sin x$ or $\cos x$ (or Differing Arguments)

When an expression contains **different arguments** that cannot be merged into a linear form (such as $\cos 2x + 3\sin x$), or is already a **quadratic** in $\sin x$ or $\cos x$, convert everything into a single ratio ($u = \sin x$ or $u = \cos x$), **complete the square**, and find the extreme values over the restricted interval $u \in [-1, 1]$.

### Why Completing the Square Works

A quadratic $Au^2 + Bu + C$ can always be written as:

$$
A(u - h)^2 + k
$$

Because $u$ is restricted to $[-1, 1]$, there are two cases for the vertex $u = h$:

- **If $h \in [-1, 1]$:** The squared term $(u - h)^2$ reaches its minimum value $0$ at $u = h$, and its maximum value at whichever endpoint ($-1$ or $1$) is farther from $h$.
- **If $h \notin [-1, 1]$:** The vertex lies outside $[-1, 1]$, so the expression is strictly monotonic on $[-1, 1]$, and both extremes occur at the endpoints $u = -1$ and $u = 1$.

### Example 9: Differing Arguments ($\cos 2x$ and $\sin x$)

Find the maximum and minimum values of $y = \cos 2x + 3\sin x$.

**Idea / Strategy:** Express $\cos 2x$ in terms of $\sin x$ using $\cos 2x = 1 - 2\sin^2 x$, then complete the square in $\sin x$.

**Solution:**

Substitute $\cos 2x = 1 - 2\sin^2 x$:

$$
y = 1 - 2\sin^2 x + 3\sin x = 1 - 2\left(\sin^2 x - \frac{3}{2}\sin x\right)
$$

Complete the square inside the parentheses (half of $-\frac{3}{2}$ is $-\frac{3}{4}$):

$$
y = 1 - 2\left[\left(\sin x - \frac{3}{4}\right)^2 - \frac{9}{16}\right] = 1 + \frac{9}{8} - 2\left(\sin x - \frac{3}{4}\right)^2 = \frac{17}{8} - 2\left(\sin x - \frac{3}{4}\right)^2
$$

Now analyze $\left(\sin x - \frac{3}{4}\right)^2$ for $\sin x \in [-1, 1]$:

- Since $\frac{3}{4} \in [-1, 1]$, the minimum of $\left(\sin x - \frac{3}{4}\right)^2$ is $0$ (at $\sin x = \frac{3}{4}$), giving:

$$
y_{\max} = \frac{17}{8} - 2(0) = \frac{17}{8}
$$

- The maximum of $\left(\sin x - \frac{3}{4}\right)^2$ on $[-1, 1]$ occurs at the endpoint farthest from $\frac{3}{4}$, which is $\sin x = -1$:

$$
y_{\min} = \frac{17}{8} - 2\left(-1 - \frac{3}{4}\right)^2 = \frac{17}{8} - 2\left(\frac{49}{16}\right) = \frac{17}{8} - \frac{49}{8} = -\frac{32}{8} = -4
$$

### Example 10: Vertex Outside $[-1, 1]$

Find the range of $y = \sin^2 x - 20\cos x + 1$.

**Idea / Strategy:** Convert $\sin^2 x$ to $1 - \cos^2 x$ so the entire expression is a quadratic in $\cos x$, then complete the square.

**Solution:**

Substitute $\sin^2 x = 1 - \cos^2 x$:

$$
y = (1 - \cos^2 x) - 20\cos x + 1 = 2 - (\cos^2 x + 20\cos x)
$$

Complete the square:

$$
y = 2 - \left[(\cos x + 10)^2 - 100\right] = 102 - (\cos x + 10)^2
$$

Here $\cos x \in [-1, 1]$, so $\cos x + 10 \in [3, 4]$. Notice that $\cos x = -10$ is impossible, so the minimum of $(\cos x + 10)^2$ is $9^2 = 81$ (at $\cos x = -1$) and the maximum is $11^2 = 121$ (at $\cos x = 1$):

$$
y_{\max} = 102 - 81 = 21, \qquad y_{\min} = 102 - 121 = -19
$$

Therefore, the range of $y$ is $[-19, 21]$.

### Example 11: Upward-Opening Quadratic in $\cos x$

Find the maximum and minimum values of $y = \cos^2 x - 4\cos x + 13$.

**Idea / Strategy:** Complete the square in $\cos x$ and evaluate at the endpoints of $[-1, 1]$, since the vertex $\cos x = 2$ lies outside $[-1, 1]$.

**Solution:**

Complete the square:

$$
y = (\cos^2 x - 4\cos x + 4) + 9 = (\cos x - 2)^2 + 9
$$

Since $-1 \le \cos x \le 1$, subtracting $2$ gives $-3 \le \cos x - 2 \le -1$. Squaring this interval reverses the order:

$$
1 \le (\cos x - 2)^2 \le 9
$$

Adding $9$ gives:

$$
10 \le y \le 18
$$

Thus, $y_{\max} = 18$ (when $\cos x = -1$) and $y_{\min} = 10$ (when $\cos x = 1$).

---

## Type-IV: Reciprocal Relationships ($\tan/\cot$, $\sec/\cos$, $\sin/\operatorname{cosec}$)

When an expression is the sum of squares of two reciprocal trigonometric ratios such as $\tan^2\theta$ and $\cot^2\theta$, $\sec^2\theta$ and $\cos^2\theta$, or $\sin^2\theta$ and $\operatorname{cosec}^2\theta$ the expression is unbounded above, so we look for its **minimum value**.

### Key Identities and Proofs

1. **For $y = a^2\tan^2\theta + b^2\cot^2\theta$ ($a, b \ge 0$):**

Rewrite as a perfect square plus a constant:

$$
y = (a\tan\theta - b\cot\theta)^2 + 2(a\tan\theta)(b\cot\theta) = (a\tan\theta - b\cot\theta)^2 + 2ab
$$

Since $(a\tan\theta - b\cot\theta)^2 \ge 0$, we have $y \ge 2ab$. Equality holds when $a\tan\theta - b\cot\theta = 0$, i.e., $\tan^2\theta = \frac{b}{a}$ (which is always achievable for real $\theta$ when $a > 0, b \ge 0$). Thus:

$$
y_{\min} = 2ab
$$

*Why can't we write $y = (a\tan\theta + b\cot\theta)^2 - 2ab$ to claim $y_{\min} = -2ab$?* Because $a\tan\theta + b\cot\theta = 0$ would require $\tan^2\theta = -\frac{b}{a} < 0$, which is impossible for real $\theta$!

2. **For $y = a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta$ ($a, b \ge 0$):**

Use $\sec^2\theta = 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta = 1 + \cot^2\theta$:

$$
y = a^2(1 + \tan^2\theta) + b^2(1 + \cot^2\theta) = a^2 + b^2 + a^2\tan^2\theta + b^2\cot^2\theta
$$

$$
y = a^2 + b^2 + (a\tan\theta - b\cot\theta)^2 + 2ab = (a + b)^2 + (a\tan\theta - b\cot\theta)^2
$$

Thus $y \ge (a + b)^2$, with equality when $\tan^2\theta = \frac{b}{a}$:

$$
y_{\min} = (a + b)^2
$$

### Example 12: Minimum of $a^2\tan^2\theta + b^2\cot^2\theta$

Find the minimum value of $y = a^2\tan^2\theta + b^2\cot^2\theta$ ($a, b > 0$).

**Idea / Strategy:** Form a perfect square $(a\tan\theta - b\cot\theta)^2$ and check that equality is achievable for a real angle $\theta$.

**Solution:**

$$
y = (a\tan\theta - b\cot\theta)^2 + 2ab
$$

Since $(a\tan\theta - b\cot\theta)^2 \ge 0$, the minimum occurs when $a\tan\theta = b\cot\theta$, which gives $\tan^2\theta = \frac{b}{a} > 0$, or $\tan\theta = \pm\sqrt{\frac{b}{a}}$. Since $\tan\theta$ can take any real value, this is achievable. Hence:

$$
y_{\min} = 2ab
$$

### Example 13: Minimum of $a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta$

Find the minimum value of $y = a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta$ ($a, b > 0$).

**Idea / Strategy:** Convert $\sec^2\theta$ and $\operatorname{cosec}^2\theta$ into $\tan^2\theta$ and $\cot^2\theta$ so the constant terms combine with $2ab$ into $(a + b)^2$.

**Solution:**

$$
y = a^2(1 + \tan^2\theta) + b^2(1 + \cot^2\theta) = a^2 + b^2 + a^2\tan^2\theta + b^2\cot^2\theta
$$

$$
y = a^2 + b^2 + 2ab + (a\tan\theta - b\cot\theta)^2 = (a + b)^2 + (a\tan\theta - b\cot\theta)^2
$$

The squared term vanishes when $a\tan\theta = b\cot\theta$, i.e., $\tan\theta = \pm\sqrt{\frac{b}{a}}$. Therefore:

$$
y_{\min} = (a + b)^2
$$

### Example 14: Minimum of $8\sec^2\theta + 18\cos^2\theta$

Find the minimum value of $y = 8\sec^2\theta + 18\cos^2\theta$.

**Idea / Strategy:** Rewrite as $(2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 24$, and verify that $2\sqrt{2}\sec\theta = 3\sqrt{2}\cos\theta$ gives a valid value of $\cos^2\theta \le 1$.

**Solution:**

Write $8\sec^2\theta = (2\sqrt{2}\sec\theta)^2$ and $18\cos^2\theta = (3\sqrt{2}\cos\theta)^2$:

$$
y = (2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 2(2\sqrt{2}\sec\theta)(3\sqrt{2}\cos\theta)
$$

Since $\sec\theta \cos\theta = 1$, the cross term simplifies to $2 \times 2\sqrt{2} \times 3\sqrt{2} = 24$:

$$
y = (2\sqrt{2}\sec\theta - 3\sqrt{2}\cos\theta)^2 + 24
$$

Check if equality is possible:

$$
2\sqrt{2}\sec\theta = 3\sqrt{2}\cos\theta \implies \cos^2\theta = \frac{2\sqrt{2}}{3\sqrt{2}} = \frac{2}{3}
$$

Since $\frac{2}{3} \in (0, 1]$, this is valid for real $\theta$. Therefore:

$$
y_{\min} = 24
$$

### Example 15: Minimum of $4\sin^2\theta + \operatorname{cosec}^2\theta$

Find the minimum value of $y = 4\sin^2\theta + \operatorname{cosec}^2\theta$.

**Idea / Strategy:** Form the square $(2\sin\theta - \operatorname{cosec}\theta)^2 + 4$ and verify that $\sin^2\theta \le 1$ at equality.

**Solution:**

$$
y = (2\sin\theta - \operatorname{cosec}\theta)^2 + 2(2\sin\theta)(\operatorname{cosec}\theta) = (2\sin\theta - \operatorname{cosec}\theta)^2 + 4
$$

Setting $2\sin\theta - \operatorname{cosec}\theta = 0$ gives:

$$
2\sin\theta = \frac{1}{\sin\theta} \implies \sin^2\theta = \frac{1}{2}
$$

Since $\frac{1}{2} \in (0, 1]$, equality is achieved (for instance, at $\theta = \frac{\pi}{4}$). Thus:

$$
y_{\min} = 4
$$

---

## Quick Formula Summary

| Concept / Type | Formula / Range | Condition / Domain |
| :--- | :--- | :--- |
| Boundedness of $\sin x, \cos x$ | $[-1, 1]$ | $x \in \mathbb{R}$ |
| Boundedness of $\sin^2 x, \cos^2 x$ | $[1]$ | $x \in \mathbb{R}$ |
| Boundedness of $\sec x, \operatorname{cosec} x$ | $(-\infty, -1] \cup [1, \infty)$ | $\cos x \neq 0$ / $\sin x \neq 0$ |
| Boundedness of $\tan^2 x, \cot^2 x$ | $[0, \infty)$ | $\cos x \neq 0$ / $\sin x \neq 0$ |
| Linear combination (Type-II) | $-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}$ | Same argument $x$; $a, b \in \mathbb{R}$ |
| Quadratic in $\sin x$ or $\cos x$ (Type-III) | Complete the square: $A(u - h)^2 + k$ | $u = \sin x$ or $\cos x \in [-1, 1]$ |
| Reciprocal $\tan/\cot$ (Type-IV) | $a^2\tan^2\theta + b^2\cot^2\theta \ge 2ab$ | $a, b \ge 0$; equality at $\tan^2\theta = \frac{b}{a}$ |
| Reciprocal $\sec/\operatorname{cosec}$ (Type-IV) | $a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta \ge (a + b)^2$ | $a, b \ge 0$; equality at $\tan^2\theta = \frac{b}{a}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting domain exclusions after simplifying:**
   - **Wrong:** $4\tan x \cos x = 4\sin x \in [-4, 4]$.
   - **Right:** $\tan x$ is undefined when $\cos x = 0$ (where $\sin x = \pm 1$), so $4\tan x \cos x \in (-4, 4)$.

2. **Assuming the quadratic vertex is always reachable:**
   - **Wrong:** For $y = (\cos x - 2)^2 + 9$, concluding $y_{\min} = 9$ by setting $\cos x - 2 = 0$.
   - **Right:** $\cos x = 2$ is impossible because $\cos x \in [-1, 1]$. The minimum occurs at the closest valid value $\cos x = 1$, giving $y_{\min} = (1 - 2)^2 + 9 = 10$.

3. **Using the wrong sign in Type-IV perfect squares:**
   - **Wrong:** Writing $a^2\tan^2\theta + b^2\cot^2\theta = (a\tan\theta + b\cot\theta)^2 - 2ab$ and claiming the minimum is $-2ab$.
   - **Right:** For $a, b > 0$, $a\tan\theta + b\cot\theta = 0$ requires $\tan^2\theta = -\frac{b}{a} < 0$, which has no real solution. Use $(a\tan\theta - b\cot\theta)^2 + 2ab \ge 2ab$.

4. **Blindly applying $2ab$ to $\sin^2\theta / \operatorname{cosec}^2\theta$ or $\sec^2\theta / \cos^2\theta$ without checking achievability:**
   - **Wrong:** Saying the minimum of $\sin^2\theta + 9\operatorname{cosec}^2\theta$ is $2\sqrt{1 \times 9} = 6$.
   - **Right:** Equality in $(\sin\theta - 3\operatorname{cosec}\theta)^2 + 6$ requires $\sin^2\theta = 3$, which is impossible since $\sin^2\theta \le 1$. Always verify that $\sin^2\theta \le 1$ (or $\cos^2\theta \le 1$) at equality!

---

## Quick Check (Try It Yourself)

1. Find the range of $y = 6\sin x - 8\cos x + 12$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 6$ and $b = -8$, so $\sqrt{a^2 + b^2} = \sqrt{6^2 + (-8)^2} = \sqrt{100} = 10$.

$$-10 \le 6\sin x - 8\cos x \le 10$$

Adding $12$ to all parts gives $2 \le y \le 22$, so the range is $[5, 6]$.

</details>

2. Find the maximum and minimum values of $y = \sin^2 x + 4\sin x + 7$.

<details>
<summary>Show Answer & Explanation</summary>

Complete the square in $\sin x$:

$$y = (\sin x + 2)^2 + 3$$

Since $-1 \le \sin x \le 1$, we have $1 \le \sin x + 2 \le 3$, so $1 \le (\sin x + 2)^2 \le 9$. Adding $3$ gives:

$$y_{\min} = 1 + 3 = 4 \text{ (at } \sin x = -1\text{)}, \qquad y_{\max} = 9 + 3 = 12 \text{ (at } \sin x = 1\text{)}$$

</details>

3. Find the minimum value of $y = 9\sec^2\theta + 16\operatorname{cosec}^2\theta$.

<details>
<summary>Show Answer & Explanation</summary>

This is of the form $a^2\sec^2\theta + b^2\operatorname{cosec}^2\theta$ with $a = 3$ and $b = 4$. Rewriting via $\sec^2\theta = 1 + \tan^2\theta$ and $\operatorname{cosec}^2\theta = 1 + \cot^2\theta$:

$$y = (3 + 4)^2 + (3\tan\theta - 4\cot\theta)^2 = 49 + (3\tan\theta - 4\cot\theta)^2$$

Equality holds when $\tan^2\theta = \frac{4}{3}$, so $y_{\min} = 49$.

</details>

