---
deckId: "jee-mathematics-differential-equations-homogeneous-and-reducible-equations-deck-02"
lessonId: "jee-mathematics-differential-equations-homogeneous-and-reducible-equations"
title: "Homogeneous and Reducible Equations Deck 2"
subject: "Mathematics"
chapter: "Differential Equations"
description: "Covers equations reducible to homogeneous form, intersection point shifting $(h, k)$, and parallel lines substitution."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reducible-homogeneous, definition, linear-coefficients]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** What is the general form of a non-homogeneous first-order differential equation that is reducible to homogeneous form?

**Hint:** Look at linear expressions in $x$ and $y$ in both numerator and denominator with constant terms.

**Solution:**
**Answer:**
$$
\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}
$$
where $a_1 b_2 - a_2 b_1 \neq 0$.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [origin-shift, substitution, reducible-homogeneous]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** What substitution reduces $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$ to a homogeneous differential equation when $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$?

**Hint:** Shift the origin to the point of intersection $(h, k)$ of the two linear lines.

**Solution:**
**Answer:** Put $x = X + h$ and $y = Y + k$, so that $dx = dX$ and $dy = dY$, transforming the constant terms $c_1$ and $c_2$ to zero.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [intersection-point, linear-system, derivation]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** How are the shift constants $h$ and $k$ determined for the substitution $x = X + h, y = Y + k$?

**Hint:** Set the constant terms in the numerator and denominator linear expressions equal to zero.

**Solution:**
**Answer:** Solve the simultaneous linear equations formed by the constant components:
$$
a_1 h + b_1 k + c_1 = 0 \quad \text{and} \quad a_2 h + b_2 k + c_2 = 0
$$

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reducible-homogeneous, solving-ode, shift-origin]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Find the intersection point $(h, k)$ for reducing $\frac{dy}{dx} = \frac{x + 2y + 3}{2x + 3y + 4}$ to homogeneous form.

**Hint:** Solve $h + 2k + 3 = 0$ and $2h + 3k + 4 = 0$.

**Solution:**
**Answer:** $(h, k) = (1, -2)$.
1. $h + 2k + 3 = 0 \implies h = -3 - 2k$.
2. Substitute into $2(-3 - 2k) + 3k + 4 = 0 \implies -6 - 4k + 3k + 4 = 0 \implies -k - 2 = 0 \implies k = -2$.
3. Then $h = -3 - 2(-2) = 1$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [homogeneous-reduction, transformed-ode, uppercase]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Once $(h, k)$ is found, what does the reducible equation $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$ transform into in terms of $X$ and $Y$?

**Hint:** The constants vanish, leaving a purely homogeneous equation in $X$ and $Y$.

**Solution:**
**Answer:**
$$
\frac{dY}{dX} = \frac{a_1 X + b_1 Y}{a_2 X + b_2 Y}
$$
which can then be solved using $Y = vX$.

---

## Card 6
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [reducible-homogeneous, parallel-lines, trap]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** What happens when $\frac{a_1}{a_2} = \frac{b_1}{b_2}$ in the equation $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$, and why does the $(h, k)$ shift fail?

**Hint:** Consider the geometric intersection of two lines with equal slopes.

**Solution:**
**Answer:** The two lines $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ are parallel, so they do not intersect at a unique point $(h, k)$. Thus, origin shifting cannot eliminate the constants.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [parallel-lines, substitution, reducible-homogeneous]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** What substitution must be used when $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{1}{k}$ in $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$?

**Hint:** Substitute a single variable $t$ for the common linear expression $a_1 x + b_1 y$.

**Solution:**
**Answer:** Put $t = a_1 x + b_1 y$ (or $t = a_2 x + b_2 y$), which directly reduces the differential equation to variable-separable form.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [parallel-lines, separation, derivation]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Show how $t = ax + by$ transforms $\frac{dy}{dx} = \frac{ax + by + c_1}{k(ax + by) + c_2}$ into a separable equation.

**Hint:** Compute $\frac{dt}{dx} = a + b \frac{dy}{dx}$ and substitute.

**Solution:**
**Answer:**
1. Let $t = ax + by$. Then $\frac{dt}{dx} = a + b\frac{dy}{dx} \implies \frac{dy}{dx} = \frac{1}{b}\left(\frac{dt}{dx} - a\right)$.
2. Substitute into the ODE: $\frac{1}{b}\left(\frac{dt}{dx} - a\right) = \frac{t + c_1}{kt + c_2}$.
3. This rearranges to $\frac{dt}{dx} = a + b\left(\frac{t + c_1}{kt + c_2}\right)$, which is a function of $t$ alone and thus separable in $t$ and $x$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [solving-ode, parallel-case, substitution]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Set up the separable equation for $\frac{dy}{dx} = \frac{x + 2y - 1}{2x + 4y + 3}$ using the appropriate substitution.

**Hint:** Notice that coefficients of $x$ and $y$ are proportional ($1:2$). Let $t = x + 2y$.

**Solution:**
**Answer:** $\frac{dt}{dx} = 1 + 2\left(\frac{t - 1}{2t + 3}\right) = \frac{4t + 1}{2t + 3}$, which separates as $\frac{2t + 3}{4t + 1}\,dt = dx$.
1. Let $t = x + 2y \implies \frac{dy}{dx} = \frac{1}{2}(\frac{dt}{dx} - 1)$.
2. Substitute: $\frac{1}{2}(\frac{dt}{dx} - 1) = \frac{t - 1}{2t + 3}$.

---

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reducible-homogeneous, special-forms, powers]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** How do you solve equations of the form $x^m y^n (m_1 y\,dx + n_1 x\,dy) + x^p y^q (m_2 y\,dx + n_2 x\,dy) = 0$?

**Hint:** Use the power substitution $x = u^a$ and $y = v^b$ to make all terms homogeneous in $u$ and $v$.

**Solution:**
**Answer:** Choose exponents $a$ and $b$ such that every term in the transformed equation has the same total degree in $u$ and $v$, then solve as a homogeneous equation.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [power-substitution, exponents, reduction]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** For the equation $x^2 y \,dy - (x^3 + y^3)dx = 0$, what power substitution $x = u^a, y = v^b$ (or direct $y = vx$) makes it homogeneous?

**Hint:** Check the degree of each monomial term. $x^2 y dy$ has degree $2+1+1 = 4$ if $dy$ counts, or test standard $y = vx$.

**Solution:**
**Answer:** The equation is already homogeneous of degree 3 without needing a power substitution ($x^3, y^3$ have degree 3; $x^2 y$ has degree $2+1=3$). Use standard $y = vx$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reducible-homogeneous, verification, calculus]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Verify that substituting $x = X + 1$ and $y = Y - 2$ eliminates the constant terms in $\frac{dy}{dx} = \frac{x + 2y + 3}{2x + 3y + 4}$.

**Hint:** Substitute $x = X + 1, y = Y - 2$ into numerator $x + 2y + 3$.

**Solution:**
**Answer:**
1. Numerator: $(X + 1) + 2(Y - 2) + 3 = X + 1 + 2Y - 4 + 3 = X + 2Y$.
2. Denominator: $2(X + 1) + 3(Y - 2) + 4 = 2X + 2 + 3Y - 6 + 4 = 2X + 3Y$.
3. Both constant terms vanish completely, yielding $\frac{dY}{dX} = \frac{X + 2Y}{2X + 3Y}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [homogeneous-vs-reducible, methods, comparison]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Compare the strategy for solving a standard homogeneous ODE versus a reducible non-homogeneous ODE of linear type.

**Hint:** One uses direct ratio substitution; the other requires a coordinate translation first.

**Solution:**
**Answer:**
1. **Standard Homogeneous ODE:** Directly substitute $y = vx$ because numerator and denominator are already homogeneous.
2. **Reducible ODE:** First shift origin to $(h, k)$ to remove constant terms, converting the non-homogeneous expression into a standard homogeneous ODE, then apply $Y = vX$.

---

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [determinant-condition, unique-solution, trap]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** What does the condition $a_1 b_2 - a_2 b_1 = 0$ signify geometrically for $\frac{dy}{dx} = \frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$?

**Hint:** Relate coefficient determinants to the slopes of two straight lines.

**Solution:**
**Answer:** It means the determinant of coefficients is zero, implying the two lines are parallel or coincident (no unique intersection point $(h, k)$ exists).

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [back-substitution, coordinate-transform, solution]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** After solving the transformed homogeneous equation in $V$ and $X$ and back-substituting $V = \frac{Y}{X}$, how do you return to the original variables $x$ and $y$?

**Hint:** Use the inverse coordinate translation relations.

**Solution:**
**Answer:** Substitute $X = x - h$ and $Y = y - k$ back into the integrated solution.

---

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [complex-reducible, trigonometric, substitution]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** How do you reduce a differential equation like $\frac{dy}{dx} = \cos(x + y) + \sin(x + y)$?

**Hint:** Notice the repeated linear combination inside the trigonometric functions. Let $t = x + y$.

**Solution:**
**Answer:** Let $t = x + y \implies \frac{dt}{dx} = 1 + \frac{dy}{dx}$, which transforms the equation into the separable form $\frac{dt}{dx} = 1 + \cos t + \sin t$.

---

## Card 17
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [reducible-homogeneous, integration-step, log-form]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** Integrate the separable equation $\frac{2v - 1}{-2v^2 + 2v + 1} \, dv = \frac{dx}{x}$ arising from a complex homogeneous reduction.

**Hint:** Notice that the numerator is the exact derivative of the denominator multiplied by a constant.

**Solution:**
**Answer:** $-\frac{1}{2}\ln|-2v^2 + 2v + 1| = \ln|x| + C_1$.
1. Let $u = -2v^2 + 2v + 1 \implies du = (-4v + 2)dv = -2(2v - 1)dv$.
2. Integral becomes $-\frac{1}{2} \int \frac{du}{u} = -\frac{1}{2}\ln|u|$.
3. Equate to $\ln|x| + \ln|c|$ and simplify.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, origin-shift, mcq]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** For the equation $\frac{dy}{dx} = \frac{x + 2y + 3}{2x + 3y + 4}$, what are the values of $h$ and $k$ obtained by setting $h + 2k + 3 = 0$ and $2h + 3k + 4 = 0$?

**Hint:** Solve the linear system for $h$ and $k$.

**Solution:**
**Answer:** $h = 1$ and $k = -2$, corresponding to the intersection point $(1, -2)$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [homogeneous-functions, zero-degree, definition]
- **Source:** Homogeneous Functions and Degree of Homogeneity

**Front:** What is the degree of homogeneity of $f(x, y) = \tan^{-1}\left(\frac{y}{x}\right)$?

**Hint:** Substitute $\lambda x$ and $\lambda y$ and check cancellation of $\lambda$.

**Solution:**
**Answer:** $n = 0$, because $\tan^{-1}\left(\frac{\lambda y}{\lambda x}\right) = \tan^{-1}\left(\frac{y}{x}\right) = \lambda^0 f(x, y)$.

---

## Card 20
- **Type:** application
- **Difficulty:** medium
- **Tags:** [final-solution, homogeneous-ode, substitution]
- **Source:** Equations Reducible to Homogeneous Form

**Front:** If solving a homogeneous ODE yields $\ln|y| + \ln|v + 2e^v| = \ln|c|$, what is the implicit algebraic solution in terms of $x$ and $y$ (where $v = \frac{x}{y}$)?

**Hint:** Use logarithm logarithm properties $\ln A + \ln B = \ln(AB)$ and exponentiate.

**Solution:**
**Answer:** $y\left(\frac{x}{y} + 2e^{x/y}\right) = c$, which simplifies to $x + 2ye^{x/y} = c$.
