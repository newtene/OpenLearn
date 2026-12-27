---
deckId: "jee-physics-current-electricity-potentiometer-and-half-deflection-method-deck-02"
lessonId: "jee-physics-current-electricity-potentiometer-and-half-deflection-method"
title: "Internal Resistance and Half-Deflection Method"
subject: "Physics"
chapter: "Current Electricity"
description: "Measuring cell internal resistance with a potentiometer and determining galvanometer resistance and figure of merit via half-deflection."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [internal-resistance, cell, potentiometer]
- **Source:** lesson-notes

**Front:** What is the physical origin of the internal resistance $r$ of a chemical cell?
**Hint:** Think about what charge carriers encounter inside the electrolyte and electrodes.
**Solution:**
**Answer:**
1. Internal resistance arises from the resistance offered by the electrolyte solution and the electrodes to the flow of ions within the cell itself.
2. It causes a potential drop ($Ir$) across the cell whenever current is drawn.

---

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [internal-resistance, formula, potentiometer]
- **Source:** lesson-notes

**Front:** State the formula used to determine the internal resistance $r$ of a cell using a potentiometer, given open-circuit length $\ell_0$, closed-circuit length $\ell$ (with external resistor $R$).
**Hint:** Relate EMF and terminal voltage ratios to balancing lengths.
**Solution:**
**Answer:**
1. When key is open, $\varepsilon_0 = x\ell_0$. When closed with resistor $R$, $V = x\ell$.
2. Using $\frac{\varepsilon_0}{V} = \frac{R + r}{R} = \frac{\ell_0}{\ell}$.
3. Rearranging gives $r = R\left(\frac{\ell_0}{\ell} - 1\right)$.

---

## Card 3
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [internal-resistance, derivation, potentiometer]
- **Source:** lesson-notes

**Front:** Briefly derive the internal resistance formula $r = R\left(\frac{\ell_0}{\ell} - 1\right)$ starting from open and closed circuit balancing lengths.
**Hint:** Express current $I$ through the closed loop containing $R$ and $r$.
**Solution:**
**Answer:**
1. Open circuit balance: $\varepsilon_0 = x\ell_0$.
2. With external load $R$, current is $I = \frac{\varepsilon_0}{R + r}$, and terminal voltage is $V = IR = x\ell$.
3. Taking the ratio $\frac{\varepsilon_0}{V} = \frac{\varepsilon_0}{\varepsilon_0 R / (R+r)} = \frac{R+r}{R} = \frac{\ell_0}{\ell}$, which simplifies to $r = R\left(\frac{\ell_0}{\ell} - 1\right)$.

---

## Card 4
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [galvanometer, figure-of-merit, definition]
- **Source:** lesson-notes

**Front:** Define the "figure of merit" ($k$) of a moving-coil galvanometer. What are its standard SI units?
**Hint:** Think about current per unit scale deflection.
**Solution:**
**Answer:**
1. Figure of merit ($k$) is defined as the electric current required to produce a deflection of one scale division on the galvanometer.
2. Formula: $I_g = k\theta$, where SI units are $\text{A/div}$ (or $\mu\text{A/div}$).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [half-deflection, galvanometer-resistance, formula]
- **Source:** lesson-notes

**Front:** What is the exact formula for determining galvanometer internal resistance $G$ using the half-deflection method with series resistance $R$ and shunt resistance $S$?
**Hint:** Set up the current equations for full deflection $\theta$ and half-deflection $\theta/2$.
**Solution:**
**Answer:**
1. Full deflection current: $I_g = \frac{E}{R + G}$.
2. Shunted half-deflection balance gives $G = \frac{RS}{R - S}$.
3. When $R \ge S$, this approximates to $G \approx S$.

---

## Card 6
- **Type:** application
- **Difficulty:** medium
- **Tags:** [half-deflection, experimental-steps]
- **Source:** lesson-notes

**Front:** Outline the experimental procedure to find galvanometer resistance $G$ using the half-deflection method.
**Hint:** There are two main circuit keys, $K_1$ and $K_2$.
**Solution:**
**Answer:**
1. Close key $K_1$ (keeping shunt key $K_2$ open) and adjust high resistance $R$ for a convenient deflection $\theta$.
2. Close shunt key $K_2$ and adjust shunt resistance $S$ until the deflection drops to exactly $\frac{\theta}{2}$.
3. Record $R$ and $S$ to compute $G = \frac{RS}{R - S}$.

---

## Card 7
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [open-circuit, closed-circuit, potentiometer]
- **Source:** lesson-notes

**Front:** In a potentiometer cell internal resistance measurement, why is the balancing length $\ell_0$ (open circuit) always greater than $\ell$ (closed circuit)?
**Hint:** Compare open-circuit EMF $\varepsilon_0$ with terminal voltage $V$.
**Solution:**
**Answer:**
1. Open circuit length measures EMF $\varepsilon_0 = x\ell_0$.
2. Closed circuit measures terminal voltage $V = \varepsilon_0 - Ir = x\ell$.
3. Since terminal voltage is less than EMF ($V < \varepsilon_0$), balancing length $\ell$ must be less than $\ell_0$.

---

## Card 8
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [half-deflection, approximation-trap, resistance]
- **Source:** lesson-notes

**Front:** When is it valid to use the approximation $G \approx S$ in the half-deflection method, and what happens if this condition is violated?
**Hint:** Examine the denominator term $(R - S)$ in $G = \frac{RS}{R - S}$.
**Solution:**
**Answer:**
1. Valid only when $R \gg S$ (so that $\frac{R}{R - S} \approx 1$).
2. If $R$ is comparable to $S$, using $G \approx S$ introduces massive calculation errors, and the exact formula $G = \frac{RS}{R - S}$ must be used.

---

## Card 9
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [galvanometer-diagram, asset, moving-coil]
- **Source:** lesson-notes
- **Asset:** assets/moving-coil-galvanometer-scheme.webp

**Front:** Referring to the moving-coil galvanometer scheme (`assets/moving-coil-galvanometer-scheme.webp`), what produces the restoring torque on the suspended coil?
**Hint:** Think about what suspends the coil between the magnetic pole pieces.
**Solution:**
**Answer:**
1. The restoring torque is provided by the twist in the suspension fiber (or hairspring) as the coil rotates in the radial magnetic field.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [internal-resistance, calculation-example]
- **Source:** lesson-notes

**Front:** An external resistance of $60\ \Omega$ is connected across a cell. The potentiometer balance length decreases from $72\text{ cm}$ to $60\text{ cm}$. Find the cell's internal resistance $r$.
**Hint:** Use $r = R\left(\frac{\ell_0}{\ell} - 1\right)$.
**Solution:**
**Answer:**
1. Given $R = 60\ \Omega$, $\ell_0 = 72\text{ cm}$, $\ell = 60\text{ cm}$.
2. $r = 60\left(\frac{72}{60} - 1\right) = 60(1.2 - 1) = 60(0.2) = 12\ \Omega$.

---

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [figure-of-merit, calculation, galvanometer]
- **Source:** lesson-notes

**Front:** In a galvanometer experiment, $10$ divisions of deflection are produced by a current of $1.6 \times 10^{-4}\text{ A}$. What is its figure of merit $k$?
**Hint:** Use $I_g = k\theta$.
**Solution:**
**Answer:**
1. $k = \frac{I_g}{\theta} = \frac{1.6 \times 10^{-4}\text{ A}}{10\text{ div}} = 1.6 \times 10^{-5}\text{ A/div} = 16\ \mu\text{A/div}$.

---

## Card 12
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [shunt-resistance, parallel, galvanometer]
- **Source:** lesson-notes

**Front:** What is a shunt resistor, and why is it connected in parallel with a galvanometer in the half-deflection method?
**Hint:** Where does the excess current go when $K_2$ is closed?
**Solution:**
**Answer:**
1. A shunt is a low resistance connected in parallel across a galvanometer.
2. It diverts a major portion of the current away from the galvanometer coil, reducing its deflection to exactly half.

---

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, internal-resistance]
- **Source:** quiz-item-pot-4

**Front:** Rephrase core concept: A cell gives a null point at $240\text{ cm}$; when shunted by $10\ \Omega$, it shifts to $200\text{ cm}$. Find $r$. (Based on Quiz Q4)
**Hint:** Apply $r = R(\frac{\ell_0}{\ell} - 1)$.
**Solution:**
**Answer:**
1. Given $R = 10\ \Omega$, $\ell_0 = 240\text{ cm}$, $\ell = 200\text{ cm}$.
2. $r = 10\left(\frac{240}{200} - 1\right) = 10(1.2 - 1) = 2\ \Omega$.

---

## Card 14
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, half-deflection-problem]
- **Source:** quiz-item-pot-5

**Front:** Rephrase core concept: With $E = 4\text{ V}$, $R = 3900\ \Omega$, $\theta = 20$ divs, and shunted by $S = 97.5\ \Omega$, deflection drops to $10$ divs. Find $G$ and $k$. (Based on Quiz Q5)
**Hint:** Use $G = \frac{RS}{R - S}$ and $I_g = \frac{E}{R+G} = k\theta$.
**Solution:**
**Answer:**
1. $G = \frac{3900 \times 97.5}{3900 - 97.5} = 100\ \Omega$.
2. Current $I_g = \frac{4}{3900 + 100} = 10^{-3}\text{ A}$.
3. Figure of merit $k = \frac{10^{-3}\text{ A}}{20\text{ div}} = 50\ \mu\text{A/div}$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [precautions, half-deflection, galvanometer]
- **Source:** lesson-notes

**Front:** State two important experimental precautions to ensure accurate results in the half-deflection method.
**Hint:** Think about circuit resistance values and connection quality.
**Solution:**
**Answer:**
1. Ensure the high resistance $R$ is large enough so that $R \gg S$ holds and the current remains safe.
2. Ensure all electrical connections and plug keys are clean and tightly secured to avoid contact resistance errors.

---

## Card 16
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [half-deflection, current-division, derivation]
- **Source:** lesson-notes

**Front:** In the half-deflection method with $K_2$ closed, what fraction of the total battery current enters the galvanometer?
**Hint:** Consider $G$ and $S$ in parallel connected in series with $R$.
**Solution:**
**Answer:**
1. Equivalent resistance of parallel combination $G$ and $S$ is $\frac{GS}{G+S}$.
2. Total circuit current is $I_{\text{total}} = \frac{E}{R + \frac{GS}{G+S}}$.
3. By current division rule across parallel branches, the fraction entering the galvanometer is $\frac{S}{G+S}$.

---

## Card 17
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [ammeter, voltmeter, galvanometer]
- **Source:** lesson-notes

**Front:** How does converting a galvanometer into an ammeter differ from converting it into a voltmeter in terms of resistor placement?
**Hint:** Shunt vs. multiplier.
**Solution:**
**Answer:**
1. Ammeter conversion: A small resistance (shunt) is connected in **parallel** with the galvanometer.
2. Voltmeter conversion: A high resistance (multiplier) is connected in **series** with the galvanometer.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [linearity, galvanometer, scale]
- **Source:** lesson-notes

**Front:** Why does the half-deflection method assume linear proportionality between current and deflection ($I_g \propto \theta$)? When might this assumption fail?
**Hint:** What kind of magnetic field is required in the galvanometer?
**Solution:**
**Answer:**
1. The derivation assumes $I_g = k\theta$, which requires a uniform radial magnetic field and a linear restoring spring.
2. It fails in galvanometers where the magnetic field is non-uniform or at very large deflections where the restoring torque is non-linear.

---

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** [cell-combination, internal-resistance]
- **Source:** lesson-notes

**Front:** If two identical cells each of internal resistance $r$ are connected in series in the secondary circuit, how does the total internal resistance affect the potentiometer balance length?
**Hint:** EMFs and internal resistances add in series.
**Solution:**
**Answer:**
1. Total EMF becomes $2\varepsilon_0$ and total internal resistance becomes $2r$.
2. The open-circuit balance length doubles to $2\ell_0$, but when connected across an external resistor $R$, the potential drop depends on the combined voltage divider ratio $\frac{2R}{2R + 2r} = \frac{R}{R+r}$.

---

## Card 20
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [galvanometer, role, potentiometer-detection]
- **Source:** lesson-notes

**Front:** What is the specific function of the galvanometer in a potentiometer circuit?
**Hint:** What does it signal when the jockey is moved?
**Solution:**
**Answer:**
1. The galvanometer acts as a sensitive null detector.
2. It signals when the potential difference tapped from the wire exactly matches the test cell voltage by showing zero deflection.
