## Introduction

Imagine opening a sealed bottle of soda on a warm afternoon. The moment you twist the cap, a sharp hiss escapes and tiny bubbles race to the surface. Why were those gas bubbles invisible while the cap was sealed, and why does a warm soda fizz much more violently than an ice-cold one?

The same invisible tug-of-war of molecules governs both a closed water bottle sitting on your desk and a scuba diver ascending from the deep ocean. Inside any closed container with a liquid, molecules are constantly escaping into the air above and diving back in. When solids or gases dissolve in a liquid, they follow the exact same principle of dynamic balance until changes in temperature or pressure tip the scales.

Before diving in, you only need two familiar ideas:
- **Mole fraction ($\chi$):** The ratio of moles of one component to the total moles in a mixture.
- **Le Chatelier's Principle:** When a system at equilibrium is disturbed by a change in temperature or pressure, it shifts to oppose that change.

---

## Vapour Pressure of a Liquid

### Evaporation, Condensation, and Dynamic Equilibrium

Think of a closed jar half-filled with water at a constant temperature. Even though the jar is sealed, two opposing processes happen continuously at the liquid surface:

![Diagram showing liquid molecules evaporating into the vapour phase and vapour molecules condensing back into the liquid phase](assets/vapor-pressure-equilibrium.webp)
*Figure: Molecular picture of evaporation and condensation at a liquid surface leading to vapour pressure.*

1. **Evaporation:** Energetic molecules at the surface of the liquid break free from their neighbours and escape into the space above as vapour. Because the temperature is constant, the **rate of evaporation remains constant**.
2. **Condensation:** As vapour molecules bounce around inside the closed space, some strike the liquid surface and get trapped back into the liquid. Initially there is almost no vapour, so the rate of condensation starts at zero and **increases with time** as more vapour molecules accumulate.

Eventually, the space above the liquid becomes crowded enough that the number of molecules leaving the surface each second exactly equals the number re-joining it. At this point (at time $\ge t$), the system has reached **dynamic equilibrium**:

$$
\text{Rate of evaporation} = \text{Rate of condensation}
$$

"Dynamic" means both processes are still happening nonstop, even though no net change is visible. The constant pressure exerted by the vapour molecules on the container walls at equilibrium is called the **saturated vapour pressure** (or **saturation vapour pressure**).

```mermaid
flowchart LR
    A["Liquid molecules at surface"] -->|"Evaporation (constant rate at constant T)"| B["Vapour molecules in closed space"]
    B -->|"Condensation (rate increases until equilibrium)"| A
```

### Effect of Temperature and Intermolecular Forces on Vapour Pressure

When a liquid evaporates, energy is needed to pull molecules apart against their mutual attractions. Therefore, the phase equilibrium at the surface is an **endothermic** forward process:

![Graph of water vapour pressure versus temperature showing vapour pressure increasing steeply with temperature up to 760 Torr at the boiling point](assets/water-vapor-pressure-curve.webp)
*Figure: Saturated vapour pressure of water increasing with temperature, reaching atmospheric pressure (760 Torr) at the boiling point.*

$$
\text{Liquid} \rightleftharpoons \text{Vapour}, \quad \Delta H > 0
$$

By **Le Chatelier's Principle**, raising the temperature of a system in dynamic equilibrium favours the endothermic direction. Increasing the temperature supplies more thermal energy, increases the amount of vapour present, and therefore **increases the saturated vapour pressure**.

At any fixed temperature, however, different liquids have very different vapour pressures. Why? It comes down to how strongly the liquid's molecules cling to one another its **intermolecular attraction force (I.M.A.F.)**:

$$
\text{Vapour pressure} \propto \frac{1}{\text{Intermolecular attraction force (I.M.A.F.)}}
$$

- **Weak intermolecular forces** mean molecules escape easily, producing a **high vapour pressure**.
- **Strong intermolecular forces** hold molecules tightly in the liquid, producing a **low vapour pressure**.

Comparing the vapour pressure versus temperature curves (from $0\text{ kPa}$ to $100\text{ kPa}$) for **diethyl ether ($\text{Et}_2\text{O}$)**, **ethanol ($\text{EtOH}$)**, and **water ($\text{H}_2\text{O}$)** illustrates this clearly:

| Liquid | Relative Strength of I.M.A.F. | Vapour Pressure at a Given $T$ | Temperature to Reach $100\text{ kPa}$ |
| :--- | :--- | :--- | :--- |
| Diethyl ether ($\text{Et}_2\text{O}$) | Weakest | Highest | Lowest (around $35\,^\circ\text{C}$) |
| Ethanol ($\text{EtOH}$) | Intermediate | Intermediate | Intermediate (around $78\,^\circ\text{C}$) |
| Water ($\text{H}_2\text{O}$) | Strongest | Lowest | Highest ($100\,^\circ\text{C}$) |

All three curves rise steeply as temperature increases, because higher temperature always increases vapour pressure.

---

## Solubility: Meaning and Controlling Factors

**Solubility** is the maximum amount of solute that can be dissolved in a specified amount of solvent at a constant temperature.

Three main factors control how much solute dissolves:
1. **Nature of the solute and solvent** (how well their intermolecular forces match)
2. **Temperature**
3. **Pressure**

Because solids and gases behave very differently when they dissolve, we examine each one separately.

---

## Solubility of Solids in Liquids

### Polar vs. Non-Polar Rule and Dissolution Equilibrium

When you stir salt into water, it dissolves readily, yet oil or naphthalene does not. The guiding rule comes from intermolecular forces: **polar solutes dissolve in polar solvents, and non-polar solutes dissolve in non-polar solvents**, because similar intermolecular forces allow solute and solvent molecules to mix comfortably.

As a solid dissolves in a liquid, two opposing processes occur:

$$
\text{Solute} + \text{Solvent} \underset{\text{Crystallization}}{\overset{\text{Dissolution}}{\rightleftharpoons}} \text{Solution}
$$

- **Dissolution:** Solute particles leave the solid crystal and enter the liquid.
- **Crystallization:** Dissolved solute particles collide with the undissolved solid and return to the crystal lattice.

This leads to two important states of a solution at a given temperature and pressure:
- **Unsaturated solution:** A solution in which **more solute can still be dissolved** at the same temperature.
- **Saturated solution:** A solution in which **no more solute can be dissolved** at the same temperature and pressure. It is in **dynamic equilibrium** with undissolved solute and holds the maximum possible amount of dissolved solute.

### Effect of Temperature and Pressure on Solid Solubility

The enthalpy change of dissolution ($\Delta_{\text{sol}} H$) may be positive (endothermic) or negative (exothermic). Applying **Le Chatelier's Principle** to the dissolution–crystallization equilibrium predicts how temperature changes solubility:

- **Endothermic dissolution ($\Delta_{\text{sol}} H > 0$):** Heat is absorbed when the solid dissolves. Raising the temperature shifts the equilibrium forward, so **solubility increases** with temperature.
- **Exothermic dissolution ($\Delta_{\text{sol}} H < 0$):** Heat is released when the solid dissolves. Raising the temperature shifts the equilibrium backward, so **solubility decreases** with temperature.

What about pressure? **Pressure has no significant effect on the solubility of solids in liquids.** Both solids and liquids are highly incompressible, so squeezing them changes virtually nothing about their equilibrium.

### Solubility Curves of Solids in Water

A **solubility curve** plots solubility (in grams of solute per $100\text{ g}$ of water) against temperature ($^\circ\text{C}$). Different ionic solids show distinct behaviours:

![Plot of solubility versus temperature for common inorganic salts in water](assets/solubility-curves-salts.webp)
*Figure: Solubility versus temperature curves illustrating different temperature trends for common salts in water.*

| Compound | Trend with Rising Temperature | Key Feature on Curve |
| :--- | :--- | :--- |
| $\text{AgNO}_3$, $\text{KI}$, $\text{KBr}$, $\text{KCl}$ | Solubility increases | $\text{AgNO}_3$ rises very steeply; $\text{KI}$ and $\text{KBr}$ rise steadily; $\text{KCl}$ rises moderately |
| $\text{NaCl}$, $\text{K}_2\text{SO}_4$ | Increases very slightly | $\text{NaCl}$ is nearly flat; $\text{K}_2\text{SO}_4$ stays low across $0\text{--}100\,^\circ\text{C}$ |
| $\text{CaCl}_2\cdot 6\text{H}_2\text{O}$, $\text{CaCl}_2\cdot 4\text{H}_2\text{O}$, $\text{CaCl}_2$ | Solubility increases with breaks | Sharp transition points where one hydrate converts to the next |
| $\text{Na}_2\text{SO}_4\cdot 10\text{H}_2\text{O}$ and $\text{Na}_2\text{SO}_4$ | Rises sharply, then falls | Increases up to about $32\,^\circ\text{C}$ ($\text{Na}_2\text{SO}_4\cdot 10\text{H}_2\text{O}$, $\Delta_{\text{sol}} H > 0$), then decreases for anhydrous $\text{Na}_2\text{SO}_4$ ($\Delta_{\text{sol}} H < 0$) |

---

## Solubility of Gases in Liquids

### Nature of Gas, Temperature, and Pressure Effects

Gases vary dramatically in how well they dissolve in water:
- **Highly soluble gases in water:** $\text{NH}_3$, $\text{HCl}$
- **Less soluble gases in water:** $\text{O}_2$, $\text{N}_2$, $\text{He}$

Unlike solids, the solubility of gases in liquids is **strongly affected by both pressure and temperature**:

1. **Effect of Pressure:** Increasing the pressure of a gas above a liquid compresses more gas molecules into a smaller volume above the surface. More gas molecules strike the liquid surface per second, increasing the rate at which they dissolve until a new equilibrium is reached. Therefore, **increasing pressure increases gas solubility**.
2. **Effect of Temperature:** When a gas dissolves, its molecules enter the liquid phase a process similar to **condensation** so **heat is evolved** ($\Delta_{\text{sol}} H < 0$, exothermic). By Le Chatelier's Principle, **increasing temperature decreases the solubility of a gas in a liquid**.

### Henry's Law

William Henry quantified the pressure–solubility relationship for gases:

> The partial pressure of a gas in the vapour phase ($P$) is directly proportional to the mole fraction of the gas ($x$) in the solution.

Mathematically, **Henry's Law** is written as:

$$
P = K_H x
$$

where:
- $P$ is the partial pressure of the gas above the solution (in $\text{bar}$, $\text{atm}$, $\text{torr}$, or $\text{mm Hg}$).
- $x$ (also written $\chi$) is the mole fraction of the gas in the liquid solution (dimensionless).
- $K_H$ is **Henry's Law constant** (has the same units as pressure).

Rearranging gives $x = \frac{P}{K_H}$. This leads to two crucial rules about $K_H$:
1. **$K_H$ depends on the nature of the gas and the temperature.**
2. **As temperature increases, $K_H$ increases.** Because $x = P/K_H$, **a higher value of $K_H$ means lower solubility** of the gas at the same partial pressure.

| Gas | Temperature ($\text{K}$) | $K_H$ ($\text{kbar}$) |
| :--- | :--- | :--- |
| $\text{He}$ | $293$ | $144.97$ |
| $\text{H}_2$ | $293$ | $69.16$ |
| $\text{N}_2$ | $293$ | $76.48$ |
| $\text{N}_2$ | $303$ | $88.84$ |
| $\text{O}_2$ | $293$ | $34.86$ |
| $\text{O}_2$ | $303$ | $46.82$ |
| $\text{Argon}$ | $298$ | $40.3$ |
| $\text{CO}_2$ | $298$ | $1.67$ |
| $\text{Vinyl chloride}$ | $298$ | $0.611$ |
| $\text{Methane}$ | $298$ | $0.413$ |
| $\text{Formaldehyde}$ | $298$ | $1.83 \times 10^{-5}$ |

Notice how both $\text{N}_2$ and $\text{O}_2$ have larger $K_H$ values at $303\text{ K}$ than at $293\text{ K}$, confirming that their solubility drops as water warms up.

**Graphical verification ($\text{HCl}$ in cyclohexane at $293\text{ K}$):**
When experimental values of partial pressure of $\text{HCl}$ (in $\text{torr}$) are plotted on the y-axis against the mole fraction of $\text{HCl}$ in cyclohexane on the x-axis at $293\text{ K}$, the points lie on a **straight line passing through the origin**. Because $P = K_H x$ matches $y = mx$, the **slope of this line equals Henry's constant ($K_H$)**.

### Applications of Henry's Law

1. **Carbonated Beverages:** To dissolve a large amount of $\text{CO}_2$ in soft drinks and soda water, bottles are sealed under **high pressure**. Opening the bottle drops the pressure, lowering $\text{CO}_2$ solubility and causing the gas to bubble out.
2. **Scuba Diving and "Bends":** Underwater, scuba divers breathe air at high pressure, which increases the solubility of atmospheric gases (especially $\text{N}_2$) in their blood. If a diver rises to the surface too quickly, the sudden drop in pressure releases dissolved $\text{N}_2$ as gas bubbles inside the blood. These bubbles block capillaries and cause a painful, life-threatening condition called **bends**. To prevent bends and nitrogen toxicity, scuba tanks are filled with air diluted with helium: **$11.7\%$ helium, $56.2\%$ nitrogen, and $32.1\%$ oxygen**.
3. **High-Altitude Anoxia:** At high altitudes, the partial pressure of oxygen is lower than at ground level. By Henry's Law, less oxygen dissolves in the blood and tissues of climbers and high-altitude residents, causing weakness and an inability to think clearly a condition called **anoxia**.

---

## Worked Examples

### Example 1: Solubility of $\text{N}_2$ in Water at $293\text{ K}$

If $\text{N}_2$ gas is bubbled through water at $293\text{ K}$, how many millimoles of $\text{N}_2$ gas would dissolve in $1\text{ litre}$ of water? Assume that $\text{N}_2$ exerts a partial pressure of $0.987\text{ bar}$. Given that Henry's Law constant for $\text{N}_2$ at $293\text{ K}$ is $76.48\text{ kbar}$.

**Idea / Strategy:** Convert $K_H$ to $\text{bar}$, find the mole fraction $\chi_{\text{N}_2}$ using Henry's Law, and then relate $\chi_{\text{N}_2}$ to moles of $\text{N}_2$ in $1\text{ L}$ of water ($55.5\text{ mol}$ of $\text{H}_2\text{O}$).

**Step 1:** Convert $K_H$ into $\text{bar}$ to match the unit of $P$.

$$
K_H = 76.48\text{ kbar} = 76{,}480\text{ bar}
$$

**Step 2:** Apply Henry's Law ($P = K_H \chi$) to calculate the mole fraction of $\text{N}_2$.

$$
\chi_{\text{N}_2} = \frac{P_{\text{N}_2}}{K_H} = \frac{0.987\text{ bar}}{76{,}480\text{ bar}} = 1.29 \times 10^{-5}
$$

**Step 3:** Relate $\chi_{\text{N}_2}$ to the number of moles $n$ of $\text{N}_2$ in $1\text{ L}$ ($55.5\text{ mol}$) of water. Since $n \ll 55.5$, we can neglect $n$ in the denominator:

$$
\chi_{\text{N}_2} = \frac{n}{n + 55.5} \approx \frac{n}{55.5} = 1.29 \times 10^{-5}
$$

**Step 4:** Solve for $n$ and convert to millimoles.

$$
n = 1.29 \times 10^{-5} \times 55.5\text{ mol} = 7.16 \times 10^{-4}\text{ mol} = 0.716 \times 10^{-3}\text{ mol} = 0.716\text{ mmol}
$$

### Example 2: Methane in Benzene at $298\text{ K}$

Henry's Law constant for methane in benzene at $298\text{ K}$ is $4.27 \times 10^5\text{ mm Hg}$. Calculate the mole fraction of methane in benzene at $298\text{ K}$ under $760\text{ mm Hg}$.

**Idea / Strategy:** Both $P$ and $K_H$ are already in $\text{mm Hg}$, so apply $\chi = P / K_H$ directly.

**Step 1:** List the given values.

$$
P = 760\text{ mm Hg}, \quad K_H = 4.27 \times 10^5\text{ mm Hg}
$$

**Step 2:** Substitute into Henry's Law ($P = K_H \chi$).

$$
\chi = \frac{P}{K_H} = \frac{760\text{ mm Hg}}{4.27 \times 10^5\text{ mm Hg}} = 177.99 \times 10^{-5} \approx 178 \times 10^{-5}
$$

Hence, the mole fraction of methane in benzene is $178 \times 10^{-5}$ (or $1.78 \times 10^{-3}$).

### Example 3: Composition of Dissolved $\text{O}_2$ and $\text{N}_2$ from Air at $10\text{ atm}$

Air is a mixture of gases whose major components are oxygen ($20\%$ by volume) and nitrogen ($79\%$ by volume) at $298\text{ K}$. Water is in equilibrium with air at a total pressure of $10\text{ atm}$. At $298\text{ K}$, Henry's Law constants for oxygen and nitrogen are $3.30 \times 10^7\text{ mm Hg}$ and $6.51 \times 10^7\text{ mm Hg}$, respectively. Calculate the composition (mole fractions) of these gases in water.

**Idea / Strategy:** Convert total pressure to $\text{mm Hg}$, find each gas's partial pressure from its volume percentage, and apply Henry's Law separately to $\text{O}_2$ and $\text{N}_2$.

**Step 1:** Convert total pressure from $\text{atm}$ to $\text{mm Hg}$.

$$
P_{\text{total}} = 10\text{ atm} = 10 \times 760\text{ mm Hg} = 7600\text{ mm Hg}
$$

**Step 2:** Calculate the partial pressures of $\text{O}_2$ and $\text{N}_2$.

$$
P_{\text{O}_2} = \frac{20}{100} \times 7600\text{ mm Hg} = 1520\text{ mm Hg}
$$

$$
P_{\text{N}_2} = \frac{79}{100} \times 7600\text{ mm Hg} = 6004\text{ mm Hg}
$$

**Step 3:** Apply Henry's Law to each gas.

$$
\chi_{\text{O}_2} = \frac{P_{\text{O}_2}}{K_H(\text{O}_2)} = \frac{1520\text{ mm Hg}}{3.30 \times 10^7\text{ mm Hg}} = 4.61 \times 10^{-5}
$$

$$
\chi_{\text{N}_2} = \frac{P_{\text{N}_2}}{K_H(\text{N}_2)} = \frac{6004\text{ mm Hg}}{6.51 \times 10^7\text{ mm Hg}} = 9.22 \times 10^{-5}
$$

Thus, the mole fractions of $\text{O}_2$ and $\text{N}_2$ in water are $4.61 \times 10^{-5}$ and $9.22 \times 10^{-5}$, respectively.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Vapour pressure vs. I.M.A.F. | $\text{VP} \propto \frac{1}{\text{I.M.A.F.}}$ | Stronger intermolecular forces give lower vapour pressure |
| Henry's Law | $P = K_H x$ | $P$: partial pressure; $x$: mole fraction of gas; $K_H$: Henry's constant (pressure units) |
| Gas solubility from $K_H$ | $x = \frac{P}{K_H}$ | Higher $K_H$ means lower gas solubility at the same $P$ |
| Aqueous mole fraction ($1\text{ L}$ water) | $x \approx \frac{n}{55.5}$ | Valid for dilute gas solutions ($n \ll 55.5\text{ mol}$ of $\text{H}_2\text{O}$) |

---

## Common Mistakes and JEE Traps

1. **Thinking higher $K_H$ means higher solubility:**
   - **Wrong:** "Gas A has a larger $K_H$ than Gas B, so Gas A dissolves more."
   - **Right:** From $x = P / K_H$, solubility is **inversely proportional** to $K_H$. A higher $K_H$ means **lower solubility**.
2. **Mixing up units of $P$ and $K_H$ in Henry's Law:**
   - **Wrong:** Dividing $P$ in $\text{bar}$ by $K_H$ in $\text{kbar}$ (or $P$ in $\text{atm}$ by $K_H$ in $\text{mm Hg}$) without converting.
   - **Right:** Always convert $P$ and $K_H$ to the **exact same pressure unit** before dividing.
3. **Assuming all solids become more soluble when heated:**
   - **Wrong:** "Heating always increases the solubility of a solid in water."
   - **Right:** Only **endothermic** dissolutions ($\Delta_{\text{sol}} H > 0$) increase in solubility with temperature; **exothermic** dissolutions ($\Delta_{\text{sol}} H < 0$, such as anhydrous $\text{Na}_2\text{SO}_4$ above its transition point) decrease in solubility when heated.
4. **Thinking pressure changes solid solubility:**
   - **Wrong:** "Increasing pressure increases the solubility of $\text{NaCl}$ in water."
   - **Right:** Pressure has a **negligible** effect on solid-in-liquid solubility because solids and liquids are nearly incompressible. Pressure strongly affects **gas-in-liquid** solubility only.

---

## Quick Check (Try It Yourself)

1. At $293\text{ K}$, $K_H$ for $\text{He}$, $\text{N}_2$, $\text{O}_2$, and $\text{CO}_2$ ($298\text{ K}$) in water are $144.97\text{ kbar}$, $76.48\text{ kbar}$, $34.86\text{ kbar}$, and $1.67\text{ kbar}$ ($298\text{ K}$), respectively. Which of these gases has the **highest** solubility at the same partial pressure, and which has the **lowest**?

<details>
<summary>Show Answer & Explanation</summary>

**Highest solubility:** $\text{CO}_2$; **Lowest solubility:** $\text{He}$.

By Henry's Law, $x = \frac{P}{K_H}$, so solubility is inversely proportional to $K_H$. Since $\text{CO}_2$ has the smallest $K_H$ ($1.67\text{ kbar}$), it has the highest solubility; since $\text{He}$ has the largest $K_H$ ($144.97\text{ kbar}$), it has the lowest solubility.

</details>

2. Why does the rate of condensation start at zero and increase over time in a closed container, while the rate of evaporation stays constant at constant temperature?

<details>
<summary>Show Answer & Explanation</summary>

At constant temperature, the liquid surface area and temperature do not change, so molecules escape into the vapour phase at a **constant rate**. Initially, there are no vapour molecules above the liquid, so the condensation rate is zero. As evaporation proceeds, more vapour molecules build up and collide with the liquid surface, causing the **rate of condensation to rise** until it matches the rate of evaporation at dynamic equilibrium.

</details>

3. Calculate the millimoles of $\text{O}_2$ dissolved in $1\text{ L}$ of water ($55.5\text{ mol}$) at $293\text{ K}$ if $\text{O}_2$ exerts a partial pressure of $0.6972\text{ bar}$ and $K_H = 34.86\text{ kbar}$.

<details>
<summary>Show Answer & Explanation</summary>

Convert $K_H$ to $\text{bar}$: $K_H = 34{,}860\text{ bar}$.

$$\chi_{\text{O}_2} = \frac{0.6972\text{ bar}}{34{,}860\text{ bar}} = 2.00 \times 10^{-5}$$

Since $n \ll 55.5\text{ mol}$:

$$n \approx \chi_{\text{O}_2} \times 55.5\text{ mol} = 2.00 \times 10^{-5} \times 55.5\text{ mol} = 1.11 \times 10^{-3}\text{ mol} = 1.11\text{ mmol}$$

</details>

