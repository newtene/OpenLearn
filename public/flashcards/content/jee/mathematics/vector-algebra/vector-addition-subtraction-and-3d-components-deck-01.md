---
deckId: "jee-mathematics-vector-algebra-vector-addition-subtraction-and-3d-components-deck-01"
lessonId: "jee-mathematics-vector-algebra-vector-addition-subtraction-and-3d-components"
title: "Vector Addition Subtraction and 3D Components Deck 01"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Core flashcards covering triangle law, parallelogram law, polygon law, 3D component representation, unit vectors, position vectors, and collinearity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-algebra, fundamentals]
- **Source:** lesson-intro

**Front:** What fundamental physical and geometric criterion distinguishes a true vector quantity from any ordinary quantity that merely possesses magnitude and direction?

**Hint:** Think about how finite rotations behave compared to displacement vectors when combined.

**Solution:**
**Answer:** A quantity is a true vector if and only if it obeys the **law of vector addition** (such as the triangle or parallelogram law), alongside possessing magnitude and direction. For example, finite rotations have magnitude and direction but do not obey vector addition, so they are not vectors.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-algebra, addition]
- **Source:** triangle-law

**Front:** State the Triangle Law of vector addition in terms of directed line segments when vectors $\vec{a}$ and $\vec{b}$ are arranged head-to-tail.

**Hint:** If $\vec{OA} = \vec{a}$ and $\vec{AB} = \vec{b}$, what is the closing vector?

**Solution:**
**Answer:** If $\vec{OA} = \vec{a}$ and $\vec{AB} = \vec{b}$ are placed head-to-tail, their sum $\vec{a} + \vec{b}$ is represented by the third side $\vec{OB}$ taken in the reverse order (from the initial point of the first to the terminal point of the second): $\vec{OB} = \vec{a} + \vec{b}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-algebra, addition]
- **Source:** parallelogram-law

**Front:** State the Parallelogram Law of vector addition when two vectors $\vec{a}$ and $\vec{b}$ are drawn co-initially from a common point $O$.

**Hint:** Consider the adjacent sides of a parallelogram and its diagonal passing through the common vertex.

**Solution:**
**Answer:** If two vectors $\vec{a}$ and $\vec{b}$ form adjacent sides of a parallelogram drawn from a common initial point $O$ ($\vec{OP} = \vec{a}$ and $\vec{OQ} = \vec{b}$), their sum $\vec{a} + \vec{b}$ is represented by the diagonal passing through $O$ ($\vec{OR}$).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vector-algebra, proofs]
- **Source:** polygon-law

**Front:** Explain how the Polygon Law of vector addition is derived by repeatedly applying the Triangle Law across an open chain of vectors $\vec{a}, \vec{b}, \vec{c}, \vec{d}$.

**Hint:** Chain $\vec{OA}, \vec{AB}, \vec{BC}, \vec{CD}$ head-to-tail and take successive sums.

**Solution:**
**Answer:** 
1. Let $\vec{OA} = \vec{a}$, $\vec{AB} = \vec{b}$, $\vec{BC} = \vec{c}$, and $\vec{CD} = \vec{d}$.
2. Apply the Triangle Law to $\vec{OA} + \vec{AB} = \vec{OB}$.
3. Add $\vec{BC}$ to get $\vec{OB} + \vec{BC} = \vec{OC}$.
4. Finally, add $\vec{CD}$ to get $\vec{OC} + \vec{CD} = \vec{OD}$, so the sum is the closing side $\vec{OD}$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-algebra, polygon-law]
- **Source:** closed-polygon-rule

**Front:** What is the vector sum of a closed polygon chain of vectors $\vec{a}_1 + \vec{a}_2 + \dots + \vec{a}_n = \vec{0}$ where the terminal point of the last vector coincides with the initial point of the first vector?

**Hint:** When your net displacement starting and ending at the same point is zero, what vector results?

**Solution:**
**Answer:** The sum equals the **zero vector** ($\vec{0}$). Because the terminal point of the last vector meets the initial point of the first vector, the net displacement from start to finish is null.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vector-algebra, properties]
- **Source:** algebraic-properties

**Front:** Compare the algebraic properties of vector addition versus vector subtraction regarding commutativity and associativity.

**Hint:** Does $\vec{a} - \vec{b}$ equal $\vec{b} - \vec{a}$? Does grouping change subtraction?

**Solution:**
**Answer:** 
1. **Vector Addition:** Commutative ($\vec{a} + \vec{b} = \vec{b} + \vec{a}$) and associative ($(\vec{a} + \vec{b}) + \vec{c} = \vec{a} + (\vec{b} + \vec{c})$).
2. **Vector Subtraction:** Neither commutative ($\vec{a} - \vec{b} \neq \vec{b} - \vec{a}$, in fact $\vec{b} - \vec{a} = -(\vec{a} - \vec{b})$) nor associative ($\vec{a} - (\vec{b} - \vec{c}) \neq (\vec{a} - \vec{b}) - \vec{c}$).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-algebra, components]
- **Source:** 3d-representation

**Front:** Write down the 3D component representation of any vector $\vec{r}$ in space using the orthonormal triad $(\hat{i}, \hat{j}, \hat{k})$ and its scalar projections $(x, y, z)$.

**Hint:** Sum the orthogonal vector components along the $x$, $y$, and $z$ axes.

**Solution:**
**Answer:** 
$$\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$$
where $\hat{i}, \hat{j}, \hat{k}$ are mutually perpendicular unit vectors along the coordinate axes $OX, OY, OZ$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-algebra, magnitude]
- **Source:** magnitude-formula

**Front:** State the formula for the magnitude (modulus) $\|\vec{r}\|$ of a 3D vector $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$.

**Hint:** Apply the Pythagorean theorem twice across the rectangular prism projections.

**Solution:**
**Answer:** 
$$\|\vec{r}\| = \sqrt{x^2 + y^2 + z^2}$$
derived from successive applications of the Pythagorean theorem in the $xy$-plane and along the $z$-axis.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vector-algebra, unit-vector]
- **Source:** unit-vector-formula

**Front:** What is the formula for the unit vector $\hat{A}$ in the direction of a non-zero vector $\vec{A}$?

**Hint:** Scale down $\vec{A}$ by its total length.

**Solution:**
**Answer:** 
$$\hat{A} = \frac{\vec{A}}{\|\vec{A}\|}$$
where $\|\vec{A}\| \neq 0$. This preserves the exact direction of $\vec{A}$ while setting its length to $1$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** [vector-algebra, position-vector]
- **Source:** position-vector-formula

**Front:** If points $A$ and $B$ have position vectors $\vec{a}$ and $\vec{b}$ relative to an origin $O$, write the formula for the directed line segment vector $\vec{AB}$.

**Hint:** Remember the golden rule: terminal position vector minus initial position vector.

**Solution:**
**Answer:** 
$$\vec{AB} = \vec{b} - \vec{a} = (\text{p.v. of } B) - (\text{p.v. of } A)$$

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [vector-algebra, collinearity]
- **Source:** collinear-vectors

**Front:** What is the precise algebraic condition for two non-zero vectors $\vec{a}$ and $\vec{b}$ to be collinear (parallel)?

**Hint:** One vector must be a scalar multiple of the other.

**Solution:**
**Answer:** Two non-zero vectors $\vec{a}$ and $\vec{b}$ are collinear if and only if there exists a non-zero real scalar $K \in \mathbb{R}$ such that:
$$\vec{a} = K\vec{b}$$
($K > 0$ for like parallel, $K < 0$ for unlike parallel).

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vector-algebra, geometry]
- **Source:** geometric-interpretation-diagonals

**Front:** Prove geometrically why the relation $\|\vec{a} + \vec{b}\| = \|\vec{a} - \vec{b}\|$ for two vectors implies that $\vec{a}$ is perpendicular to $\vec{b}$.

**Hint:** Construct a parallelogram with adjacent sides $\vec{a}$ and $\vec{b}$ and examine its diagonals.

**Solution:**
**Answer:** 
1. Construct parallelogram $OPQR$ with adjacent sides $\vec{OP} = \vec{a}$ and $\vec{OR} = \vec{b}$.
2. Its diagonals represent $\vec{a} + \vec{b}$ and $\vec{a} - \vec{b}$.
3. Given $\|\vec{a} + \vec{b}\| = \|\vec{a} - \vec{b}\|$, the two diagonals are equal in length.
4. A parallelogram with equal diagonals is a rectangle, meaning $\vec{a} \perp \vec{b}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [vector-algebra, common-mistakes]
- **Source:** trap-angle-measurement

**Front:** Why is it incorrect to measure the angle $\theta$ between two vectors $\vec{AB}$ and $\vec{BC}$ directly from their meeting vertex $B$ if they are arranged head-to-tail in a triangle?

**Hint:** Look at vector orientations: where are the heads and tails pointing?

**Solution:**
**Answer:** When two vectors meet head-to-tail at vertex $B$, the interior angle $\alpha$ is not the vector angle. Vectors must be placed **tail-to-tail** or **head-to-head**. If the interior angle at $B$ is $\alpha$, the true angle between the vectors is $180^\circ - \alpha$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [vector-algebra, geometry-visuals]
- **Source:** parallelogram-law-asset

**Front:** Describe how the Parallelogram Law diagram visually relates co-initial vectors $\vec{OP}$ and $\vec{OQ}$ to their resultant diagonal $\vec{OR}$.

**Hint:** Complete the 4-sided figure from two adjacent sides sharing a common origin.

**Asset:** assets/parallelogram-law.webp

**Solution:**
**Answer:** Two vectors $\vec{OP}$ and $\vec{OQ}$ are drawn tail-to-tail from common origin $O$. Completing the parallelogram $OPRQ$ makes the diagonal $\vec{OR}$ start at $O$ and represent the vector sum $\vec{OP} + \vec{OQ}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-algebra, 3d-scaling]
- **Source:** scaling-unit-vector

**Front:** Find a vector $\vec{B}$ in the direction of $\vec{A} = 3\hat{i} + 4\hat{j} + 12\hat{k}$ that has a desired magnitude of $26$.

**Hint:** Compute the unit vector $\hat{A}$ and scale it by $26$.

**Solution:**
**Answer:** 
1. Magnitude $\|\vec{A}\| = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$.
2. Unit vector $\hat{A} = \frac{3\hat{i} + 4\hat{j} + 12\hat{k}}{13}$.
3. Required vector $\vec{B} = 26\hat{A} = 2(3\hat{i} + 4\hat{j} + 12\hat{k}) = 6\hat{i} + 8\hat{j} + 24\hat{k}$.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [vector-algebra, component-traps]
- **Source:** trap-component-ratio

**Front:** What is the primary trap when checking if two 3D vectors $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ are parallel using component ratios $\frac{a_1}{b_1} = \frac{a_2}{b_2} = \frac{a_3}{b_3}$?

**Hint:** What happens if one of the denominator components $b_i$ is zero?

**Solution:**
**Answer:** Division by zero occurs if any $b_i = 0$. If $b_i = 0$, the corresponding $a_i$ must also be $0$ for the vectors to be parallel. Instead of blind division, always verify using scalar multiplication $\vec{a} = K\vec{b}$ or check that zero components align.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vector-algebra, collinearity-points]
- **Source:** collinear-points-problem

**Front:** If three points $A(2\hat{i} + 3\hat{j})$, $B(p\hat{i} + 9\hat{j})$, and $C(\hat{i} - \hat{j})$ are collinear, set up the vector ratio equation to solve for $p$.

**Hint:** Form $\vec{AB}$ and $\vec{AC}$ using terminal minus initial position vectors and equate their $\hat{i}$ and $\hat{j}$ component ratios.

**Solution:**
**Answer:** 
1. $\vec{AB} = (p - 2)\hat{i} + 6\hat{j}$ and $\vec{AC} = -\hat{i} - 4\hat{j}$.
2. For collinearity, $\vec{AB} \parallel \vec{AC}$, so $\frac{p - 2}{-1} = \frac{6}{-4}$.
3. Solving gives $p - 2 = \frac{3}{2} \implies p = \frac{7}{2}$.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vector-algebra, linear-independence]
- **Source:** non-collinear-parameters

**Front:** If $\vec{a}$ and $\vec{b}$ are non-collinear vectors and $(x - 2)\vec{a} + \vec{b}$ is collinear with $(3 + 2x)\vec{a} - 2\vec{b}$, explain why setting individual scalar coefficients to zero is valid after writing $\vec{\alpha} = \lambda\vec{\beta}$.

**Hint:** Use the definition of linear independence for non-collinear vectors.

**Solution:**
**Answer:** 
1. Set $\vec{\alpha} = \lambda\vec{\beta} \implies (x - 2 - \lambda(3 + 2x))\vec{a} + (1 + 2\lambda)\vec{b} = \vec{0}$.
2. Because $\vec{a}$ and $\vec{b}$ are non-collinear, any linear combination summing to $\vec{0}$ requires each coefficient to vanish independently. Thus $1 + 2\lambda = 0$ and the $\vec{a}$ coefficient equals $0$, yielding $x = \frac{1}{4}$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [vector-algebra, 3d-visuals]
- **Source:** 3d-vector-components-asset

**Front:** Explain how the 3D vector components asset illustrates the decomposition of position vector $\vec{OP}$ into $x\hat{i}, y\hat{j}$, and $z\hat{k}$.

**Hint:** Trace projections on the $xy$-plane and up to point $P(x,y,z)$.

**Asset:** assets/3d-vector-components.webp

**Solution:**
**Answer:** Point $P(x, y, z)$ projects to $C'$ on the $xy$-plane with vector sum $x\hat{i} + y\hat{j}$, and vertical segment $C'P$ represents $z\hat{k}$, summing via the triangle law to $\vec{OP} = x\hat{i} + y\hat{j} + z\hat{k}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [vector-algebra, practice-mcq]
- **Source:** quiz-anchor-rephrase

**Front:** If unit vectors $\vec{a}$ and $\vec{b}$ are inclined at $120^\circ$, what is the angle between vector $\vec{b}$ and the difference vector $\vec{b} - \vec{a}$?

**Hint:** Form $\triangle OAB$ with $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$, noting that $\vec{AB} = \vec{b} - \vec{a}$.

**Solution:**
**Answer:** 
1. $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$ with $\angle AOB = 120^\circ$ tail-to-tail at $O$.
2. $\vec{AB} = \vec{b} - \vec{a}$. Since $\|\vec{a}\| = \|\vec{b}\| = 1$, $\triangle OAB$ is isosceles with base angles $\angle OBA = \frac{180^\circ - 120^\circ}{2} = 30^\circ$.
3. Since $\vec{OB}$ and $\vec{AB}$ meet head-to-head at $B$, the angle is $30^\circ$ (or $\frac{\pi}{6}$).
