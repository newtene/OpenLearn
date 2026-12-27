---
deckId: "jee-physics-thermodynamics-piston-spring-and-multi-chamber-systems-deck-01"
lessonId: "jee-physics-thermodynamics-piston-spring-and-multi-chamber-systems"
title: "Piston-Spring Systems, SHM, and Multi-Chamber Cylinders - Deck 1"
subject: "Physics"
chapter: "Thermodynamics"
description: "Core definitions, gas restoring forces, quasi-static mechanics, pulley-spring combinations, multi-chamber cylinders, and complex JEE problems."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [quasi-static, equilibrium, pistons]
- **Source:** lesson-notes

**Front:** What defines a quasi-static or massless piston process in a thermodynamic cylinder, and what is the key condition for mechanical equilibrium at every instant?

**Hint:** Think about whether the piston builds up acceleration or net unbalanced forces during slow displacement.

**Solution:**
**Answer:** A quasi-static or massless piston process occurs slowly enough that the piston never builds up noticeable kinetic energy or acceleration. At every instant, the net force on the piston is zero ($F_{\text{net}} = 0$).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [work-energy, pistons, conservation]
- **Source:** lesson-notes

**Front:** According to the work-energy theorem applied to a slow or massless piston moving from rest to rest, what is the sum of the work done by all forces acting on the piston?

**Hint:** Consider the change in kinetic energy ($\Delta K$) for a slow, unaccelerated displacement.

**Solution:**
**Answer:** Since the piston moves slowly with zero net change in kinetic energy ($\Delta K = 0$), the total work done by all forces (gas, atmosphere, springs, gravity) acting on the piston is zero: $W_{\text{all forces}} = 0$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [polytropic, gas-spring, stiffness]
- **Source:** lesson-notes

**Front:** What is the physical origin of the gas restoring force when a piston enclosing a gas is slightly displaced, and how does it mimic a mechanical spring?

**Hint:** Think about how volume compression changes gas pressure according to $PV^x = \text{constant}$.

**Solution:**
**Answer:** Displacing the piston changes the gas volume, which alters its pressure ($dP = -x\frac{P_0}{V_0} dV$). The resulting pressure difference across the piston area $A$ creates a restoring force directly proportional to the displacement $y$, exactly satisfying Hooke's law with an effective stiffness $K_{\text{gas}}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [force-balance, integration, work]
- **Source:** lesson-notes

**Front:** Write down the general integral expression for the work done by a gas on a piston when the force balance on the piston at displacement $y$ is given by $PA = f(y)$.

**Hint:** Recall that infinitesimal work done by the gas is $dW = P\,dV = PA\,dy$.

**Solution:**
**Answer:** The work done by the gas for a displacement from $y_1$ to $y_2$ is given by:
$$W = \int_{y_1}^{y_2} PA\,dy = \int_{y_1}^{y_2} f(y)\,dy$$

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gas-spring, stiffness, polytropic]
- **Source:** lesson-notes

**Front:** What is the formula for the effective spring constant $K_{\text{gas}}$ of a trapped gas undergoing a polytropic process $PV^x = \text{constant}$ in a cylinder of cross-sectional area $A$ and initial volume $V_0$ at pressure $P_0$?

**Hint:** Relate pressure change $dP$ to area $A$ and displacement $y$ where $dV = -A\,dy$.

**Solution:**
**Answer:** The effective spring constant of the gas is:
$$K_{\text{gas}} = \frac{x P_0 A^2}{V_0}$$
For an adiabatic process, set $x = \gamma$.

---

## Card 6
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [shm, time-period, adiabatic]
- **Source:** lesson-notes

**Front:** Write the time period formula for small vertical oscillations of an adiabatic piston of mass $m$ in a cylinder of volume $V_0$, cross-sectional area $A$, and equilibrium pressure $P_0$, when connected to two pulley springs of stiffness $K_1$ and $K_2$.

**Hint:** Combine the adiabatic gas spring constant with the equivalent stiffness of the pulley-string spring combination.

**Solution:**
**Answer:** The time period of small oscillations is:
$$T = 2\pi\sqrt{\frac{m}{\frac{\gamma P_0 A^2}{V_0} + \frac{4 K_1 K_2}{K_1 + K_2}}}$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [vertical-piston, work, springs]
- **Source:** lesson-notes

**Front:** What is the total work done by a gas when it slowly pushes a vertical piston of mass $m$ and cross-sectional area $A$ upward by a distance $h$ against atmospheric pressure $P_0$ and an initially relaxed ceiling spring of constant $K$?

**Hint:** Integrate the equilibrium force equation $PA = mg + P_0 A + Ky$ from $0$ to $h$.

**Solution:**
**Answer:** The total work done by the gas is:
$$W = mgh + P_0 A h + \frac{1}{2}Kh^2$$

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [two-chamber, isothermal, work]
- **Source:** lesson-notes

**Front:** Write the formula for the external work $W_{\text{ext}}$ required to slowly move a movable piston in a horizontal cylinder closed at both ends (initially equal volumes $V_0$, pressure $P_0$) isothermally until the volume ratio is $\eta = \frac{V_2}{V_1}$.

**Hint:** Integrate external force $F_{\text{ext}} = (P_1 - P_2)A$ using initial and final volume constraints $V_1 + V_2 = 2V_0$.

**Solution:**
**Answer:** The isothermal external work required is:
$$W_{\text{ext}} = P_0 V_0 \ln\left[\frac{(1+\eta)^2}{4\eta}\right]$$

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [two-chamber, adiabatic, conducting-piston]
- **Source:** lesson-notes

**Front:** Write the formula for the external work $W_{\text{ext}}$ required to slowly move a thin *conducting* piston in an *insulated* cylinder (initially equal volumes $V_0$, pressure $P_0$, adiabatic exponent $\gamma$) until the volume ratio is $\eta = \frac{V_2}{V_1}$.

**Hint:** Equate external work to internal energy increase $\Delta U = 2nC_V(T - T_0)$ where $T$ rises as $dQ = 0$.

**Solution:**
**Answer:** The external work required is:
$$W_{\text{ext}} = \frac{2P_0 V_0}{\gamma - 1}\left[\frac{(1+\eta)^{\gamma - 1}}{(4\eta)^{\frac{\gamma - 1}{2}}} - 1\right]$$

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [gas-spring, stiffness, derivation]
- **Source:** lesson-notes

**Front:** Derive the effective spring constant $K_{\text{gas}} = \frac{x P_0 A^2}{V_0}$ starting from the polytropic relation $PV^x = \text{constant}$.

**Hint:** Differentiate $PV^x = \text{constant}$ to find $\frac{dP}{dV}$, then substitute $dV = -A\,dy$ and $F = dP \cdot A$.

**Solution:**
**Answer:** 
1. Differentiate $PV^x = C$ to get $V^x dP + x P V^{x-1} dV = 0 \implies dP = -x \frac{P}{V} dV$.
2. Substitute equilibrium values $P_0, V_0$ and volume change $dV = -A\,dy$: $dP = x\frac{P_0}{V_0} A\,dy$.
3. The restoring force is $F = dP \cdot A = \frac{x P_0 A^2}{V_0} y$, giving $K_{\text{gas}} = \frac{x P_0 A^2}{V_0}$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [pulley-spring, string-constraint, derivation]
- **Source:** lesson-notes

**Front:** Derive the effective spring stiffness contribution $\frac{4K_1 K_2}{K_1 + K_2}$ for a movable pulley attached to a piston, connected between two springs $K_1$ and $K_2$.

**Hint:** Use the string release constraint $y_1 + y_2 = 2y$ and zero torque condition $K_1 y_1 = K_2 y_2$ on the massless pulley.

**Solution:**
**Answer:**
1. When the pulley moves down by $y$, total string released is $y_1 + y_2 = 2y$.
2. Zero torque on the massless pulley gives $K_1 y_1 = K_2 y_2$, leading to $y_1 = \frac{2K_2 y}{K_1 + K_2}$.
3. The total upward tension on the piston is $\Delta T = 2K_1 y_1 = \frac{4K_1 K_2}{K_1 + K_2} y$, so the effective stiffness is $\frac{4K_1 K_2}{K_1 + K_2}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [heating, piston-spring, first-law]
- **Source:** lesson-notes

**Front:** An ideal monatomic gas in a spring-loaded cylinder ($A = 8 \times 10^{-3}\text{ m}^2, K = 8000\text{ N/m}$) expands by $0.1\text{ m}$ from initial state $(10^5\text{ Pa}, 2.4 \times 10^{-3}\text{ m}^3)$. What is the work done against the spring alone?

**Hint:** Use the formula for elastic potential energy stored in a linear spring: $\frac{1}{2}Kx^2$.

**Solution:**
**Answer:** 
1. The force exerted by the spring at displacement $x = 0.1\text{ m}$ is $F_s = Kx = 8000 \times 0.1 = 800\text{ N}$.
2. The work done against the spring is $W_{\text{spring}} = \frac{1}{2}Kx^2 = \frac{1}{2}(8000)(0.1)^2 = 40\text{ J}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [vertical-piston, heating, velocity]
- **Source:** lesson-notes

**Front:** A vertical adiabatic cylinder contains $2\text{ mol}$ of monatomic gas under a freely moving piston of mass $m$ and area $A$ at pressure $P_0$. If an electric heater supplies heat at rate $q$, what determines the constant upward velocity $v$ of the piston under isobaric heating?

**Hint:** Equate the heating rate $q = nC_P\frac{dT}{dt}$ to the First Law rate equation $n(C_P - C_V)\frac{dT}{dt} = PAv$.

**Solution:**
**Answer:**
1. Energy rate equation: $q = nC_P\frac{dT}{dt} = 5R\frac{dT}{dt}$ and $n(C_P - C_V)\frac{dT}{dt} = 2R\frac{dT}{dt} = PAv$.
2. Substitute $R\frac{dT}{dt} = \frac{q}{5}$ to get $\frac{2q}{5} = PAv$.
3. Using isobaric force balance $PA = P_0 A + mg$, the velocity is $v = \frac{2q}{5(P_0 A + mg)}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [two-chamber, insulated, temperature]
- **Source:** lesson-notes

**Front:** In a thermally insulated horizontal cylinder divided by a conducting piston, what happens to the final temperature $T$ compared to initial temperature $T_0$ when the volume ratio $\eta = \frac{V_2}{V_1} > 1$ is established?

**Hint:** Consider whether internal energy increases as external work is done on the closed system ($dQ = 0$).

**Solution:**
**Answer:**
1. Since the outer cylinder is insulated ($dQ = 0$), all external work done on the system increases its internal energy ($\Delta U = 2nC_V(T - T_0) > 0$).
2. Therefore, the final temperature $T$ strictly increases above the initial temperature $T_0$: $T = T_0 \frac{(1+\eta)^{\gamma - 1}}{(4\eta)^{(\gamma - 1)/2}} > T_0$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [isothermal, adiabatic, stiffness]
- **Source:** lesson-notes

**Front:** Compare the gas stiffness $K_{\text{gas}}$ for rapid oscillations in an adiabatic cylinder versus slow quasi-static oscillations in an isothermal cylinder of the same dimensions and initial state.

**Hint:** Look at the polytropic exponent $x$ for adiabatic ($\gamma$) versus isothermal ($1$).

**Solution:**
**Answer:**
1. Adiabatic rapid oscillations follow $PV^\gamma = \text{constant}$ ($x = \gamma$), giving $K_{\text{adiabatic}} = \frac{\gamma P_0 A^2}{V_0}$.
2. Isothermal slow oscillations follow $PV = \text{constant}$ ($x = 1$), giving $K_{\text{isothermal}} = \frac{P_0 A^2}{V_0}$.
3. Since $\gamma > 1$, adiabatic stiffness is $\gamma$ times greater than isothermal stiffness.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [insulating-piston, conducting-piston, comparison]
- **Source:** lesson-notes

**Front:** Contrast a two-chamber cylinder with an *insulating* dividing piston versus a *conducting* dividing piston when heat $Q$ is supplied to one chamber.

**Hint:** Check whether temperatures across the piston can differ or must remain equal at every instant.

**Solution:**
**Answer:**
1. **Insulating piston:** Temperatures $T_1$ and $T_2$ can be completely different; no heat crosses the piston, and each chamber obeys its own thermodynamic path independently.
2. **Conducting piston:** Temperatures across the piston must be equal at every instant ($T_1 = T_2 = T$). If the outer container is insulated, heat flows through the piston, raising the joint temperature of both chambers.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [adiabatic, stiffness, common-mistake]
- **Source:** lesson-notes

**Front:** Why is it a mistake to use $K_{\text{gas}} = \frac{P_0 A^2}{V_0}$ when calculating the oscillation frequency of an insulated piston-cylinder system, and what is the correct formula?

**Hint:** Think about whether thermal conduction with the environment occurs during fast oscillations of an insulated system.

**Solution:**
**Answer:**
**Trap:** Assuming isothermal behavior ($x = 1$) for an insulated cylinder.
**Correction:** Rapid oscillations in an insulated cylinder are adiabatic ($PV^\gamma = \text{constant}$). The correct gas stiffness must include $\gamma$: $K_{\text{gas}} = \frac{\gamma P_0 A^2}{V_0}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [pulley-constraint, string-tension, common-mistake]
- **Source:** lesson-notes

**Front:** What is the common mistake made when finding the restoring force of a pulley-spring system attached to a piston, and how do string constraints modify the effective spring constant?

**Hint:** Consider how moving a movable pulley by $y$ affects spring extension and tension magnification.

**Solution:**
**Answer:**
**Trap:** Assuming the springs stretch by the exact piston displacement $y$ and contribute stiffness $K_1 + K_2$.
**Correction:** Moving the pulley by $y$ releases $2y$ of string length, and tension $T$ acts on both sides of the pulley (pulling the piston with $2T$). This magnifies the spring stiffness contribution to $\frac{4K_1 K_2}{K_1 + K_2}$.

---

## Card 19
- **Asset:** assets/adiabatic-piston-model.webp
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [adiabatic, microscopic, piston]
- **Source:** lesson-notes

**Front:** Referring to the microscopic adiabatic piston model shown in the asset, how does pushing the piston inward affect the molecular collisions and pressure of the trapped gas?

**Hint:** Consider molecular speed and collision frequency when a piston compresses gas molecules.

**Solution:**
**Answer:** As the piston moves inward, gas molecules collide with the advancing wall and recoil with increased kinetic energy. This raises the molecular collision rate and average momentum transfer per unit area, resulting in a sharply increased gas pressure.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [shm, gas-spring, frequency]
- **Source:** lesson-notes

**Front:** An ideal gas ($\gamma = \frac{5}{3}$) is enclosed in an adiabatic cylinder of area $A$ and initial volume $V_0$ at pressure $P_0$, beneath a piston of mass $m$ with no external springs. What is the frequency $f$ of small vertical oscillations?

**Hint:** Use angular frequency $\omega = \sqrt{\frac{K_{\text{gas}}}{m}}$ where $K_{\text{gas}} = \frac{\gamma P_0 A^2}{V_0}$, and recall $f = \frac{\omega}{2\pi}$.

**Solution:**
**Answer:**
1. The gas spring stiffness is $K_{\text{gas}} = \frac{\gamma P_0 A^2}{V_0} = \frac{5 P_0 A^2}{3 V_0}$.
2. Angular frequency is $\omega = \sqrt{\frac{5 P_0 A^2}{3 m V_0}}$.
3. Frequency is $f = \frac{1}{2\pi}\sqrt{\frac{5 P_0 A^2}{3 m V_0}}$.
