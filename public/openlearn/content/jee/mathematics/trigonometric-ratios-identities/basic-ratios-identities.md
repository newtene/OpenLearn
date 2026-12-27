# Trigonometric Ratios, Basic Identities, and Circular Functions

## Introduction

The word **trigonometry** comes from the Greek words *trigon* (triangle) and *metron* (measure), literally meaning "measuring the sides of a triangle." Originally developed to solve geometric problems involving triangles and used by sea captains for navigation, surveyors for mapping new lands, and engineers trigonometry today powers fields as diverse as seismology, electric circuit design, atomic physics, ocean tide prediction, and musical tone analysis.

At its core, any triangle has six parameters: **three sides** and **three angles**. Trigonometry gives us a precise algebraic language to connect angles with side ratios. In this lesson, we start from the familiar right-angled triangle, build the fundamental identities that let us transform expressions effortlessly, generalize the definitions to *any* angle on a circle (circular functions), and master how signs behave across all four quadrants.

**Prerequisites:** Basic algebra (factoring $a^2 - b^2 = (a-b)(a+b)$), the Pythagorean theorem ($p^2 + b^2 = h^2$), and familiarity with the Cartesian coordinate plane $(x, y)$.

---

## Right-Angled Triangle Definitions (T-Ratios)

Consider a right-angled triangle with an acute angle $\theta$. Relative to $\theta$:

![Right-angled triangle showing hypotenuse, opposite side, and adjacent side relative to an acute angle](content/jee/physics/mathematics-in-physics/assets/right-triangle-t-ratios.webp)
*Figure: A right-angled triangle illustrating the hypotenuse, opposite (perpendicular), and adjacent (base) sides used to define the six trigonometric ratios.*

- $p$ is the **perpendicular** (the side opposite to $\theta$),
- $b$ is the **base** (the side adjacent to $\theta$),
- $h$ is the **hypotenuse** (the longest side, opposite the $90^\circ$ angle).

Because all right-angled triangles with the same acute angle $\theta$ are similar, the ratios of their sides depend *only* on $\theta$, not on the size of the triangle. This gives us the six **trigonometric ratios (T-ratios)**:

$$
\sin\theta = \frac{p}{h}, \qquad \cos\theta = \frac{b}{h}, \qquad \tan\theta = \frac{p}{b}
$$

$$
\operatorname{cosec}\theta = \frac{h}{p}, \qquad \sec\theta = \frac{h}{b}, \qquad \cot\theta = \frac{b}{p}
$$

Notice that $\operatorname{cosec}\theta$, $\sec\theta$, and $\cot\theta$ are simply the reciprocals of $\sin\theta$, $\cos\theta$, and $\tan\theta$, respectively. Also, since $h > p > 0$ and $h > b > 0$ in a non-degenerate right triangle, we immediately see that $0 < \sin\theta < 1$ and $0 < \cos\theta < 1$ for any acute angle $\theta$.

### Example 1: Finding All Six T-Ratios from a Right Triangle

In a right-angled triangle, if $\sin\theta = \frac{5}{13}$ for an acute angle $\theta$, find the remaining five trigonometric ratios.

**Idea / Strategy:** Use $\sin\theta = \frac{p}{h}$ to assign $p = 5k$ and $h = 13k$ (with $k > 0$), find the base $b$ using the Pythagorean theorem, and then write all remaining ratios.

**Solution:**

Since $\sin\theta = \frac{p}{h} = \frac{5}{13}$, let $p = 5k$ and $h = 13k$ where $k > 0$. By the Pythagorean theorem:

$$
b = \sqrt{h^2 - p^2} = \sqrt{(13k)^2 - (5k)^2} = \sqrt{169k^2 - 25k^2} = \sqrt{144k^2} = 12k
$$

Now we compute the remaining five T-ratios (the factor $k$ cancels in every ratio):

$$
\cos\theta = \frac{b}{h} = \frac{12}{13}, \qquad \tan\theta = \frac{p}{b} = \frac{5}{12}
$$

$$
\operatorname{cosec}\theta = \frac{h}{p} = \frac{13}{5}, \qquad \sec\theta = \frac{h}{b} = \frac{13}{12}, \qquad \cot\theta = \frac{b}{p} = \frac{12}{5}
$$

**Domain check:** Since $\theta$ is acute, $p, b, h > 0$, so all denominators are non-zero and all six ratios are positive.

---

## Basic Trigonometric Identities

An **identity** is an equation that holds true for *all* permissible values of $\theta$ (where both sides are defined). Every basic trigonometric identity falls into one of four families, all rooted in the right-triangle definitions and the Pythagorean theorem.

### 1. Reciprocal and Quotient Relations

From $\sin\theta = \frac{p}{h}$, $\cos\theta = \frac{b}{h}$, and $\tan\theta = \frac{p}{b}$:

$$
\sin\theta \operatorname{cosec}\theta = 1 \quad (\sin\theta \neq 0)
$$

$$
\cos\theta \sec\theta = 1 \quad (\cos\theta \neq 0)
$$

$$
\tan\theta \cot\theta = 1 \quad (\sin\theta \neq 0, \cos\theta \neq 0)
$$

Dividing $\sin\theta$ by $\cos\theta$ gives the quotient relations:

$$
\tan\theta = \frac{\sin\theta}{\cos\theta} \quad (\cos\theta \neq 0), \qquad \cot\theta = \frac{\cos\theta}{\sin\theta} \quad (\sin\theta \neq 0)
$$

### 2. Pythagorean Identities

By the Pythagorean theorem in a right-angled triangle, $p^2 + b^2 = h^2$.

1. **Divide by $h^2$:**

$$
\left(\frac{p}{h}\right)^2 + \left(\frac{b}{h}\right)^2 = 1 \implies \sin^2\theta + \cos^2\theta = 1
$$

Rearranging gives $\sin^2\theta = 1 - \cos^2\theta$ and $\cos^2\theta = 1 - \sin^2\theta$.

2. **Divide by $b^2$** (assuming $b \neq 0$, i.e., $\cos\theta \neq 0$):

$$
\left(\frac{p}{b}\right)^2 + 1 = \left(\frac{h}{b}\right)^2 \implies \sec^2\theta - \tan^2\theta = 1
$$

Rearranging gives $\sec^2\theta = 1 + \tan^2\theta$ and $\tan^2\theta = \sec^2\theta - 1$.

3. **Divide by $p^2$** (assuming $p \neq 0$, i.e., $\sin\theta \neq 0$):

$$
1 + \left(\frac{b}{p}\right)^2 = \left(\frac{h}{p}\right)^2 \implies \operatorname{cosec}^2\theta - \cot^2\theta = 1
$$

Rearranging gives $\operatorname{cosec}^2\theta = 1 + \cot^2\theta$ and $\cot^2\theta = \operatorname{cosec}^2\theta - 1$.

### 3. Conjugate Forms (JEE Favorite!)

Factoring $\sec^2\theta - \tan^2\theta = 1$ using $a^2 - b^2 = (a - b)(a + b)$ gives:

$$
(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1 \implies \sec\theta + \tan\theta = \frac{1}{\sec\theta - \tan\theta}
$$

Similarly, factoring $\operatorname{cosec}^2\theta - \cot^2\theta = 1$ gives:

$$
(\operatorname{cosec}\theta + \cot\theta)(\operatorname{cosec}\theta - \cot\theta) = 1 \implies \operatorname{cosec}\theta + \cot\theta = \frac{1}{\operatorname{cosec}\theta - \cot\theta}
$$

Whenever a JEE problem gives you $\sec\theta + \tan\theta = k$, you immediately know $\sec\theta - \tan\theta = \frac{1}{k}$!

### Example 2: Rationalizing with a Pythagorean Identity

Prove that $\sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}} = \operatorname{cosec}\theta - \cot\theta$ for $0^\circ < \theta < 180^\circ$.

**Idea / Strategy:** Multiply the numerator and denominator inside the square root by $(1 - \cos\theta)$ so the denominator becomes $1 - \cos^2\theta = \sin^2\theta$, a perfect square.

**Solution:**

$$
\text{LHS} = \sqrt{\frac{1 - \cos\theta}{1 + \cos\theta}} = \sqrt{\frac{(1 - \cos\theta)(1 - \cos\theta)}{(1 + \cos\theta)(1 - \cos\theta)}} = \sqrt{\frac{(1 - \cos\theta)^2}{1 - \cos^2\theta}}
$$

Using $\sin^2\theta = 1 - \cos^2\theta$:

$$
\text{LHS} = \sqrt{\frac{(1 - \cos\theta)^2}{\sin^2\theta}}
$$

For $0^\circ < \theta < 180^\circ$, we have $\sin\theta > 0$ and $1 - \cos\theta > 0$, so taking the positive square root gives:

$$
\text{LHS} = \frac{1 - \cos\theta}{\sin\theta} = \frac{1}{\sin\theta} - \frac{\cos\theta}{\sin\theta} = \operatorname{cosec}\theta - \cot\theta = \text{RHS}
$$

**Domain check:** $\theta \neq n\pi$ (otherwise $1 + \cos\theta = 0$ or $\sin\theta = 0$). Notice that if $\sin\theta < 0$, $\sqrt{\sin^2\theta} = |\sin\theta| = -\sin\theta$, which flips the sign.

### Example 3: Two Ways to Simplify $\sqrt{\sec^2 A + \operatorname{cosec}^2 A}$

Prove that $\sqrt{\sec^2 A + \operatorname{cosec}^2 A} = \tan A + \cot A$, when $0^\circ < A < 90^\circ$.

**Idea / Strategy:** Either convert everything to $\sin A$ and $\cos A$ and replace $1$ with $\sin^2 A + \cos^2 A$, or rewrite $\sec^2 A$ and $\operatorname{cosec}^2 A$ in terms of $\tan^2 A$ and $\cot^2 A$ to form a perfect square.

**Solution (Method 1: Convert to $\sin A$ and $\cos A$):**

$$
\text{LHS} = \sqrt{\sec^2 A + \operatorname{cosec}^2 A} = \sqrt{\frac{1}{\cos^2 A} + \frac{1}{\sin^2 A}} = \sqrt{\frac{\sin^2 A + \cos^2 A}{\sin^2 A \cos^2 A}}
$$

Since $\sin^2 A + \cos^2 A = 1$, and both $\sin A > 0$ and $\cos A > 0$ for $0^\circ < A < 90^\circ$:

$$
\text{LHS} = \frac{1}{\sin A \cos A} = \frac{\sin^2 A + \cos^2 A}{\sin A \cos A} = \frac{\sin A}{\cos A} + \frac{\cos A}{\sin A} = \tan A + \cot A = \text{RHS}
$$

**Solution (Method 2: Complete the Square Directly):**

Using $\sec^2 A = 1 + \tan^2 A$, $\operatorname{cosec}^2 A = 1 + \cot^2 A$, and $\tan A \cot A = 1$:

$$
\text{LHS} = \sqrt{(1 + \tan^2 A) + (1 + \cot^2 A)} = \sqrt{\tan^2 A + \cot^2 A + 2(\tan A \cot A)} = \sqrt{(\tan A + \cot A)^2}
$$

Since $0^\circ < A < 90^\circ$, $\tan A + \cot A > 0$, so $\text{LHS} = \tan A + \cot A = \text{RHS}$.

### Example 4: Simplifying a Rational Expression Using $\sec^2\theta - \tan^2\theta = 1$ (JEE Level)

Simplify $\frac{\tan\theta + \sec\theta - 1}{\tan\theta - \sec\theta + 1}$ into one of the following:
(A) $\frac{1 - \sin\theta}{\cos\theta}$
(B) $\frac{1 - \cos\theta}{\sin\theta}$
(C) $\frac{1 + \sin\theta}{\cos\theta}$
(D) $\frac{1 + \cos\theta}{\sin\theta}$

**Idea / Strategy:** Do not rush to convert to $\sin\theta$ and $\cos\theta$ right away. Instead, replace the $1$ in the numerator with $\sec^2\theta - \tan^2\theta$ so we can factor out $(\sec\theta + \tan\theta)$ and cancel the denominator!

**Solution:**

Using $\sec^2\theta - \tan^2\theta = 1$ in the numerator:

$$
\frac{\tan\theta + \sec\theta - 1}{\tan\theta - \sec\theta + 1} = \frac{(\tan\theta + \sec\theta) - (\sec^2\theta - \tan^2\theta)}{\tan\theta - \sec\theta + 1}
$$

Factor $\sec^2\theta - \tan^2\theta = (\sec\theta + \tan\theta)(\sec\theta - \tan\theta)$:

$$
= \frac{(\sec\theta + \tan\theta)\{1 - (\sec\theta - \tan\theta)\}}{\tan\theta - \sec\theta + 1} = \frac{(\sec\theta + \tan\theta)(\tan\theta - \sec\theta + 1)}{\tan\theta - \sec\theta + 1}
$$

Assuming $\tan\theta - \sec\theta + 1 \neq 0$ and $\cos\theta \neq 0$, cancel the common factor $(\tan\theta - \sec\theta + 1)$:

$$
= \sec\theta + \tan\theta = \frac{1}{\cos\theta} + \frac{\sin\theta}{\cos\theta} = \frac{1 + \sin\theta}{\cos\theta}
$$

Thus, the correct option is **(C)**.

---

## Expressing Any Trigonometric Ratio in Terms of Each of the Other Five

Because all six T-ratios are linked by the reciprocal, quotient, and Pythagorean identities, knowing *any one* ratio for an acute angle $\theta \in (0^\circ, 90^\circ)$ determines all five others.

The table below gives the complete $6 \times 6$ conversion chart for $0^\circ < \theta < 90^\circ$ (read each row as "the row ratio expressed in terms of the column ratio"):

| Ratio | In terms of $\sin\theta$ | In terms of $\cos\theta$ | In terms of $\tan\theta$ | In terms of $\cot\theta$ | In terms of $\sec\theta$ | In terms of $\operatorname{cosec}\theta$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| $\sin\theta$ | $\sin\theta$ | $\sqrt{1 - \cos^2\theta}$ | $\dfrac{\tan\theta}{\sqrt{1 + \tan^2\theta}}$ | $\dfrac{1}{\sqrt{1 + \cot^2\theta}}$ | $\dfrac{\sqrt{\sec^2\theta - 1}}{\sec\theta}$ | $\dfrac{1}{\operatorname{cosec}\theta}$ |
| $\cos\theta$ | $\sqrt{1 - \sin^2\theta}$ | $\cos\theta$ | $\dfrac{1}{\sqrt{1 + \tan^2\theta}}$ | $\dfrac{\cot\theta}{\sqrt{1 + \cot^2\theta}}$ | $\dfrac{1}{\sec\theta}$ | $\dfrac{\sqrt{\operatorname{cosec}^2\theta - 1}}{\operatorname{cosec}\theta}$ |
| $\tan\theta$ | $\dfrac{\sin\theta}{\sqrt{1 - \sin^2\theta}}$ | $\dfrac{\sqrt{1 - \cos^2\theta}}{\cos\theta}$ | $\tan\theta$ | $\dfrac{1}{\cot\theta}$ | $\sqrt{\sec^2\theta - 1}$ | $\dfrac{1}{\sqrt{\operatorname{cosec}^2\theta - 1}}$ |
| $\cot\theta$ | $\dfrac{\sqrt{1 - \sin^2\theta}}{\sin\theta}$ | $\dfrac{\cos\theta}{\sqrt{1 - \cos^2\theta}}$ | $\dfrac{1}{\tan\theta}$ | $\cot\theta$ | $\dfrac{1}{\sqrt{\sec^2\theta - 1}}$ | $\sqrt{\operatorname{cosec}^2\theta - 1}$ |
| $\sec\theta$ | $\dfrac{1}{\sqrt{1 - \sin^2\theta}}$ | $\dfrac{1}{\cos\theta}$ | $\sqrt{1 + \tan^2\theta}$ | $\dfrac{\sqrt{1 + \cot^2\theta}}{\cot\theta}$ | $\sec\theta$ | $\dfrac{\operatorname{cosec}\theta}{\sqrt{\operatorname{cosec}^2\theta - 1}}$ |
| $\operatorname{cosec}\theta$ | $\dfrac{1}{\sin\theta}$ | $\dfrac{1}{\sqrt{1 - \cos^2\theta}}$ | $\dfrac{\sqrt{1 + \tan^2\theta}}{\tan\theta}$ | $\sqrt{1 + \cot^2\theta}$ | $\dfrac{\sec\theta}{\sqrt{\sec^2\theta - 1}}$ | $\operatorname{cosec}\theta$ |

**Quick Triangle Trick (Do Not Memorize the Whole Table!):** To express any ratio in terms of a given ratio say, $\tan\theta$ just draw a right triangle with $p = \tan\theta$ and $b = 1$, so $h = \sqrt{1 + \tan^2\theta}$. Every entry in the $\tan\theta$ column follows in two seconds!

### Example 5: Deriving and Using Conversions in Terms of $\sin\theta$

For $0^\circ < \theta < 90^\circ$, express $\sec\theta + \tan\theta$ solely in terms of $\sin\theta$, and verify the result for $\theta = 30^\circ$.

**Idea / Strategy:** Use the right-triangle trick with $p = \sin\theta$ and $h = 1$ (so $b = \sqrt{1 - \sin^2\theta}$), or apply $\cos\theta = \sqrt{1 - \sin^2\theta}$ directly.

**Solution:**

Since $0^\circ < \theta < 90^\circ$, $\cos\theta = \sqrt{1 - \sin^2\theta} > 0$. Therefore:

$$
\sec\theta + \tan\theta = \frac{1}{\cos\theta} + \frac{\sin\theta}{\cos\theta} = \frac{1 + \sin\theta}{\sqrt{1 - \sin^2\theta}}
$$

Factoring $1 - \sin^2\theta = (1 - \sin\theta)(1 + \sin\theta)$:

$$
\sec\theta + \tan\theta = \frac{1 + \sin\theta}{\sqrt{(1 - \sin\theta)(1 + \sin\theta)}} = \sqrt{\frac{1 + \sin\theta}{1 - \sin\theta}}
$$

**Verification at $\theta = 30^\circ$:** We have $\sin 30^\circ = \frac{1}{2}$, $\sec 30^\circ = \frac{2}{\sqrt{3}}$, and $\tan 30^\circ = \frac{1}{\sqrt{3}}$.
- LHS: $\sec 30^\circ + \tan 30^\circ = \frac{3}{\sqrt{3}} = \sqrt{3}$.
- RHS: $\sqrt{\frac{1 + 1/2}{1 - 1/2}} = \sqrt{\frac{3/2}{1/2}} = \sqrt{3}$. Both sides match.

---

## Circular Function Definitions

Right-angled triangles only work for acute angles ($0^\circ < \theta < 90^\circ$). To define trigonometric functions for *any* real angle $\theta$ including $0^\circ$, $90^\circ$, obtuse angles, and negative angles we place $\theta$ in standard position on a circle of radius $r > 0$ centered at the origin $O(0, 0)$.

![Circle diagram showing angle and vertical and horizontal projections for sine and cosine](assets/unit-circle-sin-cos-svg.webp)
*Figure: Circular function definitions on a circle: sine corresponds to the vertical coordinate ratio and cosine to the horizontal coordinate ratio.*

Let $P(x, y)$ be the point on the circle where the terminal ray of angle $\theta$ intersects the circle. Here:
- $y$ is the signed vertical coordinate (distance of $P$ from the $x$-axis, with sign),
- $x$ is the signed horizontal coordinate (distance of $P$ from the $y$-axis, with sign),
- $r = \sqrt{x^2 + y^2} > 0$ is the radius of the circle.

We define the **circular functions** $\sin\theta$ and $\cos\theta$ as:

$$
\sin\theta = \frac{y}{r}, \qquad \cos\theta = \frac{x}{r}
$$

All other trigonometric ratios are derived directly from $\sin\theta$ and $\cos\theta$:

$$
\tan\theta = \frac{y}{x} \ (x \neq 0), \quad \cot\theta = \frac{x}{y} \ (y \neq 0), \quad \sec\theta = \frac{r}{x} \ (x \neq 0), \quad \operatorname{cosec}\theta = \frac{r}{y} \ (y \neq 0)
$$

### Limiting Values at $0^\circ$ and $90^\circ$

Using the circular definitions, we can watch what happens as $\theta$ approaches the axes:

1. **As $\theta \to 0^\circ$:** The point $P(x, y)$ moves toward $(r, 0)$. Here $y$ decreases toward $0$ and $x$ increases toward $r$:

$$
\sin 0^\circ = \frac{0}{r} = 0, \qquad \cos 0^\circ = \frac{r}{r} = 1
$$

2. **As $\theta \to 90^\circ$:** The point $P(x, y)$ moves toward $(0, r)$. Here $y$ increases toward $r$ and $x$ decreases toward $0$:

$$
\sin 90^\circ = \frac{r}{r} = 1, \qquad \cos 90^\circ = \frac{0}{r} = 0
$$

### Example 6: Evaluating Circular Functions from a Point on a Circle

The terminal ray of an angle $\theta$ in standard position passes through the point $P(-8, 15)$. Find $\sin\theta$, $\cos\theta$, and $\tan\theta$.

**Idea / Strategy:** Compute the radius $r = \sqrt{x^2 + y^2}$ first, then apply the circular definitions $\sin\theta = \frac{y}{r}$, $\cos\theta = \frac{x}{r}$, and $\tan\theta = \frac{y}{x}$.

**Solution:**

Here $x = -8$ and $y = 15$. The radius is:

$$
r = \sqrt{(-8)^2 + 15^2} = \sqrt{64 + 225} = \sqrt{289} = 17
$$

Applying the circular function definitions:

$$
\sin\theta = \frac{y}{r} = \frac{15}{17}, \qquad \cos\theta = \frac{x}{r} = -\frac{8}{17}, \qquad \tan\theta = \frac{y}{x} = -\frac{15}{8}
$$

**Domain check:** Both $r = 17 \neq 0$ and $x = -8 \neq 0$, so all three ratios are well-defined.

---

## Sign of T-Ratios Across Quadrants (All-Students-Take-Coffee Rule)

The coordinate axes divide the plane into four quadrants:
- **Ist Quadrant:** $0^\circ < \alpha < 90^\circ$ ($x > 0, y > 0$)
- **IInd Quadrant:** $90^\circ < \alpha < 180^\circ$ ($x < 0, y > 0$)
- **IIIrd Quadrant:** $180^\circ < \alpha < 270^\circ$ ($x < 0, y < 0$)
- **IVth Quadrant:** $270^\circ < \alpha < 360^\circ$ ($x > 0, y < 0$)

![Four quadrants of the Cartesian plane showing which trigonometric functions are positive in each quadrant](content/jee/physics/mathematics-in-physics/assets/astc-quadrant-signs.webp)
*Figure: Signs of trigonometric functions across the four quadrants, showing which functions are positive in Quadrants I, II, III, and IV.*

Since $r > 0$ is always positive, the sign of every T-ratio depends strictly on the signs of $x$ and $y$ in that quadrant. This gives the classic **All-Students-Take-Coffee (ASTC)** rule:

| Quadrant | Angle Range | Signs of $(x, y)$ | Positive T-Ratios | Negative T-Ratios | Memory Cue |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **I** | $0^\circ < \theta < 90^\circ$ | $(+, +)$ | **All** six ratios | None | **All** |
| **II** | $90^\circ < \theta < 180^\circ$ | $(-, +)$ | $\sin\theta, \operatorname{cosec}\theta$ | $\cos\theta, \sec\theta, \tan\theta, \cot\theta$ | **Students** ($\sin$ +ve) |
| **III** | $180^\circ < \theta < 270^\circ$ | $(-, -)$ | $\tan\theta, \cot\theta$ | $\sin\theta, \operatorname{cosec}\theta, \cos\theta, \sec\theta$ | **Take** ($\tan$ +ve) |
| **IV** | $270^\circ < \theta < 360^\circ$ | $(+, -)$ | $\cos\theta, \sec\theta$ | $\sin\theta, \operatorname{cosec}\theta, \tan\theta, \cot\theta$ | **Coffee** ($\cos$ +ve) |

### Example 7: Finding All Five Remaining Ratios in the IIIrd Quadrant

If $\cos x = -\frac{3}{5}$ and $x$ lies in the third quadrant, find the values of the other five trigonometric functions.

**Idea / Strategy:** First find $\sec x$ by taking the reciprocal. Next use $\sin^2 x + \cos^2 x = 1$ to find $|\sin x|$, and pick the negative sign because $x$ is in the third quadrant. Finally, compute $\operatorname{cosec} x$, $\tan x$, and $\cot x$.

**Solution:**

Since $\cos x = -\frac{3}{5}$, its reciprocal gives:

$$
\sec x = \frac{1}{\cos x} = -\frac{5}{3}
$$

Using the Pythagorean identity $\sin^2 x + \cos^2 x = 1$:

$$
\sin^2 x = 1 - \cos^2 x = 1 - \left(-\frac{3}{5}\right)^2 = 1 - \frac{9}{25} = \frac{16}{25}
$$

Taking square roots gives $\sin x = \pm \frac{4}{5}$. Since $x$ lies in the third quadrant, $\sin x$ is negative:

$$
\sin x = -\frac{4}{5} \implies \operatorname{cosec} x = \frac{1}{\sin x} = -\frac{5}{4}
$$

Finally, using the quotient relations (note that in the third quadrant, $\tan x$ and $\cot x$ are positive):

$$
\tan x = \frac{\sin x}{\cos x} = \frac{-4/5}{-3/5} = \frac{4}{3}, \qquad \cot x = \frac{\cos x}{\sin x} = \frac{3}{4}
$$

### Example 8: Finding All Five Remaining Ratios in the IInd Quadrant

If $\cot x = -\frac{5}{12}$ and $x$ lies in the second quadrant, find the values of the other five trigonometric functions.

**Idea / Strategy:** Find $\tan x$ as the reciprocal of $\cot x$, use $\sec^2 x = 1 + \tan^2 x$ to find $|\sec x|$, choose the negative sign in the second quadrant, and then obtain $\cos x$, $\sin x = \tan x \cos x$, and $\operatorname{cosec} x$.

**Solution:**

Since $\cot x = -\frac{5}{12}$, its reciprocal gives:

$$
\tan x = \frac{1}{\cot x} = -\frac{12}{5}
$$

Using the Pythagorean identity $\sec^2 x = 1 + \tan^2 x$:

$$
\sec^2 x = 1 + \left(-\frac{12}{5}\right)^2 = 1 + \frac{144}{25} = \frac{169}{25}
$$

Taking square roots gives $\sec x = \pm \frac{13}{5}$. Since $x$ lies in the second quadrant, $\sec x$ is negative:

$$
\sec x = -\frac{13}{5} \implies \cos x = \frac{1}{\sec x} = -\frac{5}{13}
$$

Now find $\sin x$ using $\sin x = \tan x \cos x$:

$$
\sin x = \left(-\frac{12}{5}\right) \times \left(-\frac{5}{13}\right) = \frac{12}{13}
$$

Taking the reciprocal gives:

$$
\operatorname{cosec} x = \frac{1}{\sin x} = \frac{13}{12}
$$

**Sign check:** In the second quadrant, $\sin x$ and $\operatorname{cosec} x$ are positive, while $\cos x, \sec x, \tan x, \cot x$ are negative matching all six values.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Right-Triangle Ratios** | $\sin\theta = \frac{p}{h}, \ \cos\theta = \frac{b}{h}, \ \tan\theta = \frac{p}{b}$ | $0^\circ < \theta < 90^\circ$ |
| **Reciprocal Identities** | $\sin\theta \operatorname{cosec}\theta = 1, \ \cos\theta \sec\theta = 1, \ \tan\theta \cot\theta = 1$ | Denominators $\neq 0$ |
| **Quotient Identities** | $\tan\theta = \frac{\sin\theta}{\cos\theta}, \ \cot\theta = \frac{\cos\theta}{\sin\theta}$ | $\cos\theta \neq 0$ for $\tan\theta$; $\sin\theta \neq 0$ for $\cot\theta$ |
| **Pythagorean Identity 1** | $\sin^2\theta + \cos^2\theta = 1$ | All real $\theta$ |
| **Pythagorean Identity 2** | $\sec^2\theta - \tan^2\theta = 1$ | $\theta \neq (2n+1)\frac{\pi}{2}, \ n \in \mathbb{Z}$ |
| **Pythagorean Identity 3** | $\operatorname{cosec}^2\theta - \cot^2\theta = 1$ | $\theta \neq n\pi, \ n \in \mathbb{Z}$ |
| **Conjugate Forms** | $\sec\theta + \tan\theta = \frac{1}{\sec\theta - \tan\theta}$, $\operatorname{cosec}\theta + \cot\theta = \frac{1}{\operatorname{cosec}\theta - \cot\theta}$ | Where defined and non-zero |
| **Circular Functions** | $\sin\theta = \frac{y}{r}, \ \cos\theta = \frac{x}{r}$ with $r = \sqrt{x^2 + y^2}$ | $r > 0$, all real $\theta$ |
| **Quadrant Signs (ASTC)** | I: All $+$ ; II: $\sin, \operatorname{cosec}$ $+$ ; III: $\tan, \cot$ $+$ ; IV: $\cos, \sec$ $+$ | Non-axis angles |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $\pm$ sign when taking square roots:**
   - **Wrong:** Given $\cos x = -\frac{3}{5}$ in Quadrant III, writing $\sin x = \sqrt{1 - \cos^2 x} = \frac{4}{5}$.
   - **Right:** $\sqrt{\sin^2 x} = |\sin x| = \frac{4}{5}$. Because $x$ is in Quadrant III, $\sin x < 0$, so $\sin x = -\frac{4}{5}$. Always check the quadrant before dropping the $\pm$.

2. **Assuming the $6 \times 6$ conversion table signs hold in every quadrant:**
   - **Wrong:** Writing $\cos\theta = \sqrt{1 - \sin^2\theta}$ for an obtuse angle $\theta \in (90^\circ, 180^\circ)$.
   - **Right:** The positive square-root formulas in the $6 \times 6$ table hold only for acute angles $0^\circ < \theta < 90^\circ$. In Quadrant II, $\cos\theta = -\sqrt{1 - \sin^2\theta}$.

3. **Cancelling a factor without checking if it can be zero:**
   - **Wrong:** Writing $\frac{\sec^2\theta - \tan^2\theta}{\sec\theta - \tan\theta} = \sec\theta + \tan\theta$ for *all* $\theta$.
   - **Right:** The identity holds only where $\cos\theta \neq 0$ (so $\sec\theta$ and $\tan\theta$ exist) and $\sec\theta - \tan\theta \neq 0$.

---

## Quick Check (Try It Yourself)

1. If $\sec\theta + \tan\theta = 3$ for an acute angle $\theta$, find the value of $\sec\theta - \tan\theta$ and $\sin\theta$.

<details>
<summary>Show Answer & Explanation</summary>

Using the conjugate identity $\sec\theta - \tan\theta = \frac{1}{\sec\theta + \tan\theta}$, we get:

$$
\sec\theta - \tan\theta = \frac{1}{3}
$$

Adding $\sec\theta + \tan\theta = 3$ and $\sec\theta - \tan\theta = \frac{1}{3}$ gives $2\sec\theta = \frac{10}{3}$, so $\sec\theta = \frac{5}{3}$ and $\cos\theta = \frac{3}{5}$. Subtracting gives $2\tan\theta = \frac{8}{3}$, so $\tan\theta = \frac{4}{3}$. Therefore:

$$
\sin\theta = \tan\theta \cos\theta = \frac{4}{3} \times \frac{3}{5} = \frac{4}{5}
$$

</details>

2. If $\sin x = \frac{5}{13}$ and $x$ lies in the second quadrant, find $\cos x$ and $\cot x$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\cos^2 x = 1 - \sin^2 x$:

$$
\cos^2 x = 1 - \left(\frac{5}{13}\right)^2 = 1 - \frac{25}{169} = \frac{144}{169} \implies \cos x = \pm \frac{12}{13}
$$

In the second quadrant, cosine is negative, so $\cos x = -\frac{12}{13}$. Then:

$$
\cot x = \frac{\cos x}{\sin x} = \frac{-12/13}{5/13} = -\frac{12}{5}
$$

</details>

3. Simplify $\sqrt{\frac{1 + \sin\theta}{1 - \sin\theta}}$ for $0^\circ < \theta < 90^\circ$.

<details>
<summary>Show Answer & Explanation</summary>

Multiply numerator and denominator inside the square root by $(1 + \sin\theta)$:

$$
\sqrt{\frac{(1 + \sin\theta)^2}{1 - \sin^2\theta}} = \sqrt{\frac{(1 + \sin\theta)^2}{\cos^2\theta}} = \frac{1 + \sin\theta}{\cos\theta} = \sec\theta + \tan\theta
$$

(Since $0^\circ < \theta < 90^\circ$, both $1 + \sin\theta > 0$ and $\cos\theta > 0$.)

</details>

