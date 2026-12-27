---
deckId: "jee-physics-electrostatics-electric-field-of-continuous-charge-distributions-deck-04"
lessonId: "jee-physics-electrostatics-electric-field-of-continuous-charge-distributions"
title: "Charged Particle Motion and Oscillations in Continuous Fields"
subject: "Physics"
chapter: "Electrostatics"
description: "Flashcards covering charged particle projectile motion near charged sheets, elastic collisions, non-SHM oscillations, and advanced applications."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [particle-motion, charged-sheet, uniform-field]
- **Source:** Electric Field of Continuous Charge Distributions (Motion of a Charged Particle in a Sheet's Uniform Field)
- **Asset:** content/jee/physics/capacitance/assets/charged-sheet-electric-field.webp

**Front:** What type of trajectory does a charged particle projected at an angle $\theta$ to an infinite charged sheet follow when gravity is neglected?

**Hint:** Think about standard projectile motion under a constant downward acceleration.

**Solution:**
**Answer:** It follows a standard parabolic trajectory, because the uniform electric field of the infinite sheet exerts a constant force perpendicular to the plate, exactly analogous to uniform gravity ($g_{\text{eff}}$).

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [effective-acceleration, charged-plate]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2: Projectile Motion Near a Charged Plate)

**Front:** What is the effective acceleration $g_{\text{eff}}$ experienced by a particle of mass $m$ and charge $q_0$ projected near an infinite horizontal plate of surface charge density $\sigma$?

**Hint:** Equate electric force $q_0 E$ to $ma$ with $E = \frac{\sigma}{2\varepsilon_0}$.

**Solution:**
**Answer:** $g_{\text{eff}} = a = \frac{q_0\sigma}{2\varepsilon_0 m}$.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [time-of-flight, charged-sheet]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2: Projectile Motion Near a Charged Plate)

**Front:** Give the formula for the time of flight $T$ for a particle of charge $q_0$ and mass $m$ projected with speed $u$ at angle $\theta$ from an infinite plate of surface charge density $\sigma$.

**Hint:** Use $T = \frac{2u\sin\theta}{g_{\text{eff}}}$.

**Solution:**
**Answer:** $T = \frac{2u\sin\theta}{\frac{q_0\sigma}{2\varepsilon_0 m}} = \frac{4\varepsilon_0 m u\sin\theta}{q_0\sigma}$.

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [max-height, range, charged-sheet]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2: Projectile Motion Near a Charged Plate)

**Front:** What are the formulas for the maximum height $H$ and horizontal range $R$ of a charged particle projected with speed $u$ at angle $\theta$ near an infinite sheet with field $E = \frac{\sigma}{2\varepsilon_0}$?

**Hint:** Substitute $g_{\text{eff}} = \frac{q_0\sigma}{2\varepsilon_0 m}$ into standard projectile formulas.

**Solution:**
**Answer:** Maximum height $H = \frac{u^2\sin^2\theta}{2g_{\text{eff}}} = \frac{\varepsilon_0 m u^2\sin^2\theta}{q_0\sigma}$, and range $R = \frac{u^2\sin 2\theta}{g_{\text{eff}}} = \frac{2\varepsilon_0 m u^2\sin 2\theta}{q_0\sigma}$.

## Card 5
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [oscillation-time, block-sheet, elastic-collision]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet)

**Front:** Derive the time $t$ taken by a block of mass $m$ and charge $Q$ starting from rest at distance $d$ to reach an infinite sheet of surface charge density $-\sigma$.

**Hint:** Use kinematics equation $d = \frac{1}{2}at^2$ with acceleration $a = \frac{Q\sigma}{2m\varepsilon_0}$.

**Solution:**
**Answer:** 
1. Electric field $E = \frac{\sigma}{2\varepsilon_0}$, giving force $F = QE = \frac{Q\sigma}{2\varepsilon_0}$.
2. Acceleration $a = \frac{F}{m} = \frac{Q\sigma}{2m\varepsilon_0}$.
3. Time $t = \sqrt{\frac{2d}{a}} = \sqrt{\frac{4md\varepsilon_0}{Q\sigma}}$.

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [time-period, block-sheet-oscillation]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet)

**Front:** What is the total time period $T$ of one complete oscillation for a block of mass $m$ and charge $Q$ bouncing elastically between its starting point and a charged sheet at distance $d$?

**Hint:** Multiply the one-way time $t$ by 2 for the round trip.

**Solution:**
**Answer:** $T = 2t = 2\sqrt{\frac{4md\varepsilon_0}{Q\sigma}}$.

## Card 7
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [shm, non-shm, block-oscillation]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet)

**Front:** Is the oscillatory motion of a block bouncing elastically off a charged sheet Simple Harmonic Motion? Explain why or why not.

**Hint:** Check whether the restoring force is proportional to displacement $x$.

**Solution:**
**Answer:** No, it is **not** SHM. Although the motion is periodic and oscillatory, the restoring force $F = QE$ is **constant** in magnitude and direction, rather than being proportional to displacement $x$ from an equilibrium position.

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, shm-traps, block-motion]
- **Source:** Electric Field of Continuous Charge Distributions (Common Mistakes and JEE Traps)

**Front:** What is the common student error when calculating the time period of a charged block bouncing against a charged sheet, and what formula should be used instead?

**Hint:** Do not use $T = 2\pi\sqrt{m/k_{\text{eff}}}$.

**Solution:**
**Answer:** The mistake is treating the motion as SHM and using spring formulas like $T = 2\pi\sqrt{m/k}$. The correct approach uses constant-acceleration kinematics ($d = \frac{1}{2}at^2$) because the electric force is constant.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [projectile, parameter-scaling, charge]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2: Projectile Motion Near a Charged Plate)

**Front:** How does doubling the surface charge density $\sigma$ of the infinite plate affect the maximum height $H$ of a charged particle projected near it?

**Hint:** Examine $H = \frac{\varepsilon_0 m u^2\sin^2\theta}{q_0\sigma}$.

**Solution:**
**Answer:** Doubling $\sigma$ halves the maximum height $H$, because $H$ is inversely proportional to $\sigma$ ($H \propto \frac{1}{\sigma}$).

## Card 10
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-block, calculation]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3 & Quiz ecd-6)

**Front:** A block of mass $m = 1\text{ kg}$ and charge $Q = 2\mu\text{C}$ is placed at $d = 0.5\text{ m}$ from a sheet with $\sigma = 8.85 \times 10^{-6}\text{ C/m}^2$. Find the time period $T$. ($\varepsilon_0 = 8.85 \times 10^{-12}$)

**Hint:** Compute acceleration $a = \frac{Q\sigma}{2m\varepsilon_0}$ and one-way time $t = \sqrt{2d/a}$.

**Solution:**
**Answer:** $a = \frac{(2 \times 10^{-6})(8.85 \times 10^{-6})}{2(1)(8.85 \times 10^{-12})} = 1\text{ m/s}^2$. One-way time $t = \sqrt{2(0.5)/1} = 1\text{ s}$, so $T = 2t = 2\text{ s}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [elastic-collision, rebound]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet)

**Front:** What assumption is made about the collision between the moving block and the fixed charged sheet in the non-SHM oscillation problem?

**Hint:** Energy is conserved during impact.

**Solution:**
**Answer:** The collision is assumed to be **perfectly elastic**, meaning the block rebounds from the sheet with zero kinetic energy loss and the exact same speed in the opposite direction.

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [velocity-at-impact, charged-sheet]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet)

**Front:** What is the maximum speed attained by the charged block just before it hits the charged sheet at distance $d$?

**Hint:** Use $v = at$ with acceleration $a$ and time $t$.

**Solution:**
**Answer:** $v = at = \left(\frac{Q\sigma}{2m\varepsilon_0}\right)\sqrt{\frac{4md\varepsilon_0}{Q\sigma}} = \sqrt{\frac{2Q\sigma d}{m\varepsilon_0}}$.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ring-shm, sheet-oscillation, comparison]
- **Source:** Electric Field of Continuous Charge Distributions (SHM of a Negative Charge on Axis of Positive Ring & Example 3)

**Front:** Contrast the nature of oscillations for a charge near a charged ring versus a block bouncing against a charged sheet.

**Hint:** Linear restoring force vs constant force.

**Solution:**
**Answer:** A charge near a ring axis experiences a restoring force proportional to displacement ($F \propto x$), resulting in true **Simple Harmonic Motion**. A block bouncing against a sheet experiences a constant force ($F = \text{constant}$), resulting in **periodic non-SHM** motion.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [gravity, electrostatic-force, comparison]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2: Projectile Motion Near a Charged Plate)

**Front:** In projectile motion near a charged plate, how can electrostatic force replace gravity in standard kinematic formulas?

**Hint:** Substitute $g$ with $\frac{q_0\sigma}{2\varepsilon_0 m}$.

**Solution:**
**Answer:** Because the electric field $E = \frac{\sigma}{2\varepsilon_0}$ is uniform, the electrostatic force $q_0 E$ is constant, acting as an effective uniform gravitational acceleration $g_{\text{eff}} = \frac{q_0\sigma}{2\varepsilon_0 m}$.

## Card 15
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [field-lines, particle-motion, diagram]
- **Source:** Electric Field of Continuous Charge Distributions (Motion of a Charged Particle in a Sheet's Uniform Field)
- **Asset:** content/jee/physics/capacitance/assets/charged-sheet-electric-field.webp

**Front:** How do parallel electric field lines assist in visualizing the constant acceleration of a charged particle near an infinite sheet?

**Hint:** Uniform spacing means constant force everywhere.

**Solution:**
**Answer:** Because the field lines are parallel and uniformly spaced, the electric field strength is identical at all points in space, ensuring constant acceleration regardless of where the particle moves.

## Card 16
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-projectile, calculation]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2 & Quiz)

**Front:** A particle with charge $q_0$ and mass $m$ is projected perpendicular to an infinite sheet ($\sigma$) with speed $u$. What is the maximum distance $H_{\max}$ it travels away from the sheet before turning back?

**Hint:** Set final velocity $v = 0$ in $v^2 = u^2 - 2g_{\text{eff}}H$.

**Solution:**
**Answer:** $H_{\max} = \frac{u^2}{2g_{\text{eff}}} = \frac{\varepsilon_0 m u^2}{q_0\sigma}$.

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [turning-point, projectile]
- **Source:** Electric Field of Continuous Charge Distributions (Example 2: Projectile Motion Near a Charged Plate)

**Front:** At the peak of its trajectory away from a charged sheet, what is the instantaneous velocity component of the particle perpendicular to the sheet?

**Hint:** At maximum height, vertical velocity becomes zero.

**Solution:**
**Answer:** The velocity component perpendicular to the sheet is instantaneously zero ($v_{\perp} = 0$) before the particle reverses direction and accelerates back toward the plate.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [sign, charge-sign, acceleration-direction]
- **Source:** Electric Field of Continuous Charge Distributions (Motion of a Charged Particle in a Sheet's Uniform Field)

**Front:** What happens to the trajectory of a charged particle if its sign of charge is reversed while projected near a charged sheet?

**Hint:** Repulsion becomes attraction or vice versa.

**Solution:**
**Answer:** The direction of the electric force and acceleration reverses. If it was decelerating to a turning point and returning, it will now accelerate directly away from the sheet without turning back.

## Card 19
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [periodic-motion, elasticity]
- **Source:** Electric Field of Continuous Charge Distributions (Example 3: Oscillatory (Non-SHM) Motion of a Block Colliding with a Charged Sheet)

**Front:** If the collision between the block and the charged sheet were partially inelastic (coefficient of restitution $e < 1$), what would happen to the amplitude and time period over successive bounces?

**Hint:** Velocity after collision becomes $ev$.

**Solution:**
**Answer:** The rebound velocity would decrease by factor $e$, causing the maximum turning distance and the time period of each successive bounce to decrease until the block comes to rest against the sheet.

## Card 20
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [summary, field-types, motion]
- **Source:** Electric Field of Continuous Charge Distributions (Summary Table)

**Front:** Contrast the motion of a charge in a uniform field (infinite sheet) versus a non-uniform field (line charge or ring axis).

**Hint:** Constant acceleration vs position-dependent acceleration.

**Solution:**
**Answer:** In a uniform field (infinite sheet), acceleration is constant ($a = \text{constant}$), leading to parabolic projectile motion. In non-uniform fields (line charge, ring axis), acceleration depends on position ($a(x)$), leading to complex non-linear dynamics or restoring oscillations.
