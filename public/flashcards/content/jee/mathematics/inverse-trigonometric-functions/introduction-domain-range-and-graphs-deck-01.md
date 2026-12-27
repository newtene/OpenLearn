---
deckId: "jee-mathematics-inverse-trigonometric-functions-introduction-domain-range-and-graphs-deck-01"
lessonId: "jee-mathematics-inverse-trigonometric-functions-introduction-domain-range-and-graphs"
title: "Introduction Domain Range and Graphs of Inverse Trigonometric Functions Deck 1"
subject: "Mathematics"
chapter: "Inverse Trigonometric Functions"
description: "Covers the fundamental definitions, restrictiveness of trigonometric functions for invertibility, principal value branches, and fundamental domain-range characteristics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, definition, invertibility]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the fundamental reason why standard trigonometric functions like $\sin x$ or $\cos x$ are not invertible over their entire natural domain $\mathbb{R}$?

**Hint:**
Think about the behavior of periodic functions where multiple inputs yield the exact same output value.

**Solution:**
**Answer:**
1. Standard trigonometric functions are periodic and many-one over $\mathbb{R}$ (infinitely many angles map to the same ratio).
2. A function must be one-one (injective) and onto (bijective) to have a unique inverse.
3. Without restricting the domain, the inverse relation would fail the definition of a function because one input ratio would map to infinitely many outputs.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, notation, domain]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the exact domain and principal value range of the inverse sine function $y = \sin^{-1} x$ ($\arcsin x$)?

**Hint:**
Recall the restricted interval of the sine function chosen to make it bijective.

**Solution:**
**Answer:**
1. **Domain:** $[-1, 1]$ (i.e., $|x| \le 1$).
2. **Range:** $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
3. The restricted sine function $f: \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$ is strictly increasing and bijective.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, notation, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the exact domain and principal value range of the inverse cosine function $y = \cos^{-1} x$ ($\arccos x$)?

**Hint:**
Consider the interval chosen for cosine starting from $0$ where it is strictly monotonic.

**Solution:**
**Answer:**
1. **Domain:** $[-1, 1]$ (i.e., $|x| \le 1$).
2. **Range:** $[0, \pi]$.
3. The restricted cosine function $f: [0, \pi] \to [-1, 1]$ is strictly decreasing and bijective.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, notation, notation-warning]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Does the notation $\sin^{-1} x$ mean the reciprocal $(\sin x)^{-1} = \frac{1}{\sin x}$? Explain briefly.

**Hint:**
Distinguish between algebraic exponents and inverse function notation in trigonometry.

**Solution:**
**Answer:**
1. **No**, $\sin^{-1} x$ is **not** the reciprocal $\frac{1}{\sin x}$.
2. The superscript $-1$ denotes the *inverse function* (the angle whose sine is $x$), whereas the reciprocal $\frac{1}{\sin x}$ is equal to $\operatorname{cosec} x$.
3. Exponentiation of trigonometric ratios is written as $(\sin x)^{-1}$ or $\sin^n x$ (for $n \neq -1$).

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, monotonicity, graphs]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Compare the monotonicity (increasing or decreasing nature) of $y = \sin^{-1} x$ and $y = \cos^{-1} x$ on their common domain $[-1, 1]$.

**Hint:**
Look at how the angle changes as $x$ increases from $-1$ to $1$ in each graph.

**Solution:**
**Answer:**
1. $y = \sin^{-1} x$ is **strictly increasing** on $[-1, 1]$, going from $-\frac{\pi}{2}$ at $x = -1$ to $\frac{\pi}{2}$ at $x = 1$.
2. $y = \cos^{-1} x$ is **strictly decreasing** on $[-1, 1]$, going from $\pi$ at $x = -1$ to $0$ at $x = 1$.
3. This difference arises because cosine decreases from $1$ to $-1$ over $[0, \pi]$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, tangent, domain-range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What are the domain and principal value range of $y = \tan^{-1} x$ ($\arctan x$)?

**Hint:**
Recall where the tangent function is continuous and bijective before inversion.

**Solution:**
**Answer:**
1. **Domain:** $\mathbb{R}$ (all real numbers, $(-\infty, \infty)$).
2. **Range:** $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ (open interval).
3. As $x \to \pm\infty$, $\tan^{-1} x$ approaches the horizontal asymptotes $\pm\frac{\pi}{2}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, cotangent, domain-range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What are the domain and principal value range of $y = \cot^{-1} x$ ($\operatorname{arccot} x$)?

**Hint:**
Check the principal range chosen to avoid a jump discontinuity at $x = 0$.

**Solution:**
**Answer:**
1. **Domain:** $\mathbb{R}$ (all real numbers, $(-\infty, \infty)$).
2. **Range:** $(0, \pi)$ (open interval).
3. As $x \to \infty$, $\cot^{-1} x \to 0$; as $x \to -\infty$, $\cot^{-1} x \to \pi$.

---

## Card 8
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, range, comparison]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Why does the principal range of $\cot^{-1} x$ use $(0, \pi)$ instead of $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ unlike $\tan^{-1} x$?

**Hint:**
Consider continuity and monotonicity across the entire real line for cotangent versus tangent.

**Solution:**
**Answer:**
1. Cotangent is defined as $\frac{\cos x}{\sin x}$, which is periodic with period $\pi$ and continuous on $(0, \pi)$.
2. Choosing $(0, \pi)$ keeps $\cot x$ strictly monotonic (decreasing) and avoids crossing vertical asymptotes where $\sin x = 0$ ($x = 0, \pi$).
3. It also ensures smooth, continuous behavior across all real inputs without jump discontinuities.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, secant, cosecant, domain]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What are the domains of $\sec^{-1} x$ and $\operatorname{cosec}^{-1} x$?

**Hint:**
Relate secant and cosecant to cosine and sine values.

**Solution:**
**Answer:**
1. Since $\sec x = \frac{1}{\cos x}$ and $|\cos x| \le 1$, we must have $|\sec x| \ge 1$.
2. **Domain of $\sec^{-1} x$:** $(-\infty, -1] \cup [1, \infty)$ (i.e., $|x| \ge 1$).
3. **Domain of $\operatorname{cosec}^{-1} x$:** $(-\infty, -1] \cup [1, \infty)$ (i.e., $|x| \ge 1$).

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, secant, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the principal value range of $y = \sec^{-1} x$?

**Hint:**
Start with the restricted domain of $\cos x$, $[0, \pi]$, and exclude the angle where $\cos x = 0$.

**Solution:**
**Answer:**
1. **Range:** $[0, \pi] - \left\{\frac{\pi}{2}\right\}$ or $\left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$.
2. $\frac{\pi}{2}$ is excluded because $\sec\left(\frac{\pi}{2}\right)$ is undefined (division by zero).

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, cosecant, range]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the principal value range of $y = \operatorname{cosec}^{-1} x$?

**Hint:**
Start with the restricted domain of $\sin x$, $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, and exclude the angle where $\sin x = 0$.

**Solution:**
**Answer:**
1. **Range:** $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$ or $\left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right]$.
2. $0$ is excluded because $\operatorname{cosec}(0)$ is undefined (division by zero).

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, principal-values, negative-inputs]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Evaluate $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$ step by step using the principal value branch.

**Hint:**
Find the acute angle whose sine is $\frac{\sqrt{3}}{2}$ and place it in the correct quadrant for negative inputs.

**Solution:**
**Answer:**
1. Let $\theta = \sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$, where $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. We know $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$.
3. Using $\sin(-\theta) = -\sin\theta$, we get $\sin\left(-\frac{\pi}{3}\right) = -\frac{\sqrt{3}}{2}$.
4. Since $-\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right) = -\frac{\pi}{3}$.

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, principal-values, obtuse-angles]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Evaluate $\cos^{-1}\left(-\frac{1}{2}\right)$ step by step using the principal value branch.

**Hint:**
Remember that $\cos^{-1} x$ for negative $x$ lies in the second quadrant ($[0, \pi]$).

**Solution:**
**Answer:**
1. Let $\theta = \cos^{-1}\left(-\frac{1}{2}\right)$, where $\theta \in [0, \pi]$.
2. We know $\cos\left(\frac{\pi}{3}\right) = \frac{1}{2}$.
3. Using $\cos(\pi - \theta) = -\cos\theta$, we get $\cos\left(\pi - \frac{\pi}{3}\right) = \cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}$.
4. Since $\frac{2\pi}{3} \in [0, \pi]$, $\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, traps, quadrants]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
**JEE Trap:** A student evaluates $\cos^{-1}\left(-\frac{1}{2}\right)$ as $-\frac{\pi}{3}$ because $\cos\left(-\frac{\pi}{3}\right) = \frac{1}{2}$ and cosine is even. Why is this incorrect?

**Hint:**
Check whether $-\frac{\pi}{3}$ lies within the principal value range of $\cos^{-1} x$.

**Solution:**
**Answer:**
1. The principal value range of $\cos^{-1} x$ is $[0, \pi]$.
2. The angle $-\frac{\pi}{3}$ lies in the IVth quadrant, which is outside $[0, \pi]$.
3. $\cos^{-1} x$ for negative inputs must always yield an obtuse angle in the IInd quadrant ($[\frac{\pi}{2}, \pi]$), giving $\frac{2\pi}{3}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, evaluation, combination]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Evaluate the combined expression: $\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$.

**Hint:**
Evaluate each inverse trigonometric term individually within its principal branch and sum them up.

**Solution:**
**Answer:**
1. First term: $\tan^{-1}(1) = \frac{\pi}{4}$.
2. Second term: $\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$.
3. Third term: $\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$.
4. Sum: $\frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, domain, inequalities]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the domain of the function $f(x) = \sin^{-1}\left(\frac{x - 3}{2}\right) + \log_{10}(4 - x)$.

**Hint:**
Set up simultaneous inequalities for the argument of $\sin^{-1}$ to be in $[-1, 1]$ and the log argument to be $> 0$.

**Solution:**
**Answer:**
1. For $\sin^{-1}\left(\frac{x - 3}{2}\right)$: $-1 \le \frac{x - 3}{2} \le 1 \implies -2 \le x - 3 \le 2 \implies 1 \le x \le 5$.
2. For $\log_{10}(4 - x)$: $4 - x > 0 \implies x < 4$.
3. Intersection: $[1, 5] \cap (-\infty, 4) = [1, 4)$.

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [inverse-trigonometric-functions, domain, modulus]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Find the domain of $f(x) = \sin^{-1}(|x - 1| - 2)$.

**Hint:**
Apply the $[-1, 1]$ constraint to the argument, isolate $|x - 1|$, and split into union intervals.

**Solution:**
**Answer:**
1. Argument constraint: $-1 \le |x - 1| - 2 \le 1$.
2. Add $2$: $1 \le |x - 1| \le 3$.
3. Split modulus inequality: $x - 1 \in [-3, -1] \cup [1, 3]$.
4. Add $1$: $x \in [-2, 0] \cup [4, 5]$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [inverse-trigonometric-functions, graphs, reflection]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
How is the graph of any inverse trigonometric function $y = f^{-1}(x)$ geometrically related to the graph of its restricted parent function $y = f(x)$?

**Hint:**
Think about symmetry transformations across a standard diagonal line in the Cartesian plane.

**Solution:**
**Answer:**
1. The graph of $y = f^{-1}(x)$ is the **mirror image (reflection)** of the graph of $y = f(x)$ across the line $y = x$.
2. Consequently, the domain and range of the function swap places in its inverse graph.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, quadrant-rules, summary]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
Summarize the five key quadrant rules regarding the sign of the input $x$ and the resulting principal angle.

**Hint:**
Classify the six ITFs into groups based on whether $x > 0$ or $x < 0$.

**Solution:**
**Answer:**
1. All ITFs represent angles.
2. For $x > 0$, all six ITFs lie in the Ist quadrant $\left(0, \frac{\pi}{2}\right]$.
3. For $x < 0$, $\sin^{-1}, \tan^{-1}, \operatorname{cosec}^{-1}$ lie in the IVth quadrant $\left[-\frac{\pi}{2}, 0\right)$.
4. For $x < 0$, $\cos^{-1}, \cot^{-1}, \sec^{-1}$ lie in the IInd quadrant $\left[\frac{\pi}{2}, \pi\right]$.
5. The IIIrd quadrant is **never** used in any ITF principal range.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [inverse-trigonometric-functions, quiz, self-test]
- **Source:** Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

**Front:**
What is the principal value of $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) + \operatorname{cosec}^{-1}(-\sqrt{2})$?

**Hint:**
Evaluate $\cos^{-1}$ in quadrant II and $\operatorname{cosec}^{-1}$ in quadrant IV, then combine them.

**Solution:**
**Answer:**
1. For $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) \in [0, \pi]$, since $\cos\left(\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}$, the angle is $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$.
2. For $\operatorname{cosec}^{-1}(-\sqrt{2}) \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, since $\operatorname{cosec}\left(\frac{\pi}{4}\right) = \sqrt{2}$, the angle is $-\frac{\pi}{4}$.
3. Sum: $\frac{5\pi}{6} - \frac{\pi}{4} = \frac{10\pi - 3\pi}{12} = \frac{7\pi}{12}$.
