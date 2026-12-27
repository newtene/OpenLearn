---
deckId: "jee-chemistry-states-of-matter-ideal-gas-equation-and-container-problems-deck-02"
lessonId: "jee-chemistry-states-of-matter-ideal-gas-equation-and-container-problems"
title: "Ideal Gas Equation and Container Problems - Deck 2"
subject: "Chemistry"
chapter: "States of Matter"
description: "Covers advanced connected containers, stopcock/valve opening problems, multi-compartment temperature gradients, Tyre/ball filling calculations, and complex JEE container traps."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [connected-containers, valves, equilibrium]
- **Source:** lesson notes (Connected Container Problems)

**Front:** What physical condition must be satisfied across all connected vessels containing a single gas after a connecting stopcock (valve) is opened and thermal and mechanical equilibrium is reached?

**Hint:** Think about what equalizes throughout a flexible or interconnected fluid system.

**Solution:** **Answer:** 1. Mechanical equilibrium: Pressure must equalize across all connected chambers ($P_1 = P_2 = \dots = P_{\text{final}}$). 2. Thermal equilibrium: If vessels are in a shared thermal environment, temperature also equalizes. If maintained at different temperatures, each vessel maintains its respective temperature while sharing the uniform equilibrium pressure.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [connected-containers, conservation-of-moles, stopcock]
- **Source:** lesson notes (Connected Containers Derivation)

**Front:** When two rigid containers of volumes $V_1$ and $V_2$ containing the same ideal gas at pressures $P_1$ and $P_2$ (at the same temperature $T$) are connected by a valve, write the conservation equation used to find the final uniform pressure $P$.

**Hint:** Total moles before opening the valve equal the sum of moles in both containers after equilibrium.

**Solution:** **Answer:** 1. Conservation of moles: $n_{\text{total}} = n_1 + n_2$. 2. Substituting $n = \frac{PV}{RT}$: $\frac{P_1 V_1}{RT} + \frac{P_2 V_2}{RT} = \frac{P(V_1 + V_2)}{RT}$. 3. Cancelling $RT$: $P_1 V_1 + P_2 V_2 = P(V_1 + V_2) \implies P = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}$.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [connected-containers, numerical, stopcock]
- **Source:** lesson notes (Connected Container Problems)

**Front:** A $2\text{ L}$ flask at $3\text{ atm}$ is connected via a closed stopcock to a $3\text{ L}$ flask at $2\text{ atm}$ at the same temperature. If the stopcock is opened, what is the final pressure?

**Hint:** Apply $P_{\text{final}} = \frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}$.

**Solution:** **Answer:** 1. Given $P_1 = 3\text{ atm}$, $V_1 = 2\text{ L}$, $P_2 = 2\text{ atm}$, $V_2 = 3\text{ L}$. 2. Apply conservation of moles: $P_{\text{final}} = \frac{(3 \times 2) + (2 \times 3)}{2 + 3} = \frac{6 + 6}{5} = \frac{12}{5} = 2.4\text{ atm}$.

---

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [connected-containers, temperature-gradient, partial-pressure]
- **Source:** lesson notes (Connected Containers with Different Temperatures / Example 6)

**Front:** Derive the equilibrium pressure equation when two connected containers of volumes $V_1$ and $V_2$ are held at different absolute temperatures $T_1$ and $T_2$, starting with a total of $n$ moles of gas.

**Hint:** Express moles in each container as $n_1 = \frac{P V_1}{R T_1}$ and $n_2 = \frac{P V_2}{R T_2}$, then sum them to equal total moles $n$.

**Solution:** **Answer:** 1. Total moles $n = n_1 + n_2$. 2. At equilibrium, pressure $P$ is uniform across both vessels: $n = \frac{P V_1}{R T_1} + \frac{P V_2}{R T_2} = P \left(\frac{V_1}{R T_1} + \frac{V_2}{R T_2}\right)$. 3. Rearranging for uniform pressure $P$: $P = \frac{n R}{\left(\frac{V_1}{T_1} + \frac{V_2}{T_2}\right)}$.

---

## Card 5
- **Type:** application
- **Difficulty:** hard
- **Tags:** [connected-containers, dual-temperature, numerical]
- **Source:** lesson notes (Example 6)

**Front:** A $10\text{ L}$ container with $1\text{ mol}$ of gas at $300\text{ K}$ is connected to an evacuated $40\text{ L}$ container. After opening the valve, the $40\text{ L}$ container is heated to $600\text{ K}$ while the $10\text{ L}$ container stays at $300\text{ K}$. Find the final equilibrium pressure.

**Hint:** Use $P = \frac{n R}{\frac{V_1}{T_1} + \frac{V_2}{T_2}}$ with $n = 1\text{ mol}$, $V_1 = 10\text{ L}$, $T_1 = 300\text{ K}$, $V_2 = 40\text{ L}$, $T_2 = 600\text{ K}$, and $R = 0.0821$.

**Solution:** **Answer:** 1. Sum of $\frac{V}{T}$ terms: $\frac{10}{300} + \frac{40}{600} = \frac{1}{30} + \frac{2}{30} = \frac{3}{30} = \frac{1}{10}\text{ L K}^{-1}$. 2. Substitute into pressure formula: $P = \frac{1 \times R}{1/10} = 10 R = 10 \times 0.0821 = 0.821\text{ atm}$.

---

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [tyre-pumping, variable-moles, containers]
- **Source:** lesson notes (Tyre and Ball Pumping Problems)

**Front:** Describe the physical mechanism of a **tyre/ball pumping problem** where gas from a high-pressure cylinder is used to inflate multiple sports balls or bicycle tyres.

**Hint:** Think about how moles and pressure change inside the large supply cylinder versus the receiving containers.

**Solution:** **Answer:** 1. Supply cylinder: Moles decrease with each filling operation while volume and temperature remain constant. 2. Receiving balls/tyres: Each inflated unit receives a fixed volume of gas at a target final pressure, acting as constant-volume or constant-pressure expansion steps. 3. Conservation principle: Total moles initially in the supply cylinder equal the moles left in the cylinder plus the total moles transferred into all inflated vessels.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [cylinder-filling, moles-transferred, formula]
- **Source:** lesson notes (Tyre Pumping Equations)

**Front:** A gas cylinder of volume $V$ containing gas at initial pressure $P_i$ is used to inflate $N$ identical sports balls, each of volume $v$ to pressure $P_f$ at constant temperature. Write the mole conservation equation linking $P_i$, $P_f$, $V$, $v$, and $N$.

**Hint:** Initial moles in cylinder = Final moles in cylinder + Moles inside all $N$ balls.

**Solution:** **Answer:** $\frac{P_i V}{RT} = \frac{P_{\text{cylinder\_final}} V}{RT} + \frac{N (P_f v)}{RT}$. Cancelling $RT$: $P_i V = P_{\text{cylinder\_final}} V + N P_f v$ (Note: If the balls start empty at zero gauge pressure, $P_{\text{cylinder\_final}} = P_f$ when connection stops).

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [cylinder-filling, numerical, bicycle-pump]
- **Source:** lesson notes (Tyre Pumping Numerical)

**Front:** A cylinder of capacity $10\text{ L}$ is filled with gas at $20\text{ atm}$ at $300\text{ K}$. If it is used to fill a football of volume $0.5\text{ L}$ to a pressure of $2\text{ atm}$ at $300\text{ K}$, how many footballs can be inflated assuming the cylinder stops when its pressure drops to $2\text{ atm}$?

**Hint:** Use mole conservation: $\frac{(P_i - P_f)V}{P_f v} = N$, where $P_f$ is the final equalization pressure.

**Solution:** **Answer:** 1. Moles released from cylinder = $\frac{(20 - 2) \times 10}{RT} = \frac{180}{RT}$. 2. Moles required per football = $\frac{2 \times 0.5}{RT} = \frac{1.0}{RT}$. 3. Number of footballs $N = \frac{180}{1.0} = 180$.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [isothermal-vs-adiabatic, container-processes, comparison]
- **Source:** lesson notes (Thermodynamic Processes in Containers)

**Front:** Compare an **isothermal container expansion** with an **adiabatic container expansion** in terms of temperature change and work done on/by the gas.

**Hint:** Isothermal means constant temperature ($dT = 0$), while adiabatic means no heat exchange ($dQ = 0$).

**Solution:** **Answer:** 1. **Isothermal:** Temperature is held constant ($T = \text{const}$). Heat is absorbed or released to maintain $PV = \text{constant}$. 2. **Adiabatic:** No heat enters or leaves ($dQ = 0$). Expanding gas does work at the expense of internal energy, causing temperature to drop ($PV^\gamma = \text{constant}$).

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [container-trap, partial-pressure, mole-fraction]
- **Source:** lesson notes (Common Mistakes & JEE Traps)

**Front:** Why is it a trap to assume that when two connected flasks at different temperatures reach equilibrium pressure, the mole fraction of gas in each flask equals its volume fraction?

**Hint:** Check Avogadro's law conditions: Avogadro's law requires $T$ and $P$ to be identical. Here temperatures differ ($T_1 \neq T_2$).

**Solution:** **Answer:** 1. Trap: Applying $\frac{n_1}{n_{\text{total}}} = \frac{V_1}{V_1 + V_2}$ (Amagat's / Avogadro's volume fraction rule). 2. Reality: Avogadro's law only holds when temperature is uniform. When temperatures differ, $\frac{n_1}{n_2} = \frac{V_1 / T_1}{V_2 / T_2}$, so moles depend on both volume and temperature ratios.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mixing-gases, non-reacting, dalton-law]
- **Source:** lesson notes (Mixing Gases in a Single Container)

**Front:** Two rigid flasks of volumes $1\text{ L}$ and $3\text{ L}$ containing ideal gases $A$ and $B$ at pressures $2\text{ atm}$ and $4\text{ atm}$ respectively (at constant temperature) are mixed into a single $4\text{ L}$ container. What is the final total pressure?

**Hint:** Use Dalton's law of partial pressures or total mole conservation at constant temperature ($P_{\text{total}} = \frac{P_1 V_1 + P_2 V_2}{V_{\text{final}}}$).

**Solution:** **Answer:** 1. Total moles $\times RT = P_1 V_1 + P_2 V_2 = (2 \times 1) + (4 \times 3) = 2 + 12 = 14\text{ L}\cdot\text{atm}$. 2. Final pressure in $4\text{ L}$ container: $P_{\text{final}} = \frac{14}{4} = 3.5\text{ atm}$.

---

## Card 12
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [graphical-analysis, isotherm, boyle-law]
- **Source:** lesson notes (Graphical Representation of Ideal Gas Equation)

**Front:** What is the mathematical shape and physical meaning of an **isotherm** plotted on a $P$ vs. $V$ graph for an ideal gas at constant temperature?

**Hint:** According to Boyle's law, $P V = \text{constant}$. What curve represents $y x = c$?

**Solution:** **Answer:** 1. Shape: A rectangular hyperbola sloping downward from left to right. 2. Physical meaning: Each isotherm corresponds to a specific constant temperature. Higher temperature isotherms lie further away from the origin (higher $PV$ product).

---

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [pv-vs-p, compressibility-factor, ideal-gas]
- **Source:** lesson notes (Graphical Analysis)

**Front:** For an ideal gas, how does the product $PV$ vary with pressure $P$ at constant temperature, and what does the resulting graph look like?

**Hint:** According to $PV = nRT$, for $n$ and $T$ fixed, what is the value of $PV$?

**Solution:** **Answer:** 1. Formula: $PV = nRT$ is strictly constant for an ideal gas regardless of pressure. 2. Graph: A straight horizontal line parallel to the pressure axis ($PV$ vs. $P$ slope = $0$).

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [chemical-reaction, gas-container, stoichiometry]
- **Source:** lesson notes (Gaseous Reactions in Containers)

**Front:** A rigid container holds $2\text{ moles of H}_2$ and $1\text{ mole of O}_2$ at $500\text{ K}$. If the gases react completely to form water vapor, what is the final pressure inside the container if liquid water formation is prevented at $500\text{ K}$?

**Hint:** Write the balanced reaction: $2\text{H}_2(g) + \text{O}_2(g) \to 2\text{H}_2\text{O}(g)$, and find total moles of gas after reaction.

**Solution:** **Answer:** 1. Balanced reaction: $2\text{H}_2(g) + \text{O}_2(g) \to 2\text{H}_2\text{O}(g)$. 2. Initial moles: $2\text{ mol H}_2 + 1\text{ mol O}_2 = 3\text{ mol}$. 3. Since $2\text{ mol of H}_2$ react with $1\text{ mol of O}_2$ to produce $2\text{ mol of H}_2\text{O}(g)$, final moles of gas $n_{\text{final}} = 2\text{ mol}$. 4. Pressure ratio: $P_{\text{final}} = P_{\text{initial}} \times \left(\frac{2}{3}\right)$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [water-vapor, condensation-trap, container-problems]
- **Source:** lesson notes (Aqueous Tension & Condensation Traps)

**Front:** In a container problem where water vapor is produced or compressed, what crucial physical check must be performed before applying $PV = nRT$ to the water vapor?

**Hint:** Check whether the temperature allows water to exist purely as a gas or if it condenses into liquid water.

**Solution:** **Answer:** 1. Trap: Assuming water vapor always obeys the ideal gas equation up to any pressure. 2. Correction: If the calculated partial pressure of water vapor exceeds its saturated vapor pressure (aqueous tension) at that temperature, water condenses into liquid. The vapor pressure then remains fixed at the saturated vapor pressure, and liquid volume is negligible.

---

## Card 16
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [partial-pressure, mole-fraction, derivation]
- **Source:** lesson notes (Dalton's Law Integration)

**Front:** Derive the relationship between the partial pressure of gas $A$ ($p_A$), total pressure ($P_{\text{total}}$), and mole fraction of gas $A$ ($\chi_A$) using the ideal gas equation.

**Hint:** Apply $PV = nRT$ separately to component $A$ ($p_A V = n_A RT$) and to the total mixture ($P_{\text{total}} V = n_{\text{total}} RT$).

**Solution:** **Answer:** 1. Component pressure: $p_A = \frac{n_A RT}{V}$. 2. Total pressure: $P_{\text{total}} = \frac{n_{\text{total}} RT}{V}$. 3. Ratio: $\frac{p_A}{P_{\text{total}}} = \frac{n_A}{n_{\text{total}}} = \chi_A \implies p_A = \chi_A P_{\text{total}}$.

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [mixed-gases, partial-pressure, numerical]
- **Source:** lesson notes (Dalton's Law / Container Problems)

**Front:** A rigid $5\text{ L}$ vessel contains $0.2\text{ mol of N}_2$ and $0.3\text{ mol of CO}_2$ at $300\text{ K}$. Calculate the total pressure and the partial pressure of nitrogen. ($R = 0.0821\text{ L atm mol}^{-1}\text{ K}^{-1}$)

**Hint:** Total moles $n_{\text{total}} = n_{\text{N}_2} + n_{\text{CO}_2}$. Find total pressure first, then use mole fraction.

**Solution:** **Answer:** 1. Total moles $n_{\text{total}} = 0.2 + 0.3 = 0.5\text{ mol}$. 2. Total pressure $P_{\text{total}} = \frac{0.5 \times 0.0821 \times 300}{5} = 2.463\text{ atm}$. 3. Partial pressure of $\text{N}_2$: $p_{\text{N}_2} = \chi_{\text{N}_2} P_{\text{total}} = 0.4 \times 2.463 = 0.985\text{ atm}$.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ideal-vs-real, container-conditions, comparison]
- **Source:** lesson notes (Deviations in Containers)

**Front:** Under what container conditions (high/low pressure and high/low temperature) do real gases deviate most significantly from ideal gas behavior in closed containers?

**Hint:** Think about when intermolecular forces and molecular volume become non-negligible.

**Solution:** **Answer:** 1. **High Pressure:** Molecules are forced close together, so molecular volume ($b$) becomes a significant fraction of total container volume. 2. **Low Temperature:** Kinetic energy is low, allowing intermolecular attractive forces ($a/V^2$) to pull molecules together, reducing observed pressure below ideal prediction.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [diagram-reference, temperature-pressure, gay-lussac]
- **Source:** lesson notes (Temperature-Pressure Law Diagram, assets/temperature-pressure-law.webp)
- **Asset:** assets/temperature-pressure-law.webp

**Front:** Referring to the lesson diagram (`assets/temperature-pressure-law.webp`), explain what the slope represents on a $P$ vs. $T$ graph for a fixed mass of an ideal gas in a rigid container.

**Hint:** Rearrange Gay-Lussac's law $P = \left(\frac{nR}{V}\right)T$ into the linear equation form $y = m x$.

**Solution:** **Answer:** In the linear equation $P = \left(\frac{nR}{V}\right)T$, the y-axis is $P$ and the x-axis is absolute temperature $T$. Therefore, the slope $m$ of the straight line is $\frac{nR}{V}$, which depends directly on the amount of gas and inversely on the container volume.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-adapt, connected-containers, advanced-practice]
- **Source:** lesson notes & quiz conversion (derived from idg-6)

**Front:** A $10\text{ L}$ rigid vessel at $300\text{ K}$ containing $1\text{ mol}$ of ideal gas is connected to an evacuated $40\text{ L}$ vessel. If the $40\text{ L}$ vessel is subsequently heated to $600\text{ K}$ while the $10\text{ L}$ vessel remains at $300\text{ K}$, what is the final molar distribution of gas between the $10\text{ L}$ and $40\text{ L}$ vessels?

**Hint:** Apply pressure equality at equilibrium: $P = \frac{n_1 R T_1}{V_1} = \frac{n_2 R T_2}{V_2}$ with $n_1 + n_2 = 1$.

**Solution:** **Answer:** 1. Let $n_2$ be moles in the $40\text{ L}$ container ($600\text{ K}$) and $(1 - n_2)$ in the $10\text{ L}$ container ($300\text{ K}$). 2. Equating pressures: $\frac{(1 - n_2) R (300)}{10} = \frac{n_2 R (600)}{40}$. 3. Simplify: $30(1 - n_2) = 15 n_2 \implies 3 n_2 = 2 \implies n_2 = \frac{2}{3}\text{ mol}$, and $n_1 = \frac{1}{3}\text{ mol}$.
