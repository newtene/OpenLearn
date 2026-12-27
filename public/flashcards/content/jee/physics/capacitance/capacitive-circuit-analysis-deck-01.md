---
deckId: "jee-physics-capacitance-capacitive-circuit-analysis-deck-01"
lessonId: "jee-physics-capacitance-capacitive-circuit-analysis"
title: "Capacitive Circuit Analysis, KVL, and Nodal Analysis Deck 1"
subject: "Physics"
chapter: "Capacitance"
description: "Core concepts of capacitive circuit steady state, charging energy balance, work done by batteries, single-loop KVL analysis, nodal charge conservation, and mixed capacitor networks."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [steady-state, capacitor, charge, plates]
- **Source:** capacitive-circuit-analysis.md

**Front:** What condition defines the steady state of a capacitor connected to a DC battery, and where do the charges reside?

**Hint:** Think about what happens to the electric current in the connecting wires after the capacitor is fully charged.

**Solution:**
**Answer:** In steady state, the current in the circuit drops to zero because the potential difference across the capacitor plates ($V_A - V_B = Ed$) equals the battery emf $V$. The charges $+q$ and $-q$ (with $q = CV$) reside exclusively on the inner facing surfaces of the plates, while the outer surfaces carry zero net charge.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [nodal-analysis, isolated-node, charge-conservation]
- **Source:** capacitive-circuit-analysis.md

**Front:** What is an isolated node in a capacitive circuit, and what fundamental conservation law applies to it?

**Hint:** Consider junctions where plates meet without any direct wire connection to a battery terminal.

**Solution:**
**Answer:** An isolated node is a conducting junction where two or more capacitor plates meet with no direct conducting path to a battery terminal. The fundamental law applied here is total charge conservation: the algebraic sum of charges on all plates connected to the isolated node remains constant (zero if the capacitors were initially uncharged).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [equivalent-capacitance, battery, charge-flow]
- **Source:** capacitive-circuit-analysis.md

**Front:** How is the equivalent capacitance $C_{\text{eq}}$ of a complex capacitor network defined in terms of battery measurements?

**Hint:** Think about the total charge drawn from the battery when a voltage $V$ is applied across the network terminals.

**Solution:**
**Answer:** The equivalent capacitance across a pair of terminals is defined as the ratio of the total charge $\Delta q_0$ supplied by the battery to the applied battery voltage $V$: $C_{\text{eq}} = \frac{\Delta q_0}{V}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [steady-state, charge, formula]
- **Source:** capacitive-circuit-analysis.md

**Front:** What is the formula relating the steady-state charge $q$ on a capacitor of capacitance $C$ connected across a potential difference $V$?

**Hint:** This is the fundamental defining relation of linear capacitors.

**Solution:**
**Answer:** The steady-state charge is given by $q = CV$, where $C$ is the capacitance in farads and $V$ is the potential difference across the capacitor plates in volts.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [battery-work, work-done, charging]
- **Source:** capacitive-circuit-analysis.md

**Front:** Write the formula for the work done by a constant-voltage battery of emf $V$ when a total charge $q$ passes through it.

**Hint:** Think of work as potential difference times charge moved through the source.

**Solution:**
**Answer:** The work done by the battery is $W_{\text{batt}} = qV$. When charging an initially uncharged capacitor to final charge $q = CV$, this becomes $W_{\text{batt}} = (CV)V = CV^2$.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [electrostatic-energy, capacitor, stored-energy]
- **Source:** capacitive-circuit-analysis.md

**Front:** What are the three standard expressions for the electrostatic potential energy $U$ stored in a capacitor of capacitance $C$ holding charge $q$ at voltage $V$?

**Hint:** Express $U$ in terms of $(C, V)$, $(q, C)$, and $(q, V)$.

**Solution:**
**Answer:** The stored electrostatic energy can be written as:
1. $U = \frac{1}{2}CV^2$
2. $U = \frac{q^2}{2C}$
3. $U = \frac{1}{2}qV$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [heat-loss, energy-conservation, charging]
- **Source:** capacitive-circuit-analysis.md

**Front:** State the energy balance equation connecting battery work $W_{\text{batt}}$, change in stored electrostatic energy $\Delta U$, and heat dissipated $H$ in a capacitive circuit.

**Hint:** Apply the law of conservation of energy to the charging process.

**Solution:**
**Answer:** The energy balance is given by $W_{\text{batt}} = \Delta U + H$. Consequently, the heat produced is $H = W_{\text{batt}} - \Delta U$. For an initially uncharged capacitor charged by a battery of emf $V$, $H = CV^2 - \frac{1}{2}CV^2 = \frac{1}{2}CV^2$.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [nodal-analysis, node-potential, charge-expression]
- **Source:** capacitive-circuit-analysis.md

**Front:** In a nodal analysis setup where an isolated node $M$ is connected to three capacitors of capacitances $C_1, C_2, C_3$ whose outer plates are held at potentials $V_1, V_2, V_3$, write the general charge conservation equation for node $M$ at potential $x$ (assuming initially uncharged capacitors).

**Hint:** Sum the charges on all plates meeting at node $M$ and set their sum to zero.

**Solution:**
**Answer:** Assuming plates connected to node $M$ face outward potentials $V_1, V_2, V_3$, the charge conservation equation is:
$$C_1(x - V_1) + C_2(x - V_2) + C_3(x - V_3) = 0$$
Solving this linear equation yields the node potential $x$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [heat-dissipation, charging, derivation]
- **Source:** capacitive-circuit-analysis.md

**Front:** Outline the derivation proving that exactly 50% of the energy supplied by a battery is dissipated as heat when an initially uncharged capacitor is charged to voltage $V$.

**Hint:** Compare battery work $W_{\text{batt}} = CV^2$ with final stored energy $U_f = \frac{1}{2}CV^2$.

**Solution:**
**Answer:** 
1. Battery work: $W_{\text{batt}} = qV = (CV)V = CV^2$.
2. Final stored electrostatic energy: $U_f = \frac{1}{2}CV^2$.
3. By conservation of energy, $W_{\text{batt}} = U_f + H$, so heat $H = CV^2 - \frac{1}{2}CV^2 = \frac{1}{2}CV^2$.
4. Ratio of heat to battery work is $\frac{\frac{1}{2}CV^2}{CV^2} = \frac{1}{2}$ (exactly 50%).

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [kvl-loop, single-loop, charge-flow]
- **Source:** capacitive-circuit-analysis.md

**Front:** Explain the steps of the KVL (Charge Flow) method for analyzing a single-loop circuit containing initially charged capacitors and batteries.

**Hint:** Define the loop charge variable $q$, update plate charges, and apply Kirchhoff's Voltage Law.

**Solution:**
**Answer:** 
1. Write initial charge magnitudes and polarities for every capacitor.
2. Assume a circulating loop charge $q$ after the switch closes, and update the charge on each capacitor plate by adding or subtracting $q$.
3. Traverse the closed loop starting at any reference point, adding potential changes ($\pm E$ for batteries, $\pm \frac{Q}{C}$ for capacitors).
4. Set the algebraic sum of potential changes equal to zero and solve for $q$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [reconnection, battery-work, charge-redistribution]
- **Source:** capacitive-circuit-analysis.md

**Front:** A $200\ \mu\text{F}$ capacitor charged to $20\text{ V}$ is connected across a $10\text{ V}$ battery (matching polarities). Is work done *by* or *on* the battery, and what is its magnitude?

**Hint:** Determine whether charge flows out of or into the positive terminal of the $10\text{ V}$ battery.

**Solution:**
**Answer:** 
1. Initial charge $Q_1 = 4000\ \mu\text{C}$; final charge $Q_2 = 2000\ \mu\text{C}$.
2. Charge flowing into the positive terminal of the $10\text{ V}$ battery is $\Delta q = 2000\ \mu\text{C}$.
3. Because positive charge enters the positive terminal, work is done *on* the battery: $W_{\text{batt}} = -\Delta q \cdot V = -(2000 \times 10^{-6}\text{ C})(10\text{ V}) = -20\text{ mJ}$ (magnitude is $20\text{ mJ}$).

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [nodal-analysis, parallel-series, equivalent-capacitance]
- **Source:** capacitive-circuit-analysis.md

**Front:** Two uncharged capacitors $4\ \mu\text{F}$ and $3\ \mu\text{F}$ in parallel are connected in series with a $5\ \mu\text{F}$ capacitor across a $20\text{ V}$ battery. What is the node potential $x$ of the isolated junction between them?

**Hint:** Set up charge conservation at node $M$ with $V_B = 0\text{ V}$ and $V_A = 20\text{ V}$.

**Solution:**
**Answer:** 
1. Charges: $q_1 = 4(20 - x)$, $q_2 = 3(20 - x)$, and $q_3 = 5x$.
2. Node equation: $q_3 - q_1 - q_2 = 0 \implies 5x - 4(20 - x) - 3(20 - x) = 0$.
3. Simplifying: $12x = 140 \implies x = \frac{35}{3}\text{ V}$.

---

## Card 13
- **Type:** application
- **Difficulty:** hard
- **Tags:** [single-loop, kvl, charged-capacitors]
- **Source:** capacitive-circuit-analysis.md

**Front:** In a single loop, a $4\ \mu\text{F}$ capacitor (initial charge $80\ \mu\text{C}$) and an $8\ \mu\text{F}$ capacitor (initial charge $40\ \mu\text{C}$) are connected with two batteries ($10\text{ V}$ and $20\text{ V}$). The KVL equation for anticlockwise flow $q$ is $10 - \frac{40 + q}{8} + \frac{80 - q}{4} = 0$. Find the final steady-state charge on the $4\ \mu\text{F}$ capacitor.

**Hint:** Solve for $q$ from the linear KVL equation, then compute $80 - q$.

**Solution:**
**Answer:** 
1. Multiply KVL by 8: $80 - (40 + q) + 2(80 - q) = 0 \implies 200 - 3q = 0 \implies q = \frac{200}{3}\ \mu\text{C}$.
2. Final charge on $4\ \mu\text{F}$ capacitor: $80 - \frac{200}{3} = \frac{40}{3}\ \mu\text{C}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [nodal-analysis, multi-capacitor, node-potential]
- **Source:** capacitive-circuit-analysis.md

**Front:** Three uncharged capacitors $1\ \mu\text{F}$, $2\ \mu\text{F}$, and $2\ \mu\text{F}$ meet at an isolated central node $E$. Their outer plates are at potentials $+10\text{ V}$, $+30\text{ V}$, and $-25\text{ V}$ respectively. Find the potential $x$ of node $E$.

**Hint:** Write the sum of charges leaving node $E$ equal to zero.

**Solution:**
**Answer:** 
1. Charge conservation at node $E$: $(x - 10)(1) + (x - 30)(2) + (x + 25)(2) = 0$.
2. Expand and collect terms: $x - 10 + 2x - 60 + 2x + 50 = 0 \implies 5x - 20 = 0 \implies 5x = 20 \implies x = 4\text{ V}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [charging-states, uncharged-vs-charged, energy-loss]
- **Source:** capacitive-circuit-analysis.md

**Front:** Compare the heat loss behavior when charging an initially *uncharged* capacitor versus reconnecting an initially *charged* capacitor across a different battery.

**Hint:** Think about whether the 50% energy loss rule applies universally.

**Solution:**
**Answer:** 
1. **Initially uncharged:** Exactly 50% of the energy supplied by the battery is stored as electrostatic energy, and exactly 50% is dissipated as heat ($H = \frac{1}{2}CV^2$).
2. **Initially charged:** The 50% rule does *not* apply. Heat must be calculated via energy conservation: $H = W_{\text{batt}} - \Delta U$, where $W_{\text{batt}}$ and $\Delta U$ can be positive, negative, or zero depending on initial and final voltages.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [kvl-vs-nodal, circuit-methods, comparison]
- **Source:** capacitive-circuit-analysis.md

**Front:** Contrast Kirchhoff's Voltage Law (KVL) and Nodal Analysis when applied to capacitive circuits: when is each method preferred?

**Hint:** Consider single-loop circuits versus multi-branch networks with multiple nodes.

**Solution:**
**Answer:** 
1. **KVL (Charge Flow Method):** Best suited for single-loop circuits containing initially charged capacitors, batteries, and switches where loop charge circulation can be easily tracked.
2. **Nodal Analysis:** Best suited for mixed networks (series-parallel combinations) and multi-node circuits with isolated junctions where enforcing charge conservation at nodes is more systematic than tracing loops.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [battery-work, sign-convention, common-mistake]
- **Source:** capacitive-circuit-analysis.md

**Front:** What is the most common trap regarding the sign of battery work $W_{\text{batt}}$ when a capacitor discharges into a battery?

**Hint:** Check what happens when positive charge enters the positive terminal of a source.

**Solution:**
**Answer:** Assuming $W_{\text{batt}} = +\Delta q \cdot V$ universally. When a higher-voltage capacitor discharges into a lower-voltage battery, positive charge enters the positive terminal (charging the battery), so work is done *on* the battery and $W_{\text{batt}} = -\Delta q \cdot V$. Ignoring this sign error leads to completely incorrect heat calculations.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [isolated-node, battery-connection, common-mistake]
- **Source:** capacitive-circuit-analysis.md

**Front:** Why is it a conceptual error to apply nodal charge conservation ($\sum q = 0$) at a circuit junction that is directly connected to a battery terminal?

**Hint:** Think about whether a junction connected to a battery is electrically isolated or has an external charge reservoir.

**Solution:**
**Answer:** Charge conservation ($\sum q = 0$) applies *only* to isolated nodes (islands of capacitor plates with no conducting path to a battery). A junction directly connected to a battery terminal is fed by the battery's charge reservoir, so its charge is not conserved independently.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [parallel-plate, schematic, electric-field]
- **Source:** capacitive-circuit-analysis.md

**Asset:** assets/parallel-plate-capacitor.webp

**Front:** Referring to the schematic of a parallel-plate capacitor, what physical quantities determine the electric field $E$ and potential difference $V$ between the plates in steady state?

**Hint:** Look at plate separation and surface charge density.

**Solution:**
**Answer:** In steady state, the uniform electric field $E$ between plates of area $A$ carrying charge $q$ is $E = \frac{q}{\varepsilon_0 A}$, and the potential difference across separation $d$ is $V = Ed = \frac{qd}{\varepsilon_0 A}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, nodal-analysis, steady-state]
- **Source:** capacitive-circuit-analysis.quiz.json

**Front:** Three initially uncharged capacitors ($1\ \mu\text{F}$, $2\ \mu\text{F}$, $2\ \mu\text{F}$) meet at an isolated central node $E$. Their outer fixed potentials are $+10\text{ V}$, $+30\text{ V}$, and $-25\text{ V}$. What is the resulting steady-state charge on the $1\ \mu\text{F}$ capacitor?

**Hint:** Find the node potential $x$ first using nodal charge conservation, then compute $Q = C|x - V_{\text{outer}}|$.

**Solution:**
**Answer:** 
1. Nodal equation: $(x - 10)(1) + (x - 30)(2) + (x + 25)(2) = 0 \implies 5x = 20 \implies x = 4\text{ V}$.
2. Charge on $1\ \mu\text{F}$ capacitor: $Q = (10 - 4)(1)\ \mu\text{F}\cdot\text{V} = 6\ \mu\text{C}$.
