---
deckId: "jee-mathematics-trigonometric-equations-radical-trigonometric-equations-and-domain-checks-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-radical-trigonometric-equations-and-domain-checks"
title: "Radical Trigonometric Equations and Domain Checks Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Covers foundational definitions, equivalence conditions for radical equations, squaring principles, and domain restrictions for square roots of trigonometric expressions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radical-equations, domain, principal-root]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
What is the fundamental range and domain condition for the principal square root expression $\sqrt{g(x)}$ in real-valued trigonometric equations?

**Hint:**
Think about what values are permitted under a square root sign and what the output sign of a principal square root must be.

**Solution:**
**Answer:** The radicand must be non-negative ($g(x) \ge 0$) and the resulting principal square root value is always non-negative ($\sqrt{g(x)} \ge 0$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [equivalence, squaring, radical-equations]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Write down the exact logical equivalence system for the radical trigonometric equation $f(x) = \sqrt{g(x)}$ before squaring both sides.

**Hint:**
Consider the necessary sign condition on $f(x)$ since $\sqrt{g(x)}$ can never be negative.

**Solution:**
**Answer:** The equation $f(x) = \sqrt{g(x)}$ is strictly equivalent to the system $f(x) \ge 0$ and $(f(x))^2 = g(x)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [identity, absolute-value, sine-cosine]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Derive the simplified expression for $\sqrt{1 - \sin 2x}$ using fundamental trigonometric identities without dropping absolute values.

**Hint:**
Replace $1$ with $\sin^2 x + \cos^2 x$ and $\sin 2x$ with $2\sin x \cos x$, then complete the square.

**Solution:**
**Answer:** 
1. Substitute $1 = \sin^2 x + \cos^2 x$ and $\sin 2x = 2\sin x \cos x$.
2. Express the radicand as $(\sin x - \cos x)^2$.
3. Take the principal square root to get $|\sin x - \cos x|$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [absolute-value, sign-intervals, trigonometry]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
State the piecewise expansion of $\sqrt{1 - \sin 2x}$ for $x \in [0, 2\pi]$ based on whether $\sin x \ge \cos x$ or $\cos x > \sin x$.

**Hint:**
Compare the values of sine and cosine across the subintervals of $[0, 2\pi]$.

**Solution:**
**Answer:** 
1. For intervals where $\cos x > \sin x$ (such as $\left[0, \frac{\pi}{4}\right)$), $\sqrt{1 - \sin 2x} = \cos x - \sin x$.
2. For intervals where $\sin x \ge \cos x$ (such as $\left[\frac{\pi}{4}, \frac{5\pi}{4}\right]$), $\sqrt{1 - \sin 2x} = \sin x - \cos x$.

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [quadrant-filtering, radical-equations, sine-cosine]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Solve $\sqrt{\sin x} + 2^{1/4}\cos x = 0$ by isolating the radical and determining the required quadrant restrictions on $x$.

**Hint:**
Isolate $\sqrt{\sin x} = -2^{1/4}\cos x$ and examine the signs of both sides.

**Solution:**
**Answer:** 
1. For $\sqrt{\sin x}$ to be real, $\sin x \ge 0$.
2. Since $\sqrt{\sin x} \ge 0$, the right side $-2^{1/4}\cos x \ge 0 \implies \cos x \le 0$.
3. $\sin x \ge 0$ and $\cos x \le 0$ restrict $x$ to Quadrant II.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [quadratic-reduction, radical-equations, general-solution]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Continuing from $\sqrt{\sin x} + 2^{1/4}\cos x = 0$, square both sides and solve the resulting quadratic in $\sin x$ to find the general solution.

**Hint:**
Square both sides to get $\sin x = \sqrt{2}\cos^2 x = \sqrt{2}(1 - \sin^2 x)$, then factor the quadratic.

**Solution:**
**Answer:** 
1. Rearrange to $\sqrt{2}\sin^2 x + \sin x - \sqrt{2} = 0$.
2. Factor as $(\sqrt{2}\sin x - 1)(\sin x + \sqrt{2}) = 0$.
3. Discard $\sin x = -\sqrt{2}$ and solve $\sin x = \frac{1}{\sqrt{2}}$ in QII to get $x = 2n\pi + \frac{3\pi}{4}$, $n \in \mathbb{Z}$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [extraneous-roots, squaring, domain-checks]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Why does squaring a radical equation like $f(x) = \sqrt{g(x)}$ frequently introduce extraneous roots, and how do domain/sign checks eliminate them?

**Hint:**
Consider how squaring $(-3)^2$ and $3^2$ both yield $9$, losing the sign information of the original expression.

**Solution:**
**Answer:** 
1. Squaring maps both positive and negative quantities to positive values, so $(f(x))^2 = g(x)$ admits solutions where $f(x) < 0$.
2. Enforcing $f(x) \ge 0$ acts as a bouncer that filters out these false solutions.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, radical-equations, extraneous-roots]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Identify the major beginner trap when solving $\sqrt{13 - 18\tan x} = 6\tan x - 3$ without checking the non-negativity of the right-hand side.

**Hint:**
What condition must $6\tan x - 3$ satisfy because it is equated to a principal square root?

**Solution:**
**Answer:** 
1. The right-hand side $6\tan x - 3$ must be $\ge 0$, which implies $\tan x \ge \frac{1}{2}$.
2. Neglecting this condition accepts extraneous roots like $t = -\frac{1}{6}$ where the square root equals a negative number.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [tangent-equations, domain-checks, counting-solutions]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Find the number of solutions of $\sqrt{13 - 18\tan x} = 6\tan x - 3$ in the interval $(-2\pi, 2\pi)$.

**Hint:**
Substitute $t = \tan x$, solve the quadratic $18t^2 - 9t - 2 = 0$, filter by $t \in [\frac{1}{2}, \frac{13}{18}]$, and count tangent solutions.

**Solution:**
**Answer:** 
1. Solving $18t^2 - 9t - 2 = 0$ gives $t = -\frac{1}{6}$ (rejected) and $t = \frac{2}{3}$ (accepted).
2. $\tan x = \frac{2}{3}$ has $1$ solution per period of $\pi$.
3. In $(-2\pi, 2\pi)$, there are exactly $4$ solutions.

---

## Card 10
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [unit-circle, trigonometry, quadrants]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md
- **Asset:** assets/unit-circle-angles.webp

**Front:**
Referring to `assets/unit-circle-angles.webp`, how do the coordinate signs $(\cos\theta, \sin\theta)$ in Quadrant II help verify radical domain conditions?

**Hint:**
Check which coordinate represents sine (the radicand) and which represents cosine.

**Solution:**
**Answer:** 
1. In Quadrant II, $y = \sin\theta > 0$ (satisfying $\sin\theta \ge 0$) and $x = \cos\theta < 0$ (satisfying $\cos\theta \le 0$).
2. This graphical reference confirms the exact sign boundary for radical solutions involving $\sqrt{\sin\theta}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [radical-equations, tangent, domain]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
What are the domain restrictions imposed on $x$ by the presence of $\tan x$ inside a radical like $\sqrt{13 - 18\tan x}$?

**Hint:**
Recall where $\tan x$ is undefined and what condition the radicand must satisfy.

**Solution:**
**Answer:** 
1. $\tan x$ is undefined at $x = (2k+1)\frac{\pi}{2}$, $k \in \mathbb{Z}$.
2. The radicand requires $13 - 18\tan x \ge 0 \implies \tan x \le \frac{13}{18}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [modulus-inequality, sine, domain]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Express the inequality $|4\sin x - 1| < \sqrt{5}$ as a compound inequality in terms of $\sin x$.

**Hint:**
Use the standard property $|A| < c \iff -c < A < c$ for $c > 0$.

**Solution:**
**Answer:** 
$-\sqrt{5} < 4\sin x - 1 < \sqrt{5} \implies \frac{1 - \sqrt{5}}{4} < \sin x < \frac{1 + \sqrt{5}}{4}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sine-inequality, inverse-trigonometry, intervals]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Solve the interval of $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ satisfying $|4\sin x - 1| < \sqrt{5}$.

**Hint:**
Note that $\frac{1 - \sqrt{5}}{4} = \sin\left(-\frac{\pi}{10}\right)$ and $\frac{1 + \sqrt{5}}{4} = \sin\left(\frac{3\pi}{10}\right)$.

**Solution:**
**Answer:** 
1. Rewrite as $\sin\left(-\frac{\pi}{10}\right) < \sin x < \sin\left(\frac{3\pi}{10}\right)$.
2. Since $\sin x$ is strictly increasing on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, the solution set is $x \in \left(-\frac{\pi}{10}, \frac{3\pi}{10}\right)$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [radical-equations, sine-cosine, case-analysis]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Set up the two primary cases for solving $\cos x = \sqrt{1 - \sin 2x}$ on $[0, 2\pi]$ based on the sign of $\sin x - \cos x$.

**Hint:**
Rewrite $\sqrt{1 - \sin 2x}$ as $|\sin x - \cos x|$ and split into cases where $\sin x \ge \cos x$ and $\sin x < \cos x$.

**Solution:**
**Answer:** 
1. Case 1 ($\sin x \ge \cos x$): Equation becomes $\cos x = \sin x - \cos x \implies 2\cos x = \sin x \implies \tan x = 2$.
2. Case 2 ($\sin x < \cos x$): Equation becomes $\cos x = \cos x - \sin x \implies \sin x = 0$.

---

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [radical-equations, solution-counting, interval-analysis]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Find the total number of solutions of $\cos x = \sqrt{1 - \sin 2x}$ in the interval $[0, 2\pi]$.

**Hint:**
Check which of the solutions from $\tan x = 2$ and $\sin x = 0$ satisfy $\cos x \ge 0$ (the domain requirement).

**Solution:**
**Answer:** 
1. From $\sin x = 0$ on $[0, 2\pi]$, we get $x = 0$ and $x = 2\pi$ (both have $\cos x = 1 \ge 0$).
2. From $\tan x = 2$, exactly $1$ solution lies in $\left(\frac{\pi}{4}, \frac{\pi}{2}\right)$ where $\cos x > 0$.
3. Total solutions = $2 + 1 = 3$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [algebraic-vs-trig, domain-checks, radical-equations]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
Compare how domain restrictions are handled in algebraic radical equations ($\sqrt{x-2} = x-4$) versus trigonometric radical equations ($\sqrt{\sin x} = -\cos x$).

**Hint:**
In algebra, variables take values in $\mathbb{R}$; in trigonometry, variables represent periodic angles constrained by bounded ranges like $[-1, 1]$.

**Solution:**
**Answer:** 
1. Algebraic equations check interval bounds on $\mathbb{R}$ (e.g., $x \ge 2$).
2. Trigonometric equations must simultaneously satisfy periodicity, bounding constraints ($|\sin x| \le 1$), and specific quadrant sign combinations.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, squaring, domain-checks]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md

**Front:**
What error occurs if you solve $\sqrt{f(x)} = g(x)$ by squaring both sides to get $f(x) = (g(x))^2$ without verifying $g(x) \ge 0$ beforehand or afterwards?

**Hint:**
Think about whether a square root can ever equal a negative number.

**Solution:**
**Answer:** 
1. Squaring alone hides the sign of $g(x)$.
2. If $g(x)$ turns out negative at a candidate root, the original equation equates a non-negative principal square root to a negative number, which is impossible.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [tangent-plot, graphs, periodicity]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md
- **Asset:** assets/tangent-plot.webp

**Front:**
Referring to `assets/tangent-plot.webp`, explain why $\tan x = \frac{2}{3}$ yields exactly four solutions in $(-2\pi, 2\pi)$.

**Hint:**
Count how many full branches of $\tan x$ intersect the horizontal line $y = \frac{2}{3}$ within $(-2\pi, 2\pi)$.

**Solution:**
**Answer:** 
1. The function $\tan x$ has period $\pi$ and completes one full branch per interval of length $\pi$.
2. In the open interval $(-2\pi, 2\pi)$ of length $4\pi$, there are four separate branches, each intersecting $y = \frac{2}{3}$ exactly once.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [sine-cosine, intersection, graphs]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.md
- **Asset:** content/jee/mathematics/functions/assets/sine-cosine-period.webp

**Front:**
Referring to `content/jee/mathematics/functions/assets/sine-cosine-period.webp`, identify the subinterval in $[0, 2\pi]$ where $\cos x \ge \sin x$ and explain its role in radical simplification.

**Hint:**
Look at where the cosine curve lies above or at the same height as the sine curve.

**Solution:**
**Answer:** 
1. $\cos x \ge \sin x$ holds on $\left[0, \frac{\pi}{4}\right] \cup \left[\frac{7\pi}{4}, 2\pi\right]$.
2. In these intervals, $\sqrt{1 - \sin 2x} = \cos x - \sin x$, directly determining how the radical unwraps without sign errors.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [radical-equations, practice, jee-mcq]
- **Source:** public/openlearn/content/jee/mathematics/trigonometric-equations/radical-trigonometric-equations-and-domain-checks.quiz.json

**Front:**
What is the number of solutions of $\sqrt{1 - \sin 2x} = \sin x$ in the interval $\left[0, \frac{\pi}{4}\right]$?

**Hint:**
On $\left[0, \frac{\pi}{4}\right]$, $\cos x \ge \sin x$, so $\sqrt{1 - \sin 2x} = \cos x - \sin x$. Set this equal to $\sin x$ and solve for $\tan x$.

**Solution:**
**Answer:** 
1. On $\left[0, \frac{\pi}{4}\right]$, $\cos x - \sin x = \sin x \implies \cos x = 2\sin x \implies \tan x = \frac{1}{2}$.
2. Since $\tan\left(\frac{\pi}{4}\right) = 1$, $\tan x = \frac{1}{2}$ has exactly $1$ solution $x = \tan^{-1}\left(\frac{1}{2}\right)$ in $\left(0, \frac{\pi}{4}\right)$.
