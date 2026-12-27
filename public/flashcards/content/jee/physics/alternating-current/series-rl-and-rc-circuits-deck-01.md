---
deckId: "jee-physics-alternating-current-series-rl-and-rc-circuits-deck-01"
lessonId: "jee-physics-alternating-current-series-rl-and-rc-circuits"
title: "Series RL and RC Circuits Deck 1"
subject: "Physics"
chapter: "Alternating Current"
description: "Core concepts, phasor relationships, impedance, and phase angles for series RL and RC AC circuits."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rl-circuit, series-ac, definitions]
- **Source:** lesson-intro

**Front:** What is the primary physical characteristic of a series $R$-$L$ circuit connected to an AC source regarding the instantaneous current through its components?

**Hint:** Think about how series components are connected in an electrical network.

**Solution:**
**Answer:** Because the resistor $R$ and inductor $L$ are connected in series, the exact same instantaneous current $I$ flows through both components at every single instant.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [rc-circuit, series-ac, definitions]
- **Source:** lesson-intro

**Front:** In a series $R$-$C$ circuit connected to an AC source, what is the relationship between the instantaneous current flowing through the resistor $R$ and the capacitor $C$?

**Hint:** Consider the basic topology of series connections.

**Solution:**
**Answer:** Since $R$ and $C$ are in series, the same instantaneous current $I$ passes through both elements simultaneously.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [impedance, admittance, rl-circuit]
- **Source:** impedance-triangle

**Front:** What physical quantity represents the reciprocal of inductive impedance $Z_L$ in a series $R$-$L$ circuit, and what are its standard units?

**Hint:** Think of conductance and resistance analogies in DC circuits.

**Solution:**
**Answer:** The reciprocal of impedance is called **admittance** ($Y_L = \frac{1}{Z_L}$), and its standard SI unit is the mho ($\Omega^{-1}$) or siemens ($\text{S}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rl-circuit, voltage, phasor]
- **Source:** resultant-emf-and-current

**Front:** Write the phasor vector relation for the total applied emf $E$ in a series $R$-$L$ circuit in terms of resistor voltage $V_R$ and inductor voltage $V_L$.

**Hint:** Recall that $V_R$ and $V_L$ are mutually perpendicular.

**Solution:**
**Answer:** $E = \sqrt{V_R^2 + V_L^2}$, reflecting the $90^\circ$ phase difference between $V_R$ and $V_L$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [rc-circuit, voltage, phasor]
- **Source:** resultant-emf-current-rc

**Front:** Write the formula for the total applied emf $E$ in a series $R$-$C$ circuit in terms of resistor voltage $V_R$ and capacitor voltage $V_C$.

**Hint:** $V_C$ lags current by $90^\circ$ while $V_R$ is in phase.

**Solution:**
**Answer:** $E = \sqrt{V_R^2 + V_C^2}$, combining the orthogonal voltage phasors via the Pythagorean theorem.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rl-circuit, impedance, formula]
- **Source:** impedance-triangle

**Front:** State the formula for the inductive impedance $Z_L$ of a series $R$-$L$ circuit driven at angular frequency $\omega$.

**Hint:** Combine resistance $R$ and inductive reactance $X_L = \omega L$.

**Solution:**
**Answer:** $Z_L = \sqrt{R^2 + \omega^2 L^2} = \sqrt{R^2 + (2\pi f L)^2}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rc-circuit, impedance, formula]
- **Source:** resultant-emf-current-rc

**Front:** State the formula for the capacitive impedance $Z_C$ of a series $R$-$C$ circuit driven at angular frequency $\omega$.

**Hint:** Integrate resistance $R$ and capacitive reactance $X_C = \frac{1}{\omega C}$.

**Solution:**
**Answer:** $Z_C = \sqrt{R^2 + X_C^2} = \sqrt{R^2 + \left(\frac{1}{\omega C}\right)^2}$.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [rl-circuit, phase-angle, formula]
- **Source:** phase-angle-rl

**Front:** Write the expression for the phase angle $\phi$ between the applied emf $E$ and current $I$ in a series $R$-$L$ circuit.

**Hint:** Use the ratio of orthogonal voltage drops $V_L$ and $V_R$.

**Solution:**
**Answer:** $\phi = \tan^{-1}\left(\frac{X_L}{R}\right) = \tan^{-1}\left(\frac{\omega L}{R}\right)$.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [rl-circuit, current, derivation]
- **Source:** resultant-emf-and-current

**Front:** Outline the two-step derivation of the rms current $I$ in a series $R$-$L$ circuit given supply emf $E$, resistance $R$, and inductive reactance $X_L$.

**Hint:** Substitute Ohm's law voltage drops into the orthogonal phasor sum.

**Solution:**
**Answer:** 
1. Substitute $V_R = IR$ and $V_L = IX_L$ into $E = \sqrt{V_R^2 + V_L^2}$.
2. Factor out $I$ to get $E = I\sqrt{R^2 + X_L^2}$, yielding $I = \frac{E}{\sqrt{R^2 + X_L^2}}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [rc-circuit, current, derivation]
- **Source:** resultant-emf-current-rc

**Front:** Outline the derivation of the current $I$ in a series $R$-$C$ circuit connected to voltage source $E$.

**Hint:** Express $V_R$ and $V_C$ in terms of current and reactance.

**Solution:**
**Answer:**
1. Write $E^2 = V_R^2 + V_C^2 = (IR)^2 + (IX_C)^2$.
2. Factor $I^2$ and take the square root: $I = \frac{E}{\sqrt{R^2 + X_C^2}}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rl-circuit, problem-solving, calculation]
- **Source:** example-1

**Front:** In a series $R$-$L$ circuit with rms supply voltage $100\text{ V}$, if the resistor voltage is $V_R = 60\text{ V}$, what is the inductor voltage $V_L$?

**Hint:** Use the Pythagorean relation $V^2 = V_R^2 + V_L^2$.

**Solution:**
**Answer:** 
1. $V_L = \sqrt{V^2 - V_R^2} = \sqrt{100^2 - 60^2}$.
2. $\sqrt{10000 - 3600} = \sqrt{6400} = 80\text{ V}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rl-circuit, coil-measurements, calculation]
- **Source:** example-2

**Front:** A coil draws $2.5\text{ A}$ from a $10\text{ V}$ DC source and $2\text{ A}$ from a $10\text{ V}$, $50\text{ Hz}$ AC source. Calculate its inductive reactance $X_L$.

**Hint:** Find resistance $R$ from DC and impedance $Z$ from AC.

**Solution:**
**Answer:**
1. DC resistance $R = \frac{10}{2.5} = 4\ \Omega$.
2. AC impedance $Z = \frac{10}{2} = 5\ \Omega$.
3. $X_L = \sqrt{Z^2 - R^2} = \sqrt{5^2 - 4^2} = 3\ \Omega$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rc-circuit, component-identification]
- **Source:** example-3

**Front:** Device $X$ draws $0.5\text{ A}$ at $220\text{ V}$ with zero phase difference between voltage and current. Device $Y$ draws $0.5\text{ A}$ at $220\text{ V}$ with current leading voltage by $90^\circ$. Identify $X$ and $Y$.

**Hint:** Zero phase means pure resistance; $90^\circ$ leading current means pure capacitance.

**Solution:**
**Answer:**
1. Device $X$ is a pure resistor ($R = 440\ \Omega$).
2. Device $Y$ is a pure capacitor ($X_C = 440\ \Omega$).

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [rc-circuit, lamp-capacitor, calculation]
- **Source:** example-4

**Front:** A $50\text{ W}$, $100\text{ V}$ lamp is connected in series with a capacitor across a $200\text{ V}$, $50\text{ Hz}$ main. What is the required lamp resistance $R$ and total impedance $Z$?

**Hint:** $R = \frac{V^2}{P}$ and $Z = \frac{V_{\text{main}}}{I_{\text{rated}}}$.

**Solution:**
**Answer:**
1. $R = \frac{100^2}{50} = 200\ \Omega$; rated current $I = \frac{100}{200} = 0.5\text{ A}$.
2. Total required impedance $Z = \frac{200}{0.5} = 400\ \Omega$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rl-vs-rc, phase-comparison, comparison]
- **Source:** side-by-side-comparison

**Front:** Compare the phase relationship between applied emf $E$ and current $I$ in series $R$-$L$ versus series $R$-$C$ circuits.

**Hint:** Recall whether inductance delays or advances current relative to voltage.

**Solution:**
**Answer:**
- In an $R$-$L$ circuit, $E$ leads $I$ ($I$ lags behind $E$).
- In an $R$-$C$ circuit, $E$ lags behind $I$ ($I$ leads $E$).

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [frequency-response, rl-vs-rc, comparison]
- **Source:** side-by-side-comparison

**Front:** How does increasing the AC source frequency $f$ affect the impedance of a series $R$-$L$ circuit compared to a series $R$-$C$ circuit?

**Hint:** Check the frequency dependence of $X_L = 2\pi f L$ and $X_C = \frac{1}{2\pi f C}$.

**Solution:**
**Answer:**
- In $R$-$L$, increasing $f$ increases $X_L$, so impedance $Z_L$ increases.
- In $R$-$C$, increasing $f$ decreases $X_C$, so impedance $Z_C$ decreases toward $R$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, voltage-addition, trap]
- **Source:** common-mistakes

**Front:** Why is it incorrect to write $E = V_R + V_L$ for a series $R$-$L$ circuit, and what is the correct equation?

**Hint:** Consider phasor phase angles.

**Solution:**
**Answer:**
- **Trap:** $V_R$ and $V_L$ are $90^\circ$ out of phase and cannot be added algebraically.
- **Correct:** $E = \sqrt{V_R^2 + V_L^2}$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [real-coil, dc-ac-measurements, trap]
- **Source:** common-mistakes

**Front:** A student assumes a physical coil has zero resistance and sets $Z = X_L$ when given AC and DC measurements. Why is this wrong?

**Hint:** Real coils consist of wire wound into turns, possessing both inductance and ohmic resistance.

**Solution:**
**Answer:**
- **Trap:** Real coils have internal resistance $R$. Under DC, $X_L = 0$ gives $R$, while AC gives impedance $Z = \sqrt{R^2 + X_L^2}$. Setting $Z = X_L$ ignores $R$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [impedance-triangle, rl-circuit, diagram]
- **Source:** impedance-triangle
- **Asset:** assets/impedance-triangle.webp

**Front:** In the impedance triangle of a series $R$-$L$ circuit (Asset: `assets/impedance-triangle.webp`), what do the horizontal base, vertical side, and hypotenuse represent?

**Hint:** Divide the voltage triangle by current $I$.

**Solution:**
**Answer:**
1. Horizontal base: Resistance $R$.
2. Vertical side: Inductive reactance $X_L$.
3. Hypotenuse: Total impedance magnitude $|Z|$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [practice-mcq, series-rc, impedance]
- **Source:** quick-check-1

**Front:** In a series $R$-$C$ circuit, if resistance $R = 30\ \Omega$ and capacitive reactance $X_C = 40\ \Omega$, what is the total impedance $Z_C$?

**Hint:** Use the Pythagorean impedance relation $Z_C = \sqrt{R^2 + X_C^2}$.

**Solution:**
**Answer:**
1. $Z_C = \sqrt{30^2 + 40^2} = \sqrt{900 + 1600}$.
2. $\sqrt{2500} = 50\ \Omega$.
