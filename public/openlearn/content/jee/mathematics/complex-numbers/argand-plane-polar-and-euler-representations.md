# Argand Plane, Polar, and Euler Representations

## Introduction

Real numbers live on a single one-dimensional number line, where every number is either to the left or right of zero. A complex number $z = x + iy$, however, carries two independent pieces of real information: its real part $x$ and its imaginary part $y$. To visualize such numbers, we step off the line and onto a two-dimensional plane much like locating a point on a city map using either street-and-avenue coordinates $(x, y)$ or a compass direction and straight-line distance $(r, \theta)$ from a central landmark.

Why does this matter for JEE Mathematics? Switching effortlessly between the Cartesian view $(x, y)$, the Polar view $(r, \theta)$, and Euler's exponential form $re^{i\theta}$ turns messy algebraic powers, products, and geometric loci into clean, visual, one-line calculations.

**Prerequisites:** Basic algebra of $i$ ($i^2 = -1$, $i^3 = -i$, $i^4 = 1$), standard trigonometric ratios and identities, and the Pythagorean theorem.

---

## Cartesian Form and the Argand Diagram

Every complex number $z = x + iy$ (where $x, y \in \mathbb{R}$) corresponds uniquely to an ordered pair $(x, y)$ on a two-dimensional Cartesian plane called the **complex plane** or **Argand diagram**.

![Argand diagram showing a complex number plotted as a vector from the origin](assets/argand-plane.webp)
*Figure: Representation of a complex number on the Argand plane with real and imaginary axes.*

- The horizontal axis is the **real axis** ($\text{Re}$), measuring $x$.
- The vertical axis is the **imaginary axis** ($\text{Im}$), measuring $y$.
- The point $P(x, y)$ represents the complex number $z = x + iy$.

By dropping a perpendicular from $P(x, y)$ to the real axis at $M(x, 0)$, we form a right-angled triangle $OMP$ with base $x$, height $y$, and hypotenuse $OP$.

1. **Modulus ($|z|$):** The distance $OP$ from the origin $O(0, 0)$ to $P(x, y)$ is called the modulus of $z$:

$$
|z| = \sqrt{x^2 + y^2}
$$

2. **Conjugate ($\bar{z}$):** Replacing $i$ with $-i$ gives the conjugate $\bar{z} = x - iy$, which is the mirror image of $z$ about the real axis, located at $(x, -y)$.

3. **Argument or Amplitude ($\arg z$ or $\text{amp } z$):** For a non-zero complex number $z$, the angle $\theta$ that the ray $OP$ makes with the positive direction of the real axis (measured counterclockwise as positive, clockwise as negative) is called the **argument** or **amplitude** of $z$.

- **Many-Valued Nature:** Because adding any full revolution $2\pi$ brings the ray $OP$ back to the exact same position, the argument is a many-valued function. If $\theta$ is one argument of $z$, then $2n\pi + \theta$ ($n \in \mathbb{Z}$) is also an argument of $z$. Any two arguments of the same complex number differ by $2n\pi$.
- **Principal Value of Argument:** The unique value of $\theta$ lying in the half-open interval $(-\pi, \pi]$, i.e., $-\pi < \theta \le \pi$, is called the **principal value** of the argument (often written $\text{p.v. } \arg z$ or $\text{Arg } z$). Unless stated otherwise, $\text{amp } z$ or $\arg(z)$ refers to this principal value.
- **Least Positive Argument:** When measured strictly in the counterclockwise direction from the positive real axis, the **least positive value** of $\text{Arg}(z)$ lies in $(0, 2\pi]$.
- **Zero Complex Number ($0 + 0i$):** For $z = 0 + 0i$, the point $P$ coincides with the origin $O$, so no ray $OP$ exists and the **argument is not defined**. This is the only complex number determined solely by its modulus ($|0| = 0$).

### Example 1: Converting a Rational Expression to Cartesian Form

Write $\frac{1 + 7i}{(2 - i)^2}$ in Cartesian form $x + iy$.

**Idea / Strategy:** Expand the denominator first using $i^2 = -1$, then multiply numerator and denominator by the complex conjugate of the denominator to make the denominator purely real.

**Step 1: Expand the denominator.**

$$
(2 - i)^2 = 4 - 4i + i^2 = 4 - 4i - 1 = 3 - 4i
$$

**Step 2: Multiply by the conjugate of $3 - 4i$, which is $3 + 4i$.**

$$
z = \frac{1 + 7i}{3 - 4i} \times \frac{3 + 4i}{3 + 4i} = \frac{(1 + 7i)(3 + 4i)}{3^2 - (4i)^2}
$$

**Step 3: Simplify numerator and denominator.**

$$
z = \frac{3 + 4i + 21i + 28i^2}{9 - 16(-1)} = \frac{3 + 25i - 28}{9 + 16} = \frac{-25 + 25i}{25} = -1 + i
$$

**Answer:** $-1 + i$

### Example 2: Finding Real and Imaginary Parts from a Linear Complex Equation

If $(x + iy)(2 - 3i) = 4 + i$, where $x, y \in \mathbb{R}$, find $x$ and $y$.

**Idea / Strategy:** Isolate $x + iy$ by dividing by $2 - 3i$, then rationalize the denominator using its conjugate $2 + 3i$.

**Step 1: Divide both sides by $2 - 3i$.**

$$
x + iy = \frac{4 + i}{2 - 3i}
$$

**Step 2: Multiply numerator and denominator by $2 + 3i$.**

$$
x + iy = \frac{(4 + i)(2 + 3i)}{(2 - 3i)(2 + 3i)} = \frac{8 + 12i + 2i + 3i^2}{2^2 + 3^2} = \frac{5 + 14i}{13}
$$

**Step 3: Equate real and imaginary parts.**

$$
x = \frac{5}{13}, \quad y = \frac{14}{13}
$$

### Example 3: Condition for a Purely Imaginary Complex Expression (JEE Level)

Find all real values of $\theta$ for which $\frac{3 + 2i\sin\theta}{1 - 2i\sin\theta}$ is purely imaginary.

**Idea / Strategy:** A complex number $x + iy$ is purely imaginary when its real part vanishes ($x = 0$). Multiply by the conjugate of the denominator to extract the real part, and check that the denominator is non-zero.

**Step 1: Rationalize the denominator.**

$$
z = \frac{3 + 2i\sin\theta}{1 - 2i\sin\theta} \times \frac{1 + 2i\sin\theta}{1 + 2i\sin\theta} = \frac{(3 - 4\sin^2\theta) + i(8\sin\theta)}{1 + 4\sin^2\theta}
$$

**Step 2: Set the real part to zero.**
Notice $1 + 4\sin^2\theta \ge 1 > 0$ for all real $\theta$, so the denominator never vanishes. For $z$ to be purely imaginary:

$$
\frac{3 - 4\sin^2\theta}{1 + 4\sin^2\theta} = 0 \implies 3 - 4\sin^2\theta = 0
$$

**Step 3: Solve the trigonometric equation.**

$$
\sin^2\theta = \frac{3}{4} = \sin^2\left(\frac{\pi}{3}\right) \implies \theta = n\pi \pm \frac{\pi}{3}, \quad n \in \mathbb{Z}
$$

---

## Quadrant-Wise Principal Argument Formulas

Why can we not just write $\arg(a + ib) = \tan^{-1}\left(\frac{b}{a}\right)$? Because $\tan^{-1}\left(\frac{b}{a}\right)$ always returns an angle in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (Quadrants I and IV), whereas $a + ib$ can lie in Quadrants II or III!

To get the exact principal argument in $(-\pi, \pi]$ for any non-zero $z = a + ib$, first compute the positive acute reference angle:

$$
\alpha = \tan^{-1}\left|\frac{b}{a}\right| \quad (\text{when } a \neq 0)
$$

Then locate the quadrant of $(a, b)$ and adjust $\alpha$ as shown below:

| Condition on $a, b$ | Location on Argand Plane | Principal Argument $\text{p.v. } \arg(z) \in (-\pi, \pi]$ |
|---|---|---|
| $a > 0, \; b > 0$ | First Quadrant | $\alpha = \tan^{-1}\left\|\frac{b}{a}\right\|$ |
| $a < 0, \; b > 0$ | Second Quadrant | $\pi - \alpha = \pi - \tan^{-1}\left\|\frac{b}{a}\right\|$ |
| $a < 0, \; b < 0$ | Third Quadrant | $-(\pi - \alpha) = -\pi + \tan^{-1}\left\|\frac{b}{a}\right\|$ |
| $a > 0, \; b < 0$ | Fourth Quadrant | $-\alpha = -\tan^{-1}\left\|\frac{b}{a}\right\|$ |
| $a > 0, \; b = 0$ | Positive Real Axis | $0$ |
| $a < 0, \; b = 0$ | Negative Real Axis | $\pi$ |
| $a = 0, \; b > 0$ | Positive Imaginary Axis | $\frac{\pi}{2}$ |
| $a = 0, \; b < 0$ | Negative Imaginary Axis | $-\frac{\pi}{2}$ |
| $a = 0, \; b = 0$ | Origin ($0 + 0i$) | Undefined |

### Example 4: Modulus and Principal Argument in the Second Quadrant

Evaluate the amplitude (principal argument) and $|z|$ for $z = -1 + \sqrt{2}\,i$.

**Idea / Strategy:** Identify the signs of the real part $a$ and imaginary part $b$ to determine the quadrant before applying the argument formula.

**Step 1: Compute the modulus $|z|$.**
Here $a = -1$ and $b = \sqrt{2}$.

$$
|z| = \sqrt{(-1)^2 + (\sqrt{2})^2} = \sqrt{1 + 2} = \sqrt{3}
$$

**Step 2: Determine the quadrant and apply the principal argument formula.**
Since $a = -1 < 0$ and $b = \sqrt{2} > 0$, the point $(-1, \sqrt{2})$ lies in the **second quadrant**.

$$
\text{Arg } z = \pi - \tan^{-1}\left|\frac{\sqrt{2}}{-1}\right| = \pi - \tan^{-1}(\sqrt{2})
$$

### Example 5: Principal Argument on the Axes and in Quadrant III

Find the modulus and principal argument of:
1. $z_1 = -5$
2. $z_2 = -3i$
3. $z_3 = -\sqrt{3} - i$

**Idea / Strategy:** Check whether each number lies on an axis or inside a quadrant, and apply the corresponding rule from the quadrant table.

**Step 1: Analyze $z_1 = -5 + 0i$.**
Here $a = -5 < 0$ and $b = 0$, so $z_1$ lies on the negative real axis.

$$
|z_1| = \sqrt{(-5)^2 + 0^2} = 5, \quad \text{Arg}(z_1) = \pi
$$

**Step 2: Analyze $z_2 = 0 - 3i$.**
Here $a = 0$ and $b = -3 < 0$, so $z_2$ lies on the negative imaginary axis.

$$
|z_2| = \sqrt{0^2 + (-3)^2} = 3, \quad \text{Arg}(z_2) = -\frac{\pi}{2}
$$

**Step 3: Analyze $z_3 = -\sqrt{3} - i$.**
Here $a = -\sqrt{3} < 0$ and $b = -1 < 0$, so $z_3$ lies in the third quadrant.

$$
|z_3| = \sqrt{(-\sqrt{3})^2 + (-1)^2} = \sqrt{3 + 1} = 2
$$

$$
\text{Arg}(z_3) = -\left(\pi - \tan^{-1}\left|\frac{-1}{-\sqrt{3}}\right|\right) = -\left(\pi - \frac{\pi}{6}\right) = -\frac{5\pi}{6}
$$

---

## Polar / Trigonometric Form

In the Argand diagram, if $OP = |z| = r$ and $\arg(z) = \theta$, then from right triangle $OMP$:

$$
x = r\cos\theta, \quad y = r\sin\theta
$$

Substituting these into $z = x + iy$ gives the **polar (or trigonometric) form** of $z$:

$$
z = r(\cos\theta + i\sin\theta)
$$

- The expression $\cos\theta + i\sin\theta$ is frequently abbreviated as $\text{CiS }\theta$, so $z = r\,\text{CiS }\theta$.
- Replacing $i$ with $-i$ gives the polar form of the conjugate:

$$
\bar{z} = r(\cos\theta - i\sin\theta)
$$

**Important Check:** For $r(\cos\theta + i\sin\theta)$ to be a valid polar form, we must have $r > 0$ (since $r = |z|$ is a length), a plus sign between $\cos\theta$ and $i\sin\theta$, and the same angle $\theta$ in both trigonometric functions.

### Example 6: Modulus and Principal Argument of a Scaled Polar Expression

Find the modulus and principal argument of $z = -2(\cos 30^\circ + i\sin 30^\circ)$.

**Idea / Strategy:** Do not read $r = -2$ and $\theta = 30^\circ$ directly! Modulus must be positive ($r > 0$). Absorb the minus sign using $-1 = \cos\pi + i\sin\pi$ (or $e^{i\pi}$) and bring the resulting angle into $(-\pi, \pi]$.

**Step 1: Convert $30^\circ$ to radians and rewrite $-1$.**
Note that $30^\circ = \frac{\pi}{6}$ radians and $-1 = \cos\pi + i\sin\pi = e^{i\pi}$.

$$
z = 2(-1)\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right) = 2e^{i\pi} e^{i\pi/6} = 2e^{i(7\pi/6)}
$$

**Step 2: Adjust the angle into the principal interval $(-\pi, \pi]$.**
Since $\frac{7\pi}{6} > \pi$, subtract $2\pi$:

$$
\frac{7\pi}{6} - 2\pi = -\frac{5\pi}{6}
$$

Thus:

$$
z = 2\left(\cos\left(-\frac{5\pi}{6}\right) + i\sin\left(-\frac{5\pi}{6}\right)\right) = 2e^{-i5\pi/6}
$$

**Step 3: Read off the modulus and principal argument.**

$$
|z| = 2, \quad \arg(z) = -\frac{5\pi}{6}
$$

### Example 7: Simplifying Powers via Polar Form (JEE Level)

Simplify $\left(1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)^6$.

**Idea / Strategy:** Use half-angle identities $1 + \cos 2\alpha = 2\cos^2\alpha$ and $\sin 2\alpha = 2\sin\alpha\cos\alpha$ to convert the base into standard polar form $r(\cos\alpha + i\sin\alpha)$, then apply De Moivre's theorem $(\cos\alpha + i\sin\alpha)^n = \cos(n\alpha) + i\sin(n\alpha)$.

**Step 1: Factor the base into polar form.**

$$
1 + \cos\frac{\pi}{3} + i\sin\frac{\pi}{3} = 2\cos^2\frac{\pi}{6} + i\left(2\sin\frac{\pi}{6}\cos\frac{\pi}{6}\right) = 2\cos\frac{\pi}{6}\left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)
$$

**Step 2: Raise to the 6th power.**

$$
\left(2\cos\frac{\pi}{6}\right)^6 \left(\cos\frac{\pi}{6} + i\sin\frac{\pi}{6}\right)^6 = \left(2 \cdot \frac{\sqrt{3}}{2}\right)^6 \left(\cos\left(6 \cdot \frac{\pi}{6}\right) + i\sin\left(6 \cdot \frac{\pi}{6}\right)\right)
$$

**Step 3: Evaluate.**

$$
= (\sqrt{3})^6 (\cos\pi + i\sin\pi) = 27(-1 + 0) = -27
$$

---

## Euler's / Exponential Form

Euler's formula connects the trigonometric form to the exponential function:

![Euler's formula illustrated on the unit circle in the complex plane](assets/eulers-formula.webp)
*Figure: Geometric interpretation of Euler's formula on the unit circle in the complex plane.*

$$
e^{i\theta} = \cos\theta + i\sin\theta
$$

**Series Expansion Motivation:** A heuristic motivation comes from the Maclaurin series expansion of $e^x$:

$$
e^x = 1 + \frac{x}{1!} + \frac{x^2}{2!} + \frac{x^3}{3!} + \frac{x^4}{4!} + \frac{x^5}{5!} + \dots
$$

Substituting $x = i\theta$ and grouping real and imaginary terms using $i^2 = -1$, $i^3 = -i$, $i^4 = 1$:

$$
e^{i\theta} = \left(1 - \frac{\theta^2}{2!} + \frac{\theta^4}{4!} - \dots\right) + i\left(\theta - \frac{\theta^3}{3!} + \frac{\theta^5}{5!} - \dots\right) = \cos\theta + i\sin\theta
$$

Therefore, any non-zero complex number $z$ with $|z| = r$ and $\arg(z) = \theta$ has the **Euler / exponential form**:

$$
z = r e^{i\theta}
$$

and its conjugate is:

$$
\bar{z} = r e^{-i\theta}
$$

**Trigonometric Identities from Euler's Form:** If $\theta$ is real, adding and subtracting $e^{i\theta} = \cos\theta + i\sin\theta$ and $e^{-i\theta} = \cos\theta - i\sin\theta$ yields:

$$
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}
$$

### Example 8: Converting a Quotient to Exponential Form

Find the exponential form of $z = \frac{1 + i}{1 - i}$.

**Idea / Strategy:** Simplify the quotient into Cartesian form $x + iy$ first, then find $r = |z|$ and $\theta = \arg(z)$ to write $r e^{i\theta}$.

**Step 1: Rationalize the denominator.**

$$
z = \frac{(1 + i)(1 + i)}{(1 - i)(1 + i)} = \frac{1 + 2i + i^2}{1 - i^2} = \frac{1 + 2i - 1}{2} = i
$$

**Step 2: Identify modulus and principal argument of $z = i$.**
Here $a = 0$ and $b = 1 > 0$ (positive imaginary axis), so $r = |i| = 1$ and $\theta = \frac{\pi}{2}$.

**Step 3: Write in exponential form.**

$$
z = 1 \cdot e^{i\pi/2} = e^{i\pi/2}
$$

### Example 9: Solving a Product Equation Using Euler's Form (JEE Level)

If $(\cos\theta + i\sin\theta)(\cos 2\theta + i\sin 2\theta)\cdots(\cos n\theta + i\sin n\theta) = 1$, find the values of $\theta$.

**Idea / Strategy:** Convert each factor $\cos k\theta + i\sin k\theta$ into $e^{ik\theta}$ so that multiplication becomes simple addition of exponents.

**Step 1: Rewrite the left-hand side in Euler form.**

$$
e^{i\theta} \cdot e^{i2\theta} \cdot e^{i3\theta} \cdots e^{in\theta} = 1
$$

$$
e^{i\theta(1 + 2 + 3 + \dots + n)} = 1
$$

**Step 2: Sum the arithmetic progression $1 + 2 + \dots + n = \frac{n(n + 1)}{2}$.**

$$
e^{i \frac{n(n + 1)}{2}\theta} = 1
$$

**Step 3: Equate the angle to integer multiples of $2\pi$.**
Since $e^{i\phi} = 1 \iff \phi = 2m\pi$ for $m \in \mathbb{Z}$:

$$
\frac{n(n + 1)\theta}{2} = 2m\pi \implies \theta = \frac{4m\pi}{n(n + 1)}, \quad m \in \mathbb{Z}
$$

---

## Vectorial Representation and Parallelogram Law

Every complex number $z = x + iy$ can be viewed as the **position vector** $\overrightarrow{OP}$ of the point $P(x, y)$ starting at the origin $O(0, 0)$:

![Parallelogram law for addition of two complex numbers on the Argand plane](assets/complex-addition-parallelogram.webp)
*Figure: Vector addition of two complex numbers on the Argand plane using the parallelogram law.*

$$
\overrightarrow{OP} = z \quad \text{and} \quad |\overrightarrow{OP}| = |z|
$$

This vector viewpoint gives immediate geometric meaning to addition and subtraction:

1. **Geometrical Representation of Addition ($z_1 + z_2$):**
   If two points $P(z_1)$ and $Q(z_2)$ represent $z_1$ and $z_2$ in the Argand plane, then the sum $z_1 + z_2$ is represented by the vertex $R$ of the diagonal $OR$ of the parallelogram $OPRQ$ having $OP$ and $OQ$ as two adjacent sides.

2. **Geometrical Representation of Subtraction ($z_1 - z_2$):**
   Since $z_1 - z_2 = z_1 + (-z_2)$, reflect $Q(z_2)$ across the origin to get $Q'(-z_2)$. Completing the parallelogram with adjacent sides $OP(z_1)$ and $OQ'(-z_2)$ gives the vertex $R(z_1 - z_2)$. Equivalently, the vector $\overrightarrow{QP}$ represents $z_1 - z_2$, and its length is $|z_1 - z_2|$.

From the law of cosines on the parallelogram (or direct expansion in polar form with $\theta_1 = \arg(z_1)$ and $\theta_2 = \arg(z_2)$):

$$
|z_1 \pm z_2|^2 = |z_1|^2 + |z_2|^2 \pm 2|z_1||z_2|\cos(\theta_1 - \theta_2)
$$

### Example 10: Collinear Vectors from Modulus Equality

If $z_1$ and $z_2$ are two non-zero complex numbers such that $|z_1 + z_2| = |z_1| + |z_2|$, find $\arg(z_1) - \arg(z_2)$.

**Idea / Strategy:** Square both sides and use $|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2|z_1||z_2|\cos(\theta_1 - \theta_2)$ to find the angle between the two vectors.

**Step 1: Let $z_1 = r_1 e^{i\theta_1}$ and $z_2 = r_2 e^{i\theta_2}$ with $r_1, r_2 > 0$.**
Square the given equation:

$$
|z_1 + z_2|^2 = (|z_1| + |z_2|)^2
$$

$$
r_1^2 + r_2^2 + 2r_1 r_2 \cos(\theta_1 - \theta_2) = r_1^2 + r_2^2 + 2r_1 r_2
$$

**Step 2: Solve for $\cos(\theta_1 - \theta_2)$.**
Since $r_1, r_2 > 0$, divide by $2r_1 r_2$:

$$
\cos(\theta_1 - \theta_2) = 1 \implies \theta_1 - \theta_2 = 0 \quad (\text{or } 2k\pi)
$$

Thus, the two vectors point in the exact same direction, and $\arg(z_1) - \arg(z_2) = 0$.

### Example 11: Parallelogram Law Identity

If $|z_1| = |z_2| = \frac{p}{2}$, evaluate $|z_1 + z_2|^2 + |z_1 - z_2|^2$.

**Idea / Strategy:** Add the squared-modulus formulas for $z_1 + z_2$ and $z_1 - z_2$ so the $\cos(\theta_1 - \theta_2)$ cross-terms cancel out.

**Step 1: Expand both terms.**

$$
|z_1 + z_2|^2 = |z_1|^2 + |z_2|^2 + 2|z_1||z_2|\cos(\theta_1 - \theta_2)
$$

$$
|z_1 - z_2|^2 = |z_1|^2 + |z_2|^2 - 2|z_1||z_2|\cos(\theta_1 - \theta_2)
$$

**Step 2: Add and substitute $|z_1| = |z_2| = \frac{p}{2}$.**

$$
|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2) = 2\left(\frac{p^2}{4} + \frac{p^2}{4}\right) = p^2
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Cartesian Form & Modulus | $z = x + iy$, $\; \|z\| = \sqrt{x^2 + y^2}$ | $x, y \in \mathbb{R}$ |
| Conjugate | $\bar{z} = x - iy = r(\cos\theta - i\sin\theta) = r e^{-i\theta}$ | Mirror image about real axis |
| General Argument | $2n\pi + \theta$ | $n \in \mathbb{Z}$, $z \neq 0$ |
| Principal Argument | $\text{p.v. } \arg(z) \in (-\pi, \pi]$ | $z \neq 0$ (undefined for $0 + 0i$) |
| Least Positive Argument | $\text{Arg}(z) \in (0, 2\pi]$ | $z \neq 0$ |
| Polar / Trigonometric Form | $z = r(\cos\theta + i\sin\theta) = r\,\text{CiS }\theta$ | $r = \|z\| > 0$, $\theta = \arg(z)$ |
| Euler / Exponential Form | $z = r e^{i\theta}$, where $e^{i\theta} = \cos\theta + i\sin\theta$ | $r = \|z\| > 0$, $\theta$ in radians |
| Euler Trig Identities | $\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$, $\; \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$ | $\theta \in \mathbb{R}$ |
| Vector Sum / Difference Modulus | $\|z_1 \pm z_2\|^2 = \|z_1\|^2 + \|z_2\|^2 \pm 2\|z_1\|\|z_2\|\cos(\theta_1 - \theta_2)$ | $\theta_1 = \arg(z_1), \; \theta_2 = \arg(z_2)$ |

---

## Common Mistakes and JEE Traps

1. **Blindly using $\tan^{-1}(b/a)$ for the argument:**
   - **Wrong:** For $z = -1 - i$, writing $\arg(z) = \tan^{-1}\left(\frac{-1}{-1}\right) = \tan^{-1}(1) = \frac{\pi}{4}$.
   - **Right:** $(-1, -1)$ is in Quadrant III ($a < 0, b < 0$), so $\text{Arg}(z) = -\left(\pi - \frac{\pi}{4}\right) = -\frac{3\pi}{4}$.

2. **Reading a negative coefficient as the modulus in polar form:**
   - **Wrong:** Saying $z = -2(\cos 30^\circ + i\sin 30^\circ)$ has modulus $-2$ and argument $30^\circ$.
   - **Right:** Modulus is always non-negative ($|z| = 2$). Absorbing $-1 = e^{i\pi}$ gives $z = 2e^{-i5\pi/6}$, so $|z| = 2$ and $\text{Arg}(z) = -\frac{5\pi}{6}$.

3. **Treating $r(\cos\theta - i\sin\theta)$ as polar form with argument $\theta$:**
   - **Wrong:** Reading the argument of $2(\cos 40^\circ - i\sin 40^\circ)$ as $40^\circ$.
   - **Right:** Polar form requires a $+$ sign: $2(\cos(-40^\circ) + i\sin(-40^\circ))$, so the argument is $-40^\circ$ ($-\frac{2\pi}{9}$).

4. **Using degrees instead of radians in $e^{i\theta}$:**
   - **Wrong:** Writing $e^{i30^\circ}$ in formulas or series expansions.
   - **Right:** Always convert angles to radians ($\theta = \frac{\pi}{6}$) when using $e^{i\theta}$.

---

## Quick Check (Try It Yourself)

1. Find the modulus and principal argument of $z = -1 - i\sqrt{3}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = -1 < 0$ and $b = -\sqrt{3} < 0$, so $z$ lies in the **third quadrant**.

$$|z| = \sqrt{(-1)^2 + (-\sqrt{3})^2} = \sqrt{1 + 3} = 2$$

$$\text{Arg}(z) = -\left(\pi - \tan^{-1}\left|\frac{-\sqrt{3}}{-1}\right|\right) = -\left(\pi - \frac{\pi}{3}\right) = -\frac{2\pi}{3}$$

</details>

2. Write $z = \frac{1 - i}{1 + i}$ in Euler (exponential) form $r e^{i\theta}$ with $\theta \in (-\pi, \pi]$.

<details>
<summary>Show Answer & Explanation</summary>

Multiply numerator and denominator by the conjugate $1 - i$:

$$z = \frac{(1 - i)^2}{(1 + i)(1 - i)} = \frac{1 - 2i + i^2}{1 - i^2} = \frac{-2i}{2} = -i$$

On the Argand plane, $-i$ lies on the negative imaginary axis, so $|z| = 1$ and $\text{Arg}(z) = -\frac{\pi}{2}$. Thus:

$$z = e^{-i\pi/2}$$

</details>

3. If $|z_1| = 3$, $|z_2| = 4$, and $|z_1 + z_2| = 5$, find $|z_1 - z_2|$.

<details>
<summary>Show Answer & Explanation</summary>

By the parallelogram law identity:

$$|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$$

Substitute $|z_1| = 3$, $|z_2| = 4$, and $|z_1 + z_2| = 5$:

$$5^2 + |z_1 - z_2|^2 = 2(3^2 + 4^2) = 2(9 + 16) = 50$$

$$|z_1 - z_2|^2 = 50 - 25 = 25 \implies |z_1 - z_2| = 5$$

</details>

