---
deckId: "jee-physics-rotational-motion-torque-and-equilibrium-deck-03"
lessonId: "jee-physics-rotational-motion-torque-and-equilibrium"
title: "Conditions for Mechanical Equilibrium and Solved Rod Problems"
subject: "Physics"
chapter: "Rotational Motion"
description: "Master translational and rotational equilibrium conditions, pivot selection strategies, and solved beam/rod problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [mechanical-equilibrium, translational, rotational]
- **Source:** torque-and-equilibrium.md

**Front:** What are the two essential physical conditions that must be simultaneously satisfied for a rigid body to be in complete mechanical equilibrium?

**Hint:** Think about linear motion and rotational motion of the center of mass.

**Solution:**
**Answer:**
1. **Translational Equilibrium:** The vector sum of all external forces acting on the body must be zero ($\vec{F}_{\text{net}} = \sum \vec{F} = 0$).
2. **Rotational Equilibrium:** The vector sum of all external torques about any reference point must be zero ($\vec{\tau}_{\text{net}} = \sum \vec{\tau} = 0$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [equilibrium-equations, cartesian-components, formulas]
- **Source:** torque-and-equilibrium.md

**Front:** Write out the scalar component equations for both translational and rotational equilibrium in a two-dimensional Cartesian plane ($xy$-plane).

**Hint:** Three scalar equations: two for forces in $x$ and $y$, one for torque about the $z$-axis.

**Solution:**
**Answer:**
1. **Force Equilibrium:** $\sum F_x = 0$ and $\sum F_y = 0$.
2. **Torque Equilibrium:** $\sum \tau_z = 0$ (taking torques perpendicular to the $xy$-plane about any pivot point).

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [problem-solving, pivot-selection, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** What is the strategic rule of thumb for choosing the reference pivot point when applying $\sum \tau = 0$ to solve static equilibrium problems?

**Hint:** Choose the point where the maximum number of unknown forces act.

**Solution:**
**Answer:**
1. Choose the reference pivot point at the location where the **maximum number of unknown forces** (such as hinge reactions or unknown tensions) pass through.
2. Because the position vector $\vec{r} = 0$ for forces passing through the pivot, their torques ($\vec{r} \times \vec{F}$) become zero.
3. This greatly simplifies the torque equation by eliminating unknown variables.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [suspended-rod, string-tension, worked-example]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform rod of length $\ell$ and mass $m$ is suspended horizontally by two vertical strings at end $A$ and at point $B$ located at distance $\frac{3\ell}{4}$ from $A$. Set up the force and torque equations to find tensions $T_A$ and $T_B$.

**Hint:** Use $\sum F_y = 0$ and take torque about point $A$.

**Solution:**
**Answer:**
1. **Vertical Force Balance:** $T_A + T_B = mg$.
2. **Torque About $A$:** The rod's weight $mg$ acts at its midpoint ($\frac{\ell}{2}$). Tension $T_B$ acts at $\frac{3\ell}{4}$.
3. Torque equation: $T_B \left(\frac{3\ell}{4}\right) = mg \left(\frac{\ell}{2}\right) \implies T_B = \frac{2mg}{3}$ and $T_A = \frac{mg}{3}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ladder-friction-problem, equilibrium, walls]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform ladder of length $\ell$ and mass $m$ leans against a smooth vertical wall with its base on a rough horizontal floor ($\mu$). Write the equilibrium conditions for the ladder inclined at angle $\theta$ to the floor.

**Hint:** Identify normal forces at floor and wall, friction at floor, and weight at midpoint.

**Solution:**
**Answer:**
1. **Horizontal Forces ($\sum F_x = 0$):** Friction at floor $f = N_{\text{wall}}$ (where $N_{\text{wall}}$ is normal reaction from smooth wall).
2. **Vertical Forces ($\sum F_y = 0$):** Normal reaction at floor $N_{\text{floor}} = mg$.
3. **Torque About Base ($\sum \tau_{\text{base}} = 0$):** $N_{\text{wall}} (\ell \sin\theta) = mg \left(\frac{\ell}{2} \cos\theta\right)$.

---

## Card 6
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ladder-friction, critical-angle, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** Using the ladder equilibrium equations ($f = N_{\text{wall}}$, $N_{\text{floor}} = mg$, and $N_{\text{wall}} \ell \sin\theta = mg \frac{\ell}{2} \cos\theta$), derive the minimum coefficient of friction $\mu_{\min}$ required to prevent slipping.

**Hint:** Use $f \le \mu N_{\text{floor}}$ at the verge of slipping.

**Solution:**
**Answer:**
1. From torque balance: $N_{\text{wall}} = \frac{1}{2} mg \cot\theta$.
2. From force balance: $f = N_{\text{wall}} = \frac{1}{2} mg \cot\theta$.
3. At the verge of slipping, $f = \mu_{\min} N_{\text{floor}} = \mu_{\min} mg$.
4. Equating gives $\mu_{\min} mg = \frac{1}{2} mg \cot\theta \implies \mu_{\min} = \frac{1}{2} \cot\theta$.

---

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, torque-pivot, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** A student calculates $\sum \tau = 0$ about a moving point (an accelerating center of mass) for a static equilibrium problem. Is this valid? Explain.

**Hint:** Torque about an accelerating point requires pseudo forces unless the point is stationary or has zero acceleration.

**Solution:**
**Answer:**
1. **Invalid.** The condition $\sum \vec{\tau} = 0$ is valid for any arbitrary point **only** if the body is in translational equilibrium ($\vec{a}_{\text{cm}} = 0$) or if the chosen reference point has zero acceleration.
2. If the reference point accelerates, pseudo-torques must be included.
3. In statics, choose a fixed point (like a hinge or contact point) to avoid such errors.

---

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [smooth-surface, reaction-force, mechanics]
- **Source:** torque-and-equilibrium.md

**Front:** What is the direction of the normal reaction force exerted by a **smooth** (frictionless) vertical wall or floor on a resting rigid body?

**Hint:** Smooth surfaces can only exert force in what direction relative to the surface?

**Solution:**
**Answer:**
1. A smooth (frictionless) surface can **only** exert a force perpendicular (normal) to its contact surface.
2. Therefore, the reaction force is always directed strictly perpendicular to the wall or floor, with zero tangential component (no friction).

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [hinge-reaction, force-components, static-equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** When a heavy beam is supported by a hinged pivot at one end and a cable at the other, how do you find the horizontal ($R_x$) and vertical ($R_y$) reaction forces at the hinge?

**Hint:** Apply $\sum F_x = 0$ and $\sum F_y = 0$ after finding tension from torque balance.

**Solution:**
**Answer:**
1. Take torque about the hinge to eliminate $R_x$ and $R_y$, and solve for cable tension $T$.
2. Apply horizontal force equilibrium ($\sum F_x = 0$) to solve for hinge horizontal component $R_x$ (balancing horizontal tension components).
3. Apply vertical force equilibrium ($\sum F_y = 0$) to solve for hinge vertical component $R_y$ ($R_y + T_y + \dots = mg$).

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [seesaw-problem, torque-balance, worked-example]
- **Source:** torque-and-equilibrium.md

**Front:** A light, rigid seesaw board of length $4\text{ m}$ is supported at its center. A child of mass $30\text{ kg}$ sits at one end ($2\text{ m}$ from the pivot). Where must an adult of mass $60\text{ kg}$ sit to maintain rotational equilibrium?

**Hint:** Equate clockwise and counterclockwise torques about the central pivot ($\tau_1 = \tau_2$).

**Solution:**
**Answer:**
1. Let the adult's distance from the pivot be $x$.
2. Torque by child: $\tau_{\text{child}} = (30\text{ kg})g \times 2\text{ m} = 60g\; \text{N m}$.
3. Torque by adult: $\tau_{\text{adult}} = (60\text{ kg})g \times x$.
4. Equating torques: $60g \times x = 60g \times 2 \implies x = 1\text{ m}$ from the pivot on the opposite side.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [static-vs-dynamic, equilibrium, comparison]
- **Source:** torque-and-equilibrium.md

**Front:** Compare static equilibrium ($\vec{a}=0, \alpha=0$ at rest) and dynamic equilibrium ($\vec{a}=0, \alpha=0$ in motion). What do their force and torque sums equal?

**Hint:** Equilibrium means zero acceleration, not necessarily zero velocity.

**Solution:**
**Answer:**
1. **Static Equilibrium:** The body is completely at rest ($\vec{v} = 0, \vec{\omega} = 0$). $\sum \vec{F} = 0$ and $\sum \vec{\tau} = 0$.
2. **Dynamic Equilibrium:** The body moves with constant linear velocity ($\vec{v} = \text{constant}$) and constant angular velocity ($\vec{\omega} = \text{constant}$).
3. **Similarity:** Both satisfy $\sum \vec{F} = 0$ and $\sum \vec{\tau} = 0$ because accelerations are zero.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [suspended-beam, tension-angle, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform beam of mass $m$ and length $\ell$ is hinged at a wall and supported at the other end by a cable making an angle $\theta$ with the beam. What is the tension $T$ in the cable?

**Hint:** Take torque about the hinge. Only the perpendicular component of tension $T \sin\theta$ creates torque.

**Solution:**
**Answer:**
1. Torque about hinge due to beam weight acting at $\frac{\ell}{2}$: $\tau_{\text{weight}} = mg \left(\frac{\ell}{2}\right)$.
2. Torque about hinge due to cable tension acting at distance $\ell$: $\tau_{\text{tension}} = (T \sin\theta)\ell$.
3. Equating torques: $(T \sin\theta)\ell = mg \frac{\ell}{2} \implies T = \frac{mg}{2\sin\theta}$.

---

## Card 13
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, non-uniform-rod, center-of-mass]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** A rod is marked as "non-uniform". Can you assume its weight acts at its geometric center when solving an equilibrium problem? Explain.

**Hint:** Where does the weight of a non-uniform body act?

**Solution:**
**Answer:**
1. **No.** For a non-uniform rod, mass is distributed unevenly, so the center of mass (where the total weight $mg$ effectively acts) does **not** coincide with the geometric midpoint.
2. You must treat the weight as acting at the given center of mass coordinate, or use integration if mass density $\lambda(x)$ is specified.

---

## Card 14
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [three-forces, concurrency-theorem, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** State the "Theorem of Three Forces" for a rigid body in equilibrium under the action of three coplanar forces.

**Hint:** If two forces intersect at a point, where must the third force's line of action pass for net torque to be zero?

**Solution:**
**Answer:**
1. If a rigid body is in equilibrium under three coplanar forces, their lines of action **must be concurrent** (intersect at a single common point) or **all parallel**.
2. **Reason:** If two forces intersect at point $P$, taking torque about $P$ makes their torques zero. For the third force to also exert zero torque about $P$, its line of action must pass through $P$.

---

## Card 15
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [external-forces, internal-forces, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** When applying $\sum \vec{F}_{\text{ext}} = 0$ and $\sum \vec{\tau}_{\text{ext}} = 0$ for mechanical equilibrium, why do internal forces within the rigid body play no role?

**Hint:** Use Newton's third law for internal forces.

**Solution:**
**Answer:**
1. Internal forces between particles of a rigid body occur in equal and opposite pairs (Newton's Third Law).
2. Their vector sum is identically zero ($\sum \vec{F}_{\text{internal}} = 0$), and their torques cancel out in pairs.
3. Therefore, only **external** forces and torques determine mechanical equilibrium.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [bridge-support, reaction-forces, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform bridge girder of length $10\text{ m}$ and mass $2000\text{ kg}$ is supported at both ends $A$ and $B$. A truck of mass $3000\text{ kg}$ is parked at a distance of $3\text{ m}$ from support $A$. Find the reaction forces $N_A$ and $N_B$ at the two supports. ($g = 10\text{ m/s}^2$).

**Hint:** Take torque about support $A$ to find $N_B$, then use vertical force balance.

**Solution:**
**Answer:**
1. Girder weight $W_g = 20000\text{ N}$ at midpoint ($5\text{ m}$). Truck weight $W_t = 30000\text{ N}$ at $3\text{ m}$.
2. Torque about $A$: $N_B(10) = W_t(3) + W_g(5) = 30000(3) + 20000(5) = 90000 + 100000 = 190000\text{ N m}$.
3. $N_B = 19000\text{ N}$.
4. Vertical force balance: $N_A + N_B = 50000 \implies N_A = 50000 - 19000 = 31000\text{ N}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [statically-determinate, indeterminate, structures]
- **Source:** torque-and-equilibrium.md

**Front:** Compare statically determinate structures and statically indeterminate structures in terms of equilibrium equations and unknown support reactions.

**Hint:** Count unknowns vs available independent equations ($\sum F_x, \sum F_y, \sum \tau = 0$).

**Solution:**
**Answer:**
1. **Statically Determinate:** The number of unknown support reactions equals the number of independent equilibrium equations ($3$ in 2D), so they can be solved using statics alone.
2. **Statically Indeterminate:** The number of unknowns exceeds the available independent static equilibrium equations ($>3$), requiring elasticity and deformation equations (compatibility) to solve.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, torque-units, equilibrium]
- **Source:** torque-and-equilibrium.md

**Front:** **JEE Trap:** In setting up $\sum \tau = 0$ for a horizontal beam, a student includes forces multiplied by angles instead of perpendicular distances. What is the fundamental error?

**Hint:** Torque is force times distance, not force times angle.

**Solution:**
**Answer:**
1. **Dimensional Error:** Torque requires units of force $\times$ distance ($\text{N m}$).
2. Angles are dimensionless. Multiplying force by an angle is dimensionally incorrect and physically meaningless for torque calculations.
3. Always multiply force by the perpendicular distance (moment arm) or $r \sin\theta$.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cantilever, torque-balance, structural-mechanics]
- **Source:** torque-and-equilibrium.md

**Front:** A uniform cantilever beam of mass $m$ and length $\ell$ is firmly built into a wall at one end. What are the reaction force $R$ and reaction torque (bending moment) $\tau_{\text{wall}}$ exerted by the wall on the beam?

**Hint:** Use $\sum F = 0$ for total force and $\sum \tau = 0$ about the wall fixture.

**Solution:**
**Answer:**
1. **Vertical Force Balance:** The wall must support the entire weight of the beam: $R = mg$ upward.
2. **Torque Balance about Wall:** The weight acts at $\frac{\ell}{2}$ with torque $mg \frac{\ell}{2}$.
3. The wall must exert a counter-torque (bending moment) $\tau_{\text{wall}} = mg \frac{\ell}{2}$ to maintain rotational equilibrium.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, equilibrium-conditions, multiple-choice-style]
- **Source:** torque-and-equilibrium.md

**Front:** **Review Quiz Card:** A rigid body is in mechanical equilibrium. Which of the following statements is **always** correct?
A) Its center of mass has zero velocity.
B) The net external force and net external torque about any point are both zero.
C) There are no internal forces acting inside the body.
D) The sum of torques is zero only about the center of mass.

**Hint:** Recall the definition of mechanical equilibrium and torque invariance when $\vec{F}_{\text{net}} = 0$.

**Solution:**
**Answer:**
1. **Correct Option:** **B) The net external force and net external torque about any point are both zero.**
2. **Explanation:** Mechanical equilibrium requires $\sum \vec{F}_{\text{ext}} = 0$ and $\sum \vec{\tau}_{\text{ext}} = 0$ about any point (since net force is zero, torque is invariant). Option A is false (velocity can be non-zero in dynamic equilibrium). Option C is false (internal forces exist). Option D is false (torque sum is zero about *any* point, not just COM).
