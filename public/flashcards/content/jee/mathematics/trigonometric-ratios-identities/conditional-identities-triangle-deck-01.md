---
deckId: "jee-mathematics-trigonometric-ratios-identities-conditional-identities-triangle-deck-01"
lessonId: "jee-mathematics-trigonometric-ratios-identities-conditional-identities-triangle"
title: "Conditional Identities and Inequalities in a Triangle Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Ratios & Identities"
description: "Comprehensive 20-card mastery deck covering basic triangle angle sum conditions, allied angle reductions, sine and cosine double-angle/half-angle sum products, tangent/cotangent identities, and triangle inequalities."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [conditional-identities, triangle-basics]
- **Source:** lesson-intro

**Front:** What is the fundamental geometric constraint that defines a conditional trigonometric identity in any triangle $ABC$?

**Hint:** Think about the sum of the interior angles of a Euclidean triangle in radians or degrees.

**Solution:**
**Answer:** $A + B + C = \pi$ ($180^\circ$). Because the three interior angles are locked together by this equality, any sum or combination of angles can be reduced by eliminating one angle in terms of the other two.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [allied-angles, conditional-identities]
- **Source:** basic-conditional-identities

**Front:** Express $\sin(A + B)$, $\cos(A + B)$, and $\tan(A + B)$ in terms of the third angle $C$ in $\triangle ABC$.

**Hint:** Use the substitution $A + B = \pi - C$ and standard allied-angle reduction formulas.

**Solution:**
**Answer:** 
1. $\sin(A + B) = \sin C$
2. $\cos(A + B) = -\cos C$
3. $\tan(A + B) = -\tan C$ (for $C \neq \frac{\pi}{2}$)

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [half-angle, conditional-identities]
- **Source:** basic-conditional-identities

**Front:** How do half-angle sums $\frac{A+B}{2}$ transform when $A + B + C = \pi$?

**Hint:** Divide the relation $A + B = \pi - C$ by $2$ and apply co-ratio transformations.

**Solution:**
**Answer:** 
1. $\sin\left(\frac{A + B}{2}\right) = \cos\frac{C}{2}$
2. $\cos\left(\frac{A + B}{2}\right) = \sin\frac{C}{2}$
3. $\tan\left(\frac{A + B}{2}\right) = \cot\frac{C}{2}$
All ratios remain positive since half-angles in a triangle are strictly acute ($\in (0, \frac{\pi}{2})$).

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [sine-product-identity, double-angle]
- **Source:** sine-cosine-sum-identities

**Front:** Outline the steps to prove that $\sin 2A + \sin 2B + \sin 2C = 4\sin A \sin B \sin C$ for any $\triangle ABC$.

**Hint:** Group the first two terms using sum-to-product, expand $\sin 2C = 2\sin C\cos C$, and replace $\cos C$ with $-\cos(A+B)$.

**Solution:**
**Answer:** 
1. Group $\sin 2A + \sin 2B$ into $2\sin(A+B)\cos(A-B)$ and write $\sin 2C = 2\sin C\cos C$.
2. Substitute $\sin(A+B) = \sin C$ and factor out $2\sin C$ to get $2\sin C[\cos(A-B) + \cos C]$.
3. Replace $\cos C$ with $-\cos(A+B)$ and use $\cos(A-B) - \cos(A+B) = 2\sin A\sin B$.
4. Product yields $4\sin A\sin B\sin C$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cosine-product-identity, double-angle]
- **Source:** sine-cosine-sum-identities

**Front:** State the conditional identity for the sum of cosines of double angles $\cos 2A + \cos 2B + \cos 2C$ in $\triangle ABC$.

**Hint:** Remember that unlike sines, cosine double-angle sum introduces a constant $-1$ term.

**Solution:**
**Answer:** 
$$\cos 2A + \cos 2B + \cos 2C = -1 - 4\cos A \cos B \cos C$$
Derived by grouping $\cos 2A + \cos 2B$ and substituting $\cos 2C = 2\cos^2 C - 1$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [half-angle-identities, sine-sum]
- **Source:** sine-cosine-sum-identities

**Front:** What is the product expansion for the sum of single-angle sines $\sin A + \sin B + \sin C$ in a triangle?

**Hint:** Use half-angle groupings: $\sin A + \sin B = 2\sin\frac{A+B}{2}\cos\frac{A-B}{2}$ and $\sin C = 2\sin\frac{C}{2}\cos\frac{C}{2}$.

**Solution:**
**Answer:** 
$$\sin A + \sin B + \sin C = 4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [half-angle-identities, cosine-sum]
- **Source:** sine-cosine-sum-identities

**Front:** State the conditional product formula for the sum of single-angle cosines $\cos A + \cos B + \cos C$ in $\triangle ABC$.

**Hint:** Analogous to double-angle cosines, this sum includes a positive constant term $+1$.

**Solution:**
**Answer:** 
$$\cos A + \cos B + \cos C = 1 + 4\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$$

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [triangle-angles, algebraic-reduction]
- **Source:** example-3

**Front:** Evaluate the sum $\sin(B + C - A) + \sin(C + A - B) + \sin(A + B - C)$ in $\triangle ABC$.

**Hint:** Substitute $B + C = \pi - A$, $C + A = \pi - B$, and $A + B = \pi - C$ to simplify the argument of each sine.

**Solution:**
**Answer:** 
1. Rewrite arguments as $\sin(\pi - 2A) + \sin(\pi - 2B) + \sin(\pi - 2C)$.
2. Use $\sin(\pi - \theta) = \sin\theta$ to convert the expression into $\sin 2A + \sin 2B + \sin 2C$.
3. Apply Identity 1 to obtain $4\sin A \sin B \sin C$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [difference-of-squares, trigonometric-reduction]
- **Source:** example-4

**Front:** Simplify $\sin^2 A + \sin^2 B - \sin^2 C$ in $\triangle ABC$.

**Hint:** Group $\sin^2 B - \sin^2 C = \sin(B+C)\sin(B-C)$ and use $\sin(B+C) = \sin A$.

**Solution:**
**Answer:** 
1. Write $\sin^2 B - \sin^2 C = \sin(B+C)\sin(B-C) = \sin A \sin(B-C)$.
2. Factor out $\sin A$ to get $\sin A[\sin A + \sin(B-C)]$.
3. Replace $\sin A$ with $\sin(B+C)$ to get $\sin A[\sin(B+C) + \sin(B-C)]$.
4. Result: $2\sin A \sin B \cos C$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [ratio-simplification, double-angle]
- **Source:** example-6

**Front:** Simplify the ratio $\frac{\sin 2A + \sin 2B + \sin 2C}{\sin A + \sin B + \sin C}$ in any $\triangle ABC$.

**Hint:** Substitute numerator with $4\sin A\sin B\sin C$ and denominator with $4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}$, then expand half-angles.

**Solution:**
**Answer:** 
1. Fraction becomes $\frac{4\sin A\sin B\sin C}{4\cos\frac{A}{2}\cos\frac{B}{2}\cos\frac{C}{2}}$.
2. Expand each $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ in the numerator.
3. Cancel the cosine product terms.
4. Result: $8\sin\frac{A}{2}\sin\frac{B}{2}\sin\frac{C}{2}$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [non-pi-sums, cosine-sum]
- **Source:** example-7

**Front:** How does the sum $\cos 2A + \cos 2B + \cos 2C$ change when the angle sum condition is $A + B + C = \frac{3\pi}{2}$ instead of $\pi$?

**Hint:** Use $A+B = \frac{3\pi}{2} - C$ so that $\cos(A+B) = -\sin C$ and $\sin C = -\cos(A+B)$.

**Solution:**
**Answer:** 
For $A+B+C = \frac{3\pi}{2}$, the sum evaluates to:
$$\cos 2A + \cos 2B + \cos 2C = 1 - 4\sin A \sin B \sin C$$
(Compared to $-1 - 4\cos A\cos B\cos C$ when sum is $\pi$).

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, cosine-sign-trap]
- **Source:** common-mistakes

**Front:** What is the common sign error when reducing $\cos(A+B)$ in a triangle, and what is the correct identity?

**Hint:** Check the sign of cosine in the second quadrant ($\pi - C$).

**Solution:**
**Answer:** 
**Wrong:** $\cos(A+B) = \cos C$.
**Right:** $\cos(A+B) = \cos(\pi - C) = -\cos C$. Because cosine is negative in the second quadrant, a minus sign must be included.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [tangent-identity, domain-restriction]
- **Source:** tangent-cotangent-identities

**Front:** State the fundamental conditional tangent identity for $\triangle ABC$ and state its primary angle restriction.

**Hint:** Expand $\tan(A+B) = \tan(\pi - C) = -\tan C$ using the compound angle formula for tangent.

**Solution:**
**Answer:** 
$$\tan A + \tan B + \tan C = \tan A \tan B \tan C$$
**Restriction:** None of $A, B, C$ can be $\frac{\pi}{2}$ ($90^\circ$), because $\tan\left(\frac{\pi}{2}\right)$ is undefined.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cotangent-identity, pairwise-sum]
- **Source:** tangent-cotangent-identities

**Front:** State the pairwise cotangent conditional identity for any triangle $ABC$.

**Hint:** Divide the tangent identity $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ by the product of tangents.

**Solution:**
**Answer:** 
$$\cot B \cot C + \cot C \cot A + \cot A \cot B = 1$$
Unlike the tangent identity, this relation remains valid even if one angle is a right angle ($90^\circ$).

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cotangent-inequality, am-gm]
- **Source:** example-8

**Front:** Prove that $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$ in any triangle $ABC$.

**Hint:** Let $x=\cot A, y=\cot B, z=\cot C$, use $xy+yz+zx = 1$, and apply sum of squares inequality $(x-y)^2 + (y-z)^2 + (z-x)^2 \ge 0$.

**Solution:**
**Answer:** 
1. Substitute $x, y, z$ into $xy+yz+zx = 1$.
2. Expand $(x-y)^2 + (y-z)^2 + (z-x)^2 \ge 0$ to get $x^2+y^2+z^2 \ge xy+yz+zx$.
3. Since $xy+yz+zx = 1$, we have $x^2+y^2+z^2 \ge 1$, which proves $\cot^2 A + \cot^2 B + \cot^2 C \ge 1$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [acute-triangle, coordinate-quadrants]
- **Source:** example-9

**Front:** In an acute-angled $\triangle ABC$, determine the quadrant of the point $(\cos B - \sin A, \sin B - \cos A)$.

**Hint:** Use $C < \frac{\pi}{2} \implies A+B > \frac{\pi}{2} \implies A > \frac{\pi}{2}-B$, then apply the monotonicity of $\sin x$.

**Solution:**
**Answer:** 
1. Since $A+B > \frac{\pi}{2}$, $A > \frac{\pi}{2}-B \implies \sin A > \sin\left(\frac{\pi}{2}-B\right) = \cos B$, making the $x$-coordinate $(\cos B - \sin A)$ negative.
2. By symmetry, the $y$-coordinate $(\sin B - \cos A)$ is positive.
3. Negative $x$ and positive $y$ places the point in the **2nd quadrant**.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [extraneous-solutions, sine-equation]
- **Source:** example-1

**Front:** When solving $3\sin A + 4\cos B = 6$ and $3\cos A + 4\sin B = 1$ in $\triangle ABC$, why must $C = 150^\circ$ be rejected even though $\sin C = \frac{1}{2}$?

**Hint:** Test the upper bound of $3\sin A$ when $C = 150^\circ$ and $A + B = 30^\circ$.

**Solution:**
**Answer:** 
If $C = 150^\circ$, then $A + B = 30^\circ$, so $A < 30^\circ \implies \sin A < \frac{1}{2}$, making $3\sin A < 1.5$. With $\cos B \le 1$, the LHS $3\sin A + 4\cos B < 5.5 < 6$, which contradicts the given equation. Thus $C = 30^\circ$ is the only valid solution.

---

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [tangent-identity-proof, compound-angle]
- **Source:** tangent-cotangent-identities

**Front:** Outline the algebraic proof for $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ in $\triangle ABC$.

**Hint:** Write $A+B = \pi - C$, take $\tan$ on both sides, and expand $\tan(A+B)$.

**Solution:**
**Answer:** 
1. Start with $\tan(A+B) = \tan(\pi-C) = -\tan C$.
2. Expand $\tan(A+B)$ as $\frac{\tan A + \tan B}{1 - \tan A\tan B}$.
3. Equate to $-\tan C$ and cross-multiply: $\tan A + \tan B = -\tan C + \tan A\tan B\tan C$.
4. Rearrange terms to yield $\tan A + \tan B + \tan C = \tan A\tan B\tan C$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [triangle-geometry, visual-proof]
- **Source:** lesson-intro
- **Asset:** assets/triangle-angle-sum.webp

**Front:** What geometric property of straight lines is illustrated in the visual proof asset `assets/triangle-angle-sum.webp` for $A + B + C = \pi$?

**Hint:** Extend one side of the triangle and draw a line parallel to the base through the opposite vertex.

**Solution:**
**Answer:** 
The asset illustrates that alternate interior angles formed by drawing a line parallel to one side through the opposite vertex sum to a straight angle ($180^\circ$ or $\pi$ radians).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, conditional-identities]
- **Source:** quiz-review

**Front:** If $A, B, C$ are angles of a triangle such that $\cos(A+B) + \cos C = k$, what is the exact numerical value of $k$?

**Hint:** Use $A+B = \pi - C$ and the allied angle reduction for cosine.

**Solution:**
**Answer:** 
**Answer:** $0$.
**Explanation:** $\cos(A+B) = \cos(\pi-C) = -\cos C$. Adding $\cos C$ gives $-\cos C + \cos C = 0$.
