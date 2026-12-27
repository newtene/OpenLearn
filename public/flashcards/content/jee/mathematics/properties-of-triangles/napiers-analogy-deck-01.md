---
deckId: "jee-mathematics-properties-of-triangles-napiers-analogy-deck-01"
lessonId: "jee-mathematics-properties-of-triangles-napiers-analogy"
title: "Napier's Analogy and Tangent Rule - Deck 1"
subject: "Mathematics"
chapter: "Properties of Triangles"
description: "Comprehensive flashcard deck covering Napier's Analogy (Tangent Rule), cyclic permutations, step-by-step proofs using Sine Formula, angle-sum identities, SAS evaluation, side ratio deductions, and common JEE traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, napiers-analogy, definition]
- **Source:** napiers-analogy.md

**Front:**
What is **Napier's Analogy** (also known as the Tangent Rule) in any triangle $ABC$?

**Hint:**
It relates the difference between two side lengths divided by their sum to the tangent of half the difference of their opposite angles.

**Solution:**
**Answer:** In any $\triangle ABC$, Napier's Analogy relates the difference and sum of two sides directly to the tangent of half the difference of the opposite angles and the cotangent of half the third angle:
$$\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c} \cot\left(\frac{A}{2}\right)$$

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, napiers-analogy, cyclic-forms]
- **Source:** napiers-analogy.md

**Front:**
State all three cyclic forms of Napier's Analogy for $\triangle ABC$.

**Hint:**
Rotate the side variables $(a, b, c)$ and angle variables $(A, B, C)$ cyclically.

**Solution:**
**Answer:** The three cyclic forms are:
1. $\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c} \cot\left(\frac{A}{2}\right)$
2. $\tan\left(\frac{C - A}{2}\right) = \frac{c - a}{c + a} \cot\left(\frac{B}{2}\right)$
3. $\tan\left(\frac{A - B}{2}\right) = \frac{a - b}{a + b} \cot\left(\frac{C}{2}\right)$

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, napiers-analogy, proof]
- **Source:** napiers-analogy.md

**Front:**
Starting with the Sine Formula $\frac{b}{\sin B} = \frac{c}{\sin C} = k$, how do you set up the ratio $\frac{b - c}{b + c}$ for Napier's Analogy?

**Hint:**
Express $b$ and $c$ in terms of $k$ and substitute into the fractional difference.

**Solution:**
**Answer:** 
1. Express sides as $b = k\sin B$ and $c = k\sin C$.
2. Form the ratio:
$$\frac{b - c}{b + c} = \frac{k\sin B - k\sin C}{k\sin B + k\sin C} = \frac{\sin B - \sin C}{\sin B + \sin C}$$

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, napiers-analogy, trigonometry]
- **Source:** napiers-analogy.md

**Front:**
How does the trigonometric sum-to-product identity simplify $\frac{\sin B - \sin C}{\sin B + \sin C}$ during the proof of Napier's Analogy?

**Hint:**
Apply formulas for $\sin X - \sin Y$ and $\sin X + \sin Y$.

**Solution:**
**Answer:**
1. Using sum-to-product identities:
$$\sin B - \sin C = 2\cos\left(\frac{B + C}{2}\right)\sin\left(\frac{B - C}{2}\right)$$
$$\sin B + \sin C = 2\sin\left(\frac{B + C}{2}\right)\cos\left(\frac{B - C}{2}\right)$$
2. Dividing them yields:
$$\frac{\sin B - \sin C}{\sin B + \sin C} = \cot\left(\frac{B + C}{2}\right)\tan\left(\frac{B - C}{2}\right)$$

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, napiers-analogy, angle-sum]
- **Source:** napiers-analogy.md

**Front:**
In the proof of Napier's Analogy, how is $\cot\left(\frac{B + C}{2}\right)$ transformed using the angle-sum property of a triangle?

**Hint:**
Use $A + B + C = \pi$ to express $\frac{B + C}{2}$ in terms of $\frac{A}{2}$.

**Solution:**
**Answer:**
1. Since $A + B + C = \pi$, we have $\frac{B + C}{2} = \frac{\pi}{2} - \frac{A}{2}$.
2. Taking cotangent on both sides:
$$\cot\left(\frac{B + C}{2}\right) = \cot\left(\frac{\pi}{2} - \frac{A}{2}\right) = \tan\left(\frac{A}{2}\right)$$

---

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, napiers-analogy, evaluation]
- **Source:** napiers-analogy.md

**Front:**
In $\triangle ABC$, if $b = 5$, $c = 3$, and $A = 90^\circ$, what is the value of $\tan\left(\frac{B - C}{2}\right)$?

**Hint:**
Substitute the given values directly into Napier's Analogy form (a) with $\frac{A}{2} = 45^\circ$.

**Solution:**
**Answer:** 
$$\tan\left(\frac{B - C}{2}\right) = \frac{5 - 3}{5 + 3}\cot(45^\circ) = \frac{2}{8} \times 1 = \frac{1}{4}$$

---

## Card 7
- **Type:** application
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, napiers-analogy, evaluation]
- **Source:** napiers-analogy.md (Quick Check 1)

**Front:**
In $\triangle ABC$, if $a = 7$, $b = 5$, and $C = 90^\circ$, find $\tan\left(\frac{A - B}{2}\right)$.

**Hint:**
Use Napier's Analogy form (c) with $a = 7$, $b = 5$, and $\frac{C}{2} = 45^\circ$.

**Solution:**
**Answer:** 
$$\tan\left(\frac{A - B}{2}\right) = \frac{7 - 5}{7 + 5}\cot(45^\circ) = \frac{2}{12} \times 1 = \frac{1}{6}$$

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, napiers-analogy, side-ratio]
- **Source:** napiers-analogy.md (Example 2)

**Front:**
In $\triangle ABC$, if $\tan\left(\frac{A - B}{2}\right) = \frac{1}{3}\tan\left(\frac{A + B}{2}\right)$, what is the ratio of sides $b : a$?

**Hint:**
Express $\tan\left(\frac{A + B}{2}\right)$ as $\cot\left(\frac{C}{2}\right)$ and equate with Napier's Analogy.

**Solution:**
**Answer:**
1. $\tan\left(\frac{A + B}{2}\right) = \cot\left(\frac{C}{2}\right)$.
2. By Napier's Analogy, $\frac{a - b}{a + b} = \frac{1}{3}$.
3. Solving gives $2a = 4b \implies \frac{a}{b} = 2 \implies b : a = 1 : 2$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, napiers-analogy, side-ratio]
- **Source:** napiers-analogy.md (Quick Check 2)

**Front:**
In $\triangle ABC$, if $\tan\left(\frac{B - C}{2}\right) = \frac{1}{2}\tan\left(\frac{B + C}{2}\right)$, find the ratio $b : c$.

**Hint:**
Substitute $\cot\left(\frac{A}{2}\right)$ for $\tan\left(\frac{B + C}{2}\right)$ and solve $\frac{b - c}{b + c} = \frac{1}{2}$.

**Solution:**
**Answer:**
1. $\frac{b - c}{b + c}\cot\left(\frac{A}{2}\right) = \frac{1}{2}\cot\left(\frac{A}{2}\right) \implies \frac{b - c}{b + c} = \frac{1}{2}$.
2. Cross-multiplying gives $2b - 2c = b + c \implies b = 3c$.
3. Thus, $b : c = 3 : 1$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, napiers-analogy, jee-level]
- **Source:** napiers-analogy.md (Example 3)

**Front:**
In $\triangle ABC$, if $b = \sqrt{3} + 1$, $c = \sqrt{3} - 1$, and $A = 60^\circ$, find angles $B$ and $C$.

**Hint:**
Compute $b - c = 2$, $b + c = 2\sqrt{3}$, find $\tan\left(\frac{B - C}{2}\right)$, and solve simultaneously with $B + C = 120^\circ$.

**Solution:**
**Answer:**
1. $\tan\left(\frac{B - C}{2}\right) = \frac{2}{2\sqrt{3}}\cot(30^\circ) = 1 \implies B - C = 90^\circ$.
2. With $B + C = 120^\circ$, solving simultaneously yields $B = 105^\circ$ and $C = 15^\circ$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, napiers-analogy, triangle-solving]
- **Source:** napiers-analogy.md (Quiz nap-4)

**Front:**
In $\triangle ABC$, if $a = 4$, $b = 2$, and $C = 60^\circ$, find angles $A$ and $B$.

**Hint:**
Use Napier's Analogy for $\frac{A - B}{2}$ and combine with $A + B = 120^\circ$.

**Solution:**
**Answer:**
1. $\tan\left(\frac{A - B}{2}\right) = \frac{4 - 2}{4 + 2}\cot(30^\circ) = \frac{2}{6}\sqrt{3} = \frac{1}{\sqrt{3}} \implies A - B = 60^\circ$.
2. Solving $A - B = 60^\circ$ and $A + B = 120^\circ$ gives $A = 90^\circ$ and $B = 30^\circ$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, napiers-analogy, right-angled]
- **Source:** napiers-analogy.md (Quiz nap-5)

**Front:**
In $\triangle ABC$, if $\frac{a - b}{a + b} = \frac{1}{5}$ and $C = 90^\circ$, what is the value of $\tan A$?

**Hint:**
Use $\tan\left(\frac{A - B}{2}\right) = \frac{1}{5}$ and substitute $B = 90^\circ - A$.

**Solution:**
**Answer:**
1. $\tan(A - 45^\circ) = \frac{1}{5} \implies \frac{\tan A - 1}{1 + \tan A} = \frac{1}{5}$.
2. Cross-multiplying gives $5\tan A - 5 = 1 + \tan A \implies 4\tan A = 6 \implies \tan A = \frac{3}{2}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [properties-of-triangles, napiers-analogy, area]
- **Source:** napiers-analogy.md (Quiz nap-6)

**Front:**
In $\triangle ABC$, if $\tan\left(\frac{A - B}{2}\right) = \frac{1}{3}\cot\left(\frac{C}{2}\right)$, $a + b = 12$, and $c = 8$, what is the area of $\triangle ABC$?

**Hint:**
Determine $a - b = 4$ from Napier's Analogy, solve for $a = 8$ and $b = 4$, and apply Heron's formula.

**Solution:**
**Answer:**
1. $\frac{a - b}{a + b} = \frac{1}{3} \implies a - b = 4$. With $a + b = 12$, $a = 8, b = 4$.
2. Semi-perimeter $s = 10$. Area $\Delta = \sqrt{10(10-8)(10-4)(10-8)} = \sqrt{240} = 4\sqrt{15}$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, sine-rule, napiers-analogy]
- **Source:** napiers-analogy.md

**Front:**
Why is Napier's Analogy often preferred over the Sine Formula and Cosine Formula combined when solving the SAS case of a triangle?

**Hint:**
Consider the steps required to find unknown angles when given two sides and the included angle.

**Solution:**
**Answer:** 
Using the Cosine Formula first requires finding the third side $a$ (often involving square roots), followed by the Sine Formula which can introduce ambiguous inverse sines. Napier's Analogy gives a direct relationship between side sums/differences and half-angle tangents in a single streamlined step.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, domain, trigonometric-functions]
- **Source:** napiers-analogy.md

**Front:**
Explain why $\cot\left(\frac{A}{2}\right)$ in Napier's Analogy is always positive and well-defined for any non-degenerate triangle.

**Hint:**
Consider the range of interior angles in a triangle and half-angle domains.

**Solution:**
**Answer:** 
In any non-degenerate triangle, interior angles satisfy $0 < A < \pi$, which implies $0 < \frac{A}{2} < \frac{\pi}{2}$. In the first quadrant, cotangent is strictly positive ($\cot\left(\frac{A}{2}\right) > 0$), ensuring no division by zero or negative denominators.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, common-mistakes, trig-signs]
- **Source:** napiers-analogy.md

**Front:**
What is the common mistake regarding $\cot$ vs $\tan$ on the right-hand side of Napier's Analogy?

**Hint:**
Check whether $\tan\left(\frac{A}{2}\right)$ or $\cot\left(\frac{A}{2}\right)$ appears alongside $\frac{b - c}{b + c}$.

**Solution:**
**Answer:**
**Wrong:** Writing $\tan\left(\frac{B - C}{2}\right) = \frac{b - c}{b + c}\tan\left(\frac{A}{2}\right)$.
**Right:** The correct factor is $\cot\left(\frac{A}{2}\right)$, which equals $\tan\left(\frac{B + C}{2}\right)$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, common-mistakes, order-of-subtraction]
- **Source:** napiers-analogy.md

**Front:**
Why must the side order in the numerator match the angle order in Napier's Analogy (e.g., $b - c$ with $B - C$)?

**Hint:**
Consider what happens to the signs of both sides if the subtraction order is mismatched.

**Solution:**
**Answer:**
**Wrong:** Mismatching as $\tan\left(\frac{B - C}{2}\right) = \frac{c - b}{b + c}\cot\left(\frac{A}{2}\right)$.
**Right:** If $b > c$, then $B > C$, making both sides positive. Mismatching signs would yield negative tangents for acute half-angle differences, violating consistency.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, geometry, asset-reference]
- **Source:** napiers-analogy.md
- **Asset:** assets/law-of-tangents.webp

**Front:**
What geometric relationship does the diagram `assets/law-of-tangents.webp` illustrate in relation to Napier's Analogy?

**Hint:**
It depicts triangle construction for side differences and half-angle tangent ratios.

**Solution:**
**Answer:** The diagram illustrates the geometric triangle construction associated with the Law of Tangents (Napier's Analogy), visually connecting the side differences $(b-c)$ and sums $(b+c)$ with the half-angle tangents of opposite angles.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [properties-of-triangles, napiers-analogy, practice]
- **Source:** napiers-analogy.quiz.json (adapted from nap-2)

**Front:**
Which expression is identically equal to $\frac{b - c}{b + c}\cot\left(\frac{A}{2}\right)$ in any $\triangle ABC$?

**Hint:**
Recall the definition of Napier's Analogy for sides $b$ and $c$.

**Solution:**
**Answer:** 
$$\tan\left(\frac{B - C}{2}\right)$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [properties-of-triangles, napiers-analogy, practice]
- **Source:** napiers-analogy.quiz.json (adapted from nap-3)

**Front:**
If $\tan\left(\frac{B - C}{2}\right) = \frac{1}{3}\cot\left(\frac{A}{2}\right)$ in $\triangle ABC$, what is the ratio of $b$ to $c$?

**Hint:**
Equate with Napier's Analogy to find $\frac{b - c}{b + c} = \frac{1}{3}$.

**Solution:**
**Answer:**
1. $\frac{b - c}{b + c} = \frac{1}{3} \implies 3b - 3c = b + c$.
2. $2b = 4c \implies b = 2c$, so the ratio $b : c = 2 : 1$.

---
