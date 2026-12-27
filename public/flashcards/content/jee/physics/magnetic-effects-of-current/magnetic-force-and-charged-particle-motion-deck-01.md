---
deckId: "jee-physics-magnetic-effects-of-current-magnetic-force-and-charged-particle-motion-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-magnetic-force-and-charged-particle-motion"
title: "Magnetic Force and Charged Particle Motion - Deck 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Covers Lorentz magnetic force vector expression, right-hand rule, perpendicularity, work-energy implications, motion in uniform magnetic fields, radius, time period, and helical trajectories."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [lorentz-force, magnetic-field, moving-charge]
- **Source:** lesson-notes

**Front:**
State the vector formula for the magnetic force $\vec{F}$ experienced by a point charge $q$ moving with velocity $\vec{v}$ in a uniform magnetic field $\vec{B}$, and specify how the sign of $q$ is handled.

**Hint:**
Think of the vector operation between velocity and magnetic field, and remember whether charge magnitude or signed charge is used.

**Solution:**
**Answer:**
1. The vector force is given by $\vec{F} = q(\vec{v} \times \vec{B})$.
2. The charge $q$ must be substituted with its algebraic sign (positive or negative).
3. The magnitude is $F = |q|vB\sin\theta$, where $\theta$ is the angle between $\vec{v}$ and $\vec{B}$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [right-hand-rule, vector-cross-product, magnetic-force]
- **Source:** lesson-notes

**Front:**
Explain the right-hand rule for determining the direction of the magnetic force $\vec{F} = q(\vec{v} \times \vec{B})$ on a positive charge versus a negative charge.

**Hint:**
Curl your fingers from the first vector of the cross product toward the second vector.

**Solution:**
**Answer:**
1. Curl the fingers of your right hand from velocity vector $\vec{v}$ toward magnetic field vector $\vec{B}$.
2. Your extended thumb points in the direction of $\vec{v} \times \vec{B}$.
3. For a positive charge ($q > 0$), $\vec{F}$ points in this thumb direction; for a negative charge ($q < 0$), $\vec{F}$ points in the opposite direction.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [magnetic-force, magnitude, angle]
- **Source:** lesson-notes

**Front:**
What is the scalar magnitude of the magnetic force on a moving charge when (a) $\vec{v}$ is parallel to $\vec{B}$ and (b) $\vec{v}$ is perpendicular to $\vec{B}$?

**Hint:**
Examine the $\sin\theta$ term in $F = |q|vB\sin\theta$.

**Solution:**
**Answer:**
1. General magnitude formula: $F = |q|vB\sin\theta$.
2. (a) When $\vec{v} \parallel \vec{B}$ ($\theta = 0^\circ$ or $180^\circ$), $\sin\theta = 0$, so $F = 0$.
3. (b) When $\vec{v} \perp \vec{B}$ ($\theta = 90^\circ$), $\sin\theta = 1$, so $F = |q|vB$ (maximum force).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [work-energy, magnetic-force, power]
- **Source:** lesson-notes

**Front:**
Prove mathematically why a pure magnetic force does zero work and cannot change the kinetic energy or speed of a charged particle.

**Hint:**
Write the instantaneous power $P = \vec{F} \cdot \vec{v}$ and use vector cross product properties.

**Solution:**
**Answer:**
1. The magnetic force $\vec{F} = q(\vec{v} \times \vec{B})$ is always perpendicular to velocity $\vec{v}$ ($\vec{F} \perp \vec{v}$).
2. Power is $P = \vec{F} \cdot \vec{v} = Fv\cos 90^\circ = 0$.
3. Since $P = \frac{dW}{dt} = 0$, work done $W = 0$, and by the work-energy theorem ($\Delta K = W$), kinetic energy $K$ and speed $v$ remain constant.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [circular-motion, magnetic-radius, centripetal-force]
- **Source:** lesson-notes

**Front:**
Derive the expression for the radius $R$ of the circular path traversed by a particle of mass $m$ and charge $q$ moving perpendicularly with speed $v$ in a uniform magnetic field $B$.

**Hint:**
Equate the magnetic force magnitude to the centripetal force $\frac{mv^2}{R}$.

**Solution:**
**Answer:**
1. Magnetic force acting as centripetal force: $qvB = \frac{mv^2}{R}$.
2. Solve for $R$: $R = \frac{mv}{qB}$.
3. Expressing in terms of momentum $p = mv$: $R = \frac{p}{qB}$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [potential-difference, radius, magnetic-field]
- **Source:** lesson-notes

**Front:**
Express the radius $R$ of a charged particle's circular path in terms of accelerating potential difference $\Delta V$, mass $m$, charge $q$, and magnetic field $B$.

**Hint:**
Use kinetic energy $K = q\Delta V = \frac{1}{2}mv^2$ to substitute for velocity $v$ in the radius formula.

**Solution:**
**Answer:**
1. From $q\Delta V = \frac{1}{2}mv^2$, velocity is $v = \sqrt{\frac{2q\Delta V}{m}}$.
2. Substitute into $R = \frac{mv}{qB}$: $R = \frac{m}{qB}\sqrt{\frac{2q\Delta V}{m}}$.
3. Simplify to: $R = \frac{1}{B}\sqrt{\frac{2m\Delta V}{q}}$ (or $R = \frac{\sqrt{2mK}}{qB}$).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [time-period, frequency, angular-frequency]
- **Source:** lesson-notes

**Front:**
Derive the angular frequency $\omega$, time period $T$, and frequency $f$ of a charged particle circulating in a uniform magnetic field $B$.

**Hint:**
Use $v = \omega R$ combined with $R = \frac{mv}{qB}$.

**Solution:**
**Answer:**
1. Angular frequency: $\omega = \frac{v}{R} = \frac{v}{mv/(qB)} = \frac{qB}{m}$.
2. Time period: $T = \frac{2\pi}{\omega} = \frac{2\pi m}{qB}$.
3. Frequency: $f = \frac{1}{T} = \frac{qB}{2\pi m}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cyclotron-frequency, speed-independence, circular-motion]
- **Source:** lesson-notes

**Front:**
What physical parameters determine the time period $T$ of a charged particle in a uniform magnetic field, and what is notable about its dependence on speed $v$?

**Hint:**
Examine the formula $T = \frac{2\pi m}{qB}$ and check which variables appear on the right side.

**Solution:**
**Answer:**
1. Time period $T = \frac{2\pi m}{qB}$ depends only on mass $m$, charge $q$, and magnetic field $B$.
2. It is completely independent of the particle's speed $v$ and orbital radius $R$.
3. A faster particle moves in a proportionally larger circle, so the extra distance cancels the higher speed, keeping $T$ constant.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [transverse-slab, angular-deviation, magnetic-field-slab]
- **Source:** lesson-notes

**Front:**
A charged particle enters perpendicular to the boundary of a uniform magnetic field slab of thickness $d$. Derive the formula for its angle of deviation $\alpha$ upon emerging from the slab.

**Hint:**
Use geometry on the circular arc inside the slab where chord projection along $d$ equals $R\sin\alpha$.

**Solution:**
**Answer:**
1. Inside the slab, the particle travels along an arc of radius $R = \frac{mv}{qB}$.
2. From slab geometry, the deviation angle $\alpha$ satisfies $\sin\alpha = \frac{d}{R}$.
3. Substitute $R = \frac{mv}{qB}$ to get $\sin\alpha = \frac{dqB}{mv}$.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [slab-thickness, critical-width, turning-point]
- **Source:** lesson-notes

**Front:**
What happens to a charged particle entering a transverse magnetic field slab of thickness $d$ if the slab thickness exceeds the radius of its circular path ($d \ge R$)?

**Hint:**
Consider whether the particle can complete the circular arc to reach the opposite side.

**Solution:**
**Answer:**
1. If $d \ge R$, the particle cannot cross the slab.
2. Instead of exiting the far side, it completes a semicircle inside the field and exits back through the same entry boundary.
3. The angle of deviation becomes $180^\circ$ (it turns around completely).

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [helical-motion, oblique-entry, parallel-velocity]
- **Source:** lesson-notes

**Front:**
Describe the trajectory of a charged particle entering a uniform magnetic field at an arbitrary oblique angle $\theta$ ($0^\circ < \theta < 180^\circ$, $\theta \neq 90^\circ$).

**Hint:**
Resolve velocity into components parallel and perpendicular to the magnetic field.

**Solution:**
**Answer:**
1. The parallel component $v_\parallel = v\cos\theta$ experiences zero magnetic force and remains constant, causing uniform linear drift along $\vec{B}$.
2. The perpendicular component $v_\perp = v\sin\theta$ causes uniform circular motion in the plane normal to $\vec{B}$.
3. Combining constant linear drift with uniform circular motion produces a helical (corkscrew) trajectory.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [pitch, helix, formula]
- **Source:** lesson-notes

**Front:**
Derive the expression for the **pitch** $P$ of the helical path of a particle with mass $m$, charge $q$, speed $v$, and entry angle $\theta$ in a uniform magnetic field $B$.

**Hint:**
Pitch is the linear distance advanced along the magnetic field during one complete time period $T$.

**Solution:**
**Answer:**
1. Parallel velocity component: $v_\parallel = v\cos\theta$.
2. Time period of one revolution: $T = \frac{2\pi m}{qB}$.
3. Pitch $P = v_\parallel T = \frac{2\pi m v \cos\theta}{qB}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [particle-comparison, time-period, charge-to-mass]
- **Source:** lesson-notes

**Front:**
Compare the time periods of a proton ($p$), deuteron ($D$, mass $2m_p$, charge $q_p$), and alpha particle ($\alpha$, mass $4m_p$, charge $2q_p$) moving with the same kinetic energy in the same uniform magnetic field.

**Hint:**
Use $T \propto \frac{m}{q}$ to find the ratio $T_p : T_\alpha : T_D$.

**Solution:**
**Answer:**
1. Time period formula: $T = \frac{2\pi m}{qB} \propto \frac{m}{q}$.
2. For proton ($m_p, q_p$): $\frac{m_p}{q_p} = 1$.
3. For alpha particle ($4m_p, 2q_p$): $\frac{4m_p}{2q_p} = 2$.
4. For deuteron ($2m_p, q_p$): $\frac{2m_p}{q_p} = 2$.
5. Ratio $T_p : T_\alpha : T_D = 1 : 2 : 2$.

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [particle-comparison, radius, mass-spectrometry]
- **Source:** lesson-notes

**Front:**
Particle $A$ (charge $q$, mass $m_A$) and particle $B$ (charge $3q$, mass $m_B$) are accelerated from rest by the same potential difference $\Delta V$ into a uniform magnetic field, yielding circular radii $R$ and $3R$. Find the ratio $m_A / m_B$.

**Hint:**
Use $R = \frac{1}{B}\sqrt{\frac{2m\Delta V}{q}}$, which implies $m \propto q R^2$.

**Solution:**
**Answer:**
1. Radius formula: $R = \frac{1}{B}\sqrt{\frac{2m\Delta V}{q}} \implies m = \frac{q B^2 R^2}{2\Delta V} \implies m \propto q R^2$.
2. Substitute values: $\frac{m_A}{m_B} = \left(\frac{q_A}{q_B}\right)\left(\frac{R_A}{R_B}\right)^2$.
3. $\frac{m_A}{m_B} = \left(\frac{q}{3q}\right)\left(\frac{R}{3R}\right)^2 = \frac{1}{3} \times \frac{1}{9} = \frac{1}{27}$.

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, work-done, speed-change]
- **Source:** lesson-notes

**Front:**
Identify and correct the common misconception: "A strong magnetic field can accelerate a charged particle to a much higher speed, significantly increasing its kinetic energy."

**Hint:**
Recall the work-energy theorem and the angle between magnetic force and velocity.

**Solution:**
**Answer:**
1. **Wrong reasoning:** Assuming magnetic fields act like electric fields in particle accelerators to boost speeds.
2. **Correct approach:** The magnetic force $\vec{F} = q(\vec{v} \times \vec{B})$ is always perpendicular to velocity $\vec{v}$.
3. Therefore, work done is zero ($W = 0$) and kinetic energy remains constant. Magnetic fields steer and bend charged particles; electric fields change their speed and kinetic energy.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, stationary-charge, magnetic-force]
- **Source:** lesson-notes

**Front:**
A student claims that placing a stationary electron in a very high magnetic field will cause it to spiral rapidly. Why is this statement false?

**Hint:**
Check the velocity dependence in the Lorentz magnetic force equation.

**Solution:**
**Answer:**
1. **Wrong reasoning:** Assuming any magnetic field exerts a force on any charged particle regardless of motion.
2. **Correct approach:** The magnetic force equation is $\vec{F} = q(\vec{v} \times \vec{B})$.
3. When a particle is stationary, velocity $\vec{v} = 0$, making $\vec{F} = 0$. Magnetic forces act only on **moving** charges.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [right-hand-rule, visual-representation, lorentz-force]
- **Source:** lesson-notes
- **Asset:** assets/right-hand-rule-lorentz.webp

**Front:**
Referring to the asset diagram illustrating the right-hand rule, explain how to determine the force direction when fingers curl from $\vec{v}$ to $\vec{B}$ for a positive charge.

**Hint:**
Use the cross product geometry shown in `assets/right-hand-rule-lorentz.webp`.

**Solution:**
**Answer:**
1. Point right-hand fingers along velocity vector $\vec{v}$.
2. Curl fingers toward magnetic field vector $\vec{B}$.
3. The outstretched thumb points along $\vec{v} \times \vec{B}$, representing the magnetic force direction for $q > 0$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** hard
- **Tags:** [helical-path, trajectory, visual-representation]
- **Source:** lesson-notes
- **Asset:** assets/helical-path-magnetic-svg.webp

**Front:**
Referring to the helical trajectory diagram (`assets/helical-path-magnetic-svg.webp`), explain how the parallel and perpendicular velocity components combine to form the pitch and radius.

**Hint:**
Analyze how $v_\perp$ dictates circle radius $R$ and $v_\parallel$ dictates linear translation along $\vec{B}$.

**Solution:**
**Answer:**
1. As shown in `assets/helical-path-magnetic-svg.webp`, $v_\perp$ governs circular radius $R = \frac{mv_\perp}{qB}$.
2. Simultaneously, $v_\parallel$ causes uniform drift along the magnetic field axis.
3. The advance per revolution is pitch $P = v_\parallel T$, creating the 3D corkscrew shape.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [aurora, helical-motion, earth-magnetic-field]
- **Source:** lesson-notes

**Front:**
Explain how the helical motion of charged particles in Earth's magnetic field produces natural phenomena like auroras near the polar regions.

**Hint:**
Consider how Earth's magnetic field converges near the magnetic poles and traps charged solar wind particles.

**Solution:**
**Answer:**
1. Charged particles from the solar wind enter Earth's non-uniform magnetic field at oblique angles, executing helical motion.
2. As field lines converge near the magnetic poles, the pitch and radius change, trapping particles in magnetic mirror regions.
3. Collisions with upper atmospheric gases cause excitation and emission of light, producing auroras (Northern/Southern Lights).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-problem, variable-magnetic-field, wire-interaction]
- **Source:** lesson-notes

**Front:**
A particle of charge $q$ and mass $m$ is projected with speed $v$ perpendicularly toward a long straight wire carrying current $i$ from an initial distance $x_0$. Derive its minimum separation $x_{\min}$ from the wire.

**Hint:**
Use Ampere's law for $B(x) = \frac{\mu_0 i}{2\pi x}$ and apply conservation laws or momentum integration.

**Solution:**
**Answer:**
1. Magnetic field from wire at distance $x$: $B(x) = \frac{\mu_0 i}{2\pi x}$.
2. Equation of motion gives $x_{\min} = x_0 \exp\left(-\frac{2\pi m v}{\mu_0 q i}\right)$.
3. **Answer:** $x_{\min} = x_0 \exp\left(-\frac{2\pi m v}{\mu_0 q i}\right)$.
