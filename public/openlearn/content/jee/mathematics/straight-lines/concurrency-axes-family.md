# Angle with a Line, Concurrency, Transformation of Axes, and Family of Lines

## Introduction

Once you know how to write the equation of a single straight line, JEE problems quickly move to how **multiple lines interact** and how **changing your point of view** can simplify messy equations. Whether you are finding a line tilted at a specific angle to a given boundary, checking if three lines meet at a single junction, rotating coordinate axes to eliminate an $xy$-term, or sweeping through infinitely many lines that share a pivot point, these four tools turn heavy coordinate algebra into clean, fast geometry.

**Prerequisites:** You should be comfortable with the slope of a line ($m = \tan\theta$), standard forms of a straight line (point-slope and general form $ax + by + c = 0$), solving two linear equations in two variables, and basic trigonometric identities such as $\tan(\theta \pm \alpha)$.

---

## 1. Straight Line Making a Given Angle with a Line

### Intuition and Formula

Suppose you are standing at a point $(x_1, y_1)$ and looking at a reference line $y = mx + c$. You want to draw a new line through $(x_1, y_1)$ that makes an angle $\alpha$ with the reference line. Because you can turn by $\alpha$ either **anticlockwise** or **clockwise** from the reference line, there are **two** such lines (unless $\alpha = 0^\circ$ or $90^\circ$).

Let the reference line $y = mx + c$ have inclination $\theta$ with the positive $x$-axis, so $m = \tan\theta$. The two required lines will have inclinations $\theta + \alpha$ and $\theta - \alpha$ with the positive $x$-axis. Using the tangent addition and subtraction formulas:

$$
\tan(\theta \pm \alpha) = \frac{\tan\theta \pm \tan\alpha}{1 \mp \tan\theta\tan\alpha} = \frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}
$$

Applying the point-slope form through $(x_1, y_1)$, the equations of the two lines are:

$$
y - y_1 = \frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}(x - x_1)
$$

**Edge Case (Vertical Line):** If $1 - m\tan\alpha = 0$ or $1 + m\tan\alpha = 0$, the denominator becomes zero. This means $\theta \pm \alpha = 90^\circ$, so that particular line is **vertical** and its equation is simply $x = x_1$.

### Example 1: Line Through the Origin Making $60^\circ$ with a Given Line (Easy)

Find the equation of the straight line which passes through the origin and makes an angle of $60^\circ$ with the line $x - \sqrt{3}y = 0$.

**Idea / Strategy:** Rewrite the given line in slope-intercept form to find its inclination $\theta$, then rotate by $\pm 60^\circ$ (and verify with the formula so we catch any vertical-line edge case).

**Step 1: Find the slope and inclination of the given line.**

$$
x - \sqrt{3}y = 0 \implies y = \frac{1}{\sqrt{3}}x
$$

Here $m = \tan\theta = \frac{1}{\sqrt{3}}$, which gives $\theta = 30^\circ$.

**Step 2: Find the two possible inclinations.**

Adding and subtracting $\alpha = 60^\circ$ gives:

$$
\theta_1 = 30^\circ + 60^\circ = 90^\circ, \qquad \theta_2 = 30^\circ - 60^\circ = -30^\circ
$$

**Step 3: Write the equations through $(0, 0)$.**

- For $\theta_1 = 90^\circ$, the line is vertical and passes through $(0, 0)$, so its equation is $x = 0$. (Notice that in the formula $\frac{m + \tan 60^\circ}{1 - m\tan 60^\circ}$, the denominator $1 - \frac{1}{\sqrt{3}}\cdot\sqrt{3} = 0$, confirming a vertical line.)
- For $\theta_2 = -30^\circ$, the slope is $\tan(-30^\circ) = -\frac{1}{\sqrt{3}}$, so the equation is:

$$
y = -\frac{1}{\sqrt{3}}x \quad \text{or} \quad x + \sqrt{3}y = 0
$$

Thus, the required lines are $x = 0$ and $x + \sqrt{3}y = 0$.

### Example 2: Lines Through a Non-Origin Point Making $45^\circ$ with a Line (Medium)

Find the equations of the straight lines passing through $(2, 3)$ and making an angle of $45^\circ$ with the line $x + 2y = 5$.

**Idea / Strategy:** Extract the slope $m$ of $x + 2y = 5$, substitute $m$, $(x_1, y_1) = (2, 3)$, and $\tan 45^\circ = 1$ into the angle formula, and check both the $+$ and $-$ branches.

**Step 1: Identify $m$ and $\tan\alpha$.**

From $x + 2y = 5$, we get $y = -\frac{1}{2}x + \frac{5}{2}$, so $m = -\frac{1}{2}$ and $\tan\alpha = \tan 45^\circ = 1$.

**Step 2: Compute both slopes.**

Using $m_{\text{new}} = \frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}$:

- **Branch 1 (upper signs):**

$$
m_1 = \frac{-\frac{1}{2} + 1}{1 - \left(-\frac{1}{2}\right)(1)} = \frac{\frac{1}{2}}{\frac{3}{2}} = \frac{1}{3}
$$

- **Branch 2 (lower signs):**

$$
m_2 = \frac{-\frac{1}{2} - 1}{1 + \left(-\frac{1}{2}\right)(1)} = \frac{-\frac{3}{2}}{\frac{1}{2}} = -3
$$

*(Sanity check: Since $\alpha = 45^\circ$, the two lines are at $90^\circ$ to each other, and indeed $m_1 m_2 = \frac{1}{3}(-3) = -1$.)*

**Step 3: Write the equations through $(2, 3)$.**

- For $m_1 = \frac{1}{3}$:

$$
y - 3 = \frac{1}{3}(x - 2) \implies 3y - 9 = x - 2 \implies x - 3y + 7 = 0
$$

- For $m_2 = -3$:

$$
y - 3 = -3(x - 2) \implies y - 3 = -3x + 6 \implies 3x + y - 9 = 0
$$

---

## 2. Concurrency of Three Straight Lines

![Three straight lines intersecting at a single common point in the Cartesian plane](assets/concurrent-lines.webp)
*Figure: Three concurrent straight lines meeting at one common point of intersection.*

### Intuition and Three Equivalent Tests

Three straight lines are **concurrent** if all three pass through a single common point. Consider three lines:

$$
L_1 \equiv a_1x + b_1y + c_1 = 0, \qquad L_2 \equiv a_2x + b_2y + c_2 = 0, \qquad L_3 \equiv a_3x + b_3y + c_3 = 0
$$

**Method 1 (Intersection Check):** Solve any two non-parallel lines, say $L_1 = 0$ and $L_2 = 0$ (assuming $a_1b_2 - a_2b_1 \neq 0$), to get their intersection point:

$$
\left(\frac{b_1c_2 - b_2c_1}{a_1b_2 - a_2b_1},\; \frac{c_1a_2 - a_1c_2}{a_1b_2 - a_2b_1}\right)
$$

The three lines are concurrent if this point satisfies $L_3 = 0$.

**Method 2 (Determinant Condition):** Substituting the intersection point above into $a_3x + b_3y + c_3 = 0$ and clearing the denominator gives:

$$
a_3(b_1c_2 - b_2c_1) + b_3(c_1a_2 - a_1c_2) + c_3(a_1b_2 - a_2b_1) = 0
$$

which is compactly written as:

$$
\Delta = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0
$$

**Critical Warning:** If $\Delta = 0$, it is **not always necessary** that the lines are concurrent   $\Delta = 0$ can also occur when the lines are **parallel** (because parallel lines have proportional $(a_i, b_i)$ coefficients, making the first two columns linearly dependent). Always verify that at least two lines have different slopes ($a_1b_2 - a_2b_1 \neq 0$).

**Method 3 (Linear Combination):** Three lines $L_1 = 0$, $L_2 = 0$, $L_3 = 0$ are concurrent if there exist three constants $l, m, n$ (not all zero at the same time) such that:

$$
lL_1 + mL_2 + nL_3 = 0 \quad \text{identically for all } (x, y)
$$

### Example 3: Proving Three Numerical Lines Are Concurrent (Easy)

Prove that the straight lines $4x + 7y = 9$, $5x - 8y + 15 = 0$, and $9x - y + 6 = 0$ are concurrent.

**Idea / Strategy:** Rewrite all three equations in standard form $ax + by + c = 0$, evaluate the $3 \times 3$ determinant $\Delta$, and check that the first two lines are not parallel.

**Step 1: Write the lines in standard form.**

$$
L_1 \equiv 4x + 7y - 9 = 0, \qquad L_2 \equiv 5x - 8y + 15 = 0, \qquad L_3 \equiv 9x - y + 6 = 0
$$

**Step 2: Check non-parallelism and evaluate $\Delta$.**

For $L_1$ and $L_2$, $a_1b_2 - a_2b_1 = 4(-8) - 5(7) = -67 \neq 0$, so they intersect at a unique point. Now compute $\Delta$:

$$
\Delta = \begin{vmatrix} 4 & 7 & -9 \\ 5 & -8 & 15 \\ 9 & -1 & 6 \end{vmatrix}
$$

$$
\Delta = 4(-48 + 15) - 7(30 - 135) - 9(-5 + 72)
$$

$$
\Delta = 4(-33) - 7(-105) - 9(67) = -132 + 735 - 603 = 0
$$

Since $\Delta = 0$ and the lines are not parallel, the three lines are concurrent.

*(Quick check via linear combination: Notice that $L_1 + L_2 - L_3 = (4+5-9)x + (7-8+1)y + (-9+15-6) = 0$ identically, with $l = 1, m = 1, n = -1$!)*

### Example 4: The Determinant Trap   Parallel Lines with $\Delta = 0$ (Medium)

Test whether the lines $x + 2y - 1 = 0$, $2x + 4y + 3 = 0$, and $3x + 6y - 5 = 0$ are concurrent.

**Idea / Strategy:** Compute $\Delta$, then check the slopes of the lines before jumping to a conclusion.

**Step 1: Evaluate $\Delta$.**

$$
\Delta = \begin{vmatrix} 1 & 2 & -1 \\ 2 & 4 & 3 \\ 3 & 6 & -5 \end{vmatrix} = 0
$$

Here $\Delta = 0$ immediately because Column 2 is $2 \times \text{Column 1}$.

**Step 2: Check slopes.**

All three lines have slope $-\frac{1}{2}$, but their $y$-intercepts are $\frac{1}{2}$, $-\frac{3}{4}$, and $\frac{5}{6}$ (all distinct). Thus, the three lines are **distinct parallel lines** and are **not concurrent**.

### Example 5: Parametric Concurrency via Linear Combination (JEE Level)

If the three lines $ax + 2y + 1 = 0$, $bx + 3y + 1 = 0$, and $cx + 4y + 1 = 0$ are concurrent (with $b \neq c$), prove that $a, b, c$ are in Arithmetic Progression (A.P.).

**Idea / Strategy:** Use the determinant condition $\Delta = 0$ and apply row operations to simplify cleanly, while checking that two lines are non-parallel.

**Step 1: Set up $\Delta = 0$.**

$$
\Delta = \begin{vmatrix} a & 2 & 1 \\ b & 3 & 1 \\ c & 4 & 1 \end{vmatrix} = 0
$$

**Step 2: Apply row operations $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$.**

$$
\begin{vmatrix} a & 2 & 1 \\ b - a & 1 & 0 \\ c - a & 2 & 0 \end{vmatrix} = 0
$$

**Step 3: Expand along Column 3.**

$$
1 \cdot \big[2(b - a) - 1(c - a)\big] = 0 \implies 2b - 2a - c + a = 0 \implies 2b = a + c
$$

Since $b \neq c$, the second and third lines have slopes $-\frac{b}{3}$ and $-\frac{c}{4}$, which are unequal as long as $4b \neq 3c$. Thus, $2b = a + c$, meaning $a, b, c$ are in A.P.

---

## 3. Transformation of Axes

Sometimes an equation looks complicated only because the coordinate axes are poorly placed. **Transforming the axes** means keeping the curve fixed in the plane and changing the coordinate grid either by shifting the origin, rotating the axes, or both.

### Shifting of Origin Without Rotation of Axes

Suppose the origin $O(0, 0)$ is shifted to a new point $O'(\alpha, \beta)$ while keeping the new axes $O'X'$ and $O'Y'$ parallel to the original axes $OX$ and $OY$.

![Translation of Cartesian coordinate axes from origin O to a shifted origin O' with parallel axes](content/jee/mathematics/area-under-curves/assets/axis-translation.webp)
*Figure: Shifting the origin without rotating the axes keeps the new axes parallel to the original ones.*

If a point $P$ has coordinates $(x, y)$ in the old system and $(x', y')$ in the new system, then its horizontal and vertical distances from $O$ equal the shift plus its distances from $O'$:

$$
x = x' + \alpha, \qquad y = y' + \beta \qquad \Longleftrightarrow \qquad x' = x - \alpha, \qquad y' = y - \beta
$$

To obtain the **new equation of a curve** after shifting the origin to $(\alpha, \beta)$, substitute $x' + \alpha$ in place of $x$ and $y' + \beta$ in place of $y$ (and then drop the primes if writing in standard $(x, y)$ notation).

### Rotation of Axes Without Shifting the Origin

Suppose the origin $O$ stays fixed, and the axes $OX$ and $OY$ are rotated **anticlockwise** by an angle $\theta$ to new positions $OX'$ and $OY'$ (so $\angle X'OX = \angle YOY' = \theta$).

![Geometric diagram showing original blue axes and rotated red axes by an angle around the origin](assets/axis-rotation.webp)
*Figure: Rotating the coordinate axes anticlockwise around the origin relates old coordinates (x, y) to new coordinates (x', y').*

If $P$ has old coordinates $(x, y)$ and new coordinates $(x', y')$, projecting $x'$ and $y'$ onto the old axes gives:

$$
x = x'\cos\theta - y'\sin\theta, \qquad y = x'\sin\theta + y'\cos\theta
$$

Solving these two equations for $x'$ and $y'$ gives the inverse transformation:

$$
x' = x\cos\theta + y\sin\theta, \qquad y' = -x\sin\theta + y\cos\theta
$$

You can read both sets of formulas directly from this **Rotation Reference Table**:

| | Old $x$ ($\downarrow$) | Old $y$ ($\downarrow$) |
| :--- | :--- | :--- |
| **New $x'$ ($\rightarrow$)** | $\cos\theta$ | $\sin\theta$ |
| **New $y'$ ($\rightarrow$)** | $-\sin\theta$ | $\cos\theta$ |

- **Reading across a row** gives the new coordinates: $x' = x\cos\theta + y\sin\theta$ and $y' = -x\sin\theta + y\cos\theta$.
- **Reading down a column** gives the old coordinates: $x = x'\cos\theta - y'\sin\theta$ and $y = x'\sin\theta + y'\cos\theta$.

### Example 6: Shifting the Origin for a Straight Line (Easy)

Find the new equation of the line $3x - 4y + 7 = 0$ when the origin is shifted to $(1, -2)$ without rotating the axes.

**Idea / Strategy:** Substitute $x = x' + 1$ and $y = y' - 2$ directly into the equation.

**Step 1: Apply the shift formulas.**

With $(\alpha, \beta) = (1, -2)$, we have $x = x' + 1$ and $y = y' - 2$.

**Step 2: Substitute and simplify.**

$$
3(x' + 1) - 4(y' - 2) + 7 = 0
$$

$$
3x' + 3 - 4y' + 8 + 7 = 0 \implies 3x' - 4y' + 18 = 0
$$

In the new coordinate system, the equation of the line is $3x - 4y + 18 = 0$.

### Example 7: Rotating Axes for a Point (Medium)

If the coordinate axes are rotated anticlockwise through an angle of $30^\circ$ about the origin, find the new coordinates of the point $(2, 2\sqrt{3})$.

**Idea / Strategy:** Use the inverse rotation formulas $x' = x\cos\theta + y\sin\theta$ and $y' = -x\sin\theta + y\cos\theta$ with $\theta = 30^\circ$.

**Step 1: Evaluate $\cos 30^\circ$ and $\sin 30^\circ$.**

$$
\cos 30^\circ = \frac{\sqrt{3}}{2}, \qquad \sin 30^\circ = \frac{1}{2}
$$

**Step 2: Compute $x'$ and $y'$.**

$$
x' = 2\left(\frac{\sqrt{3}}{2}\right) + 2\sqrt{3}\left(\frac{1}{2}\right) = \sqrt{3} + \sqrt{3} = 2\sqrt{3}
$$

$$
y' = -2\left(\frac{1}{2}\right) + 2\sqrt{3}\left(\frac{\sqrt{3}}{2}\right) = -1 + 3 = 2
$$

The new coordinates are $(2\sqrt{3}, 2)$. *(Check: $x^2 + y^2 = 4 + 12 = 16$ and $(x')^2 + (y')^2 = 12 + 4 = 16$, so distance from the origin is preserved!)*

### Example 8: Finding the Rotation Angle to Eliminate the $xy$-Term (JEE Level)

Through what angle should the axes be rotated so that the equation $9x^2 - 2\sqrt{3}xy + 7y^2 = 10$ may be changed to $3x^2 + 5y^2 = 5$?

**Idea / Strategy:** Substitute $x = x'\cos\theta - y'\sin\theta$ and $y = x'\sin\theta + y'\cos\theta$ into the original equation, collect the $x'y'$ term, and set its coefficient to zero (since $3x^2 + 5y^2 = 5$ has no $xy$-term). Then verify that the $(x')^2$ and $(y')^2$ coefficients match $3$ and $5$ after dividing by $2$.

**Step 1: Substitute the rotation formulas.**

Replacing $(x, y)$ by $(x'\cos\theta - y'\sin\theta,\; x'\sin\theta + y'\cos\theta)$:

$$
9(x'\cos\theta - y'\sin\theta)^2 - 2\sqrt{3}(x'\cos\theta - y'\sin\theta)(x'\sin\theta + y'\cos\theta) + 7(x'\sin\theta + y'\cos\theta)^2 = 10
$$

**Step 2: Collect coefficients of $(x')^2$, $2x'y'$, and $(y')^2$.**

$$
(x')^2(9\cos^2\theta - 2\sqrt{3}\sin\theta\cos\theta + 7\sin^2\theta) + 2x'y'(-9\sin\theta\cos\theta - \sqrt{3}\cos 2\theta + 7\sin\theta\cos\theta) + (y')^2(9\sin^2\theta + 2\sqrt{3}\sin\theta\cos\theta + 7\cos^2\theta) = 10
$$

*(Here we used $\cos^2\theta - \sin^2\theta = \cos 2\theta$ in the $2x'y'$ term.)*

**Step 3: Equate the $x'y'$ coefficient to zero.**

$$
-9\sin\theta\cos\theta - \sqrt{3}\cos 2\theta + 7\sin\theta\cos\theta = 0
$$

$$
-2\sin\theta\cos\theta - \sqrt{3}\cos 2\theta = 0 \implies \sin 2\theta = -\sqrt{3}\cos 2\theta
$$

$$
\tan 2\theta = -\sqrt{3} = \tan(180^\circ - 60^\circ) = \tan 120^\circ
$$

$$
2\theta = 120^\circ \implies \theta = 60^\circ
$$

**Step 4: Verify the $(x')^2$ and $(y')^2$ coefficients at $\theta = 60^\circ$.**

At $\theta = 60^\circ$, $\cos 60^\circ = \frac{1}{2}$ and $\sin 60^\circ = \frac{\sqrt{3}}{2}$:

- Coefficient of $(x')^2$: $9\left(\frac{1}{4}\right) - 2\sqrt{3}\left(\frac{\sqrt{3}}{4}\right) + 7\left(\frac{3}{4}\right) = \frac{9 - 6 + 21}{4} = 6$
- Coefficient of $(y')^2$: $9\left(\frac{3}{4}\right) + 2\sqrt{3}\left(\frac{\sqrt{3}}{4}\right) + 7\left(\frac{1}{4}\right) = \frac{27 + 6 + 7}{4} = 10$

Thus the equation becomes $6(x')^2 + 10(y')^2 = 10$, which divides by $2$ to give $3(x')^2 + 5(y')^2 = 5$, confirming $\theta = 60^\circ$.

---

## 4. Family of Lines

### Intuition and Formula

Suppose two lines $P \equiv a_1x + b_1y + c_1 = 0$ and $Q \equiv a_2x + b_2y + c_2 = 0$ intersect at a point $A(x_0, y_0)$. Because $A$ lies on both lines, we have $P(x_0, y_0) = 0$ and $Q(x_0, y_0) = 0$.

Now consider the linear equation:

$$
P + \lambda Q = 0 \quad \text{or} \quad (a_1x + b_1y + c_1) + \lambda(a_2x + b_2y + c_2) = 0
$$

where $\lambda \in \mathbb{R}$ is any real parameter. At $A(x_0, y_0)$, the left-hand side is $0 + \lambda(0) = 0$, so **every line in this family passes through the intersection of $P = 0$ and $Q = 0$**. Conversely, any line through their intersection (except $Q = 0$ itself) can be written in this form for a unique value of $\lambda$, which is found using the extra condition given in the problem.

### Example 9: Line Through Intersection Perpendicular to a Given Line (Easy)

Find the straight line passing through the point of intersection of the lines $3x - 2y - 12 = 0$ and $x + 5y + 13 = 0$, and perpendicular to the first line.

**Idea / Strategy:** Solve using the family of lines $P + \lambda Q = 0$ and match the slope to $-\frac{2}{3}$ (perpendicular to $3x - 2y - 12 = 0$, which has slope $\frac{3}{2}$). We also show the direct intersection method for comparison.

**Method I (Direct Intersection):**

Solving $3x - 2y = 12$ and $x + 5y = -13$ gives $x = 2, y = -3$, so the intersection is $(2, -3)$. The required slope is $-\frac{2}{3}$, giving:

$$
y + 3 = -\frac{2}{3}(x - 2) \implies 2x + 3y + 5 = 0
$$

**Method II (Family of Lines):**

**Step 1: Write the family of lines.**

$$
(3x - 2y - 12) + \lambda(x + 5y + 13) = 0
$$

$$
(3 + \lambda)x - (2 - 5\lambda)y + (13\lambda - 12) = 0
$$

**Step 2: Apply the perpendicularity condition.**

The slope of this line is $\frac{3 + \lambda}{2 - 5\lambda}$. Since it must equal $-\frac{2}{3}$:

$$
\frac{3 + \lambda}{2 - 5\lambda} = -\frac{2}{3} \implies 9 + 3\lambda = -4 + 10\lambda \implies 7\lambda = 13 \implies \lambda = \frac{13}{7}
$$

**Step 3: Substitute $\lambda = \frac{13}{7}$.**

$$
7(3x - 2y - 12) + 13(x + 5y + 13) = 0 \implies 34x + 51y + 85 = 0 \implies 2x + 3y + 5 = 0
$$

### Example 10: Finding a Fixed Point from a Linear Condition on Coefficients (Medium)

If $3a + 2b + 5c = 0$, prove that the set of lines $ax + by + c = 0$ passes through a fixed point, and find the coordinates of that point.

**Idea / Strategy:** Eliminate $c$ using $3a + 2b + 5c = 0$ so the line equation separates into the form $L_1 + \lambda L_2 = 0$, or divide the condition by $5$ and compare directly with $ax + by + c = 0$.

**Step 1: Eliminate $c$.**

From $3a + 2b + 5c = 0$, we have $c = -\frac{1}{5}(3a + 2b)$. Substituting into $ax + by + c = 0$:

$$
ax + by - \frac{1}{5}(3a + 2b) = 0
$$

**Step 2: Group terms by $a$ and $b$.**

$$
a\left(x - \frac{3}{5}\right) + b\left(y - \frac{2}{5}\right) = 0
$$

Assuming $a \neq 0$, dividing by $a$ gives:

$$
\left(x - \frac{3}{5}\right) + \frac{b}{a}\left(y - \frac{2}{5}\right) = 0
$$

This is of the form $L_1 + \lambda L_2 = 0$, which passes through the intersection of $x - \frac{3}{5} = 0$ and $y - \frac{2}{5} = 0$ for all real values of $a$ and $b$ (when $a = 0$, $b \neq 0$ gives $y = \frac{2}{5}$, which also passes through this point).

*(Quick shortcut: Dividing $3a + 2b + 5c = 0$ by $5$ gives $\frac{3}{5}a + \frac{2}{5}b + c = 0$. Comparing with $ax + by + c = 0$, the point $\left(\frac{3}{5}, \frac{2}{5}\right)$ always satisfies the line!)*

### Example 11: Trigonometric Family of Lines Passing Through a Fixed Point (JEE Level)

Prove that each member of the family of straight lines

$$(3\sin\theta + 4\cos\theta)x + (2\sin\theta - 7\cos\theta)y + (\sin\theta + 2\cos\theta) = 0$$

where $\theta$ is a parameter, passes through a fixed point, and find its coordinates.

**Idea / Strategy:** Regroup the equation by $\sin\theta$ and $\cos\theta$ instead of $x$ and $y$. Dividing by $\cos\theta$ turns $\tan\theta$ into the parameter $\lambda$ of a family $L_1 + \lambda L_2 = 0$.

**Step 1: Regroup by $\sin\theta$ and $\cos\theta$.**

$$
(3x + 2y + 1)\sin\theta + (4x - 7y + 2)\cos\theta = 0
$$

**Step 2: Express in the form $L_1 + \lambda L_2 = 0$.**

When $\cos\theta \neq 0$, divide by $\cos\theta$:

$$
(4x - 7y + 2) + \tan\theta(3x + 2y + 1) = 0
$$

This is of the form $L_1 + \lambda L_2 = 0$ with $\lambda = \tan\theta$. (When $\cos\theta = 0$, $\sin\theta = \pm 1$, which gives $3x + 2y + 1 = 0$, also passing through the same intersection point.)

**Step 3: Solve $4x - 7y + 2 = 0$ and $3x + 2y + 1 = 0$.**

Multiply the first equation by $2$ and the second by $7$:

$$
8x - 14y + 4 = 0
$$

$$
21x + 14y + 7 = 0
$$

Adding both equations gives:

$$
29x + 11 = 0 \implies x = -\frac{11}{29}
$$

Substitute $x = -\frac{11}{29}$ into $3x + 2y + 1 = 0$:

$$
3\left(-\frac{11}{29}\right) + 2y + 1 = 0 \implies 2y = \frac{33}{29} - 1 = \frac{4}{29} \implies y = \frac{2}{29}
$$

Hence, every member of the family passes through the fixed point $\left(-\frac{11}{29}, \frac{2}{29}\right)$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Lines making angle $\alpha$ with $y = mx + c$** | $y - y_1 = \frac{m \pm \tan\alpha}{1 \mp m\tan\alpha}(x - x_1)$ | If $1 \mp m\tan\alpha = 0$, line is vertical: $x = x_1$ |
| **Concurrency (Determinant)** | $\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$ | Must also verify lines are not all parallel |
| **Concurrency (Linear Combination)** | $lL_1 + mL_2 + nL_3 = 0$ identically | $l, m, n$ not all zero simultaneously |
| **Shifting Origin to $(\alpha, \beta)$** | $x = x' + \alpha$, $y = y' + \beta$ | Axes remain parallel ($x' = x - \alpha$, $y' = y - \beta$) |
| **Rotation of Axes by $\theta$ (Anticlockwise)** | $x = x'\cos\theta - y'\sin\theta$, $y = x'\sin\theta + y'\cos\theta$ | Origin fixed; inverse: $x' = x\cos\theta + y\sin\theta$, $y' = -x\sin\theta + y\cos\theta$ |
| **Family of Lines** | $P + \lambda Q = 0$ | $\lambda \in \mathbb{R}$; passes through intersection of $P = 0$ and $Q = 0$ (excludes $Q = 0$) |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Assuming $\Delta = 0$ always means concurrent** | Concluding three lines are concurrent as soon as $\Delta = 0$. | Always check if $a_1b_2 - a_2b_1 \neq 0$ for at least one pair; parallel lines also give $\Delta = 0$. |
| **Missing the vertical line in angle-with-a-line** | Only solving $y - y_1 = m_{\text{new}}(x - x_1)$ and discarding a branch when the denominator is $0$. | Recognize that $1 \mp m\tan\alpha = 0$ corresponds to $\theta \pm \alpha = 90^\circ$, giving the vertical line $x = x_1$. |
| **Sign swap in rotation/translation** | Writing $x = x' - \alpha$ when shifting origin to $(\alpha, \beta)$, or swapping $-\sin\theta$ in rotation. | Use $x = x' + \alpha$ for translation, and use the 2x2 Rotation Reference Table (read across for $x', y'$; read down for $x, y$). |
| **Forgetting $Q = 0$ in $P + \lambda Q = 0$** | Assuming $P + \lambda Q = 0$ represents *every* line through the intersection for finite $\lambda \in \mathbb{R}$. | Remember that $Q = 0$ itself corresponds to $\lambda \to \infty$; if needed, use $\mu P + \lambda Q = 0$. |

---

## Quick Check (Try It Yourself)

**1.** Find the equations of the straight lines passing through $(1, 2)$ and making an angle of $45^\circ$ with the line $x - y + 3 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

The given line $x - y + 3 = 0$ has slope $m = 1$, and $\tan 45^\circ = 1$.

- **Upper sign ($+$):** Denominator $1 - m\tan 45^\circ = 1 - 1 = 0$, so the slope is undefined and the line is vertical through $(1, 2)$: $x = 1$.
- **Lower sign ($-$):** Slope is $\frac{1 - 1}{1 + 1} = 0$, so the line is horizontal through $(1, 2)$: $y = 2$.

Thus, the two lines are $x = 1$ and $y = 2$.

</details>

**2.** Find the value of $k$ for which the three lines $x + y = 2$, $2x - y = 1$, and $kx + 3y = 5$ are concurrent.

<details>
<summary>Show Answer & Explanation</summary>

Adding $x + y = 2$ and $2x - y = 1$ gives $3x = 3 \implies x = 1$, and substituting back gives $y = 1$. Since the first two lines are not parallel, the third line must pass through $(1, 1)$:

$$k(1) + 3(1) = 5 \implies k = 2$$

</details>

**3.** Find the coordinates of the fixed point through which every member of the family $(1 + 2\lambda)x + (2 - \lambda)y + (3 + \lambda) = 0$ passes for all $\lambda \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

Regroup the equation in the form $P + \lambda Q = 0$:

$$(x + 2y + 3) + \lambda(2x - y + 1) = 0$$

Every member passes through the intersection of $x + 2y + 3 = 0$ and $2x - y + 1 = 0$. From the second equation, $y = 2x + 1$. Substituting into the first:

$$x + 2(2x + 1) + 3 = 0 \implies 5x + 5 = 0 \implies x = -1$$

Then $y = 2(-1) + 1 = -1$. The fixed point is $(-1, -1)$.

</details>

