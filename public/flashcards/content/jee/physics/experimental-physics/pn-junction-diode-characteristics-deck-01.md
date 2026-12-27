---
deckId: "jee-physics-experimental-physics-pn-junction-diode-characteristics-deck-01"
lessonId: "jee-physics-experimental-physics-pn-junction-diode-characteristics"
title: "Characteristic Curves of a P-N Junction Diode - Deck 1"
subject: "Physics"
chapter: "Experimental Physics"
description: "Master the principles, apparatus, I-V characteristic curves, static and dynamic resistance formulas, and precautions for p-n junction diode experiments."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [pn-junction, semiconductor, basic-concepts]
- **Source:** lesson-intro

**Front:** What is the primary function of a p-n junction diode in an electronic circuit?
**Hint:** Think about how it behaves regarding current flow in opposite biasing conditions.
**Solution:**
**Answer:** A p-n junction diode acts as a one-way valve for electric charge, allowing current to flow easily in forward bias while blocking almost all current in reverse bias.

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [potential-barrier, depletion-layer, mechanism]
- **Source:** lesson-theory

**Front:** What causes the initial opposition to current flow in a p-n junction diode when no external voltage is applied?
**Hint:** Consider what forms naturally across the boundary when p-type and n-type semiconductors meet.
**Solution:**
**Answer:** The diffusion of holes and electrons across the junction leaves behind a depletion layer of immobile ions, creating an internal potential barrier that opposes further carrier diffusion.

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [forward-bias, configuration, apparatus]
- **Source:** lesson-theory

**Front:** How must an external DC source be connected to a p-n junction diode to achieve forward biasing?
**Hint:** Relate the battery terminals to the p-side and n-side of the semiconductor.
**Solution:**
**Answer:** The p-side (anode) must be connected to the positive terminal and the n-side (cathode) to the negative terminal of the external battery.

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [static-resistance, formula, dc-resistance]
- **Source:** lesson-theory

**Front:** Write the formula for the static (DC) resistance $R$ of a p-n junction diode at a specific operating point $(V_F, I_F)$.
**Hint:** It follows Ohm's law applied directly to a single point on the characteristic curve.
**Solution:**
**Answer:** The static resistance is given by:
$$R = \frac{V_F}{I_F}$$
where $V_F$ is the forward voltage and $I_F$ is the forward current.

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [dynamic-resistance, formula, ac-resistance]
- **Source:** lesson-theory

**Front:** Write the formula for the dynamic (AC) resistance $r$ of a p-n junction diode in terms of small voltage and current changes.
**Hint:** It represents the slope of the $I_F\text{--}V_F$ curve over a small operating interval.
**Solution:**
**Answer:** The dynamic resistance is given by:
$$r = \frac{\Delta V_F}{\Delta I_F}$$
where $\Delta V_F$ is the small change in forward voltage and $\Delta I_F$ is the corresponding change in forward current.

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [static-resistance, graphical-analysis]
- **Source:** lesson-theory

**Front:** On a graph of forward current $I_F$ versus forward voltage $V_F$, how is the static resistance $R$ expressed using graph intercept notation $(OA', OA)$?
**Hint:** $OA'$ is the voltage projection and $OA$ is the current projection from the origin $O$.
**Solution:**
**Answer:** From the graphical intercepts, static resistance is expressed as:
$$R = \frac{OA'}{OA}$$
where $OA'$ represents the voltage coordinate and $OA$ represents the current coordinate at operating point $A$.

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dynamic-resistance, graphical-analysis]
- **Source:** lesson-theory

**Front:** In a right-angled triangle $ABC$ constructed between two nearby points $A$ and $B$ on the $I_F\text{--}V_F$ curve (where $AC$ is parallel to the voltage axis and $BC$ to the current axis), how is dynamic resistance $r$ written?
**Hint:** Ratio of the horizontal segment to the vertical segment of the triangle.
**Solution:**
**Answer:** The dynamic resistance is expressed as:
$$r = \frac{AC}{BC}$$
where $AC = \Delta V_F$ and $BC = \Delta I_F$.

## Card 8
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [static-calculation, worked-example]
- **Source:** lesson-worked-examples

**Front:** Calculate the static resistance $R$ of a p-n junction diode operating at $V_F = 0.8\text{ V}$ and $I_F = 20\text{ mA}$.
**Hint:** Convert milliamperes to amperes before performing the division.
**Solution:**
**Answer:** 
1. Convert current to amperes: $I_F = 20\text{ mA} = 20 \times 10^{-3}\text{ A} = 0.02\text{ A}$.
2. Apply the static resistance formula:
$$R = \frac{V_F}{I_F} = \frac{0.8\text{ V}}{0.02\text{ A}} = 40\text{ }\Omega$$

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [dynamic-calculation, worked-example]
- **Source:** lesson-worked-examples

**Front:** Find the dynamic resistance $r$ when the forward bias voltage increases from $0.6\text{ V}$ to $0.8\text{ V}$ and the current rises from $10\text{ mA}$ to $20\text{ mA}$.
**Hint:** Compute $\Delta V_F$ and $\Delta I_F$ first, ensuring proper unit conversion.
**Solution:**
**Answer:**
1. Compute voltage change: $\Delta V_F = 0.8\text{ V} - 0.6\text{ V} = 0.2\text{ V}$.
2. Compute current change: $\Delta I_F = 20\text{ mA} - 10\text{ mA} = 10\text{ mA} = 0.01\text{ A}$.
3. Calculate dynamic resistance:
$$r = \frac{0.2\text{ V}}{0.01\text{ A}} = 20\text{ }\Omega$$

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [apparatus, circuit-components]
- **Source:** lesson-apparatus

**Front:** What is the specific role of the rheostat connected in series with the $3\text{ V}$ battery in the diode characteristic circuit?
**Hint:** Think about how it controls the potential applied across the diode.
**Solution:**
**Answer:** The rheostat acts as a potential divider to vary the forward bias voltage smoothly across the p-n junction diode from zero upwards.

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [experimental-procedure]
- **Source:** lesson-procedure

**Front:** Why does the milliammeter read zero current when the forward bias voltage is increased from $0.1\text{ V}$ to $0.3\text{ V}$ in the experiment?
**Hint:** Relate this to the internal barrier voltage of the semiconductor.
**Solution:**
**Answer:** The applied forward voltage has not yet exceeded the internal junction potential barrier ($\approx 0.3\text{ V}$), so majority carriers cannot cross the depletion region.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [breakdown, precautions]
- **Source:** lesson-precautions

**Front:** What physical phenomenon occurs at $V_F = 2.4\text{ V}$ in the forward bias characteristic experiment, and what experimental precaution must be observed?
**Hint:** Consider the sudden surge in current and potential damage to the semiconductor.
**Solution:**
**Answer:**
1. Phenomenon: The diode enters the forward breakdown stage where current increases suddenly.
2. Precaution: Avoid applying forward bias voltage beyond this breakdown stage and keep the circuit key open when not measuring.

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [static-vs-dynamic, resistance]
- **Source:** lesson-theory

**Front:** Explain why the static resistance $R$ and dynamic resistance $r$ of a p-n junction diode are generally not equal at the same operating point.
**Hint:** Look at the shape of the $I_F\text{--}V_F$ curve (ohmic vs non-ohmic).
**Solution:**
**Answer:** A p-n junction diode is a non-ohmic device with a nonlinear exponential $I\text{--}V$ curve. Therefore, the ratio of total voltage to total current ($R$) differs from the ratio of incremental changes ($\Delta V / \Delta I = r$).

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [voltage-dependence, dynamic-resistance]
- **Source:** lesson-worked-examples

**Front:** How does the dynamic resistance $r$ behave as the operating voltage moves from near the knee voltage to a higher forward voltage region?
**Hint:** Observe how the steepness of the $I_F\text{--}V_F$ curve changes at higher voltages.
**Solution:**
**Answer:** The dynamic resistance $r$ **decreases** at higher forward voltages because the $I_F\text{--}V_F$ curve becomes much steeper, resulting in a larger $\Delta I_F$ for the same voltage step $\Delta V_F$.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [unit-conversion, common-mistakes]
- **Source:** lesson-common-mistakes

**Front:** A student calculates static resistance as $R = \frac{0.8\text{ V}}{20\text{ mA}} = 0.04\text{ }\Omega$. What is the error in this calculation?
**Hint:** Check the denominator units.
**Solution:**
**Answer:** The student failed to convert milliamperes to amperes. Correct calculation:
$$R = \frac{0.8\text{ V}}{20 \times 10^{-3}\text{ A}} = 40\text{ }\Omega$$

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [graph-slope, common-mistakes]
- **Source:** lesson-common-mistakes

**Front:** Why is taking dynamic resistance as $r = \frac{\Delta I_F}{\Delta V_F}$ incorrect on a standard $I_F$ vs $V_F$ graph?
**Hint:** Remember which quantity is on the $y$-axis and $x$-axis.
**Solution:**
**Answer:** Resistance is voltage divided by current ($\Delta V / \Delta I$), which is the **reciprocal** of the slope ($\Delta I / \Delta V$) of the $I_F$ ($y$-axis) versus $V_F$ ($x$-axis) graph. Thus $r = \frac{\Delta V_F}{\Delta I_F}$.

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [asset, depletion-layer, forward-bias]
- **Asset:** content/jee/physics/semiconductors/assets/pn-junction-forward-bias.webp
- **Source:** lesson-theory

**Front:** What structural change happens to the depletion layer of a p-n junction when forward bias voltage is applied, as shown in the diagram?
**Hint:** Look at how the external electric field interacts with the internal barrier field.
**Solution:**
**Answer:** The external electric field opposes the internal barrier field, causing the depletion layer width to decrease and allowing majority charge carriers to cross the junction easily.

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [asset, iv-curve, characteristics]
- **Asset:** assets/diode-iv-curve.webp
- **Source:** lesson-curve

**Front:** Referring to the typical diode I-V characteristic curve, what region lies between $0\text{ V}$ and the knee voltage ($0.3\text{ V}$ for Ge, $0.7\text{ V}$ for Si)?
**Hint:** Observe the current level in this initial voltage span.
**Solution:**
**Answer:** The non-conducting region where the forward current remains nearly zero because the applied voltage is smaller than the internal potential barrier.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-problem, numerical]
- **Source:** lesson-quiz

**Front:** At a forward bias voltage $V_F = 1.0\text{ V}$, a diode draws $I_F = 25\text{ mA}$. Calculate its static resistance $R$.
**Hint:** Use $R = V_F / I_F$ after converting current to amperes.
**Solution:**
**Answer:**
1. Convert current: $I_F = 25\text{ mA} = 0.025\text{ A}$.
2. Compute static resistance:
$$R = \frac{1.0\text{ V}}{0.025\text{ A}} = 40\text{ }\Omega$$

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [practice-problem, graphical-analysis]
- **Source:** lesson-quiz

**Front:** On an $I_F\text{--}V_F$ graph, if a triangle segment has $\Delta V_F = 0.2\text{ V}$ and $\Delta I_F = 8\text{ mA}$, what is the dynamic resistance $r$?
**Hint:** Divide voltage change by current change in standard SI units.
**Solution:**
**Answer:**
1. Convert current change: $\Delta I_F = 8\text{ mA} = 8 \times 10^{-3}\text{ A} = 0.008\text{ A}$.
2. Compute dynamic resistance:
$$r = \frac{0.2\text{ V}}{0.008\text{ A}} = 25\text{ }\Omega$$
