---
deckId: "jee-physics-thermodynamics-molar-heat-capacities-cp-cv-deck-01"
lessonId: "jee-physics-thermodynamics-molar-heat-capacities-cp-cv"
title: "Molar Heat Capacities CP and CV - Part 1"
subject: "Physics"
chapter: "Thermodynamics"
description: "Core definitions, First Law connections, path dependence, and Mayer's relation for C_P and C_V."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [thermodynamics, heat-capacity, basic-concepts]
- **Source:** lesson-notes

**Front:** What is the physical definition of molar heat capacity $C$ of a substance?

**Hint:** Think about the amount of heat required per mole per unit temperature rise.

**Solution:**
**Answer:** Molar heat capacity $C$ is defined as the amount of heat required to raise the temperature of $1\text{ mol}$ of a substance by $1\text{ K}$ (or $1^\circ\text{C}$). In differential form, $dQ = nC\,dT$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isochoric-process, molar-heat-capacity, internal-energy]
- **Source:** lesson-notes

**Front:** What is molar heat capacity at constant volume ($C_V$), and how is it related to heat exchanged in an isochoric process?

**Hint:** Consider an isochoric process where volume is fixed.

**Solution:**
**Answer:** 
1. $C_V$ is the molar heat capacity when volume is held constant.
2. Defined as $C_V = \left(\frac{dQ}{n\,dT}\right)_V$.
3. The heat exchanged at constant volume is $(dQ)_V = nC_V\,dT$.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isobaric-process, molar-heat-capacity, work-done]
- **Source:** lesson-notes

**Front:** What is molar heat capacity at constant pressure ($C_P$), and why is it generally greater than $C_V$?

**Hint:** Think about what happens to an expanding gas when heated at constant pressure.

**Solution:**
**Answer:** 
1. $C_P$ is the molar heat capacity when pressure is held constant: $C_P = \left(\frac{dQ}{n\,dT}\right)_P$.
2. $(dQ)_P = nC_P\,dT$.
3. It exceeds $C_V$ because part of the supplied heat is used to perform expansion work against external pressure.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [first-law, internal-energy, ideal-gas]
- **Source:** lesson-notes

**Front:** State the fundamental relation for the change in internal energy $dU$ of an ideal gas in terms of $C_V$, and explain its scope of applicability.

**Hint:** Apply the First Law to a constant volume process.

**Solution:**
**Answer:** 
1. Formula: $dU = nC_V\,dT$.
2. Scope: Applicable to **all processes** (isobaric, isothermal, adiabatic, or arbitrary) because internal energy of an ideal gas depends solely on temperature.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [mayers-relation, first-law, thermodynamic-relations]
- **Source:** lesson-notes

**Front:** Outline the step-by-step derivation of Mayer's relation ($C_P - C_V = R$) starting from the First Law of Thermodynamics.

**Hint:** Write down $(dQ)_P = dU + dW$ and substitute $dW = P\,dV$.

**Solution:**
**Answer:** 
1. First Law at constant pressure: $(dQ)_P = dU + dW \implies nC_P\,dT = nC_V\,dT + P\,dV$.
2. Ideal gas law differential: For $n$ moles at constant $P$, $P\,dV = nR\,dT$.
3. Substitute $P\,dV$: $nC_P\,dT = nC_V\,dT + nR\,dT$.
4. Divide by $n\,dT$ to get $C_P - C_V = R$.

---

## Card 6
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [units, mechanical-equivalent-of-heat, mayers-relation]
- **Source:** lesson-notes

**Front:** What modification must be made to Mayer's relation when $C_P$ and $C_V$ are expressed in calories ($\text{cal/mol/K}$) while $R$ is in Joules ($\text{J/mol/K}$)?

**Hint:** Recall the mechanical equivalent of heat $J$.

**Solution:**
**Answer:** 
1. Calories measure heat energy, while $R$ is in Joules.
2. Convert joules to calories using $J = 4.18\text{ J/cal}$.
3. Correct relation: $C_P - C_V = \frac{R}{J}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [adiabatic-exponent, specific-heat-ratio]
- **Source:** lesson-notes

**Front:** Define the adiabatic exponent $\gamma$ and express $C_V$ and $C_P$ purely in terms of $R$ and $\gamma$.

**Hint:** Use $\gamma = \frac{C_P}{C_V}$ alongside $C_P - C_V = R$.

**Solution:**
**Answer:** 
1. Definition: $\gamma = \frac{C_P}{C_V}$.
2. Substituting $C_P = \gamma C_V$ into $C_P - C_V = R$ gives $C_V = \frac{R}{\gamma - 1}$.
3. Consequently, $C_P = \frac{\gamma R}{\gamma - 1}$.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [monoatomic-gas, degrees-of-freedom, heat-capacities]
- **Source:** lesson-notes

**Front:** For a monoatomic ideal gas, what are the values of degrees of freedom ($f$), $C_V$, $C_P$, and $\gamma$?

**Hint:** Monoatomic gases have only translational degrees of freedom.

**Solution:**
**Answer:** 
1. Degrees of freedom: $f = 3$ (translational).
2. $C_V = \frac{3R}{2}$.
3. $C_P = \frac{5R}{2}$.
4. $\gamma = \frac{5}{3} \approx 1.67$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [diatomic-gas, degrees-of-freedom, heat-capacities]
- **Source:** lesson-notes

**Front:** For a diatomic gas at ordinary temperatures, what are the values of $f$, $C_V$, $C_P$, and $\gamma$?

**Hint:** Consider translational and rotational degrees of freedom.

**Solution:**
**Answer:** 
1. Degrees of freedom: $f = 5$ ($3$ translational + $2$ rotational).
2. $C_V = \frac{5R}{2}$.
3. $C_P = \frac{7R}{2}$.
4. $\gamma = \frac{7}{5} = 1.4$.

---

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** [diatomic-gas, high-temperature, vibrational-modes]
- **Source:** lesson-notes

**Front:** How do the heat capacities ($C_V$, $C_P$) and $\gamma$ of a diatomic gas change at very high temperatures, and why?

**Hint:** Vibrational degrees of freedom become active at high temperatures.

**Solution:**
**Answer:** 
1. At high temperatures, $2$ vibrational degrees of freedom are activated, making total $f = 7$ ($3$ translational + $2$ rotational + $2$ vibrational).
2. $C_V = \frac{7R}{2}$ and $C_P = \frac{9R}{2}$.
3. $\gamma = \frac{9}{7} \approx 1.29$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [path-dependence, p-v-diagram, heat-capacity]
- **Source:** lesson-notes

**Front:** Two paths on a $P$-$V$ diagram connect the same initial state $i$ and final state $f$ with $T_f > T_i$. Path 1 lies entirely above Path 2. How do their molar heat capacities $C_1$ and $C_2$ compare?

**Hint:** Compare the work done $W_1$ and $W_2$ under the paths using the First Law.

**Solution:**
**Answer:** 
1. $\Delta U$ and $\Delta T$ are identical for both paths.
2. Since Path 1 is higher, area under Path 1 is larger $\implies W_1 > W_2$.
3. By $\Delta Q = \Delta U + W$, $\Delta Q_1 > \Delta Q_2 \implies C_1 > C_2$.

---

## Card 12
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [gas-mixtures, equivalent-cv, equivalent-cp]
- **Source:** lesson-notes

**Front:** Write the general formula for the equivalent molar heat capacity at constant volume $(C_V)_{\text{mix}}$ for a mixture of $n_1, n_2, n_3$ moles of ideal gases.

**Hint:** Use the additivity of internal energy and total moles.

**Solution:**
**Answer:** 
1. Total internal energy change is the sum of individual changes.
2. Formula: $(C_V)_{\text{mix}} = \frac{n_1 C_{V1} + n_2 C_{V2} + n_3 C_{V3}}{n_1 + n_2 + n_3}$.
3. Similarly, $(C_P)_{\text{mix}} = \frac{n_1 C_{P1} + n_2 C_{P2} + n_3 C_{P3}}{n_1 + n_2 + n_3}$.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [gas-mixtures, adiabatic-exponent, equivalence]
- **Source:** lesson-notes

**Front:** Derive the mixing formula for the adiabatic exponent $\gamma_{\text{mix}}$ of a gas mixture containing $n_1, n_2, n_3$ moles.

**Hint:** Substitute $C_{Vi} = \frac{R}{\gamma_i - 1}$ into the mixture equation for $(C_V)_{\text{mix}}$.

**Solution:**
**Answer:** 
1. Equating total heat at constant volume: $(n_1 + n_2 + n_3)\frac{R}{\gamma_{\text{mix}} - 1} = \frac{n_1 R}{\gamma_1 - 1} + \frac{n_2 R}{\gamma_2 - 1} + \frac{n_3 R}{\gamma_3 - 1}$.
2. Canceling $R$: $\frac{n_1 + n_2 + n_3}{\gamma_{\text{mix}} - 1} = \sum \frac{n_i}{\gamma_i - 1}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [dissociation, gas-mixture, molar-heat-capacity]
- **Source:** lesson-notes

**Front:** A mixture initially has $1\text{ mol}$ of $\text{N}_2$ and $1\text{ mol}$ of $\text{O}_2$. If $50\%$ of $\text{O}_2$ dissociates into monoatomic oxygen ($\text{O}$), what are the mole counts of each component in the final mixture?

**Hint:** Track dissociation of diatomic molecules into atoms.

**Solution:**
**Answer:** 
1. $\text{N}_2$ remains untouched: $n(\text{N}_2) = 1\text{ mol}$ (diatomic, $f = 5$).
2. $\text{O}_2$ dissociates by $50\%$: remaining $\text{O}_2 = 0.5\text{ mol}$ (diatomic, $f = 5$).
3. Dissociated $\text{O}$ atoms produced = $2 \times 0.5 = 1\text{ mol}$ (monoatomic, $f = 3$).

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [equipartition-theorem, degrees-of-freedom, heat-capacity]
- **Source:** lesson-notes

**Front:** Using the Equipartition of Energy theorem, show how $C_V$ and $C_P$ are determined from the number of degrees of freedom $f$.

**Hint:** Total internal energy for $n$ moles is $U = n\left(\frac{fR}{2}\right)T$.

**Solution:**
**Answer:** 
1. Energy per mole per degree of freedom is $\frac{1}{2}RT$, so $U = n\frac{f}{2}RT$.
2. Differentiating with respect to $T$: $C_V = \frac{1}{n}\frac{dU}{dT} = \frac{fR}{2}$.
3. Using Mayer's relation: $C_P = C_V + R = \left(\frac{f}{2} + 1\right)R$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, temperature-dependence, degrees-of-freedom]
- **Source:** lesson-notes

**Front:** A student assumes a diatomic gas always has $f = 5$ at any temperature. Why is this a trap in advanced problems?

**Hint:** Think about vibrational modes at high temperatures.

**Solution:**
**Answer:** 
1. Trap: Neglecting temperature regimes.
2. At room/ordinary temperatures, $f = 5$ ($3$ translational + $2$ rotational).
3. At high temperatures ($T > 1000\text{ K}$), $2$ vibrational modes become active, making $f = 7$.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [isobaric-vs-isochoric, heat-transfer, piston-expansion]
- **Asset:** assets/heating-cp-cv.webp
- **Source:** lesson-notes

**Front:** *(Referencing assets/heating-cp-cv.webp)* Explain why heating a gas to the same final temperature requires more heat at constant pressure than at constant volume.

**Hint:** Relate heat supplied to internal energy change and work done.

**Solution:**
**Answer:** 
1. At constant volume, $Q_V = \Delta U$ (all heat increases temperature and internal energy).
2. At constant pressure, $Q_P = \Delta U + W$ (heat must both increase internal energy and supply energy for mechanical piston expansion work).
3. Therefore, $Q_P > Q_V$, implying $C_P > C_V$.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, adiabatic-exponent, calculation]
- **Source:** lesson-notes

**Front:** An ideal gas has $\gamma = \frac{7}{5}$. Calculate its molar heat capacity at constant pressure $C_P$.

**Hint:** Use $C_P = \frac{\gamma R}{\gamma - 1}$.

**Solution:**
**Answer:** 
1. Formula: $C_P = \frac{\gamma R}{\gamma - 1}$.
2. Substitute $\gamma = \frac{7}{5}$: $C_P = \frac{(7/5)R}{(7/5) - 1} = \frac{(7/5)R}{2/5}$.
3. Result: $C_P = \frac{7R}{2}$.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [path-dependence, thermodynamic-process, molar-heat-capacity]
- **Source:** lesson-notes

**Front:** Why does molar heat capacity $C$ have an infinite number of possible values depending on the thermodynamic process?

**Hint:** Consider how heat $Q$ and work $W$ vary along different paths between the same states.

**Solution:**
**Answer:** 
1. Heat $Q$ and work $W$ are path functions, not state functions.
2. Depending on how pressure and volume vary during heating (e.g., polytropic, adiabatic, isothermal), the ratio $\frac{dQ}{n\,dT}$ can take any value from $-\infty$ to $+\infty$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mixture-adiabatic-exponent, practice-mcq]
- **Source:** lesson-notes

**Front:** A mixture contains $2\text{ mol}$ of monoatomic gas ($\gamma_1 = \frac{5}{3}$) and $3\text{ mol}$ of diatomic gas ($\gamma_2 = \frac{7}{5}$). What is $\gamma_{\text{mix}}$?

**Hint:** Use $\frac{n_1 + n_2}{\gamma_{\text{mix}} - 1} = \frac{n_1}{\gamma_1 - 1} + \frac{n_2}{\gamma_2 - 1}$.

**Solution:**
**Answer:** 
1. Apply mixture formula: $\frac{5}{\gamma_{\text{mix}} - 1} = \frac{2}{(5/3) - 1} + \frac{3}{(7/5) - 1} = 3 + \frac{15}{2} = \frac{21}{2}$.
2. $\gamma_{\text{mix}} - 1 = \frac{10}{21}$.
3. Result: $\gamma_{\text{mix}} = 1 + \frac{10}{21} = \frac{31}{21}$.
