---
deckId: "jee-physics-magnetic-properties-of-matter-dipole-in-magnetic-field-deck-01"
lessonId: "jee-physics-magnetic-properties-of-matter-dipole-in-magnetic-field"
title: "Magnetic Dipole in Magnetic Field: Core Concepts and Uniform Fields"
subject: "Physics"
chapter: "Magnetic Properties of Matter"
description: "Master definitions, uniform field torque, potential energy, work done, and oscillation mechanics for magnetic dipoles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [magnetic-dipole, dipole-moment, definitions]
- **Source:** lesson-intro

**Front:**
What is the magnetic dipole moment $\vec{M}$ of a bar magnet of pole strength $m$ and magnetic length $\ell_m$ (or $2a$), and what is its direction?

**Hint:**
Think of the vector pointing from one magnetic pole to the other inside the magnet.

**Solution:**
**Answer:**
1. The magnitude of the magnetic dipole moment is given by $M = m \ell_m = 2ma$.
2. Its direction is a vector directed strictly from the South pole ($-m$) to the North pole ($+m$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [uniform-field, net-force, principles]
- **Source:** uniform-field-net-force

**Front:**
What is the net translational force $\vec{F}_{\text{res}}$ acting on a magnetic dipole placed in a *uniform* external magnetic field $\vec{B}$?

**Hint:**
Consider whether the forces on the North and South poles reinforce or cancel each other when $\vec{B}$ is constant everywhere.

**Solution:**
**Answer:**
1. The North pole experiences $\vec{F} = +m\vec{B}$ and the South pole experiences $\vec{F} = -m\vec{B}$.
2. Since the external field $\vec{B}$ is uniform, these forces are equal in magnitude and opposite in direction for any orientation $\theta$.
3. Therefore, the net force is zero: $\vec{F}_{\text{res}} = \vec{0}$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [uniform-field, torque, couple]
- **Source:** uniform-field-torque

**Front:**
Why do the magnetic forces on a dipole in a uniform field produce a torque even though their vector sum is zero?

**Hint:**
Recall the mechanical definition of a couple in rotational motion.

**Solution:**
**Answer:**
1. Although the forces on the two poles ($\pm m\vec{B}$) are equal and opposite, their lines of action do not coincide unless $\theta = 0^\circ$ or $180^\circ$.
2. This separation creates a pure mechanical couple that tends to rotate the magnet without producing any net linear acceleration.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [uniform-field, torque, formula]
- **Source:** uniform-field-torque
- **Asset:** assets/magnetic-dipole-uniform-field-svg.webp

**Front:**
Write the expression for the magnitude and vector form of the torque $\vec{\tau}$ acting on a magnetic dipole $\vec{M}$ in a uniform magnetic field $\vec{B}$ at angle $\partial$.

**Hint:**
Use the perpendicular distance between the lines of action of the pole forces.

**Solution:**
**Answer:**
1. Perpendicular distance between pole forces is $2a \sin\theta$.
2. Magnitude: $\tau = (mB)(2a\sin\theta) = (2ma)B\sin\theta = MB\sin\theta$.
3. Vector form: $\vec{\tau} = \vec{M} \times \vec{B}$.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [potential-energy, work-done, derivation]
- **Source:** uniform-field-potential-energy

**Front:**
Derive the expression for the magnetic potential energy $U$ of a dipole at angle $\theta$, taking the reference zero potential energy at $\theta = 90^\circ$.

**Hint:**
Integrate the external work required to rotate the dipole against the magnetic torque from $90^\circ$ to $\theta$.

**Solution:**
**Answer:**
1. Work done by external torque to rotate from $\theta_1 = 90^\circ$ to $\theta_2 = \theta$ is $W = \int_{90^\circ}^{\theta} \tau_{\text{ext}} d\theta'$.
2. Since $\tau_{\text{ext}} = MB\sin\theta'$, we integrate: $W = \int_{\pi/2}^{\theta} MB\sin\theta' d\theta'$.
3. Evaluating the integral gives $W = -MB\cos\theta - (-MB\cos 90^\circ) = -MB\cos\theta = -\vec{M} \cdot \vec{B}$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work-done, rotation, calculation]
- **Source:** worked-example-1

**Front:**
A bar magnet with $M = 1.0 \times 10^{-4}\text{ J/T}$ is in a horizontal field $B = 4 \times 10^{-5}\text{ T}$. What is the work done in slowly rotating it from $\theta_1 = 0^\circ$ to $\theta_2 = 60^\circ$?

**Hint:**
Use $W = U_f - U_i = -MB(\cos 60^\circ - \cos 0^\circ)$.

**Solution:**
**Answer:**
1. Formula: $W = MB(\cos\theta_1 - \cos\theta_2) = MB(\cos 0^\circ - \cos 60^\circ)$.
2. Substitute values: $W = (1.0 \times 10^{-4}) \times (4 \times 10^{-5}) \times (1 - 0.5)$.
3. Result: $W = 4.0 \times 10^{-9} \times 0.5 = 2.0 \times 10^{-9}\text{ J}$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [equilibrium, stable, unstable]
- **Source:** uniform-field-potential-energy

**Front:**
Compare the potential energy and stability of a magnetic dipole at $\theta = 0^\circ$ versus $\theta = 180^\circ$ in a uniform magnetic field.

**Hint:**
Check the second derivative of potential energy or evaluate $U = -MB\cos\theta$ at these angles.

**Solution:**
**Answer:**
1. At $\theta = 0^\circ$, $U = -MB$ (minimum); a slight tilt produces a restoring torque, making it **stable equilibrium**.
2. At $\theta = 180^\circ$, $U = +MB$ (maximum); a slight tilt produces a torque pushing it further away, making it **unstable equilibrium**.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shm, time-period, oscillation-magnetometer]
- **Source:** angular-shm-derivation

**Front:**
State the differential equation for angular simple harmonic motion of a magnetic dipole and write the resulting time period $T$ for small oscillations.

**Hint:**
Substitute $\tau = -MB\sin\theta \approx -MB\theta$ into $\tau = I\alpha$.

**Solution:**
**Answer:**
1. Equation of motion: $I\frac{d^2\theta}{dt^2} = -MB\theta \implies \alpha = -\left(\frac{MB}{I}\right)\theta$.
2. Angular frequency: $\omega = \sqrt{\frac{MB}{I}}$.
3. Time period: $T = 2\pi\sqrt{\frac{I}{MB}}$.

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [shm, large-angle, misconceptions]
- **Source:** large-angle-oscillations

**Front:**
Why does the time period formula $T = 2\pi\sqrt{\frac{I}{MB}}$ fail when a bar magnet is released from rest at an initial angle of $\theta = 120^\circ$?

**Hint:**
Examine the small-angle assumption used in the derivation of angular SHM.

**Solution:**
**Answer:**
1. The formula $T = 2\pi\sqrt{\frac{I}{MB}}$ relies strictly on the small-angle approximation $\sin\theta \approx \theta$.
2. At $\theta = 120^\circ$, $\sin\theta$ cannot be approximated by $\theta$.
3. The motion is still oscillatory and periodic, but it is **not simple harmonic motion (SHM)**.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [energy-conservation, kinetic-energy, max-velocity]
- **Source:** worked-example-2

**Front:**
A dipole of moment $M$ is released from rest at $\theta = 120^\circ$ in a uniform field $B$. Find its maximum kinetic energy during the subsequent motion.

**Hint:**
Max kinetic energy occurs at the position of minimum potential energy ($\theta = 0^\circ$). Use mechanical energy conservation.

**Solution:**
**Answer:**
1. Initial state at $120^\circ$: $U_i = -MB\cos 120^\circ = \frac{MB}{2}$, $\text{KE}_i = 0$.
2. State of max KE at $0^\circ$: $U_f = -MB\cos 0^\circ = -MB$, $\text{KE}_f = (\text{KE})_{\max}$.
3. Conservation: $\frac{MB}{2} + 0 = -MB + (\text{KE})_{\max} \implies (\text{KE})_{\max} = \frac{3MB}{2}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [non-uniform-field, translational-force, pole-forces]
- **Source:** non-uniform-field-intro
- **Asset:** assets/magnetic-dipole-gradient-force-jpg.webp

**Front:**
Why does a magnetic dipole experience a net translational force $\vec{F}_{\text{res}} \neq \vec{0}$ when placed in a *non-uniform* magnetic field?

**Hint:**
Compare the magnetic field strength at the North pole versus the South pole.

**Solution:**
**Answer:**
1. In a non-uniform field, the magnetic field vector $\vec{B}$ differs in magnitude and/or direction at the two poles ($\vec{B}_1$ at $-m$ and $\vec{B}_2$ at $+m$).
2. The pole forces are $\vec{F}_1 = -m\vec{B}_1$ and $\vec{F}_2 = +m\vec{B}_2$.
3. Because $\vec{B}_1 \neq \vec{B}_2$, the forces do not cancel out, resulting in a net translational force $\vec{F}_{\text{res}} \neq \vec{0}$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [non-uniform-field, calculation-method, poles]
- **Source:** non-uniform-field-intro

**Front:**
What is the systematic two-step procedure to calculate the net force and torque on a magnetic dipole in a non-uniform magnetic field?

**Hint:**
Avoid shortcut uniform-field formulas and evaluate each pole individually.

**Solution:**
**Answer:**
1. **Step 1:** Determine the magnetic field $\vec{B}_1$ at the South pole ($-m$) and $\vec{B}_2$ at the North pole ($+m$).
2. **Step 2:** Compute individual pole forces $\vec{F}_1 = -m\vec{B}_1$ and $\vec{F}_2 = +m\vec{B}_2$, vector-sum them for $\vec{F}_{\text{res}}$, and take their moments about the centre for $\vec{\tau}$.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [flowchart, decision-tree, analysis]
- **Source:** non-uniform-field-intro

**Front:**
According to the workflow decision tree for a magnetic dipole in an external field, what condition distinguishes SHM from general periodic motion?

**Hint:**
Look at the angular displacement magnitude after small perturbation from stable equilibrium.

**Solution:**
**Answer:**
1. If the field is uniform and the initial angular displacement from $\theta = 0^\circ$ is **small**, the motion is **angular SHM** governed by $T = 2\pi\sqrt{\frac{I}{MB}}$.
2. If the displacement is **large**, the motion remains oscillatory and periodic but is **not SHM**.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [oscillation-magnetometer, moment-of-inertia, dimensions]
- **Source:** worked-example-3

**Front:**
A cuboid bar magnet of mass $m'$ and dimensions $L \times b \times h$ oscillates horizontally. How does changing the horizontal face from $L \times b$ to $L \times h$ affect its moment of inertia $I$ about the vertical axis?

**Hint:**
Recall the formula for the moment of inertia of a uniform rectangular cuboid about its central vertical axis.

**Solution:**
**Answer:**
1. The moment of inertia about the central vertical axis is $I = \frac{m'}{12}(L^2 + \text{width}^2)$.
2. Initially, the horizontal width is $b$, so $I = \frac{m'}{12}(L^2 + b^2)$.
3. When rotated so $h$ is horizontal, the new width is $h$, giving $I' = \frac{m'}{12}(L^2 + h^2)$.

---

## Card 15
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [dipole-interaction, equatorial-line, torque]
- **Source:** worked-example-4
- **Asset:** assets/magnetic-dipole-field-geometry.webp

**Front:**
Write the approximate expression for the magnetic torque $\tau$ experienced by a short dipole $M_1$ placed on the equatorial line of another short dipole $M_2$ at centre-to-centre distance $r$.

**Hint:**
Sum the individual pole forces of $M_1$ in the equatorial magnetic field of $M_2$ where $B(d) = \frac{\mu_0}{4\pi}\frac{M_2}{d^3}$.

**Solution:**
**Answer:**
1. Fields at poles of $M_1$ (at distances $r \pm a$): $B_1 \approx \frac{\mu_0}{4\pi}\frac{M_2}{r^3}$ and $B_2 \approx \frac{\mu_0}{4\pi}\frac{M_2}{r^3}$.
2. Total torque: $\tau = (F_1 + F_2)a = m(B_1 + B_2)a = \frac{\mu_0}{4\pi}\frac{M_2(2ma)}{r^3}$.
3. Result: $\tau = \frac{\mu_0 M_1 M_2}{4\pi r^3}$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [potential-energy, reference-point, signs]
- **Source:** uniform-field-potential-energy

**Front:**
What is the most common sign error when calculating the potential energy $U$ of a magnetic dipole, and how do you verify the correct sign?

**Hint:**
Check whether energy increases or decreases when aligning $\vec{M}$ with $\vec{B}$.

**Solution:**
**Answer:**
1. **Wrong:** Using $U = +MB\cos\theta$, which implies highest energy at alignment ($\theta = 0^\circ$).
2. **Right:** $U = -MB\cos\theta$. At $\theta = 0^\circ$, $U = -MB$, representing the lowest energy state (stable equilibrium), which correctly matches physical alignment.

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [oscillation-magnetometer, measurement, earth-field]
- **Source:** angular-shm-derivation

**Front:**
What is the primary experimental purpose of an oscillation magnetometer?

**Hint:**
Look at the formula $T = 2\pi\sqrt{\frac{I}{MB}}$ and consider what unknown quantities can be determined if $I$ and $M$ or $B$ are known.

**Solution:**
**Answer:**
1. An oscillation magnetometer is used to measure the **horizontal component of Earth's magnetic field ($B_h$)** or to compare magnetic dipole moments of different bar magnets.
2. By measuring the time period $T$ and knowing $I$ and $M$, $B$ is calculated as $B = \frac{4\pi^2 I}{M T^2}$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [torque, force, uniform-vs-non-uniform]
- **Source:** non-uniform-field-intro

**Front:**
Compare the net force and net torque experienced by a magnetic dipole in a uniform magnetic field versus a non-uniform magnetic field.

**Hint:**
Check whether pole forces cancel out vectorially in both cases.

**Solution:**
**Answer:**
1. **Uniform field:** $\vec{F}_{\text{res}} = \vec{0}$ (always), and torque $\vec{\tau} = \vec{M} \times \vec{B}$ is independent of the reference point.
2. **Non-uniform field:** $\vec{F}_{\text{res}} \neq \vec{0}$ generally, and torque depends on the chosen reference point unless evaluated about the centre of mass.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [hinged-magnet, moment-of-inertia, parallel-axis-theorem]
- **Source:** quick-check-2

**Front:**
A bar magnet is hinged at one end rather than suspended at its centre of mass. How does its time period of oscillation in a magnetic field change, and why?

**Hint:**
Apply the parallel-axis theorem to find the moment of inertia about the hinge.

**Solution:**
**Answer:**
1. Time period formula is $T = 2\pi\sqrt{\frac{I}{MB}}$.
2. By the parallel-axis theorem, $I_{\text{hinge}} = I_{\text{cm}} + m'd^2 > I_{\text{cm}}$.
3. Therefore, the hinged magnet has a **larger time period** than when freely suspended at its centre.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, review, energy-conservation]
- **Source:** lesson-quiz-rephrased

**Front:**
A bar magnet of moment $M$ is placed at $\theta = 60^\circ$ in a uniform field $B$ and released. What is its kinetic energy when it swings through $\theta = 0^\circ$?

**Hint:**
Use conservation of mechanical energy between $\theta = 60^\circ$ and $\theta = 0^\circ$.

**Solution:**
**Answer:**
1. Initial state at $60^\circ$: $U_i = -MB\cos 60^\circ = -0.5 MB$, $\text{KE}_i = 0$.
2. State at $0^\circ$: $U_f = -MB\cos 0^\circ = -MB$, $\text{KE}_f = \text{KE}_{\max}$.
3. Conservation: $-0.5 MB = -MB + \text{KE}_{\max} \implies \text{KE}_{\max} = 0.5 MB = \frac{MB}{2}$.
