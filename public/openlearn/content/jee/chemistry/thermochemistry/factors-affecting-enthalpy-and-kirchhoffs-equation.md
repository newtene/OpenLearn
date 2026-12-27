## Introduction

Imagine you are boiling a pot of water on a stove. Whether you start with ice-cold water or lukewarm water, whether you boil one cup or a full gallon, and whether the pot has a tight lid or sits open to the air, the amount of heat you need to supply changes. Chemical reactions behave in the exact same way: the heat absorbed or released in a reaction is not a fixed, isolated number it depends on the physical conditions and the exact state of every substance involved.

Why does this matter? In chemistry and engineering, thermochemical data is usually tabulated at standard conditions ($298\text{ K}$ and $1\text{ bar}$), yet real industrial reactors, engines, and biological processes operate at different temperatures, pressures, and concentrations. Knowing the **six factors that affect enthalpy of reaction** and using **Kirchhoff's equation** to adjust reaction enthalpies across temperatures lets you take a single reference value and predict heat changes under any real-world condition.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- The first law of thermodynamics, internal energy ($U$), and enthalpy ($H = U + PV$).
- Balanced chemical equations and mole ratios.
- Basic definite integration of constants or simple polynomials.

---

## What Is Enthalpy of Reaction?

The **enthalpy change of reaction** ($\Delta_r H$) is the quantity of heat evolved or absorbed when molar quantities of substances react completely in the amounts represented by a balanced chemical equation, with all components maintained at the same temperature and pressure.

Mathematically, it is the difference between the total molar enthalpy of the products and that of the reactants:

$$
\Delta_r H = \sum H_{\text{products}} - \sum H_{\text{reactants}}
$$

Because $\Delta_r H$ depends on the states and conditions of the reactants and products, a **thermochemical equation** must always specify the physical states and allotropic forms of all components.

---

## The Six Factors Affecting Enthalpy of Reaction

Let us examine each of the six factors that govern the heat or enthalpy of a reaction.

### Factor 1: Physical State of Reactants and Products

Changing the physical state solid ($\text{s}$), liquid ($\text{l}$), or gas ($\text{g}$) of any reactant or product changes its enthalpy content, because phase changes such as melting or vaporization absorb or release latent heat.

Consider the formation of water from gaseous hydrogen and oxygen at the same temperature and pressure:

$$
\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \rightarrow \text{H}_2\text{O(l)}, \quad \Delta H = -285.83\text{ kJ}
$$

$$
\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \rightarrow \text{H}_2\text{O(g)}, \quad \Delta H = -241.82\text{ kJ}
$$

Forming liquid water releases $44.01\text{ kJ}$ more heat than forming water vapor. Why? Because converting $1\text{ mol}$ of liquid water into water vapor requires absorbing $44.01\text{ kJ}$ of energy (the enthalpy of vaporization).

### Factor 2: Quantities of Reaction Components

Enthalpy is an **extensive property**, meaning its value scales directly with the amount of matter reacting. The coefficients in a balanced thermochemical equation always represent **moles** (never individual molecules).

For example, the combustion of $2\text{ moles}$ of carbon releases exactly double the heat released by the combustion of $1\text{ mole}$ of carbon. In general, if you multiply a balanced thermochemical equation by a factor $k$, you must also multiply $\Delta_r H$ by $k$.

### Factor 3: Allotropic Forms of the Same Element

Different **allotropes** (structural forms of the same element in the same physical state) have different crystal structures and bond energies, so they possess different internal energies and enthalpies.

![Comparison of diamond and graphite crystal structures showing different carbon bonding arrangements](content/jee/chemistry/p-block-elements-group-13-14/assets/diamond-graphite-comparison.webp)
*Figure: Crystal structures of diamond and graphite, illustrating why different allotropic forms of carbon have different enthalpies of reaction.*

For example, burning $1\text{ mol}$ of diamond versus $1\text{ mol}$ of graphite in oxygen produces the same $\text{CO}_2\text{(g)}$, yet releases different amounts of heat:

$$
\text{C(diamond)} + \text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)}, \quad \Delta H = -395.41\text{ kJ}
$$

$$
\text{C(graphite)} + \text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)}, \quad \Delta H = -393.51\text{ kJ}
$$

Because diamond releases slightly more heat upon combustion, diamond sits at a higher enthalpy than graphite by $1.90\text{ kJ mol}^{-1}$.

### Factor 4: Temperature Dependence and Kirchhoff's Equation

As temperature increases, the enthalpy of both reactants and products increases according to their heat capacities. If the products absorb heat at a different rate than the reactants as temperature rises, then the gap between them $\Delta_r H$ must also shift with temperature.

For instance, the enthalpy of vaporization of water depends on the temperature at which vaporization occurs:

$$
\text{H}_2\text{O(l)} \rightarrow \text{H}_2\text{O(g)}, \quad \Delta H = x\text{ kcal at } 298\text{ K}
$$

$$
\text{H}_2\text{O(l)} \rightarrow \text{H}_2\text{O(g)}, \quad \Delta H = y\text{ kcal at } 373\text{ K}
$$

Let us derive the exact relationship, known as **Kirchhoff's equation**, step by step.

At constant pressure, the rate at which a substance's enthalpy changes with temperature is its heat capacity at constant pressure, $C_P = \left(\frac{\partial H}{\partial T}\right)_P$. Applying this to the reaction enthalpy $\Delta_r H = \sum H_{\text{products}} - \sum H_{\text{reactants}}$:

$$
\frac{d(\Delta_r H)}{dT} = \sum C_{P,\text{products}} - \sum C_{P,\text{reactants}} = \Delta_r(C_P)
$$

Rearranging and integrating both sides from temperature $T_1$ (where reaction enthalpy is $\Delta_r H_1$) to temperature $T_2$ (where reaction enthalpy is $\Delta_r H_2$) gives the **constant-pressure form of Kirchhoff's equation**:

$$
\Delta_r H_2 - \Delta_r H_1 = \int_{T_1}^{T_2} \Delta_r(C_P) \, dT
$$

By identical reasoning at constant volume, using $C_V = \left(\frac{\partial U}{\partial T}\right)_V$, we obtain the **constant-volume form of Kirchhoff's equation**:

$$
\Delta_r U_2 - \Delta_r U_1 = \int_{T_1}^{T_2} \Delta_r(C_V) \, dT
$$

When $\Delta_r(C_P)$ or $\Delta_r(C_V)$ is approximately constant over the temperature interval $T_1$ to $T_2$, the integrals simplify to $\Delta_r(C_P)(T_2 - T_1)$ and $\Delta_r(C_V)(T_2 - T_1)$.

**Important practical note:** Even though $\Delta_r H$ and $\Delta_r U$ depend on temperature, $\Delta_r(C_P)$ and $\Delta_r(C_V)$ are typically small compared to the reaction enthalpy itself. As a result, $\Delta_r H$ and $\Delta_r U$ **do not change significantly** on changing the temperature over moderate ranges.

### Factor 5: Measurement at Constant Pressure vs. Constant Volume

Calorimetry measures heat changes under two distinct experimental conditions:
- **Constant volume** (such as in a rigid bomb calorimeter): no $PV$ work is done ($\Delta V = 0$), so the measured heat equals the change in internal energy, $q_V = \Delta_r U$.
- **Constant pressure** (such as in an open or atmospheric calorimeter): the system can expand or contract against atmospheric pressure, so the measured heat equals the enthalpy change, $q_P = \Delta_r H$.

![Diagram of a bomb calorimeter for measuring heat of reaction at constant volume](assets/bomb-calorimeter.webp)
*Figure: A bomb calorimeter measures heat evolved or absorbed at constant volume, giving Δ_r U directly.*

From the definition $H = U + PV$, the two quantities are related by:

$$
\Delta_r H = \Delta_r U + \Delta_r(PV)
$$

For solids and liquids, volume changes are tiny, so $\Delta_r(PV)$ is negligible and $\Delta_r H \approx \Delta_r U$. However, when gases are involved, the change in volume can be large. Assuming ideal gas behavior at constant temperature $T$, $PV = n_g RT$, so:

$$
\Delta_r H = \Delta_r U + \Delta n_g RT
$$

Here, $\Delta n_g$ is the change in the number of moles of **gaseous** substances only:

$$
\Delta n_g = n_g(\text{products}) - n_g(\text{reactants})
$$

Depending on the sign of $\Delta n_g$, $\Delta_r H$ may be equal to, greater than, or less than $\Delta_r U$:

| Condition on $\Delta n_g$ | Relationship between $\Delta_r H$ and $\Delta_r U$ | Example Reaction |
| :--- | :--- | :--- |
| $\Delta n_g = 0$ | $\Delta_r H = \Delta_r U$ | $\text{H}_2\text{(g)} + \text{I}_2\text{(g)} \rightarrow 2\text{HI(g)}$ |
| $\Delta n_g > 0$ | $\Delta_r H > \Delta_r U$ | $\text{PCl}_5\text{(g)} \rightarrow \text{PCl}_3\text{(g)} + \text{Cl}_2\text{(g)}$ |
| $\Delta n_g < 0$ | $\Delta_r H < \Delta_r U$ | $\text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightarrow 2\text{NH}_3\text{(g)}$ |

```mermaid
flowchart TD
    A["Balanced Thermochemical Equation at Temperature T"] --> B["Calculate Δn_g = moles of gaseous products - moles of gaseous reactants"]
    B --> C{"Sign of Δn_g?"}
    C -->|"Δn_g = 0"| D["Δ_r H = Δ_r U"]
    C -->|"Δn_g > 0"| E["Δ_r H > Δ_r U"]
    C -->|"Δn_g < 0"| F["Δ_r H < Δ_r U"]
```

### Factor 6: Pressure Dependence

In general, the enthalpy of any substance may depend on pressure, so $\Delta_r H$ can change when pressure changes. However, for an **ideal gas**, enthalpy depends only on temperature and is completely independent of pressure. Therefore, for reactions involving ideal gases, **$\Delta_r H$ is pressure-independent**.

---

## Progressive Worked Examples

### Example 1: Physical States and Quantities of Components

The standard enthalpy of formation of liquid water is $-285.83\text{ kJ mol}^{-1}$ and that of gaseous water is $-241.82\text{ kJ mol}^{-1}$ at $298\text{ K}$:

$$
\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \rightarrow \text{H}_2\text{O(l)}, \quad \Delta H = -285.83\text{ kJ}
$$

$$
\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \rightarrow \text{H}_2\text{O(g)}, \quad \Delta H = -241.82\text{ kJ}
$$

Calculate:
1. The heat released when $3\text{ mol}$ of $\text{H}_2\text{(g)}$ reacts completely with $\text{O}_2\text{(g)}$ to form $\text{H}_2\text{O(g)}$.
2. The enthalpy of vaporization of $1\text{ mol}$ of water ($\text{H}_2\text{O(l)} \rightarrow \text{H}_2\text{O(g)}$) at $298\text{ K}$.

**Idea / Strategy:** Use the extensive property of enthalpy (Factor 2) to scale the reaction by $3\text{ mol}$, and subtract the two thermochemical equations (Factor 1) to isolate the phase transition $\text{H}_2\text{O(l)} \rightarrow \text{H}_2\text{O(g)}$.

**Step 1: Scale for $3\text{ mol}$ of $\text{H}_2\text{(g)}$ forming $\text{H}_2\text{O(g)}$.**
For $1\text{ mol}$ of $\text{H}_2\text{(g)}$, $\Delta H = -241.82\text{ kJ}$. Multiplying the equation by $3$:

$$
\Delta H = 3 \times (-241.82\text{ kJ}) = -725.46\text{ kJ}
$$

So $725.46\text{ kJ}$ of heat is released.

**Step 2: Find $\Delta_{\text{vap}} H$ for $\text{H}_2\text{O(l)} \rightarrow \text{H}_2\text{O(g)}$.**
Reverse the first equation and add it to the second equation:

$$
\text{H}_2\text{O(l)} \rightarrow \text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)}, \quad \Delta H = +285.83\text{ kJ}
$$

$$
\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \rightarrow \text{H}_2\text{O(g)}, \quad \Delta H = -241.82\text{ kJ}
$$

Adding them cancels $\text{H}_2\text{(g)}$ and $\frac{1}{2}\text{O}_2\text{(g)}$:

$$
\Delta_{\text{vap}} H = +285.83\text{ kJ} - 241.82\text{ kJ} = +44.01\text{ kJ mol}^{-1}
$$

---

### Example 2: Allotropic Forms of Carbon

Using the combustion enthalpies of diamond and graphite:

$$
\text{C(diamond)} + \text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)}, \quad \Delta H = -395.41\text{ kJ}
$$

$$
\text{C(graphite)} + \text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)}, \quad \Delta H = -393.51\text{ kJ}
$$

Calculate the enthalpy of transition $\Delta_{\text{trs}} H$ for converting $1\text{ mol}$ of graphite into diamond: $\text{C(graphite)} \rightarrow \text{C(diamond)}$.

**Idea / Strategy:** Reverse the diamond combustion equation so $\text{C(diamond)}$ appears on the product side, then add it to the graphite combustion equation.

**Step 1: Reverse the diamond combustion equation.**
Reversing a reaction flips the sign of $\Delta H$:

$$
\text{CO}_2\text{(g)} \rightarrow \text{C(diamond)} + \text{O}_2\text{(g)}, \quad \Delta H = +395.41\text{ kJ}
$$

**Step 2: Add to the graphite combustion equation.**

$$
\text{C(graphite)} + \text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)}, \quad \Delta H = -393.51\text{ kJ}
$$

Canceling $\text{O}_2\text{(g)}$ and $\text{CO}_2\text{(g)}$ leaves $\text{C(graphite)} \rightarrow \text{C(diamond)}$:

$$
\Delta_{\text{trs}} H = -393.51\text{ kJ} + 395.41\text{ kJ} = +1.90\text{ kJ mol}^{-1}
$$

---

### Example 3: Relating $\Delta_r H$ and $\Delta_r U$ for a Gas-Phase Reaction

For the synthesis of ammonia at $298\text{ K}$:

$$
\text{N}_2\text{(g)} + 3\text{H}_2\text{(g)} \rightarrow 2\text{NH}_3\text{(g)}
$$

the internal energy change is $\Delta_r U = -87.24\text{ kJ mol}^{-1}$. Calculate $\Delta_r H$ at $298\text{ K}$ (take $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$).

**Idea / Strategy:** Count only gaseous moles to find $\Delta n_g$, convert $\Delta n_g RT$ from Joules to kilojoules, and apply $\Delta_r H = \Delta_r U + \Delta n_g RT$.

**Step 1: Compute $\Delta n_g$.**
All three species are gases:

$$
\Delta n_g = n_g(\text{products}) - n_g(\text{reactants}) = 2 - (1 + 3) = -2
$$

**Step 2: Compute $\Delta n_g RT$ in kilojoules.**

$$
\Delta n_g RT = (-2) \times (8.314\text{ J mol}^{-1}\text{ K}^{-1}) \times (298\text{ K}) = -4955.14\text{ J mol}^{-1} \approx -4.96\text{ kJ mol}^{-1}
$$

**Step 3: Calculate $\Delta_r H$.**

$$
\Delta_r H = \Delta_r U + \Delta n_g RT = -87.24\text{ kJ mol}^{-1} + (-4.96\text{ kJ mol}^{-1}) = -92.20\text{ kJ mol}^{-1}
$$

Notice that because $\Delta n_g < 0$, $\Delta_r H$ is more negative (smaller algebraically) than $\Delta_r U$.

---

### Example 4: Using Kirchhoff's Equation Across Temperatures

For the reaction $\text{H}_2\text{(g)} + \frac{1}{2}\text{O}_2\text{(g)} \rightarrow \text{H}_2\text{O(l)}$, the enthalpy of reaction at $T_1 = 298\text{ K}$ is $\Delta_r H_1 = -285.83\text{ kJ mol}^{-1}$. Given the constant-pressure molar heat capacities $C_P(\text{H}_2\text{O, l}) = 75.3\text{ J K}^{-1}\text{ mol}^{-1}$, $C_P(\text{H}_2\text{, g}) = 28.8\text{ J K}^{-1}\text{ mol}^{-1}$, and $C_P(\text{O}_2\text{, g}) = 29.4\text{ J K}^{-1}\text{ mol}^{-1}$ (assumed constant between $298\text{ K}$ and $348\text{ K}$), calculate $\Delta_r H_2$ at $T_2 = 348\text{ K}$.

**Idea / Strategy:** Compute $\Delta_r(C_P) = \sum C_{P,\text{products}} - \sum C_{P,\text{reactants}}$ using the stoichiometric coefficients, convert to $\text{kJ}$, and integrate from $T_1$ to $T_2$ using Kirchhoff's equation.

**Step 1: Calculate $\Delta_r(C_P)$.**

$$
\Delta_r(C_P) = C_P(\text{H}_2\text{O, l}) - \left[ C_P(\text{H}_2\text{, g}) + \frac{1}{2} C_P(\text{O}_2\text{, g}) \right]
$$

$$
\Delta_r(C_P) = 75.3 - \left[ 28.8 + \frac{1}{2}(29.4) \right] = 75.3 - 43.5 = +31.8\text{ J K}^{-1}\text{ mol}^{-1}
$$

**Step 2: Apply Kirchhoff's equation.**
Since $\Delta_r(C_P)$ is constant:

$$
\Delta_r H_2 - \Delta_r H_1 = \int_{298}^{348} \Delta_r(C_P) \, dT = \Delta_r(C_P)(T_2 - T_1)
$$

$$
\Delta_r H_2 - \Delta_r H_1 = (+31.8\text{ J K}^{-1}\text{ mol}^{-1}) \times (348 - 298)\text{ K} = +1590\text{ J mol}^{-1} = +1.59\text{ kJ mol}^{-1}
$$

**Step 3: Solve for $\Delta_r H_2$.**

$$
\Delta_r H_2 = -285.83\text{ kJ mol}^{-1} + 1.59\text{ kJ mol}^{-1} = -284.24\text{ kJ mol}^{-1}
$$

Over a $50\text{ K}$ temperature jump, $\Delta_r H$ changed by only $1.59\text{ kJ mol}^{-1}$ (less than $0.6\%$), illustrating why $\Delta_r H$ does not change significantly with temperature.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Reaction enthalpy | $\Delta_r H = \sum H_{\text{products}} - \sum H_{\text{reactants}}$ | Heat change at constant $P$ ($\text{kJ}$ or $\text{kJ mol}^{-1}$) |
| Kirchhoff's equation (constant $P$) | $\Delta_r H_2 - \Delta_r H_1 = \int_{T_1}^{T_2} \Delta_r(C_P) \, dT$ | Temperature dependence of $\Delta_r H$ ($\text{J}$ or $\text{kJ}$) |
| Kirchhoff's equation (constant $V$) | $\Delta_r U_2 - \Delta_r U_1 = \int_{T_1}^{T_2} \Delta_r(C_V) \, dT$ | Temperature dependence of $\Delta_r U$ ($\text{J}$ or $\text{kJ}$) |
| General $\Delta_r H$ and $\Delta_r U$ relation | $\Delta_r H = \Delta_r U + \Delta_r(PV)$ | Links constant-$P$ and constant-$V$ reaction heats |
| Gaseous $\Delta_r H$ and $\Delta_r U$ relation | $\Delta_r H = \Delta_r U + \Delta n_g RT$ | $\Delta n_g = n_g(\text{products}) - n_g(\text{reactants})$ |

---

## Common Mistakes and JEE Traps

1. **Counting solids and liquids in $\Delta n_g$**
   - **Wrong:** Including solid or liquid moles when computing $\Delta n_g$ in $\Delta_r H = \Delta_r U + \Delta n_g RT$.
   - **Right:** Count **only gaseous** reactants and products in $\Delta n_g$, because the $PV$ volume change of solids and liquids is negligible compared to gases.

2. **Unit mismatch between $\Delta_r U$ and $\Delta n_g RT$ (or $\Delta_r C_P \Delta T$)**
   - **Wrong:** Adding $\Delta_r U$ in $\text{kJ}$ directly to $\Delta n_g RT$ in $\text{J}$ (using $R = 8.314\text{ J mol}^{-1}\text{ K}^{-1}$ without dividing by $1000$).
   - **Right:** Always convert $\Delta n_g RT$ and $\int \Delta_r(C_P)\,dT$ into $\text{kJ}$ (divide $\text{J}$ by $1000$) before adding to $\Delta_r U$ or $\Delta_r H$ in $\text{kJ}$.

3. **Ignoring physical states or allotropes in thermochemical equations**
   - **Wrong:** Treating $\text{H}_2\text{O(l)}$ and $\text{H}_2\text{O(g)}$, or $\text{C(graphite)}$ and $\text{C(diamond)}$, as having the same enthalpy.
   - **Right:** Always check the state symbols ($\text{s}$, $\text{l}$, $\text{g}$) and allotropic labels; different states or allotropes have different enthalpies.

4. **Using Celsius instead of Kelvin in $\Delta n_g RT$**
   - **Wrong:** Plugging $T$ in $^\circ\text{C}$ into $\Delta n_g RT$.
   - **Right:** Always use absolute temperature $T$ in Kelvin ($\text{K}$) in $\Delta n_g RT$. (Note that for temperature *differences* $\Delta T = T_2 - T_1$ in Kirchhoff's equation, $\Delta T$ in $\text{K}$ equals $\Delta T$ in $^\circ\text{C}$.)

---

## Quick Check (Try It Yourself)

1. For the combustion of solid carbon: $\text{C(s)} + \text{O}_2\text{(g)} \rightarrow \text{CO}_2\text{(g)}$, how does $\Delta_r H$ compare to $\Delta_r U$ at the same temperature?

<details>
<summary>Show Answer & Explanation</summary>

$\Delta_r H = \Delta_r U$.

Counting only gaseous species, there is $1\text{ mol}$ of $\text{O}_2\text{(g)}$ on the reactant side and $1\text{ mol}$ of $\text{CO}_2\text{(g)}$ on the product side, so $\Delta n_g = 1 - 1 = 0$. Therefore:

$$\Delta_r H = \Delta_r U + \Delta n_g RT = \Delta_r U + 0 = \Delta_r U$$

</details>

2. A reaction involving only ideal gases has $\Delta_r H = -120\text{ kJ}$ at $298\text{ K}$ and $1\text{ bar}$. If the pressure is doubled to $2\text{ bar}$ while keeping the temperature at $298\text{ K}$, what happens to $\Delta_r H$?

<details>
<summary>Show Answer & Explanation</summary>

$\Delta_r H$ remains unchanged at $-120\text{ kJ}$.

The enthalpy of an ideal gas depends only on temperature and is independent of pressure. Consequently, for any reaction involving only ideal gases, $\Delta_r H$ is pressure-independent.

</details>

3. For a reaction, $\Delta_r H_1 = -50.0\text{ kJ}$ at $300\text{ K}$, and $\Delta_r(C_P) = +20.0\text{ J K}^{-1}$ (constant). What is $\Delta_r H_2$ at $400\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

$-48.0\text{ kJ}$.

Using Kirchhoff's equation with constant $\Delta_r(C_P)$:

$$\Delta_r H_2 - \Delta_r H_1 = \Delta_r(C_P)(T_2 - T_1) = (20.0\text{ J K}^{-1})(400 - 300)\text{ K} = +2000\text{ J} = +2.0\text{ kJ}$$

$$\Delta_r H_2 = -50.0\text{ kJ} + 2.0\text{ kJ} = -48.0\text{ kJ}$$

</details>

