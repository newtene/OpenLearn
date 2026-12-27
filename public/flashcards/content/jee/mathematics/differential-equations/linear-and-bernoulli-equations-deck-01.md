---
deckId: "jee-mathematics-differential-equations-linear-and-bernoulli-equations-deck-01"
lessonId: "jee-mathematics-differential-equations-linear-and-bernoulli-equations"
title: "Linear Differential Equations and Bernoulli Equations Deck 1"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Covers definitions of linear differential equations, order vs. degree, integrating factor derivation for linear equations in y and x, and standard linear examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [linear-de, definition, order-degree]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What are the two strict conditions for a differential equation to be classified as linear in the dependent variable $y$?

**Hint:**
Think about the allowed powers of $y$ and its derivatives, as well as whether any terms can contain products of $y$ and its derivatives.

**Solution:**
**Answer:**
1. The dependent variable $y$ and all its derivative coefficients ($\frac{dy}{dx}, \frac{d^2y}{dx^2}, \dots$) must appear in the **first degree only** (exponent $1$).
2. There must be **no products** of $y$ and its derivatives (nor products of different derivatives) anywhere in the equation.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [linear-de, standard-form, y]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the standard form of a first-order linear differential equation in $y$, and what restrictions apply to coefficients $P$ and $Q$?

**Hint:**
It is an equation where the highest derivative term has coefficient $1$ and is added to a term involving $y$ multiplied by a function of $x$.

**Solution:**
**Answer:**
1. The standard form is $\frac{dy}{dx} + Py = Q$.
2. The coefficients $P$ and $Q$ must be functions of the independent variable $x$ alone (or constants).

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [integrating-factor, definition, linear-de]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the purpose of the integrating factor (I.F.) in a first-order linear differential equation $\frac{dy}{dx} + Py = Q$?

**Hint:**
Consider how the left-hand side can be transformed so that it becomes the exact derivative of a single product.

**Solution:**
**Answer:**
1. Multiplying the standard linear DE by the integrating factor transforms its left-hand side into the exact derivative of the product $y \cdot (\text{I.F.})$.
2. This allows both sides to be integrated directly with respect to $x$ to find the general solution.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integrating-factor, formula, y]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the formula for the integrating factor (I.F.) and the general solution of a first-order linear differential equation in $y$?

**Hint:**
The I.F. involves an exponential of the integral of $P(x)$, and the solution equates $y \cdot (\text{I.F.})$ to an integral.

**Solution:**
**Answer:**
1. $\text{I.F.} = e^{\int P\,dx}$
2. General solution: $y(\text{I.F.}) = \int Q(\text{I.F.})\,dx + C$

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [linear-de, degree, comparison]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
Does a differential equation of degree $1$ always imply that the equation is linear? Explain with a counterexample.

**Hint:**
Think about an equation like $\frac{d^2y}{dx^2} + \left(\frac{dy}{dx}\right)^3 + y^2 = 0$. What is its degree and is it linear?

**Solution:**
**Answer:**
1. No, degree $1$ does **not** imply linearity ($\text{Linear} \implies \text{Degree } 1$, but not vice versa).
2. Counterexample: $\frac{d^2y}{dx^2} + \left(\frac{dy}{dx}\right)^3 + y^2 = 0$ has order $2$ and degree $1$ (highest derivative exponent is $1$), but is non-linear due to $\left(\frac{dy}{dx}\right)^3$ and $y^2$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [integrating-factor, derivation, linear-de]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
Show how multiplying $\frac{dy}{dx} + Py = Q$ by $e^{\int P\,dx}$ creates an exact product-rule derivative on the left-hand side.

**Hint:**
Apply the product rule $\frac{d}{dx}(u \cdot v) = u \frac{dv}{dx} + v \frac{du}{dx}$ to $y \cdot e^{\int P\,dx}$.

**Solution:**
**Answer:**
1. Let $\text{I.F.} = e^{\int P\,dx}$. By the chain rule, $\frac{d}{dx}(\text{I.F.}) = e^{\int P\,dx} \cdot P$.
2. Differentiating $y \cdot \text{I.F.}$ gives $\text{I.F.} \frac{dy}{dx} + y \frac{d}{dx}(\text{I.F.}) = e^{\int P\,dx}\frac{dy}{dx} + Py e^{\int P\,dx} = e^{\int P\,dx}[\frac{dy}{dx} + Py]$.
3. Thus, multiplying by $\text{I.F.}$ yields $\frac{d}{dx}(y \cdot \text{I.F.}) = Q \cdot \text{I.F.}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-de, integration, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
Find the integrating factor and general solution of $\frac{dy}{dx} + \frac{2x}{x^2 - 1}y = \frac{1}{(x^2 - 1)^2}$.

**Hint:**
Compute $\int P\,dx$ where $P = \frac{2x}{x^2 - 1}$, using substitution or recognizing the logarithmic derivative.

**Solution:**
**Answer:**
1. $P = \frac{2x}{x^2 - 1} \implies \text{I.F.} = e^{\int \frac{2x}{x^2 - 1}\,dx} = e^{\ln(x^2 - 1)} = x^2 - 1$.
2. Multiplying by I.F. gives $y(x^2 - 1) = \int \frac{1}{(x^2 - 1)^2}(x^2 - 1)\,dx + C = \int \frac{1}{x^2 - 1}\,dx + C$.
3. General solution: $y(x^2 - 1) = \frac{1}{2}\ln\left|\frac{x - 1}{x + 1}\right| + C$.

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [linear-de, normalization, common-mistake]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
Why is it a critical mistake to compute the integrating factor of $(x^2 - 1)\frac{dy}{dx} + 2xy = \frac{1}{x^2 - 1}$ without dividing by $(x^2 - 1)$ first?

**Hint:**
The definition of standard form requires the coefficient of $\frac{dy}{dx}$ to be exactly $1$.

**Solution:**
**Answer:**
1. The standard linear form requires $\frac{dy}{dx}$ to have a leading coefficient of $1$.
2. Failing to divide by $(x^2 - 1)$ leads to an incorrect $P(x)$ ($2x$ instead of $\frac{2x}{x^2 - 1}$), which ruins the integrating factor and yields an invalid solution.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [linear-de, x-variable, definition]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
When should a differential equation be treated as linear in $x$ ($\frac{dx}{dy} + Px = Q$) instead of linear in $y$?

**Hint:**
Look at which variable appears linearly (power $1$, not trapped in functions) while the other variable appears with higher powers or inside transcendental functions.

**Solution:**
**Answer:**
1. When $x$ appears linearly (degree $1$, not inside transcendental functions) while $y$ appears with higher powers, products, or inside transcendental functions.
2. In such cases, treating $y$ as the independent variable and $x$ as the dependent variable yields a linear DE in $x$.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [linear-de, x-variable, formula]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the standard form, integrating factor, and general solution for a first-order linear differential equation in $x$?

**Hint:**
Swap every $x$ and $y$ from the standard linear formulas in $y$.

**Solution:**
**Answer:**
1. Standard form: $\frac{dx}{dy} + Px = Q$, where $P, Q$ are functions of $y$ alone.
2. $\text{I.F.} = e^{\int P\,dy}$
3. General solution: $x(\text{I.F.}) = \int Q(\text{I.F.})\,dy + C$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [linear-de, x-variable, substitution]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
How does rewriting $(1 + y^2) + \left(x - e^{\tan^{-1} y}\right)\frac{dy}{dx} = 0$ as a linear DE in $x$ simplify its solution?

**Hint:**
Divide by $(1 + y^2)\frac{dy}{dx}$ or rearrange to find $\frac{dx}{dy}$.

**Solution:**
**Answer:**
1. Rearranging gives $(1 + y^2)\frac{dx}{dy} + x = e^{\tan^{-1} y}$, which becomes $\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{e^{\tan^{-1} y}}{1 + y^2}$.
2. This is linear in $x$ with $P(y) = \frac{1}{1 + y^2}$, avoiding the impossible task of separating or linearizing in $y$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [linear-de, substitution, tan-inverse]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the integrating factor and the key substitution used to solve $\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{e^{\tan^{-1} y}}{1 + y^2}$?

**Hint:**
The integrating factor involves $\int \frac{1}{1 + y^2}\,dy$, and the resulting integral uses $t = e^{\tan^{-1} y}$.

**Solution:**
**Answer:**
1. Integrating factor: $\text{I.F.} = e^{\int \frac{1}{1 + y^2}\,dy} = e^{\tan^{-1} y}$.
2. Solution integral: $x e^{\tan^{-1} y} = \int \frac{e^{2\tan^{-1} y}}{1 + y^2}\,dy$.
3. Substitution: $t = e^{\tan^{-1} y} \implies dt = \frac{e^{\tan^{-1} y}}{1 + y^2}\,dy$, yielding $\frac{t^2}{2} + \frac{C}{2}$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [bernoulli-equation, definition]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the general form of Bernoulli's differential equation, and what constraints are placed on the exponent $n$?

**Hint:**
It looks like a linear DE in $y$ on the left, but has $Q y^n$ on the right.

**Solution:**
**Answer:**
1. Standard Bernoulli form: $\frac{dy}{dx} + Py = Qy^n$.
2. Constraints: $n \neq 0$ and $n \neq 1$ (if $n = 0$ it is linear; if $n = 1$ it is variable-separable).

---

## Card 14
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [bernoulli-equation, reduction-formula, substitution]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
Show the algebraic steps to reduce Bernoulli's equation $\frac{dy}{dx} + Py = Qy^n$ to a linear differential equation using $t = y^{1-n}$.

**Hint:**
Divide by $y^n$, substitute $t = y^{1-n}$, and find $\frac{dt}{dx}$ in terms of $y^{-n}\frac{dy}{dx}$.

**Solution:**
**Answer:**
1. Divide by $y^n$: $y^{-n}\frac{dy}{dx} + P y^{1-n} = Q$.
2. Let $t = y^{1-n} \implies \frac{dt}{dx} = (1 - n)y^{-n}\frac{dy}{dx}$, so $y^{-n}\frac{dy}{dx} = \frac{1}{1-n}\frac{dt}{dx}$.
3. Substitute to get the linear equation in $t$: $\frac{dt}{dx} + P(1-n)t = Q(1-n)$.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [bernoulli-equation, integrating-factor, formula]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What is the integrating factor for the reduced linear differential equation obtained from Bernoulli's equation $\frac{dy}{dx} + Py = Qy^n$?

**Hint:**
Remember that the coefficient of $t$ in the reduced equation is $P(1 - n)$.

**Solution:**
**Answer:**
1. The reduced linear equation in $t = y^{1-n}$ is $\frac{dt}{dx} + P(1-n)t = Q(1-n)$.
2. Therefore, its integrating factor is $\text{I.F.} = e^{\int P(1-n)\,dx}$.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bernoulli-equation, worked-example]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
What substitution and reduced linear equation result from applying Bernoulli's method to $x\frac{dy}{dx} + y = x^3 y^6$?

**Hint:**
First divide by $x$ and $y^6$ to put it in standard Bernoulli form with $n = 6$.

**Solution:**
**Answer:**
1. Standard form: $\frac{1}{y^6}\frac{dy}{dx} + \frac{1}{xy^5} = x^2$ ($n = 6$).
2. Substitution: $v = y^{-5} \implies \frac{1}{y^6}\frac{dy}{dx} = -\frac{1}{5}\frac{dv}{dx}$.
3. Reduced linear equation: $\frac{dv}{dx} - \frac{5}{x}v = -5x^2$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [bernoulli-equation, trivial-solution, common-mistake]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
When solving Bernoulli's equation $\frac{dy}{dx} + Py = Qy^n$ ($n > 0$) by dividing by $y^n$, what crucial solution is often missed if not checked separately?

**Hint:**
What happens to the division step if $y = 0$? Is $y = 0$ a valid solution to the original differential equation?

**Solution:**
**Answer:**
1. The trivial solution $y = 0$ is lost because dividing by $y^n$ assumes $y \neq 0$.
2. For $n > 0$, $y = 0$ identically satisfies the original equation $\frac{dy}{dx} + Py = Qy^n$ and must always be explicitly included alongside the general solution.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [differential-equations, linear-vs-bernoulli, comparison]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
Compare the solution strategy for a first-order linear DE versus a Bernoulli equation. What extra step does Bernoulli require?

**Hint:**
Linear DEs use an I.F. directly. Bernoulli equations cannot use an I.F. until an algebraic substitution removes the $y^n$ term.

**Solution:**
**Answer:**
1. **Linear DE:** Directly identify $P(x)$ and $Q(x)$, compute $\text{I.F.} = e^{\int P\,dx}$, and solve $y(\text{I.F.}) = \int Q(\text{I.F.})\,dx + C$.
2. **Bernoulli DE:** Requires an initial substitution ($t = y^{1-n}$) and division by $y^n$ to convert it into a linear DE in $t$, solve that linear DE, and back-substitute for $y$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [flowchart, decision-tree, differential-equations]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.md

**Front:**
According to the decision flowchart for first-order DEs, what path determines whether an equation is linear in $y$, linear in $x$, or Bernoulli?

**Hint:**
Trace the branches: check standard $y$ form first, then $x$ form, then $Qy^n$ form.

**Solution:**
**Answer:**
1. Check if it fits $\frac{dy}{dx} + P(x)y = Q(x)$ (Linear in $y$).
2. If not, check if it fits $\frac{dx}{dy} + P(y)x = Q(y)$ (Linear in $x$).
3. If not, check if it fits $\frac{dy}{dx} + Py = Qy^n$ (Bernoulli equation, solved via $t = y^{1-n}$).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, integrating-factor, problem-solving]
- **Source:** public/openlearn/content/jee/mathematics/differential-equations/linear-and-bernoulli-equations.quiz.json

**Front:**
Find the general solution of the differential equation $(1 + y^2) + \left(x - e^{\tan^{-1} y}\right)\frac{dy}{dx} = 0$.

**Hint:**
Rearrange into $\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{e^{\tan^{-1} y}}{1 + y^2}$ and use I.F. $= e^{\tan^{-1} y}$.

**Solution:**
**Answer:**
1. Rewriting as a linear DE in $x$ gives $\frac{dx}{dy} + \frac{1}{1 + y^2}x = \frac{e^{\tan^{-1} y}}{1 + y^2}$ with $\text{I.F.} = e^{\tan^{-1} y}$.
2. Integrating $x(\text{I.F.}) = \int Q(\text{I.F.})\,dy + C$ yields $x e^{\tan^{-1} y} = \int \frac{e^{2\tan^{-1} y}}{1 + y^2}\,dy = \frac{1}{2}e^{2\tan^{-1} y} + \frac{C}{2}$.
3. Multiplying by $2$ gives the general solution: $2x e^{\tan^{-1} y} = e^{2\tan^{-1} y} + C$.
