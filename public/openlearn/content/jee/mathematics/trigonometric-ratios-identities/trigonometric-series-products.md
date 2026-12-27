# Summation of Trigonometric Series and Continued Products

## Introduction

Have you ever wondered how to evaluate a long expression like $\cos\frac{\pi}{19} + \cos\frac{3\pi}{19} + \dots + \cos\frac{17\pi}{19}$ or $\cos 20^\circ \cos 40^\circ \cos 80^\circ$ without a calculator? None of these angles are standard values like $30^\circ$, $45^\circ$, or $60^\circ$, yet their sums and products collapse into remarkably clean fractions such as $\frac{1}{2}$ and $\frac{1}{8}$.

![Unit circle showing standard angles in degrees and radians with corresponding cosine and sine coordinates](content/jee/mathematics/indefinite-integration/assets/unit-circle-angles.webp)
*Figure: Unit circle reference showing how allied and supplementary angles relate sine and cosine values across quadrants.*

The secret behind both techniques is **telescoping** making intermediate terms cancel out like a folding telescope. For sums of sines or cosines whose angles form an Arithmetic Progression (A.P.), multiplying by a well-chosen sine factor turns every term into a difference of two terms that cancel in pairs. For continued products of cosines whose angles double at each step, multiplying by the sine of the smallest angle triggers a chain reaction of double-angle identities ($\sin 2\theta = 2\sin\theta\cos\theta$).

**Prerequisites:** Before starting, make sure you are comfortable with:
- Product-to-sum identities: $2\sin A\cos B = \sin(A+B) + \sin(A-B)$, $2\cos A\sin B = \sin(A+B) - \sin(A-B)$, and $2\sin A\sin B = \cos(A-B) - \cos(A+B)$.
- Double-angle identity: $\sin 2\theta = 2\sin\theta\cos\theta$.
- Allied angle reductions such as $\sin(\pi - \theta) = \sin\theta$, $\sin(\pi + \theta) = -\sin\theta$, $\cos(\pi - \theta) = -\cos\theta$, and $\sin\left(\frac{\pi}{2} - \theta\right) = \cos\theta$.

---

## Summation Type-I: Angles in Arithmetic Progression (A.P.)

When the angles inside a sine or cosine series increase by a constant step $\beta$ (an Arithmetic Progression: $\alpha, \alpha+\beta, \alpha+2\beta, \dots, \alpha+(n-1)\beta$), we can sum all $n$ terms in one closed-form formula.

![Graphs of the sine and cosine functions over one period](assets/sine-cosine-plot.webp)
*Figure: Periodic behavior and phase relationship between sine and cosine waves used in A.P. series summations.*

**Intuition:** Think of a row of dominoes. If we multiply the entire sum $S$ by $2\sin\left(\frac{\beta}{2}\right)$, each term becomes a product of two trigonometric ratios, which splits into a difference of two adjacent terms. Every interior term cancels with its neighbor, leaving only the very first and very last pieces!

### Formula 1: Sum of Sines of $n$ Angles in A.P.

For $n$ terms starting at $\alpha$ with common difference $\beta$ ($\beta \neq 2k\pi$, $k \in \mathbb{Z}$):

$$
S = \sin\alpha + \sin(\alpha+\beta) + \sin(\alpha+2\beta) + \dots + \sin(\alpha + (n-1)\beta) = \frac{\sin\left(\frac{n\beta}{2}\right)\sin\left(\alpha + \frac{(n-1)\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}
$$

Notice that $\alpha + \frac{(n-1)\beta}{2} = \frac{\alpha + (\alpha + (n-1)\beta)}{2} = \frac{\text{First angle} + \text{Last angle}}{2}$, so the formula can also be remembered as:

$$
S = \frac{\sin\left(\frac{\text{First angle} + \text{Last angle}}{2}\right)\sin\left(\frac{n\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}
$$

**Step-by-Step Proof:**

1. Multiply both sides by $2\sin\left(\frac{\beta}{2}\right)$:

$$
2\sin\left(\frac{\beta}{2}\right) S = 2\sin\left(\frac{\beta}{2}\right)\left[\sin\alpha + \sin(\alpha+\beta) + \sin(\alpha+2\beta) + \dots + \sin(\alpha + (n-1)\beta)\right]
$$

2. Apply $2\sin B\sin A = \cos(A - B) - \cos(A + B)$ to each term with $B = \frac{\beta}{2}$:
   - Term 1: $2\sin\left(\frac{\beta}{2}\right)\sin\alpha = \cos\left(\alpha - \frac{\beta}{2}\right) - \cos\left(\alpha + \frac{\beta}{2}\right)$
   - Term 2: $2\sin\left(\frac{\beta}{2}\right)\sin(\alpha+\beta) = \cos\left(\alpha + \frac{\beta}{2}\right) - \cos\left(\alpha + \frac{3\beta}{2}\right)$
   - Term 3: $2\sin\left(\frac{\beta}{2}\right)\sin(\alpha+2\beta) = \cos\left(\alpha + \frac{3\beta}{2}\right) - \cos\left(\alpha + \frac{5\beta}{2}\right)$
   - $\dots$
   - Term $n$: $2\sin\left(\frac{\beta}{2}\right)\sin(\alpha + (n-1)\beta) = \cos\left(\alpha + \left(n - \frac{3}{2}\right)\beta\right) - \cos\left(\alpha + \left(n - \frac{1}{2}\right)\beta\right)$

3. Add all $n$ equations. Every intermediate cosine cancels out, leaving only the first and last terms:

$$
2\sin\left(\frac{\beta}{2}\right) S = \cos\left(\alpha - \frac{\beta}{2}\right) - \cos\left(\alpha + \left(n - \frac{1}{2}\right)\beta\right)
$$

4. Apply $\cos C - \cos D = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{D-C}{2}\right)$:

$$
2\sin\left(\frac{\beta}{2}\right) S = 2\sin\left(\alpha + \frac{(n-1)\beta}{2}\right)\sin\left(\frac{n\beta}{2}\right)
$$

5. Divide by $2\sin\left(\frac{\beta}{2}\right)$ (valid when $\sin\left(\frac{\beta}{2}\right) \neq 0$, i.e., $\beta \neq 2k\pi$):

$$
S = \frac{\sin\left(\frac{n\beta}{2}\right)\sin\left(\alpha + \frac{(n-1)\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}
$$

**Edge case:** If $\beta = 2k\pi$, then every angle is coterminal with $\alpha$, so $S = n\sin\alpha$ directly.

---

### Formula 2: Sum of Cosines of $n$ Angles in A.P.

For $n$ terms starting at $\alpha$ with common difference $\beta$ ($\beta \neq 2k\pi$, $k \in \mathbb{Z}$):

$$
S = \cos\alpha + \cos(\alpha+\beta) + \cos(\alpha+2\beta) + \dots + \cos(\alpha + (n-1)\beta) = \frac{\sin\left(\frac{n\beta}{2}\right)\cos\left(\alpha + \frac{(n-1)\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}
$$

**Step-by-Step Proof:**

1. Multiply both sides by $2\sin\left(\frac{\beta}{2}\right)$:

$$
2\sin\left(\frac{\beta}{2}\right) S = 2\sin\left(\frac{\beta}{2}\right)\left[\cos\alpha + \cos(\alpha+\beta) + \cos(\alpha+2\beta) + \dots + \cos(\alpha + (n-1)\beta)\right]
$$

2. Apply $2\sin B\cos A = \sin(A + B) - \sin(A - B)$ to each term:
   - Term 1: $\sin\left(\alpha + \frac{\beta}{2}\right) - \sin\left(\alpha - \frac{\beta}{2}\right)$
   - Term 2: $\sin\left(\alpha + \frac{3\beta}{2}\right) - \sin\left(\alpha + \frac{\beta}{2}\right)$
   - $\dots$
   - Term $n$: $\sin\left(\alpha + \left(n - \frac{1}{2}\right)\beta\right) - \sin\left(\alpha + \left(n - \frac{3}{2}\right)\beta\right)$

3. Adding all terms cancels the interior sines, leaving:

$$
2\sin\left(\frac{\beta}{2}\right) S = \sin\left(\alpha + \left(n - \frac{1}{2}\right)\beta\right) - \sin\left(\alpha - \frac{\beta}{2}\right)
$$

4. Apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$:

$$
2\sin\left(\frac{\beta}{2}\right) S = 2\cos\left(\alpha + \frac{(n-1)\beta}{2}\right)\sin\left(\frac{n\beta}{2}\right)
$$

5. Divide by $2\sin\left(\frac{\beta}{2}\right)$ (for $\beta \neq 2k\pi$):

$$
S = \frac{\sin\left(\frac{n\beta}{2}\right)\cos\left(\alpha + \frac{(n-1)\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}
$$

---

### Example 1: Sum of Sines of First $n$ Multiples of $\theta$ (Easy)

Find the sum $S = \sin\theta + \sin 2\theta + \sin 3\theta + \dots + \sin n\theta$. What happens when $\theta = \frac{2\pi}{n}$?

**Idea / Strategy:** Both the first angle and the common difference equal $\theta$. Multiply by $2\sin\left(\frac{\theta}{2}\right)$ to telescope the sum, or apply Formula 1 directly with $\alpha = \theta$ and $\beta = \theta$.

1. Multiply both sides by $2\sin\left(\frac{\theta}{2}\right)$ (assuming $\theta \neq 2k\pi$):

$$
2\sin\left(\frac{\theta}{2}\right) S = 2\sin\left(\frac{\theta}{2}\right)\left[\sin\theta + \sin 2\theta + \sin 3\theta + \dots + \sin n\theta\right]
$$

2. Expand each product using $2\sin B\sin A = \cos(A-B) - \cos(A+B)$:

$$
2\sin\left(\frac{\theta}{2}\right) S = \left(\cos\frac{\theta}{2} - \cos\frac{3\theta}{2}\right) + \left(\cos\frac{3\theta}{2} - \cos\frac{5\theta}{2}\right) + \dots + \left(\cos\left(n - \frac{1}{2}\right)\theta - \cos\left(n + \frac{1}{2}\right)\theta\right)
$$

3. Cancel intermediate terms:

$$
2\sin\left(\frac{\theta}{2}\right) S = \cos\frac{\theta}{2} - \cos\left(n + \frac{1}{2}\right)\theta
$$

4. Convert the difference of cosines into a product:

$$
2\sin\left(\frac{\theta}{2}\right) S = 2\sin\left(\frac{(n+1)\theta}{2}\right)\sin\left(\frac{n\theta}{2}\right)
$$

5. Divide by $2\sin\left(\frac{\theta}{2}\right)$:

$$
S = \frac{\sin\left(\frac{(n+1)\theta}{2}\right)\sin\left(\frac{n\theta}{2}\right)}{\sin\left(\frac{\theta}{2}\right)}
$$

**Special case ($\theta = \frac{2\pi}{n}$):** Substituting $\theta = \frac{2\pi}{n}$ (with $n \ge 2$ so $\sin\left(\frac{\pi}{n}\right) \neq 0$) makes $\sin\left(\frac{n\theta}{2}\right) = \sin\pi = 0$, so $S = 0$. (If $n=1$ and $\theta = 2\pi$, $\sin 2\pi = 0$ as well.)

---

### Example 2: Sum of Cosines of First $n$ Multiples of $\theta$ (Easy)

Find the sum $S = \cos\theta + \cos 2\theta + \cos 3\theta + \dots + \cos n\theta$.

**Idea / Strategy:** Here $\alpha = \theta$ and $\beta = \theta$. Multiply by $2\sin\left(\frac{\theta}{2}\right)$ and telescope using $2\sin B\cos A = \sin(A+B) - \sin(A-B)$.

1. Multiply by $2\sin\left(\frac{\theta}{2}\right)$ (for $\theta \neq 2k\pi$):

$$
2\sin\left(\frac{\theta}{2}\right) S = 2\sin\left(\frac{\theta}{2}\right)\left(\cos\theta + \cos 2\theta + \dots + \cos n\theta\right)
$$

2. Expand each term:

$$
2\sin\left(\frac{\theta}{2}\right) S = \left(\sin\frac{3\theta}{2} - \sin\frac{\theta}{2}\right) + \left(\sin\frac{5\theta}{2} - \sin\frac{3\theta}{2}\right) + \dots + \left(\sin\left(n+\frac{1}{2}\right)\theta - \sin\left(n-\frac{1}{2}\right)\theta\right)
$$

3. Cancel intermediate terms:

$$
2\sin\left(\frac{\theta}{2}\right) S = \sin\left(n + \frac{1}{2}\right)\theta - \sin\frac{\theta}{2}
$$

4. Apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$:

$$
2\sin\left(\frac{\theta}{2}\right) S = 2\cos\left(\frac{(n+1)\theta}{2}\right)\sin\left(\frac{n\theta}{2}\right)
$$

5. Divide by $2\sin\left(\frac{\theta}{2}\right)$:

$$
S = \frac{\sin\left(\frac{n\theta}{2}\right)\cos\left(\frac{(n+1)\theta}{2}\right)}{\sin\left(\frac{\theta}{2}\right)}
$$

---

### Example 3: Sum of Cosines of Odd Multiples of $\frac{\pi}{19}$ (Medium)

Evaluate $S = \cos\frac{\pi}{19} + \cos\frac{3\pi}{19} + \cos\frac{5\pi}{19} + \dots + \cos\frac{17\pi}{19}$.

**Idea / Strategy:** Let $\theta = \frac{\pi}{19}$. The angles are $\theta, 3\theta, 5\theta, \dots, 17\theta$, which form an A.P. with common difference $2\theta$. We can either multiply by $2\sin\theta$ directly or use Formula 2.

**Method 1 (Direct Telescoping):**

1. Write $S = \cos\theta + \cos 3\theta + \cos 5\theta + \dots + \cos 17\theta$, where $\theta = \frac{\pi}{19}$.
2. Multiply both sides by $2\sin\theta$ (since $\sin(\pi/19) \neq 0$):

$$
2\sin\theta \cdot S = 2\sin\theta(\cos\theta + \cos 3\theta + \cos 5\theta + \dots + \cos 17\theta)
$$

3. Expand using $2\sin\theta\cos k\theta = \sin((k+1)\theta) - \sin((k-1)\theta)$:

$$
2\sin\theta \cdot S = \sin 2\theta + (\sin 4\theta - \sin 2\theta) + (\sin 6\theta - \sin 4\theta) + \dots + (\sin 18\theta - \sin 16\theta)
$$

4. Every term except $\sin 18\theta$ cancels:

$$
2\sin\theta \cdot S = \sin 18\theta
$$

5. Since $19\theta = \pi$, we have $18\theta = \pi - \theta$, so $\sin 18\theta = \sin(\pi - \theta) = \sin\theta$:

$$
S = \frac{\sin 18\theta}{2\sin\theta} = \frac{\sin(\pi - \theta)}{2\sin\theta} = \frac{\sin\theta}{2\sin\theta} = \frac{1}{2}
$$

**Method 2 (Standard A.P. Formula):**

Here $\alpha = \frac{\pi}{19}$, $\beta = \frac{2\pi}{19}$, and the number of terms is $n = 9$ (odd numbers from $1$ to $17$).

$$
S = \frac{\cos\left(\frac{\frac{\pi}{19} + \frac{17\pi}{19}}{2}\right)\sin\left(\frac{9 \times \frac{2\pi}{19}}{2}\right)}{\sin\left(\frac{\pi}{19}\right)} = \frac{\cos\left(\frac{9\pi}{19}\right)\sin\left(\frac{9\pi}{19}\right)}{\sin\left(\frac{\pi}{19}\right)} = \frac{2\sin\left(\frac{9\pi}{19}\right)\cos\left(\frac{9\pi}{19}\right)}{2\sin\left(\frac{\pi}{19}\right)} = \frac{\sin\left(\frac{18\pi}{19}\right)}{2\sin\left(\frac{\pi}{19}\right)} = \frac{1}{2}
$$

---

## Alternating-Sign Sine and Cosine Series

What if the signs alternate, as in $\sin\theta - \sin 2\theta + \sin 3\theta - \sin 4\theta + \dots$?

**Intuition:** A minus sign in front of a sine or cosine is not a barrier to the A.P. formula we can absorb the minus sign into the angle! Because $\sin(\pi + \phi) = -\sin\phi$ and $\sin(2\pi + \phi) = +\sin\phi$ (and similarly $\cos(\pi + \phi) = -\cos\phi$, $\cos(2\pi + \phi) = +\cos\phi$), adding $\pi$ to every alternate angle converts an alternating series into an all-plus A.P. series with common difference $d = \pi + \beta$.

### Example 4: Alternating Sine Series of Multiples of $\theta$ (JEE Level)

Find the sum to $n$ terms of $S = \sin\theta - \sin 2\theta + \sin 3\theta - \sin 4\theta + \dots$ ($n$ terms).

**Idea / Strategy:** Rewrite every negative term by adding an odd multiple of $\pi$, and every positive term by adding an even multiple of $\pi$, so the angles form an A.P. with common difference $d = \pi + \theta$.

1. Rewrite the series using $\sin(\pi + 2\theta) = -\sin 2\theta$, $\sin(2\pi + 3\theta) = \sin 3\theta$, $\sin(3\pi + 4\theta) = -\sin 4\theta$, and so on:

$$
S = \sin\theta + \sin(\pi + 2\theta) + \sin(2\pi + 3\theta) + \sin(3\pi + 4\theta) + \dots \text{ to } n \text{ terms}
$$

2. Let $d = \pi + \theta$. Then the series becomes a standard A.P. sine sum with first angle $\alpha = \theta$ and common difference $d$:

$$
S = \sin\theta + \sin(\theta + d) + \sin(\theta + 2d) + \sin(\theta + 3d) + \dots + \sin(\theta + (n-1)d)
$$

3. Multiply both sides by $2\sin\left(\frac{d}{2}\right)$ (assuming $\sin\left(\frac{d}{2}\right) = \sin\left(\frac{\pi+\theta}{2}\right) = \cos\left(\frac{\theta}{2}\right) \neq 0$, i.e., $\theta \neq (2k+1)\pi$):

$$
2\sin\left(\frac{d}{2}\right) S = \left[\cos\left(\frac{d}{2} - \theta\right) - \cos\left(\frac{d}{2} + \theta\right)\right] + \left[\cos\left(\frac{d}{2} + \theta\right) - \cos\left(\frac{3d}{2} + \theta\right)\right] + \dots + \left[\cos\left(\frac{2n-3}{2}d + \theta\right) - \cos\left(\frac{2n-1}{2}d + \theta\right)\right]
$$

4. Cancel all intermediate terms:

$$
2\sin\left(\frac{d}{2}\right) S = \cos\left(\frac{d}{2} - \theta\right) - \cos\left(\frac{2n-1}{2}d + \theta\right)
$$

5. Apply $\cos C - \cos D = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{D-C}{2}\right)$:

$$
2\sin\left(\frac{d}{2}\right) S = 2\sin\left(\frac{nd}{2}\right)\sin\left(\theta + \frac{(n-1)d}{2}\right)
$$

6. Divide by $2\sin\left(\frac{d}{2}\right) = 2\cos\left(\frac{\theta}{2}\right)$:

$$
S = \frac{\sin\left(\frac{n(\pi + \theta)}{2}\right)\sin\left(\theta + \frac{(n-1)(\pi + \theta)}{2}\right)}{\cos\left(\frac{\theta}{2}\right)}
$$

**Edge case:** If $\theta = (2k+1)\pi$, then every term $\sin(r\theta) = \sin(r(2k+1)\pi) = 0$, so $S = 0$.

---

## Summation Type-II: Splitting the General Term as a Difference of Two Terms

When the angles are in a Geometric Progression (such as $x, 2x, 4x, \dots, 2^n x$) or the terms involve $\operatorname{cosec}$, $\tan$, or $\cot$, the Type-I A.P. formulas do not apply.

**Intuition:** Instead of multiplying the whole series by a constant factor, we rewrite each individual term $T_r$ as a difference $f(r) - f(r+1)$ (or $g(r-1) - g(r)$). When we add $T_1 + T_2 + \dots + T_m$, every intermediate value cancels out immediately!

A classic identity that creates this difference for $\operatorname{cosec}\theta$ is:

$$
\operatorname{cosec}\theta = \frac{1}{\sin\theta} = \frac{\sin\left(\frac{\theta}{2}\right)}{\sin\left(\frac{\theta}{2}\right)\sin\theta} = \frac{\sin\left(\theta - \frac{\theta}{2}\right)}{\sin\left(\frac{\theta}{2}\right)\sin\theta} = \frac{\sin\theta\cos\frac{\theta}{2} - \cos\theta\sin\frac{\theta}{2}}{\sin\frac{\theta}{2}\sin\theta} = \cot\left(\frac{\theta}{2}\right) - \cot\theta
$$

### Example 5: Sum of Cosecants with Doubled Angles (JEE Level)

Prove that $\operatorname{cosec} x + \operatorname{cosec} 2x + \operatorname{cosec} 4x + \dots + \operatorname{cosec} 2^n x = \cot\left(\frac{x}{2}\right) - \cot(2^n x)$, assuming $2^k x \neq m\pi$ for $k = 0, 1, \dots, n$ ($m \in \mathbb{Z}$).

**Idea / Strategy:** Split each term $\operatorname{cosec}(2^k x)$ into $\cot(2^{k-1} x) - \cot(2^k x)$ using $\operatorname{cosec}\theta = \cot(\theta/2) - \cot\theta$, then telescope across all $n+1$ terms.

1. Rewrite the first term $T_1 = \operatorname{cosec} x$:

$$
T_1 = \frac{1}{\sin x} = \frac{\sin\left(\frac{x}{2}\right)}{\sin x \sin\left(\frac{x}{2}\right)} = \frac{\sin\left(x - \frac{x}{2}\right)}{\sin x \sin\left(\frac{x}{2}\right)} = \frac{\sin x \cos\frac{x}{2} - \cos x \sin\frac{x}{2}}{\sin\frac{x}{2}\sin x} = \cot\frac{x}{2} - \cot x
$$

2. Rewrite the second term $T_2 = \operatorname{cosec} 2x$:

$$
T_2 = \frac{1}{\sin 2x} \times \frac{\sin x}{\sin x} = \frac{\sin(2x - x)}{\sin 2x \sin x} = \cot x - \cot 2x
$$

3. Continue the same pattern for the remaining terms up to $T_{n+1} = \operatorname{cosec}(2^n x)$:
   - $T_3 = \operatorname{cosec}(2^2 x) = \cot(2x) - \cot(2^2 x)$
   - $T_4 = \operatorname{cosec}(2^3 x) = \cot(2^2 x) - \cot(2^3 x)$
   - $\dots$
   - $T_n = \operatorname{cosec}(2^{n-1} x) = \cot(2^{n-2} x) - \cot(2^{n-1} x)$
   - $T_{n+1} = \operatorname{cosec}(2^n x) = \cot(2^{n-1} x) - \cot(2^n x)$

4. Sum all $n+1$ terms. Every intermediate cotangent cancels:

$$
S = \sum_{k=1}^{n+1} T_k = \cot\left(\frac{x}{2}\right) - \cot(2^n x)
$$

**Domain check:** None of $\sin(x/2), \sin x, \sin 2x, \dots, \sin(2^n x)$ can be zero, which requires $x \neq 2m\pi$ and $2^k x \neq m\pi$ for $k = 0, 1, \dots, n$.

---

## Continued Product of Sine and Cosine Series

### Sigma ($\Sigma$) and Pi ($\Pi$) Notation

Just as $\Sigma$ denotes a continued sum, $\Pi$ denotes a continued product:

$$
\sum_{r=1}^{n} \sin(r\theta) = \sin\theta + \sin 2\theta + \sin 3\theta + \dots + \sin n\theta
$$

$$
\prod_{r=1}^{n} \sin(r\theta) = \sin\theta \sin 2\theta \sin 3\theta \cdots \sin n\theta
$$

### The Doubled-Angle Cosine Product Formula

**Intuition:** Suppose you have a product of cosines where each angle is double the previous angle: $\cos\theta \cos 2\theta \cos 4\theta \cdots \cos 2^{n-1}\theta$. By itself, nothing simplifies. But if we introduce $\sin\theta$ in the numerator and denominator, $\sin\theta\cos\theta$ immediately collapses into $\frac{1}{2}\sin 2\theta$, which then pairs with $\cos 2\theta$ to become $\frac{1}{4}\sin 4\theta$, and the chain reaction continues all the way to the end!

For any $\theta \neq k\pi$ ($k \in \mathbb{Z}$):

$$
P = \cos\theta \cos 2\theta \cos 2^2\theta \cdots \cos 2^{n-1}\theta = \frac{\sin(2^n\theta)}{2^n\sin\theta}
$$

**Step-by-Step Proof:**

1. Multiply numerator and denominator by $\sin\theta$ (valid since $\sin\theta \neq 0$):

$$
P = \frac{\sin\theta \cos\theta \cos 2\theta \cdots \cos 2^{n-1}\theta}{\sin\theta}
$$

2. Multiply numerator and denominator by $2$ and use $2\sin\theta\cos\theta = \sin 2\theta$:

$$
P = \frac{2\sin\theta\cos\theta \cos 2\theta \cdots \cos 2^{n-1}\theta}{2\sin\theta} = \frac{\sin 2\theta \cos 2\theta \cdots \cos 2^{n-1}\theta}{2\sin\theta}
$$

3. Repeat this step each time multiplying numerator and denominator by $2$ and applying $2\sin(2^k\theta)\cos(2^k\theta) = \sin(2^{k+1}\theta)$ for a total of $n$ times:

$$
P = \frac{2\sin 2\theta \cos 2\theta \cdots \cos 2^{n-1}\theta}{2^2\sin\theta} = \dots = \frac{\sin(2^n\theta)}{2^n\sin\theta}
$$

---

### Example 6: Product of Cosines of $20^\circ, 40^\circ, 80^\circ$ (Easy)

Prove that $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$ (or equivalently, $\cos\frac{\pi}{9}\cos\frac{2\pi}{9}\cos\frac{4\pi}{9} = \frac{1}{8}$).

**Idea / Strategy:** The angles $20^\circ, 40^\circ, 80^\circ$ double at each step ($\theta = 20^\circ$, $n = 3$). Multiply and divide by $2\sin 20^\circ$ repeatedly, or apply the continued product formula directly.

**Method 1 (Step-by-step doubling):**

$$
P = \frac{2\sin 20^\circ \cos 20^\circ \cos 40^\circ \cos 80^\circ}{2\sin 20^\circ} = \frac{\sin 40^\circ \cos 40^\circ \cos 80^\circ}{2\sin 20^\circ}
$$

$$
= \frac{2\sin 40^\circ \cos 40^\circ \cos 80^\circ}{2^2\sin 20^\circ} = \frac{\sin 80^\circ \cos 80^\circ}{2^2\sin 20^\circ}
$$

$$
= \frac{2\sin 80^\circ \cos 80^\circ}{2^3\sin 20^\circ} = \frac{\sin 160^\circ}{2^3\sin 20^\circ} = \frac{\sin(180^\circ - 20^\circ)}{8\sin 20^\circ} = \frac{\sin 20^\circ}{8\sin 20^\circ} = \frac{1}{8}
$$

**Method 2 (Direct formula with $\theta = 20^\circ$, $n = 3$):**

$$
P = \frac{\sin(2^3 \times 20^\circ)}{2^3\sin 20^\circ} = \frac{\sin 160^\circ}{8\sin 20^\circ} = \frac{\sin 20^\circ}{8\sin 20^\circ} = \frac{1}{8}
$$

---

### Example 7: Four-Term Cosine Product with a Hidden Doubled-Angle Chain (Medium)

Prove that $\cos\frac{\pi}{9}\cos\frac{2\pi}{9}\cos\frac{3\pi}{9}\cos\frac{4\pi}{9} = \frac{1}{16}$.

**Idea / Strategy:** Notice that $\frac{3\pi}{9} = \frac{\pi}{3}$ is not part of the doubled-angle chain $\frac{\pi}{9}, \frac{2\pi}{9}, \frac{4\pi}{9}$, and its cosine is the exact value $\frac{1}{2}$. Factor out $\cos\frac{3\pi}{9}$ first, then apply the product formula to the remaining three terms.

1. Separate $\cos\frac{3\pi}{9} = \cos\frac{\pi}{3} = \frac{1}{2}$:

$$
P = \cos\frac{3\pi}{9}\left(\cos\frac{\pi}{9}\cos\frac{2\pi}{9}\cos\frac{4\pi}{9}\right) = \frac{1}{2}\left(\cos\frac{\pi}{9}\cos\frac{2\pi}{9}\cos\frac{4\pi}{9}\right)
$$

2. Apply the continued product formula with $\theta = \frac{\pi}{9}$ and $n = 3$:

$$
P = \frac{1}{2}\left(\frac{\sin\left(2^3 \cdot \frac{\pi}{9}\right)}{2^3\sin\left(\frac{\pi}{9}\right)}\right) = \frac{1}{2}\left(\frac{\sin\frac{8\pi}{9}}{8\sin\frac{\pi}{9}}\right)
$$

3. Use $\sin\frac{8\pi}{9} = \sin\left(\pi - \frac{\pi}{9}\right) = \sin\frac{\pi}{9}$:

$$
P = \frac{1}{2}\left(\frac{\sin\frac{\pi}{9}}{8\sin\frac{\pi}{9}}\right) = \frac{1}{16}
$$

---

### Example 8: Shifting an Angle by $\pi$ to Form a Doubled-Angle Chain (Medium)

Evaluate $P = \cos\frac{2\pi}{15}\cos\frac{4\pi}{15}\cos\frac{8\pi}{15}\cos\frac{14\pi}{15}$.

**Idea / Strategy:** The first three angles $\frac{2\pi}{15}, \frac{4\pi}{15}, \frac{8\pi}{15}$ are doubled, while the fourth angle $\frac{14\pi}{15}$ equals $\pi - \frac{\pi}{15}$. Using $\cos(\pi - \theta) = -\cos\theta$ reveals the missing $\cos\frac{\pi}{15}$ at the start of the chain!

1. Rewrite $\cos\frac{14\pi}{15}$ using $\cos\left(\pi - \frac{\pi}{15}\right) = -\cos\frac{\pi}{15}$:

$$
P = \cos\frac{2\pi}{15}\cos\frac{4\pi}{15}\cos\frac{8\pi}{15}\cos\left(\pi - \frac{\pi}{15}\right) = -\cos\frac{\pi}{15}\cos\frac{2\pi}{15}\cos\frac{4\pi}{15}\cos\frac{8\pi}{15}
$$

2. Apply the continued product formula with $\theta = \frac{\pi}{15}$ and $n = 4$:

$$
P = -\frac{\sin\left(2^4 \cdot \frac{\pi}{15}\right)}{2^4\sin\left(\frac{\pi}{15}\right)} = -\frac{\sin\frac{16\pi}{15}}{16\sin\frac{\pi}{15}}
$$

3. Simplify $\sin\frac{16\pi}{15} = \sin\left(\pi + \frac{\pi}{15}\right) = -\sin\frac{\pi}{15}$:

$$
P = -\frac{-\sin\frac{\pi}{15}}{16\sin\frac{\pi}{15}} = \frac{1}{16}
$$

---

### Example 9: Product of Sines of Angles Symmetric Around $\frac{\pi}{2}$ (JEE Level)

Find the value of $\sin\frac{\pi}{16}\sin\frac{3\pi}{16}\sin\frac{5\pi}{16}\sin\frac{7\pi}{16}$.

**Idea / Strategy:** Pair complementary angles ($\frac{\pi}{16} + \frac{7\pi}{16} = \frac{\pi}{2}$ and $\frac{3\pi}{16} + \frac{5\pi}{16} = \frac{\pi}{2}$) to convert the outer sines into cosines, then use $\sin 2\theta = 2\sin\theta\cos\theta$ repeatedly.

1. Use $\sin\left(\frac{\pi}{2} - \theta\right) = \cos\theta$ on $\frac{7\pi}{16}$ and $\frac{5\pi}{16}$:

$$P = \left(\sin\frac{\pi}{16}\cos\frac{\pi}{16}\right)\left(\sin\frac{3\pi}{16}\cos\frac{3\pi}{16}\right)$$

2. Apply $\sin\theta\cos\theta = \frac{1}{2}\sin 2\theta$ to each pair:

$$P = \left(\frac{1}{2}\sin\frac{2\pi}{16}\right)\left(\frac{1}{2}\sin\frac{6\pi}{16}\right) = \frac{1}{4}\sin\frac{\pi}{8}\sin\frac{3\pi}{8}$$

3. Note that $\frac{\pi}{8} + \frac{3\pi}{8} = \frac{\pi}{2}$, so $\sin\frac{3\pi}{8} = \cos\frac{\pi}{8}$:

$$P = \frac{1}{8}\left(2\sin\frac{\pi}{8}\cos\frac{\pi}{8}\right) = \frac{1}{8}\sin\frac{\pi}{4} = \frac{1}{8\sqrt{2}}$$

---

### Example 10: Seven-Term Odd-Multiple Sine Product (JEE Level)

Evaluate $P = \sin\frac{\pi}{14}\sin\frac{3\pi}{14}\sin\frac{5\pi}{14}\sin\frac{7\pi}{14}\sin\frac{9\pi}{14}\sin\frac{11\pi}{14}\sin\frac{13\pi}{14}$.

**Idea / Strategy:** Use $\sin(\pi - \theta) = \sin\theta$ to fold the second half onto the first half, turning $P$ into a square $q^2$. Then convert sines to cosines using $\frac{\pi}{2} - \theta$ so that the doubled-angle cosine product formula applies.

1. Notice that $\sin\frac{7\pi}{14} = \sin\frac{\pi}{2} = 1$, and pair the remaining terms using $\sin(\pi - \theta) = \sin\theta$:

$$P = \sin\frac{\pi}{14}\sin\frac{3\pi}{14}\sin\frac{5\pi}{14} \times 1 \times \sin\left(\pi - \frac{5\pi}{14}\right)\sin\left(\pi - \frac{3\pi}{14}\right)\sin\left(\pi - \frac{\pi}{14}\right)$$

$$P = \left(\sin\frac{\pi}{14}\sin\frac{3\pi}{14}\sin\frac{5\pi}{14}\right)^2 = q^2$$

where $q = \sin\frac{\pi}{14}\sin\frac{3\pi}{14}\sin\frac{5\pi}{14}$.

2. Rewrite each angle in $q$ as $\frac{\pi}{2} - \phi = \frac{7\pi}{14} - \phi$:

$$q = \sin\left(\frac{7\pi - 6\pi}{14}\right)\sin\left(\frac{7\pi - 4\pi}{14}\right)\sin\left(\frac{7\pi - 2\pi}{14}\right) = \cos\frac{3\pi}{7}\cos\frac{2\pi}{7}\cos\frac{\pi}{7}$$

Wait check the alignment with $\cos\theta\cos 2\theta\cos 4\theta$: here $\frac{3\pi}{7} = \pi - \frac{4\pi}{7}$, so $\cos\frac{3\pi}{7} = -\cos\frac{4\pi}{7}$.

3. Substitute $\cos\frac{3\pi}{7} = -\cos\frac{4\pi}{7}$ and apply the cosine product formula with $\theta = \frac{\pi}{7}$ and $n = 3$:

$$q = -\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{4\pi}{7} = -\frac{\sin\frac{8\pi}{7}}{8\sin\frac{\pi}{7}} = -\frac{\sin\left(\pi + \frac{\pi}{7}\right)}{8\sin\frac{\pi}{7}} = -\frac{-\sin\frac{\pi}{7}}{8\sin\frac{\pi}{7}} = \frac{1}{8}$$

4. Therefore:

$$P = q^2 = \left(\frac{1}{8}\right)^2 = \frac{1}{64}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Sine A.P. Series ($n$ terms) | $\frac{\sin\left(\frac{n\beta}{2}\right)\sin\left(\alpha + \frac{(n-1)\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}$ | $\beta \neq 2k\pi$ ($k \in \mathbb{Z}$); if $\beta = 2k\pi$, sum is $n\sin\alpha$ |
| Cosine A.P. Series ($n$ terms) | $\frac{\sin\left(\frac{n\beta}{2}\right)\cos\left(\alpha + \frac{(n-1)\beta}{2}\right)}{\sin\left(\frac{\beta}{2}\right)}$ | $\beta \neq 2k\pi$ ($k \in \mathbb{Z}$); if $\beta = 2k\pi$, sum is $n\cos\alpha$ |
| Alternating Sine Series | Rewrite $-\sin(\alpha + r\beta)$ as $+\sin(\pi + \alpha + r\beta)$; use $d = \pi + \beta$ | $\cos\left(\frac{\beta}{2}\right) \neq 0$, i.e., $\beta \neq (2k+1)\pi$ |
| Cosecant Telescoping Identity | $\operatorname{cosec}\theta = \cot\left(\frac{\theta}{2}\right) - \cot\theta$ | $\theta \neq k\pi$ ($k \in \mathbb{Z}$) |
| Doubled-Angle Cosecant Sum | $\sum_{k=0}^{n} \operatorname{cosec}(2^k x) = \cot\left(\frac{x}{2}\right) - \cot(2^n x)$ | $2^k x \neq m\pi$ for $k = 0, 1, \dots, n$ |
| Doubled-Angle Cosine Product | $\prod_{k=0}^{n-1} \cos(2^k\theta) = \frac{\sin(2^n\theta)}{2^n\sin\theta}$ | $\theta \neq k\pi$ ($k \in \mathbb{Z}$) |

---

## Common Mistakes and JEE Traps

1. **Confusing the multiplier in Type-I A.P. series:**
   - **Wrong:** Multiplying $\cos\theta + \cos 3\theta + \cos 5\theta$ by $2\sin\left(\frac{\theta}{2}\right)$ because the first angle is $\theta$.
   - **Right:** Always multiply by $2\sin\left(\frac{\beta}{2}\right)$, where $\beta$ is the **common difference** between consecutive angles. Here $\beta = 2\theta$, so you must multiply by $2\sin\theta$.

2. **Miscounting $n$ in telescoping and product formulas:**
   - **Wrong:** Writing $2^n$ in the denominator of $\operatorname{cosec} x + \operatorname{cosec} 2x + \dots + \operatorname{cosec} 2^n x$ as having $n$ terms, or miscounting $n$ in $\cos\frac{\pi}{19} + \cos\frac{3\pi}{19} + \dots + \cos\frac{17\pi}{19}$.
   - **Right:** Count terms explicitly: from $2^0 x$ to $2^n x$ there are $n+1$ terms, and the odd numbers $1, 3, 5, \dots, 17$ have $n = \frac{17 - 1}{2} + 1 = 9$ terms.

3. **Dividing by zero when $\sin(\beta/2) = 0$ or $\sin\theta = 0$:**
   - **Wrong:** Plugging $\theta = \pi$ into $\frac{\sin(2^n\theta)}{2^n\sin\theta}$ without checking the denominator.
   - **Right:** Check that $\sin\left(\frac{\beta}{2}\right) \neq 0$ (for A.P. sums) and $\sin\theta \neq 0$ (for cosine products) before applying the closed-form formula.

4. **Dropping the minus sign when converting $\cos(\pi - \theta)$:**
   - **Wrong:** Replacing $\cos\frac{14\pi}{15}$ with $+\cos\frac{\pi}{15}$ or $\cos\frac{3\pi}{7}$ with $+\cos\frac{4\pi}{7}$.
   - **Right:** Since $\cos(\pi - \theta) = -\cos\theta$, keep track of every negative sign before applying the product formula.

---

## Quick Check (Try It Yourself)

1. Evaluate $\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{4\pi}{7}$.

<details>
<summary>Show Answer & Explanation</summary>

Here the angles double at each step with $\theta = \frac{\pi}{7}$ and $n = 3$. Since $\sin\left(\frac{\pi}{7}\right) \neq 0$:

$$\cos\frac{\pi}{7}\cos\frac{2\pi}{7}\cos\frac{4\pi}{7} = \frac{\sin\left(2^3 \cdot \frac{\pi}{7}\right)}{2^3\sin\left(\frac{\pi}{7}\right)} = \frac{\sin\frac{8\pi}{7}}{8\sin\frac{\pi}{7}} = \frac{\sin\left(\pi + \frac{\pi}{7}\right)}{8\sin\frac{\pi}{7}} = \frac{-\sin\frac{\pi}{7}}{8\sin\frac{\pi}{7}} = -\frac{1}{8}$$

</details>

2. Find the sum $S = \sin\frac{\pi}{10} + \sin\frac{3\pi}{10} + \sin\frac{5\pi}{10} + \sin\frac{7\pi}{10} + \sin\frac{9\pi}{10}$.

<details>
<summary>Show Answer & Explanation</summary>

This is a sine A.P. series with $\alpha = \frac{\pi}{10}$, common difference $\beta = \frac{2\pi}{10} = \frac{\pi}{5}$, and $n = 5$ terms. Using Formula 1:

$$S = \frac{\sin\left(\frac{5 \cdot \frac{\pi}{5}}{2}\right)\sin\left(\frac{\frac{\pi}{10} + \frac{9\pi}{10}}{2}\right)}{\sin\left(\frac{\pi}{10}\right)} = \frac{\sin\left(\frac{\pi}{2}\right)\sin\left(\frac{\pi}{2}\right)}{\sin\left(\frac{\pi}{10}\right)} = \frac{1}{\sin\left(\frac{\pi}{10}\right)} = \operatorname{cosec}\frac{\pi}{10}$$

</details>

3. Simplify $\operatorname{cosec} x + \operatorname{cosec} 2x + \operatorname{cosec} 4x + \operatorname{cosec} 8x$, where $8x \neq m\pi$ ($m \in \mathbb{Z}$).

<details>
<summary>Show Answer & Explanation</summary>

Rewrite each term using $\operatorname{cosec}\theta = \cot\left(\frac{\theta}{2}\right) - \cot\theta$:

$$\operatorname{cosec} x = \cot\frac{x}{2} - \cot x$$

$$\operatorname{cosec} 2x = \cot x - \cot 2x$$

$$\operatorname{cosec} 4x = \cot 2x - \cot 4x$$

$$\operatorname{cosec} 8x = \cot 4x - \cot 8x$$

Adding all four equations cancels the interior terms, giving:

$$\cot\left(\frac{x}{2}\right) - \cot(8x)$$

</details>

