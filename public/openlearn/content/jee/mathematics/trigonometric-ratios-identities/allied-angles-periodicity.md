# Trigonometric Ratios of Allied Angles and Periodicity

## Introduction

In elementary geometry, trigonometric ratios are introduced using acute angles inside right-angled triangles. However, physics, engineering, and JEE mathematics constantly require evaluating trigonometric functions at obtuse, reflex, negative, and arbitrarily large angles such as $120^\circ$, $-120^\circ$, $765^\circ$, or $\frac{31\pi}{3}$ radians.

**Allied angles** are angles whose sum or difference with a given angle $\theta$ is either $0$ or an integral multiple of $90^\circ$ (or $\frac{\pi}{2}$ radians), such as $-\theta$, $90^\circ \pm \theta$, $180^\circ \pm \theta$, $270^\circ \pm \theta$, and $360^\circ \pm \theta$. Combined with **periodicity** the property that trigonometric values repeat at regular intervals you can reduce *any* real angle to an acute angle between $0^\circ$ and $90^\circ$ whose ratio is already known.

**Prerequisites:**
- Degree and radian conversion ($\pi\text{ radians} = 180^\circ$, $1\text{ radian} \approx 57.2^\circ$).
- Standard trigonometric values for $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$.
- Basic reciprocal identities ($\operatorname{cosec}\theta = \frac{1}{\sin\theta}$, $\sec\theta = \frac{1}{\cos\theta}$, $\cot\theta = \frac{1}{\tan\theta}$).

---

## Geometric Foundations: Circular Definitions and Signs

To extend trigonometric ratios beyond acute angles, consider a circle of radius $r$ centered at the origin $O(0, 0)$. Let a point $P(x, y)$ lie on the circle such that the radius vector $OP$ makes an angle $\theta$ with the positive $x$-axis (measured anticlockwise for positive angles and clockwise for negative angles).

![Unit circle showing cosine and sine coordinates for standard angles across all four quadrants](assets/unit-circle-sine-cosine.webp)
*Figure: Circular definitions of cosine (x-coordinate) and sine (y-coordinate) on the unit circle across all four quadrants.*

The circular definitions of sine and cosine are:

$$
\sin\theta = \frac{y}{r}, \qquad \cos\theta = \frac{x}{r}
$$

All other trigonometric ratios follow from these two: $\tan\theta = \frac{y}{x}$ ($x \neq 0$), $\cot\theta = \frac{x}{y}$ ($y \neq 0$), $\sec\theta = \frac{r}{x}$ ($x \neq 0$), and $\operatorname{cosec}\theta = \frac{r}{y}$ ($y \neq 0$). Since the radius $r > 0$ is always positive, the sign of any trigonometric ratio in a quadrant depends solely on the signs of $x$ and $y$ in that quadrant:

| Quadrant | Angle Range | Sign of $x$ | Sign of $y$ | Positive T-Ratios | Negative T-Ratios |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Quadrant I** | $0^\circ < \theta < 90^\circ$ | $+$ | $+$ | All ($\sin, \cos, \tan, \cot, \sec, \operatorname{cosec}$) | None |
| **Quadrant II** | $90^\circ < \theta < 180^\circ$ | $-$ | $+$ | $\sin\theta, \operatorname{cosec}\theta$ | $\cos\theta, \sec\theta, \tan\theta, \cot\theta$ |
| **Quadrant III** | $180^\circ < \theta < 270^\circ$ | $-$ | $-$ | $\tan\theta, \cot\theta$ | $\sin\theta, \operatorname{cosec}\theta, \cos\theta, \sec\theta$ |
| **Quadrant IV** | $270^\circ < \theta < 360^\circ$ | $+$ | $-$ | $\cos\theta, \sec\theta$ | $\sin\theta, \operatorname{cosec}\theta, \tan\theta, \cot\theta$ |

A classic memory aid for the positive ratios in Quadrants I, II, III, and IV respectively is **"All Students Take Coffee"** (All $\to$ $\sin$ $\to$ $\tan$ $\to$ $\cos$).

---

## Trigonometric Ratios of Allied Angles

For all derivations below, assume $\theta$ is an acute angle ($0^\circ < \theta < 90^\circ$) so that the geometry of congruent triangles is transparent; by continuity and the circular definition, the resulting identities hold for all real $\theta$ where the functions are defined.

### 1. T-Ratios of $(-\theta)$

**Intuition:** Measuring $-\theta$ clockwise from the positive $x$-axis reflects the point $P(x, y)$ across the $x$-axis to $P'(x, -y)$ in Quadrant IV.

**Derivation:** In $\triangle AOP$ and $\triangle AOP'$ (where $A$ is the foot of the perpendicular on the $x$-axis), $OA = x$, $AP = y$, $AP' = -y$, and $OP = OP' = r$.

$$
\sin(-\theta) = \frac{AP'}{OP'} = \frac{-y}{r} = -\sin\theta
$$

$$
\cos(-\theta) = \frac{OA}{OP'} = \frac{x}{r} = \cos\theta
$$

$$
\tan(-\theta) = \frac{AP'}{OA} = \frac{-y}{x} = -\tan\theta
$$

Taking reciprocals gives $\operatorname{cosec}(-\theta) = -\operatorname{cosec}\theta$, $\sec(-\theta) = \sec\theta$, and $\cot(-\theta) = -\cot\theta$. Notice that $\cos\theta$ and $\sec\theta$ are **even** functions (they absorb the minus sign), while the other four are **odd** functions.

### 2. T-Ratios of $(90^\circ - \theta)$ and $(90^\circ + \theta)$

**Intuition:** Reflecting $P(x, y)$ across the line $y = x$ gives $P'(y, x)$ at angle $90^\circ - \theta$ in Quadrant I, which swaps the $x$- and $y$-coordinates. Rotating $P(x, y)$ by $90^\circ$ anticlockwise gives $P'(-y, x)$ at angle $90^\circ + \theta$ in Quadrant II.

**Derivation for $(90^\circ - \theta)$:** By congruence of $\triangle POA$ and $\triangle P'OA'$, the $x$-coordinate of $P'$ is $y$ and its $y$-coordinate is $x$:

$$
\sin(90^\circ - \theta) = \frac{x}{r} = \cos\theta, \qquad \cos(90^\circ - \theta) = \frac{y}{r} = \sin\theta
$$

$$
\tan(90^\circ - \theta) = \cot\theta, \qquad \cot(90^\circ - \theta) = \tan\theta
$$

$$
\sec(90^\circ - \theta) = \operatorname{cosec}\theta, \qquad \operatorname{cosec}(90^\circ - \theta) = \sec\theta
$$

**Derivation for $(90^\circ + \theta)$:** Replacing $\theta$ by $-\theta$ in the $(90^\circ - \theta)$ formulas (or reading coordinates $(-y, x)$ in Quadrant II):

$$
\sin(90^\circ + \theta) = \sin(90^\circ - (-\theta)) = \cos(-\theta) = \cos\theta
$$

$$
\cos(90^\circ + \theta) = \cos(90^\circ - (-\theta)) = \sin(-\theta) = -\sin\theta
$$

$$
\tan(90^\circ + \theta) = \frac{\sin(90^\circ + \theta)}{\cos(90^\circ + \theta)} = \frac{\cos\theta}{-\sin\theta} = -\cot\theta
$$

Similarly, $\cot(90^\circ + \theta) = -\tan\theta$, $\sec(90^\circ + \theta) = -\operatorname{cosec}\theta$, and $\operatorname{cosec}(90^\circ + \theta) = \sec\theta$.

### 3. T-Ratios of $(180^\circ - \theta)$ and $(180^\circ + \theta)$

**Intuition:** Reflection across the $y$-axis maps $P(x, y)$ to $P'(-x, y)$ at angle $180^\circ - \theta$ (Quadrant II). Reflection through the origin maps $P(x, y)$ to $P'(-x, -y)$ at angle $180^\circ + \theta$ (Quadrant III).

**Derivation for $(180^\circ - \theta)$:** Using $P'(-x, y)$ (or replacing $\theta$ by $90^\circ - \theta$ in the $90^\circ + \theta$ results):

$$
\sin(180^\circ - \theta) = \frac{y}{r} = \sin\theta, \qquad \cos(180^\circ - \theta) = \frac{-x}{r} = -\cos\theta, \qquad \tan(180^\circ - \theta) = -\tan\theta
$$

**Derivation for $(180^\circ + \theta)$:** Using $P'(-x, -y)$ in Quadrant III:

$$
\sin(180^\circ + \theta) = \frac{-y}{r} = -\sin\theta, \qquad \cos(180^\circ + \theta) = \frac{-x}{r} = -\cos\theta, \qquad \tan(180^\circ + \theta) = \frac{-y}{-x} = \tan\theta
$$

### 4. T-Ratios of $(270^\circ - \theta)$ and $(270^\circ + \theta)$

**Intuition:** Both $270^\circ - \theta$ (Quadrant III) and $270^\circ + \theta$ (Quadrant IV) are measured from the vertical $y$-axis, so $x$ and $y$ swap roles just as they did at $90^\circ$.

**Derivation:** Replace $\theta$ by $(180^\circ - \theta)$ in the $(90^\circ + \theta)$ formulas (or write $270^\circ \pm \theta = 180^\circ + (90^\circ \pm \theta)$):

For $(270^\circ - \theta)$ (Quadrant III, where only $\tan$ and $\cot$ are positive):

$$
\sin(270^\circ - \theta) = -\cos\theta, \qquad \cos(270^\circ - \theta) = -\sin\theta, \qquad \tan(270^\circ - \theta) = \cot\theta
$$

For $(270^\circ + \theta)$ (Quadrant IV, where only $\cos$ and $\sec$ are positive):

$$
\sin(270^\circ + \theta) = -\cos\theta, \qquad \cos(270^\circ + \theta) = \sin\theta, \qquad \tan(270^\circ + \theta) = -\cot\theta
$$

### 5. T-Ratios of $(360^\circ - \theta)$ and $(360^\circ + \theta)$

**Intuition:** A full rotation of $360^\circ$ brings a ray back to its exact starting position. Therefore, $360^\circ - \theta$ has the exact same terminal ray as $-\theta$ (Quadrant IV), and $360^\circ + \theta$ has the exact same terminal ray as $\theta$ (Quadrant I).

**Formulas for $(360^\circ - \theta)$:**

$$
\sin(360^\circ - \theta) = \frac{-y}{r} = -\sin\theta = \sin(-\theta)
$$

$$
\cos(360^\circ - \theta) = \frac{x}{r} = \cos\theta = \cos(-\theta)
$$

$$
\tan(360^\circ - \theta) = -\tan\theta = \tan(-\theta)
$$

**Formulas for $(360^\circ + \theta)$:**

$$
\sin(360^\circ + \theta) = \sin\theta, \qquad \cos(360^\circ + \theta) = \cos\theta, \qquad \tan(360^\circ + \theta) = \tan\theta
$$

### Example 1: Evaluating $\sin(120^\circ)$ Using Two Different Allied Decompositions

Find the value of $\sin(120^\circ)$.

**Idea / Strategy:** Express $120^\circ$ either relative to $90^\circ$ ($90^\circ + 30^\circ$) or relative to $180^\circ$ ($180^\circ - 60^\circ$) and verify that both give the same result.

**Method 1 (About $90^\circ$):**

$$
\sin(120^\circ) = \sin(90^\circ + 30^\circ) = \cos(30^\circ) = \frac{\sqrt{3}}{2}
$$

**Method 2 (About $180^\circ$):**

$$
\sin(120^\circ) = \sin(180^\circ - 60^\circ) = \sin(60^\circ) = \frac{\sqrt{3}}{2}
$$

### Example 2: Evaluating Third-Quadrant Ratios $\sin(210^\circ)$ and $\cos(240^\circ)$

Find the values of $\sin(210^\circ)$ and $\cos(240^\circ)$.

**Idea / Strategy:** Both $210^\circ$ and $240^\circ$ lie in Quadrant III ($180^\circ < \alpha < 270^\circ$), where both sine and cosine are negative. Rewrite each as $180^\circ + \theta$.

1. For $\sin(210^\circ)$:

$$
\sin(210^\circ) = \sin(180^\circ + 30^\circ) = -\sin 30^\circ = -\frac{1}{2}
$$

2. For $\cos(240^\circ)$:

$$
\cos(240^\circ) = \cos(180^\circ + 60^\circ) = -\cos 60^\circ = -\frac{1}{2}
$$

### Example 3: Evaluating Fourth-Quadrant and Negative Angles

Evaluate $\sin(315^\circ)$, $\cos(315^\circ)$, $\tan(330^\circ)$, and $\tan(-120^\circ)$.

**Idea / Strategy:** Use $(360^\circ - \theta)$ for angles in Quadrant IV, and use $\tan(-\theta) = -\tan\theta$ before reducing $120^\circ$ in Quadrant II.

1. For $\sin(315^\circ)$:

$$
\sin(315^\circ) = \sin(360^\circ - 45^\circ) = -\sin 45^\circ = -\frac{1}{\sqrt{2}}
$$

2. For $\cos(315^\circ)$:

$$
\cos(315^\circ) = \cos(360^\circ - 45^\circ) = \cos 45^\circ = \frac{1}{\sqrt{2}}
$$

3. For $\tan(330^\circ)$:

$$
\tan(330^\circ) = \tan(360^\circ - 30^\circ) = -\tan 30^\circ = -\frac{1}{\sqrt{3}}
$$

4. For $\tan(-120^\circ)$:

$$
\tan(-120^\circ) = -\tan(120^\circ) = -\tan(180^\circ - 60^\circ) = -(-\tan 60^\circ) = \sqrt{3}
$$

---

## Memory Tips: The Two-Rule Reduction System

Instead of memorizing dozens of individual formulas, apply **Rule-1** and **Rule-2** in sequence to reduce any angle of the form $k \cdot 90^\circ \pm \theta$ (with $0^\circ < \theta < 90^\circ$):

```mermaid
flowchart TD
    A["Given T-ratio of (n × 90° ± θ)"] --> B{"Rule-1: Is n even or odd?"}
    B -- "Even (0°, 180°, 360°, ...)" --> C["Keep same T-ratio<br>(sin → sin, cos → cos, tan → tan)"]
    B -- "Odd (90°, 270°, ...)" --> D["Switch to complementary ratio<br>(sin ↔ cos, tan ↔ cot, sec ↔ cosec)"]
    C --> E["Rule-2: Find quadrant of original angle"]
    D --> E
    E --> F["Assign + or − sign based on the<br>ORIGINAL T-ratio in that quadrant"]
```

### Rule-1: Ratio Change (Horizontal vs. Vertical Axis)

- **No change about $0^\circ \pm \theta$, $180^\circ \pm \theta$, $360^\circ \pm \theta$** (multiples of $180^\circ$ / $\pi$, the horizontal axis): The trigonometric ratio remains the same (sine stays sine, cosine stays cosine, tangent stays tangent).
- **Complementary change about $90^\circ \pm \theta$, $270^\circ \pm \theta$** (odd multiples of $90^\circ$ / $\frac{\pi}{2}$, the vertical axis): Change the ratio to its complementary ratio:
  - $\sin \leftrightarrow \cos$
  - $\tan \leftrightarrow \cot$
  - $\sec \leftrightarrow \operatorname{cosec}$

### Rule-2: Quadrant-Based Sign Determination

Depending on the quadrant in which the **given angle** lies (assuming $\theta$ is acute), decide the sign ($+$ or $-$) according to the **original trigonometric ratio being reduced** using "All Students Take Coffee" (Quadrant I: All $+$, Quadrant II: $\sin/\operatorname{cosec}$ $+$, Quadrant III: $\tan/\cot$ $+$, Quadrant IV: $\cos/\sec$ $+$).

![Four quadrants diagram showing which trigonometric functions are positive in each quadrant](assets/astc-quadrant-signs.webp)
*Figure: Quadrant sign rule showing which trigonometric ratios are positive in Quadrants I, II, III, and IV.*

### Example 4: Applying Rule-1 and Rule-2 to Mixed Allied Angles

Evaluate $\cos(120^\circ)$, $\tan(135^\circ)$, and $\cos(150^\circ)$ using Rule-1 and Rule-2.

**Idea / Strategy:** Express each angle as $90^\circ + \theta$. Since the reduction is about $90^\circ$, Rule-1 changes the ratio to its complement, and Rule-2 assigns a minus sign because $120^\circ, 135^\circ, 150^\circ$ lie in Quadrant II where $\cos$ and $\tan$ are negative.

1. For $\cos(120^\circ)$:
   - $120^\circ = 90^\circ + 30^\circ$ (Quadrant II, where $\cos$ is negative; $90^\circ$ changes $\cos \to \sin$).

$$
\cos(120^\circ) = \cos(90^\circ + 30^\circ) = -\sin(30^\circ) = -\frac{1}{2}
$$

2. For $\tan(135^\circ)$:
   - $135^\circ = 90^\circ + 45^\circ$ (Quadrant II, where $\tan$ is negative; $90^\circ$ changes $\tan \to \cot$).

$$
\tan(135^\circ) = \tan(90^\circ + 45^\circ) = -\cot(45^\circ) = -1
$$

3. For $\cos(150^\circ)$:
   - $150^\circ = 90^\circ + 60^\circ$ (Quadrant II, where $\cos$ is negative; $90^\circ$ changes $\cos \to \sin$).

$$
\cos(150^\circ) = \cos(90^\circ + 60^\circ) = -\sin(60^\circ) = -\frac{\sqrt{3}}{2}
$$

---

## Supplementary Angle Results

Two angles $\alpha$ and $\beta$ are **supplementary** if $\alpha + \beta = 180^\circ$ (or $\pi$ radians). Writing $\alpha = 180^\circ - \beta$ and applying the allied-angle formulas for $(180^\circ - \beta)$ gives two powerful cancellation identities:

1. **Cosine of supplementary angles:**
   

$$
\cos\alpha = \cos(180^\circ - \beta) = -\cos\beta \implies \cos\alpha + \cos\beta = 0
$$

2. **Tangent of supplementary angles** (provided $\alpha, \beta \neq 90^\circ$):
   

$$
\tan\alpha = \tan(180^\circ - \beta) = -\tan\beta \implies \tan\alpha + \tan\beta = 0
$$

### Example 5: Sum of Cosines of Angles from $10^\circ$ to $170^\circ$

Prove that $\cos 10^\circ + \cos 20^\circ + \cos 30^\circ + \dots + \cos 170^\circ = 0$.

**Idea / Strategy:** Pair angles from opposite ends of the sum that add up to $180^\circ$, and evaluate the lone middle term $\cos 90^\circ$ separately.

**Solution:**
Group supplementary pairs:

$$
(\cos 10^\circ + \cos 170^\circ) + (\cos 20^\circ + \cos 160^\circ) + \dots + (\cos 80^\circ + \cos 100^\circ) + \cos 90^\circ
$$

Since $\alpha + \beta = 180^\circ \implies \cos\alpha + \cos\beta = 0$, every pair equals $0$:
- $\cos 10^\circ + \cos 170^\circ = 0$
- $\cos 20^\circ + \cos 160^\circ = 0$
- $\vdots$
- $\cos 80^\circ + \cos 100^\circ = 0$

And for the middle term, $\cos 90^\circ = 0$. Therefore:

$$
\cos 10^\circ + \cos 20^\circ + \dots + \cos 170^\circ = 0 + 0 + \dots + 0 + 0 = 0
$$

### Example 6: Sum of Tangents with Denominator $11$

Prove that $\tan\frac{\pi}{11} + \tan\frac{2\pi}{11} + \tan\frac{4\pi}{11} + \tan\frac{7\pi}{11} + \tan\frac{9\pi}{11} + \tan\frac{10\pi}{11} = 0$.

**Idea / Strategy:** Look for pairs of angles whose numerators sum to $11$, so that their sum is $\frac{11\pi}{11} = \pi$. Then apply $\alpha + \beta = \pi \implies \tan\alpha + \tan\beta = 0$.

**Solution:**
Check the domain first: none of the angles equals $\frac{\pi}{2}$ (an odd multiple of $\frac{\pi}{2}$), so every tangent is well-defined. Pair the terms as follows:

$$
\left(\tan\frac{\pi}{11} + \tan\frac{10\pi}{11}\right) + \left(\tan\frac{2\pi}{11} + \tan\frac{9\pi}{11}\right) + \left(\tan\frac{4\pi}{11} + \tan\frac{7\pi}{11}\right)
$$

In each bracket, the two angles sum to $\pi$:
- $\frac{\pi}{11} + \frac{10\pi}{11} = \pi \implies \tan\frac{\pi}{11} + \tan\frac{10\pi}{11} = 0$
- $\frac{2\pi}{11} + \frac{9\pi}{11} = \pi \implies \tan\frac{2\pi}{11} + \tan\frac{9\pi}{11} = 0$
- $\frac{4\pi}{11} + \frac{7\pi}{11} = \pi \implies \tan\frac{4\pi}{11} + \tan\frac{7\pi}{11} = 0$

Adding the three pairs gives $0 + 0 + 0 = 0$.

---

## Periodicity Reduction of Trigonometric Functions

A function $f(x)$ is **periodic** with fundamental period $T > 0$ if $T$ is the smallest positive number such that $f(x + T) = f(x)$ for all $x$ in the domain of $f$. Consequently, $f(x + nT) = f(x)$ for every integer $n \in \mathbb{Z}$.

![Graph of sine and cosine functions over one complete period from 0 to 2pi](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: One complete period of y = sin(x) and y = cos(x) from 0 to 2pi.*

For trigonometric functions, the domains, ranges, and fundamental periods are:

| T-Ratio | Domain | Range | Fundamental Period | Periodicity Reduction Formula ($n \in \mathbb{Z}$) |
| :--- | :--- | :--- | :--- | :--- |
| $\sin x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ ($360^\circ$) | $\sin(2n\pi + \theta) = \sin\theta$ |
| $\cos x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ ($360^\circ$) | $\cos(2n\pi + \theta) = \cos\theta$ |
| $\operatorname{cosec} x$ | $\mathbb{R} - \{n\pi : n \in \mathbb{Z}\}$ | $(-\infty, -1] \cup [1, \infty)$ | $2\pi$ ($360^\circ$) | $\operatorname{cosec}(2n\pi + \theta) = \operatorname{cosec}\theta$ |
| $\sec x$ | $\mathbb{R} - \{(2n+1)\frac{\pi}{2} : n \in \mathbb{Z}\}$ | $(-\infty, -1] \cup [1, \infty)$ | $2\pi$ ($360^\circ$) | $\sec(2n\pi + \theta) = \sec\theta$ |
| $\tan x$ | $\mathbb{R} - \{(2n+1)\frac{\pi}{2} : n \in \mathbb{Z}\}$ | $\mathbb{R}$ | $\pi$ ($180^\circ$) | $\tan(n\pi + \theta) = \tan\theta$ |
| $\cot x$ | $\mathbb{R} - \{n\pi : n \in \mathbb{Z}\}$ | $\mathbb{R}$ | $\pi$ ($180^\circ$) | $\cot(n\pi + \theta) = \cot\theta$ |

**Why does $\tan x$ (and $\cot x$) repeat every $\pi$ instead of $2\pi$?** Because $\tan(\pi + \theta) = \frac{\sin(\pi + \theta)}{\cos(\pi + \theta)} = \frac{-\sin\theta}{-\cos\theta} = \tan\theta$. Both numerator and denominator flip signs, so their ratio is unchanged after half a circle ($\pi$).

**How to reduce any large or negative angle:**
- For $\sin, \cos, \operatorname{cosec}, \sec$: Add or subtract integer multiples of $2\pi$ (or $360^\circ$) until the remaining angle lies in $[0, 2\pi)$ (or $[0^\circ, 360^\circ)$), then apply allied-angle rules if needed.
- For $\tan, \cot$: Add or subtract integer multiples of $\pi$ (or $180^\circ$) until the remaining angle lies in $[0, \pi)$ (or $[0^\circ, 180^\circ)$).

### Example 7: Reducing a Large Radian Angle $\sin\left(\frac{31\pi}{3}\right)$

Find the value of $\sin\left(\frac{31\pi}{3}\right)$.

**Idea / Strategy:** Divide $31$ by $3$ to extract the largest even multiple of $\pi$ (since the period of $\sin x$ is $2\pi$), leaving a small positive angle.

**Solution:**

$$
\frac{31\pi}{3} = 10\pi + \frac{\pi}{3} = 5(2\pi) + \frac{\pi}{3}
$$

Since $\sin(2n\pi + \theta) = \sin\theta$ for any integer $n$:

$$
\sin\left(\frac{31\pi}{3}\right) = \sin\left(10\pi + \frac{\pi}{3}\right) = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}
$$

### Example 8: Reducing a Large Negative Degree Angle $\cos(-1710^\circ)$

Find the value of $\cos(-1710^\circ)$.

**Idea / Strategy:** Add multiples of $360^\circ$ (the period of $\cos x$) until the angle becomes non-negative and lies in $[0^\circ, 360^\circ)$.

**Solution:**
Notice that $5 \times 360^\circ = 1800^\circ$. Adding $5 \times 360^\circ$:

$$
\cos(-1710^\circ) = \cos(-1710^\circ + 5 \times 360^\circ) = \cos(-1710^\circ + 1800^\circ) = \cos 90^\circ = 0
$$

### Example 9: Five-Part Periodicity Reduction Drill

Find the values of the following trigonometric functions:
1. $\sin 765^\circ$
2. $\operatorname{cosec}(-1410^\circ)$
3. $\tan\left(\frac{19\pi}{3}\right)$
4. $\sin\left(-\frac{11\pi}{3}\right)$
5. $\cot\left(-\frac{15\pi}{4}\right)$

**Idea / Strategy:** Use period $2\pi$ ($360^\circ$) for $\sin$ and $\operatorname{cosec}$, and period $\pi$ ($180^\circ$) for $\tan$ and $\cot$. Always verify that the argument is not a point of discontinuity for $\operatorname{cosec}$, $\tan$, or $\cot$.

**Solutions:**

1. $\sin 765^\circ$: Subtract $2 \times 360^\circ = 720^\circ$:

$$
\sin 765^\circ = \sin(2 \times 360^\circ + 45^\circ) = \sin 45^\circ = \frac{1}{\sqrt{2}}
$$

2. $\operatorname{cosec}(-1410^\circ)$: Add $4 \times 360^\circ = 1440^\circ$ (since $-1410^\circ$ is not a multiple of $180^\circ$, $\operatorname{cosec}$ is defined):

$$
\operatorname{cosec}(-1410^\circ) = \operatorname{cosec}(-1410^\circ + 4 \times 360^\circ) = \operatorname{cosec}(-1410^\circ + 1440^\circ) = \operatorname{cosec} 30^\circ = 2
$$

3. $\tan\left(\frac{19\pi}{3}\right)$: Since $\tan x$ has period $\pi$, write $\frac{19\pi}{3} = 6\pi + \frac{\pi}{3}$ (not an odd multiple of $\frac{\pi}{2}$, so defined):

$$
\tan\left(\frac{19\pi}{3}\right) = \tan\left(6\pi + \frac{\pi}{3}\right) = \tan\frac{\pi}{3} = \tan 60^\circ = \sqrt{3}
$$

4. $\sin\left(-\frac{11\pi}{3}\right)$: Add $2 \times 2\pi = 4\pi = \frac{12\pi}{3}$:

$$
\sin\left(-\frac{11\pi}{3}\right) = \sin\left(-\frac{11\pi}{3} + 4\pi\right) = \sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}
$$

5. $\cot\left(-\frac{15\pi}{4}\right)$: Since $\cot x$ has period $\pi$, add $4\pi = \frac{16\pi}{4}$ (not a multiple of $\pi$, so defined):

$$
\cot\left(-\frac{15\pi}{4}\right) = \cot\left(-\frac{15\pi}{4} + 4\pi\right) = \cot\frac{\pi}{4} = 1
$$

### Example 10: Determining the Sign of $\frac{\sin 4}{\sin 6}$ (JEE Level)

State whether $\frac{\sin 4}{\sin 6}$ is negative or positive.

**Idea / Strategy:** Remember that numbers without a degree symbol ($4$ and $6$) are in **radians**, where $1\text{ radian} \approx 57.2^\circ$ (or $57^\circ$). Convert to approximate degrees and use allied angles to find the sign of the numerator and denominator.

**Solution:**
Using $1^c \approx 57^\circ$:
- $4^c \approx 4 \times 57^\circ = 228^\circ$, which lies in Quadrant III ($180^\circ < 228^\circ < 270^\circ$):
  

$$
\sin 228^\circ = \sin(180^\circ + 48^\circ) = -\sin 48^\circ < 0
$$

- $6^c \approx 6 \times 57^\circ = 342^\circ$, which lies in Quadrant IV ($270^\circ < 342^\circ < 360^\circ$):
  

$$
\sin 342^\circ = \sin(360^\circ - 18^\circ) = -\sin 18^\circ < 0
$$

Since both $\sin 4$ and $\sin 6$ are negative, their ratio is:

$$
\frac{\sin 4}{\sin 6} = \frac{\text{negative}}{\text{negative}} > 0 \quad (\text{positive})
$$

Thus, the statement that $\frac{\sin 4}{\sin 6}$ is negative is **False**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Negative Angle** | $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\tan(-\theta) = -\tan\theta$ | $\cos\theta \neq 0$ for $\tan$ |
| **Complementary ($90^\circ - \theta$)** | $\sin(90^\circ - \theta) = \cos\theta$, $\cos(90^\circ - \theta) = \sin\theta$, $\tan(90^\circ - \theta) = \cot\theta$ | $\theta \neq n\cdot 180^\circ$ for $\tan/\cot$ edge cases |
| **Quadrant II ($90^\circ + \theta$)** | $\sin(90^\circ + \theta) = \cos\theta$, $\cos(90^\circ + \theta) = -\sin\theta$, $\tan(90^\circ + \theta) = -\cot\theta$ | $\theta \neq n\cdot 180^\circ$ for $\tan$ |
| **Quadrant II ($180^\circ - \theta$)** | $\sin(180^\circ - \theta) = \sin\theta$, $\cos(180^\circ - \theta) = -\cos\theta$, $\tan(180^\circ - \theta) = -\tan\theta$ | $\theta \neq 90^\circ + n\cdot 180^\circ$ for $\tan$ |
| **Quadrant III ($180^\circ + \theta$)** | $\sin(180^\circ + \theta) = -\sin\theta$, $\cos(180^\circ + \theta) = -\cos\theta$, $\tan(180^\circ + \theta) = \tan\theta$ | $\theta \neq 90^\circ + n\cdot 180^\circ$ for $\tan$ |
| **Quadrant III ($270^\circ - \theta$)** | $\sin(270^\circ - \theta) = -\cos\theta$, $\cos(270^\circ - \theta) = -\sin\theta$, $\tan(270^\circ - \theta) = \cot\theta$ | $\theta \neq n\cdot 180^\circ$ for $\tan$ |
| **Quadrant IV ($270^\circ + \theta$)** | $\sin(270^\circ + \theta) = -\cos\theta$, $\cos(270^\circ + \theta) = \sin\theta$, $\tan(270^\circ + \theta) = -\cot\theta$ | $\theta \neq n\cdot 180^\circ$ for $\tan$ |
| **Quadrant IV ($360^\circ - \theta$)** | $\sin(360^\circ - \theta) = -\sin\theta$, $\cos(360^\circ - \theta) = \cos\theta$, $\tan(360^\circ - \theta) = -\tan\theta$ | $\theta \neq 90^\circ + n\cdot 180^\circ$ for $\tan$ |
| **Supplementary Angles** | $\alpha + \beta = 180^\circ \implies \cos\alpha + \cos\beta = 0$ and $\tan\alpha + \tan\beta = 0$ | $\alpha, \beta \neq 90^\circ$ for $\tan$ |
| **Periodicity ($2\pi$)** | $f(2n\pi + \theta) = f(\theta)$ for $f \in \{\sin, \cos, \operatorname{cosec}, \sec\}$ | $n \in \mathbb{Z}$, $x$ in domain |
| **Periodicity ($\pi$)** | $f(n\pi + \theta) = f(\theta)$ for $f \in \{\tan, \cot\}$ | $n \in \mathbb{Z}$, $x$ in domain |

---

## Common Mistakes and JEE Traps

1. **Deciding the sign from the *converted* ratio instead of the *original* ratio:**
   - **Wrong:** $\cos(90^\circ + \theta) = +\sin\theta$ (thinking "sine is positive in Quadrant II").
   - **Right:** $\cos(90^\circ + \theta) = -\sin\theta$ (Rule-2 checks the sign of the **original** ratio $\cos$ in Quadrant II, which is negative).

2. **Subtracting an odd multiple of $\pi$ from $\sin$ or $\cos$:**
   - **Wrong:** $\sin\left(\frac{31\pi}{3}\right) = \sin\left(10\pi + \frac{\pi}{3}\right)$ is fine, but $\sin\left(\frac{28\pi}{3}\right) = \sin\left(9\pi + \frac{\pi}{3}\right) = \sin\frac{\pi}{3}$.
   - **Right:** The period of $\sin$ and $\cos$ is $2\pi$, so only **even** multiples of $\pi$ can be dropped directly! For odd multiples like $9\pi + \frac{\pi}{3}$, write $8\pi + \left(\pi + \frac{\pi}{3}\right)$ so $\sin\left(\pi + \frac{\pi}{3}\right) = -\sin\frac{\pi}{3}$.

3. **Confusing radians with degrees in expressions like $\sin 4$ or $\cos 1$:**
   - **Wrong:** Treating $\sin 4$ as $\sin 4^\circ > 0$.
   - **Right:** Without a degree symbol, $4$ means $4\text{ radians} \approx 228^\circ$ (Quadrant III), so $\sin 4 < 0$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the exact value of $\cos(210^\circ) + \sin(240^\circ) + \tan(315^\circ)$.

<details>
<summary>Show Answer & Explanation</summary>

Reduce each angle using allied angles:
- $\cos(210^\circ) = \cos(180^\circ + 30^\circ) = -\cos 30^\circ = -\frac{\sqrt{3}}{2}$
- $\sin(240^\circ) = \sin(180^\circ + 60^\circ) = -\sin 60^\circ = -\frac{\sqrt{3}}{2}$
- $\tan(315^\circ) = \tan(360^\circ - 45^\circ) = -\tan 45^\circ = -1$

Adding them together:

$$-\frac{\sqrt{3}}{2} - \frac{\sqrt{3}}{2} - 1 = -\sqrt{3} - 1$$

</details>

**Question 2:** Evaluate $\cos\frac{\pi}{7} + \cos\frac{2\pi}{7} + \cos\frac{3\pi}{7} + \cos\frac{4\pi}{7} + \cos\frac{5\pi}{7} + \cos\frac{6\pi}{7}$.

<details>
<summary>Show Answer & Explanation</summary>

Group supplementary pairs whose angles sum to $\pi$:

$$\left(\cos\frac{\pi}{7} + \cos\frac{6\pi}{7}\right) + \left(\cos\frac{2\pi}{7} + \cos\frac{5\pi}{7}\right) + \left(\cos\frac{3\pi}{7} + \cos\frac{4\pi}{7}\right)$$

Since $\alpha + \beta = \pi \implies \cos\alpha + \cos\beta = 0$, each pair sums to $0$. Therefore, the total sum is $0$.

</details>

**Question 3:** Find the value of $\tan\left(-\frac{17\pi}{4}\right) + \sec\left(\frac{13\pi}{3}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

1. Using the period $\pi$ of $\tan x$, add $5\pi = \frac{20\pi}{4}$:

$$\tan\left(-\frac{17\pi}{4}\right) = \tan\left(-\frac{17\pi}{4} + 5\pi\right) = \tan\frac{3\pi}{4} = \tan\left(\pi - \frac{\pi}{4}\right) = -\tan\frac{\pi}{4} = -1$$

2. Using the period $2\pi$ of $\sec x$, subtract $4\pi = \frac{12\pi}{3}$:

$$\sec\left(\frac{13\pi}{3}\right) = \sec\left(4\pi + \frac{\pi}{3}\right) = \sec\frac{\pi}{3} = 2$$

Adding the two values gives $-1 + 2 = 1$.

</details>

