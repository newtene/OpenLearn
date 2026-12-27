---
deckId: "jee-mathematics-complex-numbers-section-formula-triangle-centers-and-rotation-theorem-deck-02"
lessonId: "jee-mathematics-complex-numbers-section-formula-triangle-centers-and-rotation-theorem"
title: "Section Formula, Triangle Centers, and Rotation Theorem - Deck 2"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Master the Rotation Theorem about the origin and arbitrary points, regular polygons, and equilateral triangle conditions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rotation-theorem, fundamentals]
- **Source:** rotation-intro

**Front:**
What geometric operation on the Argand plane does multiplying a complex number $z_1$ by $e^{i\theta}$ perform?

**Hint:**
Think about polar form and what adding $\theta$ to the argument does to a vector.

**Solution:**
**Answer:**
1. It rotates the position vector of $z_1$ anticlockwise about the origin by an angle $\theta$.
2. It preserves the length (modulus) of $z_1$ since $|e^{i\theta}| = 1$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rotation-theorem, origin]
- **Source:** rotation-origin-formula

**Front:**
State the Rotation Theorem formula when point $P(z_1)$ is rotated about the origin $O$ through angle $\theta$ anticlockwise to $Q(z_2)$ (with potential scaling).

**Hint:**
Consider the ratio of $z_2$ to $z_1$ in polar/exponential form.

**Solution:**
**Answer:**
1. Formula: $\frac{z_2}{z_1} = \frac{|z_2|}{|z_1|} e^{i\theta}$.
2. If lengths are equal ($|z_1| = |z_2|$), this simplifies to $z_2 = z_1 e^{i\theta}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rotation-theorem, arbitrary-point]
- **Source:** rotation-arbitrary-formula

**Front:**
State the Rotation Theorem formula when point $P(z_1)$ is rotated about an arbitrary fixed point $z_0$ through angle $\theta$ anticlockwise to $Q(z_2)$.

**Hint:**
Shift the origin to $z_0$ by subtracting $z_0$ from all complex affixes.

**Solution:**
**Answer:**
1. Formula: $\frac{z_2 - z_0}{z_1 - z_0} = \frac{|z_2 - z_0|}{|z_1 - z_0|} e^{i\theta}$.
2. If the distance from $z_0$ is preserved ($|z_2 - z_0| = |z_1 - z_0|$), then $z_2 - z_0 = (z_1 - z_0)e^{i\theta}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, rotation-theorem]
- **Source:** rotation-derivation

**Front:**
Outline how Euler's exponential form is used to derive the rotation formula $\frac{z_2}{z_1} = \frac{|z_2|}{|z_1|} e^{i\theta}$.

**Hint:**
Let $z_1 = r_1 e^{i\alpha}$ and $z_2 = r_2 e^{i(\alpha + \theta)}$.

**Solution:**
**Answer:**
1. Express $z_1 = |z_1| e^{i\alpha}$ and $z_2 = |z_2| e^{i(\alpha + \theta)}$ (since anticlockwise rotation adds $\theta$ to the argument).
2. Divide $z_2$ by $z_1$: $\frac{z_2}{z_1} = \frac{|z_2| e^{i(\alpha + \theta)}}{|z_1| e^{i\alpha}}$.
3. Simplify exponents: $\frac{|z_2|}{|z_1|} e^{i(\alpha + \theta - \alpha)} = \frac{|z_2|}{|z_1|} e^{i\theta}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotation-theorem, numerical]
- **Source:** example-3

**Front:**
The complex number $z = 1 + i$ is rotated anticlockwise about the origin by $\frac{3\pi}{2}$ and stretched by an additional $\sqrt{2}$ units. Find the resulting complex number.

**Hint:**
Compute original modulus $|z|$, add $\sqrt{2}$ for new modulus $|z_1|$, then apply $\frac{z_1}{z} = \frac{|z_1|}{|z|} e^{i 3\pi/2}$.

**Solution:**
**Answer:**
1. Original modulus $|z| = \sqrt{2}$; new modulus $|z_1| = \sqrt{2} + \sqrt{2} = 2\sqrt{2}$. Ratio $\frac{|z_1|}{|z|} = 2$.
2. Rotation factor $e^{i 3\pi/2} = \cos\frac{3\pi}{2} + i\sin\frac{3\pi}{2} = -i$.
3. Compute $z_1 = 2z(-i) = 2(1 + i)(-i) = 2(-i + 1) = 2 - 2i$.

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [rotation-theorem, quick-check]
- **Source:** quick-check-3

**Front:**
The complex number $z = 2i$ is rotated anticlockwise about the origin by $\frac{\pi}{4}$ without changing its modulus. Find the resulting complex number $z'$.

**Hint:**
Use $z' = z e^{i\pi/4}$ with $e^{i\pi/4} = \frac{1 + i}{\sqrt{2}}$.

**Solution:**
**Answer:**
1. Apply formula: $z' = 2i \left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right) = 2i \left(\frac{1 + i}{\sqrt{2}}\right)$.
2. Expand: $\frac{2i + 2i^2}{\sqrt{2}} = \frac{-2 + 2i}{\sqrt{2}} = -\sqrt{2} + i\sqrt{2}$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rotation-angles, clockwise-vs-anticlockwise]
- **Source:** rotation-convention

**Front:**
How do you modify the rotation formula when rotating a complex number in the **clockwise** direction by angle $\theta$ ($\theta > 0$) instead of anticlockwise?

**Hint:**
Clockwise rotation decreases the argument by $\theta$.

**Solution:**
**Answer:**
1. Replace $e^{i\theta}$ with $e^{-i\theta}$.
2. The formula becomes $\frac{z_2}{z_1} = \frac{|z_2|}{|z_1|} e^{-i\theta}$ (or $z_2 - z_0 = (z_1 - z_0)e^{-i\theta}$ for equal lengths about $z_0$).

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, rotation-theorem]
- **Source:** common-mistakes-3

**Front:**
What is the error when a student assumes $|z_{\text{new}}| = k |z_{\text{old}}|$ upon reading "rotated and stretched by an *additional* $k$ units"?

**Hint:**
Read carefully: "an additional $k$ units" vs "stretched by a factor of $k$".

**Solution:**
**Answer:**
1. Error: Multiplying the original modulus by $k$ instead of adding $k$.
2. Correction: "Stretched by an additional $k$ units" means $|z_{\text{new}}| = |z_{\text{old}}| + k$. Only "stretched by a factor of $k$" means $|z_{\text{new}}| = k |z_{\text{old}}|$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equilateral-triangle, complex-numbers]
- **Source:** equilateral-condition-1

**Front:**
State the condition that points $z_1, z_2, z_3$ form the vertices of an **equilateral triangle** in terms of sum of squares and products.

**Hint:**
Use the determinant or symmetric polynomial condition $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$.

**Solution:**
**Answer:**
1. Condition: $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$.
2. Alternatively: $(z_1 - z_2)^2 + (z_2 - z_3)^2 + (z_3 - z_1)^2 = 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equilateral-triangle, rotation-theorem, example-5]
- **Source:** example-5-card

**Front:**
If non-zero complex numbers $z_1, z_2$ satisfy $\frac{z_1}{z_2} + \frac{z_2}{z_1} = 1$, what does this imply about the triangle formed by $O(0), z_1, z_2$?

**Hint:**
Substitute $w = \frac{z_1}{z_2}$ into $w + \frac{1}{w} = 1$ and solve the quadratic.

**Solution:**
**Answer:**
1. Solving $w^2 - w + 1 = 0$ gives $w = e^{\pm i\pi/3}$.
2. Thus $|z_1| = |z_2|$ and the angle between them at the origin is $\frac{\pi}{3}$.
3. Hence $O, z_1, z_2$ form the vertices of an equilateral triangle.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, regular-polygon, example-4]
- **Source:** regular-hexagon-derivation

**Front:**
Outline how the Rotation Theorem is used to find an adjacent vertex $z_3$ given two consecutive vertices $z_1, z_2$ of a regular hexagon.

**Hint:**
Use $|z_1 - z_2| = |z_3 - z_2|$ and interior angle $\frac{2\pi}{3}$, giving ratio $e^{\pm i 2\pi/3}$.

**Solution:**
**Answer:**
1. Set up rotation about $z_2$: $\frac{z_1 - z_2}{z_3 - z_2} = e^{\pm i 2\pi/3} = \alpha$, where $\alpha = \frac{-1 \pm i\sqrt{3}}{2}$ ($\alpha^3 = 1$).
2. Multiply by $\alpha^2$ to get $z_3 - z_2 = \alpha^2(z_1 - z_2)$.
3. Solve for $z_3$: $z_3 = z_2 + \alpha^2(z_1 - z_2) = -\frac{1}{2}(1 \pm i\sqrt{3})z_1 + \frac{1}{2}(3 \pm i\sqrt{3})z_2$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [cube-roots-of-unity, rotation]
- **Source:** roots-of-unity-comparison

**Front:**
Compare the geometric rotation angles corresponding to multiplication by $\omega = \frac{-1 + i\sqrt{3}}{2}$ versus $\omega^2 = \frac{-1 - i\sqrt{3}}{2}$.

**Hint:**
Express $\omega$ and $\omega^2$ in exponential polar form.

**Solution:**
**Answer:**
1. $\omega = e^{i 2\pi/3}$, representing an anticlockwise rotation of $120^\circ$ ($\frac{2\pi}{3}$).
2. $\omega^2 = e^{-i 2\pi/3}$ (or $e^{i 4\pi/3}$), representing a clockwise rotation of $120^\circ$ (or anticlockwise $240^\circ$).

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, rotation-theorem]
- **Source:** common-mistakes-4

**Front:**
What is the error when applying $\frac{z_2 - z_0}{z_1 - z_0} = e^{i\theta}$ without verifying that the lengths $|z_2 - z_0|$ and $|z_1 - z_0|$ are equal?

**Hint:**
Does $e^{i\theta}$ account for scaling (stretching/shrinking)?

**Solution:**
**Answer:**
1. Error: Assuming pure rotation ($|z_2 - z_0| = |z_1 - z_0|$) when the lengths might be different.
2. Correction: Always include the modulus ratio $\frac{|z_2 - z_0|}{|z_1 - z_0|}$ unless the geometric figure explicitly guarantees equal lengths (like regular polygons or circles).

---

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [regular-polygon, complex-numbers]
- **Source:** regular-polygon-def

**Front:**
How can the Rotation Theorem be generalized to relate $n$ consecutive vertices $z_1, z_2, \dots, z_n$ of a regular $n$-gon inscribed in a circle?

**Hint:**
Each step around the center has an interior/exterior angle of $\frac{2\pi}{n}$.

**Solution:**
**Answer:**
1. For any two consecutive vertices $z_k$ and $z_{k+1}$ viewed from the polygon center $z_0$, the rotation angle is $\frac{2\pi}{n}$.
2. Thus, $\frac{z_{k+1} - z_0}{z_k - z_0} = e^{\pm i 2\pi/n}$ with equal moduli.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [rotation-visualization, complex-plane]
- **Source:** rotation-plane-desc

**Front:**
Describe the visual representation of multiplying a complex vector $z$ by $e^{i\pi/2}$ on the Argand plane.

**Hint:**
What angle does $\frac{\pi}{2}$ represent, and how does the position vector move?

**Solution:**
**Answer:**
1. $\frac{\pi}{2}$ represents a $90^\circ$ angle.
2. Multiplying $z$ by $e^{i\pi/2} = i$ rotates the vector counterclockwise by exactly $90^\circ$ around the origin while keeping its length unchanged.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rotation-theorem, square]
- **Source:** square-vertices-app

**Front:**
If $z_1$ and $z_2$ are two consecutive vertices of a square on the Argand plane, write the expression for the adjacent vertex $z_3$ (anticlockwise direction).

**Hint:**
Rotate the vector $z_2 - z_1$ about $z_2$ by $\frac{\pi}{2}$ anticlockwise.

**Solution:**
**Answer:**
1. Angle of rotation for a square is $\frac{\pi}{2}$.
2. Using rotation about $z_2$: $\frac{z_3 - z_2}{z_1 - z_2} = e^{i\pi/2} = i$.
3. Solving for $z_3$: $z_3 = z_2 + i(z_1 - z_2)$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, rotation-theorem]
- **Source:** quiz-ref-str-4

**Front:**
The complex number $z = 1 + i$ is rotated anticlockwise about the origin by $\frac{3\pi}{2}$ and stretched by an additional $\sqrt{2}$ units. What is the resulting complex number?

**Hint:**
Modulus becomes $2\sqrt{2}$, multiply $z$ by $2\sqrt{2} e^{i 3\pi/2} / \sqrt{2} = -2i$.

**Solution:**
**Answer:**
1. Result: $2 - 2i$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, equilateral-triangle]
- **Source:** quiz-ref-str-5

**Front:**
If $z_1$ and $z_2$ are non-zero complex numbers such that $\frac{z_1}{z_2} + \frac{z_2}{z_1} = 1$, what geometric figure do the origin, $z_1$, and $z_2$ form?

**Hint:**
Solve $w + \frac{1}{w} = 1$ to get $w = e^{\pm i\pi/3}$.

**Solution:**
**Answer:**
1. An equilateral triangle.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, regular-polygon]
- **Source:** quiz-ref-str-6

**Front:**
If $z_1, z_2$ represent consecutive vertices of a regular hexagon, express the adjacent vertex $z_3$ in terms of $z_1, z_2$ using roots of unity $\alpha$.

**Hint:**
$\alpha = \frac{-1 \pm i\sqrt{3}}{2}$ where $\alpha^3 = 1$.

**Solution:**
**Answer:**
1. $z_3 = -\frac{1}{2}(1 \pm i\sqrt{3})z_1 + \frac{1}{2}(3 \pm i\sqrt{3})z_2$.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rotation-theorem, summary]
- **Source:** rotation-summary

**Front:**
Summarize in one sentence the core power of the Rotation Theorem in solving complex number geometry problems.

**Hint:**
How does it replace coordinate geometry slope and angle formulas?

**Solution:**
**Answer:**
1. The Rotation Theorem replaces cumbersome coordinate geometry angle-chasing and slope formulas with concise complex division and exponential multiplier equations.
