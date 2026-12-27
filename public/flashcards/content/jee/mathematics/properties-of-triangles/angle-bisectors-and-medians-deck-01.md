---
deckId: "jee-mathematics-properties-of-triangles-angle-bisectors-and-medians-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-angle-bisectors-and-medians"
title: "Angle Bisectors and Medians Core Concepts and Formulas"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Comprehensive flashcards covering internal angle bisectors base-division property bisector lengths median lengths sum of squares of medians identity and JEE problem-solving strategies."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** angle-bisector, triangle-geometry, fundamentals
- **Source:** Section Introduction

**Front:** What is an internal angle bisector in a triangle $\triangle ABC$?
**Hint:** Think about what a line segment drawn from a vertex does to the interior angle at that vertex.
**Solution:**
**Answer:** An internal angle bisector is a line segment drawn from a vertex of a triangle to the opposite side that divides the vertex angle into two equal halves.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** median, triangle-geometry, fundamentals
- **Source:** Section Introduction

**Front:** What is a median in a triangle $\triangle ABC$?
**Hint:** Consider how a median connects a vertex to the opposite side's geometry.
**Solution:**
**Answer:** A median is a line segment connecting any vertex of a triangle to the exact midpoint of the opposite side, bisecting that side.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** centroid, median, concurrence
- **Source:** Section 3

**Front:** What is the centroid of a triangle and how is it related to the three medians?
**Hint:** Think about the point of concurrency of the three special segments connecting vertices to midpoints.
**Solution:**
**Answer:** 
1. The centroid is the point of concurrency where all three medians of a triangle intersect.
2. It divides each median in a $2:1$ ratio, being twice as close to the midpoint of the side as to the vertex.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** angle-bisector, base-division, ratio
- **Source:** Section 1

**Front:** State the base-division property ratio when an internal angle bisector from vertex $A$ meets side $BC$ at $D$.
**Hint:** The ratio of the two segments on side $BC$ equals the ratio of the two adjacent sides.
**Solution:**
**Answer:** 
1. The ratio of the segments formed on the opposite side is equal to the ratio of the adjacent sides.
2. Mathematically, $\frac{BD}{CD} = \frac{c}{b}$, where $BD$ is adjacent to side $c$ ($AB$) and $CD$ is adjacent to side $b$ ($AC$).

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** angle-bisector, segment-length, formula
- **Source:** Section 1

**Front:** What are the exact algebraic formulas for the base segments $BD$ and $CD$ created by the internal angle bisector from $A$ on side $BC = a$?
**Hint:** Combine the ratio $\frac{BD}{CD} = \frac{c}{b}$ with the total length constraint $BD + CD = a$.
**Solution:**
**Answer:** 
1. Express $BD$ and $CD$ in terms of the side lengths $a, b, c$.
2. The formulas are $BD = \frac{ac}{b+c}$ and $CD = \frac{ab}{b+c}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** angle-bisector, bisector-length, formula
- **Source:** Section 2

**Front:** What is the formula for the length of the internal angle bisector $\beta_a$ from vertex $A$ in terms of sides $b, c$ and angle $A$?
**Hint:** Derived via area conservation of $\triangle ABC = \triangle ABD + \triangle ACD$.
**Solution:**
**Answer:** 
1. The formula for the length of the internal angle bisector from $A$ is $\beta_a = \frac{2bc\cos(A/2)}{b+c}$.
2. By cyclic symmetry, $\beta_b = \frac{2ca\cos(B/2)}{c+a}$ and $\beta_c = \frac{2ab\cos(C/2)}{a+b}$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** median, median-length, formula
- **Source:** Section 3

**Front:** What is the formula for the length of the median $m_a$ from vertex $A$ in terms of all three side lengths $a, b, c$?
**Hint:** Derived by applying the Cosine Formula in the two sub-triangles formed by the median.
**Solution:**
**Answer:** 
1. The length of the median from vertex $A$ is $m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$.
2. Note that the side $a$ (which is bisected) has its squared term subtracted inside the radical.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** medians, identity, sum-of-squares
- **Source:** Section 4

**Front:** State the identity relating the sum of the squares of all three medians ($m_a^2 + m_b^2 + m_c^2$) to the side lengths $a, b, c$.
**Hint:** Summing the squared median formulas yields a simple coefficient times $(a^2 + b^2 + c^2)$.
**Solution:**
**Answer:** 
1. The identity is $m_a^2 + m_b^2 + m_c^2 = \frac{3}{4}(a^2 + b^2 + c^2)$.
2. This allows quick computation of combined median squares without finding individual medians.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** angle-bisector, proof, sine-formula
- **Source:** Section 1

**Front:** Outline the step-by-step proof of the base-division property $\frac{BD}{CD} = \frac{c}{b}$ using the Sine Formula.
**Hint:** Apply the Sine Formula in $\triangle ABD$ and $\triangle ACD$, noting supplementary angle sine properties.
**Solution:**
**Answer:** 
1. Apply Sine Formula in $\triangle ABD$: $\frac{BD}{\sin(A/2)} = \frac{c}{\sin\angle ADB}$.
2. Apply Sine Formula in $\triangle ACD$: $\frac{CD}{\sin(A/2)} = \frac{b}{\sin\angle ADC}$.
3. Since $\angle ADB + \angle ADC = 180^\circ$, their sines are equal. Dividing the two equations cancels the sines, yielding $\frac{BD}{CD} = \frac{c}{b}$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** median, proof, cosine-formula
- **Source:** Section 3

**Front:** Outline the step-by-step derivation of the median length formula $m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$ using the Cosine Formula.
**Hint:** Apply the Cosine Formula to $\triangle ABM$ and $\triangle ACM$ where $M$ is the midpoint of $BC$.
**Solution:**
**Answer:** 
1. Apply Cosine Formula in $\triangle ABM$: $c^2 = m_a^2 + (a/2)^2 - 2m_a(a/2)\cos\angle AMB$.
2. Apply Cosine Formula in $\triangle ACM$: $b^2 = m_a^2 + (a/2)^2 - 2m_a(a/2)\cos\angle AMC$.
3. Since $\angle AMB + \angle AMC = 180^\circ$, adding the equations cancels the cosine terms, resulting in $b^2 + c^2 = 2m_a^2 + \frac{a^2}{2}$, which rearranges to the formula for $m_a$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** angle-bisector, base-segments, calculation
- **Source:** Section 1 Example 1

**Front:** In $\triangle ABC$, with $a = 10$, $b = 7$, and $c = 8$, the internal angle bisector of $\angle A$ meets $BC$ at $D$. Find $BD$ and $CD$.
**Hint:** Substitute side values directly into $BD = \frac{ac}{b+c}$ and $CD = \frac{ab}{b+c}$.
**Solution:**
**Answer:** 
1. Compute $b + c = 7 + 8 = 15$.
2. $BD = \frac{10 \times 8}{15} = \frac{80}{15} = \frac{16}{3}$.
3. $CD = \frac{10 \times 7}{15} = \frac{70}{15} = \frac{14}{3}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** angle-bisector, length, calculation
- **Source:** Section 2 Example 4

**Front:** In $\triangle ABC$, $b = 6$, $c = 3$, and $\angle A = 60^\circ$. Find the length of the internal angle bisector $\beta_a$.
**Hint:** Use $\beta_a = \frac{2bc\cos(A/2)}{b+c}$ noting $\frac{A}{2} = 30^\circ$.
**Solution:**
**Answer:** 
1. Identify $\frac{A}{2} = 30^\circ$, so $\cos 30^\circ = \frac{\sqrt{3}}{2}$.
2. Substitute into formula: $\beta_a = \frac{2(6)(3)(\frac{\sqrt{3}}{2})}{6 + 3}$.
3. Simplify: $\beta_a = \frac{36 \times \frac{\sqrt{3}}{2}}{9} = \frac{18\sqrt{3}}{9} = 2\sqrt{3}$.

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** median, length, calculation
- **Source:** Section 3 Example 7

**Front:** In $\triangle ABC$, $a = 6$, $b = 5$, and $c = 7$. Find the length of the median $m_a$.
**Hint:** Substitute side values into $m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$.
**Solution:**
**Answer:** 
1. Substitute $a=6, b=5, c=7$ into the median formula.
2. $m_a = \frac{1}{2}\sqrt{2(5^2) + 2(7^2) - 6^2} = \frac{1}{2}\sqrt{50 + 98 - 36}$.
3. $m_a = \frac{1}{2}\sqrt{112} = \frac{1}{2}(4\sqrt{7}) = 2\sqrt{7}$.

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** median, cosine-rule, relation
- **Source:** Section 3 Example 9

**Front:** In $\triangle ABC$, if the median $m_a = c$, express $\cos A$ in terms of $b$ and $c$.
**Hint:** Set $\frac{2b^2 + 2c^2 - a^2}{4} = c^2$ to express $a^2$ in terms of $b$ and $c$, then use the Cosine Formula.
**Solution:**
**Answer:** 
1. From $m_a = c$, we get $2b^2 + 2c^2 - a^2 = 4c^2 \implies a^2 = 2b^2 - 2c^2$.
2. Substitute $a^2$ into $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$.
3. $\cos A = \frac{b^2 + c^2 - (2b^2 - 2c^2)}{2bc} = \frac{3c^2 - b^2}{2bc}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** angle-bisector, median, comparison
- **Source:** Section Introduction & Sections 1, 3

**Front:** Compare the geometric landing point and division property on side $BC$ for an internal angle bisector $AD$ versus a median $AM$ in a general scalene triangle $\triangle ABC$.
**Hint:** One divides the side in the ratio of adjacent sides; the other splits it into two equal halves.
**Solution:**
**Answer:** 
1. **Internal Angle Bisector ($AD$):** Divides side $BC$ in the ratio of adjacent sides, $\frac{BD}{CD} = \frac{c}{b}$. It does not generally bisect $BC$.
2. **Median ($AM$):** Connects vertex $A$ to the exact midpoint of $BC$, so $BM = MC = \frac{a}{2}$ regardless of side lengths $b$ and $c$.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** formula, comparison, bisector-vs-median
- **Source:** Sections 2 and 3

**Front:** Compare the algebraic structure and input variables needed for the internal angle bisector length formula $\beta_a$ versus the median length formula $m_a$.
**Hint:** One uses trigonometric half-angle $\cos(A/2)$ and sides $b, c$; the other uses all three sides $a, b, c$ with square roots of squares.
**Solution:**
**Answer:** 
1. **Angle Bisector ($\beta_a$):** Formula $\beta_a = \frac{2bc\cos(A/2)}{b+c}$ requires adjacent sides $b, c$ and the included angle $A$ (or half-angle cosine via semi-perimeter).
2. **Median ($m_a$):** Formula $m_a = \frac{1}{2}\sqrt{2b^2 + 2c^2 - a^2}$ requires all three side lengths $a, b, c$ and involves no trigonometric functions.

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistake, angle-bisector, trap
- **Source:** Common Mistakes & JEE Traps #1

**Front:** What is the common beginner mistake when assigning numerator segments in the base-division formula for an angle bisector, and what is the correct rule?
**Hint:** Check which segment corresponds to which adjacent side ($AB = c$ vs $AC = b$).
**Solution:**
**Answer:** 
1. **Mistake:** Swapping numerators to write $BD = \frac{ab}{b+c}$ and $CD = \frac{ac}{b+c}$.
2. **Correct Rule:** Segment $BD$ is adjacent to side $c$ ($AB$), so $BD = \frac{ac}{b+c}$, while $CD$ is adjacent to side $b$ ($AC$), giving $CD = \frac{ab}{b+c}$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistake, angle-bisector-length, trap
- **Source:** Common Mistakes & JEE Traps #2

**Front:** What trigonometric function error is frequently made in the numerator of the internal angle bisector length formula $\beta_a$, and why does it occur?
**Hint:** Remember the double-angle expansion $\sin A = 2\sin(A/2)\cos(A/2)$ used during area derivation.
**Solution:**
**Answer:** 
1. **Mistake:** Using $\sin(A/2)$ instead of $\cos(A/2)$, writing $\beta_a = \frac{2bc\sin(A/2)}{b+c}$.
2. **Correct Formula:** $\beta_a = \frac{2bc\cos(A/2)}{b+c}$. During area splitting, $\sin A$ expands to $2\sin(A/2)\cos(A/2)$, and $\sin(A/2)$ cancels out, leaving $\cos(A/2)$.

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** diagram, angle-bisector, visualization
- **Source:** Section 1
- **Asset:** assets/angle-bisector-ad.webp

**Front:** Based on the diagram, how does the internal angle bisector $AD$ split angle $A$ and side $BC$?
**Hint:** Look at the angle markings at vertex $A$ and the base division points $D$ on $BC$.
**Solution:**
**Answer:** 
1. The angle bisector $AD$ splits $\angle A$ into two equal angles of measure $\frac{A}{2}$.
2. It meets side $BC$ at point $D$, dividing $BC$ into segments $BD$ and $CD$ such that $\frac{BD}{CD} = \frac{c}{b}$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** practice, review, angle-bisector
- **Source:** Quiz rephrased (based on abm-1)

**Front:** In $\triangle ABC$, $a = 14$, $b = 10$, and $c = 11$. If the internal angle bisector of $\angle A$ meets $BC$ at $D$, find the exact length of segment $BD$.
**Hint:** Apply $BD = \frac{ac}{b+c}$ with $a=14, b=10, c=11$.
**Solution:**
**Answer:** 
1. Substitute values into $BD = \frac{ac}{b+c}$: $BD = \frac{14 \times 11}{10 + 11}$.
2. Simplify: $BD = \frac{154}{21} = \frac{22}{3}$.
