---
deckId: "jee-mathematics-trigonometric-equations-trigonometric-inequalities-and-graphical-solution-sets-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-trigonometric-inequalities-and-graphical-solution-sets"
title: "Trigonometric Inequalities and Graphical Solution Sets"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Master trigonometric inequalities, graphical solution sets, domain-range bounds, factored product inequalities, and transformation techniques for JEE."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** trigonometric-inequalities, fundamentals, periodicity
- **Source:** lesson-intro

**Front:**
What is the fundamental difference between solving a trigonometric equation and solving a trigonometric inequality?

**Hint:**
Think about isolated points versus continuous intervals on a number line or coordinate plane.

**Solution:**
**Answer:**
1. A trigonometric equation asks for isolated values or discrete points where two expressions are equal (e.g., $x = \frac{\pi}{6}, \frac{5\pi}{6}$).
2. A trigonometric inequality asks for entire continuous intervals of angles where one expression remains strictly greater than or less than another (e.g., $\frac{\pi}{6} < x < \frac{5\pi}{6}$).
3. Due to trigonometric periodicity, inequality solutions consist of infinite unions of intervals rather than discrete points.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** domain-range, bounds, sine-cosine
- **Source:** lesson-domain-range

**Front:**
Why are the inherent range bounds $-1 \le \sin x \le 1$ and $-1 \le \cos x \le 1$ critical when simplifying trigonometric inequalities?

**Hint:**
Consider how algebraic factors outside the $[-1, 1]$ range affect division and sign analysis.

**Solution:**
**Answer:**
1. Sine and cosine are permanently bounded between $-1$ and $+1$ for all real $x$.
2. Algebraic expressions like $\sin x - 3$ are strictly negative ($\le -2$) for all real $x$, allowing them to be safely divided out across inequalities with a sign reversal.
3. Ignoring these bounds can lead to impossible domain assumptions or extraneous solutions.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** factored-inequalities, sign-chart, product-rule
- **Source:** lesson-factored-products

**Front:**
How do you solve a product inequality of the form $A(x) \cdot B(x) \le 0$ involving trigonometric expressions?

**Hint:**
Think about splitting the product into two mutually exclusive systems of inequalities based on sign charts.

**Solution:**
**Answer:**
1. Split the inequality into two disjoint cases: (Case I) $A(x) \le 0$ and $B(x) \ge 0$, and (Case II) $A(x) \ge 0$ and $B(x) \le 0$.
2. Solve each individual inequality within a case and take their intersection ($\cap$).
3. Take the union ($\cup$) of the solution sets from Case I and Case II to obtain the final solution.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** sine-inequalities, intervals, principal-values
- **Source:** Example 1

**Front:**
What is the general solution set for the inequality $\sin x > \frac{1}{2}$?

**Hint:**
Find the boundary angles in $[0, 2\pi)$ where $\sin x = \frac{1}{2}$ and add $2n\pi$.

**Solution:**
**Answer:**
1. In $[0, 2\pi)$, $\sin x = \frac{1}{2}$ at $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$.
2. The curve $y = \sin x$ lies strictly above $y = \frac{1}{2}$ between these two points: $\frac{\pi}{6} < x < \frac{5\pi}{6}$.
3. Generalizing with $2\pi$ periodicity gives $x \in \bigcup_{n \in \mathbb{Z}} \left(2n\pi + \frac{\pi}{6}, 2n\pi + \frac{5\pi}{6}\right)$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** sine-inequalities, closed-interval, general-solution
- **Source:** Example 2

**Front:**
What is the general solution set of the inequality $2\sin x - \sqrt{3} \ge 0$?

**Hint:**
Isolate $\sin x$ first and identify the closed interval in $[0, 2\pi)$.

**Solution:**
**Answer:**
1. Rearrange to $\sin x \ge \frac{\sqrt{3}}{2}$.
2. In the fundamental period $[0, 2\pi)$, $\sin x \ge \frac{\sqrt{3}}{2}$ on $\left[\frac{\pi}{3}, \frac{2\pi}{3}\right]$.
3. Adding $2n\pi$ for $n \in \mathbb{Z}$ gives $x \in \bigcup_{n \in \mathbb{Z}} \left[2n\pi + \frac{\pi}{3}, 2n\pi + \frac{2\pi}{3}\right]$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** double-angle, identities, reduction
- **Source:** Example 3

**Front:**
How do you reduce the inequality $\sin x \cos^3 x > \cos x \sin^3 x$ to a single trigonometric function?

**Hint:**
Factor out $\sin x \cos x$ and apply $\sin 2x$ and $\cos 2x$ identities.

**Solution:**
**Answer:**
1. Factor out $\sin x \cos x$ to get $\sin x \cos x (\cos^2 x - \sin^2 x) > 0$.
2. Use $\sin x \cos x = \frac{1}{2}\sin 2x$ and $\cos^2 x - \sin^2 x = \cos 2x$ to obtain $\frac{1}{2}\sin 2x \cos 2x > 0$.
3. Apply $\sin 2\theta \cos 2\theta = \frac{1}{2}\sin 4\theta$ to arrive at $\sin 4x > 0$.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** sum-to-product, factorization, multiple-angles
- **Source:** Example 6 / Quiz 6

**Front:**
What substitution or grouping simplifies the trigonometric inequality $\cos x + \cos 2x + \cos 3x > 0$?

**Hint:**
Pair $\cos 3x + \cos x$ using sum-to-product formulas.

**Solution:**
**Answer:**
1. Combine $\cos 3x + \cos x = 2\cos 2x \cos x$ using the sum-to-product formula.
2. Factor the expression as $\cos 2x(1 + 2\cos x) > 0$.
3. Express $\cos 2x$ in terms of $\cos x$ to get $4\left(\cos x - \frac{1}{\sqrt{2}}\right)\left(\cos x + \frac{1}{\sqrt{2}}\right)\left(\cos x + \frac{1}{2}\right) > 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** scaling-domain, substitution, period-shrinking
- **Source:** Example 3

**Front:**
When solving $\sin 4x > 0$ for $x \in [0, 2\pi]$, what is the step-by-step domain scaling process for the inner angle $4x$?

**Hint:**
Multiply the domain bounds of $x$ by $4$ before finding the intervals for $4x$.

**Solution:**
**Answer:**
1. Given $0 \le x \le 2\pi$, multiplying by $4$ gives the domain for $4x$: $0 \le 4x \le 8\pi$.
2. On $[0, 8\pi]$, $\sin(4x) > 0$ in the first two quadrants of each $2\pi$ cycle: $4x \in (0, \pi) \cup (2\pi, 3\pi) \cup (4\pi, 5\pi) \cup (6\pi, 7\pi)$.
3. Dividing all interval endpoints by $4$ yields the solution set for $x$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** grouping, factorization, quadratic-reduction
- **Source:** Example 4

**Front:**
Derive the factored form of the inequality $\sqrt{2}\sin 2x + 1 \le 2\sin x + \sqrt{2}\cos x$.

**Hint:**
Expand $\sin 2x = 2\sin x \cos x$ and group terms by $\sqrt{2}$.

**Solution:**
**Answer:**
1. Expand $\sin 2x$ to get $2\sqrt{2}\sin x \cos x - 2\sin x - \sqrt{2}\cos x + 1 \le 0$.
2. Group terms: $2\sin x(\sqrt{2}\cos x - 1) - 1(\sqrt{2}\cos x - 1) \le 0$.
3. Factor out $(\sqrt{2}\cos x - 1)$ to obtain $(2\sin x - 1)(\sqrt{2}\cos x - 1) \le 0$, or equivalently $\left(\sin x - \frac{1}{2}\right)\left(\cos x - \frac{1}{\sqrt{2}}\right) \le 0$.

---

## Card 10
- **Type:** application
- **Difficulty:** easy
- **Tags:** graphical-method, intersection, sine-wave
- **Source:** basic-graphs

**Front:**
What are the four systematic steps to solve $\sin x \ge k$ (where $-1 \le k \le 1$) using graphical inspection on $[0, 2\pi)$?

**Hint:**
Think about drawing the sine wave, adding the horizontal line $y = k$, finding intersection points, and reading the region above the line.

**Solution:**
**Answer:**
1. Sketch one full period of $y = \sin x$ on $[0, 2\pi)$ alongside the horizontal line $y = k$.
2. Solve $\sin x = k$ in $[0, 2\pi)$ to find the exact intersection boundary points.
3. Identify the $x$-intervals where the sine curve lies on or above $y = k$ (using square brackets for $\ge$).
4. Shift the resulting interval by $2n\pi$ ($n \in \mathbb{Z}$) to write the general solution.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** quadratic-inequality, substitution, sine-bounds
- **Source:** Example 4 / Quiz 4

**Front:**
How do you solve the quadratic trigonometric inequality $2\sin^2 x - 7\sin x + 3 > 0$?

**Hint:**
Factor the quadratic expression in terms of $\sin x$ and analyze the sign of each factor.

**Solution:**
**Answer:**
1. Factor the quadratic: $(2\sin x - 1)(\sin x - 3) > 0$.
2. Since $\sin x \le 1$ for all real $x$, the factor $(\sin x - 3)$ is always negative ($\le -2$).
3. Dividing by $(\sin x - 3)$ reverses the inequality sign to $2\sin x - 1 < 0 \implies \sin x < \frac{1}{2}$, which is then solved on $[0, 2\pi)$ and generalized.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** system-of-inequalities, intersection, union
- **Source:** Example 4

**Front:**
When solving the product inequality $\left(\sin x - \frac{1}{2}\right)\left(\cos x - \frac{1}{\sqrt{2}}\right) \le 0$ on $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$, what are the two cases to evaluate?

**Hint:**
Set up Case I ($\le 0$ and $\ge 0$) and Case II ($\ge 0$ and $\le 0$).

**Solution:**
**Answer:**
1. **Case I:** $\sin x \le \frac{1}{2}$ and $\cos x \ge \frac{1}{\sqrt{2}}$. Intersecting these conditions on $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$ gives $\left[-\frac{\pi}{4}, \frac{\pi}{6}\right]$.
2. **Case II:** $\sin x \ge \frac{1}{2}$ and $\cos x \le \frac{1}{\sqrt{2}}$. Intersecting these conditions gives $\left[\frac{\pi}{4}, \frac{5\pi}{6}\right]$.
3. Take the union of Case I and Case II to get $\left[-\frac{\pi}{4}, \frac{\pi}{6}\right] \cup \left[\frac{\pi}{4}, \frac{5\pi}{6}\right]$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** strict-vs-nonstrict, inequalities, graph-endpoints
- **Source:** lesson-graphs

**Front:**
How do graph-based solutions differ between strict inequalities ($>$, $<$) and non-strict inequalities ($\ge$, $\le$)?

**Hint:**
Consider whether intersection points where equality holds are included in the solution set.

**Solution:**
**Answer:**
1. **Strict inequalities ($>$, $<$):** The curve intersects the threshold line at boundary points where equality holds; these boundary points are excluded, denoted by open parentheses `(` `)`.
2. **Non-strict inequalities ($\ge$, $\le$):** The boundary points where the expression equals the threshold are included in the solution set, denoted by closed square brackets `[` `]`.
3. Division by zero points or domain singularities remain strictly excluded in both cases.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** sine-vs-cosine, phase-shift, symmetry
- **Source:** lesson-graphs

**Front:**
How does solving a cosine inequality like $\cos x > k$ differ geometrically from solving $\sin x > k$?

**Hint:**
Consider the horizontal phase shift of $\frac{\pi}{2}$ between the sine and cosine curves.

**Solution:**
**Answer:**
1. Both curves share the same wave amplitude and period ($2\pi$), but $y = \cos x$ is shifted to the left by $\frac{\pi}{2}$ relative to $y = \sin x$.
2. On the fundamental interval $[0, 2\pi)$, solving $\cos x > k$ yields a symmetric interval centered at $x = \pi$ or split across the endpoints $0$ and $2\pi$.
3. The algebraic boundary points are found using inverse cosine ($\cos^{-1} k$), and periodicity is added as $2n\pi$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, variable-division, sign-change
- **Source:** lesson-rules

**Front:**
Why is dividing both sides of a trigonometric inequality by a variable expression like $\sin x$ or $\cos x$ considered a dangerous trap in JEE?

**Hint:**
Think about what happens when the divisor can be zero or change signs across different quadrants.

**Solution:**
**Answer:**
1. Division by zero is undefined; if $\sin x = 0$, dividing by it creates an illegal operation and loses valid boundary points.
2. If the sign of the divisor changes (positive in some quadrants, negative in others), the inequality sign must be reversed on the intervals where it is negative.
3. **Safe Alternative:** Bring all terms to one side and **factor** rather than dividing by variable expressions.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** domain-traps, extraneous-solutions, denominator-check
- **Source:** lesson-domain-range

**Front:**
What critical check is frequently missed when solving inequalities involving $\tan x$, $\cot x$, $\sec x$, or $\csc x$?

**Hint:**
Examine the denominators of quotient and reciprocal trigonometric functions.

**Solution:**
**Answer:**
1. Functions like $\tan x$ ($\frac{\sin x}{\cos x}$) and $\sec x$ ($\frac{1}{\cos x}$) are undefined wherever $\cos x = 0$ ($x = (2n+1)\frac{\pi}{2}$).
2. Failing to exclude these points from the final solution set introduces invalid angles into the domain.
3. Always state the domain restriction before simplifying or cross-multiplying reciprocal functions.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** graphical-representation, sine-cosine-waves, thresholds
- **Source:** lesson-graphs / assets

**Front:**
Describe how the intersection of a horizontal line $y = k$ with the wave $y = \sin x$ on $[0, 2\pi)$ determines the solution intervals for $\sin x \ge k$.

**Hint:**
Visualize the wave rising above and falling below the horizontal threshold.

**Solution:**
**Answer:**
1. The horizontal line $y = k$ intersects the sine wave $y = \sin x$ at two points $x_1$ and $x_2$ in $[0, 2\pi)$ (when $-1 < k < 1$).
2. The region where the sine wave lies **above** the horizontal line corresponds to the interval between the two intersection points $[x_1, x_2]$.
3. Repeating this geometric relationship across every $2\pi$ period generates the full periodic solution set.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** exam-practice, multiple-choice, jee-main
- **Source:** Quiz Question 3

**Front:**
*(Quiz Practice)* Find all values of $x \in [0, 2\pi]$ satisfying $\sin x \cos^3 x > \cos x \sin^3 x$.
(A) $(0, \pi)$
(B) $\left(\frac{\pi}{4}, \pi\right)$
(C) $\left(0, \frac{\pi}{4}\right) \cup \left(\frac{\pi}{2}, \frac{3\pi}{4}\right) \cup \left(\pi, \frac{5\pi}{4}\right) \cup \left(\frac{3\pi}{2}, \frac{7\pi}{4}\right)$
(D) $\left(0, \frac{\pi}{4}\right) \cup \left(\frac{3\pi}{4}, \pi\right)$

**Hint:**
Factor out $\sin x \cos x$ and use double-angle formulas to simplify to $\frac{1}{4}\sin 4x > 0$.

**Solution:**
**Answer:**
1. Rearranging and factoring gives $\sin x \cos x(\cos^2 x - \sin^2 x) > 0 \implies \frac{1}{4}\sin 4x > 0$.
2. For $x \in [0, 2\pi]$, $4x \in [0, 8\pi]$, so $\sin 4x > 0$ when $4x \in (0, \pi) \cup (2\pi, 3\pi) \cup (4\pi, 5\pi) \cup (6\pi, 7\pi)$.
3. Dividing by $4$ gives option **(C)**: $\left(0, \frac{\pi}{4}\right) \cup \left(\frac{\pi}{2}, \frac{3\pi}{4}\right) \cup \left(\pi, \frac{5\pi}{4}\right) \cup \left(\frac{3\pi}{2}, \frac{7\pi}{4}\right)$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** exam-practice, interval-union, jee-advanced
- **Source:** Quiz Question 5

**Front:**
*(Quiz Practice)* What is the solution set of $\sqrt{2}\sin 2x + 1 \le 2\sin x + \sqrt{2}\cos x$ in $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$?
(A) $\left[-\frac{\pi}{4}, \frac{\pi}{6}\right] \cup \left[\frac{\pi}{4}, \frac{5\pi}{6}\right]$
(B) $\left[-\frac{\pi}{2}, -\frac{\pi}{4}\right] \cup \left[\frac{\pi}{6}, \frac{\pi}{4}\right]$
(C) $\left[\frac{\pi}{6}, \frac{5\pi}{6}\right]$
(D) $\left[-\frac{\pi}{4}, \frac{\pi}{4}\right]$

**Hint:**
Group terms to factor into $\left(\sin x - \frac{1}{2}\right)\left(\cos x - \frac{1}{\sqrt{2}}\right) \le 0$.

**Solution:**
**Answer:**
1. Factoring yields $\left(\sin x - \frac{1}{2}\right)\left(\cos x - \frac{1}{\sqrt{2}}\right) \le 0$.
2. **Case I:** $\sin x \le \frac{1}{2}$ and $\cos x \ge \frac{1}{\sqrt{2}}$ gives $\left[-\frac{\pi}{4}, \frac{\pi}{6}\right]$.
3. **Case II:** $\sin x \ge \frac{1}{2}$ and $\cos x \le \frac{1}{\sqrt{2}}$ gives $\left[\frac{\pi}{4}, \frac{5\pi}{6}\right]$. Their union is option **(A)**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** exam-practice, trigonometric-inequalities, sign-chart
- **Source:** Quiz Question 6

**Front:**
*(Quiz Practice)* If $\cos x + \cos 2x + \cos 3x > 0$, which of the following represents the valid range for $\cos x$?
(A) $\left(-1, -\frac{1}{\sqrt{2}}\right) \cup \left(-\frac{1}{2}, \frac{1}{\sqrt{2}}\right)$
(B) $\left(-\frac{1}{\sqrt{2}}, -\frac{1}{2}\right) \cup \left(\frac{1}{\sqrt{2}}, 1\right]$
(C) $\left(-\frac{1}{2}, \frac{1}{\sqrt{2}}\right)$
(D) $\left(\frac{1}{\sqrt{2}}, 1\right]$

**Hint:**
Group $\cos 3x + \cos x = 2\cos 2x \cos x$ and factor completely.

**Solution:**
**Answer:**
1. Grouping terms gives $\cos 2x(1 + 2\cos x) > 0$.
2. Expanding $\cos 2x = 2\cos^2 x - 1$ and factoring gives $4\left(\cos x - \frac{1}{\sqrt{2}}\right)\left(\cos x + \frac{1}{\sqrt{2}}\right)\left(\cos x + \frac{1}{2}\right) > 0$.
3. Using wavy-curve sign analysis intersected with $\cos x \in [-1, 1]$ yields option **(B)**: $\left(-\frac{1}{\sqrt{2}}, -\frac{1}{2}\right) \cup \left(\frac{1}{\sqrt{2}}, 1\right]$.
