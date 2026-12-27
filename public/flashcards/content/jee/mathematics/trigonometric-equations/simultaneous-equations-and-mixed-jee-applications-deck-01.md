---
deckId: "jee-mathematics-trigonometric-equations-simultaneous-equations-and-mixed-jee-applications-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-simultaneous-equations-and-mixed-jee-applications"
title: "Simultaneous Equations and Mixed JEE Applications - Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Simultaneous trigonometric equations, intersection of solutions, domain restrictions, extraneous root elimination, exponential equations, range bounds, half-angle tangent substitution, homogeneous equations, and graphical root counting."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [simultaneous-equations, definition, periodicity]
- **Source:** lesson-introduction

**Front:** What is the fundamental principle behind finding the general solution of simultaneous trigonometric equations like $f(\theta) = a$ and $g(\theta) = b$?

**Hint:** Think about finding individual solutions in a fundamental cycle and then taking the intersection.

**Solution:**
**Answer:**
1. Solve each trigonometric equation independently in the fundamental interval $[0, 2\pi)$.
2. Identify the common angle(s) $\alpha \in [0, 2\pi)$ satisfying both conditions simultaneously.
3. Generalize the common angle using the $2\pi$ periodicity as $\theta = 2n\pi + \alpha, n \in I$.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [simultaneous-equations, tangent, cosine]
- **Source:** lesson-example-1

**Front:** What is the general solution of the simultaneous system $\tan\theta = -1$ and $\cos\theta = \frac{1}{\sqrt{2}}$?

**Hint:** Determine principal angles in $[0, 2\pi)$ for both equations and find their common value.

**Solution:**
**Answer:**
1. For $\tan\theta = -1$, $\theta \in \{\frac{3\pi}{4}, \frac{7\pi}{4}\}$ in $[0, 2\pi)$.
2. For $\cos\theta = \frac{1}{\sqrt{2}}$, $\theta \in \{\frac{\pi}{4}, \frac{7\pi}{4}\}$ in $[0, 2\pi)$.
3. The common angle in $[0, 2\pi)$ is $\frac{7\pi}{4}$, so the general solution is $\theta = 2n\pi + \frac{7\pi}{4}, n \in I$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [simultaneous-equations, cosecant, intersection]
- **Source:** lesson-example-2

**Front:** How do you find the general solution for the simultaneous equations $\tan\theta = \sqrt{3}$ and $\csc\theta = -\frac{2}{\sqrt{3}}$?

**Hint:** Convert cosecant to sine and check quadrant signs in $[0, 2\pi)$.

**Solution:**
**Answer:**
1. Solve $\tan\theta = \sqrt{3}$ to get $\theta \in \{\frac{\pi}{3}, \frac{4\pi}{3}\}$ in $[0, 2\pi)$.
2. Solve $\csc\theta = -\frac{2}{\sqrt{3}}$ ($\sin\theta = -\frac{\sqrt{3}}{2}$) to get $\theta \in \{\frac{4\pi}{3}, \frac{5\pi}{3}\}$ in $[0, 2\pi)$.
3. The common angle is $\frac{4\pi}{3}$, giving $\theta = 2n\pi + \frac{4\pi}{3}, n \in I$.

---

## Card 4
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [domain-restrictions, extraneous-roots, tangent-difference]
- **Source:** lesson-example-3

**Front:** Why does the equation $\frac{\tan 3x - \tan 2x}{1 + \tan 3x \tan 2x} = 1$ yield no solution ($\phi$) despite simplifying to $\tan x = 1$?

**Hint:** Check the domain of the individual terms $\tan 3x$ and $\tan 2x$ at candidate roots.

**Solution:**
**Answer:**
1. Simplifying gives $\tan(3x - 2x) = 1 \implies \tan x = 1 \implies x = n\pi + \frac{\pi}{4}$.
2. Substituting this candidate into $2x$ gives $2x = 2n\pi + \frac{\pi}{2}$, where $\tan 2x$ is undefined.
3. Since every candidate root violates the domain of $\tan 2x$, the solution set is $\phi$ (no solution).

---

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [rational-equation, cosine, denominator-exclusion]
- **Source:** lesson-example-4

**Front:** In solving $\frac{\cos 3\theta}{2\cos 2\theta - 1} = \frac{1}{2}$, why must the factor $4\cos^2\theta - 3 = 0$ be completely rejected?

**Hint:** Examine what happens to the denominator $2\cos 2\theta - 1$ when $4\cos^2\theta = 3$.

**Solution:**
**Answer:**
1. Cross-multiplying and substituting multiple-angle identities yields $(4\cos^2\theta - 3)(2\cos\theta - 1) = 0$.
2. Note that $2\cos 2\theta - 1 = 2(2\cos^2\theta - 1) - 1 = 4\cos^2\theta - 3$.
3. Therefore, $4\cos^2\theta - 3 = 0$ makes the denominator zero, so all roots from this factor are extraneous and rejected.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [squaring-both-sides, extraneous-roots, sign-check]
- **Source:** lesson-example-5

**Front:** When solving $\frac{\sqrt{3}}{2}\sin x - \cos x = \cos^2 x$ by squaring both sides, why are some solutions from $\cos x = \frac{1}{2}$ discarded?

**Hint:** Squaring introduces solutions to $A = -B$ where $A \ne B$. Test candidate angles in the unsquared equation.

**Solution:**
**Answer:**
1. Squaring leads to the factored equation $(1 + \cos x)(\cos x - \frac{1}{2})(4\cos^2 x + 6\cos x + 6) = 0$.
2. For $\cos x = \frac{1}{2}$, $x = 2n\pi \pm \frac{\pi}{3}$.
3. Testing $x = 2n\pi - \frac{\pi}{3}$ yields LHS $= -\frac{5}{4} \neq \frac{1}{4}$ (RHS), so negative sine branches are extraneous.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [exponential-equations, range-bounds, boundedness]
- **Source:** lesson-exponential-trigonometric

**Front:** What is the key boundedness constraint when solving exponential trigonometric equations involving $a^{\cos^2 x}$ for $a > 1$?

**Hint:** Recall the range of $\cos^2 x$ for any real angle $x$.

**Solution:**
**Answer:**
1. Since $0 \le \cos^2 x \le 1$ for all real $x$, the exponential term $a^{\cos^2 x}$ is strictly bounded between $1$ and $a$ ($1 \le a^{\cos^2 x} \le a$).
2. Any algebraic root of the substituted variable falling outside this range must be discarded.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [exponential-equations, double-angle, substitution]
- **Source:** lesson-example-6

**Front:** How do you solve $2^{\cos 2x} = 3 \cdot 2^{\cos^2 x} - 4$ using substitution?

**Hint:** Express $\cos 2x$ in terms of $\cos^2 x$ and let $t = 2^{\cos^2 x}$.

**Solution:**
**Answer:**
1. Rewrite $\cos 2x$ as $2\cos^2 x - 1$, so $2^{\cos 2x} = \frac{(2^{\cos^2 x})^2}{2}$.
2. Let $t = 2^{\cos^2 x}$ with range $1 \le t \le 2$.
3. Solve $t^2 - 6t + 8 = 0 \implies t = 2$ ($t = 4$ is rejected as $4 > 2$), giving $\cos^2 x = 1 \implies x = n\pi$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [exponential-sum, symmetric-equations, root-counting]
- **Source:** lesson-example-7

**Front:** How many solutions does the symmetric exponential equation $16^{\cos^2 x} + 16^{\sin^2 x} = 10$ have in the interval $[0, 3\pi]$?

**Hint:** Use $\sin^2 x = 1 - \cos^2 x$ to form a reciprocal quadratic in $y = 16^{\cos^2 x}$.

**Solution:**
**Answer:**
1. Substitute $y = 16^{\cos^2 x}$ to get $y + \frac{16}{y} = 10 \implies y^2 - 10y + 16 = 0 \implies y \in \{2, 8\}$.
2. This gives $\cos^2 x = \frac{1}{4}$ and $\cos^2 x = \frac{3}{4}$.
3. Counting solutions for each in $[0, 3\pi]$ gives $6 + 6 = 12$ total solutions.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [half-angle-substitution, tangent, identities]
- **Source:** lesson-half-angle-substitution

**Front:** What are the standard half-angle tangent substitution formulas for $\sin x$ and $\cos x$ in terms of $t = \tan\frac{x}{2}$?

**Hint:** Express right-triangle ratios using half-angles.

**Solution:**
**Answer:**
1. $\sin x = \frac{2t}{1 + t^2}$
2. $\cos x = \frac{1 - t^2}{1 + t^2}$, where $t = \tan\frac{x}{2}$.
3. Always check $x = (2n + 1)\pi$ separately since $\tan\frac{x}{2}$ is undefined there.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [half-angle-substitution, linear-combination, roots]
- **Source:** lesson-example-8

**Front:** When solving $\cos x + \sqrt{3}\sin x = \sqrt{3}$ using $t = \tan\frac{x}{2}$, what boundary value of $x$ must be tested first?

**Hint:** Think about where $\tan\frac{x}{2}$ goes to infinity.

**Solution:**
**Answer:**
1. Test $x = (2n + 1)\pi$ ($\cos x = -1, \sin x = 0$), which gives $-1 \ne \sqrt{3}$ (not a solution).
2. Substituting half-angle formulas gives $(\sqrt{3} + 1)t^2 - 2\sqrt{3}t + (\sqrt{3} - 1) = 0$.
3. Solving yields $t = 1$ and $t = \frac{\sqrt{3}-1}{\sqrt{3}+1}$, giving general solutions $x = 2n\pi + \frac{\pi}{2}$ and $x = 2n\pi + \frac{\pi}{6}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [cubic-equation, half-angle-substitution, cosecant]
- **Source:** lesson-example-9

**Front:** How do you solve $1 + 2\csc x = -\frac{1}{2}\sec^2\left(\frac{x}{2}\right)$ by multiplying by $2\sin\frac{x}{2}\cos\frac{x}{2}$?

**Hint:** Clear denominators to obtain a polynomial equation in $t = \tan\frac{x}{2}$.

**Solution:**
**Answer:**
1. Convert to $\sin x$ and $\cos^2(x/2)$, then multiply by $2\sin\frac{x}{2}\cos\frac{x}{2}$ to simplify to $\sin x + 2 = -\tan\frac{x}{2}$.
2. Substitute $t = \tan\frac{x}{2}$ to get the cubic $t^3 + 2t^2 + 3t + 2 = 0$.
3. Factor into $(t + 1)(t^2 + t + 2) = 0$, yielding the single real root $t = -1 \implies x = 2n\pi - \frac{\pi}{2}$.

---

## Asset: unit-circle-angles.webp
## Card 13
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, standard-angles, simultaneous-solutions]
- **Source:** lesson-introduction
- **Asset:** assets/unit-circle-angles.webp

**Front:** What geometric role do the coordinate points $(\cos\theta, \sin\theta)$ on the unit circle play when solving simultaneous trigonometric equations?

**Hint:** Think about matching $(x, y)$ coordinates to specified trigonometric ratios.

**Solution:**
**Answer:**
1. The unit circle maps every angle $\theta$ to coordinates $(\cos\theta, \sin\theta)$.
2. Simultaneous equations require finding terminal rays where both $\cos\theta$ and $\sin\theta$ (or related ratios) match the required values and signs in $[0, 2\pi)$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [homogeneous-equations, degree-two, division]
- **Source:** lesson-homogeneous-equations

**Front:** What is the proper two-step procedure for solving a homogeneous degree-2 equation like $a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0$?

**Hint:** Consider dividing by $\cos^2 x$ and the critical case where $\cos x = 0$.

**Solution:**
**Answer:**
1. **Case I ($\cos x \ne 0$):** Divide the entire equation by $\cos^2 x$ to form a quadratic in $\tan x$.
2. **Case II ($\cos x = 0$):** Test $\cos x = 0$ ($\sin x = \pm 1$) directly in the original equation before division to ensure no roots are lost.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [homogeneous-equations, verification, tangent]
- **Source:** lesson-example-10

**Front:** In solving $\sin^2 x - \cos 2x = 2 - \sin 2x$, why is $x = (2n + 1)\frac{\pi}{2}$ a valid solution family?

**Hint:** Test $\cos x = 0$ in the reduced homogeneous form $3\sin^2 x + 2\sin x \cos x = 3$.

**Solution:**
**Answer:**
1. Simplifying yields the homogeneous equation $3\sin^2 x + 2\sin x \cos x = 3$.
2. Testing $\cos x = 0$ ($\sin x = \pm 1$) gives $3(1) + 0 = 3$, which is identically true.
3. Thus $\cos x = 0$, giving $x = (2n + 1)\frac{\pi}{2}$, is a valid solution family alongside $\tan x = \frac{3}{2}$.

---

## Asset: sine-cosine-graph.png
## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graphs, periodic-functions, root-counting]
- **Source:** lesson-graphical-root-counting
- **Asset:** content/jee/mathematics/functions/assets/sine-cosine-graph.webp

**Front:** How do periodic sine and cosine graphs help determine the exact number of roots of an equation like $\cos x = k$ in an extended interval $[0, \frac{n\pi}{2}]$?

**Hint:** Think about horizontal line intersections with wave peaks and troughs.

**Solution:**
**Answer:**
1. Sketch $y = \cos x$ alongside the horizontal line $y = k$ (where $|k| < 1$).
2. Each positive and negative lobe of $\cos x$ contributes exactly two intersection points (roots), while boundary lobes may contribute one.
3. Counting these lobes across scaled intervals gives the exact root count.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [three-angle-tangent, identity, simplification]
- **Source:** lesson-example-11

**Front:** How does the three-angle tangent equation $\tan\theta + \tan 4\theta + \tan 7\theta = \tan\theta \tan 4\theta \tan 7\theta$ simplify?

**Hint:** Group two terms and use the tangent addition formula.

**Solution:**
**Answer:**
1. Rewrite as $\frac{\tan\theta + \tan 4\theta}{1 - \tan\theta \tan 4\theta} = -\tan 7\theta \implies \tan 5\theta = \tan(-7\theta)$.
2. Solve $5\theta = n\pi - 7\theta \implies 12\theta = n\pi \implies \theta = \frac{n\pi}{12}, n \in I$.
3. Exclude values where any individual tangent term is undefined.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [sum-to-product, cotangent, root-counting]
- **Source:** lesson-example-12

**Front:** How do you transform $\cot x - 2\sin 2x = 1$ into a product of sines and cosines?

**Hint:** Express $\cot x$ as $\frac{\cos x}{\sin x}$, clear denominators, and apply $2\sin A \sin B = \cos(A-B) - \cos(A+B)$.

**Solution:**
**Answer:**
1. Clear the denominator ($\sin x \ne 0$) to get $\cos x - \sin x = 2\sin 2x \sin x$.
2. Apply product-to-sum on the RHS to get $\cos x - \sin x = \cos x - \cos 3x \implies \cos 3x = \sin x$.
3. Convert $\sin x$ to $\cos(\frac{\pi}{2} - x)$ and apply cosine difference-to-product to solve for $x$.

---

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [graphical-root-counting, secant, intervals]
- **Source:** lesson-example-13

**Front:** For $2\tan^2 x - 5\sec x - 1 = 0$ having 7 roots in $[0, \frac{n\pi}{2}]$, why does the 8th root appear after $\frac{15\pi}{2}$?

**Hint:** Trace the number of roots of $\cos x = \frac{1}{3}$ across successive $\frac{\pi}{2}$ intervals.

**Solution:**
**Answer:**
1. Reducing gives $\sec x = 3 \implies \cos x = \frac{1}{3}$.
2. $\cos x = \frac{1}{3}$ yields $1$ root in $[0, \frac{\pi}{2}]$ and $2$ roots in each lobe spanning $[\frac{3\pi}{2}, \frac{5\pi}{2}]$, $[\frac{7\pi}{2}, \frac{9\pi}{2}]$, and $[\frac{11\pi}{2}, \frac{13\pi}{2}]$, totaling $7$ roots up to $\frac{15\pi}{2}$.
3. The 8th root occurs in the next quarter-cycle, so the maximum $n$ for exactly $7$ roots is $15$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, simultaneous-equations, domain-check]
- **Source:** lesson-quick-check

**Front:** What is the complete solution set of $\sin\theta = -\frac{1}{2}$ and $\tan\theta = \frac{1}{\sqrt{3}}$?

**Hint:** Find principal solutions in $[0, 2\pi)$ for both equations and identify the overlap.

**Solution:**
**Answer:**
1. For $\sin\theta = -\frac{1}{2}$ in $[0, 2\pi)$, $\theta \in \{\frac{7\pi}{6}, \frac{11\pi}{6}\}$.
2. For $\tan\theta = \frac{1}{\sqrt{3}}$ in $[0, 2\pi)$, $\theta \in \{\frac{\pi}{6}, \frac{7\pi}{6}\}$.
3. The common solution in $[0, 2\pi)$ is $\frac{7\pi}{6}$, leading to the general solution $\theta = 2n\pi + \frac{7\pi}{6}, n \in I$.
