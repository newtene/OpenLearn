## Introduction

Every time you light a gas stove, drive a car, or digest food, chemical bonds rearrange and release energy. In thermochemistry, **combustion** burning a substance completely in oxygen is one of the most reliable ways to measure the energy stored in fuels and chemical compounds. Because it is often difficult or impossible to measure the enthalpy change of a slow or complex reaction directly in a calorimeter, chemists burn the reactants and products separately in excess oxygen and use those combustion measurements to calculate the enthalpy change of the target reaction.

Think of it like comparing the heights of two mountain trails by measuring how far each trailhead drops to sea level. Even if you cannot walk directly from Trailhead A to Trailhead B, knowing the drop from A to sea level and from B to sea level tells you the exact elevation difference between them. In thermochemistry, complete combustion to $\text{CO}_2(g)$ and $\text{H}_2\text{O}(l)$ acts as that common "sea level" reference.

**Prerequisites:** Before starting this lesson, you should be comfortable balancing chemical equations, understanding mole stoichiometry, and knowing the difference between exothermic ($\Delta H < 0$) and endothermic ($\Delta H > 0$) reactions.

---

## Standard State and Thermochemical Conventions

Before defining standard enthalpy of combustion, we need a shared baseline so that measurements taken in different laboratories can be compared fairly. The enthalpy change of any reaction ($\Delta_r H$) depends on temperature, pressure, physical states, and even the allotropic forms of the substances involved.

The **standard state** of a substance at a specified temperature is its **pure form at $1\text{ bar}$** pressure. Standard conditions are denoted by the superscript $\circ$ (or $\ominus$), as in $\Delta H^\circ$. Unless stated otherwise, thermochemical data are usually reported at $298\text{ K}$ ($298.15\text{ K}$).

A **balanced thermochemical equation** must specify:
- The physical state of every reactant and product such as $(s)$, $(l)$, or $(g)$ and the allotropic form where relevant, such as $\text{C}(\text{graphite})$ versus $\text{C}(\text{diamond})$.
- Stoichiometric coefficients that represent the **number of moles** (never individual molecules) of each species.

---

## Definition of Standard Enthalpy of Combustion ($\Delta_c H^\circ$)

The **standard enthalpy of combustion** ($\Delta_c H^\circ$) is defined as the enthalpy change **per mole** (or per unit amount) of a substance when it undergoes **complete combustion** in the presence of an **excess amount of oxygen**, with all **reactants and products** in their **standard states** at the specified temperature.

Three conditions in this definition are essential:
1. **Per mole of the substance burned:** The balanced equation must be written for **$1\text{ mol}$** of the fuel/substance undergoing combustion, even if that requires fractional coefficients for $\text{O}_2(g)$.
2. **Complete combustion in excess oxygen:** Carbon must be oxidized completely to $\text{CO}_2(g)$ (not $\text{CO}(g)$), hydrogen to $\text{H}_2\text{O}(l)$ at $298.15\text{ K}$, and sulfur to $\text{SO}_2(g)$.
3. **Standard states at the specified temperature:** At $298.15\text{ K}$ and $1\text{ bar}$, water is a liquid, $\text{H}_2\text{O}(l)$, not a gas.

### Example: Standard Enthalpy of Combustion of Methane

Consider the complete combustion of methane gas ($\text{CH}_4(g)$) at $298.15\text{ K}$ and $1\text{ bar}$:

![Molecular diagram of complete combustion of one methane molecule with two oxygen molecules forming one carbon dioxide and two water molecules](assets/combustion-methane.webp)
*Figure: Balanced stoichiometry of methane combustion in oxygen: one mole of CH4 reacts with two moles of O2 to form one mole of CO2 and two moles of H2O.*

$$
\text{CH}_4(g) + 2\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\text{H}_2\text{O}(l) \quad ; \quad \Delta H^\circ = -890.36\text{ kJ mol}^{-1}
$$

Because $1\text{ mol}$ of $\text{CH}_4(g)$ is completely burned in excess $\text{O}_2(g)$ and all reactants and products are in their standard states at $298.15\text{ K}$, we write:

$$
\Delta_c H^\circ(\text{CH}_4, g, 298.15\text{ K}) = -890.36\text{ kJ mol}^{-1}
$$

The negative sign shows that combustion is **exothermic** $890.36\text{ kJ}$ of heat is released for every mole of methane burned.

---

## Application: Estimating Reaction Enthalpy via Hess's Law Cycle

According to **Hess's Law of Constant Heat Summation**, the total enthalpy change of a process is the same whether the process occurs in a single step or in several steps. This allows us to treat thermochemical equations like algebraic equations and construct closed thermodynamic cycles.

![Hess's law thermochemical cycle showing direct and indirect reaction pathways between reactants, intermediates, and products](assets/hess-cycle-diagram.webp)
*Figure: A Hess's law cycle illustrating how an unknown reaction enthalpy can be determined by summing known enthalpy changes along an alternative pathway.*

Suppose we want to find the enthalpy of reaction ($\Delta_r H$) for the decomposition of gaseous hexane ($\text{C}_6\text{H}_{14}(g)$) into butene ($\text{C}_4\text{H}_8$) and ethane ($\text{C}_2\text{H}_6$):

$$
\text{C}_6\text{H}_{14}(g) \rightarrow \text{C}_4\text{H}_8 + \text{C}_2\text{H}_6
$$

Notice that both sides of the equation contain the exact same total number of carbon and hydrogen atoms ($6\text{ C}$ and $14\text{ H}$). Therefore, burning the reactant completely in excess oxygen produces the **exact same combustion products** $6\text{CO}_2(g) + 7\text{H}_2\text{O}(l)$ as burning the products completely in excess oxygen:

```mermaid
flowchart LR
    R["C6H14(g) + 9.5 O2(g)"] -->|"ΔrH"| P["C4H8 + C2H6 + 6 O2(g) + 3.5 O2(g)"]
    R -->|"ΔcH(C6H14)"| C["6 CO2(g) + 7 H2O(l)"]
    P -->|"ΔcH(C4H8) + ΔcH(C2H6)"| C
```

### Step-by-Step Derivation from the Cycle

In the cycle above, there are two routes from the initial state $\text{C}_6\text{H}_{14}(g) + 9.5\text{O}_2(g)$ to the final combustion products $6\text{CO}_2(g) + 7\text{H}_2\text{O}(l)$:

1. **Direct combustion of reactant:**

$$
\Delta H_{\text{direct}} = \Delta_c H(\text{C}_6\text{H}_{14})
$$

2. **Two-step route (reaction first, then combustion of products):**

$$
\Delta H_{\text{two-step}} = \Delta_r H + \Delta_c H(\text{C}_4\text{H}_8) + \Delta_c H(\text{C}_2\text{H}_6)
$$

By Hess's Law, the enthalpy change is independent of the path taken, so $\Delta H_{\text{direct}} = \Delta H_{\text{two-step}}$:

$$
\Delta_c H(\text{C}_6\text{H}_{14}) = \Delta_r H + \Delta_c H(\text{C}_4\text{H}_8) + \Delta_c H(\text{C}_2\text{H}_6)
$$

Rearranging for $\Delta_r H$:

$$
\Delta_r H = \Delta_c H(\text{C}_6\text{H}_{14}) - \Delta_c H(\text{C}_4\text{H}_8) - \Delta_c H(\text{C}_2\text{H}_6)
$$

Generalizing this result to any chemical reaction where combustion data are available for all reactants and products gives the master formula:

$$
\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{Reactants}) - \sum \Delta_c H^\circ(\text{Products})
$$

Always remember to multiply each substance's molar $\Delta_c H^\circ$ by its stoichiometric coefficient in the balanced reaction!

---

## Progressive Worked Examples

### Example 1: Scaling Standard Enthalpy of Combustion

**Problem:** Using $\Delta_c H^\circ(\text{CH}_4, g, 298.15\text{ K}) = -890.36\text{ kJ mol}^{-1}$, calculate the enthalpy change when $2.5\text{ mol}$ of methane gas undergoes complete combustion in excess oxygen at $298.15\text{ K}$ and $1\text{ bar}$.

**Idea / Strategy:** Enthalpy change is an extensive property it scales directly with the number of moles of substance burned.

**Step 1:** Write the standard combustion equation for $1\text{ mol}$ of methane:

$$
\text{CH}_4(g) + 2\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\text{H}_2\text{O}(l) \quad ; \quad \Delta_c H^\circ = -890.36\text{ kJ mol}^{-1}
$$

**Step 2:** Multiply the molar enthalpy of combustion by the given number of moles ($n = 2.5\text{ mol}$):

$$
\Delta H^\circ = n \times \Delta_c H^\circ(\text{CH}_4, g, 298.15\text{ K})
$$

$$
\Delta H^\circ = 2.5\text{ mol} \times (-890.36\text{ kJ mol}^{-1}) = -2225.90\text{ kJ}
$$

Thus, $2225.90\text{ kJ}$ of heat is released.

---

### Example 2: Calculating Standard Enthalpy of Formation from Combustion Data

**Problem:** Calculate the standard enthalpy of formation of liquid carbon disulphide, $\text{CS}_2(l)$, given that the standard enthalpies of combustion of $\text{C}(s)$, $\text{S}(s)$, and $\text{CS}_2(l)$ are $-393.3\text{ kJ mol}^{-1}$, $-293.72\text{ kJ mol}^{-1}$, and $-1108.76\text{ kJ mol}^{-1}$, respectively.

**Idea / Strategy:** Write the balanced formation equation for $1\text{ mol}$ of $\text{CS}_2(l)$ from its elements, then apply $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{Reactants}) - \sum \Delta_c H^\circ(\text{Products})$.

**Step 1:** Write the target reaction for the formation of $1\text{ mol}$ of $\text{CS}_2(l)$:

$$
\text{C}(s) + 2\text{S}(s) \rightarrow \text{CS}_2(l) \quad ; \quad \Delta_f H^\circ(\text{CS}_2, l) = ?
$$

**Step 2:** Substitute the combustion enthalpies into the formula, keeping track of the stoichiometric coefficient $2$ for $\text{S}(s)$:

$$
\Delta_f H^\circ(\text{CS}_2, l) = \left[ \Delta_c H^\circ(\text{C}, s) + 2 \times \Delta_c H^\circ(\text{S}, s) \right] - \left[ \Delta_c H^\circ(\text{CS}_2, l) \right]
$$

**Step 3:** Plug in the numerical values carefully:

$$
\Delta_f H^\circ(\text{CS}_2, l) = \left[ (-393.3) + 2 \times (-293.72) \right] - \left[ -1108.76 \right]
$$

$$
\Delta_f H^\circ(\text{CS}_2, l) = \left[ -393.3 - 587.44 \right] + 1108.76 = -980.74 + 1108.76 = +128.02\text{ kJ mol}^{-1}
$$

---

### Example 3: Reaction Enthalpy and Internal Energy Change ($\Delta U$) at Constant Volume

**Problem:** Calculate the heat of reaction for the hydrogenation of acetylene ($\text{C}_2\text{H}_2(g)$) to ethylene ($\text{C}_2\text{H}_4(g)$) at constant volume at $25^\circ\text{C}$ ($298\text{ K}$) from the following data:
1. Enthalpy of formation of water ($\text{H}_2\text{O}(l)$) $= -285.8\text{ kJ mol}^{-1}$
2. Enthalpy of combustion of acetylene ($\text{C}_2\text{H}_2(g)$) $= -1299.6\text{ kJ mol}^{-1}$
3. Enthalpy of combustion of ethylene ($\text{C}_2\text{H}_4(g)$) $= -1410.8\text{ kJ mol}^{-1}$

**Idea / Strategy:** First use the combustion equations (noting that the formation of $\text{H}_2\text{O}(l)$ from $\text{H}_2(g)$ and $\frac{1}{2}\text{O}_2(g)$ is also the combustion of $\text{H}_2(g)$) to find $\Delta_r H^\circ$. Then convert $\Delta_r H^\circ$ to $\Delta_r U^\circ$ (heat at constant volume, $q_V$) using $\Delta H = \Delta U + \Delta n_g R T$.

**Step 1:** Write the three given thermochemical equations:

Equation (1): $\text{H}_2(g) + \frac{1}{2}\text{O}_2(g) \rightarrow \text{H}_2\text{O}(l) \quad ; \quad \Delta H_1 = -285.8\text{ kJ mol}^{-1}$

Equation (2): $\text{C}_2\text{H}_2(g) + \frac{5}{2}\text{O}_2(g) \rightarrow 2\text{CO}_2(g) + \text{H}_2\text{O}(l) \quad ; \quad \Delta H_2 = -1299.6\text{ kJ mol}^{-1}$

Equation (3): $\text{C}_2\text{H}_4(g) + 3\text{O}_2(g) \rightarrow 2\text{CO}_2(g) + 2\text{H}_2\text{O}(l) \quad ; \quad \Delta H_3 = -1410.8\text{ kJ mol}^{-1}$

**Step 2:** Combine the equations as $\text{Equation (2)} + \text{Equation (1)} - \text{Equation (3)}$ to obtain the target reaction:

$$
\text{C}_2\text{H}_2(g) + \text{H}_2(g) \rightarrow \text{C}_2\text{H}_4(g)
$$

$$
\Delta_r H = \Delta H_2 + \Delta H_1 - \Delta H_3 = (-1299.6) + (-285.8) - (-1410.8) = -174.6\text{ kJ mol}^{-1}
$$

**Step 3:** Calculate $\Delta n_g$ (change in moles of gaseous species):

$$
\Delta n_g = n_g(\text{products}) - n_g(\text{reactants}) = 1 - (1 + 1) = -1
$$

**Step 4:** Convert $\Delta_r H$ to $\Delta_r U$ ($q_V$) using $R = 8.314 \times 10^{-3}\text{ kJ mol}^{-1}\text{ K}^{-1}$ and $T = 298\text{ K}$:

$$
\Delta_r U = \Delta_r H - \Delta n_g R T = -174.6 - (-1)(8.314 \times 10^{-3})(298)
$$

$$
\Delta_r U = -174.6 + 2.48 = -172.12\text{ kJ mol}^{-1}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Standard Enthalpy of Combustion | $\Delta_c H^\circ$ | Enthalpy change per mole of substance completely burned in excess $\text{O}_2$ at standard state ($\text{kJ mol}^{-1}$) |
| Reaction Enthalpy from Combustion Data | $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{Reactants}) - \sum \Delta_c H^\circ(\text{Products})$ | Uses Hess's law cycle through complete combustion products ($\text{kJ mol}^{-1}$) |
| Relation Between $\Delta H$ and $\Delta U$ | $\Delta H = \Delta U + \Delta n_g R T$ | Relates constant-pressure heat ($\Delta H$) to constant-volume heat ($\Delta U$) for reactions involving gases ($\text{kJ mol}^{-1}$) |

---

## Common Mistakes and JEE Traps

1. **Reversing Reactants and Products in the Combustion Formula**
   - **Wrong:** $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{Products}) - \sum \Delta_c H^\circ(\text{Reactants})$
   - **Right:** $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{Reactants}) - \sum \Delta_c H^\circ(\text{Products})$
   - *Why:* Standard enthalpy of formation ($\Delta_f H^\circ$) uses $\text{Products} - \text{Reactants}$ because elements sit at the bottom of the cycle, whereas combustion ($\Delta_c H^\circ$) uses $\text{Reactants} - \text{Products}$ because combustion products sit at the bottom of the cycle.

2. **Forgetting to Write the Equation for $1\text{ mol}$ of Substance**
   - **Wrong:** Calling $\Delta H^\circ$ of $2\text{CH}_4(g) + 4\text{O}_2(g) \rightarrow 2\text{CO}_2(g) + 4\text{H}_2\text{O}(l)$ the standard enthalpy of combustion of methane.
   - **Right:** $\Delta_c H^\circ$ is defined **per mole** of the substance burned, so you must divide by $2$ to get $-890.36\text{ kJ mol}^{-1}$.

3. **Ignoring Physical States or Allotropic Forms**
   - **Wrong:** Assuming $\Delta_c H^\circ$ is the same whether $\text{H}_2\text{O}(l)$ or $\text{H}_2\text{O}(g)$ is formed, or whether $\text{C}(\text{graphite})$ or $\text{C}(\text{diamond})$ is burned.
   - **Right:** Always match the exact standard state at the specified temperature (e.g., $\text{H}_2\text{O}(l)$ at $298.15\text{ K}$) and the specified allotrope.

4. **Dropping Negative Signs During Substitution**
   - **Wrong:** Writing $-393.3 - 1108.76$ instead of $-(-1108.76)$ when subtracting a negative $\Delta_c H^\circ(\text{Product})$.
   - **Right:** Keep parentheses around every $\Delta_c H^\circ$ value so double negatives become positive.

---

## Quick Check (Try It Yourself)

1. Given $\Delta_c H^\circ(\text{CH}_4, g, 298.15\text{ K}) = -890.36\text{ kJ mol}^{-1}$, how much heat is released when $0.5\text{ mol}$ of $\text{CH}_4(g)$ undergoes complete combustion in excess $\text{O}_2(g)$ under standard conditions?

<details>
<summary>Show Answer & Explanation</summary>

For $1\text{ mol}$ of $\text{CH}_4(g)$, $\Delta_c H^\circ = -890.36\text{ kJ mol}^{-1}$.

For $0.5\text{ mol}$:

$$
\Delta H^\circ = 0.5\text{ mol} \times (-890.36\text{ kJ mol}^{-1}) = -445.18\text{ kJ}
$$

So $445.18\text{ kJ}$ of heat is released.

</details>

2. Why must water be written as $\text{H}_2\text{O}(l)$ rather than $\text{H}_2\text{O}(g)$ in the standard enthalpy of combustion equation for methane at $298.15\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

By definition, all reactants and products in $\Delta_c H^\circ$ must be in their **standard states** (pure form at $1\text{ bar}$) at the specified temperature. At $298.15\text{ K}$ and $1\text{ bar}$, the standard state of water is liquid, $\text{H}_2\text{O}(l)$. Since the enthalpy of a reaction depends on the physical state of the products, using $\text{H}_2\text{O}(g)$ would give a different enthalpy value.

</details>

3. Write the expression for $\Delta_r H^\circ$ of the reaction $\text{C}_6\text{H}_{14}(g) \rightarrow \text{C}_4\text{H}_8(g) + \text{C}_2\text{H}_6(g)$ in terms of the standard enthalpies of combustion of the three hydrocarbons.

<details>
<summary>Show Answer & Explanation</summary>

Using $\Delta_r H^\circ = \sum \Delta_c H^\circ(\text{Reactants}) - \sum \Delta_c H^\circ(\text{Products})$:

$$
\Delta_r H^\circ = \Delta_c H^\circ(\text{C}_6\text{H}_{14}, g) - \Delta_c H^\circ(\text{C}_4\text{H}_8, g) - \Delta_c H^\circ(\text{C}_2\text{H}_6, g)
$$

</details>

