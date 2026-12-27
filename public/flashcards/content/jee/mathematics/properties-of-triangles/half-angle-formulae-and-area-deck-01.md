---
deckId: "jee-mathematics-properties-of-triangles-half-angle-formulae-and-area-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-half-angle-formulae-and-area"
title: "Half Angle Formulae and Area - Deck 1"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Comprehensive flashcards covering semi-perimeter definitions, half-angle sine, cosine, and tangent formulae, proofs, Heron's formula, and altitude relationships for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, semi-perimeter, definitions]
- **Source:** half-angle-formulae-and-area.md
- **Asset:** content/jee/mathematics/trigonometric-ratios-identities/assets/triangle-angles-abc.webp

**Front:**
What is the geometric and algebraic definition of the **semi-perimeter** $s$ in any $\triangle ABC$ with side lengths $a$, $b$, and $c$, and what are the standard side-difference identities derived from $s$?

**Hint:**
Think about the perimeter of the triangle and what happens when you subtract $2a$, $2b$, or $2c$ from $2s$.

**Solution:**
**Answer:** The semi-perimeter is defined as $s = \frac{a + b + c}{2}$, or $2s = a + b + c$. The corresponding side-difference identities are $2(s - a) = b + c - a$, $2(s - b) = c + a - b$, and $2(s - c) = a + b - c$, which represent the numerator factors in half-angle trigonometric identities.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, half-angle-formulae, sine]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What is the standard half-angle formula for $\sin\frac{A}{2}$ in terms of the semi-perimeter $s$ and the side lengths $a, b, c$ of $\triangle ABC$?

**Hint:**
Recall the half-angle identity $2\sin^2\frac{A}{2} = 1 - \cos A$ and substitute the cosine formula for $\cos A$.

**Solution:**
**Answer:** The half-angle sine formula is $\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}$. Notice that the numerator contains the product of the differences involving the two *adjacent* sides $b$ and $c$, while the denominator is the product of those adjacent sides.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, half-angle-formulae, proofs]
- **Source:** half-angle-formulae-and-area.md

**Front:**
Outline the step-by-step algebraic derivation of the half-angle formula for $\sin\frac{A}{2}$ starting from the identity $2\sin^2\frac{A}{2} = 1 - \cos A$.

**Hint:**
Substitute $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$, simplify the numerator into a difference of squares, and use the side-difference identities.

**Solution:**
**Answer:** 
1. Substitute $\cos A$: $2\sin^2\frac{A}{2} = 1 - \frac{b^2 + c^2 - a^2}{2bc} = \frac{a^2 - (b - c)^2}{2bc}$.
2. Factor the numerator: $\frac{(a - b + c)(a + b - c)}{2bc}$.
3. Substitute $2(s - b)$ and $2(s - c)$: $\frac{2(s - b) \cdot 2(s - c)}{2bc} = \frac{2(s - b)(s - c)}{bc}$.
4. Take the positive square root: $\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, half-angle-formulae, cosine]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What is the standard half-angle formula for $\cos\frac{A}{2}$ in terms of the semi-perimeter $s$ and side lengths $a, b, c$ of $\triangle ABC$?

**Hint:**
Start from the trigonometric identity $2\cos^2\frac{A}{2} = 1 + \cos A$ and substitute the cosine rule for $\cos A$.

**Solution:**
**Answer:** The half-angle cosine formula is $\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$. Unlike the sine half-angle formula, the numerator here pairs the semi-perimeter $s$ with the difference $(s - a)$ corresponding to the opposite side $a$.

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, half-angle-formulae, proofs]
- **Source:** half-angle-formulae-and-area.md

**Front:**
Show how the half-angle cosine formula $\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$ is derived using the identity $2\cos^2\frac{A}{2} = 1 + \cos A$.

**Hint:**
Substitute $\cos A = \frac{b^2 + c^2 - a^2}{2bc}$, combine into a complete square minus a square, and factor using $(b+c)^2 - a^2$.

**Solution:**
**Answer:** 
1. Substitute $\cos A$: $2\cos^2\frac{A}{2} = 1 + \frac{b^2 + c^2 - a^2}{2bc} = \frac{(b + c)^2 - a^2}{2bc}$.
2. Factor difference of squares: $\frac{(b + c + a)(b + c - a)}{2bc}$.
3. Substitute $2s$ and $2(s - a)$: $\frac{2s \cdot 2(s - a)}{2bc} = \frac{2s(s - a)}{bc}$.
4. Take positive root: $\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, half-angle-formulae, tangent]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What are the two equivalent algebraic forms of the half-angle tangent formula $\tan\frac{A}{2}$ in any $\triangle ABC$?

**Hint:**
Express $\tan\frac{A}{2}$ as $\frac{\sin(A/2)}{\cos(A/2)}$ and then introduce the triangle area $\Delta$.

**Solution:**
**Answer:** The two equivalent forms are $\tan\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}}$ and the radical-free form $\tan\frac{A}{2} = \frac{\Delta}{s(s - a)}$, where $\Delta = \sqrt{s(s - a)(s - b)(s - c)}$ is the area of the triangle.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, half-angle-formulae, problem-solving]
- **Source:** half-angle-formulae-and-area.md

**Front:**
In $\triangle ABC$, if the side lengths are in the ratio $a : b : c = 4 : 5 : 6$, what is the exact value of $\tan\frac{A}{2}$?

**Hint:**
Let $a = 4k, b = 5k, c = 6k$. Compute $s$, $s-a$, $s-b$, and $s-c$ in terms of $k$, and substitute into the tangent half-angle formula.

**Solution:**
**Answer:** 
1. Let $a = 4k, b = 5k, c = 6k$. The semi-perimeter $s = \frac{15k}{2}$.
2. The differences are $s - a = \frac{7k}{2}$, $s - b = \frac{5k}{2}$, and $s - c = \frac{3k}{2}$.
3. Substitute into $\tan\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}} = \sqrt{\frac{(5k/2)(3k/2)}{(15k/2)(7k/2)}} = \sqrt{\frac{15}{105}} = \frac{1}{\sqrt{7}}$.

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, half-angle-formulae, analysis]
- **Source:** half-angle-formulae-and-area.md

**Front:**
Compare the structural numerators of $\sin\frac{A}{2}$, $\cos\frac{A}{2}$, and $\tan\frac{A}{2}$ in terms of the semi-perimeter $s$ and sides $a, b, c$. Why does the opposite side $a$ appear in cosine and tangent but not in sine?

**Hint:**
Examine how each half-angle trigonometric function originates from $1 - \cos A$ versus $1 + \cos A$.

**Solution:**
**Answer:** 
- $\sin\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{bc}}$ uses adjacent side deviations $(s-b)(s-c)$.
- $\cos\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$ uses $s$ and the opposite side deviation $(s-a)$.
- $\tan\frac{A}{2} = \sqrt{\frac{(s - b)(s - c)}{s(s - a)}}$ combines both, leaving $s(s-a)$ in the denominator. The opposite side deviation $(s-a)$ stems directly from $1 + \cos A = \frac{(b+c)^2 - a^2}{2bc}$.

## Card 9
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, half-angle-formulae, common-mistakes]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What is a common beginner error when writing $\sin\frac{A}{2}$ versus $\cos\frac{A}{2}$, and how do you prevent confusing the side deviations?

**Hint:**
Check which numerator contains $s(s - a)$ versus $(s - b)(s - c)$.

**Solution:**
**Answer:** A common error is swapping the numerators, such as writing $\sin\frac{A}{2} = \sqrt{\frac{s(s - a)}{bc}}$. To prevent mistakes, remember that **c**osine pairs $s$ with the matching side deviation $(s - a)$, whereas **s**ine uses the *other two* side deviations $(s - b)(s - c)$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, half-angle-formulae, arithmetic-progression]
- **Source:** half-angle-formulae-and-area.md

**Front:**
In $\triangle ABC$, if $c\cos^2\frac{A}{2} + a\cos^2\frac{C}{2} = \frac{3b}{2}$, what special relationship holds among the side lengths $a, b, c$?

**Hint:**
Use the half-angle identity $2\cos^2\frac{\theta}{2} = 1 + \cos\theta$ and apply the Projection Formula.

**Solution:**
**Answer:** 
1. Rewrite using $2\cos^2\frac{\theta}{2} = 1 + \cos\theta$: $\frac{c}{2}(1 + \cos A) + \frac{a}{2}(1 + \cos C) = \frac{3b}{2}$.
2. Multiply by $2$: $a + c + (c\cos A + a\cos C) = 3b$.
3. By the Projection Formula, $c\cos A + a\cos C = b$, giving $a + c + b = 3b \implies a + c = 2b$, so $a, b, c$ are in **Arithmetic Progression (A.P.)**.

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, area, herons-formula]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What is **Heron's Formula** for the area $\Delta$ of $\triangle ABC$ in terms of its semi-perimeter $s$ and side lengths $a, b, c$?

**Hint:**
Relate the sine-area formula $\Delta = \frac{1}{2}bc\sin A$ to the half-angle sine and cosine expressions.

**Solution:**
**Answer:** Heron's formula is $\Delta = \sqrt{s(s - a)(s - b)(s - c)}$. It allows direct calculation of a triangle's area using only the lengths of its three sides without needing any angle measurements.

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, area, proofs]
- **Source:** half-angle-formulae-and-area.md

**Front:**
Derive Heron's formula $\Delta = \sqrt{s(s - a)(s - b)(s - c)}$ starting from the trigonometric area formula $\Delta = \frac{1}{2}bc\sin A$.

**Hint:**
Write $\sin A = 2\sin\frac{A}{2}\cos\frac{A}{2}$ and substitute the half-angle formulae for sine and cosine.

**Solution:**
**Answer:** 
1. Start with $\Delta = \frac{1}{2}bc\sin A = \frac{1}{2}bc \left(2\sin\frac{A}{2}\cos\frac{A}{2}\right) = bc\sin\frac{A}{2}\cos\frac{A}{2}$.
2. Substitute $\sin\frac{A}{2} = \sqrt{\frac{(s-b)(s-c)}{bc}}$ and $\cos\frac{A}{2} = \sqrt{\frac{s(s-a)}{bc}}$.
3. Product of radicals: $bc \cdot \sqrt{\frac{s(s-a)(s-b)(s-c)}{b^2c^2}} = bc \cdot \frac{\sqrt{s(s-a)(s-b)(s-c)}}{bc} = \sqrt{s(s-a)(s-b)(s-c)}$.

## Card 13
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, area, altitudes]
- **Source:** half-angle-formulae-and-area.md
- **Asset:** assets/triangle-three-altitudes.webp

**Front:**
How is the area $\Delta$ of $\triangle ABC$ related to the three altitudes $p_1, p_2, p_3$ dropped from vertices $A, B, C$ onto their respective opposite sides $a, b, c$?

**Hint:**
Think of standard base times height divided by two for each side of the triangle.

**Solution:**
**Answer:** The area can be expressed using any of the three altitudes: $\Delta = \frac{1}{2}ap_1 = \frac{1}{2}bp_2 = \frac{1}{2}cp_3$, which means $p_1 = \frac{2\Delta}{a}$, $p_2 = \frac{2\Delta}{b}$, and $p_3 = \frac{2\Delta}{c}$.

## Card 14
- **Type:** application
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, area, problem-solving]
- **Source:** half-angle-formulae-and-area.md

**Front:**
Find the area $\Delta$ and the altitude $p_2$ corresponding to side $b = 14$ for a triangle with side lengths $a = 13$, $b = 14$, and $c = 15$.

**Hint:**
Compute $s = 21$, then find $s-a, s-b, s-c$, apply Heron's formula, and use $p_2 = \frac{2\Delta}{b}$.

**Solution:**
**Answer:** 
1. Semi-perimeter $s = \frac{13 + 14 + 15}{2} = 21$. Side differences: $s-a = 8, s-b = 7, s-c = 6$.
2. Area $\Delta = \sqrt{21 \times 8 \times 7 \times 6} = \sqrt{7056} = 84$.
3. Altitude $p_2 = \frac{2\Delta}{b} = \frac{2 \times 84}{14} = 12$.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, angle-bisectors, formula]
- **Source:** half-angle-formulae-and-area.md
- **Asset:** assets/angle-bisector-ad.webp

**Front:**
What is the formula for the length of the internal angle bisector $CD$ of angle $C$ in terms of the adjacent sides $a, b$ and half-angle $\cos\frac{C}{2}$?

**Hint:**
Equate the area of the whole triangle $\triangle ABC$ to the sum of the areas of the two sub-triangles formed by the angle bisector $CD$.

**Solution:**
**Answer:** The length of the internal angle bisector $CD$ is given by $CD = \frac{2ab\cos\frac{C}{2}}{a + b}$. This formula is derived by splitting $\Delta ABC$ into $\Delta CAD + \Delta CDB$ and applying the area sine formula.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, angle-bisectors, problem-solving]
- **Source:** half-angle-formulae-and-area.md

**Front:**
In $\triangle ABC$, the internal angle bisector $CD$ divides $\angle C$. If $a = 4$, $b = 12$, and $C = 120^\circ$, what is the exact length of $CD$?

**Hint:**
Use the angle bisector formula $CD = \frac{2ab\cos(C/2)}{a + b}$ with $\frac{C}{2} = 60^\circ$.

**Solution:**
**Answer:** 
1. Substitute $a = 4, b = 12, C = 120^\circ$ into $CD = \frac{2ab\cos(C/2)}{a + b}$.
2. $\cos\frac{120^\circ}{2} = \cos 60^\circ = \frac{1}{2}$.
3. $CD = \frac{2 \times 4 \times 12 \times \frac{1}{2}}{4 + 12} = \frac{48}{16} = 3$.

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, half-angle-tangents, product-identity]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What is the product identity for $\tan\frac{A}{2}\tan\frac{B}{2}$ in any $\triangle ABC$, and how does it relate to the semi-perimeter $s$ and opposite side $c$?

**Hint:**
Write $\tan\frac{A}{2}$ and $\tan\frac{B}{2}$ using their area forms $\frac{\Delta}{s(s-a)}$ and $\frac{\Delta}{s(s-b)}$, then substitute $\Delta^2 = s(s-a)(s-b)(s-c)$.

**Solution:**
**Answer:** The product identity is $\tan\frac{A}{2}\tan\frac{B}{2} = \frac{s - c}{s}$. This is proven by expressing the tangents as $\frac{\Delta}{s(s-a)} \cdot \frac{\Delta}{s(s-b)}$ and noting that $\frac{\Delta^2}{s^2(s-a)(s-b)}$ simplifies to $\frac{s(s-a)(s-b)(s-c)}{s^2(s-a)(s-b)} = \frac{s-c}{s}$.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, half-angle-tangents, jee-problem]
- **Source:** half-angle-formulae-and-area.md

**Front:**
In $\triangle ABC$, if $\tan\frac{A}{2} = \frac{1}{2}$ and $\tan\frac{B}{2} = \frac{1}{3}$, what is the value of the ratio $\frac{a + b}{c}$?

**Hint:**
Use the product identity $\tan\frac{A}{2}\tan\frac{B}{2} = \frac{s - c}{s}$, find $\frac{c}{s}$, and substitute $s = \frac{a + b + c}{2}$.

**Solution:**
**Answer:** 
1. $\tan\frac{A}{2}\tan\frac{B}{2} = \frac{1}{2} \cdot \frac{1}{3} = \frac{1}{6} = \frac{s - c}{s} = 1 - \frac{c}{s} \implies \frac{c}{s} = \frac{5}{6}$.
2. Substitute $s = \frac{a + b + c}{2}$: $\frac{2c}{a + b + c} = \frac{5}{6} \implies 12c = 5a + 5b + 5c$.
3. Rearrange: $7c = 5(a + b) \implies \frac{a + b}{c} = \frac{7}{5}$.

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, inequalities, optimization]
- **Source:** half-angle-formulae-and-area.md

**Front:**
What is the maximum possible area $\Delta$ of a triangle with a fixed perimeter $2s$, and under what geometric condition does this maximum occur?

**Hint:**
Apply the $\text{AM} \ge \text{GM}$ inequality to the three positive quantities $(s-a), (s-b), (s-c)$.

**Solution:**
**Answer:** The maximum area is $\Delta_{\max} = \frac{s^2}{3\sqrt{3}}$. This maximum occurs if and only if $s - a = s - b = s - c$, which implies $a = b = c$ (i.e., the triangle is **equilateral**). A common trap is assuming maximum area occurs for a right-angled triangle.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, jee-quiz, practice]
- **Source:** half-angle-formulae-and-area.md

**Front:**
If $\Delta$ is the area of a triangle with semi-perimeter $s = 6\sqrt{3}$, what is the maximum possible value of $\Delta$, and which inequality proves it?

**Hint:**
Use the isoperimetric area bound $\Delta \le \frac{s^2}{3\sqrt{3}}$ derived from $\text{AM} \ge \text{GM}$ on side deviations.

**Solution:**
**Answer:** 
1. Using the bound $\Delta \le \frac{s^2}{3\sqrt{3}}$ derived via $\text{AM} \ge \text{GM}$ on $(s-a),(s-b),(s-c)$.
2. Substitute $s = 6\sqrt{3}$: $\Delta_{\max} = \frac{(6\sqrt{3})^2}{3\sqrt{3}} = \frac{108}{3\sqrt{3}} = \frac{36}{\sqrt{3}} = 12\sqrt{3}$.
3. The maximum area is $12\sqrt{3}$.
