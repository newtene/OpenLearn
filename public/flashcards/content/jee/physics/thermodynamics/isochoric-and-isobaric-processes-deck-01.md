---
deckId: "jee-physics-thermodynamics-isochoric-and-isobaric-processes-deck-01"
lessonId: "jee-physics-thermodynamics-isochoric-and-isobaric-processes"
title: "Isochoric and Isobaric Processes Flashcards"
subject: "Physics"
chapter: "Thermodynamics"
description: "High-yield flashcards covering definitions, work, internal energy, heat capacities, graphs, and multi-step problems for isochoric and isobaric thermodynamic processes."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isochoric, definition, thermodynamics]
- **Source:** lesson notes section "Isochoric Process"

**Front:** What is an isochoric thermodynamic process, and what is its defining mathematical condition?

**Hint:** Think about rigid containers where volume cannot change.

**Solution:**
**Answer:** An isochoric process is a thermodynamic process in which the volume of the system remains constant throughout ($V = \text{constant}$). Mathematically, the infinitesimal change in volume is zero ($dV = 0$).

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [isochoric, work-done, thermodynamics]
- **Source:** lesson notes section "Work Done, Heat, and Internal Energy"

**Front:** Why is the mechanical work done by a gas in an isochoric process always equal to zero?

**Hint:** Recall the integral formula for work involving $P$ and $dV$.

**Solution:**
**Answer:** Work done is defined as $\Delta W = \int P\,dV$. Because the volume is constant in an isochoric process, $dV = 0$, making the integral evaluate to $\Delta W = 0$. The gas neither expands nor compresses.

---

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [isochoric, first-law, internal-energy]
- **Source:** lesson notes section "Work Done, Heat, and Internal Energy"

**Front:** According to the First Law of Thermodynamics, how does the heat added ($\Delta Q$) relate to the internal energy change ($\Delta U$) in an isochoric process?

**Hint:** Apply $\Delta Q = \Delta U + \Delta W$ with $\Delta W = 0$.

**Solution:**
**Answer:** Since $\Delta W = 0$, the First Law simplifies to $\Delta Q = \Delta U$. All heat supplied to or removed from the gas goes entirely into changing its internal energy ($n C_V \Delta T$).

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [molar-heat-capacity, isochoric, cv]
- **Source:** lesson notes section "Molar Heat Capacity in an Isochoric Process"

**Front:** What is the molar heat capacity of an ideal gas in an isochoric process, and how is it expressed in terms of the universal gas constant $R$ and adiabatic index $\gamma$?

**Hint:** Recall that $dQ = n C_V dT$ and relate $C_V$ to degrees of freedom or $\gamma$.

**Solution:**
**Answer:** The molar heat capacity at constant volume is $C_V$. In terms of $R$ and $\gamma$, it is given by:
$$
C_V = \frac{R}{\gamma - 1}
$$

---

## Card 5
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [isochoric, pv-diagram, graphs]
- **Source:** lesson notes section "Graphical Plots for an Isochoric Process"

**Asset:** assets/isochoric-pv-diagram.webp
- **Front:** How does an isochoric process appear on a $P$-$V$ diagram, and what does its vertical orientation signify?

**Hint:** Consider the horizontal axis representing volume $V$.

**Solution:**
**Answer:** On a $P$-$V$ diagram, an isochoric process appears as a vertical straight line parallel to the pressure axis. The vertical orientation signifies that volume remains fixed ($V = \text{constant}$) while pressure changes, and zero width means zero area under the curve ($\Delta W = 0$).

---

## Card 6
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [isochoric, pt-diagram, ideal-gas-law]
- **Source:** lesson notes section "Graphical Plots for an Isochoric Process"

**Front:** When plotted on a $P$-$T$ diagram, what path does an isochoric process follow, and what does its slope represent?

**Hint:** Use the ideal gas equation $PV = nRT$ rearranged for $P$ versus $T$.

**Solution:**
**Answer:** 
1. From $PV = nRT$ with $V = \text{constant}$, we get $P = \left(\frac{nR}{V}\right)T$.
2. This is a linear equation $y = mx$ with $y = P$ and $x = T$.
3. Thus, it follows a straight line passing through the origin with slope equal to $\frac{nR}{V}$.

---

## Card 7
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [isobaric, definition, thermodynamics]
- **Source:** lesson notes section "Isobaric Process"

**Front:** What is an isobaric thermodynamic process, and what is its defining mathematical condition?

**Hint:** Think of a system free to expand under constant atmospheric pressure.

**Solution:**
**Answer:** An isobaric process is a thermodynamic process in which the pressure of the system remains constant throughout ($P = \text{constant}$). Mathematically, the infinitesimal change in pressure is zero ($dP = 0$).

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [isobaric, work-done, pv-delta-v]
- **Source:** lesson notes section "Work Done in an Isobaric Process"

**Front:** Derive the formula for the work done ($\Delta W$) by a gas during an isobaric process at pressure $P$ expanding from volume $V_i$ to $V_f$.

**Hint:** Integrate $dW = P\,dV$ noting that $P$ is constant.

**Solution:**
**Answer:** 
1. $\Delta W = \int_{V_i}^{V_f} P\,dV$
2. Since $P$ is constant, factor it out: $\Delta W = P \int_{V_i}^{V_f} dV$
3. Evaluate the integral: $\Delta W = P(V_f - V_i) = P \Delta V = nR \Delta T$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [mayers-relation, cp-cv, heat-capacity]
- **Source:** lesson notes section "Molar Heat Capacity at Constant Pressure ($C_P$)"

**Front:** Starting from the First Law of Thermodynamics, derive Mayer's relation connecting $C_P$, $C_V$, and $R$ for an ideal gas.

**Hint:** Write $(dQ)_P = dU + dW$ and express each term using molar heat capacities and the ideal gas law.

**Solution:**
**Answer:** 
1. Heat supplied at constant pressure: $(dQ)_P = n C_P \,dT$.
2. First Law: $(dQ)_P = dU + dW \implies n C_P \,dT = n C_V \,dT + P\,dV$.
3. Using $P\,dV = nR\,dT$ (since $dP = 0$), substitute into the equation: $n C_P \,dT = n C_V \,dT + n R \,dT$.
4. Dividing by $n\,dT$ yields Mayer's relation: $C_P = C_V + R$.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [isobaric, heat-capacity, gamma]
- **Source:** lesson notes section "Molar Heat Capacity at Constant Pressure ($C_P$)"

**Front:** Express the molar heat capacity at constant pressure ($C_P$) solely in terms of the universal gas constant $R$ and the adiabatic index $\gamma$.

**Hint:** Substitute $C_V = \frac{R}{\gamma - 1}$ into Mayer's relation $C_P = C_V + R$.

**Solution:**
**Answer:** 
1. Start with $C_P = C_V + R$.
2. Substitute $C_V = \frac{R}{\gamma - 1}$: $C_P = \frac{R}{\gamma - 1} + R$.
3. Find a common denominator: $C_P = R\left(\frac{1 + \gamma - 1}{\gamma - 1}\right) = \frac{\gamma R}{\gamma - 1}$.

---

## Card 11
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [isobaric, pv-diagram, work-area]
- **Source:** lesson notes section "Graphical Plots for an Isobaric Process"

**Asset:** content/jee/chemistry/thermodynamics/assets/isobaric-pv.webp
- **Front:** How does an isobaric process appear on a $P$-$V$ diagram, and what geometric feature represents the work done?

**Hint:** Look at the horizontal line and the rectangular area underneath it.

**Solution:**
**Answer:** On a $P$-$V$ diagram, an isobaric process is represented by a horizontal straight line parallel to the volume axis. The work done ($\Delta W = P \Delta V$) is equal to the geometric area of the rectangle under this horizontal line between $V_i$ and $V_f$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isobaric, vt-diagram, slope]
- **Source:** lesson notes section "Graphical Plots for an Isobaric Process"

**Front:** When an isobaric process is plotted on a $V$-$T$ diagram (with volume on the vertical axis and temperature on the horizontal axis), what curve is obtained and what does its slope equal?

**Hint:** Rearrange $PV = nRT$ to express $V$ as a function of $T$.

**Solution:**
**Answer:** 
1. From $PV = nRT$, rearrange for $V$: $V = \left(\frac{nR}{P}\right)T$.
2. This represents a straight line passing through the origin.
3. The slope of the line is $\frac{nR}{P}$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [isobaric, vt-diagram, pressure-comparison]
- **Source:** lesson notes section "Comparing Two Isobaric $V$-$T$ Lines"

**Front:** Two isobaric processes for the same gas with equal mole numbers ($n_1 = n_2$) are plotted on a $V$-$T$ diagram. If Line 1 is steeper than Line 2 ($\text{slope}_1 > \text{slope}_2$), how do their pressures $P_1$ and $P_2$ compare?

**Hint:** Use the slope expression $\text{slope} = \frac{nR}{P}$ and note the inverse proportionality with $P$.

**Solution:**
**Answer:** 
1. Slope on a $V$-$T$ diagram is $\text{slope} = \frac{nR}{P}$.
2. Since $n$ and $R$ are equal, $\text{slope} \propto \frac{1}{P}$.
3. A steeper line has a smaller slope denominator, meaning $P_1 < P_2$ (steeper line corresponds to lower pressure).

---

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [isobaric, vt-diagram, moles-comparison]
- **Source:** lesson notes section "Comparing Two Isobaric $V$-$T$ Lines"

**Front:** Two isobaric processes operating at the exact same pressure ($P_1 = P_2$) are plotted on a $V$-$T$ diagram. If Line 1 is steeper than Line 2 ($\text{slope}_1 > \text{slope}_2$), how do their mole numbers $n_1$ and $n_2$ compare?

**Hint:** Use the slope expression $\text{slope} = \frac{nR}{P}$ and note direct proportionality with $n$.

**Solution:**
**Answer:** 
1. Slope on a $V$-$T$ diagram is $\text{slope} = \frac{nR}{P}$.
2. Since $P$ and $R$ are equal, $\text{slope} \propto n$.
3. A steeper slope implies a larger numerator, so $n_1 > n_2$ (steeper line corresponds to more moles).

---

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, isochoric, work-done-mistake]
- **Source:** lesson notes section "Isochoric Process" & common beginner pitfalls

**Front:** **Common Trap:** A student calculates work done in an isochoric process as $\Delta W = P \Delta V$ and concludes non-zero work since pressure changes. Why is this incorrect?

**Hint:** Check whether $dV$ is zero throughout the process even if $P$ changes.

**Solution:**
**Answer:** 
1. Work is defined as $\int P\,dV$, which requires a change in volume ($dV \neq 0$).
2. In an isochoric process, the volume is strictly constant at every instant ($dV = 0$), regardless of how much pressure changes.
3. Therefore, $\Delta W = 0$ always.

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, isobaric, heat-vs-work-ratio]
- **Source:** lesson notes section "Progressive Worked Examples" & quiz problems

**Front:** **JEE Trap:** An ideal gas with $\gamma = \frac{5}{3}$ absorbs $500\text{ J}$ of heat isobarically. A student tries to compute internal energy change by using total heat directly without accounting for work. What fraction of heat goes into work?

**Hint:** Find the ratio $\frac{\Delta W}{\Delta Q}$ using $C_P$ and $R$.

**Solution:**
**Answer:** 
1. For an isobaric process, $\Delta W = nR\Delta T$ and $\Delta Q = nC_P\Delta T = n\left(\frac{\gamma R}{\gamma - 1}\right)\Delta T$.
2. Ratio $\frac{\Delta W}{\Delta Q} = \frac{\gamma - 1}{\gamma}$.
3. For $\gamma = \frac{5}{3}$, $\frac{5/3 - 1}{5/3} = \frac{2}{5} = 0.4$. Thus $\Delta W = 200\text{ J}$ (not $500\text{ J}$).

---

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isochoric, numerical, pressure-temperature]
- **Source:** lesson notes section "Progressive Worked Examples" (Example 1)

**Front:** A rigid sealed cylinder contains a gas at $1\text{ atm}$ and $300\text{ K}$. If the temperature is raised to $450\text{ K}$ isochorically, what is the final pressure?

**Hint:** Use Gay-Lussac's Law ($P \propto T$) for constant volume.

**Solution:**
**Answer:** 
1. For an isochoric process, $\frac{P_1}{T_1} = \frac{P_2}{T_2}$.
2. Substitute values: $\frac{1\text{ atm}}{300\text{ K}} = \frac{P_2}{450\text{ K}}$.
3. Solve for $P_2$: $P_2 = 1 \times \frac{450}{300} = 1.5\text{ atm}$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [isobaric, numerical, work-temperature]
- **Source:** lesson notes section "Progressive Worked Examples" (Example 2 analogues)

**Front:** $2\text{ mol}$ of an ideal gas is heated isobarically, causing its temperature to rise by $\Delta T = 200\text{ K}$. What is the mechanical work done by the gas in terms of the universal gas constant $R$?

**Hint:** Use the isobaric work formula $\Delta W = nR \Delta T$.

**Solution:**
**Answer:** 
1. Formula for isobaric work: $\Delta W = nR\Delta T$.
2. Given $n = 2\text{ mol}$ and $\Delta T = 200\text{ K}$.
3. Substitute: $\Delta W = 2 \times R \times 200 = 400R$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [multi-step, combined-processes, thermodynamics]
- **Source:** lesson notes section "Progressive Worked Examples" (Example 3 / quiz problem)

**Front:** One mole of an ideal gas ($\gamma = 1.4$) is heated isochorically until its pressure doubles ($P_0 \to 2P_0$), and then expanded isobarically until its volume doubles ($V_0 \to 2V_0$). What is the total heat absorbed in terms of $R T_0$?

**Hint:** Calculate $\Delta Q$ separately for the isochoric step ($C_V \Delta T$) and the isobaric step ($C_P \Delta T$).

**Solution:**
**Answer:** 
1. $C_V = \frac{R}{1.4 - 1} = 2.5R$; $C_P = 3.5R$. Initial state $(P_0, V_0, T_0)$.
2. Step 1 (Isochoric, pressure doubles $\implies T_1 = 2T_0$): $\Delta Q_1 = C_V (2T_0 - T_0) = 2.5 R T_0$.
3. Step 2 (Isobaric, volume doubles at $2P_0 \implies T_2 = 4T_0$): $\Delta Q_2 = C_P (4T_0 - 2T_0) = 3.5R(2T_0) = 7 R T_0$.
4. Total heat: $\Delta Q = 2.5 R T_0 + 7 R T_0 = 9.5 R T_0 = \frac{19}{2} R T_0$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-review, conceptual, isochoric-isobaric]
- **Source:** lesson quiz adaptation (adapted from isb-1 and isb-3)

**Front:** A gas undergoes an isochoric heating process followed by an isobaric expansion. Which of the following correctly characterizes the heat transferred and work done across both combined steps?

**Hint:** Remember that work is zero during isochoric and non-zero during isobaric.

**Solution:**
**Answer:** 
1. In the first step (isochoric), volume is constant so $\Delta W_1 = 0$ and $\Delta Q_1 = \Delta U_1 = nC_V\Delta T_1$.
2. In the second step (isobaric), pressure is constant so $\Delta W_2 = P\Delta V = nR\Delta T_2$ and $\Delta Q_2 = nC_P\Delta T_2$.
3. Total work is $\Delta W_2$ only, and total heat is $\Delta Q_1 + \Delta Q_2$.
