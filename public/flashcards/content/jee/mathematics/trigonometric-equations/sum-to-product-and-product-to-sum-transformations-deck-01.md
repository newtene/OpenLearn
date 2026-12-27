---
deckId: "jee-mathematics-trigonometric-equations-sum-to-product-and-product-to-sum-transformations-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-sum-to-product-and-product-to-sum-transformations"
title: "Sum to Product and Product to Sum Transformations Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Core definitions, sine/cosine sum-to-product identities, derivations, and foundational applications for JEE trigonometric equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, sum-to-product, definitions]
- **Source:** lesson-intro

**Front:**
What is the primary algebraic purpose of applying sum-to-product transformations in trigonometric equations?

**Hint:**
Think about how polynomial equations like $x^2 - 5x + 6 = 0$ are solved before setting factors to zero.

**Solution:**
**Answer:** Sum-to-product transformations convert sums or differences of sines and cosines into products, enabling the application of the zero-product property ($A \cdot B = 0 \implies A = 0 \text{ or } B = 0$) to factor the equation.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, product-to-sum, definitions]
- **Source:** lesson-intro

**Front:**
When and why are product-to-sum transformations used instead of sum-to-product transformations?

**Hint:**
Consider equations where terms are initially multiplied rather than added or subtracted.

**Solution:**
**Answer:** Product-to-sum transformations are used when an equation contains products of sines and cosines (such as $\sin 5x \cos 3x$), allowing identical terms on opposite sides to cancel or revealing hidden common factors.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, pairing-rule, concepts]
- **Source:** lesson-intro

**Front:**
What is the standard 'Key Pairing Rule' when deciding which terms to group together in a multi-term trigonometric equation?

**Hint:**
Look at how the average or half-difference of two angles relates to the remaining angles in the equation.

**Solution:**
**Answer:** Pair two terms whose angle sum or difference produces an average $\frac{C + D}{2}$ or half-difference $\frac{C - D}{2}$ that matches the angle of a remaining term or generates a common trigonometric factor.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, formulas, sine-sum]
- **Source:** sum-to-product-section

**Front:**
State the sum-to-product identity for $\sin C + \sin D$.

**Hint:**
It involves a product of a sine term with angle sum/2 and a cosine term with angle difference/2.

**Solution:**
**Answer:** $\sin C + \sin D = 2\sin\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, formulas, sine-difference]
- **Source:** sum-to-product-section

**Front:**
State the sum-to-product identity for $\sin C - \sin D$.

**Hint:**
Notice which trigonometric function takes the angle sum/2 and which takes the angle difference/2 compared to $\sin C + \sin D$.

**Solution:**
**Answer:** $\sin C - \sin D = 2\cos\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, formulas, cosine-sum]
- **Source:** sum-to-product-section

**Front:**
State the sum-to-product identity for $\cos C + \cos D$.

**Hint:**
Both factors in this identity involve cosine functions.

**Solution:**
**Answer:** $\cos C + \cos D = 2\cos\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, formulas, cosine-difference]
- **Source:** sum-to-product-section

**Front:**
State the sum-to-product identity for $\cos C - \cos D$, being careful with signs.

**Hint:**
This identity involves a negative sign or can be expressed using $\sin\left(\frac{D - C}{2}\right)$.

**Solution:**
**Answer:** $\cos C - \cos D = -2\sin\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right) = 2\sin\left(\frac{C + D}{2}\right)\sin\left(\frac{D - C}{2}\right)$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, derivations, sum-to-product]
- **Source:** sum-to-product-section

**Front:**
Briefly outline the algebraic steps to derive $\sin C + \sin D = 2\sin\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)$ from angle-addition formulas.

**Hint:**
Start with $\sin(A+B)$ and $\sin(A-B)$, add them, and substitute $A = \frac{C+D}{2}$, $B = \frac{C-D}{2}$.

**Solution:**
**Answer:** 
1. Write $\sin(A+B) + \sin(A-B) = 2\sin A \cos B$.
2. Let $C = A + B$ and $D = A - B$, so $A = \frac{C+D}{2}$ and $B = \frac{C-D}{2}$.
3. Substitute $C$ and $D$ to obtain the resulting sum-to-product formula.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, derivations, sine-difference]
- **Source:** sum-to-product-section

**Front:**
How is the identity $\sin C - \sin D = 2\cos\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)$ derived from angle expansion?

**Hint:**
Subtract $\sin(A-B)$ from $\sin(A+B)$ instead of adding them.

**Solution:**
**Answer:**
1. Start with the difference of expansion formulas: $\sin(A+B) - \sin(A-B) = 2\cos A \sin B$.
2. Substitute $A = \frac{C+D}{2}$ and $B = \frac{C-D}{2}$ where $C = A+B, D = A-B$.
3. This yields $2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, applications, factoring]
- **Source:** Example 1

**Front:**
Find the general solution of $\cos 3x + \sin 2x - \sin 4x = 0$.

**Hint:**
Apply $\sin C - \sin D$ to $\sin 2x - \sin 4x$ to extract a common $\cos 3x$ factor.

**Solution:**
**Answer:**
1. $\sin 2x - \sin 4x = -2\sin x \cos 3x$.
2. Equation becomes $\cos 3x (1 - 2\sin x) = 0$.
3. $\cos 3x = 0 \implies x = \frac{2n\pi}{3} \pm \frac{\pi}{6}$ and $\sin x = \frac{1}{2} \implies x = m\pi + (-1)^m \frac{\pi}{6}$, where $n, m \in I$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, applications, balancing]
- **Source:** Example 2

**Front:**
Find the general solution of $\sin x + \sin 5x = \sin 2x + \sin 4x$.

**Hint:**
Apply $\sin C + \sin D$ to both sides separately to generate $\sin 3x$ on both sides.

**Solution:**
**Answer:**
1. Left side: $2\sin 3x \cos 2x$; Right side: $2\sin 3x \cos x$.
2. Factor: $2\sin 3x (\cos 2x - \cos x) = 0$.
3. Solving $\sin 3x = 0$ and $\cos 2x = \cos x$ yields $x = \frac{n\pi}{3}$, $n \in I$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, applications, symmetry]
- **Source:** Example 3

**Front:**
Solve $\cos\theta + \cos 3\theta + \cos 5\theta + \cos 7\theta = 0$.

**Hint:**
Group outer pairs ($\theta$ and $7\theta$, $3\theta$ and $5\theta$) to create a common $\cos 4\theta$ factor.

**Solution:**
**Answer:**
1. Group as $(\cos\theta + \cos 7\theta) + (\cos 3\theta + \cos 5\theta) = 2\cos 4\theta \cos 3\theta + 2\cos 4\theta \cos\theta = 0$.
2. Factor: $4\cos\theta \cos 2\theta \cos 4\theta = 0$.
3. Solutions: $\theta = (2n_1+1)\frac{\pi}{2}$, $(2n_2+1)\frac{\pi}{4}$, or $(2n_3+1)\frac{\pi}{8}$, $n_i \in I$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, comparisons, identities]
- **Source:** sum-to-product-section

**Front:**
Compare the argument structure inside the trigonometric functions for $\sin C + \sin D$ versus $\cos C + \cos D$.

**Hint:**
Look at whether sine or cosine functions appear in the factors of the resulting product.

**Solution:**
**Answer:**
- $\sin C + \sin D$ yields a mixed product: one $\sin\left(\frac{C+D}{2}\right)$ and one $\cos\left(\frac{C-D}{2}\right)$.
- $\cos C + \cos D$ yields a pure cosine product: both factors are cosine functions: $\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, comparisons, sine-differences]
- **Source:** sum-to-product-section

**Front:**
How do the signs and function types differ between $\sin C - \sin D$ and $\cos C - \cos D$?

**Hint:**
Check the leading coefficient / sign and whether sines or cosines are multiplied.

**Solution:**
**Answer:**
- $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ (positive coefficient, cosine first then sine).
- $\cos C - \cos D = -2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ (negative coefficient, both factors are sine).

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, common-mistakes, traps]
- **Source:** Common Mistakes & JEE Traps

**Front:**
Why is dividing both sides of an equation by a trigonometric factor like $\sin 3\theta$ considered a critical mistake in JEE problems?

**Hint:**
Think about what happens to roots where $\sin 3\theta = 0$.

**Solution:**
**Answer:** Cancelling a variable expression discards all solutions where that expression equals zero ($\sin 3\theta = 0$), leading to lost roots. Always bring terms to one side and factor.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, common-mistakes, traps]
- **Source:** Common Mistakes & JEE Traps

**Front:**
What is the most frequent sign error made when applying the cosine difference identity $\cos C - \cos D$?

**Hint:**
Check whether the formula starts with $+2$ or $-2$, and the order of the half-difference angle.

**Solution:**
**Answer:** Forgetting the negative sign (writing $+2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$ instead of $-2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$, or writing $\sin\frac{C-D}{2}$ instead of $\sin\frac{D-C}{2}$).

---

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, diagrams, periodicity]
- **Source:** lesson-intro

**Front:**
What fundamental property of sine and cosine functions is visually illustrated by the graph over $[0, 2\pi]$ in the lesson introduction?

**Hint:**
How often do sine and cosine repeat their wave pattern?

**Solution:**
**Answer:** Periodicity ($2\pi$ period), which underpins why general solutions of trigonometric equations repeat infinitely with integer multiples of periods ($n \in I$).

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, diagrams, geometric-intuition]
- **Source:** Sum-to-Product Transformations (Type 3)

**Asset:** assets/sum-to-product-identities.webp

**Front:**
What do the geometric diagrams of sum-to-product identities visually represent regarding wave superposition?

**Hint:**
Think about combining two sine waves of different frequencies or phases.

**Solution:**
**Answer:** They illustrate how adding two sinusoidal waves of different frequencies creates a modulated wave product whose envelope and carrier frequencies correspond to $\frac{C+D}{2}$ and $\frac{C-D}{2}$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, quiz-practice, interval-counting]
- **Source:** Example 4

**Front:**
Find the number of values of $\theta$ in $[0, \pi]$ satisfying $\sin\theta + \sin 5\theta = \sin 3\theta$.

**Hint:**
Transform the left side to $2\sin 3\theta \cos 2\theta$, factor out $\sin 3\theta$, and check all roots in $[0, \pi]$.

**Solution:**
**Answer:**
1. Left side transforms to $2\sin 3\theta \cos 2\theta = \sin 3\theta \implies \sin 3\theta (2\cos 2\theta - 1) = 0$.
2. Roots: $\sin 3\theta = 0 \implies 0, \frac{\pi}{3}, \frac{2\pi}{3}, \pi$; $\cos 2\theta = \frac{1}{2} \implies \frac{\pi}{6}, \frac{5\pi}{6}$.
3. Total distinct solutions in $[0, \pi]$ is **6**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, quiz-practice, multi-term]
- **Source:** Example 5

**Front:**
Find the number of solutions of $\sin 7x + \sin 4x + \sin x = 0$ in the interval $\left[0, \frac{\pi}{2}\right]$.

**Hint:**
Group $\sin 7x + \sin x$, apply sum-to-product to get $2\sin 4x \cos 3x + \sin 4x = 0$, and factor out $\sin 4x$.

**Solution:**
**Answer:**
1. Factor equation: $\sin 4x (2\cos 3x + 1) = 0$.
2. $\sin 4x = 0 \implies x = 0, \frac{\pi}{4}, \frac{\pi}{2}$ in $\left[0, \frac{\pi}{2}\right]$.
3. $\cos 3x = -\frac{1}{2} \implies x = \frac{2\pi}{9}, \frac{4\pi}{9}$ in $\left[0, \frac{\pi}{2}\right]$.
4. Total distinct solutions: **5**.
