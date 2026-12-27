---
deckId: "jee-mathematics-trigonometric-equations-factorisation-and-quadratic-reduction-methods-deck-01"
lessonId: "jee-mathematics-trigonometric-equations-factorisation-and-quadratic-reduction-methods"
title: "Factorisation and Quadratic Reduction Methods - Deck 1"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Core flashcards covering factorisation, quadratic reduction in sin and cos, domain restrictions, homogeneous equations, and quiz-derived practice."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, factorisation, general-solution]
- **Source:** lesson-intro
- **Asset:** assets/unit-circle-angles.webp

**Front:** What is the fundamental objective when solving a trigonometric equation like $\cos 2x - 4\sin x = 1$?
**Hint:** Think about periodic functions and how multiple trigonometric ratios are combined into a single standard form.
**Solution:**
**Answer:** The goal is to capture all infinitely many solutions in a compact general solution or list specific principal solutions in $[0, 2\pi)$ by breaking down mixed ratios using algebraic techniques like factorisation and quadratic reduction.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, standard-solutions, sine]
- **Source:** lesson-intro

**Front:** What is the general solution of the standard trigonometric equation $\sin \theta = 0$?
**Hint:** Consider where the sine coordinate vanishes on the unit circle.
**Solution:**
**Answer:** $\theta = n\pi$, where $n \in I$ (the set of integers).

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, standard-solutions, cosine]
- **Source:** lesson-intro

**Front:** What is the general solution of the standard trigonometric equation $\cos \theta = 0$?
**Hint:** Consider odd multiples of right angles on the unit circle.
**Solution:**
**Answer:** $\theta = (2n + 1)\frac{\pi}{2}$, where $n \in I$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, standard-solutions, general-solution]
- **Source:** lesson-intro

**Front:** State the general solution for the trigonometric equation $\sin \theta = \sin \alpha$, specifying the range of principal angle $\alpha$.
**Hint:** Sine takes the same value in the first and second quadrants, incorporating alternating signs.
**Solution:**
**Answer:** $\theta = n\pi + (-1)^n \alpha$, where $n \in I$ and $\alpha \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, standard-solutions, cosine]
- **Source:** lesson-intro

**Front:** State the general solution for the trigonometric equation $\cos \theta = \cos \alpha$, specifying the range of principal angle $\alpha$.
**Hint:** Cosine is symmetric across the x-axis, yielding positive and negative branches.
**Solution:**
**Answer:** $\theta = 2n\pi \pm \alpha$, where $n \in I$ and $\alpha \in [0, \pi]$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, standard-solutions, tangent]
- **Source:** lesson-intro

**Front:** State the general solution for the trigonometric equation $\tan \theta = \tan \alpha$, specifying the range of principal angle $\alpha$.
**Hint:** Tangent has a period of $\pi$.
**Solution:**
**Answer:** $\theta = n\pi + \alpha$, where $n \in I$ and $\alpha \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, factorisation, common-mistakes]
- **Source:** type-1a-factorisation

**Front:** Why is cancelling a variable factor such as $(1 + \cos x)$ from both sides of a trigonometric equation strictly forbidden?
**Hint:** Think about what value makes the cancelled factor zero.
**Solution:**
**Answer:** Cancelling $(1 + \cos x)$ assumes $1 + \cos x \neq 0$ and silently discards all solutions where $\cos x = -1$. Instead, bring all terms to one side and factorise: $A(x)B(x) = 0$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, factorisation, problem-solving]
- **Source:** example-1

**Front:** What is the first algebraic step when solving $(2\sin x - \cos x)(1 + \cos x) = \sin^2 x$ by factorisation?
**Hint:** Express $\sin^2 x$ in terms of cosine.
**Solution:**
**Answer:** Rewrite $\sin^2 x = 1 - \cos^2 x = (1 - \cos x)(1 + \cos x)$, move it to the left-hand side, and factor out the common term $(1 + \cos x)$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, factorisation, solutions]
- **Source:** example-1, quiz-q1

**Front:** Find all solutions in $[0, 2\pi)$ for the equation $(2\sin x - \cos x)(1 + \cos x) = \sin^2 x$.
**Hint:** Factorise into $(1 + \cos x)(2\sin x - 1) = 0$ and solve each factor independently.
**Solution:**
**Answer:** The factors give $\cos x = -1 \implies x = \pi$, and $\sin x = \frac{1}{2} \implies x = \frac{\pi}{6}, \frac{5\pi}{6}$. Thus there are $3$ solutions: $\frac{\pi}{6}, \frac{5\pi}{6}, \pi$.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [trigonometric-equations, quadratic-reduction, methodology]
- **Source:** type-1b-quadratic-reduction

**Front:** What is the core strategy of quadratic reduction when solving a trigonometric equation mixing a linear term in $\cos x$ and $\sin^2 x$?
**Hint:** Use Pythagorean identities to unify the trigonometric ratios.
**Solution:**
**Answer:** Substitute $\sin^2 x = 1 - \cos^2 x$ so the entire equation becomes a quadratic polynomial in $\cos x$ of the form $a t^2 + bt + c = 0$.

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, quadratic-reduction, range-filter]
- **Source:** example-2

**Front:** When solving $6 - 10\cos x = 3\sin^2 x$, we obtain the quadratic $3\cos^2 x - 10\cos x + 3 = 0$, yielding roots $\cos x = \frac{1}{3}$ and $\cos x = 3$. Why is $\cos x = 3$ rejected?
**Hint:** Recall the fundamental real range bounds of sine and cosine functions.
**Solution:**
**Answer:** Since $-1 \le \cos x \le 1$ for all real $x$, the value $\cos x = 3$ is outside the valid range and must be rejected as an extraneous root.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, quadratic-reduction, general-solution]
- **Source:** example-2, quiz-q2

**Front:** What is the general solution of the quadratic reduction equation $6 - 10\cos x = 3\sin^2 x$?
**Hint:** Solve $3\cos^2 x - 10\cos x + 3 = 0$ after substituting $\sin^2 x = 1 - \cos^2 x$.
**Solution:**
**Answer:** Valid root is $\cos x = \frac{1}{3}$, giving general solution $x = 2n\pi \pm \cos^{-1}\left(\frac{1}{3}\right)$, where $n \in I$.

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, quadratic-reduction, interval-solutions]
- **Source:** example-3, quiz-q3

**Front:** Find all values of $\theta$ in the interval $[0, 2\pi]$ satisfying $\sin^2 \theta - \cos \theta = \frac{1}{4}$.
**Hint:** Convert to quadratic in $\cos\theta$: $4\cos^2 \theta + 4\cos \theta - 3 = 0$.
**Solution:**
**Answer:** Factorising gives $(2\cos \theta - 1)(2\cos \theta + 3) = 0$. Rejecting $\cos\theta = -\frac{3}{2}$, we get $\cos\theta = \frac{1}{2}$, yielding $\theta = \frac{\pi}{3}, \frac{5\pi}{3}$.

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, domain-check, extraneous-roots]
- **Source:** example-4, quiz-q5

**Front:** When solving $\tan x + \sec x = 2\cos x$, we obtain candidate roots $\sin x = -1$ and $\sin x = \frac{1}{2}$. Why must $\sin x = -1$ (giving $x = \frac{3\pi}{2}$) be rejected in $[0, 2\pi]$?
**Hint:** Check the denominators in $\tan x$ and $\sec x$.
**Solution:**
**Answer:** At $x = \frac{3\pi}{2}$, $\cos x = 0$, making $\tan x = \frac{\sin x}{\cos x}$ and $\sec x = \frac{1}{\cos x}$ undefined. Thus $x = \frac{3\pi}{2}$ is an extraneous root.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, domain-check, solutions-count]
- **Source:** example-4, quiz-q5

**Front:** How many valid solutions does the equation $\tan x + \sec x = 2\cos x$ possess in the interval $[0, 2\pi]$?
**Hint:** Clear denominators to get $2\sin^2 x + \sin x - 1 = 0$, test valid sine values against domain restrictions.
**Solution:**
**Answer:** Valid sine root is $\sin x = \frac{1}{2}$, yielding $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$. Hence there are exactly $2$ valid solutions.

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, gp-cubic, factorisation]
- **Source:** example-5, quiz-q4

**Front:** If $\sin\theta$, $\cos\theta$, and $\frac{1}{6}\tan\theta$ form a geometric progression, what cubic equation in $\cos\theta$ is formed?
**Hint:** Use the G.P. property $b^2 = ac$ and substitute $\tan\theta = \frac{\sin\theta}{\cos\theta}$.
**Solution:**
**Answer:** $\cos^2\theta = \sin\theta \cdot \frac{1}{6}\tan\theta = \frac{\sin^2\theta}{6\cos\theta} \implies 6\cos^3\theta = 1 - \cos^2\theta \implies 6\cos^3\theta + \cos^2\theta - 1 = 0$.

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, gp-cubic, general-solution]
- **Source:** example-5, quiz-q4

**Front:** What is the general solution for $\theta$ if $\sin\theta$, $\cos\theta$, and $\frac{1}{6}\tan\theta$ are in G.P.?
**Hint:** Factorise $6\cos^3\theta + \cos^2\theta - 1 = 0$ as $(2\cos\theta - 1)(3\cos^2\theta + 2\cos\theta + 1) = 0$.
**Solution:**
**Answer:** The quadratic factor has negative discriminant ($\Delta = -8$), leaving only $2\cos\theta - 1 = 0 \implies \cos\theta = \frac{1}{2}$, giving $\theta = 2n\pi \pm \frac{\pi}{3}$, $n \in I$.

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, homogeneous-equations, reduction]
- **Source:** homogeneous-equations

**Front:** What defines a homogeneous trigonometric equation of degree $2$ in $\sin x$ and $\cos x$, and how do you solve it when the right-hand side is a nonzero constant $d$?
**Hint:** Use the Pythagorean identity $1 = \sin^2 x + \cos^2 x$ to scale the constant term.
**Solution:**
**Answer:** It has terms like $a\sin^2 x + b\sin x\cos x + c\cos^2 x = d$. Replace $d$ with $d(\sin^2 x + \cos^2 x)$, test $\cos x = 0$ separately, and divide by $\cos^2 x$ to convert into a quadratic in $\tan x$.

## Card 19
- **Type:** application
- **Difficulty:** hard
- **Tags:** [trigonometric-equations, homogeneous-equations, general-solution]
- **Source:** example-6, quiz-q6

**Front:** Find the general solution of the homogeneous equation $5\sin^2 x - 7\sin x\cos x + 16\cos^2 x = 4$.
**Hint:** Homogenise RHS to $4(\sin^2 x + \cos^2 x)$ to get $\tan^2 x - 7\tan x + 12 = 0$.
**Solution:**
**Answer:** Factorising gives $(\tan x - 3)(\tan x - 4) = 0$, leading to general solution $x = n\pi + \tan^{-1} 3$ or $x = n\pi + \tan^{-1} 4$, where $n \in I$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [trigonometric-equations, self-test, review]
- **Source:** quiz-review

**Front:** Summarize the key verification steps required after solving any complex trigonometric equation involving denominators or squares.
**Hint:** Think about domain restrictions and range bounds.
**Solution:**
**Answer:** 1. Check domain validity for $\tan, \cot, \sec, \csc$ (exclude where denominators vanish). 2. Enforce $-1 \le \sin x, \cos x \le 1$. 3. Verify general solutions against specific interval constraints.
