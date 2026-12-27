# Composition Properties and Periodic Graphs of Inverse Trigonometric Functions

## Introduction

Have you ever wondered why $\sin(\sin^{-1}(0.5)) = 0.5$, yet $\sin^{-1}(\sin(10))$ is **not** $10$?

In trigonometry, a function and its inverse only "cancel" each other cleanly when the input stays inside the **restricted domain** where the function is one-to-one (invertible). Outside that window, composing an inverse trigonometric function with a trigonometric function produces **periodic sawtooth and triangle-wave graphs** instead of a simple straight line $y = x$.

Mastering these two composition rules **Property 1** ($T(T^{-1}(x))$) and **Property 2** ($T^{-1}(T(x))$) is essential for JEE Main and Advanced. They appear constantly in expression simplification, trigonometric equations, inequalities, and calculus problems involving definite integrals and differentiability.

### Prerequisites

Before diving in, make sure you are comfortable with:
- The **domains and principal value ranges** of all six inverse trigonometric functions ($\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, $\cot^{-1} x$, $\operatorname{cosec}^{-1} x$, $\sec^{-1} x$).
- Basic trigonometric quadrant rules and allied angles (such as $\sin(\pi - \theta) = \sin \theta$ and $\tan(\pi + \theta) = \tan \theta$).
- Approximate values of $\pi \approx 3.14159$, $\frac{\pi}{2} \approx 1.5708$, $2\pi \approx 6.2832$, and $3\pi \approx 9.4248$ for locating radian inputs on the number line.

---

## Property 1: Composing $T(T^{-1}(x))$

![Graphs of arccos(x), cos(x), and the identity line y = x](assets/arccos-cos-identity-svg.webp)
*Figure: Reflection symmetry of cosine and arccosine across the identity line y = x on their restricted domains.*

### Intuition and Formula

When you evaluate $T(T^{-1}(x))$, the **inner function** $T^{-1}(x)$ first takes a valid ratio $x$ and returns the unique principal angle $\theta$ whose trigonometric ratio is $x$. When you then apply the **outer function** $T$ to that angle $\theta$, you simply recover the original ratio $x$.

Because $T^{-1}(x)$ is only defined on its restricted domain, the composition $T(T^{-1}(x)) = x$ holds **only on the domain of $T^{-1}(x)$**. Furthermore, because the graph of $y = T(T^{-1}(x))$ is just a segment (or two rays) of the line $y = x$ rather than a repeating wave, **all six functions of the form $T(T^{-1}(x))$ are aperiodic**.

| Function | Expression | Domain (Condition for $= x$) | Periodicity |
| :--- | :--- | :--- | :--- |
| Sine of arcsine | $\sin(\sin^{-1} x) = x$ | $x \in [-1, 1]$ | Aperiodic |
| Cosine of arccosine | $\cos(\cos^{-1} x) = x$ | $x \in [-1, 1]$ | Aperiodic |
| Tangent of arctangent | $\tan(\tan^{-1} x) = x$ | $x \in \mathbb{R}$ | Aperiodic |
| Cotangent of arccotangent | $\cot(\cot^{-1} x) = x$ | $x \in \mathbb{R}$ | Aperiodic |
| Cosecant of arccosecant | $\operatorname{cosec}(\operatorname{cosec}^{-1} x) = x$ | $x \in (-\infty, -1] \cup [1, \infty)$ | Aperiodic |
| Secant of arcsecant | $\sec(\sec^{-1} x) = x$ | $x \in (-\infty, -1] \cup [1, \infty)$ | Aperiodic |

### Step-by-Step Derivation

Let $\theta = \sin^{-1} x$ for any $x \in [-1, 1]$. By definition of the inverse sine function, $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ is the angle satisfying $\sin \theta = x$. Substituting $\theta = \sin^{-1} x$ back into $\sin \theta = x$ gives:

$$
\sin(\sin^{-1} x) = x, \quad x \in [-1, 1]
$$

The exact same reasoning applies to the other five functions on their respective domains:
- For $\tan(\tan^{-1} x)$ and $\cot(\cot^{-1} x)$, the domain is all real numbers $\mathbb{R}$, so the graph is the entire line $y = x$.
- For $\sin(\sin^{-1} x)$ and $\cos(\cos^{-1} x)$, the graph is the line segment $y = x$ restricted to $[-1, 1]$.
- For $\operatorname{cosec}(\operatorname{cosec}^{-1} x)$ and $\sec(\sec^{-1} x)$, the graph consists of the two rays of $y = x$ on $(-\infty, -1]$ and $[1, \infty)$, with a gap on $(-1, 1)$.

### Evaluating Mixed Expressions $T_1(T_2^{-1}(x))$

What if the outer function $T_1$ and the inner inverse function $T_2^{-1}$ are **different**? Since every inverse trigonometric function represents an angle $\theta$, you can set $\theta = T_2^{-1}(x)$, use trigonometric identities (or a right-triangle relation) while respecting the quadrant of $\theta$, and then evaluate $T_1(\theta)$.

### Example 1: Evaluating $\sin(\cos^{-1}(3/5))$

**Idea / Strategy:** Let the inner inverse function equal an angle $\theta$, note its quadrant, and use $\sin^2 \theta + \cos^2 \theta = 1$ to find $\sin \theta$.

1. Let $\theta = \cos^{-1}\left(\frac{3}{5}\right)$.
2. Since $\frac{3}{5} > 0$, $\theta$ lies in the first quadrant $\left(0, \frac{\pi}{2}\right)$, where both $\sin \theta > 0$ and $\cos \theta > 0$.
3. By definition, $\cos \theta = \frac{3}{5}$.
4. Using the Pythagorean identity:

$$
\sin \theta = \sqrt{1 - \cos^2 \theta} = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \sqrt{1 - \frac{9}{25}} = \sqrt{\frac{16}{25}} = \frac{4}{5}
$$

5. Therefore:

$$
\sin\left(\cos^{-1}\left(\frac{3}{5}\right)\right) = \sin \theta = \frac{4}{5}
$$

### Example 2: Evaluating $\cos(\tan^{-1}(3/4))$

**Idea / Strategy:** Set $\theta = \tan^{-1}(3/4)$, check the quadrant of $\theta$, and use the identity $\cos \theta = \frac{1}{\sqrt{1 + \tan^2 \theta}}$.

1. Let $\theta = \tan^{-1}\left(\frac{3}{4}\right)$.
2. Since $\frac{3}{4} > 0$, $\theta \in \left(0, \frac{\pi}{2}\right)$ is an acute angle, so $\cos \theta > 0$.
3. By definition, $\tan \theta = \frac{3}{4}$.
4. Using $\sec^2 \theta = 1 + \tan^2 \theta$, we have $\cos \theta = \frac{1}{\sqrt{1 + \tan^2 \theta}}$:

$$
\cos \theta = \frac{1}{\sqrt{1 + \left(\frac{3}{4}\right)^2}} = \frac{1}{\sqrt{1 + \frac{9}{16}}} = \frac{1}{\sqrt{\frac{25}{16}}} = \frac{4}{5}
$$

5. Hence:

$$
\cos\left(\tan^{-1}\left(\frac{3}{4}\right)\right) = \cos \theta = \frac{4}{5}
$$

### Example 3: Evaluating $\sin\left(\frac{\pi}{2} - \sin^{-1}\left(-\frac{1}{2}\right)\right)$

**Idea / Strategy:** Evaluate the inner inverse trigonometric angle using its principal value range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, then simplify the outer sine expression.

1. First evaluate $\sin^{-1}\left(-\frac{1}{2}\right)$. Since the range of $\sin^{-1} x$ is $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, we get:

$$
\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}
$$

2. Substitute this angle into the outer expression:

$$
\sin\left(\frac{\pi}{2} - \left(-\frac{\pi}{6}\right)\right) = \sin\left(\frac{\pi}{2} + \frac{\pi}{6}\right) = \sin\left(\frac{2\pi}{3}\right)
$$

3. Since $\sin\left(\frac{2\pi}{3}\right) = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right)$, we obtain:

$$
\sin\left(\frac{\pi}{2} - \sin^{-1}\left(-\frac{1}{2}\right)\right) = \frac{\sqrt{3}}{2}
$$

---

## Property 2: Composing $T^{-1}(T(x))$ and Periodic Graphs

### Intuition: Why $T^{-1}(T(x))$ Is Not Always $x$

In $T^{-1}(T(x))$, the **inner function** $T(x)$ accepts any angle $x$ in its domain (for example, $x = 10$ radians or $x = \frac{23\pi}{5}$). However, the **outer function** $T^{-1}$ can only output an angle $\theta$ inside its **principal value branch**.

Because $T(x)$ is periodic, infinitely many angles produce the same trigonometric value. So $T^{-1}(T(x))$ asks: *"Which angle $\theta$ inside the principal value range has the exact same $T$-value as $x$?"* As $x$ increases beyond the principal branch, the output $\theta$ folds back and repeats periodically.

```mermaid
flowchart TD
    A["Input angle x in domain of T"] --> B{"Is x in the principal range of T^-1?"}
    B -- "Yes" --> C["T^-1(T(x)) = x"]
    B -- "No" --> D["Shift x by period or use symmetry to find theta in principal range with T(theta) = T(x)"]
    D --> E["T^-1(T(x)) = theta"]
```

---

### $y = \sin^{-1}(\sin x)$ and $y = \operatorname{cosec}^{-1}(\operatorname{cosec} x)$

![Periodic triangle wave alternating between positive and negative linear slopes](assets/triangle-wave-svg.webp)
*Figure: A periodic triangle-wave pattern, illustrating the alternating +1 and -1 slope branches of y = sin^-1(sin x).*

#### Theory and Piecewise Branches

1. **$y = \sin^{-1}(\sin x)$**:
   - **Domain:** $x \in \mathbb{R}$
   - **Range:** $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$
   - **Period:** $2\pi$ (since $\sin(x + 2\pi) = \sin x$)
   - **Parity:** Odd function, because $\sin^{-1}(\sin(-x)) = \sin^{-1}(-\sin x) = -\sin^{-1}(\sin x)$.

Let's derive the piecewise branches around $x = 0$:
- For $x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $x$ is already in the principal range, so $\sin^{-1}(\sin x) = x$.
- For $x \in \left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$, we have $-\frac{\pi}{2} \le \pi - x \le \frac{\pi}{2}$, and $\sin(\pi - x) = \sin x$. Thus $\sin^{-1}(\sin x) = \pi - x$.
- For $x \in \left[-\frac{3\pi}{2}, -\frac{\pi}{2}\right]$, we have $-\frac{\pi}{2} \le -\pi - x \le \frac{\pi}{2}$, and $\sin(-\pi - x) = -\sin(\pi + x) = \sin x$. Thus $\sin^{-1}(\sin x) = -\pi - x$.
- Extending by periodicity $2\pi$: on $\left[\frac{3\pi}{2}, \frac{5\pi}{2}\right]$, $y = x - 2\pi$; on $\left[-\frac{5\pi}{2}, -\frac{3\pi}{2}\right]$, $y = 2\pi + x$.

| Interval of $x$ | Branch of $\sin^{-1}(\sin x)$ | Slope |
| :--- | :--- | :--- |
| $\left[-\frac{5\pi}{2}, -\frac{3\pi}{2}\right]$ | $2\pi + x$ | $+1$ |
| $\left[-\frac{3\pi}{2}, -\frac{\pi}{2}\right]$ | $-(\pi + x) = -\pi - x$ | $-1$ |
| $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ | $x$ | $+1$ |
| $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$ | $\pi - x$ | $-1$ |
| $\left[\frac{3\pi}{2}, \frac{5\pi}{2}\right]$ | $x - 2\pi$ | $+1$ |

2. **$y = \operatorname{cosec}^{-1}(\operatorname{cosec} x)$**:
   - **Domain:** $x \in \mathbb{R} - \{n\pi : n \in \mathbb{Z}\}$ (since $\operatorname{cosec} x$ is undefined at $x = n\pi$)
   - **Range:** $y \in \left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right]$
   - **Period:** $2\pi$
   - **Parity:** Odd function.
   - Its graph and piecewise branches are **identical to $y = \sin^{-1}(\sin x)$**, except that all points $x = n\pi$ (where $y = 0$) are excluded with open holes.

### Example 4: Evaluating $\sin^{-1}(\sin 10)$

**Idea / Strategy:** Locate $10$ radians relative to multiples of $\pi$ ($\pi \approx 3.1416$, $3\pi \approx 9.4248$, $\frac{7\pi}{2} \approx 10.9956$), and express it as $3\pi - \alpha$ or use the branch on $\left[\frac{5\pi}{2}, \frac{7\pi}{2}\right]$.

1. Check if $\theta = 10$ lies in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \approx [-1.57, 1.57]$. It does not.
2. Since $\pi \approx 3.1416$, we have $3\pi \approx 9.4248$, so $3\pi - 10 \approx -0.5752$.
3. Notice that $-0.5752$ lies strictly inside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
4. Check the sine value:

$$
\sin(3\pi - 10) = \sin(\pi - 10) = \sin 10
$$

5. Therefore:

$$
\sin^{-1}(\sin 10) = \sin^{-1}(\sin(3\pi - 10)) = 3\pi - 10
$$

### Example 5: Solving the Inequality $\sin^{-1}(\sin 5) > x^2 - 4x$

**Idea / Strategy:** First simplify the constant $\sin^{-1}(\sin 5)$ to a principal angle in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, then solve the resulting quadratic inequality.

1. Locate $5$ radians: $2\pi \approx 6.2832$, so $5 - 2\pi \approx -1.2832$, which lies in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. Since $\sin(5 - 2\pi) = \sin 5$, we have:

$$
\sin^{-1}(\sin 5) = \sin^{-1}(\sin(5 - 2\pi)) = 5 - 2\pi
$$

3. Substitute into the inequality:

$$
5 - 2\pi > x^2 - 4x \implies x^2 - 4x + (2\pi - 5) < 0
$$

4. Find the roots of $x^2 - 4x + (2\pi - 5) = 0$ using the quadratic formula:

$$
x = \frac{4 \pm \sqrt{16 - 4(2\pi - 5)}}{2} = 2 \pm \sqrt{4 - (2\pi - 5)} = 2 \pm \sqrt{9 - 2\pi}
$$

5. Note that $9 - 2\pi \approx 9 - 6.2832 = 2.7168 > 0$, so the roots are real and distinct. Since the parabola opens upward, the inequality holds between the roots:

$$
x \in \left(2 - \sqrt{9 - 2\pi},\; 2 + \sqrt{9 - 2\pi}\right)
$$

---

### $y = \cos^{-1}(\cos x)$ and $y = \sec^{-1}(\sec x)$

#### Theory and Piecewise Branches

1. **$y = \cos^{-1}(\cos x)$**:
   - **Domain:** $x \in \mathbb{R}$
   - **Range:** $y \in [0, \pi]$
   - **Period:** $2\pi$
   - **Parity:** Even function, because $\cos^{-1}(\cos(-x)) = \cos^{-1}(\cos x)$.

Let's derive the piecewise branches on $[-\pi, \pi]$:
- For $x \in [0, \pi]$, $x$ lies in the principal range $[0, \pi]$, so $\cos^{-1}(\cos x) = x$.
- For $x \in [-\pi, 0]$, we have $-x \in [0, \pi]$ and $\cos(-x) = \cos x$, so $\cos^{-1}(\cos x) = -x$.
- Extending periodically by $2\pi$: on $[\pi, 2\pi]$, $y = 2\pi - x$; on $[2\pi, 3\pi]$, $y = x - 2\pi$.

| Interval of $x$ | Branch of $\cos^{-1}(\cos x)$ | Slope |
| :--- | :--- | :--- |
| $[-2\pi, -\pi]$ | $x + 2\pi$ | $+1$ |
| $[-\pi, 0]$ | $-x$ | $-1$ |
| $(0, \pi]$ | $x$ | $+1$ |
| $[\pi, 2\pi]$ | $2\pi - x$ | $-1$ |

2. **$y = \sec^{-1}(\sec x)$**:
   - **Domain:** $x \in \mathbb{R} - \left\{(2n - 1)\frac{\pi}{2} : n \in \mathbb{Z}\right\}$ (since $\sec x$ is undefined where $\cos x = 0$)
   - **Range:** $y \in \left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$
   - **Period:** $2\pi$
   - **Parity:** Even function.
   - Its graph and piecewise branches are **identical to $y = \cos^{-1}(\cos x)$**, except that odd multiples of $\frac{\pi}{2}$ (where $y = \frac{\pi}{2}$) are excluded.

### Example 6: Proving $\cos^{-1}(\cos(1 + \sin x)) = 1 + \sin x$ for all $x \in \mathbb{R}$

**Idea / Strategy:** Find the range of the inner angle $\theta = 1 + \sin x$ and check whether it always lies inside $[0, \pi]$.

1. For all $x \in \mathbb{R}$, we know that $-1 \le \sin x \le 1$.
2. Add $1$ to all parts of the inequality:

$$
0 \le 1 + \sin x \le 2
$$

3. Since $\pi \approx 3.1416$, the interval $[1]$ is completely contained inside the principal value range $[0, \pi]$ of $\cos^{-1}$.
4. Because $1 + \sin x \in [0, \pi]$ for every $x \in \mathbb{R}$, the composition simplifies directly to the input:

$$
\cos^{-1}(\cos(1 + \sin x)) = 1 + \sin x \quad \forall \; x \in \mathbb{R}
$$

### Example 7: Evaluating $\sin^{-1}\left(\sin\frac{23\pi}{5}\right) + \cos^{-1}\left(\cos\frac{23\pi}{5}\right)$

**Idea / Strategy:** Reduce $\frac{23\pi}{5}$ into the principal range $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ for $\sin^{-1}$ and $[0, \pi]$ for $\cos^{-1}$ separately, then add the results.

1. First evaluate $\sin^{-1}\left(\sin\frac{23\pi}{5}\right)$:
   - Notice that $5\pi - \frac{23\pi}{5} = \frac{25\pi - 23\pi}{5} = \frac{2\pi}{5}$.
   - Check the principal range: $\frac{2\pi}{5} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
   - Check the sine value: $\sin\left(5\pi - \frac{23\pi}{5}\right) = \sin\left(\pi - \frac{23\pi}{5}\right) = \sin\left(\frac{23\pi}{5}\right)$.
   - Thus:

$$
\sin^{-1}\left(\sin\frac{23\pi}{5}\right) = \frac{2\pi}{5}
$$

2. Next evaluate $\cos^{-1}\left(\cos\frac{23\pi}{5}\right)$:
   - Notice that $\frac{23\pi}{5} - 4\pi = \frac{23\pi - 20\pi}{5} = \frac{3\pi}{5}$.
   - Check the principal range: $\frac{3\pi}{5} \in [0, \pi]$.
   - Check the cosine value: $\cos\left(\frac{23\pi}{5} - 4\pi\right) = \cos\left(\frac{23\pi}{5}\right)$.
   - Thus:

$$
\cos^{-1}\left(\cos\frac{23\pi}{5}\right) = \frac{3\pi}{5}
$$

3. Add the two values:

$$
\sin^{-1}\left(\sin\frac{23\pi}{5}\right) + \cos^{-1}\left(\cos\frac{23\pi}{5}\right) = \frac{2\pi}{5} + \frac{3\pi}{5} = \pi
$$

---

### $y = \tan^{-1}(\tan x)$ and $y = \cot^{-1}(\cot x)$

#### Theory and Piecewise Branches

1. **$y = \tan^{-1}(\tan x)$**:
   - **Domain:** $x \in \mathbb{R} - \left\{(2n - 1)\frac{\pi}{2} : n \in \mathbb{Z}\right\}$
   - **Range:** $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$
   - **Period:** $\pi$ (since $\tan(x + \pi) = \tan x$)
   - **Parity:** Odd function, because $\tan^{-1}(\tan(-x)) = -\tan^{-1}(\tan x)$.

Since $\tan x$ has period $\pi$, the graph is a repeating sequence of parallel line segments of slope $+1$:
- For $-\frac{3\pi}{2} < x < -\frac{\pi}{2}$, $x + \pi \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, so $\tan^{-1}(\tan x) = x + \pi$.
- For $-\frac{\pi}{2} < x < \frac{\pi}{2}$, $\tan^{-1}(\tan x) = x$.
- For $\frac{\pi}{2} < x < \frac{3\pi}{2}$, $x - \pi \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, so $\tan^{-1}(\tan x) = x - \pi$.

2. **$y = \cot^{-1}(\cot x)$**:
   - **Domain:** $x \in \mathbb{R} - \{n\pi : n \in \mathbb{Z}\}$
   - **Range:** $y \in (0, \pi)$
   - **Period:** $\pi$
   - **Parity:** **Neither even nor odd**, because the range $(0, \pi)$ is not symmetric about $0$.

Its piecewise branches are also parallel line segments of slope $+1$:
- For $-\pi < x < 0$, $x + \pi \in (0, \pi)$, so $\cot^{-1}(\cot x) = x + \pi$.
- For $0 < x < \pi$, $\cot^{-1}(\cot x) = x$.
- For $\pi < x < 2\pi$, $x - \pi \in (0, \pi)$, so $\cot^{-1}(\cot x) = x - \pi$.

| Interval of $x$ | Branch of $\tan^{-1}(\tan x)$ | Interval of $x$ | Branch of $\cot^{-1}(\cot x)$ |
| :--- | :--- | :--- | :--- |
| $\left(-\frac{3\pi}{2}, -\frac{\pi}{2}\right)$ | $x + \pi$ | $(-\pi, 0)$ | $x + \pi$ |
| $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ | $x$ | $(0, \pi)$ | $x$ |
| $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$ | $x - \pi$ | $(\pi, 2\pi)$ | $x - \pi$ |

### Example 8: Evaluating $\tan^{-1}(\tan(-6))$

**Idea / Strategy:** Shift $-6$ radians by an integer multiple of $\pi$ so that the resulting angle lies in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

1. Here $\theta = -6$ radians, which does not lie in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \approx (-1.5708, 1.5708)$.
2. Add $2\pi \approx 6.2832$: we get $2\pi - 6 \approx 0.2832$, which lies in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
3. Verify the tangent value:

$$
\tan(2\pi - 6) = -\tan 6 = \tan(-6)
$$

4. Therefore:

$$
\tan^{-1}(\tan(-6)) = \tan^{-1}(\tan(2\pi - 6)) = 2\pi - 6
$$

### Example 9: Evaluating $\cot^{-1}(\cot 4)$

**Idea / Strategy:** Shift $4$ radians by an integer multiple of $\pi$ so that the resulting angle lies in $(0, \pi)$.

1. Note that $4$ radians is greater than $\pi \approx 3.1416$, so it lies in $(\pi, 2\pi)$.
2. Subtract $\pi$: $4 - \pi \approx 0.8584$, which lies in $(0, \pi)$.
3. Using $\cot(\pi + \theta) = \cot \theta$:

$$
\cot^{-1}(\cot 4) = \cot^{-1}(\cot(\pi + (4 - \pi))) = \cot^{-1}(\cot(4 - \pi)) = 4 - \pi
$$

### Example 10: Solving $\tan^{-1}(\tan 3) = \tan^2 x$

**Idea / Strategy:** Simplify the left-hand side using the piecewise branch of $\tan^{-1}(\tan x)$ on $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, then check if the resulting equation for $\tan^2 x$ is valid.

1. Since $\frac{\pi}{2} \approx 1.5708 < 3 < \frac{3\pi}{2} \approx 4.7124$, $3$ lies in $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$.
2. On this interval, $\tan^{-1}(\tan x) = x - \pi$, so:

$$
\tan^{-1}(\tan 3) = 3 - \pi
$$

3. The equation becomes:

$$
\tan^2 x = 3 - \pi
$$

4. Since $\pi \approx 3.1416 > 3$, we have $3 - \pi < 0$. However, $\tan^2 x \ge 0$ for all real $x$ in the domain of $\tan x$.
5. Therefore, **no real value of $x$ satisfies the equation**.

### Example 11 (JEE Multi-Statement): Evaluating $\tan^{-1}\left(\tan\frac{47\pi}{7}\right)$ and Comparing $\tan^{-1} 2$ vs. $\cot^{-1} 2$

Identify which of the following statements are correct:
- (A) $\tan^{-1}\left(\tan\frac{47\pi}{7}\right)$ is negative.
- (B) $\cos^{-1}(\cos(1 + \sin x)) = 1 + \sin x$ for all $x \in \mathbb{R}$.
- (C) $\sin^{-1}\left(\sin\frac{23\pi}{5}\right) + \cos^{-1}\left(\cos\frac{23\pi}{5}\right) = \pi$.
- (D) $\tan^{-1} 2 > \cot^{-1} 2$.

**Idea / Strategy:** Test each statement independently using principal value ranges and monotonicity of inverse functions.

1. **Checking (A):**
   - Divide $47$ by $7$: $\frac{47\pi}{7} = 7\pi - \frac{2\pi}{7}$.
   - Since $-\frac{2\pi}{7} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ and $\tan\left(\frac{47\pi}{7}\right) = \tan\left(7\pi - \frac{2\pi}{7}\right) = \tan\left(-\frac{2\pi}{7}\right)$:

$$
\tan^{-1}\left(\tan\frac{47\pi}{7}\right) = -\frac{2\pi}{7} < 0
$$

   - So statement **(A) is correct**.

2. **Checking (B) and (C):**
   - From **Example 6**, $1 + \sin x \in [1] \subset [0, \pi]$ for all $x \in \mathbb{R}$, so **(B) is correct**.
   - From **Example 7**, $\sin^{-1}\left(\sin\frac{23\pi}{5}\right) + \cos^{-1}\left(\cos\frac{23\pi}{5}\right) = \frac{2\pi}{5} + \frac{3\pi}{5} = \pi$, so **(C) is correct**.

3. **Checking (D):**
   - Since $\tan^{-1} x$ is strictly increasing on $\mathbb{R}$ and $2 > 1$:

$$
\tan^{-1} 2 > \tan^{-1} 1 = \frac{\pi}{4}
$$

   - Using $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for all $x \in \mathbb{R}$:

$$
\cot^{-1} 2 = \frac{\pi}{2} - \tan^{-1} 2 < \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}
$$

   - Combining both inequalities gives $\tan^{-1} 2 > \frac{\pi}{4} > \cot^{-1} 2$, so **(D) is correct**.

4. **Conclusion:** All four statements **(A), (B), (C), and (D)** are correct.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain & Period |
| :--- | :--- | :--- |
| Property 1 (Sine / Cosine) | $\sin(\sin^{-1} x) = x$, $\cos(\cos^{-1} x) = x$ | $x \in [-1, 1]$; aperiodic |
| Property 1 (Tangent / Cotangent) | $\tan(\tan^{-1} x) = x$, $\cot(\cot^{-1} x) = x$ | $x \in \mathbb{R}$; aperiodic |
| Property 1 (Cosecant / Secant) | $\operatorname{cosec}(\operatorname{cosec}^{-1} x) = x$, $\sec(\sec^{-1} x) = x$ | $|x| \ge 1$; aperiodic |
| Property 2 (Sine) | $\sin^{-1}(\sin x) = x$ on $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\pi - x$ on $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$ | $x \in \mathbb{R}$; period $2\pi$, odd |
| Property 2 (Cosine) | $\cos^{-1}(\cos x) = -x$ on $[-\pi, 0]$, $x$ on $[0, \pi]$ | $x \in \mathbb{R}$; period $2\pi$, even |
| Property 2 (Tangent) | $\tan^{-1}(\tan x) = x$ on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $x - \pi$ on $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$ | $x \neq (2n-1)\frac{\pi}{2}$; period $\pi$, odd |
| Property 2 (Cotangent) | $\cot^{-1}(\cot x) = x$ on $(0, \pi)$, $x - \pi$ on $(\pi, 2\pi)$ | $x \neq n\pi$; period $\pi$, neither even nor odd |
| Property 2 (Cosecant) | $\operatorname{cosec}^{-1}(\operatorname{cosec} x)$ matches $\sin^{-1}(\sin x)$ with holes | $x \neq n\pi$; period $2\pi$, odd |
| Property 2 (Secant) | $\sec^{-1}(\sec x)$ matches $\cos^{-1}(\cos x)$ with holes | $x \neq (2n-1)\frac{\pi}{2}$; period $2\pi$, even |

---

## Common Mistakes and JEE Traps

1. **Blindly canceling $T^{-1}(T(x)) = x$:**
   - **Wrong:** $\sin^{-1}(\sin 10) = 10$ or $\tan^{-1}(\tan 3) = 3$.
   - **Right:** Always check whether the input lies in the principal value range of $T^{-1}$. Since $10 \notin \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\sin^{-1}(\sin 10) = 3\pi - 10$; since $3 \notin \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $\tan^{-1}(\tan 3) = 3 - \pi$.

2. **Forgetting holes in $\operatorname{cosec}^{-1}(\operatorname{cosec} x)$ and $\sec^{-1}(\sec x)$:**
   - **Wrong:** Assuming $\operatorname{cosec}^{-1}(\operatorname{cosec} x) = \sin^{-1}(\sin x)$ for all $x \in \mathbb{R}$.
   - **Right:** They match only where $\operatorname{cosec} x$ is defined! At $x = n\pi$, $\operatorname{cosec} x$ is undefined, so $x = n\pi$ is excluded from the domain. Similarly, $x = (2n - 1)\frac{\pi}{2}$ is excluded for $\sec^{-1}(\sec x)$.

3. **Confusing the period of $\tan^{-1}(\tan x)$ and $\cot^{-1}(\cot x)$ with $2\pi$:**
   - **Wrong:** Using period $2\pi$ for $\tan^{-1}(\tan x)$ or assuming $\cot^{-1}(\cot x)$ is an odd function.
   - **Right:** Both $\tan^{-1}(\tan x)$ and $\cot^{-1}(\cot x)$ have period $\pi$. Moreover, $\cot^{-1}(\cot x)$ has range $(0, \pi)$, so it is **neither even nor odd**.

4. **Missing domain restrictions in $T(T^{-1}(x))$:**
   - **Wrong:** Drawing $y = \sin(\sin^{-1} x)$ as the full line $y = x$ for all $x \in \mathbb{R}$.
   - **Right:** $y = \sin(\sin^{-1} x) = x$ is defined **only** for $x \in [-1, 1]$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\sin(\tan^{-1}(3/4))$.

<details>
<summary>Show Answer & Explanation</summary>

Let $\theta = \tan^{-1}\left(\frac{3}{4}\right)$. Since $\frac{3}{4} > 0$, $\theta \in \left(0, \frac{\pi}{2}\right)$ and $\tan \theta = \frac{3}{4}$. Using $\sin \theta = \frac{\tan \theta}{\sqrt{1 + \tan^2 \theta}}$:

$$
\sin\left(\tan^{-1}\left(\frac{3}{4}\right)\right) = \frac{3/4}{\sqrt{1 + 9/16}} = \frac{3/4}{5/4} = \frac{3}{5}
$$

</details>

2. Evaluate $\cos^{-1}(\cos 10)$.

<details>
<summary>Show Answer & Explanation</summary>

We need an angle $\theta \in [0, \pi]$ such that $\cos \theta = \cos 10$. Note that $3\pi \approx 9.4248$ and $4\pi \approx 12.5664$. Since $4\pi - 10 \approx 2.5664 \in [0, \pi]$ and $\cos(4\pi - 10) = \cos 10$:

$$
\cos^{-1}(\cos 10) = 4\pi - 10
$$

</details>

3. Find the value of $\tan^{-1}(\tan 4) + \cot^{-1}(\cot 4)$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\frac{\pi}{2} \approx 1.5708 < 4 < \frac{3\pi}{2} \approx 4.7124$, we have $\tan^{-1}(\tan 4) = 4 - \pi$. Also, since $\pi < 4 < 2\pi$, we have $\cot^{-1}(\cot 4) = 4 - \pi$. Adding them gives:

$$
\tan^{-1}(\tan 4) + \cot^{-1}(\cot 4) = (4 - \pi) + (4 - \pi) = 8 - 2\pi
$$

</details>

