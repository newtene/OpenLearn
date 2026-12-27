---
deckId: "jee-physics-experimental-physics-galvanometer-half-deflection-method-deck-01"
lessonId: "jee-physics-experimental-physics-galvanometer-half-deflection-method"
title: "Galvanometer Half Deflection Method - Deck 1"
subject: "Physics"
chapter: "Experimental Physics"
description: "Core definitions, formulas, derivations, applications, traps, comparison, diagram, and quiz for Galvanometer Half Deflection Method."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [galvanometer, definitions, moving-coil]
- **Source:** galvanometer-half-deflection-method.md

**Front:** What is a galvanometer and what is its primary working principle in the context of the half-deflection experiment?

**Hint:** Think about how a current-carrying coil behaves inside a magnetic field and what torque opposes it.

**Solution:**
**Answer:** A galvanometer is an electromechanical instrument used to detect and measure weak electric currents. Its working principle states that a current-carrying coil placed in a uniform magnetic field experiences a deflecting torque $\tau_{\text{deflecting}} = NIAB$, which is balanced in equilibrium by a restoring spring torque $\tau_{\text{restoring}} = C\theta$.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [figure-of-merit, sensitivity, definitions]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Define the **figure of merit** ($k$ or $F$) of a galvanometer and state its SI unit.

**Hint:** Consider the current needed to produce a unit deflection on the scale.

**Solution:**
**Answer:** The figure of merit is defined as the electric current required to produce a deflection of one division on the galvanometer scale ($F = \frac{I}{\theta}$). Its SI unit is amperes per division ($\text{A/div}$).

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [sensitivity, current-sensitivity, voltage-sensitivity]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Distinguish between **current sensitivity** ($S_C$) and **voltage sensitivity** ($S_V$) of a galvanometer, including their units.

**Hint:** One relates deflection to current, the other relates deflection to voltage across the instrument.

**Solution:**
**Answer:** 1. Current sensitivity ($S_C = \frac{\theta}{I} = \frac{1}{k}$) is the deflection produced per unit current ($\text{div/A}$). 2. Voltage sensitivity ($S_V = \frac{\theta}{V} = \frac{S_C}{G}$) is the deflection produced per unit voltage applied across the galvanometer terminals ($\text{div/V}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formulas, galvanometer-constant, equilibrium]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Write the formula relating current $I$ and scale deflection $\theta$ for a moving-coil galvanometer, defining each term.

**Hint:** Equate deflecting torque $NIAB$ to restoring torque $C\theta$.

**Solution:**
**Answer:** The formula is $I = \left(\frac{C}{BAN}\right)\theta = k\theta$, where $N$ is number of turns, $A$ is area of the coil, $B$ is magnetic field strength, $C$ is torsional constant of the suspension, $\theta$ is deflection, and $k$ is the galvanometer constant.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formulas, half-deflection, resistance-formula]
- **Source:** galvanometer-half-deflection-method.md

**Front:** State the exact formula for determining galvanometer resistance $G$ using the half-deflection method in terms of high resistance $R$ and shunt resistance $S$.

**Hint:** Derived by equating current when $K_2$ is open to twice the current when $K_2$ is closed.

**Solution:**
**Answer:** The exact formula is:
$$G = \frac{RS}{R - S}$$
where $R$ is the high resistance in the HRB and $S$ is the shunt resistance in the LRB.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formulas, figure-of-merit, calculation]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Write the formula for the figure of merit $k$ of a galvanometer using the high resistance box reading $R$, galvanometer resistance $G$, emf $E$, and deflection $\theta$ (with $K_2$ open).

**Hint:** Use Ohm's law for the single-loop circuit and $I = k\theta$.

**Solution:**
**Answer:** The formula is:
$$k = \frac{E}{(R + G)\theta}$$
where $E$ is battery emf, $R$ is high resistance, $G$ is galvanometer resistance, and $\theta$ is the resulting deflection.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, galvanometer-resistance, half-deflection]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Outline the key steps in deriving the galvanometer resistance formula $G = \frac{RS}{R - S}$ starting from the circuit currents with $K_2$ open and closed.

**Hint:** Set $I'_g = \frac{1}{2} I_g$ where $I_g = \frac{E}{R+G}$ and $I'_g$ comes from parallel combination current division.

**Solution:**
**Answer:** 1. Initial current: $I_g = \frac{E}{R+G}$. 2. With shunt $S$ closed, total current $I = \frac{E(G+S)}{R(G+S)+GS}$ and galvanometer current $I'_g = I\left(\frac{S}{G+S}\right)$. 3. Equate $I'_g = \frac{1}{2}I_g$: $\frac{ES}{R(G+S)+GS} = \frac{1}{2}\left(\frac{E}{R+G}\right)$. 4. Simplify to obtain $G(R-S) = RS \implies G = \frac{RS}{R-S}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, graphical-method, slope-intercept]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Show how plotting $\frac{1}{\theta}$ versus $R$ yields a straight line, and write expressions for its slope and $y$-intercept.

**Hint:** Rearrange the equation $k\theta = \frac{E}{R+G}$ into slope-intercept form $y = mx + c$.

**Solution:**
**Answer:** 1. Start from $k\theta = \frac{E}{R+G} \implies \frac{1}{\theta} = \left(\frac{k}{E}\right)R + \left(\frac{k}{E}\right)G$. 2. Comparing with $y = mx + c$: slope $m = \frac{k}{E}$ and $y$-intercept $c = \frac{k}{E}G$. 3. Thus, galvanometer resistance $G = \frac{y\text{-intercept}}{\text{slope}}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [experimental-setup, precautions, bridge-circuits]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Why is a high resistance $R$ (typically several kilo-ohms) chosen in the HRB before closing key $K_1$?

**Hint:** Consider the initial current surge and galvanometer coil sensitivity.

**Solution:**
**Answer:** A very high resistance $R$ limits the initial current flowing through the galvanometer when key $K_1$ is first closed, protecting the delicate suspended or pivoted coil and pointer mechanism from mechanical shock and over-current burnout.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [experimental-procedure, shunt-resistance, adjustment]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Describe how the shunt resistance $S$ is adjusted and verified during the half-deflection experiment.

**Hint:** Watch the deflection pointer while plugging/unplugging resistance keys in the LRB.

**Solution:**
**Answer:** 1. After obtaining a steady large deflection $\theta$ with $K_1$ closed and $K_2$ open, close key $K_2$. 2. Adjust resistance plugs in the low resistance box (LRB) until the galvanometer deflection drops to exactly half of its initial value ($\frac{\theta}{2}$). 3. Record this value as $S$.

---

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-problem, calculation, figure-of-merit]
- **Source:** galvanometer-half-deflection-method.md

**Front:** A galvanometer of resistance $G = 50\ \Omega$ is connected in series with a $2\text{ V}$ cell and $R = 3950\ \Omega$, giving a deflection of $20$ divisions. Calculate its figure of merit $k$.

**Hint:** Use $k = \frac{E}{(R+G)\theta}$.

**Solution:**
**Answer:** 1. Total resistance in circuit = $R + G = 3950 + 50 = 4000\ \Omega$. 2. Current for 20 divisions $I = \frac{E}{R+G} = \frac{2}{4000} = 5 \times 10^{-4}\text{ A}$. 3. Figure of merit $k = \frac{I}{\theta} = \frac{5 \times 10^{-4}}{20} = 2.5 \times 10^{-5}\text{ A/div}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-problem, galvanometer-resistance, calculation]
- **Source:** galvanometer-half-deflection-method.md

**Front:** In a half-deflection experiment, $R = 5000\ \Omega$ gives deflection $\theta$. When shunt $S = 100\ \Omega$ is connected, deflection drops to $\frac{\theta}{2}$. Calculate exact $G$ and compare with approximation $G \approx S$.

**Hint:** Use $G = \frac{RS}{R-S}$ and check error percentage.

**Solution:**
**Answer:** 1. Exact calculation: $G = \frac{5000 \times 100}{5000 - 100} = \frac{500000}{4900} \approx 102.04\ \Omega$. 2. Approximation $G \approx S = 100\ \Omega$. 3. The approximation underestimates $G$ by about $2\%$, showing why exact formula is preferred when $R$ is not excessively larger than $S$.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, suspension-vs-pivoted, galvanometer-types]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Compare suspension-type and pivoted-type (Weston) galvanometers in terms of construction and laboratory use.

**Hint:** Think about friction, portability, and precision.

**Solution:**
**Answer:** 1. **Suspension type:** Uses a fine quartz or phosphor-bronze fibre; virtually zero friction, highly sensitive, used in advanced research labs but delicate and non-portable. 2. **Pivoted type:** Uses jewel-pivot bearings and hairsprings; rugged, portable, less sensitive, ideal for student school laboratories.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, ammeter-vs-galvanometer, shunts]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Contrast how a galvanometer is converted into an ammeter versus how shunt resistance $S$ is used in the half-deflection method.

**Hint:** Ammeter uses a very low parallel shunt permanently; half-deflection uses an adjustable shunt temporarily.

**Solution:**
**Answer:** 1. **Ammeter conversion:** A very low resistance shunt (a few milliohms) is connected permanently in parallel with the galvanometer to divert most of the main current. 2. **Half-deflection method:** An adjustable resistance box $S$ is connected temporarily in parallel just to split the current such that $I'_g = \frac{1}{2}I_g$ to measure $G$.

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [traps, approximation-error, r-greater-than-s]
- **Source:** galvanometer-half-deflection-method.md

**Front:** **JEE Trap:** A student assumes $G = S$ directly without checking whether $R \gg S$. If $R = 200\ \Omega$ and $S = 50\ \Omega$, what is the percentage error introduced by this careless approximation?

**Hint:** Calculate exact $G$ first, then find $\frac{|G - S|}{G} \times 100\%$.

**Solution:**
**Answer:** 1. Exact $G = \frac{200 \times 50}{200 - 50} = \frac{10000}{150} = 66.67\ \Omega$. 2. Approximated $G \approx S = 50\ \Omega$. 3. Percentage error = $\frac{66.67 - 50}{66.67} \times 100\% \approx 25\%$. Conclusion: $R$ must be at least $50\times$ to $100\times$ larger than $S$ for $G \approx S$ to be valid.

---

## Card 16
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [traps, experimental-errors, battery-emf]
- **Source:** galvanometer-half-deflection-method.md

**Front:** **JEE Trap:** Why does a fluctuating cell emf during the figure of merit measurement invalidate the calculated $k$, and how do experimentalists prevent this?

**Hint:** Cell polarization changes $E$ over time while $R$ and $\theta$ are recorded.

**Solution:**
**Answer:** 1. The formula assumes constant $E$ ($\frac{1}{\theta} = \frac{R+G}{E}k$). If the cell polarizes or discharges, $E$ drops, causing $\theta$ to drop independently of $R$. 2. Prevention: Use a steady storage accumulator or fresh constant-voltage DC source and keep key $K_1$ open between readings to prevent cell polarization.

---

## Card 17
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagrams, circuit-layout, connections]
- **Source:** galvanometer-half-deflection-method.md

**Front:** Describe the two main parallel/series loops in the half-deflection experimental circuit layout.

**Hint:** One loop contains battery, key $K_1$, HRB $R$, and galvanometer $G$. What does the second loop contain?

**Solution:**
**Answer:** 1. **Main series loop:** Cell $E$, key $K_1$, high resistance box $R$, and galvanometer $G$ in series. 2. **Shunt loop:** Low resistance box $S$ and key $K_2$ connected in series across the galvanometer terminals.

---

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-style, conceptual, multiple-choice]
- **Source:** galvanometer-half-deflection-method.quiz.json

**Front:** In the half-deflection method, why is key $K_2$ kept open initially when adjusting $R$ for a large deflection $\theta$?

**Hint:** Ensure all current passes through the galvanometer before introducing the shunt.

**Solution:**
**Answer:** 1. Keeping $K_2$ open ensures that no current flows through the shunt branch $S$. 2. This makes the circuit a simple single-loop series circuit ($R + G$), allowing a clean initial deflection $\theta$ to be set before applying the parallel shunt formula.

---

## Card 19
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-style, graph-analysis, graphical-method]
- **Source:** galvanometer-half-deflection-method.quiz.json

**Front:** When plotting $\frac{1}{\theta}$ versus $R$ to find the figure of merit and galvanometer resistance, what physical property does the reciprocal of the slope represent?

**Hint:** Slope is $m = \frac{k}{E}$. What is $\frac{1}{m}$?

**Solution:**
**Answer:** 1. Slope $m = \frac{k}{E}$. 2. Therefore, $\frac{1}{m} = \frac{E}{k}$. 3. This ratio represents the battery emf divided by the figure of merit (or equivalently, $(R+G)\theta$ scaling factor), which allows determination of $k$ if $E$ is known.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-style, sensitivity, units]
- **Source:** galvanometer-half-deflection-method.quiz.json

**Front:** If a galvanometer has a figure of merit $k = 2 \times 10^{-5}\text{ A/div}$ and resistance $G = 100\ \Omega$, what is its voltage sensitivity $S_V$?

**Hint:** Use $S_V = \frac{S_C}{G}$ where $S_C = \frac{1}{k}$.

**Solution:**
**Answer:** 1. Current sensitivity $S_C = \frac{1}{k} = \frac{1}{2 \times 10^{-5}} = 5 \times 10^4\text{ div/A}$. 2. Voltage sensitivity $S_V = \frac{S_C}{G} = \frac{5 \times 10^4}{100} = 500\text{ div/V}$.
