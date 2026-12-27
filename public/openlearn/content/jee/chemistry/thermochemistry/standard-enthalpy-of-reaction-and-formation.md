## Introduction

When you burn fuel in a car engine, cook food on a gas stove, or dissolve an instant cold pack in water, energy is either released or absorbed as heat. Chemists measure this heat flow at constant pressure as the **enthalpy change** ($\Delta H$). However, the heat released by a reaction changes if the temperature changes, if the pressure changes, or if a product forms as a gas instead of a liquid. To compare reactions fairly across laboratories worldwide, chemists agree on a common reference baseline just like measuring mountain heights above **sea level** rather than from the nearest valley floor.

In this lesson, you will learn how to define **standard states**, how **standard enthalpy of formation** ($\Delta_f H^\circ$) acts as the "sea level" of chemical energy, and how to compute the standard enthalpy of any reaction using tabulated formation values.

**Prerequisites:** Basic familiarity with balanced chemical equations, moles, and the concept of enthalpy change ($\Delta H$) at constant pressure.

---

## Standard State and Standard Enthalpy of Reaction ($\Delta_r H^\circ$)

Before comparing two reactions, both must be evaluated under identical, well-defined conditions. Simply saying "water is formed" is ambiguous unless we specify its temperature, pressure, and physical state.

The **standard state** of a substance at a specified temperature is its **pure form at $1\text{ bar}$** pressure. Although thermodynamic data are usually reported at $298\text{ K}$ ($25^\circ\text{C}$), the standard state definition applies at any specified temperature:

- At $298\text{ K}$, the standard state of ethanol is **pure liquid ethanol** ($\text{C}_2\text{H}_5\text{OH}(\text{l})$) at $1\text{ bar}$.
- At $500\text{ K}$, the standard state of iron is **pure solid iron** ($\text{Fe}(\text{s})$) at $1\text{ bar}$.

When all reactants and products in a chemical reaction are in their standard states, the enthalpy change is called the **standard enthalpy of reaction**, denoted by $\Delta_r H^\circ$ (or $\Delta_r H^\ominus$).

The **standard enthalpy of reaction** ($\Delta_r H^\circ$) is the enthalpy change for a reaction occurring at a specified temperature when all participating substances are in their standard states ($1\text{ bar}$).

For example, the combustion of liquid ethanol at $298\text{ K}$ and $1\text{ bar}$ is written as a thermochemical equation with physical states and $\Delta_r H^\circ$:

$$
\text{C}_2\text{H}_5\text{OH}(\text{l}) + 3\text{O}_2(\text{g}) \rightarrow 2\text{CO}_2(\text{g}) + 3\text{H}_2\text{O}(\text{l}); \quad \Delta_r H^\circ = -1367\text{ kJ mol}^{-1}
$$

Here, the negative sign shows that the reaction is exothermic, and "per mole" means per mole of reaction as written (per $1\text{ mol}$ of $\text{C}_2\text{H}_5\text{OH}(\text{l})$, $3\text{ mol}$ of $\text{O}_2(\text{g})$, $2\text{ mol}$ of $\text{CO}_2(\text{g})$, and $3\text{ mol}$ of $\text{H}_2\text{O}(\text{l})$).

---

## Standard Enthalpy of Formation ($\Delta_f H^\circ$)

Measuring $\Delta_r H^\circ$ experimentally for every possible chemical reaction would be impossible. Instead, chemists measure the enthalpy change required to build each compound from its basic building blocks its constituent elements.

### Reference States of Elements

An element can exist in multiple forms (allotropes or phases). For instance, carbon exists as diamond or graphite, and sulfur exists as rhombic or monoclinic sulfur. To avoid ambiguity, we define a single **reference state** for each element: its **most stable state of aggregation at $25^\circ\text{C}$ ($298\text{ K}$) and $1\text{ bar}$ pressure**.

| Element | Reference State at $298\text{ K}$, $1\text{ bar}$ |
| :--- | :--- |
| Hydrogen | $\text{H}_2(\text{g})$ (dihydrogen gas) |
| Oxygen | $\text{O}_2(\text{g})$ (dioxygen gas) |
| Carbon | $\text{C}(\text{graphite, s})$ |
| Sulfur | $\text{S}(\text{rhombic, s})$ |
| Bromine | $\text{Br}_2(\text{l})$ |

By international convention, the standard enthalpy of formation of **every element in its reference state is zero**:

$$
\Delta_f H^\circ(\text{element in reference state}) = 0
$$

### Definition of Standard Molar Enthalpy of Formation

The **standard molar enthalpy of formation** ($\Delta_f H^\circ$) of a compound is the standard enthalpy change for the formation of **one mole** of that compound from its constituent **elements in their reference states**.

Consider these three valid formation reactions, each producing exactly $1\text{ mol}$ of a compound from elements in their reference states:

$$
\text{H}_2(\text{g}) + \frac{1}{2}\text{O}_2(\text{g}) \rightarrow \text{H}_2\text{O}(\text{l}); \quad \Delta_f H^\circ = -285.8\text{ kJ mol}^{-1}
$$

$$
\text{C}(\text{graphite, s}) + 2\text{H}_2(\text{g}) \rightarrow \text{CH}_4(\text{g}); \quad \Delta_f H^\circ = -74.81\text{ kJ mol}^{-1}
$$

$$
2\text{C}(\text{graphite, s}) + 3\text{H}_2(\text{g}) + \frac{1}{2}\text{O}_2(\text{g}) \rightarrow \text{C}_2\text{H}_5\text{OH}(\text{l}); \quad \Delta_f H^\circ = -277.7\text{ kJ mol}^{-1}
$$

Notice that $\Delta_f H^\circ$ is simply a **special case** of $\Delta_r H^\circ$ where two strict rules hold simultaneously:
1. All reactants are **elements in their reference states**.
2. Exactly **$1\text{ mol}$ of the single product compound** is formed.

### Counterexamples: When $\Delta_r H^\circ$ Is Not $\Delta_f H^\circ$

To see why both rules matter, examine two reactions whose $\Delta_r H^\circ$ values are **not** standard enthalpies of formation.

**Counterexample 1: Reactants are compounds, not elements.**

$$
\text{CaO}(\text{s}) + \text{CO}_2(\text{g}) \rightarrow \text{CaCO}_3(\text{s}); \quad \Delta_r H^\circ = -178.3\text{ kJ mol}^{-1}
$$

Even though $1\text{ mol}$ of $\text{CaCO}_3(\text{s})$ is formed, the reactants $\text{CaO}(\text{s})$ and $\text{CO}_2(\text{g})$ are compounds, not constituent elements. Therefore, $-178.3\text{ kJ mol}^{-1}$ is the standard enthalpy of reaction, **not** $\Delta_f H^\circ$ of $\text{CaCO}_3(\text{s})$.

**Counterexample 2: Two moles of product are formed instead of one mole.**

$$
\text{H}_2(\text{g}) + \text{Br}_2(\text{l}) \rightarrow 2\text{HBr}(\text{g}); \quad \Delta_r H^\circ = -72.8\text{ kJ mol}^{-1}
$$

Here, the reactants are elements in their reference states, but **$2\text{ mol}$** of $\text{HBr}(\text{g})$ are produced. Thus, $\Delta_r H^\circ = 2\,\Delta_f H^\circ(\text{HBr, g})$. Dividing all coefficients and $\Delta_r H^\circ$ by $2$ gives the true standard enthalpy of formation of $\text{HBr}(\text{g})$:

$$
\frac{1}{2}\text{H}_2(\text{g}) + \frac{1}{2}\text{Br}_2(\text{l}) \rightarrow \text{HBr}(\text{g}); \quad \Delta_f H^\circ = -36.4\text{ kJ mol}^{-1}
$$

---

## Calculating Standard Reaction Enthalpy from Formation Enthalpies

![Hess cycle diagram showing the relationship between reactants, products, and intermediate states](assets/hess-cycle-diagram.webp)
*Figure: Hess cycle illustrating how the enthalpy change of a reaction can be determined by summing enthalpy changes along an indirect path.*

### Intuition and Derivation

Think of elements in their reference states as the zero-altitude baseline. Every compound sits at an "altitude" equal to its $\Delta_f H^\circ$. To find the enthalpy change when reactants transform into products, we can imagine first breaking the reactants back down into their reference-state elements (reversing their formation, which costs $-\sum \Delta_f H^\circ(\text{reactants})$) and then assembling those elements into the products (which releases $+\sum \Delta_f H^\circ(\text{products})$).

```mermaid
flowchart LR
    E["Elements in Reference States (ΔfH° = 0)"] -->|"+ Σ ΔfH°(reactants)"| R["Reactants"]
    E -->|"+ Σ ΔfH°(products)"| P["Products"]
    R -->|"ΔrH°"| P
```

Because enthalpy is a state function, the direct route ($\Delta_r H^\circ$) equals the indirect route through the elements:

$$
\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})
$$

### Formula for a General Reaction

Consider a balanced chemical reaction with stoichiometric coefficients $a, b, c, d$:

$$
a\text{A} + b\text{B} \rightarrow c\text{C} + d\text{D}
$$

Multiplying each compound's standard molar enthalpy of formation by its stoichiometric coefficient gives:

$$
\Delta_r H^\circ = \left[c\,\Delta_f H^\circ(\text{C}) + d\,\Delta_f H^\circ(\text{D})\right] - \left[a\,\Delta_f H^\circ(\text{A}) + b\,\Delta_f H^\circ(\text{B})\right]
$$

---

## Progressive Worked Examples

### Example 1: Scaling a Thermochemical Equation to Find $\Delta_f H^\circ$

For the reaction $\text{H}_2(\text{g}) + \text{Br}_2(\text{l}) \rightarrow 2\text{HBr}(\text{g})$, the standard enthalpy of reaction is $\Delta_r H^\circ = -72.8\text{ kJ mol}^{-1}$. What is $\Delta_f H^\circ$ of $\text{HBr}(\text{g})$?

**Idea / Strategy:** Check the two criteria for $\Delta_f H^\circ$: reactants must be elements in their reference states, and the equation must produce exactly $1\text{ mol}$ of the compound.

**Step 1: Verify the reactants.**
$\text{H}_2(\text{g})$ and $\text{Br}_2(\text{l})$ are both elements in their reference states at $298\text{ K}$ and $1\text{ bar}$.

**Step 2: Scale the equation to $1\text{ mol}$ of product.**
The given equation forms $2\text{ mol}$ of $\text{HBr}(\text{g})$, so $\Delta_r H^\circ = 2\,\Delta_f H^\circ(\text{HBr, g})$. Dividing the entire equation by $2$:

$$
\frac{1}{2}\text{H}_2(\text{g}) + \frac{1}{2}\text{Br}_2(\text{l}) \rightarrow \text{HBr}(\text{g})
$$

**Step 3: Divide $\Delta_r H^\circ$ by $2$.**

$$
\Delta_f H^\circ(\text{HBr, g}) = \frac{-72.8\text{ kJ mol}^{-1}}{2} = -36.4\text{ kJ mol}^{-1}
$$

---

### Example 2: Calculating $\Delta_r H^\circ$ from Tabulated $\Delta_f H^\circ$ Values

Standard enthalpies of formation of $\text{CO}(\text{g})$, $\text{CO}_2(\text{g})$, $\text{N}_2\text{O}(\text{g})$, and $\text{N}_2\text{O}_4(\text{g})$ are $-110$, $-393$, $+81$, and $+10\text{ kJ mol}^{-1}$, respectively. Find $\Delta_r H^\circ$ for the reaction:

$$
\text{N}_2\text{O}_4(\text{g}) + 3\text{CO}(\text{g}) \rightarrow \text{N}_2\text{O}(\text{g}) + 3\text{CO}_2(\text{g})
$$

**Idea / Strategy:** Apply $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$, remembering to multiply each value by its stoichiometric coefficient.

**Step 1: Sum the formation enthalpies of the products.**
The products are $1\text{ mol}$ of $\text{N}_2\text{O}(\text{g})$ and $3\text{ mol}$ of $\text{CO}_2(\text{g})$:

$$
\sum \Delta_f H^\circ(\text{products}) = 1 \times \Delta_f H^\circ(\text{N}_2\text{O, g}) + 3 \times \Delta_f H^\circ(\text{CO}_2\text{, g})
$$

$$
\sum \Delta_f H^\circ(\text{products}) = 81 + 3 \times (-393) = 81 - 1179 = -1098\text{ kJ mol}^{-1}
$$

**Step 2: Sum the formation enthalpies of the reactants.**
The reactants are $1\text{ mol}$ of $\text{N}_2\text{O}_4(\text{g})$ and $3\text{ mol}$ of $\text{CO}(\text{g})$:

$$
\sum \Delta_f H^\circ(\text{reactants}) = 1 \times \Delta_f H^\circ(\text{N}_2\text{O}_4\text{, g}) + 3 \times \Delta_f H^\circ(\text{CO, g})
$$

$$
\sum \Delta_f H^\circ(\text{reactants}) = 10 + 3 \times (-110) = 10 - 330 = -320\text{ kJ mol}^{-1}
$$

**Step 3: Subtract reactants from products.**

$$
\Delta_r H^\circ = (-1098) - (-320) = -1098 + 320 = -778\text{ kJ mol}^{-1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Standard state | Pure substance at $1\text{ bar}$ | Reference pressure at a specified $T$ (usually $298\text{ K}$) |
| Reference element convention | $\Delta_f H^\circ(\text{element}) = 0$ | Applies only to the most stable form at $298\text{ K}$, $1\text{ bar}$ |
| Standard reaction enthalpy | $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$ | Enthalpy change per mole of reaction ($\text{kJ mol}^{-1}$) |
| General reaction $a\text{A} + b\text{B} \rightarrow c\text{C} + d\text{D}$ | $\Delta_r H^\circ = [c\Delta_f H^\circ(\text{C}) + d\Delta_f H^\circ(\text{D})] - [a\Delta_f H^\circ(\text{A}) + b\Delta_f H^\circ(\text{B})]$ | Stoichiometric coefficients scale each $\Delta_f H^\circ$ ($\text{kJ mol}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Reversing products and reactants in the formula:**
   - *Wrong:* $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{reactants}) - \sum \Delta_f H^\circ(\text{products})$ (this is the rule for combustion/bond enthalpies, not formation enthalpies).
   - *Right:* $\Delta_r H^\circ = \sum \Delta_f H^\circ(\text{products}) - \sum \Delta_f H^\circ(\text{reactants})$.

2. **Confusing any synthesis reaction with $\Delta_f H^\circ$:**
   - *Wrong:* Calling $\Delta_r H^\circ$ for $\text{CaO}(\text{s}) + \text{CO}_2(\text{g}) \rightarrow \text{CaCO}_3(\text{s})$ the enthalpy of formation of $\text{CaCO}_3(\text{s})$.
   - *Right:* $\Delta_f H^\circ$ requires forming $1\text{ mol}$ of the compound exclusively from its **elements in their reference states**.

3. **Forgetting to scale to $1\text{ mol}$ of product:**
   - *Wrong:* Reporting $-72.8\text{ kJ mol}^{-1}$ as $\Delta_f H^\circ(\text{HBr, g})$ for $\text{H}_2(\text{g}) + \text{Br}_2(\text{l}) \rightarrow 2\text{HBr}(\text{g})$.
   - *Right:* Divide by $2$ to get $-36.4\text{ kJ mol}^{-1}$ because $\Delta_f H^\circ$ is defined per $1\text{ mol}$ of product.

4. **Assuming every allotrope has $\Delta_f H^\circ = 0$:**
   - *Wrong:* Setting $\Delta_f H^\circ = 0$ for $\text{C}(\text{diamond})$ or $\text{O}_3(\text{g})$.
   - *Right:* Only the **reference state** ($\text{C}(\text{graphite, s})$, $\text{O}_2(\text{g})$, $\text{S}(\text{rhombic, s})$) has $\Delta_f H^\circ = 0$.

---

## Quick Check (Try It Yourself)

**Question 1:** What is the standard state of solid iron at $500\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

The standard state of solid iron at $500\text{ K}$ is **pure solid iron at $1\text{ bar}$ pressure**. Standard state specifies $1\text{ bar}$ pressure at whatever temperature is stated (not necessarily $298\text{ K}$).

</details>

**Question 2:** Why is the standard enthalpy change of $\text{CaO}(\text{s}) + \text{CO}_2(\text{g}) \rightarrow \text{CaCO}_3(\text{s})$ ($\Delta_r H^\circ = -178.3\text{ kJ mol}^{-1}$) not equal to $\Delta_f H^\circ(\text{CaCO}_3\text{, s})$?

<details>
<summary>Show Answer & Explanation</summary>

Because $\text{CaCO}_3(\text{s})$ is being formed from other **compounds** ($\text{CaO}(\text{s})$ and $\text{CO}_2(\text{g})$) rather than from its constituent **elements in their reference states** ($\text{Ca}(\text{s})$, $\text{C}(\text{graphite, s})$, and $\frac{3}{2}\text{O}_2(\text{g})$).

</details>

**Question 3:** Using $\Delta_f H^\circ(\text{CH}_4\text{, g}) = -74.81\text{ kJ mol}^{-1}$, $\Delta_f H^\circ(\text{CO}_2\text{, g}) = -393\text{ kJ mol}^{-1}$, and $\Delta_f H^\circ(\text{H}_2\text{O, l}) = -285.8\text{ kJ mol}^{-1}$, calculate $\Delta_r H^\circ$ for $\text{CH}_4(\text{g}) + 2\text{O}_2(\text{g}) \rightarrow \text{CO}_2(\text{g}) + 2\text{H}_2\text{O}(\text{l})$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\text{O}_2(\text{g})$ is an element in its reference state, $\Delta_f H^\circ(\text{O}_2\text{, g}) = 0$.

$$
\Delta_r H^\circ = \left[\Delta_f H^\circ(\text{CO}_2\text{, g}) + 2\,\Delta_f H^\circ(\text{H}_2\text{O, l})\right] - \left[\Delta_f H^\circ(\text{CH}_4\text{, g}) + 2\,\Delta_f H^\circ(\text{O}_2\text{, g})\right]
$$

$$
\Delta_r H^\circ = \left[-393 + 2(-285.8)\right] - \left[-74.81 + 0\right] = (-964.6) + 74.81 = -889.79\text{ kJ mol}^{-1}
$$

</details>

