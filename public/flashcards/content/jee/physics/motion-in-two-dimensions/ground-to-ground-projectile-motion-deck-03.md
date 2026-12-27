---
deckId: "jee-physics-motion-in-two-dimensions-ground-to-ground-projectile-motion-deck-03"
lessonId: "jee-physics-motion-in-two-dimensions-ground-to-ground-projectile-motion"
title: "Ground-to-Ground Projectile Motion Advanced Applications and Trajectory Analysis"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Advanced trajectory problems, tangent forms, target clearance, velocity perpendicularity, and comprehensive problem-solving techniques."
cardCount: 20
---

# Ground-to-Ground Projectile Motion Advanced Applications and Trajectory Analysis

Advanced trajectory problems, tangent forms, target clearance, velocity perpendicularity, and comprehensive problem-solving techniques.

## Card 1

- **Type:** formula
- **Difficulty:** medium
- **Tags:** trajectory-equation, tan-theta-form, quadratic
- **Source:** Equation of Trajectory

**Front:**
Write the trajectory equation form that includes $(1 + \tan^2\theta)$, and explain why it is particularly useful when solving for launch angle $\theta$.

**Hint:**
Use the trigonometric secant identity $\sec^2\theta = 1 + \tan^2\theta$ in the standard trajectory denominator.

**Solution:**
**Answer:** $y = x\tan\theta - \frac{gx^2(1 + \tan^2\theta)}{2u^2}$. It is useful because it gives a quadratic equation purely in terms of $\tan\theta$.

- $\frac{1}{\cos^2\theta} = \sec^2\theta = 1 + \tan^2\theta$.
- Substituting this yields a quadratic in $\tan\theta$ when $x$, $y$, and $u$ are known.
- Can yield two possible launch angles for a given target point $(x,y)$.

## Card 2

- **Type:** application
- **Difficulty:** hard
- **Tags:** velocity-perpendicular, time, dot-product
- **Source:** Progressive Worked Examples (Example 1)

**Front:**
For a projectile launched at $u = 100\text{ m/s}$ and $\theta = 53^\circ$, at what time $t$ is the final velocity vector **perpendicular** to the initial velocity vector?

**Hint:**
Two vectors are perpendicular when their dot product is zero: $\vec{u} \cdot \vec{V} = 0$.

**Solution:**
**Answer:** $t = 12.5\text{ s}$.

- $\vec{u} \cdot \vec{V} = u_x v_x + u_y v_y = 0$.
- $u_x(u\cos\theta) + u_y(u\sin\theta - gt) = 0 \implies u^2\cos^2\theta + u^2\sin^2\theta - u_y gt = 0$.
- $u^2 - u_y gt = 0 \implies t = \frac{u^2}{u_y g} = \frac{100^2}{80 \times 10} = \frac{10000}{800} = 12.5\text{ s}$.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** projectile-parabola, vertex, geometry
- **Source:** Equation of Trajectory

**Front:**
Where is the vertex (highest point) of the parabolic trajectory located in terms of horizontal range $R$ and maximum height $H$?

**Hint:**
Use the symmetry of the parabola and the time to reach peak height.

**Solution:**
**Answer:** At coordinates $\left(\frac{R}{2}, H\right)$.

- The horizontal midpoint is $x = \frac{R}{2}$.
- At this point, the vertical coordinate reaches its maximum value $y = H$.
- The vertex formula for $y = Ax - Bx^2$ confirms $x_{\text{vertex}} = \frac{A}{2B} = \frac{R}{2}$.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** radius-of-curvature, peak, acceleration
- **Source:** Splitting Motion into Horizontal and Vertical Components

**Front:**
What is the radius of curvature $\rho$ of a projectile's path at its highest point when launched at speed $u$ and angle $\theta$?

**Hint:**
At the peak, centripetal acceleration is provided entirely by the normal component of gravity: $a_n = g = \frac{v^2}{\rho}$.

**Solution:**
**Answer:** $\rho = \frac{(u\cos\theta)^2}{g}$.

- At the apex, speed is $v = u\cos\theta$ and acceleration perpendicular to velocity is $g$.
- Using centripetal formula $a_n = \frac{v^2}{\rho} \implies g = \frac{(u\cos\theta)^2}{\rho}$.
- Solves to $\rho = \frac{u^2\cos^2\theta}{g}$.

## Card 5

- **Type:** application
- **Difficulty:** hard
- **Tags:** minimum-speed, path, dynamics
- **Source:** Velocity Vector, Speed, and Direction at Time t

**Front:**
At what point along a ground-to-ground projectile's trajectory is its speed minimum, and what is that minimum speed?

**Hint:**
Recall how horizontal and vertical velocity components contribute to total speed during flight.

**Solution:**
**Answer:** The speed is minimum at the highest point (apex) of the trajectory, and its value is $u\cos\theta$.

- Total speed $v = \sqrt{(u\cos\theta)^2 + (u\sin\theta - gt)^2}$.
- The second term vanishes at the peak ($t = \frac{u\sin\theta}{g}$).
- Since $u\cos\theta$ is constant, the minimum possible speed is $u\cos\theta$.

## Card 6

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** maximum-range, proof, calculus
- **Source:** General Results and Special Cases

**Front:**
Show using calculus why the horizontal range $R = \frac{u^2\sin(2\theta)}{g}$ is maximized at $\theta = 45^\circ$.

**Hint:**
Take the derivative of $R$ with respect to $\theta$ and set $\frac{dR}{d\theta} = 0$.

**Solution:**
**Answer:** $\frac{dR}{d\theta} = \frac{2u^2\cos(2\theta)}{g} = 0 \implies 2\theta = 90^\circ \implies \theta = 45^\circ$.

- Derivative of $\sin(2\theta)$ is $2\cos(2\theta)$.
- Setting cosine to zero gives $2\theta = 90^\circ$ (since second derivative is negative, it's a maximum).
- Thus $R$ is maximum at $\theta = 45^\circ$.

## Card 7

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** time-of-flight, complementary, comparison
- **Source:** General Results and Special Cases

**Front:**
Compare the total times of flight $T_1$ and $T_2$ for two projectiles launched at complementary angles $\alpha$ and $90^\circ - \alpha$ with the same speed $u$.

**Hint:**
Substitute $\alpha$ and $90^\circ - \alpha$ into the time of flight formula $T = \frac{2u\sin\theta}{g}$.

**Solution:**
**Answer:** $T_1 = \frac{2u\sin\alpha}{g}$ and $T_2 = \frac{2u\cos\alpha}{g}$, so their product is related to range, but their sum and individual values differ unless $\alpha = 45^\circ$.

- $T_1 T_2 = \left(\frac{2u\sin\alpha}{g}\right)\left(\frac{2u\cos\alpha}{g}\right) = \frac{2u^2(2\sin\alpha\cos\alpha)}{g^2} = \frac{2R}{g}$.
- Product of times of flight for complementary angles is directly proportional to horizontal range $R$.

## Card 8

- **Type:** trap
- **Difficulty:** medium
- **Tags:** air-resistance, misconceptions, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
How does air resistance qualitatively alter the symmetric parabolic trajectory of a real-world projectile?

**Hint:**
Think about drag force acting opposite to the instantaneous velocity vector.

**Solution:**
**Answer:** Air resistance opposes motion, causing the descending path to be steeper and shorter than the ascending path (asymmetric trajectory with reduced range and peak height).

- Horizontal velocity decreases continuously due to drag (no longer constant $u\cos\theta$).
- The apex shifts backward, and the landing point is closer than the vacuum range.
- Real projectiles do not follow ideal parabolas.

## Card 9

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** asset, trajectory-params, apex
- **Asset:** assets/projectile-trajectory-params.webp
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
Using the trajectory parameters diagram in the asset, explain what happens to the angle of the tangent to the curve as the projectile passes through the peak.

**Hint:**
Observe how the tangent slope changes sign from positive to negative.

**Solution:**
**Answer:** The tangent angle transitions smoothly from positive (upward slope during ascent) to zero at the peak, and then to negative (downward slope during descent).

- Slope equals $\tan\alpha = \frac{v_y}{v_x}$.
- Ascending: $v_y > 0 \implies$ positive slope.
- Apex: $v_y = 0 \implies$ zero slope (horizontal tangent).
- Descending: $v_y < 0 \implies$ negative slope.

## Card 10

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-anchor, range-formula, multiple-choice
- **Source:** Quiz Question 3 (Adapted)

**Front:**
A body is projected at $30\text{ m/s}$ at $30^\circ$ to the vertical ($g = 10\text{ m/s}^2$). What is its horizontal range?

**Hint:**
Convert vertical angle to horizontal angle $\theta = 60^\circ$ and apply $R = \frac{u^2\sin(2\theta)}{g}$.

**Solution:**
**Answer:** $45\sqrt{3}\text{ m}$.

- $\theta = 90^\circ - 30^\circ = 60^\circ$.
- $R = \frac{30^2 \sin(120^\circ)}{10} = \frac{900 \times \frac{\sqrt{3}}{2}}{10} = 45\sqrt{3}\text{ m}$.

## Card 11

- **Type:** application
- **Difficulty:** hard
- **Tags:** trajectory, coordinates, solving
- **Source:** Equation of Trajectory

**Front:**
A projectile passes through point $(x, y)$ on its path. If its horizontal range is $R$ and launch angle is $\theta$, what expression gives its height $y$ without needing time $t$ or initial speed $u$?

**Hint:**
Use the range-form trajectory equation $y = x\tan\theta\left(1 - \frac{x}{R}\right)$.

**Solution:**
**Answer:** $y = x\tan\theta\left(1 - \frac{x}{R}\right)$.

- Eliminates both time $t$ and initial speed $u$ from the calculation.
- Relies solely on horizontal coordinate $x$, launch angle $\theta$, and range $R$.
- Extremely efficient for target clearance problems.

## Card 12

- **Type:** formula
- **Difficulty:** medium
- **Tags:** time-of-flight, peak-height, formulas
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
Express the maximum height $H$ directly in terms of the total time of flight $T$ and acceleration due to gravity $g$.

**Hint:**
Substitute $T = \frac{2u\sin\theta}{g}$ into $H = \frac{u^2\sin^2\theta}{2g}$.

**Solution:**
**Answer:** $H = \frac{1}{8} g T^2$.

- $T = \frac{2u\sin\theta}{g} \implies u\sin\theta = \frac{gT}{2}$.
- $H = \frac{(u\sin\theta)^2}{2g} = \frac{(gT/2)^2}{2g} = \frac{g^2 T^2}{4 \times 2g} = \frac{1}{8} g T^2$.

## Card 13

- **Type:** definition
- **Difficulty:** easy
- **Tags:** trajectory, shape, conic-section
- **Source:** Equation of Trajectory

**Front:**
What conic section does the trajectory of an ideal projectile represent in a uniform gravitational field?

**Hint:**
Think about second-degree polynomial curves in Cartesian coordinates ($x$ and $y$).

**Solution:**
**Answer:** A parabola.

- The equation $y = x\tan\theta - \frac{gx^2}{2u^2\cos^2\theta}$ is quadratic in $x$.
- Quadratic curves with a negative leading $x^2$ coefficient are parabolas opening downwards.

## Card 14

- **Type:** trap
- **Difficulty:** medium
- **Tags:** complementary-heights, traps, misconception
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is it incorrect to assume that two complementary launch angles produce the same maximum height $H$?

**Hint:**
Examine the dependence of $H$ on $\sin^2\theta$ for angles $\alpha$ and $90^\circ - \alpha$.

**Solution:**
**Answer:** Maximum height depends on $\sin^2\theta$; since $\sin^2\alpha \neq \sin^2(90^\circ - \alpha) = \cos^2\alpha$, the heights are different.

- Only horizontal range is invariant under complementary angle substitution.
- Steeper launch angles produce larger maximum heights.

## Card 15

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

## Card 16

- **Type:** application
- **Difficulty:** medium
- **Tags:** range-formula, double-angle, trigonometry
- **Source:** General Results and Special Cases

**Front:**
If a projectile has an initial speed of $20\text{ m/s}$ and is launched at $15^\circ$ to the horizontal ($g = 10\text{ m/s}^2$), what is its horizontal range?

**Hint:**
Use $R = \frac{u^2\sin(2\theta)}{g}$ where $2\theta = 30^\circ$.

**Solution:**
**Answer:** $20\sqrt{3}\text{ m}$ (or $\approx 20 \times 0.866 = 17.32\text{ m}$? Wait: $\frac{400 \times \sin 30^\circ}{10} = 40 \times 0.5 = 20\text{ m}$).

- $u^2 = 400$, $\sin(30^\circ) = 0.5$, $g = 10$.
- $R = \frac{400 \times 0.5}{10} = 20\text{ m}$.

## Card 17

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-anchor, bullet-spread, multiple-choice
- **Source:** Quiz Question 6 (Adapted)

**Front:**
Bullets fired in all directions from ground level with speed $v$ cover a maximum ground area of $\frac{\pi v^4}{g^2}$. What principle determines this area's radius?

**Hint:**
Find the maximum possible horizontal range for any launch angle at speed $v$.

**Solution:**
**Answer:** The radius equals the maximum horizontal range $R_{\max} = \frac{v^2}{g}$ achieved at a $45^\circ$ launch angle.

- Firing in all directions ($360^\circ$) creates a circular footprint.
- Radius equals $R_{\max}$, giving area $\pi R_{\max}^2 = \frac{\pi v^4}{g^2}$.

## Card 18

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** max-height-range-ratio, derivation
- **Source:** General Results and Special Cases

**Front:**
Derive the ratio $\frac{H}{R}$ for a ground-to-ground projectile in terms of its launch angle $\theta$.

**Hint:**
Divide the maximum height formula by the horizontal range formula and simplify using $\sin(2\theta) = 2\sin\theta\cos\theta$.

**Solution:**
**Answer:** $\frac{H}{R} = \frac{\tan\theta}{4}$.

- $H = \frac{u^2\sin^2\theta}{2g}$ and $R = \frac{2u^2\sin\theta\cos\theta}{g}$.
- $\frac{H}{R} = \frac{u^2\sin^2\theta}{2g} \times \frac{g}{2u^2\sin\theta\cos\theta} = \frac{\sin\theta}{4\cos\theta} = \frac{\tan\theta}{4}$.

## Card 19

- **Type:** trap
- **Difficulty:** medium
- **Tags:** gravity-sign, vector, traps
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why must you be extremely careful with the sign of $g$ when writing the vertical position equation $y = u\sin\theta\,t - \frac{1}{2}gt^2$?

**Hint:**
Consider your coordinate system axis orientation (upward positive vs downward positive).

**Solution:**
**Answer:** If upward is chosen as positive, gravity acts downward, requiring a negative sign ($\frac{1}{2}gt^2$ subtracted).

- Reversing the coordinate axis flips the sign of acceleration terms.
- Standard convention takes upward as positive, so gravity is $-g$.

## Card 20

- **Type:** application
- **Difficulty:** medium
- **Tags:** time-of-flight, numerical, kinematics
- **Source:** Time of Flight, Maximum Height, and Horizontal Range

**Front:**
A stone is thrown with $u = 20\text{ m/s}$ at $30^\circ$ to the horizontal ($g = 10\text{ m/s}^2$). What is its total time of flight $T$?

**Hint:**
Use $T = \frac{2u\sin\theta}{g}$.

**Solution:**
**Answer:** $2\text{ s}$.

- $T = \frac{2 \times 20 \times \sin 30^\circ}{10} = \frac{40 \times 0.5}{10} = \frac{20}{10} = 2\text{ s}$.
- Time of ascent is $1\text{ s}$, and time of descent is $1\text{ s}$.
