---
deckId: "jee-mathematics-differential-equations-order-degree-and-definitions-deck-01"
lessonId: "jee-mathematics-differential-equations-order-degree-and-definitions"
title: "Differential Equations Definitions and Order Fundamentals"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Covers fundamental definitions of differential equations, ODE vs PDE distinction, ordinary derivatives, and the formal definition and calculation of order."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, ode, fundamentals]
- **Source:** lesson-notes-sec-1

**Front:**
What is the fundamental mathematical definition of a differential equation?

**Hint:**
Think about what relates variables and derivatives in a dynamic system.

**Solution:**
**Answer:** A differential equation is an equation that relates an independent variable, a dependent variable, and one or more derivatives (differential coefficients) of the dependent variable with respect to the independent variable(s).

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, ode, pde]
- **Source:** lesson-notes-sec-1

**Front:**
What is the core difference between an Ordinary Differential Equation (ODE) and a Partial Differential Equation (PDE)?

**Hint:**
Count the number of independent variables involved in each type.

**Solution:**
**Answer:** An ODE involves exactly one independent variable and ordinary derivatives ($\frac{dy}{dx}$), whereas a PDE involves two or more independent variables and partial derivatives ($\frac{\partial u}{\partial x}$).

## Card 3
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [comparison, ode, pde]
- **Source:** lesson-notes-sec-1

**Front:**
Classify the equation $\frac{\partial^2 u}{\partial x^2} + \frac{\partial^2 u}{\partial y^2} = 0$ as an ODE or a PDE and justify why.

**Hint:**
Examine the symbols used for differentiation ($\frac{d}$ vs $\frac{\partial}$) and the number of input variables.

**Solution:**
**Answer:** It is a Partial Differential Equation (PDE) because it contains partial derivatives ($\frac{\partial}{\partial x}, \frac{\partial}{\partial y}$) with respect to two independent variables ($x$ and $y$).

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, order]
- **Source:** lesson-notes-sec-2

**Front:**
State the formal definition of the **order** of a differential equation.

**Hint:**
It relates to the highest index of differentiation present in the equation.

**Solution:**
**Answer:** The order of a differential equation is defined as the order of the highest differential coefficient (highest-order derivative) occurring in the equation.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, order, properties]
- **Source:** lesson-notes-sec-2

**Front:**
Can the order of a differential equation ever be a fraction or a negative number, or is it always restricted?

**Hint:**
Think about derivative indices like first derivative, second derivative, etc.

**Solution:**
**Answer:** No. The order of a differential equation is always a positive integer ($\ge 1$) representing the index of differentiation, and it always exists for any valid differential equation.

## Card 6
- **Type:** application
- **Difficulty:** easy
- **Tags:** [application, order]
- **Source:** lesson-notes-sec-2

**Front:**
Find the order of the differential equation $\frac{d^2y}{dx^2} - 5\frac{dy}{dx} + 6y = e^x$.

**Hint:**
Identify all derivatives present and select the one with the highest differentiation index.

**Solution:**
**Answer:** 
1. The derivatives present are $\frac{dy}{dx}$ (order $1$) and $\frac{d^2y}{dx^2}$ (order $2$).
2. The highest-order derivative is $\frac{d^2y}{dx^2}$.
3. **Answer:** Order = $2$.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, order, notation]
- **Source:** lesson-notes-sec-2

**Front:**
Determine the order of the differential equation given in prime notation: $(y'')^3 + 2y''' \cdot y' + y = 0$.

**Hint:**
Convert prime notations ($y', y'', y''\prime$) into standard fractional derivative notation ($\frac{dy}{dx}, \frac{d^2y}{dx^2}, \frac{d^3y}{dx^3}$).

**Solution:**
**Answer:** 
1. Convert notations: $y' = \frac{dy}{dx}$, $y'' = \frac{d^2y}{dx^2}$, $y''' = \frac{d^3y}{dx^3}$.
2. The highest-order derivative is $y'''$ (order $3$).
3. **Answer:** Order = $3$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, order, variables]
- **Source:** lesson-notes-sec-2

**Front:**
Find the order of the differential equation $t^3 \frac{d^3x}{dt^3} + t \frac{dx}{dt} = \sin t$.

**Hint:**
Look at the denominator of the derivative terms to identify the independent variable and inspect the highest derivative index.

**Solution:**
**Answer:** 
1. The independent variable is $t$, and derivatives are $\frac{dx}{dt}$ (order $1$) and $\frac{d^3x}{dt^3}$ (order $3$).
2. The highest derivative is $\frac{d^3x}{dt^3}$.
3. **Answer:** Order = $3$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, order, elimination]
- **Source:** lesson-notes-sec-1

**Front:**
If a family of curves is given by $y = c_1 e^{2x} + c_2 e^{-2x}$ where $c_1, c_2$ are arbitrary constants, how many times must you differentiate to eliminate both constants and find the differential equation?

**Hint:**
The order of the differential equation representing a family of curves equals the number of independent arbitrary constants.

**Solution:**
**Answer:** 
1. There are two arbitrary constants ($c_1, c_2$).
2. Differentiate twice to get $y' = 2c_1 e^{2x} - 2c_2 e^{-2x}$ and $y'' = 4c_1 e^{2x} + 4c_2 e^{-2x} = 4y$.
3. **Answer:** Two differentiations, yielding a second-order differential equation ($y'' - 4y = 0$).

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, order, geometry]
- **Source:** lesson-notes-sec-1

**Front:**
What is the order of the differential equation representing all circles passing through the origin whose centers lie on the $x$-axis?

**Hint:**
Write the equation of the circle $(x - a)^2 + y^2 = a^2$ and count the number of independent arbitrary constants.

**Solution:**
**Answer:** 
1. The equation is $x^2 + y^2 - 2ax = 0$, containing exactly one arbitrary constant ($a$).
2. Differentiating once with respect to $x$ eliminates $a$.
3. **Answer:** Order = $1$.

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, ode, algebra]
- **Source:** lesson-notes-sec-1

**Front:**
Explain why $x^2 + y^2 = 25$ is classified as an algebraic equation rather than a differential equation.

**Hint:**
Check whether any differential coefficients ($\frac{dy}{dx}$) appear in the expression.

**Solution:**
**Answer:** 
1. The equation relates coordinates $x$ and $y$ algebraically.
2. It contains no derivatives or rates of change.
3. **Answer:** It is an algebraic relation, not a differential equation.

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, order, radicals]
- **Source:** lesson-notes-sec-2

**Front:**
Find the order of $\sqrt{\frac{d^2y}{dx^2}} + \frac{dy}{dx} = 0$. Does taking the square root change the order?

**Hint:**
Order is defined as the order of the highest differential coefficient, regardless of radical powers.

**Solution:**
**Answer:** 
1. The highest-order derivative present is $\frac{d^2y}{dx^2}$, whether inside a square root or not.
2. Radicals affect degree, not order.
3. **Answer:** Order = $2$.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [trap, order, powers]
- **Source:** lesson-notes-sec-2

**Front:**
What is the order of $\left(\frac{dy}{dx}\right)^4 + \left(\frac{d^2y}{dx^2}\right)^3 = y$? A student claims order is $4$ because of the exponent on $\frac{dy}{dx}$. Is this correct?

**Hint:**
Distinguish carefully between the exponent (power) of a derivative and the order of a derivative.

**Solution:**
**Answer:** 
1. The exponent $4$ on $\frac{dy}{dx}$ is a power, not the differentiation order.
2. The highest differentiation index is $2$ (from $\frac{d^2y}{dx^2}$).
3. **Answer:** Incorrect. Order = $2$ (not $4$).

## Card 14
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, ode, geometry]
- **Asset:** assets/ode-direction-field-svg.webp
- **Source:** lesson-notes-sec-1

**Front:**
Referring to the direction field diagram for $\frac{dy}{dx} = y$, what do the slope line segments at each coordinate point geometrically represent?

**Hint:**
Look at how a first-order ODE prescribes tangent slopes across the plane.

**Solution:**
**Answer:** 
1. The differential equation $\frac{dy}{dx} = y$ specifies the exact slope of the solution curve at every point $(x, y)$.
2. The line segments form a slope field (direction field) showing tangent directions for solution curves.
3. **Answer:** Tangent slopes of family curves at each point.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, order, physics]
- **Source:** lesson-notes-sec-1

**Front:**
Newton's second law for a falling body with air resistance can be written as $m \frac{dv}{dt} = mg - kv$. What is the order of this differential equation?

**Hint:**
Identify the dependent variable $v$, independent variable $t$, and the highest derivative.

**Solution:**
**Answer:** 
1. The dependent variable is velocity $v$, and the independent variable is time $t$.
2. The only derivative present is $\frac{dv}{dt}$ (first derivative).
3. **Answer:** Order = $1$.

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, definition]
- **Source:** lesson-notes-sec-1

**Front:**
In the differential equation $y'' + x y' = \sin x$, what are the independent variable, dependent variable, and highest derivative order?

**Hint:**
Identify variables typically used when $y$ is expressed as a function of $x$.

**Solution:**
**Answer:** 
1. Independent variable: $x$. Dependent variable: $y$.
2. Derivatives: $y'$ (order $1$) and $y''$ (order $2$).
3. **Answer:** Independent: $x$, Dependent: $y$, Order: $2$.

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz, ode]
- **Source:** lesson-notes-sec-1

**Front:**
Which of the following expressions is an Ordinary Differential Equation? 
(A) $\frac{\partial u}{\partial x} = c \frac{\partial^2 u}{\partial y^2}$ 
(B) $\frac{d^2y}{dx^2} + x\frac{dy}{dx} = 0$ 
(C) $x^2 + y^2 = r^2$ 
(D) $\sin x + \cos y = 1$

**Hint:**
Look for ordinary derivatives with respect to a single independent variable.

**Solution:**
**Answer:** 
1. Option (A) is a PDE. Option (C) and (D) are algebraic equations without derivatives.
2. Option (B) contains ordinary derivatives with respect to one independent variable $x$.
3. **Answer:** (B).

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [definition, order, uniqueness]
- **Source:** lesson-notes-sec-2

**Front:**
Does every differential equation possess a well-defined order? Explain briefly.

**Hint:**
Consider whether any differential equation lacks an highest-order derivative.

**Solution:**
**Answer:** 
1. Every differential equation contains at least one derivative unless it is merely an algebraic relation.
2. The highest derivative index can always be identified.
3. **Answer:** Yes, order always exists and is unique for any differential equation.

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [application, order]
- **Source:** lesson-notes-sec-2

**Front:**
Find the order of the mixed-derivative ODE: $\frac{\partial^2 z}{\partial x^2} + \left(\frac{dy}{dx}\right)^3 = 0$. (Note: Assuming a typo in mixed variables, what if it is $\frac{d^4y}{dx^4} + x^2\frac{d^2y}{dx^2} = 0$?) Find the order of $\frac{d^4y}{dx^4} + x^2\frac{d^2y}{dx^2} = 0$.

**Hint:**
Identify the highest derivative index among $\frac{d^4y}{dx^4}$ and $\frac{d^2y}{dx^2}$.

**Solution:**
**Answer:** 
1. The derivatives are $\frac{d^2y}{dx^2}$ (order $2$) and $\frac{d^4y}{dx^4}$ (order $4$).
2. The highest order is $4$.
3. **Answer:** Order = $4$.

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [definition, order, summary]
- **Source:** lesson-notes-sec-2

**Front:**
Summarize in one sentence why knowing the order of a differential equation is crucial in calculus.

**Hint:**
Think about how many integration constants emerge when solving differential equations.

**Solution:**
**Answer:** 
1. The order of a differential equation determines the number of essential arbitrary constants required in its general solution and indicates the maximum rate of change governing the system.
2. **Answer:** It dictates the number of integration constants and complexity of the system.
