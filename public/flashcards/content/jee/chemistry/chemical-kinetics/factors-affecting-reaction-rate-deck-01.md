---
deckId: "jee-chemistry-chemical-kinetics-factors-affecting-reaction-rate-deck-01"
lessonId: "jee-chemistry-chemical-kinetics-factors-affecting-reaction-rate"
title: "Factors Affecting Rate of Reaction - Deck 1"
subject: "Chemistry"
chapter: "Chemical Kinetics"
description: "Comprehensive flashcard deck covering concentration dependence, time evolution, rate laws, temperature dependence, activation energy, Maxwell-Boltzmann distributions, and the Arrhenius equation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [concentration, rate-law, kinetics]
- **Source:** lesson-notes

**Front:**
What is the fundamental relationship between the rate of a chemical reaction and reactant concentration for non-zero order reactions, and how does it change as the reaction proceeds?

**Hint:**
Think about what happens to reactant particles over time and how collision frequency depends on crowding.

**Solution:**
**Answer:**
1. For non-zero order reactions, the rate of reaction is directly proportional to the concentration of reactants raised to their respective stoichiometric powers in the rate law ($\text{Rate} = k[\text{A}]^n$).
2. As a reaction proceeds, reactants are consumed, so their concentration drops.
3. Because the rate is proportional to reactant concentration ($n > 0$), the rate of reaction decreases steadily with the passage of time.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [zero-order, concentration, rate-constant]
- **Source:** lesson-notes

**Front:**
Why does a zero-order reaction behave as an exception to the general rule that reaction rate decreases with decreasing reactant concentration over time?

**Hint:**
Examine the rate law equation when the reaction order with respect to a reactant is zero.

**Solution:**
**Answer:**
1. For a zero-order reaction, the rate law is given by $\text{Rate} = k[\text{A}]^0 = k$.
2. Since any number to the power of zero is 1, the reaction rate depends solely on the rate constant $k$.
3. Thus, the rate remains strictly constant and independent of reactant concentration until the reactant is completely exhausted.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [temperature-coefficient, rate-constant, kinetics]
- **Source:** lesson-notes

**Front:**
What is the **temperature coefficient** ($\text{T.C.}$) of a chemical reaction, and what is its typical numerical range for most reactions?

**Hint:**
It is a ratio involving rate constants or reaction rates at two specific temperatures separated by $10^\circ\text{C}$.

**Solution:**
**Answer:**
1. The temperature coefficient is defined as the ratio of the rate of reaction (or rate constant) at two temperatures differing by $10^\circ\text{C}$ (typically $35^\circ\text{C}$ and $25^\circ\text{C}$): $\text{T.C.} = \frac{k_{T+10}}{k_T}$.
2. For most chemical reactions, the value of the temperature coefficient lies between $2$ and $3$.
3. This implies that raising the temperature by $10^\circ\text{C}$ approximately doubles or triples the reaction rate.

---

## Card 4
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [temperature-coefficient, rate-constant, formula]
- **Source:** lesson-notes

**Front:**
Write the mathematical formula used to calculate the ratio of rate constants $k_2 / k_1$ for any arbitrary temperature difference $\Delta T = T_2 - T_1$ using the temperature coefficient ($\text{T.C.}$), assuming $\text{T.C.}$ remains constant.

**Hint:**
Use exponential scaling based on intervals of $10^\circ\text{C}$.

**Solution:**
**Answer:**
1. The fractional $10^\circ\text{C}$ intervals in the temperature change are given by $\frac{\Delta T}{10} = \frac{T_2 - T_1}{10}$.
2. The ratio of rate constants is expressed as:
   $$\frac{k_2}{k_1} = (\text{T.C.})^{(T_2 - T_1)/10}$$
3. This formula allows estimating rate acceleration when temperature changes by non-10-degree increments.

---

## Card 5
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [arrhenius-equation, rate-constant, activation-energy]
- **Source:** lesson-notes

**Front:**
State the **Arrhenius equation** relating the rate constant $k$ to temperature $T$, and identify what each term in the equation represents.

**Hint:**
It involves an exponential term containing activation energy $E_a$, gas constant $R$, and absolute temperature $T$.

**Solution:**
**Answer:**
1. The Arrhenius equation is:
   $$k = A\,e^{-E_a / (RT)}$$
2. Terms: $k$ is the rate constant, $A$ is the pre-exponential factor (frequency factor), $E_a$ is the activation energy, $R$ is the universal gas constant, and $T$ is the absolute temperature in Kelvin.
3. The exponential factor $e^{-E_a / (RT)}$ represents the fraction of molecules possessing kinetic energy equal to or greater than $E_a$.

---

## Card 6
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [arrhenius-equation, activation-energy, logarithmic-form]
- **Source:** lesson-notes

**Front:**
Derive the linear logarithmic form of the Arrhenius equation between two different temperatures $T_1$ and $T_2$ with corresponding rate constants $k_1$ and $k_2$.

**Hint:**
Take the natural logarithm ($\ln$) of the Arrhenius equation at $T_1$ and $T_2$, then subtract the two equations.

**Solution:**
**Answer:**
1. Taking $\ln$ of $k = A e^{-E_a / (RT)}$: $\ln k = \ln A - \frac{E_a}{RT}$.
2. Writing this for two temperatures:
   $$\ln k_1 = \ln A - \frac{E_a}{RT_1} \quad \text{and} \quad \ln k_2 = \ln A - \frac{E_a}{RT_2}$$
3. Subtracting the first from the second and converting to base-10 logarithm ($\log$):
   $$\log\left(\frac{k_2}{k_1}\right) = \frac{E_a}{2.303 R} \left(\frac{T_2 - T_1}{T_1 T_2}\right)$$

---

## Card 7
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [maxwell-boltzmann, temperature, kinetic-energy, derivation]
- **Source:** lesson-notes

**Front:**
Explain step-by-step why the rate of reaction increases when temperature is raised, referencing kinetic energy, molecular speed distributions, and effective collisions.

**Hint:**
Trace how shifting the Maxwell-Boltzmann distribution curve affects the fraction of molecules exceeding $E_a$.

**Solution:**
**Answer:**
1. As temperature increases, the average kinetic energy of reactant molecules increases, broadening and shifting the Maxwell-Boltzmann speed distribution curve toward higher energies.
2. Consequently, the number of molecules possessing kinetic energy greater than or equal to the activation energy ($E_a$) increases significantly.
3. With more activated molecules, the frequency of effective collisions per unit time increases, resulting in a higher reaction rate.

---

## Card 8
- **Type:** application
- **Difficulty:** medium
- **Tags:** [temperature, exothermic, endothermic, kinetics]
- **Source:** lesson-notes

**Front:**
Does raising the temperature increase the reaction rate for both exothermic and endothermic reactions? Explain the thermodynamic reason behind this.

**Hint:**
Consider whether activation energy barriers depend on enthalpy of reaction ($\Delta H$) or temperature.

**Solution:**
**Answer:**
1. Yes, raising the temperature increases the rate of **both** exothermic and endothermic reactions.
2. Enthalpy change ($\Delta H$) determines whether heat is released or absorbed overall, but it does not dictate the activation energy barrier ($E_a$) that reactants must cross.
3. Temperature increases the fraction of molecules with energy $\ge E_a$ regardless of whether $\Delta H$ is positive or negative, universally accelerating both reaction directions.

---

## Card 9
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rate-constant, temperature, activation-energy, comparison]
- **Source:** lesson-notes

**Front:**
Compare how a reaction with a **large activation energy ($E_a$)** responds to a temperature increase versus a reaction with a **small activation energy ($E_a$)**. Which one is more sensitive to temperature changes?

**Hint:**
Examine the exponent $-E_a / (RT)$ in the Arrhenius equation.

**Solution:**
**Answer:**
1. A reaction with a **large activation energy** is much more sensitive to temperature changes than one with a small activation energy.
2. In $k = A e^{-E_a / (RT)}$, a larger $E_a$ makes the exponent $-E_a / (RT)$ more negative, causing the exponential factor $e^{-E_a / (RT)}$ to grow much faster when $T$ increases.
3. Therefore, percentage changes in $k$ for high-$E_a$ reactions are substantially larger for the same temperature bump.

---

## Card 10
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, arrhenius-factor, rate-constant, misconceptions]
- **Source:** lesson-notes

**Front:**
**Common Trap:** A student claims that the pre-exponential factor $A$ in the Arrhenius equation $k = A e^{-E_a / (RT)}$ depends strongly on temperature. Is this correct? Explain.

**Hint:**
Look up the definition of $A$ and what factors actually control $k$ versus $A$.

**Solution:**
**Answer:**
1. **False.** The pre-exponential factor $A$ (also called the frequency factor) is essentially independent of temperature (or has a very weak $\sqrt{T}$ dependence from collision frequency theory that is usually treated as constant).
2. The dominant temperature dependence of the rate constant $k$ comes entirely from the exponential Boltzmann factor $e^{-E_a / (RT)}$, not from $A$.
3. $A$ accounts for the total collision frequency and proper spatial orientation of colliding molecules.

---

## Card 11
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [maxwell-boltzmann, diagram, temperature, activation-energy]
- **Asset:** assets/maxwell-boltzmann-temp.webp
- **Source:** lesson-notes

**Front:**
Referring to the Maxwell-Boltzmann distribution curves at temperatures $T_1$ and $T_2$ (where $T_2 > T_1$), what happens to the area under the curve beyond the activation energy threshold $E_a$?

**Hint:**
Check how shifting the curve to higher speeds alters the tail portion past $E_a$.

**Solution:**
**Answer:**
1. At the higher temperature $T_2$, the peak of the distribution curve shifts to the right (higher most probable speed) and flattens.
2. The shaded area under the curve representing molecules with energy $\ge E_a$ becomes significantly larger at $T_2$ than at $T_1$.
3. This geometric increase in the high-energy tail accounts for the marked increase in reaction rate.

---

## Card 12
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, temperature-coefficient, rate-constant]
- **Source:** lesson-notes

**Front:**
For a chemical reaction with a temperature coefficient of $2$, calculate the ratio of the rate constant at $40^\circ\text{C}$ to that at $25^\circ\text{C}$ ($\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}}$).

**Hint:**
Use the formula $\frac{k_2}{k_1} = (\text{T.C.})^{\Delta T / 10}$ with $\Delta T = 40 - 25 = 15^\circ\text{C}$.

**Solution:**
**Answer:**
1. Identify the temperature difference: $\Delta T = 40^\circ\text{C} - 25^\circ\text{C} = 15^\circ\text{C}$.
2. Apply the formula with $\text{T.C.} = 2$:
   $$\frac{k_{40^\circ\text{C}}}{k_{25^\circ\text{C}}} = 2^{15/10} = 2^{3/2}$$
3. Simplify the exponent: $2^{3/2} = \sqrt{2^3} = \sqrt{8} = 2\sqrt{2}$.

---

## Card 13
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [activation-energy, arrhenius, definition]
- **Source:** lesson-notes

**Front:**
Define **activation energy** ($E_a$) in the context of chemical kinetics and potential energy barriers.

**Hint:**
What minimum energy must reactant molecules possess to successfully transform into products upon collision?

**Solution:**
**Answer:**
1. Activation energy ($E_a$) is the minimum excess kinetic energy that reactant molecules must acquire in order to undergo a successful chemical reaction.
2. It represents the height of the potential energy barrier separating reactants from products in a reaction coordinate diagram.
3. Only collisions where the colliding molecules have energy $\ge E_a$ and proper orientation can result in product formation.

---

## Card 14
- **Type:** formula
- **Difficulty:** hard
- **Tags:** [arrhenius-equation, activation-energy, graphical-slope]
- **Source:** lesson-notes

**Front:**
If a chemist plots $\ln k$ on the y-axis against $\frac{1}{T}$ on the x-axis for a reaction, what is the slope of the resulting straight line in terms of activation energy $E_a$?

**Hint:**
Write $\ln k = \ln A - \frac{E_a}{R}\left(\frac{1}{T}\right)$ and match it to the equation of a straight line ($y = mx + c$).

**Solution:**
**Answer:**
1. The linear Arrhenius equation is $\ln k = \left(-\frac{E_a}{R}\right)\left(\frac{1}{T}\right) + \ln A$.
2. Comparing this with the slope-intercept form $y = mx + c$, the y-variable is $\ln k$ and the x-variable is $\frac{1}{T}$.
3. Therefore, the slope $m$ of the straight line is equal to $-\frac{E_a}{R}$, allowing experimental determination of $E_a$ from $\text{slope} \times (-R)$.

---

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [rate-constant, temperature, collision-theory, application]
- **Source:** lesson-notes

**Front:**
Why does food spoil much faster on a warm kitchen counter than inside a refrigerator? Explain using reaction kinetics principles.

**Hint:**
Relate food spoilage (bacterial growth and chemical oxidation) to temperature effects on rate constants.

**Solution:**
**Answer:**
1. Spoilage of food involves complex biochemical reactions driven by bacteria and chemical oxidation.
2. These spoilage reactions have positive activation energies, meaning their rate constants $k$ increase sharply with temperature according to the Arrhenius equation.
3. Lowering the temperature inside a refrigerator reduces $k$ significantly, slowing down the spoilage reactions and preserving the food longer.

---

## Card 16
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [rate-constant, temperature-coefficient, comparison]
- **Source:** lesson-notes

**Front:**
Two different reactions, Reaction I and Reaction II, are conducted at $25^\circ\text{C}$ and heated to $35^\circ\text{C}$. Reaction I has a temperature coefficient of $2.0$, while Reaction II has a temperature coefficient of $3.0$. Which reaction experiences a greater rate multiplier, and why?

**Hint:**
Compare $(\text{T.C.})^{\Delta T / 10}$ for $\Delta T = 10^\circ\text{C}$.

**Solution:**
**Answer:**
1. For a $10^\circ\text{C}$ rise, the rate multiplier is exactly equal to the temperature coefficient ($\text{T.C.}^{10/10} = \text{T.C.}$wirtschaft).
2. Reaction II has $\text{T.C.} = 3.0$, whereas Reaction I has $\text{T.C.} = 2.0$.
3. Therefore, Reaction II experiences a greater rate multiplier ($3\times$ increase vs $2\times$ increase for Reaction I) because its rate constant is more responsive to the same thermal energy boost.

---

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [arrhenius, frequency-factor, activation-energy, derivation]
- **Source:** lesson-notes

**Front:**
Using the Arrhenius equation, show how the activation energy $E_a$ can be calculated if the rate constants $k_1$ and $k_2$ are known at two absolute temperatures $T_1$ and $T_2$.

**Hint:**
Start from $\log\left(\frac{k_2}{k_1}\right) = \frac{E_a}{2.303 R} \left(\frac{T_2 - T_1}{T_1 T_2}\right)$ and isolate $E_a$.

**Solution:**
**Answer:**
1. Start with the two-temperature Arrhenius logarithmic relation:
   $$\log\left(\frac{k_2}{k_1}\right) = \frac{E_a}{2.303 R} \left(\frac{T_2 - T_1}{T_1 T_2}\right)$$
2. Multiply both sides by $2.303 R$ and divide by the temperature factor:
   $$E_a = \frac{2.303 R \, T_1 T_2}{T_2 - T_1} \log\left(\frac{k_2}{k_1}\right)$$
3. This formula allows calculating $E_a$ directly from two rate constant measurements at different temperatures.

---

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [trap, temperature, activation-energy, unit-conversion]
- **Source:** lesson-notes

**Front:**
**Common Trap:** When calculating activation energy $E_a$ in $\text{J}\cdot\text{mol}^{-1}$ using $R = 8.314\text{ J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, what common unit error do students make regarding temperature $T$?

**Hint:**
Check whether Celsius or Kelvin must be used in gas law and Arrhenius exponential calculations.

**Solution:**
**Answer:**
1. **Trap:** Using Celsius temperatures ($^\circ\text{C}$) directly in the denominators or temperature differences in the Arrhenius exponent rather than absolute Kelvin ($K$).
2. While temperature *differences* ($\Delta T = T_2 - T_1$) are identical in Celsius and Kelvin ($10^\circ\text{C} = 10\text{ K}$), absolute temperatures $T_1$ and $T_2$ in denominators ($T_1 T_2$) **must** be in Kelvin ($K = ^\circ\text{C} + 273.15$).
3. Using Celsius in absolute temperature terms yields completely erroneous $E_a$ values.

---

## Card 19
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [collision-theory, orientation, pre-exponential-factor]
- **Source:** lesson-notes

**Front:**
What two strict conditions must be met simultaneously during a molecular collision for it to be classified as an **effective collision** that produces a chemical reaction?

**Hint:**
Think about energy barriers and geometry/spatial alignment.

**Solution:**
**Answer:**
1. **Energy requirement:** The colliding reactant molecules must possess kinetic energy equal to or greater than the activation energy ($E_a$).
2. **Orientation requirement:** The molecules must collide with proper spatial orientation so that the correct bonds can break and new bonds can form simultaneously.
3. Collisions lacking either sufficient energy or proper orientation are ineffective and bounce apart without reacting.

---

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-derived, arrhenius, temperature-dependence]
- **Source:** lesson-notes

**Front:**
Why does the rate of an exothermic reaction increase with temperature even though heat is released by the reaction?

**Hint:**
Re-verify what energy barrier controls reaction rate versus overall enthalpy change.

**Solution:**
**Answer:**
1. Reaction rate is governed by the activation energy barrier ($E_a$), not the overall heat of reaction ($\Delta H$).
2. Raising temperature increases the thermal kinetic energy of molecules, raising the fraction of molecules with energy $\ge E_a$.
3. Thus, effective collision frequency rises, accelerating both exothermic and endothermic reactions alike.
