---
deckId: "jee-mathematics-inverse-trigonometric-functions-introduction-domain-range-and-graphs-deck-02"
lessonId: "jee-mathematics-inverse-trigonometric-functions-introduction-domain-range-and-graphs"
title: "Introduction Domain Range and Graphs of Inverse Trigonometric Functions Deck 2"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Covers advanced domain and range finding for composite inverse trigonometric functions, greatest integer function constraints, and JEE-level principal angle evaluations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, composite-functions, domain]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the general strategy for finding the domain of a composite function involving inverse trigonometric terms and algebraic or logarithmic expressions?

**Hint:**
Think about simultaneous domain restrictions and intersection of sets.

**Solution:**
**Answer:**
1. Determine the individual domain condition for each term in the function (e.g., arguments of $\sin^{-1}$ must be in $[-1, 1]$, denominators $\neq 0$, log arguments $> 0$).
2. Solve each inequality separately to get individual domains $D_1, D_2, \dots$.
3. Take the intersection of all individual domains: $D = D_1 \cap D_2 \cap \dots$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, domain, square-root]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What domain condition must be satisfied when an inverse trigonometric function has a square root argument, such as $y = \sin^{-1}(\sqrt{x})$?

**Hint:**
Combine the non-negativity condition for the square root with the $[-1, 1]$ bounds for $\sin^{-1}$.

**Solution:**
**Answer:**
1. The argument of the square root must be non-negative: $x \ge 0$.
2. The argument of $\sin^{-1}$ must satisfy $-1 \le \sqrt{x} \le 1$.
3. Since $\sqrt{x} \ge 0$ always, this simplifies to $0 \le \sqrt{x} \le 1$, which squares to $0 \le x \le 1$.
4. Thus the domain is $[0, 1]$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, domain-range, tangent]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the domain and range of the function $y = \tan^{-1}(\sqrt{x})$.

**Hint:**
Consider the range of $\sqrt{x}$ for valid inputs and how it maps through $\tan^{-1}$.

**Solution:**
**Answer:**
1. **Domain:** Since $\sqrt{x}$ requires $x \ge 0$, domain is $[0, \infty)$.
2. **Range:** As $x$ varies from $0$ to $\infty$, $\sqrt{x}$ varies from $0$ to $\infty$.
3. Since $\tan^{-1}(0) = 0$ and $\lim_{u \to \infty} \tan^{-1}(u) = \frac{\pi}{2}$, the range is $\left[0, \frac{\pi}{2}\right)$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, domain-range, identity-simplification]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the domain and range of $y = \sin^{-1}(x) + \cos^{-1}(x) + \tan^{-1}(x)$.

**Hint:**
Use the fundamental identity linking $\sin^{-1} x$ and $\cos^{-1} x$ on their common domain.

**Solution:**
**Answer:**
1. **Domain:** Intersection of domains for $\sin^{-1} x$ ($[-1, 1]$), $\cos^{-1} x$ ($[-1, 1]$), and $\tan^{-1} x$ ($\mathbb{R}$), giving $D = [-1, 1]$.
2. **Simplification:** On $[-1, 1]$, $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$, so $y = \frac{\pi}{2} + \tan^{-1} x$.
3. **Range:** As $x \in [-1, 1]$, $\tan^{-1} x \in \left[-\frac{\pi}{4}, \frac{\pi}{4}\right]$. Adding $\frac{\pi}{2}$ yields range $\left[\frac{\pi}{4}, \frac{3\pi}{4}\right]$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, greatest-integer, domain]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the domain of $f(x) = \sin^{-1}[2x] + \cos^{-1}([x] - 1)$, where $[\cdot]$ denotes the greatest integer function.

**Hint:**
Set $-1 \le [2x] \le 1$ and $-1 \le [x] - 1 \le 1$, then convert greatest integer bounds to inequalities.

**Solution:**
**Answer:**
1. For $\sin^{-1}[2x]$: $-1 \le [2x] \le 1 \implies -1 \le 2x < 2 \implies -\frac{1}{2} \le x < 1$.
2. For $\cos^{-1}([x] - 1)$: $-1 \le [x] - 1 \le 1 \implies 0 \le [x] \le 2 \implies 0 \le x < 3$.
3. Intersecting both gives $D = \left[-\frac{1}{2}, 1\right) \cap [0, 3) = [0, 1)$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, greatest-integer, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the range of $f(x) = \sin^{-1}[2x] + \cos^{-1}([x] - 1)$ on its domain $[0, 1)$.

**Hint:**
Evaluate the greatest integer expressions $[x]$ and $[2x]$ for $x \in [0, 1)$ and substitute into the function.

**Solution:**
**Answer:**
1. For $x \in [0, 1)$, we always have $[x] = 0$, so $\cos^{-1}([x] - 1) = \cos^{-1}(-1) = \pi$.
2. For $x \in [0, 1)$, $2x \in [0, 2)$, so $[2x]$ can take integer values $0$ or $1$.
3. Substituting $[2x] = 0$: $\sin^{-1}(0) + \pi = \pi$.
4. Substituting $[2x] = 1$: $\sin^{-1}(1) + \pi = \frac{\pi}{2} + \pi = \frac{3\pi}{2}$.
5. Range is the discrete set $\left\{\pi, \frac{3\pi}{2}\right\}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, range, rational-argument]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the range of $y = \sin^{-1}\left(\frac{1}{1 + x^2}\right)$ for $x \in \mathbb{R}$.

**Hint:**
Bound the argument $\frac{1}{1 + x^2}$ for all real $x$ and apply the monotonicity of $\sin^{-1}$.

**Solution:**
**Answer:**
1. For all real $x$, $1 + x^2 \ge 1$, which implies $0 < \frac{1}{1 + x^2} \le 1$.
2. Since $\sin^{-1} u$ is strictly increasing on $[-1, 1]$, $\sin^{-1}(0) < \sin^{-1}\left(\frac{1}{1 + x^2}\right) \le \sin^{-1}(1)$.
3. Thus, the range is $\left(0, \frac{\pi}{2}\right]$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, trigonometric-identities, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the value of $\sin^{-1} x + \cos^{-1} x$ for all $x \in [-1, 1]$? Prove it geometrically or via substitution.

**Hint:**
Let $\theta = \sin^{-1} x$ and express $\cos\left(\frac{\pi}{2} - \theta\right)$.

**Solution:**
**Answer:**
1. **Identity:** $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ for all $x \in [-1, 1]$.
2. **Proof sketch:** Let $\theta = \sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Then $\sin \theta = x = \cos\left(\frac{\pi}{2} - \theta\right)$.
3. Since $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\frac{\pi}{2} - \theta \in [0, \pi]$, which is the exact principal range of $\cos^{-1} x$. Hence $\cos^{-1}(\cos(\frac{\pi}{2} - \theta)) = \frac{\pi}{2} - \theta \implies \theta + \cos^{-1} x = \frac{\pi}{2}$.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, trigonometric-identities, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the value of $\tan^{-1} x + \cot^{-1} x$ for all $x \in \mathbb{R}$?

**Hint:**
Use complementary angle relations between tangent and cotangent.

**Solution:**
**Answer:**
1. **Identity:** $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for all $x \in \mathbb{R}$.
2. **Domain:** Valid for all real numbers because both $\tan^{-1}$ and $\cot^{-1}$ have domain $\mathbb{R}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, trigonometric-identities, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the value of $\sec^{-1} x + \operatorname{cosec}^{-1} x$ for $|x| \ge 1$?

**Hint:**
Relate secant and cosecant to complementary angle relations of sine and cosine.

**Solution:**
**Answer:**
1. **Identity:** $\sec^{-1} x + \operatorname{cosec}^{-1} x = \frac{\pi}{2}$ for all $|x| \ge 1$.
2. **Domain:** $(-\infty, -1] \cup [1, \infty)$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, radical-simplification, standard-angles]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Evaluate the nested radical $\sqrt{\frac{3 - \sqrt{5}}{8}}$ in terms of standard trigonometric ratios.

**Hint:**
Multiply numerator and denominator inside the square root by $2$ to create a complete square of the form $(a - b)^2$.

**Solution:**
**Answer:**
1. $\sqrt{\frac{3 - \sqrt{5}}{8}} = \sqrt{\frac{6 - 2\sqrt{5}}{16}}$.
2. Rewrite numerator: $6 - 2\sqrt{5} = (\sqrt{5} - 1)^2$.
3. Simplify: $\sqrt{\frac{(\sqrt{5} - 1)^2}{4^2}} = \frac{\sqrt{5} - 1}{4} = \sin\left(\frac{\pi}{10}\right)$ (or $\sin 18^\circ$).

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, radical-simplification, standard-angles]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Evaluate the nested radical $\sqrt{\frac{3 + \sqrt{5}}{8}}$ in terms of standard trigonometric ratios.

**Hint:**
Multiply numerator and denominator inside the square root by $2$ to form a complete square $(a + b)^2$.

**Solution:**
**Answer:**
1. $\sqrt{\frac{3 + \sqrt{5}}{8}} = \sqrt{\frac{6 + 2\sqrt{5}}{16}}$.
2. Rewrite numerator: $6 + 2\sqrt{5} = (\sqrt{5} + 1)^2$.
3. Simplify: $\sqrt{\frac{(\sqrt{5} + 1)^2}{4^2}} = \frac{\sqrt{5} + 1}{4} = \cos\left(\frac{\pi}{5}\right)$ (or $\cos 36^\circ$).

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, evaluation, jee-advanced]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Evaluate step-by-step: $\cos\left(\sin^{-1}\sqrt{\frac{3 - \sqrt{5}}{8}} + 2\cos^{-1}\sqrt{\frac{3 + \sqrt{5}}{8}}\right)$.

**Hint:**
Substitute the standard angle expressions for the radicals found using double-angle and half-angle identities.

**Solution:**
**Answer:**
1. First term: $\sin^{-1}\left(\frac{\sqrt{5} - 1}{4}\right) = \frac{\pi}{10}$.
2. Second term: $\cos^{-1}\left(\frac{\sqrt{5} + 1}{4}\right) = \frac{\pi}{5}$.
3. Substitute into expression: $\cos\left(\frac{\pi}{10} + 2\left(\frac{\pi}{5}\right)\right) = \cos\left(\frac{\pi}{10} + \frac{2\pi}{5}\right) = \cos\left(\frac{5\pi}{10}\right) = \cos\left(\frac{\pi}{2}\right) = 0$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, traps, domain-intersections]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
**JEE Trap:** A student finds the domain of $f(x) = \cos^{-1}(2x - 1) + \sec^{-1}(x)$ by taking union instead of intersection, or forgetting secant bounds. What is the correct domain?

**Hint:**
Both terms must be defined simultaneously; find the exact intersection of $[-1, 1]$ scaled for cosine and $|x| \ge 1$ for secant.

**Solution:**
**Answer:**
1. For $\cos^{-1}(2x - 1)$: $-1 \le 2x - 1 \le 1 \implies 0 \le 2x \le 2 \implies x \in [0, 1]$.
2. For $\sec^{-1}(x)$: $|x| \ge 1 \implies x \in (-\infty, -1] \cup [1, \infty)$.
3. Intersection: $[0, 1] \cap \big((-\infty, -1] \cup [1, \infty)\big) = \{1\}$.
4. The domain is the single singleton set $\{1\}$, not an interval.

---

## Card 15
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, odd-even-properties, symmetry]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What are the symmetry properties of $\sin^{-1}(-x)$, $\tan^{-1}(-x)$, and $\operatorname{cosec}^{-1}(-x)$?

**Hint:**
Consider the IVth quadrant principal range for negative inputs in odd trigonometric functions.

**Solution:**
**Answer:**
1. $\sin^{-1}(-x) = -\sin^{-1} x$ for all $x \in [-1, 1]$.
2. $\tan^{-1}(-x) = -\tan^{-1} x$ for all $x \in \mathbb{R}$.
3. $\operatorname{cosec}^{-1}(-x) = -\operatorname{cosec}^{-1} x$ for all $|x| \ge 1$.
4. All three functions are **odd functions** symmetric about the origin $(0, 0)$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, symmetry, obtuse-angles]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
How do $\cos^{-1}(-x)$, $\cot^{-1}(-x)$, and $\sec^{-1}(-x)$ behave for negative inputs?

**Hint:**
Recall that their principal ranges lie in the IInd quadrant ($[\frac{\pi}{2}, \pi]$ or $(0, \pi)$).

**Solution:**
**Answer:**
1. $\cos^{-1}(-x) = \pi - \cos^{-1} x$ for all $x \in [-1, 1]$.
2. $\cot^{-1}(-x) = \pi - \cot^{-1} x$ for all $x \in \mathbb{R}$.
3. $\sec^{-1}(-x) = \pi - \sec^{-1} x$ for all $|x| \ge 1$.
4. These functions output obtuse angles in the second quadrant, reflecting supplementary symmetry.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, inequality, domain]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the domain of $f(x) = \sqrt{\sin^{-1} x}$.

**Hint:**
Two conditions: $\sin^{-1} x$ must be defined, and its output must be non-negative for the square root to be real.

**Solution:**
**Answer:**
1. Domain of $\sin^{-1} x$ requires $x \in [-1, 1]$.
2. For $\sqrt{\sin^{-1} x}$ to be real, we need $\sin^{-1} x \ge 0$.
3. Since $\sin^{-1} x \ge 0$ when $x \in [0, 1]$, and $\sin^{-1} x < 0$ when $x \in [-1, 0)$, the valid domain is $[0, 1]$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, asymptotic-behavior, graphs]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What are the horizontal asymptotes of $y = \tan^{-1} x$ and $y = \cot^{-1} x$ as $x \to \pm\infty$?

**Hint:**
Examine the behavior of the graphs at the extremes of the real number line.

**Solution:**
**Answer:**
1. **For $y = \tan^{-1} x$:** As $x \to \infty$, $y \to \frac{\pi}{2}$; as $x \to -\infty$, $y \to -\frac{\pi}{2}$.
2. **For $y = \cot^{-1} x$:** As $x \to \infty$, $y \to 0$; as $x \to -\infty$, $y \to \pi$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, range, composite-functions]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the range of $f(x) = \cos^{-1}(1 - x^2)$.

**Hint:**
Find the range of values taken by $1 - x^2$ for real $x$, intersect with $[-1, 1]$, and apply $\cos^{-1}$.

**Solution:**
**Answer:**
1. For real $x$, $x^2 \ge 0$, so $1 - x^2 \le 1$.
2. For $1 - x^2$ to be in the domain of $\cos^{-1}$, we require $-1 \le 1 - x^2 \le 1$.
3. This gives $-2 \le -x^2 \le 0 \implies 0 \le x^2 \le 2 \implies x \in [-\sqrt{2}, \sqrt{2}]$.
4. On this domain, the argument $u = 1 - x^2$ ranges from $-1$ to $1$.
5. Since $\cos^{-1} x$ ranges from $0$ to $\pi$ as its argument goes from $1$ to $-1$, the range is $[0, \pi]$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, quiz, domain-range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the domain of $f(x) = \sin^{-1}\left(\frac{2}{1 + x^2}\right)$?

**Hint:**
Set $-1 \le \frac{2}{1 + x^2} \le 1$ and analyze the fraction for all real $x$.

**Solution:**
**Answer:**
1. Since $1 + x^2 \ge 1$ for all real $x$, the fraction $\frac{2}{1 + x^2}$ always satisfies $\le 2$ and $> 0$.
2. For $\sin^{-1}$ domain, we need $-1 \le \frac{2}{1 + x^2} \le 1$.
3. Since $\frac{2}{1 + x^2}$ is always positive, the lower bound $-1$ is automatically satisfied.
4. The upper bound requires $\frac{2}{1 + x^2} \le 1 \implies 2 \le 1 + x^2 \implies x^2 \ge 1 \implies |x| \ge 1$.
5. Thus, the domain is $(-\infty, -1] \cup [1, \infty)$.
