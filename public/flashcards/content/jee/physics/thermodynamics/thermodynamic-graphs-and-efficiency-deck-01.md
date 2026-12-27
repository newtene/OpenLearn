---
deckId: "jee-physics-thermodynamics-thermodynamic-graphs-and-efficiency-deck-01"
lessonId: "jee-physics-thermodynamics-thermodynamic-graphs-and-efficiency"
title: "Thermodynamic Graphs and Efficiency Deck 1"
subject: "Physics"
chapter: "Thermodynamics"
description: "Flashcards covering $P$-$T$ diagrams, volume rays, linear $P$-$V$ processes, $T$-$V$ parabolas, and cycle efficiency calculations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [indicator-diagrams, p-t-diagrams, ideal-gas-law]
- **Source:** lesson-intro

**Front:** What physical property do indicator diagrams ($P$-$V$, $P$-$T$, $V$-$T$) primarily map in thermodynamics?
**Hint:** Think of what coordinates represent the state of a working gas in a cycle.
**Solution:**
**Answer:** They map how a working gas exchanges heat and performs mechanical work as its pressure ($P$), volume ($V$), and temperature ($T$) change.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [p-t-diagrams, volume-rays, slope]
- **Source:** lesson-section-1

**Front:** On a $P$-$T$ diagram with pressure on the vertical axis and temperature on the horizontal axis, what does a straight ray drawn from the origin $O$ to any state $(P, T)$ represent?
**Hint:** Consider an isochoric process where one macroscopic variable is held constant.
**Solution:**
**Answer:** It represents an isochor (a process of constant volume), because all points on the ray share the exact same volume $V$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [p-t-diagrams, angle, volume]
- **Source:** lesson-section-1

**Front:** For $n$ moles of an ideal gas, what is the exact expression for $\tan\theta$ of a ray from the origin on a $P$-$T$ diagram, where $\theta$ is the angle with the $T$-axis?
**Hint:** Use the ideal gas law $PV = nRT$ and the definition of slope $\frac{\Delta y}{\Delta x}$.
**Solution:**
**Answer:** $\tan\theta = \frac{P}{T} = \frac{nR}{V}$, which shows that the slope of the ray is inversely proportional to the volume $V$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [p-t-diagrams, expansion, compression]
- **Source:** lesson-section-1

**Front:** On a $P$-$T$ diagram, if a process path moves along a straight ray such that the angle $\theta$ with the $T$-axis decreases, is the gas expanding or compressing?
**Hint:** Relate the decrease in angle $\theta$ to $\tan\theta$ and the volume $V$.
**Solution:**
**Answer:** The gas is expanding; a smaller angle $\theta$ yields a smaller $\tan\theta = \frac{nR}{V}$, meaning $\frac{1}{V}$ decreases, so volume $V$ increases.

## Card 5
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [p-t-diagrams, slope-comparison, volume]
- **Source:** lesson-section-1

**Front:** Between two isochoric rays on a $P$-$T$ diagram, ray 1 has a steep slope while ray 2 has a shallower slope. Which ray corresponds to the smaller volume $V$?
**Hint:** Remember that slope equals $\frac{nR}{V}$.
**Solution:**
**Answer:** Ray 1 corresponds to the smaller volume because a larger slope means a smaller value of $V$ since slope $\propto \frac{1}{V}$.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [linear-pv, equation-of-line, point-slope]
- **Source:** lesson-section-2

**Front:** An ideal gas follows a straight line on a $P$-$V$ diagram connecting $(V_0, 2P_0)$ and $(2V_0, P_0)$. What is the linear equation $P(V)$ for this process?
**Hint:** Find the slope $m = \frac{\Delta P}{\Delta V}$ and use point-slope form.
**Solution:**
**Answer:** $P = -\frac{P_0}{V_0}V + 3P_0$, where the slope is $m = -\frac{P_0}{V_0}$ and the pressure intercept is $3P_0$.

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [linear-pv, t-v-curve, parabola]
- **Source:** lesson-section-2

**Front:** Derive the temperature $T$ as a function of volume $V$ for the linear $P$-$V$ process given by $P = -\frac{P_0}{V_0}V + 3P_0$.
**Hint:** Substitute $P = \frac{nRT}{V}$ into the linear pressure equation and solve for $T(V)$.
**Solution:**
**Answer:** 
1. Substitute $P = \frac{nRT}{V}$ into $P = -\frac{P_0}{V_0}V + 3P_0$.
2. Multiply both sides by $V$: $\frac{nRT}{V} \cdot V = -\frac{P_0}{V_0}V^2 + 3P_0 V$.
3. Divide by $nR$ to obtain the downward-opening parabola: $T(V) = -\frac{P_0}{nRV_0}V^2 + \frac{3P_0}{nR}V$.

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [t-v-curve, peak-temperature, calculus]
- **Source:** lesson-section-2

**Front:** For the temperature function $T(V) = -\frac{P_0}{nRV_0}V^2 + \frac{3P_0}{nR}V$, at what volume $V$ does the gas attain its maximum temperature?
**Hint:** Take the derivative $\frac{dT}{dV}$ and set it equal to zero.
**Solution:**
**Answer:** 
1. Differentiate: $\frac{dT}{dV} = -\frac{2P_0}{nRV_0}V + \frac{3P_0}{nR} = 0$.
2. Solve for $V$: $V = \frac{3V_0}{2}$, which is the midpoint volume between $V_0$ and $2V_0$.

## Card 9
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [t-v-curve, max-temperature, vertex]
- **Source:** lesson-section-2

**Front:** What is the maximum temperature $T_{\max}$ attained during the straight-line $P$-$V$ expansion from $(V_0, 2P_0)$ to $(2V_0, P_0)$?
**Hint:** Substitute $V = \frac{3V_0}{2}$ into the derived quadratic expression for $T(V)$.
**Solution:**
**Answer:** $T_{\max} = -\frac{P_0}{nRV_0}\left(\frac{3V_0}{2}\right)^2 + \frac{3P_0}{nR}\left(\frac{3V_0}{2}\right) = \frac{9P_0 V_0}{4nR}$.

## Card 10
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cyclic-process, internal-energy, first-law]
- **Source:** lesson-section-3

**Front:** In any closed thermodynamic cycle where the working gas returns to its initial state, what is the net change in internal energy ($\Delta U_{\text{cycle}}$)?
**Hint:** Internal energy is a state function.
**Solution:**
**Answer:** $\Delta U_{\text{cycle}} = 0$, because internal energy depends only on the state of the system, which is identical at the beginning and end of the cycle.

## Card 11
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cyclic-process, net-work, first-law]
- **Source:** lesson-section-3

**Front:** According to the first law of thermodynamics, what is the net work done over a complete cycle ($\Delta W_{\text{cycle}}$) equal to?
**Hint:** Apply $\Delta U = \Delta Q - \Delta W$ with $\Delta U_{\text{cycle}} = 0$.
**Solution:**
**Answer:** $\Delta W_{\text{cycle}} = \Delta Q_{\text{net}} = \sum \Delta Q_i$, the total net heat exchanged with the surroundings during the cycle.

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [p-v-diagram, cycle-area, work-sign]
- **Source:** lesson-section-3

**Asset:** assets/pv-simple-cycle.webp
**Front:** On a $P$-$V$ diagram, how is the net work done by the gas in a closed cycle represented geometrically, and what does a clockwise loop signify?
**Hint:** Think of the integral $\oint P \, dV$ and the direction of volume change during expansion vs compression.
**Solution:**
**Answer:** 
1. Geometrically, net work equals the enclosed area of the loop.
2. A clockwise loop signifies positive net work output (expansion pressures exceed compression pressures).

## Card 13
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [thermal-efficiency, heat-supplied, cycle]
- **Source:** lesson-section-3

**Front:** What is the standard formula for the thermal efficiency $\eta$ of a cyclic heat engine?
**Hint:** Efficiency is the ratio of useful output to energy input.
**Solution:**
**Answer:** $\eta = \left(\frac{\Delta W_{\text{cycle}}}{\Delta Q_{\text{supplied}}}\right) \times 100\%$, where $\Delta Q_{\text{supplied}}$ is the sum of only the positive heat terms ($\Delta Q > 0$).

## Card 14
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [thermal-efficiency, denominator, heat-rejected]
- **Source:** lesson-section-3

**Front:** Why must heat rejected ($\Delta Q < 0$) be excluded from the denominator when calculating cycle efficiency $\eta$?
**Hint:** Consider what energy is actually paid for or supplied by external heat sources to run the engine.
**Solution:**
**Answer:** The denominator $\Delta Q_{\text{supplied}}$ must represent only the thermal energy absorbed from external high-temperature reservoirs; subtracting or including negative heat terms would artificially inflate or distort the efficiency calculation.

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [polytropic, pt-curve, exponent]
- **Source:** worked-example-1

**Front:** If an ideal gas process follows $PT = K$ (constant), derive its polytropic exponent $x$ when expressed in the form $PV^x = \text{const.}$
**Hint:** Use the ideal gas law to replace $T$ with $\frac{PV}{nR}$.
**Solution:**
**Answer:** 
1. Substitute $T = \frac{PV}{nR}$ into $PT = K$: $P\left(\frac{PV}{nR}\right) = K$.
2. Simplify: $\frac{P^2 V}{nR} = K \implies P^2 V = \text{const.}$
3. Rewrite as $P(V^{1/2}) = \text{const.}$ or $PV^{1/2} = \text{const.}$, giving polytropic exponent $x = \frac{1}{2}$.

## Card 16
- **Type:** application
- **Difficulty:** hard
- **Tags:** [polytropic-work, heat-capacity, monoatomic]
- **Source:** worked-example-1

**Front:** For a monoatomic ideal gas undergoing a polytropic process $PV^{1/2} = \text{const.}$, what is its molar heat capacity $C$?
**Hint:** Use the general polytropic molar heat capacity formula $C = C_V + \frac{R}{1 - x}$.
**Solution:**
**Answer:** 
1. For monoatomic gas, $C_V = \frac{3R}{2}$ and polytropic exponent $x = \frac{1}{2}$.
2. Substitute into $C = \frac{3R}{2} + \frac{R}{1 - 1/2} = \frac{3R}{2} + 2R = \frac{7R}{2}$.

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [graph-conversion, p-v, v-t, p-t]
- **Source:** lesson-section-1

**Front:** When converting an isothermal process from a $P$-$V$ diagram to a $V$-$T$ diagram, what type of geometric curve is produced?
**Hint:** In an isothermal process, temperature $T$ is constant while pressure and volume vary inversely.
**Solution:**
**Answer:** A vertical straight line parallel to the pressure axis (since $T$ is constant while $V$ changes).

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [graph-reading, slope-misinterpretation, v-t-diagram]
- **Source:** lesson-section-1

**Front:** A student assumes that a steeper line on a $P$-$T$ diagram always means a higher temperature. Why is this incorrect?
**Hint:** Check what the slope $\frac{P}{T}$ represents geometrically and physically.
**Solution:**
**Answer:** The slope of a ray on a $P$-$T$ diagram is $\frac{P}{T} = \frac{nR}{V}$, which is inversely proportional to volume $V$, not temperature $T$. A steeper ray means a *smaller* volume, not a higher temperature.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derivative, cycle-efficiency, summation]
- **Source:** quiz-tge-2

**Front:** In a cyclic process, if the heat exchanges are $\Delta Q_{AB} = -2100R$, $\Delta Q_{BC} = +1500R$, and $\Delta Q_{CA} = +840R$, what is the exact expression for thermal efficiency $\eta$?
**Hint:** Net work equals total heat added; denominator is sum of positive heat inputs.
**Solution:**
**Answer:** 
1. $\Delta W_{\text{cycle}} = -2100R + 1500R + 840R = 240R$.
2. $\Delta Q_{\text{supplied}} = 1500R + 840R = 2340R$.
3. $\eta = \frac{240R}{2340R} \times 100\%$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derivative, polytropic-heat, monoatomic]
- **Source:** quiz-tge-5

**Front:** Two moles of an ideal monoatomic gas undergo process $PT = \text{const.}$ as temperature drops from $600\text{ K}$ to $300\text{ K}$. What is the heat exchanged $\Delta Q$?
**Hint:** Use $Q = nC\Delta T$ with $C = \frac{7R}{2}$ for $x = \frac{1}{2}$.
**Solution:**
**Answer:** 
1. $n = 2$, $C = \frac{7R}{2}$, $\Delta T = 300 - 600 = -300\text{ K}$.
2. $\Delta Q = 2 \times \frac{7R}{2} \times (-300) = -2100R\text{ J}$ (heat released).
