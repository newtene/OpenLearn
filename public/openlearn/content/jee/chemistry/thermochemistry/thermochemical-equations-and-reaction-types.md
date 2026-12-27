## Introduction

Every chemical reaction involves a rearrangement of atoms and chemical bonds, and with that rearrangement comes an exchange of energy most commonly in the form of heat. Whether it is fuel burning in an engine, a cold pack absorbing heat from a sprained ankle, or lime reacting with water to release warmth, understanding how much heat flows and in which direction is essential across chemistry and engineering.

Think of a chemical reaction like a financial transaction in an energy bank. Your reactants start with a certain energy balance, and your products end with a different balance. If the products hold less energy than the reactants, the leftover energy is paid out to the surroundings as heat. If the products require more energy than the reactants had, the reaction must withdraw heat from the surroundings to make up the difference.

Before diving into this lesson, you should be comfortable with:

- Balancing basic chemical equations.
- Understanding the difference between **internal energy** ($U$) and **enthalpy** ($H = U + PV$).
- Basic mole concepts (converting between moles and stoichiometric quantities).

## What Is Thermochemistry?

**Thermochemistry** is the branch of thermodynamics that deals with the energy changes involved in chemical reactions. Rather than tracking only which substances turn into which, thermochemistry tracks the heat absorbed or evolved during those transformations under specified conditions of temperature and pressure.

## Classification of Chemical Reactions by Heat Exchange

Depending on whether heat is released to the surroundings, absorbed from the surroundings, or unchanged overall, chemical reactions fall into three categories.

```mermaid
flowchart TD
    A["Chemical Reactions (by Heat Exchange)"] --> B["Exothermic: Heat Released (ΔH < 0)"]
    A --> C["Endothermic: Heat Absorbed (ΔH > 0)"]
    A --> D["Thermoneutral: No Net Heat Change (ΔH° = 0)"]
```

### Exothermic Reactions

**Exothermic reactions** are chemical reactions that involve the **release of heat** to the surroundings. Because the system loses heat to the surroundings at constant pressure, the enthalpy change ($\Delta_r H$) is negative.

![Energy profile diagram of an exothermic reaction showing reactants at higher energy than products](content/jee/chemistry/chemical-kinetics/assets/exothermic-reaction.webp)
*Figure: Energy profile of an exothermic reaction: the products lie at lower energy than the reactants, so net heat energy is released to the surroundings.*

Common examples include:

- **Neutralisation reactions** (reaction between an acid and a base).
- **Combustion reactions** (burning of fuels in oxygen).
- **Slaking of lime** (reaction of quicklime with water).

For an exothermic reaction, the total energy of the reactants exceeds that of the products across three key measures:

$$
\sum U_{\text{Reactant}} > \sum U_{\text{Product}}
$$

$$
\sum H_{\text{Reactant}} > \sum H_{\text{Product}}
$$

$$
\sum (\text{BE})_{\text{Reactant}} > \sum (\text{BE})_{\text{Product}}
$$

Here, $U$ represents internal energy, $H$ represents enthalpy, and $\text{BE}$ represents bond energy.

### Endothermic Reactions

**Endothermic reactions** are chemical reactions that involve the **absorption of heat** from the surroundings. Because the system gains heat at constant pressure, the enthalpy change ($\Delta_r H$) is positive.

![Energy profile diagram of an endothermic reaction showing products at higher energy than reactants](content/jee/chemistry/chemical-kinetics/assets/endothermic-reaction.webp)
*Figure: Energy profile of an endothermic reaction: the products lie at higher energy than the reactants, requiring net heat energy to be absorbed.*

Common examples include:

- **Decomposition reactions** (breaking down a compound into simpler substances).
- **Elimination reactions** (removing atoms or groups from a molecule).

In an endothermic process, the products end up at a higher enthalpy and internal energy than the reactants ($\sum H_{\text{Product}} > \sum H_{\text{Reactant}}$ and $\sum U_{\text{Product}} > \sum U_{\text{Reactant}}$).

### Thermoneutral Reactions

**Thermoneutral reactions** are chemical reactions in which **heat is neither absorbed nor released**. Their standard enthalpy change is zero ($\Delta H^\circ = 0$).

Two important examples are:

$$
\frac{1}{2}\,\text{H}_2(g) + \text{aq.} \longrightarrow \text{H}^+(\text{aq.});\quad \Delta H^\circ = 0
$$

$$
\text{AgClO}_2(s) \longrightarrow \text{Ag}(s) + \frac{1}{2}\,\text{Cl}_2(g) + \text{O}_2(g);\quad \Delta H^\circ = 0
$$

## Causes of Heat Release or Absorption

Why do some reactions warm up a beaker while others cool it down? The release or absorption of heat in a chemical reaction arises from differences between the reactants and products in:

- **Internal energy** ($U$): the total microscopic kinetic and potential energy of the molecules.
- **Bond energy** ($\text{BE}$): the energy associated with chemical bonds broken in reactants and formed in products.
- **Enthalpy** ($H$): the heat content of the system at constant pressure ($H = U + PV$).

When the reactants collectively possess higher internal energy, enthalpy, or bond energy than the products, the excess energy is released as heat (exothermic). When the products require more energy than the reactants supply, heat is drawn in from the surroundings (endothermic).

## Old vs. Modern Conventions for Representing Heat

Chemists have historically used two different sign conventions to show the heat $Q$ involved in a reaction. Mixing them up is one of the most frequent sources of sign errors, so pay close attention to how $Q$ is defined in each convention.

In the **old convention**, $Q$ represents **heat lost** by the system and is written directly inside the chemical equation:

$$
\text{Reactants} \longrightarrow \text{Products} + Q \quad (\text{Exothermic})
$$

$$
\text{Reactants} \longrightarrow \text{Products} - Q \quad (\text{Endothermic})
$$

In the **modern convention**, $Q$ represents **heat gained** by the system and is reported separately as $\Delta H$:

$$
\text{Reactants} \longrightarrow \text{Products};\quad \Delta H = -Q \quad (\text{Exothermic})
$$

$$
\text{Reactants} \longrightarrow \text{Products};\quad \Delta H = +Q \quad (\text{Endothermic})
$$

| Feature | Old Convention | Modern Convention |
|---|---|---|
| Meaning of $Q$ | Heat lost by the system | Heat gained by the system |
| Exothermic sign | $+Q$ on the product side | $\Delta H = -Q$ (negative) |
| Endothermic sign | $-Q$ on the product side | $\Delta H = +Q$ (positive) |

## Thermochemical Equations

A regular balanced chemical equation only tells you *what* reacts and in what molar ratio. A **thermochemical equation** goes further: it represents a balanced chemical reaction in which the **physical state** along with the **allotropic form** of all reaction components, as well as the **heat involved** in the reaction, are explicitly given.

### Why Physical States and Allotropic Forms Matter

The enthalpy change $\Delta H$ of a reaction depends directly on the physical states of the reactants and products, the quantities of the reaction components, and the specific allotropic forms used:

- **Physical state:** Forming liquid water releases more heat than forming water vapor because condensation itself releases heat.

$$
\text{H}_2(g) + \frac{1}{2}\,\text{O}_2(g) \longrightarrow \text{H}_2\text{O}(l);\quad \Delta H = -285.83\text{ kJ}
$$

$$
\text{H}_2(g) + \frac{1}{2}\,\text{O}_2(g) \longrightarrow \text{H}_2\text{O}(g);\quad \Delta H = -241.82\text{ kJ}
$$

- **Allotropic form:** Different crystal structures of the same element have different enthalpies. For carbon, diamond and graphite release slightly different amounts of heat upon combustion:

$$
\text{C}(\text{diamond}) + \text{O}_2(g) \longrightarrow \text{CO}_2(g);\quad \Delta H = -395.41\text{ kJ}
$$

$$
\text{C}(\text{graphite}) + \text{O}_2(g) \longrightarrow \text{CO}_2(g);\quad \Delta H = -393.51\text{ kJ}
$$

- **Quantities of components:** Heat evolved or absorbed scales directly with the amount of substance reacting (for example, burning $2\text{ mol}$ of carbon releases double the heat of burning $1\text{ mol}$).

### Writing Exothermic and Endothermic Thermochemical Equations

For an **exothermic reaction**, consider the combustion of liquid ethanol at constant temperature and pressure:

$$
\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l);\quad \Delta_r H^\circ = -1367\text{ kJ/mol}
$$

The negative sign of $\Delta_r H^\circ$ indicates that the reaction is exothermic. In the old style of writing heat directly inside the equation, the same process appears as:

$$
\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l) + 1367\text{ kJ/mol}
$$

$$
\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) - 1367\text{ kJ/mol} \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l)
$$

For an **endothermic reaction**, consider the dissolution of hydrated copper(II) sulfate in excess water:

$$
\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s) + \text{aq.} \longrightarrow \text{CuSO}_4(\text{aq.});\quad \Delta_{\text{sol}} H = 11.71\text{ kJ}
$$

Written with heat inside the equation, this becomes:

$$
\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s) + \text{aq.} \longrightarrow \text{CuSO}_4(\text{aq.}) - 11.71\text{ kJ}
$$

$$
\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s) + \text{aq.} + 11.71\text{ kJ} \longrightarrow \text{CuSO}_4(\text{aq.})
$$

### Interpreting Stoichiometric Coefficients and "Per Mole of Reaction"

In a balanced thermochemical equation, the stoichiometric coefficients **always refer to the number of moles** (never molecules) of reactants and products. That is why fractional coefficients like $\frac{1}{2}$ are completely valid in thermochemical equations you can have half a mole of a gas even though you cannot have half a molecule.

When $\Delta_r H^\circ$ is reported in $\text{kJ/mol}$, "per mole" means **per mole of reaction** as written. For the ethanol combustion equation above:

$$
\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l);\quad \Delta_r H^\circ = -1367\text{ kJ/mol}
$$

Here, "per mole" means per $1\text{ mol}$ of $\text{C}_2\text{H}_5\text{OH}(l)$, per $3\text{ mol}$ of $\text{O}_2(g)$, per $2\text{ mol}$ of $\text{CO}_2(g)$, and per $3\text{ mol}$ of $\text{H}_2\text{O}(l)$.

## Reaction Enthalpy ($\Delta_r H$)

**Enthalpy of reaction** ($\Delta_r H$) is defined as the quantity of heat evolved or absorbed when molar quantities of substances react completely in the amounts represented by the balanced chemical equation, with all components maintained at the same pressure and temperature conditions.

Mathematically, the reaction enthalpy is the total enthalpy of the products minus the total enthalpy of the reactants:

$$
\Delta_r H = \sum H_{\text{products}} - \sum H_{\text{reactants}}
$$

Consider the formation of hydrogen chloride gas from its elements:

$$
\text{H}_2(g) + \text{Cl}_2(g) \longrightarrow 2\text{HCl}(g);\quad \Delta_r H = -183.92\text{ kJ}
$$

This equation tells us that when $1\text{ mol}$ of gaseous hydrogen reacts completely with $1\text{ mol}$ of gaseous chlorine, $183.92\text{ kJ}$ of heat is evolved. Expanding the general formula in terms of molar enthalpies ($H_m$) gives:

$$
\Delta_r H = \sum H_{\text{products}} - \sum H_{\text{reactants}} = \left[2 \times H_m(\text{HCl}, g)\right] - \left[1 \times H_m(\text{H}_2, g) + 1 \times H_m(\text{Cl}_2, g)\right]
$$

## Worked Examples

### Example 1: Interpreting and Converting Conventions for Ethanol Combustion

**Idea / Strategy:** Use the stoichiometric coefficients as mole counts to scale $\Delta_r H^\circ$, and apply the definitions of the old ($Q = \text{heat lost}$) and modern ($\Delta H = \text{heat gained}$) conventions.

Given the thermochemical equation:

$$
\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l);\quad \Delta_r H^\circ = -1367\text{ kJ/mol}
$$

1. How much heat is evolved when $2\text{ mol}$ of $\text{C}_2\text{H}_5\text{OH}(l)$ reacts completely with $6\text{ mol}$ of $\text{O}_2(g)$?
2. Write the $1\text{ mol}$ combustion equation using the old convention.

**Step 1:** Identify the mole ratio for $1\text{ mol}$ of reaction.

By definition, $1\text{ mol}$ of reaction consumes $1\text{ mol}$ of $\text{C}_2\text{H}_5\text{OH}(l)$ and $3\text{ mol}$ of $\text{O}_2(g)$, evolving $1367\text{ kJ}$ of heat.

**Step 2:** Scale to $2\text{ mol}$ of $\text{C}_2\text{H}_5\text{OH}(l)$.

Since $2\text{ mol}$ of $\text{C}_2\text{H}_5\text{OH}(l)$ and $6\text{ mol}$ of $\text{O}_2(g)$ represent $2\text{ mol}$ of reaction:

$$
\text{Heat evolved} = 2 \times 1367\text{ kJ} = 2734\text{ kJ}
$$

**Step 3:** Rewrite in the old convention.

In the old convention, heat lost ($Q = 1367\text{ kJ/mol}$) is added to the product side:

$$
\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l) + 1367\text{ kJ/mol}
$$

### Example 2: Scaling Reaction Enthalpy by Product Moles

**Idea / Strategy:** Relate the given number of moles of a specific product to the stoichiometric coefficient of that product in the balanced thermochemical equation.

For the reaction:

$$
\text{H}_2(g) + \text{Cl}_2(g) \longrightarrow 2\text{HCl}(g);\quad \Delta_r H = -183.92\text{ kJ}
$$

Calculate the heat evolved when $0.5\text{ mol}$ of $\text{HCl}(g)$ is formed at constant temperature and pressure.

**Step 1:** Read the stoichiometric coefficient of $\text{HCl}(g)$.

The balanced equation shows that $183.92\text{ kJ}$ of heat is evolved when $2\text{ mol}$ of $\text{HCl}(g)$ is formed.

**Step 2:** Find the heat evolved per mole of $\text{HCl}(g)$ formed.

$$
\text{Heat evolved per mole of }\text{HCl}(g) = \frac{183.92\text{ kJ}}{2\text{ mol}} = 91.96\text{ kJ/mol}
$$

**Step 3:** Multiply by $0.5\text{ mol}$ of $\text{HCl}(g)$.

$$
\text{Heat evolved} = 0.5\text{ mol} \times 91.96\text{ kJ/mol} = 45.98\text{ kJ}
$$

### Example 3: Allotropic Forms and Endothermic Dissolution

**Idea / Strategy:** Compare the combustion enthalpies of two allotropes to find the enthalpy of transition between them, and scale the endothermic dissolution enthalpy by moles.

Given:

$$
\text{C}(\text{diamond}) + \text{O}_2(g) \longrightarrow \text{CO}_2(g);\quad \Delta H_1 = -395.41\text{ kJ}
$$

$$
\text{C}(\text{graphite}) + \text{O}_2(g) \longrightarrow \text{CO}_2(g);\quad \Delta H_2 = -393.51\text{ kJ}
$$

$$
\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s) + \text{aq.} \longrightarrow \text{CuSO}_4(\text{aq.});\quad \Delta_{\text{sol}} H = 11.71\text{ kJ}
$$

1. Find $\Delta H$ for the allotropic conversion $\text{C}(\text{graphite}) \longrightarrow \text{C}(\text{diamond})$.
2. Calculate the heat absorbed when $0.25\text{ mol}$ of $\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s)$ dissolves in excess water.

**Step 1:** Reverse the diamond combustion equation.

When a thermochemical equation is reversed, the sign of $\Delta H$ reverses:

$$
\text{CO}_2(g) \longrightarrow \text{C}(\text{diamond}) + \text{O}_2(g);\quad \Delta H = +395.41\text{ kJ}
$$

**Step 2:** Add the graphite combustion equation to the reversed diamond equation.

$$
\text{C}(\text{graphite}) + \text{O}_2(g) + \text{CO}_2(g) \longrightarrow \text{CO}_2(g) + \text{C}(\text{diamond}) + \text{O}_2(g)
$$

Canceling $\text{O}_2(g)$ and $\text{CO}_2(g)$ on both sides leaves:

$$
\text{C}(\text{graphite}) \longrightarrow \text{C}(\text{diamond});\quad \Delta H = -393.51\text{ kJ} + 395.41\text{ kJ} = +1.90\text{ kJ}
$$

**Step 3:** Calculate the heat absorbed for $0.25\text{ mol}$ of $\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s)$.

Since $1\text{ mol}$ absorbs $11.71\text{ kJ}$:

$$
\text{Heat absorbed} = 0.25 \times 11.71\text{ kJ} = 2.9275\text{ kJ}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
|---|---|---|
| Reaction enthalpy | $\Delta_r H = \sum H_{\text{products}} - \sum H_{\text{reactants}}$ | Heat evolved or absorbed at constant $T$ and $P$ ($\text{kJ}$ or $\text{kJ/mol}$) |
| Exothermic condition (internal energy) | $\sum U_{\text{Reactant}} > \sum U_{\text{Product}}$ | Reactants have higher internal energy than products |
| Exothermic condition (enthalpy) | $\sum H_{\text{Reactant}} > \sum H_{\text{Product}}$ | $\Delta_r H < 0$ (heat released) |
| Exothermic condition (bond energy) | $\sum (\text{BE})_{\text{Reactant}} > \sum (\text{BE})_{\text{Product}}$ | Reactants have higher bond energy than products |
| Thermoneutral condition | $\Delta H^\circ = 0$ | No net heat absorbed or released |
| Modern convention | $\Delta H = -Q$ (exo), $\Delta H = +Q$ (endo) | $Q$ is heat gained by the system ($\text{kJ}$) |

## Common Mistakes and JEE Traps

- **Wrong:** Thinking $+Q$ on the product side means the reaction is endothermic.
  **Right:** In the old convention, $\text{Reactants} \longrightarrow \text{Products} + Q$ means heat $Q$ is *lost* (produced alongside products), so the reaction is **exothermic** ($\Delta H = -Q$).

- **Wrong:** Treating stoichiometric coefficients in a thermochemical equation as numbers of molecules.
  **Right:** Coefficients in a thermochemical equation always represent **moles** (never molecules). Fractional coefficients such as $\frac{1}{2}$ are completely valid.

- **Wrong:** Omitting physical states or allotropic forms when writing or comparing $\Delta H$ values.
  **Right:** $\Delta H$ depends on physical states (e.g., $\text{H}_2\text{O}(l)$ vs $\text{H}_2\text{O}(g)$) and allotropic forms (e.g., $\text{C}(\text{diamond})$ vs $\text{C}(\text{graphite})$), so both must be specified in a thermochemical equation.

- **Wrong:** Dividing $\Delta_r H^\circ$ by $1$ when asked for heat per mole of a reactant or product whose stoichiometric coefficient is not $1$.
  **Right:** "Per mole" in $\Delta_r H^\circ$ means **per mole of reaction**. Divide $\Delta_r H^\circ$ by the stoichiometric coefficient of the specific species of interest.

## Quick Check (Try It Yourself)

1. Classify each of the following as exothermic, endothermic, or thermoneutral:
   (a) Slaking of lime
   (b) $\frac{1}{2}\,\text{H}_2(g) + \text{aq.} \longrightarrow \text{H}^+(\text{aq.});\ \Delta H^\circ = 0$
   (c) Decomposition reaction

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Slaking of lime:** Exothermic (releases heat).
- **(b) $\frac{1}{2}\,\text{H}_2(g) + \text{aq.} \longrightarrow \text{H}^+(\text{aq.})$:** Thermoneutral ($\Delta H^\circ = 0$, neither absorbs nor releases heat).
- **(c) Decomposition reaction:** Endothermic (absorbs heat).

</details>

2. Rewrite $\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s) + \text{aq.} \longrightarrow \text{CuSO}_4(\text{aq.}) - 11.71\text{ kJ}$ using the modern $\Delta H$ convention. Is the process exothermic or endothermic?

<details>
<summary>Show Answer & Explanation</summary>

In the old convention, $-11.71\text{ kJ}$ on the product side indicates an endothermic process ($11.71\text{ kJ}$ is absorbed). In the modern convention, heat gained is positive, so:

$$
\text{CuSO}_4\cdot 5\text{H}_2\text{O}(s) + \text{aq.} \longrightarrow \text{CuSO}_4(\text{aq.});\quad \Delta_{\text{sol}} H = +11.71\text{ kJ}
$$

Because $\Delta_{\text{sol}} H > 0$, the process is **endothermic**.

</details>

3. For the reaction $\text{C}_2\text{H}_5\text{OH}(l) + 3\text{O}_2(g) \longrightarrow 2\text{CO}_2(g) + 3\text{H}_2\text{O}(l)$ with $\Delta_r H^\circ = -1367\text{ kJ/mol}$, how much heat is released when $1\text{ mol}$ of $\text{CO}_2(g)$ is produced?

<details>
<summary>Show Answer & Explanation</summary>

According to the balanced thermochemical equation, $1\text{ mol}$ of reaction produces $2\text{ mol}$ of $\text{CO}_2(g)$ and releases $1367\text{ kJ}$ of heat.

$$
\text{Heat released per mole of }\text{CO}_2(g) = \frac{1367\text{ kJ}}{2\text{ mol}} = 683.5\text{ kJ/mol}
$$

Thus, $683.5\text{ kJ}$ of heat is released when $1\text{ mol}$ of $\text{CO}_2(g)$ is formed.

</details>

