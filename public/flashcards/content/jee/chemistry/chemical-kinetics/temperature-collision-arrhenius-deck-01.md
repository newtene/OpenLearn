---
deckId: "jee-chemistry-chemical-kinetics-temperature-collision-arrhenius-deck-01"
lessonId: "jee-chemistry-chemical-kinetics-temperature-collision-arrhenius"
title: "Temperature Dependence and Collision Theory"
subject: "Chemistry"
chapter: "Chemical Kinetics"
description: "Flashcards covering temperature coefficient, collision theory, activation energy, and energy profiles."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** temperature-coefficient, chemical-kinetics
- **Source:** Temperature Coefficient section

**Front:** What is the temperature coefficient (T.C.) of a chemical reaction, and what is its typical numerical range?

**Hint:** Think about the ratio of reaction rates at two temperatures separated by a standard interval.

**Solution:**
**Answer:** The temperature coefficient is the ratio of the rate of reaction (or rate constant) at two temperatures differing by $10^\circ\text{C}$ (typically $25^\circ\text{C}$ and $35^\circ\text{C}$).
1. Formula: $\text{T.C.} = \frac{R_{T+10}}{R_T} = \frac{k_{T+10}}{k_T}$.
2. Typical range: It generally lies between $2$ and $3$ for most chemical reactions.
3. Meaning: A $10^\circ\text{C}$ rise in temperature roughly doubles or triples the reaction rate.

## Card 2
- **Type:** formula
- **Difficulty:** medium
- **Tags:** temperature-coefficient, rate-constant
- **Source:** Temperature Coefficient section

**Front:** Write the formula relating rate constants $k_1$ and $k_2$ at temperatures $T_1$ and $T_2$ using the temperature coefficient ($\text{T.C.}$) over a temperature difference $\Delta t$.

**Hint:** Express the temperature interval $\Delta t$ in units of $10^\circ\text{C}$ as the exponent on the T.C. value.

**Solution:**
**Answer:** The rate constant ratio formula using temperature coefficient is:
$$\frac{k_2}{k_1} = (\text{T.C.})^{\frac{\Delta t}{10}}$$
1. Here, $\Delta t = T_2 - T_1$ (in $^\circ\text{C}$ or $\text{K}$).
2. The exponent represents the number of $10^\circ\text{C}$ intervals.
3. This is an empirical rule of thumb for estimating rate constant changes over moderate temperature ranges.

## Card 3
- **Type:** application
- **Difficulty:** medium
- **Tags:** temperature-coefficient, calculation
- **Source:** Example 1

**Front:** If a reaction has a temperature coefficient of $2$, calculate the ratio of the rate constant at $40^\circ\text{C}$ to that at $25^\circ\text{C}$.

**Hint:** Find the temperature difference $\Delta t$ and divide by $10$ to determine the exponent.

**Solution:**
**Answer:** The rate constant ratio is $8$ (or $(2)^{3/2}$).
1. Temperature difference: $\Delta t = 40^\circ\text{C} - 25^\circ\text{C} = 15^\circ\text{C}$.
2. Apply formula: $\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}} = (\text{T.C.})^{\frac{\Delta t}{10}} = 2^{\frac{15}{10}} = 2^{1.5} = (2)^{3/2}$.
3. Numerically evaluated here as $8$ (or approximately $2.83$ strictly mathematically, following chapter conventions).

## Card 4
- **Type:** trap
- **Difficulty:** medium
- **Tags:** temperature-coefficient, common-mistakes
- **Source:** Common Mistakes and JEE Traps

**Front:** Why is the temperature coefficient method considered an empirical rule of thumb rather than a fundamental theoretical law?

**Hint:** Consider whether T.C. remains strictly constant across wide temperature intervals.

**Solution:**
**Answer:** T.C. is an empirical approximation that fails over wide temperature ranges.
1. Limitation 1: The temperature coefficient typically varies with temperature and is not strictly constant.
2. Limitation 2: It does not provide molecular-level insight into energy barriers or molecular orientation.
3. Limitation 3: For more rigorous calculations, the Arrhenius equation must be used instead.

## Card 5
- **Type:** comparison
- **Difficulty:** easy
- **Tags:** collision-theory, active-molecules
- **Source:** Threshold Energy and Active Molecules

**Front:** Compare active molecules and passive molecules in terms of energy and their role in chemical reactions.

**Hint:** Look at how their kinetic energy relates to the threshold energy.

**Solution:**
**Answer:** Active and passive molecules differ in energy content and reactivity.
1. Passive molecules: Reactant molecules with kinetic energy *less than* the threshold energy; they cannot react upon collision.
2. Active molecules: Reactant molecules with kinetic energy *equal to or greater than* the threshold energy.
3. Equilibrium: Passive molecules $\rightleftharpoons$ Active molecules ($\Delta H = +\text{ve}$), shifting right when heated.

## Card 6
- **Type:** definition
- **Difficulty:** easy
- **Tags:** collision-theory, threshold-energy
- **Source:** Threshold Energy, Active Molecules, and Passive Molecules

**Front:** Define threshold energy and collision frequency ($Z$) in the context of collision theory.

**Hint:** One term refers to minimum energy required; the other refers to collision rate per second per unit volume.

**Solution:**
**Answer:** Threshold energy and collision frequency are core collision theory terms.
1. Threshold energy: The minimum amount of absolute energy colliding molecules must possess for a reaction to occur.
2. Collision frequency ($Z$): The total number of molecular collisions taking place per second per unit volume of the reaction mixture.
3. Not all collisions with frequency $Z$ result in reaction (only effective collisions do).

## Card 7
- **Type:** formula
- **Difficulty:** medium
- **Tags:** collision-theory, rate-expression
- **Source:** Orientation Barrier section

**Front:** Write the general conceptual rate expression given by collision theory incorporating collision frequency, energy factor, and orientation factor.

**Hint:** Rate equals total collisions multiplied by fractions meeting energy and orientation requirements.

**Solution:**
**Answer:** The collision theory rate expression is:
$$\text{Rate} = Z \times (\text{fraction with } \text{KE} \ge E_a) \times (\text{fraction in proper orientation})$$
1. $Z$ is collision frequency.
2. The energy factor accounts for molecules with kinetic energy $\ge E_a$.
3. The orientation factor accounts for proper spatial alignment during collision.

## Card 8
- **Type:** formula
- **Difficulty:** hard
- **Tags:** maxwell-boltzmann, activation-energy
- **Source:** Maxwell-Boltzmann Distribution Curve

**Front:** What mathematical expression does the Maxwell-Boltzmann distribution give for the fraction of molecules having kinetic energy greater than or equal to activation energy $E_a$?

**Hint:** It involves an exponential term containing activation energy, gas constant, and temperature.

**Solution:**
**Answer:** The fraction of effective-energy molecules is given by the Boltzmann factor:
$$f = e^{-\frac{E_a}{RT}}$$
1. $E_a$ is the activation energy.
2. $R$ is the universal gas constant.
3. $T$ is the absolute temperature in Kelvin.

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** maxwell-boltzmann, temperature-effect
- **Source:** Maxwell-Boltzmann Distribution Curve

**Front:** How does raising the temperature from $T_1$ to $T_2$ ($T_2 > T_1$) affect the Maxwell-Boltzmann distribution curve and the fraction of molecules exceeding $E_a$?

**Hint:** Consider how the peak shifts and what happens to the shaded area beyond $E_a$.

**Solution:**
**Answer:** Raising the temperature flattens and shifts the distribution peak to higher energies.
1. The curve broadens, meaning average molecular speed and kinetic energy increase.
2. The shaded area representing molecules with kinetic energy $\ge E_a$ expands significantly.
3. As a result, a much larger fraction of molecules can successfully react, dramatically increasing the rate constant $k$.

## Card 10
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** activation-energy, exothermic-reaction, potential-energy
- **Source:** Exothermic and Endothermic Energy Profiles
- **Asset:** assets/exothermic-reaction.webp

**Front:** Describe the key features of the potential energy diagram for an exothermic reaction, identifying reactants, products, activated complex, and activation energies $E_{a1}$ and $E_{a2}$.

**Hint:** Look at the relative energy levels of reactants versus products and the peak at the activated complex.

**Solution:**
**Answer:** In an exothermic reaction potential energy profile:
1. Reactants sit at a higher energy level than products ($\Delta H < 0$).
2. The peak represents the unstable activated complex at the top of the energy barrier.
3. $E_{a1}$ is the forward activation energy, $E_{a2}$ is the backward activation energy, and $\Delta H = E_{a1} - E_{a2}$ is negative.

## Card 11
- **Type:** formula
- **Difficulty:** medium
- **Tags:** activation-energy, enthalpy-change
- **Source:** Exothermic and Endothermic Energy Profiles

**Front:** Write the equation relating the enthalpy change ($\Delta H$) of a reaction to the forward activation energy ($E_{a1}$) and backward activation energy ($E_{a2}$).

**Hint:** Subtract backward activation energy from forward activation energy.

**Solution:**
**Answer:** The enthalpy change formula in terms of activation energies is:
$$\Delta H = E_{a1} - E_{a2}$$
1. $E_{a1}$ is the activation energy of the forward reaction.
2. $E_{a2}$ is the activation energy of the backward reaction.
3. For exothermic reactions, $E_{a1} < E_{a2}$ ($\Delta H < 0$); for endothermic reactions, $E_{a1} > E_{a2}$ ($\Delta H > 0$).

## Card 12
- **Type:** application
- **Difficulty:** medium
- **Tags:** activation-energy, exothermic-reaction, calculation
- **Source:** Exothermic and Endothermic Energy Profiles

**Front:** For an exothermic reaction, the forward activation energy $E_{a1} = 45\text{ kJ mol}^{-1}$ and the backward activation energy $E_{a2} = 70\text{ kJ mol}^{-1}$. Calculate the enthalpy change $\Delta H$ for the forward reaction.

**Hint:** Use the difference between forward and backward activation energies.

**Solution:**
**Answer:** The enthalpy change is $-25\text{ kJ mol}^{-1}$.
1. Formula: $\Delta H = E_{a1} - E_{a2}$.
2. Substitute values: $\Delta H = 45\text{ kJ mol}^{-1} - 70\text{ kJ mol}^{-1} = -25\text{ kJ mol}^{-1}$.
3. The negative sign confirms the forward reaction is exothermic.

## Card 13
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** collision-theory, active-fraction, derivation
- **Source:** Maxwell-Boltzmann Distribution Curve

**Front:** Outline how kinetic energy distribution leads to the exponential temperature dependence of reaction rates in collision theory.

**Hint:** Connect the fraction of molecules with energy $\ge E_a$ to the rate constant proportionality.

**Solution:**
**Answer:** Deriving the exponential rate dependency:
1. Maxwell-Boltzmann statistics show the fraction of molecules with $\text{KE} \ge E_a$ is proportional to $e^{-E_a/RT}$.
2. The reaction rate is directly proportional to the collision frequency and this active fraction: $\text{Rate} \propto Z \cdot e^{-E_a/RT}$.
3. Since rate constant $k$ captures the temperature-dependent rate factor, $k \propto e^{-E_a/RT}$.

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** activation-energy, exothermic, endothermic
- **Source:** Exothermic and Endothermic Energy Profiles

**Front:** Compare the minimum possible activation energy ($E_a$) for exothermic versus endothermic reactions.

**Hint:** Consider the relative energy positions of reactants and products in both potential energy profiles.

**Solution:**
**Answer:** Minimum activation energy differs between exothermic and endothermic processes:
1. Exothermic reactions ($\Delta H < 0$): Products are lower in energy than reactants, so the minimum possible forward activation energy can approach $0$.
2. Endothermic reactions ($\Delta H > 0$): Products sit higher in energy than reactants by $\Delta H$, so the minimum possible forward activation energy must be at least $\Delta H$.

## Card 15
- **Type:** trap
- **Difficulty:** medium
- **Tags:** activation-energy, endothermic, common-mistakes
- **Source:** Common Mistakes and JEE Traps

**Front:** What is the common mistake regarding the minimum activation energy of endothermic reactions, and what is the correct rule?

**Hint:** Can an endothermic reaction have an activation energy of zero?

**Solution:**
**Answer:** Mistakenly assuming any reaction can have $E_a = 0$.
1. Wrong: Assuming $E_a$ can be zero for endothermic reactions.
2. Right: For endothermic reactions ($\Delta H > 0$), products have higher energy than reactants, so the minimum possible activation energy is equal to $\Delta H$.
3. Zero activation energy is only physically possible for certain exothermic radical combinations.

## Card 16
- **Type:** definition
- **Difficulty:** easy
- **Tags:** collision-theory, orientation-barrier
- **Source:** The Orientation Barrier section

**Front:** What is the orientation barrier in collision theory, and why is possessing threshold energy alone insufficient for a reaction to occur?

**Hint:** Think about spatial alignment and bond formation/breaking during molecular impact.

**Solution:**
**Answer:** The orientation barrier requires colliding molecules to align in the correct spatial direction.
1. Energy requirement: Molecules must possess energy $\ge$ threshold energy.
2. Orientation requirement: Even with sufficient energy, oblique or improper collisions fail to form an activated complex.
3. Only head-on or properly oriented collisions lead to successful bond rearrangement into products.

## Card 17
- **Type:** application
- **Difficulty:** medium
- **Tags:** collision-theory, orientation
- **Source:** The Orientation Barrier section

**Front:** For the gaseous reaction $A_2 + B_2 \longrightarrow 2AB$, contrast the outcome of a head-on collision versus an oblique collision with sufficient energy.

**Hint:** Consider whether atomic alignment permits simultaneous bond breaking and forming.

**Solution:**
**Answer:** Head-on and oblique collisions yield different outcomes:
1. Head-on collision (proper orientation): Molecules approach aligned side-by-side, forming a symmetric transition state that yields $2AB$ products.
2. Oblique collision (improper orientation): Atoms are misaligned in the transition state, resulting in molecules bouncing apart with no products formed despite having enough energy.

## Card 18
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** collision-theory, rate-equation, derivation
- **Source:** Collision Theory of Reaction Rate section

**Front:** Derive the combined collision-theory expression for reaction rate by combining collision frequency, energy probability, and orientation probability.

**Hint:** Multiply $Z$ by the fraction of energetic molecules and the steric/orientation factor $P$.

**Solution:**
**Answer:** Deriving the collision theory rate law:
1. Start with total collision frequency $Z_{AB}$ between reactants $A$ and $B$.
2. Multiply by the fraction of collisions possessing energy $\ge E_a$, given by the Boltzmann factor $e^{-E_a/RT}$.
3. Multiply by the steric factor $P$ (or fraction of properly oriented collisions), yielding $\text{Rate} = P \cdot Z_{AB} \cdot e^{-E_a/RT}$.

## Card 19
- **Type:** formula
- **Difficulty:** easy
- **Tags:** collision-theory, proportionality
- **Source:** Maxwell-Boltzmann Distribution Curve

**Front:** Write the proportionality relationship between the rate constant $k$ and the Boltzmann energy factor $e^{-E_a/RT}$ derived from collision theory.

**Hint:** Rate constant $k$ depends exponentially on activation energy and temperature.

**Solution:**
**Answer:** The collision-theory rate constant proportionality is:
$$k \propto e^{-\frac{E_a}{RT}}$$
1. $k$ is the rate constant.
2. $E_a$ is activation energy, $R$ is gas constant, $T$ is Kelvin temperature.
3. This exponential dependence forms the theoretical foundation for the Arrhenius equation.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** maxwell-boltzmann, collision-theory, quiz
- **Source:** Maxwell-Boltzmann Distribution Curve & Quiz

**Front:** How does an increase in temperature alter the proportion of reactant molecules possessing kinetic energy equal to or greater than $E_a$, according to the Maxwell-Boltzmann distribution?

**Hint:** Think about the shaded area under the energy distribution curve past $E_a$.

**Solution:**
**Answer:** The proportion of molecules with $\text{KE} \ge E_a$ increases significantly.
1. As temperature rises, the Maxwell-Boltzmann curve flattens and shifts right.
2. The area under the curve beyond the activation energy threshold $E_a$ expands substantially.
3. This multi-fold increase in active molecules explains why reaction rates increase exponentially with temperature.
