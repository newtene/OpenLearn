---
deckId: "jee-chemistry-states-of-matter-real-gases-van-der-waals-and-compressibility-deck-01"
lessonId: "jee-chemistry-states-of-matter-real-gases-van-der-waals-and-compressibility"
title: "Real Gases, van der Waals Equation, and Compressibility: Core Concepts & Equations"
subject: "Chemistry"
chapter: "States of Matter"
description: "Foundational flashcards covering ideal vs real gas deviations, van der Waals volume and pressure corrections, compressibility factor $Z$, and low/high pressure approximations."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [real-gases, ideal-gas, kinetic-theory]
- **Source:** lesson-intro

**Front:** Why do real gases deviate from the ideal gas equation ($PV = nRT$) under conditions of high pressure or low temperature?

**Hint:** Think about the two fundamental assumptions of the Kinetic Theory of Gases that break down under these conditions.

**Solution:**
**Answer:** Real gas molecules deviate from ideal behavior because (1) molecules occupy a finite, non-zero volume (molecular size is not negligible), and (2) molecules experience intermolecular attractive and repulsive forces.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [compressibility-factor, deviations, definition]
- **Source:** section-compressibility-factor

**Front:** What is the dimensionless compressibility factor ($Z$) and how is it defined in terms of real and ideal molar volumes?

**Hint:** It is the ratio of what a real gas actually does to what a hypothetical ideal gas would do at the same pressure and temperature.

**Solution:**
**Answer:** The compressibility factor is defined as $Z = \frac{(PV)_{\text{real}}}{(PV)_{\text{ideal}}} = \frac{V_m}{V_{m(\text{ideal})}} = \frac{PV_m}{RT}$, where $V_m$ is the molar volume.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [compressibility-factor, z-values, physical-meaning]
- **Source:** section-compressibility-factor

**Front:** What physical conditions and molecular interactions are indicated when the compressibility factor $Z < 1$?

**Hint:** Consider whether attractive forces or repulsive forces are pulling molecules closer or pushing them apart.

**Solution:**
**Answer:** When $Z < 1$, attractive forces are dominant, pulling molecules closer together and making the real molar volume smaller than the ideal molar volume ($V_m < V_{m(\text{ideal})}$) so the gas is **more compressible** than ideal.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [van-der-waals, volume-correction, covolume]
- **Source:** section-volume-correction

**Front:** How is the free (ideal) volume $V_i$ expressed in terms of the container volume $V$, number of moles $n$, and the excluded volume constant $b$?

**Hint:** Molecules take up space, so the actual space available for free translational motion is reduced.

**Solution:**
**Answer:** The free volume is expressed as $V_i = V - nb$, where $b$ is the excluded volume (or co-volume) per mole, representing four times the actual molar volume of the molecules ($b = 4 \times N_A \times \frac{4}{3}\pi r^3$).

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [van-der-waals, pressure-correction, attractive-forces]
- **Source:** section-pressure-correction

**Front:** Why is the actual measured pressure $P$ of a real gas smaller than the ideal pressure $P_{\text{ideal}}$, and how is the pressure correction term added?

**Hint:** Molecules near the container wall experience an asymmetric inward pull from neighboring bulk molecules.

**Solution:**
**Answer:** Molecules approaching the wall experience a net inward pull proportional to the square of the molar concentration ($\frac{n^2}{V^2}$). Thus, the ideal pressure is $P_{\text{ideal}} = P + \frac{an^2}{V^2}$, where $a$ is the van der Waals attraction constant.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [van-der-waals, equation-of-state, molar-form]
- **Source:** section-van-der-waals-equation

**Front:** What is the molar form of the van der Waals equation of state for $1\text{ mole}$ of a real gas in terms of molar volume $V_m$, pressure $P$, and temperature $T$?

**Hint:** Substitute molar volume $V_m = \frac{V}{n}$ and set $n = 1$ in the multi-mole van der Waals equation.

**Solution:**
**Answer:** The molar van der Waals equation is $\left(P + \frac{a}{V_m^2}\right)(V_m - b) = RT$, where $a$ corrects for intermolecular attractions and $b$ corrects for molecular volume.

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [van-der-waals, compressibility-factor, low-pressure]
- **Source:** section-verifying-z-plots-case-1

**Front:** Starting from the molar van der Waals equation, derive the approximate expression for the compressibility factor $Z$ under **low pressure** conditions.

**Hint:** At low pressure, molar volume $V_m$ is large, so $b$ is negligible compared to $V_m$, but $\frac{a}{V_m^2}$ is retained.

**Solution:**
**Answer:** 
1. Neglect $b$ so $V_m - b \approx V_m$, giving $\left(P + \frac{a}{V_m^2}\right)V_m = RT \implies PV_m + \frac{a}{V_m} = RT$.
2. Divide by $RT$: $\frac{PV_m}{RT} + \frac{a}{V_m RT} = 1$.
3. Rearrange to get $Z = 1 - \frac{a}{V_m RT} = 1 - \frac{aP}{R^2 T^2}$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [van-der-waals, compressibility-factor, high-pressure]
- **Source:** section-verifying-z-plots-case-2

**Front:** Starting from the molar van der Waals equation, derive the approximate expression for the compressibility factor $Z$ under **high pressure** conditions.

**Hint:** At high pressure, $V_m$ is very small, so the pressure correction $\frac{a}{V_m^2}$ becomes negligible compared to large $P$.

**Solution:**
**Answer:**
1. Neglect $\frac{a}{V_m^2}$ so $P + \frac{a}{V_m^2} \approx P$, giving $P(V_m - b) = RT \implies PV_m - Pb = RT$.
2. Divide by $RT$: $\frac{PV_m}{RT} - \frac{Pb}{RT} = 1$.
3. Rearrange to get $Z = 1 + \frac{Pb}{RT}$.

---

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [liquefaction, van-der-waals-constants, constant-a]
- **Source:** section-physical-meaning-and-units-of-constants-a-and-b

**Front:** Between two gases $\text{A}$ ($a = 5.44\text{ atm L}^2\text{ mol}^{-2}$) and $\text{B}$ ($a = 0.024\text{ atm L}^2\text{ mol}^{-2}$), which gas is easier to liquefy and why?

**Hint:** The van der Waals constant $a$ measures the magnitude of intermolecular attractive forces.

**Solution:**
**Answer:** 
1. Gas $\text{A}$ is easier to liquefy because it has a significantly larger $a$ value ($5.44 > 0.024$).
2. A larger $a$ signifies stronger intermolecular attractions, allowing molecules to condense into a liquid state more readily under moderate pressure and temperature.

---

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [hydrogen, helium, compressibility-factor, type-i-curve]
- **Source:** section-verifying-z-plots-case-4

**Front:** Why do hydrogen ($\text{H}_2$) and helium ($\text{He}$) exhibit a Type I compressibility curve ($Z > 1$ at all positive pressures) at $0^\circ\text{C}$ instead of dipping below $1$?

**Hint:** Consider the magnitude of the attraction constant $a$ for very small, light gas molecules at room temperature.

**Solution:**
**Answer:**
1. $\text{H}_2$ and $\text{He}$ have extremely small molecular size and very weak intermolecular attractive forces, making $a \approx 0$ at $0^\circ\text{C}$.
2. Setting $a \approx 0$ in the van der Waals equation reduces $Z$ to $1 + \frac{Pb}{RT}$, which is strictly greater than $1$ for all positive pressures $P$.

---

## Card 11
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [compressibility-factor, common-mistakes, conceptual-trap]
- **Source:** section-common-mistakes-and-jee-traps

**Front:** **JEE Trap:** A student claims that a compressibility factor $Z = 1.2$ means the gas is *more* compressible than an ideal gas because the number is greater than 1. Explain why this reasoning is incorrect.

**Hint:** Recall that $Z = \frac{V_m}{V_{m(\text{ideal})}}$ compares real volume to ideal volume at the same pressure.

**Solution:**
**Answer:**
1. $Z = 1.2$ means $V_m = 1.2 \, V_{m(\text{ideal})}$, so the real gas occupies *more* space than ideal under identical conditions due to dominant repulsive forces (molecular volume).
2. Because it resists compression, $Z > 1$ actually means the gas is **less compressible** than an ideal gas.

---

## Card 12
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [excluded-volume, covolume, molecular-geometry]
- **Source:** section-volume-correction

**Asset:** assets/excluded-volume-covolume.webp
**Front:** Based on the excluded volume diagram, what is the center-to-center distance of closest approach between two identical spherical gas molecules of radius $r$ (diameter $d = 2r$), and what is the excluded volume per mole?

**Hint:** Two colliding spheres cannot penetrate each other, so their centers are separated by $d = 2r$.

**Solution:**
**Answer:**
1. The closest center-to-center distance between two colliding molecules is $d = 2r$.
2. The excluded volume per mole is $b = 4 \times \left(\frac{4}{3}\pi r^3\right) N_A = \frac{16}{3}\pi r^3 N_A$, which is exactly four times the actual molar volume of the molecules.

---

## Card 13
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [mcq, compressibility-factor, low-pressure-behavior]
- **Source:** section-verifying-z-plots-case-1

**Front:** **Self-Test MCQ:** Which equation correctly represents the compressibility factor $Z$ of a real gas at low pressure where attractive forces predominate?
A) $Z = 1 + \frac{Pb}{RT}$
B) $Z = 1 - \frac{aP}{R^2 T^2}$
C) $Z = 1 + \frac{aP}{R^2 T^2}$
D) $Z = 1 - \frac{Pb}{RT}$

**Hint:** At low pressure, the negative correction term comes from the attraction constant $a$.

**Solution:**
**Answer:** **B** ($Z = 1 - \frac{aP}{R^2 T^2}$). At low pressure, $b$ is neglected and $Z = 1 - \frac{a}{V_m RT}$; substituting $V_m \approx \frac{RT}{P}$ yields $Z = 1 - \frac{aP}{R^2 T^2}$.

---

## Card 14
- **Type:** definition
- **Difficulty:** hard
- **Tags:** [virial-equation, second-virial-coefficient, power-series]
- **Source:** section-the-virial-equation-of-state

**Front:** What is the virial equation of state for a real gas, and what does the second virial coefficient $B$ physically represent?

**Hint:** It expresses $PV_m$ as a power series in inverse molar volume $\frac{1}{V_m}$.

**Solution:**
**Answer:**
1. The virial equation is $PV_m = RT\left(1 + \frac{B}{V_m} + \frac{C}{V_m^2} + \dots\right)$.
2. The second virial coefficient $B$ represents the net balance between repulsive molecular volume effects ($b$) and attractive forces ($\frac{-a}{RT}$), expressed as $B = b - \frac{a}{RT}$.

---

## Card 15
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [virial-equation, van-der-waals, second-virial-coefficient]
- **Source:** section-deriving-b-from-the-van-der-waals-equation

**Front:** Using the binomial expansion $(1 - x)^{-1} = 1 + x + x^2 + \dots$, derive the second virial coefficient $B = b - \frac{a}{RT}$ from the molar van der Waals equation.

**Hint:** Rearrange the van der Waals equation for $PV_m$, factor out $RT$, and expand $\left(1 - \frac{b}{V_m}\right)^{-1}$.

**Solution:**
**Answer:**
1. $P = \frac{RT}{V_m - b} - \frac{a}{V_m^2} \implies PV_m = \frac{RT}{1 - b/V_m} - \frac{a}{V_m} = RT\left(1 - \frac{b}{V_m}\right)^{-1} - \frac{a}{V_m}$.
2. Expand: $RT\left(1 + \frac{b}{V_m} + \dots\right) - \frac{a}{V_m}$.
3. Collect $\frac{1}{V_m}$ terms: $RT\left[1 + \left(b - \frac{a}{RT}\right)\frac{1}{V_m}\right]$, giving $B = b - \frac{a}{RT}$.

---

## Card 16
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [boyle-temperature, ideal-behavior, definition]
- **Source:** section-boyle-temperature-t_b

**Front:** Define the **Boyle temperature ($T_B$)** and explain why a real gas behaves ideally over a wide range of low pressures at this specific temperature.

**Hint:** Consider how thermal energy and intermolecular attractions interact when $T = T_B$.

**Solution:**
**Answer:**
1. Boyle temperature $T_B$ is the temperature at which a real gas obeys the ideal gas law ($Z = 1$) over an extended low-to-moderate pressure range.
2. At $T = T_B$, the repulsive excluded volume effect ($b$) exactly cancels out the attractive force effect ($\frac{a}{RT}$), making the second virial coefficient $B = 0$.

---

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [boyle-temperature, formula, van-der-waals-constants]
- **Source:** section-calculating-t_b-using-the-second-virial-coefficient

**Front:** What is the formula for the Boyle temperature ($T_B$) of a van der Waals gas in terms of constants $a$, $b$, and gas constant $R$?

**Hint:** Set the second virial coefficient $B = b - \frac{a}{RT}$ equal to zero and solve for $T$.

**Solution:**
**Answer:** $T_B = \frac{a}{Rb}$, obtained by setting $B = 0$ in the virial expansion expression for $B$.

---

## Card 18
- **Type:** application
- **Difficulty:** medium
- **Tags:** [boyle-temperature, calculation, problem-solving]
- **Source:** section-example-4-volume-of-a-real-gas-at-its-boyle-temperature

**Front:** A gas has van der Waals constants $a = 4.0\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.0625\text{ L mol}^{-1}$ ($R = 0.08\text{ L atm K}^{-1}\text{ mol}^{-1}$). What is its Boyle temperature, and what law does it follow at this temperature and moderate pressure?

**Hint:** First calculate $T_B = \frac{a}{Rb}$, then check what happens to real gas deviations at $T = T_B$.

**Solution:**
**Answer:**
1. $T_B = \frac{4.0}{0.08 \times 0.0625} = 800\text{ K}$.
2. At $T = 800\text{ K}$ (its Boyle temperature) and moderate pressure, the gas behaves ideally and follows the ideal gas equation $PV = nRT$.

---

## Card 19
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [boyle-temperature, temperature-regimes, compressibility-factor]
- **Source:** section-behavior-below-at-and-above-the-boyle-temperature

**Front:** Compare the behavior of the compressibility factor $Z$ at low pressure for a real gas when its temperature is (a) below $T_B$, (b) equal to $T_B$, and (c) well above $T_B$.

**Hint:** Look at whether attractive forces or repulsive forces dominate at low pressure in each temperature regime.

**Solution:**
**Answer:**
(a) **$T < T_B$:** $Z < 1$ because attractive forces dominate at low pressure (Type II dip).
(b) **$T = T_B$:** $Z \approx 1$ over a wide low-pressure range as attractions and repulsions cancel out.
(c) **$T > T_B$:** $Z > 1$ even at low pressure because thermal motion and repulsive volume effects overcome weak attractions (Type I behavior).

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [mcq, boyle-temperature, second-virial-coefficient]
- **Source:** section-calculating-t_b-using-the-second-virial-coefficient

**Front:** **Self-Test MCQ:** If a gas obeys the van der Waals equation and its second virial coefficient $B$ is zero at $300\text{ K}$, what is the significance of $300\text{ K}$ for this gas?
A) It is the critical temperature ($T_C$).
B) It is the inversion temperature ($T_i$).
C) It is the Boyle temperature ($T_B$).
D) It is the boiling point under $1\text{ atm}$.

**Hint:** Recall that $B = 0$ is the exact defining condition for the Boyle temperature.

**Solution:**
**Answer:** **C** (It is the Boyle temperature $T_B$). When the second virial coefficient $B = b - \frac{a}{RT} = 0$, the temperature is the Boyle temperature $T_B = \frac{a}{Rb}$.
