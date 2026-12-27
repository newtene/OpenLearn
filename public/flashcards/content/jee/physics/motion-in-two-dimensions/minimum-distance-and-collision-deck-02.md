---
deckId: "jee-physics-motion-in-two-dimensions-minimum-distance-and-collision-deck-02"
lessonId: "jee-physics-motion-in-two-dimensions-minimum-distance-and-collision"
title: "Projectile Relative Motion and Mid-Air Collisions"
subject: "Physics"
chapter: "Motion In Two Dimensions"
description: "Apply zero relative acceleration, straight-line relative trajectories, collision conditions, and parallel-velocity timing to projectile problems."
cardCount: 20
---

# Projectile Relative Motion and Mid-Air Collisions

Apply zero relative acceleration, straight-line relative trajectories, collision conditions, and parallel-velocity timing to projectile problems.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** projectiles, relative-trajectory, straight-line
- **Source:** Why the Relative Trajectory Is a Straight Line

**Front:**
When two projectiles $A$ and $B$ are simultaneously in mid-air under uniform gravity, what is the shape of $A$'s trajectory as observed from $B$?

**Hint:**
Compare the accelerations of the two projectiles before deciding on the relative path shape.

**Solution:**
**Answer:** A straight line.

- Both projectiles have the same downward acceleration: $\vec{a}_A=\vec{a}_B=\vec{g}$.
- Relative acceleration: $\vec{a}_{AB}=\vec{g}-\vec{g}=\vec{0}$.
- With zero relative acceleration, $\vec{v}_{AB}$ is constant, so the relative trajectory is a straight line during simultaneous flight.
- Trap: the ground-frame trajectories are not straight, even though the relative trajectory is.

## Card 2

- **Type:** definition
- **Difficulty:** medium
- **Tags:** projectiles, mid-air-collision, collision-condition
- **Source:** Condition for Mid-Air Collision

**Front:**
State the condition for two simultaneously projected particles to collide in mid-air when one is viewed from the other's frame.

**Hint:**
Fix one projectile at rest and ask which direction the other must move to reach it.

**Solution:**
**Answer:** The relative velocity $\vec{v}_{BA}=\vec{v}_B-\vec{v}_A$ must point directly along the line joining $B$'s initial position to $A$'s initial position (toward $A$), and the collision must occur before either projectile hits the ground.

- Fix $A$ at rest; $B$ moves along a straight line in the direction of $\vec{v}_{BA}$.
- For $B$'s relative path to pass through $A$'s starting point, $\vec{v}_{BA}$ must point straight from $B$'s initial position toward $A$'s initial position.
- Both particles must still be in flight at the interception time.
- Trap: intersecting parabolic paths do not guarantee a collision; both must reach the same point at the same time.

## Card 3

- **Type:** definition
- **Difficulty:** medium
- **Tags:** projectiles, parallel-velocities, component-ratio
- **Source:** Condition for Parallel Velocities of Two Projectiles

**Front:**
What condition must the instantaneous velocity components of two projectiles satisfy for their velocity vectors $\vec{v}_1$ and $\vec{v}_2$ to be parallel?

**Hint:**
Think about when two 2D vectors share the same direction.

**Solution:**
**Answer:** Their $x$- and $y$-components must satisfy $\dfrac{v_{1x}}{v_{2x}}=\dfrac{v_{1y}}{v_{2y}}$ at that instant.

- Write $\vec{v}_1=v_{1x}\hat{i}+v_{1y}\hat{j}$ and $\vec{v}_2=v_{2x}\hat{i}+v_{2y}\hat{j}$.
- Parallel vectors have proportional components, giving $\dfrac{v_{1x}}{v_{2x}}=\dfrac{v_{1y}}{v_{2y}}$.
- In projectile motion, $x$-components stay constant while both $y$-components change with $t$, so the condition applies at a specific time.
- Trap: parallel velocities mean the directions align; their magnitudes need not be equal.

## Card 4

- **Type:** formula
- **Difficulty:** easy
- **Tags:** projectiles, relative-acceleration, zero-vector
- **Source:** Why the Relative Trajectory Is a Straight Line

**Front:**
Write the relative acceleration of projectile $A$ with respect to projectile $B$ while both are in mid-air, and give its units.

**Hint:**
Write the acceleration of each projectile first under uniform gravity, then subtract.

**Solution:**
**Answer:** $\vec{a}_{AB}=\vec{a}_A-\vec{a}_B=\vec{g}-\vec{g}=\vec{0}$, with units $\text{m/s}^2$.

- Under uniform gravity, both projectiles accelerate downward at $\vec{g}$.
- Relative acceleration: $\vec{a}_{AB}=\vec{a}_A-\vec{a}_B=\vec{g}-\vec{g}=\vec{0}\ \text{m/s}^2$.
- Its consequence is that $\vec{v}_{AB}$ stays constant and the relative path is a straight line while both are airborne.
- Trap: the relative acceleration is zero, not $\vec{g}$.

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** projectiles, relative-velocity, vector-subtraction
- **Source:** Quick Formula Summary

**Front:**
Write the relative velocity of projectile $B$ with respect to projectile $A$, and state its units.

**Hint:**
Decide which projectile is fixed and check the order of subtraction in that frame.

**Solution:**
**Answer:** $\vec{v}_{BA}=\vec{v}_B-\vec{v}_A$, with units $\text{m/s}$ (the same units as velocity).

- Fix $A$ at rest by applying $-\vec{v}_A$ to both projectiles.
- Then $B$'s velocity becomes $\vec{v}_{BA}=\vec{v}_B-\vec{v}_A$.
- Componentwise: $v_{BA,x}=v_{Bx}-v_{Ax}$ and $v_{BA,y}=v_{By}-v_{Ay}$.
- Trap: using $\vec{v}_A-\vec{v}_B$ reverses the relative-path direction and breaks collision geometry.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** projectiles, velocity-components, uniform-gravity
- **Source:** Example 3: Time When Velocities of Two Projectiles Become Parallel

**Front:**
A projectile is launched with speed $v$ at elevation angle $\alpha$. Write its velocity components at time $t$, taking upward as $+y$.

**Hint:**
Use the horizontal and vertical motions under uniform gravity; remember the horizontal acceleration is zero.

**Solution:**
**Answer:** $v_x=v\cos\alpha$ and $v_y=v\sin\alpha-gt$.

- Horizontal component: no horizontal acceleration, so $v_x=v\cos\alpha$ (constant).
- Vertical component: acceleration is $-g$, so $v_y=v\sin\alpha-gt$.
- Vector form: $\vec{v}=v\cos\alpha\,\hat{i}+(v\sin\alpha-gt)\hat{j}$.
- Valid for projectile motion under uniform gravity; components are in $\text{m/s}$.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** projectiles, parallel-velocities, timing-formula
- **Source:** Example 3: Time When Velocities of Two Projectiles Become Parallel

**Front:**
Two particles are projected simultaneously with the same speed $v$ at angles of elevation $\theta$ and $2\theta$, where $\theta<45^\circ$. State the formula for the time $t$ when their velocities become parallel.

**Hint:**
Recall the result obtained by applying the parallel-velocity condition to the velocity components at time $t$ and simplifying.

**Solution:**
**Answer:** $t=\dfrac{v}{g}\dfrac{\cos(\theta/2)}{\sin(3\theta/2)}$.

- At time $t$: $\vec{v}_1=v\cos\theta\,\hat{i}+(v\sin\theta-gt)\hat{j}$ and $\vec{v}_2=v\cos2\theta\,\hat{i}+(v\sin2\theta-gt)\hat{j}$.
- Apply $\dfrac{v_{1x}}{v_{2x}}=\dfrac{v_{1y}}{v_{2y}}$ and cross-multiply.
- Simplify with $\sin(\theta-2\theta)=-\sin\theta$ and $\cos2\theta-\cos\theta=-2\sin\frac{3\theta}{2}\sin\frac{\theta}{2}$.
- Result: $t=\dfrac{v}{g}\dfrac{\cos(\theta/2)}{\sin(3\theta/2)}$, valid for equal launch speeds and elevations $\theta$ and $2\theta$ with $\theta<45^\circ$.
- Trap: this expression is specific to the stated equal-speed, $\theta$/$2\theta$ setup.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** projectiles, minimum-distance, relative-velocity-components
- **Source:** Example 6: Minimum Separation Check for Non-Colliding Projectiles

**Front:**
For a projectile $B$ viewed from projectile $A$'s frame, state how the relative-path angle $\theta$ below/above the horizontal is found from $\vec{v}_{BA}$, and how a perpendicular distance $d_{\min}$ is found from a vertical gap $g_y$ between fixed $A$ and the relative path at $A$'s vertical line.

**Hint:**
Look at the right triangle formed by the vertical gap and the perpendicular dropped to the relative path.

**Solution:**
**Answer:** $\tan\theta=\dfrac{|v_{BA,y}|}{|v_{BA,x}|}$ and $d_{\min}=g_y\cos\theta$, where $g_y$ is the vertical gap from $A$ to the relative path at $A$'s vertical line.

- Relative velocity components give the slope: $\tan\theta=\dfrac{|v_{BA,y}|}{|v_{BA,x}|}$.
- In the right triangle with vertical side $g_y$ and perpendicular $d_{\min}$ to the relative path, the angle at $A$ is $\theta$.
- Therefore $d_{\min}=g_y\cos\theta$ (not $g_y$ itself).
- Check with Example 6: $\tan\theta=25/50=1/2$, so $\cos\theta=2/\sqrt5$; with $g_y=35\text{ m}$, $d_{\min}=35\times\dfrac{2}{\sqrt5}=\dfrac{70}{\sqrt5}\text{ m}$.
- Trap: dropping the cosine factor and answering with the vertical gap $g_y$ is incorrect.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** projectiles, relative-acceleration, straight-line-proof
- **Source:** Why the Relative Trajectory Is a Straight Line

**Front:**
Derive why the relative trajectory of one projectile with respect to another is a straight line while both are in mid-air.

**Hint:**
Subtract the two accelerations and see what that implies about how relative velocity changes with time.

**Solution:**
**Answer:** Both projectiles have the same acceleration $\vec{g}$, so $\vec{a}_{AB}=\vec{g}-\vec{g}=\vec{0}$; hence $\vec{v}_{AB}$ is constant and the relative path is a straight line.

- In the ground frame, $\vec{a}_A=\vec{g}$ and $\vec{a}_B=\vec{g}$.
- Relative acceleration: $\vec{a}_{AB}=\vec{a}_A-\vec{a}_B=\vec{g}-\vec{g}=\vec{0}$.
- Zero relative acceleration means the relative velocity $\vec{v}_{AB}=\vec{v}_A-\vec{v}_B$ does not change with time.
- Constant relative velocity corresponds to motion along a straight line at constant speed in the relative frame.
- Trap: each projectile's ground-frame path can still be curved (parabolic).

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** projectiles, parallel-velocities, trig-identities
- **Source:** Example 3: Time When Velocities of Two Projectiles Become Parallel

**Front:**
Starting from the parallel-velocity condition for two projectiles launched with the same speed $v$ at angles $\theta$ and $2\theta$, outline how the expression for the time $t$ is derived.

**Hint:**
Start from the component-ratio condition for parallel velocities and simplify the trigonometric terms.

**Solution:**
**Answer:** Equating $v_{1x}/v_{2x}=v_{1y}/v_{2y}$ and simplifying with sum-to-product identities yields $t=\dfrac{v}{g}\dfrac{\cos(\theta/2)}{\sin(3\theta/2)}$.

- Write $\vec{v}_1=v\cos\theta\,\hat{i}+(v\sin\theta-gt)\hat{j}$ and $\vec{v}_2=v\cos2\theta\,\hat{i}+(v\sin2\theta-gt)\hat{j}$.
- Set $\dfrac{v\cos\theta}{v\cos2\theta}=\dfrac{v\sin\theta-gt}{v\sin2\theta-gt}$ and cross-multiply.
- Isolate $gt$ terms: $gt(\cos2\theta-\cos\theta)=v(\cos2\theta\sin\theta-\sin2\theta\cos\theta)$.
- Use $\cos2\theta\sin\theta-\sin2\theta\cos\theta=\sin(\theta-2\theta)=-2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ and $\cos2\theta-\cos\theta=-2\sin\frac{3\theta}{2}\sin\frac{\theta}{2}$.
- Cancel $-2\sin\frac{\theta}{2}$ to obtain $t=\dfrac{v}{g}\dfrac{\cos(\theta/2)}{\sin(3\theta/2)}$; the cancellation assumes $\theta\neq0$.

## Card 11

- **Type:** application
- **Difficulty:** hard
- **Tags:** projectiles, mid-air-collision, tower-problem
- **Source:** Example 4: Collision of Two Masses Thrown from Towers

**Front:**
Two towers $AB$ ($20\text{ m}$ high) and $CD$ ($30\text{ m}$ high) are separated by distance $d$. An object of mass $m$ is thrown horizontally from $A$ toward $CD$ at $10\text{ m/s}$; simultaneously an object of mass $2m$ is thrown from $C$ at $60^\circ$ below the horizontal toward $AB$ at $10\text{ m/s}$. They collide in mid-air. Find $d$.

**Hint:**
Fix the mass at $A$ at rest and require the relative velocity of the mass at $C$ to point along the line from $C$ to $A$.

**Solution:**
**Answer:** $d=10\sqrt{3}\text{ m}\approx 17.3\text{ m}$.

- Take $+x$ from $A$ toward $C$ and $+y$ upward: $\vec{v}_A=10\hat{i}\text{ m/s}$ and $\vec{v}_C=-10\cos60^\circ\,\hat{i}-10\sin60^\circ\,\hat{j}=-5\hat{i}-5\sqrt{3}\,\hat{j}\text{ m/s}$.
- Both accelerate downward at $g$, so $\vec{a}_{CA}=\vec{0}$ and the relative path is straight: $\vec{v}_{CA}=\vec{v}_C-\vec{v}_A=-15\hat{i}-5\sqrt{3}\,\hat{j}$.
- Its angle below the negative $x$-axis satisfies $\tan\theta=\dfrac{5\sqrt{3}}{15}=\dfrac{1}{\sqrt{3}}$, so $\theta=30^\circ$.
- Let $E$ be on tower $CD$ at the same height as $A$: $CE=30-20=10\text{ m}$ vertically and $AE=d$ horizontally. For collision, $\tan30^\circ=\dfrac{CE}{AE}=\dfrac{10}{d}$.
- Therefore $d=\dfrac{10}{\tan30^\circ}=10\sqrt{3}\text{ m}$; trap: do not insert the masses into the kinematics—both have the same acceleration $g$.

## Card 12

- **Type:** application
- **Difficulty:** hard
- **Tags:** projectiles, mid-air-collision, tower-height
- **Source:** Example 5: Finding Tower Height h for Mid-Air Collision

**Front:**
Particle $A$ is projected horizontally at $20\text{ m/s}$ from the top of a $100\text{ m}$ tower. Simultaneously particle $B$ is projected from a second tower of height $h$, $50\text{ m}$ away horizontally, at $50\text{ m/s}$ at $53^\circ$ above the horizontal toward $A$. They collide in mid-air. Find $h$ (take $g=10\text{ m/s}^2$, $\cos53^\circ=3/5$, $\sin53^\circ=4/5$).

**Hint:**
Work in $A$'s rest frame: close the horizontal gap first, then match the vertical height difference.

**Solution:**
**Answer:** $h=60\text{ m}$.

- Components: $\vec{v}_A=20\hat{i}$, so $v_{Ax}=20\text{ m/s}$, $v_{Ay}=0$; for $B$, $v_{Bx}=-50\cos53^\circ=-30\text{ m/s}$ and $v_{By}=50\sin53^\circ=40\text{ m/s}$.
- In $A$'s frame, relative acceleration is zero and $\vec{v}_{BA}=(-30-20)\hat{i}+(40-0)\hat{j}=-50\hat{i}+40\hat{j}\text{ m/s}$.
- Horizontal gap closes at $50\text{ m/s}$: $t=\dfrac{50}{50}=1\text{ s}$.
- Vertical requirement for collision: $100-h=v_{BA,y}t=40\times1$, so $h=100-40=60\text{ m}$.
- Trap: use the relative horizontal speed when finding $t$; using only $B$'s ground horizontal speed gives the wrong time.

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** projectiles, non-collision, vertical-gap
- **Source:** Example 6: Minimum Separation Check for Non-Colliding Projectiles

**Front:**
Particle $A$ is projected from a $60\text{ m}$ tower with $\vec{v}_A=(20\hat{i}+15\hat{j})\text{ m/s}$. Simultaneously particle $B$ is projected from the ground $50\text{ m}$ to the right of $A$'s tower with $\vec{v}_B=(-30\hat{i}+40\hat{j})\text{ m/s}$. Do the particles collide?

**Hint:**
Fix $A$ at rest, find $B$'s relative slope, and see where $B$ sits on $A$'s vertical line.

**Solution:**
**Answer:** No—when $B$ reaches $A$'s vertical line, it passes $35\text{ m}$ below $A$, so they do not collide.

- Relative velocity: $\vec{v}_{BA}=\vec{v}_B-\vec{v}_A=(-30-20)\hat{i}+(40-15)\hat{j}=-50\hat{i}+25\hat{j}\text{ m/s}$.
- Slope angle $\theta$ satisfies $\tan\theta=\dfrac{25}{50}=\dfrac{1}{2}$.
- As $B$ covers the $50\text{ m}$ horizontal separation to reach $A$'s vertical line, its vertical rise relative to its own start is $y=50\tan\theta=25\text{ m}$.
- In $A$'s frame, $B$ started $60\text{ m}$ below $A$, so at that vertical line it is $60-25=35\text{ m}$ below $A$.
- Since the gap is nonzero, they do not collide; trap: crossing the same vertical line is not the same as occupying the same point at the same time.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** projectiles, minimum-distance, perpendicular-distance
- **Source:** Example 6: Minimum Separation Check for Non-Colliding Projectiles

**Front:**
In the Example 6 setup, $B$ has relative velocity $\vec{v}_{BA}=-50\hat{i}+25\hat{j}\text{ m/s}$ and passes $35\text{ m}$ below $A$ on $A$'s vertical line. Find the minimum distance between the particles.

**Hint:**
Once you know the vertical gap at $A$'s vertical line, drop a perpendicular from $A$ onto $B$'s relative path.

**Solution:**
**Answer:** $d_{\min}=\dfrac{70}{\sqrt{5}}\text{ m}=\dfrac{14\sqrt{5}}{5}\text{ m}\approx 31.3\text{ m}$.

- From $\tan\theta=\dfrac{25}{50}=\dfrac{1}{2}$, the hypotenuse ratio is $\sqrt{1^2+2^2}=\sqrt{5}$, so $\cos\theta=\dfrac{2}{\sqrt{5}}$.
- In the right triangle formed by the $35\text{ m}$ vertical gap at $A$ and the perpendicular $d_{\min}$ dropped to $B$'s relative path, the angle at $A$ is $\theta$.
- $d_{\min}=35\cos\theta=35\times\dfrac{2}{\sqrt{5}}=\dfrac{70}{\sqrt{5}}\text{ m}$.
- Trap: $35\text{ m}$ is the vertical gap at the crossing line, not the perpendicular distance to the tilted relative path.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** projectiles, ground-frame, relative-frame
- **Source:** Why the Relative Trajectory Is a Straight Line

**Front:**
Compare the trajectories and accelerations of two projectiles in the ground frame versus in one projectile's frame.

**Hint:**
Contrast the acceleration each projectile has in the ground frame with their relative acceleration.

**Solution:**
**Answer:** In the ground frame each projectile has downward acceleration $\vec{g}$ and (in general) a parabolic path; in one projectile's frame their relative acceleration is zero, so the other projectile moves along a straight line.

- Ground frame: $\vec{a}_A=\vec{g}$ and $\vec{a}_B=\vec{g}$; each trajectory is a projectile parabola under uniform gravity.
- Relative frame: subtract the two equal accelerations to get $\vec{a}_{AB}=\vec{g}-\vec{g}=\vec{0}$.
- Therefore $\vec{v}_{AB}$ stays constant and $A$'s trajectory as seen from $B$ is a straight line at constant speed.
- Trap: the relative trajectory can be straight even though each ground-frame trajectory is curved.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** projectiles, collision-condition, parallel-velocities
- **Source:** Relative Motion Between Two Projectiles in a Gravitational Field

**Front:**
Compare the condition for a mid-air collision of two projectiles with the condition for their instantaneous velocities to be parallel.

**Hint:**
One condition concerns where the relative path points in space; the other concerns a component ratio of two instantaneous velocities.

**Solution:**
**Answer:** A mid-air collision requires the relative velocity $\vec{v}_{BA}$ to point directly along the line from $B$'s initial position to $A$'s initial position (and the interception to occur before either lands); parallel velocities require only $\dfrac{v_{1x}}{v_{2x}}=\dfrac{v_{1y}}{v_{2y}}$ at that instant.

- Collision condition: fix $A$ at rest; $B$'s relative path must pass through $A$'s starting point, so $\vec{v}_{BA}$ must point along the initial joining line, and the collision must happen during flight.
- Parallel-velocity condition: at time $t$, the two instantaneous velocity vectors must have proportional $x$- and $y$-components.
- Parallel velocities do not require the relative path to pass through the other projectile, and they do not guarantee a collision.
- Trap: assuming that parallel velocities at some instant mean the projectiles collide.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistake, mid-air-collision, projectile-paths
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is it wrong to conclude that two projectiles collide just because their parabolic ground-frame paths intersect in space?

**Hint:**
Ask whether the two projectiles must reach a common point at the same instant.

**Solution:**
**Answer:** Both projectiles must reach the intersection point at the same time; in the relative frame this requires $\vec{v}_{BA}$ to point directly along the line joining their initial positions, not merely intersecting paths.

- The ground-frame parabolic paths only show the sets of positions each projectile can occupy at different times.
- A collision requires both projectiles to be at the same point at the same instant.
- In $A$'s frame, $B$ travels along a straight line; that line must pass through $A$'s initial position (condition $\vec{v}_{BA}\parallel\vec{r}_{BA}$), and before either projectile lands.
- Trap: geometric path intersection alone is insufficient.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistake, projectiles, mass-independence
- **Source:** Example 4: Collision of Two Masses Thrown from Towers

**Front:**
In the two-tower collision problem, masses $m$ and $2m$ are thrown simultaneously. How does the mass difference affect their relative acceleration and the collision calculation?

**Hint:**
Check whether changing the mass changes each object's acceleration in free fall.

**Solution:**
**Answer:** It does not affect the motion: both objects have the same downward acceleration $g$, so their relative acceleration is zero and the masses do not enter the kinematic equations.

- Both masses experience the same downward acceleration due to gravity.
- Relative acceleration: $\vec{a}_{CA}=\vec{g}-\vec{g}=\vec{0}$, so the relative path is a straight line and $\vec{v}_{CA}$ is constant.
- The relative velocity uses only the initial velocities, not the masses.
- Trap: treating $2m$ as having a different acceleration or a different trajectory shape.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** summary-table, projectiles, relative-acceleration
- **Source:** Quick Formula Summary

**Front:**
The Quick Formula Summary table lists projectile-related rows for relative acceleration and mid-air collision. According to the table, what is the expression for the relative acceleration of two projectiles, and what vector alignment expresses the mid-air collision condition?

**Hint:**
Read each row as quantity, formula, and physical meaning.

**Solution:**
**Answer:** The table gives $\vec{a}_{AB}=\vec{g}-\vec{g}=\vec{0}$ for the relative acceleration, and $\vec{v}_{BA}\parallel\vec{r}_{BA}$ for the mid-air collision condition.

- Relative acceleration row: $\vec{a}_{AB}=\vec{g}-\vec{g}=\vec{0}\ \text{m/s}^2$, so the relative path is a straight line during simultaneous flight.
- Mid-air collision row: $\vec{v}_{BA}\parallel\vec{r}_{BA}$, meaning $\vec{v}_{BA}$ must point directly from $B$'s starting position toward $A$'s starting position.
- The collision must also occur before either projectile hits the ground.
- Trap: parallel velocity vectors at some instant are a different condition from the collision-direction condition.

## Card 20

- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quick-check, parallel-velocities, timing
- **Source:** Quick Check (Try It Yourself)

**Front:**
Two projectiles are fired simultaneously with the same speed $v$ at elevation angles $30^\circ$ and $60^\circ$. Determine the time at which their velocity directions become parallel, in terms of $v$ and $g$.

**Hint:**
Substitute the smaller launch angle into the equal-speed parallel-velocity timing relation.

**Solution:**
**Answer:** $t=\dfrac{v(\sqrt{3}+1)}{2g}$.

- Use $t=\dfrac{v}{g}\dfrac{\cos(\theta/2)}{\sin(3\theta/2)}$ with $\theta=30^\circ$ (the other angle is $2\theta=60^\circ$): $t=\dfrac{v}{g}\dfrac{\cos15^\circ}{\sin45^\circ}$.
- Use $\cos15^\circ=\dfrac{\sqrt{6}+\sqrt{2}}{4}$ and $\sin45^\circ=\dfrac{\sqrt{2}}{2}$.
- $t=\dfrac{v}{g}\cdot\dfrac{\sqrt{6}+\sqrt{2}}{4}\cdot\dfrac{2}{\sqrt{2}}=\dfrac{v(\sqrt{3}+1)}{2g}$.
- Trap: assign $\theta=30^\circ$ because the pair is $\theta$ and $2\theta$; swapping the angles breaks the formula's setup.
