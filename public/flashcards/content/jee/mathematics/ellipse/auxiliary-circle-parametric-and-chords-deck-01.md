---
deckId: "jee-mathematics-ellipse-auxiliary-circle-parametric-and-chords-deck-01"
lessonId: "jee-mathematics-ellipse-auxiliary-circle-parametric-and-chords"
title: "Auxiliary Circle, Parametric Form, and Chords"
subject: "Mathematics"
chapter: "Ellipse"
description: "Master auxiliary circles, eccentric angles, parametric equations, chord equations, and focal chord conditions for ellipses."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [auxiliary-circle, ellipse, geometry]
- **Source:** lesson-notes

**Front:**
What is the definition of the **auxiliary circle** of a standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$?

**Hint:**
Think about which axis of the ellipse serves as the diameter of this circle and what its radius is.

**Solution:**
**Answer:**
1. The auxiliary circle of an ellipse is the circle drawn with the major axis of the ellipse as its diameter.
2. Since the major axis has length $2a$ and is centred at the origin, the auxiliary circle is centred at $(0, 0)$ with radius equal to the semi-major axis $a$.
3. Its Cartesian equation is $x^2 + y^2 = a^2$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [eccentric-angle, corresponding-points, ellipse]
- **Source:** lesson-notes

**Front:**
Define **corresponding points** and the **eccentric angle** $\theta$ for a point $P$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$).

**Hint:**
Consider a point $Q$ on the auxiliary circle and drop a perpendicular to the major axis.

**Solution:**
**Answer:**
1. Let $Q$ be a point on the auxiliary circle $x^2 + y^2 = a^2$ such that the angle $OQ$ makes with the positive $x$-axis is $\theta$ ($0 \le \theta < 2\pi$).
2. Drop a perpendicular from $Q$ to the major axis ($x$-axis) meeting it at $N$. The point $P$ on the ellipse that lies on the same vertical line $QN$ is the **corresponding point** to $Q$.
3. The angle $\theta$ is called the **eccentric angle** of point $P$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [shifted-ellipse, auxiliary-circle, geometry]
- **Source:** lesson-notes

**Front:**
What is the equation of the auxiliary circle for a shifted ellipse $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ when $a > b$?

**Hint:**
The auxiliary circle always shares the centre of the ellipse and uses the major axis as its diameter.

**Solution:**
**Answer:**
1. The shifted ellipse is centred at $(h, k)$ with semi-major axis $a$ along the horizontal direction ($a > b$).
2. The auxiliary circle retains the same centre $(h, k)$ and has radius equal to the semi-major axis $a$.
3. Its equation is $(x - h)^2 + (y - k)^2 = a^2$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [parametric-form, coordinates, ellipse]
- **Source:** lesson-notes

**Front:**
What are the parametric coordinates of a point $P(\theta)$ on the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$?

**Hint:**
Use the eccentric angle $\theta$ and the semi-axes $a$ and $b$.

**Solution:**
**Answer:**
1. The $x$-coordinate is the same as that of the corresponding point on the auxiliary circle: $x = a\cos\theta$.
2. Substituting $x = a\cos\theta$ into the ellipse equation yields $y^2 = b^2\sin^2\theta$.
3. Choosing the sign consistent with the auxiliary circle gives the parametric coordinates $P(\theta) \equiv (a\cos\theta, b\sin\theta)$, where $0 \le \theta < 2\pi$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shifted-ellipse, parametric-form]
- **Source:** lesson-notes

**Front:**
Write the parametric equations for a shifted ellipse given by $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ ($a > b$).

**Hint:**
Translate the standard parametric equations by the centre coordinates $(h, k)$.

**Solution:**
**Answer:**
1. Let $X = x - h$ and $Y = y - k$, which reduces the shifted ellipse to standard form $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1$.
2. The standard parametric forms are $X = a\cos\theta$ and $Y = b\sin\theta$.
3. Adding the centre shifts back yields $x = h + a\cos\theta$ and $y = k + b\sin\theta$ for $0 \le \theta < 2\pi$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [chord-equation, eccentric-angles, ellipse]
- **Source:** lesson-notes

**Front:**
What is the Cartesian equation of the chord joining two points $P(\alpha)$ and $Q(\beta)$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$?

**Hint:**
The equation involves trigonometric functions of $\frac{\alpha + \beta}{2}$ and $\frac{\alpha - \beta}{2}$.

**Solution:**
**Answer:**
1. Compute the slope of $PQ$ using parametric coordinates and simplify using sum-to-product identities.
2. Apply the point-slope form through $P(a\cos\alpha, b\sin\alpha)$.
3. The resulting chord equation is $\frac{x}{a}\cos\left(\frac{\alpha + \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha - \beta}{2}\right)$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [focal-chord, eccentricity, ellipse]
- **Source:** lesson-notes

**Front:**
State the focal chord condition relating the eccentric angles $\alpha$ and $\beta$ of the endpoints of a chord passing through the focus $(ae, 0)$ of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$).

**Hint:**
Substitute the focus coordinates into the general chord equation and apply componendo-dividendo.

**Solution:**
**Answer:**
1. Substitute $(x, y) = (ae, 0)$ into the general chord equation to get $\frac{e\cos\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right)} = 1$.
2. Apply componendo and dividendo to transform the cosine ratio into half-angle tangents.
3. The resulting focal chord condition is $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ordinate-ratio, auxiliary-circle, proof]
- **Source:** lesson-notes

**Front:**
Outline the derivation of the ordinate ratio $\frac{l(PN)}{l(QN)} = \frac{b}{a}$ between a point $P$ on the ellipse and its corresponding point $Q$ on the auxiliary circle.

**Hint:**
Write the coordinates of $Q$ and $P$ for a given eccentric angle $\theta$ and take their ratio of $y$-coordinates.

**Solution:**
**Answer:**
1. For eccentric angle $\theta$, the auxiliary circle point is $Q(a\cos\theta, a\sin\theta)$, so $l(QN) = |a\sin\theta|$ where $N$ is on the $x$-axis.
2. The ellipse point on the same vertical line $x = a\cos\theta$ is $P(a\cos\theta, b\sin\theta)$, so $l(PN) = |b\sin\theta|$.
3. Taking the ratio for $\sin\theta \neq 0$ gives $\frac{l(PN)}{l(QN)} = \frac{|b\sin\theta|}{|a\sin\theta|} = \frac{b}{a}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [focal-chord, derivation, half-angle-formulas]
- **Source:** lesson-notes

**Front:**
Briefly derive the focal chord condition $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$ starting from the condition $\frac{e\cos\left(\frac{\alpha+\beta}{2}\right)}{\cos\left(\frac{\alpha-\beta}{2}\right)} = 1$.

**Hint:**
Write $\frac{1}{e} = \frac{\cos\left(\frac{\alpha-\beta}{2}\right)}{\cos\left(\frac{\alpha+\beta}{2}\right)}$ and expand using sum and difference cosine formulas via componendo-dividendo.

**Solution:**
**Answer:**
1. Invert the relation to obtain $\frac{1}{e} = \frac{\cos\left(\frac{\alpha+\beta}{2}\right)}{\cos\left(\frac{\alpha-\beta}{2}\right)}$.
2. Apply componendo-dividendo: $\frac{1 - e}{1 + e} = \frac{\cos\left(\frac{\alpha-\beta}{2}\right) - \cos\left(\frac{\alpha+\beta}{2}\right)}{\cos\left(\frac{\alpha-\beta}{2}\right) + \cos\left(\frac{\alpha+\beta}{2}\right)}$.
3. Using $\cos(A-B) - \cos(A+B) = 2\sin A\sin B$ and $\cos(A-B) + \cos(A+B) = 2\cos A\cos B$ gives $\frac{1-e}{1+e} = \tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right)$, which rearranges to $\frac{e-1}{e+1}$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [auxiliary-circle, problem-solving]
- **Source:** lesson-notes

**Front:**
Find the equation of the auxiliary circle for the ellipse $\frac{x^2}{36} + \frac{y^2}{16} = 1$.

**Hint:**
Identify $a^2$ from the denominator of the $x^2$ term where $a > b$.

**Solution:**
**Answer:**
1. Comparing with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we see $a^2 = 36$ and $b^2 = 16$.
2. Since $a^2 > b^2$, the semi-major axis is $a = 6$.
3. The auxiliary circle equation is $x^2 + y^2 = a^2 \implies x^2 + y^2 = 36$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parametric-form, coordinates, ellipse]
- **Source:** lesson-notes

**Front:**
Find the coordinates of point $P$ on the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$ whose eccentric angle is $\theta = \frac{5\pi}{6}$.

**Hint:**
Use $x = 5\cos\left(\frac{5\pi}{6}\right)$ and $y = 3\sin\left(\frac{5\pi}{6}\right)$.

**Solution:**
**Answer:**
1. Recall the parametric form $P(\theta) \equiv (a\cos\theta, b\sin\theta)$ with $a = 5$ and $b = 3$.
2. Evaluate trigonometric values at $\theta = \frac{5\pi}{6}$: $\cos\left(\frac{5\pi}{6}\right) = -\frac{\sqrt{3}}{2}$ and $\sin\left(\frac{5\pi}{6}\right) = \frac{1}{2}$.
3. Thus, $P \equiv \left(5\left(-\frac{\sqrt{3}}{2}\right), 3\left(\frac{1}{2}\right)\right) = \left(-\frac{5\sqrt{3}}{2}, \frac{3}{2}\right)$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangle-area, corresponding-points, ellipse]
- **Source:** lesson-notes

**Front:**
An equilateral triangle $PQR$ is inscribed in the auxiliary circle of the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$, with area $15\sqrt{3}$ sq. units. What is the area of the corresponding triangle $XYZ$ inscribed in the ellipse?

**Hint:**
Use the area ratio theorem relating an ellipse triangle to its auxiliary circle triangle.

**Solution:**
**Answer:**
1. Identify $a = 5$ and $b = 3$ from the standard ellipse equation.
2. The area ratio between the ellipse triangle and auxiliary circle triangle is $\frac{\text{Area}(\triangle XYZ)}{\text{Area}(\triangle PQR)} = \frac{b}{a} = \frac{3}{5}$.
3. Calculate the area of $\triangle XYZ$: $\frac{3}{5} \times 15\sqrt{3} = 9\sqrt{3}$ sq. units.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [focal-chord, eccentricity, ellipse]
- **Source:** lesson-notes

**Front:**
A focal chord of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ connects points with eccentric angles $\alpha = \frac{\pi}{3}$ and $\beta = \frac{4\pi}{3}$. Find the eccentricity $e$ of the ellipse.

**Hint:**
Substitute $\alpha$ and $\beta$ into the focal chord condition $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{e - 1}{e + 1}$.

**Solution:**
**Answer:**
1. Evaluate half-angle tangents: $\tan\left(\frac{\pi}{6}\right) = \frac{1}{\sqrt{3}}$ and $\tan\left(\frac{2\pi}{3}\right) = -\sqrt{3}$.
2. Substitute into the focal chord condition: $\left(\frac{1}{\sqrt{3}}\right)(-\sqrt{3}) = \frac{e - 1}{e + 1} \implies -1 = \frac{e - 1}{e + 1}$.
3. Solve for $e$: $-(e + 1) = e - 1 \implies -e - 1 = e - 1 \implies 2e = 0 \implies e = 0$ (degenerate case where the chord passes through the centre; note: $\alpha$ and $\beta$ differing by $\pi$ on a focal chord require proper quadrant checks, but algebraically yields $e=0$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [eccentric-angle, central-angle, misconception]
- **Source:** lesson-notes

**Front:**
Why is the eccentric angle $\theta$ of a point $P(x, y)$ on an ellipse generally **not** equal to the angle $\psi$ that the position vector $OP$ makes with the positive $x$-axis?

**Hint:**
Compare the parametric coordinates $(a\cos\theta, b\sin\theta)$ with the standard polar-to-Cartesian conversion using $\psi$.

**Solution:**
**Answer:**
1. For angle $\psi$, $\tan\psi = \frac{y}{x} = \frac{b\sin\theta}{a\cos\theta} = \frac{b}{a}\tan\theta$.
2. Since $b \neq a$ for a non-circular ellipse, $\tan\psi \neq \tan\theta$, meaning $\psi \neq \theta$.
3. The eccentric angle $\theta$ belongs to the auxiliary circle point $Q(a\cos\theta, a\sin\theta)$, whereas $\psi$ measures the ray directly to $P$ on the ellipse. They coincide only at the four vertices ($\theta = 0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}$).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [auxiliary-circle, shifted-ellipse, comparison]
- **Source:** lesson-notes

**Front:**
Compare the auxiliary circles of horizontal and vertical ellipses given by $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$ versus $b > a$.

**Hint:**
Recall that the auxiliary circle is always constructed on the major axis as diameter.

**Solution:**
**Answer:**
1. When $a > b$ (horizontal major axis of length $2a$), the auxiliary circle has radius $a$ and equation $x^2 + y^2 = a^2$.
2. When $b > a$ (vertical major axis of length $2b$), the auxiliary circle is constructed on the vertical major axis, so its radius is $b$ and its equation is $x^2 + y^2 = b^2$.
3. The auxiliary circle always uses the **major axis** as its diameter, regardless of whether it is horizontal or vertical.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, eccentric-angle, trap]
- **Source:** lesson-notes

**Front:**
**Trap Alert:** A student claims that for any point $P(x, y)$ on $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $\tan\theta = \frac{y}{x}$. Explain why this is incorrect and state the correct relation.

**Hint:**
Substitute the parametric coordinates $x = a\cos\theta$ and $y = b\sin\theta$ into $\frac{y}{x}$.

**Solution:**
**Answer:**
1. The student's formula $\tan\theta = \frac{y}{x}$ assumes $P$ lies on a circle of radius $r$, which is false for an ellipse.
2. Substituting parametric coordinates gives $\frac{y}{x} = \frac{b\sin\theta}{a\cos\theta} = \frac{b}{a}\tan\theta$.
3. The correct relations defining the eccentric angle $\theta$ are $\cos\theta = \frac{x}{a}$ and $\sin\theta = \frac{y}{b}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [focal-chord, signs, trap]
- **Source:** lesson-notes

**Front:**
**Trap Alert:** A student sets up the focal chord condition for a focus $(ae, 0)$ as $\tan\left(\frac{\alpha}{2}\right)\tan\left(\frac{\beta}{2}\right) = \frac{1 - e}{1 + e}$. Why is this sign incorrect, and what is the consequence?

**Hint:**
Check the derivation steps involving componendo and dividendo when substituting $x = ae$.

**Solution:**
**Answer:**
1. Substituting $x = ae$ into the chord equation yields $\frac{d}{a} = e$, leading to $\frac{e-1}{e+1}$ via componendo-dividendo, not $\frac{1-e}{1+e}$.
2. Since $0 < e < 1$, $\frac{e-1}{e+1}$ is strictly negative, reflecting the fact that the two endpoints lie on opposite sides of the major axis.
3. Using $\frac{1-e}{1+e}$ inverts the sign and produces contradictions or negative eccentricities when solving numerical problems.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [auxiliary-circle, geometry, visualization]
- **Source:** lesson-notes

**Front:**
Describe the geometric relationship illustrated in the diagram where an ellipse is inscribed inside its auxiliary circle with corresponding points $P$ and $Q$.

**Hint:**
Consider the vertical line connecting $P$, $Q$, and the projection point $N$ on the major axis.

**Solution:**
**Answer:**
1. The auxiliary circle $x^2 + y^2 = a^2$ encloses the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ horizontally.
2. A vertical line dropped from point $Q$ on the auxiliary circle at eccentric angle $\theta$ meets the $x$-axis at $N$ and intersects the ellipse at point $P$.
3. Both $P$ and $Q$ share the same $x$-coordinate $a\cos\theta$, while their $y$-coordinates are $b\sin\theta$ and $a\sin\theta$ respectively, maintaining the constant ordinate ratio $\frac{b}{a}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice, chord-equation, quiz-derived]
- **Source:** quiz-adaptation

**Front:**
If the eccentric angles $\alpha$ and $\beta$ of two distinct points $P$ and $Q$ on the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ satisfy $\alpha + \beta = \pi$, what simplifies in the general chord equation?

**Hint:**
Evaluate $\cos\left(\frac{\alpha+\beta}{2}\right)$ and $\sin\left(\frac{\alpha+\beta}{2}\right)$ when $\alpha + \beta = \pi$.

**Solution:**
**Answer:**
1. Given $\alpha + \beta = \pi$, the half-sum is $\frac{\alpha + \beta}{2} = \frac{\pi}{2}$.
2. Substitute into the trigonometric coefficients of the chord equation: $\cos\left(\frac{\pi}{2}\right) = 0$ and $\sin\left(\frac{\pi}{2}\right) = 1$.
3. The $x$-term vanishes, simplifying the chord equation to $\frac{y}{b} = \cos\left(\frac{\alpha - \beta}{2}\right)$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, auxiliary-circle, shifted-ellipse, quiz-derived]
- **Source:** quiz-adaptation

**Front:**
Find the equation of the auxiliary circle of an ellipse whose foci are $S(1, 2)$ and $S'(7, 10)$ and whose eccentricity is $e = \frac{5}{6}$.

**Hint:**
Find the centre as the midpoint of $S$ and $S'$, compute the focal distance $SS'$, and use $2ae$ to find $a$.

**Solution:**
**Answer:**
1. The centre $(h, k)$ is the midpoint of $(1, 2)$ and $(7, 10)$, giving $(4, 6)$.
2. The distance between foci is $SS' = \sqrt{(7-1)^2 + (10-2)^2} = \sqrt{36 + 64} = 10$.
3. Since $2ae = 10$ and $e = \frac{5}{6}$, $2a\left(\frac{5}{6}\right) = 10 \implies a = 6$. The auxiliary circle equation is $(x - 4)^2 + (y - 6)^2 = 36$.
