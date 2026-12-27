---
deckId: "jee-physics-mechanical-properties-of-fluids-fluid-dynamics-and-bernoullis-theorem-deck-01"
lessonId: "jee-physics-mechanical-properties-of-fluids-fluid-dynamics-and-bernoullis-theorem"
title: "Fluid Dynamics and Bernoulli's Theorem Deck 1"
subject: "Physics"
chapter: "Mechanical Properties of Fluids"
description: "Core concepts, ideal fluid conditions, streamlines, equation of continuity, and Bernoulli's theorem foundations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** fluid-dynamics, ideal-fluid, definitions
- **Source:** lesson notes introduction & ideal fluid conditions

**Front:** What branch of mechanics studies fluids in motion, and what are the four primary conditions that define an "ideal fluid" in this study?

**Hint:** Think about internal friction, compressibility, rotation, and flow stability over time.

**Solution:**
**Answer:** Fluid dynamics studies fluids in motion. An ideal fluid satisfies four conditions: (1) Incompressible ($\rho$ is constant), (2) Non-viscous (no internal friction), (3) Irrotational (zero angular velocity of fluid particles), and (4) Steady flow (velocity and density do not change with time at any point).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** steady-flow, streamlines, kinematics
- **Source:** lesson notes steady flow and streamlines

**Front:** What is a steady flow in fluid dynamics, and how does it differ from uniform flow with respect to position and time?

**Hint:** Consider whether velocity can change from one place to another while remaining constant at a specific fixed point.

**Solution:**
**Answer:** Steady flow occurs when fluid velocity and density at any given point in space remain constant with respect to time. Unlike uniform flow (where velocity is identical everywhere), steady flow allows velocity to vary from one spatial point to another, as long as the velocity at any fixed point never changes over time.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** streamlines, visualization, properties
- **Source:** lesson notes steady flow and streamlines

**Front:** What are the three fundamental properties or rules governing streamlines in a steady fluid flow?

**Hint:** Think about velocity vectors, streamline density, and intersection rules.

**Solution:**
**Answer:** (1) The tangent to a streamline at any point gives the instantaneous velocity direction of the fluid. (2) Streamline density (crowding) is proportional to fluid speed (closer lines mean faster flow). (3) Two streamlines can never cross, as an intersection would imply two different velocity directions at the same point.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** flow-rate, volume-flow-rate, mass-flow-rate
- **Source:** lesson notes mass flow rate and volume flow rate

**Front:** Write the formulas for volume flow rate and mass flow rate of a fluid moving with speed $V$ through a cross-sectional area $A$ with density $\rho$.

**Hint:** Consider the volume swept out per unit time by the fluid column.

**Solution:**
**Answer:** Volume flow rate: $\frac{dV}{dt} = A V$. Mass flow rate: $\frac{dm}{dt} = \rho A V = \rho \left(\frac{dV}{dt}\right)$, where $\rho$ is fluid density.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** equation-of-continuity, conservation-of-mass
- **Source:** lesson notes equation of continuity derivation

**Front:** State the general Equation of Continuity for a compressible fluid and simplify it for an incompressible fluid. Which fundamental conservation law does it represent?

**Hint:** Consider mass conservation between two cross-sections of a pipe.

**Solution:**
**Answer:** General continuity equation: $\rho_1 A_1 v_1 = \rho_2 A_2 v_2$. For an incompressible fluid ($\rho_1 = \rho_2$), it simplifies to $A_1 v_1 = A_2 v_2$ or $A v = \text{constant}$. It represents the **law of conservation of mass** in fluid dynamics.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** continuity-equation, pipes, speed-area-relation
- **Source:** worked examples & equation of continuity

**Front:** Water flows through a pipe whose cross-sectional area decreases from $12\text{ cm}^2$ to $4\text{ cm}^2$. If the speed in the wider section is $2\text{ m/s}$, what is the speed of water in the narrower section?

**Hint:** Apply the incompressible continuity equation $A_1 v_1 = A_2 v_2$.

**Solution:**
**Answer:** Using $A_1 v_1 = A_2 v_2$: $(12\text{ cm}^2)(2\text{ m/s}) = (4\text{ cm}^2) v_2 \implies v_2 = \frac{24}{4} = 6\text{ m/s}$. The speed triples as the area decreases to one-third.

---

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** branched-pipes, continuity, volume-flow-rate
- **Source:** worked example 1 (branched pipe flow)

**Front:** A main pipe of cross-sectional area $10\text{ cm}^2$ carries water at $4\text{ m/s}$ and splits into two branches. Branch 1 has area $4\text{ cm}^2$ and flow speed $5\text{ m/s}$. Find the flow speed in branch 2 if its area is $5\text{ cm}^2$.

**Hint:** Set total inflow rate equal to the sum of outflow rates: $A_1 V_1 = A_2 V_2 + A_3 V_3$.

**Solution:**
**Answer:** $(10)(4) = (4)(5) + (5) V_3 \implies 40 = 20 + 5 V_3 \implies 5 V_3 = 20 \implies V_3 = 4\text{ m/s}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** continuity-equation, conservation-of-mass, derivation
- **Source:** lesson notes equation of continuity derivation

**Front:** Outline the step-by-step derivation of the Equation of Continuity for a fluid flowing through a non-uniform tube of flow.

**Hint:** Equate the mass entering cross-section 1 in time $\Delta t$ to the mass leaving cross-section 2 in the same time interval.

**Solution:**
**Answer:** (1) In time interval $\Delta t$, fluid at entry $1$ (density $\rho_1$, area $A_1$, speed $v_1$) moves distance $v_1 \Delta t$, entering mass $m_1 = \rho_1 A_1 v_1 \Delta t$. (2) Fluid at exit $2$ ($\rho_2, A_2, v_2$) leaves distance $v_2 \Delta t$, leaving mass $m_2 = \rho_2 A_2 v_2 \Delta t$. (3) By mass conservation, $m_1 = m_2 \implies \rho_1 A_1 v_1 \Delta t = \rho_2 A_2 v_2 \Delta t \implies \rho_1 A_1 v_1 = \rho_2 A_2 v_2$.

---

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** bernoullis-theorem, energy-conservation, ideal-fluid
- **Source:** lesson notes Bernoulli's theorem introduction

**Front:** What physical principle is Bernoulli's theorem based on, and what are its strict requirements for applicability?

**Hint:** Think about mechanical energy conservation and ideal fluid assumptions.

**Solution:**
**Answer:** Bernoulli's theorem is the mathematical expression of the **law of conservation of mechanical energy** in fluid dynamics. It applies strictly to **ideal fluids** (incompressible, non-viscous, irrotational, and steady flow).

---

## Card 10
- **Type:** formula
- **Difficulty:** easy
- **Tags:** energy-per-unit-volume, kinetic-energy, potential-energy, pressure-energy
- **Source:** lesson notes three forms of energy per unit volume

**Front:** Write the formulas for kinetic energy per unit volume, potential energy per unit volume, and pressure energy per unit volume for a moving fluid.

**Hint:** Divide KE ($\frac{1}{2}mv^2$), PE ($mgh$), and Pressure Work ($PV$) by volume $V$.

**Solution:**
**Answer:** (1) Kinetic energy per unit volume = $\frac{1}{2} \rho v^2$. (2) Potential energy per unit volume = $\rho g h$. (3) Pressure energy per unit volume = $P$ (where $\rho = m/V$).

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** bernoullis-equation, pressure, velocity, height
- **Source:** lesson notes statement and derivation of Bernoulli's equation

**Front:** State Bernoulli's equation in mathematical form and explain what each term represents physically.

**Hint:** Sum of pressure, gravitational potential energy density, and kinetic energy density equals a constant.

**Solution:**
**Answer:** $P + \rho g h + \frac{1}{2} \rho v^2 = \text{constant}$. Here, $P$ is pressure energy density, $\rho g h$ is gravitational potential energy density, and $\frac{1}{2} \rho v^2$ is kinetic energy density. The sum of these three forms of mechanical energy per unit volume remains constant along any streamline.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** bernoullis-equation, work-energy-theorem, derivation
- **Source:** lesson notes derivation of Bernoulli's equation

**Front:** Outline the work-energy derivation of Bernoulli's equation for an ideal fluid moving between two points with pressures $P_1, P_2$, heights $h_1, h_2$, and speeds $v_1, v_2$.

**Hint:** Use $W = \Delta U + \Delta K$ where net work $W = (P_1 - P_2)\Delta V$.

**Solution:**
**Answer:** (1) Net pressure work in moving volume $\Delta V$: $W = (P_1 - P_2) \Delta V$. (2) Change in potential energy for mass $\Delta m = \rho \Delta V$: $\Delta U = \Delta m g (h_2 - h_1)$. (3) Change in kinetic energy: $\Delta K = \frac{1}{2} \Delta m (v_2^2 - v_1^2)$. (4) Apply $W = \Delta U + \Delta K$ and divide by $\Delta V$: $P_1 - P_2 = \rho g(h_2 - h_1) + \frac{1}{2}\rho(v_2^2 - v_1^2)$. (5) Rearrange to group point 1 and point 2 terms: $P_1 + \rho g h_1 + \frac{1}{2}\rho v_1^2 = P_2 + \rho g h_2 + \frac{1}{2}\rho v_2^2$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** bernoullis-equation, horizontal-pipe, pressure-speed
- **Source:** worked examples & horizontal pipe flow

**Front:** Water flows through a horizontal pipe. At a wide section ($A_1$), the speed is $2\text{ m/s}$, and at a constricted section ($A_2$), the speed is $6\text{ m/s}$. If water density is $1000\text{ kg/m}^3$, what is the pressure difference $P_1 - P_2$?

**Hint:** For a horizontal pipe ($h_1 = h_2$), Bernoulli's equation gives $P_1 - P_2 = \frac{1}{2}\rho(v_2^2 - v_1^2)$.

**Solution:**
**Answer:** $P_1 - P_2 = \frac{1}{2} (1000\text{ kg/m}^3) (6^2 - 2^2) = 500 \times (36 - 4) = 500 \times 32 = 16,000\text{ N/m}^2$ (or $16\text{ kPa}$). The wider section has higher pressure and lower speed.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** continuity-equation, bernoulli-theorem, conservation-laws
- **Source:** lesson summary & core principles

**Front:** Contrast the Equation of Continuity and Bernoulli's Theorem in terms of the fundamental conservation law each expresses and the fluid property variables they link.

**Hint:** One links area and speed (mass), while the other links pressure, height, and speed (energy).

**Solution:**
**Answer:** (1) **Equation of Continuity** expresses the *law of conservation of mass* ($A_1 v_1 = A_2 v_2$), linking cross-sectional area and flow velocity for incompressible fluids. (2) **Bernoulli's Theorem** expresses the *law of conservation of mechanical energy* ($P + \rho gh + \frac{1}{2}\rho v^2 = \text{constant}$), linking fluid pressure, height, and speed along a streamline.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** steady-flow, uniform-flow, kinematics
- **Source:** streamlines and steady flow section

**Front:** Compare steady flow and uniform flow. Can a fluid flow be steady without being uniform? Give an example.

**Hint:** Consider time-invariance versus spatial invariance.

**Solution:**
**Answer:** Yes, a fluid flow can be steady without being uniform. **Steady flow** requires that velocity at any fixed spatial point does not change with time ($\partial \mathbf{v}/\partial t = 0$). **Uniform flow** requires that velocity is identical at all spatial points at any given instant ($\nabla \mathbf{v} = 0$). For example, water flowing through a converging nozzle steadily has different velocities at different positions along the nozzle, so it is steady but non-uniform.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, pressure-velocity-misconception, jee-traps
- **Source:** common mistakes & JEE traps section 1

**Front:** **JEE Trap:** A student claims that when a pipe narrows, the fluid is squeezed, causing the fluid pressure to *increase*. Explain why this reasoning is physically incorrect.

**Hint:** Combine the Equation of Continuity with Bernoulli's equation for a horizontal pipe.

**Solution:**
**Answer:** The reasoning is wrong. By continuity ($Av = \text{constant}$), narrowing the pipe forces the fluid to speed **up**. By Bernoulli's equation in a horizontal pipe ($P + \frac{1}{2}\rho v^2 = \text{constant}$), higher kinetic energy density ($\frac{1}{2}\rho v^2$) requires **lower** pressure energy density ($P$). Thus, pressure drops in the narrower section.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** common-mistakes, units, bernoulli-equation, jee-traps
- **Source:** common mistakes & JEE traps section 2

**Front:** **JEE Trap:** Why is direct substitution of $\rho = 1\text{ g/cm}^3$, area in $\text{cm}^2$, and pressure in $\text{N/m}^2$ into Bernoulli's equation an error, and how should units be handled?

**Hint:** Check dimensional homogeneity of energy per unit volume ($\text{J/m}^3 = \text{N/m}^2 = \text{Pa}$).

**Solution:**
**Answer:** Bernoulli's equation mixes pressure ($\text{N/m}^2$), potential energy density ($\text{kg/m}^3 \times \text{m/s}^2 \times \text{m} = \text{N/m}^2$), and kinetic energy density ($\text{kg/m}^3 \times \text{m/s}^2 = \text{N/m}^2$). All terms must be converted to strict SI units ($\text{kg/m}^3$, $\text{m/s}$, $\text{Pa}$ or $\text{N/m}^2$) before adding them together. CGS cancellation only works in pure ratio equations like $A_1 v_1 = A_2 v_2$.

---

## Card 18
- **Asset:** assets/streamlines-streamtube-svg.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** streamlines, streamtube, visualization
- **Source:** lesson notes steady flow and streamlines

**Front:** Based on the streamtube diagram, what does the spacing of streamlines indicate about fluid velocity, and why do streamlines never intersect?

**Hint:** Look at streamline crowding and velocity vector uniqueness.

**Solution:**
**Answer:** Streamline crowding (density of lines) is proportional to fluid speed; closely packed streamlines indicate high velocity, while widely spaced lines indicate low velocity. Streamlines never intersect because an intersection would mean a fluid particle has two different velocity directions at the same point, violating steady flow determinism.

---

## Card 19
- **Asset:** assets/continuity-equation-svg.webp
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** continuity-equation, cross-section, area-speed
- **Source:** lesson notes equation of continuity

**Front:** Referring to the continuity equation diagram, how does the flow speed change when fluid transitions from a wider cross-section $A_1$ to a narrower cross-section $A_2$, and what law ensures this?

**Hint:** Volume flow rate $AV$ is constant for incompressible fluids.

**Solution:**
**Answer:** The flow speed increases ($v_2 > v_1$) because the cross-sectional area decreases ($A_2 < A_1$), maintaining a constant volume flow rate ($A_1 v_1 = A_2 v_2$). This is a direct consequence of the **law of conservation of mass**.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** practice-mcq, continuity, bernoulli, combined-concepts
- **Source:** lesson notes quick check & quiz repository

**Front:** Water flows steadily through a horizontal pipe with a pressure drop of $1500\text{ N/m}^2$ between a wider section ($4\text{ cm}^2$) and a narrower section ($2\text{ cm}^2$). Taking $\rho = 1000\text{ kg/m}^3$, what is the speed of water in the wider section?

**Hint:** Use continuity to relate $v_2 = 2v_1$, then substitute into Bernoulli's pressure drop formula $\Delta P = \frac{3}{2}\rho v_1^2$.

**Solution:**
**Answer:** (1) By continuity, $\frac{v_2}{v_1} = \frac{4}{2} = 2 \implies v_2 = 2v_1$. (2) By Bernoulli's equation for a horizontal pipe: $\Delta P = \frac{1}{2}\rho(v_2^2 - v_1^2) = \frac{1}{2}\rho(4v_1^2 - v_1^2) = \frac{3}{2}\rho v_1^2$. (3) Substituting values: $1500 = \frac{3}{2}(1000) v_1^2 = 1500 v_1^2 \implies v_1^2 = 1 \implies v_1 = 1\text{ m/s}$.
