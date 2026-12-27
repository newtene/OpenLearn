---
deckId: "jee-mathematics-functions-algebraic-operations-domain-and-range-methods-deck-02"
lessonId: "jee-mathematics-functions-algebraic-operations-domain-and-range-methods"
title: "Range Methods and Advanced Function Analysis"
subject: "Mathematics"
chapter: "Functions"
description: "Master algebraic range-finding techniques, cross-multiplication with discriminant analysis, bounded trigonometric expressions, and composite function ranges."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [range, definition, codomain]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
What is the precise mathematical definition of the **range** of a function $y = f(x)$ with domain $D$?

**Hint:**
Think about the set of all output values generated as $x$ varies across the entire domain $D$.

**Solution:**
**Answer:**
1. The range of $f$ is the set of all images of elements in the domain $D$.
2. Mathematically, $\text{Range}(f) = \{f(x) \mid x \in D\}$.
3. It represents the subset of the codomain that is actually attained by the function.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [range, linear-rational, formula]
- **Source:** "Quick Formula Summary"

**Front:**
What is the range of a linear-over-linear rational function $f(x) = \frac{ax + b}{cx + d}$ (where $ad - bc \neq 0$ and $c \neq 0$)?

**Hint:**
Find the horizontal asymptote by taking the limit as $x \to \pm\infty$ or by expressing $x$ in terms of $y$.

**Solution:**
**Answer:**
1. Express $x$ in terms of $y$: $y(cx + d) = ax + b \implies x(cy - a) = b - dy \implies x = \frac{b - dy}{cy - a}$.
2. For $x$ to be real, the denominator cannot be zero: $cy - a \neq 0 \implies y \neq \frac{a}{c}$.
3. Thus, the range is $\mathbb{R} - \left\{\frac{a}{c}\right\}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [range, quadratic-quadratic, discriminant]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
Explain the **cross-multiplication and discriminant ($D \ge 0$) method** for finding the range of a rational function of quadratic expressions $f(x) = \frac{ax^2 + bx + c}{px^2 + qx + r}$.

**Hint:**
Set $y = f(x)$, clear the denominator to form a quadratic equation in $x$, and apply the reality condition for $x$.

**Solution:**
**Answer:**
1. Set $y = \frac{ax^2 + bx + c}{px^2 + qx + r}$ and cross-multiply to get $(ay - py)x^2 + (by - qy)x + (cy - r) = 0$.
2. Since $x$ is real, the discriminant $D$ of this quadratic in $x$ must be greater than or equal to zero ($D \ge 0$).
3. Solve the inequality $D(y) \ge 0$, and check any edge cases where the leading coefficient vanishes ($ay - py = 0$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [range, trigonometric, bounded-expressions]
- **Source:** "Quick Formula Summary"

**Front:**
What is the exact range of the trigonometric expression $f(x) = a\sin x + b\cos x + c$?

**Hint:**
Use the harmonic auxiliary angle method: express $a\sin x + b\cos x$ as $R\sin(x + \alpha)$.

**Solution:**
**Answer:**
1. Rewrite $a\sin x + b\cos x = \sqrt{a^2 + b^2} \sin(x + \alpha)$, where $\tan\alpha = \frac{b}{a}$.
2. Since $-1 \le \sin(x + \alpha) \le 1$, the expression varies between $-\sqrt{a^2 + b^2}$ and $\sqrt{a^2 + b^2}$.
3. Adding $c$ gives the range: $\left[c - \sqrt{a^2 + b^2}, c + \sqrt{a^2 + b^2}\right]$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [range, AM-GM, reciprocal-sum]
- **Source:** "Quick Formula Summary"

**Front:**
Derive the range of $f(x) = x + \frac{1}{x}$ for $x > 0$ using AM-GM inequality.

**Hint:**
Apply Arithmetic Mean $\ge$ Geometric Mean to $x$ and $\frac{1}{x}$.

**Solution:**
**Answer:**
1. For any positive real number $x > 0$, by AM-GM inequality: $\frac{x + \frac{1}{x}}{2} \ge \sqrt{x \cdot \frac{1}{x}} = 1$.
2. Multiplying by 2 gives $x + \frac{1}{x} \ge 2$.
3. Equality holds when $x = \frac{1}{x} \implies x = 1$. Thus, the range for $x > 0$ is $[2, \infty)$ (and $(-\infty, -2]$ for $x < 0$).

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [range, quadratic-expression, discriminant-analysis]
- **Source:** "Example 4: Range of a Rational Quadratic Function"

**Front:**
Show step-by-step how to find the range of $f(x) = \frac{x^2 + x + 1}{x^2 + x - 1}$.

**Hint:**
Let $y = \frac{x^2 + x + 1}{x^2 + x - 1}$, cross-multiply, and enforce $D \ge 0$.

**Solution:**
**Answer:**
1. Let $y = \frac{x^2 + x + 1}{x^2 + x - 1} \implies (y - 1)x^2 + (y - 1)x - (y + 1) = 0$.
2. For real $x$, $D = (y - 1)^2 + 4(y - 1)(y + 1) = (y - 1)(5y + 3) \ge 0$.
3. Solving $(y - 1)(5y + 3) \ge 0$ gives $y \in \left(-\infty, -\frac{3}{5}\right] \cup [1, \infty)$.
4. Check leading coefficient $y - 1 = 0 \implies y = 1$ yields $-2 = 0$ (impossible), so $y = 1$ is excluded, giving $\left(-\infty, -\frac{3}{5}\right] \cup (1, \infty)$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [range, reciprocal-trig, bounded-denominator]
- **Source:** "Example 2: Range with Bounded Denominators"

**Front:**
Find the range of $f(x) = \frac{1}{5 + 4\cos x}$.

**Hint:**
Find the bounds of $5 + 4\cos x$ and take reciprocals since all intermediate values are positive.

**Solution:**
**Answer:**
1. We know $-1 \le \cos x \le 1$, which implies $-4 \le 4\cos x \le 4$.
2. Adding $5$ gives $1 \le 5 + 4\cos x \le 9$.
3. Since the denominator is strictly positive ($[1, 9]$), taking reciprocals reverses the inequalities.
4. The range is $\left[\frac{1}{9}, 1\right]$.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [range, substitution, factorization, exclusion]
- **Source:** "Quiz Problem adr-5 adaptation"

**Front:**
Find the range of $f(x) = \frac{x^3 + 2x^2 + 3x + 2}{x^3 + 2x^2 + 2x + 1}$ for $x \in \mathbb{R} - \{0\}$.

**Hint:**
Factor the numerator and denominator carefully. Notice common factors like $(x + 1)$ or quadratic factors.

**Solution:**
**Answer:**
1. Factor numerator: $x^3 + 2x^2 + 3x + 2 = (x + 1)(x^2 + x + 2)$.
2. Factor denominator: $x^3 + 2x^2 + 2x + 1 = (x + 1)(x^2 + x + 1)$.
3. Simplify: $f(x) = \frac{x^2 + x + 2}{x^2 + x + 1} = 1 + \frac{1}{x^2 + x + 1}$ for $x \neq -1$.
4. Completing square: $x^2 + x + 1 = \left(x + \frac{1}{2}\right)^2 + \frac{3}{4} \ge \frac{3}{4} \implies \frac{1}{x^2+x+1} \in \left(0, \frac{4}{3}\right]$.
5. Adding $1$ gives $\left(1, \frac{7}{3}\right]$. Exclude $y = 2$ (at $x=0,-1$), leaving $\left(1, \frac{7}{3}\right] - \{2\}$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [range, composite-function, periodicity, monotonicity]
- **Source:** "Quiz Problem adr-6 adaptation"

**Front:**
Let $f(x) = \frac{1}{x^2 + 1}$ and $g(x) = \sin\pi x + 4x$. Find the range of the composite function $f(g(x))$ on $[0, 2)$.

**Hint:**
Determine the range of the inner function $g(x)$ on $[0, 2)$ by checking its derivative, then feed that interval into $f(u)$.

**Solution:**
**Answer:**
1. Derivative of inner function: $g'(x) = \pi\cos\pi x + 4 > 0$ for all $x$, so $g(x)$ is strictly increasing.
2. At endpoints on $[0, 2)$: $g(0) = 0$ and $g(2^-) = 8$. Thus range of $g(x)$ is $[0, 8)$.
3. Feed $[0, 8)$ into outer function $f(u) = \frac{1}{u^2 + 1}$.
4. As $u$ goes from $0$ to $8$, $\frac{1}{u^2 + 1}$ decreases monotonically from $\frac{1}{0^2+1} = 1$ down to $\frac{1}{64+1} = \frac{1}{65}$. Range is $\left(\frac{1}{65}, 1\right]$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [range, domain, bounds]
- **Source:** "Introduction to Functions and Range"

**Front:**
Compare the concepts of **codomain** and **range** of a function. Can a function have a codomain that differs from its range? Give an example.

**Hint:**
Codomain is the declared target set of the function, while range is the exact set of outputs actually produced.

**Solution:**
**Answer:**
1. **Codomain** is part of the function's definition (the set where outputs are declared to land). **Range** is the actual set of attained output values.
2. Yes, range is always a subset of codomain ($\text{Range} \subseteq \text{Codomain}$).
3. Example: $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^2$. The declared codomain is $\mathbb{R}$, but the actual range is $[0, \infty)$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [range, odd-degree-polynomial, even-degree-polynomial]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
Compare the range of any polynomial function of **odd degree** versus a polynomial function of **even degree** with a non-zero leading coefficient.

**Hint:**
Think about limits as $x \to \infty$ and $x \to -\infty$ for odd vs even powers.

**Solution:**
**Answer:**
1. For an **odd-degree polynomial**, as $x \to \infty$ and $x \to -\infty$, the polynomial goes in opposite directions (one to $+\infty$, one to $-\infty$). Since it is continuous, its range is always the entire set of real numbers $\mathbb{R}$.
2. For an **even-degree polynomial**, both ends go in the same direction (either both to $+\infty$ or both to $-\infty$). Its range is bounded below by its absolute minimum or bounded above by its absolute maximum (e.g., $[M, \infty)$ or $(-\infty, M]$).

---

## Card 12
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [range, discriminant-method, quadratic-edge-case, leading-coefficient]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
Why is checking the leading coefficient condition ($A(y) = 0$) crucial when applying the discriminant method $D \ge 0$ to find the range of rational quadratic functions?

**Hint:**
If the coefficient of $x^2$ becomes zero for a specific value of $y$, does the equation remain quadratic?

**Solution:**
**Answer:**
1. When we cross-multiply $\frac{P(x)}{Q(x)} = y$ into $A(y)x^2 + B(y)x + C(y) = 0$, we assume the equation is genuinely quadratic in $x$.
2. If $A(y) = 0$ for some value $y_0$, the equation degenerates into a linear equation in $x$, which always has a real solution (unless $B(y_0) = 0$ and $C(y_0) \neq 0$).
3. Thus $y_0$ is actually attainable by the function, even though $D$ might not test it or might yield a contradiction if treated strictly as quadratic. Skipping this check leads to missing range values.

---

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [range, reciprocal-inequality, sign-crossing]
- **Source:** "Common Mistakes and JEE Traps"

**Front:**
What is the error in concluding that if $-2 \le f(x) \le 3$, then the range of $\frac{1}{f(x)}$ is $\left[\frac{1}{3}, -\frac{1}{2}\right]$?

**Hint:**
Never take reciprocals across an interval that includes zero without splitting into positive and negative parts.

**Solution:**
**Answer:**
1. The interval $[-2, 3]$ includes zero ($f(x)$ can be $0$). Division by zero is undefined.
2. Even if $0$ is excluded, an interval crossing zero (e.g., $[-2, 0) \cup (0, 3]$) splits into negative and positive parts when inverted.
3. The correct reciprocal range for $[-2, 3]$ (assuming $f(x) \neq 0$) is $(-\infty, -1/2] \cup [1/3, \infty)$.

---

## Card 14
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [range, domain, mapping-diagram]
- **Source:** "Introduction to Functions and Range"

**Front:**
Referencing the Venn-style mapping diagram in the lesson introduction, what key distinction is illustrated between the **codomain** and the **range**?

**Hint:**
The codomain encompasses the entire target oval, while the range is strictly the sub-collection of elements in the target oval that have incoming arrows from the domain.

**Solution:**
**Answer:**
1. The codomain is the entire set $B$ specified as the target of the function $f: A \to B$.
2. The range is the subset $\{f(x) \mid x \in A\} \subseteq B$ consisting only of values actually hit by the mapping.

---

## Card 15
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [range, test-prep, rational-function]
- **Source:** "Quiz Problem adr-4 adaptation"

**Front:**
Find the range of $f(x) = \frac{x^2 - x + 1}{x^2 + x + 1}$.

**Hint:**
Let $y = \frac{x^2 - x + 1}{x^2 + x + 1}$, cross-multiply, and solve $D \ge 0$ for $y$.

**Solution:**
**Answer:**
1. Cross-multiply: $(y - 1)x^2 + (y + 1)x + (y - 1) = 0$.
2. Discriminant: $D = (y + 1)^2 - 4(y - 1)^2 = -3y^2 + 10y - 3 \ge 0 \implies 3y^2 - 10y + 3 \le 0$.
3. Factor: $(3y - 1)(y - 3) \le 0 \implies y \in \left[\frac{1}{3}, 3\right]$.
4. Check leading coefficient $y - 1 = 0 \implies y = 1 \implies x = 0$ (valid). Thus the range is $\left[\frac{1}{3}, 3\right]$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [range, bounded-functions, supremum-infimum]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
What characterizes a **bounded function** in terms of its range? Define bounded above and bounded below.

**Hint:**
A function is bounded if its range is confined between two finite real numbers $m$ and $M$.

**Solution:**
**Answer:**
1. A function $f(x)$ is **bounded below** if its range has a finite lower bound $m$ such that $f(x) \ge m$ for all $x$ in domain.
2. It is **bounded above** if its range has a finite upper bound $M$ such that $f(x) \le M$.
3. A function is **bounded** if it is both bounded above and below, meaning its range is a subset of a finite closed interval $[m, M]$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [range, exponential-functions, substitution]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
How do you find the range of functions involving exponential expressions like $f(x) = \frac{e^x - 1}{e^x + 1}$ or $f(x) = 2^{x} + 2^{-x}$?

**Hint:**
Substitute $t = e^x$ (where $t > 0$) or $t = 2^x + 2^{-x} \ge 2$, and convert the problem into finding the range of an algebraic function of $t$.

**Solution:**
**Answer:**
1. Substitute $t = e^x$ with $t \in (0, \infty)$ for $f(x) = \frac{t - 1}{t + 1} = 1 - \frac{2}{t + 1}$.
2. As $t$ ranges from $0$ to $\infty$, $t + 1$ ranges from $1$ to $\infty$, so $\frac{2}{t + 1}$ ranges from $0$ to $2$ (exclusive of $0$, inclusive of $2$ is limit $0$).
3. Thus range is $(-1, 1)$.

---

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [range, parametric-substitution, unit-circle]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
Find the range of $f(x) = \sqrt{x - 1} + \sqrt{3 - x}$.

**Hint:**
Use trigonometric substitution or domain intersection. The domain is $[1, 3]$. Let $x = 1 + 2\sin^2\theta$.

**Solution:**
**Answer:**
1. Domain intersection requires $x - 1 \ge 0 \implies x \ge 1$ and $3 - x \ge 0 \implies x \le 3$, so $x \in [1, 3]$.
2. Squaring the function: $f(x)^2 = (x - 1) + (3 - x) + 2\sqrt{(x-1)(3-x)} = 2 + 2\sqrt{(x-1)(3-x)}$.
3. The product $\sqrt{(x-1)(3-x)}$ attains a minimum of $0$ at endpoints ($x=1, 3$) and a maximum of $\frac{(1) + (2)}{2}$ (or vertex at $x=2$) giving $\sqrt{(1)(1)} = 1$.
4. Thus $f(x)^2$ ranges from $2 + 0 = 2$ to $2 + 2(1) = 4$. Taking square roots gives range $[\sqrt{2}, 2]$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [range, graphical-methods, monotonicity, calculus]
- **Source:** "Methods for Finding the Range of a Function"

**Front:**
Compare the **algebraic (discriminant/inequality)** method versus the **calculus (monotonicity/critical points)** method for finding the range of a continuous function on a closed interval $[a, b]$.

**Hint:**
Calculus uses first derivative $f'(x)$ to find local extrema and endpoint values, whereas algebra uses equation manipulation.

**Solution:**
**Answer:**
1. **Calculus method:** Find critical points where $f'(x) = 0$ or undefined on $(a, b)$, evaluate $f(x)$ at critical points and endpoints $f(a), f(b)$, and take $[\min, \max]$. Works for any smooth function.
2. **Algebraic method:** Solves $y = f(x)$ for $x$ in terms of $y$ or uses discriminant $D \ge 0$. Restricted mostly to rational, quadratic, or reducible algebraic functions.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [range, test-prep, JEE-advanced]
- **Source:** "Quick Check / Quiz Adaptation"

**Front:**
Find the range of $f(x) = \frac{x^2 - 2x + 3}{x^2 - 2x + 2}$.

**Hint:**
Rewrite the numerator as $(x^2 - 2x + 2) + 1$, or cross-multiply and apply $D \ge 0$.

**Solution:**
**Answer:**
1. Rewrite expression: $f(x) = \frac{(x^2 - 2x + 2) + 1}{x^2 - 2x + 2} = 1 + \frac{1}{(x - 1)^2 + 1}$.
2. Since $(x - 1)^2 \ge 0$, we have $(x - 1)^2 + 1 \ge 1$.
3. Taking reciprocals: $0 < \frac{1}{(x - 1)^2 + 1} \le 1$.
4. Adding $1$ gives $1 < 1 + \frac{1}{(x - 1)^2 + 1} \le 2$. Thus the range is $(1, 2]$.
