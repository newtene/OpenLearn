---
deckId: "jee-physics-motion-in-one-dimension-non-uniform-acceleration-integral-calculus-deck-01"
lessonId: "jee-physics-motion-in-one-dimension-non-uniform-acceleration-integral-calculus"
title: "Non-Uniform Acceleration and Integral Calculus - Deck 1"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Core concepts, definitions, basic integration rules, and time-dependent non-uniform acceleration."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [non-uniform-acceleration, kinematics, calculus]
- **Source:** "Introduction & Integration as Continuous Summation"

**Front:** What physical phenomenon necessitates the use of integral calculus in kinematics instead of standard equations like $v = u + at$?
**Hint:** Think about how velocity behaves in heavy city traffic or during rocket fuel combustion.
**Solution:**
**Answer:** Non-uniform acceleration, where acceleration changes continuously with time, position, or velocity, requiring continuous summation of tiny displacement increments over time.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [calculus, integration, antiderivative]
- **Source:** "Integration as Continuous Summation"

**Front:** How is the integral sign $\int$ related to the discrete summation symbol $\Sigma$ in physical modeling?
**Hint:** Consider the transition from summing finite terms to summing infinitesimal slices.
**Solution:**
**Answer:** The integral sign $\int$ represents continuous summation, replacing the discrete summation symbol $\Sigma$ when summing an infinite number of infinitesimally small quantities ($dt$ or $dx$).

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [calculus, indefinite-integral, constants]
- **Source:** "Integration as Continuous Summation"

**Front:** What represents the arbitrary constant $c$ when evaluating an indefinite integral $\int f'(x)\,dx = f(x) + c$ in physical kinematics?
**Hint:** Think about what initial condition or boundary value is lost during differentiation.
**Solution:**
**Answer:** The arbitrary constant $c$ represents the initial condition (such as initial position $x_0$ or initial velocity $v_0$) that is eliminated when taking a derivative.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [calculus, formulas, power-rule]
- **Source:** "Essential Integration Formulas"

**Front:** State the standard power rule for integration $\int x^n\,dx$ and specify its excluded value of $n$.
**Hint:** Think about what happens to the denominator if $n = -1$.
**Solution:**
**Answer:** $\int x^n\,dx = \frac{x^{n+1}}{n+1} + c$, valid for all real $n \neq -1$ (when $n = -1$, the integral yields $\log_e x + c$).

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [calculus, formulas, trigonometry]
- **Source:** "Essential Integration Formulas"

**Front:** What is the integral of $\sin x$ with respect to $x$, and why does it include a negative sign?
**Hint:** Recall which standard trigonometric derivative yields $\sin x$.
**Solution:**
**Answer:** $\int \sin x\,dx = -\cos x + c$, because differentiating $\cos x$ yields $-\sin x$, making the derivative of $-\cos x$ equal to $\sin x$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [calculus, formulas, exponential]
- **Source:** "Essential Integration Formulas"

**Front:** Write the integration formula for the exponential function $\int e^x\,dx$ and explain its unique property.
**Hint:** Think about the derivative of $e^x$ with respect to $x$.
**Solution:**
**Answer:** $\int e^x\,dx = e^x + c$, which is unique because the exponential function is its own derivative and its own antiderivative.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [calculus, formulas, chain-rule]
- **Source:** "Essential Integration Formulas"

**Front:** According to the reverse chain rule, what is the integral of a linear composite function $\int f'(ax+b)\,dx$?
**Hint:** Think about dividing by the coefficient of the internal linear variable $x$.
**Solution:**
**Answer:** $\int f'(ax+b)\,dx = \frac{f(ax+b)}{a} + c$, where $a$ and $b$ are constants and $a \neq 0$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [kinematics, displacement, definite-integral]
- **Source:** "Definite Integrals for Displacement and Velocity Change"

**Front:** Derive the expression for net displacement $\Delta x$ between times $t_i$ and $t_f$ given instantaneous velocity $v(t)$.
**Hint:** Start from the definition $v = \frac{dx}{dt}$ and integrate both sides over time limits.
**Solution:**
**Answer:** 
1. Write $dx = v(t)\,dt$.
2. Integrate both sides from $t_i$ to $t_f$: $\int_{x_i}^{x_f} dx = \int_{t_i}^{t_f} v(t)\,dt$.
3. Evaluate the left side to get $\Delta x = x_f - x_i = \int_{t_i}^{t_f} v(t)\,dt$.

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [kinematics, acceleration, definite-integral]
- **Source:** "Definite Integrals for Displacement and Velocity Change"

**Front:** Derive the velocity change $\Delta v$ between times $t_i$ and $t_f$ given acceleration $a(t)$.
**Hint:** Start from the definition $a = \frac{dv}{dt}$ and apply definite integration.
**Solution:**
**Answer:**
1. Write $dv = a(t)\,dt$ from $a = \frac{dv}{dt}$.
2. Integrate both sides with limits: $\int_{v_i}^{v_f} dv = \int_{t_i}^{t_f} a(t)\,dt$.
3. Evaluate to obtain $\Delta v = v_f - v_i = \int_{t_i}^{t_f} a(t)\,dt$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-examples, time-dependent, velocity]
- **Source:** "Progressive Worked Examples - Example 2"

**Front:** A particle has acceleration $a(t) = 3t^2 + 2t$. If $v = 3\text{ m/s}$ at $t = 1\text{ s}$, what is its velocity at $t = 2\text{ s}$?
**Hint:** Integrate $a(t)$ with lower limits $(1, 3)$ and upper limits $(2, v_f)$.
**Solution:**
**Answer:**
1. Set up $\int_{3}^{v_f} dv = \int_{1}^{2} (3t^2 + 2t)\,dt$.
2. Evaluate antiderivative: $[v]_3^{v_f} = [t^3 + t^2]_1^2$.
3. Substitute limits: $v_f - 3 = (8+4) - (1+1) = 10$, giving $v_f = 13\text{ m/s}$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-examples, time-dependent, position]
- **Source:** "Progressive Worked Examples - Example 1"

**Front:** Given $v = 3t^2$, find the position $x$ at $t = 3\text{ s}$ if $x = 2\text{ m}$ at $t = 0\text{ s}$.
**Hint:** Integrate $dx = 3t^2\,dt$ from $t = 0$ to $t = 3$ with $x$ from $2$ to $x_f$.
**Solution:**
**Answer:**
1. Set up $\int_{2}^{x_f} dx = \int_{0}^{3} 3t^2\,dt$.
2. Evaluate: $[x]_2^{x_f} = [t^3]_0^3 = 27$.
3. Solve $x_f - 2 = 27 \implies x_f = 29\text{ m}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-examples, trigonometry, position]
- **Source:** "Progressive Worked Examples - Example 3"

**Front:** If $v = 2t^2 + \sin t$ and $x = 0$ at $t = 0$, find position $x(t)$.
**Hint:** Integrate $dx = (2t^2 + \sin t)\,dt$ and remember $\cos 0 = 1$.
**Solution:**
**Answer:**
1. Set up $\int_{0}^{x} dx = \int_{0}^{t} (2t^2 + \sin t)\,dt$.
2. Integrate: $x = [\frac{2}{3}t^3 - \cos t]_0^t$.
3. Evaluate limits: $x(t) = (\frac{2}{3}t^3 - \cos t) - (0 - \cos 0) = \frac{2}{3}t^3 - \cos t + 1$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [graphs, kinematics, velocity-time]
- **Source:** "Integration as Continuous Summation"

**Front:** Compare what the slope of a velocity-time graph represents versus what the definite integral (area under the curve) represents.
**Hint:** One represents rate of change; the other represents accumulated net change.
**Solution:**
**Answer:**
1. Slope of $v$-$t$ graph ($\frac{dv}{dt}$) represents instantaneous acceleration.
2. Area under $v$-$t$ graph ($\int v\,dt$) represents net displacement $\Delta x$.

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [displacement, distance, calculus]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** Contrast displacement and total distance traveled when evaluating velocity integrals $\int_{t_1}^{t_2} v(t)\,dt$.
**Hint:** Consider what happens when velocity changes sign (particle turns around).
**Solution:**
**Answer:**
1. Displacement is the direct definite integral $\int_{t_1}^{t_2} v(t)\,dt$ (signed area).
2. Total distance requires finding where $v(t) = 0$, splitting the interval at turning points, and summing the absolute values of displacement in each subinterval.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, trigonometry, lower-limit]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** What common beginner error occurs when evaluating time integrals containing $\sin t$ or $\cos t$ at the lower limit $t = 0$?
**Hint:** Check whether $\cos 0$ equals zero or one.
**Solution:**
**Answer:** Assuming lower limit contributions vanish entirely; students often forget that $\cos 0 = 1$, so $\int_0^t \sin t\,dt = 1 - \cos t$ rather than $-\cos t$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, constant-acceleration, equations]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** Why is it invalid to apply standard kinematic equations ($v = u + at$, $s = ut + \frac{1}{2}at^2$) when $a = 3t^2 + 2t$?
**Hint:** Check the fundamental condition under which standard kinematic formulas are derived.
**Solution:**
**Answer:** Standard kinematic equations are valid **only** for constant acceleration. When acceleration varies with time ($a(t)$), you must use integral calculus.

## Card 17
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [graphs, velocity-time, assets]
- **Asset:** assets/velocity-time-graph-area.webp
- **Source:** "Definite Integrals for Displacement and Velocity Change"

**Front:** According to the velocity-time graph diagram, what geometric feature corresponds to the particle's displacement over an interval?
**Hint:** Look at the region bounded by the curve and the time axis.
**Solution:**
**Answer:** The signed area under the velocity-time curve between the initial and final time limits.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, definite-integral, signed-area]
- **Asset:** assets/definite-integral-signed-area.webp
- **Source:** "Definite Integrals for Displacement and Velocity Change"

**Front:** In a definite integral graph showing signed area, how are regions above and below the horizontal axis treated?
**Hint:** Think about positive versus negative contributions to net displacement.
**Solution:**
**Answer:** Regions above the horizontal axis contribute positively, while regions below the horizontal axis contribute negatively to the net signed area (displacement).

## Card 19
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [quiz-review, integral-meaning, displacement]
- **Source:** "Quick Check & Quiz Integration"

**Front:** A particle moves along a straight line. What physical quantity is given by $\int_{t_i}^{t_f} v(t)\,dt$?
**Hint:** Think of integration as continuous summation of velocity over time increments.
**Solution:**
**Answer:** Net displacement $\Delta x = x_f - x_i$ between time $t_i$ and $t_f$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, time-dependent, acceleration]
- **Source:** "Quick Check & Quiz Integration"

**Front:** An object starts from rest at $t = 0$ with $a(t) = 6t\text{ m/s}^2$. What is its displacement after $2\text{ s}$?
**Hint:** First integrate $a(t)$ to find $v(t) = 3t^2$, then integrate $v(t)$ to find position.
**Solution:**
**Answer:**
1. Velocity $v(t) = \int_0^t 6t\,dt = 3t^2$.
2. Displacement $\Delta x = \int_0^2 3t^2\,dt = [t^3]_0^2 = 8\text{ m}$.
