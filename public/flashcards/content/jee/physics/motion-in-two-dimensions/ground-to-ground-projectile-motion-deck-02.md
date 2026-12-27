---
deckId: "jee-physics-motion-in-two-dimensions-ground-to-ground-projectile-motion-deck-02"
lessonId: "jee-physics-motion-in-two-dimensions-ground-to-ground-projectile-motion"
title: "Ground-to-Ground Projectile Motion Flight Parameters and Trajectory"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Time of flight, maximum height, horizontal range, maximum range, complementary angles, and trajectory equations."
cardCount: 20
---

# Ground-to-Ground Projectile Motion Flight Parameters and Trajectory

Time of flight, maximum height, horizontal range, maximum range, complementary angles, and trajectory equations.

## Card 1

- **Type:** formula
- **Difficulty:** easy
- **Tags:** time-of-flight, formula, kinematics
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
What is the formula for the total time of flight $T$ for a projectile launched from level ground at speed $u$ and angle $\theta$?

**Hint:**
Set vertical displacement $y = 0$ at $t = T$ in the vertical motion equation.

**Solution:**
**Answer:** $T = \frac{2u\sin\theta}{g} = \frac{2u_y}{g}$.

- Derived by solving $(u\sin\theta)T - \frac{1}{2}gT^2 = 0$ for $T \neq 0$.
- Directly proportional to the initial vertical velocity component $u_y$.
- Inversely proportional to acceleration due to gravity $g$.

## Card 2

- **Type:** formula
- **Difficulty:** easy
- **Tags:** maximum-height, formula, peak
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
What is the formula for the maximum height $H$ reached by a ground-to-ground projectile?

**Hint:**
Use $v_y^2 = u_y^2 + 2a_y s_y$ with $v_y = 0$ at the peak and $s_y = H$.

**Solution:**
**Answer:** $H = \frac{u^2\sin^2\theta}{2g} = \frac{u_y^2}{2g}$.

- Derived from $0 = (u\sin\theta)^2 - 2gH$.
- Depends only on the initial vertical velocity component $u\sin\theta$.
- Maximum possible height occurs when thrown straight up ($\theta = 90^\circ$).

## Card 3

- **Type:** formula
- **Difficulty:** easy
- **Tags:** horizontal-range, formula, kinematics
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
What is the formula for the horizontal range $R$ of a ground-to-ground projectile launched at speed $u$ and angle $\theta$?

**Hint:**
Multiply the constant horizontal velocity $u\cos\theta$ by the total time of flight $T$.

**Solution:**
**Answer:** $R = \frac{u^2\sin(2\theta)}{g} = \frac{2u_x u_y}{g}$.

- Obtained by computing $(u\cos\theta)\left(\frac{2u\sin\theta}{g}\right)$.
- Uses the trigonometric identity $\sin(2\theta) = 2\sin\theta\cos\theta$.
- Represents total horizontal distance covered before returning to launch level.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** maximum-range, formula, trigonometry
- **Source:** General Results and Special Cases

**Front:**
What launch angle $\theta$ yields the maximum horizontal range $R_{\max}$ for a given launch speed $u$, and what is that maximum range?

**Hint:**
Maximize $\sin(2\theta)$ in the horizontal range formula.

**Solution:**
**Answer:** $\theta = 45^\circ$, yielding $R_{\max} = \frac{u^2}{g}$.

- $\sin(2\theta)$ reaches its maximum value of $1$ when $2\theta = 90^\circ$.
- Substituting $\theta = 45^\circ$ into $R = \frac{u^2\sin(2\theta)}{g}$ gives $\frac{u^2}{g}$.
- This represents the greatest possible horizontal throw distance on flat ground.

## Card 5

- **Type:** definition
- **Difficulty:** easy
- **Tags:** complementary-angles, range, symmetry
- **Source:** General Results and Special Cases

**Front:**
What happens to the horizontal range of a projectile when it is launched at two complementary angles $\alpha$ and $90^\circ - \alpha$ with the same speed $u$?

**Hint:**
Check the sine double-angle values for $\sin(2\alpha)$ and $\sin(2(90^\circ - \alpha))$.

**Solution:**
**Answer:** Both angles yield the exact same horizontal range $R$.

- $\sin 2(90^\circ - \alpha) = \sin(180^\circ - 2\alpha) = \sin(2\alpha)$.
- Although ranges are equal, maximum heights and times of flight differ.
- The steeper angle has a higher peak and longer flight time.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** range-equals-height, condition, angle
- **Source:** General Results and Special Cases

**Front:**
What is the launch angle condition for a ground-to-ground projectile when its horizontal range $R$ equals its maximum height $H$?

**Hint:**
Equate $\frac{u^2\sin(2\theta)}{g}$ to $\frac{u^2\sin^2\theta}{2g}$ and simplify using $\sin(2\theta) = 2\sin\theta\cos\theta$.

**Solution:**
**Answer:** $\tan\theta = 4$, which means $\theta = \tan^{-1}(4)$ (approximately $76^\circ$).

- Setting $R = H$ gives $2\sin\theta\cos\theta = \frac{\sin^2\theta}{2}$.
- Cancelling terms yields $4\cos\theta = \sin\theta$, so $\tan\theta = 4$.

## Card 7

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** trajectory-equation, parabola, elimination
- **Source:** Equation of Trajectory

**Front:**
How do we eliminate time $t$ from the horizontal and vertical position equations to find the trajectory equation $y(x)$?

**Hint:**
Solve $x = (u\cos\theta)t$ for $t$ and substitute it into the equation for $y(t)$.

**Solution:**
**Answer:** Express $t = \frac{x}{u\cos\theta}$ from $x = (u\cos\theta)t$ and substitute into $y = (u\sin\theta)t - \frac{1}{2}gt^2$.

- $y = (u\sin\theta)\left(\frac{x}{u\cos\theta}\right) - \frac{1}{2}g\left(\frac{x}{u\cos\theta}\right)^2$.
- Simplifies to $y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}$.
- Proves the trajectory is a downward-opening parabola.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** trajectory-form, range, coordinates
- **Source:** Equation of Trajectory

**Front:**
Write the alternative form of the trajectory equation that expresses $y$ in terms of $x$, $\tan\theta$, and the horizontal range $R$.

**Hint:**
Factor out $x\tan\theta$ from the standard trajectory equation and use the definition of $R$.

**Solution:**
**Answer:** $y = x\tan\theta \left(1 - \frac{x}{R}\right)$.

- Derived by factoring $x\tan\theta$ from $y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}$.
- Very useful when $x$, $y$, and range $R$ are known or given in a problem.
- Automatically gives $y = 0$ when $x = R$.

## Card 9

- **Type:** application
- **Difficulty:** medium
- **Tags:** numerical, vertical-angle, range
- **Source:** Progressive Worked Examples (Example 2)

**Front:**
A body is projected with speed $30\text{ m/s}$ at an angle of $30^\circ$ with the **vertical**. Taking $g = 10\text{ m/s}^2$, what is its horizontal range $R$?

**Hint:**
First convert the angle with the vertical to the angle with the horizontal ($\theta = 60^\circ$).

**Solution:**
**Answer:** $R = 45\sqrt{3}\text{ m}$.

- $\theta = 90^\circ - 30^\circ = 60^\circ$.
- $R = \frac{30^2 \sin(120^\circ)}{10} = \frac{900 \times \frac{\sqrt{3}}{2}}{10} = 45\sqrt{3}\text{ m}$.

## Card 10

- **Type:** application
- **Difficulty:** hard
- **Tags:** numerical, bullet-spread, area
- **Source:** Progressive Worked Examples (Example 4)

**Front:**
Bullets are fired in all directions from the ground with speed $v$. What is the maximum area on the ground covered by these bullets?

**Hint:**
The maximum horizontal range $R_{\max}$ forms the radius of the circular spread area on the ground.

**Solution:**
**Answer:** $\text{Area} = \frac{\pi v^4}{g^2}$.

- $R_{\max} = \frac{v^2}{g}$ (at $\theta = 45^\circ$).
- The spread area is a circle of radius $R_{\max}$: $\text{Area} = \pi(R_{\max})^2$.
- Substituting gives $\pi \left(\frac{v^2}{g}\right)^2 = \frac{\pi v^4}{g^2}$.

## Card 11

- **Type:** definition
- **Difficulty:** easy
- **Tags:** vertex, peak, trajectory
- **Source:** Equation of Trajectory

**Front:**
What are the coordinates $(x, y)$ of the vertex (highest point) of a projectile trajectory in terms of its horizontal range $R$ and maximum height $H$?

**Hint:**
The peak occurs halfway through the total horizontal range.

**Solution:**
**Answer:** $\left(\frac{R}{2}, H\right)$.

- Horizontal position at peak is exactly half the total range ($x = \frac{R}{2}$).
- Vertical position at peak is the maximum height ($y = H$).
- The trajectory is perfectly symmetric about $x = \frac{R}{2}$.

## Card 12

- **Type:** trap
- **Difficulty:** medium
- **Tags:** vertical-angle-trap, misconception, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is plugging a given angle directly into $\sin\theta$ when it is measured with the **vertical** a dangerous JEE trap?

**Hint:**
Standard projectile formulas derive $\theta$ strictly relative to the horizontal axis.

**Solution:**
**Answer:** Standard formulas define $\theta$ as the angle with the horizontal; using the vertical angle directly in $\sin\theta$ and $\cos\theta$ inverts components.

- If angle with vertical is $\alpha$, horizontal angle is $\theta = 90^\circ - \alpha$.
- Using $\alpha$ directly swaps $u_x$ and $u_y$, ruining all range and height calculations.
- Always verify whether the angle is given with horizontal or vertical.

## Card 13

- **Type:** diagram
- **Difficulty:** easy
- **Tags:** asset, trajectory-params, angles
- **Asset:** assets/projectile-trajectory-params.webp
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
According to the trajectory parameters diagram in the asset, how is maximum height $H$ positioned relative to the total horizontal range $R$?

**Hint:**
Look at the symmetry of the parabolic curve with respect to its apex.

**Solution:**
**Answer:** The maximum height $H$ occurs exactly at the midpoint of the horizontal range ($x = \frac{R}{2}$).

- The trajectory is perfectly symmetric about the vertical line passing through the peak.
- Time of ascent equals time of descent, placing the peak at $x = \frac{R}{2}$.

## Card 14

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-anchor, complementary, multiple-choice
- **Source:** Quiz Question 4 (Adapted)

**Front:**
Two projectiles are launched with identical initial speed $u$ at angles $30^\circ$ and $60^\circ$ to the horizontal. How do their horizontal ranges and maximum heights compare?

**Hint:**
Check if the angles are complementary and how $\sin^2\theta$ behaves for $30^\circ$ versus $60^\circ$.

**Solution:**
**Answer:** They have identical horizontal ranges, but the $60^\circ$ projectile achieves a greater maximum height.

- Complementary angles ($30^\circ + 60^\circ = 90^\circ$) give equal ranges $R$.
- Maximum height $H \propto \sin^2\theta$, so $\sin^2 60^\circ > \sin^2 30^\circ$, making $H_{60^\circ} > H_{30^\circ}$.

## Card 15

- **Type:** definition
- **Difficulty:** easy
- **Tags:** trajectory-equation, quadratic, parabola
- **Source:** Equation of Trajectory

**Front:**
Why does the trajectory equation $y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}$ represent a parabola opening downwards?

**Hint:**
Examine the mathematical form of $y$ as a function of $x$ and the sign of the $x^2$ coefficient.

**Solution:**
**Answer:** It is a quadratic polynomial in $x$ of the form $y = Ax - Bx^2$ where $A = \tan\theta > 0$ and $B = \frac{g}{2u^2\cos^2\theta} > 0$.

- The negative sign on the $x^2$ term makes the parabola open downwards.
- The constant term is zero because the projectile starts at the origin $(0,0)$.

## Card 16

- **Type:** formula
- **Difficulty:** medium
- **Tags:** trajectory-form, tan-theta, equation
- **Source:** Equation of Trajectory

**Front:**
Write the alternative trajectory equation form that uses $(1 + \tan^2\theta)$ in place of $\frac{1}{\cos^2\theta}$.

**Hint:**
Use the trigonometric identity $\sec^2\theta = 1 + \tan^2\theta$.

**Solution:**
**Answer:** $y = x\tan\theta - \frac{gx^2(1 + \tan^2\theta)}{2u^2}$.

- Derived by substituting $\sec^2\theta = 1 + \tan^2\theta$ into the standard trajectory denominator.
- Useful when solving for launch angle $\theta$ given coordinates $(x,y)$ and initial speed $u$.
- Results in a quadratic equation in terms of $\tan\theta$.

## Card 17

- **Type:** application
- **Difficulty:** hard
- **Tags:** wall-clearing, trajectory-equation, numerical
- **Source:** Quick Check (Try It Yourself - Question 3)

**Front:**
A ball clears a $4\text{ m}$ wall at $x = 4\text{ m}$ and lands at $R = 18\text{ m}$. Using $y = x\tan\theta\left(1 - \frac{x}{R}\right)$, find $\tan\theta$.

**Hint:**
Substitute $x = 4$, $y = 4$, and $R = 18$ into the range-form trajectory equation and solve for $\tan\theta$.

**Solution:**
**Answer:** $\tan\theta = \frac{9}{7}$.

- $4 = 4\tan\theta\left(1 - \frac{4}{18}\right) = 4\tan\theta\left(\frac{14}{18}\right) = 4\tan\theta\left(\frac{7}{9}\right)$.
- Divide by $4$: $1 = \frac{7}{9}\tan\theta \implies \tan\theta = \frac{9}{7}$.

## Card 18

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** asset, different-angles, trajectory
- **Asset:** assets/projectile-different-angles.webp
- **Source:** General Results and Special Cases

**Front:**
In the projectile trajectories diagram (asset), what geometric property links the intersecting curves for complementary angles?

**Hint:**
Look at where the curves land along the horizontal axis.

**Solution:**
**Answer:** Curves launched at complementary angles (e.g., $30^\circ$ and $60^\circ$) land at the exact same horizontal position $R$ on the ground.

- Demonstrates equal range for complementary angles visually.
- The steeper curve arches higher while the shallower curve stays lower.

## Card 19

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-anchor, minimum-time, inclination
- **Source:** Quiz Question 5 (Adapted)

**Front:**
A projectile is thrown with speed $100\text{ m/s}$ at $60^\circ$ to the horizontal ($g = 10\text{ m/s}^2$). What is the minimum time after which its velocity vector is inclined at $45^\circ$ to the horizontal?

**Hint:**
Set $v_y = v_x$ during the upward motion where $\tan 45^\circ = 1$.

**Solution:**
**Answer:** $t = 5(\sqrt{3} - 1)\text{ s}$.

- $u_x = 50\text{ m/s}$ and $u_y = 50\sqrt{3}\text{ m/s}$.
- At $45^\circ$ inclination while rising, $v_y = v_x \implies 50\sqrt{3} - 10t = 50$.
- $10t = 50(\sqrt{3} - 1) \implies t = 5(\sqrt{3} - 1)\text{ s}$.

## Card 20

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** maximum-height, max-range, relation
- **Source:** General Results and Special Cases

**Front:**
What is the mathematical relationship between the maximum possible height $H_{\max}$ (thrown straight up) and the maximum horizontal range $R_{\max}$ (thrown at $45^\circ$) for a given launch speed $u$?

**Hint:**
Compare $H_{\max} = \frac{u^2}{2g}$ with $R_{\max} = \frac{u^2}{g}$.

**Solution:**
**Answer:** $H_{\max} = \frac{R_{\max}}{2}$, or $R_{\max} = 2H_{\max}$.

- $H_{\max} = \frac{u^2\sin^2(90^\circ)}{2g} = \frac{u^2}{2g}$.
- $R_{\max} = \frac{u^2\sin(90^\circ)}{g} = \frac{u^2}{g}$.
- Thus $H_{\max}$ is exactly half of $R_{\max}$.
