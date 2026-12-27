---
deckId: "jee-physics-alternating-current-series-and-parallel-lcr-circuits-deck-01"
lessonId: "jee-physics-alternating-current-series-and-parallel-lcr-circuits"
title: "Series and Parallel L-C-R Circuits Deck 1"
subject: "Physics"
chapter: "Alternating Current"
description: "Comprehensive flashcards covering series and parallel L-C-R circuits, phasor diagrams, impedance, admittance, phase angles, and worked examples."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ac-fundamentals, lcr-circuits, terminology]
- **Source:** notes

**Front:** What is an L-C-R circuit in alternating current systems, and what are the respective roles of the resistor ($R$), inductor ($L$), and capacitor ($C$)?

**Hint:** Think of mechanical analogies like a car suspension system with shock absorbers, mass, and springs.

**Solution:**
**Answer:** An L-C-R circuit is an electrical circuit comprising a resistor ($R$), an inductor ($L$), and a capacitor ($C$) connected to an AC source. 
1. **Resistor ($R$):** Dissipates electrical energy as heat (acting like a shock absorber).
2. **Inductor ($L$):** Opposes changes in current through magnetic energy storage (acting like mass/inertia).
3. **Capacitor ($C$):** Stores and releases electric energy through an electric field (acting like a spring).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [series-lcr, impedance, terminology]
- **Source:** notes

**Front:** What is electrical **impedance** ($Z$) in an AC circuit, and what is its SI unit?

**Hint:** It plays the role of resistance in Ohm's law for AC circuits containing reactance and resistance.

**Solution:**
**Answer:** Impedance ($Z$) is the total effective opposition offered by an AC circuit (containing resistance and reactance) to the flow of alternating current. Its SI unit is the **ohm ($\Omega$)**.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [parallel-lcr, admittance, susceptance]
- **Source:** notes

**Front:** Define **admittance** ($Y$) and **susceptance** ($S$) in parallel AC circuits, and state their SI units.

**Hint:** They are the reciprocal counterparts of impedance and reactance in parallel branch analysis.

**Solution:**
**Answer:** 
1. **Admittance ($Y$):** The reciprocal of impedance ($Y = \frac{1}{Z}$), measuring how easily AC flows through a circuit.
2. **Susceptance ($S$):** The reciprocal of reactance ($S = \frac{1}{X}$), including inductive susceptance ($S_L = \frac{1}{X_L}$) and capacitive susceptance ($S_C = \frac{1}{X_C}$).
3. **SI Unit:** Both are measured in **mho** or **siemens ($\text{S}$)**.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [series-lcr, voltage, phasor]
- **Source:** notes

**Front:** Write the vector relation connecting the total applied emf $E$ to the component potential differences $V_R$, $V_L$, and $V_C$ in a **series** L-C-R circuit.

**Hint:** Remember that scalar addition fails because $V_R$, $V_L$, and $V_C$ have different phase relationships.

**Solution:**
**Answer:** 
$$E = \sqrt{V_R^2 + (V_L - V_C)^2}$$
where $V_R = I R$, $V_L = I X_L$, and $V_C = I X_C$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [series-lcr, impedance, formula]
- **Source:** notes

**Front:** Write the general formula for the **impedance ($Z$)** of a series L-C-R circuit in terms of resistance $R$, angular frequency $\omega$, inductance $L$, and capacitance $C$.

**Hint:** Combine the resistive opposition $R$ with the net reactance $(X_L - X_C)$ using the Pythagorean theorem.

**Solution:**
**Answer:** 
$$Z = \sqrt{R^2 + (X_L - X_C)^2} = \sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}$$

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [series-lcr, current, Ohm-law]
- **Source:** notes

**Front:** Write the formula for the alternating **current ($I$)** in a series L-C-R circuit connected to an AC source of emf $E = E_0 \sin \omega t$.

**Hint:** It is an extension of Ohm's law ($I = \frac{V}{R}$) replacing resistance with impedance.

**Solution:**
**Answer:** 
$$I = \frac{E}{Z} = \frac{E}{\sqrt{R^2 + (X_L - X_C)^2}} = \frac{E}{\sqrt{R^2 + \left(\omega L - \frac{1}{\omega C}\right)^2}}$$

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [series-lcr, phase-angle, trigonometry]
- **Source:** notes

**Front:** Write the formula for the **phase angle ($\phi$)** between the applied emf and current in a series L-C-R circuit using potential differences and using reactances.

**Hint:** It comes from the right-angled phasor triangle where the base is $V_R$ (or $R$) and the perpendicular height is $(V_L - V_C)$ (or $X_L - X_C$).

**Solution:**
**Answer:** 
$$\tan \phi = \frac{V_L - V_C}{V_R} = \frac{X_L - X_C}{R} = \frac{\omega L - \frac{1}{\omega C}}{R}$$

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [parallel-lcr, admittance, formula]
- **Source:** notes

**Front:** Write the formula for the **admittance ($Y$)** of a parallel L-C-R circuit in terms of conductance $G$ ($= 1/R$), inductive susceptance $S_L$, and capacitive susceptance $S_C$.

**Hint:** Parallel circuits add branch currents vectorially, leading to an admittance triangle analogous to the series impedance triangle.

**Solution:**
**Answer:** 
$$Y = \sqrt{G^2 + (S_L - S_C)^2} = \sqrt{\left(\frac{1}{R}\right)^2 + \left(\frac{1}{X_L} - \frac{1}{X_C}\right)^2}$$

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [series-lcr, phasor-diagram, derivation]
- **Source:** notes

**Front:** Outline the phasor diagram construction and Pythagorean step used to derive the resultant voltage formula $E = \sqrt{V_R^2 + (V_L - V_C)^2}$ for a series L-C-R circuit.

**Hint:** Choose the common current $I$ as the reference axis along $+X$, place $V_R$ along $+X$, $V_L$ along $+Y$, and $V_C$ along $-Y$.

**Solution:**
**Answer:** 
1. **Reference Axis:** Current $I$ is common in series, so draw $I$ along the horizontal $+X$-axis.
2. **Component Phasors:** $V_R$ is in phase with $I$ (along $+X$); $V_L$ leads $I$ by $90^\circ$ (along $+Y$); $V_C$ lags $I$ by $90^\circ$ (along $-Y$).
3. **Vertical Combination:** $V_L$ and $V_C$ are $180^\circ$ opposed, yielding a net vertical component $(V_L - V_C)$.
4. **Pythagorean Result:** Combining horizontal $V_R$ and vertical $(V_L - V_C)$ gives $E = \sqrt{V_R^2 + (V_L - V_C)^2}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [series-lcr, impedance, derivation]
- **Source:** notes

**Front:** Derive the expression for series impedance $Z = \sqrt{R^2 + (X_L - X_C)^2}$ starting from the instantaneous voltage phasor equation.

**Hint:** Substitute $V_R = I R$, $V_L = I X_L$, and $V_C = I X_C$ into $E = \sqrt{V_R^2 + (V_L - V_C)^2}$ and factor out $I$.

**Solution:**
**Answer:** 
1. Substitute component voltages into the resultant equation:
   $$E = \sqrt{(I R)^2 + (I X_L - I X_C)^2}$$
2. Factor out common $I$ from the square root:
   $$E = I \sqrt{R^2 + (X_L - X_C)^2}$$
3. Define impedance $Z \equiv \frac{E}{I}$:
   $$Z = \frac{E}{I} = \sqrt{R^2 + (X_L - X_C)^2}$$

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [series-lcr, numerical, ammeter]
- **Source:** notes

**Front:** A series L-C-R circuit has $R = 10\,\Omega$, $X_L = 20\,\Omega$, and $X_C = 10\,\Omega$ with source $E = 100 \sin(100\pi t)\text{ V}$. Calculate the impedance $Z$ and RMS current $I_{\text{rms}}$.

**Hint:** First find $Z = \sqrt{R^2 + (X_L - X_C)^2}$, then compute peak current $I_0 = V_0 / Z$, and divide by $\sqrt{2}$ for RMS.

**Solution:**
**Answer:** 
1. **Impedance:** $Z = \sqrt{10^2 + (20 - 10)^2} = \sqrt{100 + 100} = 10\sqrt{2}\,\Omega$.
2. **Peak Current:** $I_0 = \frac{V_0}{Z} = \frac{100}{10\sqrt{2}} = \frac{10}{\sqrt{2}}\text{ A}$.
3. **RMS Current:** $I_{\text{rms}} = \frac{I_0}{\sqrt{2}} = \frac{10/\sqrt{2}}{\sqrt{2}} = 5\text{ A}$.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [series-lcr, frequency, impedance]
- **Source:** notes

**Front:** A series L-C-R circuit has $R = 300\,\Omega$, $C = 20\,\mu\text{F}$, $L = 1.0\text{ H}$, and angular frequency $\omega = 100\text{ rad/s}$. Calculate its impedance $Z$.

**Hint:** Calculate $X_L = \omega L$ and $X_C = \frac{1}{\omega C}$ first, then substitute into $Z = \sqrt{R^2 + (X_L - X_C)^2}$.

**Solution:**
**Answer:** 
1. **Inductive Reactance:** $X_L = 100 \times 1.0 = 100\,\Omega$.
2. **Capacitive Reactance:** $X_C = \frac{1}{100 \times 20 \times 10^{-6}} = 500\,\Omega$.
3. **Impedance:** $Z = \sqrt{300^2 + (100 - 500)^2} = \sqrt{300^2 + (-400)^2} = 500\,\Omega$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [series-lcr, parallel-lcr, comparison]
- **Source:** notes

**Front:** State two fundamental differences in physical quantities and phasor references between series L-C-R circuits and parallel L-C-R circuits.

**Hint:** Compare what remains constant across components (current vs. voltage) and what serves as the reference axis on the phasor diagram.

**Solution:**
**Answer:** 
1. **Constant Quantity:** In a **series** circuit, current $I$ is the same through all components; in a **parallel** circuit, voltage $V$ is the same across all branches.
2. **Phasor Reference:** In a **series** diagram, current $I$ is taken along the horizontal $+X$-axis; in a **parallel** diagram, voltage $V$ is taken along the horizontal $+X$-axis.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [series-lcr, phase-angle, inductive-capacitive]
- **Source:** notes

**Front:** How do you determine whether a series L-C-R circuit is **inductive** or **capacitive** in nature based on its reactances?

**Hint:** Look at the relative magnitudes of $X_L$ and $X_C$ or the sign of the phase angle $\phi$.

**Solution:**
**Answer:** 
1. **Inductive Nature:** If $X_L > X_C$ (or $V_L > V_C$), then $\tan \phi > 0$, voltage leads current ($\phi >)$, and the circuit is **inductive**.
2. **Capacitive Nature:** If $X_C > X_L$ (or $V_C > V_L$), then $\tan \phi < 0$, voltage lags current ($\phi < 0$), and the circuit is **capacitive**.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [series-lcr, common-mistakes, voltage-exceeds-source]
- **Source:** notes

**Front:** Can the potential difference across an inductor ($V_L$) or capacitor ($V_C$) in a series L-C-R circuit exceed the total source voltage $E$? Under what condition?

**Hint:** Think about phase cancellation between $V_L$ and $V_C$ ($180^\circ$ out of phase).

**Solution:**
**Answer:** 
**Yes**, $V_L$ or $V_C$ can exceed the source voltage $E$, but **only when both $L$ and $C$ are present** in the circuit. Because $V_L$ and $V_C$ are $180^\circ$ out of phase, they partially cancel each other out in the resultant sum $E = \sqrt{V_R^2 + (V_L - V_C)^2}$, allowing individual reactive voltages to be larger than $E$ while their vector difference remains smaller than $E$.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [parallel-lcr, common-mistakes, susceptance]
- **Source:** notes

**Front:** A student assumes that $X_L > X_C$ always means an inductive circuit, whether series or parallel. Why is this wrong for a parallel L-C-R circuit?

**Hint:** Parallel circuits deal with branch currents and susceptances ($S = 1/X$), where larger reactance means smaller current.

**Solution:**
**Answer:** 
In a parallel L-C-R circuit, the condition for inductive behavior is determined by **susceptances**: $S_L > S_C$. Since $S_L = \frac{1}{X_L}$ and $S_C = \frac{1}{X_C}$, $S_L > S_C$ implies that **$X_L < X_C$** (smaller inductive reactance results in larger inductive branch current $I_L > I_C$). Assuming $X_L > X_C$ means inductive is a trap valid only for series circuits.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [series-lcr, phasor-diagram, assets]
- **Source:** notes
- **Asset:** assets/series-rlc-phasor-diagram-svg.webp

**Front:** Describe the key geometrical features of the series L-C-R phasor diagram shown in the asset image, specifically regarding $V_R$, $V_L$, $V_C$, and the resultant voltage $E$.

**Hint:** Refer to horizontal vs. vertical axes and opposing vertical vectors.

**Solution:**
**Answer:** 
1. **Horizontal Axis:** $V_R$ points horizontally to the right, in phase with reference current $I$.
2. **Vertical Axis:** $V_L$ points vertically upward ($90^\circ$ leading) and $V_C$ points vertically downward ($90^\circ$ lagging).
3. **Resultant Hypotenuse:** The vector sum forms a right triangle with base $V_R$ and perpendicular height $(V_L - V_C)$, with hypotenuse equal to the source emf $E$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [series-lcr, schematic, assets]
- **Source:** notes
- **Asset:** assets/series-rlc-circuit.webp

**Front:** Based on the series RLC circuit schematic asset, explain why the instantaneous current $I$ is identical across the resistor, inductor, and capacitor.

**Hint:** Examine how the components are connected in the loop topology.

**Solution:**
**Answer:** 
The schematic shows the resistor $R$, inductor $L$, and capacitor $C$ connected end-to-end in a **single continuous loop** (series connection). By Kirchhoff's current law / conservation of charge in a single branch, the same alternating current $I$ flows through all three elements at every instant.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [series-lcr, practice-question, impedance]
- **Source:** quiz

**Front:** A series L-C-R circuit has $R = 40\,\Omega$, $X_L = 70\,\Omega$, and $X_C = 40\,\Omega$. What is the circuit impedance $Z$ and its electrical nature?

**Hint:** Compute $Z = \sqrt{R^2 + (X_L - X_C)^2}$ and compare $X_L$ with $X_C$.

**Solution:**
**Answer:** 
1. **Impedance Calculation:** 
   $$Z = \sqrt{40^2 + (70 - 40)^2} = \sqrt{40^2 + 30^2} = 50\,\Omega$$
2. **Electrical Nature:** Since $X_L > X_C$ ($70\,\Omega > 40\,\Omega$), the circuit is **inductive** in nature (voltage leads current).

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [parallel-lcr, practice-question, current]
- **Source:** quiz

**Front:** In a parallel L-C-R circuit, the branch RMS currents are $I_R = 3\text{ A}$, $I_L = 6\text{ A}$, and $I_C = 2\text{ A}$. Calculate the total source current $I$ and $\tan \phi$.

**Hint:** Use the parallel current formula $I = \sqrt{I_R^2 + (I_L - I_C)^2}$ and $\tan \phi = \frac{I_L - I_C}{I_R}$.

**Solution:**
**Answer:** 
1. **Total Source Current:** 
   $$I = \sqrt{3^2 + (6 - 2)^2} = \sqrt{9 + 16} = 5\text{ A}$$
2. **Phase Tangent:** 
   $$\tan \phi = \frac{I_L - I_C}{I_R} = \frac{6 - 2}{3} = \frac{4}{3}$$
