---
deckId: "jee-chemistry-states-of-matter-liquefaction-and-critical-constants-deck-02"
lessonId: "jee-chemistry-states-of-matter-liquefaction-and-critical-constants"
title: "Critical Constant Calculations and Experimental Data"
subject: "Chemistry"
chapter: "States of Matter"
description: "Advanced numerical calculations involving critical constants, molecular radii from co-volume, experimental gas comparisons, and trap analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [critical-temperature, tc-definition, phase-transition]
- **Source:** lesson-notes

**Front:** Define Critical Temperature ($T_C$) in precise thermodynamic terms regarding the liquid state.

**Hint:** Think about the upper thermal limit for the existence of the liquid phase.

**Solution:**
**Answer:** 
Critical temperature is the specific temperature above which a substance can no longer exist as a liquid, regardless of how high the applied pressure is.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [critical-pressure, pc-definition, liquefaction]
- **Source:** lesson-notes

**Front:** Define Critical Pressure ($P_C$) with respect to liquefaction at the critical temperature.

**Hint:** It represents the threshold pressure at $T_C$.

**Solution:**
**Answer:** 
Critical pressure is the minimum pressure required to liquefy a gas exactly at its critical temperature $T_C$.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [critical-volume, vc-definition, molar-volume]
- **Source:** lesson-notes

**Front:** Define Critical Volume ($V_C$) and specify its standard units in molar terms.

**Hint:** It is the volume of a specific amount of gas under critical conditions.

**Solution:**
**Answer:** 
Critical volume is the volume occupied by exactly one mole of a gas at its critical temperature $T_C$ and critical pressure $P_C$. Its standard units are $\text{L mol}^{-1}$ or $\text{cm}^3\text{ mol}^{-1}$.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [co-volume-formula, tc-pc-ratio, van-der-waals]
- **Source:** lesson-notes

**Front:** How can the van der Waals co-volume $b$ be calculated directly from the critical temperature $T_C$ and critical pressure $P_C$?

**Hint:** Take the ratio $\frac{T_C}{P_C}$ to eliminate constant $a$.

**Solution:**
**Answer:** 
$$
b = \frac{R T_C}{8 P_C}
$$
This formula links macroscopic critical constants directly to molecular size parameter $b$.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [constant-a, van-der-waals, critical-constants]
- **Source:** lesson-notes

**Front:** Express the van der Waals constant $a$ in terms of critical pressure $P_C$ and critical temperature $T_C$.

**Hint:** Substitute $b = \frac{R T_C}{8 P_C}$ into $P_C = \frac{a}{27b^2}$.

**Solution:**
**Answer:** 
$$
a = \frac{27 R^2 T_C^2}{64 P_C}
$$
This formula allows estimation of intermolecular attraction parameter $a$ from experimental critical data.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [constant-b, critical-temperature, critical-volume]
- **Source:** lesson-notes

**Front:** How is the van der Waals co-volume $b$ related to the critical molar volume $V_C$?

**Hint:** Recall the cubic polynomial root coalescence result.

**Solution:**
**Answer:** 
$$
b = \frac{V_C}{3} \quad \text{or} \quad V_C = 3b
$$
The critical molar volume is three times the excluded volume per mole.

---

## Card 7
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [molecular-radius, derivation, co-volume]
- **Source:** lesson-notes

**Front:** Using $b = \frac{R T_C}{8 P_C}$, write the full expression for the molecular radius $r$ in terms of $R$, $T_C$, $P_C$, and $N_A$.

**Hint:** Equate $b = \frac{16}{3}\pi N_A r^3$ with $\frac{R T_C}{8 P_C}$ and solve for $r$.

**Solution:**
**Answer:** 
$$
r = \left(\frac{3 R T_C}{128 \pi N_A P_C}\right)^{1/3}
$$
This relates macroscopic critical constants to microscopic molecular dimensions.

---

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [inversion-temperature, boyle-temperature, critical-temperature]
- **Source:** lesson-notes

**Front:** For a van der Waals gas, how does the critical temperature $T_C$ relate to the Boyle temperature $T_B$ ($\frac{a}{Rb}$)?

**Hint:** Compare $T_C = \frac{8a}{27Rb}$ with $T_B = \frac{a}{Rb}$.

**Solution:**
**Answer:** 
$$
T_C = \frac{8}{27} T_B \approx 0.296 T_B
$$
The critical temperature is roughly $30\%$ of the Boyle temperature for any van der Waals gas.

---

## Card 9
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [ratio-derivation, tc-pc-ratio, van-der-waals]
- **Source:** lesson-notes

**Front:** Derive the expression $b = \frac{R T_C}{8 P_C}$ starting from $T_C = \frac{8a}{27Rb}$ and $P_C = \frac{a}{27b^2}$.

**Hint:** Form the ratio $\frac{T_C}{P_C}$ and simplify terms.

**Solution:**
**Answer:** 
1. Ratio $\frac{T_C}{P_C} = \frac{8a / (27Rb)}{a / (27b^2)} = \frac{8a}{27Rb} \times \frac{27b^2}{a}$.
2. Simplify: $\frac{T_C}{P_C} = \frac{8b}{R}$.
3. Rearrange: $b = \frac{R T_C}{8 P_C}$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [zc-derivation, compressibility-factor, algebra]
- **Source:** lesson-notes

**Front:** Show step-by-step how $Z_C = \frac{3}{8}$ is obtained from the standard critical constant formulas.

**Hint:** Substitute $P_C = \frac{a}{27b^2}$, $V_C = 3b$, and $T_C = \frac{8a}{27Rb}$ into $Z_C$.

**Solution:**
**Answer:** 
1. $Z_C = \frac{P_C V_C}{R T_C}$.
2. Substitute: $Z_C = \frac{\left(\frac{a}{27b^2}\right)(3b)}{R \left(\frac{8a}{27Rb}\right)}$.
3. Numerator becomes $\frac{a}{9b}$; denominator becomes $\frac{8a}{27b}$.
4. Divide: $\frac{a}{9b} \times \frac{27b}{8a} = \frac{27}{72} = \frac{3}{8} = 0.375$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [experimental-data, water, helium, critical-temperature]
- **Source:** lesson-notes

**Front:** Based on experimental critical data, why does water ($\text{H}_2\text{O}$, $T_C = 647.3\text{ K}$) liquefy readily under mild conditions while helium ($\text{He}$, $T_C = 5.2\text{ K}$) requires extreme cryogenic cooling?

**Hint:** Compare their critical temperatures and intermolecular bonding strengths.

**Solution:**
**Answer:** 
1. Water has an extremely high $T_C$ ($647.3\text{ K}$) due to strong hydrogen bonding, meaning it remains liquid at room temperature and standard pressure.
2. Helium has an exceptionally low $T_C$ ($5.2\text{ K}$), so thermal energy disrupts weak dispersion forces until cooled close to absolute zero.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-problem, molecular-radius, calculation]
- **Source:** lesson-notes

**Front:** Given $T_C = 304.2\text{ K}$ and $P_C = 72.9\text{ atm}$ for $\text{CO}_2$ ($R = 0.082\text{ L atm K}^{-1}\text{ mol}^{-1}$), calculate co-volume $b$ in $\text{cm}^3\text{ mol}^{-1}$.

**Hint:** Use $b = \frac{R T_C}{8 P_C}$ and convert litres to cubic centimetres.

**Solution:**
**Answer:** 
1. Formula: $b = \frac{R T_C}{8 P_C} = \frac{0.082 \times 304.2}{8 \times 72.9}$.
2. Numerator = $24.9444$; Denominator = $583.2$.
3. $b = 0.04277\text{ L mol}^{-1} = 42.77\text{ cm}^3\text{ mol}^{-1}$.

---

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** [critical-pressure, carbon-dioxide, problem-solving]
- **Source:** lesson-notes

**Front:** If a gas has van der Waals constants $a = 4.0\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.030\text{ L mol}^{-1}$, what is its critical pressure $P_C$?

**Hint:** Use $P_C = \frac{a}{27b^2}$.

**Solution:**
**Answer:** 
1. Formula: $P_C = \frac{a}{27b^2}$.
2. Calculate $b^2 = (0.030)^2 = 0.0009$.
3. Denominator = $27 \times 0.0009 = 0.0243$.
4. $P_C = \frac{4.0}{0.0243} \approx 164.6\text{ atm}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [molar-volume, critical-volume, calculation]
- **Source:** lesson-notes

**Front:** Calculate the critical molar volume $V_C$ of a gas whose co-volume $b = 0.050\text{ L mol}^{-1}$. What volume does $2\text{ moles}$ of this gas occupy at the critical point?

**Hint:** First find $V_C$ for 1 mole, then scale by the number of moles.

**Solution:**
**Answer:** 
1. Critical molar volume for 1 mole: $V_C = 3b = 3 \times 0.050 = 0.150\text{ L mol}^{-1}$.
2. For $2\text{ moles}$: $V_{\text{total}} = 2 \times 0.150 = 0.300\text{ L}$ ($300\text{ cm}^3$).

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [gas-comparison, critical-temperature, liquefaction-ease]
- **Source:** lesson-notes

**Front:** Between ammonia ($\text{NH}_3$, $T_C = 405.0\text{ K}$) and methane ($\text{CH}_4$, $T_C = 190.6\text{ K}$), which gas is easier to liquefy at room temperature ($298\text{ K}$)? Explain.

**Hint:** Check which gas has its critical temperature above room temperature.

**Solution:**
**Answer:** 
1. Ammonia ($\text{NH}_3$) can be liquefied at room temperature because $298\text{ K} < 405.0\text{ K}$ ($T < T_C$).
2. Methane cannot be liquefied at room temperature because $298\text{ K} > 190.6\text{ K}$ ($T > T_C$). Thus, $\text{NH}_3$ is much easier to liquefy.

---

## Card 16
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** [van-der-waals, ideal-gas, compressibility-factor]
- **Source:** lesson-notes

**Front:** Why does the theoretical van der Waals prediction $Z_C = 0.375$ show poor agreement with experimental compressibility factors of real gases (which typically range from $0.20$ to $0.30$)?

**Hint:** Consider limitations of the van der Waals equation near phase transitions.

**Solution:**
**Answer:** 
1. The van der Waals equation is an approximation that assumes constants $a$ and $b$ are completely independent of temperature and density.
2. Near the critical point, strong molecular clustering and cooperative fluctuations cause real fluid behaviour to deviate significantly from the simple cubic model.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, units, critical-volume]
- **Source:** lesson-notes

**Front:** **JEE Trap:** In calculating $P_C = \frac{a}{27b^2}$, a student uses $a$ in $\text{atm L}^2\text{ mol}^{-2}$ and $b$ in $\text{mL mol}^{-1}$ without converting units. What error occurs?

**Hint:** Check unit consistency between litres and millilitres.

**Solution:**
**Answer:** 
1. Inconsistent units for volume ($L^2$ vs $\text{mL}^2$) will cause a massive numerical error of a factor of $10^6$ in $P_C$.
2. Both $a$ and $b$ must be expressed in consistent volume units (typically litres or cubic decimetres).

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, temperature-scale, absolute-temperature]
- **Source:** lesson-notes

**Front:** **JEE Trap:** A student plugs Celsius temperatures directly into the critical temperature formula $T_C = \frac{8a}{27Rb}$. Why does this yield completely incorrect results?

**Hint:** Gas law calculations and thermodynamic formulas always require a specific absolute temperature scale.

**Solution:**
**Answer:** 
1. All thermodynamic equations, including van der Waals and critical constant formulas, require **Kelvin absolute temperature ($T$)**, never Celsius ($^\circ\text{C}$).
2. Using Celsius temperatures distorts ratios and gas constant calculations entirely.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [real-gas-isotherms, critical-point, assets]
- **Source:** lesson-notes
- **Asset:** assets/real-gas-isotherms-svg.webp

**Front:** Referring to the real gas isotherms diagram (Asset: `real-gas-isotherms-svg.webp`), what condition characterizes the inflection point on the critical isotherm?

**Hint:** Look at the first and second derivatives of pressure with respect to volume at the critical point.

**Solution:**
**Answer:** 
1. At the critical inflection point, both the first derivative and second derivative of pressure with respect to volume vanish: $\frac{dP}{dV} = 0$ and $\frac{d^2P}{dV^2} = 0$.
2. The isotherm flattens instantaneously into a horizontal tangent without forming a finite plateau.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-derived, hard-questions, critical-constants]
- **Source:** lesson-notes

**Front:** For a certain real gas, if the ratio of critical temperature to critical pressure $\frac{T_C}{P_C} = 4.18\text{ K atm}^{-1}$, what is the value of the van der Waals co-volume $b$ ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$)?

**Hint:** Use the derived relation $b = \frac{R T_C}{8 P_C}$.

**Solution:**
**Answer:** 
1. Formula: $b = \frac{R (T_C / P_C)}{8}$.
2. Substitute values: $b = \frac{0.0821 \times 4.18}{8} = \frac{0.34317}{8} \approx 0.0429\text{ L mol}^{-1}$ ($42.9\text{ cm}^3\text{ mol}^{-1}$).
