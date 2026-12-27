---
deckId: "jee-physics-mathematics-in-physics-vector-addition-and-subtraction-deck-01"
lessonId: "jee-physics-mathematics-in-physics-vector-addition-and-subtraction"
title: "Vector Addition and Subtraction Fundamentals"
subject: "Physics"
chapter: "Mathematics in Physics"
description: "Core concepts of vector addition, geometric laws, analytical magnitude and direction formulas, and special cases."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vectors, resultant, definition]
- **Source:** "Geometric Laws of Vector Addition"

**Front:** What is a resultant vector $\vec{R}$ when two vectors $\vec{A}$ and $\vec{B}$ are added together?

**Hint:** Think about net displacement when walking along two consecutive paths.

**Solution:**
**Answer:** The resultant vector $\vec{R} = \vec{A} + \vec{B}$ is a single equivalent vector that produces the exact same combined physical effect (such as displacement or force) as applying $\vec{A}$ and $\vec{B}$ together.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [triangle-law, geometry]
- **Source:** "Triangle Law of Vector Addition"

**Front:** State the Triangle Law of Vector Addition in your own words.

**Hint:** Imagine walking along vector $\vec{A}$ and then vector $\vec{B}$.

**Solution:**
**Answer:** If two vectors are represented by two adjacent sides of a triangle taken in the same order (tail-to-head), their resultant vector is represented by the third side taken in the opposite order (from the tail of the first to the head of the second).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [parallelogram-law, common-tail]
- **Source:** "Parallelogram Law of Vector Addition"

**Front:** When is the Parallelogram Law more convenient to use than the Triangle Law?

**Hint:** Consider situations where two forces pull on an object from a single point.

**Solution:**
**Answer:** The Parallelogram Law is most convenient when two vectors start from a common tail (such as two forces acting at the same point), eliminating the need to shift one vector to the head of the other.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [magnitude, resultant-formula]
- **Source:** "Analytical Derivation of Resultant Magnitude and Direction"

**Front:** Write the analytical formula for the magnitude of the resultant vector $\vec{R} = \vec{A} + \vec{B}$ given their magnitudes $A$, $B$ and angle $\theta$ between them.

**Hint:** It resembles the law of cosines from trigonometry.

**Solution:**
**Answer:** $|\vec{R}| = \sqrt{A^2 + B^2 + 2AB\cos\theta}$, where $\theta$ is the angle between $\vec{A}$ and $\vec{B}$ placed tail-to-tail.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [direction, resultant-angle]
- **Source:** "Analytical Derivation of Resultant Magnitude and Direction"

**Front:** What is the formula for the angle $\alpha$ that the resultant vector $\vec{R} = \vec{A} + \vec{B}$ makes with vector $\vec{A}$?

**Hint:** Think of the right-angled triangle formed by dropping a perpendicular, where base is $A + B\cos\theta$ and height is $B\sin\theta$.

**Solution:**
**Answer:** $\tan\alpha = \frac{B\sin\theta}{A + B\cos\theta}$, where $\theta$ is the tail-to-tail angle between $\vec{A}$ and $\vec{B}$.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, pythagorean-theorem]
- **Source:** "Analytical Derivation of Resultant Magnitude and Direction"

**Front:** Outline the key steps in deriving the magnitude formula $|\vec{R}| = \sqrt{A^2 + B^2 + 2AB\cos\theta}$ using a right-angled triangle.

**Hint:** Resolve $\vec{B}$ into components parallel and perpendicular to $\vec{A}$ and apply the Pythagorean theorem.

**Solution:**
**Answer:** 
1. Drop a perpendicular from the head of $\vec{B}$ to the extended line of $\vec{A}$.
2. The large right triangle has base $(A + B\cos\theta)$ and height $(B\sin\theta)$.
3. Apply Pythagorean theorem: $R^2 = (A + B\cos\theta)^2 + (B\sin\theta)^2$.
4. Expand and simplify using $\cos^2\theta + \sin^2\theta = 1$ to get $R = \sqrt{A^2 + B^2 + 2AB\cos\theta}$.

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [commutative-law, properties]
- **Source:** "Properties of Vector Addition"

**Front:** Does the order of vector addition matter? What property represents this?

**Hint:** Think about $A + B = B + A$ in ordinary numbers.

**Solution:**
**Answer:** No, the order does not matter. This is governed by the Commutative Law: $\vec{A} + \vec{B} = \vec{B} + \vec{A}$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [physical-homogeneity, restrictions]
- **Source:** "Properties of Vector Addition"

**Front:** Can you add a velocity vector to an acceleration vector? Explain why or why not.

**Hint:** Check the physical dimensions and units of the quantities.

**Solution:**
**Answer:** No, you cannot. By the principle of physical homogeneity, only vectors representing the **same physical quantity** (such as two forces or two velocities) can be added together.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [max-resultant, parallel]
- **Source:** "Special Cases of Vector Addition"

**Front:** Under what condition between two vectors $\vec{A}$ and $\vec{B}$ does their resultant have its maximum possible magnitude, and what is that magnitude?

**Hint:** Think about pushing an object in the exact same direction.

**Solution:**
**Answer:** When $\vec{A}$ and $\vec{B}$ are parallel ($\theta = 0^\circ$), the maximum resultant magnitude is $R_{\max} = A + B$.

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [min-resultant, antiparallel]
- **Source:** "Special Cases of Vector Addition"

**Front:** Under what condition do two vectors $\vec{A}$ and $\vec{B}$ yield their minimum possible resultant magnitude, and what is that value?

**Hint:** Think about a tug-of-war in opposite directions.

**Solution:**
**Answer:** When $\vec{A}$ and $\vec{B}$ are antiparallel ($\theta = 180^\circ$), the minimum resultant magnitude is $R_{\min} = |A - B|$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [resultant-range, inequalities]
- **Source:** "Special Cases of Vector Addition"

**Front:** If two forces have magnitudes $7\text{ N}$ and $11\text{ N}$, what is the range of possible values for their net resultant force?

**Hint:** Use the minimum and maximum resultant formulas $|A - B| \le R \le A + B$.

**Solution:**
**Answer:** The range is $[|11 - 7|, 11 + 7] = [4\text{ N}, 18\text{ N}]$. Any magnitude between $4\text{ N}$ and $18\text{ N}$ is possible by adjusting the angle $\theta$.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [equal-vectors, angle-bisector]
- **Source:** "Special Cases of Vector Addition"

**Front:** What is the simplified magnitude formula for the sum of two vectors of equal magnitude $a$ inclined at angle $\theta$?

**Hint:** Use the trigonometric identity $1 + \cos\theta = 2\cos^2(\theta/2)$.

**Solution:**
**Answer:** $|\vec{A} + \vec{B}| = 2a\cos\left(\frac{\theta}{2}\right)$, and the resultant acts along the exact angle bisector between them.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [special-angle, symmetry]
- **Source:** "Special Cases of Vector Addition"

**Front:** Two equal vectors of magnitude $12\text{ units}$ act at an angle of $120^\circ$ to each other. What is the magnitude of their resultant sum?

**Hint:** Substitute $\theta = 120^\circ$ and $a = 12$ into the equal-magnitude sum formula.

**Solution:**
**Answer:** $|\vec{A} + \vec{B}| = 2(12)\cos\left(\frac{120^\circ}{2}\right) = 24\cos 60^\circ = 24\left(\frac{1}{2}\right) = 12\text{ units}$.

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [polygon-law, multiple-vectors]
- **Source:** "Polygon Law of Vector Addition"

**Front:** How does the Polygon Law extend the Triangle Law when adding four vectors $\vec{A}, \vec{B}, \vec{C}, \vec{D}$?

**Hint:** Imagine placing them consecutively head-to-tail.

**Solution:**
**Answer:** You place all vectors head-to-tail in succession. The resultant vector is the closing side of the polygon drawn from the tail of the first vector ($\vec{A}$) to the head of the last vector ($\vec{D}$).

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [closed-polygon, null-vector]
- **Source:** "Polygon Law of Vector Addition"

**Front:** What is the vector sum of five coplanar forces represented by the sides of a closed pentagon taken in order?

**Hint:** When the head of the last vector meets the tail of the first vector, what is the net displacement?

**Solution:**
**Answer:** The resultant vector is a null vector ($\vec{0}$) because the starting and ending points coincide in a closed loop.

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [non-coplanar, zero-resultant]
- **Source:** "Special Cases of Vector Addition"

**Front:** What is the minimum number of **non-coplanar** vectors whose vector sum can be equal to zero? Explain briefly.

**Hint:** Think about vectors lying in different planes (e.g. 3D space).

**Solution:**
**Answer:** At least **four** vectors are required. Three non-coplanar vectors always lie in intersecting planes where the sum of any two stays in their plane and the third points out, making cancellation impossible.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [addition-vs-subtraction, properties]
- **Source:** "Subtraction of Two Vectors"

**Front:** Contrast vector subtraction with vector addition regarding the commutative property. Is $\vec{A} - \vec{B}$ equal to $\vec{B} - \vec{A}$?

**Hint:** Test with simple numbers or directional arrows.

**Solution:**
**Answer:** Vector addition is commutative ($\vec{A} + \vec{B} = \vec{B} + \vec{A}$), but vector subtraction is **not** commutative. $\vec{A} - \vec{B} = -(\vec{B} - \vec{A})$, meaning they have the same magnitude but opposite directions.

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [subtraction-formula, magnitude]
- **Source:** "Subtraction of Two Vectors"

**Front:** Write the formula for the magnitude of the difference vector $|\vec{A} - \vec{B}|$ given magnitudes $A, B$ and angle $\theta$ between $\vec{A}$ and $\vec{B}$.

**Hint:** Replacing $\vec{B}$ with $-\vec{B}$ changes $\cos\theta$ to $\cos(180^\circ - \theta) = -\cos\theta$.

**Solution:**
**Answer:** $|\vec{A} - \vec{B}| = \sqrt{A^2 + B^2 - 2AB\cos\theta}$.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [equal-vectors-difference, kinematics]
- **Source:** "Subtraction of Two Vectors"

**Front:** Two velocity vectors each of magnitude $V$ are at an angle $\theta = 60^\circ$ to each other. What is the magnitude of their vector difference $|\vec{V}_1 - \vec{V}_2|$?

**Hint:** Use the equal-magnitude difference formula $2a\sin(\theta/2)$.

**Solution:**
**Answer:** $|\vec{V}_1 - \vec{V}_2| = 2V\sin\left(\frac{60^\circ}{2}\right) = 2V\sin 30^\circ = 2V\left(\frac{1}{2}\right) = V$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice, unit-vectors]
- **Source:** "Progressive Worked Examples"

**Front:** If the sum of two unit vectors $\hat{a}$ and $\hat{b}$ is also a unit vector, what is the magnitude of their difference vector $|\hat{a} - \hat{b}|$?

**Hint:** Use $|\hat{a} + \hat{b}| = 1$ to find $\cos\theta$, then substitute into the difference formula.

**Solution:**
**Answer:** 
1. $|\hat{a} + \hat{b}| = \sqrt{1 + 1 + 2\cos\theta} = 1 \implies 2 + 2\cos\theta = 1 \implies \cos\theta = -1/2$.
2. Substitute into difference formula: $|\hat{a} - \hat{b}| = \sqrt{1 + 1 - 2(1)(1)(-1/2)} = \sqrt{3}$.
