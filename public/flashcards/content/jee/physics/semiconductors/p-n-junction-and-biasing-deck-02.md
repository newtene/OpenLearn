---
deckId: "jee-physics-semiconductors-p-n-junction-and-biasing-deck-02"
lessonId: "jee-physics-semiconductors-p-n-junction-and-biasing"
title: "Forward Bias, Reverse Bias, and Diode Characteristics"
subject: "Physics"
chapter: "Semiconductors"
description: "Forward and reverse biasing mechanics, barrier changes, depletion width effects, saturation currents, and V-I characteristics."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [forward-bias, battery-connection, polarity]
- **Source:** lesson-biasing

**Front:** How must a DC battery be connected across a P-N junction to achieve **forward bias**?
**Hint:** Positive terminal connects to which semiconductor side?
**Solution:**
**Answer:**
1. The **P-side** must be connected to the **positive terminal** of the battery.
2. The **N-side** must be connected to the **negative terminal** of the battery.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reverse-bias, battery-connection, polarity]
- **Source:** lesson-biasing

**Front:** How must a DC battery be connected across a P-N junction to achieve **reverse bias**?
**Hint:** Negative terminal connects to P-side.
**Solution:**
**Answer:**
1. The **P-side** must be connected to the **negative terminal** of the battery.
2. The **N-side** must be connected to the **positive terminal** of the battery.

---

## Card 3
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [forward-bias, depletion-layer, barrier-potential]
- **Source:** lesson-biasing

**Front:** What happens to the potential barrier and the depletion layer width when a P-N junction is **forward biased**?
**Hint:** Does the external voltage oppose or aid the built-in barrier?
**Solution:**
**Answer:**
1. The applied voltage opposes the internal barrier potential ($V_{\text{eff}} = V_B - V$).
2. As a result, both the **potential barrier decreases** and the **depletion layer width decreases**.

---

## Card 4
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [reverse-bias, depletion-layer, barrier-potential]
- **Source:** lesson-biasing

**Front:** What happens to the potential barrier and the depletion layer width when a P-N junction is **reverse biased**?
**Hint:** Does the external battery pull carriers away from or push them toward the junction?
**Solution:**
**Answer:**
1. The applied voltage aids the internal barrier potential ($V_{\text{eff}} = V_B + V$).
2. As a result, both the **potential barrier increases** and the **depletion layer width increases**.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [barrier-electric-field-calculation, worked-example]
- **Source:** lesson-worked-examples

**Front:** A silicon P-N junction has a potential barrier of $0.7\text{ V}$ and a depletion layer width of $1.4 \times 10^{-6}\text{ m}$. Calculate the magnitude of the barrier electric field.
**Hint:** Use $E = V/d$.
**Solution:**
**Answer:**
1. Formula: $E = \frac{V}{d}$
2. Substitute values: $E = \frac{0.7}{1.4 \times 10^{-6}}$
3. Calculate: $E = 0.5 \times 10^{6} = 5 \times 10^{5}\text{ V/m}$.

---

## Card 6
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [reverse-saturation-current, minority-carriers, microamps]
- **Source:** lesson-biasing

**Front:** What is the **reverse saturation current** in a reverse-biased P-N junction, and what charge carriers carry it?
**Hint:** Think about tiny thermally generated carrier concentrations.
**Solution:**
**Answer:**
1. It is a tiny, nearly constant current (in $\mu\text{A}$ for Ge, $\text{nA}$ for Si) that flows under reverse bias.
2. It is carried exclusively by **minority charge carriers** drifting across the junction.

---

## Card 7
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [vi-characteristics, knee-voltage, cut-in-voltage]
- **Source:** lesson-characteristics
- **Asset:** content/jee/physics/experimental-physics/assets/diode-iv-curve.webp

**Front:** What is the **knee voltage** (or cut-in voltage) on the forward V-I characteristic curve of germanium and silicon diodes?
**Hint:** Approximate voltage where current begins shooting up sharply.
**Solution:**
**Answer:**
1. For **Germanium ($\text{Ge}$):** $\approx 0.3\text{ V}$.
2. For **Silicon ($\text{Si}$):** $\approx 0.7\text{ V}$.
3. Beyond this voltage, the barrier potential is eliminated and forward current rises sharply.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [static-resistance, formula, dc-resistance]
- **Source:** lesson-characteristics

**Front:** Define the **static (DC) resistance** $R$ of a P-N junction diode and state its formula.
**Hint:** Ratio of DC voltage to DC current at a specific operating point.
**Solution:**
**Answer:**
1. Definition: The ratio of forward DC voltage to forward DC current at an operating point.
2. Formula: $R = \frac{V_F}{I_F}$

---

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [dynamic-resistance, ac-resistance, slope]
- **Source:** lesson-characteristics

**Front:** Define the **dynamic (AC) forward resistance** $R_f$ of a P-N junction diode and state its formula.
**Hint:** Ratio of small change in voltage to small change in current ($\Delta V / \Delta I$).
**Solution:**
**Answer:**
1. Definition: The reciprocal slope of the forward V-I characteristic curve.
2. Formula: $R_f = \frac{\Delta V_F}{\Delta I_F}$

---

## Card 10
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [worked-example, static-resistance, dynamic-resistance]
- **Source:** lesson-worked-examples

**Front:** In a forward-bias test, forward current is $10\text{ mA}$ at $V_F = 0.70\text{ V}$ and rises to $20\text{ mA}$ at $V_F = 0.80\text{ V}$. Calculate the static resistance at $0.70\text{ V}$ and the dynamic resistance.
**Hint:** Convert $\text{mA}$ to amperes for static resistance.
**Solution:**
**Answer:**
1. Static resistance at $0.70\text{ V}$: $R = \frac{0.70\text{ V}}{10 \times 10^{-3}\text{ A}} = 70\ \Omega$.
2. Dynamic resistance: $R_f = \frac{0.80 - 0.70}{(20 - 10) \times 10^{-3}} = \frac{0.10}{10 \times 10^{-3}} = 10\ \Omega$.

---

## Card 11
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [resistance-ratio, germanium, silicon]
- **Source:** lesson-characteristics

**Front:** What are the typical ratios of reverse resistance to forward resistance ($R_r / R_f$) for Germanium and Silicon diodes?
**Hint:** Powers of 10 ($10^3$ vs $10^4$).
**Solution:**
**Answer:**
1. **Germanium ($\text{Ge}$):** $R_r / R_f \approx 10^{3} : 1$
2. **Silicon ($\text{Si}$):** $R_r / R_f \approx 10^{4} : 1$

---

## Card 12
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [breakdown-voltage, zener, avalanche]
- **Source:** lesson-biasing

**Front:** What are the two primary microscopic mechanisms responsible for **reverse breakdown** in a P-N junction diode when reverse voltage exceeds $V_{BD}$?
**Hint:** One involves high electric fields breaking bonds directly; the other involves impact ionization collisions.
**Solution:**
**Answer:**
1. **Zener Breakdown:** Occurs in heavily doped, thin junctions where high electric fields directly break covalent bonds.
2. **Avalanche Breakdown:** Occurs in lightly doped, thick junctions where thermally accelerated minority carriers collide with lattice atoms in a chain reaction.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [ideal-diode, switch-equivalent, forward-bias]
- **Source:** lesson-ideal-diode

**Front:** In the **ideal diode model**, how is a forward-biased P-N junction represented in circuit analysis?
**Hint:** Think of an ideal mechanical switch position.
**Solution:**
**Answer:**
1. It is represented as a closed **'ON' switch**.
2. Its forward resistance $R_f = 0\ \Omega$, meaning zero voltage drop across the diode when conducting.

---

## Card 14
- **Type:** application
- **Difficulty:** easy
- **Tags:** [ideal-diode, switch-equivalent, reverse-bias]
- **Source:** lesson-ideal-diode

**Front:** In the **ideal diode model**, how is a reverse-biased P-N junction represented in circuit analysis?
**Hint:** Open circuit with infinite resistance.
**Solution:**
**Answer:**
1. It is represented as an open **'OFF' switch**.
2. Its resistance $R_f = \infty$, meaning zero current flows through the circuit branch.

---

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [circuit-problem, ideal-diode, worked-example]
- **Source:** lesson-worked-examples

**Front:** An ideal P-N junction diode is in series with a $500\ \Omega$ resistor and a $10\text{ V}$ battery. What is the circuit current if the diode is **forward biased**?
**Hint:** Use Ohm's law with $R_f = 0$.
**Solution:**
**Answer:**
1. Diode acts as a closed switch ($R_f = 0$).
2. Total resistance is just the $500\ \Omega$ resistor.
3. $I = \frac{V}{R} = \frac{10\text{ V}}{500\ \Omega} = 0.02\text{ A} = 20\text{ mA}$.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [circuit-problem, ideal-diode, reverse-bias]
- **Source:** lesson-worked-examples

**Front:** An ideal P-N junction diode is in series with a $500\ \Omega$ resistor and a $10\text{ V}$ battery. What is the circuit current if the diode is **reverse biased**?
**Hint:** Open circuit.
**Solution:**
**Answer:**
1. Diode acts as an open `'OFF'` switch ($R_f = \infty$).
2. No current can flow through the circuit.
3. $I = 0\text{ A}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [minority-current-trap, reverse-bias, common-mistakes]
- **Source:** lesson-traps

**Front:** **Common Mistake & Trap:** A student states that absolutely zero current flows through a real silicon diode when it is reverse-biased. Why is this incorrect?
**Hint:** Real diodes vs. ideal diodes; minority carriers.
**Solution:**
**Answer:**
1. **Incorrect.**
2. Only an *ideal* diode has zero reverse current. A *real* diode carries a tiny reverse saturation current (order of $\mu\text{A}$ for Ge, $\text{nA}$ for Si) due to thermally generated **minority carriers**.

---

## Card 18
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [dynamic-vs-static-resistance, common-mistakes]
- **Source:** lesson-traps

**Front:** **Common Mistake & Trap:** Why is static resistance ($V_F / I_F$) significantly larger than dynamic resistance ($\Delta V_F / \Delta I_F$) in the forward operating region above the knee voltage?
**Hint:** Look at the slope of the V-I curve after $0.7\text{ V}$.
**Solution:**
**Answer:**
1. Above the knee voltage, the V-I curve is very steep.
2. A small change in voltage ($\Delta V_F$) produces a massive change in current ($\Delta I_F$), making the slope steep and dynamic resistance small ($10\ \Omega$), whereas static resistance includes the initial knee offset ($70\ \Omega$).

---

## Card 19
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [breakdown-voltages, germanium, silicon]
- **Source:** lesson-characteristics

**Front:** What are the typical reverse breakdown voltages $V_{BD}$ for Germanium and Silicon diodes respectively?
**Hint:** Silicon has a higher breakdown threshold than Germanium.
**Solution:**
**Answer:**
1. **Germanium ($\text{Ge}$):** $V_{BD} \approx 25\text{ V}$
2. **Silicon ($\text{Si}$):** $V_{BD} \approx 35\text{ V}$

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-review, dynamic-resistance-calculation]
- **Source:** lesson-quiz

**Front:** **Self-Test Quiz Card:** In a forward-biased P-N junction, if voltage increases from $0.65\text{ V}$ to $0.75\text{ V}$ and current increases from $4\text{ mA}$ to $6\text{ mA}$, calculate the dynamic forward resistance $R_f$.
**Hint:** Use $R_f = \Delta V / \Delta I$ with proper unit conversions.
**Solution:**
**Answer:**
1. $\Delta V_F = 0.75 - 0.65 = 0.10\text{ V}$.
2. $\Delta I_F = 6\text{ mA} - 4\text{ mA} = 2\text{ mA} = 2 \times 10^{-3}\text{ A}$.
3. $R_f = \frac{0.10}{2 \times 10^{-3}} = 50\ \Omega$.
