---
deckId: "jee-mathematics-inverse-trigonometric-functions-equations-and-identities-involving-itf-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-equations-and-identities-involving-itf"
title: "Equations and Identities Involving Inverse Trigonometric Functions Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Mastering complementary identity equations, domain-clamping, range feasibility checks, and polynomial root reductions in inverse trigonometric equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [itf-equations, domains, principal-value]
- **Source:** lesson-notes

**Front:** Why must arguments of inverse trigonometric equations like $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2}$ be strictly checked for $[-1, 1]$ before solving $f(x) = g(x)$?

**Hint:** Think about what happens if algebraic roots produce function inputs outside the valid domain of arcsin or arccos.

**Solution:**
**Answer:** Inverse trigonometric functions $\sin^{-1} x$ and $\cos^{-1} x$ are only defined for inputs in $[-1, 1]$. An algebraic root of $f(x) = g(x)$ that yields an input outside $[-1, 1]$ is invalid because the constituent inverse functions do not exist there.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [complementary-identity, equations]
- **Source:** lesson-notes

**Front:** State the exact logical equivalence for $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2}$ in terms of $f(x)$ and $g(x)$.

**Hint:** Relate the sum of complementary inverse functions to equality of their arguments combined with domain bounds.

**Solution:**
**Answer:** $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2} \iff f(x) = g(x)$ and $-1 \le f(x), g(x) \le 1$.

---

## Card 3
- **Type:** application
- **Difficulty:** easy
- **Tags:** [quadratic-equations, complementary-identity]
- **Source:** lesson-notes

**Front:** Solve for real $x$: $\sin^{-1}(x^2 - 2x + 1) + \cos^{-1}(x^2 - x) = \frac{\pi}{2}$.

**Hint:** Equate the two quadratic arguments and then test whether the resulting $x$ lies in $[-1, 1]$.

**Solution:**
**Answer:** 
1. Equate arguments: $x^2 - 2x + 1 = x^2 - x \implies x = 1$.
2. Check domain: $f(1) = 0$ and $g(1) = 0$, both in $[-1, 1]$.
3. Therefore, $x = 1$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [allied-angles, evaluation]
- **Source:** lesson-notes

**Front:** Evaluate $\cos\left(2\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5}\right)$ step-by-step.

**Hint:** Split $2\cos^{-1}\frac{1}{5}$ into $\cos^{-1}\frac{1}{5} + \cos^{-1}\frac{1}{5}$ and combine one with $\sin^{-1}\frac{1}{5}$.

**Solution:**
**Answer:** 
1. Rewrite angle as $\left(\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5}\right) + \cos^{-1}\frac{1}{5} = \frac{\pi}{2} + \cos^{-1}\frac{1}{5}$.
2. Apply allied angle formula $\cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta$ to get $-\sin\left(\cos^{-1}\frac{1}{5}\right)$.
3. Compute $\sin\left(\cos^{-1}\frac{1}{5}\right) = \sqrt{1 - (1/5)^2} = \frac{2\sqrt{6}}{5}$, yielding $-\frac{2\sqrt{6}}{5}$.

---

## Card 5
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [domain-clamping, quadratic-inequalities]
- **Source:** lesson-notes

**Front:** What is the primary mechanism of "domain-clamping" equations involving expressions like $-1 - (x - k)^2$ inside $\sin^{-1}$?

**Hint:** Consider the non-negative nature of squared terms and the tight bounds required by arcsin.

**Solution:**
**Answer:** Because $(x - k)^2 \ge 0$ for all real $x$, an expression like $-1 - (x - k)^2$ is bounded above by $-1$. To satisfy the lower domain bound $-1 \le -1 - (x - k)^2$, the squared term must be identically zero, pinning $x$ to $k$ instantly.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [parameter-solving, domain-clamping]
- **Source:** lesson-notes

**Front:** Find the value of $a$ if $ax + \sin^{-1}\{-1 - (x - 2)^2\} + \cos^{-1}\{-1 - (x - 2)^2\} = 0$ has a real solution.

**Hint:** Force the quadratic argument inside $[-1, 1]$ to determine $x$, then substitute $x$ back.

**Solution:**
**Answer:** 
1. Constraint $-1 \le -1 - (x-2)^2 \le 1$ implies $(x-2)^2 \le 0$, so $x = 2$.
2. At $x = 2$, arguments equal $-1$, so $\sin^{-1}(-1) + \cos^{-1}(-1) = -\frac{\pi}{2} + \pi = \frac{\pi}{2}$.
3. Substituting gives $2a + \frac{\pi}{2} = 0 \implies a = -\frac{\pi}{4}$.

---

## Card 7
- **Type:** trap
- **Difficulty:** easy
- **Tags:** [principal-value, range-feasibility]
- **Source:** lesson-notes

**Front:** Why is $\tan^{-1}(\tan 3)$ not equal to $3$?

**Hint:** Check the principal-value range of $\tan^{-1} x$.

**Solution:**
**Answer:** The principal-value range of $\tan^{-1} x$ is $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (approx $[-1.57, 1.57]$). Since $3$ radians lies outside this interval (in the second quadrant), $\tan^{-1}(\tan 3) = 3 - \pi \approx -0.14$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [range-feasibility, tan-inverse]
- **Source:** lesson-notes

**Front:** Determine the number of real solutions to $\tan^{-1}(\tan 3) = \tan^2 x$.

**Hint:** Simplify the LHS using principal-value reduction and examine its sign compared to the RHS.

**Solution:**
**Answer:** 
1. $\tan^{-1}(\tan 3) = 3 - \pi < 0$ because $\pi \approx 3.14 > 3$.
2. The RHS is $\tan^2 x \ge 0$ for all real $x$.
3. A negative number cannot equal a non-negative number, so there are $0$ real solutions.

---

## Card 9
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [arcsin-arccos-graphs, geometry]
- **Asset:** assets/arcsin-arccos-pi-axis.webp
- **Source:** lesson-notes

**Front:** What geometric property of the graphs of $y = \sin^{-1} x$ and $y = \cos^{-1} x$ on $[-1, 1]$ explains their constant sum of $\frac{\pi}{2}$?

**Hint:** Look at the symmetry about $y = \frac{\pi}{4}$ or complementary reflection.

**Solution:**
**Answer:** The graphs are symmetric reflections about the line $y = \frac{\pi}{4}$, showing that at any $x \in [-1, 1]$, the vertical height of $\sin^{-1} x$ plus the height of $\cos^{-1} x$ always sums to $\frac{\pi}{2}$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [tan-inverse-addition, formulas]
- **Source:** lesson-notes

**Front:** State the standard formula for $\tan^{-1} x + \tan^{-1} y$ when $x > 0, y > 0$ and $xy < 1$.

**Hint:** Think of the tangent of sum formula $\tan(A+B)$.

**Solution:**
**Answer:** $\tan^{-1} x + \tan^{-1} y = \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tan-inverse-addition, branch-correction]
- **Source:** lesson-notes

**Front:** What modification is required in $\tan^{-1} x + \tan^{-1} y$ when $x > 0, y > 0$ and $xy > 1$?

**Hint:** The argument formula gives a negative angle whose tangent matches, but the sum exceeds $\frac{\pi}{2}$. Add $\pi$.

**Solution:**
**Answer:** $\tan^{-1} x + \tan^{-1} y = \pi + \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$.

---

## Card 12
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [double-angle, tan-inverse]
- **Source:** lesson-notes

**Front:** State the double-angle formula for $2\tan^{-1} x$ along with its validity condition.

**Hint:** Derived from $\tan(2\theta) = \frac{2\tan\theta}{1 - \tan^2\theta}$.

**Solution:**
**Answer:** $2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1 - x^2}\right)$ for $|x| < 1$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [algebraic-reduction, double-angle]
- **Source:** lesson-notes

**Front:** Reduce $4\tan^{-1} x$ into a single inverse tangent function for $|x| < \tan\frac{\pi}{8}$.

**Hint:** Apply $2\tan^{-1} u = \tan^{-1}\left(\frac{2u}{1 - u^2}\right)$ twice in succession.

**Solution:**
**Answer:** 
1. First application: $2(2\tan^{-1} x) = 2\tan^{-1}\left(\frac{2x}{1 - x^2}\right)$.
2. Second application with $u = \frac{2x}{1 - x^2}$: $\tan^{-1}\left(\frac{4x(1 - x^2)}{x^4 - 6x^2 + 1}\right)$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [polynomial-roots, tan-inverse]
- **Source:** lesson-notes

**Front:** If $x = \tan\frac{\pi}{8}$, explain why $x$ must satisfy the polynomial equation $x^4 - 6x^2 + 1 = 0$.

**Hint:** Evaluate $4\tan^{-1}\left(\tan\frac{\pi}{8}\right)$ and consider where the inverse tangent becomes undefined.

**Solution:**
**Answer:** 
1. $\tan^{-1} y = 4\tan^{-1}\left(\tan\frac{\pi}{8}\right) = 4\left(\frac{\pi}{8}\right) = \frac{\pi}{2}$.
2. Since $\tan\frac{\pi}{2}$ is undefined, the denominator of the reduced expression $y = \frac{4x(1 - x^2)}{x^4 - 6x^2 + 1}$ must vanish.
3. Therefore, $x^4 - 6x^2 + 1 = 0$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [extraneous-roots, trigonometric-equations]
- **Source:** lesson-notes

**Front:** Why do extraneous roots frequently appear when solving inverse trigonometric equations by taking $\tan$ on both sides?

**Hint:** Think about the periodicity of the tangent function and multi-valued angle sums.

**Solution:**
**Answer:** Taking $\tan$ on both sides of $\alpha + \beta = \gamma$ yields $\tan(\alpha + \beta) = \tan\gamma$, which only guarantees $\alpha + \beta = \gamma + n\pi$ ($n \in \mathbb{Z}$), not strictly $\alpha + \beta = \gamma$. Thus spurious solutions that satisfy the shifted branch are introduced.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rational-itf-equations, root-rejection]
- **Source:** lesson-notes

**Front:** Find all valid real solutions to $\tan^{-1}\left(\frac{2x + 1}{x + 1}\right) + \tan^{-1}\left(\frac{2x - 1}{x - 1}\right) = 2\tan^{-1}(x + 1)$.

**Hint:** Take $\tan$ on both sides to derive a cubic polynomial equation, then test candidate roots for sign consistency.

**Solution:**
**Answer:** 
1. Applying $\tan$ addition gives $(x^2 - 2)(2x + 1) = 0$ along with $x = 0$.
2. Candidates are $x = 0, -\frac{1}{2}, \sqrt{2}, -\sqrt{2}$.
3. Testing $x = -\sqrt{2}$ makes LHS positive and RHS negative, so it is rejected.
4. Valid solutions are $x \in \left\{-\frac{1}{2}, 0, \sqrt{2}\right\}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domain-vs-range, itf-equations]
- **Source:** lesson-notes

**Front:** Compare how domain constraints and range constraints are used differently when solving an ITF equation.

**Hint:** One restricts the inputs where functions are alive; the other restricts the outputs or values of composite reductions.

**Solution:**
**Answer:** Domain constraints (e.g., $-1 \le x \le 1$ for arcsin) are applied *before* solving to ensure expressions are well-defined and to clamp variables. Range constraints (e.g., principal branches) are applied during simplification of composite terms like $\tan^{-1}(\tan\theta)$ to ensure correct quadrant placement.

---

## Card 18
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tan-inverse-difference, formulas]
- **Source:** lesson-notes

**Front:** State the standard identity for $\tan^{-1} x - \tan^{-1} y$ when $x > 0, y > 0$.

**Hint:** Replace $y$ with $-y$ in the addition formula.

**Solution:**
**Answer:** $\tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right)$ for $1 + xy > 0$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [arctan-graphs, asymptotic-behavior]
- **Asset:** assets/arctan-pi-axis.webp
- **Source:** lesson-notes

**Front:** What are the horizontal asymptotes of $y = \tan^{-1} x$ as $x \to \pm\infty$, and how do they restrict the equation solutions?

**Hint:** Look at the bounds of the arctan function.

**Solution:**
**Answer:** The horizontal asymptotes are $y = \frac{\pi}{2}$ as $x \to +\infty$ and $y = -\frac{\pi}{2}$ as $x \to -\infty$, meaning any equation forcing $\tan^{-1} x$ outside $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ has no solution.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, itf-equations]
- **Source:** quiz-bank

**Front:** If $\tan^{-1}(2x) + \tan^{-1}(3x) = \frac{\pi}{4}$, which of the candidate roots $x = -1$ or $x = \frac{1}{6}$ is rejected, and why?

**Hint:** Evaluate the sum of inverse tangents at each candidate value.

**Solution:**
**Answer:** 
1. Substituting $x = -1$ gives $\tan^{-1}(-2) + \tan^{-1}(-3)$, which is negative and cannot equal $\frac{\pi}{4}$.
2. Thus $x = -1$ is extraneous and rejected, leaving only $x = \frac{1}{6}$ as the valid solution.
