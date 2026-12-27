---
deckId: "jee-mathematics-vector-algebra-vector-basics-types-and-scalar-multiplication-deck-01"
lessonId: "jee-mathematics-vector-algebra-vector-basics-types-and-scalar-multiplication"
title: "Vector Basics, Types of Vectors, and Scalar Multiplication"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Definitions, formulas, worked examples, classifications, and JEE traps for vectors, directed line segments, special vectors, scalar multiplication, and coplanarity."
cardCount: 20
---

# Vector Basics, Types of Vectors, and Scalar Multiplication

Definitions, formulas, worked examples, classifications, and JEE traps for vectors, directed line segments, special vectors, scalar multiplication, and coplanarity.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** scalars, vectors, definitions, physical-quantities
- **Source:** Physical Quantities: Scalars vs. Vectors

**Front:**
What three conditions must a physical quantity satisfy to be classified as a vector quantity, and how does this differ from a scalar quantity?

**Hint:**
Think beyond just having a size and a direction — there is an extra algebraic requirement involving how quantities combine.

**Solution:**
**Answer:** A vector quantity has both magnitude and direction **and** obeys the vector law of addition; a scalar quantity has magnitude only and no direction.

- Scalar quantities: mass, length, time, density, energy — any real number is a scalar.
- Vector quantities: velocity, momentum, force, displacement — magnitude + direction + meaningful vector addition.
- Trap: having magnitude and direction alone is not sufficient; the quantity must also obey the vector law of addition.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** directed-line-segment, length, support, sense
- **Source:** Directed Line Segment: Length, Support, and Sense

**Front:**
What is a directed line segment, and what are the three attributes that completely characterize $\vec{AB}$?

**Hint:**
Recall how the two endpoints are distinguished and the geometric features used to describe the arrow from one endpoint to the other.

**Solution:**
**Answer:** A portion of a straight line with distinguished initial point $A$ and terminal point $B$; it is characterized by length, support, and sense.

- Length: the distance between $A$ and $B$, denoted $|\vec{AB}|$ (or $AB$).
- Support: the unlimited straight line of which $\vec{AB}$ is a part.
- Sense: the orientation from initial point $A$ to terminal point $B$.
- Because the endpoints are ordered, $\vec{AB}$ and $\vec{BA}$ are different vectors.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** equal-vectors, definitions, components
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
State all conditions under which two vectors are said to be equal, both geometrically and in component form.

**Hint:**
Check magnitude, direction, the physical quantity represented, and how their lines of support relate.

**Solution:**
**Answer:** Two vectors are equal iff they have the same magnitude, the same direction, represent the same physical quantity, and have the same or parallel lines of support.

- In component form, two vectors are equal if they have equal components in an arbitrary direction (e.g., equal $\hat{i}$, $\hat{j}$, and $\hat{k}$ components).
- Trap: a $5\text{ m/s}$ velocity due East and a $5\text{ N}$ force due East are not equal — different physical quantities.
- Two $5\text{ m/s}$ velocities due East along parallel tracks are equal vectors.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** magnitude, 3d-vector, components, formulas
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
Write the formula for the magnitude of $\vec{A} = x\hat{i} + y\hat{j} + z\hat{k}$ in 3D Cartesian coordinates.

**Hint:**
Extend the 2D Pythagorean distance formula to three perpendicular coordinate directions.

**Solution:**
**Answer:** $|\vec{A}| = \sqrt{x^2 + y^2 + z^2}$.

- Applies to any vector written in component form $\vec{A} = x\hat{i} + y\hat{j} + z\hat{k}$.
- The standard unit vectors along the $x$, $y$, and $z$ axes are $\hat{i}$, $\hat{j}$, and $\hat{k}$.
- Trap: square each component including its sign — the square removes the sign, so $(-5)^2 = 25$.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** unit-vector, normalization, formulas, domain
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
Give the formula for the unit vector $\hat{a}$ along a vector $\vec{a}$, including its validity condition.

**Hint:**
Scaling a vector by a positive number changes its length but not its direction; choose the scaling factor that makes the length one.

**Solution:**
**Answer:** $\hat{a} = \dfrac{\vec{a}}{|\vec{a}|}$, valid only when $|\vec{a}| \neq 0$ (i.e., $\vec{a} \neq \vec{0}$).

- Dividing by the positive magnitude $|\vec{a}|$ scales the length to $1$ without altering direction.
- The zero vector has $|\vec{0}| = 0$ and arbitrary direction, so it has no unit vector.
- Trap: dividing by $|\vec{a}|$ (not by $|\vec{a}|^2$) is required.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** unit-vector, magnitude, direction, formulas
- **Source:** Quick Formula Summary

**Front:**
Write the formula for a vector of magnitude $k$ in the direction of a non-zero vector $\vec{a}$, and state the condition for it to point in the same direction as $\vec{a}$.

**Hint:**
First capture the pure direction with length one, then stretch it to the required length.

**Solution:**
**Answer:** $k\hat{a} = k\dfrac{\vec{a}}{|\vec{a}|}$, with $|\vec{a}| \neq 0$ and $k > 0$ for the same direction.

- $\hat{a} = \vec{a}/|\vec{a}|$ gives the unit vector along $\vec{a}$.
- Multiplying by $k$ scales the magnitude to $k$ while preserving direction when $k > 0$.
- Trap: $k(\vec{a})$ is not the answer — the direction vector must be normalized first.

## Card 7

- **Type:** formula
- **Difficulty:** easy
- **Tags:** scalar-multiplication, magnitude, direction, formulas
- **Source:** Scalar Multiplication and Its Algebraic Properties

**Front:**
For a vector $\vec{a}$ and a scalar $m \in \mathbb{R}$, give the magnitude of $m\vec{a}$ and describe its direction for $m > 0$, $m < 0$, and $m = 0$.

**Hint:**
Think about how stretching, flipping, or collapsing the arrow affects its length and sense.

**Solution:**
**Answer:** $|m\vec{a}| = |m|\,|\vec{a}|$; same direction as $\vec{a}$ if $m > 0$, opposite direction if $m < 0$, and $m\vec{a} = \vec{0}$ if $m = 0$.

- $m\vec{a}$ is always parallel to $\vec{a}$.
- The modulus is scaled by $|m|$, which is always non-negative.
- Trap: writing $|m\vec{a}| = m|\vec{a}|$ fails for negative $m$.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** scalar-multiplication, algebraic-properties, distributivity
- **Source:** Scalar Multiplication and Its Algebraic Properties

**Front:**
List the four algebraic properties of scalar multiplication for vectors $\vec{a}, \vec{b}$ and scalars $m, n \in \mathbb{R}$.

**Hint:**
Compare them with the familiar commutative, associative, and distributive laws of real-number algebra.

**Solution:**
**Answer:** (1) $m\vec{a} = \vec{a}m = m\vec{a}$; (2) $m(n\vec{a}) = n(m\vec{a}) = (mn)\vec{a}$; (3) $(m+n)\vec{a} = m\vec{a} + n\vec{a}$; (4) $m(\vec{a}+\vec{b}) = m\vec{a} + m\vec{b}$.

- Commutativity with scalar: scalar and vector can be written in either order.
- Associativity: scalars can be multiplied together first.
- Distributivity holds over both scalar addition and vector addition.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** unit-vector, zero-vector, derivation, domain
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
Explain why $\hat{a} = \vec{a}/|\vec{a}|$ has magnitude $1$ and direction of $\vec{a}$, and why the zero vector has no unit vector.

**Hint:**
Consider the effect of dividing by a positive scalar on length and sense, then check what happens when the denominator vanishes.

**Solution:**
**Answer:** Dividing by the positive scalar $|\vec{a}|$ scales length to $|\vec{a}|/|\vec{a}| = 1$ and keeps the sense unchanged; for $\vec{a} = \vec{0}$, $|\vec{a}| = 0$ makes division undefined.

- $\vec{a}/|\vec{a}|$ is a positive scalar multiple of $\vec{a}$, so its direction matches $\vec{a}$.
- Its magnitude is $\left|\vec{a}/|\vec{a}|\right| = |\vec{a}|/|\vec{a}| = 1$.
- For $\vec{a} = \vec{0}$, the denominator is zero and the direction is arbitrary, so $\hat{0}$ does not exist.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** coplanar-vectors, free-vectors, derivation
- **Source:** Coplanar, Co-initial, and Coterminous Vectors

**Front:**
Prove that any two free vectors are always coplanar.

**Hint:**
Use the freedom to translate a free vector parallel to itself, then think about two lines through one point.

**Solution:**
**Answer:** Two free vectors are always coplanar because they can be translated to share a common initial point, and any two lines through a point lie in a single plane.

- Free vectors can be shifted parallel to themselves without changing magnitude or direction.
- After translation, their lines of support either coincide (if parallel) or intersect at the common initial point.
- Any two intersecting or parallel lines always lie in a single plane.
- Trap: this guarantee holds for two free vectors, not for three arbitrary vectors.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** unit-vector, 3d-vector, worked-example
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
Find the unit vector in the direction of $\vec{A} = 3\hat{i} + 4\hat{j} - 5\hat{k}$.

**Hint:**
Compute the 3D magnitude first, confirm it is non-zero, then divide each component by that magnitude.

**Solution:**
**Answer:** $\hat{A} = \dfrac{3\hat{i} + 4\hat{j} - 5\hat{k}}{5\sqrt{2}}$.

- $|\vec{A}| = \sqrt{3^2 + 4^2 + (-5)^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}$.
- Since $|\vec{A}| \neq 0$, the unit vector exists.
- $\hat{A} = \vec{A}/|\vec{A}| = (3\hat{i} + 4\hat{j} - 5\hat{k})/(5\sqrt{2})$.
- Trap: keep the sign of the $\hat{k}$ component negative.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** unit-vector, magnitude, direction, worked-example
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
Find a vector $\vec{B}$ in the direction of $3\hat{i} + 4\hat{j} + 5\hat{k}$ such that $\vec{B}$ has magnitude $3$.

**Hint:**
Separate the problem into finding the pure direction and then imposing the required length.

**Solution:**
**Answer:** $\vec{B} = \dfrac{9\hat{i} + 12\hat{j} + 15\hat{k}}{5\sqrt{2}}$.

- Let $\vec{v} = 3\hat{i} + 4\hat{j} + 5\hat{k}$; then $|\vec{v}| = \sqrt{9+16+25} = \sqrt{50} = 5\sqrt{2}$.
- Unit vector: $\hat{v} = (3\hat{i} + 4\hat{j} + 5\hat{k})/(5\sqrt{2})$.
- Scale by $3$: $\vec{B} = 3\hat{v} = 3(3\hat{i} + 4\hat{j} + 5\hat{k})/(5\sqrt{2})$.
- Trap: multiplying the original vector by $3$ gives magnitude $15\sqrt{2}$, not $3$.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** scalar-multiplication, magnitude, worked-example
- **Source:** Scalar Multiplication and Its Algebraic Properties

**Front:**
Given $\vec{a} = 2\hat{i} - 3\hat{j} + 6\hat{k}$, find $-2\vec{a}$ and verify that $|-2\vec{a}| = |-2|\,|\vec{a}|$.

**Hint:**
Multiply each component by the scalar, then compare the direct magnitude of the result with twice the original magnitude.

**Solution:**
**Answer:** $-2\vec{a} = -4\hat{i} + 6\hat{j} - 12\hat{k}$, and $|-2\vec{a}| = 14 = 2 \times 7 = |-2|\,|\vec{a}|$.

- $-2\vec{a} = -2(2\hat{i} - 3\hat{j} + 6\hat{k}) = -4\hat{i} + 6\hat{j} - 12\hat{k}$.
- $|\vec{a}| = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$.
- $|-2\vec{a}| = \sqrt{16 + 36 + 144} = \sqrt{196} = 14 = |-2| \times 7$.
- Since $-2 < 0$, $-2\vec{a}$ points opposite to $\vec{a}$ with twice its magnitude.

## Card 14

- **Type:** application
- **Difficulty:** medium
- **Tags:** co-initial, coterminous, coplanar, tetrahedron
- **Source:** Coplanar, Co-initial, and Coterminous Vectors

**Front:**
In a tetrahedron $OABC$ (where $O, A, B, C$ do not all lie in one plane), classify $\vec{OA}, \vec{OB}, \vec{OC}$; state whether $\vec{OA}$ and $\vec{OB}$ alone are coplanar; and classify $\vec{AO}, \vec{BO}, \vec{CO}$.

**Hint:**
Check shared starting points, shared ending points, and whether the lines of support can all be parallel to one plane.

**Solution:**
**Answer:** $\vec{OA}, \vec{OB}, \vec{OC}$ are co-initial and not coplanar; $\vec{OA}$ and $\vec{OB}$ alone are always coplanar; $\vec{AO}, \vec{BO}, \vec{CO}$ are coterminous.

- $\vec{OA}, \vec{OB}, \vec{OC}$ all start at $O$, so they are co-initial; the tetrahedron is 3D, so the three are not coplanar.
- Any two free vectors are always coplanar — $\vec{OA}$ and $\vec{OB}$ define the plane $OAB$.
- $\vec{AO}, \vec{BO}, \vec{CO}$ all end at $O$, so they are coterminous.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** free-vectors, localized-vectors, classification, comparison
- **Source:** Classification: Free Vectors vs. Localized Vectors

**Front:**
Compare free vectors and localized vectors with respect to translation in space, physical effect, examples, and their role in JEE Mathematics.

**Hint:**
Ask whether shifting the vector parallel to itself leaves its physical effect unchanged or changes it.

**Solution:**
**Answer:** Free vectors can be translated without altering their physical effect (displacement, velocity; standard in JEE Math); localized vectors change their physical effect when translated (force in rotational motion, since torque changes).

- Free vector: translation allowed, magnitude and direction preserved, effect unchanged.
- Localized vector: magnitude and direction preserved, but the point/line of application matters.
- JEE Math generally deals with free vectors only; localized vectors appear mainly in rotational mechanics.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** unit-vectors, 3d-space, plane, line, comparison
- **Source:** Distinct Unit Vectors Perpendicular or Parallel to a Plane or Line

**Front:**
In 3D space, state the number of distinct unit vectors (a) perpendicular to a given plane, (b) parallel to a given plane, (c) perpendicular to a given line, and (d) parallel to a given line.

**Hint:**
Distinguish between fixing a normal direction to a plane versus allowing rotation around a line.

**Solution:**
**Answer:** (a) $2$; (b) infinitely many; (c) infinitely many; (d) $2$.

- Perpendicular to a plane: $\hat{n}$ and $-\hat{n}$ (one on each side).
- Parallel to a plane: any direction in the plane, $0 \le \theta < 2\pi$.
- Perpendicular to a line: all unit vectors in a plane perpendicular to the line.
- Parallel to a line: one in each of the two opposite senses along the line.

## Card 17

- **Type:** trap
- **Difficulty:** easy
- **Tags:** finite-rotation, vector-addition, trap
- **Source:** Common Mistakes and JEE Traps

**Front:**
A finite rotation of a rigid body through $60^\circ$ about an axis has both magnitude and direction. Why is it still not a vector?

**Hint:**
Test whether performing two such rotations in different orders gives the same result.

**Solution:**
**Answer:** Finite rotations of a rigid body do not obey the vector law of addition, so they are not vectors.

- Rotating a book $90^\circ$ about the $x$-axis then $90^\circ$ about the $y$-axis gives a different orientation than the reverse order.
- Vector addition requires commutativity/consistency; finite rotations fail this requirement.
- Trap: magnitude and direction alone do not make a quantity a vector — vector addition must also be defined and meaningful.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** scalar-multiplication, magnitude, absolute-value, trap
- **Source:** Common Mistakes and JEE Traps

**Front:**
If $m = -3$ and $|\vec{a}| = 4$, what is $|m\vec{a}|$, and what is wrong with writing $|m\vec{a}| = m|\vec{a}|$?

**Hint:**
Remember that a magnitude can never be negative, regardless of the sign of the scalar.

**Solution:**
**Answer:** $|m\vec{a}| = |-3| \times 4 = 12$; writing $m|\vec{a}|$ would give $-12$, which is impossible for a magnitude.

- Correct formula: $|m\vec{a}| = |m|\,|\vec{a}|$.
- $|-3| = 3$, so $|m\vec{a}| = 3 \times 4 = 12$.
- Trap: omitting the absolute value bars on $m$ produces a negative magnitude.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** directed-line-segment, diagram, length, sense
- **Source:** Directed Line Segment: Length, Support, and Sense
- **Asset:** assets/vec-ab-directed-segment.webp

**Front:**
The figure shows a directed line segment from initial point $A$ to terminal point $B$. Using the figure, compare $\vec{AB}$ and $\vec{BA}$ in terms of length, support, and sense.

**Hint:**
Look at which endpoint the arrow starts from and which it points toward, then reverse the roles.

**Solution:**
**Answer:** $|\vec{AB}| = |\vec{BA}|$ and they share the same support, but their senses are opposite, so $\vec{AB} \neq \vec{BA}$.

- Length: both span the same distance between $A$ and $B$.
- Support: both lie on the same unlimited straight line through $A$ and $B$.
- Sense: $\vec{AB}$ points from $A$ to $B$, while $\vec{BA}$ points from $B$ to $A$.
- Trap: reversing the endpoints changes the vector even though the length is unchanged.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** unit-vector, symbolic-vector, domain, quick-check
- **Source:** Special Vectors: Zero, Unit, and Equal Vectors

**Front:**
For $\vec{A} = a\hat{i} + (b+c)\hat{j} + c\hat{k}$, write the unit vector along $\vec{A}$ and state the exact condition on $a, b, c$ for which it fails to exist.

**Hint:**
Apply the standard normalization formula symbolically, then ask when the denominator can become zero.

**Solution:**
**Answer:** $\hat{A} = \dfrac{a\hat{i} + (b+c)\hat{j} + c\hat{k}}{\sqrt{a^2 + (b+c)^2 + c^2}}$, which fails to exist only when $a = b = c = 0$.

- Magnitude: $|\vec{A}| = \sqrt{a^2 + (b+c)^2 + c^2}$.
- For $\hat{A}$ to be defined, $|\vec{A}| \neq 0$, i.e., $a^2 + (b+c)^2 + c^2 > 0$.
- This requires $a = 0$, $b + c = 0$, and $c = 0$ simultaneously, i.e., $a = b = c = 0$.
- Trap: the denominator is not $\sqrt{a^2 + b^2 + c^2}$, and $b + c = 0$ alone does not make the vector zero.
