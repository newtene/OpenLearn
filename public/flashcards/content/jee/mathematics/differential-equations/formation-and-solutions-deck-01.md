---
deckId: "jee-mathematics-differential-equations-formation-and-solutions-deck-01"
lessonId: "jee-mathematics-differential-equations-formation-and-solutions"
title: "Formation and Solutions of Differential Equations Deck 1"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Comprehensive flashcards covering the formation of differential equations, arbitrary constants, general and particular solutions, and equivalent forms."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [differential-equations, basics]
- **Source:** notes

**Front:** What is a differential equation in the context of a family of curves?

**Hint:** Think about how a relation with parameters is translated into a shared geometric rule across curves.

**Solution:**
**Answer:** A differential equation is an equation involving derivatives of a dependent variable with respect to an independent variable that captures the shared geometric rule obeyed by an entire family of curves, free of individual arbitrary constants.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [order, arbitrary-constants]
- **Source:** notes

**Front:** What is the fundamental relationship between the order of a differential equation and its corresponding family of curves?

**Hint:** Consider how many times you differentiate to eliminate constants.

**Solution:**
**Answer:** The order of the differential equation equals the number of independent arbitrary constants present in the equation defining the family of curves.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [general-solution, particular-solution]
- **Source:** notes

**Front:** What distinguishes a general solution from a particular solution of a differential equation?

**Hint:** Look at the presence and number of arbitrary constants.

**Solution:**
**Answer:** 
1. The general solution contains $n$ independent arbitrary constants matching the order of the DE, representing the complete family of curves.
2. A particular solution is obtained by assigning specific numerical values to all arbitrary constants, yielding $0$ arbitrary constants and a single specific curve.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formation, elimination]
- **Source:** notes

**Front:** To eliminate $n$ independent arbitrary constants from a relation $f(x, y, c_1, \dots, c_n) = 0$, how many total equations do you work with?

**Hint:** Think about the original equation plus how many derivative equations you generate.

**Solution:**
**Answer:** 
1. You differentiate the given relation $n$ times with respect to the independent variable.
2. This generates $n$ new equations, which together with the original equation give $n + 1$ total equations used to eliminate the $n$ arbitrary constants.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [parabolas, latus-rectum, formation]
- **Source:** notes

**Front:** What is the second-order differential equation for all parabolas whose axis is parallel to the $x$-axis and having fixed latus rectum $a$?

**Hint:** Start from $(y - \beta)^2 = a(x - \alpha)$ and eliminate two arbitrary vertex coordinates.

**Solution:**
**Answer:** 
1. The relation has 2 arbitrary constants ($\alpha, \beta$), so differentiate twice: $2(y - \beta)y' = a$ and $2(y - \beta)y'' + 2(y')^2 = 0$.
2. Substituting $2(y - \beta) = a/y'$ yields the resulting equation: $a\frac{d^2y}{dx^2} + 2\left(\frac{dy}{dx}\right)^3 = 0$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-curves, fixed-frequency]
- **Source:** notes

**Front:** What differential equation represents the family $y = a\cos(\theta x) + b\sin(\theta x)$, where $\theta$ is a fixed constant and $a, b$ are arbitrary constants?

**Hint:** Count the independent arbitrary constants and differentiate that many times.

**Solution:**
**Answer:** 
1. Since $\theta$ is fixed, there are 2 arbitrary constants ($a$ and $b$).
2. Differentiating twice yields $y'' = -\theta^2(a\cos(\theta x) + b\sin(\theta x)) = -\theta^2 y$.

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, basic-solutions]
- **Source:** notes

**Front:** What is the solution obtained by direct integration of the simple first-order differential equation $\frac{dy}{dx} = e^x$?

**Hint:** Integrate both sides with respect to $x$ and include the integration constant.

**Solution:**
**Answer:** 
1. Integrating both sides of $\frac{dy}{dx} = e^x$ with respect to $x$ gives $\int \frac{dy}{dx}\,dx = \int e^x\,dx$.
2. The resulting solution is $y = e^x + c$, where $c$ is an arbitrary constant.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [integration, linear-rate]
- **Source:** notes

**Front:** What is the general solution of the first-order differential equation $\frac{dy}{dx} = px + q$, where $p$ and $q$ are constants?

**Hint:** Integrate the polynomial term by term with respect to $x$.

**Solution:**
**Answer:** 
1. Integrate both sides: $y = \int (px + q)\,dx$.
2. Evaluating the integrals gives $y = \frac{px^2}{2} + qx + c$, where $c$ is an arbitrary constant.

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [implicit-elimination, substitution]
- **Source:** notes

**Front:** Outline the key steps to form the differential equation for $c(y + c)^2 = x^3$ involving a single arbitrary constant $c$.

**Hint:** Differentiate once, express $c$ in terms of $x, y, y'$, and substitute back into the original equation.

**Solution:**
**Answer:** 
1. Differentiate $c(y + c)^2 = x^3$ once to get $2c(y + c)y' = 3x^2$.
2. Use the original equation to substitute $c = \frac{x^3}{(y+c)^2}$, yielding $y + c = \frac{2x}{3}y'$ and $c = \frac{2x}{3}y' - y$.
3. Substitute $c$ back into $c(y + c)^2 = x^3$ to obtain $\left(\frac{2x}{3}y' - y\right)\left(\frac{2x}{3}y'\right)^2 = x^3$.

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [equivalent-forms, logarithms]
- **Source:** notes

**Front:** Show how $\log x - \log(y + 2) = k$ transforms into the algebraic form $y + 2 = c_2 x$.

**Hint:** Use logarithm quotient properties and exponentiate both sides.

**Solution:**
**Answer:** 
1. Apply the quotient rule: $\log\left(\frac{x}{y+2}\right) = k$.
2. Exponentiate both sides: $\frac{x}{y+2} = e^k = c_1$.
3. Rearrange and let $c_2 = 1/c_1 = e^{-k}$, giving $y + 2 = c_2 x$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [verification, harmonic-motion]
- **Source:** notes

**Front:** Verify that $x = A\cos 2t + B\sin 2t$ satisfies the second-order differential equation $\frac{d^2x}{dt^2} = -4x$.

**Hint:** Compute the second derivative of $x$ with respect to $t$.

**Solution:**
**Answer:** 
1. First derivative: $\frac{dx}{dt} = -2A\sin 2t + 2B\cos 2t$.
2. Second derivative: $\frac{d^2x}{dt^2} = -4A\cos 2t - 4B\sin 2t = -4(A\cos 2t + B\sin 2t) = -4x$, confirming it satisfies the DE.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [formation, fixed-constants]
- **Source:** notes

**Front:** Form the differential equation for $y = px^2 + qx + c$, where $p$ and $q$ are fixed constants and $c$ is an arbitrary constant.

**Hint:** Identify how many arbitrary constants are present and differentiate accordingly.

**Solution:**
**Answer:** 
1. Here $p$ and $q$ are fixed, so there is only 1 arbitrary constant ($c$).
2. Differentiating once with respect to $x$ gives $\frac{dy}{dx} = 2px + q$, which immediately eliminates $c$.

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [particular-solution, constants]
- **Source:** notes

**Front:** Given the general solution $x = A\cos 2t + B\sin 2t$, what specific particular solution is obtained when $A = 10$ and $B = 5$?

**Hint:** Substitute the given numerical values into the general solution expression.

**Solution:**
**Answer:** 
1. Substitute $A = 10$ and $B = 5$ into the general solution formula.
2. The resulting particular solution is $x = 10\cos 2t + 5\sin 2t$ with zero arbitrary constants.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [constants-relation, equivalence]
- **Source:** notes

**Front:** If the general solution is written as $\log x - \log(y + 2) = k$ and alternatively as $y + 2 = c_2 x$, what is the exact algebraic relationship between $c_2$ and $k$?

**Hint:** Equate the exponential representations derived from logarithms.

**Solution:**
**Answer:** 
1. From $\log\left(\frac{x}{y+2}\right) = k$, we get $\frac{x}{y+2} = e^k$.
2. Taking reciprocals gives $\frac{y+2}{x} = e^{-k}$, hence $c_2 = e^{-k}$.

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [general-vs-particular, summary]
- **Source:** notes

**Front:** Compare General Solutions and Particular Solutions in terms of arbitrary constants and geometric representation.

**Hint:** Contrast the whole family of curves versus a single curve.

**Solution:**
**Answer:** 
1. **General Solution:** Contains $n$ arbitrary constants matching the DE order; represents the entire family of curves.
2. **Particular Solution:** Contains 0 arbitrary constants (all constants fixed); represents a single specific curve from the family.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [fixed-vs-arbitrary, constants]
- **Source:** notes

**Front:** What is the difference between a fixed constant and an arbitrary constant when determining the order of a differential equation?

**Hint:** Only one type of constant affects the required number of differentiations.

**Solution:**
**Answer:** 
1. **Arbitrary Constants:** Parameters that define the family of curves; their count determines the order of the differential equation.
2. **Fixed Constants:** Parameters (like latus rectum $a$ or frequency $\theta$) that remain constant for a specific problem but do not increase the order of the DE.

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, fixed-constants-error]
- **Source:** notes

**Front:** **JEE Trap:** In the family $y = a\cos(\theta x) + b\sin(\theta x)$, a student counts $a, b,$ and $\theta$ as 3 constants and forms a 3rd-order DE. Why is this incorrect?

**Hint:** Distinguish between arbitrary parameters and given fixed parameters in the problem statement.

**Solution:**
**Answer:** 
1. $\theta$ is explicitly stated as a **fixed constant**, not an arbitrary constant.
2. Only $a$ and $b$ are arbitrary constants (2 in total), so the correct differential equation is second-order: $\frac{d^2y}{dx^2} = -\theta^2 y$.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, partial-elimination]
- **Source:** notes

**Front:** **JEE Trap:** When forming a DE for $(y - \beta)^2 = a(x - \alpha)$, a student stops at $2(y - \beta)y' = a$. What mistake was made?

**Hint:** Check whether all arbitrary constants have been successfully eliminated from the equation.

**Solution:**
**Answer:** 
1. The student stopped after differentiating only once, failing to eliminate the second arbitrary constant $\beta$ (which still appears as $y - \beta$).
2. You must differentiate twice (since there are 2 arbitrary constants $\alpha, \beta$) to fully eliminate them.

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [slope-field, geometrical-interpretation, diagram]
- **Source:** notes
- **Asset:** assets/slope-field-integral-curves.webp

**Front:** What does a slope field diagram with multiple integral curves illustrate about a first-order differential equation?

**Hint:** Think about how slopes at every point generate specific particular solutions.

**Solution:**
**Answer:** 
1. The slope field shows the slope directions prescribed by $\frac{dy}{dx} = f(x,y)$ at grid points.
2. Each integral curve tracing through the slope field represents a **particular solution** corresponding to a specific choice of the integration constant $c$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [concept-check, review]
- **Source:** notes

**Front:** If a relation $f(x, y, c_1, c_2) = 0$ has 2 independent arbitrary constants, how many times must it be differentiated, and what order is the resulting differential equation?

**Hint:** Review the rule relating independent constants to order and required differentiations.

**Solution:**
**Answer:** 
1. It must be differentiated **2 times** ($n = 2$).
2. Along with the original equation, this provides 3 equations to eliminate $c_1$ and $c_2$, resulting in a **second-order** differential equation.
