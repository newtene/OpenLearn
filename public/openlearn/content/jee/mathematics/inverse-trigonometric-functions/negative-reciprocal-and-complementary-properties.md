# Negative, Reciprocal, and Complementary Angle Properties

## Introduction

Inverse trigonometric functions represent **angles** whose trigonometric ratios equal a given number $x$. Because standard trigonometric functions are periodic, they are only invertible when restricted to specific principal-value branches. As a result, manipulating negative arguments like $\cos^{-1}(-x)$, reciprocal arguments like $\tan^{-1}(1/x)$, or sums like $\sin^{-1} x + \cos^{-1} x$ requires careful attention to **quadrants** and **principal ranges** rather than naive algebraic guesswork.

Think of the principal-value range like a clock face where only two quadrants are active at any time:
- When $x > 0$, all six inverse trigonometric functions ($\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, $\cot^{-1} x$, $\sec^{-1} x$, $\operatorname{cosec}^{-1} x$) return an **acute angle** in the **1st quadrant**, $(0, \pi/2)$.
- When $x < 0$, the functions split into two families:
  - $\sin^{-1} x$, $\tan^{-1} x$, and $\operatorname{cosec}^{-1} x$ return angles in the **4th quadrant**, $[-\pi/2, 0)$.
  - $\cos^{-1} x$, $\cot^{-1} x$, and $\sec^{-1} x$ return **obtuse angles** in the **2nd quadrant**, $(\pi/2, \pi]$.
- The **3rd quadrant** is never used in the range of any inverse trigonometric function.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with the **domains and principal-value ranges** of the six inverse trigonometric functions and basic right-triangle trigonometric ratios.

| Function | Domain | Principal-Value Range |
| :--- | :--- | :--- |
| $\sin^{-1} x$ | $[-1, 1]$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\cos^{-1} x$ | $[-1, 1]$ | $[0, \pi]$ |
| $\tan^{-1} x$ | $\mathbb{R}$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |
| $\cot^{-1} x$ | $\mathbb{R}$ | $(0, \pi)$ |
| $\sec^{-1} x$ | $(-\infty, -1] \cup [1, \infty)$ | $[0, \pi] - \left\{\frac{\pi}{2}\right\}$ |
| $\operatorname{cosec}^{-1} x$ | $(-\infty, -1] \cup [1, \infty)$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$ |

---

## Property 3: Negative Argument Identities

When the input $x$ is replaced by $-x$, how does the output angle change? Because the six inverse trigonometric functions split into **odd-type** (4th quadrant for $x < 0$) and **$\pi$-complement** (2nd quadrant for $x < 0$) families, there are two distinct behaviors:

![Graphs of arcsin(x) and arccos(x) on (-1, 1) with y-axis in multiples of pi](assets/arcsin-arccos-pi-axis.webp)
*Figure: Comparison of y = arcsin(x) (odd symmetry about the origin) and y = arccos(x) (symmetric about (0, pi/2)) on [-1, 1].*

1. **Odd-function family** (symmetric about the origin):
   - $\sin^{-1}(-x) = -\sin^{-1} x$, for $|x| \le 1$
   - $\tan^{-1}(-x) = -\tan^{-1} x$, for $x \in \mathbb{R}$
   - $\operatorname{cosec}^{-1}(-x) = -\operatorname{cosec}^{-1} x$, for $|x| \ge 1$

2. **$\pi$-complement family** (symmetric about $(0, \pi/2)$):
   - $\cos^{-1}(-x) = \pi - \cos^{-1} x$, for $|x| \le 1$
   - $\cot^{-1}(-x) = \pi - \cot^{-1} x$, for $x \in \mathbb{R}$
   - $\sec^{-1}(-x) = \pi - \sec^{-1} x$, for $|x| \ge 1$

### Step-by-Step Proof

Let us prove one identity from each family.

**Proof of $\sin^{-1}(-x) = -\sin^{-1} x$ for $|x| \le 1$:**

Let $\theta = \sin^{-1}(-x)$. By definition, $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and

$$
\sin \theta = -x \implies -\sin \theta = x \implies \sin(-\theta) = x
$$

Since $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, we also have $-\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Taking $\sin^{-1}$ on both sides gives

$$
-\theta = \sin^{-1} x \implies \theta = -\sin^{-1} x
$$

Hence, $\sin^{-1}(-x) = -\sin^{-1} x$. The proofs for $\tan^{-1}(-x)$ and $\operatorname{cosec}^{-1}(-x)$ follow identically because their ranges are symmetric about $0$.

**Proof of $\cos^{-1}(-x) = \pi - \cos^{-1} x$ for $|x| \le 1$:**

Let $\theta = \cos^{-1}(-x)$. By definition, $\theta \in [0, \pi]$ and

$$
\cos \theta = -x \implies -\cos \theta = x \implies \cos(\pi - \theta) = x
$$

Since $0 \le \theta \le \pi$, multiplying by $-1$ and adding $\pi$ gives $0 \le \pi - \theta \le \pi$, which lies inside the principal range of $\cos^{-1}$. Therefore,

$$
\pi - \theta = \cos^{-1} x \implies \theta = \pi - \cos^{-1} x
$$

Hence, $\cos^{-1}(-x) = \pi - \cos^{-1} x$. The proofs for $\cot^{-1}(-x)$ and $\sec^{-1}(-x)$ follow the same logic because their ranges lie in $[0, \pi]$.

### Example 1: Evaluating a Negative Sine Inverse
Find the value of $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$.

**Idea / Strategy:** Use the odd-function identity $\sin^{-1}(-x) = -\sin^{-1} x$ directly since $\left|-\frac{\sqrt{3}}{2}\right| \le 1$.

1. Apply Property 3 for $\sin^{-1}(-x)$:

$$
\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right) = -\sin^{-1}\left(\frac{\sqrt{3}}{2}\right)
$$

2. Since $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$ and $\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, we get:

$$
\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right) = -\frac{\pi}{3}
$$

### Example 2: Combining Positive and Negative Inverse Arguments
Evaluate $\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$.

**Idea / Strategy:** Convert each negative argument to its positive-argument counterpart using Property 3 before substituting standard angles.

1. Evaluate each term individually:
   - $\tan^{-1}(1) = \frac{\pi}{4}$
   - $\cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$
   - $\sin^{-1}\left(-\frac{1}{2}\right) = -\sin^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{6}$

2. Add the three angles together:

$$
\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right) = \frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6}
$$

3. Combine $\frac{2\pi}{3} - \frac{\pi}{6} = \frac{4\pi - \pi}{6} = \frac{\pi}{2}$:

$$
= \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}
$$

### Example 3: Trigonometric Function of a Negative Inverse Expression
Evaluate $\sin\left(\frac{\pi}{2} - \sin^{-1}\left(-\frac{1}{2}\right)\right)$.

**Idea / Strategy:** Simplify the inner negative inverse sine first using $\sin^{-1}(-x) = -\sin^{-1} x$, then evaluate the outer sine.

1. Replace $\sin^{-1}\left(-\frac{1}{2}\right)$ with $-\sin^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{6}$:

$$
\sin\left(\frac{\pi}{2} - \sin^{-1}\left(-\frac{1}{2}\right)\right) = \sin\left(\frac{\pi}{2} - \left(-\frac{\pi}{6}\right)\right)
$$

2. Simplify the angle inside $\sin$:

$$
= \sin\left(\frac{\pi}{2} + \frac{\pi}{6}\right) = \sin\left(\frac{2\pi}{3}\right)
$$

3. Evaluate $\sin\left(\frac{2\pi}{3}\right)$:

$$
\sin\left(\frac{2\pi}{3}\right) = \sin\left(\pi - \frac{\pi}{3}\right) = \sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}
$$

---

## Property 4: Reciprocal Argument Identities

In ordinary trigonometry, $\operatorname{cosec} \theta = \frac{1}{\sin \theta}$, $\sec \theta = \frac{1}{\cos \theta}$, and $\cot \theta = \frac{1}{\tan \theta}$. In inverse trigonometry, taking the reciprocal of the argument $x$ switches between a function and its reciprocal partner **provided** we stay inside the correct principal-value branch!

![Graphs of arcsec(x) and arccsc(x) for |x| >= 1 with y-axis in multiples of pi](assets/arcsec-arccsc-graph.webp)
*Figure: Graphs of arcsec(x) and arccsc(x) on |x| >= 1, illustrating their principal-value branches matching cos^-1(1/x) and sin^-1(1/x).*

1. **Sine and Cosecant:**

$$
\sin^{-1}\left(\frac{1}{x}\right) = \operatorname{cosec}^{-1} x, \quad |x| \ge 1
$$

2. **Cosine and Secant:**

$$
\cos^{-1}\left(\frac{1}{x}\right) = \sec^{-1} x, \quad |x| \ge 1
$$

3. **Tangent and Cotangent (sign-dependent!):**

$$
\tan^{-1}\left(\frac{1}{x}\right) = \begin{cases} \cot^{-1} x, & x > 0 \\ -\pi + \cot^{-1} x, & x < 0 \end{cases}
$$

4. **Cotangent and Tangent (sign-dependent!):**

$$
\cot^{-1}\left(\frac{1}{x}\right) = \begin{cases} \tan^{-1} x, & x > 0 \\ \pi + \tan^{-1} x, & x < 0 \end{cases}
$$

### Why Do $\tan^{-1}(1/x)$ and $\cot^{-1}(1/x)$ Split Into Two Cases?

- For $\sin^{-1}(1/x)$ and $\operatorname{cosec}^{-1} x$, both ranges are $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ (excluding $0$ for $\operatorname{cosec}^{-1} x$). They match on both positive and negative $x$, so no $\pi$ shift is ever needed.
- For $\cos^{-1}(1/x)$ and $\sec^{-1} x$, both ranges are $[0, \pi]$ (excluding $\frac{\pi}{2}$ for $\sec^{-1} x$). Again, they match on both positive and negative $x$.
- For $\tan^{-1}(1/x)$ and $\cot^{-1} x$, the ranges are **different**:
  - When $x > 0$, both $\tan^{-1}(1/x)$ and $\cot^{-1} x$ lie in $\left(0, \frac{\pi}{2}\right)$, so $\tan^{-1}(1/x) = \cot^{-1} x$.
  - When $x < 0$, $\tan^{-1}(1/x) \in \left(-\frac{\pi}{2}, 0\right)$ (4th quadrant), whereas $\cot^{-1} x \in \left(\frac{\pi}{2}, \pi\right)$ (2nd quadrant). They are separated by exactly $\pi$!

**Proof for $\tan^{-1}(1/x)$ when $x < 0$:**

Let $\theta = \tan^{-1}\left(\frac{1}{x}\right)$. Since $x < 0$, we have $\frac{1}{x} < 0$, so $\theta \in \left(-\frac{\pi}{2}, 0\right)$. By definition,

$$
\tan \theta = \frac{1}{x} \implies \cot \theta = x \implies \cot(\pi + \theta) = x
$$

Since $-\frac{\pi}{2} < \theta < 0$, adding $\pi$ gives $\frac{\pi}{2} < \pi + \theta < \pi$, which lies in $(0, \pi)$, the principal range of $\cot^{-1}$. Taking $\cot^{-1}$ on both sides:

$$
\pi + \theta = \cot^{-1} x \implies \theta = -\pi + \cot^{-1} x
$$

Similarly, for $\cot^{-1}(1/x)$ when $x < 0$, let $\phi = \cot^{-1}(1/x) \in \left(\frac{\pi}{2}, \pi\right)$. Then $\cot \phi = 1/x \implies \tan \phi = x \implies \tan(\phi - \pi) = x$ with $\phi - \pi \in \left(-\frac{\pi}{2}, 0\right)$, giving $\phi = \pi + \tan^{-1} x$.

### Example 4: Simplifying a Negative-Argument $\tan^{-1}(1/x)$ Expression
Evaluate $\tan^{-1}(-2) + \cot^{-1}\left(-\frac{1}{2}\right)$ using Property 4, and verify your answer.

**Idea / Strategy:** Apply Property 4 for $\cot^{-1}(1/x)$ with $x = -2 < 0$, then simplify.

1. Let $x = -2 < 0$, so $\frac{1}{x} = -\frac{1}{2}$. By Property 4 for $x < 0$:

$$
\cot^{-1}\left(\frac{1}{-2}\right) = \pi + \tan^{-1}(-2)
$$

2. Substitute this into the expression:

$$
\tan^{-1}(-2) + \cot^{-1}\left(-\frac{1}{2}\right) = \tan^{-1}(-2) + \pi + \tan^{-1}(-2) = \pi + 2\tan^{-1}(-2)
$$

3. Using Property 3 ($\tan^{-1}(-2) = -\tan^{-1}(2)$):

$$
= \pi - 2\tan^{-1}(2)
$$

4. **Check:** Since $\tan^{-1}(2) > \frac{\pi}{4}$, $\pi - 2\tan^{-1}(2) \in \left(0, \frac{\pi}{2}\right)$. Also, if you had mistakenly used $\cot^{-1}(1/x) = \tan^{-1}(x)$ for $x < 0$, you would have obtained $2\tan^{-1}(-2) < 0$, which is impossible because $\tan^{-1}(-2) \in (-\pi/2, 0)$ and $\cot^{-1}(-1/2) \in (\pi/2, \pi)$, so their sum must be positive!

### Example 5: Reciprocal Conversion in a Multi-Term Expression
Evaluate $\operatorname{cosec}^{-1}\left(\frac{2}{\sqrt{3}}\right) + \sec^{-1}(-2) - \cot^{-1}\left(-\frac{1}{\sqrt{3}}\right)$.

**Idea / Strategy:** Convert $\operatorname{cosec}^{-1}$ and $\sec^{-1}$ to $\sin^{-1}$ and $\cos^{-1}$ using Property 4, and handle negative arguments with Property 3 (or Property 4 for $\cot^{-1}(1/x)$ with $x < 0$).

1. Convert the first two terms using Property 4:
   - $\operatorname{cosec}^{-1}\left(\frac{2}{\sqrt{3}}\right) = \sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3}$
   - $\sec^{-1}(-2) = \cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$

2. Evaluate the third term using Property 4 for $x = -\sqrt{3} < 0$:

$$
\cot^{-1}\left(-\frac{1}{\sqrt{3}}\right) = \pi + \tan^{-1}(-\sqrt{3}) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}
$$

3. Combine all three terms:

$$
\frac{\pi}{3} + \frac{2\pi}{3} - \frac{2\pi}{3} = \frac{\pi}{3}
$$

---

## Property 5: Complementary Angle Identities

Just as $\sin\left(\frac{\pi}{2} - \theta\right) = \cos \theta$ in standard trigonometry, each pair of co-functions in inverse trigonometry sums to $\frac{\pi}{2}$ on their shared domain:

![Graphs of arctan(x) and arccot(x) showing their complementary sum pi/2](assets/arctan-arccot-graph.webp)
*Figure: Graphs of arctan(x) and arccot(x) over real x, showing arctan(x) + arccot(x) = pi/2.*

1. $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$, for $x \in [-1, 1]$ (i.e., $|x| \le 1$)
2. $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$, for $x \in \mathbb{R}$
3. $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$, for $x \in (-\infty, -1] \cup [1, \infty)$ (i.e., $|x| \ge 1$)

### Step-by-Step Proof

**Proof of $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ for $|x| \le 1$:**

Let $\theta = \sin^{-1} x$, so $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ and $\sin \theta = x$. Using the co-function identity $\cos\left(\frac{\pi}{2} - \theta\right) = \sin \theta$, we have

$$
\cos\left(\frac{\pi}{2} - \theta\right) = x
$$

Now check the range of $\frac{\pi}{2} - \theta$:

$$
-\frac{\pi}{2} \le \theta \le \frac{\pi}{2} \implies -\frac{\pi}{2} \le -\theta \le \frac{\pi}{2} \implies 0 \le \frac{\pi}{2} - \theta \le \pi
$$

Because $\frac{\pi}{2} - \theta$ lies in $[0, \pi]$, the principal range of $\cos^{-1}$, we can take $\cos^{-1}$ on both sides:

$$
\frac{\pi}{2} - \theta = \cos^{-1} x \implies \theta + \cos^{-1} x = \frac{\pi}{2} \implies \sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}
$$

The proofs for $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ (with $\frac{\pi}{2} - \theta \in (0, \pi)$ for $\theta \in (-\pi/2, \pi/2)$) and $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$ follow identically.

### Right-Triangle Inter-Conversion Between Inverse Functions

Since every inverse trigonometric function represents an **angle** $\theta$, we can convert between $\sin^{-1}$, $\cos^{-1}$, $\tan^{-1}$, $\cot^{-1}$, $\sec^{-1}$, and $\operatorname{cosec}^{-1}$ by drawing a **right-angled triangle** (for $x > 0$, where $\theta \in (0, \pi/2)$).

![Right triangle with angle theta, adjacent x, opposite y, and hypotenuse r](assets/right-triangle-conversion.webp)
*Figure: Right-triangle model used to convert between inverse trigonometric functions when the angle theta is acute.*

- Suppose $\cos^{-1}\left(\frac{3}{5}\right) = \theta$. Then $\cos \theta = \frac{\text{Adjacent}}{\text{Hypotenuse}} = \frac{3}{5}$.
- By the Pythagorean theorem, $\text{Opposite} = \sqrt{5^2 - 3^2} = 4$.
- Therefore, $\sin \theta = \frac{4}{5}$, $\tan \theta = \frac{4}{3}$, etc., so $\cos^{-1}\left(\frac{3}{5}\right) = \sin^{-1}\left(\frac{4}{5}\right) = \tan^{-1}\left(\frac{4}{3}\right)$.

**Warning:** If the argument is negative ($x < 0$), **first apply Property 3** to pull out the negative sign or $\pi$-complement, and only then draw the right triangle for the positive acute angle!

### Example 6: Evaluating Outer Trig Functions via Right-Triangle Conversion
Evaluate:
1. $\sin\left(\cos^{-1}\left(\frac{3}{5}\right)\right)$
2. $\cos\left(\tan^{-1}\left(\frac{3}{4}\right)\right)$

**Idea / Strategy:** Set the inner inverse function equal to $\theta$, use a right triangle (or fundamental trig identity) to find the required ratio, and check that $\theta$ is acute since the argument is positive.

1. For $\sin\left(\cos^{-1}\left(\frac{3}{5}\right)\right)$:
   - Let $\cos^{-1}\left(\frac{3}{5}\right) = \theta \in \left(0, \frac{\pi}{2}\right)$. Then $\cos \theta = \frac{3}{5}$.
   - Since $\theta$ is in the 1st quadrant, $\sin \theta > 0$, so:

$$
\sin \theta = \sqrt{1 - \cos^2 \theta} = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}
$$

   - Therefore, $\sin\left(\cos^{-1}\left(\frac{3}{5}\right)\right) = \sin \theta = \frac{4}{5}$.

2. For $\cos\left(\tan^{-1}\left(\frac{3}{4}\right)\right)$:
   - Let $\tan^{-1}\left(\frac{3}{4}\right) = \theta \in \left(0, \frac{\pi}{2}\right)$. Then $\tan \theta = \frac{3}{4}$.
   - Using $\cos \theta = \frac{1}{\sqrt{1 + \tan^2 \theta}}$ (positive because $\theta$ is acute):

$$
\cos \theta = \frac{1}{\sqrt{1 + \left(\frac{3}{4}\right)^2}} = \frac{1}{\sqrt{\frac{25}{16}}} = \frac{4}{5}
$$

   - Therefore, $\cos\left(\tan^{-1}\left(\frac{3}{4}\right)\right) = \cos \theta = \frac{4}{5}$.

### Example 7: Domain and Range Using Complementary Identity
Find the domain and range of $y = \sin^{-1} x + \cos^{-1} x + \tan^{-1} x$.

**Idea / Strategy:** Intersect the domains of all three terms, then collapse $\sin^{-1} x + \cos^{-1} x$ to $\frac{\pi}{2}$ using Property 5.

1. **Find the domain $D_f$:**
   - $\sin^{-1} x$ requires $x \in [-1, 1]$.
   - $\cos^{-1} x$ requires $x \in [-1, 1]$.
   - $\tan^{-1} x$ is defined for $x \in \mathbb{R}$.
   - Taking the intersection: $D_f = [-1, 1]$.

2. **Simplify the expression on $D_f$:**
   By Property 5, for all $x \in [-1, 1]$, $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$. Thus:

$$
y = \frac{\pi}{2} + \tan^{-1} x
$$

3. **Find the range $R_f$:**
   On $x \in [-1, 1]$, $\tan^{-1} x$ is strictly increasing and takes values in $\left[-\frac{\pi}{4}, \frac{\pi}{4}\right]$. Adding $\frac{\pi}{2}$ to both endpoints:

$$
R_f = \left[\frac{\pi}{2} - \frac{\pi}{4}, \frac{\pi}{2} + \frac{\pi}{4}\right] = \left[\frac{\pi}{4}, \frac{3\pi}{4}\right]
$$

### Example 8: Evaluating a Double-Angle Tangent Expression
Evaluate $\tan\left(2\tan^{-1}\left(\frac{1}{5}\right) - \frac{\pi}{4}\right)$.

**Idea / Strategy:** Let $\theta = \tan^{-1}(1/5)$, compute $\tan(2\theta)$ using the double-angle formula, and then apply $\tan(A - B)$.

1. Let $\theta = \tan^{-1}\left(\frac{1}{5}\right)$, so $\tan \theta = \frac{1}{5}$ and $\theta \in \left(0, \frac{\pi}{4}\right)$.

2. Compute $\tan(2\theta)$:

$$
\tan(2\theta) = \frac{2\tan \theta}{1 - \tan^2 \theta} = \frac{2\left(\frac{1}{5}\right)}{1 - \left(\frac{1}{5}\right)^2} = \frac{\frac{2}{5}}{\frac{24}{25}} = \frac{2}{5} \times \frac{25}{24} = \frac{5}{12}
$$

3. Now evaluate $\tan\left(2\theta - \frac{\pi}{4}\right)$ using $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$:

$$
\tan\left(2\theta - \frac{\pi}{4}\right) = \frac{\tan(2\theta) - \tan\left(\frac{\pi}{4}\right)}{1 + \tan(2\theta)\tan\left(\frac{\pi}{4}\right)} = \frac{\frac{5}{12} - 1}{1 + \frac{5}{12}(1)} = \frac{-\frac{7}{12}}{\frac{17}{12}} = -\frac{7}{17}
$$

### Example 9: Solving an Equation Using $\sin^{-1} u + \cos^{-1} v = \frac{\pi}{2}$
Solve $\sin^{-1}(x^2 - 2x + 1) + \cos^{-1}(x^2 - x) = \frac{\pi}{2}$.

**Idea / Strategy:** Use the equivalence $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2} \iff f(x) = g(x)$ with the domain condition $-1 \le f(x), g(x) \le 1$.

1. By Property 5, $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2}$ holds if and only if $f(x) = g(x)$ and $-1 \le f(x), g(x) \le 1$.
   (Why? Because $\cos^{-1}(g(x)) = \frac{\pi}{2} - \sin^{-1}(f(x)) = \cos^{-1}(f(x))$, and $\cos^{-1}$ is one-to-one.)

2. Set the arguments equal:

$$
x^2 - 2x + 1 = x^2 - x \implies -2x + 1 = -x \implies x = 1
$$

3. **Domain check:** At $x = 1$, $f(1) = 1^2 - 2(1) + 1 = 0 \in [-1, 1]$ and $g(1) = 1^2 - 1 = 0 \in [-1, 1]$. Both lie in $[-1, 1]$, so $x = 1$ is accepted as the solution.

### Example 10: Simplifying $\cos(2\cos^{-1} x + \sin^{-1} x)$ (JEE Level)
Find the value of $\cos(2\cos^{-1} x + \sin^{-1} x)$ when $x = \frac{1}{5}$.

**Idea / Strategy:** Split $2\cos^{-1} x$ into $\cos^{-1} x + \cos^{-1} x$ so that $\cos^{-1} x + \sin^{-1} x$ collapses to $\frac{\pi}{2}$ by Property 5.

1. Rewrite the angle inside $\cos$:

$$
\cos(2\cos^{-1} x + \sin^{-1} x) = \cos\left(\cos^{-1} x + (\sin^{-1} x + \cos^{-1} x)\right)
$$

2. For $x = \frac{1}{5} \in [-1, 1]$, Property 5 gives $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$:

$$
= \cos\left(\cos^{-1} x + \frac{\pi}{2}\right) = -\sin(\cos^{-1} x)
$$

3. Evaluate $\sin\left(\cos^{-1}\left(\frac{1}{5}\right)\right)$:
   Since $\frac{1}{5} > 0$, $\cos^{-1}\left(\frac{1}{5}\right)$ is an acute angle, so:

$$
\sin\left(\cos^{-1}\left(\frac{1}{5}\right)\right) = \sqrt{1 - \left(\frac{1}{5}\right)^2} = \sqrt{\frac{24}{25}} = \frac{2\sqrt{6}}{5}
$$

4. Include the negative sign:

$$
\cos\left(2\cos^{-1}\left(\frac{1}{5}\right) + \sin^{-1}\left(\frac{1}{5}\right)\right) = -\frac{2\sqrt{6}}{5}
$$

### Example 11: Domain-Restricted Complementary Identity Equation (JEE Level)
If $ax + \sin^{-1}\{-1 - (x - 2)^2\} + \cos^{-1}\{-1 - (x - 2)^2\} = 0$ has a real solution, find the value of $a$.

**Idea / Strategy:** Check the domain of $\sin^{-1}$ and $\cos^{-1}$ first the argument $\{-1 - (x - 2)^2\}$ is tightly bounded and forces a unique value of $x$!

1. For $\sin^{-1}\{-1 - (x - 2)^2\}$ and $\cos^{-1}\{-1 - (x - 2)^2\}$ to be defined, we must have:

$$
-1 \le -1 - (x - 2)^2 \le 1
$$

2. Since $(x - 2)^2 \ge 0$ for all real $x$, we always have $-1 - (x - 2)^2 \le -1$. The only way it can satisfy $-1 \le -1 - (x - 2)^2$ is if:

$$
(x - 2)^2 = 0 \implies x = 2
$$

3. Substitute $x = 2$ into the given equation. At $x = 2$, the common argument is $-1 \in [-1, 1]$, so by Property 5:

$$
\sin^{-1}(-1) + \cos^{-1}(-1) = \frac{\pi}{2}
$$

4. Therefore, the equation becomes:

$$
2a + \frac{\pi}{2} = 0 \implies a = -\frac{\pi}{4}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Negative argument (odd family) | $\sin^{-1}(-x) = -\sin^{-1} x$ | $|x| \le 1$ |
| Negative argument (odd family) | $\tan^{-1}(-x) = -\tan^{-1} x$ | $x \in \mathbb{R}$ |
| Negative argument (odd family) | $\operatorname{cosec}^{-1}(-x) = -\operatorname{cosec}^{-1} x$ | $|x| \ge 1$ |
| Negative argument ($\pi$-complement) | $\cos^{-1}(-x) = \pi - \cos^{-1} x$ | $|x| \le 1$ |
| Negative argument ($\pi$-complement) | $\cot^{-1}(-x) = \pi - \cot^{-1} x$ | $x \in \mathbb{R}$ |
| Negative argument ($\pi$-complement) | $\sec^{-1}(-x) = \pi - \sec^{-1} x$ | $|x| \ge 1$ |
| Reciprocal argument (sine/cosecant) | $\sin^{-1}(1/x) = \operatorname{cosec}^{-1} x$ | $|x| \ge 1$ |
| Reciprocal argument (cosine/secant) | $\cos^{-1}(1/x) = \sec^{-1} x$ | $|x| \ge 1$ |
| Reciprocal argument ($\tan^{-1}(1/x)$) | $\cot^{-1} x$ (if $x > 0$), $-\pi + \cot^{-1} x$ (if $x < 0$) | $x \ne 0$ |
| Reciprocal argument ($\cot^{-1}(1/x)$) | $\tan^{-1} x$ (if $x > 0$), $\pi + \tan^{-1} x$ (if $x < 0$) | $x \ne 0$ |
| Complementary angle (sine/cosine) | $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ | $|x| \le 1$ |
| Complementary angle (tangent/cotangent) | $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ | $x \in \mathbb{R}$ |
| Complementary angle (secant/cosecant) | $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$ | $|x| \ge 1$ |

---

## Common Mistakes and JEE Traps

1. **Treating $\cos^{-1}$, $\cot^{-1}$, or $\sec^{-1}$ as odd functions**
   - **Wrong:** $\cos^{-1}\left(-\frac{1}{2}\right) = -\cos^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{3}$.
   - **Right:** $\cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$. Negative inputs for $\cos^{-1}$, $\cot^{-1}$, and $\sec^{-1}$ always live in the **2nd quadrant**, $(\pi/2, \pi]$.

2. **Forgetting the $\pi$ shift in $\tan^{-1}(1/x)$ and $\cot^{-1}(1/x)$ when $x < 0$**
   - **Wrong:** $\tan^{-1}\left(-\frac{1}{3}\right) = \cot^{-1}(-3)$.
   - **Right:** Since $-3 < 0$, $\tan^{-1}\left(-\frac{1}{3}\right) = -\pi + \cot^{-1}(-3)$. Always check the sign of $x$ before converting $\tan^{-1}(1/x) \leftrightarrow \cot^{-1} x$.

3. **Applying $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ outside $[-1, 1]$**
   - **Wrong:** Concluding $\sin^{-1}(2) + \cos^{-1}(2) = \frac{\pi}{2}$.
   - **Right:** $\sin^{-1} x$ and $\cos^{-1} x$ are only defined for $|x| \le 1$. In equations like $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2}$, you must verify $-1 \le f(x) \le 1$ after solving $f(x) = g(x)$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) + \operatorname{cosec}^{-1}(-2) + \cot^{-1}(-\sqrt{3})$.

<details>
<summary>Show Answer & Explanation</summary>

Apply Property 3 to each negative argument:
- $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) = \pi - \cos^{-1}\left(\frac{\sqrt{3}}{2}\right) = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$
- $\operatorname{cosec}^{-1}(-2) = -\operatorname{cosec}^{-1}(2) = -\frac{\pi}{6}$
- $\cot^{-1}(-\sqrt{3}) = \pi - \cot^{-1}(\sqrt{3}) = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$

Adding them together:

$$
\frac{5\pi}{6} - \frac{\pi}{6} + \frac{5\pi}{6} = \frac{9\pi}{6} = \frac{3\pi}{2}
$$

</details>

2. If $x < 0$, simplify $\tan^{-1}(x) + \tan^{-1}\left(\frac{1}{x}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Since $x < 0$, Property 4 gives $\tan^{-1}\left(\frac{1}{x}\right) = -\pi + \cot^{-1} x$. Substituting this in:

$$
\tan^{-1}(x) + \tan^{-1}\left(\frac{1}{x}\right) = \tan^{-1} x + (-\pi + \cot^{-1} x) = (\tan^{-1} x + \cot^{-1} x) - \pi
$$

By Property 5, $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for all $x \in \mathbb{R}$, so:

$$
= \frac{\pi}{2} - \pi = -\frac{\pi}{2}
$$

</details>

3. Find the value of $\sin\left(2\sin^{-1} x + \cos^{-1} x\right)$ at $x = \frac{3}{5}$.

<details>
<summary>Show Answer & Explanation</summary>

Split $2\sin^{-1} x$ as $\sin^{-1} x + \sin^{-1} x$ and use Property 5 ($\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$):

$$
\sin(2\sin^{-1} x + \cos^{-1} x) = \sin\left(\sin^{-1} x + \frac{\pi}{2}\right) = \cos(\sin^{-1} x)
$$

At $x = \frac{3}{5} > 0$, $\sin^{-1}\left(\frac{3}{5}\right)$ is an acute angle $\theta$ with $\sin \theta = \frac{3}{5}$, so:

$$
\cos(\sin^{-1}(3/5)) = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}
$$

</details>

