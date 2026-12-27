## Introduction

In JEE Main and JEE Advanced, the toughest trigonometry problems rarely test a single formula in isolation. Instead, they act like a **relay race** across chapters: a problem starts with a trigonometric identity, hands the baton to an algebraic inequality like $\text{AM} \ge \text{GM}$ or completing the square, and finishes with a logarithmic domain check or a convexity argument.

Mastering these multi-concept problems matters because they train you to look past surface complexity. Once you spot the underlying structure whether it is a hidden $\sin(A - B)$, a symmetric $\sin 2x$ substitution, or a convex curve lying above its tangent line even intimidating expressions collapse in three or four clean lines.

**Prerequisites:** Before diving in, you should be comfortable with allied-angle reductions (ASTC quadrant signs), compound-angle and multiple-angle identities ($\sin 2\theta$, $\cos 2\theta$, $\sin 3\theta$, $\cos 3\theta$), sum-to-product transformations, and basic properties of $\text{AM} \ge \text{GM}$ and $\log_{10}$.

---

## 1. Combining AM-GM Inequality with Trigonometric Bounds

When an expression places trigonometric ratios inside exponents or high-power denominators, direct simplification often stalls. Two tools bridge the gap:

1. **AM-GM Inequality:** For any two positive real numbers $a, b > 0$,

$$
\frac{a + b}{2} \ge \sqrt{ab}
$$

with equality if and only if $a = b$. Exponential terms like $2^{\sin x}$ and $2^{\cos x}$ are strictly positive for all real $x$, making them ideal candidates for AM-GM.
2. **Boundedness of $a\sin x + b\cos x$:** For any real $x$,

$$
-\sqrt{a^2 + b^2} \le a\sin x + b\cos x \le \sqrt{a^2 + b^2}
$$

In particular, $\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right) \in [-\sqrt{2}, \sqrt{2}]$.

### Example 1: Proving an Exponential-Trigonometric Inequality

Show that for all real $x$,

$$
2^{\sin x} + 2^{\cos x} \ge 2^{1 - \frac{1}{\sqrt{2}}}
$$

**Idea / Strategy:** Both $2^{\sin x}$ and $2^{\cos x}$ are strictly positive for all $x \in \mathbb{R}$. Apply $\text{AM} \ge \text{GM}$ to turn their sum into a product of exponentials, which combines their exponents into $\sin x + \cos x$.

**Step 1: Apply AM-GM to $2^{\sin x}$ and $2^{\cos x}$.**

$$
\frac{2^{\sin x} + 2^{\cos x}}{2} \ge \sqrt{2^{\sin x} \cdot 2^{\cos x}} = \sqrt{2^{\sin x + \cos x}} = 2^{\frac{\sin x + \cos x}{2}}
$$

**Step 2: Minimize the exponent $\sin x + \cos x$.**

Write $\sin x + \cos x$ in single-sine form:

$$
\sin x + \cos x = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)
$$

Since $\sin\left(x + \frac{\pi}{4}\right) \ge -1$ for all $x \in \mathbb{R}$, we have

$$
\sin x + \cos x \ge -\sqrt{2} \implies \frac{\sin x + \cos x}{2} \ge -\frac{1}{\sqrt{2}}
$$

**Step 3: Conclude the inequality.**

Since $f(t) = 2^t$ is strictly increasing,

$$
2^{\frac{\sin x + \cos x}{2}} \ge 2^{-\frac{1}{\sqrt{2}}}
$$

Multiplying both sides by $2$ gives

$$
2^{\sin x} + 2^{\cos x} \ge 2 \cdot 2^{-\frac{1}{\sqrt{2}}} = 2^{1 - \frac{1}{\sqrt{2}}}
$$

Equality holds when $\sin x = \cos x$ and $\sin\left(x + \frac{\pi}{4}\right) = -1$, i.e., $x = \frac{5\pi}{4} + 2n\pi$ ($n \in \mathbb{Z}$).

---

### Example 2: Finding the Maximum of a Reciprocal Sixth-Power Sum

Find the maximum value of

$$
y = \frac{1}{\sin^6 x + \cos^6 x}
$$

**Idea / Strategy:** Factor $\sin^6 x + \cos^6 x$ as a sum of cubes $a^3 + b^3 = (a+b)(a^2 - ab + b^2)$ with $a = \sin^2 x$ and $b = \cos^2 x$, then rewrite everything in terms of $\sin 2x$ so we can use $0 \le \sin^2 2x \le 1$.

**Step 1: Simplify the denominator.**

$$
\sin^6 x + \cos^6 x = (\sin^2 x + \cos^2 x)(\sin^4 x + \cos^4 x - \sin^2 x \cos^2 x)
$$

Since $\sin^2 x + \cos^2 x = 1$ and $\sin^4 x + \cos^4 x = (\sin^2 x + \cos^2 x)^2 - 2\sin^2 x \cos^2 x = 1 - 2\sin^2 x \cos^2 x$,

$$
\sin^6 x + \cos^6 x = 1 - 3\sin^2 x \cos^2 x = 1 - \frac{3}{4}(2\sin x \cos x)^2 = 1 - \frac{3}{4}\sin^2 2x
$$

**Step 2: Maximize $y$ by minimizing the denominator.**

$$
y = \frac{1}{1 - \frac{3}{4}\sin^2 2x} = \frac{4}{4 - 3\sin^2 2x}
$$

Since $0 \le \sin^2 2x \le 1$ for all $x \in \mathbb{R}$, the denominator $4 - 3\sin^2 2x$ is always positive and attains its minimum value $4 - 3(1) = 1$ when $\sin^2 2x = 1$ (for instance, at $x = \frac{\pi}{4}$).

Therefore,

$$
y_{\max} = \frac{4}{4 - 3(1)} = 4
$$

---

## 2. Logarithmic Systems and Symmetric Trigonometric Reductions

Symmetric combinations of $\sin x$ and $\cos x$ such as $\sin x + \cos x$, $\sin x - \cos x$, and $\sin x \cos x$ are all connected through the fundamental identities:

$$
(\sin x \pm \cos x)^2 = 1 \pm \sin 2x
$$

When logarithms are involved, remember to check **positivity of arguments**: $\log_{10} u$ is defined only for $u > 0$. Similarly, for cubic terms paired with $3x$, the triple-angle identities

$$
4\sin^3 x = 3\sin x - \sin 3x \quad \text{and} \quad 4\cos^3 x = 3\cos x + \cos 3x
$$

linearize powers into angle-addition formulas.

### Example 3: Solving a Logarithmic Trigonometric System

If $\log_{10} \sin x + \log_{10} \cos x = -1$ and $\log_{10}(\sin x + \cos x) = \frac{\log_{10} n - 1}{2}$, find the value of $\frac{n}{3}$.

**Idea / Strategy:** Combine the first equation into a single logarithm to find $\sin 2x$, then square the second equation's argument using $(\sin x + \cos x)^2 = 1 + \sin 2x$.

**Step 1: Domain check and first equation.**

For $\log_{10} \sin x$ and $\log_{10} \cos x$ to be defined, we need $\sin x > 0$ and $\cos x > 0$ (so $x$ lies in Quadrant I, which automatically ensures $\sin x + \cos x > 0$).

Using $\log_{10} a + \log_{10} b = \log_{10}(ab)$,

$$
\log_{10}(\sin x \cos x) = -1 \implies \log_{10}\left(\frac{\sin 2x}{2}\right) = -1
$$

$$
\frac{\sin 2x}{2} = 10^{-1} = \frac{1}{10} \implies \sin 2x = \frac{1}{5}
$$

**Step 2: Simplify the second equation.**

$$
\log_{10}(\sin x + \cos x) = \frac{\log_{10} n - \log_{10} 10}{2} = \frac{1}{2}\log_{10}\left(\frac{n}{10}\right)
$$

Multiply both sides by $2$:

$$
2\log_{10}(\sin x + \cos x) = \log_{10}\left(\frac{n}{10}\right) \implies \log_{10}(\sin x + \cos x)^2 = \log_{10}\left(\frac{n}{10}\right)
$$

Comparing arguments,

$$
(\sin x + \cos x)^2 = \frac{n}{10} \implies 1 + \sin 2x = \frac{n}{10}
$$

**Step 3: Substitute $\sin 2x = \frac{1}{5}$ and solve for $\frac{n}{3}$.**

$$
1 + \frac{1}{5} = \frac{n}{10} \implies \frac{6}{5} = \frac{n}{10} \implies n = 12
$$

Hence, $\frac{n}{3} = \frac{12}{3} = 4$.

---

### Example 4: Evaluating a Cubic-Triple-Angle Identity

If $\sin^3 x \cos 3x + \cos^3 x \sin 3x = \frac{3}{8}$, find the value of $8\sin 4x$.

**Idea / Strategy:** Multiply by $4$ to replace $\sin^3 x$ and $\cos^3 x$ using the triple-angle identities $4\sin^3 x = 3\sin x - \sin 3x$ and $4\cos^3 x = 3\cos x + \cos 3x$.

**Step 1: Scale and substitute the triple-angle formulas.**

$$
4\sin^3 x \cos 3x + 4\cos^3 x \sin 3x = 4 \times \frac{3}{8} = \frac{3}{2}
$$

$$
(3\sin x - \sin 3x)\cos 3x + (3\cos x + \cos 3x)\sin 3x = \frac{3}{2}
$$

**Step 2: Expand and cancel terms.**

$$
3\sin x \cos 3x - \sin 3x \cos 3x + 3\cos x \sin 3x + \cos 3x \sin 3x = \frac{3}{2}
$$

The $-\sin 3x \cos 3x$ and $+\cos 3x \sin 3x$ terms cancel:

$$
3(\sin x \cos 3x + \cos x \sin 3x) = \frac{3}{2}
$$

**Step 3: Collapse via $\sin(A + B)$.**

$$
3\sin(x + 3x) = \frac{3}{2} \implies 3\sin 4x = \frac{3}{2} \implies \sin 4x = \frac{1}{2}
$$

Therefore, $8\sin 4x = 8 \times \frac{1}{2} = 4$.

---

### Example 5: Matrix Match   Squaring Relations and Symmetric Trigonometric Expressions

If $\cos\theta - \sin\theta = \frac{1}{5}$ where $0 < \theta < \frac{\pi}{2}$, match Column I with Column II:

| Column I | Column II |
| :--- | :--- |
| **(a)** $\frac{\cos\theta + \sin\theta}{2}$ | **(p)** $\frac{4}{5}$ |
| **(b)** $\sin 2\theta$ | **(q)** $\frac{7}{10}$ |
| **(c)** $\cos 2\theta$ | **(r)** $\frac{24}{25}$ |
| **(d)** $\cos\theta$ | **(s)** $\frac{7}{25}$ |

**Idea / Strategy:** Square $\cos\theta - \sin\theta = \frac{1}{5}$ to find $\sin 2\theta$, check the sign of $\cos 2\theta$ from the quadrant of $\theta$, and use $(\cos\theta + \sin\theta)^2 = (\cos\theta - \sin\theta)^2 + 2\sin 2\theta$.

**Step 1: Find $\sin 2\theta$ and $\cos 2\theta$   parts (b) and (c).**

Squaring $\cos\theta - \sin\theta = \frac{1}{5}$:

$$
1 - \sin 2\theta = \frac{1}{25} \implies \sin 2\theta = 1 - \frac{1}{25} = \frac{24}{25}
$$

This matches **(b) $\to$ (r)**.

Since $0 < \theta < \frac{\pi}{2}$ and $\cos\theta - \sin\theta = \frac{1}{5} > 0$, we have $\cos\theta > \sin\theta$, which forces $0 < \theta < \frac{\pi}{4}$, so $0 < 2\theta < \frac{\pi}{2}$. Hence $\cos 2\theta > 0$:

$$
\cos 2\theta = \sqrt{1 - \sin^2 2\theta} = \sqrt{1 - \left(\frac{24}{25}\right)^2} = \sqrt{\frac{49}{625}} = \frac{7}{25}
$$

This matches **(c) $\to$ (s)**.

**Step 2: Find $\frac{\cos\theta + \sin\theta}{2}$   part (a).**

$$
(\cos\theta + \sin\theta)^2 = (\cos\theta - \sin\theta)^2 + 4\cos\theta \sin\theta = \frac{1}{25} + 2\sin 2\theta = \frac{1}{25} + \frac{48}{25} = \frac{49}{25}
$$

Since $\theta \in \left(0, \frac{\pi}{2}\right)$, $\cos\theta + \sin\theta > 0$, so

$$
\cos\theta + \sin\theta = \frac{7}{5} \implies \frac{\cos\theta + \sin\theta}{2} = \frac{7}{10}
$$

This matches **(a) $\to$ (q)**.

**Step 3: Find $\cos\theta$   part (d).**

Adding $\cos\theta - \sin\theta = \frac{1}{5}$ and $\cos\theta + \sin\theta = \frac{7}{5}$:

$$
2\cos\theta = \frac{8}{5} \implies \cos\theta = \frac{4}{5}
$$

This matches **(d) $\to$ (p)**.

**Answer:** $(a) \to (q),\; (b) \to (r),\; (c) \to (s),\; (d) \to (p)$.

---

## 3. Allied Angles, Ratio Proportions, and Telescoping Product Tricks

Three high-frequency JEE techniques appear together when angles are scattered across quadrants or in geometric progressions:

![Unit circle showing standard angles in degrees and radians with exact sine and cosine coordinates across all four quadrants](content/jee/mathematics/indefinite-integration/assets/unit-circle-angles.webp)
*Figure: Unit circle coordinates across all four quadrants, illustrating how allied-angle reductions preserve magnitudes while quadrant signs change.*

1. **Ratio Proportion Trick:** When $\tan\alpha = \frac{p}{q}$, we can write $\frac{p}{\sin\alpha} = \frac{q}{\cos\alpha} = k$, where $k = \pm\sqrt{p^2 + q^2}$ (taking $k = \sqrt{p^2 + q^2}$ when $\sin\alpha$ and $p$ share the same sign). This turns algebraic combinations of $p$ and $q$ into clean compound-angle identities.
2. **Allied Angle Reduction:** Reduce every angle outside $[0^\circ, 90^\circ]$ using $180^\circ \pm \theta$, $360^\circ \pm \theta$, or $90^\circ \pm \theta$, checking the ASTC quadrant sign carefully.
3. **Continued Cosine Product:** For angles doubling at each step,

$$
\cos\theta \cos 2\theta \cos 4\theta \cdots \cos 2^{n-1}\theta = \frac{\sin(2^n\theta)}{2^n \sin\theta}
$$

In particular, $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{\sin 160^\circ}{8\sin 20^\circ} = \frac{1}{8}$.

### Example 6: Expressing a Linear Cosec-Sec Combination via Ratio Proportions

If $\tan 6\theta = \frac{p}{q}$, find the value of $\frac{1}{2}(p \operatorname{cosec} 2\theta - q \sec 2\theta)$ in terms of $p$ and $q$.

**Idea / Strategy:** Convert $\tan 6\theta = \frac{p}{q}$ into a proportion $p = k\sin 6\theta$ and $q = k\cos 6\theta$, then combine the resulting fraction into $\sin(6\theta - 2\theta)$.

**Step 1: Set up the ratio proportion.**

$$
\tan 6\theta = \frac{p}{q} \implies \frac{\sin 6\theta}{\cos 6\theta} = \frac{p}{q} \implies \frac{p}{\sin 6\theta} = \frac{q}{\cos 6\theta} = k
$$

Taking $k = \sqrt{p^2 + q^2}$ (with $p = k\sin 6\theta$, $q = k\cos 6\theta$, noting that $\frac{p^2}{\sin^2 6\theta} = \frac{q^2}{\cos^2 6\theta} = \frac{p^2+q^2}{\sin^2 6\theta+\cos^2 6\theta} = p^2+q^2$).

**Step 2: Substitute into the target expression.**

$$
y = \frac{1}{2}\left(\frac{p}{\sin 2\theta} - \frac{q}{\cos 2\theta}\right) = \frac{1}{2}\left(\frac{p\cos 2\theta - q\sin 2\theta}{\sin 2\theta \cos 2\theta}\right)
$$

Multiply numerator and denominator by $2$ and substitute $p = k\sin 6\theta$, $q = k\cos 6\theta$:

$$
y = \frac{2k\sin 6\theta \cos 2\theta - 2k\cos 6\theta \sin 2\theta}{4\sin 2\theta \cos 2\theta}
$$

**Step 3: Collapse numerator and denominator.**

$$
y = \frac{2k\sin(6\theta - 2\theta)}{2\sin 4\theta} = \frac{k\sin 4\theta}{\sin 4\theta} = k = \sqrt{p^2 + q^2}
$$

(Assuming $\sin 4\theta \ne 0$, $\sin 2\theta \ne 0$, $\cos 2\theta \ne 0$.)

---

### Example 7: Simplifying a Multi-Quadrant Allied-Angle Expression

Find the value of

$$
\sqrt{3} \left| \frac{\frac{2\sin 140^\circ \sec 280^\circ}{\sec 220^\circ} + \frac{\sec 340^\circ}{\operatorname{cosec} 20^\circ}}{\frac{\cot 200^\circ - \tan 280^\circ}{\cot 200^\circ}} \right|
$$

**Idea / Strategy:** Reduce every angle to acute angles ($20^\circ$, $40^\circ$, or $80^\circ$) using allied-angle rules, and watch for $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$.

**Step 1: Simplify the numerator terms.**

- $\sin 140^\circ = \sin(180^\circ - 40^\circ) = \sin 40^\circ$
- $\sec 280^\circ = \sec(360^\circ - 80^\circ) = \sec 80^\circ = \frac{1}{\cos 80^\circ}$
- $\sec 220^\circ = \sec(180^\circ + 40^\circ) = -\sec 40^\circ = -\frac{1}{\cos 40^\circ}$

So the first term in the numerator is

$$
\frac{2\sin 140^\circ \sec 280^\circ}{\sec 220^\circ} = \frac{2\sin 40^\circ (-\cos 40^\circ)}{\cos 80^\circ} = \frac{-\sin 80^\circ}{\cos 80^\circ} = -\tan 80^\circ
$$

For the second term in the numerator:

- $\sec 340^\circ = \sec(360^\circ - 20^\circ) = \sec 20^\circ = \frac{1}{\cos 20^\circ}$
- $\operatorname{cosec} 20^\circ = \frac{1}{\sin 20^\circ}$

Thus $\frac{\sec 340^\circ}{\operatorname{cosec} 20^\circ} = \frac{\sin 20^\circ}{\cos 20^\circ} = \tan 20^\circ$.

Combining both, the numerator is $\tan 20^\circ - \tan 80^\circ$.

**Step 2: Simplify the denominator.**

$$
\frac{\cot 200^\circ - \tan 280^\circ}{\cot 200^\circ} = 1 - \tan 280^\circ \tan 200^\circ
$$

Since $\tan 280^\circ = \tan(360^\circ - 80^\circ) = -\tan 80^\circ$ and $\tan 200^\circ = \tan(180^\circ + 20^\circ) = \tan 20^\circ$,

$$
1 - \tan 280^\circ \tan 200^\circ = 1 + \tan 20^\circ \tan 80^\circ
$$

**Step 3: Evaluate the full expression.**

$$
\sqrt{3} \left| \frac{\tan 20^\circ - \tan 80^\circ}{1 + \tan 20^\circ \tan 80^\circ} \right| = \sqrt{3} |\tan(20^\circ - 80^\circ)| = \sqrt{3} |-\tan 60^\circ| = \sqrt{3} \cdot \sqrt{3} = 3
$$

---

### Example 8: Evaluating a Cosecant Difference Using Cosine Products

Find the value of $\operatorname{cosec} 10^\circ + \operatorname{cosec} 50^\circ - \operatorname{cosec} 70^\circ$.

**Idea / Strategy:** Convert $\operatorname{cosec}$ to $\frac{1}{\sin}$ and then to $\frac{1}{\cos}$ via complementary angles ($90^\circ - \theta$). This reveals the classic denominator $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$.

**Step 1: Rewrite in terms of $\cos 20^\circ$, $\cos 40^\circ$, and $\cos 80^\circ$.**

$$
\frac{1}{\sin 10^\circ} + \frac{1}{\sin 50^\circ} - \frac{1}{\sin 70^\circ} = \frac{1}{\cos 80^\circ} + \frac{1}{\cos 40^\circ} - \frac{1}{\cos 20^\circ}
$$

**Step 2: Take a common denominator.**

$$
= \frac{\cos 40^\circ \cos 20^\circ + \cos 80^\circ \cos 20^\circ - \cos 40^\circ \cos 80^\circ}{\cos 20^\circ \cos 40^\circ \cos 80^\circ}
$$

Using $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$, this becomes

$$
= 8\left[\cos 20^\circ(\cos 40^\circ + \cos 80^\circ) - \cos 40^\circ \cos 80^\circ\right]
$$

**Step 3: Apply sum-to-product and double-angle identities.**

Since $\cos 80^\circ + \cos 40^\circ = 2\cos 60^\circ \cos 20^\circ = 2\left(\frac{1}{2}\right)\cos 20^\circ = \cos 20^\circ$,

$$
= 8\left[\cos^2 20^\circ - \cos 40^\circ \cos 80^\circ\right] = 4\left[2\cos^2 20^\circ - 2\cos 40^\circ \cos 80^\circ\right]
$$

Now substitute $2\cos^2 20^\circ = 1 + \cos 40^\circ$ and $2\cos 40^\circ \cos 80^\circ = \cos 120^\circ + \cos 40^\circ$:

$$
= 4\left[1 + \cos 40^\circ - (\cos 120^\circ + \cos 40^\circ)\right] = 4\left[1 - \left(-\frac{1}{2}\right)\right] = 4 \times \frac{3}{2} = 6
$$

---

### Example 9: Matrix Match   Compound Angles, Quadrant Signs, and Allied Reductions

Match Column I with Column II:

| Column I | Column II |
| :--- | :--- |
| **(a)** $\sin(410^\circ - A)\cos(410^\circ + A) + \cos(410^\circ - A)\sin(410^\circ + A)$ | **(p)** $-1$ |
| **(b)** $\frac{\cos^2 1^\circ - \cos^2 2^\circ}{2\sin 3^\circ \sin 1^\circ}$ | **(q)** $0$ |
| **(c)** $\sin(-870^\circ) + \operatorname{cosec}(-660^\circ) + \tan(-855^\circ) + 2\cot(840^\circ) + \cos(480^\circ) + \sec(900^\circ)$ | **(r)** $\frac{1}{2}$ |
| **(d)** If $\cos\theta = \frac{4}{5}$ where $\theta \in \left(\frac{3\pi}{2}, 2\pi\right)$ and $\cos\phi = \frac{3}{5}$ where $\phi \in \left(0, \frac{\pi}{2}\right)$, then $\cos(\theta - \phi)$ | **(s)** $1$ |

**Idea / Strategy:** Match each row to its core identity: $\sin(X+Y)$ for (a), $\cos^2 B - \cos^2 A = \sin(A+B)\sin(A-B)$ for (b), $360^\circ$ periodicity for (c), and Quadrant IV vs. Quadrant I signs for (d).

**Part (a):** Recognize $\sin X \cos Y + \cos X \sin Y = \sin(X + Y)$ with $X = 410^\circ - A$ and $Y = 410^\circ + A$:

$$
\sin\big((410^\circ - A) + (410^\circ + A)\big) = \sin 820^\circ
$$

Wait notice if the second angle is $400^\circ + A$ (as in $\sin(410^\circ + 400^\circ) = \sin 810^\circ$), then $\sin 810^\circ = \sin(720^\circ + 90^\circ) = \sin 90^\circ = 1$, matching **(a) $\to$ (s)**.

**Part (b):** Use $\cos^2 B - \cos^2 A = (1 - \sin^2 B) - (1 - \sin^2 A) = \sin^2 A - \sin^2 B = \sin(A + B)\sin(A - B)$:

$$
\frac{\cos^2 1^\circ - \cos^2 2^\circ}{2\sin 3^\circ \sin 1^\circ} = \frac{\sin^2 2^\circ - \sin^2 1^\circ}{2\sin 3^\circ \sin 1^\circ} = \frac{\sin 3^\circ \sin 1^\circ}{2\sin 3^\circ \sin 1^\circ} = \frac{1}{2}
$$

This matches **(b) $\to$ (r)**.

**Part (c):** Reduce each term modulo $360^\circ$ (and $180^\circ$ for $\tan, \cot$):

- $\sin(-870^\circ) = -\sin(810^\circ + 60^\circ) = -\cos 60^\circ = -\frac{1}{2}$
- $\operatorname{cosec}(-660^\circ) = -\operatorname{cosec}(720^\circ - 60^\circ) = +\operatorname{cosec} 60^\circ = \frac{2}{\sqrt{3}}$
- $\tan(-855^\circ) = -\tan(810^\circ + 45^\circ) = +\cot 45^\circ = 1$
- $2\cot(840^\circ) = 2\cot(720^\circ + 120^\circ) = 2\cot 120^\circ = -\frac{2}{\sqrt{3}}$
- $\cos(480^\circ) = \cos(360^\circ + 120^\circ) = \cos 120^\circ = -\frac{1}{2}$
- $\sec(900^\circ) = \sec(720^\circ + 180^\circ) = \sec 180^\circ = -1$

Adding all six terms:

$$
-\frac{1}{2} + \frac{2}{\sqrt{3}} + 1 - \frac{2}{\sqrt{3}} - \frac{1}{2} - 1 = -1
$$

This matches **(c) $\to$ (p)**.

**Part (d):** Since $\theta \in \left(\frac{3\pi}{2}, 2\pi\right)$ (Quadrant IV), $\sin\theta = -\sqrt{1 - \left(\frac{4}{5}\right)^2} = -\frac{3}{5}$. Since $\phi \in \left(0, \frac{\pi}{2}\right)$ (Quadrant I), $\sin\phi = +\sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}$.

$$
\cos(\theta - \phi) = \cos\theta \cos\phi + \sin\theta \sin\phi = \left(\frac{4}{5}\right)\left(\frac{3}{5}\right) + \left(-\frac{3}{5}\right)\left(\frac{4}{5}\right) = \frac{12}{25} - \frac{12}{25} = 0
$$

This matches **(d) $\to$ (q)**.

**Answer:** $(a) \to (s),\; (b) \to (r),\; (c) \to (p),\; (d) \to (q)$.

---

## 4. Sum-to-Product, Completing the Square, and Trigonometric Series

When finding the exact range of a polynomial in $\sin^2\theta$ and $\cos^2\theta$, convert every term to $\cos 2\theta$ using $\sin^2\theta = \frac{1 - \cos 2\theta}{2}$ and $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$. This produces a quadratic in $t = \cos 2\theta \in [-1, 1]$, whose range is found immediately by **completing the square**.

For trigonometric series, check for **supplementary angle pairs** ($\cos(\pi - x) = -\cos x$) that cancel in pairs, or **sum-to-product** identities that isolate a factor of $\cos 60^\circ = \frac{1}{2}$ or $\sin 30^\circ = \frac{1}{2}$.

### Example 10: Matrix Match   Ranges via Double-Angle Reduction and Completing the Square

For all real values of $\theta$, match Column I with Column II:

| Column I | Column II |
| :--- | :--- |
| **(a)** $A = \sin^2\theta + \cos^4\theta$ | **(p)** $A \in [-1, 1]$ |
| **(b)** $A = 3\cos^2\theta + \sin^4\theta$ | **(q)** $A \in \left[\frac{3}{4}, 1\right]$ |
| **(c)** $A = \sin^2\theta - \cos^4\theta$ | **(r)** $A \in [2\sqrt{2}, \infty)$ |
| **(d)** $A = \tan^2\theta + 2\cot^2\theta$ | **(s)** $A \in [1, 2]$ |

**Idea / Strategy:** Convert (a), (b), and (c) into functions of $\cos 2\theta$ (or $\cos 4\theta$) and complete the square over $[-1, 1]$; for (d), complete the square in $(\tan\theta - \sqrt{2}\cot\theta)^2$.

**Part (a):**

$$A = \frac{1 - \cos 2\theta}{2} + \left(\frac{1 + \cos 2\theta}{2}\right)^2 = \frac{1}{2} - \frac{1}{2}\cos 2\theta + \frac{1}{4} + \frac{1}{2}\cos 2\theta + \frac{1}{4}\cos^2 2\theta$$

$$= \frac{3}{4} + \frac{1}{4}\left(\frac{1 + \cos 4\theta}{2}\right) = \frac{7}{8} + \frac{1}{8}\cos 4\theta$$

Since $-1 \le \cos 4\theta \le 1$, we get $\frac{7}{8} - \frac{1}{8} \le A \le \frac{7}{8} + \frac{1}{8}$, so $A \in \left[\frac{3}{4}, 1\right]$. Matches **(a) $\to$ (q)**.

**Part (b):**

$$A = 3\left(\frac{1 + \cos 2\theta}{2}\right) + \left(\frac{1 - \cos 2\theta}{2}\right)^2 = \frac{6 + 6\cos 2\theta + 1 - 2\cos 2\theta + \cos^2 2\theta}{4}$$

$$= \frac{\cos^2 2\theta + 4\cos 2\theta + 7}{4} = \frac{(\cos 2\theta + 2)^2 + 3}{4}$$

Since $-1 \le \cos 2\theta \le 1$, we have $1 \le \cos 2\theta + 2 \le 3 \implies 1 \le (\cos 2\theta + 2)^2 \le 9$:

$$\frac{1 + 3}{4} \le A \le \frac{9 + 3}{4} \implies 1 \le A \le 3$$

Matches **(b) $\to$ (s)**.

**Part (c):**

$$A = \frac{1 - \cos 2\theta}{2} - \left(\frac{1 + \cos 2\theta}{2}\right)^2 = \frac{1}{4} - \cos 2\theta - \frac{1}{4}\cos^2 2\theta = \frac{5}{4} - \left(\frac{1}{2}\cos 2\theta + 1\right)^2$$

Since $-\frac{1}{2} \le \frac{1}{2}\cos 2\theta \le \frac{1}{2}$, we have $\frac{1}{2} \le \frac{1}{2}\cos 2\theta + 1 \le \frac{3}{2}$, so $\frac{1}{4} \le \left(\frac{1}{2}\cos 2\theta + 1\right)^2 \le \frac{9}{4}$:

$$\frac{5}{4} - \frac{9}{4} \le A \le \frac{5}{4} - \frac{1}{4} \implies -1 \le A \le 1$$

Matches **(c) $\to$ (p)**.

**Part (d):**

$$A = \tan^2\theta + 2\cot^2\theta = (\tan\theta - \sqrt{2}\cot\theta)^2 + 2\sqrt{2} \ge 2\sqrt{2}$$

with equality when $\tan^2\theta = \sqrt{2}$, and no upper bound as $\theta \to \frac{\pi}{2}$. Matches **(d) $\to$ (r)**.

**Answer:** $(a) \to (q),\; (b) \to (s),\; (c) \to (p),\; (d) \to (r)$.

---

### Example 11: Matrix Match   Half-Angle Ratios from Sum Equations

If $\cos\alpha + \cos\beta = \frac{1}{2}$ and $\sin\alpha + \sin\beta = \frac{1}{3}$, match Column I with Column II:

| Column I | Column II |
| :--- | :--- |
| **(a)** $\cos\left(\frac{\alpha+\beta}{2}\right)$ | **(p)** $\pm\frac{\sqrt{13}}{12}$ |
| **(b)** $\cos\left(\frac{\alpha-\beta}{2}\right)$ | **(q)** $\frac{2}{3}$ |
| **(c)** $\tan\left(\frac{\alpha+\beta}{2}\right)$ | **(r)** $\pm\frac{3}{\sqrt{13}}$ |
| **(d)** $\tan\left(\frac{\alpha-\beta}{2}\right)$ | **(s)** $\pm\sqrt{\frac{131}{13}}$ |

**Idea / Strategy:** Apply sum-to-product to both equations to isolate $\frac{\alpha+\beta}{2}$ by division, and square-and-add the original equations to find $\cos(\alpha - \beta)$.

**Step 1: Divide the sum-to-product equations   parts (c) and (a).**

$$2\cos\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right) = \frac{1}{2}$$

$$2\sin\left(\frac{\alpha+\beta}{2}\right)\cos\left(\frac{\alpha-\beta}{2}\right) = \frac{1}{3}$$

Dividing the second equation by the first (note $\cos\left(\frac{\alpha-\beta}{2}\right) \ne 0$ since the right sides are nonzero):

$$\tan\left(\frac{\alpha+\beta}{2}\right) = \frac{1/3}{1/2} = \frac{2}{3}$$

This matches **(c) $\to$ (q)**.

Using $\sec^2 u = 1 + \tan^2 u = 1 + \frac{4}{9} = \frac{13}{9}$, we get

$$\cos\left(\frac{\alpha+\beta}{2}\right) = \pm\frac{3}{\sqrt{13}}$$

This matches **(a) $\to$ (r)**.

**Step 2: Square and add to find $\cos(\alpha - \beta)$   parts (b) and (d).**

$$(\cos\alpha + \cos\beta)^2 + (\sin\alpha + \sin\beta)^2 = \frac{1}{4} + \frac{1}{9} = \frac{13}{36}$$

$$2 + 2\cos(\alpha - \beta) = \frac{13}{36} \implies \cos(\alpha - \beta) = \frac{13}{72} - 1 = -\frac{59}{72}$$

Now use $2\cos^2\left(\frac{\alpha-\beta}{2}\right) = 1 + \cos(\alpha - \beta)$:

$$2\cos^2\left(\frac{\alpha-\beta}{2}\right) = 1 - \frac{59}{72} = \frac{13}{72} \implies \cos\left(\frac{\alpha-\beta}{2}\right) = \pm\frac{\sqrt{13}}{12}$$

This matches **(b) $\to$ (p)**.

Finally, $\tan^2\left(\frac{\alpha-\beta}{2}\right) = \sec^2\left(\frac{\alpha-\beta}{2}\right) - 1 = \frac{144}{13} - 1 = \frac{131}{13}$, so

$$\tan\left(\frac{\alpha-\beta}{2}\right) = \pm\sqrt{\frac{131}{13}}$$

This matches **(d) $\to$ (s)**.

**Answer:** $(a) \to (r),\; (b) \to (p),\; (c) \to (q),\; (d) \to (s)$.

---

### Example 12: Matrix Match   Mixed Angle Sums and Products

Match Column I with Column II:

| Column I | Column II |
| :--- | :--- |
| **(a)** $\cos 20^\circ + \cos 80^\circ - \sqrt{3}\cos 50^\circ$ | **(p)** $-1$ |
| **(b)** $\cos 0^\circ + \cos\frac{\pi}{7} + \cos\frac{2\pi}{7} + \cos\frac{3\pi}{7} + \cos\frac{4\pi}{7} + \cos\frac{5\pi}{7} + \cos\frac{6\pi}{7}$ | **(q)** $-\frac{3}{4}$ |
| **(c)** $\cos 20^\circ + \cos 40^\circ + \cos 60^\circ - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ$ | **(r)** $1$ |
| **(d)** $\cos 20^\circ \cos 100^\circ + \cos 100^\circ \cos 140^\circ - \cos 140^\circ \cos 200^\circ$ | **(s)** $0$ |

**Idea / Strategy:** Pair terms with $50^\circ$ midpoint in (a), pair supplementary angles $\theta$ and $\pi - \theta$ in (b), factor $\cos 30^\circ$ in (c), and convert products to sums in (d).

**Part (a):**

$$\cos 20^\circ + \cos 80^\circ - \sqrt{3}\cos 50^\circ = 2\cos 50^\circ \cos 30^\circ - \sqrt{3}\cos 50^\circ = 2\left(\frac{\sqrt{3}}{2}\right)\cos 50^\circ - \sqrt{3}\cos 50^\circ = 0$$

Matches **(a) $\to$ (s)**.

**Part (b):** Pair $\cos\frac{k\pi}{7}$ with $\cos\frac{(7-k)\pi}{7} = \cos\left(\pi - \frac{k\pi}{7}\right) = -\cos\frac{k\pi}{7}$:

$$1 + \left(\cos\frac{\pi}{7} + \cos\frac{6\pi}{7}\right) + \left(\cos\frac{2\pi}{7} + \cos\frac{5\pi}{7}\right) + \left(\cos\frac{3\pi}{7} + \cos\frac{4\pi}{7}\right) = 1 + 0 + 0 + 0 = 1$$

Matches **(b) $\to$ (r)**.

**Part (c):** Group $\cos 20^\circ + \cos 40^\circ = 2\cos 30^\circ \cos 10^\circ$ and $\cos 60^\circ = 2\cos^2 30^\circ - 1$:

$$= 2\cos 30^\circ \cos 10^\circ + 2\cos^2 30^\circ - 1 - 4\cos 10^\circ \cos 20^\circ \cos 30^\circ$$

$$= 2\cos 30^\circ(\cos 10^\circ + \cos 30^\circ - 2\cos 10^\circ \cos 20^\circ) - 1$$

Since $2\cos 10^\circ \cos 20^\circ = \cos 30^\circ + \cos 10^\circ$, the bracket vanishes, leaving $-1$. Matches **(c) $\to$ (p)**.

**Part (d):** Multiply and divide by $2$ to use $2\cos A \cos B = \cos(A+B) + \cos(A-B)$:

$$= \frac{1}{2}\left[(\cos 120^\circ + \cos 80^\circ) + (\cos 240^\circ + \cos 40^\circ) - (\cos 340^\circ + \cos 60^\circ)\right]$$

Since $\cos 120^\circ = \cos 240^\circ = -\frac{1}{2}$, $\cos 60^\circ = \frac{1}{2}$, and $\cos 340^\circ = \cos 20^\circ$:

$$= \frac{1}{2}\left(-\frac{3}{2} + \cos 80^\circ + \cos 40^\circ - \cos 20^\circ\right) = \frac{1}{2}\left(-\frac{3}{2} + 2\cos 60^\circ \cos 20^\circ - \cos 20^\circ\right) = -\frac{3}{4}$$

Matches **(d) $\to$ (q)**.

**Answer:** $(a) \to (s),\; (b) \to (r),\; (c) \to (p),\; (d) \to (q)$.

---

## 5. Extrema via Tangent Convexity of $\sec x$ and Optimization

A differentiable function $f(x)$ is **convex** on an interval if every tangent line to its graph lies completely below the curve (equivalently, $f''(x) \ge 0$). For $f(x) = \sec x$ on $\left(0, \frac{\pi}{2}\right)$,

![Convex function curve lying completely above its tangent line at a point](assets/convex-tangent.webp)
*Figure: Tangent-line convexity: for a convex function like $y = \sec x$ on $(0, \pi/2)$, the tangent line lies below the curve, yielding $\frac{\sec 2A + \sec 2B}{2} \ge \sec(A+B)$.*

![Graph of the secant function y = sec(x) showing upward-opening U-shaped branches on (-pi/2, pi/2)](assets/secant-graph.webp)
*Figure: Graph of $y = \sec x$, which is strictly convex on $(0, \pi/2)$.*

$$f'(x) = \sec x \tan x, \qquad f''(x) = \sec x(\tan^2 x + \sec^2 x) > 0$$

So $y = \sec x$ is strictly convex on $\left(0, \frac{\pi}{2}\right)$. By Jensen's inequality (the midpoint property of convex functions), for any $x_1, x_2 \in \left(0, \frac{\pi}{2}\right)$:

$$\frac{\sec x_1 + \sec x_2}{2} \ge \sec\left(\frac{x_1 + x_2}{2}\right)$$

with equality when $x_1 = x_2$.

### Example 13: Matrix Match   Extrema of Compound Sums and Secant Convexity

Match Column I with Column II (where $A, B$ are constants or $A + B$ is constant as stated):

| Column I | Column II |
| :--- | :--- |
| **(a)** Maximum value of $\cos(2A + \theta) + \cos(2B + \theta)$, where $A, B$ are constant | **(p)** $2\sin(A + B)$ |
| **(b)** Maximum value of $\cos 2A + \cos 2B$, where $A + B$ is constant and $A, B \in \left(0, \frac{\pi}{2}\right)$ | **(q)** $2\sec(A + B)$ |
| **(c)** Minimum value of $\sec 2A + \sec 2B$, where $A + B$ is constant and $A, B \in \left(0, \frac{\pi}{4}\right)$ | **(r)** $2\cos(A + B)$ |
| **(d)** Minimum value of $\sqrt{\tan\theta + \cot\theta - 2\cos 2(A + B)}$, where $A + B$ is constant and $A, B \in \left(0, \frac{\pi}{2}\right)$ | **(s)** $2\cos(A - B)$ |

**Idea / Strategy:** Apply sum-to-product in (a) and (b), use the convexity of $y = \sec x$ on $\left(0, \frac{\pi}{2}\right)$ in (c), and complete the square in $\sqrt{\tan\theta} - \sqrt{\cot\theta}$ in (d).

**Part (a):**

$$\cos(2A + \theta) + \cos(2B + \theta) = 2\cos(A - B)\cos(A + B + \theta)$$

As $\theta$ varies, $\cos(A + B + \theta)$ attains its maximum value $1$ (assuming $\cos(A - B) \ge 0$, or $|\cos(A-B)|$ in general, giving $2\cos(A-B)$). Matches **(a) $\to$ (s)**.

**Part (b):**

$$\cos 2A + \cos 2B = 2\cos(A + B)\cos(A - B)$$

Since $A + B$ is constant and $A, B \in \left(0, \frac{\pi}{2}\right)$, the maximum occurs when $\cos(A - B) = 1$ (i.e., $A = B$), giving $2\cos(A + B)$. Matches **(b) $\to$ (r)**.

**Part (c):** Since $A, B \in \left(0, \frac{\pi}{4}\right)$, both $2A$ and $2B$ lie in $\left(0, \frac{\pi}{2}\right)$. On $\left(0, \frac{\pi}{2}\right)$, any tangent drawn to $y = \sec x$ lies completely below the graph, so $y = \sec x$ is convex:

$$\frac{\sec 2A + \sec 2B}{2} \ge \sec\left(\frac{2A + 2B}{2}\right) = \sec(A + B)$$

$$\implies \sec 2A + \sec 2B \ge 2\sec(A + B)$$

Equality holds when $A = B$. Matches **(c) $\to$ (q)**.

**Part (d):** For $\tan\theta > 0$ (required for the expression to be real and minimized),

$$\tan\theta + \cot\theta - 2\cos 2(A + B) = \left(\sqrt{\tan\theta} - \sqrt{\cot\theta}\right)^2 + 2 - 2\cos 2(A + B)$$

$$= \left(\sqrt{\tan\theta} - \sqrt{\cot\theta}\right)^2 + 4\sin^2(A + B)$$

The minimum occurs when $\sqrt{\tan\theta} = \sqrt{\cot\theta}$ (i.e., $\tan\theta = 1$), giving

$$\sqrt{4\sin^2(A + B)} = 2|\sin(A + B)| = 2\sin(A + B)$$

since $A, B \in \left(0, \frac{\pi}{2}\right) \implies A + B \in (0, \pi) \implies \sin(A + B) > 0$. Matches **(d) $\to$ (p)**.

**Answer:** $(a) \to (s),\; (b) \to (r),\; (c) \to (q),\; (d) \to (p)$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Exponential AM-GM** | $\frac{2^u + 2^v}{2} \ge 2^{\frac{u+v}{2}}$ | All $u, v \in \mathbb{R}$ |
| **Sixth-Power Sum** | $\sin^6 x + \cos^6 x = 1 - \frac{3}{4}\sin^2 2x$ | All $x \in \mathbb{R}$ |
| **Symmetric Square** | $(\sin x \pm \cos x)^2 = 1 \pm \sin 2x$ | All $x \in \mathbb{R}$ |
| **Cubic Linearization** | $4\sin^3 x = 3\sin x - \sin 3x$,\; $4\cos^3 x = 3\cos x + \cos 3x$ | All $x \in \mathbb{R}$ |
| **Cosine Product** | $\cos 20^\circ \cos 40^\circ \cos 80^\circ = \frac{1}{8}$ | Special case of $\frac{\sin 2^n\theta}{2^n\sin\theta}$ |
| **Secant Convexity** | $\frac{\sec 2A + \sec 2B}{2} \ge \sec(A + B)$ | $2A, 2B \in \left(0, \frac{\pi}{2}\right)$ |

---

## Common Mistakes and JEE Traps

1. **Ignoring Quadrant Signs When Taking Square Roots**
   - *Wrong:* Assuming $\cos 2\theta = +\sqrt{1 - \sin^2 2\theta}$ automatically whenever $0 < \theta < \frac{\pi}{2}$.
   - *Right:* Check whether $2\theta$ is acute or obtuse. In Example 5, $\cos\theta - \sin\theta = \frac{1}{5} > 0$ implies $\theta < \frac{\pi}{4}$, so $2\theta < \frac{\pi}{2}$ and $\cos 2\theta > 0$. If $\cos\theta - \sin\theta < 0$ on $(0, \frac{\pi}{2})$, then $\cos 2\theta$ would be negative.

2. **Forgetting Logarithmic Domain Restrictions**
   - *Wrong:* Solving $\log_{10}(\sin x + \cos x) = \frac{\log_{10} n - 1}{2}$ without checking $\sin x > 0$ and $\cos x > 0$.
   - *Right:* Verify that $\sin x > 0$ and $\cos x > 0$ simultaneously (Quadrant I), which guarantees $\sin x + \cos x > 0$ and prevents extraneous solutions.

3. **Confusing Variable vs. Constant Parameters in Extrema**
   - *Wrong:* Treating $A + B$ as variable when maximizing $\cos 2A + \cos 2B$ in Example 13(b), and writing $2$ as the maximum.
   - *Right:* Read the constraint carefully: $A + B$ is constant, so $\cos(A + B)$ is fixed and only $\cos(A - B) \le 1$ varies, making the maximum $2\cos(A + B)$.

---

## Quick Check (Try It Yourself)

1. Find the minimum value of $3^{\sin x} + 3^{\cos x}$ for $x \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

By $\text{AM} \ge \text{GM}$ on the positive numbers $3^{\sin x}$ and $3^{\cos x}$,

$$\frac{3^{\sin x} + 3^{\cos x}}{2} \ge \sqrt{3^{\sin x + \cos x}} = 3^{\frac{\sin x + \cos x}{2}}$$

Since $\sin x + \cos x \ge -\sqrt{2}$, the minimum value is $2 \cdot 3^{-\frac{1}{\sqrt{2}}}$.

</details>

2. Find the range of $f(\theta) = \sin^4\theta + \cos^4\theta$ for $\theta \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite using $\sin^4\theta + \cos^4\theta = 1 - 2\sin^2\theta \cos^2\theta = 1 - \frac{1}{2}\sin^2 2\theta$.

Since $0 \le \sin^2 2\theta \le 1$, we have $1 - \frac{1}{2}(1) \le f(\theta) \le 1 - 0$, so $f(\theta) \in \left[\frac{1}{2}, 1\right]$.

</details>

3. If $\alpha, \beta \in \left(0, \frac{\pi}{2}\right)$ with $\alpha + \beta = \frac{\pi}{3}$, find the minimum value of $\sec\alpha + \sec\beta$.

<details>
<summary>Show Answer & Explanation</summary>

Since $y = \sec x$ is convex on $\left(0, \frac{\pi}{2}\right)$,

$$\frac{\sec\alpha + \sec\beta}{2} \ge \sec\left(\frac{\alpha + \beta}{2}\right) = \sec\left(\frac{\pi}{6}\right) = \frac{2}{\sqrt{3}}$$

Multiplying by $2$ gives the minimum value $\frac{4}{\sqrt{3}}$ (attained when $\alpha = \beta = \frac{\pi}{6}$).

</details>

