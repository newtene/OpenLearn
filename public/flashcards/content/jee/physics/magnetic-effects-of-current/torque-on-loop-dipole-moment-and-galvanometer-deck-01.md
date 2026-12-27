---
deckId: "jee-physics-magnetic-effects-of-current-torque-on-loop-dipole-moment-and-galvanometer-deck-01"
lessonId: "jee-physics-magnetic-effects-of-current-torque-on-loop-dipole-moment-and-galvanometer"
title: "Torque on Current Loops, Dipole Moment, and Galvanometer - Part 1"
subject: "Physics"
chapter: "Magnetic Effects of Current"
description: "Covers torque on current loops, magnetic dipole moment vector definition, orientation cases, potential energy, work done, and galvanometer equilibrium."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [torque, current-loop, magnetic-field]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Why is the net magnetic force on any closed current-carrying loop placed in a uniform magnetic field always zero, yet the loop can still experience a net torque?
**Hint:** Consider line integrals of length elements around a closed loop versus forces acting on opposite arms.
**Solution:**
**Answer:**
1. The vector sum of all length elements around any closed loop vanishes ($\oint d\vec{\ell} = \vec{0}$), making the net magnetic force zero ($\vec{F}_{\text{net}} = I \oint d\vec{\ell} \times \vec{B} = \vec{0}$).
2. However, opposite sides of the loop experience magnetic forces in opposite directions along different lines of action.
3. These equal and opposite forces form a couple (torque) that tends to rotate the loop without producing any net translational acceleration.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [torque, rectangular-loop, formula]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** What is the algebraic formula for the magnetic torque $\tau$ acting on a rectangular coil of $N$ turns, area $A$, carrying current $I$ in a uniform magnetic field $B$, when the normal to the coil makes an angle $\theta$ with $\vec{B}$?
**Hint:** Multiply the force on one vertical arm by the perpendicular distance (moment arm) between the forces.
**Solution:**
**Answer:**
1. Each vertical arm of length $L$ experiences a force $F = B I N L$.
2. The perpendicular distance (moment arm) between the two forces is $b \sin\theta$, where $b$ is the breadth of the loop.
3. The torque is $\tau = F \times \text{moment arm} = (B I N L)(b \sin\theta) = B I N A \sin\theta$, where $A = L b$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [torque, derivation, magnetic-moment]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** How do we transition from the torque formula of a rectangular coil ($\tau = B I N A \sin\theta$) to the vector cross-product form $\vec{\tau} = \vec{M} \times \vec{B}$ for a loop of arbitrary shape?
**Hint:** Define the magnetic dipole moment vector $\vec{M} = N I \vec{A}$ and use cross product magnitude and direction rules.
**Solution:**
**Answer:**
1. Define the magnetic dipole moment vector as $\vec{M} = N I \vec{A}$, where $\vec{A}$ is the area vector pointing along the outward normal via the right-hand thumb rule.
2. The magnitude of the torque is $\tau = M B \sin\theta$, which matches $N I A B \sin\theta$.
3. In vector notation, since the torque vector $\vec{\tau}$ is perpendicular to both $\vec{M}$ and $\vec{B}$ following the right-hand rule for cross products, we write $\vec{\tau} = \vec{M} \times \vec{B}$.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, magnetic-moment, torque]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** What is the magnitude of the magnetic dipole moment $\vec{M}$ for a coil of $N$ turns, area $A$, and current $I$, and what is its direction?
**Hint:** Multiply turns, current, and loop area, then use the right-hand thumb rule.
**Solution:**
**Answer:**
1. The magnitude of the magnetic dipole moment is $M = N I A$.
2. Its direction is perpendicular to the plane of the coil, given by the right-hand thumb rule: curl fingers along the current, and the thumb points in the direction of $\vec{M}$.
3. Its SI unit is $\text{A}\cdot\text{m}^2$ or $\text{J/T}$.

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [torque, orientation, maximum-torque]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** At what orientation angle $\theta$ (between the magnetic dipole moment $\vec{M}$ and magnetic field $\vec{B}$) does a current-carrying loop experience maximum magnetic torque, and what is that maximum value?
**Hint:** Examine $\tau = M B \sin\theta$ and consider when the plane of the coil is parallel versus perpendicular to $\vec{B}$.
**Solution:**
**Answer:**
1. The torque is given by $\tau = M B \sin\theta$, which reaches its maximum when $\sin\theta = 1$.
2. This occurs at $\theta = 90^\circ$, which corresponds to the **plane of the coil being parallel** to the magnetic field $\vec{B}$.
3. The maximum torque value is $\tau_{\max} = M B = B I N A$.

## Card 6
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** [torque, minimum-torque, equilibrium]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Compare the two orientations where the magnetic torque on a current loop is zero ($\tau = 0$). How do their physical alignments and stability differ?
**Hint:** Check $\theta = 0^\circ$ versus $\theta = 180^\circ$ and their potential energy values.
**Solution:**
**Answer:**
1. At $\theta = 0^\circ$ ($\vec{M}$ parallel to $\vec{B}$, plane of coil perpendicular to $\vec{B}$), $\tau = 0$ and potential energy $U = -MB$ (minimum), representing **stable equilibrium**.
2. At $\theta = 180^\circ$ ($\vec{M}$ antiparallel to $\vec{B}$, plane of coil perpendicular to $\vec{B}$), $\tau = 0$ and potential energy $U = +MB$ (maximum), representing **unstable equilibrium**.
3. A tiny angular nudge at $0^\circ$ creates restoring torque, whereas at $180^\circ$ it creates tipping torque away from equilibrium.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [potential-energy, magnetic-dipole, formula]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** What is the formula for the magnetic potential energy $U$ of a magnetic dipole $\vec{M}$ in a uniform magnetic field $\theta$, and why is there a negative sign?
**Hint:** Potential energy is defined as the negative work done by the magnetic field during alignment from infinity or $90^\circ$.
**Solution:**
**Answer:**
1. The magnetic potential energy is given by $U = -\vec{M} \cdot \vec{B} = -M B \cos\theta$.
2. The negative sign ensures that energy is lowest ($U = -MB$) when the dipole is fully aligned with the field ($\theta = 0^\circ$) and highest ($U = +MB$) when antiparallel ($\theta = 180^\circ$).
3. This aligns with work-energy principles where systems naturally evolve toward states of minimum potential energy.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [work-done, potential-energy, rotation]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Derive the expression for the work $W$ done by an external agent in slowly rotating a magnetic dipole from its stable equilibrium position ($\theta = 0^\circ$) to an arbitrary angle $\theta$.
**Hint:** Integrate the external torque required against the magnetic torque from $0^\circ$ to $\theta$.
**Solution:**
**Answer:**
1. The external torque needed to oppose the magnetic torque is $\tau_{\text{ext}} = M B \sin\theta$.
2. The work done is $W = \int_0^\theta \tau_{\text{ext}} d\theta = \int_0^\theta M B \sin\theta \, d\theta$.
3. Evaluating the integral gives $W = M B [-\cos\theta]_0^\theta = M B (1 - \cos\theta) = U(\theta) - U(0^\circ)$.

## Card 9
- **Type:** application
- **Difficulty:** hard
- **Tags:** [energy-conservation, rotational-kinetic-energy, circular-coil]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** A circular coil of radius $R$ carrying current $I$ has its plane initially lying along a uniform magnetic field $B$. If it is free to rotate about a fixed diameter, what is its rotational kinetic energy after rotating through $90^\circ$?
**Hint:** Use mechanical energy conservation equating loss of magnetic potential energy to gain in kinetic energy.
**Solution:**
**Answer:**
1. Initially, the plane of the coil lies along $\vec{B}$, so its normal $\vec{M}$ is perpendicular to $\vec{B}$ ($\theta_i = 90^\circ$).
2. After rotating $90^\circ$, it aligns with $\vec{B}$ ($\theta_f = 0^\circ$).
3. The loss in potential energy is $\Delta U = U(90^\circ) - U(0^\circ) = 0 - (-M B \cos 0^\circ) = M B$.
4. Since $M = I(\pi R^2)$, the rotational kinetic energy is $KE = M B = \pi R^2 B I$.

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [angular-acceleration, smooth-plane, ring]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** A conducting ring of mass $m$ and radius $R$ lies on a smooth horizontal plane with its plane vertical, carrying current $I$. A uniform horizontal magnetic field $B$ is switched on along the plane. What is its initial angular acceleration $\alpha$?
**Hint:** Equate magnetic torque about the vertical diameter to $I_{\text{diameter}} \alpha$, where $I_{\text{diameter}} = \frac{1}{2} m R^2$.
**Solution:**
**Answer:**
1. At $t = 0$, the plane is vertical and $\vec{B}$ is in the plane, so $\theta = 90^\circ$ and $\tau = M B = (I \pi R^2) B$.
2. The moment of inertia of a ring about its diameter is $I_{\text{dia}} = \frac{1}{2} m R^2$.
3. Equating torque to $I_{\text{dia}} \alpha$: $(I \pi R^2) B = \frac{1}{2} m R^2 \alpha$.
4. Solving gives $\alpha = \frac{2 \pi I B}{m}$.

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [galvanometer, moving-coil, definition]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** What is a moving coil galvanometer, and what fundamental physics principle governs its operation?
**Hint:** Think about how a current-carrying coil experiences torque in a magnetic field and how that torque is balanced by a spring.
**Solution:**
**Answer:**
1. A moving coil galvanometer is a sensitive electromechanical instrument used to detect and measure small electric currents.
2. Its operation is governed by the principle that a current-carrying coil placed in a magnetic field experiences a deflecting magnetic torque proportional to the current.
3. This deflecting torque is balanced by the restoring torque of a suspension fibre or hairspring, producing a proportional deflection.

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [galvanometer, radial-field, soft-iron-core]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** In a moving coil galvanometer, what specific design features produce a radial magnetic field, and why is a radial field essential?
**Hint:** Consider cylindrical pole pieces and a soft-iron core and how they keep the plane of the coil parallel to $\vec{B}$.
**Solution:**
**Answer:**
1. Concave (cylindrical) pole pieces and a central soft-iron cylindrical core produce a radial magnetic field.
2. In a radial field, the magnetic field lines are always directed perpendicular to the coil's vertical arms (i.e., the plane of the coil is always parallel to $\vec{B}$).
3. This ensures that $\theta = 90^\circ$ ($\sin 90^\circ = 1$) for any deflection angle $\alpha$, keeping the deflecting torque strictly constant at $\tau_{\text{def}} = N B i A$.

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [galvanometer, equilibrium, constant]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Derive the linear relationship between current $i$ and angular deflection $\alpha$ in a moving coil galvanometer at equilibrium.
**Hint:** Equate deflecting magnetic torque $\tau_{\text{def}} = N B i A$ to restoring torque $\tau_{\text{rest}} = C \alpha$.
**Solution:**
**Answer:**
1. The deflecting magnetic torque in a radial field is $\tau_{\text{def}} = N B i A$.
2. The restoring torque provided by the twisted suspension fibre is $\tau_{\text{rest}} = C \alpha$, where $C$ is the torsional constant.
3. At rotational equilibrium, $\tau_{\text{def}} = \tau_{\text{rest}} \implies N B i A = C \alpha$.
4. Rearranging gives $i = \left(\frac{C}{N B A}\right) \alpha = K \alpha$, where $K$ is the galvanometer constant, establishing a linear scale.

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [galvanometer-sensitivity, current-sensitivity, voltage-sensitivity]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Define current sensitivity ($S_i$) and voltage sensitivity ($S_V$) of a moving coil galvanometer in terms of $N, B, A, C,$ and coil resistance $R$.
**Hint:** $S_i = \alpha / i$ and $S_V = \alpha / V$, where $V = i R$.
**Solution:**
**Answer:**
1. **Current sensitivity ($S_i$):** Deflection per unit current, $S_i = \frac{\alpha}{i} = \frac{N B A}{C}$.
2. **Voltage sensitivity ($S_V$):** Deflection per unit voltage, $S_V = \frac{\alpha}{V} = \frac{\alpha}{i R} = \frac{S_i}{R} = \frac{N B A}{R C}$.
3. Both sensitivities measure how responsive the galvanometer is to electrical inputs.

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [galvanometer, turns, sensitivity-trap]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Why does doubling the number of turns $N$ in a galvanometer coil double its current sensitivity $S_i$, but leave its voltage sensitivity $S_V$ unchanged (assuming wire gauge is constant)?
**Hint:** Analyze how coil resistance $R$ scales when you double the number of turns $N$.
**Solution:**
**Answer:**
1. Current sensitivity is $S_i = \frac{N B A}{C}$, so doubling $N$ directly doubles $S_i$.
2. Voltage sensitivity is $S_V = \frac{N B A}{R C}$. When $N$ is doubled using the same wire, the total length of wire (and thus its resistance $R$) also doubles.
3. Because both $N$ and $R$ double proportionally, the ratio $\frac{N}{R}$ remains constant, leaving voltage sensitivity $S_V$ unchanged.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [magnetic-force, non-uniform-field, gradient]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** What additional mechanical effect does a magnetic dipole experience when placed in a **non-uniform** magnetic field, and what formula describes this translational force?
**Hint:** Think about potential energy spatial variation $U = -\vec{M} \cdot \vec{B}$.
**Solution:**
**Answer:**
1. In a uniform magnetic field, the net translational force on a closed current loop is zero.
2. In a non-uniform magnetic field, spatial variations in $\vec{B}$ cause unequal forces on different parts of the loop, resulting in a net translational force.
3. The translational force is given by the negative spatial gradient of potential energy: $\vec{F} = -\nabla U = \nabla(\vec{M} \cdot \vec{B})$.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [electric-dipole, magnetic-dipole, analogy]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** Compare the torque and potential energy formulas of an electric dipole in an electric field with those of a magnetic dipole in a magnetic field. What are the respective dipole moment definitions?
**Hint:** Compare $\vec{p}$ with $\vec{M}$ and $\vec{E}$ with $\vec{B}$.
**Solution:**
**Answer:**
1. **Electric Dipole:** Dipole moment $\vec{p} = q(2\vec{a})$, torque $\vec{\tau} = \vec{p} \times \vec{E}$, and potential energy $U = -\vec{p} \cdot \vec{E}$.
2. **Magnetic Dipole:** Dipole moment $\vec{M} = N I \vec{A}$, torque $\vec{\tau} = \vec{M} \times \vec{B}$, and potential energy $U = -\vec{M} \cdot \vec{B}$.
3. Both exhibit identical mathematical structures for rotational dynamics in their respective uniform fields.

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [angle-convention, torque, trap]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** In the torque formula $\tau = M B \sin\theta$, a common student mistake is taking $\theta$ as the angle between the **plane of the coil** and the magnetic field $\vec{B}$. Why is this incorrect, and what is $\theta$ actually defined as?
**Hint:** Consider whether torque is zero or maximum when the plane of the coil is parallel to $\vec{B}$.
**Solution:**
**Answer:**
1. If $\theta$ were the angle with the plane of the coil, a coil parallel to $\vec{B}$ would give $\theta = 0 \implies \tau = 0$, which is false (torque is maximum when the plane is parallel).
2. $\theta$ is strictly defined as the angle between the **magnetic dipole moment vector $\vec{M}$ (normal to the coil)** and the magnetic field vector $\vec{B}$.
3. When the plane is parallel to $\vec{B}$, its normal is perpendicular, so $\theta = 90^\circ$ and $\tau = MB\sin 90^\circ = MB$ (maximum).

## Card 19
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [magnetic-moment, units, dimensions]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** What are the SI units and dimensional formula of the magnetic dipole moment $\vec{M} = N I \vec{A}$?
**Hint:** Multiply current (A) by area ($\text{m}^2$).
**Solution:**
**Answer:**
1. Since $M = N I A$, the SI unit is Ampere-meter squared ($\text{A}\cdot\text{m}^2$).
2. Alternatively, from $\tau = M B$, the unit is Joule per Tesla ($\text{J/T}$).
3. The dimensional formula is $[\text{I}][\text{L}]^2 = [\text{A}\ \text{L}^2]$.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, galvanometer, torque]
- **Source:** torque-on-loop-dipole-moment-and-galvanometer.md

**Front:** A moving coil galvanometer has resistance $R = 10\ \Omega$, current sensitivity $S_i = 100\text{ rad/A}$, and voltage sensitivity $S_V$. What is its voltage sensitivity $S_V$?
**Hint:** Use the relation between current sensitivity, voltage sensitivity, and coil resistance: $S_V = S_i / R$.
**Solution:**
**Answer:**
1. The relation between voltage sensitivity and current sensitivity is $S_V = \frac{S_i}{R}$.
2. Substituting $S_i = 100\text{ rad/A}$ and $R = 10\ \Omega$:
3. $S_V = \frac{100}{10} = 10\text{ rad/V}$.
