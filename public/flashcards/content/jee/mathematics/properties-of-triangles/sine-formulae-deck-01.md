---
deckId: "jee-mathematics-properties-of-triangles-sine-formulae-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-sine-formulae"
title: "Sine Formulae"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Comprehensive flashcards covering the sine formulae, circumradius relations, area formulas, existence criteria, and problem-solving techniques for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, sine-formulae, definitions]
- **Source:** sine-formulae.md

**Front:**
What is the primary geometric relationship established by the **Sine Formulae** (Law of Sines) in any general triangle $\triangle ABC$?

**Hint:**
Think about the ratio between any side length and the sine of its opposite vertex angle.

**Solution:**
**Answer:** The Sine Formula states that the ratio of any side of a triangle to the sine of its opposite angle is constant for the entire triangle: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, sine-formulae, notation]
- **Source:** sine-formulae.md

**Front:**
In standard triangle notation for $\triangle ABC$, what do capital letters $A, B, C$ and lowercase letters $a, b, c$ denote, and what are their fundamental constraints?

**Hint:**
Vertices/angles vs side lengths opposite to them, along with triangle sum and positivity.

**Solution:**
**Answer:** $A, B, C$ denote the interior vertex angles ($0 < A, B, C < \pi$ and $A + B + C = \pi$), while $a, b, c$ denote the lengths of the sides opposite to $A, B, C$ respectively ($a, b, c > 0$, and the sum of any two sides exceeds the third).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, circumradius]
- **Source:** sine-formulae.md

**Front:**
What is the geometric meaning of the circumradius $R$ in relation to the sine formula constant $\lambda$, and what does $2R$ represent?

**Hint:**
Consider the circle passing through all three vertices of the triangle and the diameter subtending angles at the circumference.

**Solution:**
**Answer:** The circumradius $R$ is the radius of the circumcircle of $\triangle ABC$. The common ratio in the sine formula equals the diameter of the circumcircle: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, sine-formulae, formulas]
- **Source:** sine-formulae.md

**Front:**
State the complete expanded sine formula equating side-angle ratios to the area $\Delta$ and circumradius $R$.

**Hint:**
Include $a/\sin A$, the circumradius term $2R$, and the area fraction involving $abc$.

**Solution:**
**Answer:** $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = \frac{abc}{2\Delta} = 2R$, where $\Delta$ is the area of $\triangle ABC$ and $R$ is the circumradius.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, sine-formulae, formulas]
- **Source:** sine-formulae.md

**Front:**
How can the side lengths $a, b,$ and $c$ be expressed directly in terms of the circumradius $R$ and their respective opposite angles using the sine formula?

**Hint:**
Isolate $a, b,$ and $c$ from the relation $\frac{a}{\sin A} = 2R$.

**Solution:**
**Answer:** $a = 2R\sin A$, $b = 2R\sin B$, and $c = 2R\sin C$. These conversions are powerful for transforming geometric side equations into trigonometric angle relations.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, proofs]
- **Asset:** assets/law-of-sines-notation.webp
- **Source:** sine-formulae.md

**Front:**
Outline the altitude-based proof establishing that $\frac{b}{\sin B} = \frac{c}{\sin C}$ in any triangle $\triangle ABC$.

**Hint:**
Drop a perpendicular $AD$ of length $h$ from vertex $A$ to side $BC$ and apply right-triangle sine ratios in $\triangle ABD$ and $\triangle ACD$.

**Solution:**
**Answer:** Let altitude $AD = h$ be dropped from vertex $A$ to $BC$. In right $\triangle ABD$, $h = c\sin B$. In right $\triangle ACD$, $h = b\sin C$. Equating the two expressions for $h$ gives $c\sin B = b\sin C$, which rearranges to $\frac{b}{\sin B} = \frac{c}{\sin C}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, proofs]
- **Asset:** assets/sinelaw-radius.webp
- **Source:** sine-formulae.md

**Front:**
Outline how the relation $\frac{a}{\sin A} = 2R$ is derived using the circumcircle and central angle theorem.

**Hint:**
Draw the circumcircle with center $O$ and radius $R$, drop a perpendicular from $O$ to chord $BC$, and use the central angle subtended at $O$.

**Solution:**
**Answer:** Let $O$ be the circumcentre. The central angle $\angle BOC = 2A$. Dropping perpendicular $OD$ to $BC$ bisects $BC$ ($BD = a/2$) and $\angle BOC$ ($\angle BOD = A$). In right $\triangle OBD$, $\sin A = \frac{BD}{OB} = \frac{a/2}{R}$, yielding $\frac{a}{\sin A} = 2R$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, sine-formulae, proofs]
- **Source:** sine-formulae.md

**Front:**
Show how the sine formula constant is linked to the triangle area $\Delta$ in the form $\frac{c}{\sin C} = \frac{abc}{2\Delta}$.

**Hint:**
Express the area $\Delta$ in terms of two sides and the sine of the included angle: $\Delta = \frac{1}{2}ab\sin C$.

**Solution:**
**Answer:** The area of $\triangle ABC$ is $\Delta = \frac{1}{2}ab\sin C$, which gives $\sin C = \frac{2\Delta}{ab}$. Substituting this into $\frac{c}{\sin C}$ yields $\frac{c}{\frac{2\Delta}{ab}} = \frac{abc}{2\Delta}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, angle-ratios]
- **Source:** sine-formulae.md

**Front:**
If the angles of $\triangle ABC$ are in the ratio $4 : 1 : 1$, what are the exact angle measures and the ratio of the sides $a : b : c$?

**Hint:**
Use $A + B + C = 180^\circ$ to find the angles, then apply the sine rule $a : b : c = \sin A : \sin B : \sin C$.

**Solution:**
**Answer:** Angles are $4x + x + x = 180^\circ \implies 6x = 180^\circ \implies x = 30^\circ$, so $A = 120^\circ, B = 30^\circ, C = 30^\circ$. By the sine rule, $a : b : c = \sin 120^\circ : \sin 30^\circ : \sin 30^\circ = \frac{\sqrt{3}}{2} : \frac{1}{2} : \frac{1}{2} = \sqrt{3} : 1 : 1$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, perimeter-ratio]
- **Source:** sine-formulae.md

**Front:**
In $\triangle ABC$ with angles $4 : 1 : 1$, determine the ratio of the greatest side to the perimeter of the triangle.

**Hint:**
Let sides be $a = \sqrt{3}k, b = k, c = k$, then compute $\frac{a}{a + b + c}$.

**Solution:**
**Answer:** From Card 9, $a = \sqrt{3}k, b = k, c = k$. Perimeter is $(2 + \sqrt{3})k$. The ratio of the greatest side to the perimeter is $\frac{\sqrt{3}k}{(2 + \sqrt{3})k} = \frac{\sqrt{3}}{2 + \sqrt{3}}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, triangle-existence]
- **Source:** sine-formulae.md

**Front:**
In $\triangle ABC$, given $b = 3$, $c = 4$, and $\angle B = \frac{\pi}{3}$, determine whether a triangle exists and find the number of possible triangles.

**Hint:**
Apply the sine formula $\frac{\sin B}{b} = \frac{\sin C}{c}$ to solve for $\sin C$ and check if $\sin C \le 1$.

**Solution:**
**Answer:** $\frac{\sin(\pi/3)}{3} = \frac{\sin C}{4} \implies \sin C = \frac{4(\sqrt{3}/2)}{3} = \frac{2\sqrt{3}}{3} = \frac{2}{\sqrt{3}} \approx 1.155 > 1$. Since $\sin C$ cannot exceed $1$, **$0$ triangles** exist.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, sine-formulae, consecutive-sides]
- **Source:** sine-formulae.md

**Front:**
The sides of a triangle are three consecutive natural numbers, and its largest angle is twice the smallest angle. Set up the sine formula equation relating sides and angles.

**Hint:**
Let sides be $n, n+1, n+2$, angles be $2B, B, C = 180^\circ - 3B$, and equate side-to-sine ratios.

**Solution:**
**Answer:** Let $b = n$, $c = n+1$, $a = n+2$. Smallest angle is $B$ (opposite $n$), largest is $A = 2B$ (opposite $n+2$). The sine formula gives $\frac{\sin 2B}{n+2} = \frac{\sin B}{n} = \frac{\sin(180^\circ - 3B)}{n+1} = \frac{\sin 3B}{n+1}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, sine-formulae, consecutive-sides]
- **Source:** sine-formulae.md

**Front:**
Continuing from Card 12, solve for $n$ using $\cos B = \frac{n+2}{2n}$ and the triple-angle identity $\sin 3B = 3\sin B - 4\sin^3 B$. What are the side lengths of the triangle?

**Hint:**
Equate $\frac{\sin B}{n}$ and $\frac{\sin 3B}{n+1}$, divide by $\sin B \neq 0$, substitute $\sin^2 B = 1 - \cos^2 B$, and solve the resulting quadratic in $n$.

**Solution:**
**Answer:** Solving $\frac{n+1}{n} = 3 - 4(1 - \cos^2 B)$ with $\cos B = \frac{n+2}{2n}$ yields $n^2 - 3n - 4 = 0 \implies n = 4$ (rejecting $n = -1$). The sides are $4, 5, 6$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, side-angle-inequality]
- **Source:** sine-formulae.md

**Front:**
How does the sine formula reflect the fundamental geometric property relating side lengths and opposite angles in any triangle?

**Hint:**
Consider the behavior of $\sin\theta$ as $\theta$ increases from $0^\circ$ to $180^\circ$.

**Solution:**
**Answer:** Since $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$ is a positive constant, a larger angle has a larger sine value (for angles $< 180^\circ$), which directly forces the opposite side to be longer. Thus, the longest side always lies opposite the largest angle, and shortest opposite smallest.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-cosine, formula-selection]
- **Source:** sine-formulae.md

**Front:**
When should you choose to apply the **Sine Formula** versus the **Cosine Formula** in solving a triangle?

**Hint:**
Think about given data types: (side-angle-angle / AAS) vs (side-angle-side / SAS or side-side-side / SSS).

**Solution:**
**Answer:** Use the **Sine Formula** when you know an angle and its opposite side along with another side or angle (AAS, ASA, or SSA). Use the **Cosine Formula** when you know two sides and the included angle (SAS) or all three sides (SSS) where sine formula cannot be applied directly.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, common-mistakes]
- **Source:** sine-formulae.md

**Front:**
What is the classic student error regarding side proportions when given an angle ratio like $A : B : C = 4 : 1 : 1$?

**Hint:**
Check whether sides are proportional to angles or to the sines of angles.

**Solution:**
**Answer:** **Trap:** Assuming $a : b : c = A : B : C = 4 : 1 : 1$. **Correction:** Sides are proportional to the **sines** of the angles ($a : b : c = \sin A : \sin B : \sin C$), not the angle measures themselves.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, common-mistakes]
- **Source:** sine-formulae.md

**Front:**
Why is blindly applying the sine formula to find an unknown angle without checking the range of $\sin\theta$ a dangerous trap in JEE problems?

**Hint:**
Recall the maximum possible value of the sine function for real angles.

**Solution:**
**Answer:** **Trap:** Assuming any calculated sine value yields a valid triangle. **Correction:** Always verify that the computed sine value does not exceed $1$ ($\sin\theta \le 1$). If it exceeds $1$ (like $\frac{2}{\sqrt{3}}$), no such triangle exists.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, sine-formulae, geometry]
- **Asset:** assets/law-of-sines-notation.webp
- **Source:** sine-formulae.md

**Front:**
Describe how the standard labeling convention depicted in `assets/law-of-sines-notation.webp` pairs vertices, angles, and opposite sides in $\triangle ABC$.

**Hint:**
Vertex capital letters vs opposite lowercase side lengths.

**Solution:**
**Answer:** In $\triangle ABC$, vertex $A$ is opposite to side $a$ ($BC$), vertex $B$ is opposite to side $b$ ($AC$), and vertex $C$ is opposite to side $c$ ($AB$), ensuring clear correspondence in all sine and cosine relations.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, circumradius]
- **Asset:** assets/sinelaw-radius.webp
- **Source:** sine-formulae.md

**Front:**
What geometric construction from the circumcircle proof (`assets/sinelaw-radius.webp`) connects the chord length $a$ and angle $A$ to the circumradius $R$?

**Hint:**
Connecting the circumcenter $O$ to endpoints $B$ and $C$ and dropping the perpendicular bisector.

**Solution:**
**Answer:** Constructing circumcenter $O$ and joining $OB$ and $OC$ creates an isosceles triangle $OBC$ where central angle $\angle BOC = 2A$. Dropping perpendicular $OD$ to $BC$ creates right triangle $OBD$ with hypotenuse $R$ and opposite side $a/2$, giving $\frac{a}{\sin A} = 2R$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-formulae, practice]
- **Source:** sine-formulae.quiz.json

**Front:**
In $\triangle ABC$, if $a = 10$ and $A = 30^\circ$, what is the exact circumradius $R$ of the triangle?

**Hint:**
Use the circumradius form of the sine formula: $2R = \frac{a}{\sin A}$.

**Solution:**
**Answer:** By the sine formula, $2R = \frac{a}{\sin A} = \frac{10}{\sin 30^\circ} = \frac{10}{1/2} = 20 \implies R = 10$.
