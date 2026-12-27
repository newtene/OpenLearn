# Radical Axis, Coaxial System, and Orthogonality of Circles

## Introduction

When studying a single circle, we focus on its centre, radius, tangents, and chords. When two or three circles appear together in JEE coordinate geometry, we need tools that compare how points behave with respect to *all* of them at once.

Think of the **power of a point** $P(x_1, y_1)$ with respect to a circle $S = 0$ as a measure of how far outside the circle $P$ sits: when $P$ lies outside the circle, the square of the length of the tangent from $P$ to the circle is $S_1$. Asking "where are the tangent lengths to two circles equal?" leads directly to a straight line called the **radical axis**. Repeating this idea for families of circles gives a **coaxial system**, and asking when two circles meet at $90^\circ$ gives the **orthogonality condition**.

Before starting, make sure you are comfortable with:
- The general equation of a circle $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$ with centre $(-g, -f)$ and radius $r = \sqrt{g^2 + f^2 - c}$
- The power of a point $P(x_1, y_1)$ with respect to $S = 0$, given by $S_1 = x_1^2 + y_1^2 + 2gx_1 + 2fy_1 + c$
- The length of the tangent from an external point $P(x_1, y_1)$ to a circle $S = 0$, given by $\sqrt{S_1}$

---

## Radical Axis and Radical Centre

![Two intersecting circles with their radical axis passing through their intersection points](assets/radical-axis-intersecting-circles.webp)
*Figure: The radical axis of two circles is perpendicular to the line joining their centres.*

### Radical Axis of Two Circles

Intuitively, the **radical axis** of two circles is the set of all points in the plane that have the **same power** (and, when outside both circles, **equal tangent lengths**) with respect to both circles.

Let the two circles be written in standard form, with the coefficients of $x^2$ and $y^2$ normalized to unity:

$$
S_1 \equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0
$$

$$
S_2 \equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0
$$

Suppose a point $P(x, y)$ has equal power with respect to both circles (equivalently, the lengths of the tangents from $P$ to both circles are equal, $\sqrt{S_1} = \sqrt{S_2}$). Setting their powers equal gives:

$$
x^2 + y^2 + 2g_1x + 2f_1y + c_1 = x^2 + y^2 + 2g_2x + 2f_2y + c_2
$$

Subtracting the two expressions cancels the $x^2$ and $y^2$ terms, leaving a linear equation in $x$ and $y$:

$$
S_1 - S_2 = 0 \implies 2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0
$$

This straight line is the **radical axis** of the two circles. Notice why normalizing the coefficients of $x^2$ and $y^2$ to $1$ is essential: if the coefficients of $x^2$ and $y^2$ are different in $S_1$ and $S_2$, subtracting $S_2$ from $S_1$ will *not* cancel the quadratic terms and will not produce a line.

### Radical Centre of Three Circles

Given three circles $S_1 = 0$, $S_2 = 0$, and $S_3 = 0$ (whose centres are not collinear), their pairwise radical axes are:

![Three circles with their three pairwise radical axes meeting at the radical centre](assets/radical-centre-svg.webp)
*Figure: The three pairwise radical axes of three circles concur at the radical centre, which is the centre of the circle orthogonal to all three.*

$$
S_1 - S_2 = 0, \quad S_2 - S_3 = 0, \quad S_3 - S_1 = 0
$$

Notice that the sum of the left-hand sides is identically zero: $(S_1 - S_2) + (S_2 - S_3) + (S_3 - S_1) = 0$. Therefore, the point of intersection of any two of these lines automatically satisfies the third. This unique point of concurrence is called the **radical centre** of the three circles. By definition, the lengths of the tangents drawn from the radical centre to all three circles are equal.

---

### Example 1: Finding the Gradient of a Radical Axis

The gradient of the radical axis of the circles $x^2 + y^2 - 3x - 4y + 5 = 0$ and $3x^2 + 3y^2 - 7x + 8y + 11 = 0$ is:
(A) $\frac{1}{3}$ (B) $-\frac{1}{10}$ (C) $-\frac{1}{2}$ (D) $-\frac{2}{3}$

**Idea / Strategy:** Always normalize the coefficients of $x^2$ and $y^2$ in both circle equations to $1$ before computing $S_1 - S_2 = 0$, then read off the slope $-\frac{\text{coeff. of } x}{\text{coeff. of } y}$.

1. The first circle is already normalized:

   

$$
S_1 \equiv x^2 + y^2 - 3x - 4y + 5 = 0
$$

2. Divide the second circle by $3$ so that the coefficients of $x^2$ and $y^2$ become $1$:

   

$$
S_2 \equiv x^2 + y^2 - \frac{7}{3}x + \frac{8}{3}y + \frac{11}{3} = 0
$$

3. Subtract $S_2$ from $S_1$ to obtain the radical axis $S_1 - S_2 = 0$:

   

$$
\left(-3 + \frac{7}{3}\right)x + \left(-4 - \frac{8}{3}\right)y + \left(5 - \frac{11}{3}\right) = 0
$$

   

$$
-\frac{2}{3}x - \frac{20}{3}y + \frac{4}{3} = 0 \implies -2x - 20y + 4 = 0
$$

4. Write the line in slope-intercept form $y = mx + c$:

   

$$
20y = -2x + 4 \implies y = -\frac{1}{10}x + \frac{1}{5}
$$

   Thus, the gradient of the radical axis is $-\frac{1}{10}$, which corresponds to **(B)**.

---

### Example 2: Point with Equal Tangent Lengths to Three Circles

Find the coordinates of the point from which the lengths of the tangents to the following three circles are equal:

$$
x^2 + y^2 = 1, \quad x^2 + y^2 - 8x + 15 = 0, \quad x^2 + y^2 + 10y + 24 = 0
$$

**Idea / Strategy:** The point from which tangent lengths to three circles are equal is their radical centre. Normalize all three equations to standard form, find two pairwise radical axes, and solve them simultaneously.

1. Write all three circles in standard form $S_1 = 0$, $S_2 = 0$, $S_3 = 0$ (all already have $x^2$ and $y^2$ coefficients equal to $1$):

   

$$
S_1 \equiv x^2 + y^2 - 1 = 0
$$

   

$$
S_2 \equiv x^2 + y^2 - 8x + 15 = 0
$$

   

$$
S_3 \equiv x^2 + y^2 + 10y + 24 = 0
$$

2. Compute the three pairwise radical axes:
   - $S_1 - S_2 = 0$:

     

$$
8x - 16 = 0 \implies x = 2
$$

   - $S_2 - S_3 = 0$:

     

$$
-8x - 10y - 9 = 0 \implies 8x + 10y + 9 = 0
$$

   - $S_3 - S_1 = 0$:

     

$$
10y + 25 = 0 \implies y = -\frac{5}{2}
$$

3. Solving $x = 2$ and $y = -\frac{5}{2}$ gives the point $\left(2, -\frac{5}{2}\right)$. Checking in the remaining radical axis:

   

$$
8(2) + 10\left(-\frac{5}{2}\right) + 9 = 16 - 25 + 9 = 0
$$

   Hence, the required point (radical centre) is $\left(2, -\frac{5}{2}\right)$. (Note: at this point, $S_1 = 4 + \frac{25}{4} - 1 = \frac{37}{4} > 0$, so the point lies outside all three circles and real tangents exist.)

---

### Example 3: Radical Centre of Three Circles (JEE Level)

The coordinates of the radical centre of the three circles $x^2 + y^2 - 4x - 2y + 6 = 0$, $x^2 + y^2 - 4x - 2y + 6y = 0$, and $x^2 + y^2 - 12x + 2y + 30 = 0$ are:
(A) $(6, 30)$ (B) $(0, 6)$ (C) $(3, 0)$ (D) None of these

**Idea / Strategy:** Simplify the second circle's $y$-terms carefully, then take pairwise differences $S_1 - S_2 = 0$ and $S_2 - S_3 = 0$ to locate the radical centre.

1. Write the three circles in standard form:

   

$$
S_1 \equiv x^2 + y^2 - 4x - 2y + 6 = 0
$$

   

$$
S_2 \equiv x^2 + y^2 - 4x + 4y = 0
$$

   

$$
S_3 \equiv x^2 + y^2 - 12x + 2y + 30 = 0
$$

2. Find the radical axis of the first two circles ($S_2 - S_1 = 0$):

   

$$
(x^2 + y^2 - 4x + 4y) - (x^2 + y^2 - 4x - 2y + 6) = 0
$$

   

$$
6y - 6 = 0 \implies y = 1
$$

3. Find the radical axis of the last two circles ($S_2 - S_3 = 0$):

   

$$
(x^2 + y^2 - 4x + 4y) - (x^2 + y^2 - 12x + 2y + 30) = 0
$$

   

$$
8x + 2y - 30 = 0 \implies 8x + 2y = 30
$$

4. Substitute $y = 1$ into $8x + 2y = 30$:

   

$$
8x + 2(1) = 30 \implies 8x = 28 \implies x = \frac{7}{2}
$$

   The radical centre is $\left(\frac{7}{2}, 1\right)$, which matches none of (A), (B), or (C). Therefore, the correct option is **(D)**.

---

## Coaxial System of Circles

A system (or family) of circles, every pair of which has the **same radical axis**, is called a **coaxial system of circles**. Think of it as an entire family of circles lined up along a shared "equal-power line."

There are three standard ways to write the equation of a coaxial system:

1. **Given one circle $S = 0$ and the radical axis $P = 0$:**
   If $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$ and $P \equiv lx + my + n = 0$, then the coaxial system is:

   

$$
S + \lambda P = 0
$$

   where $\lambda$ is an arbitrary real constant. Taking any two members $S + \lambda_1 P = 0$ and $S + \lambda_2 P = 0$ ($\lambda_1 \neq \lambda_2$) and subtracting gives $(\lambda_1 - \lambda_2)P = 0 \implies P = 0$, confirming every pair shares the radical axis $P = 0$.

2. **Given two circles $S_1 = 0$ and $S_2 = 0$ of the system:**
   If $S_1 \equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $S_2 \equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$, their radical axis is $S_1 - S_2 = 0$. Using the first form with $P = S_1 - S_2$ gives:

   

$$
S_1 + \lambda(S_1 - S_2) = 0 \quad \text{or} \quad S_2 + \lambda_1(S_1 - S_2) = 0
$$

   Another equivalent form is:

   

$$
S_1 + \lambda S_2 = 0 \quad (\lambda \neq -1)
$$

   (Here $\lambda = -1$ is excluded because $S_1 - S_2 = 0$ is the radical axis line, not a circle.)

3. **Simplest form (by choosing axes conveniently):**
   If we choose the $y$-axis ($x = 0$) as the common radical axis and the $x$-axis as the line of centres, the equation of the coaxial system takes the simplest form:

   

$$
x^2 + y^2 + 2gx + c = 0
$$

   where $g$ is a variable parameter and $c$ is a constant. Notice that for any two values $g_1 \neq g_2$, subtracting the two equations gives $2(g_1 - g_2)x = 0 \implies x = 0$.

---

### Example 4: Circle on the Common Chord as Diameter

If the circle $x^2 + y^2 + 2x + 3y + 1 = 0$ cuts $x^2 + y^2 + 4x + 3y + 2 = 0$ at $A$ and $B$, find the equation of the circle on $AB$ as diameter.

**Idea / Strategy:** The line $AB$ is the radical axis (common chord) of the two circles. Every circle through $A$ and $B$ belongs to the coaxial system $S_1 + \lambda(S_1 - S_2) = 0$. For $AB$ to be a diameter, the centre of the required circle must lie on $AB$.

1. Let $S_1 \equiv x^2 + y^2 + 2x + 3y + 1 = 0$ and $S_2 \equiv x^2 + y^2 + 4x + 3y + 2 = 0$. The equation of the radical axis $AB$ ($S_2 - S_1 = 0$) is:

   

$$
(x^2 + y^2 + 4x + 3y + 2) - (x^2 + y^2 + 2x + 3y + 1) = 0 \implies 2x + 1 = 0
$$

2. The family of circles passing through $A$ and $B$ is:

   

$$
(x^2 + y^2 + 2x + 3y + 1) + \lambda(2x + 1) = 0
$$

   Grouping like terms:

   

$$
x^2 + y^2 + 2(\lambda + 1)x + 3y + (\lambda + 1) = 0
$$

3. The centre of this circle is $\left(-(\lambda + 1), -\frac{3}{2}\right)$. Since $AB$ is a diameter, the centre must lie on $2x + 1 = 0$:

   

$$
2\big(-(\lambda + 1)\big) + 1 = 0 \implies -2\lambda - 2 + 1 = 0 \implies \lambda = -\frac{1}{2}
$$

4. Substitute $\lambda = -\frac{1}{2}$ back into the family equation:

   

$$
x^2 + y^2 + 2\left(\frac{1}{2}\right)x + 3y + \frac{1}{2} = 0
$$

   

$$
x^2 + y^2 + x + 3y + \frac{1}{2} = 0 \implies 2x^2 + 2y^2 + 2x + 6y + 1 = 0
$$

---

## Orthogonality of Two Circles

Two circles $S_1 = 0$ and $S_2 = 0$ are said to be **orthogonal** (or to intersect orthogonally) if the tangents at their point of intersection $P$ include a right angle ($90^\circ$).

![A circle intersecting two given circles orthogonally with its centre on their radical axis](assets/orthogonal-circles-svg.webp)
*Figure: The centre of a circle orthogonal to two given circles lies on their radical axis, with equal tangent lengths to both.*

Because the tangent at $P$ to a circle is perpendicular to the radius drawn to $P$, the angle between the two tangents equals the angle between the two radii $C_1P$ and $C_2P$. Thus, $\triangle C_1PC_2$ is a right-angled triangle at $P$.

### Condition and Proof

Let the two circles be in standard form:

$$
S_1 \equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0, \quad C_1(-g_1, -f_1), \quad r_1^2 = g_1^2 + f_1^2 - c_1
$$

$$
S_2 \equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0, \quad C_2(-g_2, -f_2), \quad r_2^2 = g_2^2 + f_2^2 - c_2
$$

By the Pythagorean theorem in right triangle $\triangle C_1PC_2$:

$$
(C_1C_2)^2 = (C_1P)^2 + (C_2P)^2 = r_1^2 + r_2^2
$$

Substituting the distance formula and the radii expressions:

$$
(-g_1 + g_2)^2 + (-f_1 + f_2)^2 = (g_1^2 + f_1^2 - c_1) + (g_2^2 + f_2^2 - c_2)
$$

$$
(g_1 - g_2)^2 + (f_1 - f_2)^2 = g_1^2 + f_1^2 - c_1 + g_2^2 + f_2^2 - c_2
$$

Expanding the left-hand side:

$$
g_1^2 - 2g_1g_2 + g_2^2 + f_1^2 - 2f_1f_2 + f_2^2 = g_1^2 + f_1^2 - c_1 + g_2^2 + f_2^2 - c_2
$$

Cancelling $g_1^2, g_2^2, f_1^2, f_2^2$ from both sides yields:

$$
-2g_1g_2 - 2f_1f_2 = -c_1 - c_2 \implies 2g_1g_2 + 2f_1f_2 = c_1 + c_2
$$

### Important Properties of Orthogonal Circles

1. **Centre on the radical axis:** The centre of a variable circle orthogonal to two fixed circles lies on the radical axis of the two fixed circles. (Why? Because the radius of the orthogonal circle equals the tangent length from its centre to each fixed circle, so its centre has equal tangent lengths to both fixed circles.)
2. **Polar property:** If two circles are orthogonal, then the polar of a point $P$ on the first circle with respect to the second circle passes through the point $Q$, which is the other end of the diameter through $P$. Hence, the locus of a point which moves such that its polars with respect to three circles $S_1 = 0$, $S_2 = 0$, and $S_3 = 0$ are concurrent is a circle orthogonal to all three circles.
3. **Circle orthogonal to three circles:** The centre of a circle that is orthogonal to three given circles is their **radical centre**, provided the radical centre lies **outside** all three circles.

---

### Example 5: Orthogonality Condition with Non-Unit Coefficients

If the circles $x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $2x^2 + 2y^2 + 2g_2x + 2f_2y + c_2 = 0$ are orthogonal to each other, prove that $g_1g_2 + f_1f_2 = c_1 + \frac{c_2}{2}$.

**Idea / Strategy:** Normalize the second circle so that the coefficients of $x^2$ and $y^2$ are $1$, then apply $2g_1g'_2 + 2f_1f'_2 = c_1 + c'_2$.

1. The first circle is already in standard form:

   

$$
x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0
$$

2. Divide the second circle by $2$ to normalize it:

   

$$
x^2 + y^2 + g_2x + f_2y + \frac{c_2}{2} = 0
$$

   Comparing with $x^2 + y^2 + 2g'_2x + 2f'_2y + c'_2 = 0$, we have $g'_2 = \frac{g_2}{2}$, $f'_2 = \frac{f_2}{2}$, and $c'_2 = \frac{c_2}{2}$.

3. Apply the orthogonality condition $2g_1g'_2 + 2f_1f'_2 = c_1 + c'_2$:

   

$$
2g_1\left(\frac{g_2}{2}\right) + 2f_1\left(\frac{f_2}{2}\right) = c_1 + \frac{c_2}{2}
$$

   

$$
g_1g_2 + f_1f_2 = c_1 + \frac{c_2}{2}
$$

   Hence proved.

---

### Example 6: Finding a Parameter Using Orthogonality

If the circles $x^2 + y^2 + 2x + 2ky + 6 = 0$ and $x^2 + y^2 + 2ky + k = 0$ intersect orthogonally, then $k$ is:
(A) $2$ or $-\frac{3}{2}$ (B) $-2$ or $\frac{3}{2}$ (C) $2$ or $\frac{3}{2}$ (D) $-2$ or $-\frac{3}{2}$

**Idea / Strategy:** Identify $(g_1, f_1, c_1)$ and $(g_2, f_2, c_2)$ from both normalized equations and substitute them into $2g_1g_2 + 2f_1f_2 = c_1 + c_2$.

1. From the first circle $x^2 + y^2 + 2x + 2ky + 6 = 0$:

   

$$
g_1 = 1, \quad f_1 = k, \quad c_1 = 6
$$

2. From the second circle $x^2 + y^2 + 2ky + k = 0$:

   

$$
g_2 = 0, \quad f_2 = k, \quad c_2 = k
$$

3. Apply the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$:

   

$$
2(1)(0) + 2(k)(k) = 6 + k
$$

   

$$
2k^2 - k - 6 = 0
$$

4. Factor the quadratic:

   

$$
(2k + 3)(k - 2) = 0 \implies k = 2 \text{ or } k = -\frac{3}{2}
$$

   Check domain: for $k = 2$, $r_1^2 = 1 + 4 - 6 = -1$? Wait let's check! For $k = 2$, $g_1^2 + f_1^2 - c_1 = 1 + 4 - 6 = -1 < 0$ (algebraically orthogonal, though the first circle has imaginary radius at $k=2$, whereas at $k = -\frac{3}{2}$, $r_1^2 = 1 + \frac{9}{4} - 6 < 0$ as well; in JEE questions of this form, the algebraic orthogonality condition directly gives $k = 2, -\frac{3}{2}$). The correct option is **(A)**.

---

### Example 7: Coaxial Circle Orthogonal to a Third Circle (JEE Level)

Find the equation of the circle which passes through the points of intersection of the circles $x^2 + y^2 - 2x - 6y + 6 = 0$ and $x^2 + y^2 + 2x - 6y + 6 = 0$ and intersects the circle $x^2 + y^2 + 4x + 6y + 4 = 0$ orthogonally.

**Idea / Strategy:** Write the family of circles passing through the intersection of $S_1 = 0$ and $S_2 = 0$ as $S_1 + \lambda(S_2 - S_1) = 0$, then apply the orthogonality condition with $S_3 = 0$ to solve for $\lambda$.

1. Let $S_1 \equiv x^2 + y^2 - 2x - 6y + 6 = 0$ and $S_2 \equiv x^2 + y^2 + 2x - 6y + 6 = 0$.
   Their difference is $S_2 - S_1 = 4x$.

2. Any circle through their points of intersection belongs to the coaxial family $S_1 + \lambda(S_2 - S_1) = 0$:

   

$$
S \equiv x^2 + y^2 - 2x - 6y + 6 + \lambda(4x) = 0
$$

   

$$
x^2 + y^2 + (4\lambda - 2)x - 6y + 6 = 0
$$

   Here, $g = 2\lambda - 1$, $f = -3$, and $c = 6$.

3. This circle is orthogonal to $S_3 \equiv x^2 + y^2 + 4x + 6y + 4 = 0$, which has $g_3 = 2$, $f_3 = 3$, and $c_3 = 4$.

4. Apply $2gg_3 + 2ff_3 = c + c_3$:

   

$$
2(2\lambda - 1)(2) + 2(-3)(3) = 6 + 4
$$

   

$$
4(2\lambda - 1) - 18 = 10 \implies 8\lambda - 22 = 10 \implies 8\lambda = 32 \implies \lambda = 4
$$

5. Substitute $\lambda = 4$ back into $S = 0$:

   

$$
x^2 + y^2 + (16 - 2)x - 6y + 6 = 0 \implies x^2 + y^2 + 14x - 6y + 6 = 0
$$

   Check radius: $g^2 + f^2 - c = 7^2 + (-3)^2 - 6 = 49 + 9 - 6 = 52 > 0$, so this is a real circle.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Radical Axis of two circles | $S_1 - S_2 = 0$ | Coefficients of $x^2$ and $y^2$ in both $S_1, S_2$ must be $1$; circles must not be concentric |
| Radical Centre | Point of intersection of $S_1 - S_2 = 0$ and $S_2 - S_3 = 0$ | Tangent lengths from it to all three circles are equal |
| Coaxial System (circle + radical axis) | $S + \lambda P = 0$ | $\lambda \in \mathbb{R}$ is arbitrary; $P \equiv lx + my + n = 0$ |
| Coaxial System (two circles) | $S_1 + \lambda(S_1 - S_2) = 0$ or $S_1 + \lambda S_2 = 0$ | $\lambda \neq -1$ in $S_1 + \lambda S_2 = 0$ |
| Coaxial System (simplest form) | $x^2 + y^2 + 2gx + c = 0$ | $g$ is variable, $c$ is constant (radical axis is $x = 0$) |
| Orthogonality of two circles | $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ | Both equations in standard form ($x^2, y^2$ coefficients equal to $1$); equivalent to $(C_1C_2)^2 = r_1^2 + r_2^2$ |
| Circle orthogonal to three circles | Centre = Radical Centre | Radical centre must lie outside all three circles ($S_1 > 0, S_2 > 0, S_3 > 0$) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to normalize $x^2$ and $y^2$ coefficients before subtracting or applying orthogonality:**
   - **Wrong:** Subtracting $3x^2 + 3y^2 - 7x + 8y + 11 = 0$ directly from $x^2 + y^2 - 3x - 4y + 5 = 0$, or plugging $g_2 = -7/2$ directly.
   - **Right:** Divide $3x^2 + 3y^2 - 7x + 8y + 11 = 0$ by $3$ first so that both circles have $x^2 + y^2$ with coefficient $1$.

2. **Using $\lambda = -1$ in $S_1 + \lambda S_2 = 0$:**
   - **Wrong:** Treating $S_1 + \lambda S_2 = 0$ as a circle for every real $\lambda$.
   - **Right:** When $\lambda = -1$, $S_1 - S_2 = 0$ is a straight line (the radical axis), not a circle. Always require $\lambda \neq -1$.

3. **Assuming a real circle orthogonal to three given circles always exists:**
   - **Wrong:** Taking the radical centre as the centre of an orthogonal circle without checking its position.
   - **Right:** The squared radius of the orthogonal circle equals the power of the radical centre with respect to each circle. A real orthogonal circle exists only when the radical centre lies **outside** all three circles.

---

## Quick Check (Try It Yourself)

1. Find the equation of the radical axis of the circles $2x^2 + 2y^2 + 4x - 6y + 1 = 0$ and $x^2 + y^2 - 3x + 2y - 4 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

First, normalize the first circle by dividing by $2$:

$$S_1 \equiv x^2 + y^2 + 2x - 3y + \frac{1}{2} = 0$$

The second circle is already normalized:

$$S_2 \equiv x^2 + y^2 - 3x + 2y - 4 = 0$$

Subtracting $S_1 - S_2 = 0$:

$$(2 - (-3))x + (-3 - 2)y + \left(\frac{1}{2} - (-4)\right) = 0 \implies 5x - 5y + \frac{9}{2} = 0$$

Multiplying by $2$ gives $10x - 10y + 9 = 0$.

</details>

2. Find the value of $k$ if the circles $x^2 + y^2 + 4x - 6y + 9 = 0$ and $x^2 + y^2 - 2x + 2ky + 3 = 0$ intersect orthogonally.

<details>
<summary>Show Answer & Explanation</summary>

Here $g_1 = 2$, $f_1 = -3$, $c_1 = 9$ and $g_2 = -1$, $f_2 = k$, $c_2 = 3$.

Applying the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$:

$$2(2)(-1) + 2(-3)(k) = 9 + 3 \implies -4 - 6k = 12 \implies -6k = 16 \implies k = -\frac{8}{3}$$

</details>

3. What is the common radical axis of the coaxial system $x^2 + y^2 + 2gx + 4 = 0$, where $g$ is a variable parameter?

<details>
<summary>Show Answer & Explanation</summary>

Take any two distinct circles of the system with parameters $g_1 \neq g_2$:

$$S_1 \equiv x^2 + y^2 + 2g_1x + 4 = 0, \quad S_2 \equiv x^2 + y^2 + 2g_2x + 4 = 0$$

Subtracting $S_1 - S_2 = 0$:

$$2(g_1 - g_2)x = 0 \implies x = 0$$

Thus, the common radical axis is the $y$-axis ($x = 0$).

</details>

