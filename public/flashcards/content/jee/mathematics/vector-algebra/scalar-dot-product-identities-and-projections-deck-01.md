---
deckId: "jee-mathematics-vector-algebra-scalar-dot-product-identities-and-projections-deck-01"
lessonId: "jee-mathematics-vector-algebra-scalar-dot-product-identities-and-projections"
title: "Scalar Dot Product, Algebraic Identities, and Projections - Deck 1"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Comprehensive flashcards covering dot product definition, geometric sign interpretation, fundamental properties, unit vector bounds, and scalar/vector projections."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [dot-product, definition, geometry]
- **Source:** lesson-intro

**Front:**
What is the precise geometric and algebraic definition of the scalar (dot) product of two non-zero vectors $\vec{a}$ and $\vec{b}$ inclined at an angle $\theta$?

**Hint:**
Think about the product of their magnitudes multiplied by a trigonometric function of the angle between them.

**Solution:**
**Answer:**
1. The dot product is defined as $\vec{a} \cdot \vec{b} = |\vec{a}| |\vec{b}| \cos\theta$.
2. Here, $\theta$ is the angle between $\vec{a}$ and $\vec{b}$ when placed tail-to-tail, with $0 \le \theta \le \pi$.
3. The result is a scalar quantity (a real number) rather than a vector.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dot-product, components, algebra]
- **Source:** general-component-expression

**Front:**
How is the dot product of two vectors $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ expressed in Cartesian component form?

**Hint:**
Multiply corresponding components and sum them up using $\hat{i}\cdot\hat{i} = 1$ and $\hat{i}\cdot\hat{j} = 0$.

**Solution:**
**Answer:**
1. Expand using distributivity: $\vec{a} \cdot \vec{b} = (a_1\hat{i} + a_2\hat{j} + a_3\hat{k}) \cdot (b_1\hat{i} + b_2\hat{j} + b_3\hat{k})$.
2. Apply orthonormal unit vector properties ($\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$, all cross-terms zero).
3. Result: $\vec{a} \cdot \vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [angle, formula, dot-product]
- **Source:** general-component-expression

**Front:**
State the formula for finding the angle $\theta$ between two non-zero vectors $\vec{a}$ and $\vec{b}$ in terms of their components.

**Hint:**
Isolate $\cos\theta$ from the dot product definition $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$.

**Solution:**
**Answer:**
1. Start with $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$.
2. Substitute component expansions for the dot product and magnitudes.
3. Result: $\cos\theta = \frac{a_1 b_1 + a_2 b_2 + a_3 b_3}{\sqrt{a_1^2 + a_2^2 + a_3^2}\sqrt{b_1^2 + b_2^2 + b_3^2}}$.

## Card 4
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [sign, angle, dot-product, quadrants]
- **Source:** definition-and-sign

**Front:**
How does the sign of the dot product $\vec{a} \cdot \vec{b}$ relate to the angle $\theta$ between non-zero vectors $\vec{a}$ and $\vec{b}$?

**Hint:**
Examine the behavior of $\cos\theta$ for acute, right, and obtuse angles.

**Solution:**
**Answer:**
1. If $0 \le \theta < \frac{\pi}{2}$, $\cos\theta > 0 \implies \vec{a} \cdot \vec{b} > 0$ (acute angle).
2. If $\theta = \frac{\pi}{2}$, $\cos\theta = 0 \implies \vec{a} \cdot \vec{b} = 0$ (orthogonal / perpendicular).
3. If $\frac{\pi}{2} < \theta \le \pi$, $\cos\theta < 0 \implies \vec{a} \cdot \vec{b} < 0$ (obtuse angle).

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [projection, scalar-projection, vector-projection]
- **Source:** projections-section

**Front:**
What is the scalar projection (component) of vector $\vec{b}$ along the direction of a non-zero vector $\vec{a}$?

**Hint:**
It represents the length of the shadow of $\vec{b}$ on $\vec{a}$, taking sign into account.

**Solution:**
**Answer:**
1. Scalar projection of $\vec{b}$ on $\vec{a}$ is given by $|\vec{b}|\cos\theta$.
2. Using $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$, substitute into the expression.
3. Result: Scalar projection = $\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|} = \vec{b} \cdot \hat{a}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-projection, formula]
- **Source:** projections-section

**Front:**
What is the vector projection of vector $\vec{b}$ along the direction of a non-zero vector $\vec{a}$?

**Hint:**
Take the scalar projection of $\vec{b}$ along $\vec{a}$ and multiply it by the unit vector $\hat{a}$.

**Solution:**
**Answer:**
1. Vector projection is the scalar projection multiplied by the unit vector $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$.
2. Scalar projection is $\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|}$.
3. Result: Vector projection = $\left(\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|}\right)\hat{a} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|^2}\right)\vec{a}$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [cauchy-schwarz, inequality, derivation]
- **Source:** general-component-expression

**Front:**
State the Cauchy–Schwarz Inequality in vector form and briefly explain how it is derived from the dot product.

**Hint:**
Use the bounds of $\cos\theta$ in the angle formula.

**Solution:**
**Answer:**
1. The inequality states that $|\vec{a} \cdot \vec{b}| \le |\vec{a}||\vec{b}|$.
2. From the definition, $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|}$.
3. Since $|\cos\theta| \le 1$ for any real angle $\theta$, taking absolute values yields $|\vec{a} \cdot \vec{b}| \le |\vec{a}||\vec{b}|$.

## Card 8
- **Type:** application
- **Difficulty:** easy
- **Tags:** [orthogonality, condition, dot-product]
- **Source:** fundamental-properties

**Front:**
What is the necessary and sufficient condition for two non-zero vectors $\vec{a}$ and $\vec{b}$ to be orthogonal (perpendicular)?

**Hint:**
Check what happens to $\cos\theta$ when $\theta = 90^\circ$.

**Solution:**
**Answer:**
1. If $\vec{a} \perp \vec{b}$, the angle $\theta = \frac{\pi}{2}$.
2. Then $\cos\left(\frac{\pi}{2}\right) = 0$.
3. Therefore, $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\left(\frac{\pi}{2}\right) = 0$. Conversely, if $\vec{a}\cdot\vec{b}=0$ for non-zero vectors, they are orthogonal.

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [magnitude, square, dot-product]
- **Source:** fundamental-properties

**Front:**
How is the square of the magnitude of a vector $|\vec{a}|^2$ expressed using the dot product?

**Hint:**
Consider the dot product of a vector with itself.

**Solution:**
**Answer:**
1. Take the dot product of $\vec{a}$ with itself: $\vec{a} \cdot \vec{a}$.
2. The angle between $\vec{a}$ and $\vec{a}$ is $\theta = 0^\circ$, so $\cos 0^\circ = 1$.
3. Result: $\vec{a} \cdot \vec{a} = |\vec{a}||\vec{a}|\cos 0^\circ = |\vec{a}|^2$ (or $a^2$).

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-identity, expansion, dot-product]
- **Source:** fundamental-properties

**Front:**
Expand the dot product expression $|\vec{a} + \vec{b}|^2$ in terms of vector magnitudes and their dot product.

**Hint:**
Write $|\vec{a} + \vec{b}|^2$ as $(\vec{a} + \vec{b}) \cdot (\vec{a} + \vec{b})$ and distribute.

**Solution:**
**Answer:**
1. Write as $(\vec{a} + \vec{b}) \cdot (\vec{a} + \vec{b})$.
2. Expand using distributivity: $\vec{a}\cdot\vec{a} + \vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{a} + \vec{b}\cdot\vec{b}$.
3. Use commutativity ($\vec{a}\cdot\vec{b} = \vec{b}\cdot\vec{a}$) and $\vec{a}\cdot\vec{a} = |\vec{a}|^2$: $|\vec{a}|^2 + |\vec{b}|^2 + 2(\vec{a} \cdot \vec{b})$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebraic-identity, difference, dot-product]
- **Source:** fundamental-properties

**Front:**
Expand the dot product expression $|\vec{a} - \vec{b}|^2$ and show the algebraic expansion.

**Hint:**
Expand $(\vec{a} - \vec{b}) \cdot (\vec{a} - \vec{b})$ using dot product distribution.

**Solution:**
**Answer:**
1. Write as $(\vec{a} - \vec{b}) \cdot (\vec{a} - \vec{b})$.
2. Expand: $\vec{a}\cdot\vec{a} - \vec{a}\cdot\vec{b} - \vec{b}\cdot\vec{a} + \vec{b}\cdot\vec{b}$.
3. Combine terms: $|\vec{a}|^2 + |\vec{b}|^2 - 2(\vec{a} \cdot \vec{b})$.

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [parallelogram-law, diagonals, derivation]
- **Source:** fundamental-properties

**Front:**
Prove the parallelogram diagonal identity: $|\vec{a} + \vec{b}|^2 + |\vec{a} - \vec{b}|^2 = 2(|\vec{a}|^2 + |\vec{b}|^2)$.

**Hint:**
Add the expanded forms of $|\vec{a} + \vec{b}|^2$ and $|\vec{a} - \vec{b}|^2$.

**Solution:**
**Answer:**
1. Substitute expansions: $|\vec{a}+\vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 + 2(\vec{a}\cdot\vec{b})$ and $|\vec{a}-\vec{b}|^2 = |\vec{a}|^2 + |\vec{b}|^2 - 2(\vec{a}\cdot\vec{b})$.
2. Add both equations together.
3. The cross-terms $+2(\vec{a}\cdot\vec{b})$ and $-2(\vec{a}\cdot\vec{b})$ cancel out, yielding $2(|\vec{a}|^2 + |\vec{b}|^2)$.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, dot-product, vector-vs-scalar]
- **Source:** definition-and-sign

**Front:**
Why is the expression $(\vec{a} \cdot \vec{b}) \cdot \vec{c}$ mathematically invalid in standard vector algebra?

**Hint:**
Consider the nature (scalar or vector) of the result of the first dot product.

**Solution:**
**Answer:**
1. The dot product $\vec{a} \cdot \vec{b}$ produces a scalar (a real number).
2. The dot product operation requires two vectors as its operands.
3. You cannot dot a scalar with a vector $\vec{c}$, making $(\vec{a} \cdot \vec{b}) \cdot \vec{c}$ undefined.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, cancellation-law, vectors]
- **Source:** fundamental-properties

**Front:**
If $\vec{a} \cdot \vec{b} = \vec{a} \cdot \vec{c}$ and $\vec{a} \neq \vec{0}$, does this imply that $\vec{b} = \vec{c}$? Explain.

**Hint:**
Think about what happens to the perpendicular component when two vectors have the same projection.

**Solution:**
**Answer:**
1. No, this does not imply $\vec{b} = \vec{c}$.
2. Rewriting gives $\vec{a} \cdot (\vec{b} - \vec{c}) = 0$, which only means that vector $\vec{b} - \vec{c}$ is perpendicular to $\vec{a}$.
3. $\vec{b}$ and $\vec{c}$ can differ by any vector lying entirely in the plane orthogonal to $\vec{a}$.

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [geometry, projection, visualization]
- **Source:** definition-and-sign

**Front:**
In a geometric projection diagram of vector $\vec{a}$ onto $\vec{b}$, what right triangle relationship links $|\vec{a}|$, $\theta$, and the adjacent side length?

**Hint:**
Recall right-triangle trigonometry definitions involving cosine.

**Solution:**
**Answer:**
1. Form a right triangle with vector $\vec{a}$ as the hypotenuse and its projection along $\vec{b}$ as the adjacent side.
2. The adjacent side length is $|\vec{a}|\cos\theta$.
3. Multiplying by $|\vec{b}|$ gives the dot product magnitude relation $|\vec{a}||\vec{b}|\cos\theta$.

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [practice-mcq, dot-product, unit-vectors]
- **Source:** lesson-quiz-1

**Front:**
If $\vec{u}$ and $\vec{v}$ are unit vectors, what is the complete valid range of possible real values for their dot product $\vec{u} \cdot \vec{v}$?

**Hint:**
Recall that $\vec{u} \cdot \vec{v} = \cos\phi$ for unit vectors and consider the range of the cosine function.

**Solution:**
**Answer:**
1. For unit vectors, $\vec{u} \cdot \vec{v} = (1)(1)\cos\phi = \cos\phi$.
2. The cosine function ranges from $-1$ to $1$ for all real angles $\phi$.
3. Thus, the valid range is $[-1, 1]$.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work-done, physics-application, dot-product]
- **Source:** lesson-intro

**Front:**
How is the dot product used to calculate the work done $W$ by a constant force vector $\vec{F}$ acting on an object undergoing a displacement vector $\vec{s}$?

**Hint:**
Work equals the component of force along displacement multiplied by the displacement magnitude.

**Solution:**
**Answer:**
1. Work done is defined as $W = (|\vec{F}|\cos\theta)|\vec{s}|$.
2. Grouping terms gives $W = |\vec{F}||\vec{s}|\cos\theta$.
3. In vector notation, this is compactly expressed as $W = \vec{F} \cdot \vec{s}$.

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [perpendicular-component, vector-decomposition]
- **Source:** advanced-properties

**Front:**
What is the formula for the vector component of $\vec{b}$ that is perpendicular to a given non-zero vector $\vec{a}$?

**Hint:**
Subtract the parallel component (vector projection) of $\vec{b}$ along $\vec{a}$ from $\vec{b}$ itself.

**Solution:**
**Answer:**
1. The parallel component of $\vec{b}$ along $\vec{a}$ is $\vec{b}_{\parallel} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|^2}\right)\vec{a}$.
2. The perpendicular component is $\vec{b}_{\perp} = \vec{b} - \vec{b}_{\parallel}$.
3. Result: $\vec{b}_{\perp} = \vec{b} - \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|^2}\right)\vec{a}$.

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [orthonormal-basis, standard-vectors]
- **Source:** fundamental-properties

**Front:**
What are the dot products among the standard orthonormal basis vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$?

**Hint:**
Consider whether any two distinct standard axes are perpendicular, and what the angle of each axis with itself is.

**Solution:**
**Answer:**
1. For identical unit vectors, $\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$ (angle $0^\circ$).
2. For distinct orthogonal unit vectors, $\hat{i}\cdot\hat{j} = \hat{j}\cdot\hat{k} = \hat{k}\cdot\hat{i} = 0$ (angle $90^\circ$).
3. This orthogonality simplifies 3D Cartesian dot products.

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [maximum-value, inequality, cauchy-schwarz]
- **Source:** lesson-quiz-3

**Front:**
Using the dot product / Cauchy–Schwarz inequality, what is the maximum possible value of $3a + 4b + 12c$ given that $a^2 + b^2 + c^2 = 1$ for real numbers $a, b, c$?

**Hint:**
Express the linear combination as a dot product between $(3, 4, 12)$ and $(a, b, c)$.

**Solution:**
**Answer:**
1. Express as dot product: $(3\hat{i} + 4\hat{j} + 12\hat{k}) \cdot (a\hat{i} + b\hat{j} + c\hat{k}) = 3a + 4b + 12c$.
2. By Cauchy–Schwarz, dot product $\le |3\hat{i} + 4\hat{j} + 12\hat{k}||a\hat{i} + b\hat{j} + c\hat{k}|$.
3. Compute magnitude: $\sqrt{3^2 + 4^2 + 12^2} \times \sqrt{1} = 13 \times 1 = 13$. Maximum value is $13$.
