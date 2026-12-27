---
deckId: "jee-chemistry-chemical-equilibrium-thermodynamics-of-chemical-equilibrium-deck-01"
lessonId: "jee-chemistry-chemical-equilibrium-thermodynamics-of-chemical-equilibrium"
title: "Thermodynamics of Chemical Equilibrium Deck 1"
subject: "Chemistry"
chapter: "Chemical Equilibrium"
description: "Covers Gibbs free energy, reaction quotient, standard state, and the relation between delta G degrees and equilibrium constant."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [gibbs-free-energy, thermodynamics, equilibrium]
- **Source:** lesson-intro

**Front:**
What thermodynamic quantity acts in a chemical reaction at constant temperature and pressure analogously to potential energy determining the position of a ball rolling into a valley?

**Hint:**
Think of the function $G$ that reaches a minimum at equilibrium.

**Solution:**
**Answer:**
1. **Gibbs Free Energy ($G$):** In chemical systems at constant $T$ and $P$, $G$ serves as the thermodynamic potential.
2. **Minimum State:** The system evolves spontaneously toward the composition where $G$ is at its minimum, which corresponds to chemical equilibrium.

---

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gibbs-free-energy, reaction-quotient, equation]
- **Source:** lesson-section-2

**Front:**
State the general thermodynamic equation relating the non-standard Gibbs free energy change ($\Delta G$) to the standard Gibbs free energy change ($\Delta G^\circ$), gas constant ($R$), temperature ($T$), and reaction quotient ($Q$).

**Hint:**
It includes the standard term plus an $RT \ln Q$ adjustment.

**Solution:**
**Answer:**
1. **Equation:** $\Delta G = \Delta G^\circ + RT \ln Q$.
2. **Variables:** $\Delta G$ is free energy change under arbitrary conditions, $\Delta G^\circ$ is standard free energy change, $R$ is gas constant, $T$ is temperature, and $Q$ is reaction quotient.

---

## Card 3
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [standard-state, pressure, concentration]
- **Source:** lesson-section-2

**Front:**
What are the standard state definitions for gases (pressure) and solutions (concentration) when defining standard thermodynamic quantities and equilibrium constants?

**Hint:**
Gases use bar, solutions use M.

**Solution:**
**Answer:**
1. **Gases:** Standard pressure is $1\text{ bar}$.
2. **Solutions:** Standard concentration is $1\text{ M}$.
3. **Temperature:** Any specified temperature, with $25^\circ\text{C}$ ($298\text{ K}$) as the default.

---

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** [dimensionless, standard-state, logarithm]
- **Source:** lesson-section-2

**Front:**
Why must concentrations and partial pressures be divided by their respective standard state values ($1\text{ M}$ or $1\text{ bar}$) before calculating $Q$ or $K_{\text{eq}}$ in thermodynamic expressions like $\ln Q$?

**Hint:**
Think about the mathematical domain of logarithmic functions such as $\ln$.

**Solution:**
**Answer:**
1. **Dimensionless Arguments:** Logarithms ($\ln$ or $\log_{10}$) can only take dimensionless quantities as arguments.
2. **Standard State Scaling:** Dividing by $1\text{ M}$ or $1\text{ bar}$ cancels units, making $Q$ and $K_{\text{eq}}$ dimensionless ratios.

---

## Card 5
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [equilibrium, derivation, delta-g]
- **Source:** lesson-section-3

## Asset: assets/vant-hoff-endothermic.webp

**Front:**
Starting from the general relation $\Delta G = \Delta G^\circ + RT \ln Q$, derive the fundamental thermodynamic bridge equation $\Delta G^\circ = -RT \ln K_{\text{eq}}$.

**Hint:**
Substitute the specific values that characterize a system precisely at equilibrium ($\Delta G$ and $Q$).

**Solution:**
**Answer:**
1. **Equilibrium Conditions:** At equilibrium, net free energy change $\Delta G = 0$ and the reaction quotient equals the equilibrium constant ($Q = K_{\text{eq}}$).
2. **Substitution:** Substitute into $\Delta G = \Delta G^\circ + RT \ln Q$ to get $0 = \Delta G^\circ + RT \ln K_{\text{eq}}$.
3. **Rearrangement:** Solve for $\Delta G^\circ$ to yield $\Delta G^\circ = -RT \ln K_{\text{eq}}$.

---

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [delta-g-zero, equilibrium-constant, favorability]
- **Source:** lesson-section-3

**Front:**
Compare the signs of $\Delta G^\circ$ and their implications for product versus reactant favorability at equilibrium using $\Delta G^\circ = -RT \ln K_{\text{eq}}$.

**Hint:**
Consider $\Delta G^\circ < 0$, $\Delta G^\circ > 0$, and $\Delta G^\circ = 0$.

**Solution:**
**Answer:**
1. **$\Delta G^\circ < 0$:** Implies $\ln K_{\text{eq}} > 0$, so $K_{\text{eq}} > 1$ (products are favored at equilibrium).
2. **$\Delta G^\circ > 0$:** Implies $\ln K_{\text{eq}} < 0$, so $K_{\text{eq}} < 1$ (reactants are favored at equilibrium).
3. **$\Delta G^\circ = 0$:** Implies $K_{\text{eq}} = 1$ (reactants and products are equally favored).

---

## Card 7
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [enthalpy, entropy, gibbs-free-energy]
- **Source:** lesson-section-3

**Front:**
Write the combination of the standard Gibbs free energy definition ($\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$) with the equilibrium constant relation ($\Delta G^\circ = -RT \ln K_{\text{eq}}$).

**Hint:**
Equate the two expressions for $\Delta G^\circ$.

**Solution:**
**Answer:**
1. **Combined Equation:** $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}$.
2. **Components:** $\Delta H^\circ$ is standard reaction enthalpy, $\Delta S^\circ$ is standard reaction entropy, and $T$ is temperature in Kelvin.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [spontaneity, entropy, enthalpy, equilibrium]
- **Source:** lesson-section-3

**Front:**
If a reaction has a positive standard enthalpy change ($\Delta H^\circ > 0$) and a positive standard entropy change ($\Delta S^\circ > 0$), under what temperature conditions will products be favored at equilibrium ($K_{\text{eq}} > 1$)?

**Hint:**
Examine $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ and when $\Delta G^\circ < 0$.

**Solution:**
**Answer:**
1. **Condition for Product Favorability:** We require $\Delta G^\circ < 0$, which means $\Delta H^\circ - T\Delta S^\circ < 0$ or $T > \frac{\Delta H^\circ}{\Delta S^\circ}$.
2. **Conclusion:** Products are favored at **high temperatures** where the entropy term ($T\Delta S^\circ$) overcomes the endothermic enthalpy penalty ($\Delta H^\circ$).

---

## Card 9
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, delta-g, equilibrium]
- **Source:** lesson-common-mistakes

**Front:**
Explain the common misconception that $\Delta G^\circ$ must always be zero at chemical equilibrium. Why is this incorrect?

**Hint:**
Distinguish between $\Delta G$ (at any moment) and $\Delta G^\circ$ (standard state).

**Solution:**
**Answer:**
1. **The Difference:** At equilibrium, $\Delta G = 0$ (the net reaction driving force is zero), whereas $\Delta G^\circ = -RT \ln K_{\text{eq}}$.
2. **When $\Delta G^\circ = 0$:** $\Delta G^\circ$ is only zero when $K_{\text{eq}} = 1$. For any other equilibrium constant, $\Delta G^\circ$ is non-zero.

---

## Card 10
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [worked-examples, delta-g-zero, equilibrium-constant]
- **Source:** lesson-worked-examples-1

**Front:**
For a reaction at $300\text{ K}$, if $\Delta H^\circ = 18\text{ kcal}$ and $\Delta S^\circ = 30\text{ cal K}^{-1}$ with $R = 2\text{ cal mol}^{-1}\text{ K}^{-1}$, what formula links $\Delta G^\circ$ to $K_p^\circ$?

**Hint:**
Express $\Delta G^\circ$ in terms of $R$, $T$, and $\ln K_p^\circ$.

**Solution:**
**Answer:**
1. **Formula:** $\Delta G^\circ = -RT \ln K_p^\circ$.
2. **Substitution:** $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_p^\circ$, yielding $9\text{ kcal} = -0.6 \ln K_p^\circ \implies K_p^\circ = e^{-15}$.

---

## Card 11
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [reaction-quotient, quotient, equilibrium]
- **Source:** lesson-section-2

**Front:**
What does the reaction quotient $Q$ measure in a reversible chemical system compared to the equilibrium constant $K_{\text{eq}}$?

**Hint:**
One describes instantaneous composition, the other composition at equilibrium.

**Solution:**
**Answer:**
1. **Reaction Quotient ($Q$):** Measures the ratio of product concentrations/pressures to reactants at **any arbitrary moment** during the reaction.
2. **Equilibrium Constant ($K_{\text{eq}}$):** Represents that ratio specifically when the system has attained **thermodynamic equilibrium**.

---

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [q-vs-k, spontaneity, reaction-shift]
- **Source:** lesson-section-2

**Front:**
Based on the sign of $\Delta G = \Delta G^\circ + RT \ln Q$, what is the direction of spontaneous reaction when $Q < K_{\text{eq}}$ versus when $Q > K_{\text{eq}}$?

**Hint:**
Examine the sign of $\ln(Q / K_{\text{eq}})$.

**Solution:**
**Answer:**
1. **When $Q < K_{\text{eq}}$:** $\ln(Q/K_{\text{eq}}) < 0$, making $\Delta G < 0$, so the reaction proceeds spontaneously in the **forward** direction.
2. **When $Q > K_{\text{eq}}$:** $\ln(Q/K_{\text{eq}}) > 0$, making $\Delta G > 0$, so the reaction proceeds spontaneously in the **backward** direction.

---

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [free-energy-curve, minimum, equilibrium]
- **Source:** lesson-intro

**Front:**
Describe the profile of Gibbs free energy ($G$) versus reaction progress for a closed system at constant temperature and pressure. Where is equilibrium located on this curve?

**Hint:**
Think of a U-shaped potential well.

**Solution:**
**Answer:**
1. **Curve Shape:** A plot of $G$ versus reaction progress yields a smooth U-shaped curve starting high at pure reactants and ending high at pure products.
2. **Equilibrium Position:** Equilibrium sits precisely at the **global minimum** of the curve where slope is zero.

---

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [units, gas-constant, calculation-trap]
- **Source:** lesson-common-mistakes

**Front:**
What is the most common unit-mismatch trap when calculating $\Delta G^\circ$ from $\Delta H^\circ$ (in $\text{kcal}$) and $\Delta S^\circ$ (in $\text{cal K}^{-1}$)?

**Hint:**
Check the conversion factor between calories and kilocalories.

**Solution:**
**Answer:**
1. **The Trap:** Directly combining $\Delta H^\circ$ in $\text{kcal}$ with $\Delta S^\circ$ in $\text{cal K}^{-1}$ without converting units.
2. **The Fix:** Convert both to the same energy unit by dividing $\Delta S^\circ$ by $1000$ to get $\text{kcal K}^{-1}$.

---

## Card 15
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [standard-state, self-test, mcq-anchor]
- **Source:** lesson-quiz-1

**Front:**
(Self-Test Anchor) Which standard state specification is correct for pressure and concentration in thermochemical equilibrium calculations?

**Hint:**
Review standard state reference values.

**Solution:**
**Answer:**
1. **Standard Pressure:** Exactly $1\text{ bar}$ for gases.
2. **Standard Concentration:** Exactly $1\text{ M}$ for species in solution.

---

## Card 16
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [gas-constant, units, thermodynamics]
- **Source:** lesson-section-2

**Front:**
What are the standard numerical values and units of the universal gas constant $R$ used in thermodynamic calculations involving $\Delta G$ and $K_{\text{eq}}$?

**Hint:**
Give both the Joule-based and calorie-based values.

**Solution:**
**Answer:**
1. **Joule Value:** $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$.
2. **Calorie Value:** $R \approx 1.987\text{ cal mol}^{-1}\text{ K}^{-1}$ (often approximated as $2\text{ cal mol}^{-1}\text{ K}^{-1}$ in JEE calculations).

---

## Card 17
- **Type:** application
- **Difficulty:** hard
- **Tags:** [equilibrium-constant, large-k, spontaneity]
- **Source:** lesson-section-3

**Front:**
If a chemical reaction has an extremely large equilibrium constant ($K_{\text{eq}} = 10^{10}$) at $298\text{ K}$, what can you infer about the sign and approximate magnitude of its standard Gibbs free energy change ($\Delta G^\circ$)?

**Hint:**
Use $\Delta G^\circ = -RT \ln K_{\text{eq}}$ with $\ln(10^{10}) \approx 23.03$.

**Solution:**
**Answer:**
1. **Sign:** $\Delta G^\circ$ must be **strongly negative** ($\Delta G^\circ < 0$) because $\ln K_{\text{eq}} > 0$.
2. **Magnitude:** At $298\text{ K}$, $\Delta G^\circ = -(8.314)(298)(23.03) \approx -57\text{ kJ mol}^{-1}$, indicating an extensively product-favored reaction.

---

## Card 18
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [standard-state, equilibrium-constant, thermodynamics]
- **Source:** lesson-section-2

**Front:**
Explain why the thermodynamic equilibrium constant $K_{\text{eq}}$ derived from $\Delta G^\circ = -RT \ln K_{\text{eq}}$ is strictly dimensionless, whereas concentration-based $K_c$ or pressure-based $K_p$ may carry units.

**Hint:**
Think about standard state division.

**Solution:**
**Answer:**
1. **Thermodynamic $K_{\text{eq}}$:** Defined using activities (ratios of actual pressures/concentrations to standard states of $1\text{ bar}$ or $1\text{ M}$), making it purely dimensionless.
2. **Classical $K_c / K_p$:** Formulated directly from molarities or partial pressures without standard state divisors, retaining units when $\Delta n_g \neq 0$.

---

## Card 19
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, temperature, delta-g]
- **Source:** lesson-section-3

**Front:**
Starting from $\Delta G^\circ = -RT \ln K_{\text{eq}}$ and $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$, show how $\ln K_{\text{eq}}$ is related to $\Delta H^\circ$, $\Delta S^\circ$, and $T$.

**Hint:**
Equate the two expressions for $\Delta G^\circ$ and solve for $\ln K_{\text{eq}}$.

**Solution:**
**Answer:**
1. **Equate Expressions:** $\Delta H^\circ - T\Delta S^\circ = -RT \ln K_{\text{eq}}$.
2. **Divide by $-RT$:** $\ln K_{\text{eq}} = \frac{-\Delta H^\circ + T\Delta S^\circ}{RT} = \left(\frac{-\Delta H^\circ}{R}\right)\left(\frac{1}{T}\right) + \frac{\Delta S^\circ}{R}$.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz, anchor, equilibrium-thermodynamics]
- **Source:** lesson-quiz-2

**Front:**
(Self-Test Anchor) Which condition accurately reflects the relationship between $\Delta G$ and $Q$ when a reaction mixture is at equilibrium?

**Hint:**
At equilibrium, net driving force vanishes.

**Solution:**
**Answer:**
1. **Condition:** $\Delta G = 0$ and $Q = K_{\text{eq}}$.
2. **Consequence:** Substituting these yields $\Delta G^\circ = -RT \ln K_{\text{eq}}$.
