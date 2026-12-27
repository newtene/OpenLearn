---
deckId: "jee-mathematics-functions-algebraic-operations-domain-and-range-methods-deck-01"
lessonId: "jee-mathematics-functions-algebraic-operations-domain-and-range-methods"
title: "Algebraic Operations and Domain Methods"
subject: "Mathematics"
chapter: "Functions"
description: "Master algebraic combinations of functions, natural domains of polynomials, rational expressions, radicals, and logarithmic functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [algebraic-operations, domain, intersection]
- **Source:** "Algebraic Operations on Functions"

**Front:**
What is the natural domain of the sum $(f + g)(x) = f(x) + g(x)$ and product $(f \cdot g)(x) = f(x) \cdot g(x)$ given that $f$ has domain $A$ and $g$ has domain $B$?

**Hint:**
Think about where both functions must simultaneously yield valid real outputs.

**Solution:**
**Answer:**
1. For $f(x) + g(x)$ and $f(x) \cdot g(x)$ to be defined as real numbers, both $f(x)$ and $g(x)$ must be valid simultaneously.
2. Therefore, the required input $x$ must belong to both domain $A$ and domain $B$.
3. The domain of $(f \pm g)(x)$ and $(f \cdot g)(x)$ is the intersection $A \cap B$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [algebraic-operations, quotient, domain]
- **Source:** "Algebraic Operations on Functions"

**Front:**
What is the natural domain of the quotient function $\left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}$ where $f$ has domain $A$ and $g$ has domain $B$?

**Hint:**
In addition to requiring both functions to be defined, what fundamental arithmetic rule must be enforced on the denominator?

**Solution:**
**Answer:**
1. Both $f(x)$ and $g(x)$ must be defined, requiring $x \in A \cap B$.
2. Division by zero is undefined, so the denominator $g(x)$ cannot be zero.
3. The domain of $\left(\frac{f}{g}\right)(x)$ is $(A \cap B) - \{x \mid g(x) = 0\}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [domain, natural-domain, definition]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
What is meant by the **natural domain** of a function given solely by its algebraic rule $y = f(x)$ without an explicit domain specified?

**Hint:**
Consider the set of all real numbers for which the expression produces a valid, finite real number.

**Solution:**
**Answer:**
1. The natural domain is the largest subset of real numbers $\mathbb{R}$ for which the rule $f(x)$ yields a finite real value.
2. It excludes any input that causes division by zero, even roots of negative numbers, or invalid logarithmic/trigonometric arguments.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [domain, polynomials, rational-functions]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
What is the domain of any polynomial function $P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_0$, and what is the restriction for a rational function $R(x) = \frac{P(x)}{Q(x)}$?

**Hint:**
Polynomials never have denominators or square roots. Rational functions have denominators.

**Solution:**
**Answer:**
1. For any polynomial $P(x)$, the domain is all real numbers, i.e., $x \in \mathbb{R}$.
2. For a rational function $R(x) = \frac{P(x)}{Q(x)}$, the domain is all real numbers except where the denominator vanishes: $\mathbb{R} - \{x \mid Q(x) = 0\}$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [domain, radicals, even-roots]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
What are the domain conditions for an even-index radical function $f(x) = \sqrt[2n]{g(x)}$ versus its appearance in a denominator $f(x) = \frac{1}{\sqrt[2n]{g(x)}}$?

**Hint:**
Even roots require non-negative radicands, but denominators cannot equal zero.

**Solution:**
**Answer:**
1. For $\sqrt[2n]{g(x)}$ in the numerator, the radicand must be non-negative: $g(x) \ge 0$.
2. For $\frac{1}{\sqrt[2n]{g(x)}}$ in the denominator, the radicand must be strictly positive: $g(x) > 0$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [domain, logarithms, variable-base]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
What are the three fundamental conditions that must be satisfied for a logarithmic expression $\log_{b(x)} g(x)$ to be defined in the real number system?

**Hint:**
Think about argument positivity, base positivity, and base inequality to $1$.

**Solution:**
**Answer:**
1. **Argument condition:** The argument must be strictly positive: $g(x) > 0$.
2. **Base positivity:** The base must be strictly positive: $b(x) > 0$.
3. **Base inequality:** The base cannot equal $1$: $b(x) \neq 1$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [domain, trigonometric-functions, secant-cosecant]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
Derive the domain restriction for $f(x) = \sec x$ and $f(x) = \csc x$.

**Hint:**
Express secant and cosecant in terms of sine and cosine, then find where their denominators vanish.

**Solution:**
**Answer:**
1. By definition, $\sec x = \frac{1}{\cos x}$ and $\csc x = \frac{1}{\sin x}$.
2. For $\sec x$, the denominator $\cos x = 0 \implies x = (2n + 1)\frac{\pi}{2}$ for $n \in \mathbb{I}$.
3. For $\csc x$, the denominator $\sin x = 0 \implies x = n\pi$ for $n \in \mathbb{I}$.
4. Hence, $\mathcal{D}_{\sec} = \mathbb{R} - \left\{(2n+1)\frac{\pi}{2}\right\}$ and $\mathcal{D}_{\csc} = \mathbb{R} - \{n\pi\}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [domain, logarithmic-inequality, interval-intersection]
- **Source:** "Example 1: Domain of a Sum Involving a Logarithm and a Radical"

**Front:**
Show step-by-step how to find the domain of $f(x) = \frac{1}{\log(2 - x)} + \sqrt{x + 1}$.

**Hint:**
Break into two parts: $k(x) = \sqrt{x + 1}$ and $h(x) = \frac{1}{\log(2 - x)}$, find their individual domains, and intersect them.

**Solution:**
**Answer:**
1. Radical condition: $x + 1 \ge 0 \implies x \ge -1$, giving domain $B = [-1, \infty)$.
2. Logarithm argument condition: $2 - x > 0 \implies x < 2$.
3. Logarithm denominator condition: $\log(2 - x) \neq 0 \implies 2 - x \neq 1 \implies x \neq 1$. Thus $A = (-\infty, 1) \cup (1, 2)$.
4. Intersecting $A \cap B$ yields $[-1, 1) \cup (1, 2)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [domain, rational-function, polynomial-factoring]
- **Source:** "Example 3: Domain of Functions Involving Inverse Trig or Rational Fractions"

**Front:**
Find the domain of $f(x) = \frac{1}{\sqrt{9 - x^2}} + \log_{10}(x - 1)$.

**Hint:**
Ensure $9 - x^2 > 0$ for the radical in the denominator and $x - 1 > 0$ for the logarithm.

**Solution:**
**Answer:**
1. Denominator radical: $9 - x^2 > 0 \implies x^2 < 9 \implies -3 < x < 3$, so domain $A = (-3, 3)$.
2. Logarithm argument: $x - 1 > 0 \implies x > 1$, so domain $B = (1, \infty)$.
3. Taking the intersection $A \cap B$: $(-3, 3) \cap (1, \infty) = (1, 3)$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [domain, cubic-polynomial, set-difference]
- **Source:** "Example 3: Domain of definition involving cubic polynomials"

**Front:**
Find the domain of the function $f(x) = \frac{3}{4 - x^2} + \log_{10}(x^3 - x)$.

**Hint:**
Factor the denominator $4 - x^2 \neq 0$ and the cubic argument $x^3 - x > 0$.

**Solution:**
**Answer:**
1. Rational denominator: $4 - x^2 \neq 0 \implies x \neq \pm 2$.
2. Logarithm argument: $x^3 - x = x(x - 1)(x + 1) > 0 \implies x \in (-1, 0) \cup (1, \infty)$ via sign chart.
3. Removing $x = 2$ from $(-1, 0) \cup (1, \infty)$ gives the final domain: $(-1, 0) \cup (1, 2) \cup (2, \infty)$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domain, common-factors, cancellation-trap]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
Compare the natural domain of $f(x) = \frac{x^2 - 4}{x - 2}$ before simplification versus the simplified expression $g(x) = x + 2$. Why is algebraic cancellation dangerous for domains?

**Hint:**
Look at what happens to the denominator $x - 2$ at $x = 2$ before you cancel terms.

**Solution:**
**Answer:**
1. In $f(x) = \frac{x^2 - 4}{x - 2}$, the original expression is undefined at $x = 2$ because the denominator is zero.
2. In $g(x) = x + 2$, the expression is defined at $x = 2$ ($g(2) = 4$).
3. Canceling common factors removes the restriction $x \neq 2$, altering the function's domain. The domain must be extracted from the *original* unsimplified expression: $\mathbb{R} - \{2\}$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [domain, fractional-part, integers]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
What is the domain of $f(x) = \frac{1}{\{x\}}$, where $\{\cdot\}$ denotes the fractional part function? Compare it with the domain of $f(x) = \frac{1}{[x]}$, where $[\cdot]$ is the greatest integer function.

**Hint:**
$\{x\} = 0$ at integers, whereas $[x] = 0$ across the entire interval $[0, 1)$.

**Solution:**
**Answer:**
1. For $f(x) = \frac{1}{\{x\}}$, the denominator $\{x\} \neq 0$, which occurs when $x$ is not an integer. Domain is $\mathbb{R} - \mathbb{Z}$.
2. For $f(x) = \frac{1}{[x]}$, the denominator $[x] \neq 0$, which occurs when $x < 0$ or $x \ge 1$. Domain is $(-\infty, 0) \cup [1, \infty)$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [domain, variable-base-logarithm, inequality-flip]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
What is the trap when solving logarithmic inequalities like $\log_{b(x)} f(x) \le 0$ when the base $b(x)$ is a function of $x$?

**Hint:**
Remember how the inequality sign behaves when passing from $\log_b u \le 0$ ($u \le 1$) depending on whether $b > 1$ or $0 < b < 1$.

**Solution:**
**Answer:**
1. When $b(x) > 1$, $\log_{b(x)} f(x) \le 0 \implies f(x) \le 1$ (with $f(x) > 0$).
2. When $0 < b(x) < 1$, the inequality sign flips: $\log_{b(x)} f(x) \le 0 \implies f(x) \ge 1$.
3. Failing to split the problem into cases based on whether $0 < b(x) < 1$ or $b(x) > 1$ leads to incorrect domain intervals.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [domain, flowchart, algebraic-operations]
- **Source:** "Algebraic Operations on Functions"

**Front:**
According to the workflow diagram for algebraic operations, what is the exact rule for obtaining the domain of the quotient function $\frac{f}{g}$ from domains $A$ and $B$?

**Hint:**
Start with the intersection $A \cap B$ and remove the roots of the denominator.

**Solution:**
**Answer:**
1. First, find the intersection of the individual domains: $A \cap B$.
2. Second, find all points where the denominator vanishes: $\{x \mid g(x) = 0\}$.
3. Subtract those root points to get the final domain: $(A \cap B) - \{x \mid g(x) = 0\}$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [domain, practice-mcq, JEE-model]
- **Source:** "Quick Check / Quiz Adaptation"

**Front:**
Find the domain of $f(x) = \frac{1}{\ln(4 - x^2)} + \sqrt{x^2 - 1}$.

**Hint:**
Ensure $x^2 - 1 \ge 0$, $4 - x^2 > 0$, and $\ln(4 - x^2) \neq 0$.

**Solution:**
**Answer:**
1. Radical condition: $x^2 - 1 \ge 0 \implies x \in (-\infty, -1] \cup [1, \infty)$.
2. Logarithm argument: $4 - x^2 > 0 \implies x \in (-2, 2)$.
3. Logarithm denominator: $\ln(4 - x^2) \neq 0 \implies 4 - x^2 \neq 1 \implies x^2 \neq 3 \implies x \neq \pm\sqrt{3}$.
4. Intersecting these conditions gives $(-2, -\sqrt{3}) \cup (-\sqrt{3}, -1] \cup [1, \sqrt{3}) \cup (\sqrt{3}, 2)$.

---

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [domain, parametric-functions, implicit-domain]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
How do you determine the domain of a function defined implicitly or via parametric equations $x = \phi(t)$, $y = \psi(t)$?

**Hint:**
Find the set of parameter values $t$ where both component functions are defined, and optionally project onto the $x$-axis if required.

**Solution:**
**Answer:**
1. For parametric equations, the parameter $t$ must belong to the intersection of the domains of $\phi(t)$ and $\psi(t)$.
2. For implicit relations $F(x, y) = 0$, the domain of $x$ is the set of real numbers for which there exists at least one real $y$ satisfying the equation.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [domain, inverse-trigonometric, arcsin-arccos]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
What are the natural domain constraints for inverse trigonometric functions $f(x) = \arcsin(g(x))$ and $f(x) = \arccos(g(x))$?

**Hint:**
The standard output range of sine and cosine restricts the inputs of arcsin and arccos to a closed interval.

**Solution:**
**Answer:**
1. For $f(x) = \arcsin(g(x))$, the argument must satisfy $-1 \le g(x) \le 1$.
2. For $f(x) = \arccos(g(x))$, the argument must also satisfy $-1 \le g(x) \le 1$.
3. Solve the compound inequality $-1 \le g(x) \le 1$ to find the domain.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [domain, absolute-value, piecewise-domain]
- **Source:** "Methods for Finding the Domain of a Function"

**Front:**
Find the domain of $f(x) = \frac{1}{\sqrt{x - |x|}}$.

**Hint:**
Analyze the sign of $x - |x|$ for positive, negative, and zero real numbers.

**Solution:**
**Answer:**
1. Denominator radical condition requires strict positivity: $x - |x| > 0 \implies x > |x|$.
2. For $x \ge 0$, $|x| = x$, so $x > x$ (false, no solution).
3. For $x < 0$, $|x| = -x$, so $x > -x \implies 2x > 0 \implies x > 0$, which contradicts $x < 0$.
4. Thus, no real number satisfies $x > |x|$, meaning the domain is the empty set $\emptyset$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [domain, composite-functions, inner-outer-domain]
- **Source:** "Algebraic Operations on Functions"

**Front:**
Compare finding the domain of an algebraic sum $f(x) + g(x)$ versus finding the domain of a composite function $f(g(x))$.

**Hint:**
Sum requires intersection of domains; composition requires the outputs of the inner function to fall within the domain of the outer function.

**Solution:**
**Answer:**
1. For $f(x) + g(x)$, the domain is $A \cap B$ (where $x \in \mathcal{D}_f$ and $x \in \mathcal{D}_g$).
2. For composite $f(g(x))$, $x$ must belong to $\mathcal{D}_g$, **and** the output $g(x)$ must belong to $\mathcal{D}_f$.
3. Composition condition is solved by setting $g(x) \in \mathcal{D}_f$, which is generally much broader or narrower than a simple intersection.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [domain, test-prep, JEE]
- **Source:** "Quick Check / Quiz Adaptation"

**Front:**
What is the domain of $f(x) = \sqrt{log_{0.3}\left(\frac{x - 1}{x + 2}\right)}$?

**Hint:**
Ensure the logarithmic argument is positive, the base $0.3 < 1$ flips inequalities when taking logs, and the radical radicand is non-negative.

**Solution:**
**Answer:**
1. Log argument: $\frac{x - 1}{x + 2} > 0 \implies x \in (-\infty, -2) \cup (1, \infty)$.
2. Radical condition: $\log_{0.3}\left(\frac{x - 1}{x + 2}\right) \ge 0$.
3. Since base $0.3 < 1$, taking $0.3^0 = 1$ reverses the inequality: $\frac{x - 1}{x + 2} \le 1 \implies \frac{x - 1}{x + 2} - 1 \le 0 \implies \frac{-3}{x + 2} \le 0 \implies x + 2 > 0 \implies x > -2$.
4. Intersecting $x > -2$ with $(-\infty, -2) \cup (1, \infty)$ yields the final domain: $(1, \infty)$.
