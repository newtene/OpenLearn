---
deckId: "jee-physics-thermodynamics-polytropic-and-general-processes-deck-01"
lessonId: "jee-physics-thermodynamics-polytropic-and-general-processes"
title: "Polytropic and General Processes Deck 1"
subject: "Physics"
chapter: "Thermodynamics"
description: "Core concepts, definitions, special cases, and foundational work formulas of polytropic and general thermodynamic processes."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [polytropic-process, thermodynamics, definitions]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What is a polytropic process in thermodynamics, and what mathematical equation defines it?
**Hint:** Think of a power-law relationship between pressure and volume that generalizes standard gas processes.
**Solution:**
**Answer:** A polytropic process is any quasi-static process of an ideal gas obeying the power-law relation:
$$PV^x = K$$
where $P$ is pressure, $V$ is volume, $K$ is a constant, and $x$ is the polytropic constant (or polytropic index).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [polytropic-process, special-cases, formulas]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What value of the polytropic index $x$ corresponds to an isobaric (constant pressure) process?
**Hint:** Look at the exponent of $V$ when pressure is independent of volume.
**Solution:**
**Answer:** $x = 0$. Substituting $x = 0$ into $PV^x = K$ yields $P V^0 = P = \text{constant}$.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [polytropic-process, special-cases, formulas]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What value of the polytropic index $x$ corresponds to an isothermal (constant temperature) process for an ideal gas?
**Hint:** Apply the ideal gas law $PV = nRT$ when $T$ is constant.
**Solution:**
**Answer:** $x = 1$. Substituting $x = 1$ into $PV^x = K$ gives $PV = \text{constant}$, which for an ideal gas means $nRT = \text{constant}$ (constant temperature).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [adiabatic-process, polytropic-process, formulas]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What polytropic index $x$ describes a reversible adiabatic process for an ideal gas with adiabatic exponent $\gamma$?
**Hint:** Recall the Poisson relation for adiabatic gas transformations ($dQ = 0$).
**Solution:**
**Answer:** $x = \gamma$. The adiabatic relation is $PV^\gamma = \text{constant}$, directly matching the polytropic form with $x = \gamma$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isochoric-process, polytropic-process, formulas]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What polytropic index $x$ represents an isochoric (constant volume) process, and how is it derived from $PV^x = K$?
**Hint:** Raise both sides of the polytropic equation to the power $1/x$ and take the limit as $x \to \infty$.
**Solution:**
**Answer:** $x = \infty$. Raising $PV^x = K$ to $1/x$ gives $P^{1/x} V = K^{1/x}$. As $x \to \infty$, $1/x \to 0$, yielding $P^0 V = V = \text{constant}$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [work-done, polytropic-process, derivations]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Derive the formula for work done $\Delta W$ in a polytropic process when $x \neq 1$, starting from $\int P \, dV$.
**Hint:** Substitute $P = K V^{-x}$ into the boundary work integral and use $K = P_1 V_1^x = P_2 V_2^x$.
**Solution:**
**Answer:** 
1. Integrate $P = K V^{-x}$ from $V_1$ to $V_2$: 
   $$\Delta W = \int_{V_1}^{V_2} K V^{-x} \, dV = \frac{K V_2^{1-x} - K V_1^{1-x}}{1-x}$$
2. Substitute $K = P_2 V_2^x$ in the first term and $K = P_1 V_1^x$ in the second term:
   $$\Delta W = \frac{P_2 V_2 - P_1 V_1}{1 - x} = \frac{P_1 V_1 - P_2 V_2}{x - 1}$$

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [work-done, polytropic-process, temperature]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Express the work done $\Delta W$ in a polytropic process ($x \neq 1$) in terms of moles $n$, gas constant $R$, and initial/final temperatures $T_1$ and $T_2$.
**Hint:** Use the ideal gas law $PV = nRT$ to replace pressure-volume products.
**Solution:**
**Answer:** 
$$\Delta W = \frac{nR(T_1 - T_2)}{x - 1} = \frac{nR(T_2 - T_1)}{1 - x}$$

---

## Card 8
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [work-done, polytropic-process, common-mistakes]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Why fails the standard polytropic work formula $\Delta W = \frac{P_1 V_1 - P_2 V_2}{x - 1}$ when $x = 1$, and what formula must be used instead?
**Hint:** Look at the denominator of the power-rule integral when $x = 1$.
**Solution:**
**Answer:** 
1. The denominator becomes $1 - 1 = 0$, leading to undefined $\frac{0}{0}$. 
2. For $x = 1$ (isothermal process), the integral $\int \frac{K}{V} \, dV$ yields a logarithmic expression: 
   $$\Delta W = nRT \ln\left(\frac{V_2}{V_1}\right) = P_1 V_1 \ln\left(\frac{P_1}{P_2}\right)$$

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [work-done, polytropic-process, calculation]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Two moles of an ideal gas undergo a polytropic process $PV^3 = \text{constant}$ where temperature changes from $300\text{ K}$ to $400\text{ K}$. Calculate the work done $\Delta W$.
**Hint:** Apply $\Delta W = \frac{nR(T_1 - T_2)}{x - 1}$ with $n = 2$, $x = 3$.
**Solution:**
**Answer:** 
1. Substitute values into the temperature-work formula:
   $$\Delta W = \frac{2R(300 - 400)}{3 - 1} = \frac{-200R}{2} = -100R$$
2. The work done is $-100R$ (indicating $100R$ of work is done *on* the gas).

---

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [molar-heat-capacity, thermodynamics, definitions]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What is the physical meaning of molar heat capacity $C$ in an arbitrary thermodynamic process, as opposed to $C_V$ or $C_P$?
**Hint:** Relate heat added $dQ$ to moles $n$ and temperature change $dT$ during any valid path.
**Solution:**
**Answer:** Molar heat capacity $C$ in any process is defined as $C = \frac{1}{n} \frac{dQ}{dT}$. Unlike $C_V$ or $C_P$ which correspond to fixed isochoric or isobaric constraints, $C$ depends entirely on the specific path (or constraints) the gas follows in the $P$-$V$-$T$ space.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [molar-heat-capacity, first-law, derivations]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Derive the master relation for molar heat capacity $C = C_V + \frac{P \, dV}{n \, dT}$ using the First Law of Thermodynamics.
**Hint:** Write $dQ = dU + dW$, substitute $dQ = nC \, dT$, $dU = nC_V \, dT$, and $dW = P \, dV$, then divide by $n \, dT$.
**Solution:**
**Answer:** 
1. First Law: $dQ = dU + dW \implies nC \, dT = nC_V \, dT + P \, dV$.
2. Divide by $n \, dT$:
   $$C = C_V + \frac{P \, dV}{n \, dT}$$
3. Using $PV = nRT$, this can also be written as $C = C_V + \frac{RT}{V}\frac{dV}{dT}$.

---

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [molar-heat-capacity, polytropic-process, derivations]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Derive the molar heat capacity formula for a polytropic process: $C = C_V + \frac{R}{1 - x}$.
**Hint:** Differentiate $PV^x = K$ and combine with the differentiated ideal gas law $P \, dV + V \, dP = nR \, dT$.
**Solution:**
**Answer:** 
1. Differentiating $PV^x = K$ gives $V \, dP + xP \, dV = 0 \implies V \, dP = -xP \, dV$.
2. Differentiating $PV = nRT$ gives $P \, dV + V \, dP = nR \, dT$. Substituting $V \, dP$:
   $$P \, dV - xP \, dV = nR \, dT \implies \frac{P \, dV}{n \, dT} = \frac{R}{1 - x}$$
3. Substituting into $C = C_V + \frac{P \, dV}{n \, dT}$ yields $C = C_V + \frac{R}{1 - x}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [molar-heat-capacity, special-cases, comparison]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** What are the molar heat capacities $C$ for (a) isochoric, (b) isobaric, (c) adiabatic, and (d) isothermal polytropic processes?
**Hint:** Evaluate $C = C_V + \frac{R}{1 - x}$ for $x = \infty, 0, \gamma, 1$.
**Solution:**
**Answer:** 
(a) Isochoric ($x = \infty$): $C = C_V$.
(b) Isobaric ($x = 0$): $C = C_V + R = C_P$.
(c) Adiabatic ($x = \gamma$): $C = C_V + \frac{R}{1 - \gamma} = 0$.
(d) Isothermal ($x = 1$): $C \to \infty$.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** [molar-heat-capacity, calculation, polytropic-process]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Calculate the molar heat capacity $C$ of a monoatomic ideal gas ($C_V = \frac{3}{2}R$) undergoing a polytropic process $PV^2 = \text{constant}$.
**Hint:** Identify $x = 2$ and apply $C = C_V + \frac{R}{1 - x}$.
**Solution:**
**Answer:** 
1. Here $x = 2$ and $C_V = 1.5R$.
2. Substitute into $C = 1.5R + \frac{R}{1 - 2} = 1.5R - R = 0.5R$ (or $\frac{R}{2}$).

---

## Card 15
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [graphs, polytropic-process, p-v-diagram]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** On a $P$-$V$ diagram, how do isotherms and adiabats compare in steepness at any given intersection point?
**Hint:** Compare the slopes $\frac{dP}{dV}$ for $PV = \text{constant}$ ($x=1$) versus $PV^\gamma = \text{constant}$ ($x=\gamma > 1$).
**Solution:**
**Answer:** 
1. Isotherm slope: $\frac{dP}{dV} = -\frac{P}{V}$.
2. Adiabat slope: $\frac{dP}{dV} = -\gamma \frac{P}{V}$.
3. Since $\gamma > 1$ for all gases, an adiabat is steeper than an isotherm by a factor of $\gamma$ at any intersection point on a $P$-$V$ diagram.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [molar-heat-capacity, common-mistakes, polytropic-process]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** Can a polytropic process have a negative molar heat capacity? Give an example if possible.
**Hint:** Check what happens to $C = C_V + \frac{R}{1 - x}$ when $1 < x < \gamma$ for a monoatomic gas.
**Solution:**
**Answer:** 
1. Yes. For a monoatomic gas ($\gamma = \frac{5}{3}$), if $x = 2$, then $C = \frac{3}{2}R + \frac{R}{1-2} = 0.5R > 0$. 
2. However, if $x = 1.5$, then $C = 1.5R + \frac{R}{1 - 1.5} = 1.5R - 2R = -0.5R < 0$. A negative heat capacity means heat is removed from the gas even though its temperature rises (because expansion work exceeds heat input).

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [polytropic-process, ideal-gas, equations]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** A gas obeys the polytropic relation $P^2 V^3 = \text{constant}$. What is the polytropic index $x$ for this process?
**Hint:** Rewrite $P^2 V^3 = K$ into the standard form $PV^x = K'$ by taking the square root of both sides.
**Solution:**
**Answer:** 
1. Take the square root of $P^2 V^3 = K$:
   $$P V^{3/2} = K^{1/2} = \text{constant}$$
2. Comparing with $PV^x = \text{constant}$, the polytropic index is $x = \frac{3}{2}$ (or $1.5$).

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [work-done, isothermal, adiabatic, comparison]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** For the same initial state and the same expansion volume ($V_2 > V_1$), compare the work done in an isothermal expansion versus an adiabatic expansion. Which yields more work?
**Hint:** Think about the pressure drop during expansion: pressure drops faster in adiabatic due to temperature falling.
**Solution:**
**Answer:** 
1. Isothermal work: $W_{\text{iso}} = nRT \ln(V_2/V_1)$.
2. Adiabatic work: $W_{\text{ad}} = \frac{P_1 V_1 - P_2 V_2}{\gamma - 1}$, where $P_2 < P_{\text{iso}, 2}$ because temperature drops ($T_2 < T_1$).
3. Therefore, isothermal expansion yields **more work** than adiabatic expansion for the same final volume.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [polytropic-process, quiz-rephrase, practice]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** If a diatomic ideal gas ($C_V = \frac{5}{2}R$) undergoes a polytropic expansion with $x = 3$, what is its molar heat capacity?
**Hint:** Use $C = C_V + \frac{R}{1 - x}$ with $C_V = 2.5R$ and $x = 3$.
**Solution:**
**Answer:** 
1. Formula: $C = C_V + \frac{R}{1 - x}$
2. Calculation: $C = \frac{5}{2}R + \frac{R}{1 - 3} = \frac{5}{2}R - \frac{1}{2}R = 2R$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [polytropic-process, temperature-volume, practice]
- **Source:** Polytropic and General Thermodynamic Processes

**Front:** An ideal gas expands polytropically such that $TV^{\alpha} = \text{constant}$. What is the polytropic index $x$ in terms of $\alpha$?
**Hint:** Use the ideal gas law $P = \frac{nRT}{V}$ to substitute $T$ into $PV^x = \text{constant}$ or relate $TV^{x-1} = \text{constant}$.
**Solution:**
**Answer:** 
1. From $PV = nRT$, substitute $T \propto PV$: 
   $$(PV) V^\alpha = \text{constant} \implies P V^{\alpha + 1} = \text{constant}$$
2. Comparing with $PV^x = \text{constant}$, the polytropic index is $x = \alpha + 1$.
