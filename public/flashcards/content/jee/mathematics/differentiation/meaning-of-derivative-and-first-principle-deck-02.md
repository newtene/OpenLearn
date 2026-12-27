---
deckId: "jee-mathematics-differentiation-meaning-of-derivative-and-first-principle-deck-02"
lessonId: "jee-mathematics-differentiation-meaning-of-derivative-and-first-principle"
title: "Meaning of Derivative and First Principle - Deck 2"
subject: "Mathematics"
chapter: "Differentiation"
description: "Advanced derivative evaluations, second-order tangents, differentiability checks at non-smooth points, and product rule traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [differentiability, limits, one-sided]
- **Source:** Notes / Example 7

**Front:** What condition must be satisfied by the left-hand derivative $f'(a^-)$ and right-hand derivative $f'(a^+)$ for the derivative $f'(a)$ to exist at a point $x = a$?
**Hint:** Both one-sided limits must exist and be equal.
**Solution:**
**Answer:** The derivative $f'(a)$ exists if and only if both the left-hand derivative $f'(a^-) = \lim_{h \to 0^+} \frac{f(a-h)-f(a)}{-h}$ and right-hand derivative $f'(a^+) = \lim_{h \to 0^+} \frac{f(a+h)-f(a)}{h}$ exist and are finite and equal to each other.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [second-order, derivatives, formulas]
- **Source:** Notes / Derivative Notations

**Front:** What is the formal operator definition of the second-order derivative $\frac{d^2y}{dx^2}$ in terms of the first-order derivative $\frac{dy}{dx}$?
**Hint:** Apply the differentiation operator $\frac{d}{dx}$ twice.
**Solution:**
**Answer:** $\frac{d^2y}{dx^2} = \frac{d}{dx}\left(\frac{dy}{dx}\right) = D^2y = f''(x)$.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [tangent-line, point-slope, geometry]
- **Source:** Notes / Example 3

**Front:** Given the point-slope form of a line passing through $(x_0, y_0)$ with slope $m$, how do you write the equation of the tangent line to a curve $y_1 = f'(x)$ at $x = x_0$?
**Hint:** The slope $m$ is given by the second derivative evaluated at $x_0$.
**Solution:**
**Answer:** $y - y_0 = m(x - x_0)$, where $y_0 = f'(x_0)$ and $m = f''(x_0)$.

## Card 4
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [algebraic-simplification, exponents, rules]
- **Source:** Notes / Example 2

**Front:** Simplify the compound expression $\left(\frac{x^a}{x^b}\right)^{a+b} \left(\frac{x^b}{x^c}\right)^{b+c} \left(\frac{x^c}{x^a}\right)^{c+a}$ for $x > 0$ before finding its derivative.
**Hint:** Use laws of exponents $(x^{p})^{q} = x^{pq}$ and add exponents when multiplying.
**Solution:**
**Answer:** 
1. Exponent sum is $(a^2-b^2) + (b^2-c^2) + (c^2-a^2) = 0$.
2. The expression simplifies to $x^0 = 1$.
3. Thus, its derivative with respect to $x$ is $0$.

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [trigonometry, double-angle, identities]
- **Source:** Notes / Example 2

**Front:** State the double-angle formulas for $\sin 2x$ and $1 + \cos 2x$ used in simplifying trigonometric quotients before differentiation.
**Hint:** Express in terms of $\sin x$ and $\cos x$.
**Solution:**
**Answer:** $\sin 2x = 2\sin x \cos x$ and $1 + \cos 2x = 2\cos^2 x$.

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [differentiability, first-principle, non-smooth]
- **Source:** Notes / Example 7

**Front:** How do you prove via first principle that $f'(0) = 0$ for $f(x) = x^{1/3}\sin x$ despite the apparent singularity in its derivative formula?
**Hint:** Evaluate the right-hand limit $f'(0^+)$ and left-hand limit $f'(0^-)$ directly from the definition.
**Solution:**
**Answer:** 
1. $f'(0^+) = \lim_{h \to 0^+} \frac{h^{1/3}\sin h}{h} = \lim_{h \to 0^+} h^{1/3}(\frac{\sin h}{h}) = 0 \times 1 = 0$.
2. $f'(0^-) = \lim_{h \to 0^+} \frac{(-h)^{1/3}\sin(-h)}{-h} = \lim_{h \to 0^+} (-h)^{1/3}(-\sin h)/(-h) = 0$.
3. Since $f'(0^+) = f'(0^-) = 0$, $f'(0)$ exists and equals $0$.

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [first-principle, linear, verification]
- **Source:** Notes / Quick Check 1

**Front:** Verify via first principle that the derivative of a linear function $f(x) = 3x + 5$ is equal to $3$.
**Hint:** Form the difference quotient $\frac{[3(x+h)+5] - (3x+5)}{h}$ and take the limit as $h \to 0$.
**Solution:**
**Answer:** 
1. Difference quotient is $\frac{3h}{h} = 3$.
2. Taking the limit as $h \to 0$ yields $\lim_{h \to 0} 3 = 3$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [tangent-line, second-order, curves]
- **Source:** Notes / Example 3

**Front:** For $y = x + \sin x$, find the point of tangency on the derivative curve $y_1 = f'(x)$ at $x = \frac{\pi}{3}$.
**Hint:** Evaluate $f'(x) = 1 + \cos x$ at $x = \pi/3$.
**Solution:**
**Answer:** 
1. First derivative is $y_1 = f'(x) = 1 + \cos x$.
2. At $x = \pi/3$, $y_1(\pi/3) = 1 + \cos(\pi/3) = 1 + 1/2 = 3/2$.
3. Point of tangency is $(\pi/3, 3/2)$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [tangent-line, slope, evaluation]
- **Source:** Notes / Example 3

**Front:** Continuing from Card 8 for $y = x + \sin x$ at $x = \frac{\pi}{3}$, what is the slope of the tangent line to the curve $y_1 = f'(x)$?
**Hint:** The slope is given by the second derivative $f''(\pi/3)$.
**Solution:**
**Answer:** 
1. Second derivative is $f''(x) = -\sin x$.
2. At $x = \pi/3$, slope $m = -\sin(\pi/3) = -\frac{\sqrt{3}}{2}$.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [tangent-equation, point-slope, final-form]
- **Source:** Notes / Example 3

**Front:** Write the complete equation of the tangent line to the curve $y_1 = f'(x)$ at $x = \frac{\pi}{3}$ for $y = x + \sin x$.
**Hint:** Substitute point $(\pi/3, 3/2)$ and slope $-\frac{\sqrt{3}}{2}$ into point-slope form.
**Solution:**
**Answer:** Using $y - y_0 = m(x - x_0)$, we get $y - \frac{3}{2} = -\frac{\sqrt{3}}{2}\left(x - \frac{\pi}{3}\right)$.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [second-order, substitution, exponential]
- **Source:** Notes / Quick Check 3

**Front:** If $y = 5e^{2x}$, calculate the value of the second derivative $\frac{d^2y}{dx^2}$ at $x = 0$.
**Hint:** Apply chain rule twice: first derivative gives $10e^{2x}$, second gives $20e^{2x}$.
**Solution:**
**Answer:** 
1. $\frac{dy}{dx} = 10e^{2x}$.
2. $\frac{d^2y}{dx^2} = 20e^{2x}$.
3. At $x = 0$, value is $20e^0 = 20$.

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [algebra-of-derivatives, polynomials, evaluation]
- **Source:** Notes / Section 2

**Front:** Find the derivative of $f(x) = 4x^3 - 5x^2 + 7x - 12$ using standard power and constant rules.
**Hint:** Differentiate term by term using linearity.
**Solution:**
**Answer:** 
1. $\frac{d}{dx}(4x^3) = 12x^2$.
2. $\frac{d}{dx}(-5x^2) = -10x$.
3. $\frac{d}{dx}(7x) = 7$, and $\frac{d}{dx}(-12) = 0$.
4. Result: $12x^2 - 10x + 7$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [first-derivative, second-derivative, geometric-meaning]
- **Source:** Notes / Derivative Notations

**Front:** Compare the geometric meaning of the first derivative $f'(x)$ and the second derivative $f''(x)$ on a smooth curve $y = f(x)$.
**Hint:** One measures tangent slope, the other measures curvature/concavity.
**Solution:**
**Answer:** The first derivative $f'(x)$ gives the slope of the tangent line (rate of change of $y$), whereas the second derivative $f''(x)$ gives the rate of change of the slope itself (measuring concavity and bending of the curve).

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [degrees-radians, limits, trigonometry]
- **Source:** Notes / Common Mistakes & JEE Traps

**Front:** Why does the standard derivative formula $\frac{d}{dx}(\sin x) = \cos x$ fail when $x$ is measured in degrees instead of radians?
**Hint:** Check the limit $\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$ angle unit requirement.
**Solution:**
**Answer:** The limit $\lim_{\theta \to 0}\frac{\sin\theta}{\theta} = 1$ is valid exclusively when $\theta$ is in radians. If $x^\circ = \frac{\pi x}{180}$ radians, $\frac{d}{dx}(\sin x^\circ) = \frac{\pi}{180}\cos x^\circ$.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, product-rule, differentiability]
- **Source:** Notes / Example 7

**Front:** Explain why applying the product rule blindly to $f(x) = x^{1/3}\sin x$ at $x = 0$ leads to a false conclusion that $f'(0)$ does not exist.
**Hint:** Look at the resulting term $x^{-2/3}$ and division by zero at $x = 0$.
**Solution:**
**Answer:** The product rule formula $f'(x) = x^{1/3}\cos x + \frac{1}{3}x^{-2/3}\sin x$ contains $x^{-2/3} = \frac{1}{x^{2/3}}$, which is undefined at $x = 0$. However, the product rule requires $f'(x)$ to be continuous at $x = 0$, so one must evaluate via first-principle limits instead.

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, notation, higher-order]
- **Source:** Notes / Derivative Notations

**Front:** What is the danger of confusing the notation $y_2$ or $f''(x)$ with $(f'(x))^2$ in calculus problems?
**Hint:** One is the second derivative $\frac{d^2y}{dx^2}$, the other is the square of the first derivative.
**Solution:**
**Answer:** $y_2$ or $f''(x)$ represents the second-order derivative $\frac{d}{dx}(\frac{dy}{dx})$, whereas $(f'(x))^2$ represents the square of the first derivative. They are completely different mathematical operations.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [geometry, limit-secant, tangent-rotation]
- **Source:** Notes / Section 1 / Geometrical Meaning

**Front:** Describe how the secant line rotates into a tangent line in the limit $\Delta x \to 0$ as illustrated in calculus graphs.
**Hint:** Think of the chord connecting two points pivoting around one fixed point.
**Solution:**
**Answer:** As $\Delta x \to 0$, the secant chord connecting $P(x, f(x))$ and $Q(x+\Delta x, f(x+\Delta x))$ pivots around $P$ as $Q$ slides down the curve, settling into the limiting position of the tangent line at $P$.

## Card 18
- **Type:** application
- **Difficulty:** hard
- **Tags:** [physics, velocity, acceleration]
- **Source:** Notes / Section 1 / Physical Meaning

**Front:** If the position $S$ of a particle moving along a straight line is given by $S(t) = t^3 - 6t^2 + 9t$, what are the physical meanings of $\frac{dS}{dt}$ and $\frac{d^2S}{dt^2}$?
**Hint:** First derivative of position and second derivative of position with respect to time $t$.
**Solution:**
**Answer:** $\frac{dS}{dt}$ represents the instantaneous velocity of the particle at time $t$, and $\frac{d^2S}{dt^2}$ represents its instantaneous acceleration at time $t$.

## Card 19
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [rate-of-change, units, dimensions]
- **Source:** Notes / Section 1

**Front:** If $y$ represents distance in meters and $x$ represents time in seconds, what are the units of the average rate $\frac{\Delta y}{\Delta x}$ and the instantaneous rate $\frac{dy}{dx}$?
**Hint:** Units of numerator divided by units of denominator.
**Solution:**
**Answer:** Both the average rate of change and the instantaneous rate of change have units of meters per second (m/s).

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-anchor, first-principle, limits]
- **Source:** Notes / Section 1

**Front:** In the first-principle workflow for finding $f'(x)$, what is the specific role of step 3 (algebraic or trigonometric simplification)?
**Hint:** Why can't we substitute $h = 0$ immediately in step 1 or 2?
**Solution:**
**Answer:** Substituting $h = 0$ directly in the difference quotient $\frac{f(x+h)-f(x)}{h}$ yields the indeterminate form $\frac{0}{0}$. Step 3 simplifies the expression to algebraically or trigonometrically cancel $h$ from the denominator so the limit can be safely evaluated.
