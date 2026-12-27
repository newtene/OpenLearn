---
deckId: "jee-mathematics-trigonometric-equations-definition-solution-types-and-standard-general-solutions-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-definition-solution-types-and-standard-general-solutions"
title: "Definition, Solution Types, and Standard General Solutions - Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Covers trigonometric equation definitions, principal solutions, particular solutions, and zero-value general solutions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, definition, basics]
- **Source:** lesson-intro

**Front:**
What distinguishes a trigonometric equation from a trigonometric identity?

**Hint:**
Consider the set of angles for which the relation holds true (all angles vs. specific values).

**Solution:**
**Answer:**
1. A trigonometric identity holds true for *every* permissible value of the unknown angle (e.g., $\sin^2 x + \cos^2 x = 1$).
2. A trigonometric equation holds true only for *specific* discrete values of the unknown angle (e.g., $\sin x = \frac{1}{2}$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, periodicity, solutions]
- **Source:** lesson-intro

**Front:**
Why do trigonometric equations generally possess an infinite number of solutions?

**Hint:**
Think about the repeating graphical and rotational nature of trigonometric functions.

**Solution:**
**Answer:**
1. Trigonometric functions are periodic (e.g., sine and cosine repeat every $2\pi$ radians, tangent repeats every $\pi$).
2. Once a base solution is found in one fundamental interval, adding integer multiples of the function's period yields infinitely many more valid solutions.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [principal-solutions, interval, definition]
- **Source:** solution-types

**Front:**
What is a **principal solution** of a trigonometric equation, and what interval defines it?

**Hint:**
It is the fundamental range of angles where trigonometric ratios complete their non-repeating positive/negative sign combinations.

**Solution:**
**Answer:**
1. A principal solution is any solution $\theta$ that lies strictly within the fundamental interval $0 \le \theta < 2\pi$.
2. The upper limit $2\pi$ is excluded to avoid counting the angle $0$ twice, as $0$ and $2\pi$ represent the same position on the unit circle.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [principal-solutions, sine, quadrants]
- **Source:** solution-types

**Front:**
For $\sin x = \frac{1}{2}$, what are the principal solutions in $[0, 2\pi)$?

**Hint:**
Sine is positive in Quadrants I and II. Find the acute reference angle.

**Solution:**
**Answer:**
1. The acute reference angle is $\alpha = \frac{\pi}{6}$ where $\sin\left(\frac{\pi}{6}\right) = \frac{1}{2}$.
2. In Quadrant II, the corresponding angle is $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$.
3. Thus, the principal solutions are $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [particular-solutions, interval-filtering, trigonometry]
- **Source:** solution-types

**Front:**
How do you find particular solutions of a trigonometric equation restricted to a given interval like $[0, \pi]$?

**Hint:**
First find the general solution or all roots, then test integer parameters or filter values falling outside $[0, \pi]$.

**Solution:**
**Answer:**
1. Solve the equation completely to find the general solution expression in terms of integer parameter $n \in I$.
2. Substitute consecutive integer values for $n$ (such as $0, \pm 1, \pm 2$) into the general formula.
3. Keep only those specific numerical values that fall within the specified closed interval $[0, \pi]$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadratic-reduction, cosine, roots]
- **Source:** lesson-intro

**Front:**
When solving $6 - 10\cos x = 3\sin^2 x$, why is the root $\cos x = 3$ rejected?

**Hint:**
Recall the fundamental boundedness property of the cosine function for real angles $x$.

**Solution:**
**Answer:**
1. The cosine function for real angles is bounded between $-1$ and $1$ ($ -1 \le \cos x \le 1 $).
2. The value $3$ lies outside this valid range.
3. Hence, $\cos x = 3$ yields no real solutions and must be rejected.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [solution-types, principal, general, comparison]
- **Source:** solution-types

**Front:**
Compare **Principal Solutions** and **General Solutions** in terms of domain and cardinality (number of solutions).

**Hint:**
Think about finite fundamental intervals versus infinite parameter sets ($n \in I$).

**Solution:**
**Answer:**
1. **Principal Solutions:** Restricted to the finite domain $[0, 2\pi)$ and finite in number (typically $1$ or $2$).
2. **General Solutions:** Span all real numbers ($\infty$), expressed as a compact formula parameterized by integer $n \in I$ to capture every possible root.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, domain, exclusion]
- **Source:** solution-types

**Front:**
What is a common beginner trap when dividing both sides of a trigonometric equation by a common term like $\sin \theta$?

**Hint:**
Think about what happens if that term equals zero.

**Solution:**
**Answer:**
1. Dividing by $\sin \theta$ implicitly assumes $\sin \theta \neq 0$.
2. If $\sin \theta = 0$, dividing by it loses all valid root solutions where $\theta = n\pi$.
3. Always factor terms to the left side (e.g., $\sin\theta(2\cos\theta - 1) = 0$) rather than dividing them out.

---

## Card 9
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [general-solutions, sine-zero, formula]
- **Source:** standard-general-solutions

**Front:**
What is the general solution of the trigonometric equation $\sin \theta = 0$?

**Hint:**
Where on the unit circle is the $y$-coordinate equal to zero?

**Solution:**
**Answer:**
1. On the unit circle, $\sin \theta$ represents the $y$-coordinate.
2. The $y$-coordinate is zero along the entire horizontal axis ($0, \pm\pi, \pm 2\pi, \dots$).
3. Therefore, the general solution is $\theta = n\pi$, where $n \in I$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [general-solutions, cosine-zero, formula]
- **Source:** standard-general-solutions

**Front:**
What is the general solution of the trigonometric equation $\cos \theta = 0$?

**Hint:**
Where on the unit circle is the $x$-coordinate equal to zero?

**Solution:**
**Answer:**
1. On the unit circle, $\cos \theta$ represents the $x$-coordinate.
2. The $x$-coordinate is zero along the vertical axis ($\pm\frac{\pi}{2}, \pm\frac{3\pi}{2}, \dots$).
3. Therefore, the general solution is $\theta = (2n + 1)\frac{\pi}{2}$, where $n \in I$.

---

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [general-solutions, tangent-zero, formula]
- **Source:** standard-general-solutions

**Front:**
What is the general solution of the trigonometric equation $\tan \theta = 0$?

**Hint:**
Express $\tan \theta$ as $\frac{\sin \theta}{\cos \theta}$ and check numerator conditions.

**Solution:**
**Answer:**
1. $\tan \theta = \frac{\sin \theta}{\cos \theta} = 0$ requires $\sin \theta = 0$ while $\cos \theta \neq 0$.
2. $\sin \theta = 0$ occurs at $\theta = n\pi$, where $\cos(n\pi) = \pm 1 \neq 0$.
3. Therefore, the general solution is $\theta = n\pi$, where $n \in I$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [general-solutions, sine-equality, derivation]
- **Source:** standard-general-solutions

**Front:**
State the general solution for $\sin \theta = \sin \alpha$ and outline its derivation using sum-to-product formulas.

**Hint:**
Rewrite as $\sin \theta - \sin \alpha = 0$ and factor using $\sin A - \sin B$.

**Solution:**
**Answer:**
1. Equation: $\sin \theta = \sin \alpha \implies 2\cos\left(\frac{\theta+\alpha}{2}\right)\sin\left(\frac{\theta-\alpha}{2}\right) = 0$.
2. Setting $\sin\left(\frac{\theta-\alpha}{2}\right) = 0$ gives $\theta = 2k\pi + \alpha$. Setting $\cos\left(\frac{\theta+\alpha}{2}\right) = 0$ gives $\theta = (2k+1)\pi - \alpha$.
3. Combining into a single parameter $n \in I$ yields the general solution $\theta = n\pi + (-1)^n \alpha$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [secant, conversion, general-solution]
- **Source:** standard-general-solutions

**Front:**
Find the general solution of $\sec 2\theta = -\frac{2}{\sqrt{3}}$.

**Hint:**
Convert secant to cosine, find the reference angle in standard radians, and apply the cosine general solution formula.

**Solution:**
**Answer:**
1. $\sec 2\theta = -\frac{2}{\sqrt{3}} \implies \cos 2\theta = -\frac{\sqrt{3}}{2} = \cos\left(\pi - \frac{\pi}{6}\right) = \cos\left(\frac{5\pi}{6}\right)$.
2. Using $\cos A = \cos \alpha \implies A = 2n\pi \pm \alpha$, we get $2\theta = 2n\pi \pm \frac{5\pi}{6}$.
3. Dividing by $2$ gives $\theta = n\pi \pm \frac{5\pi}{12}$, where $n \in I$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, visualization, ASTC]
- **Source:** solution-types

**Asset:** assets/unit-circle-angles.webp

**Front:**
Referring to the unit-circle diagram, why do two different angles in $[0, 2\pi)$ share the exact same sine value (e.g., $\frac{1}{2}$)?

**Hint:**
Look at horizontal symmetry across the $y$-axis on the unit circle.

**Solution:**
**Answer:**
1. The sine of an angle corresponds to the $y$-coordinate on the unit circle.
2. A horizontal line at $y = \frac{1}{2}$ intersects the unit circle at two symmetric points: one in Quadrant I ($\theta$) and one in Quadrant II ($\pi - \theta$).
3. Both points have the exact same vertical height ($y$-coordinate), producing identical sine values.

---

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, practice, general-solutions]
- **Source:** standard-general-solutions

**Front:**
If $\cos \theta = \cos \alpha$, which of the following represents its complete general solution for $n \in I$?
A) $\theta = n\pi \pm \alpha$
B) $\theta = 2n\pi \pm \alpha$
C) $\theta = n\pi + (-1)^n \alpha$
D) $\theta = 2n\pi + \alpha$

**Hint:**
Cosine has period $2\pi$ and is symmetric about both positive and negative directions.

**Solution:**
**Answer:**
1. The correct option is **B**.
2. $\cos \theta = \cos \alpha$ implies $\theta = 2n\pi \pm \alpha$ for $n \in I$, reflecting periodicity $2\pi$ and even-function symmetry ($\cos(-\alpha) = \cos\alpha$).

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [general-solutions, tangent-equality, formula]
- **Source:** standard-general-solutions

**Front:**
What is the general solution for the trigonometric equality $\tan \theta = \tan \alpha$?

**Hint:**
Write $\tan \theta = \tan \alpha$ as $\frac{\sin\theta}{\cos\theta} = \frac{\sin\alpha}{\cos\alpha}$ and cross-multiply.

**Solution:**
**Answer:**
1. $\frac{\sin\theta}{\cos\theta} = \frac{\sin\alpha}{\cos\alpha} \implies \sin\theta\cos\alpha - \cos\theta\sin\alpha = 0$.
2. This simplifies to $\sin(\theta - \alpha) = 0$.
3. Using the zero-sine rule, $\theta - \alpha = n\pi$, giving the general solution $\theta = n\pi + \alpha$, where $n \in I$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [particular-solutions, sum-to-product, counting]
- **Source:** solution-types

**Front:**
How many particular solutions does $\sin \theta + \sin 5\theta = \sin 3\theta$ have in the interval $[0, \pi]$?

**Hint:**
Factor $\sin 5\theta + \sin \theta$ into $2\sin 3\theta \cos 2\theta$ and factor out $\sin 3\theta$.

**Solution:**
**Answer:**
1. Factoring gives $\sin 3\theta(2\cos 2\theta - 1) = 0$.
2. From $\sin 3\theta = 0$, roots in $[0, \pi]$ are $\theta \in \{0, \frac{\pi}{3}, \frac{2\pi}{3}, \pi\}$.
3. From $\cos 2\theta = \frac{1}{2}$, roots in $[0, \pi]$ are $\theta \in \{\frac{\pi}{6}, \frac{5\pi}{6}\}$.
4. Combining all distinct values yields exactly **$6$** solutions.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain, extraneous-roots, square-root]
- **Source:** solution-types

**Front:**
Why can squaring both sides of a trigonometric equation introduce extraneous roots?

**Hint:**
Squaring loses sign distinction (e.g., $(-A)^2 = A^2$).

**Solution:**
**Answer:**
1. Squaring transforms $A = B$ into $A^2 = B^2$, which is satisfied when $A = -B$ as well as $A = B$.
2. Negative values that originally made terms invalid or unsatisfied become positive and satisfy the squared equation.
3. Therefore, all candidate roots obtained after squaring must be explicitly substituted back into the original unsquared equation to verify validity.

---

## Card 19
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [trigonometric-ratios, periodicity, comparison]
- **Source:** standard-general-solutions

**Front:**
Compare the fundamental periods of $\sin \theta$, $\cos \theta$, and $\tan \theta$.

**Hint:**
How far along the number line before each function repeats its complete cycle?

**Solution:**
**Answer:**
1. Both $\sin \theta$ and $\cos \theta$ complete one full wave cycle every $2\pi$ radians ($T = 2\pi$).
2. $\tan \theta$ completes its cycle and repeats its values every $\pi$ radians ($T = \pi$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [mcq, practice, principal-solutions]
- **Source:** solution-types

**Front:**
What are the principal solutions of $\sin x = \frac{1}{\sqrt{2}}$ in the interval $[0, 2\pi)$?
A) $\frac{\pi}{4}, \frac{3\pi}{4}$
B) $\frac{\pi}{4}, \frac{5\pi}{4}$
C) $\frac{\pi}{4}, \frac{7\pi}{4}$
D) $\frac{\pi}{6}, \frac{5\pi}{6}$

**Hint:**
Check which quadrants have positive sine values corresponding to $\sin^{-1}\left(\frac{1}{\sqrt{2}}\right) = \frac{\pi}{4}$.

**Solution:**
**Answer:**
1. The correct option is **A**.
2. $\sin x = \frac{1}{\sqrt{2}} > 0$ occurs in Quadrant I ($x = \frac{\pi}{4}$) and Quadrant II ($x = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$).
