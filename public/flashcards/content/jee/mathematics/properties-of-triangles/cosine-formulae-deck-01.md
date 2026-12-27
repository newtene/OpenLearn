---
deckId: "jee-mathematics-properties-of-triangles-cosine-formulae-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-cosine-formulae"
title: "Cosine Formulae"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Comprehensive flashcards covering the cosine formulae, geometric proofs, angle classification, algebraic transformations, and problem-solving techniques for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, cosine-formulae, definitions]
- **Source:** cosine-formulae.md

**Front:**
What is the primary geometric purpose of the **Cosine Formulae** (Law of Cosines) in a general triangle $\triangle ABC$, and how does it generalize the Pythagorean theorem?

**Hint:**
Think about what happens to the Pythagorean theorem $a^2 = b^2 + c^2$ when the included angle is not $90^\circ$.

**Solution:**
**Answer:** The cosine formulae express any side of a triangle in terms of the other two sides and the included angle ($a^2 = b^2 + c^2 - 2bc \cos A$). It generalizes the Pythagorean theorem by introducing an angle-correction term $-2bc \cos A$, which vanishes when the angle is $90^\circ$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, cosine-formulae, notation]
- **Source:** cosine-formulae.md

**Front:**
In standard triangle notation for $\triangle ABC$, what do the capital letters $A, B, C$ and the lowercase letters $a, b, c$ represent respectively?

**Hint:**
Vertex angles vs side lengths opposite to them.

**Solution:**
**Answer:** Capital letters $A, B, C$ denote the interior vertex angles of the triangle (where $A + B + C = 180^\circ$), and lowercase letters $a, b, c$ denote the lengths of the respective sides opposite to those vertices ($a = BC$, $b = CA$, $c = AB$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, prerequisites]
- **Source:** cosine-formulae.md

**Front:**
How does the **Sine Formula** relate to the study of the Cosine Formulae, and what is its standard expression in terms of circumradius $R$?

**Hint:**
Recall the ratio of side length to the sine of the opposite angle.

**Solution:**
**Answer:** The Sine Formula states that $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$. In many JEE problems, the Sine Formula and Cosine Formulae are used together to convert side lengths into trigonometric ratios or vice versa.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, cosine-formulae, formulas]
- **Source:** cosine-formulae.md

**Front:**
State the cosine formula expressing $\cos A$ in terms of the side lengths $a, b,$ and $c$ of $\triangle ABC$.

**Hint:**
Which sides form angle $A$, and which side is opposite to it?

**Solution:**
**Answer:** $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$. The sum of squares of the adjacent sides ($b^2 + c^2$) minus the square of the opposite side ($a^2$), divided by twice the product of the adjacent sides ($2bc$).

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, cosine-formulae, formulas]
- **Source:** cosine-formulae.md

**Front:**
Write down the cyclic variant of the cosine formula for side length $a^2$ in $\triangle ABC$.

**Hint:**
Solve the formula for $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$ explicitly for $a^2$.

**Solution:**
**Answer:** $a^2 = b^2 + c^2 - 2bc \cos A$. This allows finding an unknown side length directly when two sides and the included angle are known.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, formulas]
- **Source:** cosine-formulae.md

**Front:**
What are the cyclic expressions for $\cos B$ and $\cos C$ in $\triangle ABC$?

**Hint:**
Apply cyclic permutation ($A \to B \to C \to A$ and $a \to b \to c \to a$) to the formula for $\cos A$.

**Solution:**
**Answer:** $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$ and $\cos C = \frac{a^2 + b^2 - c^2}{2ab}$. Each angle's cosine uses the adjacent sides in the numerator and denominator, subtracting the opposite side squared.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, algebra]
- **Source:** cosine-formulae.md

**Front:**
Using the cosine formulae, what algebraic expressions replace $(a^2 - b^2 - c^2)$ and $(a^2 - b^2 + c^2)$ in trigonometric reductions?

**Hint:**
Rearrange $b^2 + c^2 - a^2 = 2bc \cos A$ and $c^2 + a^2 - b^2 = 2ca \cos B$.

**Solution:**
**Answer:** $a^2 - b^2 - c^2 = -2bc \cos A$ and $a^2 - b^2 + c^2 = 2ac \cos B$. These transformations are essential for simplifying complex side-angle expressions in JEE problems.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, algebra]
- **Source:** cosine-formulae.md

**Front:**
Express $c^2 - a^2 - b^2$ in terms of side $c$ and angle $C$ using the cosine transformation.

**Hint:**
Start from the cosine formula for $\cos C$.

**Solution:**
**Answer:** $c^2 - a^2 - b^2 = -2ab \cos C$. This is obtained directly by multiplying the numerator rearrangement $a^2 + b^2 - c^2 = 2ab \cos C$ by $-1$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, cosine-formulae, proofs]
- **Source:** cosine-formulae.md
- **Asset:** assets/cosine-rule-acute-proof.webp

**Front:**
Outline the key steps in proving $c^2 = a^2 + b^2 - 2ab \cos C$ for an acute triangle by dropping an altitude from vertex $A$ to side $BC$.

**Hint:**
Let altitude $AD = h$ divide side $BC$ into segments of lengths $b \cos C$ and $a - b \cos C$. Apply Pythagoras to $\triangle ADB$.

**Solution:**
**Answer:** 
1. Drop altitude $AD = h$ on $BC$, giving $CD = b \cos C$ and $BD = a - b \cos C$.
2. In right $\triangle ADB$, $c^2 = h^2 + BD^2 = (b \sin C)^2 + (a - b \cos C)^2$.
3. Expand and use $\sin^2 C + \cos^2 C = 1$ to arrive at $c^2 = a^2 + b^2 - 2ab \cos C$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, cosine-formulae, proofs]
- **Source:** cosine-formulae.md
- **Asset:** assets/law-of-cosines-obtuse.webp

**Front:**
How does the geometric proof of the cosine formula adjust when angle $C$ is obtuse ($90^\circ < C < 180^\circ$)?

**Hint:**
Where does the altitude from vertex $A$ fall when $C$ is obtuse?

**Solution:**
**Answer:** 
1. The altitude $AD$ falls outside the triangle on the extended line $BC$, with projection $CD = b \cos(180^\circ - C) = -b \cos C$.
2. The segment $BD$ becomes $a + (-b \cos C) = a - b \cos C$.
3. The Pythagorean expansion yields the exact same identity: $c^2 = a^2 + b^2 - 2ab \cos C$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, cosine-formulae, classification]
- **Source:** cosine-formulae.md

**Front:**
How can you determine whether angle $A$ of $\triangle ABC$ is acute, right, or obtuse purely from side lengths $a, b, c$ without computing angles?

**Hint:**
Examine the sign of $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$.

**Solution:**
**Answer:** 
- If $b^2 + c^2 > a^2$, $\cos A > 0 \implies$ acute ($A < 90^\circ$).
- If $b^2 + c^2 = a^2$, $\cos A = 0 \implies$ right ($A = 90^\circ$).
- If $b^2 + c^2 < a^2$, $\cos A < 0 \implies$ obtuse ($A > 90^\circ$).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, problem-solving]
- **Source:** cosine-formulae.md

**Front:**
In $\triangle ABC$, if the side lengths satisfy $a^2 = b^2 + c^2 - bc$, what is the exact measure of angle $A$?

**Hint:**
Equate the given relation with the standard cosine formula $a^2 = b^2 + c^2 - 2bc \cos A$.

**Solution:**
**Answer:** 
1. Equate $2bc \cos A = bc$.
2. Divide by $bc$ to get $\cos A = \frac{1}{2}$.
3. Since $0^\circ < A < 180^\circ$, $A = 60^\circ$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, problem-solving]
- **Source:** cosine-formulae.md

**Front:**
In $\triangle ABC$, if $B = 30^\circ$ and $c = \sqrt{3}b$, what quadratic equation in $a$ arises from the cosine formula for $\cos B$?

**Hint:**
Substitute $\cos 30^\circ = \frac{\sqrt{3}}{2}$ and $c = \sqrt{3}b$ into $\cos B = \frac{c^2 + a^2 - b^2}{2ca}$.

**Solution:**
**Answer:** 
1. Substitute values: $\frac{\sqrt{3}}{2} = \frac{3b^2 + a^2 - b^2}{2\sqrt{3}ab}$.
2. Simplify numerator: $a^2 + 2b^2$.
3. Cross-multiply and divide by $2$ to get $a^2 - 3ab + 2b^2 = 0$, which factors as $(a - 2b)(a - b) = 0$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, cosine-formulae, identities]
- **Source:** cosine-formulae.md

**Front:**
Evaluate the expression $(a^2 - b^2 - c^2)\tan A + (a^2 - b^2 + c^2)\tan B$ in a non-right $\triangle ABC$.

**Hint:**
Convert $(a^2 - b^2 - c^2)$ and $(a^2 - b^2 + c^2)$ into cosine terms and use $\tan \theta = \frac{\sin \theta}{\cos \theta}$.

**Solution:**
**Answer:** 
1. Substitute $-2bc \cos A$ and $2ac \cos B$.
2. Terms become $-2bc \sin A + 2ac \sin B$.
3. Factor $2abc \left(-\frac{\sin A}{a} + \frac{\sin B}{b}\right)$, which evaluates to $0$ by the Sine Law.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, comparison]
- **Source:** cosine-formulae.md

**Front:**
Compare when to use the **Sine Formula** versus the **Cosine Formula** when solving an arbitrary triangle $\triangle ABC$.

**Hint:**
Consider the known information: (ASA/AAS/SSA) vs (SAS/SSS).

**Solution:**
**Answer:** 
- Use the **Sine Formula** when you know two angles and a side (AAS/ASA) or two sides and a non-included angle (SSA).
- Use the **Cosine Formula** when you know three sides (SSS) or two sides and the included angle (SAS).

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, comparison]
- **Source:** cosine-formulae.md

**Front:**
How does the cosine formula behave in the limit as the included angle $A$ approaches $0^\circ$ versus $180^\circ$?

**Hint:**
Check $\cos 0^\circ = 1$ and $\cos 180^\circ = -1$ in $a^2 = b^2 + c^2 - 2bc \cos A$.

**Solution:**
**Answer:** 
- As $A \to 0^\circ$, $a^2 \to b^2 + c^2 - 2bc = (b - c)^2 \implies a \to |b - c|$ (degenerate triangle collapse).
- As $A \to 180^\circ$, $a^2 \to b^2 + c^2 + 2bc = (b + c)^2 \implies a \to b + c$ (straight-line segment).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, jee-traps]
- **Source:** cosine-formulae.md

**Front:**
What common sign error do students make when applying the cosine formula $a^2 = b^2 + c^2 - 2bc \cos A$?

**Hint:**
Check whether the double product term $-2bc \cos A$ should be positive or negative.

**Solution:**
**Answer:** Students frequently write $+2bc \cos A$ instead of $-2bc \cos A$. Remember that for acute angles ($\cos A > 0$), the side opposite must be *smaller* than $\sqrt{b^2 + c^2}$, so the $2bc \cos A$ term must be subtracted.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, cosine-formulae, jee-traps]
- **Source:** cosine-formulae.md

**Front:**
When solving $a^2 - 3ab + 2b^2 = 0$ in triangle problems, why must both roots ($a = b$ and $a = 2b$) be checked against the triangle inequality?

**Hint:**
Algebraic solutions can sometimes yield degenerate triangles where sum of two sides equals the third.

**Solution:**
**Answer:** While both $a = b$ and $a = 2b$ yielded valid angles ($30^\circ$ and $90^\circ$) in our example, algebraic solutions can occasionally produce extraneous roots that violate triangle inequality ($a + b > c$) or angle sum limits ($A + B + C = 180^\circ$). Always verify the resulting angle sum and triangle inequality.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, diagrams]
- **Source:** cosine-formulae.md
- **Asset:** assets/law-of-cosines-obtuse.webp

**Front:**
In the geometric proof for an obtuse triangle where altitude $AD$ falls outside the triangle, how is the projection $CD$ expressed in terms of $b$ and obtuse angle $C$?

**Hint:**
Look at right-angled triangle $ADC$ where $\angle ACD = 180^\circ - C$.

**Solution:**
**Answer:** $CD = b \cos(180^\circ - C) = -b \cos C$. Because $\cos C$ is negative for an obtuse angle, $-b \cos C$ represents a positive length.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, cosine-formulae, self-test]
- **Source:** cosine-formulae.quiz.json

**Front:**
In $\triangle ABC$, if $a = 2$, $b = \sqrt{6}$, and $c = \sqrt{3} + 1$, what is the exact value of angle $A$?

**Hint:**
Apply $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$ and simplify radicals.

**Solution:**
**Answer:** 
1. Substitute: $\cos A = \frac{6 + (\sqrt{3} + 1)^2 - 4}{2(\sqrt{6})(\sqrt{3} + 1)} = \frac{6 + 4 + 2\sqrt{3} - 4}{2\sqrt{6}(\sqrt{3} + 1)} = \frac{6 + 2\sqrt{3}}{2\sqrt{6}(\sqrt{3} + 1)}$.
2. Factor numerator: $\frac{2\sqrt{3}(\sqrt{3} + 1)}{2\sqrt{6}(\sqrt{3} + 1)} = \frac{\sqrt{3}}{\sqrt{6}} = \frac{1}{\sqrt{2}}$.
3. Therefore, $A = 45^\circ$.
