---
deckId: "jee-mathematics-trigonometric-equations-change-of-variable-and-boundedness-techniques-deck-02"
lessonId: "jee-mathematics-trigonometric-equations-change-of-variable-and-boundedness-techniques"
title: "Change of Variable and Boundedness Techniques - Deck 2"
subject: "Mathematics"
chapter: "Trigonometric Equations"
description: "Advanced boundedness, multi-variable constraints, LCM-based common AP solutions, and exponential-trigonometric equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [ap-intersection, lcm, common-solutions]
- **Source:** lesson notes Type 6 theory and Example 6 introduction

**Front:** When two trigonometric equations yield two separate Arithmetic Progressions (APs) of solutions, how do you find the general solution satisfying both simultaneously?

**Hint:** Think about periodicity and the least common multiple of common differences.

**Solution:**
**Answer:** Find the first common term between the two APs, and use the Least Common Multiple (LCM) of their common differences as the new common difference.

---

## Card 2
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [exponential-trigonometric, bounding, constraints]
- **Source:** lesson notes Example 7 introduction

**Front:** In exponential trigonometric equations of the form $(f(x))^{g(x)} = 2$, what two core quantities must be bounded simultaneously?

**Hint:** Look at both the base expression and the exponent expression.

**Solution:**
**Answer:** The base function $f(x)$ (constrained by auxiliary bounds) and the exponent function $g(x)$ (constrained by sine/cosine bounds).

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [ap-lcm, common-difference, formula]
- **Source:** lesson notes Example 6 step 4

**Front:** Given two APs with common differences $d_1$ and $d_2$ containing angle multiples of $\pi$, what is the formula for the common difference $d$ of their intersection AP?

**Hint:** Use the rational ratio of coefficient multipliers.

**Solution:**
**Answer:** $d = \text{LCM}(d_1, d_2)$. When $d_1 = a\pi$ and $d_2 = b\pi$ for rational numbers $a, b$, $d = \frac{\text{LCM}(\text{numerators})}{\text{HCF}(\text{denominators})}\pi$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [completing-the-square, minimum-value, square-root]
- **Source:** lesson notes Example 8 step 2

**Front:** What is the minimum value of the quadratic expression $y^2 - y + \dfrac{1}{2}$ obtained by completing the square?

**Hint:** Write it in vertex form $(y - h)^2 + k$.

**Solution:**
**Answer:** Completing the square gives $\left(y - \frac{1}{2}\right)^2 + \frac{1}{4}$, so the minimum value is $\frac{1}{4}$ (when $y = \frac{1}{2}$).

---

## Card 5
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [completing-the-square, minimum-value, quadratic]
- **Source:** lesson notes Quick Check 3 explanation

**Front:** What is the minimum value of the quadratic expression $y^2 - 2y + \dfrac{10}{9}$?

**Hint:** Express in the form $(y - 1)^2 + k$.

**Solution:**
**Answer:** Completing the square gives $(y - 1)^2 + \frac{1}{9}$, so the minimum value is $\frac{1}{9}$ (when $y = 1$).

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [lc-ap-derivation, common-solutions]
- **Source:** lesson notes Example 6 step 3 and 4

**Front:** Derive the intersection AP for $x = 2k\pi$ ($k \in I$) and $x = \dfrac{2\pi}{5} + \dfrac{8m\pi}{5}$ ($m \in I$).

**Hint:** List the first few terms of both series and identify the first match and the gap.

**Solution:**
**Answer:**
1. Series 1: $2\pi, 4\pi, 6\pi, 8\pi, 10\pi, \dots$ (difference $2\pi$).
2. Series 2: $\frac{2\pi}{5}, 2\pi, \frac{18\pi}{5}, \frac{26\pi}{5}, \frac{34\pi}{5}, 10\pi, \dots$ (difference $\frac{8\pi}{5}$).
3. First common term is $2\pi$. Common difference is $\text{LCM}\left(2\pi, \frac{8\pi}{5}\right) = \frac{40\pi}{5} = 8\pi$.
4. General intersection: $x = 2\pi + 8n\pi = 2(4n + 1)\pi$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [exponential-derivation, boundedness, case-analysis]
- **Source:** lesson notes Example 7 step 1 and 2

**Front:** Outline the logical steps to solve $(\sin x + \cos x)^{1 + \sin 2x} = 2$ by analyzing the maximum possible values of base and exponent.

**Hint:** Base is $\le \sqrt{2}$ and exponent is $\le 2$.

**Solution:**
**Answer:**
1. Base $b = \sin x + \cos x \le \sqrt{2}$; Exponent $e = 1 + \sin 2x \le 2$.
2. Maximum possible value of $b^e$ is $(\sqrt{2})^2 = 2$.
3. For equality to hold, both base and exponent must hit their maximums simultaneously: $b = \sqrt{2}$ and $e = 2$.
4. Solving $\sin x + \cos x = \sqrt{2}$ and $\sin 2x = 1$ yields $x = \frac{\pi}{4}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [advanced-equation, expansion, grouping]
- **Source:** lesson notes Example 6 step 1

**Front:** In solving $\sin x\left(\cos\frac{x}{4} - 2\sin x\right) + \left(1 + \sin\frac{x}{4} - 2\cos x\right)\cos x = 0$, what key trigonometric grouping simplifies the expression?

**Hint:** Expand brackets and combine terms into a sine addition formula and a Pythagorean sum.

**Solution:**
**Answer:** Grouping terms into $\left(\sin x \cos\frac{x}{4} + \cos x \sin\frac{x}{4}\right)$ to form $\sin\left(\frac{5x}{4}\right)$, and $-2(\sin^2 x + \cos^2 x)$ to form $-2$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [domain-restriction, interval, exponential]
- **Source:** lesson notes Example 7 Case 2 explanation

**Front:** When solving $(\sin x + \cos x)^{1 + \sin 2x} = 2$ specifically for the interval $x \in [0, \pi]$, why is the negative base case ($\sin x + \cos x = -\sqrt{2}$) rejected?

**Hint:** Check the sign of $\sin x$ in the interval $[0, \pi]$.

**Solution:**
**Answer:** For $x \in [0, \pi]$, $\sin x \ge 0$ and $\cos x$ takes both signs, but $\sin x + \cos x = -\sqrt{2}$ requires $x = 2n\pi + \frac{5\pi}{4}$, none of which fall within $[0, \pi]$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [two-variable-inequality, exponential, square-root]
- **Source:** lesson notes Example 8 step 3 and 4

**Front:** How do you establish the minimum product value of $2^{\dfrac{1}{\cos^2 x}} \sqrt{y^2 - y + \dfrac{1}{2}}$ to solve the inequality $\le 1$?

**Hint:** Bound each factor independently using $0 < \cos^2 x \le 1$ and completing the square.

**Solution:**
**Answer:** 
1. Since $\cos^2 x \le 1$, $\dfrac{1}{\cos^2 x} \ge 1 \implies 2^{\frac{1}{\cos^2 x}} \ge 2$.
2. $\sqrt{y^2 - y + \frac{1}{2}} = \sqrt{(y - \frac{1}{2})^2 + \frac{1}{4}} \ge \frac{1}{2}$.
3. Product $\ge 2 \times \frac{1}{2} = 1$. Since the inequality requires $\le 1$, both factors must equal their minimums simultaneously.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ap-comparison, step-size]
- **Source:** lesson notes Type 6 introduction vs standard equations

**Front:** Compare the approach of solving a single trigonometric equation versus finding the intersection of two separate trigonometric equations (like Example 6).

**Hint:** Consider whether simple algebraic inversion works or if set intersection of solution sets is required.

**Solution:**
**Answer:** A single equation is solved by direct algebraic inversion into a standard general solution. Intersecting two equations requires generating the infinite set of solutions for each as an AP and finding their common intersection using LCM.

---

## Card 12
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [boundedness-comparison, single-vs-multi-variable]
- **Source:** lesson notes single vs multi-variable boundedness comparison

**Front:** How does applying boundedness differ between single-variable high-power equations (like $\cos^{50} x - \sin^{50} x = 1$) and multi-variable equations (like $\sin x + \sin y = 2$)?

**Hint:** Think about whether the bounds apply to the same variable or independent variables.

**Solution:**
**Answer:** In single-variable equations, boundedness forces a variable to satisfy multiple conditions at the same angle simultaneously. In multi-variable equations, boundedness forces independent variables to hit their individual extreme values separately.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [ap-trap, lcm-error, common-solutions]
- **Source:** lesson notes common mistakes section 3

**Front:** **JEE Trap:** When intersecting two APs of solutions with common differences $d_1 = 2\pi$ and $d_2 = \frac{8\pi}{5}$, a student incorrectly takes their sum $2\pi + \frac{8\pi}{5}$ as the new common difference. What is the correct operation?

**Hint:** Common difference of a combined periodic set of solutions is determined by the least common multiple, not addition.

**Solution:**
**Answer:** The correct common difference is $\text{LCM}\left(2\pi, \frac{8\pi}{5}\right) = 8\pi$, not their sum. Taking the sum creates an incorrect, excessively large step size that misses intermediate common solutions.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain-trap, inequality, reciprocal]
- **Source:** lesson notes Example 8 step 3

**Front:** **JEE Trap:** When bounding $0 < \cos^2 x \le 1$, a student concludes that $\dfrac{1}{\cos^2 x} \le 1$. Where is the error?

**Hint:** What happens to inequality direction when you take the reciprocal of positive numbers?

**Solution:**
**Answer:** Taking the reciprocal of an inequality reverses the direction. Since $0 < \cos^2 x \le 1$, taking reciprocals gives $\dfrac{1}{\cos^2 x} \ge 1$, not $\le 1$.

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [visual, periodicity, ap-intersection]
- **Source:** lesson notes Type 6 AP visualization concept

**Front:** Conceptually, what does taking the Least Common Multiple (LCM) of two periodic angle intervals represent on a number line of solutions?

**Hint:** Think of two overlapping repeating patterns of ticks.

**Solution:**
**Answer:** It represents the exact period at which the periodic ticks of both solution sets align with each other again, forming a new periodic sequence (sub-lattice).

---

## Card 16
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, ap-lcm, trigonometric-equation]
- **Source:** lesson notes quiz sub-5

**Front:** **Quick Quiz:** If $\sin\left(\frac{5x}{4}\right) = 1$ and $\cos x = 1$, what is the common difference of the intersection AP?

**Hint:** Compute $\text{LCM}\left(\frac{8\pi}{5}, 2\pi\right)$.

**Solution:**
**Answer:** The common difference for $\sin\left(\frac{5x}{4}\right) = 1$ is $\frac{8\pi}{5}$, and for $\cos x = 1$ is $2\pi$. Their LCM is $\text{LCM}\left(2\pi, \frac{8\pi}{5}\right) = 8\pi$.

---

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, multi-variable, boundedness]
- **Source:** lesson notes Example 3

**Front:** **Quick Quiz:** If $\sin x + \sin y = 2$ for real $x, y$, what are the general solutions for $x$ and $y$?

**Hint:** Force each sine term to equal $1$.

**Solution:**
**Answer:** $x = (4n + 1)\frac{\pi}{2}$ and $y = (4m + 1)\frac{\pi}{2}$ for independent integers $n, m \in I$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-mcq, inequality, exponential]
- **Source:** lesson notes Quick Check 3

**Front:** **Quick Quiz:** If $3^{\dfrac{1}{\sin^2 x}} \sqrt{y^2 - 2y + \dfrac{10}{9}} \le 1$, what are the values of $x$ and $y$?

**Hint:** Find the minimum value of each factor and set their product equal to $1$.

**Solution:**
**Answer:** Minimum of the exponential factor is $3$ (when $\sin^2 x = 1$) and minimum of the square root is $\frac{1}{3}$ (when $y = 1$). Their product is $3 \times \frac{1}{3} = 1$, yielding $x = (2n + 1)\frac{\pi}{2}$ ($n \in I$) and $y = 1$.

---

## Card 19
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [summary, substitution, table]
- **Source:** lesson notes Quick Formula Summary table

**Front:** Summary Table Check: When substituting $t = \sin x + \cos x$, what is the exact formula for $\sin x \cos x$ and the valid range of $t$?

**Hint:** Recall Card 4 and Card 6 from Deck 1.

**Solution:**
**Answer:** $\sin x \cos x = \dfrac{t^2 - 1}{2}$ with domain $t \in [-\sqrt{2}, \sqrt{2}]$.

---

## Card 20
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [summary, boundedness, table]
- **Source:** lesson notes Quick Formula Summary table

**Front:** Summary Table Check: What is the general solution for $\theta$ when $\cos\theta = 1$?

**Hint:** Unit circle angle for $x$-coordinate equal to $1$.

**Solution:**
**Answer:** $\theta = 2n\pi$, where $n \in I$.
