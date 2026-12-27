# Normals to a Hyperbola

## Introduction

A **normal** to a curve at a point $P$ is the straight line passing through $P$ that is perpendicular to the tangent at $P$. For a hyperbola, normals play a central role in JEE coordinate geometry they govern the **reflection property** of hyperbolic mirrors (where the normal bisects the angle between the focal radii), determine the locus of midpoints of normal chords, and connect cleanly with circles passing through the foci.

![Standard hyperbola showing foci F1 and F2, directrices D1 and D2, asymptotes, centre C, and a point P on the curve](assets/hyperbola-asymptotes.webp)
*Figure: Standard hyperbola with foci, directrices, asymptotes, centre, and a point P where tangents and normals are defined.*

Unlike an ellipse or parabola where a normal can have any real slope a hyperbola has **asymptotes** with slopes $\pm \frac{b}{a}$. Because the tangent to a hyperbola can never be shallower than the asymptotes (its slope satisfies $|m_T| > \frac{b}{a}$), the perpendicular normal can never be steeper than $\frac{a}{b}$. This single geometric constraint explains why the slope form of a normal to a hyperbola only exists on a bounded interval.

**Prerequisites:**
- Standard equation of a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with eccentricity $e = \sqrt{1 + \frac{b^2}{a^2}}$ (so $a^2 + b^2 = a^2 e^2$).
- Parametric coordinates of any point on the hyperbola: $P(a\sec\theta, b\tan\theta)$, where $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$.
- Point form of the tangent at $(x_1, y_1)$: $\frac{x x_1}{a^2} - \frac{y y_1}{b^2} = 1$.

---

## Point Form of the Normal

**Intuition:** At any point $P(x_1, y_1)$ on the hyperbola, we already know the equation of the tangent. Since the normal is perpendicular to the tangent at $P$, we simply take the negative reciprocal of the tangent's slope and pass the line through $(x_1, y_1)$.

For the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the equation of the normal at the point $P(x_1, y_1)$ on it is:

$$
\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2 = a^2 e^2
$$

### Step-by-Step Derivation

1. The tangent at $P(x_1, y_1)$ to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ is:

   

$$
\frac{x x_1}{a^2} - \frac{y y_1}{b^2} = 1
$$

2. Assuming $y_1 \neq 0$, the slope of the tangent is $m_T = \frac{b^2 x_1}{a^2 y_1}$.
3. Therefore, the slope of the normal at $P$ is $m_N = -\frac{1}{m_T} = -\frac{a^2 y_1}{b^2 x_1}$.
4. Using point-slope form through $(x_1, y_1)$:

   

$$
y - y_1 = -\frac{a^2 y_1}{b^2 x_1}(x - x_1)
$$

5. Divide both sides by $\frac{y_1}{b^2}$ (i.e., multiply by $\frac{b^2}{y_1}$):

   

$$
\frac{b^2 y}{y_1} - b^2 = -\frac{a^2 x}{x_1} + a^2
$$

6. Rearranging terms gives:

   

$$
\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2
$$

7. Since $b^2 = a^2(e^2 - 1)$, we have $a^2 + b^2 = a^2 e^2$, yielding:

   

$$
\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2 = a^2 e^2
$$

**Domain / Edge-Case Check:** When $y_1 = 0$ (at the vertices $(\pm a, 0)$), the tangent is vertical ($x = \pm a$), so the normal is the transverse axis $y = 0$.

### Example 1: Finding Tangent and Normal at a Given Point (Easy)

Find the equation of the tangent and normal to the hyperbola $16x^2 - 9y^2 = 144$ at the point $\left(5, \frac{16}{3}\right)$.

**Idea / Strategy:** First rewrite the hyperbola in standard form $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ to identify $a^2$ and $b^2$, verify the point lies on the curve, and then apply the point-form equations for both the tangent and the normal.

1. Divide $16x^2 - 9y^2 = 144$ by $144$:

   

$$
\frac{x^2}{9} - \frac{y^2}{16} = 1
$$

   Here $a^2 = 9$ and $b^2 = 16$, so $a^2 + b^2 = 9 + 16 = 25$.
2. Verify that $\left(5, \frac{16}{3}\right)$ lies on the hyperbola:

   

$$
\frac{5^2}{9} - \frac{(16/3)^2}{16} = \frac{25}{9} - \frac{16}{9} = \frac{9}{9} = 1
$$

3. **Tangent** using $\frac{x x_1}{a^2} - \frac{y y_1}{b^2} = 1$:

   

$$
\frac{x(5)}{9} - \frac{y\left(\frac{16}{3}\right)}{16} = 1 \implies \frac{5x}{9} - \frac{y}{3} = 1 \implies 5x - 3y = 9
$$

4. **Normal** using $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2$:

   

$$
\frac{9x}{5} + \frac{16y}{\frac{16}{3}} = 25 \implies \frac{9x}{5} + 3y = 25 \implies 9x + 15y = 125
$$

---

## Slope Form of the Normal

**Intuition:** Instead of specifying the point of contact, suppose we want a normal with a given slope $m$. Because the tangent at any point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ has slope magnitude greater than $\frac{b}{a}$, the normal's slope magnitude must be strictly less than $\frac{a}{b}$. Within this valid range, symmetry across the origin guarantees two parallel normals one on each branch.

The equation of the normal of slope $m$ to the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ is:

$$
y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}, \quad \text{where } m \in \left(-\frac{a}{b}, \frac{a}{b}\right)
$$

The **feet of the normals** (points of contact on the hyperbola) are:

$$
\left(\pm \frac{a^2}{\sqrt{a^2 - m^2 b^2}}, \mp \frac{m b^2}{\sqrt{a^2 - m^2 b^2}}\right)
$$

### Step-by-Step Derivation

1. Let the normal at $(x_1, y_1)$ have slope $m$. From the point form $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2$, rewrite as:

   

$$
y = -\frac{a^2 y_1}{b^2 x_1} x + \frac{y_1(a^2 + b^2)}{b^2}
$$

2. Equating the slope to $m$:

   

$$
m = -\frac{a^2 y_1}{b^2 x_1} \implies y_1 = -\frac{m b^2}{a^2} x_1
$$

3. Substitute $y_1$ into the hyperbola equation $\frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} = 1$:

   

$$
\frac{x_1^2}{a^2} - \frac{1}{b^2}\left(\frac{m^2 b^4}{a^4} x_1^2\right) = 1 \implies x_1^2 \left(\frac{a^2 - m^2 b^2}{a^4}\right) = 1
$$

4. For a real solution to exist, we must have $a^2 - m^2 b^2 > 0$, which gives $m^2 < \frac{a^2}{b^2}$, or $m \in \left(-\frac{a}{b}, \frac{a}{b}\right)$.
5. Solving for $x_1$ and $y_1$:

   

$$
x_1 = \pm \frac{a^2}{\sqrt{a^2 - m^2 b^2}}, \quad y_1 = -\frac{m b^2}{a^2} x_1 = \mp \frac{m b^2}{\sqrt{a^2 - m^2 b^2}}
$$

6. Substituting $y_1$ into the $y$-intercept $\frac{y_1(a^2 + b^2)}{b^2}$ gives $\mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$, which yields the slope form:

   

$$
y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}
$$

### Example 2: Finding Normals of a Given Slope (Medium)

Find the equation of the normal to the hyperbola $3x^2 - 4y^2 = 12$ having slope $1$.

**Idea / Strategy:** Convert the equation to standard form to extract $a^2$ and $b^2$, verify that the given slope $m = 1$ lies inside $\left(-\frac{a}{b}, \frac{a}{b}\right)$, and substitute into the slope form.

1. Divide $3x^2 - 4y^2 = 12$ by $12$:

   

$$
\frac{x^2}{4} - \frac{y^2}{3} = 1
$$

   Here $a^2 = 4$ ($a = 2$), $b^2 = 3$ ($b = \sqrt{3}$), and $m = 1$.
2. **Domain check:** The valid slope interval is $\left(-\frac{2}{\sqrt{3}}, \frac{2}{\sqrt{3}}\right)$. Since $\frac{2}{\sqrt{3}} \approx 1.155 > 1$, $m = 1$ is valid and produces two real normals.
3. Substitute into $y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$:

   

$$
y = (1)x \mp \frac{1(4 + 3)}{\sqrt{4 - 1^2(3)}} = x \mp \frac{7}{\sqrt{1}} = x \mp 7
$$

4. Hence, the equations of the normals are $y = x + 7$ and $y = x - 7$ (corresponding to feet of normals $\left(-4, 3\right)$ and $\left(4, -3\right)$).

---

## Parametric Form of the Normal

**Intuition:** Using the eccentric angle $\theta$, every point on the hyperbola is written as $P(a\sec\theta, b\tan\theta)$. Substituting this parameterization into the point form eliminates $x_1$ and $y_1$ and gives a single trigonometric linear equation in $x$ and $y$.

For the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the equation of the normal at $P(a\sec\theta, b\tan\theta)$ is:

$$
\frac{ax}{\sec\theta} + \frac{by}{\tan\theta} = a^2 + b^2 = a^2 e^2
$$

Equivalently, in terms of $\cos\theta$ and $\cot\theta$:

$$
ax\cos\theta + by\cot\theta = a^2 + b^2 = a^2 e^2
$$

### Step-by-Step Derivation

1. Start with the point form $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2$.
2. Substitute $x_1 = a\sec\theta$ and $y_1 = b\tan\theta$ (for $\tan\theta \neq 0$, i.e., $\theta \neq 0, \pi$):

   

$$
\frac{a^2 x}{a\sec\theta} + \frac{b^2 y}{b\tan\theta} = a^2 + b^2
$$

3. Cancel $a$ and $b$:

   

$$
\frac{ax}{\sec\theta} + \frac{by}{\tan\theta} = a^2 + b^2 = a^2 e^2
$$

4. Using $\frac{1}{\sec\theta} = \cos\theta$ and $\frac{1}{\tan\theta} = \cot\theta$:

   

$$
ax\cos\theta + by\cot\theta = a^2 + b^2 = a^2 e^2
$$

### Example 3: Normal Chord on a Rectangular Hyperbola (JEE Level)

If a chord joining the points $P(a\sec\theta, a\tan\theta)$ and $Q(a\sec\phi, a\tan\phi)$ on the hyperbola $x^2 - y^2 = a^2$ is a normal to it at $P$, show that $\tan\phi = \tan\theta(4\sec^2\theta - 1)$.

**Idea / Strategy:** Write the parametric normal at $P(\theta)$ for $x^2 - y^2 = a^2$, express $x$ in terms of $y$, and substitute into the hyperbola equation to obtain a quadratic in $y$. Since $y_P = a\tan\theta$ and $y_Q = a\tan\phi$ are its two roots, Vieta's product of roots immediately gives $\tan\phi$.

1. For $x^2 - y^2 = a^2$, we have $b = a$, so $a^2 + b^2 = 2a^2$. The normal at $P(a\sec\theta, a\tan\theta)$ is:

   

$$
\frac{ax}{\sec\theta} + \frac{ay}{\tan\theta} = 2a^2 \implies \frac{x}{\sec\theta} + \frac{y}{\tan\theta} = 2a
$$

2. Solve for $x$ in terms of $y$:

   

$$
\frac{x}{\sec\theta} = 2a - \frac{y}{\tan\theta} \implies x = \sec\theta\left(2a - y\cot\theta\right)
$$

3. Substitute $x$ into $x^2 - y^2 = a^2$:

   

$$
\sec^2\theta\left(2a - y\cot\theta\right)^2 - y^2 = a^2
$$

4. Expand and group powers of $y$:

   

$$
\sec^2\theta\left(4a^2 - 4ay\cot\theta + y^2\cot^2\theta\right) - y^2 = a^2
$$

   Note that $\sec^2\theta\cot^2\theta = \frac{1}{\cos^2\theta} \cdot \frac{\cos^2\theta}{\sin^2\theta} = \csc^2\theta$, and $\csc^2\theta - 1 = \cot^2\theta$. Thus:

   

$$
y^2\cot^2\theta - 4ay\sec^2\theta\cot\theta + a^2(4\sec^2\theta - 1) = 0
$$

5. The two intersection points of this normal with the hyperbola have $y$-coordinates $y_P = a\tan\theta$ and $y_Q = a\tan\phi$. By Vieta's formula for the product of roots:

   

$$
(a\tan\theta)(a\tan\phi) = \frac{a^2(4\sec^2\theta - 1)}{\cot^2\theta} = a^2\tan^2\theta(4\sec^2\theta - 1)
$$

6. Dividing both sides by $a^2\tan\theta$ (for $\tan\theta \neq 0$):

   

$$
\tan\phi = \tan\theta(4\sec^2\theta - 1)
$$

### Example 4: Circle on Intercepts of Tangent and Normal (JEE Level)

The tangent and normal at a point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ cut the $y$-axis at $A$ and $B$. Prove that the circle on $AB$ as diameter passes through the foci of the hyperbola.

**Idea / Strategy:** Use the parametric equations of the tangent and normal at $(a\sec\theta, b\tan\theta)$ to find the $y$-intercepts $A$ and $B$, write the circle with $AB$ as diameter, and substitute the foci $(\pm ae, 0)$.

1. Tangent at $(a\sec\theta, b\tan\theta)$ is $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$. Setting $x = 0$ gives $A = (0, -b\cot\theta)$.
2. Normal at $(a\sec\theta, b\tan\theta)$ is $ax\cos\theta + by\cot\theta = a^2 e^2$. Setting $x = 0$ gives $B = \left(0, \frac{a^2 e^2}{b\tan\theta}\right)$.
3. The equation of the circle with $AB$ as diameter is $(x - x_A)(x - x_B) + (y - y_A)(y - y_B) = 0$:

   

$$
x^2 + (y + b\cot\theta)\left(y - \frac{a^2 e^2}{b\tan\theta}\right) = 0
$$

4. Substitute the foci $(\pm ae, 0)$ into the left-hand side:

   

$$
(\pm ae)^2 + (0 + b\cot\theta)\left(0 - \frac{a^2 e^2}{b\tan\theta}\right) = a^2 e^2 - a^2 e^2(\cot\theta\cot\theta) \cdot \text{wait: } \frac{b\cot\theta}{b\tan\theta} = \cot^2\theta \neq 1
$$

   Let's check the $y$-coordinate of $B$ carefully! In $ax\cos\theta + by\cot\theta = a^2 e^2$, when $x = 0$, $y = \frac{a^2 e^2}{b\cot\theta} = \frac{a^2 e^2 \tan\theta}{b}$.
   Then $(0 + b\cot\theta)\left(0 - \frac{a^2 e^2 \tan\theta}{b}\right) = -a^2 e^2 (\cot\theta \tan\theta) = -a^2 e^2$.
   So:

   

$$
(\pm ae)^2 + (b\cot\theta)\left(-\frac{a^2 e^2 \tan\theta}{b}\right) = a^2 e^2 - a^2 e^2 = 0
$$

   Hence, both foci $(\pm ae, 0)$ lie on the circle.

### Example 5: Locus of Midpoints of Normal Chords (JEE Level)

Show that the locus of the middle points of normal chords of the rectangular hyperbola $x^2 - y^2 = a^2$ is $(y^2 - x^2)^3 = 4a^2 x^2 y^2$.

**Idea / Strategy:** Write the equation of the chord with midpoint $(h, k)$ using $T = S_1$, compare its coefficients with the parametric normal $x\cos\theta + y\cot\theta = 2a$, and eliminate $\theta$ using $\sec^2\theta - \tan^2\theta = 1$.

1. The chord of $x^2 - y^2 = a^2$ with midpoint $(h, k)$ is given by $T = S_1$:

   

$$
hx - ky = h^2 - k^2
$$

2. Since this chord is normal to $x^2 - y^2 = a^2$ at some point $(a\sec\theta, a\tan\theta)$, it must be identical to:

   

$$
x\cos\theta + y\cot\theta = 2a
$$

3. Comparing coefficients of both lines:

   

$$
\frac{\cos\theta}{h} = \frac{\cot\theta}{-k} = \frac{2a}{h^2 - k^2}
$$

4. Express $\sec\theta$ and $\tan\theta$ in terms of $h$ and $k$:

   

$$
\cos\theta = \frac{2ah}{h^2 - k^2} \implies \sec\theta = \frac{h^2 - k^2}{2ah}
$$

   

$$
\cot\theta = -\frac{2ak}{h^2 - k^2} \implies \tan\theta = \frac{k^2 - h^2}{2ak}
$$

5. Eliminate $\theta$ using $\sec^2\theta - \tan^2\theta = 1$:

   

$$
\left(\frac{h^2 - k^2}{2ah}\right)^2 - \left(\frac{k^2 - h^2}{2ak}\right)^2 = 1
$$

   

$$
\frac{(h^2 - k^2)^2}{4a^2} \left(\frac{1}{h^2} - \frac{1}{k^2}\right) = 1 \implies \frac{(k^2 - h^2)^3}{4a^2 h^2 k^2} = 1
$$

6. Replacing $(h, k)$ with $(x, y)$ gives the locus:

   

$$
(y^2 - x^2)^3 = 4a^2 x^2 y^2
$$

---

## Focal & Reflection Property of the Normal

**Intuition:** At any point $P$ on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ with foci $S$ and $S'$, the tangent and normal at $P$ bisect the internal and external angles between the focal distances $SP$ and $S'P$. Specifically, the tangent bisects the internal angle $\angle S'PS$, and the normal bisects the external angle between $SP$ and $S'P$.

Consequently, if the normal at $P$ meets the transverse axis at $R$, by the external angle bisector theorem:

$$
\frac{PS'}{PS} = \frac{S'R}{SR}
$$

### Example 6: Ratio Along the Transverse Axis for a Rectangular Hyperbola (JEE Level)

Normal to a rectangular hyperbola at $P$ meets the transverse axis at $N$. If foci of the hyperbola are $S$ and $S'$, find the value of $\frac{SN}{SP}$.

**Idea / Strategy:** Use the fact that the normal $PN$ is the external angle bisector of $\angle S'PS$, apply the angle bisector theorem, and use properties of equal ratios alongside $|SP - S'P| = 2a$ and $SS' = 2ae$.

1. Since $PN$ is the external angle bisector of focal radii $SP$ and $S'P$:

   

$$
\frac{SP}{S'P} = \frac{SN}{S'N} \implies \frac{SN}{SP} = \frac{S'N}{S'P}
$$

2. By the theorem on equal ratios (subtracting numerators and denominators):

   

$$
\frac{SN}{SP} = \frac{SN - S'N}{SP - S'P}
$$

3. Since $N$ lies on the transverse axis outside the segment $S'S$, $|SN - S'N| = SS' = 2ae$, and by the focal property of a hyperbola, $|SP - S'P| = 2a$.
4. Thus:

   

$$
\frac{SN}{SP} = \frac{SS'}{|SP - S'P|} = \frac{2ae}{2a} = e
$$

5. For a rectangular hyperbola, $e = \sqrt{2}$, so:

   

$$
\frac{SN}{SP} = \sqrt{2}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Point Form of Normal** | $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2 = a^2 e^2$ | $(x_1, y_1)$ on hyperbola, $y_1 \neq 0$ |
| **Slope Form of Normal** | $y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$ | $m \in \left(-\frac{a}{b}, \frac{a}{b}\right)$ |
| **Feet of Normal (Slope $m$)** | $\left(\pm \frac{a^2}{\sqrt{a^2 - m^2 b^2}}, \mp \frac{m b^2}{\sqrt{a^2 - m^2 b^2}}\right)$ | $a^2 - m^2 b^2 > 0$ |
| **Parametric Form of Normal** | $\frac{ax}{\sec\theta} + \frac{by}{\tan\theta} = a^2 + b^2 = a^2 e^2$ | $\theta \neq 0, \pi, \frac{\pi}{2}, \frac{3\pi}{2}$ |
| **Parametric Form ($\cos, \cot$)** | $ax\cos\theta + by\cot\theta = a^2 + b^2 = a^2 e^2$ | Equivalent to above |
| **Normal Re-meeting Curve ($x^2 - y^2 = a^2$)** | $\tan\phi = \tan\theta(4\sec^2\theta - 1)$ | Normal at $P(\theta)$ meets curve at $Q(\phi)$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the signs between Ellipse and Hyperbola normals:**
   - **Wrong:** Writing the point-form normal to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ as $\frac{a^2 x}{x_1} - \frac{b^2 y}{y_1} = a^2 - b^2$.
   - **Right:** The normal has a **plus** sign on both sides: $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2 = a^2 e^2$. (It is the *tangent* that has a minus sign.)

2. **Forgetting the slope domain restriction $m \in \left(-\frac{a}{b}, \frac{a}{b}\right)$:**
   - **Wrong:** Plugging any $m$ into $y = mx \mp \frac{m(a^2 + b^2)}{\sqrt{a^2 - m^2 b^2}}$ without checking the denominator.
   - **Right:** Always check $a^2 - m^2 b^2 > 0$, i.e., $|m| < \frac{a}{b}$. If $|m| \ge \frac{a}{b}$, **no real normal** of slope $m$ exists.

3. **Mixing up the $\pm$ and $\mp$ signs in the slope form and feet:**
   - **Wrong:** Assuming $x_1 = +\frac{a^2}{\sqrt{a^2 - m^2 b^2}}$ gives $y = mx + \frac{m(a^2+b^2)}{\sqrt{a^2-m^2 b^2}}$.
   - **Right:** For $m > 0$, the foot on the right branch ($x_1 > 0$) has $y_1 < 0$, which produces the **minus** sign in the $y$-intercept: $y = mx - \frac{m(a^2+b^2)}{\sqrt{a^2-m^2 b^2}}$.

---

## Quick Check (Try It Yourself)

1. Find the equation of the normal to the hyperbola $\frac{x^2}{25} - \frac{y^2}{9} = 1$ at the point $\left(\frac{25}{4}, \frac{9}{4}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 25$, $b^2 = 9$, and $a^2 + b^2 = 34$. Using the point form $\frac{a^2 x}{x_1} + \frac{b^2 y}{y_1} = a^2 + b^2$:

$$\frac{25x}{25/4} + \frac{9y}{9/4} = 34 \implies 4x + 4y = 34 \implies 2x + 2y = 17$$

</details>

2. Does the hyperbola $\frac{x^2}{9} - \frac{y^2}{4} = 1$ have any real normal with slope $m = 2$?

<details>
<summary>Show Answer & Explanation</summary>

No. Here $a = 3$ and $b = 2$, so real normals exist only for $m \in \left(-\frac{3}{2}, \frac{3}{2}\right)$. Since $m = 2$ lies outside this interval ($a^2 - m^2 b^2 = 9 - 16 = -7 < 0$), no real normal of slope $2$ exists.

</details>

3. Find the $y$-intercept of the normal to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ at $P(a\sec\theta, b\tan\theta)$.

<details>
<summary>Show Answer & Explanation</summary>

Set $x = 0$ in the parametric normal $ax\cos\theta + by\cot\theta = a^2 e^2$:

$$by\cot\theta = a^2 e^2 \implies y = \frac{a^2 e^2}{b\cot\theta} = \frac{a^2 e^2 \tan\theta}{b}$$

</details>

