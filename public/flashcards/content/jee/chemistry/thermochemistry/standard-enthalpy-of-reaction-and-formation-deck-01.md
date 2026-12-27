---
deckId: "jee-chemistry-thermochemistry-standard-enthalpy-of-reaction-and-formation-deck-01"
lessonId: "jee-chemistry-thermochemistry-standard-enthalpy-of-reaction-and-formation"
title: "Standard Enthalpy of Reaction and Formation - Deck 1"
subject: "Chemistry"
chapter: "Thermochemistry"
description: "Core concepts of standard states, reference states, standard enthalpy of reaction, and standard enthalpy of formation."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [standard-state, thermodynamics, definitions]
- **Source:** standard-enthalpy-of-reaction-and-formation.md
- **Asset:** assets/hess-cycle-diagram.webp

**Front:**
What is the precise definition of the **standard state** of a substance at a specified temperature in thermochemistry?

**Hint:**
Think about the reference pressure condition used internationally to compare thermodynamic data across laboratories.

**Solution:**
**Answer:**
1. The standard state of a substance at a specified temperature is its pure form at $1\text{ bar}$ pressure.
2. It provides a common reference baseline for comparing thermodynamic properties like enthalpy.
3. Although often reported at $298\text{ K}$, the temperature is explicitly specified when needed.

---

## Card 2
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [standard-enthalpy-of-reaction, delta-r-h, thermochemical-equations]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Define the **standard enthalpy of reaction** ($\Delta_r H^\circ$) and state what condition must be met by all participating substances.

**Hint:**
It is the enthalpy change accompanying a chemical reaction when all reactants and products are under standard conditions.

**Solution:**
**Answer:**
1. $\Delta_r H^\circ$ is the enthalpy change for a reaction occurring at a specified temperature when all participating reactants and products are in their standard states ($1\text{ bar}$).
2. It represents the heat flow at constant pressure per mole of reaction as written.

---

## Card 3
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [standard-enthalpy-of-formation, delta-f-h, thermochemistry]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
What are the two strict requirements that make a chemical reaction specifically represent the **standard molar enthalpy of formation** ($\Delta_f H^\circ$) of a product compound?

**Hint:**
Consider what reactants must be used and how many moles of the product must be formed.

**Solution:**
**Answer:**
1. All reactants must be **elements in their reference states**.
2. Exactly **$1\text{ mol}$ of a single product compound** must be formed.
3. The enthalpy change under these standard conditions is $\Delta_f H^\circ$ of that compound.

---

## Card 4
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, delta-r-h, enthalpy-calculation]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Write the fundamental formula relating the standard enthalpy of reaction ($\Delta_r H^\circ$) to the standard enthalpies of formation ($\Delta_f H^\circ$) of products and reactants.

**Hint:**
Products minus reactants, each scaled by its stoichiometric coefficient.

**Solution:**
**Answer:**
1. Formula: $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$.
2. For a general reaction $a\text{A} + b\text{B} \rightarrow c\text{C} + d\text{D}$:
$\Delta_r H^\circ = [c\,\Delta_f H^\circ(\text{C}) + d\,\Delta_f H^\circ(\text{D})] - [a\,\Delta_f H^\circ(\text{A}) + b\,\Delta_f H^\circ(\text{B})]$.

---

## Card 5
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [formula, reference-state, convention]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
What is the international convention for the standard enthalpy of formation ($\Delta_f H^\circ$) of any **element in its reference state**?

**Hint:**
Think of the zero-altitude baseline convention in thermochemistry.

**Solution:**
**Answer:**
1. $\Delta_f H^\circ(\text{element in reference state}) = 0$.
2. Elements in their most stable state of aggregation at $298\text{ K}$ and $1\text{ bar}$ are assigned a zero formation enthalpy baseline.

---

## Card 6
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [formula, scaling, stoichiometry]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
If a thermochemical equation for the formation of a compound from elements produces $n$ moles of product with standard reaction enthalpy $\Delta_r H^\circ$, how do you calculate the standard enthalpy of formation ($\Delta_f H^\circ$) of that compound?

**Hint:**
Remember that $\Delta_f H^\circ$ is strictly defined per mole of product formed.

**Solution:**
**Answer:**
1. Divide the stoichiometric coefficients of the entire equation by $n$ so that exactly $1\text{ mol}$ of product is formed.
2. Divide the overall $\Delta_r H^\circ$ by $n$: $\Delta_f H^\circ = \frac{\Delta_r H^\circ}{n}$.

---

## Card 7
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [derivation, hess-law, state-function]
- **Source:** standard-enthalpy-of-reaction-and-formation.md
- **Asset:** assets/hess-cycle-diagram.webp

**Front:**
Explain the thermodynamic rationale (using Hess's law / state function property) for why $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$.

**Hint:**
Imagine an indirect path breaking reactants down into reference elements and then assembling products from those elements.

**Solution:**
**Answer:**
1. Enthalpy is a state function, so the enthalpy change is independent of path.
2. Decomposing reactants into reference elements requires $-\sum \Delta_f H^\circ(\text{reactants})$.
3. Assembling elements into products releases $+\sum \Delta_f H^\circ(\text{products})$.
4. Summing these two steps yields $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$.

---

## Card 8
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [derivation, stoichiometry, scaling]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Derive the relationship between $\Delta_r H^\circ$ and $\Delta_f H^\circ$ for the reaction $2\text{H}_2(\text{g}) + \text{O}_2(\text{g}) \rightarrow 2\text{H}_2\text{O}(\text{l})$ given that $\Delta_f H^\circ(\text{H}_2\text{O, l}) = -285.8\text{ kJ mol}^{-1}$.

**Hint:**
Apply the general formula where coefficients act as multipliers for the molar formation enthalpies.

**Solution:**
**Answer:**
1. Apply the formula: $\Delta_r H^\circ = 2\,\Delta_f H^\circ(\text{H}_2\text{O, l}) - \left[2\,\Delta_f H^\circ(\text{H}_2\text{, g}) + 1\,\Delta_f H^\circ(\text{O}_2\text{, g})\right]$.
2. Substitute element reference states ($\Delta_f H^\circ = 0$): $\Delta_r H^\circ = 2 \times (-285.8) - [2(0) + 1(0)]$.
3. Result: $\Delta_r H^\circ = -571.6\text{ kJ mol}^{-1}$.

---

## Card 9
- **Type:** application
- **Difficulty:** easy
- **Tags:** [reference-states, allotropes, carbon]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Between graphite and diamond, which allotrope of carbon has $\Delta_f H^\circ = 0$ at $298\text{ K}$ and $1\text{ bar}$, and why?

**Hint:**
Consider the reference state definition based on the most stable state of aggregation.

**Solution:**
**Answer:**
1. **Graphite** has $\Delta_f H^\circ = 0$.
2. Graphite is the most thermodynamically stable allotrope of carbon at $298\text{ K}$ and $1\text{ bar}$. Diamond has a slightly positive standard enthalpy of formation.

---

## Card 10
- **Type:** application
- **Difficulty:** medium
- **Tags:** [calculation, formation-enthalpy, problem-solving]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Calculate $\Delta_r H^\circ$ for the combustion of methane: $\text{CH}_4(\text{g}) + 2\text{O}_2(\text{g}) \rightarrow \text{CO}_2(\text{g}) + 2\text{H}_2\text{O}(\text{l})$, given $\Delta_f H^\circ$ values ($\text{kJ mol}^{-1}$): $\text{CH}_4 = -74.8$, $\text{CO}_2 = -393$, $\text{H}_2\text{O} = -285.8$.

**Hint:**
Remember that $\text{O}_2(\text{g})$ is an element in its reference state ($\Delta_f H^\circ = 0$).

**Solution:**
**Answer:**
1. $\sum \Delta_f H^\circ(\text{products}) = 1(-393) + 2(-285.8) = -393 - 571.6 = -964.6\text{ kJ mol}^{-1}$.
2. $\sum \Delta_f H^\circ(\text{reactants}) = 1(-74.8) + 2(0) = -74.8\text{ kJ mol}^{-1}$.
3. $\Delta_r H^\circ = -964.6 - (-74.8) = -889.8\text{ kJ mol}^{-1}$.

---

## Card 11
- **Type:** application
- **Difficulty:** medium
- **Tags:** [calculation, nitrogen-oxides, reaction-enthalpy]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Using standard formation enthalpies ($\text{kJ mol}^{-1}$): $\text{N}_2\text{O}_4(\text{g}) = +10$, $\text{CO}(\text{g}) = -110$, $\text{N}_2\text{O}(\text{g}) = +81$, $\text{CO}_2(\text{g}) = -393$, find $\Delta_r H^\circ$ for $\text{N}_2\text{O}_4(\text{g}) + 3\text{CO}(\text{g}) \rightarrow \text{N}_2\text{O}(\text{g}) + 3\text{CO}_2(\text{g})$.

**Hint:**
Multiply each product and reactant formation enthalpy by its stoichiometric coefficient before subtracting.

**Solution:**
**Answer:**
1. $\sum \Delta_f H^\circ(\text{products}) = 1(+81) + 3(-393) = 81 - 1179 = -1098\text{ kJ mol}^{-1}$.
2. $\sum \Delta_f H^\circ(\text{reactants}) = 1(+10) + 3(-110) = 10 - 330 = -320\text{ kJ mol}^{-1}$.
3. $\Delta_r H^\circ = -1098 - (-320) = -778\text{ kJ mol}^{-1}$.

---

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** [scaling, hbr, formation-enthalpy]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
For the reaction $\text{H}_2(\text{g}) + \text{Br}_2(\text{l}) \rightarrow 2\text{HBr}(\text{g})$, $\Delta_r H^\circ = -72.8\text{ kJ mol}^{-1}$. What is the standard enthalpy of formation of $\text{HBr}(\text{g})$ if $\text{Br}_2$ is taken as a gas instead ($\text{Br}_2(\text{g})$ has $\Delta_{\text{vap}}H^\circ = +30.9\text{ kJ mol}^{-1}$)?

**Hint:**
First find $\Delta_f H^\circ$ for $\text{HBr}(\text{g})$ with liquid bromine, then adjust if needed, or recall that reference state for bromine at $298\text{ K}$ is liquid ($\text{Br}_2(\text{l})$).

**Solution:**
**Answer:**
1. The standard reference state for bromine at $298\text{ K}$ and $1\text{ bar}$ is **liquid bromine** ($\text{Br}_2(\text{l})$).
2. Therefore, $\Delta_f H^\circ(\text{HBr, g})$ is obtained directly from the reaction with $\text{Br}_2(\text{l})$ divided by $2$: $\frac{-72.8}{2} = -36.4\text{ kJ mol}^{-1}$.
3. If using $\text{Br}_2(\text{g})$, it would not be the standard reference state, so it would not represent standard enthalpy of formation.

---

## Card 13
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, reaction-vs-formation, enthalpy]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
What is the fundamental difference between **standard enthalpy of reaction** ($\Delta_r H^\circ$) and **standard enthalpy of formation** ($\Delta_f H^\circ$)?

**Hint:**
Think about whether the reaction can involve any general reactants or must strictly form $1\text{ mol}$ from reference elements.

**Solution:**
**Answer:**
1. **$\Delta_r H^\circ$:** The enthalpy change for *any* balanced chemical reaction where all reactants and products are in their standard states.
2. **$\Delta_f H^\circ$:** A specialized subset of reaction enthalpy where reactants are *strictly* elements in their reference states and products consist of *exactly $1\text{ mol}$* of a compound.

---

## Card 14
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [comparison, reference-states, allotropes]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
Compare sulfur and phosphorus reference states at $298\text{ K}$ and $1\text{ bar}$ with their other allotropes regarding standard enthalpy of formation.

**Hint:**
Which solid forms of sulfur and phosphorus are designated as having $\Delta_f H^\circ = 0$?

**Solution:**
**Answer:**
1. **Sulfur:** Rhombic sulfur ($\text{S}(\text{rhombic})$) has $\Delta_f H^\circ = 0$, whereas monoclinic sulfur does not.
2. **Phosphorus:** White phosphorus ($\text{P}_4(\text{white})$) is the standard reference state (though sometimes standard thermodynamic tables reference white or red depending on stability conventions; rhombic sulfur is definite).

---

## Card 15
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, sign-convention, reactants-products]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
**JEE Trap:** A student calculates $\Delta_r H^\circ$ by doing $\sum \Delta_f H^\circ(\text{reactants}) - \sum \Delta_f H^\circ(\text{products})$. Explain why this formula is incorrect and what error it introduces.

**Hint:**
Consider the thermodynamic energy flow when breaking down reactants vs. forming products.

**Solution:**
**Answer:**
1. The correct formula is $\sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$.
2. Reversing the order inverts the mathematical sign of the calculated $\Delta_r H^\circ$, turning an exothermic reaction into endothermic (or vice versa).

---

## Card 16
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [common-mistakes, stoichiometry, formation-enthalpy]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
**JEE Trap:** For the reaction $2\text{H}_2(\text{g}) + \text{O}_2(\text{g}) \rightarrow 2\text{H}_2\text{O}(\text{l})$, $\Delta_r H^\circ = -571.6\text{ kJ mol}^{-1}$. Why is $-571.6\text{ kJ mol}^{-1}$ **not** the standard enthalpy of formation of water?

**Hint:**
Check the two defining criteria of $\Delta_f H^\circ$, specifically the amount of product formed.

**Solution:**
**Answer:**
1. Although the reactants are elements in reference states, the equation produces **$2\text{ mol}$** of $\text{H}_2\text{O}(\text{l})$ instead of $1\text{ mol}$.
2. $\Delta_f H^\circ$ is defined strictly per $1\text{ mol}$ of product. Thus, $\Delta_f H^\circ(\text{H}_2\text{O, l}) = \frac{-571.6}{2} = -285.8\text{ kJ mol}^{-1}$.

---

## Card 17
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [common-mistakes, compound-reactants, formation]
- **Source:** standard-enthalpy-of-reaction-and-formation.md

**Front:**
**JEE Trap:** Consider $\text{CaO}(\text{s}) + \text{CO}_2(\text{g}) \rightarrow \text{CaCO}_3(\text{s})$; $\Delta_r H^\circ = -178.3\text{ kJ mol}^{-1}$. A question asks for $\Delta_f H^\circ(\text{CaCO}_3\text{, s})$ and provides $-178.3\text{ kJ mol}^{-1}$ as an option. Why is this a trap?

**Hint:**
Look at whether $\text{CaO}$ and $\text{CO}_2$ are elements or compounds.

**Solution:**
**Answer:**
1. $\Delta_f H^\circ$ requires reactants to be **elements** in their reference states.
2. Here, $\text{CaO}$ and $\text{CO}_2$ are chemical compounds, not constituent elements. Hence, $-178.3\text{ kJ mol}^{-1}$ is $\Delta_r H^\circ$ of this specific reaction, not $\Delta_f H^\circ$ of $\text{CaCO}_3$.

---

## Card 18
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [diagram, hess-cycle, energy-levels]
- **Source:** standard-enthalpy-of-reaction-and-formation.md
- **Asset:** assets/hess-cycle-diagram.webp

**Front:**
In the Hess cycle diagram relating reactants, products, and reference-state elements, what does the zero-altitude baseline represent?

**Hint:**
Review the reference state convention for elements.

**Solution:**
**Answer:**
1. The zero-altitude baseline represents **elements in their reference states** ($\Delta_f H^\circ = 0$).
2. Both reactants and products are positioned at enthalpy "altitudes" relative to this elemental zero baseline.

---

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-style, conceptual, multiple-choice-anchor]
- **Source:** standard-enthalpy-of-reaction-and-formation.quiz.json

**Front:**
**Conceptual Check:** Which of the following reactions correctly represents the standard enthalpy of formation ($\Delta_f H^\circ$) of liquid ethanol ($\text{C}_2\text{H}_5\text{OH}$)?

**Hint:**
Check element reference states (carbon as graphite, hydrogen as gas, oxygen as gas) and $1\text{ mol}$ product yield.

**Solution:**
**Answer:**
1. Equation: $2\text{C}(\text{graphite, s}) + 3\text{H}_2(\text{g}) + \frac{1}{2}\text{O}_2(\text{g}) \rightarrow \text{C}_2\text{H}_5\text{OH}(\text{l})$.
2. Reactants are elements in their stable reference states at $298\text{ K}$ and $1\text{ bar}$, and exactly $1\text{ mol}$ of liquid ethanol is formed.

---

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** [quiz-style, numerical, calculation]
- **Source:** standard-enthalpy-of-reaction-and-formation.quiz.json

**Front:**
**Numerical Check:** Given $\Delta_f H^\circ$ values: $\text{CO}(\text{g}) = -110\text{ kJ mol}^{-1}$, $\text{CO}_2(\text{g}) = -393\text{ kJ mol}^{-1}$, $\text{N}_2\text{O}(\text{g}) = +81\text{ kJ mol}^{-1}$, $\text{N}_2\text{O}_4(\text{g}) = +10\text{ kJ mol}^{-1}$, calculate $\Delta_r H^\circ$ for $\text{N}_2\text{O}_4(\text{g}) + 3\text{CO}(\text{g}) \rightarrow \text{N}_2\text{O}(\text{g}) + 3\text{CO}_2(\text{g})$.

**Hint:**
Sum product formation enthalpies and subtract reactant formation enthalpies with stoichiometry.

**Solution:**
**Answer:**
1. $\sum \Delta_f H^\circ(\text{products}) = 1(+81) + 3(-393) = -1098\text{ kJ mol}^{-1}$.
2. $\sum \Delta_f H^\circ(\text{reactants}) = 1(+10) + 3(-110) = -320\text{ kJ mol}^{-1}$.
3. $\Delta_r H^\circ = -1098 - (-320) = -778\text{ kJ mol}^{-1}$.
