---
deckId: "jee-physics-waves-and-sound-differential-wave-equation-and-general-wave-functions-deck-01"
lessonId: "jee-physics-waves-and-sound-differential-wave-equation-and-general-wave-functions"
title: "Differential Wave Equation and General Wave Functions"
subject: "Physics"
chapter: "Waves and Sound"
description: "Master the 1D differential wave equation, the general wave function f(ax ± bt), wave speed and direction sign rules, and finiteness tests for valid physical waves."
cardCount: 20
---

# Differential Wave Equation and General Wave Functions

Master the 1D differential wave equation, the general wave function f(ax ± bt), wave speed and direction sign rules, and finiteness tests for valid physical waves.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** wave-function, oscillating-quantity, wave-types
- **Source:** What Is Oscillating? The Physical Quantity $y(x, t)$

**Front:**
Does the oscillating quantity $y(x,t)$ in a wave have to oscillate simple harmonically? What kinds of disturbance shapes can travel as a wave according to the lesson?

**Hint:**
Think about whether only sine-shaped disturbances can propagate through a medium.

**Solution:**
**Answer:** No. The oscillation of $y$ may or may not be simple harmonic; any disturbance shape—such as a sharp pulse, a square bump, or a smooth sine wave—can travel as a wave.

- The wave description only requires some physical quantity $y$ to oscillate and for those oscillations to propagate.
- A travelling disturbance can be localized or extended; its shape is carried by the general wave function.
- Trap: do not assume "wave" means only a sinusoidal function.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** partial-derivative, notation, wave-equation
- **Source:** The 1D Differential Wave Equation

**Front:**
In the 1D differential wave equation, what does the partial derivative notation $\partial$ mean when differentiating with respect to $t$ or $x$?

**Hint:**
Think about how many independent variables $y$ depends on and which one is frozen during each differentiation.

**Solution:**
**Answer:** $\partial$ denotes a partial derivative: differentiate with respect to one variable while treating the other variable as a constant.

- When differentiating with respect to $t$, treat $x$ as a constant.
- When differentiating with respect to $x$, treat $t$ as a constant.
- This is needed because $y=y(x,t)$ depends on both position and time.
- Trap: apply ordinary differentiation rules one variable at a time.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** valid-wave, finiteness, conditions
- **Source:** The General Solution and Conditions for a Valid Wave

**Front:**
What two requirements must a function $y(x,t)$ satisfy to represent a valid physical wave?

**Hint:**
The lesson pairs a mathematical wave condition with a physical reality check on the values of $y$.

**Solution:**
**Answer:** (1) It must satisfy the differential wave equation—equivalently, a travelling wave can be written as $f(ax\pm bt)$—and (2) $y(x,t)$ must be finite everywhere and at all times for all real $x$ and $t$.

- Requirement 1 ensures the disturbance propagates as a wave at constant speed without changing its fundamental wave nature.
- Requirement 2 prevents unphysical blow-ups or undefined values.
- Both are necessary; satisfying the form $f(ax\pm bt)$ alone is not enough.
- Trap: a function can have the right argument form yet still fail to be a valid physical wave.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** wave-equation, differential-equation, wave-speed
- **Source:** The 1D Differential Wave Equation

**Front:**
Write the standard 1D differential wave equation and state what the constant $k$ equals in $\frac{\partial^2 y}{\partial t^2}=k\frac{\partial^2 y}{\partial x^2}$.

**Hint:**
Recall how the lesson relates the time acceleration of $y$ to the spatial curvature of the wave shape, and what the constant $k$ represents.

**Solution:**
**Answer:** $\displaystyle \frac{\partial^2 y}{\partial t^2}=v^2\frac{\partial^2 y}{\partial x^2}$, with $k=v^2$.

- The equation says the time acceleration of $y$ at a point is proportional to the spatial curvature of the wave shape at that point.
- $v$ is the wave speed in $\text{m/s}$, so $v^2$ has units of $\text{m}^2/\text{s}^2$.
- Trap: $k$ is $v^2$, not $v$ itself.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** general-solution, wave-function, argument-form
- **Source:** The General Solution and Conditions for a Valid Wave

**Front:**
Write the general solution of the 1D differential wave equation and state the conditions on $f$, $a$, and $b$.

**Hint:**
Think about how a disturbance that keeps its shape while moving at constant speed must depend on position and time.

**Solution:**
**Answer:** $\displaystyle y(x,t)=f(ax\pm bt)$, where $f$ is any twice-differentiable function and $a$ and $b$ are positive constants.

- The combined argument is linear in $x$ and $t$.
- The plus and minus alternatives correspond to opposite directions of travel.
- The function must still be checked for finiteness everywhere at all times to be a valid physical wave.
- Trap: writing a function in this form does not automatically make it a valid physical wave.

## Card 6

- **Type:** formula
- **Difficulty:** easy
- **Tags:** wave-speed, coefficient-ratio, units
- **Source:** Wave Speed and Sign Convention

**Front:**
For a wave written as $y(x,t)=f(ax\pm bt)$, how is the wave speed $v$ obtained from the coefficients $a$ and $b$, and what are the units of $a$ and $b$?

**Hint:**
Use dimensional consistency of the combined argument and remember that the argument is built from position and time.

**Solution:**
**Answer:** $\displaystyle v=\frac{b}{a}=\frac{\text{coefficient of }t}{\text{coefficient of }x}$, where $a$ has units of $\text{m}^{-1}$ and $b$ has units of $\text{s}^{-1}$.

- The argument $ax\pm bt$ must have consistent dimensions, so $a$ pairs with $x$ and $b$ pairs with $t$.
- Then $b/a$ has units $(\text{s}^{-1})/(\text{m}^{-1})=\text{m/s}$.
- Trap: do not invert the ratio; $a/b$ would have units of $\text{s/m}$.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** direction, sign-convention, propagation
- **Source:** Wave Speed and Sign Convention

**Front:**
State the direction-of-propagation rule for $y(x,t)=f(ax+bt)$ and $y(x,t)=f(ax-bt)$, including the note about swapped $x$ and $t$ terms such as $f(bt-ax)$.

**Hint:**
Track how $x$ must change as $t$ increases so that the argument inside $f$ stays constant.

**Solution:**
**Answer:** $f(ax+bt)$ travels in the negative $x$-direction; $f(ax-bt)$ travels in the positive $x$-direction. If $x$ and $t$ are swapped, opposite signs on the $x$-term and $t$-term mean $+x$, while the same sign means $-x$.

- With $f(ax+bt)$, keeping $ax+bt$ constant gives $\frac{dx}{dt}=-\frac{b}{a}<0$.
- With $f(ax-bt)$, keeping $ax-bt$ constant gives $\frac{dx}{dt}=+\frac{b}{a}>0$.
- Example of the swap note: $f(bt-ax)$ has opposite-signed $x$ and $t$ coefficients, so it moves along $+x$.
- Trap: the plus sign between $ax$ and $bt$ does not mean motion along $+x$.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** pulse, maximum-displacement, denominator-minimum
- **Source:** Progressive Worked Examples

**Front:**
For a moving pulse of the form $y(x,t)=\dfrac{A}{(ax\pm bt)^2+C}$ with $A>0$ and $C>0$, where does the peak occur and what is $y_{\max}$?

**Hint:**
Look at how the denominator is built from a squared real quantity and a positive constant.

**Solution:**
**Answer:** The peak occurs where $ax\pm bt=0$, and the maximum displacement is $\displaystyle y_{\max}=\frac{A}{C}$.

- Since $(ax\pm bt)^2\ge 0$, the denominator is at least $C$, so $y$ is largest when $(ax\pm bt)^2=0$.
- Because $C>0$, the denominator never vanishes, so the pulse is finite everywhere.
- The peak position obeys $ax\pm bt=0$, so it shifts with time at speed $b/a$.
- Trap: do not set the whole denominator equal to zero or use $y_{\max}=A$.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** wave-speed, constant-argument, derivation
- **Source:** Wave Speed and Sign Convention

**Front:**
Starting from the condition that a point of constant disturbance keeps the argument of $f(ax\pm bt)$ constant, derive the wave speed $v=b/a$.

**Hint:**
Differentiate the constancy condition with respect to time and interpret the magnitude of the resulting velocity.

**Solution:**
**Answer:** Setting $ax\pm bt=\text{constant}$ and differentiating with respect to $t$ gives $\frac{dx}{dt}=\mp\frac{b}{a}$, so the wave speed is $v=\left|\frac{dx}{dt}\right|=\frac{b}{a}$.

- For a point of constant disturbance (such as a crest), the value of $y$ stays fixed only if the argument $ax\pm bt$ stays fixed.
- Differentiating $ax\pm bt=\text{constant}$ with respect to $t$: $a\frac{dx}{dt}\pm b=0$.
- Hence $\frac{dx}{dt}=\mp\frac{b}{a}$; taking magnitude gives $v=\frac{b}{a}$.
- Trap: the sign tells direction, while the speed is always the positive magnitude $b/a$.

## Card 10

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** finiteness, bounds, exponential-pulse
- **Source:** Example 2: Identifying Valid Wave Functions

**Front:**
Explain why $y(x,t)=e^{-(x-vt)^2}$ satisfies the finiteness requirement for all real $x$ and all $t$.

**Hint:**
Examine the sign of the exponent using the fact that a real square is never negative.

**Solution:**
**Answer:** Since $(x-vt)^2\ge 0$ for all real $x$ and $t$, the exponent $-(x-vt)^2\le 0$, so $0<e^{-(x-vt)^2}\le 1$ everywhere and at all times.

- The squared term $(x-vt)^2$ is non-negative for all real values.
- Therefore the exponent of $e$ is non-positive, keeping the exponential bounded above by $1$.
- The exponential is always positive, so $y$ never becomes zero, infinite, or undefined.
- Trap: a function of $(x-vt)$ is not automatically finite—boundedness must be checked.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** wave-speed, direction, pulse-validity
- **Source:** Example 1: Speed, Direction, and Peak of a Pulse

**Front:**
A transverse pulse on a stretched string is described by $y(x,t)=\dfrac{6}{(4x-8t)^2+9}$, with $x$ and $y$ in metres and $t$ in seconds. Find its wave speed and direction of propagation.

**Hint:**
Match the pulse to the argument form $ax\pm bt$ and identify the coefficients of $x$ and $t$.

**Solution:**
**Answer:** $v=2\text{ m/s}$ along the positive $x$-direction.

- Compare with $f(ax\pm bt)$: $a=4\text{ m}^{-1}$ and $b=8\text{ s}^{-1}$.
- $v=\dfrac{b}{a}=\dfrac{8}{4}=2\text{ m/s}$.
- The sign between $4x$ and $8t$ is minus, so the pulse moves along $+x$.
- The pulse is valid because $(4x-8t)^2+9\ge 9>0$, keeping $y$ finite everywhere.
- Trap: do not read the minus sign as motion along $-x$.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** maximum-displacement, symmetry, pulse
- **Source:** Example 3: Symmetric Moving Pulse (JEE 1999)

**Front:**
A moving pulse is $y(x,t)=\dfrac{0.6}{(2x+3t)^2+4}$, where $x$ and $y$ are in metres and $t$ is in seconds. Find its maximum displacement and state whether the pulse is symmetric about its peak.

**Hint:**
Minimize the denominator for the peak, then inspect the pulse shape at $t=0$ for symmetry.

**Solution:**
**Answer:** $y_{\max}=0.15\text{ m}$, and yes, the pulse is symmetric about its peak.

- The peak occurs where $2x+3t=0$, giving $y_{\max}=\dfrac{0.6}{4}=0.15\text{ m}$.
- At $t=0$: $y(x,0)=\dfrac{0.6}{4x^2+4}$, which is unchanged when $x$ is replaced by $-x$.
- Hence $y(x,0)=y(-x,0)$ about the peak at $x=0$; the pulse is symmetric.
- Trap: do not divide $0.6$ by the $(2x+3t)^2$ term alone; the added $4$ stays in the denominator.

## Card 13

- **Type:** application
- **Difficulty:** medium
- **Tags:** quick-check, exponential-wave, direction
- **Source:** Quick Check (Try It Yourself)

**Front:**
A wave is described by $y(x,t)=5e^{-(2x+8t)^2}$, where $x$ and $y$ are in metres and $t$ is in seconds. Find the wave speed and direction of propagation.

**Hint:**
Rewrite the exponent as a function of a combined linear argument and compare it with the standard form.

**Solution:**
**Answer:** $v=4\text{ m/s}$ along the negative $x$-direction.

- The function is of the form $f(ax+bt)$ with $a=2\text{ m}^{-1}$ and $b=8\text{ s}^{-1}$.
- $v=\dfrac{b}{a}=\dfrac{8}{2}=4\text{ m/s}$.
- The sign between $2x$ and $8t$ is plus, so the wave travels along $-x$.
- It is finite everywhere since $0<y\le 5\text{ m}$.
- Trap: a plus sign in the argument corresponds to the negative $x$-direction.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** peak-tracking, pulse, position
- **Source:** Example 3: Symmetric Moving Pulse (JEE 1999)

**Front:**
A pulse $y(x,t)=\dfrac{0.6}{(2x+4t)^2+9}$ has its peak at $x=0$ when $t=0$. At what position is the peak located at $t=3\text{ s}$?

**Hint:**
Locate the peak by minimizing the denominator, then evaluate that condition at the given time.

**Solution:**
**Answer:** $x=-6\text{ m}$.

- Peak condition: the squared term is zero, so $2x+4t=0$.
- Substitute $t=3\text{ s}$: $2x+4(3)=0\implies 2x=-12\implies x=-6\text{ m}$.
- Check: $v=b/a=4/2=2\text{ m/s}$ and the plus sign gives negative $x$; in $3\text{ s}$ the peak shifts by $2\times 3=6\text{ m}$ left, from $x=0$ to $x=-6\text{ m}$.
- Trap: do not use $t=0$ only; the pulse is moving.

## Card 15

- **Type:** comparison
- **Difficulty:** easy
- **Tags:** wave-types, physical-quantity, table
- **Source:** What Is Oscillating? The Physical Quantity $y(x, t)$

**Front:**
Compare what the oscillating quantity $y(x,t)$ represents for (i) a transverse wave in a rope, (ii) a longitudinal sound wave in a gas, and (iii) an electromagnetic wave.

**Hint:**
Think about what is actually displaced or varying in each type of wave and how that relates to the propagation direction.

**Solution:**
**Answer:** Rope transverse wave: displacement of particles perpendicular to the rope from their mean position; longitudinal sound wave in a gas: displacement along the wave direction, or pressure difference $dP$, or density difference $d\rho$; electromagnetic wave: electric field $E$ and magnetic field $B$.

- Transverse rope wave: the medium oscillates perpendicular to propagation.
- Longitudinal gas sound wave: the medium oscillates along propagation; pressure and density differences also describe it.
- Electromagnetic wave: the oscillating fields are perpendicular to the direction of propagation.
- Trap: $y(x,t)$ is not always a mechanical displacement—it could be a field, pressure, or density variation.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** valid-wave, finiteness, classification
- **Source:** Example 2: Identifying Valid Wave Functions

**Front:**
All four functions $(x-vt)^2$, $\ln(x+vt)$, $e^{-(x-vt)^2}$, and $\dfrac{1}{x+vt}$ are written in the form $f(ax\pm bt)$. Compare them on finiteness and identify which one represents a valid wave.

**Hint:**
Evaluate each candidate over all real $x$ and $t$, paying attention to behavior at extreme values and any singular points.

**Solution:**
**Answer:** Only $e^{-(x-vt)^2}$ is finite everywhere at all times and hence represents a valid wave; the other three fail finiteness.

- $(x-vt)^2\to\infty$ as $x$ or $t$ grows, so it is unbounded.
- $\ln(x+vt)$ is undefined for $x+vt\le 0$ and diverges as $x+vt\to 0^+$ or $+\infty$.
- $1/(x+vt)$ diverges when $x=-vt$, where the denominator is zero.
- $e^{-(x-vt)^2}$ satisfies $0<y\le 1$ for all real $x$ and $t$.
- Trap: having the argument form $f(ax\pm bt)$ does not guarantee a valid physical wave.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** sign-convention, misconception, direction
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student sees $y(x,t)=f(4x+5t)$ and concludes that the "$+$" sign means the wave travels in the positive $x$-direction. What is the mistake, and what is the correct direction?

**Hint:**
Keep the argument constant and see which way $x$ must change as time increases.

**Solution:**
**Answer:** The conclusion is wrong: the wave travels in the negative $x$-direction.

- Keep the argument constant: $4x+5t=\text{constant}$.
- Differentiate with respect to $t$: $4\frac{dx}{dt}+5=0\implies \frac{dx}{dt}=-\frac{5}{4}<0$.
- As $t$ increases, $x$ decreases, so the wave moves along $-x$.
- Trap: for $f(ax+bt)$ the plus sign means negative $x$; for $f(ax-bt)$ the minus sign means positive $x$.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** finiteness, misconception, valid-wave
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is writing a function in the form $f(x-vt)$ or $f(x+vt)$ not enough by itself to guarantee a valid physical wave? Give counterexamples from the lesson.

**Hint:**
Think about whether every mathematical function of the combined argument stays well-behaved for all real positions and times.

**Solution:**
**Answer:** Because a valid wave must also remain finite everywhere and at all times; examples such as $(x-vt)^2$, $\ln(x+vt)$, and $\frac{1}{x+vt}$ have the argument form $f(ax\pm bt)$ yet fail finiteness.

- $(x-vt)^2$ grows without bound as $x$ or $t\to\pm\infty$.
- $\ln(x+vt)$ is undefined for $x+vt\le 0$ and unbounded near $0^+$ and $+\infty$.
- $\frac{1}{x+vt}$ blows up at $x=-vt$, where its denominator is zero.
- Trap: check for division by zero, invalid logarithm arguments, and unbounded growth before declaring a wave valid.

## Card 19

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** electromagnetic-wave, transverse, fields
- **Source:** What Is Oscillating? The Physical Quantity $y(x, t)$
- **Asset:** content/jee/chemistry/structure-of-atom/assets/em-wave-fields.webp

**Front:**
The diagram shows an electromagnetic wave with oscillating fields. Which physical quantities play the role of $y(x,t)$, and how are they oriented relative to the direction of propagation?

**Hint:**
Think about what varies in an electromagnetic wave and how that oscillation is oriented relative to the wave's travel.

**Solution:**
**Answer:** $y(x,t)$ represents the electric field $E$ and magnetic field $B$, which oscillate perpendicular to the direction of propagation.

- In an electromagnetic wave, the oscillating quantities are the electric and magnetic fields.
- The fields oscillate perpendicular to the direction in which the wave travels.
- Unlike a longitudinal sound wave, the oscillation is transverse to propagation.
- Trap: $y(x,t)$ does not have to represent a material particle's displacement.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** wave-equation, speed-from-equation, direction
- **Source:** Quick Check (Try It Yourself)

**Front:**
A wave satisfies $\dfrac{\partial^2 y}{\partial t^2}=25\dfrac{\partial^2 y}{\partial x^2}$ in SI units and travels along the negative $x$-direction. Find its wave speed and the sign that appears between $ax$ and $bt$ in $y(x,t)=f(ax\pm bt)$.

**Hint:**
Compare the given differential equation with the standard form and connect the direction to the sign rule for the combined argument.

**Solution:**
**Answer:** $v=5\text{ m/s}$, and the sign between $ax$ and $bt$ is plus: $y(x,t)=f(ax+bt)$.

- Comparing with $\frac{\partial^2 y}{\partial t^2}=v^2\frac{\partial^2 y}{\partial x^2}$ gives $v^2=25$.
- Taking the positive speed root: $v=\sqrt{25}=5\text{ m/s}$.
- Motion along the negative $x$-direction corresponds to the plus sign, $f(ax+bt)$.
- Trap: do not report $v=25$ or $v=-5\text{ m/s}$; speed is the positive root and direction is encoded in the sign.
