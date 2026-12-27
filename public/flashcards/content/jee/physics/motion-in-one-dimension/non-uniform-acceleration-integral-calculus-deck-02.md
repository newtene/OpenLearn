---
deckId: "jee-physics-motion-in-one-dimension-non-uniform-acceleration-integral-calculus-deck-02"
lessonId: "jee-physics-motion-in-one-dimension-non-uniform-acceleration-integral-calculus"
title: "Non-Uniform Acceleration and Integral Calculus - Deck 2"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Position-dependent acceleration, velocity-dependent acceleration, chain-rule relations, calculus derivation of equations of motion, and parabolic graph vertices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [acceleration, position-dependent, chain-rule]
- **Source:** "Solving Non-Uniform Acceleration Problems - Case 2"

**Front:** How is instantaneous acceleration expressed when it is given as a function of position $x$ rather than time $t$?
**Hint:** Use the chain rule to rewrite $\frac{dv}{dt}$ by introducing $dx$.
**Solution:**
**Answer:** Acceleration is expressed using the chain rule as $a = v\frac{dv}{dx}$, where $v$ is the instantaneous velocity.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [acceleration, velocity-dependent, separation-of-variables]
- **Source:** "Solving Non-Uniform Acceleration Problems - Subcase 1B"

**Front:** What technique is required to solve kinematics problems where acceleration depends on velocity, i.e., $a = a(v)$?
**Hint:** You cannot integrate $a(v)\,dt$ directly; what must you do with $a(v)$ and $dv$?
**Solution:**
**Answer:** Separation of variables, dividing both sides by $a(v)$ to yield $\frac{dv}{a(v)} = dt$ before integrating.

## Card 3
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [calculus, differential-equations, kinematics]
- **Source:** "Solving Non-Uniform Acceleration Problems"

**Front:** What distinguishes position-dependent acceleration $a(x)$ from time-dependent acceleration $a(t)$ in differential problem setup?
**Hint:** One uses $a = \frac{dv}{dt}$ while the other introduces velocity via $a = v\frac{dv}{dx}$.
**Solution:**
**Answer:** Time-dependent acceleration directly links $dv$ with $dt$, whereas position-dependent acceleration requires linking $v\,dv$ with $a(x)\,dx$ via the chain rule.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, position-dependent, integration]
- **Source:** "Solving Non-Uniform Acceleration Problems - Case 2"

**Front:** State the standard integral relation used to find velocity $v(x)$ when acceleration $a(x)$ is a function of position.
**Hint:** Integrate $v\,dv$ on the left and $a(x)\,dx$ on the right.
**Solution:**
**Answer:** $\int_{v_0}^{v} v\,dv = \int_{x_0}^{x} a(x)\,dx$, which simplifies to $\frac{v^2 - v_0^2}{2} = \int_{x_0}^{x} a(x)\,dx$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, velocity-dependent, integration]
- **Source:** "Solving Non-Uniform Acceleration Problems - Subcase 1B"

**Front:** Write the integral equation used to find time $t$ as a function of velocity $v$ when given $a(v)$.
**Hint:** Put velocity terms on one side with $dv$ and time on the other with $dt$.
**Solution:**
**Answer:** $\int_{v_0}^{v} \frac{dv}{a(v)} = \int_{0}^{t} dt = t$, relating velocity and time through integration.

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [formulas, position-time, vertex]
- **Source:** "Parabolic Position-Time Graphs and the Vertex Formula"

**Front:** Given a quadratic position-time relation $x(t) = at^2 + bt + c$, what are the formulas for its vertex coordinates $(t_{\text{vertex}}, x_{\text{vertex}})?$
**Hint:** Use $-\frac{b}{2a}$ for time and $-\frac{D}{4a}$ (where $D = b^2 - 4ac$) for position.
**Solution:**
**Answer:** $t_{\text{vertex}} = -\frac{b}{2a}$ and $x_{\text{vertex}} = -\frac{D}{4a}$, where $D = b^2 - 4ac$ is the discriminant.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, kinematics, equation-of-motion]
- **Source:** "Calculus Derivation of v^2 = u^2 + 2as"

**Front:** Using the chain-rule relation $a = v\frac{dv}{dx}$, outline the first three steps to derive $v^2 = u^2 + 2as$ for constant acceleration.
**Hint:** Separate variables and set up definite integrals from initial to final states.
**Solution:**
**Answer:**
1. Write $a = v\frac{dv}{dx}$ and separate variables: $a\,dx = v\,dv$.
2. Set up definite integrals from $x_i$ to $x_f$ and $u$ to $v$: $\int_{x_i}^{x_f} a\,dx = \int_{u}^{v} v\,dv$.
3. Factor out constant $a$ and integrate: $a(x_f - x_i) = \frac{v^2}{2} - \frac{u^2}{2}$.

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, final-steps, constant-acceleration]
- **Source:** "Calculus Derivation of v^2 = u^2 + 2as"

**Front:** Complete the final steps of deriving $v^2 = u^2 + 2as$ from $a(x_f - x_i) = \frac{v^2 - u^2}{2}$.
**Hint:** Substitute displacement $s = x_f - x_i$ and multiply by 2.
**Solution:**
**Answer:**
1. Replace $x_f - x_i$ with displacement $s$: $as = \frac{v^2 - u^2}{2}$.
2. Multiply both sides by 2: $2as = v^2 - u^2$.
3. Rearrange to get the final equation: $v^2 = u^2 + 2as$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [worked-examples, position-dependent, acceleration]
- **Source:** "Progressive Worked Examples - Quick Check 2"

**Front:** A particle has acceleration $a(x) = 4x$. If velocity at $x = 1\text{ m}$ is $2\text{ m/s}$, find its speed at $x = 3\text{ m}$.
**Hint:** Use $\int_2^v v\,dv = \int_1^3 4x\,dx$.
**Solution:**
**Answer:**
1. Set up $\int_2^v v\,dv = \int_1^3 4x\,dx \implies \frac{v^2-4}{2} = [2x^2]_1^3$.
2. Evaluate: $2(9) - 2(1) = 16$. Thus $\frac{v^2-4}{2} = 16 \implies v^2 - 4 = 32$.
3. Solve $v^2 = 36 \implies v = 6\text{ m/s}$.

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [worked-examples, parabola, vertex]
- **Source:** "Progressive Worked Examples - Quick Check 3"

**Front:** For position $x(t) = 2t^2 - 8t + 10$, does the $x$-$t$ graph open upward or downward, and what is its vertex?
**Hint:** Check the sign of coefficient $a = 2$, then compute $t_{\text{vertex}} = -\frac{b}{2a}$ and $x_{\text{min}}$.
**Solution:**
**Answer:**
1. Since $a = 2 > 0$, the parabola opens upward with a minimum at the vertex.
2. $t_{\text{vertex}} = -\frac{-8}{2(2)} = 2\text{ s}$.
3. $x_{\min} = -\frac{(-8)^2 - 4(2)(10)}{4(2)} = -\frac{64 - 80}{8} = 2\text{ m}$, so vertex is $(2\text{ s}, 2\text{ m})$.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [exponential, velocity-dependent, integration]
- **Source:** "Common Mistakes and Quiz - Exponential Deceleration"

**Front:** A particle slows down with $a(v) = -2v$, starting at $v_0 = 10\text{ m/s}$. What is $v(t)$?
**Hint:** Separate variables: $\int_{10}^v \frac{dv}{-2v} = \int_0^t dt$.
**Solution:**
**Answer:**
1. Integrate: $-\frac{1}{2}\log_e\left(\frac{v}{10}\right) = t$.
2. Multiply by $-2$: $\log_e\left(\frac{v}{10}\right) = -2t$.
3. Exponentiate both sides: $v(t) = 10e^{-2t}$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [chain-rule, velocity, position]
- **Source:** "Solving Non-Uniform Acceleration Problems - Case 2"

**Front:** If a particle's velocity is given as $v(x) = 3x^2$, how do you find its acceleration at $x = 2\text{ m}$?
**Hint:** Differentiate $v(x)$ with respect to $x$ and use $a = v\frac{dv}{dx}$.
**Solution:**
**Answer:**
1. Find $\frac{dv}{dx} = \frac{d}{dx}(3x^2) = 6x$.
2. Multiply by $v$: $a = (3x^2)(6x) = 18x^3$.
3. Substitute $x = 2$: $a = 18(2^3) = 18(8) = 144\text{ m/s}^2$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, acceleration-types, setup]
- **Source:** "Solving Non-Uniform Acceleration Problems Flowchart"

**Front:** Compare the calculus setup for $a(t)$ versus $a(x)$: how do you initiate the integration in each case?
**Hint:** One integrates with respect to time $t$; the other integrates with respect to position $x$.
**Solution:**
**Answer:**
1. For $a(t)$, integrate $dv = a(t)\,dt$ with respect to time $t$.
2. For $a(x)$, use the chain rule $v\,dv = a(x)\,dx$ and integrate with respect to position $x$.

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [comparison, parabola-coefficients, turning-points]
- **Source:** "Parabolic Position-Time Graphs and the Vertex Formula"

**Front:** Compare the physical meaning of the vertex on an $x$-$t$ graph when $a > 0$ versus when $a < 0$.
**Hint:** Relate the vertex slope $\frac{dx}{dt}$ to velocity in both cases.
**Solution:**
**Answer:**
1. When $a > 0$ (upward parabola), the vertex represents a minimum position (turning point where velocity goes from negative to positive).
2. When $a < 0$ (downward parabola), the vertex represents a maximum position (turning point where velocity goes from positive to negative).

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, position-dependent, time-integration]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** Why is it incorrect to write $v = \int a(x)\,dt$ when acceleration is given as a function of position $x$?
**Hint:** Check whether $x$ remains constant or varies with time during time integration.
**Solution:**
**Answer:** Because position $x$ is not constant over time; treating $x$ as independent of $t$ during a time integral violates the chain rule. You must use $a = v\frac{dv}{dx}$.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, variable-separation, algebra]
- **Source:** "Common Mistakes and JEE Traps"

**Front:** What error occurs when attempting to integrate $a(v)\,dt$ directly without separating variables when $a$ depends on $v$?
**Hint:** The differential $dt$ does not match the function variable $v$.
**Solution:**
**Answer:** Integrating $a(v)$ directly with respect to $t$ is mathematically invalid because $v$ is a function of time, requiring division by $a(v)$ to separate $v$ and $t$ first.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagrams, parabola, vertex, assets]
- **Asset:** assets/parabola-upward-downward.webp
- **Source:** "Parabolic Position-Time Graphs and the Vertex Formula"

**Front:** According to the parabola comparison diagram, what distinguishes an upward-opening parabola from a downward-opening parabola?
**Hint:** Look at the sign of the leading coefficient $a$ in $y = ax^2 + bx + c$.
**Solution:**
**Answer:** An upward-opening parabola has $a > 0$ (minimum vertex), while a downward-opening parabola has $a < 0$ (maximum vertex).

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagrams, flowchart, calculus-setup]
- **Source:** "Solving Non-Uniform Acceleration Problems Flowchart"

**Front:** Based on the problem-solving flowchart, what initial question determines the entire calculus setup for a non-uniform acceleration problem?
**Hint:** Look at what variable acceleration depends on.
**Solution:**
**Answer:** Asking what variable acceleration depends on: time $t$, velocity $v$, or position $x$.

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, position-dependent, velocity]
- **Source:** "Quick Check & Quiz Integration"

**Front:** A particle moves with $a(x) = 2x + 1$. If velocity at $x = 0$ is $2\text{ m/s}$, what is its speed at $x = 2\text{ m}$?
**Hint:** Use $v\,dv = (2x + 1)\,dx$ and integrate from limits $2$ to $v$ and $0$ to $2$.
**Solution:**
**Answer:**
1. Integrate: $\frac{v^2 - 4}{2} = [x^2 + x]_0^2 = 4 + 2 = 6$.
2. Solve: $v^2 - 4 = 12 \implies v^2 = 16 \implies v = 4\text{ m/s}$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, velocity-dependent, exponential]
- **Source:** "Quick Check & Quiz Integration"

**Front:** A particle moves with $a(v) = -2v$, starting at $v_0 = 10\text{ m/s}$ at $t = 0$. Which expression gives $v(t)$?
**Hint:** Separate variables to get $\int_{10}^v \frac{dv}{-2v} = \int_0^t dt$.
**Solution:**
**Answer:**
1. Integrate: $-\frac{1}{2}\log_e\left(\frac{v}{10}\right) = t$.
2. Simplify and exponentiate: $\log_e\left(\frac{v}{10}\right) = -2t \implies v(t) = 10e^{-2t}$.
