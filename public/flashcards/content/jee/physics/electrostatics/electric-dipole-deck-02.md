---
deckId: "jee-physics-electrostatics-electric-dipole-deck-02"
lessonId: "jee-physics-electrostatics-electric-dipole"
title: "Dipole in Electric Fields, Torque, Energy, and Non-Uniform Forces"
subject: "Physics"
chapter: "Electrostatics"
description: "Covers torque on a dipole in uniform electric fields, small-angle SHM time period, potential interaction energy, stable/unstable equilibrium, and forces in non-uniform fields."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [uniform-field, net-force, torque]
- **Source:** lesson notes ("Dipole in a Uniform Electric Field: Torque and SHM")

## Asset: assets/dipole-torque-uniform-field.webp

**Front:** When an electric dipole is placed in a **uniform** electric field, what is the net translational force acting on it, and does it experience a net torque?

**Hint:** Forces on $+q$ and $-q$ are equal and opposite; check lines of action.

**Solution:**
**Answer:** 
1. Net translational force: Zero ($\vec{F}_{\text{net}} = q\vec{E} - q\vec{E} = \vec{0}$).
2. Torque: Non-zero (unless aligned), because the two equal and opposite forces act along different lines of action, forming a couple.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torque, vector-product, uniform-field]
- **Source:** lesson notes ("Dipole in a Uniform Electric Field: Torque and SHM")

**Front:** What is the vector formula for the torque $\vec{\tau}$ acting on an electric dipole of moment $\vec{p}$ in a uniform electric field $\vec{E}$, and what is its magnitude?

**Hint:** Cross product of dipole moment and electric field.

**Solution:**
**Answer:** 
1. Vector formula: $\vec{\tau} = \vec{p} \times \vec{E}$.
2. Magnitude: $\tau = pE\sin\theta$, where $\theta$ is the angle between $\vec{p}$ and $\vec{E}$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [shm, torsional-oscillation, time-period]
- **Source:** lesson notes ("Small-Angle Simple Harmonic Motion (SHM)")

**Front:** Derive the time period $T$ of small-angle angular oscillations of an electric dipole of moment $p$ and moment of inertia $I$ in a uniform electric field $E$.

**Hint:** Use $\tau = -pE\theta$ for small $\theta$, equate to $I\alpha$, and use $T = 2\pi\sqrt{I/C}$.

**Solution:**
**Answer:** 
1. Restoring torque for small $\theta$: $\tau = -pE\sin\theta \approx -pE\theta$.
2. Equation of motion: $I\alpha = -pE\theta \implies \alpha = -\frac{pE}{I}\theta$.
3. Comparing with angular SHM $\alpha = -\omega^2\theta$, $\omega = \sqrt{\frac{pE}{I}}$, giving $T = 2\pi\sqrt{\frac{I}{pE}}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [potential-energy, interaction-energy, dot-product]
- **Source:** lesson notes ("Interaction Energy and Equilibrium")

**Front:** What is the formula for the electrostatic potential (interaction) energy $U$ of an electric dipole in a uniform electric field $\vec{E}$?

**Hint:** Negative dot product of $\vec{p}$ and $\vec{E}$.

**Solution:**
**Answer:** 
$$U = -\vec{p} \cdot \vec{E} = -pE\cos\theta$$
where $\theta$ is the angle between $\vec{p}$ and $\vec{E}$.

---

## Card 5
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [stable-equilibrium, unstable-equilibrium, energy-extrema]
- **Source:** lesson notes ("Interaction Energy and Equilibrium")

**Front:** What are the orientations and potential energy values for an electric dipole in a uniform electric field at (a) stable equilibrium and (b) unstable equilibrium?

**Hint:** Stable has minimum energy ($\theta = 0^\circ$); unstable has maximum energy ($\theta = 180^\circ$).

**Solution:**
**Answer:** 
1. Stable equilibrium: $\theta = 0^\circ$ ($\vec{p} \parallel \vec{E}$), $U = -pE$ (minimum).
2. Unstable equilibrium: $\theta = 180^\circ$ ($\vec{p}$ antiparallel to $\vec{E}$), $U = +pE$ (maximum).

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work-done, rotation, energy-difference]
- **Source:** lesson notes ("Interaction Energy and Equilibrium")

**Front:** Derive the work $W_{\text{ext}}$ required by an external agent to rotate an electric dipole in a uniform electric field from an initial angle $\theta_1$ to a final angle $\theta_2$.

**Hint:** Work equals change in potential energy ($U_2 - U_1$).

**Solution:**
**Answer:** 
1. $W_{\text{ext}} = \Delta U = U(\theta_2) - U(\theta_1)$.
2. Substituting $U = -pE\cos\theta$:
$$W_{\text{ext}} = -pE\cos\theta_2 - (-pE\cos\theta_1) = pE(\cos\theta_1 - \cos\theta_2)$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [non-uniform-field, net-force, spatial-derivative]
- **Source:** lesson notes ("Dipole in a Non-Uniform Electric Field")

**Front:** When a short dipole is placed along the axis of a non-uniform electric field $E(x)$, what is the formula for the net translational force $F_{\text{net}}$ acting on it?

**Hint:** Force is product of dipole moment and spatial gradient of the field ($p \frac{dE}{dx}$).

**Solution:**
**Answer:** 
$$F_{\text{net}} = p \frac{dE}{dx}$$
where $p = qa$ and $\frac{dE}{dx}$ is the derivative of the electric field along the dipole axis.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [ring-axis, non-uniform-field, zero-force]
- **Source:** lesson notes ("Worked Examples - Example 4")

**Front:** A short dipole of moment $p$ is placed at distance $x = R/\sqrt{2}$ on the axis of a uniformly charged ring (charge $-Q$, radius $R$). What is the net force on the dipole?

**Hint:** Use $F = p \frac{dE}{dx}$ and recall where the axial electric field of a ring is maximum.

**Solution:**
**Answer:** 
1. Axial field of a ring: $E(x) = \frac{KQx}{(R^2+x^2)^{3/2}}$.
2. Its derivative $\frac{dE}{dx} = KQ\frac{R^2 - 2x^2}{(R^2+x^2)^{5/2}}$ is zero at $x = \frac{R}{\sqrt{2}}$.
3. Therefore, net force $F = p(0) = 0$.

---

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [point-charge, dipole-force, attractive]
- **Source:** lesson notes ("Worked Examples - Example 5")

**Front:** A short dipole of moment $p$ is placed at distance $r$ from a point charge $+Q$, with $\vec{p}$ pointing radially away from $+Q$. Find the magnitude and direction of the force on the dipole.

**Hint:** Point charge field is $E = KQ/r^2$; apply $F = p \frac{dE}{dr}$.

**Solution:**
**Answer:** 
1. Field of $+Q$: $E(r) = \frac{KQ}{r^2}$.
2. Force: $F = p \frac{d}{dr}\left(\frac{KQ}{r^2}\right) = -\frac{2KpQ}{r^3}$.
3. Magnitude is $\frac{2KpQ}{r^3}$, and the negative sign means it is **attractive** (directed toward $+Q$).

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rod-oscillation, moment-of-inertia, work-energy]
- **Source:** lesson notes ("Worked Examples - Example 3")

**Front:** A uniform rod of mass $m$ and length $\ell$ has charges $\pm q$ at its ends. It is released from rest at $\theta = 53^\circ$ in a uniform field $E$. What is its angular acceleration $\alpha$ just after release? (Moment of inertia about centre is $I = 7m\ell^2/12$).

**Hint:** Use $\tau_{\text{net}} = pE\sin\theta = I\alpha$.

**Solution:**
**Answer:** 
1. Dipole moment $p = q\ell$, torque $\tau = q\ell E \sin 53^\circ = q\ell E\left(\frac{4}{5}\right)$.
2. Using $\tau = I\alpha$ with $I = \frac{7m\ell^2}{12}$:
$$\alpha = \frac{\frac{4}{5}q\ell E}{\frac{7}{12}m\ell^2} = \frac{48qE}{35m\ell}$$

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [uniform-vs-non-uniform, force-comparison]
- **Source:** lesson notes ("Dipole in a Uniform Electric Field" & "Non-Uniform")

**Front:** How do the mechanical effects (force and torque) on an electric dipole differ between a uniform electric field and a non-uniform electric field?

**Hint:** Uniform field has zero force and non-zero torque; non-uniform field has both non-zero force and torque.

**Solution:**
**Answer:** 
1. Uniform field: Net translational force is zero ($\vec{F}_{\text{net}} = \vec{0}$); net torque is non-zero ($\vec{\tau} = \vec{p}\times\vec{E}$).
2. Non-uniform field: Both net translational force ($F = p\frac{dE}{dx}$) and net torque are generally non-zero.

---

## Card 12
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [work-done, equilibrium, common-mistakes]
- **Source:** lesson notes ("Common Mistakes and JEE Traps")

**Front:** A student calculates the work done to rotate a dipole from stable equilibrium ($\theta = 0^\circ$) to angle $\theta$ as $-pE\cos\theta$. What is the error in this formula?

**Hint:** Work done by external agent is $U_f - U_i$; remember $\cos 0^\circ = 1$.

**Solution:**
**Answer:** 
1. Error: $-pE\cos\theta$ is only the potential energy $U(\theta)$, not the work done *from* $\theta = 0^\circ$.
2. Correct formula: $W_{\text{ext}} = U(\theta) - U(0^\circ) = -pE\cos\theta - (-pE) = pE(1 - \cos\theta)$.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [dipole-dipole, force-scaling, potential-energy]
- **Source:** lesson notes ("Dipole-Dipole Interaction")

**Front:** For two short dipoles separated by distance $r$, how do the dipole-dipole interaction force and potential energy scale with distance $r$?

**Hint:** Field scales as $1/r^3$, force as derivative of field ($1/r^4$), energy as $1/r^3$.

**Solution:**
**Answer:** 
1. Potential energy $U$: Scales as $\frac{1}{r^3}$.
2. Interaction force $F$: Scales as $\frac{1}{r^4}$ (since $F = -\frac{dU}{dr}$).

---

## Card 14
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [orthogonal-dipoles, force-magnitude, configuration]
- **Source:** lesson notes ("Dipole-Dipole Interaction" & "Worked Examples - Example 6")

**Front:** In the orthogonal configuration where dipole $p_2$ lies on the equatorial line of $p_1$ with $\vec{p}_1$ perpendicular to the line joining them, what is the magnitude of the force on $p_2$?

**Hint:** Use $F = p_2 \frac{dE_1}{dr}$ where $E_1 = \frac{Kp_1}{r^3}$.

**Solution:**
**Answer:** 
$$F = p_2 \left|\frac{d}{dr}\left(\frac{Kp_1}{r^3}\right)\right| = \frac{3Kp_1 p_2}{r^4}$$
directed perpendicular to $r$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [moment-of-inertia, rod-system, common-mistakes]
- **Source:** lesson notes ("Worked Examples - Example 3")

**Front:** When calculating the time period of a rod of mass $m$ and length $\ell$ with charges $\pm q$ at its ends in an electric field $E$, what is the correct moment of inertia $I$ about its center of mass?

**Hint:** Include both rod mass moment of inertia ($m\ell^2/12$) and point masses ($m(\ell/2)^2$ each).

**Solution:**
**Answer:** 
$$I = \frac{m\ell^2}{12} + m\left(\frac{\ell}{2}\right)^2 + m\left(\frac{\ell}{2}\right)^2 = \frac{7m\ell^2}{12}$$
(Treating each charge as a point mass $m$).

---

## Card 16
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [shm-frequency, angular-velocity, equilibrium]
- **Source:** lesson notes ("Worked Examples - Example 3")

**Front:** In Example 3, when the rod passes through stable equilibrium ($\theta = 0^\circ$), what is its maximum angular velocity $\omega$?

**Hint:** Use energy conservation between initial angle $\theta = 53^\circ$ and $\theta = 0^\circ$.

**Solution:**
**Answer:** 
$$\frac{1}{2}I\omega^2 = pE(\cos 0^\circ - \cos 53^\circ) \implies \frac{1}{2}\left(\frac{7m\ell^2}{12}\right)\omega^2 = q\ell E\left(1 - \frac{3}{5}\right)$$
$$\omega = \sqrt{\frac{48qE}{35m\ell}}$$

---

## Card 17
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [equilibrium-stability, restoring-torque, sign]
- **Source:** lesson notes ("Interaction Energy and Equilibrium")

**Front:** Why is $\theta = 0^\circ$ a position of **stable** equilibrium for a dipole in a uniform electric field, while $\theta = 180^\circ$ is **unstable**?

**Hint:** Check the sign of the restoring torque for small angular displacements.

**Solution:**
**Answer:** 
1. At $\theta = 0^\circ$, a small displacement $\theta$ produces a restoring torque $\tau = -pE\theta$ acting back toward $0^\circ$ (minimum potential energy $U = -pE$).
2. At $\theta = 180^\circ$, any displacement produces a torque pushing the dipole further away from $180^\circ$ (maximum potential energy $U = +pE$).

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [torque-calculation, maximum-torque, angle]
- **Source:** lesson notes ("Dipole in a Uniform Electric Field: Torque and SHM")

**Front:** At what angle $\theta$ between the dipole moment $\vec{p}$ and electric field $\vec{E}$ does the magnitude of the torque on the dipole reach its maximum value?

**Hint:** Maximize $\tau = pE\sin\theta$.

**Solution:**
**Answer:** 
Torque is maximum when $\sin\theta = 1$, which occurs at **$\theta = 90^\circ$** (perpendicular orientation), with $\tau_{\max} = pE$.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [shm-time-period, formula-application, self-test]
- **Source:** lesson notes ("Quiz / Quick Check")

**Front:** An electric dipole of moment $p$ and moment of inertia $I$ oscillates in a uniform electric field $E$ with small amplitude. Write the formula for its frequency of oscillation $f$.

**Hint:** Frequency $f = \frac{1}{T} = \frac{1}{2\pi}\sqrt{\frac{pE}{I}}$.

**Solution:**
**Answer:** 
$$f = \frac{1}{2\pi}\sqrt{\frac{pE}{I}}$$

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [work-done, rotation, self-test]
- **Source:** lesson notes ("Worked Examples - Example 3")

**Front:** What is the work done by an electric field when a dipole rotates from $\theta = 0^\circ$ to $\theta = 180^\circ$?

**Hint:** $W_{\text{field}} = -\Delta U = -(U_f - U_i)$.

**Solution:**
**Answer:** 
1. Initial potential energy $U_i = -pE\cos 0^\circ = -pE$.
2. Final potential energy $U_f = -pE\cos 180^\circ = +pE$.
3. Work done by field: $W_{\text{field}} = U_i - U_f = -pE - (+pE) = -2pE$.
