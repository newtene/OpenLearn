---
deckId: "jee-mathematics-properties-of-triangles-projection-formulae-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-projection-formulae"
title: "Projection Formulae in Triangles"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Comprehensive flashcards covering definition, geometric proof, algebraic verification, properties, and advanced problem-solving techniques for projection formulae in triangles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [projection-formulae, definitions, triangle-sides]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** What is the primary purpose of the Projection Formulae in a triangle $ABC$, and how do they differ in algebraic degree from the Cosine Formulae?

**Hint:** Think about whether the relationship between sides involves squares ($a^2, b^2$) or is purely linear.

**Solution:**
**Answer:** The Projection Formulae express any side of a triangle linearly in terms of the other two sides and the cosines of their included angles (e.g., $a = b \cos C + c \cos B$). Unlike the Cosine Formulae, which involve quadratic terms like $a^2, b^2, c^2$, the Projection Formulae provide a first-degree linear relationship among the side lengths.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [projection-formulae, terminology, vectors]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** In the physical analogy of casting shadows for the projection formula $a = b \cos C + c \cos B$, what do the terms $b \cos C$ and $c \cos B$ represent geometrically with respect to side $a$ ($BC$)?

**Hint:** Think of sunlight shining perpendicularly onto the base segment $BC$ from vertex $A$.

**Solution:**
**Answer:** They represent the lengths of the orthogonal projections of sides $AC$ (length $b$) and $AB$ (length $c$) onto the baseline segment $BC$ (length $a$), meeting at the foot of the perpendicular dropped from vertex $A$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [projection-formulae, domains, triangle-inequality]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

## Asset: assets/projection-formula-triangle.webp

**Front:** Are the projection formulae valid when one of the base angles ($B$ or $C$) of the triangle is obtuse? Explain briefly.

**Hint:** Consider what happens to the sign of the cosine of an obtuse angle and how the perpendicular foot shifts.

**Solution:**
**Answer:** Yes, they are unconditionally valid for acute, right, and obtuse triangles. When angle $B$ is obtuse ($> 90^\circ$), $\cos B < 0$, so the term $c \cos B$ automatically becomes negative, correctly subtracting the overhang segment length ($DB$) rather than adding it.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [projection-formulae, core-formulas, side-a]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** State the standard Projection Formula for side $a$ in any $\triangle ABC$.

**Hint:** Side $a$ is opposite to angle $A$. The other two sides are $b$ and $c$, paired with their respective non-opposite angle cosines.

**Solution:**
**Answer:** 
$$
a = b \cos C + c \cos B
$$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [projection-formulae, core-formulas, side-b]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** State the standard Projection Formula for side $b$ in any $\triangle ABC$.

**Hint:** Side $b$ is opposite to angle $B$. Cyclically permute the letters $(a, b, c)$ and $(A, B, C)$ from the formula for $a$.

**Solution:**
**Answer:** 
$$
b = c \cos A + a \cos C
$$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [projection-formulae, core-formulas, side-c]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** State the standard Projection Formula for side $c$ in any $\triangle ABC$.

**Hint:** Side $c$ is opposite to angle $C$. Use cyclic permutation on $(a, b, c)$ and $(A, B, C)$.

**Solution:**
**Answer:** 
$$
c = a \cos B + b \cos A
$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [projection-formulae, half-angles, identities]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** State the half-angle identity for $\cos^2 \frac{\theta}{2}$ that is frequently used to transform half-angle expressions into projection form.

**Hint:** Relates half-angle squared cosine to single-angle cosine.

**Solution:**
**Answer:** 
$$
\cos^2 \frac{\theta}{2} = \frac{1 + \cos \theta}{2}
$$

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [projection-formulae, half-angles, sines]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** State the half-angle identity for $\sin^2 \frac{\theta}{2}$ used when combining half-angles with side lengths in triangle problems.

**Hint:** Similar to the cosine half-angle identity, but with a minus sign in the numerator.

**Solution:**
**Answer:** 
$$
\sin^2 \frac{\theta}{2} = \frac{1 - \cos \theta}{2}
$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [projection-formulae, geometric-proof, perpendiculars]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

## Asset: assets/projection-formula-triangle.webp

**Front:** Outline the geometric derivation of $a = b \cos C + c \cos B$ for Case 1 where both base angles $B$ and $C$ are acute.

**Hint:** Drop perpendicular $AD$ from vertex $A$ to side $BC$, splitting $BC$ into segments $BD$ and $DC$.

**Solution:**
**Answer:** 
1. Drop perpendicular $AD$ from $A$ to $BC$, dividing $BC$ into $BD + DC = a$.
2. In right $\triangle ABD$, $BD = c \cos B$.
3. In right $\triangle ACD$, $DC = b \cos C$.
4. Adding them gives $a = BD + DC = c \cos B + b \cos C$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [projection-formulae, algebraic-proof, cosine-rule]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** Outline how to algebraically verify the projection formula $b \cos C + c \cos B = a$ using the Cosine Formulae.

**Hint:** Substitute $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$ and $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$ into the expression.

**Solution:**
**Answer:** 
1. Substitute $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$ and $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$.
2. Simplify the terms by cancelling $b$ and $c$: $\frac{a^2+b^2-c^2}{2a} + \frac{c^2+a^2-b^2}{2a}$.
3. Combine over common denominator $2a$: $\frac{2a^2}{2a} = a$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [projection-formulae, numerical-examples, side-computation]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** In $\triangle ABC$, given $b = 14$, $c = 15$, $\cos B = \frac{33}{65}$, and $\cos C = \frac{5}{13}$, find the length of side $a$.

**Hint:** Apply the direct projection formula $a = b \cos C + c \cos B$.

**Solution:**
**Answer:** 
1. Use $a = b \cos C + c \cos B$.
2. Substitute values: $a = 14 \left(\frac{5}{13}\right) + 15 \left(\frac{33}{65}\right) = \frac{70}{13} + \frac{99}{13}$.
3. Sum the fractions: $\frac{169}{13} = 13$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [projection-formulae, symmetric-identities, perimeter]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** Simplify the expression $(b + c) \cos A + (c + a) \cos B + (a + b) \cos C$ in any $\triangle ABC$.

**Hint:** Expand the parentheses and group terms into pairs corresponding to the three projection formulae.

**Solution:**
**Answer:** 
1. Expand to $b \cos A + c \cos A + c \cos B + a \cos B + a \cos C + b \cos C$.
2. Regroup into three pairs: $(b \cos C + c \cos B) + (c \cos A + a \cos C) + (a \cos B + b \cos A)$.
3. Apply projection formulae to get $a + b + c$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [projection-formulae, arithmetic-progression, half-angles]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** If $c \cos^2 \frac{A}{2} + a \cos^2 \frac{C}{2} = \frac{3b}{2}$ in $\triangle ABC$, prove that sides $a, b, c$ form an Arithmetic Progression (A.P.).

**Hint:** Convert $\cos^2 \frac{A}{2}$ and $\cos^2 \frac{C}{2}$ using the half-angle identity, then use the projection formula.

**Solution:**
**Answer:** 
1. Use half-angle identity: $\frac{c}{2}(1 + \cos A) + \frac{a}{2}(1 + \cos C) = \frac{3b}{2}$.
2. Multiply by $2$: $a + c + (c \cos A + a \cos C) = 3b$.
3. Substitute $c \cos A + a \cos C = b$, giving $a + c + b = 3b \implies a + c = 2b$ (A.P.).

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [projection-formulae, simultaneous-relations, side-recovery]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** In $\triangle ABC$, given $b = 7$, $c = 5$, and $b \cos C - c \cos B = 4$, find the length of side $a$.

**Hint:** Express $b \cos C - c \cos B$ in terms of $a, b, c$ using the Cosine Formulae: $\frac{b^2 - c^2}{a}$.

**Solution:**
**Answer:** 
1. Use the cosine expansion for difference: $b \cos C - c \cos B = \frac{b^2 - c^2}{a}$.
2. Substitute given values: $4 = \frac{7^2 - 5^2}{a} = \frac{49 - 25}{a} = \frac{24}{a}$.
3. Solve for $a$: $a = \frac{24}{4} = 6$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [projection-formulae, cosine-formulae, algebraic-degree]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** Contrast when you should prefer the Projection Formulae versus the Cosine Formulae when solving a triangle problem.

**Hint:** Look at whether the equation involves linear side combinations or squared side terms ($a^2, b^2, c^2$).

**Solution:**
**Answer:** 
1. Use Projection Formulae when expressions are linear in $a, b, c$ combined with angle cosines ($b \cos C + c \cos B$).
2. Use Cosine Formulae when expressions involve squared side lengths ($a^2, b^2, c^2$) or when you need to solve directly for an angle cosine from all three side lengths.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [projection-formulae, sine-formulae, selection-criteria]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** Compare the applicability of the Sine Formulae and the Projection Formulae in triangle calculations.

**Hint:** Sine rule involves ratios with circumradius $R$; projection rule involves direct sums of side projections.

**Solution:**
**Answer:** 
1. Sine Formulae relate ratios of sides to sines of opposite angles ($\frac{a}{\sin A} = 2R$), useful for angle-side proportions and circumradius problems.
2. Projection Formulae relate a side directly to linear sums of adjacent projections ($a = b \cos C + c \cos B$), useful for additive side relations and half-angle reductions.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [projection-formulae, common-mistakes, coefficient-matching]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** What is the most common beginner error when writing out the projection formula for side $a$, and what is the correct pairing?

**Hint:** Check whether side $a$ is paired with $\cos A$ or with angles $B$ and $C$.

**Solution:**
**Answer:** 
1. **Wrong:** Writing $a = b \cos B + c \cos C$ (pairing a side with its own angle).
2. **Right:** $a = b \cos C + c \cos B$. Each side is multiplied by the cosines of the **other two** angles.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [projection-formulae, domain-traps, obtuse-angles]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

**Front:** Why is it incorrect to assume that the projection formula $a = b \cos C + c \cos B$ fails or requires absolute value adjustments when angle $B$ is obtuse?

**Hint:** Recall how $\cos B$ behaves in the second quadrant ($90^\circ < B < 180^\circ$).

**Solution:**
**Answer:** When $B > 90^\circ$, $\cos B$ is negative. The algebraic derivation accounts for this automatically because the perpendicular falls outside the triangle, and subtracting the negative length component $DB$ correctly yields $a = DC - (-|DB|) = DC + |DB|$, matching geometry without manual case splitting.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [projection-formulae, geometry, perpendicular-foot]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.md

## Asset: assets/projection-formula-triangle.webp

**Front:** In the geometric proof diagram where perpendicular $AD$ is dropped to base $BC$, what geometric condition determines whether $D$ lies inside segment $BC$ or outside on $BC$ extended?

**Hint:** Check whether the base angles $B$ and $C$ are acute or if one of them is obtuse ($> 90^\circ$).

**Solution:**
**Answer:** 
1. If both $B$ and $C$ are acute ($< 90^\circ$), foot $D$ lies strictly inside segment $BC$ ($BC = BD + DC$).
2. If one angle is obtuse ($> 90^\circ$), the perpendicular falls outside the triangle on the extended base line ($BC = DC - DB$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [projection-formulae, mock-jee, synthesis]
- **Source:** openlearn/content/jee/mathematics/properties-of-triangles/projection-formulae.quiz.json

**Front:** In $\triangle ABC$, if $c \sin^2 \frac{A}{2} + a \sin^2 \frac{C}{2} = \frac{b}{2}$ with $a = 4$ and $c = 8$, what is the length of side $b$?

**Hint:** Convert $\sin^2$ to cosines using $\frac{1 - \cos \theta}{2}$, apply the projection formula, and solve for $b$.

**Solution:**
**Answer:** 
1. Convert using $\sin^2 \frac{\theta}{2} = \frac{1 - \cos \theta}{2}$ to get $c + a - (c \cos A + a \cos C) = b$.
2. Apply projection formula $c \cos A + a \cos C = b \implies c + a - b = b \implies 2b = a + c$.
3. Substitute $a = 4$ and $c = 8$: $2b = 12 \implies b = 6$.
