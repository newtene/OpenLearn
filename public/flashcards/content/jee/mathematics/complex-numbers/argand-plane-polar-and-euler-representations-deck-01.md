---
deckId: "jee-mathematics-complex-numbers-argand-plane-polar-and-euler-representations-deck-01"
lessonId: "jee-mathematics-complex-numbers-argand-plane-polar-and-euler-representations"
title: "Argand Plane, Polar, and Euler Representations - Deck 1"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Master Cartesian Argand diagrams, modulus and conjugate properties, quadrant-wise principal arguments, polar trigonometric forms, Euler exponential expansions, and vector representations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [argand-plane, cartesian-form, fundamentals]
- **Source:** lesson-intro

**Front:**
How is a complex number $z = x + iy$ (where $x, y \in \mathbb{R}$) geometrically represented on the complex plane?

**Hint:**
Think of how 2D coordinates $(x, y)$ map to a point on a plane relative to horizontal and vertical axes.

**Solution:**
**Answer:**
1. Every complex number $z = x + iy$ corresponds uniquely to an ordered pair $(x, y)$ on the Cartesian plane, known as the Argand diagram or complex plane.
2. The horizontal axis is the real axis ($\text{Re}$) measuring $x$, and the vertical axis is the imaginary axis ($\text{Im}$) measuring $y$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [modulus, distance, argand-plane]
- **Source:** cartesian-form-modulus

**Front:**
What geometric quantity does the modulus $|z|$ represent on the Argand plane for a complex number $z = x + iy$?

**Hint:**
Consider the distance formula from the origin $O(0, 0)$ to the point $P(x, y)$.

**Solution:**
**Answer:**
1. The modulus $|z|$ represents the straight-line distance $OP$ from the origin $(0, 0)$ to the point $P(x, y)$.
2. Formula: $|z| = \sqrt{x^2 + y^2}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [argument, amplitude, principal-value]
- **Source:** cartesian-form-argument

**Front:**
What is the principal value of the argument of a non-zero complex number $z$, denoted as $\text{Arg}(z)$, and what interval does it occupy?

**Hint:**
It is the angle measured from the positive real axis satisfying a half-open interval constraint of length $2\pi$.

**Solution:**
**Answer:**
1. The principal argument $\text{Arg}(z)$ is the unique angle $\theta$ that the position vector ray makes with the positive real axis.
2. Interval: $-\pi < \theta \le \pi$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [conjugate, reflection, argand-plane]
- **Source:** cartesian-form-conjugate

**Front:**
If $z = x + iy$, what is its complex conjugate $\bar{z}$ and how is it positioned relative to $z$ on the Argand plane?

**Hint:**
Replace $i$ with $-i$ and consider the symmetry across the coordinate axes.

**Solution:**
**Answer:**
1. Formula: $\bar{z} = x - iy$.
2. On the Argand plane, $\bar{z}$ is the mirror image of $z$ reflected across the real axis.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [argument, quadrant-formulas, second-quadrant]
- **Source:** quadrant-wise-argument-table

**Front:**
What is the formula for the principal argument $\text{Arg}(z)$ when a non-zero complex number $z = a + ib$ lies in the **second quadrant** ($a < 0, b > 0$)?

**Hint:**
Use the acute reference angle $\alpha = \tan^{-1}|b/a|$ and adjust it relative to $\pi$.

**Solution:**
**Answer:**
1. Reference angle: $\alpha = \tan^{-1}\left|\frac{b}{a}\right|$.
2. Principal argument: $\text{Arg}(z) = \pi - \alpha = \pi - \tan^{-1}\left|\frac{b}{a}\right|$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [polar-form, trigonometric-form]
- **Source:** polar-form-definition

**Front:**
State the polar (or trigonometric) form of a complex number $z$ in terms of its modulus $r = |z|$ and argument $\theta = \arg(z)$.

**Hint:**
Express the Cartesian coordinates $x$ and $y$ as $r\cos\theta$ and $r\sin\theta$.

**Solution:**
**Answer:**
1. Cartesian relations: $x = r\cos\theta$ and $y = r\sin\theta$.
2. Polar form: $z = r(\cos\theta + i\sin\theta) = r\,\text{CiS }\theta$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [euler-form, exponential-form]
- **Source:** eulers-form-definition

**Front:**
State Euler's (exponential) representation of a complex number $z$ with modulus $r$ and argument $\theta$.

**Hint:**
Substitute Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ into the polar form.

**Solution:**
**Answer:**
1. Euler's formula: $e^{i\theta} = \cos\theta + i\sin\theta$.
2. Exponential form: $z = r e^{i\theta}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-identities, euler-form]
- **Source:** eulers-form-identities

**Front:**
Express $\cos\theta$ and $\sin\theta$ in terms of exponential functions $e^{i\theta}$ and $e^{-i\theta}$.

**Hint:**
Consider adding and subtracting $e^{i\theta} = \cos\theta + i\sin\theta$ and $e^{-i\theta} = \cos\theta - i\sin\theta$.

**Solution:**
**Answer:**
1. Addition: $e^{i\theta} + e^{-i\theta} = 2\cos\theta \implies \cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}$.
2. Subtraction: $e^{i\theta} - e^{-i\theta} = 2i\sin\theta \implies \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, euler-formula, maclaurin-series]
- **Source:** eulers-formula-maclaurin-motivation

**Front:**
Outline how Maclaurin series expansions of exponential and trigonometric functions motivate Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$.

**Hint:**
Expand $e^x$ with $x = i\theta$, use powers of $i$ ($i^2 = -1, i^3 = -i$), and group real and imaginary terms.

**Solution:**
**Answer:**
1. Substitute $x = i\theta$ into $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots$
2. Use $i^2 = -1, i^3 = -i, i^4 = 1$ to separate real and imaginary parts: $\left(1 - \frac{\theta^2}{2!} + \dots\right) + i\left(\theta - \frac{\theta^3}{3!} + \dots\right)$.
3. Recognize the Taylor series for $\cos\theta$ and $\sin\theta$, yielding $\cos\theta + i\sin\theta$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, parallelogram-law, modulus]
- **Source:** vectorial-representation-parallelogram

**Front:**
Derive the squared modulus formula for the sum of two complex numbers, $\|z_1 + z_2\|^2 = \|z_1\|^2 + \|z_2\|^2 + 2\|z_1\|\|z_2\|\cos(\theta_1 - \theta_2)$, using polar forms.

**Hint:**
Write $z_1 = r_1 e^{i\theta_1}$ and $z_2 = r_2 e^{i\theta_2}$, then evaluate $(z_1 + z_2)(\bar{z}_1 + \bar{z}_2)$.

**Solution:**
**Answer:**
1. Let $z_1 = r_1 e^{i\theta_1}, z_2 = r_2 e^{i\theta_2}$. Then $\|z_1 + z_2\|^2 = (z_1 + z_2)(\bar{z}_1 + \bar{z}_2)$.
2. Expand: $z_1\bar{z}_1 + z_2\bar{z}_2 + z_1\bar{z}_2 + \bar{z}_1 z_2 = r_1^2 + r_2^2 + r_1 r_2(e^{i(\theta_1 - \theta_2)} + e^{-i(\theta_1 - \theta_2)})$.
3. Using Euler identities, the exponential sum becomes $2\cos(\theta_1 - \theta_2)$, yielding $r_1^2 + r_2^2 + 2r_1 r_2\cos(\theta_1 - \theta_2)$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [cartesian-form, rationalization, example]
- **Source:** example-cartesian-rationalization

**Front:**
Evaluate $\frac{1 + 7i}{(2 - i)^2}$ into standard Cartesian form $x + iy$.

**Hint:**
Expand the denominator first, then multiply numerator and denominator by the complex conjugate of the denominator.

**Solution:**
**Answer:**
1. Expand denominator: $(2-i)^2 = 3 - 4i$.
2. Multiply by conjugate $3 + 4i$: $\frac{(1+7i)(3+4i)}{(3-4i)(3+4i)} = \frac{3 + 25i - 28}{9 + 16}$.
3. Simplify: $\frac{-25 + 25i}{25} = -1 + i$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [modulus, principal-argument, second-quadrant]
- **Source:** example-modulus-arg-q2

**Front:**
Find the modulus $|z|$ and principal argument $\text{Arg}(z)$ of $z = -1 + \sqrt{2}\,i$.

**Hint:**
Compute $\sqrt{a^2 + b^2}$ and check that $a < 0, b > 0$ places $z$ in quadrant II.

**Solution:**
**Answer:**
1. Modulus: $|z| = \sqrt{(-1)^2 + (\sqrt{2})^2} = \sqrt{1 + 2} = \sqrt{3}$.
2. Since $a = -1 < 0$ and $b = \sqrt{2} > 0$ (Quadrant II), $\text{Arg}(z) = \pi - \tan^{-1}\left|\frac{\sqrt{2}}{-1}\right| = \pi - \tan^{-1}(\sqrt{2})$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [polar-form, principal-argument, negative-coefficient]
- **Source:** example-scaled-polar-form

**Front:**
Find the modulus and principal argument of $z = -2\left(\cos 30^\circ + i\sin 30^\circ\right)$.

**Hint:**
Absorb the negative sign by writing $-1 = e^{i\pi}$ and combine angles into $(-\pi, \pi]$.

**Solution:**
**Answer:**
1. Rewrite $-2$ as $2e^{i\pi}$ and $30^\circ$ as $\frac{\pi}{6}$ radians: $z = 2e^{i\pi}e^{i\pi/6} = 2e^{i 7\pi/6}$.
2. Adjust angle into $(-\pi, \pi]$ by subtracting $2\pi$: $\frac{7\pi}{6} - 2\pi = -\frac{5\pi}{6}$.
3. Modulus is $2$, principal argument is $-\frac{5\pi}{6}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [euler-form, product-equation, jee-level]
- **Source:** example-product-euler-equation

**Front:**
If $(\cos\theta + i\sin\theta)(\cos 2\theta + i\sin 2\theta)\cdots(\cos n\theta + i\sin n\theta) = 1$, find $\theta$ for $m \in \mathbb{Z}$.

**Hint:**
Convert each factor to exponential form $e^{ik\theta}$ and sum the arithmetic progression in the exponent.

**Solution:**
**Answer:**
1. Rewrite LHS in exponential form: $e^{i\theta}e^{i2\theta}\cdots e^{in\theta} = e^{i\theta(1 + 2 + \dots + n)} = e^{i \frac{n(n+1)}{2}\theta} = 1$.
2. Set the total angle equal to $2m\pi$: $\frac{n(n+1)}{2}\theta = 2m\pi$.
3. Solve for $\theta$: $\theta = \frac{4m\pi}{n(n+1)}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [argument, principal-value, least-positive-argument]
- **Source:** comparison-arguments

**Front:**
Compare the **principal argument** $\text{Arg}(z)$ and the **least positive argument** of a complex number $z$ in terms of their allowed intervals.

**Hint:**
One spans a symmetric interval around zero, while the other spans a full positive rotation starting from zero.

**Solution:**
**Answer:**
1. Principal argument $\text{Arg}(z)$ lies in the half-open interval $(-\pi, \pi]$.
2. Least positive argument lies in the interval $(0, 2\pi]$ measured counterclockwise from the positive real axis.

---

## Card 16
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [cartesian-form, polar-form, comparison]
- **Source:** comparison-cartesian-polar

**Front:**
What is the primary computational advantage of **polar/Euler form** over **Cartesian form** when performing multiplication, division, and integer powers of complex numbers?

**Hint:**
Think of how exponent rules ($a^m \cdot a^n = a^{m+n}$) simplify operations.

**Solution:**
**Answer:**
1. Cartesian form makes addition and subtraction straightforward ($x_1+x_2 + i(y_1+y_2)$).
2. Polar and Euler forms convert multiplication, division, and powers into simple addition, subtraction, and multiplication of moduli and arguments ($r_1 r_2 e^{i(\theta_1+\theta_2)}$), avoiding tedious binomial expansions.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, argument, quadrant-error]
- **Source:** trap-blind-tan-inverse

**Front:**
Why is evaluating $\arg(-1 - i)$ directly as $\tan^{-1}\left(\frac{-1}{-1}\right) = \tan^{-1}(1) = \frac{\pi}{4}$ incorrect?

**Hint:**
Check the Cartesian coordinates $(-1, -1)$ to determine which quadrant the point actually occupies.

**Solution:**
**Answer:**
1. $\tan^{-1}(y/x)$ only outputs angles in $(-\pi/2, \pi/2)$ (Quadrants I and IV).
2. Since both real and imaginary parts are negative ($a = -1, b = -1$), the point lies in Quadrant III.
3. Correct principal argument: $-\left(\pi - \frac{\pi}{4}\right) = -\frac{3\pi}{4}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, polar-form, modulus-sign]
- **Source:** trap-negative-modulus

**Front:**
What is the error in stating that the complex number $z = -3(\cos 40^\circ + i\sin 40^\circ)$ has modulus $-3$ and argument $40^\circ$?

**Hint:**
Recall the strict definition of modulus $r = |z|$ and whether a distance or radius can be negative.

**Solution:**
**Answer:**
1. Modulus $r = |z|$ represents a physical distance from the origin and must always be positive ($r > 0$).
2. The negative sign must be absorbed into the trigonometric part by using $-1 = e^{i\pi}$, changing the argument to $40^\circ + 180^\circ = 220^\circ$ (or adjusted to principal interval).

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram, eulers-formula, unit-circle]
- **Source:** eulers-formula-diagram
- **Asset:** assets/eulers-formula.webp

**Front:**
What geometric interpretation does Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ represent on the unit circle in the complex plane?

**Hint:**
Consider a point moving along a circle of radius 1 centered at the origin.

**Solution:**
**Answer:**
1. As angle $\theta$ varies, the point $e^{i\theta}$ traces out the unit circle ($|z| = 1$) in the complex plane.
2. Its real coordinate is $\cos\theta$ and its imaginary coordinate is $\sin\theta$, representing rotation by angle $\theta$ from the positive real axis.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, exponential-form]
- **Source:** quiz-ref-ape-3

**Front:**
Convert the complex quotient $z = \frac{1 + i}{1 - i}$ into exponential (Euler) form $r e^{i\theta}$.

**Hint:**
Rationalize the denominator by multiplying numerator and denominator by $1 + i$.

**Solution:**
**Answer:**
1. Rationalize: $z = \frac{(1+i)^2}{(1-i)(1+i)} = \frac{1 + 2i - 1}{2} = i$.
2. For $z = i$, modulus is $1$ and principal argument is $\frac{\pi}{2}$.
3. Exponential form: $e^{i\pi/2}$.
