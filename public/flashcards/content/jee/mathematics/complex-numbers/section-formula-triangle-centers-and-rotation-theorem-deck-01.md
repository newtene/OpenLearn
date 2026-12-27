---
deckId: "jee-mathematics-complex-numbers-section-formula-triangle-centers-and-rotation-theorem-deck-01"
lessonId: "jee-mathematics-complex-numbers-section-formula-triangle-centers-and-rotation-theorem"
title: "Section Formula, Triangle Centers, and Rotation Theorem - Deck 1"
subject: "Mathematics"
chapter: "Complex Numbers"
description: "Master internal and external section formulas, collinearity conditions, and geometric triangle centers on the Argand plane."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [section-formula, argand-plane, fundamentals]
- **Source:** lesson-intro

**Front:**
How is the position of a point $P(x, y)$ on the Cartesian plane represented as a single complex number on the Argand plane?

**Hint:**
Think of the real and imaginary parts as coordinates along the horizontal and vertical axes.

**Solution:**
**Answer:**
1. A point $P(x, y)$ corresponds to the complex number $z = x + iy$.
2. This complex number also represents the position vector $\overrightarrow{OP}$ originating from the origin $O(0, 0)$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [section-formula, internal-division]
- **Source:** internal-division-formula

**Front:**
State the formula for the affix $z$ of a point $C$ that divides the line segment joining $P(z_1)$ and $Q(z_2)$ **internally** in the ratio $m : n$ ($m, n > 0$).

**Hint:**
Each complex endpoint is weighted by the ratio segment belonging to the *opposite* side.

**Solution:**
**Answer:**
1. Formula: $z = \frac{m z_2 + n z_1}{m + n}$.
2. Here, $m$ multiplies $z_2$ and $n$ multiplies $z_1$, divided by the sum of the ratio parts $m + n$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [section-formula, external-division]
- **Source:** external-division-formula

**Front:**
State the formula for the affix $z$ of a point $C$ that divides the line segment joining $P(z_1)$ and $Q(z_2)$ **externally** in the ratio $m : n$ ($m \neq n$).

**Hint:**
Compare this with internal division; only one sign changes in numerator and denominator.

**Solution:**
**Answer:**
1. Formula: $z = \frac{m z_2 - n z_1}{m - n}$.
2. The intermediate subtraction sign accounts for external division where $C$ lies outside the segment $PQ$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [midpoint, section-formula]
- **Source:** midpoint-formula

**Front:**
What is the complex affix $z$ of the **midpoint** of the line segment joining $P(z_1)$ and $Q(z_2)$?

**Hint:**
Substitute equal ratio weights $m = 1$ and $n = 1$ into the internal section formula.

**Solution:**
**Answer:**
1. Set $m = 1$ and $n = 1$ in $z = \frac{m z_2 + n z_1}{m + n}$.
2. Result: $z = \frac{z_1 + z_2}{2}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, internal-division]
- **Source:** internal-division-derivation

**Front:**
Outline the key vector steps to derive the internal section formula $z = \frac{m z_2 + n z_1}{m + n}$ for points $P(z_1), Q(z_2)$ and dividing point $C(z)$.

**Hint:**
Use vector ratio $\frac{\overrightarrow{PC}}{\overrightarrow{CQ}} = \frac{m}{n}$ with $\overrightarrow{PC} = z - z_1$ and $\overrightarrow{CQ} = z_2 - z$.

**Solution:**
**Answer:**
1. Write the vector ratio condition: $n\,\overrightarrow{PC} = m\,\overrightarrow{CQ}$.
2. Substitute complex differences: $n(z - z_1) = m(z_2 - z)$.
3. Expand and collect terms in $z$: $(m + n)z = mz_2 + nz_1$, yielding $z = \frac{m z_2 + n z_1}{m + n}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [section-formula, numerical]
- **Source:** quick-check-1

**Front:**
If point $C(z)$ divides the segment joining $P(1 + 2i)$ and $Q(4 - i)$ internally in the ratio $2 : 1$, find $z$.

**Hint:**
Apply $z = \frac{m z_2 + n z_1}{m + n}$ with $m = 2, n = 1, z_1 = 1 + 2i, z_2 = 4 - i$.

**Solution:**
**Answer:**
1. Substitute values: $z = \frac{2(4 - i) + 1(1 + 2i)}{2 + 1}$.
2. Simplify numerator: $(8 - 2i) + (1 + 2i) = 9$.
3. Divide by $3$: $z = \frac{9}{3} = 3$.

---

## Card 7
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [collinearity, complex-numbers]
- **Source:** collinearity-definition

**Front:**
What is the complex condition for three distinct points $A(z_1), B(z_2), C(z_3)$ to be **collinear** in terms of a real parameter $\lambda$?

**Hint:**
Express one point as a real linear affine combination of the other two where the sum of coefficients is $1$.

**Solution:**
**Answer:**
1. Condition: $z_3 = (1 - \lambda)z_1 + \lambda z_2$ for some $\lambda \in \mathbb{R}$.
2. Alternatively, the area of $\triangle ABC$ being zero translates to $\text{Im}\left(\frac{z_1 - z_3}{z_2 - z_3}\right) = 0$ or determinant form.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, section-formula]
- **Source:** common-mistakes-1

**Front:**
What is the most common student error when applying the section formula $z = \frac{m z_2 + n z_1}{m + n}$ for internal division?

**Hint:**
Check which ratio part multiplies which complex endpoint.

**Solution:**
**Answer:**
1. Error: Swapping $m$ and $n$ with the wrong endpoints (e.g., writing $\frac{m z_1 + n z_2}{m + n}$).
2. Correction: Cross-multiply! $m$ multiplies $z_2$ (the far endpoint $Q$) and $n$ multiplies $z_1$ (the near endpoint $P$).

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [internal-vs-external, section-formula]
- **Source:** section-formula-comparison

**Front:**
Compare internal and external division formulas in the Argand plane regarding sign conventions and coefficient ranges for ratio $\frac{m}{n}$.

**Hint:**
Look at the denominator signs $(m+n)$ vs $(m-n)$ and whether $\lambda$ is positive or negative.

**Solution:**
**Answer:**
1. Internal division uses $+$, with $m, n > 0$ (ratio $\frac{m}{n} > 0$).
2. External division uses $-$, with $m \neq n$ (ratio can be negative or positive depending on whether division is exterior to segment $PQ$).

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [triangle-centers, centroid]
- **Source:** centroid-formula

**Front:**
State the formula for the affix of the **centroid** ($G$) of a triangle with vertices $A(z_1), B(z_2), C(z_3)$.

**Hint:**
The centroid divides any median in the ratio $2 : 1$ from vertex to midpoint.

**Solution:**
**Answer:**
1. Formula: $z_G = \frac{z_1 + z_2 + z_3}{3}$.
2. It is simply the arithmetic mean of the three vertex affixes.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle-centers, incentre]
- **Source:** incentre-formula

**Front:**
State the formula for the affix of the **incentre** ($I$) of $\triangle ABC$ with vertices $z_1, z_2, z_3$ and opposite side lengths $a, b, c$.

**Hint:**
Weight each vertex by its opposite side length ($a$ for $z_1$, $b$ for $z_2$, $c$ for $z_3$).

**Solution:**
**Answer:**
1. Formula: $z_I = \frac{a z_1 + b z_2 + c z_3}{a + b + c}$.
2. Where $a = |z_2 - z_3|$, $b = |z_1 - z_3|$, and $c = |z_1 - z_2|$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle-centers, orthocentre, euler-line]
- **Source:** orthocentre-formula

**Front:**
State the formula for the orthocentre $z_H$ of $\triangle ABC$ in terms of its centroid $z_G$ and circumcentre $z_O$, and simplify it when $z_O = 0$.

**Hint:**
Use the Euler line property $OG : GH = 1 : 2$.

**Solution:**
**Answer:**
1. General formula: $z_H = 3z_G - 2z_O = z_1 + z_2 + z_3 - 2z_O$.
2. When circumcentre $O$ is at the origin ($z_O = 0$): $z_H = 3z_G = z_1 + z_2 + z_3$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangle-centers, orthocentre, numerical]
- **Source:** example-2

**Front:**
The vertices $A(z_1), B(z_2), C(z_3)$ of $\triangle ABC$ lie on the circle $|z| = 5$. If $z_1 + z_2 + z_3 = 6 + 9i$, find its orthocentre $z_H$.

**Hint:**
Determine the circumcentre $O$ from the circle equation $|z| = 5$, then apply the orthocentre formula.

**Solution:**
**Answer:**
1. Since the vertices lie on $|z| = 5$, the circumcentre is at the origin ($z_O = 0$).
2. By the Euler line relation, $z_H = z_1 + z_2 + z_3$.
3. Thus, $z_H = 6 + 9i$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, triangle-centers]
- **Source:** common-mistakes-2

**Front:**
Why is it incorrect to assume $z_H = z_1 + z_2 + z_3$ for a triangle whose circumcircle is given by $|z - 2 - i| = 4$?

**Hint:**
Check where the center of this circle is located relative to the origin.

**Solution:**
**Answer:**
1. The equation $|z - 2 - i| = 4$ represents a circle centered at $z_O = 2 + i$, not the origin.
2. The correct orthocentre formula is $z_H = z_1 + z_2 + z_3 - 2z_O$, which requires subtracting $2(2 + i)$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [euler-line, triangle-centers, visualization]
- **Source:** euler-line-desc

**Front:**
Describe the geometric arrangement and distance ratios of the circumcentre ($O$), centroid ($G$), and orthocentre ($H$) along the Euler line of a triangle.

**Hint:**
Recall the internal division ratio $OG : GH = 1 : 2$.

**Solution:**
**Answer:**
1. $O, G,$ and $H$ are collinear and lie on the Euler line.
2. Centroid $G$ lies between $O$ and $H$.
3. The distance ratio is $OG : GH = 1 : 2$, meaning $G$ divides segment $OH$ internally in ratio $1 : 2$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, collinearity]
- **Source:** example-1-derivation

**Front:**
Show how $z_3 = (1 - \lambda)z_1 + \lambda z_2$ ($\lambda \in \mathbb{R} - \{0\}$) proves collinearity of $z_1, z_2, z_3$ by identifying the division ratio.

**Hint:**
Rewrite the expression with denominator $(1 - \lambda) + \lambda$.

**Solution:**
**Answer:**
1. Write $z_3 = \frac{(1 - \lambda)z_1 + \lambda z_2}{(1 - \lambda) + \lambda}$.
2. Comparing with the section formula, $z_3$ divides the segment joining $z_1$ and $z_2$ in the ratio $\lambda : (1 - \lambda)$.
3. Since the ratio is real, $z_3$ lies on the line passing through $z_1$ and $z_2$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [triangle-centers, centroid-vs-incentre]
- **Source:** centers-comparison

**Front:**
Compare the weights assigned to vertices $z_1, z_2, z_3$ in the formulas for the centroid ($z_G$) versus the incentre ($z_I$).

**Hint:**
Consider whether weights depend on side lengths or are equal.

**Solution:**
**Answer:**
1. Centroid $z_G$: Weights are equal ($1, 1, 1$), dividing by their sum ($3$).
2. Incentre $z_I$: Weights are proportional to the opposite side lengths ($a, b, c$), dividing by perimeter $(a + b + c)$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-review, external-division]
- **Source:** quiz-ref-str-1

**Front:**
If $C(z)$ divides the line segment joining $P(z_1)$ and $Q(z_2)$ externally in the ratio $3 : 2$, write down the explicit expression for $z$.

**Hint:**
Use $z = \frac{m z_2 - n z_1}{m - n}$ with $m = 3$ and $n = 2$.

**Solution:**
**Answer:**
1. Formula: $z = \frac{3 z_2 - 2 z_1}{3 - 2}$.
2. Simplifying denominator gives $z = 3 z_2 - 2 z_1$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, incentre]
- **Source:** quiz-ref-str-2

**Front:**
State the exact algebraic formula for the incentre $z_I$ of a triangle whose vertices have affixes $z_1, z_2, z_3$ and opposite side lengths $a, b, c$.

**Hint:**
Weighted average using side lengths $a, b, c$.

**Solution:**
**Answer:**
1. Formula: $z_I = \frac{a z_1 + b z_2 + c z_3}{a + b + c}$.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [collinearity, application]
- **Source:** collinearity-application

**Front:**
If three complex numbers $z_1, z_2, z_3$ satisfy the relation $3z_1 - 5z_2 + 2z_3 = 0$, prove that they are collinear.

**Hint:**
Express one of the complex numbers as a linear combination of the other two where coefficients sum to $1$.

**Solution:**
**Answer:**
1. Rewrite $2z_3 = 5z_2 - 3z_1 \implies z_3 = \frac{5z_2 - 3z_1}{2}$.
2. Note that the coefficients in numerator sum to $5 - 3 = 2$, so $z_3 = \frac{5}{2}z_2 - \frac{3}{2}z_1$ where $\frac{5}{2} + \left(-\frac{3}{2}\right) = 1$.
3. This is the external section formula form, proving $z_3$ lies on the line through $z_1$ and $z_2$.
