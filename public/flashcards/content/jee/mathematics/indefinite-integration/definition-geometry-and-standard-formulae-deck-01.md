---
deckId: "jee-mathematics-indefinite-integration-definition-geometry-and-standard-formulae-deck-01"
lessonId: "jee-mathematics-indefinite-integration-definition-geometry-and-standard-formulae"
title: "Definition, Geometry, and Standard Formulae in Indefinite Integration"
subject: "Mathematics"
chapter: "Indefinite Integration"
description: "Master the fundamental definition of antiderivatives, geometrical interpretation of families of curves, linear extension rules, and standard formulae for indefinite integrals."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integration, definition, antiderivative]
- **Source:** lesson notes introduction & definition section

**Front:** What is the fundamental relationship between a function $f(x)$ and its indefinite integral $F(x) + C$?

**Hint:** Think of differentiation and integration as inverse operations involving a derivative.

**Solution:** **Answer:** By definition, $\int f(x)\,dx = F(x) + C$ if and only if the derivative of the primitive plus the constant equals the integrand: $\frac{d}{dx}\{F(x) + C\} = F'(x) = f(x)$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integration, constant-of-integration]
- **Source:** lesson notes definition section

**Front:** Why is the arbitrary constant $+ C$ mandatory in every indefinite integral?

**Hint:** Consider what happens to constants when you differentiate them.

**Solution:** **Answer:** Because the derivative of any constant $C$ is zero ($\frac{d}{dx}(C) = 0$), differentiating $F(x) + C$ yields $F'(x) = f(x)$ for *any* real number $C$. Thus, an indefinite integral represents an entire family of parallel curves.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [integration, primitive, uniqueness]
- **Source:** lesson notes definition section

**Front:** If $F_1(x)$ and $F_2(x)$ are both antiderivatives of the same function $f(x)$ on an interval, how are $F_1(x)$ and $F_2(x)$ related?

**Hint:** Consider the derivative of their difference.

**Solution:** **Answer:** Their difference must be a constant: $F_1(x) - F_2(x) = C$ for some real number $C$. This follows because their derivative is $f(x) - f(x) = 0$, meaning the function is constant on that interval.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, formula, linear-extension, power-rule]
- **Source:** lesson notes standard formulae (i)

**Front:** State the general integration formula for a power of a linear function $\int (ax + b)^n\,dx$ when $n \neq -1$ and $a \neq 0$.

**Hint:** Integrate like the standard power rule and divide by the coefficient of $x$.

**Solution:** **Answer:** $\int (ax + b)^n\,dx = \frac{(ax + b)^{n+1}}{a(n + 1)} + C$, provided $n \neq -1$ and $a \neq 0$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, formula, logarithmic]
- **Source:** lesson notes standard formulae (ii)

**Front:** What is the standard integral of the reciprocal of a linear function $\int \frac{dx}{ax + b}$ where $a \neq 0$?

**Hint:** Recall the derivative of $\ln|x|$.

**Solution:** **Answer:** $\int \frac{dx}{ax + b} = \frac{1}{a}\ln|ax + b| + C$, provided $ax + b \neq 0$ and $a \neq 0$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, formula, exponential]
- **Source:** lesson notes standard formulae (iii) & (iv)

**Front:** Evaluate the integrals of natural and general exponential functions of linear arguments: (a) $\int e^{ax + b}\,dx$, (b) $\int a^{px + q}\,dx$ ($a > 0, a \neq 1, p \neq 0$).

**Hint:** Divide by the derivative of the linear exponent.

**Solution:** **Answer:** (a) $\int e^{ax + b}\,dx = \frac{1}{a}e^{ax + b} + C$ ($a \neq 0$). (b) $\int a^{px + q}\,dx = \frac{a^{px + q}}{p\ln a} + C$ ($a > 0, a \neq 1, p \neq 0$).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, formula, trigonometric]
- **Source:** lesson notes standard formulae (v) & (vi)

**Front:** What are the standard integrals of $\sin(ax + b)$ and $\cos(ax + b)$ with respect to $x$ ($a \neq 0$)?

**Hint:** Recall which trigonometric derivative gives a positive sine vs. negative sine.

**Solution:** **Answer:** (1) $\int \sin(ax + b)\,dx = -\frac{1}{a}\cos(ax + b) + C$. (2) $\int \cos(ax + b)\,dx = \frac{1}{a}\sin(ax + b) + C$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [integration, formula, trigonometric, secant]
- **Source:** lesson notes standard formulae (ix) & (x)

**Front:** State the standard integration formulae for $\sec^2(ax + b)$ and $\operatorname{cosec}^2(ax + b)$ ($a \neq 0$).

**Hint:** Think of standard derivatives of $\tan x$ and $\cot x$.

**Solution:** **Answer:** (1) $\int \sec^2(ax + b)\,dx = \frac{1}{a}\tan(ax + b) + C$. (2) $\int \operatorname{cosec}^2(ax + b)\,dx = -\frac{1}{a}\cot(ax + b) + C$, provided $a \neq 0$ and the denominator is non-zero.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [integration, derivation, linear-extension]
- **Source:** lesson notes proof of linear extension rule

**Front:** Show why $\int f(Ax + B)\,dx = \frac{g(Ax + B)}{A} + C$ given that $\int f(x)\,dx = g(x) + C$ ($A \neq 0$).

**Hint:** Differentiate the right-hand side with respect to $x$ using the chain rule.

**Solution:** **Answer:** Differentiating $\frac{g(Ax+B)}{A}$ via the chain rule gives $\frac{1}{A} \cdot g'(Ax+B) \cdot A = g'(Ax+B) = f(Ax+B)$, which matches the integrand. Thus the formula holds.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [integration, derivation, trigonometric-identity]
- **Source:** lesson notes Example 6

**Front:** Outline the derivation of $\int \cos^2 x\,dx$ using a trigonometric identity.

**Hint:** Use the double-angle formula for cosine to express $\cos^2 x$ in terms of $\cos 2x$.

**Solution:** **Answer:** Substitute $\cos^2 x = \frac{1 + \cos 2x}{2}$. Integrating term-by-term gives $\int \frac{1}{2}\,dx + \frac{1}{2}\int \cos 2x\,dx = \frac{x}{2} + \frac{\sin 2x}{4} + C$.

---

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [integration, application, algebraic-expansion]
- **Source:** lesson notes Example 1

**Front:** Evaluate $\int (x + 5)^2\,dx$ using algebraic expansion.

**Hint:** Expand $(x+5)^2$ into a polynomial before integrating term-by-term.

**Solution:** **Answer:** Expanding gives $\int (x^2 + 10x + 25)\,dx = \frac{x^3}{3} + 5x^2 + 25x + C$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, application, rational-functions]
- **Source:** lesson notes Example 2

**Front:** Evaluate $\int \frac{x^4 + 1}{x^3}\,dx$ for $x \neq 0$.

**Hint:** Divide each term in the numerator by $x^3$ to convert into a sum of powers.

**Solution:** **Answer:** Split into $\int (x + x^{-3})\,dx = \frac{x^2}{2} + \frac{x^{-2}}{-2} + C = \frac{x^2}{2} - \frac{1}{2x^2} + C$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, geometry, tangent-slopes]
- **Source:** lesson notes Example 3

**Front:** A family of curves satisfies $y = \int (3x^2 - 4)\,dx$. Find the specific curve passing through $(1, 2)$.

**Hint:** Integrate first to find $y = x^3 - 4x + C$, then substitute $x = 1, y = 2$ to find $C$.

**Solution:** **Answer:** Integrating gives $y = x^3 - 4x + C$. Substituting $(1, 2)$ yields $2 = 1 - 4 + C \implies C = 5$. Thus, $y = x^3 - 4x + 5$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [integration, trigonometric, triple-angle]
- **Source:** lesson notes Example 7

**Front:** Evaluate $\int \cos^3 x\,dx$ using a triple-angle identity.

**Hint:** Use $\cos 3x = 4\cos^3 x - 3\cos x$ to express $\cos^3 x$ in linear terms.

**Solution:** **Answer:** Since $\cos^3 x = \frac{3\cos x + \cos 3x}{4}$, integrating gives $\frac{3}{4}\sin x + \frac{1}{12}\sin 3x + C$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [integration, comparison, power-rule-limits]
- **Source:** lesson notes Common Mistakes table

**Front:** Compare the evaluation of $\int (2x + 3)^4\,dx$ and $\int \cos^2 x\,dx$. Why can the power rule be used directly on one but not the other?

**Hint:** Check whether the inner function inside the exponent is linear.

**Solution:** **Answer:** $(2x + 3)$ is a linear function of $x$, so the linear power rule applies directly. $\cos^2 x$ has a non-linear inner function ($\cos x$), so the power rule fails; a trig identity ($\cos^2 x = \frac{1+\cos 2x}{2}$) must be used instead.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [integration, comparison, linear-coefficients]
- **Source:** lesson notes Example 5 & Common Mistakes

**Front:** Compare $\int \cos(2x)\,dx$ and $\int \sec^2(6 - 5x)\,dx$. Explain how the coefficient of $x$ affects each result.

**Hint:** Identify $a$ in $ax+b$ and remember whether to multiply or divide by $a$.

**Solution:** **Answer:** For $\int \cos(2x)\,dx$, $a = 2$, so we divide by $2$ to get $\frac{1}{2}\sin(2x) + C$. For $\int \sec^2(6-5x)\,dx$, $a = -5$, so we divide by $-5$ to get $-\frac{1}{5}\tan(6-5x) + C$. In both cases, division by the coefficient of $x$ is required.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [integration, trap, absolute-value-log]
- **Source:** lesson notes Common Mistakes table

**Front:** What is the common trap when evaluating $\int \frac{dx}{ax + b}$, and what is the correct antiderivative?

**Hint:** Consider the domain of the logarithm argument.

**Solution:** **Answer:** Trap: Writing $\frac{1}{a}\ln(ax+b) + C$ without absolute values. Correct: $\frac{1}{a}\ln|ax+b| + C$, which correctly handles both positive and negative values of $ax+b$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [integration, trap, sign-error-trigonometry]
- **Source:** lesson notes Common Mistakes table

**Front:** Identify the error in the following statement: $\int \sin(ax + b)\,dx = \frac{1}{a}\cos(ax + b) + C$.

**Hint:** Check the derivative of $\cos(ax+b)$.

**Solution:** **Answer:** Error: Missing negative sign. Since $\frac{d}{dx}(\cos u) = -\sin u$, integrating $\sin(ax+b)$ yields $-\frac{1}{a}\cos(ax+b) + C$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [integration, geometry, visual-interpretation]
- **Source:** lesson notes Geometrical Interpretation section

**Front:** Geometrically, what does the constant of integration $C$ represent for the family of curves $y = F(x) + C$, and what is true about their tangent lines at a fixed $x = a$?

**Hint:** Think about vertical translations and parallel lines.

**Solution:** **Answer:** $C$ represents a vertical shift parallel to the $y$-axis. The tangents to all curves $y = F(x) + C$ at their intersection with any vertical line $x = a$ are parallel because their slopes all equal $f(a)$, which is independent of $C$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [integration, quiz, product-to-sum, tangents]
- **Source:** lesson notes Example 9 & quiz adaptation

**Front:** Evaluate $\int \tan 3x \tan 2x \tan x\,dx$ by expressing the product in terms of single tangents.

**Hint:** Use the identity $\tan 3x = \tan(2x + x)$ to rewrite the product.

**Solution:** **Answer:** **Answer:** Since $\tan 3x \tan 2x \tan x = \tan 3x - \tan 2x - \tan x$, integrating term-by-term yields $\frac{1}{3}\ln|\sec 3x| - \frac{1}{2}\ln|\sec 2x| - \ln|\sec x| + C$.
