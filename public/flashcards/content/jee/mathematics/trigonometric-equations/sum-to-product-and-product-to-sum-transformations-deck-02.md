---
deckId: "jee-mathematics-trigonometric-equations-sum-to-product-and-product-to-sum-transformations-deck-02"
lessonId: "jee-mathematics-trigonometric-equations-sum-to-product-and-product-to-sum-transformations"
title: "Sum to Product and Product to Sum Transformations Deck 2"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Product-to-sum identities, expansions, triple angle products, advanced JEE equation solving, and interval analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, product-to-sum, definitions]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
What is the primary role of product-to-sum formulas in solving advanced trigonometric equations?

**Hint:**
Consider how products of trigonometric terms can be expanded into linear combinations.

**Solution:**
**Answer:** They convert products of sines and cosines into sums or differences, allowing matching terms on opposite sides of an equation to cancel or enabling further algebraic factoring.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, product-to-sum, grouping]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
When given a triple product such as $\cos\theta \cos 2\theta \cos 3\theta$, how should you choose which two terms to pair first?

**Hint:**
Look for a pair whose angle difference matches the remaining angle factor in the product.

**Solution:**
**Answer:** Pair the terms whose angle difference (or sum) produces an intermediate angle that matches another factor in the product (e.g., pairing $\cos\theta$ and $\cos 3\theta$ has a difference of $2\theta$, matching $\cos 2\theta$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, multiple-angles, formulas]
- **Source:** Example 9

**Front:**
State the triple-angle expansion formula for $\sin 3\theta$ in terms of $\sin\theta$.

**Hint:**
It is a cubic polynomial in $\sin\theta$ derived using angle addition ($\sin(2\theta + \theta)$).

**Solution:**
**Answer:** $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, formulas, product-to-sum]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
State the product-to-sum identity for $2\sin A \cos B$.

**Hint:**
It is the sum of two sine functions involving $(A+B)$ and $(A-B)$.

**Solution:**
**Answer:** $2\sin A \cos B = \sin(A + B) + \sin(A - B)$

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, formulas, product-to-sum]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
State the product-to-sum identity for $2\cos A \sin B$.

**Hint:**
It is the difference of two sine functions: $\sin(A+B)$ minus $\sin(A-B)$.

**Solution:**
**Answer:** $2\cos A \sin B = \sin(A + B) - \sin(A - B)$

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, formulas, product-to-sum]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
State the product-to-sum identity for $2\cos A \cos B$.

**Hint:**
It is the sum of two cosine functions involving $(A+B)$ and $(A-B)$.

**Solution:**
**Answer:** $2\cos A \cos B = \cos(A + B) + \cos(A - B)$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, formulas, product-to-sum]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
State the product-to-sum identity for $2\sin A \sin B$, paying close attention to the order of angle subtraction.

**Hint:**
The first term inside involves the difference angle $(A-B)$, not $(A+B)$.

**Solution:**
**Answer:** $2\sin A \sin B = \cos(A - B) - \cos(A + B)$

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, derivations, product-to-sum]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
How is the identity $2\sin A \cos B = \sin(A+B) + \sin(A-B)$ derived from angle expansion?

**Hint:**
Write out the expansions for $\sin(A+B)$ and $\sin(A-B)$ and add them together.

**Solution:**
**Answer:**
1. $\sin(A+B) = \sin A \cos B + \cos A \sin B$.
2. $\sin(A-B) = \sin A \cos B - \cos A \sin B$.
3. Adding the two equations cancels the $\cos A \sin B$ terms, leaving $2\sin A \cos B$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, derivations, product-to-sum]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
Outline how $2\sin A \sin B = \cos(A-B) - \cos(A+B)$ is verified using cosine expansions.

**Hint:**
Use $\cos(A-B)$ and $\cos(A+B)$ expansion formulas and subtract them.

**Solution:**
**Answer:**
1. $\cos(A-B) = \cos A \cos B + \sin A \sin B$.
2. $\cos(A+B) = \cos A \cos B - \sin A \sin B$.
3. Subtracting $\cos(A+B)$ from $\cos(A-B)$ eliminates $\cos A \cos B$ and yields $2\sin A \sin B$.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, applications, product-cancellation]
- **Source:** Example 6

**Front:**
Find the general solution of $\sin 5x \cos 3x = \sin 6x \cos 2x$.

**Hint:**
Multiply by 2 and apply $2\sin A \cos B = \sin(A+B) + \sin(A-B)$ to eliminate the common $\sin 8x$ term.

**Solution:**
**Answer:**
1. $2\sin 5x \cos 3x = 2\sin 6x \cos 2x \implies \sin 8x + \sin 2x = \sin 8x + \sin 4x$.
2. Cancel $\sin 8x \implies \sin 4x - \sin 2x = 0 \implies \sin 2x(2\cos 2x - 1) = 0$.
3. Solutions: $x = \frac{n\pi}{2}$ or $x = m\pi \pm \frac{\pi}{6}$, $n, m \in I$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, applications, cosine-products]
- **Source:** Example 7

**Front:**
Determine the condition under which $\cos 4x \cos 8x - \cos 5x \cos 9x = 0$.

**Hint:**
Multiply by 2, convert products using $2\cos A \cos B = \cos(A+B) + \cos(A-B)$, and simplify.

**Solution:**
**Answer:**
1. $2\cos 4x \cos 8x = 2\cos 5x \cos 9x \implies \cos 12x + \cos 4x = \cos 14x + \cos 4x$.
2. $\cos 14x = \cos 12x \implies 14x = 2n\pi \pm 12x$.
3. Results in $x = n\pi$ ($\sin x = 0$) or $x = \frac{n\pi}{13}$ ($\sin 13x = 0$).

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, applications, triple-cosine]
- **Source:** Example 8

**Front:**
Solve $\cos\theta \cos 2\theta \cos 3\theta = \frac{1}{4}$ for $0 \le \theta \le \pi$.

**Hint:**
Group $2\cos\theta \cos 3\theta = \cos 4\theta + \cos 2\theta$, multiply through, and use $2\cos^2 2\theta = 1 + \cos 4\theta$.

**Solution:**
**Answer:**
1. $(\cos 4\theta + \cos 2\theta)\cos 2\theta = \frac{1}{2} \implies \cos 4\theta (1 + 2\cos 2\theta) = 0$.
2. $\cos 4\theta = 0 \implies \theta = \frac{\pi}{8}, \frac{3\pi}{8}, \frac{5\pi}{8}, \frac{7\pi}{8}$.
3. $\cos 2\theta = -\frac{1}{2} \implies \theta = \frac{\pi}{3}, \frac{2\pi}{3}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, comparisons, transformations]
- **Source:** lesson-intro

**Front:**
Compare and contrast the directional flow of Sum-to-Product versus Product-to-Sum transformations.

**Hint:**
Look at whether the input expression is a sum/difference or a product, and what the output becomes.

**Solution:**
**Answer:**
- **Sum-to-Product:** Takes sums/differences of sines/cosines and outputs a product of trigonometric terms (used for factoring and zero-product solving).
- **Product-to-Sum:** Takes products of sines/cosines and outputs sums/differences (used for cancellation and combining terms).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, comparisons, product-identities]
- **Source:** Product-to-Sum Transformations (Type 4)

**Front:**
How does the expansion of $2\sin A \cos B$ differ from $2\cos A \sin B$ in product-to-sum formulas?

**Hint:**
Check the order of addition versus subtraction of the angle terms $(A+B)$ and $(A-B)$.

**Solution:**
**Answer:**
- $2\sin A \cos B = \sin(A+B) + \sin(A-B)$ (sum of sines).
- $2\cos A \sin B = \sin(A+B) - \sin(A-B)$ (difference of sines, where the second term subtracts the difference angle).

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, common-mistakes, traps]
- **Source:** Common Mistakes & JEE Traps

**Front:**
What sign trap frequently occurs when applying the product-to-sum formula for $2\sin A \sin B$?

**Hint:**
Look at whether $\cos(A+B)$ is added or subtracted.

**Solution:**
**Answer:** Writing $\cos(A+B) - \cos(A-B)$ instead of the correct $\cos(A-B) - \cos(A+B)$, which reverses the sign of the entire expression.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, common-mistakes, traps]
- **Source:** Quick Check / Example Solutions

**Front:**
When solving equations like $\cos 14x = \cos 12x$, why must both branches ($+12x$ and $-12x$) be checked when applying general solutions?

**Hint:**
Remember that $\cos\theta = \cos\alpha$ has two distinct solution families: $\theta = 2n\pi \pm \alpha$.

**Solution:**
**Answer:** Omitting the minus branch ($14x = 2n\pi - 12x$) misses half of the valid solution roots (such as $x = n\pi$), leading to an incomplete solution set.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, flowcharts, logic]
- **Source:** lesson-intro

**Asset:** content/jee/mathematics/functions/assets/sine-cosine-period.webp

**Front:**
According to the workflow diagram for trigonometric equation selection, what step immediately follows when an expression is recognized as a sum or difference of $\sin$ or $\cos$?

**Hint:**
Check the decision path in the flowchart for sum/difference expressions.

**Solution:**
**Answer:** Pair terms with equal sum or difference of angles, apply Sum-to-Product (Type 3), and then factor the common trigonometric term to set each factor to zero.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, flowcharts, product-methods]
- **Source:** lesson-intro

**Front:**
According to the equation selection flowchart, what is the strategy when an equation is initially given as a product of trigonometric terms?

**Hint:**
Look at grouping terms whose angle sums or differences match other terms.

**Solution:**
**Answer:** Group 2 terms whose angle sum or difference matches another term, apply Product-to-Sum (Type 4) to cancel matching terms or simplify, and then factor.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, quiz-practice, triple-product]
- **Source:** Example 9

**Front:**
Find the number of real solutions of $\sin 3\theta = 4\sin\theta \sin 2\theta \sin 4\theta$ in $0 \le \theta \le \pi$.

**Hint:**
Expand $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ and use product-to-sum on the right side.

**Solution:**
**Answer:**
1. Rewrite as $\sin\theta(3 - 4\sin^2\theta) = 2\sin\theta(\cos 2\theta - \cos 6\theta)$.
2. Case $\sin\theta = 0 \implies \theta = 0, \pi$ (2 roots).
3. Case $\cos 6\theta = -\frac{1}{2} \implies \theta = \frac{n\pi}{3} \pm \frac{\pi}{9}$ (6 roots in $[0, \pi]$).
4. Total solutions: **8**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, quiz-practice, sum-to-product]
- **Source:** Quiz Question 1

**Front:**
What is the general solution of $\sin x + \sin 5x = \sin 2x + \sin 4x$?

**Hint:**
Apply sum-to-product on both sides to get $2\sin 3x \cos 2x = 2\sin 3x \cos x$, then factor out $2\sin 3x$.

**Solution:**
**Answer:**
1. Factor: $2\sin 3x (\cos 2x - \cos x) = 0$.
2. $\sin 3x = 0 \implies x = \frac{n\pi}{3}$, $n \in I$.
3. $\cos 2x = \cos x \implies x = 2n\pi$ or $\frac{2n\pi}{3}$.
4. Merging all branches yields $x = \frac{n\pi}{3}$, $n \in I$.
