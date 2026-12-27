---
deckId: "jee-mathematics-functions-modulus-signum-greatest-integer-fractional-part-functions-deck-01"
lessonId: "jee-mathematics-functions-modulus-signum-greatest-integer-fractional-part-functions"
title: "Modulus Signum Greatest Integer Fractional Part Identity and Constant Functions Deck 1"
subject: "Mathematics"
chapter: "Functions"
description: "Core definitions, domains, ranges, properties, and worked cards covering absolute value, reciprocal modulus, signum function, identity, and constant functions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [modulus, domain, range]
- **Source:** lesson-notes

**Front:** What is the formal piecewise definition, domain, and range of the absolute value (modulus) function $f(x) = |x|$?

**Hint:** Think about how distance from the origin on the number line is defined for both positive and negative numbers.

**Solution:**
**Answer:** 
1. Piecewise form: $|x| = x$ if $x \ge 0$, and $-x$ if $x < 0$.
2. Domain: $\mathbb{R}$ (all real numbers).
3. Range: $[0, \infty)$ (all non-negative real numbers).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reciprocal-modulus, domain, range]
- **Source:** lesson-notes

**Front:** What are the domain and range of the reciprocal modulus function $f(x) = \frac{1}{|x|}$?

**Hint:** Consider where the denominator becomes zero and whether the reciprocal can ever be zero or negative.

**Solution:**
**Answer:**
1. Domain: $\mathbb{R} - \{0\}$ because division by zero is undefined at $x = 0$.
2. Range: $(0, \infty)$ or $\mathbb{R}^+$ because $|x| > 0$ for all non-zero $x$, making its reciprocal strictly positive.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [signum-function, domain, range]
- **Source:** lesson-notes

**Front:** Define the signum function $\operatorname{sgn}(x)$ piecewise, and state its domain and range.

**Hint:** It extracts only the sign of a real number, returning $-1$, $0$, or $1$.

**Solution:**
**Answer:**
1. Piecewise form: $\operatorname{sgn}(x) = 1$ if $x > 0$, $0$ if $x = 0$, and $-1$ if $x < 0$. Alternatively written as $\frac{|x|}{x}$ for $x \neq 0$ and $0$ for $x = 0$.
2. Domain: $\mathbb{R}$.
3. Range: $\{-1, 0, 1\}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [modulus, properties]
- **Source:** lesson-notes

**Front:** State the fundamental property relating absolute value and square root, i.e., $\sqrt{x^2}$.

**Hint:** Remember that square root symbol $\sqrt{\cdot}$ always denotes the principal (non-negative) square root.

**Solution:**
**Answer:**
1. $\sqrt{x^2} = |x|$ for any real number $x$.
2. This is because squaring any real number $x$ makes it non-negative, and the principal square root extracts its non-negative magnitude.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [modulus, inequalities]
- **Source:** lesson-notes

**Front:** State the equivalent inequality rule for $|x| \le a$ and $|x| \ge a$, where $a > 0$.

**Hint:** Think about distance from the origin on the number line.

**Solution:**
**Answer:**
1. For $|x| \le a$ ($a > 0$), the solution is $-a \le x \le a$ (interval $[-a, a]$).
2. For $|x| \ge a$ ($a > 0$), the solution is $x \ge a$ or $x \le -a$ (union $(-\infty, -a] \cup [a, \infty)$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [triangle-inequality, modulus]
- **Source:** lesson-notes

**Front:** State the triangle inequality for absolute values, including both upper and lower bounds for $|a + b|$.

**Hint:** Consider when vectors or numbers point in the same direction versus opposite directions.

**Solution:**
**Answer:**
1. Upper bound: $|a + b| \le |a| + |b|$ (equality holds when $ab \ge 0$).
2. Lower bound: $|a + b| \ge ||a| - |b||$ (equality holds when $ab \le 0$ and $|a| \ge |b|$).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [signum-properties]
- **Source:** lesson-notes

**Front:** What is the product identity relating $x$, $|x|$, and $\operatorname{sgn}(x)$ for any real $x$?

**Hint:** Express $x$ as the product of its magnitude and its sign.

**Solution:**
**Answer:**
1. $x = |x| \cdot \operatorname{sgn}(x)$ for all $x \in \mathbb{R}$.
2. Equivalently, $|x| = x \cdot \operatorname{sgn}(x)$ for $x \neq 0$, and $\operatorname{sgn}(x) = \frac{x}{|x|}$ for $x \neq 0$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [modulus-sum, range]
- **Source:** lesson-notes

**Front:** Outline the steps to find the range of $f(x) = |x + 2| + |x - 3|$.

**Hint:** Find the critical points where expressions inside the moduli vanish, and evaluate $f(x)$ across the three intervals.

**Solution:**
**Answer:**
1. Critical points are $x = -2$ and $x = 3$.
2. For $x < -2$: $f(x) = -2x + 1$ (ranges from $\infty$ down to $5$).
3. For $-2 \le x < 3$: $f(x) = 5$ (constant).
4. For $x \ge 3$: $f(x) = 2x - 1$ (ranges from $5$ to $\infty$).
5. Range is $[5, \infty)$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nested-modulus, range]
- **Source:** lesson-notes

**Front:** Find the range of $f(x) = ||x| - 2|$ for $x \in \mathbb{R}$.

**Hint:** Note that $|x| \ge 0$, so $|x| - 2 \ge -2$. What happens when you apply the outer absolute value?

**Solution:**
**Answer:**
1. Since $|x| \ge 0$, the inner quantity $|x| - 2$ can take any real value in $[-2, \infty)$.
2. Taking the absolute value of any real number yields a non-negative result.
3. As $|x|$ ranges from $0$ to $\infty$, $|x| - 2$ ranges from $-2$ to $\infty$, so its absolute value ranges from $0$ to $\infty$.
4. Thus, the range is $[0, \infty)$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [identity-constant, functions]
- **Source:** lesson-notes

**Front:** Compare the domain, range, and graph characteristics of the Identity function $I(x) = x$ versus a Constant function $f(x) = c$.

**Hint:** Consider slope, line orientation, and whether the output depends on the input.

**Solution:**
**Answer:**
1. Identity function $I(x) = x$: Domain $\mathbb{R}$, Range $\mathbb{R}$, graph is a straight line passing through the origin at $45^\circ$ angle ($slope = 1$).
2. Constant function $f(x) = c$: Domain $\mathbb{R}$, Range $\{c\}$, graph is a horizontal straight line parallel to the $x$-axis at height $y = c$ ($slope = 0$).

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [modulus-equations, common-mistakes]
- **Source:** lesson-notes

**Front:** What is the common trap when solving equations like $|x - 2| = 2x - 3$, and how do you avoid it?

**Hint:** Think about whether the right-hand side can be negative when equating expressions.

**Solution:**
**Answer:**
1. Trap: Squaring both sides blindly or failing to enforce the condition that the right-hand side must be non-negative.
2. Correct approach: Impose the constraint $2x - 3 \ge 0$ (i.e., $x \ge \frac{3}{2}$) before solving, or verify that the final obtained values of $x$ satisfy $2x - 3 \ge 0$.

---

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [modulus-graph, asset]
- **Source:** lesson-notes
- **Asset:** content/jee/mathematics/differentiability/assets/absolute-value.webp

**Front:** Describe the geometric features of the graph of $y = |x|$ shown in the lesson asset.

**Hint:** Look at the vertex, symmetry, and differentiability at the origin.

**Solution:**
**Answer:**
1. Shape: A symmetric V-shape centered at the origin $(0,0)$.
2. Rays: Composed of $y = x$ for $x \ge 0$ and $y = -x$ for $x < 0$.
3. Sharp corner: Has a sharp vertex at $(0,0)$ where the derivative is undefined (non-differentiable at $x = 0$).

---

## Card 13
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [reciprocal-modulus, quiz-derived]
- **Source:** quiz-msg-1

**Front:** What are the domain and range of $f(x) = \frac{1}{|x|}$?

**Hint:** Exclude points where the denominator is zero, and consider positivity of absolute values.

**Solution:**
**Answer:**
1. Domain: $\mathbb{R} - \{0\}$.
2. Range: $(0, \infty)$ or $\mathbb{R}^+$.

---

## Card 14
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [signum-identity, quiz-derived]
- **Source:** quiz-msg-2

**Front:** Simplify the expression $(\operatorname{sgn}(x))x$ for any real number $x$.

**Hint:** Express $\operatorname{sgn}(x)$ in terms of $|x|$ and $x$.

**Solution:**
**Answer:**
1. $\operatorname{sgn}(x) = \frac{|x|}{x}$ for $x \neq 0$ and $0$ for $x = 0$.
2. Therefore, $(\operatorname{sgn}(x))x = |x|$ for all $x \in \mathbb{R}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [modulus-inequality, domain]
- **Source:** lesson-notes

**Front:** Find the domain of $f(x) = \frac{1}{\sqrt{|x| - 3}}$.

**Hint:** The expression inside the square root must be strictly positive for the function to be defined.

**Solution:**
**Answer:**
1. Condition for definition: $|x| - 3 > 0 \implies |x| > 3$.
2. Solving $|x| > 3$ gives $x > 3$ or $x < -3$.
3. Domain: $(-\infty, -3) \cup (3, \infty)$.

---

## Card 16
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [modulus-properties, proof]
- **Source:** lesson-notes

**Front:** Prove algebraically that $|ab| = |a||b|$ for any real numbers $a$ and $b$.

**Hint:** Use the property $\sqrt{x^2} = |x|$ and properties of square roots and real multiplication.

**Solution:**
**Answer:**
1. By definition, $|ab| = \sqrt{(ab)^2}$.
2. Since multiplication is commutative and associative, $(ab)^2 = a^2 b^2$.
3. By properties of radicals, $\sqrt{a^2 b^2} = \sqrt{a^2}\sqrt{b^2}$.
4. Since $\sqrt{a^2} = |a|$ and $\sqrt{b^2} = |b|$, we get $|ab| = |a||b|$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [modulus-equations]
- **Source:** lesson-notes

**Front:** What are the general solutions to the equation $|f(x)| = |g(x)|$?

**Hint:** Two numbers have the same absolute value if and only if they are equal or negatives of each other.

**Solution:**
**Answer:**
1. $f(x) = g(x)$ or $f(x) = -g(x)$.
2. Equivalently, $(f(x))^2 = (f(x) - g(x))(f(x) + g(x)) = 0$, leading to the same two cases.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [signum-modulus, composite]
- **Source:** lesson-notes

**Front:** Evaluate $\operatorname{sgn}(x^2 - 4x + 5)$ for all $x \in \mathbb{R}$.

**Hint:** Check the discriminant and vertex of the quadratic expression $x^2 - 4x + 5$.

**Solution:**
**Answer:**
1. Rewrite the quadratic: $x^2 - 4x + 5 = (x - 2)^2 + 1$.
2. Since $(x - 2)^2 \ge 0$ for all real $x$, $(x - 2)^2 + 1 \ge 1 > 0$.
3. Since the expression is always strictly positive, its signum is always $1$.
4. $\operatorname{sgn}(x^2 - 4x + 5) = 1$ for all $x \in \mathbb{R}$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [modulus-vs-bracket]
- **Source:** lesson-notes

**Front:** Contrast the geometric behavior of $y = |x|$ and $y = \operatorname{sgn}(x)$ near $x = 0$.

**Hint:** One is continuous with a sharp corner; the other has a jump discontinuity.

**Solution:**
**Answer:**
1. $y = |x|$ is continuous everywhere on $\mathbb{R}$ with a V-shaped continuous vertex at $(0,0)$.
2. $y = \operatorname{sgn}(x)$ has a jump discontinuity at $x = 0$, jumping from $-1$ to $0$ to $1$, and is constant ($1$ or $-1$) for all $x \neq 0$.

---

## Card 20
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [modulus-simplification, common-mistakes]
- **Source:** lesson-notes

**Front:** Simplify $\sqrt{x^2 - 4x + 4}$ for $x < 2$, and explain why making a sign error here is common.

**Hint:** Factor the quadratic expression inside the square root before applying $\sqrt{u^2} = |u|$.

**Solution:**
**Answer:**
1. Factor the quadratic: $\sqrt{x^2 - 4x + 4} = \sqrt{(x - 2)^2} = |x - 2|$.
2. For $x < 2$, $x - 2 < 0$, so $|x - 2| = -(x - 2) = 2 - x$.
3. Common trap: Writing $x - 2$ directly without taking the absolute value, which is incorrect for $x < 2$.
