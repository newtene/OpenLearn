---
deckId: "jee-physics-motion-in-one-dimension-differential-calculus-for-kinematics-deck-01"
lessonId: "jee-physics-motion-in-one-dimension-differential-calculus-for-kinematics"
title: "Differential Calculus for Kinematics Deck 1"
subject: "Physics"
chapter: "Motion In One Dimension"
description: "Core concepts of rates of change, secants, tangents, limits, and standard derivative formulas for kinematics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [kinematics, calculus, rates-of-change]
- **Source:** notes-sec-1

**Front:** What physical limitation makes differential calculus necessary for analyzing real-world motion such as car travel on a highway?
**Hint:** Think about the difference between total trip metrics and instantaneous speedometer readings.
**Solution:**
**Answer:** Real objects rarely move at a constant pace; while average speed measures overall progress over an interval ($120\text{ km}$ in $2\text{ hours}$), differential calculus captures exact rates of change at a single instant (such as a speedometer reading $85\text{ km/h}$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [average-rate, secant-line, graphs]
- **Source:** notes-sec-2

**Front:** How is the average rate of change of a variable $y$ with respect to $x$ defined graphically and algebraically over a finite interval?
**Hint:** Consider two points $(x_1, y_1)$ and $(x_2, y_2)$ on a curve $y = f(x)$.
**Solution:**
**Answer:** Algebraically, it is $\frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}$, which geometrically represents $\tan\theta$, the slope of the secant line joining the two points on the $y$-$x$ graph.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [instantaneous-rate, tangent-line, limits]
- **Source:** notes-sec-2

**Front:** How does the geometric representation of the average rate of change transform into the instantaneous rate of change as the interval shrinks?
**Hint:** Imagine sliding the second point on a curve closer and closer to the first point.
**Solution:**
**Answer:** As the interval $\Delta x \to 0$, the secant line rotates and becomes the tangent line touching the curve at a single point, making its slope ($\tan\theta$) equal to the instantaneous rate of change $\frac{dy}{dx}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [derivative, definition, limits]
- **Source:** notes-sec-2

**Front:** State the formal limit definition of the instantaneous rate of change (derivative) $\frac{dy}{dx}$.
**Hint:** Express it as the limit of the ratio of small changes $\Delta y$ and $\Delta x$ as $\Delta x$ approaches zero.
**Solution:**
**Answer:** $\frac{dy}{dx} = \lim_{\Delta x \to 0} \frac{\Delta y}{\Delta x}$, where $\Delta y = f(x + \Delta x) - f(x)$ and $\Delta x$ represents an infinitesimal increment.

---

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [slope, secant, tangent]
- **Source:** notes-sec-2

**Front:** Compare the geometric meaning and algebraic nature of a secant line versus a tangent line on a position-time or $y$-$x$ graph.
**Hint:** One spans a finite interval while the other touches a single point.
**Solution:**
**Answer:** A secant line connects two distinct points, giving the average rate of change over a finite interval ($\frac{\Delta y}{\Delta x}$). A tangent line touches a curve at exactly one point, giving the instantaneous rate of change ($\frac{dy}{dx}$) at that specific instant.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [velocity, kinematics, rates-of-change]
- **Source:** notes-sec-3

**Front:** How do the average velocity ($\langle v \rangle$) and instantaneous velocity ($v$) relate to position $r$ and time interval $\Delta t$ in 1D kinematics?
**Hint:** Replace finite differences ($\Delta$) with differential operators ($d$).
**Solution:**
**Answer:** Average velocity over an interval is $\langle v \rangle = \frac{\Delta r}{\Delta t} = \frac{r_2 - r_1}{t_2 - t_1}$, while instantaneous velocity at an exact instant is $v = \frac{dr}{dt} = \lim_{\Delta t \to 0} \frac{\Delta r}{\Delta t}$.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [physics-analogies, current, force]
- **Source:** notes-sec-3

**Front:** Express the instantaneous current ($I$) and instantaneous force ($F$) in terms of derivatives of charge ($q$) and momentum ($P$) with respect to time ($t$).
**Hint:** Use the exact same interval-to-instant conversion principle used for velocity.
**Solution:**
**Answer:** Instantaneous current is $I = \frac{dq}{dt}$ (replacing average current $\frac{\Delta q}{\Delta t}$), and instantaneous force is $F = \frac{dP}{dt}$ (replacing average force $\frac{\Delta P}{\Delta t}$).

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [power-rule, derivatives, formulas]
- **Source:** notes-sec-4

**Front:** State the standard power rule formula for differentiating $y = x^n$ with respect to $x$.
**Hint:** Bring the exponent down as a coefficient and subtract 1 from the power.
**Solution:**
**Answer:** $\frac{d}{dx}(x^n) = n x^{n-1}$, which applies for any real exponent $n$ (positive, negative, fractional, or zero).

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [constant-derivative, formulas]
- **Source:** notes-sec-4

**Front:** What is the derivative of any constant function $y = c$ with respect to $x$, and what is the physical intuition behind it?
**Hint:** Think about whether a fixed number changes as $x$ varies.
**Solution:**
**Answer:** $\frac{d}{dx}(c) = 0$. The physical intuition is that a constant never changes its value, so its rate of change with respect to any variable is strictly zero.

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [exponential, logarithm, formulas]
- **Source:** notes-sec-4

**Front:** State the derivatives of the natural exponential function $y = e^x$ and the natural logarithm function $y = \ln x$.
**Hint:** One of them is uniquely equal to its own derivative.
**Solution:**
**Answer:** For $y = e^x$, $\frac{dy}{dx} = e^x$. For $y = \ln x$, $\frac{dy}{dx} = \frac{1}{x}$ (where $x > 0$).

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-derivatives, formulas]
- **Source:** notes-sec-4

**Front:** State the derivatives of $y = \sin x$ and $y = \cos x$ with respect to $x$.
**Hint:** Watch out for the negative sign on one of them.
**Solution:**
**Answer:** $\frac{d}{dx}(\sin x) = \cos x$ and $\frac{d}{dx}(\cos x) = -\sin x$ (note that co-functions carry a negative sign).

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometric-derivatives, formulas]
- **Source:** notes-sec-4

**Front:** State the derivative of $y = \tan x$ with respect to $x$.
**Hint:** Express $\tan x$ as $\frac{\sin x}{\cos x}$ or recall its fundamental trigonometric derivative.
**Solution:**
**Answer:** $\frac{d}{dx}(\tan x) = \sec^2 x$, which is always positive for all real values of $x$ where $\tan x$ is defined.

---

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [power-rule, reciprocals, roots]
- **Source:** notes-sec-5-ex1

**Front:** Show step-by-step how to find the derivative of $y = \frac{1}{x^3}$ using negative exponents and the power rule.
**Hint:** Rewrite $\frac{1}{x^3}$ as $x^{-3}$ before differentiating.
**Solution:**
**Answer:** 
1. Rewrite as $y = x^{-3}$.
2. Apply power rule: $\frac{dy}{dx} = -3x^{-3-1} = -3x^{-4}$.
3. Express with positive exponent: $-\frac{3}{x^4}$.

---

## Card 14
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [fractional-exponents, power-rule]
- **Source:** notes-sec-5-ex1

**Front:** Derive $\frac{dy}{dx}$ for $y = \sqrt[4]{x^3}$ ($x^{3/4}$) using the power rule.
**Hint:** The exponent is $n = \frac{3}{4}$; subtract 1 from $\frac{3}{4}$.
**Solution:**
**Answer:** 
1. Identify exponent $n = \frac{3}{4}$.
2. Apply power rule: $\frac{d}{dx}(x^{3/4}) = \frac{3}{4}x^{\frac{3}{4} - 1}$.
3. Simplify exponent: $\frac{3}{4} - 1 = -\frac{1}{4}$, yielding $\frac{3}{4}x^{-1/4}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [sum-rule, polynomials]
- **Source:** notes-sec-5-ex2

**Front:** Find $\frac{dy}{dx}$ for the polynomial $y = 5x^4 + 4x^3 + 7$ using the sum rule.
**Hint:** Differentiate each term independently and note the derivative of the constant $7$.
**Solution:**
**Answer:** 
1. Apply sum rule term-by-term: $\frac{d}{dx}(5x^4) + \frac{d}{dx}(4x^3) + \frac{d}{dx}(7)$.
2. Compute individual derivatives: $5(4x^3) + 4(3x^2) + 0$.
3. Result: $20x^3 + 12x^2$.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [positive-negative-slope, graphical-behavior]
- **Source:** notes-sec-2

**Front:** What physical and graphical conclusion can you draw about a motion function $x(t)$ when its derivative $\frac{dx}{dt}$ is positive versus when it is negative?
**Hint:** Relate sign of velocity to displacement direction over time.
**Solution:**
**Answer:** When $\frac{dx}{dt} > 0$, position $x$ increases as time $t$ advances (motion in the positive coordinate direction); when $\frac{dx}{dt} < 0$, position $x$ decreases as time advances (motion in the negative direction).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, negative-exponents]
- **Source:** notes-sec-8

**Front:** Identify and correct the common beginner error when differentiating $y = x^{-2}$ with respect to $x$.
**Hint:** Check whether $-2 - 1$ equals $-1$ or $-3$.
**Solution:**
**Answer:** 
- **Wrong:** $\frac{d}{dx}(x^{-2}) = -2x^{-1}$ (adding instead of subtracting 1 from exponent).
- **Right:** $\frac{d}{dx}(x^{-2}) = -2x^{-2-1} = -2x^{-3} = -\frac{2}{x^3}$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [secant-line, geometry, visual]
- **Asset:** assets/secant-calculus.webp
- **Source:** notes-sec-2

**Front:** What does the secant line connecting two points $(x_1, y_1)$ and $(x_2, y_2)$ on a curve represent in differential calculus foundations?
**Hint:** Refer to the attached asset showing curve intersection.
**Solution:**
**Answer:** **Answer:** As shown in `assets/secant-calculus.webp`, the secant line represents the finite chord connecting two points on a curve, whose slope $\frac{\Delta y}{\Delta x} = \tan\theta$ gives the average rate of change over the interval $\Delta x$.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trigonometric-signs, co-functions]
- **Source:** notes-sec-8

**Front:** What common sign error occurs when differentiating co-functions like $\cos x$ or $\cot x$, and what is the correct rule?
**Hint:** Remember which trigonometric derivatives require a negative multiplier.
**Solution:**
**Answer:** 
- **Wrong:** $\frac{d}{dx}(\cos x) = \sin x$ (forgetting the negative sign).
- **Right:** Any standard trigonometric function starting with "co" ($\cos x, \cot x, \operatorname{cosec} x$) has a negative derivative: $\frac{d}{dx}(\cos x) = -\sin x$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-quiz, derivative-evaluation]
- **Source:** quiz-dck-3

**Front:** Evaluate the derivative $\frac{dy}{dx}$ for the function $y = x^2 + 4x^{-1/2} - 3x^{-2}$.
**Hint:** Differentiate each of the three terms separately using the power rule.
**Solution:**
**Answer:** 
1. Differentiate term by term: $\frac{d}{dx}(x^2) + 4\frac{d}{dx}(x^{-1/2}) - 3\frac{d}{dx}(x^{-2})$.
2. Apply power rule: $2x + 4\left(-\frac{1}{2}\right)x^{-3/2} - 3(-2)x^{-3}$.
3. Result: $2x - 2x^{-3/2} + 6x^{-3}$.
