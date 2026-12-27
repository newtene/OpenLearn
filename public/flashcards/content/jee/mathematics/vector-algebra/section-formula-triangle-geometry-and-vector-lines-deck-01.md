---
deckId: "jee-mathematics-vector-algebra-section-formula-triangle-geometry-and-vector-lines-deck-01"
lessonId: "jee-mathematics-vector-algebra-section-formula-triangle-geometry-and-vector-lines"
title: "Section Formula, Triangle Geometry, and Vector Lines Deck 1"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Master internal and external section formulas, midpoint vectors, triangle centroids, Euler line relations, vector equations of lines, and angle bisectors."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [section-formula, position-vectors, internal-division]
- **Source:** lesson notes (Section Formula: Internal, Midpoint, and External Division)
- **Front:** What is the fundamental geometric meaning of the internal section formula $\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}$ for two points $A(\vec{a})$ and $B(\vec{b})$?
- **Hint:** Think of how weights are assigned when a point divides a segment into ratio $m : n$.
- **Solution:**
  **Answer:** The position vector $\vec{r}$ represents a weighted average (or center of mass) of the position vectors $\vec{a}$ and $\vec{b}$, where the weight $m$ is assigned to point $B$ and weight $n$ is assigned to point $A$.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [triangle-geometry, centroid]
- **Source:** lesson notes (Centroid of a Triangle)
- **Front:** What is the position vector of the centroid $G$ of $\triangle ABC$ with vertex position vectors $\vec{a}, \vec{b}, \vec{c}$?
- **Hint:** It is the arithmetic mean of the position vectors of the three vertices.
- **Solution:**
  **Answer:** $\vec{G} = \frac{\vec{a} + \vec{b} + \vec{c}}{3}$, which is symmetric and lies at the intersection of the three medians.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [vector-lines, skew-lines, coplanar]
- **Source:** lesson notes (Geometric Relationships Between Two Lines in Space)
- **Front:** Define skew lines in 3D space and state how they differ from parallel or intersecting lines.
- **Hint:** Do they lie in the same plane? Do they ever meet?
- **Solution:**
  **Answer:** Skew lines are two lines in 3D space that are neither parallel nor intersecting. Unlike coplanar lines, they do not lie in the same plane and never intersect.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [section-formula, midpoint]
- **Source:** lesson notes (Midpoint Formula)
- **Front:** Write the position vector of the midpoint $C$ of a line segment joining $A(\vec{a})$ and $B(\vec{b})$ in vector notation.
- **Hint:** Substitute equal ratios into the internal division formula.
- **Solution:**
  **Answer:** $\vec{r} = \frac{\vec{a} + \vec{b}}{2}$, obtained by setting $m = 1$ and $n = 1$ in the internal division formula.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [section-formula, external-division]
- **Source:** lesson notes (External Division)
- **Front:** What is the vector formula for the point $C(\vec{r})$ dividing the segment joining $A(\vec{a})$ and $B(\vec{b})$ externally in the ratio $m : n$ ($m \neq n$)?
- **Hint:** Notice the difference in signs compared to the internal division formula.
- **Solution:**
  **Answer:** $\vec{r} = \frac{m\vec{b} - n\vec{a}}{m - n}$, derived from the condition $n(\vec{r} - \vec{a}) = m(\vec{r} - \vec{b})$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle-geometry, euler-line]
- **Source:** lesson notes (Euler Line Relation)
- **Front:** State the vector Euler line relation connecting the orthocenter $O$, centroid $G$, and circumcenter $S$ of a triangle.
- **Hint:** The centroid divides the segment joining the orthocenter and circumcenter in the ratio $2:1$.
- **Solution:**
  **Answer:** $\vec{G} = \frac{\vec{O} + 2\vec{S}}{3}$ (or equivalently, $\vec{O} + 2\vec{S} = 3\vec{G} = \vec{a} + \vec{b} + \vec{c}$).

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-lines, equation-of-a-line]
- **Source:** lesson notes (Form 1: Line Through a Given Point and Parallel to a Given Vector)
- **Front:** What is the vector parametric equation of a straight line passing through a point $A(\vec{a})$ and parallel to a non-zero direction vector $\vec{b}$?
- **Hint:** Position vector of any point on the line equals a fixed point plus a scalar multiple of the direction vector.
- **Solution:**
  **Answer:** $\vec{r} = \vec{a} + t\vec{b}$, where $t \in \mathbb{R}$ is a scalar parameter.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vector-lines, two-point-form]
- **Source:** lesson notes (Form 2: Line Through Two Given Points)
- **Front:** Write the vector equation of a line passing through two distinct points $A(\vec{a})$ and $B(\vec{b})$ using parameter $t$.
- **Hint:** The direction vector is $\vec{b} - \vec{a}$.
- **Solution:**
  **Answer:** $\vec{r} = \vec{a} + t(\vec{b} - \vec{a}) = (1 - t)\vec{a} + t\vec{b}$, where $t \in \mathbb{R}$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [section-formula, internal-division, proof]
- **Source:** lesson notes (Internal Division Derivation)
- **Front:** Outline the two-step vector derivation of the internal division formula $\vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}$ given $n\vec{AC} = m\vec{CB}$.
- **Hint:** Substitute $\vec{AC} = \vec{r} - \vec{a}$ and $\vec{CB} = \vec{b} - \vec{r}$, then solve for $\vec{r}$.
- **Solution:**
  **Answer:** 
  1. Substitute position vectors: $n(\vec{r} - \vec{a}) = m(\vec{b} - \vec{r})$.
  2. Expand and collect $\vec{r}$ terms: $(m + n)\vec{r} = m\vec{b} + n\vec{a} \implies \vec{r} = \frac{m\vec{b} + n\vec{a}}{m + n}$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [triangle-geometry, centroid, concurrency]
- **Source:** lesson notes (Proof of Concurrency of Medians)
- **Front:** Using the midpoint $D$ of $BC$, how is the centroid $G$ located on median $AD$ to prove concurrency?
- **Hint:** $G$ divides median $AD$ in a specific ratio from vertex $A$ to side $BC$.
- **Solution:**
  **Answer:** 
  1. Midpoint of $BC$ is $\vec{OD} = \frac{\vec{b} + \vec{c}}{2}$.
  2. Point $G$ dividing median $AD$ in ratio $2:1$ from $A$ gives $\vec{OG} = \frac{1\vec{a} + 2(\vec{b}+\vec{c})/2}{3} = \frac{\vec{a}+\vec{b}+\vec{c}}{3}$, proving symmetry across all three medians.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [section-formula, line-intersection, vectors]
- **Source:** lesson notes (Example 2)
- **Front:** If four points $P, Q, R, S$ satisfy $3\vec{p} + 8\vec{q} = 6\vec{r} + 5\vec{s}$, what can be deduced about the lines $PQ$ and $RS$?
- **Hint:** Check the sum of scalar coefficients on both sides of the equation.
- **Solution:**
  **Answer:** 
  1. Sum of coefficients on both sides equals $3 + 8 = 6 + 5 = 11$.
  2. Dividing by $11$ shows that the point dividing $PQ$ internally in $8:3$ coincides with the point dividing $RS$ internally in $5:6$.
  3. Therefore, lines $PQ$ and $RS$ intersect.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangle-geometry, right-triangle, circumradius]
- **Source:** lesson notes (Example 4)
- **Front:** If a triangle in 3D space is right-angled at vertex $A$ with hypotenuse $BC$, what are its orthocenter and circumradius in terms of vertices?
- **Hint:** In a right triangle, the orthocenter is at the right angle vertex, and the circumcenter is the midpoint of the hypotenuse.
- **Solution:**
  **Answer:** 
  1. Orthocenter = Vertex $A$.
  2. Circumcenter = Midpoint of $BC$, $\frac{\vec{b} + \vec{c}}{2}$.
  3. Circumradius $R = \frac{|\vec{BC}|}{2}$.

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [angle-bisectors, unit-vectors]
- **Source:** lesson notes (Angle Bisectors of Two Intersecting Lines)
- **Front:** Given two lines passing through $A(\vec{a})$ with direction vectors $\vec{b}$ and $\vec{c}$, what are the vector equations of their two perpendicular angle bisectors?
- **Hint:** You must normalize direction vectors to unit vectors $\hat{b}$ and $\hat{c}$ first.
- **Solution:**
  **Answer:** $\vec{r} = \vec{a} + t(\hat{b} + \hat{c})$ (internal bisector) and $\vec{r} = \vec{a} + s(\hat{c} - \hat{b})$ (external bisector), where $t, s \in \mathbb{R}$ and $\hat{b}, \hat{c}$ are unit vectors.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [collinearity, three-points]
- **Source:** lesson notes (Test of Collinearity of Three Points)
- **Front:** What necessary and sufficient conditions involving scalar coefficients $x, y, z$ must be satisfied for three points $A(\vec{a}), B(\vec{b}), C(\vec{c})$ to be collinear?
- **Hint:** Check both the linear combination equation and the sum of coefficients.
- **Solution:**
  **Answer:** There must exist non-zero scalars $x, y, z$ such that $x\vec{a} + y\vec{b} + z\vec{c} = \vec{0}$ **and** $x + y + z = 0$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [triangle-geometry, orthocenter, circumcenter]
- **Source:** lesson notes (Triangle Centers and the Euler Line Relation)
- **Front:** Compare the position of the orthocenter and circumcenter in an obtuse-angled triangle versus a right-angled triangle.
- **Hint:** Think about where these centers lie relative to the triangle boundary.
- **Solution:**
  **Answer:** 
  - Right-angled triangle: Orthocenter is at the right-angle vertex; circumcenter is at the midpoint of the hypotenuse (on the boundary).
  - Obtuse-angled triangle: Both the orthocenter and circumcenter lie strictly *outside* the triangle (exterior to the domain).

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [collinearity, comparison]
- **Source:** lesson notes (Test of Collinearity of Three Points)
- **Front:** Compare the vector condition for two free vectors to be parallel/collinear versus the condition for three distinct points in space to be collinear.
- **Hint:** One involves scalar proportionality of two vectors; the other involves a linear combination summing to zero.
- **Solution:**
  **Answer:** 
  - Two free vectors $\vec{u}$ and $\vec{v}$ are collinear if $\vec{u} = k\vec{v}$ for some scalar $k$.
  - Three points $A, B, C$ with position vectors $\vec{a}, \vec{b}, \vec{c}$ are collinear if there exist non-zero scalars $x, y, z$ such that $x\vec{a} + y\vec{b} + z\vec{c} = \vec{0}$ and $x + y + z = 0$.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [vector-lines, common-mistakes]
- **Source:** lesson notes (Common Mistakes and JEE Traps #3)
- **Front:** Why is it incorrect to state that the line $\vec{r} = (2\hat{i} + 6\hat{j}) + \lambda(\hat{i} - 3\hat{j})$ is parallel to the vector $2\hat{i} + 6\hat{j}$?
- **Hint:** Distinguish between the fixed position vector and the direction vector in line equations.
- **Solution:**
  **Answer:** In $\vec{r} = \vec{a} + \lambda\vec{b}$, the vector $\vec{a} = 2\hat{i} + 6\hat{j}$ is a **position vector of a point** on the line, whereas $\vec{b} = \hat{i} - 3\hat{j}$ is the **direction vector**. The line is parallel to $\hat{i} - 3\hat{j}$, not $2\hat{i} + 6\hat{j}$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [angle-bisectors, common-mistakes]
- **Source:** lesson notes (Common Mistakes and JEE Traps #2)
- **Front:** Why is $\vec{b} + \vec{c}$ generally *not* the direction of the angle bisector of two vectors $\vec{b}$ and $\vec{c}$ when $|\vec{b}| \neq |\vec{c}|$?
- **Hint:** Parallelogram diagonals bias toward longer adjacent sides.
- **Solution:**
  **Answer:** Without normalization, the vector sum $\vec{b} + \vec{c}$ forms the diagonal of a parallelogram whose adjacent sides have unequal lengths, causing the diagonal to lean toward the longer vector. Unit vectors $\hat{b} + \hat{c}$ form a rhombus where diagonals correctly bisect the angle.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [triangle-geometry, euler-line, visual]
- **Asset:** content/jee/mathematics/complex-numbers/assets/euler-line.webp
- **Source:** lesson notes (Triangle Centers and the Euler Line Relation)
- **Front:** Referring to the Euler line diagram, what is the geometric arrangement and segment ratio of the orthocenter ($O$), centroid ($G$), and circumcenter ($S$)?
- **Hint:** They lie on a single straight line in a specific order with a $2:1$ ratio.
- **Solution:**
  **Answer:** 
  1. $O, G, S$ are collinear on the Euler line.
  2. The centroid $G$ lies between $O$ and $S$, dividing the segment $OS$ internally in the ratio $2:1$ (so $OG : GS = 2:1$).

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, vector-lines, section-formula]
- **Source:** lesson notes (Example 8 / Quiz Concept)
- **Front:** A line passes through $A(2\hat{i} + 6\hat{j})$ with direction vector $\hat{i} - 3\hat{j}$. Which point does this line *not* pass through among: (A) $3\hat{i} + 3\hat{j}$, (B) $\hat{i} + 9\hat{j}$, (C) $4\hat{i} + 1\hat{j}$?
- **Hint:** Test each candidate point by equating it to $\vec{r} = 2\hat{i} + 6\hat{j} + \lambda(\hat{i} - 3\hat{j})$ to see if a unique real $\lambda$ exists.
- **Solution:**
  **Answer:** 
  1. For (A) $3\hat{i}+3\hat{j}$, $\lambda = 1$ (passes through).
  2. For (B) $\hat{i}+9\hat{j}$, $\lambda = -1$ (passes through).
  3. For (C) $4\hat{i}+1\hat{j}$, setting $4\hat{i}+\hat{j} = 2\hat{i}+6\hat{j}+\lambda(\hat{i}-3\hat{j}) \implies 2\hat{i}-5\hat{j} = \lambda(\hat{i}-3\hat{j})$ yields inconsistent component ratios ($\frac{2}{1} \neq \frac{-5}{-3}$), so it does **not** pass through (C).
