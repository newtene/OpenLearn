---
deckId: "jee-mathematics-circle-radical-axis-coaxial-and-orthogonality-deck-01"
lessonId: "jee-mathematics-circle-radical-axis-coaxial-and-orthogonality"
title: "Radical Axis and Radical Centre"
subject: "Mathematics"
chapter: "Circle"
description: "Master the definition, geometric properties, equations, and radical centre of the radical axis of circles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** radical-axis, power-of-a-point, circle-geometry
- **Source:** lesson-radical-axis-coaxial-and-orthogonality

**Front:** What is the fundamental geometric definition of the radical axis of two circles?

**Hint:** Think about the locus of points where a specific algebraic measure relative to two circles is equal.

**Solution:**
**Answer:** The radical axis of two circles is defined as the locus of a point that moves such that the lengths of the tangents drawn from it to the two circles are equal. Equivalently, it is the locus of points having equal power with respect to both circles.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** radical-axis, standard-form, equation
- **Source:** lesson-radical-axis-coaxial-and-orthogonality

**Front:** Given two circles in standard normalized form $S_1 \equiv x^2 + y^2 + 2g_1x + 2f_1y + c_1 = 0$ and $S_2 \equiv x^2 + y^2 + 2g_2x + 2f_2y + c_2 = 0$, what is the algebraic equation of their radical axis?

**Hint:** Set the powers of a point $P(x, y)$ with respect to both circles equal to each other ($S_1 = S_2$).

**Solution:**
**Answer:** The equation of the radical axis is given by $S_1 - S_2 = 0$, which expands to $2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0$.

## Card 3
- **Type:** trap
- **Difficulty:** medium
- **Tags:** radical-axis, normalization, common-mistake
- **Source:** lesson-radical-axis-coaxial-and-orthogonality

**Front:** Why is it critical to normalize the coefficients of $x^2$ and $y^2$ to $1$ before subtracting two circle equations to find their radical axis?

**Hint:** Consider what happens to the quadratic terms $x^2$ and $y^2$ if the equations have different leading coefficients.

**Solution:**
**Answer:** If the coefficients of $x^2$ and $y^2$ are not both $1$ (e.g., $3x^2 + \dots$ and $x^2 + \dots$), subtracting the equations will not cancel the quadratic terms, resulting in a conic (circle) rather than a linear equation (straight line).

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** radical-axis, line-properties, geometry
- **Source:** lesson-radical-axis-coaxial-and-orthogonality

**Front:** What is the geometric orientation of the radical axis of two non-concentric circles with respect to the line segment joining their centres?

**Hint:** Express the vector or slope relation between the line of centres and the radical axis equation $2(g_1 - g_2)x + 2(f_1 - f_2)y + (c_1 - c_2) = 0$.

**Solution:**
**Answer:** The radical axis of two circles is always perpendicular to the line of centres joining the centres of the two circles.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** radical-axis, common-chord, intersecting-circles
- **Source:** lesson-radical-axis-coaxial-and-orthogonality

**Front:** How does the radical axis of two intersecting circles relate to their common chord?

**Hint:** Think about what $S_1 - S_2 = 0$ represents for points that lie on both circles.

**Solution:**
**Answer:** When two circles intersect at two distinct real points, their radical axis is precisely the straight line containing their common chord. When the circles do not intersect, the radical axis still exists as a real line outside both circles.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** radical-axis, tangency, derivation
- **Source:** lesson-radical-axis-coaxial-and-orthogonality

**Front:** Derive how the radical axis passes through the midpoint of the common tangent segment when two circles touch externally or internally.

**Hint:** Consider the tangent lengths from a point on the direct common tangent to both circles.

**Solution:**
**Answer:** For touching circles, the point of contact has equal tangent length $0$ to both circles, so the radical axis passes through the point of contact and is perpendicular to the line of centres.

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** radical-centre, three-circles, concurrence
- **Source:** lesson-radical-centre

**Front:** What is the radical centre of three given circles whose centres are non-collinear?

**Hint:** Consider the pairwise radical axes of three circles $S_1, S_2, S_3$.

**Solution:**
**Answer:** The radical centre of three circles is the unique point of concurrence of their three pairwise radical axes ($S_1 - S_2 = 0$, $S_2 - S_3 = 0$, and $S_3 - S_1 = 0$).

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** radical-centre, tangent-lengths, property
- **Source:** lesson-radical-centre

**Front:** What is the property of tangent lengths drawn from the radical centre of three circles to each of the three circles?

**Hint:** Use the definition of radical axis applied to pairs $(S_1, S_2)$, $(S_2, S_3)$, and $(S_3, S_1)$.

**Solution:**
**Answer:** The lengths of the tangents drawn from the radical centre to all three circles are equal in magnitude ($\sqrt{S_1} = \sqrt{S_2} = \sqrt{S_3}$).

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** radical-centre, orthogonal-circle, construction
- **Source:** lesson-radical-centre

**Front:** How is the radical centre used to construct a circle that cuts three given circles orthogonally?

**Hint:** Think about the centre and radius squared of a circle orthogonal to all three.

**Solution:**
**Answer:** The radical centre serves as the centre of the orthogonal circle, and its radius squared equals the power of the radical centre with respect to any of the three given circles ($r^2 = S_1$).

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** radical-centre, real-circle, domain-trap
- **Source:** lesson-radical-centre

**Front:** What condition must the radical centre satisfy for a *real* circle orthogonal to three given circles to actually exist?

**Hint:** Look at the formula for the squared radius of the orthogonal circle in terms of power at the radical centre.

**Solution:**
**Answer:** The radical centre must lie strictly *outside* all three circles (i.e., its power with respect to each circle must be positive, $S_1 > 0, S_2 > 0, S_3 > 0$), ensuring $r^2 > 0$.

## Card 11
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** radical-centre, linear-independence, consistency
- **Source:** lesson-radical-centre

**Front:** Explain why the three pairwise radical axes of three circles are guaranteed to be concurrent.

**Hint:** Express the third radical equation as a linear combination of the first two ($S_1 - S_2 + S_2 - S_3 + S_3 - S_1 \equiv 0$).

**Solution:**
**Answer:** Since $(S_1 - S_2) + (S_2 - S_3) + (S_3 - S_1) = 0$, any point satisfying any two of the radical axis equations identically satisfies the third, proving concurrence.

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** radical-axis, problem-solving, mcq-style
- **Source:** quiz-rco-1

**Front:** Find the radical axis of $x^2 + y^2 + 2x + 4y - 1 = 0$ and $x^2 + y^2 - 4x + 2y + 3 = 0$.

**Hint:** Both circles are normalized. Subtract the second equation from the first ($S_1 - S_2 = 0$).

**Solution:**
**Answer:** Subtracting $S_2$ from $S_1$ gives $(2 - (-4))x + (4 - 2)y + (-1 - 3) = 0 \implies 6x + 2y - 4 = 0$, which simplifies to $3x + y - 2 = 0$.

## Card 13
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** radical-centre, coordinate-geometry, problem-solving
- **Source:** quiz-rco-3

**Front:** Find the radical centre of $S_1 \equiv x^2 + y^2 - 2x - 2y + 1 = 0$, $S_2 \equiv x^2 + y^2 + 4x - 2y + 4 = 0$, and $S_3 \equiv x^2 + y^2 - 2x + 6y + 9 = 0$.

**Hint:** Compute $S_1 - S_2 = 0$ to find $x$, and $S_1 - S_3 = 0$ to find $y$.

**Solution:**
**Answer:** $S_1 - S_2 = -6x - 3 = 0 \implies x = -1/2$. $S_1 - S_3 = -8y - 8 = 0 \implies y = -1$. The radical centre is $\left(-\frac{1}{2}, -1\right)$.

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** coaxial-system, definition, family-of-circles
- **Source:** lesson-coaxial-systems

**Front:** What is a coaxial system of circles?

**Hint:** Consider a set of circles that all share a common property regarding radical axes.

**Solution:**
**Answer:** A coaxial system of circles is a family of circles every pair of which has the *same* radical axis.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** coaxial-system, standard-equation, parameter
- **Source:** lesson-coaxial-systems

**Front:** What is the simplest standard equation representing a coaxial system of circles whose common radical axis is the $y$-axis ($x = 0$)?

**Hint:** Vary only the coefficient of $x$ while keeping the constant term $c$ and $y^2$ coefficient fixed.

**Solution:**
**Answer:** $x^2 + y^2 + 2gx + c = 0$, where $c$ is a fixed constant and $g$ is a variable parameter.

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** coaxial-system, limiting-points, base-circles
- **Source:** lesson-coaxial-systems

**Front:** What are the limiting points of a coaxial system of circles?

**Hint:** Consider circles in the coaxial system that degenerate to point circles (radius $r = 0$).

**Solution:**
**Answer:** Limiting points are point circles (zero radius) belonging to the coaxial system, located on the line of centres, representing degenerate circles of radius $r = 0$.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** coaxial-system, base-circles, generation
- **Source:** lesson-coaxial-systems

**Front:** Given two base circles $S_1 = 0$ and $S_2 = 0$, what are two standard ways to write the equation of the coaxial system generated by them?

**Hint:** Think of linear combinations using either $S_1 + \lambda(S_1 - S_2) = 0$ or $S_1 + \lambda S_2 = 0$ ($\lambda \neq -1$).

**Solution:**
**Answer:** The coaxial system can be written as $S_1 + \lambda(S_1 - S_2) = 0$ (circle + $\lambda \times$ radical axis) or $S_1 + \lambda S_2 = 0$ where $\lambda \neq -1$ (pencil of circles through intersection points).

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** circle-line-family, equation, coaxial
- **Source:** lesson-coaxial-systems

**Front:** If $S = 0$ is a circle and $P = 0$ is a straight line (radical axis), what does the equation $S + \lambda P = 0$ represent for arbitrary real $\lambda$?

**Hint:** Check the degree and coefficients of $x^2$ and $y^2$.

**Solution:**
**Answer:** It represents a coaxial system of circles passing through the intersection points of the circle $S = 0$ and the line $P = 0$ (or tangent to $P = 0$ if they are tangential).

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** coaxial-system, parameter-limit, trap
- **Source:** lesson-coaxial-systems

**Front:** In the circle family equation $S_1 + \lambda S_2 = 0$, why must the parameter restriction $\lambda \neq -1$ be strictly enforced?

**Hint:** Substitute $\lambda = -1$ into $S_1 + \lambda S_2 = 0$.

**Solution:**
**Answer:** When $\lambda = -1$, the equation becomes $S_1 - S_2 = 0$, which is a straight line (the radical axis), not a circle. Thus $\lambda = -1$ must be excluded to keep the family entirely composed of circles.

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** coaxial-system, problem-solving, passing-through-point
- **Source:** lesson-coaxial-systems

**Front:** A coaxial system is given by $x^2 + y^2 - 4x + 2y + 1 + \lambda(x - y + 2) = 0$. How do you find the specific circle of this system passing through $(1, 1)$?

**Hint:** Substitute the point $(1, 1)$ into the family equation to solve for $\lambda$.

**Solution:**
**Answer:** Substitute $(1, 1)$ into $(1 + 1 - 4 + 2 + 1) + \lambda(1 - 1 + 2) = 0$, giving $1 + 2\lambda = 0 \implies \lambda = -1/2$. Substituting $\lambda = -1/2$ back yields the required circle.
