## Introduction

In any triangle $ABC$, the three interior angles $A$, $B$, and $C$ are not independent they are locked together by the geometric constraint $A + B + C = \pi$ (or $180^\circ$). Because of this single relation, expressions involving all three angles often collapse into remarkably clean products or constants. These relationships are called **conditional identities** because they hold *only* when the condition $A + B + C = \pi$ (or a specified angle sum) is satisfied.

![Visual proof that the three interior angles of a triangle sum to 180 degrees or pi radians](assets/triangle-angle-sum.webp)
*Figure: Geometric proof showing why the three interior angles of a triangle always sum to pi radians.*

**Intuition:** Think of walking around the perimeter of a triangle. At the three corners, your interior turns $A$, $B$, and $C$ must always add up to a straight angle $\pi$. That means once you know any two angles, the third angle is completely determined ($C = \pi - (A + B)$). In trigonometry, this lets us eliminate the sum of two angles in favor of the third angle, turning messy three-term sums into compact factorized expressions.

**Prerequisites:** Before starting, make sure you are comfortable with:
- Allied angle reductions ($\sin(\pi - \theta) = \sin\theta$, $\cos(\pi - \theta) = -\cos\theta$, etc.)
- Sum-to-product formulas ($\sin X + \sin Y$, $\cos X + \cos Y$, $\cos X - \cos Y$)
- Double-angle and half-angle identities ($\sin 2\theta = 2\sin\theta\cos\theta$, $\cos 2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1$)

---

## Basic Conditional Identities in a Triangle

When $A + B + C = \pi$, we can express $A + B$ as $\pi - C$, $2A + 2B$ as $2\pi - 2C$, and $\frac{A+B}{2}$ as $\frac{\pi}{2} - \frac{C}{2}$. Applying standard allied-angle rules gives the nine foundational conditional identities:

![Triangle with interior angles A, B, C and opposite sides a, b, c](assets/triangle-angles-abc.webp)
*Figure: Standard triangle labeling with interior angles A, B, C and opposite sides a, b, c.*

1. $\sin(A + B) = \sin(\pi - C) = \sin C$
2. $\cos(A + B) = \cos(\pi - C) = -\cos C$
3. $\tan(A + B) = \tan(\pi - C) = -\tan C$ (for $C \neq \frac{\pi}{2}$)
4. $\sin(2A + 2B) = \sin(2\pi - 2C) = -\sin 2C$
5. $\cos(2A + 2B) = \cos(2\pi - 2C) = \cos 2C$
6. $\tan(2A + 2B) = \tan(2\pi - 2C) = -\tan 2C$ (for $2C \neq \frac{\pi}{2}, \frac{3\pi}{2}$)
7. $\sin\left(\frac{A + B}{2}\right) = \sin\left(\frac{\pi - C}{2}\right) = \cos\frac{C}{2}$
8. $\cos\left(\frac{A + B}{2}\right) = \cos\left(\frac{\pi - C}{2}\right) = \sin\frac{C}{2}$
9. $\tan\left(\frac{A + B}{2}\right) = \tan\left(\frac{\pi - C}{2}\right) = \cot\frac{C}{2}$

Notice the pattern: for single-angle sums ($A + B$), $\sin$ keeps its sign while $\cos$ and $\tan$ flip sign. For half-angle sums ($\frac{A+B}{2}$), every ratio switches to its co-ratio ($\sin \leftrightarrow \cos$, $\tan \leftrightarrow \cot$) and stays positive because $\frac{A+B}{2} \in \left(0, \frac{\pi}{2}\right)$ is always acute.

### Example 1: Finding Angle C from Coupled Sine-Cosine Equations

In $\triangle ABC$, if $3\sin A + 4\cos B = 6$ and $3\cos A + 4\sin B = 1$, find $\angle C$.

**Idea / Strategy:** Square and add both equations to eliminate individual angles and create $\sin(A + B)$, then use $\sin(A + B) = \sin C$ and check triangle validity to reject any extraneous root.

1. Square both given equations:

$$
(3\sin A + 4\cos B)^2 = 36 \implies 9\sin^2 A + 16\cos^2 B + 24\sin A \cos B = 36
$$

$$
(3\cos A + 4\sin B)^2 = 1 \implies 9\cos^2 A + 16\sin^2 B + 24\cos A \sin B = 1
$$

2. Add the two equations together and use $\sin^2\theta + \cos^2\theta = 1$:

$$
9(\sin^2 A + \cos^2 A) + 16(\cos^2 B + \sin^2 B) + 24(\sin A \cos B + \cos A \sin B) = 37
$$

$$
9 + 16 + 24\sin(A + B) = 37
$$

3. Simplify to find $\sin(A + B)$:

$$
24\sin(A + B) = 12 \implies \sin(A + B) = \frac{1}{2}
$$

4. Since $A + B + C = \pi$, we have $\sin(A + B) = \sin C = \frac{1}{2}$, which gives $C = 30^\circ$ or $C = 150^\circ$.

5. **Domain / Validity Check:** If $C = 150^\circ$, then $A + B = 30^\circ$, so $A < 30^\circ$. This implies $\sin A < \frac{1}{2}$, so $3\sin A < 1.5$. Since $\cos B \le 1$, we would have $3\sin A + 4\cos B < 1.5 + 4 = 5.5 < 6$, which contradicts $3\sin A + 4\cos B = 6$.

Therefore, $C = 150^\circ$ is rejected, and $\angle C = 30^\circ$.

### Example 2: Finding Angle C from a Symmetric Sine Relation

In any $\triangle ABC$, if $(\sin A + \sin B + \sin C)(\sin A + \sin B - \sin C) = 3\sin A \sin B$, find $\angle C$.

**Idea / Strategy:** Expand using $(x+y)(x-y) = x^2 - y^2$, rewrite $\sin^2 A - \sin^2 C$ as $\sin(A+C)\sin(A-C)$, and use $A + C = \pi - B$ to factor out $\sin B$.

1. Apply the difference of squares on the left-hand side:

$$
(\sin A + \sin B)^2 - \sin^2 C = 3\sin A \sin B
$$

$$
\sin^2 A + \sin^2 B + 2\sin A \sin B - \sin^2 C = 3\sin A \sin B
$$

2. Rearrange to isolate $\sin^2 A - \sin^2 C$:

$$
\sin^2 A - \sin^2 C + \sin^2 B = \sin A \sin B
$$

3. Use the identity $\sin^2 A - \sin^2 C = \sin(A + C)\sin(A - C)$, and substitute $\sin(A + C) = \sin B$:

$$
\sin B \sin(A - C) + \sin^2 B = \sin A \sin B
$$

4. Since $B \in (0, \pi)$, we have $\sin B \neq 0$, so we can divide both sides by $\sin B$:

$$
\sin(A - C) + \sin B = \sin A
$$

5. Replace $\sin B$ with $\sin(A + C)$:

$$
\sin(A - C) + \sin(A + C) = \sin A
$$

$$
2\sin A \cos C = \sin A
$$

6. Since $A \in (0, \pi)$, $\sin A \neq 0$. Dividing by $2\sin A$ gives:

$$
\cos C = \frac{1}{2} \implies C = 60^\circ
$$

---

## Standard Sine and Cosine Sum Identities in a Triangle

To convert a three-angle sum of sines or cosines into a product, always follow a **three-step rhythm**:
1. Group the first two terms and apply a sum-to-product formula.
2. Convert the third term using a double-angle or half-angle formula so it shares a common factor with the grouped terms.
3. Factor out the common term, replace the remaining angle using $A + B + C = \pi$, and apply sum-to-product one more time.

### Identity 1: $\sin 2A + \sin 2B + \sin 2C = 4\sin A \sin B \sin C$

**Proof:**

1. Group $\sin 2A + \sin 2B$ and expand $\sin 2C = 2\sin C \cos C$:

$$
\text{LHS} = 2\sin(A + B)\cos(A - B) + 2\sin C \cos C
$$

2. Use $\sin(A + B) = \sin C$ and factor out $2\sin C$:

$$
= 2\sin C\bigl[\cos(A - B) + \cos C\bigr]
$$

3. Replace $\cos C$ with $-\cos(A + B)$:

$$
= 2\sin C\bigl[\cos(A - B) - \cos(A + B)\bigr]
$$

4. Use $\cos(A - B) - \cos(A + B) = 2\sin A \sin B$:

$$
= 2\sin C(2\sin A \sin B) = 4\sin A \sin B \sin C
$$

### Identity 2: $\cos 2A + \cos 2B + \cos 2C = -1 - 4\cos A \cos B \cos C$

**Proof:**

1. Group $\cos 2A + \cos 2B$ and expand $\cos 2C = 2\cos^2 C - 1$:

$$
\text{LHS} = 2\cos(A + B)\cos(A - B) + 2\cos^2 C - 1
$$

2. Use $\cos(A + B) = -\cos C$ and factor out $-2\cos C$:

$$
= -1 - 2\cos C\bigl[\cos(A - B) - \cos C\bigr]
$$

3. Replace $-\cos C$ with $\cos(A + B)$:

$$
= -1 - 2\cos C\bigl[\cos(A - B) + \cos(A + B)\bigr]
$$

4. Use $\cos(A - B) + \cos(A + B) = 2\cos A \cos B$:

$$
= -1 - 4\cos A \cos B \cos C
$$

### Identity 3: $\sin A + \sin B + \sin C = 4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}$

**Proof:**

1. Group $\sin A + \sin B$ and write $\sin C = 2\sin\frac{C}{2}\cos\frac{C}{2}$:

$$
\text{LHS} = 2\sin\left(\frac{A + B}{2}\right)\cos\left(\frac{A - B}{2}\right) + 2\sin\frac{C}{2}\cos\frac{C}{2}
$$

2. Substitute $\sin\left(\frac{A + B}{2}\right) = \cos\frac{C}{2}$ and factor out $2\cos\frac{C}{2}$:

$$
= 2\cos\frac{C}{2}\left[\cos\left(\frac{A - B}{2}\right) + \sin\frac{C}{2}\right]
$$

3. Replace $\sin\frac{C}{2}$ with $\cos\left(\frac{A + B}{2}\right)$:

$$
= 2\cos\frac{C}{2}\left[\cos\left(\frac{A - B}{2}\right) + \cos\left(\frac{A + B}{2}\right)\right]
$$

4. Apply $\cos X + \cos Y = 2\cos\frac{X+Y}{2}\cos\frac{X-Y}{2}$:

$$
= 2\cos\frac{C}{2}\left(2\cos\frac{A}{2}\cos\frac{B}{2}\right) = 4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}
$$

### Identity 4: $\cos A + \cos B + \cos C = 1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$

**Proof:**

1. Group $\cos A + \cos B$ and write $\cos C = 1 - 2\sin^2\frac{C}{2}$:

$$
\text{LHS} = 2\cos\left(\frac{A + B}{2}\right)\cos\left(\frac{A - B}{2}\right) + 1 - 2\sin^2\frac{C}{2}
$$

2. Substitute $\cos\left(\frac{A + B}{2}\right) = \sin\frac{C}{2}$ and factor out $2\sin\frac{C}{2}$:

$$
= 1 + 2\sin\frac{C}{2}\left[\cos\left(\frac{A - B}{2}\right) - \sin\frac{C}{2}\right]
$$

3. Replace $\sin\frac{C}{2}$ with $\cos\left(\frac{A + B}{2}\right)$:

$$
= 1 + 2\sin\frac{C}{2}\left[\cos\left(\frac{A - B}{2}\right) - \cos\left(\frac{A + B}{2}\right)\right]
$$

4. Use $\cos\left(\frac{A - B}{2}\right) - \cos\left(\frac{A + B}{2}\right) = 2\sin\frac{A}{2}\sin\frac{B}{2}$:

$$
= 1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}
$$

### Example 3: Sum of Sines of $(B + C - A)$, $(C + A - B)$, and $(A + B - C)$

If $A + B + C = \pi$, prove that $\sin(B + C - A) + \sin(C + A - B) + \sin(A + B - C) = 4\sin A \sin B \sin C$.

**Idea / Strategy:** Use $A + B + C = \pi$ to rewrite $B + C - A$ as $\pi - 2A$ (and similarly for the other two terms), reducing the problem to Identity 1.

1. Substitute $B + C = \pi - A$, $C + A = \pi - B$, and $A + B = \pi - C$:

$$
\text{LHS} = \sin(\pi - 2A) + \sin(\pi - 2B) + \sin(\pi - 2C)
$$

2. Since $\sin(\pi - \theta) = \sin\theta$:

$$
= \sin 2A + \sin 2B + \sin 2C
$$

3. Group the first two terms and expand $\sin 2C = 2\sin C \cos C$:

$$
= 2\sin(A + B)\cos(A - B) + 2\sin C \cos C
$$

4. Replace $\sin(A + B) = \sin C$ and $\cos C = -\cos(A + B)$:

$$
= 2\sin C\bigl[\cos(A - B) + \cos(\pi - (A + B))\bigr]
$$

$$
= 2\sin C\bigl[\cos(A - B) - \cos(A + B)\bigr] = 4\sin A \sin B \sin C
$$

### Example 4: Difference of Squared Sines in a Triangle

If $A + B + C = \pi$, prove that $\sin^2 A + \sin^2 B - \sin^2 C = 2\sin A \sin B \cos C$.

**Idea / Strategy:** Apply $\sin^2 B - \sin^2 C = \sin(B + C)\sin(B - C)$ so $\sin(B + C) = \sin A$ becomes a common factor.

1. Group the last two terms using $\sin^2 X - \sin^2 Y = \sin(X + Y)\sin(X - Y)$:

$$
\text{LHS} = \sin^2 A + \sin(B + C)\sin(B - C)
$$

2. Since $B + C = \pi - A$, we have $\sin(B + C) = \sin A$:

$$
= \sin^2 A + \sin A \sin(B - C) = \sin A\bigl[\sin A + \sin(B - C)\bigr]
$$

3. Replace the remaining $\sin A$ inside the bracket with $\sin(B + C)$:

$$
= \sin A\bigl[\sin(B + C) + \sin(B - C)\bigr]
$$

4. Use $\sin(B + C) + \sin(B - C) = 2\sin B \cos C$:

$$
= \sin A(2\sin B \cos C) = 2\sin A \sin B \cos C
$$

### Example 5: Half-Angle Squared Sine Identity

If $A + B + C = \pi$, prove that $\sin^2\frac{A}{2} + \sin^2\frac{B}{2} - \sin^2\frac{C}{2} = 1 - 2\cos\frac{A}{2}\cos\frac{B}{2}\sin\frac{C}{2}$.

**Idea / Strategy:** Use $\sin^2\frac{B}{2} - \sin^2\frac{C}{2} = \sin\left(\frac{B+C}{2}\right)\sin\left(\frac{B-C}{2}\right)$, rewrite $\sin^2\frac{A}{2} = 1 - \cos^2\frac{A}{2}$, and factor out $\cos\frac{A}{2}$.

1. Apply $\sin^2 X - \sin^2 Y = \sin(X + Y)\sin(X - Y)$ to the last two terms:

$$
\text{LHS} = \sin^2\frac{A}{2} + \sin\left(\frac{B + C}{2}\right)\sin\left(\frac{B - C}{2}\right)
$$

2. Rewrite $\sin^2\frac{A}{2} = 1 - \cos^2\frac{A}{2}$ and substitute $\sin\left(\frac{B + C}{2}\right) = \cos\frac{A}{2}$:

$$
= 1 - \cos^2\frac{A}{2} + \cos\frac{A}{2}\sin\left(\frac{B - C}{2}\right)
$$

3. Factor out $-\cos\frac{A}{2}$:

$$
= 1 - \cos\frac{A}{2}\left[\cos\frac{A}{2} - \sin\left(\frac{B - C}{2}\right)\right]
$$

4. Replace $\cos\frac{A}{2}$ inside the bracket with $\sin\left(\frac{B + C}{2}\right)$:

$$
= 1 - \cos\frac{A}{2}\left[\sin\left(\frac{B + C}{2}\right) - \sin\left(\frac{B - C}{2}\right)\right]
$$

5. Use $\sin(X + Y) - \sin(X - Y) = 2\cos X \sin Y$:

$$
= 1 - 2\cos\frac{A}{2}\cos\frac{B}{2}\sin\frac{C}{2}
$$

### Example 6: Ratio of Double-Angle to Single-Angle Sine Sums

If $A + B + C = \pi$, find the value of $\frac{\sin 2A + \sin 2B + \sin 2C}{\sin A + \sin B + \sin C}$.

**Idea / Strategy:** Substitute the standard triangle identities for both numerator and denominator, then expand $\sin A = 2\sin\frac{A}{2}\cos\frac{A}{2}$ (and similarly for $B$ and $C$) to cancel the cosine factors.

1. Apply Identity 1 to the numerator and Identity 3 to the denominator:

$$
\frac{\sin 2A + \sin 2B + \sin 2C}{\sin A + \sin B + \sin C} = \frac{4\sin A \sin B \sin C}{4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}}
$$

2. Expand each $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ in the numerator:

$$
= \frac{4\left(2\sin\frac{A}{2}\cos\frac{A}{2}\right)\left(2\sin\frac{B}{2}\cos\frac{B}{2}\right)\left(2\sin\frac{C}{2}\cos\frac{C}{2}\right)}{4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}}
$$

3. Since $A, B, C \in (0, \pi)$, $\frac{A}{2}, \frac{B}{2}, \frac{C}{2} \in \left(0, \frac{\pi}{2}\right)$, so $\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2} \neq 0$. Canceling the common factors leaves:

$$
= 8\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}
$$

### Example 7: Conditional Identity When $A + B + C = \frac{3\pi}{2}$

If $A + B + C = \frac{3\pi}{2}$, then $\cos 2A + \cos 2B + \cos 2C$ is equal to:
(A) $1 - 4\cos A \cos B \cos C$
(B) $4\sin A \sin B \sin C$
(C) $1 + 2\cos A \cos B \cos C$
(D) $1 - 4\sin A \sin B \sin C$

**Idea / Strategy:** Do not blindly use the $A + B + C = \pi$ formula! Follow the same grouping method using $A + B = \frac{3\pi}{2} - C$, where $\cos\left(\frac{3\pi}{2} - C\right) = -\sin C$.

1. Group $\cos 2A + \cos 2B$ and substitute $\cos 2C = 1 - 2\sin^2 C$:

$$
\cos 2A + \cos 2B + \cos 2C = 2\cos(A + B)\cos(A - B) + 1 - 2\sin^2 C
$$

2. Substitute $A + B = \frac{3\pi}{2} - C$, noting that $\cos\left(\frac{3\pi}{2} - C\right) = -\sin C$:

$$
= 2\cos\left(\frac{3\pi}{2} - C\right)\cos(A - B) + 1 - 2\sin^2 C
$$

$$
= -2\sin C \cos(A - B) + 1 - 2\sin^2 C = 1 - 2\sin C\bigl[\cos(A - B) + \sin C\bigr]
$$

3. Replace $\sin C$ inside the bracket using $C = \frac{3\pi}{2} - (A + B)$, where $\sin\left(\frac{3\pi}{2} - (A + B)\right) = -\cos(A + B)$:

$$
= 1 - 2\sin C\bigl[\cos(A - B) - \cos(A + B)\bigr]
$$

4. Simplify using $\cos(A - B) - \cos(A + B) = 2\sin A \sin B$:

$$
= 1 - 4\sin A \sin B \sin C
$$

Hence, option **(D)** is correct.

---

## Tangent and Cotangent Conditional Identities

When $A + B + C = \pi$, tangent and cotangent identities come directly from expanding $\tan(A + B) = \tan(\pi - C) = -\tan C$ rather than sum-to-product formulas.

### Identity 5: $\tan A + \tan B + \tan C = \tan A \tan B \tan C$

**Domain Check:** None of $A, B, C$ can be $\frac{\pi}{2}$ (a right-angled triangle has $\tan\frac{\pi}{2}$ undefined).

**Proof:**

1. Start with $A + B = \pi - C$ and take $\tan$ on both sides:

$$
\tan(A + B) = \tan(\pi - C) = -\tan C
$$

2. Expand $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B}$:

$$
\frac{\tan A + \tan B}{1 - \tan A \tan B} = -\tan C
$$

3. Cross-multiply and rearrange:

$$
\tan A + \tan B = -\tan C + \tan A \tan B \tan C
$$

$$
\tan A + \tan B + \tan C = \tan A \tan B \tan C
$$

### Identity 6: $\cot A \cot B + \cot B \cot C + \cot C \cot A = 1$

**Proof:**

1. Divide both sides of $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ by $\tan A \tan B \tan C$ (assuming $A, B, C \neq \frac{\pi}{2}$):

$$
\frac{1}{\tan B \tan C} + \frac{1}{\tan A \tan C} + \frac{1}{\tan A \tan B} = 1
$$

2. Rewrite $\frac{1}{\tan\theta} = \cot\theta$:

$$
\cot B \cot C + \cot C \cot A + \cot A \cot B = 1
$$

*(Note: Even if one angle, say $C = \frac{\pi}{2}$, then $\cot C = 0$ and $A + B = \frac{\pi}{2}$, so $\cot A \cot B = 1$, and the cotangent identity still holds!)*

---

## Inequalities in a Triangle

In a triangle, $A + B + C = \pi$ imposes bounds on symmetric trigonometric expressions, and special triangle types (such as acute-angled triangles, where every angle is less than $\frac{\pi}{2}$) impose additional inequalities like $A + B > \frac{\pi}{2}$.

### Example 8: Proving $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$ in Any Triangle

In any $\triangle ABC$, show that $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$.

**Idea / Strategy:** Let $x = \cot A$, $y = \cot B$, $z = \cot C$. Use the conditional identity $xy + yz + zx = 1$ together with the non-negativity of squares $(x-y)^2 + (y-z)^2 + (z-x)^2 \ge 0$.

1. Let $x = \cot A$, $y = \cot B$, and $z = \cot C$. From Identity 6, we know:

$$
xy + yz + zx = 1
$$

2. Since the square of any real number is non-negative:

$$
(x - y)^2 \ge 0 \implies x^2 + y^2 \ge 2xy
$$

$$
(y - z)^2 \ge 0 \implies y^2 + z^2 \ge 2yz
$$

$$
(z - x)^2 \ge 0 \implies z^2 + x^2 \ge 2zx
$$

3. Add all three inequalities:

$$
2(x^2 + y^2 + z^2) \ge 2(xy + yz + zx)
$$

4. Divide by $2$ and substitute $xy + yz + zx = 1$:

$$
x^2 + y^2 + z^2 \ge xy + yz + zx = 1
$$

$$
\cot^2 A + \cot^2 B + \cot^2 C \ge 1
$$

Equality holds when $x = y = z$, i.e., when $\triangle ABC$ is equilateral ($A = B = C = \frac{\pi}{3}$).

### Example 9: Quadrant of a Point Defined by Acute Triangle Angles

Suppose $\triangle ABC$ is a triangle with three acute angles $A$, $B$, and $C$. Find the quadrant in which the point $(\cos B - \sin A, \sin B - \cos A)$ lies.

**Idea / Strategy:** In an acute-angled triangle, $C < \frac{\pi}{2}$ forces $A + B > \frac{\pi}{2}$. Use the monotonicity of $\sin$ on $\left(0, \frac{\pi}{2}\right)$ to determine the signs of both coordinates.

1. Since $A, B, C$ are acute angles, $C < \frac{\pi}{2}$, so:

$$
A + B = \pi - C > \frac{\pi}{2}
$$

2. Rearrange to isolate $A$:

$$
A > \frac{\pi}{2} - B
$$

3. Since both $A$ and $\frac{\pi}{2} - B$ lie in $\left(0, \frac{\pi}{2}\right)$ where $\sin x$ is strictly increasing:

$$
\sin A > \sin\left(\frac{\pi}{2} - B\right) = \cos B \implies \cos B - \sin A < 0
$$

4. By symmetry, $B > \frac{\pi}{2} - A$ gives:

$$
\sin B > \sin\left(\frac{\pi}{2} - A\right) = \cos A \implies \sin B - \cos A > 0
$$

5. The $x$-coordinate is negative and the $y$-coordinate is positive, so the point lies strictly in the **2nd quadrant**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Basic Sum Reductions | $\sin(A+B) = \sin C$, $\cos(A+B) = -\cos C$, $\tan(A+B) = -\tan C$ | $A + B + C = \pi$ ($C \neq \frac{\pi}{2}$ for $\tan$) |
| Double-Angle Sum Reductions | $\sin(2A+2B) = -\sin 2C$, $\cos(2A+2B) = \cos 2C$, $\tan(2A+2B) = -\tan 2C$ | $A + B + C = \pi$ |
| Half-Angle Sum Reductions | $\sin\frac{A+B}{2} = \cos\frac{C}{2}$, $\cos\frac{A+B}{2} = \sin\frac{C}{2}$, $\tan\frac{A+B}{2} = \cot\frac{C}{2}$ | $A + B + C = \pi$ |
| Sum of Double-Angle Sines | $\sin 2A + \sin 2B + \sin 2C = 4\sin A \sin B \sin C$ | $A + B + C = \pi$ |
| Sum of Double-Angle Cosines | $\cos 2A + \cos 2B + \cos 2C = -1 - 4\cos A \cos B \cos C$ | $A + B + C = \pi$ |
| Sum of Single-Angle Sines | $\sin A + \sin B + \sin C = 4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}$ | $A + B + C = \pi$ |
| Sum of Single-Angle Cosines | $\cos A + \cos B + \cos C = 1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$ | $A + B + C = \pi$ |
| Tangent Sum-Product Identity | $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ | $A + B + C = \pi$; $A, B, C \neq \frac{\pi}{2}$ |
| Cotangent Pairwise Identity | $\cot A \cot B + \cot B \cot C + \cot C \cot A = 1$ | $A + B + C = \pi$ |
| Cotangent Square Inequality | $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$ | Any $\triangle ABC$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Sign of $\cos(A+B)$** | Writing $\cos(A+B) = \cos C$ by analogy with $\sin(A+B) = \sin C$. | $\pi - C$ is in the 2nd quadrant where cosine is negative, so $\cos(A+B) = -\cos C$. |
| **Non-$\pi$ Angle Sums** | Applying $\cos 2A + \cos 2B + \cos 2C = -1 - 4\cos A \cos B \cos C$ when $A+B+C = \frac{3\pi}{2}$. | Re-derive using $A + B = \frac{3\pi}{2} - C$; for $A+B+C = \frac{3\pi}{2}$, $\cos 2A + \cos 2B + \cos 2C = 1 - 4\sin A\sin B\sin C$. |
| **Extraneous Obtuse Angles** | Accepting both $C = 30^\circ$ and $C = 150^\circ$ from $\sin C = \frac{1}{2}$ without checking the original equations. | Always test candidate angles against bounds like $3\sin A + 4\cos B = 6$ (if $C = 150^\circ$, $A < 30^\circ$ makes the LHS $< 5.5$). |
| **Right-Angle Domain for $\tan$** | Using $\tan A + \tan B + \tan C = \tan A\tan B\tan C$ when one angle can be $90^\circ$. | Check whether $A, B, C \neq \frac{\pi}{2}$; if $90^\circ$ is possible, switch to $\cot A\cot B + \cot B\cot C + \cot C\cot A = 1$. |

---

## Quick Check (Try It Yourself)

1. In $\triangle ABC$, evaluate $\cos(A + B) + \cos C$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $0$

Since $A + B + C = \pi$, we have $A + B = \pi - C$, so $\cos(A + B) = \cos(\pi - C) = -\cos C$. Therefore:

$$\cos(A + B) + \cos C = -\cos C + \cos C = 0$$

</details>

2. If $A + B + C = \pi$, express $\sin 2A + \sin 2B - \sin 2C$ as a single product of trigonometric ratios.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $4\cos A \cos B \sin C$

Group the first two terms and expand $\sin 2C = 2\sin C \cos C$:

$$\sin 2A + \sin 2B - \sin 2C = 2\sin(A + B)\cos(A - B) - 2\sin C \cos C$$

Substitute $\sin(A + B) = \sin C$ and $\cos C = -\cos(A + B)$:

$$= 2\sin C\bigl[\cos(A - B) - \cos C\bigr] = 2\sin C\bigl[\cos(A - B) + \cos(A + B)\bigr]$$

$$= 2\sin C(2\cos A \cos B) = 4\cos A \cos B \sin C$$

</details>

3. In an equilateral triangle $ABC$, verify the value of $\cot^2 A + \cot^2 B + \cot^2 C$ and check whether equality holds in $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $1$; yes, equality holds.

In an equilateral triangle, $A = B = C = 60^\circ$, so $\cot A = \cot B = \cot C = \frac{1}{\sqrt{3}}$. Thus:

$$\cot^2 A + \cot^2 B + \cot^2 C = \frac{1}{3} + \frac{1}{3} + \frac{1}{3} = 1$$

Since the minimum possible value is $1$, equality holds in $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$ when $\triangle ABC$ is equilateral.

</details>

