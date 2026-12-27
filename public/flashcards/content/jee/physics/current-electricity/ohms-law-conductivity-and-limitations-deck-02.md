---
deckId: "jee-physics-current-electricity-ohms-law-conductivity-and-limitations-deck-02"
lessonId: "jee-physics-current-electricity-ohms-law-conductivity-and-limitations"
title: "Ohm's Law, Conductivity, and Limitations: Non-Ohmic Devices & Limitations"
subject: "Physics"
chapter: "Current Electricity"
description: "Limitations of Ohm's law, non-ohmic devices, diodes, asymmetry, and negative differential resistance in semiconductor devices."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ohmic-devices, non-ohmic, definitions]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices

**Front:**
What distinguishes an ohmic conductor from a non-ohmic device in terms of their voltage-current characteristics?

**Hint:**
Think about whether the ratio of $V$ to $I$ remains constant across all operating conditions.

**Solution:**
**Answer:**
1. An ohmic conductor maintains a strictly constant ratio $V/I = R$ (linear $V$-$I$ relationship).
2. A non-ohmic device exhibits a non-linear relationship where $V$ is not strictly proportional to $I$.

---

## Card 2
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [dynamic-resistance, non-ohmic, slope-resistance]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices

**Front:**
How is dynamic resistance $R_{\text{dynamic}}$ defined for a non-ohmic device at any operating point on its $I$-$V$ characteristic curve?

**Hint:**
It involves the derivative of voltage with respect to current rather than the simple ratio $V/I$.

**Solution:**
**Answer:**
1. Dynamic resistance is defined as the small-signal ratio of change in voltage to change in current: $R_{\text{dynamic}} = \frac{dV}{dI}$.
2. It is equal to the reciprocal of the slope of the $I$-$V$ curve at that specific point.

---

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** [heating-effects, non-linearity, high-currents]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices (Deviation #1)

**Front:**
Why do good metallic conductors deviate from Ohm's Law at very high currents?

**Hint:**
Consider Joule heating and how temperature affects resistance.

**Solution:**
**Answer:**
1. High currents cause significant Joule heating ($I^2Rt$), raising the temperature of the conductor.
2. The increased temperature increases resistivity, making $V/I$ increase so the $I$-$V$ curve bends away from linearity.

---

## Card 4
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [asymmetry, diodes, polarity-dependence]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices (Deviation #2)

**Front:**
In what major way does a semiconductor diode exhibit asymmetry as a departure from Ohm's Law?

**Hint:**
Consider what happens when you reverse the polarity of the applied potential difference $V$.

**Solution:**
**Answer:**
1. For an ohmic resistor, reversing voltage polarity simply reverses current without changing its magnitude.
2. In a diode, reversing voltage polarity produces a drastically different (nearly zero) reverse current for the same voltage magnitude.

---

## Card 5
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, diode-iv, reverse-bias, breakdown]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices

**Asset:** content/jee/physics/experimental-physics/assets/diode-iv-curve.webp

**Front:**
Referring to the diode I-V characteristic curve, what are the key differences in scale and behavior between the forward-biased region and the reverse-biased breakdown region?

**Hint:**
Compare forward voltage/current scales with reverse voltage/current scales in the plot.

**Solution:**
**Answer:**
1. In the forward region, small positive voltages ($0.2\text{ V}$ to $0.7\text{ V}$) yield large currents measured in milliamperes.
2. In the reverse region, large negative voltages produce negligible currents until the breakdown voltage $V_{\text{br}}$ is reached, where current increases sharply.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ohmic-vs-non-ohmic, iv-curves, resistors, batteries]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices

**Asset:** assets/iv-curves-resistance-slope.webp

**Front:**
How do the $I$-$V$ plots of linear ohmic resistors compare with non-ohmic devices such as diodes and batteries across multiple operating quadrants?

**Hint:**
Look at linearity, origin intersection, and quadrant occupation in the comparative plots.

**Solution:**
**Answer:**
1. Ohmic resistors show straight lines passing through the origin with constant slope.
2. Diodes show exponential non-linear curves restricted primarily to specific quadrants, while batteries exhibit offset linear or non-linear active source characteristics.

---

## Card 7
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [negative-differential-resistance, gallium-arsenide, non-unique-v]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices (Deviation #3)

**Front:**
What is **negative differential resistance** (NDR), and in which semiconductor material is it prominently observed in its $I$-$V$ characteristics?

**Hint:**
Look at regions where increasing voltage actually results in a decrease of current.

**Solution:**
**Answer:**
1. NDR occurs in a region of the $I$-$V$ curve where current *decreases* as voltage increases, resulting in a negative slope ($\frac{dI}{dV} <0$).
2. It is prominently observed in bulk **Gallium Arsenide ($\text{GaAs}$)**.

---

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** [non-unique-v, multi-valued, negative-resistance]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices

**Asset:** assets/negative-differential-resistance-iv.webp

**Front:**
Referring to the negative differential resistance $I$-$V$ curve, why does a single horizontal line of constant current $I$ intersect the curve at more than one voltage value?

**Hint:**
Examine the peak, dip, and rising portions of the $I$-$V$ characteristic curve.

**Solution:**
**Answer:**
1. Due to the peak-and-valley shape of the $I$-$V$ curve, a specific intermediate current value can occur at three different operating voltages.
2. This demonstrates that the $V$-$I$ relation in this region is non-unique.

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dynamic-resistance, slope, calculation]
- **Source:** Limitations of Ohm's Law Table & Text

**Front:**
If a non-ohmic device has an $I$-$V$ relationship given by $I = k V^3$, what is its dynamic resistance $R_{\text{dynamic}}$ as a function of voltage $V$?

**Hint:**
First find $\frac{dI}{dV}$ and then take its reciprocal to get $\frac{dV}{dI}$.

**Solution:**
**Answer:**
1. Differentiate current with respect to voltage: $\frac{dI}{dV} = 3kV^2$.
2. Dynamic resistance is the reciprocal: $R_{\text{dynamic}} = \frac{dV}{dI} = \frac{1}{3kV^2}$.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ohmic, non-ohmic, classification-table]
- **Source:** Limitations of Ohm's Law Summary Table

**Front:**
Summarize the three primary categories of deviation from Ohm's Law discussed in semiconductor and circuit physics.

**Hint:**
Think of non-proportionality, polarity asymmetry, and multi-valued voltage responses.

**Solution:**
**Answer:**
1. **Non-proportionality:** $V/I$ is not constant due to heating or material saturation.
2. **Polarity dependence:** Reversing voltage sign changes current magnitude drastically (e.g., diodes).
3. **Non-unique $V$ for same $I$:** Curves with negative differential resistance regions (e.g., $\text{GaAs}$).

---

## Card 11
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [superconductivity, low-temperature, resistance-zero]
- **Source:** Advanced Limitations / Additional Conduction Phenom

**Front:**
At very low temperatures near absolute zero, certain materials exhibit zero electrical resistance. What is this phenomenon called, and does it obey standard Ohm's Law?

**Hint:**
Such materials expel magnetic fields (Meissner effect) and carry persistent currents without voltage drops.

**Solution:**
**Answer:**
1. This phenomenon is called **superconductivity**.
2. It represents an extreme departure from normal metallic conduction where $\rho = 0$ and $V = 0$ even for finite current $I$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [thermistor, non-ohmic, negative-temperature-coefficient]
- **Source:** Limitations & Non-Ohmic Devices

**Front:**
Why do thermistors (semiconductor temperature sensors) behave as non-ohmic devices even at moderate currents?

**Hint:**
Consider internal self-heating changing the carrier density $n$ and resistivity $\rho$ rapidly.

**Solution:**
**Answer:**
1. Current passing through a thermistor causes internal Joule heating, which exponentially increases carrier density and decreases resistance.
2. Consequently, their $I$-$V$ curve is highly non-linear, violating strict Ohm's Law proportionality.

---

## Card 13
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [dynamic-resistance, graphical-analysis, slope]
- **Source:** Limitations of Ohm's Law and Non-Ohmic Devices

**Front:**
On a $V$-$I$ graph (with $V$ on the vertical axis and $I$ on the horizontal axis), how is the dynamic resistance $R_{\text{dynamic}}$ at any point represented geometrically?

**Hint:**
Check which axis is vertical and which is horizontal when taking $\frac{dV}{dI}$.

**Solution:**
**Answer:**
1. On a $V$-$I$ graph, voltage $V$ is on the y-axis and current $I$ is on the x-axis.
2. Therefore, dynamic resistance $R_{\text{dynamic}} = \frac{dV}{dI}$ is simply the **direct geometric slope** of the tangent at that point.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, iv-vs-vi-graphs, slope-confusion]
- **Source:** Common Mistakes & Graph Analysis

**Front:**
What is the trap when finding dynamic resistance from an $I$-$V$ graph versus a $V$-$I$ graph?

**Hint:**
Check whether slope equals $R$ or $1/R$.

**Solution:**
**Answer:**
1. On a $V$-$I$ graph, slope equals $R_{\text{dynamic}}$.
2. On an $I$-$V$ graph, slope equals conductance ($\frac{1}{R_{\text{dynamic}}}$), so you must take the reciprocal to find resistance.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, non-ohmic, uniqueness]
- **Source:** Limitations of Ohm's Law Traps

**Front:**
True or False: If a device has a continuous $I$-$V$ curve passing through the origin, it must be ohmic. Explain.

**Hint:**
Consider diodes or thermistors whose curves pass through the origin but are curved rather than straight.

**Solution:**
**Answer:**
1. **False.**
2. A device is ohmic *only* if its $I$-$V$ curve is a straight line passing through the origin with a constant slope $R$. A curved continuous line through the origin is non-ohmic.

---

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [semiconductors, non-ohmic, p-n-junction]
- **Source:** Limitations of Ohm's Law

**Front:**
How does semiconductor forward conduction differ from metallic conduction in terms of carrier availability?

**Hint:**
Think about thermal generation and doping versus fixed free-electron density $n$ in metals.

**Solution:**
**Answer:**
1. In metals, $n$ is fixed and large.
2. In semiconductors, carrier density $n$ is strongly dependent on temperature and applied voltage across junctions, causing exponential non-linearity in current.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [metals-vs-semiconductors, resistivity-temperature-coefficient]
- **Source:** Temperature Dependence & Limitations

**Front:**
How does the temperature coefficient of resistivity ($\alpha$) differ fundamentally between pure metals and intrinsic semiconductors?

**Hint:**
Metals get more resistive when hot, whereas semiconductors behave oppositely.

**Solution:**
**Answer:**
1. Pure metals have a **positive** temperature coefficient ($\alpha > 0$), meaning resistance increases with temperature.
2. Semiconductors have a **negative** temperature coefficient ($\alpha < 0$), meaning resistance decreases with temperature due to thermal generation of charge carriers.

---

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [varistor, non-ohmic, transient-protection]
- **Source:** Limitations of Ohm's Law Applications

**Front:**
What is a varistor (VDR), and why is it classified as a non-ohmic device?

**Hint:**
Varistors exhibit voltage-dependent resistance used for surge protection.

**Solution:**
**Answer:**
1. A varistor is a voltage-dependent resistor whose resistance decreases sharply as applied voltage exceeds a threshold.
2. It is non-ohmic because its resistance is not constant but varies non-linearly with voltage.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, gallium-arsenide, limitations, non-unique-v]
- **Source:** Quick Check / Quiz 4 (Adapted)

**Front:**
Which property of Gallium Arsenide ($\text{GaAs}$) represents a violation of standard ohmic behavior?

**Hint:**
Refers to multi-valued voltage states for a single current.

**Solution:**
**Answer:**
1. $\text{GaAs}$ exhibits a negative differential resistance region.
2. Consequently, its $I$-$V$ relation is non-unique, meaning there is more than one value of voltage $V$ for the same current $I$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, diode-asymmetry, iv-characteristics]
- **Source:** Quick Check / Limitations Summary (Adapted)

**Front:**
Why does reversing the voltage polarity across a p-n junction diode fail to produce a symmetric negative current of equal magnitude?

**Hint:**
Relate to depletion region widening and reverse-bias barrier potentials.

**Solution:**
**Answer:**
1. Under reverse bias, the depletion region widens, creating an electrostatic barrier that prevents majority carrier flow.
2. This asymmetric rectification behavior violates the polarity-reversal symmetry characteristic of linear ohmic resistors.
