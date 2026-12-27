# Quadrants Reduction Formulae and Small Angle Approximation

## Introduction

In physics, angles rarely stay neatly between $0^\circ$ and $90^\circ$. Whether you are tracking a rotating wheel, resolving forces on a tilted ramp, or analyzing a pendulum swinging through a tiny arc, you will constantly encounter angles larger than $90^\circ$, negative angles, or angles so small that full trigonometric calculations feel unnecessarily heavy.

Think of a clock face with a pointer starting along the positive $X$-axis and sweeping around a circle. Sweeping **anticlockwise** gives a **positive angle**, while sweeping **clockwise** gives a **negative angle**. No matter how many times the pointer spins around the circle, its tip always lands in one of **four quadrants** and its trigonometric ratios are just signed copies of acute-angle values from $0^\circ$ to $90^\circ$. Meanwhile, when the pointer barely moves at all (less than $5^\circ$), the curved arc and the straight vertical drop become almost identical in length, unlocking the **small angle approximation**.

Before diving in, make sure you are comfortable with:
- The six basic trigonometric ratios in a right-angled triangle ($\sin\theta$, $\cos\theta$, $\tan\theta$, $\csc\theta$, $\sec\theta$, $\cot\theta$) and the standard values for $0^\circ$, $30^\circ$, $45^\circ$, $60^\circ$, and $90^\circ$.
- Converting between degrees and radians using $1\text{ rad} = \frac{180^\circ}{\pi} \approx 57.3^\circ$ (multiply degrees by $\frac{\pi}{180^\circ}$ to get radians, and multiply radians by $\frac{180^\circ}{\pi}$ to get degrees).

---

## The Four Quadrants and the ASTC Rule

### Why Signs Change Around the Circle

Two perpendicular lines $XOX'$ (the $X$-axis) and $YOY'$ (the $Y$-axis) intersecting at the origin $O$ divide the plane into four regions called **quadrants**:

- **First Quadrant (I):** $0^\circ$ to $90^\circ$ ($0$ to $\frac{\pi}{2}\text{ rad}$)
- **Second Quadrant (II):** $90^\circ$ to $180^\circ$ ($\frac{\pi}{2}$ to $\pi\text{ rad}$)
- **Third Quadrant (III):** $180^\circ$ to $270^\circ$ ($\pi$ to $\frac{3\pi}{2}\text{ rad}$)
- **Fourth Quadrant (IV):** $270^\circ$ to $360^\circ$ ($\frac{3\pi}{2}$ to $2\pi\text{ rad}$)

When a revolving line $OP$ of length $r$ (always positive) traces an angle $\theta$ from the positive $X$-axis, its projection on the $X$-axis ($OM$, the base) and its perpendicular height ($MP$, the perpendicular) can be positive or negative depending on which side of the axes $P$ lies. Because $\sin\theta = \frac{MP}{OP}$, $\cos\theta = \frac{OM}{OP}$, and $\tan\theta = \frac{MP}{OM}$, the signs of the base and perpendicular determine which trigonometric ratios are positive in each quadrant.

### The ASTC Rule

To remember which trigonometric functions are positive in each quadrant, use the **ASTC rule**, commonly memorized as **"Add Sugar To Coffee"** or **"After School To College"**:

![Diagram of the four quadrants showing which trigonometric functions are positive in each](assets/astc-quadrant-signs.webp)
*Figure: Cartesian plane divided into four quadrants illustrating the ASTC rule for the signs of sine, cosine, and tangent in each quadrant.*

| Quadrant | Angle Range | Letter | Positive Trigonometric Ratios | Negative Trigonometric Ratios |
| :--- | :--- | :--- | :--- | :--- |
| **I Quadrant** | $0^\circ < \theta < 90^\circ$ | **A** (All) | All six ($\sin, \cos, \tan, \csc, \sec, \cot$) | None |
| **II Quadrant** | $90^\circ < \theta < 180^\circ$ | **S** (Sugar / School) | $\sin\theta$ and $\csc\theta$ | $\cos\theta, \sec\theta, \tan\theta, \cot\theta$ |
| **III Quadrant** | $180^\circ < \theta < 270^\circ$ | **T** (To) | $\tan\theta$ and $\cot\theta$ | $\sin\theta, \csc\theta, \cos\theta, \sec\theta$ |
| **IV Quadrant** | $270^\circ < \theta < 360^\circ$ | **C** (Coffee / College) | $\cos\theta$ and $\sec\theta$ | $\sin\theta, \csc\theta, \tan\theta, \cot\theta$ |

Notice that a function and its reciprocal ($\sin$ and $\csc$, $\cos$ and $\sec$, $\tan$ and $\cot$) always share the same sign.

---

## Reduction Formulae for General Angles

Instead of memorizing trigonometric values for every angle from $0^\circ$ to $360^\circ$ and beyond, **reduction formulae** let you express any angle in terms of an acute angle $\theta$. Every reduction follows a simple two-step check: **does the function change?** and **what is the sign?**

![Unit circle diagram showing coordinate transformations when an angle is reflected across axes](assets/unit-circle-reduction-symmetry.webp)
*Figure: Unit circle illustrating how reflections of an angle across the coordinate axes transform the cosine and sine coordinates.*

### Rule 1: Full Rotations of $2n\pi + \theta$

Adding any integer multiple of $360^\circ$ ($2\pi\text{ rad}$) brings the revolving line back to the exact same position. Therefore, for any integer $n = 0, 1, 2, 3, \dots$, the trigonometric function remains completely unchanged:

$$
\sin(2n\pi + \theta) = \sin\theta
$$

$$
\cos(2n\pi + \theta) = \cos\theta
$$

$$
\tan(2n\pi + \theta) = \tan\theta
$$

### Rule 2: Even Multiples of $\frac{\pi}{2}$ (Angles $\frac{n\pi}{2} \pm \theta$ with Even $n$)

When $n$ is **even** (such as $n = 2$ giving $\pi = 180^\circ$, or $n = 4$ giving $2\pi = 360^\circ$), the reference line is the **horizontal $X$-axis**. The trigonometric function **remains the same** ($\sin$ stays $\sin$, $\cos$ stays $\cos$, $\tan$ stays $\tan$), and the sign is chosen according to the quadrant of the original angle (assuming $0^\circ < \theta < 90^\circ$):

- **$\pi - \theta$ ($180^\circ - \theta$, Quadrant II   only $\sin, \csc$ positive):**

$$
\sin(\pi - \theta) = +\sin\theta, \qquad \cos(\pi - \theta) = -\cos\theta, \qquad \tan(\pi - \theta) = -\tan\theta
$$

- **$\pi + \theta$ ($180^\circ + \theta$, Quadrant III   only $\tan, \cot$ positive):**

$$
\sin(\pi + \theta) = -\sin\theta, \qquad \cos(\pi + \theta) = -\cos\theta, \qquad \tan(\pi + \theta) = +\tan\theta
$$

- **$2\pi - \theta$ ($360^\circ - \theta$, Quadrant IV   only $\cos, \sec$ positive):**

$$
\sin(2\pi - \theta) = -\sin\theta, \qquad \cos(2\pi - \theta) = +\cos\theta, \qquad \tan(2\pi - \theta) = -\tan\theta
$$

### Rule 3: Odd Multiples of $\frac{\pi}{2}$ (Angles $\frac{n\pi}{2} \pm \theta$ with Odd $n$)

When $n$ is **odd** (such as $n = 1$ giving $\frac{\pi}{2} = 90^\circ$, or $n = 3$ giving $\frac{3\pi}{2} = 270^\circ$), the reference line is the **vertical $Y$-axis**. Because measuring from the vertical axis swaps the roles of base and perpendicular in the right triangle, the trigonometric function **changes to its co-function**:
- $\sin \leftrightarrow \cos$
- $\tan \leftrightarrow \cot$
- $\sec \leftrightarrow \csc$

The **sign** is still decided by the **original function** in the quadrant where the angle lies:

- **$\frac{\pi}{2} - \theta$ ($90^\circ - \theta$, Quadrant I   all positive):**

$$
\sin\left(\frac{\pi}{2} - \theta\right) = +\cos\theta, \qquad \cos\left(\frac{\pi}{2} - \theta\right) = +\sin\theta, \qquad \tan\left(\frac{\pi}{2} - \theta\right) = +\cot\theta
$$

- **$\frac{\pi}{2} + \theta$ ($90^\circ + \theta$, Quadrant II   only $\sin, \csc$ positive):**

$$
\sin\left(\frac{\pi}{2} + \theta\right) = +\cos\theta, \qquad \cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta, \qquad \tan\left(\frac{\pi}{2} + \theta\right) = -\cot\theta
$$

### Rule 4: Negative Angles ($-\theta$)

A negative angle $-\theta$ (for acute $\theta$) is measured **clockwise** from the positive $X$-axis, placing it in **Quadrant IV** (the same position as $360^\circ - \theta$). In Quadrant IV, only $\cos$ and $\sec$ are positive:

$$
\sin(-\theta) = -\sin\theta
$$

$$
\cos(-\theta) = +\cos\theta
$$

$$
\tan(-\theta) = -\tan\theta
$$

### Complete Reduction Formulae Table

The table below collects every standard reduction case in one place for quick reference:

| Angle Form | Quadrant (for acute $\theta$) | $\sin$ | $\cos$ | $\tan$ |
| :--- | :--- | :--- | :--- | :--- |
| **$-\theta$** | IV | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |
| **$90^\circ - \theta$** | I | $\cos\theta$ | $\sin\theta$ | $\cot\theta$ |
| **$90^\circ + \theta$** | II | $\cos\theta$ | $-\sin\theta$ | $-\cot\theta$ |
| **$180^\circ - \theta$** | II | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| **$180^\circ + \theta$** | III | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |
| **$270^\circ - \theta$** | III | $-\cos\theta$ | $-\sin\theta$ | $\cot\theta$ |
| **$270^\circ + \theta$** | IV | $-\cos\theta$ | $\sin\theta$ | $-\cot\theta$ |
| **$360^\circ - \theta$** | IV | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |

---

## Important Trigonometric Formulae and Derivations

When two angles $A$ and $B$ are added or subtracted for instance, when combining phase angles or finding trigonometric values of non-standard angles like $75^\circ$ or $15^\circ$ you cannot simply distribute $\sin(A + B)$ as $\sin A + \sin B$. Instead, you use the **compound-angle identities**.

### Compound-Angle, Double-Angle, and Half-Angle Formulae

| Category | Formula |
| :--- | :--- |
| **Sine Addition / Subtraction** | $\sin(A + B) = \sin A\cos B + \cos A\sin B$ |
| **Sine Subtraction** | $\sin(A - B) = \sin A\cos B - \cos A\sin B$ |
| **Cosine Addition** | $\cos(A + B) = \cos A\cos B - \sin A\sin B$ |
| **Cosine Subtraction** | $\cos(A - B) = \cos A\cos B + \sin A\sin B$ |
| **Tangent Addition** | $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}$ |
| **Tangent Subtraction** | $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A\tan B}$ |
| **Double Angle ($\sin 2A$)** | $\sin 2A = 2\sin A\cos A$ |
| **Double Angle ($\tan 2A$)** | $\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$ |
| **Double Angle ($\cos 2A$)** | $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$ |
| **Half-Angle Power Reduction** | $1 + \cos A = 2\cos^2\left(\frac{A}{2}\right)$ |
| **Half-Angle Power Reduction** | $1 - \cos A = 2\sin^2\left(\frac{A}{2}\right)$ |

![Right-triangle geometric diagram illustrating the sine and cosine angle addition formulae](content/jee/mathematics/trigonometric-ratios-identities/assets/angle-addition-sine.webp)
*Figure: Geometric construction of stacked right triangles demonstrating the compound-angle addition identities for sine and cosine.*

### Step-by-Step Derivations of Double-Angle and Half-Angle Formulae

Every double-angle and half-angle formula above follows directly from setting $B = A$ in the addition identities and using $\sin^2 A + \cos^2 A = 1$.

**1. Deriving $\sin 2A$ and $\tan 2A$:**

Set $B = A$ in $\sin(A + B) = \sin A\cos B + \cos A\sin B$:

$$
\sin(A + A) = \sin A\cos A + \cos A\sin A \implies \sin 2A = 2\sin A\cos A
$$

Similarly, set $B = A$ in $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A\tan B}$:

$$
\tan(A + A) = \frac{\tan A + \tan A}{1 - \tan A\tan A} \implies \tan 2A = \frac{2\tan A}{1 - \tan^2 A}
$$

**2. Deriving the Three Forms of $\cos 2A$:**

Set $B = A$ in $\cos(A + B) = \cos A\cos B - \sin A\sin B$:

$$
\cos(A + A) = \cos A\cos A - \sin A\sin A \implies \cos 2A = \cos^2 A - \sin^2 A
$$

Using $\sin^2 A = 1 - \cos^2 A$:

$$
\cos 2A = \cos^2 A - (1 - \cos^2 A) = 2\cos^2 A - 1
$$

Using $\cos^2 A = 1 - \sin^2 A$:

$$
\cos 2A = (1 - \sin^2 A) - \sin^2 A = 1 - 2\sin^2 A
$$

**3. Deriving $1 + \cos A$ and $1 - \cos A$:**

Replace $A$ with $\frac{A}{2}$ in $\cos 2\theta = 2\cos^2\theta - 1$ and $\cos 2\theta = 1 - 2\sin^2\theta$:

$$
\cos A = 2\cos^2\left(\frac{A}{2}\right) - 1 \implies 1 + \cos A = 2\cos^2\left(\frac{A}{2}\right)
$$

$$
\cos A = 1 - 2\sin^2\left(\frac{A}{2}\right) \implies 1 - \cos A = 2\sin^2\left(\frac{A}{2}\right)
$$

---

## Small Angle Approximation

### Why Small Angles Simplify Dramatically

Imagine a circle of radius $r$ with a very thin wedge of angle $\theta$ (less than $5^\circ$) measured from the horizontal $X$-axis. As $\theta$ becomes very small:
1. The horizontal base $OM$ is nearly equal to the radius $r$, so $\cos\theta = \frac{OM}{r} \approx 1$.
2. The vertical perpendicular $MP$ is nearly equal in length to the circular arc $s = r\theta$, so $\sin\theta = \frac{MP}{r} \approx \frac{r\theta}{r} = \theta$.
3. Because $\tan\theta = \frac{\sin\theta}{\cos\theta}$, we also get $\tan\theta \approx \frac{\theta}{1} = \theta$.

![Circular sector diagram showing that sin(theta) approaches the arc length theta for small angles](assets/small-angle-geometry.webp)
*Figure: Circular sector diagram showing how the vertical sine projection closely matches the circular arc length when the angle theta in radians is small.*

### The Small Angle Approximation Rules

If $\theta$ is small (say $\theta < 5^\circ$), then:

![Graph comparing sin(x) with the line f(x) = x and a zoomed inset near zero](assets/small-angle-sine-plot.webp)
*Figure: Graph comparing the sine curve sin(x) against the straight line f(x) = x, with a zoomed inset around the origin where the two curves nearly coincide.*

$$
\sin\theta \approx \theta
$$

$$
\cos\theta \approx 1
$$

$$
\tan\theta \approx \theta
$$

**Crucial requirement:** Here **$\theta$ must be in radians**, never in degrees! Why? Because $\sin\theta$ and $\tan\theta$ are dimensionless numbers between $-1$ and $1$ (for small $\theta$), whereas $\theta$ in degrees can be $3$ or $4$, which would give the absurd claim $\sin 4^\circ \approx 4$. Converting $4^\circ$ to radians gives $4^\circ \times \frac{\pi}{180^\circ} \approx 0.07$, which matches $\sin 4^\circ$ closely.

---

## Worked Examples

### Example 1: Evaluating Negative and Standard Quadrant Angles (Easy)

Find the values of:
(a) $\cos(-60^\circ)$
(b) $\tan 210^\circ$
(c) $\sin 300^\circ$
(d) $\cos 120^\circ$

**Idea / Strategy:** Use the negative-angle identity for (a), and rewrite each angle in (b)–(d) as a multiple of $90^\circ$ or $180^\circ$ plus or minus an acute angle, then apply the ASTC rule.

**Solution:**

**(a) $\cos(-60^\circ)$:**
Using $\cos(-\theta) = \cos\theta$:

$$
\cos(-60^\circ) = \cos 60^\circ = \frac{1}{2}
$$

**(b) $\tan 210^\circ$:**
$210^\circ = 180^\circ + 30^\circ$ lies in **Quadrant III**, where $\tan$ is positive. Since $180^\circ$ is an even multiple of $90^\circ$, $\tan$ remains $\tan$:

$$
\tan 210^\circ = \tan(180^\circ + 30^\circ) = +\tan 30^\circ = \frac{1}{\sqrt{3}}
$$

**(c) $\sin 300^\circ$:**
$300^\circ = 270^\circ + 30^\circ$ lies in **Quadrant IV**, where $\sin$ is negative. Since $270^\circ = 3 \times 90^\circ$ (odd multiple), $\sin$ changes to $\cos$:

$$
\sin 300^\circ = \sin(270^\circ + 30^\circ) = -\cos 30^\circ = -\frac{\sqrt{3}}{2}
$$

**(d) $\cos 120^\circ$:**
$120^\circ = 180^\circ - 60^\circ$ lies in **Quadrant II**, where $\cos$ is negative. Since $180^\circ$ is an even multiple of $90^\circ$, $\cos$ stays $\cos$:

$$
\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\frac{1}{2}
$$

---

### Example 2: Finding Exact Values Using Compound-Angle Formulae (Medium)

Find the exact value of $\sin 75^\circ$ and $\cos 15^\circ$.

**Idea / Strategy:** Split $75^\circ$ and $15^\circ$ into sums or differences of standard angles ($45^\circ$ and $30^\circ$) and apply the $\sin(A + B)$ and $\cos(A - B)$ formulae.

**Solution:**

For $\sin 75^\circ$, write $75^\circ = 45^\circ + 30^\circ$:

$$
\sin 75^\circ = \sin(45^\circ + 30^\circ) = \sin 45^\circ\cos 30^\circ + \cos 45^\circ\sin 30^\circ
$$

$$
\sin 75^\circ = \left(\frac{1}{\sqrt{2}}\right)\left(\frac{\sqrt{3}}{2}\right) + \left(\frac{1}{\sqrt{2}}\right)\left(\frac{1}{2}\right) = \frac{\sqrt{3} + 1}{2\sqrt{2}}
$$

For $\cos 15^\circ$, notice we can either use $\cos(90^\circ - 75^\circ) = \sin 75^\circ$ or write $15^\circ = 45^\circ - 30^\circ$:

$$
\cos 15^\circ = \cos(45^\circ - 30^\circ) = \cos 45^\circ\cos 30^\circ + \sin 45^\circ\sin 30^\circ
$$

$$
\cos 15^\circ = \left(\frac{1}{\sqrt{2}}\right)\left(\frac{\sqrt{3}}{2}\right) + \left(\frac{1}{\sqrt{2}}\right)\left(\frac{1}{2}\right) = \frac{\sqrt{3} + 1}{2\sqrt{2}}
$$

---

### Example 3: Simplifying with Reductions and Half-Angle Formulae (Medium)

Simplify the expression:

$$
E = \frac{\sin(180^\circ + \theta)\cos(90^\circ + \theta)}{\tan(270^\circ - \theta)} + \frac{1 - \cos 2\theta}{2}
$$

**Idea / Strategy:** Reduce each trigonometric term in the first fraction to an acute-angle function using the quadrant rules, then use $1 - \cos 2\theta = 2\sin^2\theta$ for the second term.

**Solution:**

1. Reduce each term in the first fraction:
   - $\sin(180^\circ + \theta) = -\sin\theta$ (Quadrant III, even multiple of $90^\circ$)
   - $\cos(90^\circ + \theta) = -\sin\theta$ (Quadrant II, odd multiple of $90^\circ$)
   - $\tan(270^\circ - \theta) = +\cot\theta$ (Quadrant III, odd multiple of $90^\circ$)

2. Substitute into the first term:

$$
\frac{(-\sin\theta)(-\sin\theta)}{\cot\theta} = \frac{\sin^2\theta}{\frac{\cos\theta}{\sin\theta}} = \frac{\sin^3\theta}{\cos\theta}
$$

3. Simplify the second term using $1 - \cos A = 2\sin^2\left(\frac{A}{2}\right)$ with $A = 2\theta$:

$$
\frac{1 - \cos 2\theta}{2} = \frac{2\sin^2\theta}{2} = \sin^2\theta
$$

4. Combine both terms:

$$
E = \frac{\sin^3\theta}{\cos\theta} + \sin^2\theta = \sin^2\theta(\tan\theta + 1)
$$

---

### Example 4: Combining Reductions and Small Angle Approximation (JEE Level)

If $\theta$ is a small positive angle ($\theta < 5^\circ$, expressed in radians), find the approximate value of:

$$
Y = \frac{\sin(90^\circ + \theta) - \cos(180^\circ - \theta)}{\tan(180^\circ + \theta)} + \sin 3^\circ
$$

**Idea / Strategy:** First apply the reduction formulae to eliminate $90^\circ$ and $180^\circ$, then apply the small angle approximation ($\sin\theta \approx \theta$, $\cos\theta \approx 1$, $\tan\theta \approx \theta$) with $3^\circ$ converted to radians.

**Solution:**

1. Apply reduction formulae:
   - $\sin(90^\circ + \theta) = \cos\theta$
   - $\cos(180^\circ - \theta) = -\cos\theta$
   - $\tan(180^\circ + \theta) = \tan\theta$

2. Substitute into the fraction:

$$
\frac{\cos\theta - (-\cos\theta)}{\tan\theta} = \frac{2\cos\theta}{\tan\theta}
$$

3. Apply the small angle approximation for $\theta$ (in radians): $\cos\theta \approx 1$ and $\tan\theta \approx \theta$:

$$
\frac{2\cos\theta}{\tan\theta} \approx \frac{2(1)}{\theta} = \frac{2}{\theta}
$$

4. For $\sin 3^\circ$, convert $3^\circ$ to radians first:

$$
3^\circ = 3 \times \frac{\pi}{180}\text{ rad} = \frac{\pi}{60}\text{ rad}
$$

Since $3^\circ < 5^\circ$, $\sin 3^\circ \approx \frac{\pi}{60}$.

5. Combine the results:

$$
Y \approx \frac{2}{\theta} + \frac{\pi}{60}
$$

---

## Quick Formula Summary

| Quantity / Rule | Formula | Meaning / Notes |
| :--- | :--- | :--- |
| **ASTC Rule** | I: All, II: $\sin/\csc$, III: $\tan/\cot$, IV: $\cos/\sec$ | Determines which ratios are positive in each quadrant |
| **Full Rotation** | $\sin(2n\pi + \theta) = \sin\theta$, $\cos(2n\pi + \theta) = \cos\theta$, $\tan(2n\pi + \theta) = \tan\theta$ | Integer $n = 0, 1, 2, \dots$; function and sign unchanged |
| **General Reduction** | $\frac{n\pi}{2} \pm \theta$ | Even $n$: same function; Odd $n$: co-function; sign from quadrant |
| **Negative Angle** | $\sin(-\theta) = -\sin\theta$, $\cos(-\theta) = \cos\theta$, $\tan(-\theta) = -\tan\theta$ | $-\theta$ lies in Quadrant IV (clockwise) |
| **Compound Sine** | $\sin(A \pm B) = \sin A\cos B \pm \cos A\sin B$ | Exact value for sum/difference of angles |
| **Compound Cosine** | $\cos(A \pm B) = \cos A\cos B \mp \sin A\sin B$ | Notice the opposite sign on the right-hand side |
| **Compound Tangent** | $\tan(A \pm B) = \frac{\tan A \pm \tan B}{1 \mp \tan A\tan B}$ | Valid where denominators are non-zero |
| **Double Angles** | $\sin 2A = 2\sin A\cos A$, $\tan 2A = \frac{2\tan A}{1 - \tan^2 A}$ | $\cos 2A = \cos^2 A - \sin^2 A = 2\cos^2 A - 1 = 1 - 2\sin^2 A$ |
| **Half-Angle Forms** | $1 + \cos A = 2\cos^2\left(\frac{A}{2}\right)$, $1 - \cos A = 2\sin^2\left(\frac{A}{2}\right)$ | Useful for simplifying roots and powers |
| **Small Angle Approx.** | $\sin\theta \approx \theta$, $\cos\theta \approx 1$, $\tan\theta \approx \theta$ | Valid for $\theta < 5^\circ$; **$\theta$ must be in radians** |

---

## Common Mistakes and JEE Traps

1. **Forgetting to convert degrees to radians in small angle approximations:**
   - **Wrong:** Writing $\sin 2^\circ \approx 2$.
   - **Right:** Convert $2^\circ$ to radians first: $2^\circ = 2 \times \frac{\pi}{180} = \frac{\pi}{90}\text{ rad}$, so $\sin 2^\circ \approx \frac{\pi}{90} \approx 0.035$.

2. **Choosing the quadrant sign using the *new* co-function instead of the *original* function:**
   - **Wrong:** Writing $\cos(90^\circ + \theta) = +\sin\theta$ because $\sin$ is positive in Quadrant II.
   - **Right:** Check the sign of the **original** function ($\cos$) in Quadrant II, which is negative, then switch to the co-function: $\cos(90^\circ + \theta) = -\sin\theta$.

3. **Distributing $\sin$ or $\cos$ linearly across a sum, or flipping the sign in $\cos(A + B)$:**
   - **Wrong:** $\sin(A + B) = \sin A + \sin B$ or $\cos(A + B) = \cos A\cos B + \sin A\sin B$.
   - **Right:** $\sin(A + B) = \sin A\cos B + \cos A\sin B$ and $\cos(A + B) = \cos A\cos B - \sin A\sin B$.

4. **Treating $\cos(-\theta)$ as negative:**
   - **Wrong:** $\cos(-60^\circ) = -\cos 60^\circ = -\frac{1}{2}$.
   - **Right:** $-\theta$ lies in Quadrant IV where $\cos$ is positive, so $\cos(-60^\circ) = +\cos 60^\circ = \frac{1}{2}$.

---

## Quick Check (Try It Yourself)

1. **Quadrant & Reduction:** Without a calculator, evaluate $\sin(240^\circ) + \cos(-30^\circ)$.

<details>
<summary>Show Answer & Explanation</summary>

For $\sin 240^\circ$, write $240^\circ = 180^\circ + 60^\circ$, which lies in Quadrant III (where $\sin$ is negative):

$$\sin 240^\circ = \sin(180^\circ + 60^\circ) = -\sin 60^\circ = -\frac{\sqrt{3}}{2}$$

For $\cos(-30^\circ)$, use $\cos(-\theta) = \cos\theta$:

$$\cos(-30^\circ) = \cos 30^\circ = \frac{\sqrt{3}}{2}$$

Adding them together gives $-\frac{\sqrt{3}}{2} + \frac{\sqrt{3}}{2} = 0$.

</details>

2. **Half-Angle Simplification:** Simplify $\sqrt{\frac{1 - \cos A}{1 + \cos A}}$ for $0^\circ < A < 180^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Use $1 - \cos A = 2\sin^2\left(\frac{A}{2}\right)$ and $1 + \cos A = 2\cos^2\left(\frac{A}{2}\right)$:

$$\sqrt{\frac{1 - \cos A}{1 + \cos A}} = \sqrt{\frac{2\sin^2(A/2)}{2\cos^2(A/2)}} = \sqrt{\tan^2\left(\frac{A}{2}\right)} = \tan\left(\frac{A}{2}\right)$$

Since $0^\circ < A < 180^\circ$, $\frac{A}{2}$ lies in Quadrant I ($0^\circ < \frac{A}{2} < 90^\circ$), so $\tan\left(\frac{A}{2}\right) > 0$.

</details>

3. **Small Angle Approximation:** Using the small angle approximation, estimate $\tan 1.5^\circ + \cos 2^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Both angles are less than $5^\circ$, so the small angle approximation applies. First convert $1.5^\circ$ to radians:

$$1.5^\circ = 1.5 \times \frac{\pi}{180}\text{ rad} = \frac{\pi}{120}\text{ rad}$$

Thus $\tan 1.5^\circ \approx \frac{\pi}{120}$ and $\cos 2^\circ \approx 1$, giving:

$$\tan 1.5^\circ + \cos 2^\circ \approx 1 + \frac{\pi}{120}$$

</details>

