---
deckId: "jee-mathematics-limits-limits-at-infinity-deck-02"
lessonId: "jee-mathematics-limits-limits-at-infinity"
title: "Limits at Infinity: Infinity Minus Infinity Forms and Unknown Constants"
subject: "Mathematics"
chapter: "Limits"
description: "Covers handling infinity minus infinity indeterminate forms, algebraic combination, common denominators, and finding unknown constants from finite limits at infinity."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** infinity-minus-infinity, indeterminate-forms, algebraic-manipulation
- **Source:** Limits at Infinity Lesson - Handling Infinity - Infinity Forms

**Front:**
What characterizes an **$\infty - \infty$ indeterminate form** in limits at infinity, and why can it not be evaluated by subtracting infinity from infinity?

**Hint:**
Think about whether subtraction rules apply when both terms grow unboundedly large.

**Solution:**
**Answer:** It occurs when two terms in an expression both grow toward $\infty$ as $x \to \infty$. It cannot be evaluated directly because $\infty$ is not a number, and the difference can evaluate to zero, any real number, or $\pm\infty$ depending on relative growth rates.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** workflow, common-denominator, infinity-minus-infinity
- **Source:** Limits at Infinity Lesson - Handling Infinity - Infinity Forms

**Front:**
What is the standard algebraic strategy for resolving an $\infty - \infty$ limit involving rational or algebraic fractions?

**Hint:**
Think about combining separate fractional terms into a single unified fraction before taking the limit.

**Solution:**
**Answer:** Combine the terms into a **single fraction using a common denominator**, expand and group like powers of $x$ in the numerator, and then divide by the highest power of $x$ in the denominator.

---

## Card 3
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** flowchart, workflow, algorithm
- **Source:** Limits at Infinity Lesson - Handling Infinity - Infinity Forms Workflow

**Front:**
According to the workflow diagram for $\infty - \infty$ limits, what must be done immediately after combining terms into a single fraction and grouping powers of $x$?

**Hint:**
Look at what step follows grouping numerator terms by powers of $x$.

**Solution:**
**Answer:** Divide every term in the numerator and denominator by the highest power of $x$ present in the denominator.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** polynomial-coefficients, finite-limits, unknown-constants
- **Source:** Limits at Infinity Lesson - Handling Infinity - Infinity Forms Workflow

**Front:**
In evaluating $\lim_{x \to \infty} \frac{x(1 - a) - b - \dots}{1 + \dots} = L$ (where $L$ is a finite number), why must the coefficient $(1 - a)$ of the leading positive power of $x$ in the numerator be strictly zero?

**Hint:**
Consider what happens to a term like $x(1 - a)$ as $x \to \infty$ if $1 - a \neq 0$.

**Solution:**
**Answer:** If $1 - a \neq 0$, then $x(1 - a)$ would grow without bound toward $\pm\infty$ as $x \to \infty$, making the entire limit infinite rather than equal to the finite number $L$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** unknown-constants, jee-level, infinity-minus-infinity
- **Source:** Limits at Infinity Lesson - Example 3

**Front:**
Find the values of $a$ and $b$ if $\lim_{x \to \infty} \left(\frac{x^3 + 1}{x^2 + 1} - (ax + b)\right) = 2$.

**Hint:**
Combine over common denominator $x^2 + 1$, expand numerator, divide by $x^2$, and set the $x$ coefficient to $0$.

**Solution:**
**Answer:** $a = 1, b = -2$. Combining and dividing by $x^2$ gives $\lim_{x \to \infty} \frac{x(1 - a) - b - \frac{a}{x} + \frac{1 - b}{x^2}}{1 + \frac{1}{x^2}} = 2$. Setting $1 - a = 0 \implies a = 1$, and evaluating the constant term $-b = 2 \implies b = -2$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** common-denominator, algebraic-expansion, unknown-constants
- **Source:** Limits at Infinity Lesson - Example 3 Step 1 & 2

**Front:**
When combining $\frac{x^3 + 1}{x^2 + 1} - (ax + b)$ into a single fraction, what is the exact numerator obtained after expanding $-(ax + b)(x^2 + 1)$ and grouping like powers of $x$?

**Hint:**
Expand $(ax + b)(x^2 + 1) = ax^3 + bx^2 + ax + b$ and subtract from $x^3 + 1$.

**Solution:**
**Answer:** $x^3(1 - a) - bx^2 - ax + (1 - b)$.

---

## Card 7
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, sign-errors, coefficient-matching
- **Source:** Limits at Infinity Lesson - Common Mistakes and JEE Traps

**Front:**
In Example 3, why is the coefficient of $x^2$ in the combined numerator equal to $-b$ rather than $+b$?

**Hint:**
Pay careful attention to the negative sign distributed across the entire linear term $-(ax + b)$ when multiplying by $(x^2 + 1)$.

**Solution:**
**Answer:** Because the subtraction distributes a negative sign over the entire expansion of $(ax + b)(x^2 + 1) = ax^3 + bx^2 + ax + b$, making the $x^2$ term $-bx^2$.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, sign-errors, constant-determination
- **Source:** Limits at Infinity Lesson - Common Mistakes and JEE Traps

**Front:**
Explain the common sign error made when determining the constant $b$ from $-b = 2$ in limit problems involving slant asymptotes.

**Hint:**
Check whether $-b = 2$ implies $b = 2$ or $b = -2$.

**Solution:**
**Answer:** Students often mistakenly equate $b = 2$ instead of solving $-b = 2 \implies b = -2$, failing to account for the leading negative sign on the $b$ term in the reduced numerator.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** unknown-constants, quick-check, infinity-minus-infinity
- **Source:** Limits at Infinity Lesson - Quick Check Question 3

**Front:**
If $\lim_{x \to \infty} \left(\frac{2x^3 + 3}{x^2 + 2} - (ax + b)\right) = 5$, find $a$ and $b$.

**Hint:**
Combine over $x^2 + 2$, divide numerator and denominator by $x^2$, and equate coefficients.

**Solution:**
**Answer:** $a = 2, b = -5$. The numerator grouping gives $x^3(2 - a) - bx^2 - 2ax + (3 - 2b)$. Setting $2 - a = 0 \implies a = 2$, and $-b = 5 \implies b = -5$.

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** slant-asymptote, rational-functions, geometric-interpretation
- **Source:** Limits at Infinity Lesson - Slant Asymptotes Connection

**Front:**
What geometric curve does the linear expression $y = ax + b$ represent when $\lim_{x \to \infty} [f(x) - (ax + b)] = 0$?

**Hint:**
Think of the line equation $y = mx + c$ in coordinate geometry.

**Solution:**
**Answer:** It represents a **slant asymptote** (or oblique asymptote) that the graph of $f(x)$ approaches as $x \to \infty$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** polynomial-division, slant-asymptote, limits-at-infinity
- **Source:** Limits at Infinity Lesson - Slant Asymptotes Connection

**Front:**
When can a rational function $\frac{P(x)}{Q(x)}$ have a slant asymptote $y = ax + b$ as $x \to \infty$?

**Hint:**
Compare the degree of the numerator $P(x)$ to the degree of the denominator $Q(x)$.

**Solution:**
**Answer:** When the degree of the numerator $P(x)$ is **exactly one greater** than the degree of the denominator $Q(x)$ ($\text{deg}(P) = \text{deg}(Q) + 1$).

---

## Card 12
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** polynomial-division, quotient-remainder, limits-at-infinity
- **Source:** Limits at Infinity Lesson - Slant Asymptotes Connection

**Front:**
If $P(x)$ is divided by $Q(x)$ yielding a quotient $ax + b$ and a remainder $R(x)$ where $\text{deg}(R) < \text{deg}(Q)$, what is $\lim_{x \to \infty} \left[\frac{P(x)}{Q(x)} - (ax + b)\right]$?

**Hint:**
Express $\frac{P(x)}{Q(x)} = ax + b + \frac{R(x)}{Q(x)}$ and take the limit as $x \to \infty$.

**Solution:**
**Answer:** It equals $0$, because $\frac{R(x)}{Q(x)} \to 0$ as $x \to \infty$ since the remainder degree is strictly less than the divisor degree.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** polynomial-division, slant-asymptote, limits-at-infinity
- **Source:** Limits at Infinity Lesson - Slant Asymptotes Connection

**Front:**
Find the slant asymptote of $f(x) = \frac{x^3 + 1}{x^2 + 1}$ as $x \to \infty$ using algebraic long division.

**Hint:**
Divide $x^3 + 1$ by $x^2 + 1$.

**Solution:**
**Answer:** $y = x - 1$. Performing long division: $\frac{x^3 + 1}{x^2 + 1} = x + \frac{-x + 1}{x^2 + 1}$, where the quotient $x - 1$ gives the slant asymptote line $y = x - 1$ (note $a = 1, b = -1$).

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** horizontal-asymptote, slant-asymptote, comparison
- **Source:** Limits at Infinity Lesson - Asymptote Comparison

**Front:**
Contrast the degree condition for a rational function to have a **horizontal asymptote** versus a **slant asymptote**.

**Hint:**
Look at degrees $m$ (numerator) and $n$ (denominator) for each case.

**Solution:**
**Answer:** A horizontal asymptote occurs when $m \le n$ (degrees are equal or numerator degree is smaller), whereas a slant asymptote occurs exclusively when $m = n + 1$ (numerator degree exceeds denominator degree by exactly 1).

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** square-root, rationalization, infinity-minus-infinity
- **Source:** Limits at Infinity Lesson - Radical Limits at Infinity

**Front:**
How do you evaluate limits at infinity involving square roots of polynomials in $\infty - \infty$ form, such as $\lim_{x \to \infty} (\sqrt{x^2 + ax} - x)$?

**Hint:**
Think of rationalizing the expression by multiplying and dividing by the conjugate sum $(\sqrt{x^2 + ax} + x)$.

**Solution:**
**Answer:** Multiply and divide by the conjugate expression $(\sqrt{x^2 + ax} + x)$, simplify the numerator using $(A-B)(A+B) = A^2 - B^2$, and then divide by $x$.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** radical-rationalization, limit-evaluation, infinity-minus-infinity
- **Source:** Limits at Infinity Lesson - Radical Limits at Infinity

**Front:**
Evaluate $\lim_{x \to \infty} (\sqrt{x^2 + 4x} - x)$.

**Hint:**
Multiply and divide by conjugate $\sqrt{x^2 + 4x} + x$, simplify numerator to $4x$, and divide by $x$.

**Solution:**
**Answer:** $2$. Conjugate multiplication gives $\frac{4x}{\sqrt{x^2 + 4x} + x}$. Dividing numerator and denominator by $x$ yields $\frac{4}{\sqrt{1 + \frac{4}{x}} + 1} = \frac{4}{1 + 1} = 2$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** radicals, absolute-value, domain-traps
- **Source:** Limits at Infinity Lesson - Radical Limits at Infinity

**Front:**
When dividing $\sqrt{x^2 + 4x}$ by $x$ for $x \to \infty$, why is $\frac{\sqrt{x^2 + 4x}}{x}$ equal to $\sqrt{1 + \frac{4}{x}}$ rather than $-\sqrt{1 + \frac{4}{x}}$?

**Hint:**
Recall that $\sqrt{x^2} = |x|$. What is $|x|$ when $x \to \infty$ ($x > 0$)?

**Solution:**
**Answer:** Because $\sqrt{x^2} = |x|$, and since $x \to \infty$ implies $x > 0$, we have $|x| = x$, so moving $x$ inside the square root gives $\sqrt{\frac{x^2 + 4x}{x^2}} = \sqrt{1 + \frac{4}{x}}$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-anchor, unknown-constants, jee-level
- **Source:** Limits at Infinity Lesson - Quiz Question 5 Rephrased

**Front:**
If $\lim_{x \to \infty} \left(\frac{x^3 + 1}{x^2 + 1} - (ax + b)\right) = 2$, what is the numerical value of the sum $a + b$?

**Hint:**
Recall from Example 3 that $a = 1$ and $b = -2$. Compute $a + b$.

**Solution:**
**Answer:** $-1$. Since $a = 1$ and $b = -2$, their sum is $1 + (-2) = -1$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-anchor, unknown-constants, jee-level
- **Source:** Limits at Infinity Lesson - Quiz Question 6 Rephrased

**Front:**
If $\lim_{x \to \infty} \left(\frac{3x^3 - x + 4}{x^2 + 5} - (ax + b)\right) = -4$, what is the ordered pair $(a, b)$?

**Hint:**
Combine over $x^2 + 5$, equate the $x$ coefficient to $0$ to find $a$, and equate the constant term ratio to $-4$ to find $b$.

**Solution:**
**Answer:** $(3, 4)$. Setting $3 - a = 0 \implies a = 3$, and $-b = -4 \implies b = 4$, giving $(3, 4)$.

---

## Card 20
- **Type:** definition
- **Difficulty:** medium
- **Tags:** summary, limits-at-infinity, core-takeaways
- **Source:** Limits at Infinity Lesson - Chapter Summary

**Front:**
Summarize the golden rule for resolving any limit at infinity involving algebraic polynomials and rational expressions.

**Hint:**
Think of the two main tools: dividing by highest power of $x$ or combining $\infty - \infty$ fractions.

**Solution:**
**Answer:** Never treat $\infty$ as a number; always eliminate indeterminate forms by either dividing numerator and denominator by the highest power of $x$ or combining fractional terms into a single algebraic fraction before taking the limit.
