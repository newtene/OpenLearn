## Introduction

Have you ever noticed how raisins plump up when soaked in plain water, or how hospitals carefully match intravenous (IV) fluids to the saltiness of human blood? Both everyday phenomena are governed by **osmosis** and **osmotic pressure**. Unlike boiling point elevation or freezing point depression which are often tiny fractions of a degree osmotic pressure is large enough to be measured accurately even for very dilute solutions, making it one of the most practical colligative properties in chemistry, biology, and water engineering.

Before diving in, you should be comfortable with two basic concentration ideas from liquid solutions:
- **Molarity ($C$ or $M$):** the number of moles of solute dissolved per litre of solution ($\text{mol/L}$).
- **Mass-volume percentage ($\text{w/v}\%$):** the mass of solute in grams present in $100\text{ mL}$ of solution.

## Osmosis and Semi-Permeable Membranes

Imagine two rooms separated by a mesh screen whose openings are large enough for tennis balls to pass through, but too small for basketballs. If tennis balls bounce randomly on both sides, more will pass from the side where they are crowded to the side where they are sparse.

![Diagram of osmosis in a U-shaped tube separated by a semi-permeable membrane](assets/osmosis-utube.webp)
*Figure: Spontaneous flow of pure water through a semi-permeable membrane into the sugar solution causes the solution level to rise until hydrostatic pressure balances osmosis.*

In a liquid solution, a **semi-permeable membrane (SPM)** plays the role of that selective screen. An ideal SPM contains a network of submicroscopic holes or pores that allow small **solvent molecules** to pass freely across it, while blocking larger **solute particles**.

**Osmosis** is defined as the spontaneous flow of solvent molecules through a semi-permeable membrane from a pure solvent into a solution (or from a less concentrated solution to a more concentrated solution). As solvent enters the solution compartment, the liquid level on the solution side rises.

## Osmotic Pressure ($\pi$)

As solvent flows into the solution side, the rising liquid column creates a downward hydrostatic pressure that pushes back against further solvent entry. Eventually, this hydrostatic pressure becomes strong enough to stop the net flow of solvent.

**Osmotic pressure ($\pi$)** is defined in two equivalent ways:
1. The **hydrostatic pressure** built up on the solution column that just stops osmosis.
2. The **excess external pressure** that must be applied to the solution side to just prevent osmosis from occurring.

When a liquid column of height $h$ and density $\rho$ balances osmosis under gravitational acceleration $g$, the osmotic pressure equals the hydrostatic pressure:

$$
\pi = \rho g h
$$

If the solvent side is exposed to atmospheric pressure $p_{\text{atm}}$, then a total pressure of $p_{\text{atm}} + \pi$ on the solution side is required to halt the inward flow of solvent.

## Van't Hoff Laws of Osmotic Pressure

For dilute solutions, solute particles behave remarkably like gas molecules moving through the volume of the solution. Van't Hoff formalized this behavior into two laws that mirror the ideal gas laws.

### Van't Hoff–Boyle's Law

At a constant temperature ($T$), the osmotic pressure ($\pi$) of a dilute solution is directly proportional to its molar concentration ($C$):

$$
\pi \propto C \quad (\text{when } T \text{ is constant})
$$

More solute particles per unit volume create a stronger tendency for solvent to enter, requiring a higher pressure to stop the flow.

### Van't Hoff–Charles's Law

When the molar concentration ($C$) is kept constant, the osmotic pressure ($\pi$) of a dilute solution is directly proportional to its absolute temperature ($T$, in Kelvin):

$$
\pi \propto T \quad (\text{when } C \text{ is constant})
$$

Higher temperature increases the thermal motion of molecules, raising the pressure needed to arrest osmosis.

### Combined Van't Hoff Equation

When both concentration and temperature vary, combining the two laws gives:

$$
\pi \propto C \cdot T
$$

Introducing the universal gas constant $R$ (sometimes written as $S$ in solution problems, with $R = 0.0821\text{ L}\cdot\text{atm}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$), we obtain the fundamental osmotic pressure equation:

$$
\pi = C R T
$$

Since molar concentration is $C = \frac{n}{V}$, where $n$ is the number of moles of solute and $V$ is the volume of solution in litres, we can also write:

$$
\pi V = n R T
$$

For a non-electrolyte solute of mass $w$ and molar mass $m$, $n = \frac{w}{m}$, which makes osmotic pressure a direct tool for determining molar masses.

## Isotonic, Hypertonic, and Hypotonic Solutions

When two solutions are separated by a semi-permeable membrane, the direction of net solvent flow depends on comparing their osmotic pressures at the same temperature.

![Diagram showing red blood cells in hypertonic, isotonic, and hypotonic solutions](assets/blood-cell-tonicity.webp)
*Figure: Red blood cells shrink in a hypertonic solution, remain normal in an isotonic solution, and swell in a hypotonic solution.*

| Solution Type | Comparison with Reference Solution | Net Solvent Flow Across SPM | Effect on Red Blood Cells |
| :--- | :--- | :--- | :--- |
| **Isotonic (Iso-osmotic)** | $\pi_{\text{ext}} = \pi_{\text{cell}}$ | No net osmosis occurs | Cells keep their normal shape |
| **Hypertonic** | $\pi_{\text{ext}} > \pi_{\text{cell}}$ | Water flows **out** of the cells | Cells shrink |
| **Hypotonic** | $\pi_{\text{ext}} < \pi_{\text{cell}}$ | Water flows **into** the cells | Cells swell |

A classic biological example is **normal saline solution**. The fluid inside human red blood cells has an osmotic pressure equivalent to a **$0.9\%$ (mass/volume) sodium chloride ($\text{NaCl}$) solution**. Because $0.9\%$ ($\text{w/v}$) $\text{NaCl}$ is **isotonic** with blood cells, it is safe to inject intravenously without damaging the cells.

- If red blood cells are placed in a **hypertonic** solution containing **more than $0.9\%$ ($\text{w/v}$) $\text{NaCl}$**, water flows out of the cells into the saltier surrounding solution, causing the cells to **shrink**.
- If red blood cells are placed in a **hypotonic** solution containing **less than $0.9\%$ ($\text{w/v}$) $\text{NaCl}$**, water flows into the cells, causing them to **swell**.

## Reverse Osmosis and Desalination

Normal osmosis pushes pure solvent into a solution. What happens if we push back on the solution side with an external pressure **greater** than its osmotic pressure ($\pi$)?

![Schematic diagram of reverse osmosis desalination showing applied pressure pushing seawater across a semi-permeable membrane](assets/reverse-osmosis-schematic.webp)
*Figure: Applying external pressure greater than the osmotic pressure forces water molecules from seawater through a semi-permeable membrane to produce fresh drinking water.*

When an external pressure $P_{\text{ext}} > \pi$ is applied to the solution side, the direction of solvent flow reverses: solvent molecules are forced out of the solution, through the semi-permeable membrane, toward the pure solvent side. This process is called **reverse osmosis (RO)**.

```mermaid
flowchart LR
    A[Sea water + External Pressure] -->|"P_ext > pi"| B[Semi-Permeable Membrane]
    B -->|"Only water molecules pass"| C[Fresh drinking water outlet]
    B -->|"Salt ions blocked"| D[Concentrated brine retained]
```

Reverse osmosis is widely used for the **desalination of sea water** to produce fresh drinking water: high pressure is applied to salt water using a piston or pump, forcing pure $\text{H}_2\text{O}$ molecules across the SPM while leaving dissolved salts behind.

## Worked Examples

### Example 1: Finding Solution Strength from Osmotic Pressure

A cane sugar solution has an osmotic pressure of $2.46\text{ atm}$ at $300\text{ K}$. What is the strength (molar concentration) of the solution?

**Idea / Strategy:** Cane sugar is a non-electrolyte, so we can apply $\pi = CRT$ directly and solve for $C$ using $R = 0.0821\text{ L}\cdot\text{atm}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$.

1. Write the Van't Hoff equation and rearrange for molar concentration $C$:

$$
\pi = C R T \implies C = \frac{\pi}{R T}
$$

2. Substitute $\pi = 2.46\text{ atm}$, $R = 0.0821\text{ L}\cdot\text{atm}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$, and $T = 300\text{ K}$:

$$
C = \frac{2.46}{300 \times 0.0821} = \frac{2.46}{24.63} \approx 0.1\text{ M}
$$

The strength of the cane sugar solution is **$0.1\text{ M}$**.

### Example 2: Molar Mass of an Unknown Solute Using Isotonic Solutions

A solution containing $8.6\text{ g}$ of urea in $1\text{ L}$ was found to be isotonic with a $0.5\%$ ($\text{w/v}$) solution of an organic, non-volatile solute. Calculate the molecular weight of the organic solute. (Molar mass of urea $= 60\text{ g/mol}$.)

**Idea / Strategy:** Isotonic solutions at the same temperature have equal osmotic pressures ($\pi_1 = \pi_2$), which means their molar concentrations are equal ($C_1 = C_2$).

1. Equate the osmotic pressures of the urea solution (1) and the organic solute solution (2):

$$
\pi_1 = \pi_2 \implies \frac{n_1}{V_1} R T = \frac{n_2}{V_2} R T
$$

2. Since $R$ and $T$ are constant on both sides, cancel $RT$ and express moles as $n = \frac{w}{m}$:

$$
\frac{n_1}{V_1} = \frac{n_2}{V_2} \implies \left(\frac{w_1}{m_1 \times V_1}\right)_{\text{urea}} = \left(\frac{w_2}{m_2 \times V_2}\right)_{\text{organic}}
$$

3. Note the volumes in $\text{mL}$: $1\text{ L} = 1000\text{ mL}$ for urea, and $0.5\%$ ($\text{w/v}$) means $0.5\text{ g}$ of organic solute in $100\text{ mL}$ of solution. Substitute the values:

$$
\frac{8.6}{60 \times 1000} = \frac{0.5}{m_2 \times 100}
$$

4. Solve for $m_2$:

$$
m_2 = \frac{0.5 \times 60 \times 1000}{8.6 \times 100} = \frac{300}{8.6} = 34.89\text{ g/mol}
$$

The molecular weight of the organic solute is **$34.89\text{ g/mol}$**.

### Example 3: Osmotic Pressure of a $12\%$ ($\text{w/v}$) Cane Sugar Solution

What is the osmotic pressure of a $12\%$ ($\text{w/v}$) solution of cane sugar (molecular weight $= 342\text{ g/mol}$) at $17^\circ\text{C}$?

**Idea / Strategy:** Convert the temperature to Kelvin, find the volume of solution containing $1\text{ mol}$ ($342\text{ g}$) of cane sugar (or compute molarity $C$ directly), and apply $\pi V = RT$ for $n = 1\text{ mol}$.

1. Convert temperature to Kelvin:

$$
T = 17 + 273 = 290\text{ K}
$$

2. A $12\%$ ($\text{w/v}$) solution contains $12\text{ g}$ of sugar in $100\text{ mL}$ ($0.1\text{ L}$). Therefore, $1\text{ mol}$ ($342\text{ g}$) of sugar is dissolved in a volume $V$:

$$
V = \frac{342}{12} \times 0.1\text{ L} = 2.85\text{ L}
$$

3. Apply $\pi V = n R T$ with $n = 1\text{ mol}$ and $R = 0.0821\text{ L}\cdot\text{atm}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$:

$$
\pi = \frac{R T}{V} = \frac{0.0821 \times 290}{2.85} = 8.35\text{ atm}
$$

The osmotic pressure of the solution is **$8.35\text{ atm}$**.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Osmotic Pressure (Hydrostatic)** | $\pi = \rho g h$ | $\rho$: solution density, $g$: gravity, $h$: height of column |
| **Van't Hoff Equation** | $\pi = C R T$ | $C$: molarity ($\text{mol/L}$), $R = 0.0821\text{ L}\cdot\text{atm}\cdot\text{K}^{-1}\cdot\text{mol}^{-1}$, $T$: temperature ($\text{K}$) |
| **Molar Volume Form** | $\pi V = n R T$ | $n$: moles of solute, $V$: volume of solution ($\text{L}$) |
| **Isotonic Condition** | $\pi_1 = \pi_2 \implies \frac{w_1}{m_1 V_1} = \frac{w_2}{m_2 V_2}$ | Equal molar concentrations at the same temperature $T$ |
| **Reverse Osmosis Condition** | $P_{\text{ext}} > \pi$ | External pressure exceeds osmotic pressure, reversing solvent flow |

## Common Mistakes and JEE Traps

1. **Using Celsius instead of Kelvin for $T$:**
   - **Wrong:** Plugging $T = 17$ directly into $\pi = CRT$.
   - **Right:** Always convert to absolute temperature ($T = 17 + 273 = 290\text{ K}$), because Van't Hoff–Charles's law is proportional to absolute temperature.
2. **Confusing $100\text{ mL}$ vs $1\text{ L}$ in $\%(\text{w/v})$ problems:**
   - **Wrong:** Treating $12\%$ ($\text{w/v}$) as $12\text{ g}$ per $1\text{ L}$.
   - **Right:** $X\%$ ($\text{w/v}$) means $X\text{ g}$ of solute in **$100\text{ mL}$** ($0.1\text{ L}$) of solution.
3. **Thinking solute moves across an ideal SPM during osmosis:**
   - **Wrong:** Assuming solute particles diffuse from high concentration to low concentration through the SPM.
   - **Right:** An ideal SPM blocks solute particles and allows **only solvent molecules** to pass from pure solvent (or lower concentration) to the solution.
4. **Assuming $P_{\text{ext}} = \pi$ starts reverse osmosis:**
   - **Wrong:** Expecting fresh water to flow out of seawater when $P_{\text{ext}} = \pi$.
   - **Right:** At $P_{\text{ext}} = \pi$, osmosis merely **stops** (equilibrium). Reverse osmosis requires **$P_{\text{ext}} > \pi$**.

## Quick Check (Try It Yourself)

1. A human red blood cell is placed in an aqueous $1.5\%$ ($\text{w/v}$) $\text{NaCl}$ solution. Will the cell shrink, swell, or remain unchanged? Explain why.

<details>
<summary>Show Answer & Explanation</summary>

The red blood cell will **shrink**.

Fluid inside human blood cells is isotonic with **$0.9\%$ ($\text{w/v}$) $\text{NaCl}$** (normal saline). Because $1.5\%$ ($\text{w/v}$) $\text{NaCl}$ is greater than $0.9\%$, the surrounding solution is **hypertonic**, causing water to flow out of the cell through its membrane and making the cell shrink.

</details>

2. At constant temperature, the molar concentration of a dilute cane sugar solution is doubled. What happens to its osmotic pressure?

<details>
<summary>Show Answer & Explanation</summary>

The osmotic pressure **doubles**.

By Van't Hoff–Boyle's law, at constant temperature $T$:

$$
\pi \propto C
$$

Doubling $C$ directly doubles $\pi$.

</details>

3. A sample of sea water has an osmotic pressure of $25\text{ atm}$ at $300\text{ K}$. What condition on the applied external pressure $P_{\text{ext}}$ is required to obtain fresh water by reverse osmosis?

<details>
<summary>Show Answer & Explanation</summary>

The applied external pressure on the sea water side must be **greater than $25\text{ atm}$** ($P_{\text{ext}} > 25\text{ atm}$).

Applying exactly $25\text{ atm}$ only stops normal osmosis; exceeding $\pi$ forces solvent molecules to flow from the sea water side through the semi-permeable membrane to the fresh water side.

</details>

