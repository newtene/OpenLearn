---
deckId: "jee-physics-work-power-energy-potential-energy-and-mechanical-energy-conservation-deck-01"
lessonId: "jee-physics-work-power-energy-potential-energy-and-mechanical-energy-conservation"
title: "Potential Energy and Conservation of Mechanical Energy"
subject: "Physics"
chapter: "Work Power Energy"
description: "Flashcards covering potential energy, gravitational and spring PE, mechanical energy conservation, bound states, and complex worked problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** potential-energy, conservative-forces, fundamentals
- **Source:** Notes Section "What Is Potential Energy?"
- **Front:** What physical conditions must be met for a force to have a well-defined potential energy function associated with it?
- **Hint:** Think about path independence and closed-loop work.
- **Solution:** **Answer:** 
  1. The force must be **conservative**, meaning the work done by the force is entirely independent of the path taken and depends only on the initial and final positions.
  2. The work done by the force around any closed loop must be identically zero. Non-conservative forces like friction cannot have potential energy.

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** potential-energy, systems, reference-level
- **Source:** Notes Section "Key Properties of Potential Energy"
- **Front:** Why is potential energy considered a property of a *system* of two or more particles rather than an isolated single particle?
- **Hint:** Consider whether a single object alone in empty space has interaction energy.
- **Solution:** **Answer:** 
  1. Potential energy arises from the relative positions or interactions between interacting bodies (e.g., Earth and a mass, or two charges).
  2. A single isolated particle has no interacting partner, so no conservative force acts upon it from another body within the system, making single-particle potential energy undefined.

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** bound-state, mechanical-energy, total-energy
- **Source:** Notes Section "Bound State Condition"
- **Front:** What does a negative total mechanical energy ($E < 0$) signify for a particle moving in an attractive force field where $U = 0$ at infinity?
- **Hint:** Think about whether the particle has sufficient energy to reach infinity.
- **Solution:** **Answer:** 
  1. A negative total energy ($E < 0$) indicates a **bound state**.
  2. Since $E = K + U$ and kinetic energy $K \ge 0$, the particle can never reach regions where $U > |E|$ (such as infinity where $U = 0$), trapping the particle in a finite region of space.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** potential-energy, conservative-forces, work
- **Source:** Notes Section "Intuition and Formal Definition"
- **Front:** Write the mathematical relation between the change in potential energy ($\Delta U$), the work done by the internal conservative force ($W_C$), and the work done by an external agent moving the particle slowly ($W_{\text{ext}}$).
- **Hint:** Recall slow movement implies zero acceleration and external force balancing conservative force.
- **Solution:** **Answer:** 
  1. $\Delta U = U_B - U_A = -W_C = -\int_A^B \vec{F}_C \cdot d\vec{r}$.
  2. When moved slowly ($\Delta K = 0$), the external force balances the conservative force ($\vec{F}_{\text{ext}} = -\vec{F}_C$), so $\Delta U = W_{\text{ext (slowly)}} = \int_A^B \vec{F}_{\text{ext}} \cdot d\vec{r}$.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** gravitational-potential-energy, formulas
- **Source:** Notes Section "Gravitational Potential Energy"
- **Front:** What is the formula for the gravitational potential energy $U$ of a mass $m$ at a vertical height $h$ above the ground, assuming $U = 0$ at ground level?
- **Hint:** Multiply mass, gravitational acceleration, and height.
- **Solution:** **Answer:** 
  1. $U = mgh$.
  2. This formula applies near the Earth's surface where the gravitational field is uniform ($\vec{g}$ is constant).

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** spring-potential-energy, elastic-energy, formulas
- **Source:** Notes Section "Spring (Elastic) Potential Energy"
- **Front:** What is the formula for the elastic potential energy $U_{sp}$ stored in an ideal spring of spring constant $k$ stretched or compressed by a distance $x$ from its natural length position?
- **Hint:** Integrate the spring restoring force $F = -kx$ with respect to displacement.
- **Solution:** **Answer:** 
  1. $U_{sp} = \frac{1}{2}kx^2$.
  2. The energy is always non-negative ($U_{sp} \ge 0$) for both compression ($x < 0$) and elongation ($x > 0$) because $x^2 > 0$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** mechanical-energy, conservation, general-relation
- **Source:** Notes Section "Conservation of Mechanical Energy"
- **Front:** State the general work-energy relation governing the change in mechanical energy ($ME = K + U$) when both external forces and internal non-conservative forces do work on a system.
- **Hint:** Start from the work-kinetic energy theorem and split internal work into conservative and non-conservative parts.
- **Solution:** **Answer:** 
  1. $W_{\text{ext}} + W_{\text{int, NC}} = ME_f - ME_i = \Delta ME$.
  2. Mechanical energy changes only when external forces or non-conservative internal forces (like friction) perform non-zero work.

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** continuous-bodies, gravitational-potential-energy, rod
- **Source:** Notes Section "Example 2: Gravitational Potential Energy of Continuous Bodies"
- **Front:** What is the gravitational potential energy of a thin uniform rod of mass $m$ and length $L$ inclined at an angle $\theta$ with one end touching the horizontal ground ($U = 0$)?
- **Hint:** Use integration $U = \int (dm)gh$ or consider the height of the rod's centre of mass.
- **Solution:** **Answer:** 
  1. $U = \frac{1}{2}mgL\sin\theta$.
  2. This is obtained by integrating $dU = \left(\frac{m}{L}dl\right)g(l\sin\theta)$ from $l = 0$ to $l = L$, or equivalently multiplying total mass $mg$ by the height of its centre of mass ($\frac{L}{2}\sin\theta$).

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** potential-energy, conservative-forces, line-integral
- **Source:** Notes Section "Intuition and Formal Definition"
- **Front:** Outline the derivation showing why the change in potential energy $\Delta U$ between points $A$ and $B$ depends only on the endpoints and not on the intermediate path for a conservative force.
- **Hint:** Use the definition $\Delta U = -\int_A^B \vec{F}_C \cdot d\vec{r}$ and the property of conservative forces around closed loops.
- **Solution:** **Answer:** 
  1. Define $\Delta U = U_B - U_A = -\int_A^B \vec{F}_C \cdot d\vec{r}$.
  2. For a conservative force, the work done around any closed loop is zero: $\oint \vec{F}_C \cdot d\vec{r} = 0$.
  3. Therefore, taking path 1 from $A$ to $B$ and returning via path 2 from $B$ to $A$ gives $\int_{A \to B}^{(1)} \vec{F}_C \cdot d\vec{r} + \int_{B \to A}^{(2)} \vec{F}_C \cdot d\vec{r} = 0$, proving that $\int_A^B \vec{F}_C \cdot d\vec{r}$ is identical for all paths between $A$ and $B$.

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** mechanical-energy, conservation, work-energy-theorem
- **Source:** Notes Section "Conservation of Mechanical Energy"
- **Front:** Derive the law of conservation of mechanical energy ($ME_i = ME_f$) starting from the work-kinetic energy theorem.
- **Hint:** Write $W_{\text{net}} = W_{\text{ext}} + W_{\text{int, C}} + W_{\text{int, NC}} = \Delta K$ and substitute $W_{\text{int, C}} = -\Delta U$.
- **Solution:** **Answer:** 
  1. The work-kinetic energy theorem states $W_{\text{net}} = K_f - K_i$.
  2. Split total work into external, internal conservative, and internal non-conservative work: $W_{\text{ext}} + W_{\text{int, C}} + W_{\text{int, NC}} = K_f - K_i$.
  3. Since $W_{\text{int, C}} = U_i - U_f$, we have $W_{\text{ext}} + W_{\text{int, NC}} = (K_f + U_f) - (K_i + U_i)$.
  4. When $W_{\text{ext}} + W_{\text{int, NC}} = 0$, $K_i + U_i = K_f + U_f$, proving mechanical energy is conserved.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** spring-mass-system, equilibrium, calculations
- **Source:** Notes Section "Example 1: Final Potential Energy of a Vertical Spring-Mass System at Equilibrium"
- **Front:** A block of mass $m$ is attached to a vertical spring of constant $k$ and slowly lowered until it rests in equilibrium. What is the elastic potential energy stored in the spring at equilibrium?
- **Hint:** Find the equilibrium extension $x$ by balancing upward spring force and downward weight.
- **Solution:** **Answer:** 
  1. At equilibrium, $kx = mg \implies x = \frac{mg}{k}$.
  2. Substituting into $U_{sp} = \frac{1}{2}kx^2$ gives $U_{sp} = \frac{1}{2}k\left(\frac{mg}{k}\right)^2 = \frac{m^2g^2}{2k}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** energy-conservation, spring, vertical-rod
- **Source:** Notes Section "Example 3: Ring Sliding Down a Vertical Rod Attached to a Spring"
- **Front:** A ring ($m = 10\text{ kg}$) slides down a smooth vertical rod from rest, attached to a spring ($k = 400\text{ N/m}$, $l_0 = 4\text{ m}$) fixed $4\text{ m}$ away horizontally. If it starts $3\text{ m}$ above the horizontal spring level (initial spring length $5\text{ m}$), what is its speed when it reaches the horizontal level? ($g = 10\text{ m/s}^2$)
- **Hint:** Apply conservation of mechanical energy between the initial elevated position and the final horizontal position.
- **Solution:** **Answer:** 
  1. Initial spring extension $x_i = 5 - 4 = 1\text{ m}$; final extension $x_f = 0$ (spring is horizontal and at natural length).
  2. Equate loss in potential energy to gain in kinetic energy: $\frac{1}{2}kx_i^2 + mgh = \frac{1}{2}mv^2$.
  3. Substitute values: $\frac{1}{2}(400)(1)^2 + (10)(10)(3) = 5v^2 \implies 200 + 300 = 5v^2 \implies v^2 = 100 \implies v = 10\text{ m/s}$.

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** potential-energy-curve, potential-well, graphs
- **Source:** Notes Section "Potential Energy vs. Separation Curves"
- **Asset:** assets/potential-energy-well-svg.webp
- **Front:** Referring to the potential energy curve shown in the diagram, what physical condition determines whether a particle is trapped inside the potential well or can escape to infinity?
- **Hint:** Compare total mechanical energy $E$ with the maximum height of the potential barrier.
- **Solution:** **Answer:** 
  1. The particle is trapped in a bound state (potential well) if its total mechanical energy $E$ is less than the potential energy barrier height at infinity (or local maximum).
  2. If $E$ is greater than the barrier height, the particle has positive kinetic energy everywhere beyond the turning point and can escape to infinity.

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** incline, spring, work-energy, smooth-surface
- **Source:** Notes Section "Example 4(a): Block on Smooth and Rough Inclines Connected to a Spring"
- **Front:** A $2\text{ kg}$ block on a smooth $37^\circ$ incline is connected to an unstretched spring ($k = 100\text{ N/m}$) via a frictionless pulley. How far down the incline does the block move before coming momentarily to rest? ($g = 10\text{ m/s}^2$, $\sin 37^\circ = 0.6$)
- **Hint:** Use conservation of mechanical energy equating gravitational potential energy loss to elastic potential energy gain.
- **Solution:** **Answer:** 
  1. By conservation of mechanical energy: $mgs\sin 37^\circ = \frac{1}{2}ks^2$.
  2. Substitute $m = 2$, $g = 10$, $\sin 37^\circ = \frac{3}{5}$, $k = 100$: $2 \times 10 \times s \times \frac{3}{5} = 50s^2 \implies 12s = 50s^2$.
  3. Solving for $s$ gives $s = \frac{12}{50} = 0.24\text{ m}$.

## Card 15
- **Type:** application
- **Difficulty:** hard
- **Tags:** rough-incline, friction, work-energy-theorem
- **Source:** Notes Section "Example 4(b): Block on Smooth and Rough Inclines Connected to a Spring"
- **Front:** In the setup of Card 14, if the incline is rough and the block moves $0.20\text{ m}$ down before stopping momentarily, what is the coefficient of kinetic friction $\mu_k$? ($\cos 37^\circ = 0.8$)
- **Hint:** Apply the work-energy theorem including non-conservative work done by friction.
- **Solution:** **Answer:** 
  1. Apply work-energy relation: $mgs\sin 37^\circ - \mu_k mg\cos 37^\circ \cdot s = \frac{1}{2}ks^2$.
  2. Rearrange for $\mu_k$: $mg\sin 37^\circ - \frac{1}{2}ks = \mu_k mg\cos 37^\circ$.
  3. Substitute values: $2 \times 10 \times \frac{3}{5} - \frac{1}{2}(100)(0.20) = \mu_k(2)(10)\left(\frac{4}{5}\right) \implies 12 - 10 = 16\mu_k \implies \mu_k = \frac{2}{16} = 0.125$.

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** conservative-vs-non-conservative, forces, potential-energy
- **Source:** Notes Section "What Is Potential Energy?" & "Key Properties of Potential Energy"
- **Front:** Contrast conservative forces and non-conservative forces in terms of path dependence, work around a closed loop, and association with potential energy.
- **Hint:** Think of gravity/springs versus kinetic friction.
- **Solution:** **Answer:** 
  1. **Conservative forces** (e.g., gravity, spring force) perform path-independent work, do zero net work around any closed loop, and possess a uniquely defined potential energy function.
  2. **Non-conservative forces** (e.g., kinetic friction, air resistance) perform path-dependent work, dissipate mechanical energy into heat around closed loops, and cannot be described by a potential energy function.

## Card 17
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** potential-energy-signs, repulsive-vs-attractive, forces
- **Source:** Notes Section "Key Properties of Potential Energy"
- **Front:** How does the sign of potential energy ($U > 0$ vs. $U < 0$) differ between repulsive force fields and attractive force fields as separation increases?
- **Hint:** Consider whether external work is required to pull particles apart in each field type.
- **Solution:** **Answer:** 
  1. In an **attractive force field**, potential energy is **negative** ($U < 0$), and as separation increases, $U$ increases toward zero because external work is required to pull the bodies apart.
  2. In a **repulsive force field**, potential energy is **positive** ($U > 0$), and as separation increases, $U$ decreases toward zero because the field itself does work as the bodies push apart.

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, work-energy, delta-u
- **Source:** Notes Section "Common Mistakes and JEE Traps #1"
- **Front:** What is the common misconception regarding the relation $\Delta U = W_{\text{ext}}$, and under what exact condition is this equation valid?
- **Hint:** Check whether kinetic energy changes during the displacement.
- **Solution:** **Answer:** 
  1. **Trap:** Assuming $\Delta U = W_{\text{ext}}$ is always true whenever an external agent moves an object.
  2. **Correction:** By the work-energy theorem, $W_{\text{ext}} + W_{\text{int, C}} + W_{\text{int, NC}} = \Delta K$. Since $\Delta U = -W_{\text{int, C}}$, we have $W_{\text{ext}} = \Delta K + \Delta U$. The relation $\Delta U = W_{\text{ext}}$ holds **only** when the object is moved **slowly** so that $\Delta K = 0$.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** common-mistakes, spring-potential-energy, signs
- **Source:** Notes Section "Common Mistakes and JEE Traps #2"
- **Front:** Why is it incorrect to write $U_{sp} = -\frac{1}{2}kx^2$ when a spring is compressed by a displacement $x$?
- **Hint:** Look at the mathematical sign of $x^2$ for negative displacements.
- **Solution:** **Answer:** 
  1. **Trap:** Thinking that compression ($x < 0$) yields a negative potential energy.
  2. **Correction:** Elastic potential energy is derived by integrating the restoring force: $U_{sp} = -\int_0^x (-kx') dx' = \frac{1}{2}kx^2$. Because $x^2$ is always positive whether $x > 0$ (elongation) or $x < 0$ (compression), spring potential energy is **always positive** relative to natural length.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** practice-mcq, mechanical-energy, conservation
- **Source:** Notes Section "Quick Check & Quiz Bank"
- **Front:** A particle of mass $m$ is projected vertically upwards with initial speed $u$ from the ground. Due to air resistance, it reaches a maximum height $h_{\max}$ and returns to the ground with speed $v$. Which of the following energy relations is correct?
- **Hint:** Air resistance is a non-conservative force that performs negative work during both upward and downward motion.
- **Solution:** **Answer:** 
  1. **Answer:** $v < u$ and $mgh_{\max} < \frac{1}{2}mu^2$.
  2. **Steps:** Air resistance is a non-conservative dissipative force ($W_{\text{NC}} < 0$). By $W_{\text{NC}} = ME_f - ME_i$, mechanical energy decreases continuously. Thus, return kinetic energy $\frac{1}{2}mv^2 < \frac{1}{2}mu^2 \implies v < u$, and maximum gravitational potential energy $mgh_{\max}$ is less than initial kinetic energy $\frac{1}{2}mu^2$.
