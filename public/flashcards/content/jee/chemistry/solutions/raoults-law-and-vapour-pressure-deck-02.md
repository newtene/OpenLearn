---
deckId: "jee-chemistry-solutions-raoults-law-and-vapour-pressure-deck-02"
lessonId: "jee-chemistry-solutions-raoults-law-and-vapour-pressure"
title: "Raoults Law and Non-Volatile Solutions Part 2"
subject: "Chemistry"
chapter: "Solutions"
description: "Non-volatile solute solutions, relative lowering of vapour pressure (RLVP), exact vs. approximate formulas, molar mass determination, and cylinder-piston VLE equilibria."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** non-volatile-solute, vapour-pressure-lowering, definitions
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** What happens to the vapour pressure of a volatile solvent when a non-volatile solid solute (like sugar or urea) is dissolved in it?
**Hint:** Think about surface blocking of solvent molecules by solute particles.
**Solution:**
**Answer:**
The vapour pressure of the solution decreases because non-volatile solute particles occupy part of the liquid surface, blocking solvent molecules and reducing their escaping tendency.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** non-volatile-solute, raoults-law, formula
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Write Raoult's law equation for a solution containing a non-volatile solute \(A\) in a volatile solvent \(B\).
**Hint:** Set \(P^0_A = 0\) in the general two-component Raoult's law expression.
**Solution:**
**Answer:**
\(P_S = \chi_B P^0 = \left(\frac{n_B}{n_A + n_B}\right) P^0\), where \(P^0\) is the vapour pressure of the pure solvent and \(\chi_B\) is the solvent mole fraction.

## Card 3
- **Type:** formula
- **Difficulty:** medium
- **Tags:** rlvp, relative-lowering, formula
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Define the relative lowering of vapour pressure (RLVP) and give its exact mathematical expression in terms of mole fractions.
**Hint:** RLVP is \(\frac{P^0 - P_S}{P^0}\). What does it equal according to Raoult's law?
**Solution:**
**Answer:**
\(\frac{P^0 - P_S}{P^0} = \chi_A = \frac{n_A}{n_A + n_B}\), where \(n_A\) and \(n_B\) are moles of solute and solvent.

## Card 4
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** exact-rlvp, molar-mass-derivation, algebra
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Derive the exact relation \(\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}\) from the standard RLVP expression without making any dilute-solution approximations.
**Hint:** Take the reciprocal of \(\frac{P^0}{P^0 - P_S} = \frac{n_A + n_B}{n_A}\) and subtract 1.
**Solution:**
**Answer:**
1. Start with \(\frac{P^0}{P^0 - P_S} = \frac{n_A + n_B}{n_A} = 1 + \frac{n_B}{n_A}\).
2. Subtract 1: \(\frac{P^0}{P^0 - P_S} - 1 = \frac{P_S}{P^0 - P_S} = \frac{n_B}{n_A}\).
3. Invert both sides: \(\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}\).

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** numerical, rlvp, sucrose-solution
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Calculate the vapour pressure lowering when \(50\text{ g}\) of sucrose (\(m = 342\text{ g/mol}\)) is dissolved in \(500\text{ g}\) of water (\(m = 18\text{ g/mol}\)) at \(25^\circ\text{C}\) where \(P^0 = 23.8\text{ mm Hg}\).
**Hint:** Use the dilute approximation \(\Delta P \approx \frac{n_A}{n_B} P^0\).
**Solution:**
**Answer:**
1. Moles of sucrose \(n_A = \frac{50}{342} \approx 0.146\text{ mol}\); moles of water \(n_B = \frac{500}{18} \approx 27.78\text{ mol}\).
2. \(\Delta P \approx \frac{0.146}{27.78} \times 23.8 \approx 0.124\text{ mm Hg}\).

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** dilute-vs-concentrated, rlvp-approximations, comparisons
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** When is the dilute-solution approximation \(\frac{P^0 - P_S}{P^0} \approx \frac{n_A}{n_B}\) valid, and why is the exact formula \(\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}\) preferred for concentrated solutions?
**Hint:** Look at the denominator term \((n_A + n_B)\) when \(n_A\) is very small compared to \(n_B\).
**Solution:**
**Answer:**
1. Valid only when \(n_A \ll n_B\) (very dilute solutions) so that \(n_A + n_B \approx n_B\).
2. For concentrated solutions, ignoring \(n_A\) in the denominator introduces significant calculation error; the exact formula avoids this.

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** conceptual-traps, rlvp-denominator, traps
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** What is the most common formula trap when students solve molar mass problems using RLVP?
**Hint:** Check whether \(P^0\) or \(P_S\) is in the denominator of the mole ratio side.
**Solution:**
**Answer:**
Confusing \(\frac{P^0 - P_S}{P^0} = \frac{n_A}{n_A + n_B}\) with \(\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}\). Putting \(P^0\) instead of \(P_S\) in the denominator of the exact formula leads to incorrect molar masses.

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** boiling-point-diagram, liquidus-vaporous, t-vs-composition
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Asset:** assets/binary-boiling-point.webp
**Front:** In a Temperature vs. Composition boiling point diagram for an ideal binary solution, what do the lower and upper curves represent?
**Hint:** Think about liquid boiling vs. vapour condensation boundaries.
**Solution:**
**Answer:**
1. Lower curve: Liquidus curve (boiling point vs. liquid composition \(\chi_B\)); below it is \(100\%\) liquid.
2. Upper curve: Vaporous curve (condensation temperature vs. vapour composition \(Y_B\)); above it is \(100\%\) vapour.

## Card 9
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** multiple-choice, phase-diagrams, vaporous-curve
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** In a vapour pressure vs. composition diagram for an ideal binary solution (\(P^0_A < P^0_B\)), which statement correctly describes the liquidus and vaporous curves?
**Hint:** Recall which curve is linear in liquid mole fraction versus reciprocal-linear in vapour mole fraction.
**Solution:**
**Answer:**
1. Correct Option: (B) \(P_T\) vs. \(\chi_B\) is a straight line (liquidus), while \(P_T\) vs. \(Y_B\) is a curve (vaporous) lying below it.
2. Explanation: The liquidus is linear in \(\chi_B\), while the vaporous curve bows downward because \(\frac{1}{P_T}\) is linear in \(Y_B\).

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** cylinder-piston, vle, dew-point
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** In a cylinder–piston VLE system with \(P^0_A = 0.4\text{ atm}\) and \(P^0_B = 0.6\text{ atm}\), starting with \(2\text{ mol } A\) and \(3\text{ mol } B\) as pure vapour at \(0.3\text{ atm}\), will condensation occur? Why?
**Hint:** Calculate the dew-point pressure using the vapour-composition formula.
**Solution:**
**Answer:**
1. Initial vapour mole fractions: \(Y_A = 2/5 = 0.4\), \(Y_B = 3/5 = 0.6\).
2. Dew-point pressure: \(\frac{1}{P} = \frac{0.4}{0.4} + \frac{0.6}{0.6} = 2 \implies P = 0.5\text{ atm}\).
3. Since current pressure (\(0.3\text{ atm}\)) is less than \(0.5\text{ atm}\), the system remains \(100\%\) gas; no condensation occurs.

## Card 11
- **Type:** formula
- **Difficulty:** hard
- **Tags:** dew-point, bubble-point, vle-formulas
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Distinguish between dew-point pressure and bubble-point pressure in a binary vapour-liquid equilibrium system.
**Hint:** One marks the appearance of the first liquid drop during compression; the other marks the appearance of the last vapour bubble.
**Solution:**
**Answer:**
1. Dew-point pressure: The pressure at which the first drop of liquid forms when compressing a vapour (calculated using vapour composition).
2. Bubble-point pressure: The pressure at which the last trace of vapour condenses into liquid (calculated using overall liquid composition).

## Card 12
- **Type:** formula
- **Difficulty:** hard
- **Tags:** cylinder-piston, bubble-point, numerical
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** For the cylinder-piston system with \(P^0_A = 0.4\text{ atm}\), \(P^0_B = 0.6\text{ atm}\), and overall composition \(\chi_A = 0.4, \chi_B = 0.6\), calculate the bubble-point pressure.
**Hint:** Use the liquid-composition Raoult's law equation \(P_T = \chi_A P^0_A + \chi_B P^0_B\).
**Solution:**
**Answer:**
\(P_T = (0.4 \times 0.4) + (0.6 \times 0.6) = 0.16 + 0.36 = 0.52\text{ atm}\).

## Card 13
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** molecular-weight-determination, exact-rlvp, formula
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Set up the formula for determining the molar mass \(m_A\) of a non-volatile solute of mass \(w_A\) dissolved in mass \(w_B\) of solvent of molar mass \(m_B\) using exact RLVP.
**Hint:** Substitute \(n_A = \frac{w_A}{m_A}\) and \(n_B = \frac{w_B}{m_B}\) into \(\frac{P^0 - P_S}{P_S} = \frac{n_A}{n_B}\).
**Solution:**
**Answer:**
\(\frac{P^0 - P_S}{P_S} = \frac{w_A / m_A}{w_B / m_B} = \frac{w_A m_B}{m_A w_B}\), which rearranges to solve for \(m_A\).

## Card 14
- **Type:** application
- **Difficulty:** medium
- **Tags:** numerical, molar-mass, benzene-solute
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Pure benzene vapour pressure at \(90^\circ\text{C}\) is \(1020\text{ torr}\). Dissolving \(5\text{ g}\) of solute in \(58.5\text{ g}\) benzene (\(m = 78\text{ g/mol}\)) gives \(990\text{ torr}\). Find solute molar mass.
**Hint:** Use \(\frac{P^0 - P_S}{P_S} = \frac{w_A m_B}{m_A w_B}\).
**Solution:**
**Answer:**
1. \(\frac{1020 - 990}{990} = \frac{30}{990} = \frac{1}{33}\).
2. \(\frac{1}{33} = \frac{5 \times 78}{m_A \times 58.5} \implies m_A = \frac{390 \times 33}{58.5} = 220\text{ g/mol}\).

## Card 15
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** ideal-solutions, non-volatile-solutes, conceptual
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Compare the vapour pressure expression of a volatile liquid-liquid ideal solution with that of a solution containing a non-volatile solid solute.
**Hint:** In the non-volatile case, one component has zero pure vapour pressure.
**Solution:**
**Answer:**
1. Liquid-liquid: \(P_S = \chi_A P^0_A + \chi_B P^0_B\) (both contribute).
2. Non-volatile solute: \(P_S = \chi_B P^0\) (solute contribution is zero since \(P^0_A = 0\)).

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** conceptual-traps, two-phase-region, compression
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** In compressing an ideal binary vapour mixture, why does the pressure not remain constant throughout the entire condensation process like it does for a pure substance?
**Hint:** Think about how liquid and vapour compositions change continuously as condensation proceeds between dew-point and bubble-point.
**Solution:**
**Answer:**
1. For a pure substance, phase change occurs at constant vapour pressure (boiling/condensation point).
2. For a binary solution, as condensation progresses, the composition of both coexisting phases changes continuously, requiring a continuously increasing pressure from dew-point to bubble-point.

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** multiple-choice, rlvp-calculation, sucrose
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** The vapour pressure lowering caused by adding \(50\text{ g}\) sucrose (\(342\text{ g/mol}\)) to \(500\text{ g}\) water (\(18\text{ g/mol}\)) at \(25^\circ\text{C}\) (\(P^0 = 23.8\text{ mm Hg}\)) is closest to:
**Hint:** Compute moles of sucrose and water and apply \(\Delta P \approx \frac{n_A}{n_B} P^0\).
**Solution:**
**Answer:**
1. Correct Option: (A) \(0.124\text{ mm Hg}\).
2. Explanation: \(\Delta P = \frac{50/342}{500/18} \times 23.8 = \frac{0.146}{27.78} \times 23.8 \approx 0.124\text{ mm Hg}\).

## Card 18
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** multiple-choice, multi-step-condensation, numerical
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** Starting with an equimolar solution of \(A\) (\(P^0_A = 0.4\text{ bar}\)) and \(B\) (\(P^0_B = 1.2\text{ bar}\)), find the mole fraction of \(B\) after \(2\) complete vaporisation-condensation steps.
**Hint:** Use \(\frac{n_{fB}}{n_{fA}} = \left(\frac{n_{iB}}{n_{iA}}\right)\left(\frac{P^0_B}{P^0_A}\right)^n\) with \(n = 2\).
**Solution:**
**Answer:**
1. Correct Option: (B) \(\frac{9}{10}\).
2. Explanation: \(\frac{n_{fB}}{n_{fA}} = 1 \times (\frac{1.2}{0.4})^2 = 3^2 = 9\). Mole fraction of \(B\) = \(\frac{9}{9 + 1} = \frac{9}{10}\).

## Card 19
- **Type:** application
- **Difficulty:** medium
- **Tags:** ideal-solution, linear-equation, identification
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** A binary solution has total vapour pressure \(P = 254 - 119\chi_A\) (in torr). Determine \(P^0_A\) and \(P^0_B\).
**Hint:** Evaluate the expression at \(\chi_A = 0\) (pure \(B\)) and \(\chi_A = 1\) (pure \(A\)).
**Solution:**
**Answer:**
1. At \(\chi_A = 0\) (pure \(B\)): \(P^0_B = 254 - 0 = 254\text{ torr}\).
2. At \(\chi_A = 1\) (pure \(A\)): \(P^0_A = 254 - 119(1) = 135\text{ torr}\).

## Card 20
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** multiple-choice, henry-law, raoults-law
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** Raoult's law becomes a special case of Henry's law (\(P = K_H \chi\)) when which condition is met?
**Hint:** Look at the proportionality constant in both laws.
**Solution:**
**Answer:**
1. Correct Option: (B) \(K_H = P^0\).
2. Explanation: Both laws show linear proportionality between partial pressure and mole fraction; Raoult's law corresponds to Henry's law when the Henry's constant equals the pure component vapour pressure.
