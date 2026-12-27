---
deckId: "jee-physics-work-power-energy-circular-motion-in-vertical-plane-deck-01"
lessonId: "jee-physics-work-power-energy-circular-motion-in-vertical-plane"
title: "Circular Motion in a Vertical Plane: Core Equations and Regimes"
subject: "Physics"
chapter: "Work Power Energy"
description: "Covers fundamental equations of vertical circular motion, height relations, tension variations, and the three distinct motion regimes based on launch speed."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vertical-circular-motion, fundamentals]
- **Source:** lesson-intro

**Front:**
What distinguishes vertical circular motion from horizontal circular motion regarding the speed and forces acting on a particle?

**Hint:**
Think about the direction of gravity relative to the plane of motion and how energy exchanges between kinetic and potential.

**Solution:**
**Answer:**
1. In horizontal circular motion, gravity acts perpendicular to the plane of motion, keeping speed constant.
2. In vertical circular motion, gravity acts in the plane of motion, continuously doing work and causing speed to vary.
3. Because speed and the orientation of gravity change constantly, tension in the string or normal force on a track varies continuously around the loop.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [vertical-circular-motion, height]
- **Source:** lesson-setup

**Front:**
For a particle moving in a vertical circle of radius $R$ attached to a string, what is the exact expression for the vertical height $h$ gained above the lowest point $A$ when the string makes an angle $\theta$ with the downward vertical?

**Hint:**
Use geometry by dropping a perpendicular from the position vector to the vertical diameter.

**Solution:**
**Answer:**
1. Consider the center $O$ of the circle. The radial line at angle $\partial$ from the downward vertical makes a height drop $R\cos\theta$ below the center.
2. The height above the lowest point $A$ (which is at distance $R$ below the center) is $h = R - R\cos\theta$.
3. Therefore, $h = R(1 - \cos\theta)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, energy-conservation, speed]
- **Source:** lesson-setup

**Front:**
Derive the expression for the speed $v$ of a particle at height $h$ when given an initial horizontal speed $u$ at the lowest point of a vertical circle of radius $R$.

**Hint:**
Apply the principle of conservation of mechanical energy or the work-energy theorem between the lowest point and height $h$.

**Solution:**
**Answer:**
1. Only gravity and string tension act on the particle; string tension is perpendicular to instantaneous displacement, doing zero work.
2. Mechanical energy is conserved: $K_i + U_i = K_f + U_f$.
3. Taking the lowest point as zero potential energy: $\frac{1}{2}mu^2 + 0 = \frac{1}{2}mv^2 + mgh$.
4. Multiplying by $\frac{2}{m}$ and rearranging gives $v^2 = u^2 - 2gh$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, tension]
- **Source:** lesson-setup

**Front:**
Write the radial force equation yielding the string tension $T$ for a particle of mass $m$ moving with speed $v$ in a vertical circle of radius $R$ when the string is at an angle $\theta$ from the downward vertical.

**Hint:**
Resolve the gravitational force $mg$ along the radial direction (toward/away from the center) and apply Newton's second law for centripetal acceleration.

**Solution:**
**Answer:**
1. The forces acting radially are tension $T$ toward the center and component of weight $mg\cos\theta$ away from the center.
2. The net radial inward force is $T - mg\cos\theta$.
3. This net force provides the required centripetal acceleration $\frac{mv^2}{R}$.
4. Thus, $T - mg\cos\theta = \frac{mv^2}{R} \implies T = \frac{mv^2}{R} + mg\cos\theta$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vertical-circular-motion, tension-extremes]
- **Source:** lesson-setup

**Front:**
At which two positions in a vertical circle do the maximum and minimum tensions occur, and what are their angular locations ($\theta$ measured from the downward vertical)?

**Hint:**
Consider where speed is highest/lowest and where $\cos\theta$ is maximum/minimum.

**Solution:**
**Answer:**
1. **Maximum tension** occurs at the **lowest point** ($\theta = 0^\circ$), where speed $u$ is maximum and $\cos 0^\circ = 1$ ($T_{\max} = \frac{mu^2}{R} + mg$).
2. **Minimum tension** occurs at the **highest point** ($\theta = 180^\circ$), where speed is minimum and $\cos 180^\circ = -1$ ($T_{\min} = \frac{mv_{\text{top}}^2}{R} - mg$).

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, max-tension]
- **Source:** lesson-setup

**Front:**
What is the formula for the maximum tension $T_{\max}$ at the lowest point of a vertical circle of radius $R$ for a particle of mass $m$ launched with horizontal speed $u$?

**Hint:**
Substitute $\theta = 0^\circ$ and $v = u$ into the general tension formula.

**Solution:**
**Answer:**
1. At the lowest point ($\theta = 0^\circ$), the speed is $u$ and $\cos 0^\circ = 1$.
2. The general tension formula is $T = \frac{mv^2}{R} + mg\cos\theta$.
3. Substituting gives $T_{\max} = \frac{mu^2}{R} + mg(1) = \frac{mu^2}{R} + mg$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vertical-circular-motion, regimes]
- **Source:** three-regimes

**Front:**
What are the three distinct dynamical regimes of motion for a particle attached to a string in a vertical circle, categorized by its launch speed $u$?

**Hint:**
Think about whether the particle oscillates in the bottom half, leaves the circle in the upper half, or loops the full circle.

**Solution:**
**Answer:**
1. **Oscillation:** The particle swings back and forth in the lower half ($0 < u \le \sqrt{2gR}$).
2. **Leaving the circle:** The string goes slack in the upper half and the particle follows a parabolic projectile path ($\sqrt{2gR} < u < \sqrt{5gR}$).
3. **Looping the loop:** The particle completes the full vertical circle with the string remaining taut everywhere ($u \ge \sqrt{5gR}$).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, critical-speed]
- **Source:** looping-the-loop

**Front:**
What is the minimum launch speed $u_{\min}$ at the lowest point required for a particle on a string of length $R$ to successfully loop the vertical circle?

**Hint:**
Require that the string tension $T \ge 0$ at the highest point ($\theta = 180^\circ$), find the minimum top speed $v_{\min}$, and use energy conservation.

**Solution:**
**Answer:**
1. At the top, setting $T = 0$ gives $mg = \frac{mv_{\min}^2}{R} \implies v_{\min} = \sqrt{gR}$.
2. Using energy conservation from bottom to top ($h = 2R$): $u_{\min}^2 = v_{\min}^2 + 2g(2R) = gR + 4gR = 5gR$.
3. Thus, $u_{\min} = \sqrt{5gR}$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [vertical-circular-motion, looping-the-loop]
- **Source:** looping-the-loop

**Front:**
Derive the critical tension $T_{\text{bottom}}$ at the lowest point when a particle is launched with the minimum looping speed $u = \sqrt{5gR}$.

**Hint:**
Substitute $u^2 = 5gR$ into the maximum tension formula at $\theta = 0^\circ$.

**Solution:**
**Answer:**
1. The formula for tension at the lowest point is $T_{\max} = \frac{mu^2}{R} + mg$.
2. Substitute the critical launch speed $u^2 = 5gR$:
   $$T_{\text{bottom}} = \frac{m(5gR)}{R} + mg$$
3. Simplify: $T_{\text{bottom}} = 5mg + mg = 6mg$.

---

## Card 10
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, slack-height]
- **Source:** leaving-the-circle

**Front:**
For a launch speed in the range $\sqrt{2gR} < u < \sqrt{5gR}$, at what height $h_1$ above the lowest point does the string go slack ($T = 0$)? Express $h_1$ in terms of $u$, $R$, and $g$.

**Hint:**
Set $T = 0$ in the radial force equation, substitute $\cos\theta = 1 - \frac{h_1}{R}$ and $v^2 = u^2 - 2gh_1$.

**Solution:**
**Answer:**
1. Setting $T = 0$ gives $-mg\cos\theta = \frac{mv^2}{R} \implies \cos\theta = -\frac{v^2}{Rg}$.
2. Using $\cos\theta = 1 - \frac{h_1}{R}$ and $v^2 = u^2 - 2gh_1$:
   $$1 - \frac{h_1}{R} = \frac{2gh_1 - u^2}{Rg}$$
3. Solving for $h_1$ yields $h_1 = \frac{u^2 + Rg}{3g}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, projectile-transition]
- **Source:** leaving-the-circle

**Front:**
What happens to the path of a particle immediately after the string goes slack ($T = 0$) while it is in the upper half of a vertical circle ($\sqrt{2gR} < u < \sqrt{5gR}$)?

**Hint:**
Consider what forces act on the particle once tension vanishes.

**Solution:**
**Answer:**
1. Once the string goes slack ($T = 0$), tension is no longer present.
2. The only force acting on the particle is gravity ($mg$).
3. The particle detaches from the circular path and follows a free-fall **parabolic projectile path** until it reaches its maximum height.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, oscillation-condition]
- **Source:** oscillation

**Front:**
What is the condition on launch speed $u$ for a particle on a string of length $R$ to oscillate in the lower half of a vertical circle without the string going slack?

**Hint:**
Compare the turning point height $h_2$ (where $v = 0$) with the slack height $h_1$ (where $T = 0$). Oscillation requires $h_2 < h_1$.

**Solution:**
**Answer:**
1. Speed becomes zero at height $h_2 = \frac{u^2}{2g}$.
2. Tension becomes zero at height $h_1 = \frac{u^2 + Rg}{3g}$.
3. For the particle to stop before tension vanishes ($h_2 < h_1$):
   $$\frac{u^2}{2g} < \frac{u^2 + Rg}{3g} \implies 3u^2 < 2u^2 + 2Rg \implies u < \sqrt{2gR}$$
4. Including the boundary $u = \sqrt{2gR}$ where both $v=0$ and $T=0$ at $\theta = 90^\circ$, the condition is $0 < u \le \sqrt{2gR}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, rod-vs-string]
- **Source:** looping-the-loop

**Front:**
How does the minimum launch speed $u_{\min}$ required to loop a vertical circle differ between a particle attached to a **light string** versus a particle attached to a **light rigid rod**? Explain why.

**Hint:**
A string cannot push (requires $T \ge 0$ at the top), whereas a rigid rod can sustain compression (allows $T < 0$ or $v_{\text{top}} = 0$).

**Solution:**
**Answer:**
1. **String:** Requires $T \ge 0$ at the top ($\theta = 180^\circ$), leading to $v_{\min} = \sqrt{gR}$ and $u_{\min} = \sqrt{5gR}$.
2. **Rod:** A rigid rod can support the particle even if tension becomes negative (acting as compression) or zero at the top. Setting $v_{\text{top}} = 0$ gives $u_{\min}^2 = 0 + 2g(2R) = 4gR \implies u_{\min} = \sqrt{4gR}$.
3. Thus, string looping requires $u \ge \sqrt{5gR}$, while rod looping requires $u \ge \sqrt{4gR}$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, speed-calculation]
- **Source:** worked-examples

**Front:**
A particle of mass $m$ on a string of length $L$ is projected horizontally at the bottom with $u = \sqrt{6gL}$. What is its speed $v$ at the topmost point?

**Hint:**
Use conservation of mechanical energy between the lowest point and the topmost point ($h = 2L$).

**Solution:**
**Answer:**
1. Apply energy conservation: $\frac{1}{2}mu^2 = \frac{1}{2}mv^2 + mg(2L)$.
2. Substitute $u^2 = 6gL$:
   $$\frac{1}{2}m(6gL) = \frac{1}{2}mv^2 + 2mgL$$
3. Multiply by $\frac{2}{m}$: $6gL = v^2 + 4gL \implies v^2 = 2gL$.
4. Thus, $v = \sqrt{2gL}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, tension-calculation]
- **Source:** worked-examples

**Front:**
Continuing from Card 14 ($u = \sqrt{6gL}$, top speed $v = \sqrt{2gL}$ for string of length $L$), what is the tension $T$ in the string at the topmost point?

**Hint:**
At the top, both tension $T$ and weight $mg$ act downward toward the center.

**Solution:**
**Answer:**
1. Radial force equation at the top: $T + mg = \frac{mv^2}{L}$.
2. Substitute $v^2 = 2gL$:
   $$T + mg = \frac{m(2gL)}{L} = 2mg$$
3. Solve for $T$: $T = 2mg - mg = mg$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, common-mistakes]
- **Source:** common-mistakes

**Front:**
**Trap Alert:** A student claims that for a particle on a string to loop the vertical circle, it is sufficient that the speed at the top is zero ($v_{\text{top}} = 0$). Why is this incorrect?

**Hint:**
Consider the behavior of a flexible string when tension drops to zero before reaching the top.

**Solution:**
**Answer:**
1. A string is flexible and cannot push or sustain slack; it goes slack as soon as $T = 0$.
2. If $v_{\text{top}} = 0$, the particle would have already lost tension and fallen off (or dropped into a projectile path) before reaching the top.
3. To keep the string taut at the apex, the minimum speed at the top must be $v_{\min} = \sqrt{gR}$, resulting in $u_{\min} = \sqrt{5gR}$ (not $\sqrt{4gR}$).

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, angle-measurement]
- **Source:** common-mistakes

**Front:**
**Trap Alert:** Why must you be careful when using formulas like $h = R(1 - \cos\theta)$ and $T = \frac{mv^2}{R} + mg\cos\theta$? What assumption about $\theta$ is built into them?

**Hint:**
Check how the angular position $\theta$ is defined relative to the vertical axes.

**Solution:**
**Answer:**
1. These specific formulas assume $\theta$ is measured from the **downward vertical** (lowest point $A$).
2. If a problem defines $\theta$ from the **upward vertical** (highest point), then $h = R(1 + \cos\theta)$ and $T - mg\cos\theta = \frac{mv^2}{R}$.
3. Blindly using downward formulas with upward angles leads to sign errors in $h$ and $T$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, free-body-diagram]
- **Source:** lesson-setup
- **Asset:** content/jee/physics/simple-harmonic-motion-shm/assets/pendulum-forces.webp

**Front:**
Refer to the free-body diagram showing a bob on a string at angle $\theta$ from the vertical (`content/jee/physics/simple-harmonic-motion-shm/assets/pendulum-forces.webp`). How are the radial and tangential components of gravity $mg$ expressed?

**Hint:**
Resolve the downward weight vector $mg$ along the line of the string (radial) and perpendicular to it (tangential).

**Solution:**
**Answer:**
1. The radial component of weight acting away from the center (outward) is $mg\cos\theta$.
2. The tangential component of weight acting along the tangent in the direction of decreasing angle is $mg\sin\theta$.
3. The net radial inward force is $T - mg\cos\theta = \frac{mv^2}{R}$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [vertical-circular-motion, height-comparison]
- **Source:** three-regimes

**Front:**
Compare the heights $h_1$ (where $T = 0$) and $h_2$ (where $v = 0$) for a particle launched with speed $u$ in the range $\sqrt{2gR} < u < \sqrt{5gR}$. Which height is reached first, and what does it imply about the motion?

**Hint:**
Evaluate the inequality between $h_1 = \frac{u^2 + Rg}{3g}$ and $h_2 = \frac{u^2}{2g}$ when $\sqrt{2gR} < u < \sqrt{5gR}$.

**Solution:**
**Answer:**
1. For $\sqrt{2gR} < u < \sqrt{5gR}$, $h_1 < h_2$.
2. This means the tension drops to zero ($T = 0$) *before* the speed drops to zero ($v \ne 0$).
3. Because $T = 0$ first, the particle leaves the circular path in the upper half while still moving, entering a parabolic trajectory.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [vertical-circular-motion, quiz-rephrase]
- **Source:** quiz-adapted

**Front:**
A particle of mass $m$ tied to a string of length $R$ is projected horizontally at the lowest point with speed $u = \sqrt{3gR}$. Based on the three dynamical regimes, what will the particle do?

**Hint:**
Check which interval $u = \sqrt{3gR}$ falls into among $0 < u \le \sqrt{2gR}$, $\sqrt{2gR} < u < \sqrt{5gR}$, and $u \ge \sqrt{5gR}$.

**Solution:**
**Answer:**
1. Evaluate the thresholds: $\sqrt{2gR} \approx 1.414\sqrt{gR}$ and $\sqrt{5gR} \approx 2.236\sqrt{gR}$.
2. Since $u = \sqrt{3gR} \approx 1.732\sqrt{gR}$, it lies strictly in the range $\sqrt{2gR} < u < \sqrt{5gR}$.
3. In this regime, the string goes slack ($T = 0$) in the upper half before the particle stops, so the particle **leaves the circular path and follows a parabolic trajectory**.

