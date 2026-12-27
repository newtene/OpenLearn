---
deckId: "jee-chemistry-thermodynamics-thermodynamic-processes-and-equilibrium-deck-01"
lessonId: "jee-chemistry-thermodynamics-thermodynamic-processes-and-equilibrium"
title: "Thermodynamic Processes and Equilibrium"
subject: "Chemistry"
chapter: "Thermodynamics"
description: "Master thermodynamic processes (isothermal, isobaric, adiabatic, isochoric, cyclic), reversible vs. irreversible paths, work and heat relations, and thermodynamic equilibrium conditions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [processes, state-functions, path-functions]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** What is the fundamental difference between a state function and a path function in thermodynamics? Give examples of each.

**Hint:** Think about traveling between two cities: does your altitude depend on the route? What about the fuel burned?

**Solution:**
**Answer:**
1. A **state function** depends only on the initial and final states of the system, independent of the path taken (e.g., $T$, $P$, $V$, $U$, $H$, $S$, $G$).
2. A **path function** depends entirely on the specific route or manner by which the change occurs (e.g., heat $q$ and work $w$).
3. Cyclic integrals of state functions are zero ($\oint dX = 0$), whereas cyclic integrals of path functions are generally non-zero.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isothermal-process, boundary-conditions]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** What is an **isothermal process**, and what specific boundary condition is required for it to take place?

**Hint:** Look at the temperature constancy and how heat is exchanged with the surroundings.

**Solution:**
**Answer:**
1. An **isothermal process** is one in which the temperature of the system remains constant throughout ($T = \text{constant}$, $\Delta T = 0$, $dT = 0$).
2. The boundary condition requires the system to have a **conducting (diathermic) boundary** in thermal contact with a constant-temperature thermal reservoir so heat can freely flow ($q \neq 0$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [isothermal-process, ideal-gas, internal-energy]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** For an isothermal process involving an ideal gas, what are $\Delta U$ and $\Delta H$, and what does the First Law ($q + w = 0$) imply about heat and work?

**Hint:** Recall that internal energy and enthalpy for an ideal gas depend solely on temperature.

**Solution:**
**Answer:**
1. Because internal energy $U$ and enthalpy $H$ of an ideal gas depend only on temperature, $\Delta T = 0$ implies $\Delta U = 0$ and $\Delta H = 0$.
2. From the First Law ($\Delta U = q + w = 0$), all heat absorbed by the system is converted entirely into work done by the system (or vice versa): $q = -w$.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isothermal-process, reversible-work]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** Write the mathematical expression for the reversible isothermal work done by an ideal gas expanding from volume $V_1$ to $V_2$ (or pressure $P_1$ to $P_2$).

**Hint:** Integrate $w = -\int P \, dV$ substituting $P = \frac{nRT}{V}$ for a quasi-static process.

**Solution:**
**Answer:**
1. Reversible isothermal work is given by:
   $w_{\text{rev}} = -nRT \ln\left(\frac{V_2}{V_1}\right) = -2.303 \, nRT \log_{10}\left(\frac{V_2}{V_1}\right)$
2. In terms of pressures (using Boyle's law $P_1 V_1 = P_2 V_2$):
   $w_{\text{rev}} = -nRT \ln\left(\frac{P_1}{P_2}\right)$

---

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [free-expansion, isothermal, adiabatic]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** Explain what happens during the **free expansion** of an ideal gas into a vacuum ($P_{\text{ext}} = 0$). What are $w$, $q$, and $\Delta T$?

**Hint:** Is there any opposing pressure or force acting against the expanding gas boundary?

**Solution:**
**Answer:**
1. In free expansion into a vacuum, $P_{\text{ext}} = 0$, so no opposing force resists the gas and work done is zero: $w = -P_{\text{ext}}\Delta V = 0$.
2. For an ideal gas with $\Delta U = q + w = 0$, since $w = 0$, heat exchange is also zero: $q = 0$.
3. Since $\Delta U = 0$ for an ideal gas, temperature remains constant ($\Delta T = 0$), making free expansion simultaneously isothermal and adiabatic (though irreversible).

---

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isobaric-process, open-system]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** What defines an **isobaric process**, and in what practical experimental setting do such processes naturally occur?

**Hint:** Think of reactions carried out in open laboratory glassware or pots on a stove.

**Solution:**
**Answer:**
1. An **isobaric process** is one in which the pressure of the system remains constant throughout ($P = \text{constant}$, $\Delta P = 0$, $dP = 0$).
2. They naturally occur in any **open system (open vessel)** exposed to the atmosphere, where the pressure is constantly held at atmospheric pressure ($1\text{ atm}$). Both temperature and volume vary.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isobaric-process, work, enthalpy]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** For an isobaric process, express the work $w$ (chemistry sign convention) and the heat absorbed $q_P$ in terms of temperature change $\Delta T$.

**Hint:** The volume change at constant pressure relates to $nR\Delta T$ via the ideal gas law.

**Solution:**
**Answer:**
1. Work is given by $w = -P(V_2 - V_1) = -nR\Delta T$.
2. Heat absorbed at constant pressure equals the enthalpy change:
   $q_P = \Delta H = n C_{P,m} \Delta T$.
3. The internal energy change is $\Delta U = n C_{V,m} \Delta T$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isobaric-process, applications]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** Give two real-world or laboratory examples of an isobaric process, and state how the volume and temperature relate during the process.

**Hint:** Consider heating a liquid in an open container or burning fuel in open air.

**Solution:**
**Answer:**
1. Examples include boiling water in an open beaker on a laboratory bench and open-air combustion reactions at constant atmospheric pressure.
2. In an isobaric process, volume and temperature are directly proportional (Charles's law: $\frac{V_1}{T_1} = \frac{V_2}{T_2}$); as temperature increases during heating, the gas expands.

---

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [adiabatic-process, ideal-gas, poisson-relations]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** For a **reversible adiabatic process** of an ideal gas, state the three Poisson equations connecting $(P, V)$, $(T, V)$, and $(T, P)$ using the heat capacity ratio $\gamma = \frac{C_P}{C_V}$.

**Hint:** These relations combine the First Law ($q = 0$) with ideal gas behavior and adiabatic constraints.

**Solution:**
**Answer:**
1. Pressure-Volume relation: $PV^{\gamma} = \text{constant}$
2. Temperature-Volume relation: $TV^{\gamma - 1} = \text{constant}$
3. Temperature-Pressure relation: $TP^{\frac{1 - \gamma}{\gamma}} = \text{constant}$

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [adiabatic-process, first-law, work]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** Derive the expression for the internal energy change $\Delta U$ and work $w$ during an adiabatic expansion of an ideal gas.

**Hint:** Start with the First Law $\Delta U = q + w$ and set $q = 0$.

**Solution:**
**Answer:**
1. By definition of an adiabatic process, heat exchange is zero: $q = 0$.
2. Substituting $q = 0$ into the First Law ($\Delta U = q + w$) gives:
   $\Delta U = w = n C_{V,m} (T_2 - T_1)$.
3. Since $T_2 < T_1$ during adiabatic expansion, $\Delta U$ is negative, showing the gas cools by performing work at the expense of its own internal energy.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isochoric-process, rigid-vessel]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** What is an **isochoric (isometric) process**, and where does it typically take place?

**Hint:** Think about heating a gas inside a sealed, heavy steel bomb calorimeter or pressure tank.

**Solution:**
**Answer:**
1. An **isochoric process** is one in which the volume of the system remains constant throughout ($V = \text{constant}$, $\Delta V = 0$, $dV = 0$).
2. It typically takes place inside a **closed, rigid vessel** that cannot expand or contract, so pressure and temperature vary while volume is fixed.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isochoric-process, work, internal-energy]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** For an isochoric process, what is the work $w$ performed by the system, and how does heat $q_V$ relate to internal energy change $\Delta U$?

**Hint:** Work depends on volume change $dV$. If volume cannot change, what is $w$?

**Solution:**
**Answer:**
1. Since volume is constant ($dV = 0$), no $P$-$V$ work is done: $w = -\int P\,dV = 0$.
2. By the First Law ($\Delta U = q_V + w$), all heat supplied goes entirely into changing internal energy:
   $q_V = \Delta U = n C_{V,m} \Delta T$.

---

## Card 13
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [cyclic-process, state-functions]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** What is a **cyclic process**, and what is the net change in any state function ($\Delta U$, $\Delta H$, $\Delta S$, etc.) over a complete cycle?

**Hint:** Look at the definition of a cycle where the final state equals the initial state.

**Solution:**
**Answer:**
1. A **cyclic process** is a sequence of thermodynamic steps in which the final state of the system is identical to its initial state.
2. Because state functions depend only on state, the net change in **every state function** over a complete cycle is exactly zero:
   $\Delta U = \Delta H = \Delta S = \Delta G = \Delta P = \Delta V = \Delta T = 0$.

---

## Card 14
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [cyclic-process, first-law, work-heat]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** For a complete cyclic process, how are net heat ($q_{\text{net}}$) and net work ($w_{\text{net}}$) related by the First Law of Thermodynamics? How is $w_{\text{net}}$ represented graphically on a $P$-$V$ diagram?

**Hint:** Apply $\Delta U_{\text{cycle}} = q_{\text{net}} + w_{\text{net}} = 0$.

**Solution:**
**Answer:**
1. Since $\Delta U_{\text{cycle}} = 0$, the First Law yields:
   $q_{\text{net}} = -w_{\text{net}}$.
2. On a $P$-$V$ diagram, a cyclic process forms a closed loop, and the magnitude of the net work equals the **area enclosed by the loop**.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [reversible-vs-irreversible, driving-opposing-force]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** Compare reversible and irreversible processes regarding their driving vs. opposing forces and the validity of $PV = nRT$ during intermediate stages.

**Hint:** Think of a quasi-static change vs. a sudden, finite step.

**Solution:**
**Answer:**
1. **Reversible Process:** The driving force differs from the opposing force by only an infinitesimal amount ($P \approx P_{\text{ext}}$ throughout). The ideal gas equation $PV = nRT$ is valid **at every intermediate stage**.
2. **Irreversible Process:** The driving and opposing forces differ by a finite amount. The system is out of equilibrium during intermediate stages, so $PV = nRT$ is valid **only at the initial and final states**.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [reversible-vs-irreversible, expansion-work]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** During gas **expansion** between the same initial and final volumes, which yields a greater magnitude of work: a reversible path or a single-step irreversible path against constant $P_{\text{ext}}$? Explain why.

**Hint:** Consider the opposing pressure working against the piston throughout expansion.

**Solution:**
**Answer:**
1. The **reversible expansion** yields a greater magnitude of work: $|w_{\text{rev}}| > |w_{\text{irr}}|$.
2. **Reason:** In a reversible expansion, the gas pushes against the maximum possible opposing pressure at every infinitesimal step, extracting the maximum possible work. In a single-step irreversible expansion against a low constant $P_{\text{ext}}$, much less work is done.

---

## Card 17
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [reversible-vs-irreversible, entropy, universe]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** How do reversible and irreversible processes differ in terms of time taken, completion percentage, and the entropy change of the universe ($\Delta S_{\text{universe}}$)?

**Hint:** Are real spontaneous processes in nature reversible or irreversible?

**Solution:**
**Answer:**
1. **Time & Completion:** Reversible processes are ideal constructs taking infinite time and never reaching $100\%$ completion. Irreversible processes take finite time and go to $100\%$ completion.
2. **Entropy:** For a reversible process, $\Delta S_{\text{universe}} = 0$; for all real (irreversible) spontaneous processes, $\Delta S_{\text{universe}} > 0$.

---

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [thermodynamic-equilibrium, conditions]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** What three simultaneous conditions must be satisfied for a system to be in complete **thermodynamic equilibrium**?

**Hint:** Think of equilibrium across thermal, mechanical, and material/chemical dimensions.

**Solution:**
**Answer:**
1. **Thermal Equilibrium:** Uniform temperature throughout, with no net heat transfer.
2. **Mechanical Equilibrium:** Uniform pressure throughout, with no unbalanced forces or net work done within the system.
3. **Material Equilibrium:** Constant chemical composition with no net mass transfer or net chemical reaction.

---

## Card 19
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, isothermal-vs-adiabatic, slope]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** **JEE Trap:** On a $P$-$V$ diagram, which curve is steeper for an ideal gas: an isotherm or an adiabat? Explain why mathematically in terms of slopes.

**Hint:** Recall Boyle's law ($PV = C$) versus Poisson's law ($PV^{\gamma} = C$).

**Solution:**
**Answer:**
1. An **adiabat is steeper** than an isotherm on a $P$-$V$ diagram.
2. **Explanation:** Differentiating $PV = \text{constant}$ gives the isothermal slope: $\left(\frac{dP}{dV}\right)_{\text{iso}} = -\frac{P}{V}$. Differentiating $PV^{\gamma} = \text{constant}$ gives the adiabatic slope: $\left(\frac{dP}{dV}\right)_{\text{ad}} = -\gamma \frac{P}{V}$.
3. Since $\gamma > 1$ for all gases, the adiabatic slope has a greater magnitude by a factor of $\gamma$, making it steeper.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, cyclic-process, first-law]
- **Source:** thermodynamic-processes-and-equilibrium.md

**Front:** A closed system undergoes a cyclic thermodynamic process. Which of the following relations is unconditionally correct regarding net heat ($q_{\text{net}}$) and net work ($w_{\text{net}}$)?

**Hint:** Recall that the net change in internal energy $\Delta U$ over any complete cycle is zero.

**Solution:**
**Answer:**
1. **Correct Answer Relation:** $q_{\text{net}} = -w_{\text{net}}$.
2. **Explanation:** By the First Law of Thermodynamics, $\Delta U_{\text{cycle}} = q_{\text{net}} + w_{\text{net}}$. Because internal energy is a state function returning to its exact starting value in any cycle, $\Delta U_{\text{cycle}} = 0$, which directly leads to $q_{\text{net}} = -w_{\text{net}}$.
