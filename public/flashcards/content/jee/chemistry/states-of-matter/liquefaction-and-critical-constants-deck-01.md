---
deckId: "jee-chemistry-states-of-matter-liquefaction-and-critical-constants-deck-01"
lessonId: "jee-chemistry-states-of-matter-liquefaction-and-critical-constants"
title: "Liquefaction Principles and Andrews Isotherms"
subject: "Chemistry"
chapter: "States of Matter"
description: "Core concepts of gas liquefaction, Andrews isotherms for carbon dioxide, critical point, and temperature-pressure conditions."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [liquefaction, physical-states, intermolecular-forces]
- **Source:** lesson-notes

**Front:** What is liquefaction of gases, and what two physical factors must be adjusted to achieve it?

**Hint:** Think about what intermolecular forces need to overcome and how molecular spacing and kinetic energy are altered.

**Solution:**
**Answer:** Liquefaction is the conversion of a gas into a liquid state. The two factors are (1) increasing pressure (to bring molecules closer together) and (2) decreasing temperature (to reduce molecular kinetic energy so intermolecular attractions can hold them together).

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [ideal-gases, kinetic-theory, liquefaction]
- **Source:** lesson-notes

**Front:** Why is it fundamentally impossible to liquefy an ideal gas regardless of how high the pressure or how low the temperature?

**Hint:** Recall the fundamental assumptions of the kinetic molecular theory regarding molecular volume and forces.

**Solution:**
**Answer:** An ideal gas is assumed to have zero intermolecular forces of attraction and negligible molecular volume. Without attractive forces to bind molecules together, no amount of compression or cooling can cause condensation.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [van-der-waals, intermolecular-forces, a-constant]
- **Source:** lesson-notes

**Front:** How do real gases differ from ideal gases regarding ease of liquefaction, and which van der Waals constant determines this behavior?

**Hint:** Real gases experience mutual attractions that depend on a specific empirical parameter in the real gas equation.

**Solution:**
**Answer:** Real gases experience intermolecular attractions governed by van der Waals constant $a$. Gases with larger $a$ values have stronger intermolecular attractions and are liquefied much more easily than gases with small $a$ values (such as $\text{H}_2$ and $\text{He}$).

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [critical-constants, van-der-waals, critical-temperature]
- **Source:** lesson-notes

**Front:** What is the mathematical expression for the critical temperature ($T_C$) of a van der Waals gas in terms of constants $a$, $b$, and $R$?

**Hint:** The numerator contains $8a$, and the denominator involves $27$, $R$, and $b$.

**Solution:**
**Answer:** 
$$
T_C = \frac{8a}{27 R b}
$$
This represents the maximum temperature above which a gas cannot be liquefied by pressure alone.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [critical-constants, van-der-waals, critical-pressure]
- **Source:** lesson-notes

**Front:** Write the formula for the critical pressure ($P_C$) of a van der Waals gas in terms of constants $a$ and $b$.

**Hint:** It depends only on $a$ and $b$, without the gas constant $R$ or temperature.

**Solution:**
**Answer:** 
$$
P_C = \frac{a}{27 b^2}
$$
This represents the minimum pressure required to liquefy the gas at its critical temperature $T_C$.

---

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [critical-constants, van-der-waals, critical-volume]
- **Source:** lesson-notes

**Front:** What is the critical molar volume ($V_C$) of a van der Waals gas expressed in terms of the co-volume $b$?

**Hint:** The critical molar volume is a simple small integer multiple of $b$.

**Solution:**
**Answer:** 
$$
V_C = 3b
$$
At the critical point, the molar volume of the gas is exactly three times the excluded volume per mole.

---

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [compressibility-factor, critical-constants, zc]
- **Source:** lesson-notes

**Front:** What is the critical compressibility factor $Z_C$ predicted by the van der Waals equation, and what does its numerical value indicate?

**Hint:** Substitute the expressions for $P_C$, $V_C$, and $T_C$ into $\frac{P_C V_C}{R T_C}$.

**Solution:**
**Answer:** 
$$
Z_C = \frac{P_C V_C}{R T_C} = \frac{3}{8} = 0.375
$$
The van der Waals model predicts a universal value of $0.375$ for all gases, independent of $a$ and $b$, though experimental values vary.

---

## Card 8
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [molecular-radius, van-der-waals, co-volume]
- **Source:** lesson-notes

**Front:** How is the van der Waals co-volume $b$ related to the molecular radius $r$ and Avogadro's number $N_A$?

**Hint:** Excluded volume per mole is four times the actual molecular volume scaled by $N_A$.

**Solution:**
**Answer:** 
$$
b = 4 N_A \left(\frac{4}{3} \pi r^3\right) = \frac{16}{3} \pi N_A r^3
$$
This equation allows experimental $b$ values to yield molecular radii.

---

## Card 9
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [cubic-equation, van-der-waals, inflection-point]
- **Source:** lesson-notes

**Front:** How does writing the van der Waals equation as a cubic polynomial in molar volume $V_m$ help determine critical constants?

**Hint:** Consider what happens to the three roots of the cubic equation as temperature and pressure approach the critical point.

**Solution:**
**Answer:** 
1. Expand the van der Waals equation into $V_m^3 - \left(b + \frac{RT}{P}\right)V_m^2 + \frac{a}{P}V_m - \frac{ab}{P} = 0$.
2. Below $T_C$, it gives three real roots (liquid, unstable, vapour).
3. At the critical point ($T_C, P_C$), all three roots coalesce into a single inflection point $V_C$, so $(V_m - V_C)^3 = 0$.

---

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [coefficient-comparison, critical-constants, derivation]
- **Source:** lesson-notes

**Front:** Outline the coefficient-equating steps used to derive $V_C = 3b$ and $P_C = \frac{a}{27b^2}$ from the cubic van der Waals equation.

**Hint:** Compare coefficients of $V_m^3 - 3V_C V_m^2 + 3V_C^2 V_m - V_C^3 = 0$ with the expanded van der Waals cubic form.

**Solution:**
**Answer:** 
1. Equate $V_m^2$ coefficients: $3V_C = b + \frac{RT_C}{P_C}$.
2. Equate $V_m$ coefficients: $3V_C^2 = \frac{a}{P_C}$.
3. Equate constant terms: $V_C^3 = \frac{ab}{P_C}$.
4. Divide constant term by $V_m$ coefficient equation to get $\frac{V_C}{3} = b \implies V_C = 3b$, then substitute into $3V_C^2 = \frac{a}{P_C}$ to get $P_C = \frac{a}{27b^2}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [andrews-isotherms, carbon-dioxide, phase-equilibrium]
- **Source:** lesson-notes

**Front:** In Thomas Andrews's $P$–$V$ isotherms for $\text{CO}_2$ (such as $13.1^\circ\text{C}$), what do the horizontal plateaus represent?

**Hint:** Think about phase coexistence during compression at temperatures below the critical temperature.

**Solution:**
**Answer:** 
1. The horizontal plateau represents the coexistence of liquid and vapour in dynamic equilibrium.
2. During this stage, volume decreases rapidly at constant pressure (the vapour pressure of the liquid) as gas condenses into liquid.

---

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** [critical-isotherm, inflection-point, carbon-dioxide]
- **Source:** lesson-notes

**Front:** What is special about the critical isotherm ($31.1^\circ\text{C}$ for $\text{CO}_2$) in Andrews's experiments regarding the liquid–vapour plateau and the slope $\frac{dP}{dV}$?

**Hint:** Notice what happens to the length of the horizontal segment as temperature increases to $31.1^\circ\text{C}$.

**Solution:**
**Answer:** 
1. The horizontal liquid–vapour plateau shrinks down to a single inflection point (critical point).
2. At this point, the slope of the isotherm is zero ($\frac{dP}{dV} = 0$), meaning the gas and liquid phases become indistinguishable.

---

## Card 13
- **Type:** application
- **Difficulty:** easy
- **Tags:** [liquefaction-criteria, critical-temperature, problem-solving]
- **Source:** lesson-notes

**Front:** At $300\text{ K}$, can nitrogen gas ($\text{N}_2$, $T_C = 126.2\text{ K}$) be liquefied by applying pressure alone? Explain.

**Hint:** Compare the operating temperature with the critical temperature of nitrogen.

**Solution:**
**Answer:** 
1. No, $\text{N}_2$ cannot be liquefied at $300\text{ K}$ by pressure alone.
2. Because $300\text{ K} > 126.2\text{ K}$ ($T > T_C$), thermal motion overcomes intermolecular attractions, and no amount of pressure can condense it into a liquid unless it is first cooled below $126.2\text{ K}$.

---

## Card 14
- **Type:** application
- **Difficulty:** hard
- **Tags:** [numerical-problem, van-der-waals, critical-temperature]
- **Source:** lesson-notes

**Front:** A gas has van der Waals constants $a = 3.59\text{ atm L}^2\text{ mol}^{-2}$ and $b = 0.0427\text{ L mol}^{-1}$. What is its approximate critical temperature $T_C$ ($R = 0.0821\text{ L atm K}^{-1}\text{ mol}^{-1}$)?

**Hint:** Use $T_C = \frac{8a}{27 R b}$ and substitute numerical values carefully.

**Solution:**
**Answer:** 
1. Formula: $T_C = \frac{8a}{27 R b}$.
2. Numerator: $8 \times 3.59 = 28.72$.
3. Denominator: $27 \times 0.0821 \times 0.0427 = 0.09465$.
4. Result: $T_C = \frac{28.72}{0.09465} \approx 303.4\text{ K}$.

---

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [intermolecular-forces, water, helium, critical-temperature]
- **Source:** lesson-notes

**Front:** Why does water ($\text{H}_2\text{O}$, $T_C = 647.3\text{ K}$) have an extremely high critical temperature compared to helium ($\text{He}$, $T_C = 5.2\text{ K}$)?

**Hint:** Consider the strength of intermolecular forces (hydrogen bonding vs. weak London dispersion forces).

**Solution:**
**Answer:** 
1. Water molecules form strong hydrogen bonds and possess large dipole-dipole attractions (high van der Waals $a$).
2. Helium atoms have extremely weak induced dipole–induced dipole (London dispersion) forces. Stronger attractions in water allow condensation even at much higher thermal kinetic energies.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [isotherms, above-tc, below-tc]
- **Source:** lesson-notes

**Front:** How do real gas isotherms above the critical temperature ($T > T_C$) differ in appearance and liquefaction behavior from those below the critical temperature ($T < T_C$)?

**Hint:** Look for the presence or absence of horizontal phase-coordination plateaus.

**Solution:**
**Answer:** 
1. Below $T_C$, isotherms exhibit a horizontal liquid-vapour coexistence plateau where liquefaction occurs.
2. Above $T_C$, isotherms lack any plateau and resemble ideal gas hyperbolas; the substance remains gaseous regardless of applied pressure.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, critical-volume, co-volume]
- **Source:** lesson-notes

**Front:** **JEE Trap:** A student claims that the critical molar volume $V_C$ of a real gas is equal to its van der Waals co-volume $b$. Explain why this is incorrect.

**Hint:** Review the cubic equation root coalescence condition at the critical inflection point.

**Solution:**
**Answer:** 
1. This is incorrect. At the critical point, the three roots of the van der Waals cubic equation coalesce to $V_C$, yielding $V_C = 3b$.
2. The critical molar volume is three times the co-volume $b$, not equal to $b$.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, high-pressure, liquefaction-limit]
- **Source:** lesson-notes

**Front:** **JEE Trap:** A student states: "If a gas is at $50^\circ\text{C}$ (above its $T_C$ of $31.1^\circ\text{C}$), we can liquefy it by applying $500\text{ atm}$ pressure." Why is this statement false?

**Hint:** Recall the precise definition of critical temperature regarding pressure alone.

**Solution:**
**Answer:** 
1. False. Critical temperature $T_C$ is the temperature above which a gas **can never be liquefied by the application of pressure alone**.
2. No matter how enormous the pressure ($500\text{ atm}$ or $5000\text{ atm}$), a gas above $T_C$ remains a supercritical fluid or gas until cooled below $T_C$.

---

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [andrews-isotherms, carbon-dioxide, phase-diagram, assets]
- **Source:** lesson-notes
- **Asset:** assets/co2-andrews-isotherms-svg.webp

**Front:** Referring to Andrews's $\text{CO}_2$ isotherms (Asset: `co2-andrews-isotherms-svg.webp`), what region encloses the two-phase liquid-vapour coexistence curve?

**Hint:** Look at the dome-shaped boundary enclosing the horizontal condensation plateaus.

**Solution:**
**Answer:** 
1. The bell-shaped (dome) region enclosing all the horizontal tie-lines represents the two-phase coexistence region where liquid and vapour exist together.
2. The peak of this dome is the critical point $O$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, critical-constants, compressibility-factor]
- **Source:** lesson-notes

**Front:** What is the theoretical value of the critical compressibility factor $Z_C$ for a van der Waals gas, and how is it derived from critical constants?

**Hint:** Evaluate the ratio $\frac{P_C V_C}{R T_C}$ using $V_C = 3b$, $P_C = \frac{a}{27b^2}$, and $T_C = \frac{8a}{27Rb}$.

**Solution:**
**Answer:** 
1. Substitute $P_C = \frac{a}{27b^2}$, $V_C = 3b$, and $T_C = \frac{8a}{27Rb}$ into $Z_C = \frac{P_C V_C}{R T_C}$.
2. Simplify the ratio: $\frac{(a/27b^2)(3b)}{R(8a/27Rb)} = \frac{a/9b}{8a/27b} = \frac{27}{72} = \frac{3}{8} = 0.375$.
