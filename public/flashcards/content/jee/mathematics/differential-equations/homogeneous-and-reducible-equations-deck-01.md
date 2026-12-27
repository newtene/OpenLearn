---
deckId: "jee-mathematics-differential-equations-homogeneous-and-reducible-equations-deck-01"
lessonId: "jee-mathematics-differential-equations-homogeneous-and-reducible-equations"
title: "Homogeneous and Reducible Equations Deck 1"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Covers homogeneous functions, degree of homogeneity, Euler's theorem, and standard homogeneous first-order differential equations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneous-functions, degree, scaling]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** What defines a homogeneous function $f(x, y)$ of degree $n$?

**Hint:** Think about scaling both variables by $\lambda > 0$ and how the factor $\lambda$ emerges.

**Solution:**
**Answer:** A function $f(x, y)$ is homogeneous of degree $n$ if scaling both $x$ and $y$ by $\lambda > 0$ satisfies $f(\lambda x, \lambda y) = \lambda^n f(x, y)$, where $n$ is any real number.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [homogeneous-functions, degree-test, exponents]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** What is the degree of homogeneity of $f(x, y) = \frac{x^3 + y^3}{x - y}$?

**Hint:** Substitute $\lambda x$ and $\lambda y$ and factor out $\lambda$.

**Solution:**
**Answer:** The degree is $n = 2$.
1. Substitute $x \to \lambda x$ and $y \to \lambda y$: $f(\lambda x, \lambda y) = \frac{\lambda^3 x^3 + \lambda^3 y^3}{\lambda x - \lambda y}$.
2. Factor out $\lambda^3$ from the numerator and $\lambda$ from the denominator: $\frac{\lambda^3(x^3 + y^3)}{\lambda(x - y)} = \lambda^2 \left(\frac{x^3 + y^3}{x - y}\right) = \lambda^2 f(x, y)$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [homogeneous-functions, square-root, degree]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** Determine the degree of homogeneity of $f(x, y) = \sqrt{x^2 + y^2} + \frac{xy}{x + y}$.

**Hint:** Analyze the degree of each term separately under scaling by $\lambda$.

**Solution:**
**Answer:** The degree is $n = 1$.
1. $\sqrt{(\lambda x)^2 + (\lambda y)^2} = \sqrt{\lambda^2(x^2 + y^2)} = \lambda \sqrt{x^2 + y^2}$ (degree 1).
2. $\frac{(\lambda x)(\lambda y)}{\lambda x + \lambda y} = \frac{\lambda^2 xy}{\lambda(x + y)} = \lambda \left(\frac{xy}{x + y}\right)$ (degree 1).
3. Both terms are homogeneous of degree 1, so the sum is homogeneous of degree 1.

---

## Card 4
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [homogeneous-functions, transcendental, trap]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** Why is $f(x, y) = \sin(x) + \cos(y)$ not a homogeneous function?

**Hint:** Test scaling $x$ and $y$ by $\lambda$ inside the trigonometric arguments.

**Solution:**
**Answer:** $\lambda$ cannot be factored out because it remains trapped inside the transcendental functions $\sin(\lambda x)$ and $\cos(\lambda y)$, preventing any expression of the form $\lambda^n f(x, y)$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneous-differential-equations, definition, degree]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** When is a first-order differential equation $\frac{dy}{dx} = \frac{f(x, y)}{g(x, y)}$ classified as a homogeneous differential equation?

**Hint:** Look at the degrees of the numerator and denominator functions.

**Solution:**
**Answer:** A first-order differential equation is homogeneous if both $f(x, y)$ and $g(x, y)$ are homogeneous functions of $x$ and $y$ of the exact same degree $n$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [substitution, homogeneous-ode, standard-sub]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** What standard substitution is used to solve a homogeneous differential equation $\frac{dy}{dx} = F\left(\frac{y}{x}\right)$?

**Hint:** Express $y$ as a product of a new variable and $x$.

**Solution:**
**Answer:** Put $y = vx$ (or $v = \frac{y}{x}$), so that the derivative becomes $\frac{dy}{dx} = v + x\frac{dv}{dx}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [substitution, separation-of-variables, derivation]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** Show how substituting $y = vx$ transforms $x\frac{dy}{dx} = y + x\tan\left(\frac{y}{x}\right)$ into a separable equation in $v$ and $x$.

**Hint:** Substitute $y = vx$ and $\frac{dy}{dx} = v + x\frac{dv}{dx}$, then simplify.

**Solution:**
**Answer:**
1. Substitute $y = vx$ and $\frac{dy}{dx} = v + x\frac{dv}{dx}$ into $x\frac{dy}{dx} = y + x\tan\left(\frac{y}{x}\right)$:
   $x\left(v + x\frac{dv}{dx}\right) = vx + x\tan v$.
2. Expand and cancel $vx$: $xv + x^2\frac{dv}{dx} = vx + x\tan v \implies x^2\frac{dv}{dx} = x\tan v$.
3. Separate variables (for $x \neq 0$): $\cot v\,dv = \frac{dx}{x}$.

---

## Card 8
- **Asset:** assets/polar-coordinates.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [polar-coordinates, geometry, substitution]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** In polar coordinate substitutions ($x = r\cos\theta, y = r\sin\theta$), what do the differential combinations $x\,dx + y\,dy$ and $x\,dy - y\,dx$ simplify to?

**Hint:** Differentiate $r^2 = x^2 + y^2$ and the angle $\tan\theta = \frac{y}{x}$.

**Solution:**
**Answer:**
1. $x\,dx + y\,dy = r\,dr$ (from $r^2 = x^2 + y^2$).
2. $x\,dy - y\,dx = r^2\,d\theta$ (from $\theta = \arctan\left(\frac{y}{x}\right)$).

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [solving-ode, homogeneous, standard-integration]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** Solve the homogeneous differential equation $\frac{dy}{dx} = \frac{y}{x} + \tan\left(\frac{y}{x}\right)$.

**Hint:** Substitute $y = vx$, separate variables, and integrate $\cot v\,dv$.

**Solution:**
**Answer:** $\sin\left(\frac{y}{x}\right) = cx$.
1. Using $v + x\frac{dv}{dx} = v + \tan v$, we get $x\frac{dv}{dx} = \tan v$.
2. Separate variables: $\cot v\,dv = \frac{dx}{x}$.
3. Integrate: $\ln|\sin v| = \ln|x| + \ln|c| \implies \sin v = cx \implies \sin\left(\frac{y}{x}\right) = cx$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [alternative-substitution, x-by-y, substitution]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** When is it more advantageous to use the substitution $x = vy$ instead of $y = vx$ for a homogeneous differential equation?

**Hint:** Look at whether terms contain $\frac{y}{x}$ or $\frac{x}{y}$, or how $\frac{dx}{dy}$ behaves.

**Solution:**
**Answer:** When the differential equation contains terms like $e^{x/y}$, $\sin(x/y)$, or $\frac{dx}{dy}$ is significantly simpler (e.g., when the equation is grouped more cleanly in powers of $y$ and $dx$).

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [solving-ode, exponential, x-by-y-substitution]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** What differential equation in $v$ and $y$ results when solving $(1 + 2e^{x/y})dx + 2e^{x/y}(1 - \frac{x}{y})dy = 0$ via $x = vy$?

**Hint:** Substitute $x = vy$ and $dx = v\,dy + y\,dv$.

**Solution:**
**Answer:** $\frac{dy}{y} + \frac{1 + 2e^v}{v + 2e^v}\,dv = 0$.
1. Substituting $x = vy$ and $dx = v\,dy + y\,dv$ into $(1 + 2e^v)(v\,dy + y\,dv) + 2e^v(1 - v)dy = 0$.
2. Grouping terms by $dy$ and $dv$ yields $(v + 2e^v)dy + y(1 + 2e^v)dv = 0$.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [homogeneous-ode, variable-separable, structure]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** Compare how variables are separated in a direct variable-separable ODE versus a homogeneous ODE.

**Hint:** Direct separation splits $x$ and $y$ immediately; homogeneous ODEs require an intermediate variable change.

**Solution:**
**Answer:**
1. **Variable Separable:** $f(x)dx = g(y)dy$ can be integrated directly.
2. **Homogeneous ODE:** Variables $x$ and $y$ are entangled in degree-matching terms; setting $y = vx$ transforms the equation into a separable form in $v$ and $x$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [homogeneous-ode, algebraic-trap, degree-mismatch]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** Why does $\frac{dy}{dx} = \frac{x^2 + y}{x + y^2}$ fail the homogeneity test even though both numerator and denominator contain degree 2 terms?

**Hint:** Check the homogeneity degree of individual terms within numerator and denominator.

**Solution:**
**Answer:** In the numerator $x^2 + y$, $x^2$ has degree 2 while $y$ has degree 1 (mixed degrees). A homogeneous function requires every individual additive term to have the exact same degree.

---

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [eulers-theorem, partial-derivatives, derivation]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** State Euler's Theorem on Homogeneous Functions for a function $f(x, y)$ of degree $n$.

**Hint:** Relate $x \frac{\partial f}{\partial x} + y \frac{\partial f}{\partial y}$ to $n f(x, y)$.

**Solution:**
**Answer:** If $f(x, y)$ is a homogeneous function of degree $n$ with continuous partial derivatives, then:
$$
x \frac{\partial f}{\partial x} + y \frac{\partial f}{\partial y} = n f(x, y)
$$

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [eulers-theorem, second-order, identity]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** What is the second-order extension of Euler's Theorem for a homogeneous function $f(x, y)$ of degree $n$?

**Hint:** Consider $x^2 f_{xx} + 2xy f_{xy} + y^2 f_{yy}$.

**Solution:**
**Answer:** For a homogeneous function $f(x, y)$ of degree $n$:
$$
x^2 \frac{\partial^2 f}{\partial x^2} + 2xy \frac{\partial^2 f}{\partial x \partial y} + y^2 \frac{\partial^2 f}{\partial y^2} = n(n-1)f(x, y)
$$

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [homogeneous-ode, substitution, geometry]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** Transform $x^2 \frac{dy}{dx} = xy + y^2$ into a separable equation in $v$ where $y = vx$.

**Hint:** Divide by $x^2$ and substitute $y = vx$.

**Solution:**
**Answer:** $v + x\frac{dv}{dx} = v + v^2 \implies \frac{dv}{v^2} = \frac{dx}{x}$.
1. Rewrite as $\frac{dy}{dx} = \frac{y}{x} + \left(\frac{y}{x}\right)^2$.
2. Substitute $y = vx$ and $\frac{dy}{dx} = v + x\frac{dv}{dx}$ to get $v + x\frac{dv}{dx} = v + v^2$.
3. Simplify to $x\frac{dv}{dx} = v^2$.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [degree-of-homogeneity, definition, terms]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** What is the degree of homogeneity of a non-zero constant function $f(x, y) = c$?

**Hint:** Test $f(\lambda x, \lambda y) = c$ and express it as $\lambda^n c$.

**Solution:**
**Answer:** $n = 0$, because $f(\lambda x, \lambda y) = c = \lambda^0 c$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [degree-determination, polynomials, rational-functions]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** Compare how to determine the degree of a homogeneous polynomial versus a homogeneous rational function.

**Hint:** Look at term degrees in polynomials vs numerator/denominator degree difference in fractions.

**Solution:**
**Answer:**
1. **Polynomial:** Every term in the sum must have the exact same sum of exponents in $x$ and $y$.
2. **Rational Function:** The numerator must be homogeneous of degree $n_1$ and the denominator homogeneous of degree $n_2$; the overall degree is $n = n_1 - n_2$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-derived, homogeneity, mcq]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** If $f(\lambda x, \lambda y) = \lambda^{3/2} f(x, y)$ for $\lambda > 0$, what is the degree of homogeneity of $f(x, y)$?

**Hint:** Match the exponent of $\lambda$ to the definition $\lambda^n f(x, y)$.

**Solution:**
**Answer:** $n = \frac{3}{2}$, directly matching the scaling factor $\lambda^{3/2}$.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [substitution, integration, homogeneous-ode]
- **Source:** Homogeneous First-Order Differential Equations

**Front:** Integrate $\frac{dv}{v(1+v)} = \frac{dx}{x}$ obtained from a homogeneous ODE.

**Hint:** Use partial fractions on $\frac{1}{v(1+v)}$.

**Solution:**
**Answer:** $\ln|v| - \ln|1+v| = \ln|x| + \ln|c| \implies \frac{v}{1+v} = cx$.
1. Expand $\frac{1}{v(1+v)} = \frac{1}{v} - \frac{1}{1+v}$.
2. Integrate: $\ln|v| - \ln|1+v| = \ln|x| + C$.
3. Exponentiate to get $\frac{v}{1+v} = cx$.
