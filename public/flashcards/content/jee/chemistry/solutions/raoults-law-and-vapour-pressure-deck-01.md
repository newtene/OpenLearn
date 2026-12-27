---
deckId: "jee-chemistry-solutions-raoults-law-and-vapour-pressure-deck-01"
lessonId: "jee-chemistry-solutions-raoults-law-and-vapour-pressure"
title: "Raoults Law and Ideal Solutions Part 1"
subject: "Chemistry"
chapter: "Solutions"
description: "Core concepts of vapour pressure, ideal liquid-liquid solutions, Raoult's law formulations, partial and total pressures, and composition analysis."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** vapour-pressure, fundamental, definitions
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** What is the physical definition of vapour pressure of a liquid at a given temperature?
**Hint:** Think about the dynamic equilibrium established in a closed container between two opposing phase-change processes.
**Solution:**
**Answer:** Vapour pressure is the pressure exerted by the vapour in dynamic equilibrium with its liquid phase at a constant temperature, where the rate of evaporation equals the rate of condensation.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** raoults-law, partial-pressure, mole-fraction
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** State the mathematical expression given by Raoult's law for the partial vapour pressure $P_A$ of a volatile component $A$ in an ideal liquid mixture.
**Hint:** It relates $P_A$ to the pure vapour pressure and the component's liquid-phase mole fraction.
**Solution:**
**Answer:** \(P_A = \chi_A P^0_A\), where \(\chi_A\) is the liquid mole fraction of component $A$ and \(P^0_A\) is the vapour pressure of pure liquid $A$.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** raoults-law, total-pressure, ideal-solutions
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Write the general formula for the total vapour pressure \(P_S\) of an ideal binary liquid mixture of two volatile components $A$ and $B$.
**Hint:** Use Dalton's law combined with individual partial pressures from Raoult's law.
**Solution:**
**Answer:** \(P_S = \chi_A P^0_A + \chi_B P^0_B\), where \(\chi_A\) and \(\chi_B\) are the respective liquid-phase mole fractions.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** raoults-law, algebraic-manipulation, total-pressure
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Express the total vapour pressure \(P_S\) of an ideal binary solution purely as a linear function of \(\chi_A\) by eliminating \(\chi_B\).
**Hint:** Use the fundamental property that the sum of mole fractions in a binary mixture equals 1 (\(\chi_A + \chi_B = 1\)).
**Solution:**
**Answer:** 
1. Substitute \(\chi_B = 1 - \chi_A\) into \(P_S = \chi_A P^0_A + \chi_B P^0_B\).
2. Expand: \(P_S = \chi_A P^0_A + (1 - \chi_A) P^0_B\).
3. Rearrange to get \(P_S = \chi_A (P^0_A - P^0_B) + P^0_B\).

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** numerical, calculation, heptane-octane
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Calculate the total vapour pressure of a solution containing \(1\text{ mol}\) of heptane (\(P^0 = 92\text{ mm Hg}\)) and \(4\text{ moles}\) of octane (\(P^0 = 31\text{ mm Hg}\)).
**Hint:** Find total moles first, compute individual liquid mole fractions, then apply Raoult's law.
**Solution:**
**Answer:**
1. Total moles \(n_{\text{total}} = 1 + 4 = 5\text{ mol}\); \(\chi_{\text{heptane}} = 1/5\), \(\chi_{\text{octane}} = 4/5\).
2. \(P_S = (1/5 \times 92) + (4/5 \times 31) = 18.4 + 24.8 = 43.2\text{ mm Hg}\).

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** intermolecular-forces, vapour-pressure, trends
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** How does the vapour pressure of a pure liquid relate to its intermolecular attraction forces (I.M.A.F.)?
**Hint:** Consider how tightly molecules are held in the liquid phase and their escaping tendency.
**Solution:**
**Answer:**
1. Vapour pressure is inversely proportional to intermolecular attraction forces.
2. Stronger intermolecular forces make it harder for molecules to escape into the gas phase, lowering vapour pressure.

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** conceptual-traps, mole-fractions, liquid-vs-vapour
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Why is it a common mistake to substitute vapour-phase mole fractions (\(Y_A\)) directly into Raoult's law equation \(P_S = \chi_A P^0_A + \chi_B P^0_B\)?
**Hint:** Examine what \(\chi_A\) strictly represents in Raoult's law definition.
**Solution:**
**Answer:**
1. \(\chi_A\) in Raoult's law strictly denotes the **liquid-phase** mole fraction, not the vapour-phase mole fraction (\(Y_A\)).
2. Vapour composition requires combining Dalton's law with Raoult's law.

## Card 8
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** graphs, liquidus-curve, linear-dependence
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Asset:** assets/raoults-law-ideal.webp
**Front:** In a standard Raoult's law \(P_T\) vs. \(\chi_B\) plot for an ideal binary solution where \(P^0_A < P^0_B\), what geometric shape does the total pressure line form?
**Hint:** Look at the linear equation \(P_T = P^0_A + \chi_B (P^0_B - P^0_A)\).
**Solution:**
**Answer:**
1. The total vapour pressure line is a straight line connecting \(P^0_A\) (at \(\chi_B = 0\)) and \(P^0_B\) (at \(\chi_B = 1\)).
2. Its slope is equal to \((P^0_B - P^0_A)\).

## Card 9
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** multiple-choice, raoults-law, formula-identification
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** According to Raoult's law for an ideal binary solution of volatile liquids, what is the correct expression for total vapour pressure \(P_S\) in terms of \(\chi_A\)?
**Hint:** Expand \(\chi_B\) as \(1 - \chi_A\) in the sum of partial pressures.
**Solution:**
**Answer:**
1. Correct Option: (A) \(P_S = \chi_A (P^0_A - P^0_B) + P^0_B\).
2. Derivation: Substituting \(\chi_B = 1 - \chi_A\) into \(\chi_A P^0_A + \chi_B P^0_B\) yields this linear form.

## Card 10
- **Type:** definition
- **Difficulty:** medium
- **Tags:** henry-law, raoults-law, comparison
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** State Henry's law for a gas dissolving in a liquid and explain how Raoult's law relates to it as a special case.
**Hint:** Compare the proportionality constants \(K_H\) and \(P^0\).
**Solution:**
**Answer:**
1. Henry's law states \(P = K_H \chi\).
2. Raoult's law states \(P = P^0 \chi\).
3. Raoult's law is the special case where the Henry's constant \(K_H\) equals the pure component vapour pressure \(P^0\).

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** vapour-phase, dalton-law, composition
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Write the combination of Dalton's law and Raoult's law that relates partial pressure \(P_A\), total pressure \(P_S\), and vapour mole fraction \(Y_A\).
**Hint:** Dalton's law gives \(P_A = Y_A P_S\), and Raoult's law gives \(P_A = \chi_A P^0_A\).
**Solution:**
**Answer:**
\(Y_A P_S = \chi_A P^0_A\), which equates the partial pressure from the vapour phase to the partial pressure from the liquid phase.

## Card 12
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** vapour-composition, reciprocal-pressure, derivation
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Derive the reciprocal total pressure formula \(\frac{1}{P_S} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}\) starting from liquid mole fractions expressed in terms of vapour composition.
**Hint:** Isolate \(\chi_A\) and \(\chi_B\) from Dalton-Raoult equality and use \(\chi_A + \chi_B = 1\).
**Solution:**
**Answer:**
1. From \(Y_A P_S = \chi_A P^0_A\), we get \(\chi_A = \frac{Y_A P_S}{P^0_A}\) (and similarly for \(\chi_B\)).
2. Summing \(\chi_A + \chi_B = 1\) gives \(\frac{Y_A P_S}{P^0_A} + \frac{Y_B P_S}{P^0_B} = 1\).
3. Dividing both sides by \(P_S\) yields \(\frac{1}{P_S} = \frac{Y_A}{P^0_A} + \frac{Y_B}{P^0_B}\).

## Card 13
- **Type:** application
- **Difficulty:** medium
- **Tags:** boiling-point, atmospheric-pressure, numerical
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Benzene has a vapour pressure of \(900\text{ torr}\) and toluene \(360\text{ torr}\) at \(88^\circ\text{C}\). Find the mole fraction of benzene in a mixture boiling at \(88^\circ\text{C}\) under \(1\text{ atm}\) (\(760\text{ torr}\)).
**Hint:** Set total vapour pressure equal to \(760\text{ torr}\) in Raoult's law equation.
**Solution:**
**Answer:**
1. Let benzene mole fraction be \(\chi\); toluene is \(1 - \chi\).
2. \(760 = 900\chi + 360(1 - \chi) \implies 400 = 540\chi\).
3. \(\chi = \frac{400}{540} \approx 0.74\).

## Card 14
- **Type:** comparison
- **Difficulty:** hard
- **Tags:** distillation, vapour-richness, volatility
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Prove or explain why the vapour phase in an ideal binary solution is always richer in the more volatile component compared to the liquid phase.
**Hint:** Take the ratio \(\frac{Y_A}{Y_B}\) and compare it with \(\frac{\chi_A}{\chi_B}\) when \(P^0_A > P^0_B\).
**Solution:**
**Answer:**
1. \(\frac{Y_A}{Y_B} = \frac{P_A / P_S}{P_B / P_S} = \frac{\chi_A P^0_A}{\chi_B P^0_B}\).
2. If \(A\) is more volatile (\(P^0_A > P^0_B\)), then \(\frac{P^0_A}{P^0_B} > 1\), which gives \(\frac{Y_A}{Y_B} > \frac{\chi_A}{\chi_B}\).

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** graphical-traps, vapour-composition-plot, curvature
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Why does plotting total vapour pressure \(P_T\) against vapour mole fraction \(Y_B\) produce a downward-bowing curve rather than a straight line?
**Hint:** Look at the mathematical form of the reciprocal relation \(\frac{1}{P_T} = \frac{1}{P^0_A} + Y_B(\frac{1}{P^0_B} - \frac{1}{P^0_A})\).
**Solution:**
**Answer:**
1. The relation linear in vapour composition is \(\frac{1}{P_T}\), not \(P_T\) itself.
2. Taking the reciprocal to solve for \(P_T\) introduces non-linear curvature (downward bowing).

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** vapour-phase-calculation, mole-fraction, numerical
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** Liquids \(A\) and \(B\) form an ideal solution with \(P^0_A = 0.2\text{ atm}\) and \(P^0_B = 0.5\text{ atm}\). Find \(Y_A\) above a solution with \(\chi_A = 0.25\).
**Hint:** Calculate partial pressures \(P_A\) and \(P_B\), total pressure \(P_S\), then divide \(P_A / P_S\).
**Solution:**
**Answer:**
1. \(P_A = 0.25 \times 0.2 = 0.05\text{ atm}\); \(P_B = 0.75 \times 0.5 = 0.375\text{ atm}\); \(P_S = 0.425\text{ atm}\).
2. \(Y_A = \frac{0.05}{0.425} = \frac{2}{17}\).

## Card 17
- **Type:** formula
- **Difficulty:** medium
- **Tags:** simultaneous-equations, pure-vapour-pressure, two-step-addition
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** In a two-step mole addition problem where adding solvent moles changes total pressure, how do you set up the simultaneous equations for \(P^0_A\) and \(P^0_B\)?
**Hint:** Write Raoult's law for the initial composition and the new composition after adding moles.
**Solution:**
**Answer:**
1. Initial solution: \(P_1 = \frac{n_A}{n_A + n_{B1}} P^0_A + \frac{n_{B1}}{n_A + n_{B1}} P^0_B\).
2. After adding \(\Delta n_B\): \(P_2 = \frac{n_A}{n_A + n_{B1} + \Delta n_B} P^0_A + \frac{n_{B1} + \Delta n_B}{n_A + n_{B1} + \Delta n_B} P^0_B\).
3. Solve the two linear equations simultaneously.

## Card 18
- **Type:** definition
- **Difficulty:** easy
- **Tags:** boiling-point, physical-definition, phase-transition
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Define the boiling point of a liquid in terms of its vapour pressure and external atmospheric pressure.
**Hint:** When does bubble formation begin throughout the bulk liquid?
**Solution:**
**Answer:**
The boiling point of a liquid is the temperature at which its vapour pressure becomes exactly equal to the external atmospheric pressure.

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** multi-step-condensation, distillation-formula, derivation-steps
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.md

**Front:** Write the formula for the mole ratio \(\frac{n_{fB}}{n_{fA}}\) after \(n\) steps of successive vaporisation and complete condensation of an ideal binary solution.
**Hint:** Each step multiplies the mole ratio by the pure vapour pressure ratio \(\frac{P^0_B}{P^0_A}\).
**Solution:**
**Answer:**
\(\frac{n_{fB}}{n_{fA}} = \left(\frac{n_{iB}}{n_{iA}}\right) \left(\frac{P^0_B}{P^0_A}\right)^n\), where \(n\) is the number of condensation steps at constant temperature.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** multiple-choice, phase-diagrams, liquidus-vaporous
- **Source:** public/openlearn/content/jee/chemistry/solutions/raoults-law-and-vapour-pressure.quiz.json

**Front:** In a vapour pressure vs. composition diagram for an ideal binary solution (\(P^0_A < P^0_B\)), what is the physical state between the liquidus and vaporous curves?
**Hint:** Consider the coexistence region between \(100\%\) liquid and \(100\%\) vapour.
**Solution:**
**Answer:**
1. Correct Option: (B) \(P_T\) vs. \(\chi_B\) is a straight line (liquidus), while \(P_T\) vs. \(Y_B\) is a curve (vaporous) lying below it, with both phases coexisting between them.
2. Explanation: Above the liquidus is \(100\%\) liquid, below the vaporous is \(100\%\) vapour, and the intermediate region contains coexisting liquid and vapour.
