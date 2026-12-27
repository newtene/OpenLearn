---
deckId: "jee-physics-current-electricity-galvanometer-ammeter-voltmeter-and-ohms-law-experiment-deck-01"
lessonId: "jee-physics-current-electricity-galvanometer-ammeter-voltmeter-and-ohms-law-experiment"
title: "Galvanometer, Ammeter, Voltmeter, and Verification of Ohm's Law: Deck 1"
subject: "Physics"
chapter: "Current Electricity"
description: "Core concepts, formulas, conversions, and experimental verification for galvanometers, ammeters, voltmeters, and Ohm's law."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** galvanometer, moving-coil, basics
- **Source:** Notes / The Moving-Coil Galvanometer

**Front:** What is a moving-coil galvanometer and what is its primary function in an electrical circuit?
**Hint:** Think about how it detects small electrical signals via magnetic torque and spring deflection.
**Solution:**
**Answer:** A moving-coil galvanometer is a sensitive instrument used to detect and measure small electric currents by measuring the angular deflection of a coil placed in a permanent magnetic field.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** current-sensitivity, galvanometer, sensitivity
- **Source:** Notes / Current Sensitivity and Voltage Sensitivity

**Front:** Define the **current sensitivity** ($CS$) of a galvanometer and write its formula.
**Hint:** It relates pointer deflection to the current passing through the coil.
**Solution:**
**Answer:** Current sensitivity is defined as the deflection produced per unit current in the galvanometer coil. Its formula is $CS = \frac{\phi}{I}$, where $\phi$ is angular deflection and $I$ is current.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** voltage-sensitivity, galvanometer, sensitivity
- **Source:** Notes / Current Sensitivity and Voltage Sensitivity

**Front:** Define the **voltage sensitivity** ($VS$) of a galvanometer and explain how it differs from current sensitivity.
**Hint:** Consider potential difference across the coil instead of just current.
**Solution:**
**Answer:** Voltage sensitivity is the angular deflection produced per unit potential difference across the galvanometer coil, given by $VS = \frac{\phi}{V}$. While $CS$ measures response to current, $VS$ measures response to voltage ($VS = \frac{CS}{R_G}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** galvanometer, deflection, proportionality
- **Source:** Notes / How It Works (Principle)

**Front:** State the fundamental proportionality between current $I$ and angular deflection $\phi$ in a moving-coil galvanometer at equilibrium.
**Hint:** Magnetic deflecting torque balances spring restoring torque.
**Solution:**
**Answer:** At equilibrium, magnetic torque equals spring restoring torque, leading to the linear proportionality $I \propto \phi$, allowing linear scale calibration.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** shunt-resistance, ammeter-conversion, formula
- **Source:** Notes / Step-by-Step Derivation of Shunt Resistance ($S$)

**Front:** What is the formula for the shunt resistance $S$ required to convert a galvanometer of resistance $R_G$ and full-scale current $I_G$ into an ammeter of maximum range $I$?
**Hint:** Equate potential drops across parallel branches: $I_G R_G = (I - I_G) S$.
**Solution:**
**Answer:** The shunt resistance formula is $S = \frac{I_G R_G}{I - I_G}$, where $I_G$ is full-scale current, $R_G$ is galvanometer resistance, and $I$ is total ammeter range.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** ammeter, effective-resistance, parallel-combination
- **Source:** Notes / Effective Resistance of the Ammeter

**Front:** Write the formula for the effective resistance $R_A$ of an ammeter formed by a galvanometer of resistance $R_G$ in parallel with a shunt $S$.
**Hint:** It is simply the equivalent resistance of two resistors in parallel.
**Solution:**
**Answer:** The effective ammeter resistance $R_A$ is given by the parallel combination formula: $R_A = \frac{R_G S}{R_G + S}$.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** voltmeter-conversion, series-resistance, formula
- **Source:** Notes / Step-by-Step Derivation of Series Resistance ($R_S$)

**Front:** Write the formula for the series resistance $R_S$ required to convert a galvanometer (resistance $R_G$, full-scale current $I_G$) into a voltmeter of range $V$.
**Hint:** Apply Ohm's law to the total series branch: $V = I_G(R_G + R_S)$.
**Solution:**
**Answer:** The series resistance formula is $R_S = \frac{V}{I_G} - R_G$, which limits total branch current to $I_G$ at maximum voltage $V$.

---

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** voltmeter, effective-resistance, series-combination
- **Source:** Notes / Effective Resistance of the Voltmeter

**Front:** Write the formula for the total effective resistance $R_V$ of a voltmeter constructed by adding series resistance $R_S$ to a galvanometer of resistance $R_G$.
**Hint:** Resistors in series simply add up.
**Solution:**
**Answer:** The effective voltmeter resistance is $R_V = R_G + R_S$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** ohms-law, iv-graph, experiment
- **Source:** Notes / Procedure and Graph Analysis

**Front:** How is the resistance $R$ determined from an experimental $I$–$V$ graph (with $V$ on the horizontal axis and $I$ on the vertical axis)?
**Hint:** The equation is $I = \left(\frac{1}{R}\right)V$.
**Solution:**
**Answer:** The resistance $R$ is obtained from the reciprocal of the slope of the experimental $I$–$V$ graph: $R = \frac{1}{\text{Slope}}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** shunt-resistance, derivation, parallel-circuits
- **Source:** Notes / Step-by-Step Derivation of Shunt Resistance ($S$)

**Front:** Outline the 3-step derivation for the shunt resistance $S$ used in converting a galvanometer into an ammeter.
**Hint:** Use current splitting at the junction and equate potential differences across parallel branches.
**Solution:**
**Answer:** 
1. Total current $I$ splits into galvanometer current $I_G$ and shunt current $(I - I_G)$.
2. Equate potential difference across parallel branches: $I_G R_G = (I - I_G) S$.
3. Solve for $S$ to get $S = \frac{I_G R_G}{I - I_G}$.

---

## Card 11
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** voltmeter-conversion, derivation, series-combination
- **Source:** Notes / Step-by-Step Derivation of Series Resistance ($R_S$)

**Front:** Outline the step-by-step derivation for the series resistance $R_S$ needed to convert a galvanometer into a voltmeter.
**Hint:** Apply Ohm's law to the series combination of galvanometer and series resistor under maximum voltage $V$.
**Solution:**
**Answer:**
1. Apply Ohm's law to the total series branch at maximum voltage $V$: $V = I_G R_S + I_G R_G$.
2. Factor out $I_G$: $V = I_G(R_G + R_S)$.
3. Isolate $R_S$ to obtain $R_S = \frac{V}{I_G} - R_G$.

---

## Card 12
- **Type:** application
- **Difficulty:** easy
- **Tags:** ammeter, circuit-connection, resistance
- **Source:** Notes / Conversion of Galvanometer into Ammeter

**Front:** Why must an ammeter always be connected in **series** in an electrical circuit, and why should its resistance be extremely small?
**Hint:** Think about measuring the exact branch current without altering it.
**Solution:**
**Answer:** An ammeter is connected in series so the entire branch current passes through it. Its resistance must be extremely small to prevent it from introducing significant impedance and altering the circuit current it measures.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** voltmeter, circuit-connection, resistance
- **Source:** Notes / Conversion of Galvanometer into Voltmeter

**Front:** Why must a voltmeter always be connected in **parallel** across a circuit component, and why should its resistance be very high?
**Hint:** Think about preventing current from being drawn away from the component.
**Solution:**
**Answer:** A voltmeter is connected in parallel to measure potential difference between two points. Its resistance must be very high so it draws negligible current from the main circuit, avoiding voltage drop distortion.

---

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** galvanometer, ammeter, numerical
- **Source:** Notes / Step-by-Step Derivation of Shunt Resistance ($S$)

**Front:** A galvanometer has a resistance of $99\ \Omega$ and full-scale deflection current $10\text{ mA}$. What shunt resistance $S$ is required to convert it into an ammeter of range $1\text{ A}$?
**Hint:** Use $S = \frac{I_G R_G}{I - I_G}$ with $I_G = 0.01\text{ A}$ and $I = 1\text{ A}$.
**Solution:**
**Answer:**
1. Given $R_G = 99\ \Omega$, $I_G = 0.01\text{ A}$, $I = 1\text{ A}$.
2. Substitute into $S = \frac{0.01 \times 99}{1 - 0.01} = \frac{0.99}{0.99} = 1\ \Omega$.
3. Thus, a $1\ \Omega$ shunt must be connected in parallel.

---

## Card 15
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** ammeter, ideal-meter, resistance
- **Source:** Notes / Effective Resistance of the Ammeter

**Front:** Compare a real ammeter with an **ideal ammeter** in terms of internal resistance and circuit impact.
**Hint:** An ideal measuring instrument causes zero disturbance.
**Solution:**
**Answer:** 
- **Real Ammeter:** Has a very small non-zero resistance $R_A$, causing a tiny voltage drop.
- **Ideal Ammeter:** Has **zero resistance** ($R_A = 0$) and causes absolutely no voltage drop in the circuit.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** voltmeter, ideal-meter, comparison
- **Source:** Notes / Effective Resistance of the Voltmeter

**Front:** Compare a real voltmeter with an **ideal voltmeter** in terms of internal resistance and current draw.
**Hint:** An ideal voltmeter should not draw any working current.
**Solution:**
**Answer:**
- **Real Voltmeter:** Has a very high finite resistance $R_V$, drawing a minuscule current.
- **Ideal Voltmeter:** Has **infinite resistance** ($R_V \to \infty$) and draws **zero current** from the circuit.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** shunt, sensitivity, demerit
- **Source:** Notes / Merits and Demerits of a Shunt

**Front:** **Trap Alert:** A student believes that attaching a shunt resistance to a galvanometer improves or maintains its overall sensitivity. Why is this incorrect?
**Hint:** Recall the demerit listed for shunt resistances.
**Solution:**
**Answer:** While a shunt protects the coil and increases current range, it diverts the majority of the current away from the galvanometer coil. Consequently, the deflection for a given total current is smaller, which **decreases** the galvanometer sensitivity.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** experimental-mistake, ammeter, short-circuit
- **Source:** Notes / Procedure and Graph Analysis (and Quiz #6)

**Front:** **Trap Alert:** What happens in an Ohm's law verification circuit if a student mistakenly connects an ammeter in **parallel** across the test resistor instead of in series?
**Hint:** Ammeters have very low resistance; parallel connection creates a near short-circuit.
**Solution:**
**Answer:**
1. Because an ammeter has near-zero resistance, connecting it in parallel creates a bypass path.
2. Almost all current flows through the ammeter, causing the ammeter reading $I$ to shoot up excessively.
3. The voltage across the parallel branch drops to nearly zero, so the voltmeter reading $V$ becomes very low.

---

## Card 19
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** galvanometer, diagram, structure
- **Source:** Notes / How It Works (Principle)
- **Asset:** assets/moving-coil-galvanometer-diagram.webp

**Front:** What are the key mechanical components identified in a schematic diagram of a moving-coil galvanometer?
**Hint:** Look at the magnetic poles, movable element, control spring, and indicator.
**Solution:**
**Answer:**
1. Permanent magnet poles providing a radial magnetic field.
2. A pivoted current-carrying coil.
3. A restoring spiral spring that provides the opposing torque.
4. A pointer moving across a calibrated scale.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** voltmeter-conversion, numerical, practice
- **Source:** Quiz / Problem Inspiration (Inst-4)

**Front:** A galvanometer has coil resistance $R_G = 25\ \Omega$ and full-scale deflection current $I_G = 2\text{ mA}$. Calculate the series resistance required to extend its range to $10\text{ V}$.
**Hint:** Use $R_S = \frac{V}{I_G} - R_G$.
**Solution:**
**Answer:**
1. Given $V = 10\text{ V}$, $I_G = 2 \times 10^{-3}\text{ A}$, $R_G = 25\ \Omega$.
2. Apply formula: $R_S = \frac{10}{2 \times 10^{-3}} - 25$.
3. Calculate: $5000 - 25 = 4975\ \Omega$.
