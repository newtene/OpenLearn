---
deckId: "jee-mathematics-trigonometric-equations-change-of-variable-and-boundedness-techniques-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-change-of-variable-and-boundedness-techniques"
title: "Change of Variable and Boundedness Techniques - Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Master change of variable substitutions for symmetric sine/cosine expressions and fundamental boundedness principles for trigonometric equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [change-of-variable, symmetry, substitution]
- **Source:** lesson notes introduction and Type 5 theory

**Front:** What is the primary motivation for introducing a change of variable when solving trigonometric equations containing both $\sin x \pm \cos x$ and $\sin x \cos x$?

**Hint:** Think about what happens when you try to expand or polynomialize mixed trigonometric sums and products directly.

**Solution:**
**Answer:** It converts mixed trigonometric equations into simple algebraic polynomials (typically quadratics) in terms of a single variable $t$, avoiding high-degree polynomial expansions.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [boundedness, sine, cosine, range]
- **Source:** lesson notes Boundedness of Trigonometric Functions section

**Front:** What are the fundamental upper and lower bounds for the standard trigonometric functions $\sin\theta$ and $\cos\theta$ for any real angle $\theta$?

**Hint:** Consider the radius and coordinates of the unit circle.

**Solution:**
**Answer:** Both $\sin\theta$ and $\cos\theta$ are strictly bounded between $-1$ and $1$, i.e., $-1 \le \sin\theta \le 1$ and $-1 \le \cos\theta \le 1$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [auxiliary-argument, boundedness, linear-combination]
- **Source:** lesson notes auxiliary argument bound section

**Front:** According to the auxiliary argument principle, what is the exact range of values for the linear combination $a\sin\theta + b\cos\theta$?

**Hint:** Recall the amplitude factor formed by the coefficients $a$ and $b$.

**Solution:**
**Answer:** The expression is bounded by $\sqrt{a^2 + b^2}$, such that $-\sqrt{a^2 + b^2} \le a\sin\theta + b\cos\theta \le \sqrt{a^2 + b^2}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, product-formula, sine-cosine]
- **Source:** lesson notes Type 5 theory

**Front:** If you substitute $t = \sin x + \cos x$, what algebraic identity expresses the product $\sin x \cos x$ in terms of $t$?

**Hint:** Square both sides of $t = \sin x + \cos x$ and use $\sin^2 x + \cos^2 x = 1$.

**Solution:**
**Answer:** $\sin x \cos x = \dfrac{t^2 - 1}{2}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, product-formula, difference]
- **Source:** lesson notes Type 5 theory

**Front:** If you substitute $t = \sin x - \cos x$, what algebraic identity expresses the product $\sin x \cos x$ in terms of $t$?

**Hint:** Square both sides of $t = \sin x - \cos x$ and use $\sin^2 x + \cos^2 x = 1$.

**Solution:**
**Answer:** $\sin x \cos x = \dfrac{1 - t^2}{2}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [domain, substitution, auxiliary-argument]
- **Source:** lesson notes crucial domain check on $t$

**Front:** When solving an equation via the substitution $t = \sin x + \cos x$, what is the strict domain restriction on $t$ that must be checked for every root?

**Hint:** Apply the auxiliary argument bound with $a = 1, b = 1$.

**Solution:**
**Answer:** $|t| \le \sqrt{2}$, which means $t$ must lie within the closed interval $[-\sqrt{2}, \sqrt{2}]$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [even-powers, boundedness, non-negative]
- **Source:** lesson notes extreme values of sine and cosine

**Front:** For any real angle $\theta$ and positive integer $k$, what are the lower and upper bounds for the even-powered term $\sin^{2k}\theta$?

**Hint:** Even powers of any real number are non-negative and bounded by the maximum of the base.

**Solution:**
**Answer:** $0 \le \sin^{2k}\theta \le 1$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [extreme-values, general-solution, sine]
- **Source:** lesson notes extreme value solutions list

**Front:** What is the general solution for $x$ when $\sin x = 1$?

**Hint:** Think of the angles on the unit circle where the $y$-coordinate reaches its maximum.

**Solution:**
**Answer:** $x = 2n\pi + \dfrac{\pi}{2} = (4n + 1)\dfrac{\pi}{2}$, where $n \in I$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [substitution, derivation, sum-product]
- **Source:** lesson notes Type 5 theory derivation

**Front:** Outline the step-by-step algebraic derivation connecting $t = \sin x + \cos x$ to the quadratic product substitution formula.

**Hint:** Start by squaring $t$ and expand using $\sin^2 x + \cos^2 x = 1$.

**Solution:**
**Answer:** 
1. Write $t = \sin x + \cos x$.
2. Square both sides: $t^2 = (\sin x + \cos x)^2 = \sin^2 x + \cos^2 x + 2\sin x \cos x$.
3. Substitute $\sin^2 x + \cos^2 x = 1$ to get $t^2 = 1 + 2\sin x \cos x$.
4. Rearrange for product: $\sin x \cos x = \frac{t^2 - 1}{2}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, boundedness, auxiliary-argument]
- **Source:** lesson notes auxiliary argument proof

**Front:** Prove why $|a\sin\theta + b\cos\theta| \le \sqrt{a^2 + b^2}$ by factoring out the amplitude.

**Hint:** Multiply and divide the expression by $\sqrt{a^2 + b^2}$ and express the result using sine or cosine addition formulas.

**Solution:**
**Answer:**
1. Write $a\sin\theta + b\cos\theta = \sqrt{a^2 + b^2} \left(\frac{a}{\sqrt{a^2 + b^2}}\sin\theta + \frac{b}{\sqrt{a^2 + b^2}}\cos\theta\right)$.
2. Let $\cos\phi = \frac{a}{\sqrt{a^2 + b^2}}$ and $\sin\phi = \frac{b}{\sqrt{a^2 + b^2}}$.
3. The expression becomes $\sqrt{a^2 + b^2}\sin(\theta + \phi)$.
4. Since $|\sin(\theta + \phi)| \le 1$, the absolute value is at most $\sqrt{a^2 + b^2}$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [substitution, quadratic, example]
- **Source:** lesson notes Example 1 step 2

**Front:** In solving $\sin x + \cos x = 1 + \sin x \cos x$, substituting $t = \sin x + \cos x$ leads to which quadratic equation in $t$?

**Hint:** Substitute $t$ for sum and $\dfrac{t^2 - 1}{2}$ for product, then clear the denominator.

**Solution:**
**Answer:** $t^2 - 2t + 1 = 0$, which simplifies to $(t - 1)^2 = 0$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [extraneous-roots, domain-check, substitution]
- **Source:** lesson notes Example 2 step 2

**Front:** When solving $5(\sin x + \cos x) = 5 + 2\sin x \cos x$, the quadratic in $t$ yields $t = 1$ and $t = 4$. Why is $t = 4$ rejected?

**Hint:** Check the maximum possible value of $\sin x + \cos x$.

**Solution:**
**Answer:** The value $t = 4$ exceeds $\sqrt{2} \approx 1.414$, violating the boundedness domain $|t| \le \sqrt{2}$, so $t = 4$ is an extraneous root.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [two-variable, upper-bound, simultaneous]
- **Source:** lesson notes Example 3 step 1 and 2

**Front:** If $\sin x + \sin y = 2$, how do you determine the values of $x$ and $y$?

**Hint:** Use the fact that each sine term can reach at most $1$.

**Solution:**
**Answer:** Since each sine term has a maximum value of $1$, their sum can equal $2$ only if both terms simultaneously equal $1$, giving $\sin x = 1$ and $\sin y = 1$.

---

## Card 14
- **Type:** application
- **Difficulty:** easy
- **Tags:** [boundedness, opposite-sides, comparison]
- **Source:** lesson notes Example 4 step 1 and 2

**Front:** Explain how comparing LHS $\le 1$ and RHS $\ge 1$ helps solve $\cos^5 x = 1 + \sin^4 x$.

**Hint:** Find where the upper bound of the left side meets the lower bound of the right side.

**Solution:**
**Answer:** Since $\cos^5 x \le 1$ and $1 + \sin^4 x \ge 1$, the equation can only hold if both sides equal their common boundary value of $1$, implying $\cos^5 x = 1$ and $\sin^4 x = 0$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [substitution-comparison, sign-difference]
- **Source:** lesson notes Type 5 substitution formulas summary

**Front:** Compare the algebraic substitutions $t = \sin x + \cos x$ and $t = \sin x - \cos x$ regarding how they yield $\sin x \cos x$.

**Hint:** Consider the expansion of $(a+b)^2$ versus $(a-b)^2$.

**Solution:**
**Answer:** 
- For $t = \sin x + \cos x$, squaring gives $t^2 = 1 + 2\sin x \cos x$, so $\sin x \cos x = \dfrac{t^2 - 1}{2}$.
- For $t = \sin x - \cos x$, squaring gives $t^2 = 1 - 2\sin x \cos x$, so $\sin x \cos x = \dfrac{1 - t^2}{2}$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inequality, boundedness, range]
- **Source:** lesson notes boundedness of trigonometric functions comparison

**Front:** What is the fundamental difference between the boundedness of $\sin^2 x$ and $\cos x$ when analyzing maximum/minimum values in trigonometric equations?

**Hint:** Check whether the function can take negative values.

**Solution:**
**Answer:** $\sin^2 x$ is an even power restricted to the non-negative range $[0, 1]$, whereas $\cos x$ ranges over $[-1, 1]$ and can take negative values.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistake, domain-trap, extraneous]
- **Source:** lesson notes common mistakes section 1

**Front:** **JEE Trap:** A student solves a trigonometric equation and obtains $t = \sqrt{3}$ from a substitution $t = \sin x + \cos x$. They proceed to solve $\sin x + \cos x = \sqrt{3}$. What is the error?

**Hint:** Compare $\sqrt{3} \approx 1.732$ with $\sqrt{2} \approx 1.414$.

**Solution:**
**Answer:** The student failed to check the domain restriction $|t| \le \sqrt{2}$. Since $\sqrt{3} > \sqrt{2}$, no real angle $x$ can satisfy $\sin x + \cos x = \sqrt{3}$, so the root must be rejected immediately.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [even-power, trap, sign-error]
- **Source:** lesson notes common mistakes section 4

**Front:** **JEE Trap:** When solving $\cos^{50} x = 1$, a student writes only $x = 2n\pi$. What is missing?

**Hint:** Remember that raising a negative number to an even power yields a positive number.

**Solution:**
**Answer:** Since $50$ is an even power, $\cos^{50} x = 1 \implies \cos x = \pm 1$. The student missed $\cos x = -1$, which gives $x = (2n + 1)\pi$. Combining both gives $x = n\pi$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, visual, coordinates]
- **Source:** lesson notes Figure unit circle
- **Asset:** assets/unit-circle-angles.webp

**Front:** Referring to the unit circle diagram, how do the geometric coordinates $(x, y)$ of a point on the circle explain why both $\sin\theta$ and $\cos\theta$ are bounded between $-1$ and $1$?

**Hint:** Look at the radius of the unit circle.

**Solution:**
**Answer:** On a unit circle of radius $1$, the $x$-coordinate ($\cos\theta$) and $y$-coordinate ($\sin\theta$) represent legs of a right triangle inside a circle of radius $1$, meaning neither coordinate can exceed $1$ in absolute value.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, substitution, boundedness]
- **Source:** lesson notes Quick Check 1 and quiz sub-3

**Front:** **Quick Quiz:** If $t = \sin x + \cos x$ is used to solve $5(\sin x + \cos x) = 5 + 2\sin x \cos x$, which values of $t$ are obtained and which is valid?

**Hint:** Form the quadratic in $t$ and apply $|t| \le \sqrt{2}$.

**Solution:**
**Answer:** The quadratic is $t^2 - 5t + 4 = 0$, giving $t = 1$ and $t = 4$. Since $|t| \le \sqrt{2} \approx 1.414$, $t = 4$ is rejected, leaving $t = 1$ as the only valid solution.
