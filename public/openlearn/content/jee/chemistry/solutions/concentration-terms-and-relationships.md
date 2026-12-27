## Introduction

Imagine making a glass of lemonade. Adding one spoonful of sugar gives a lightly sweetened drink, whereas adding five spoonfuls makes it syrupy. In chemistry, medicine, and environmental science, "a spoonful" is not precise enough. Whether you are measuring dissolved pollutants in river water, preparing an intravenous saline drip, or running a titration in the lab, you need exact, standardized ways to state how much solute is dissolved in a given amount of solvent or solution.

Before diving into concentration formulas, keep two foundational ideas in mind:
- A **solution** is a homogeneous mixture of two or more chemically non-reacting substances ($\text{Solution} = \text{Solute} + \text{Solvent}$). Depending on the number of components, a solution is called **binary** (2 components), **ternary** (3 components), or **quaternary** (4 components).
- The **solute** is generally the component present in the smaller amount, while the **solvent** is the component present in the larger amount and determines the physical state of the solution.

In this lesson, you will learn every major concentration term from simple percentages and parts per million to mole fraction, molarity, molality, normality, and strength along with how to convert smoothly between them.

## Percentage and Trace-Level Concentration Terms

When you first describe how concentrated a mixture is, the most intuitive approach is to compare a part to the whole either out of $100$ (percent) or out of $1{,}000{,}000$ (parts per million).

### Mass Percentage ($\%\text{ w/W}$)

If you weigh both the solute and the final solution on a balance, you can express concentration as a simple mass ratio out of $100$. Mass percentage is defined as the number of parts by mass of solute per hundred parts by mass of solution.

$$
\%\left(\frac{w}{W}\right) = \frac{\text{wt. of solute}}{\text{wt. of solution}} \times 100
$$

An $X\%$ by mass solution means that $100\text{ g}$ of solution contains $X\text{ g}$ of solute and $(100 - X)\text{ g}$ of solvent. Notice that because both numerator and denominator are masses, mass percentage does not change with temperature.

### Mass-Volume Percentage ($\%\text{ W/V}$)

In laboratory and medical settings, it is often easier to weigh a solid solute and measure the liquid solution by volume. Mass-volume percentage is defined as the mass of solute (in grams) present in $100\text{ cm}^3$ ($100\text{ mL}$) of solution.

$$
\%\left(\frac{w}{V}\right) = \frac{\text{wt. of solute (in g)}}{\text{volume of solution (in mL)}} \times 100
$$

For example, if $100\text{ cm}^3$ of solution contains $5\text{ g}$ of sodium hydroxide, it is a $5\%\text{ W/V}$ $\text{NaOH}$ solution. In general, $X\%\left(\frac{w}{V}\right)$ means $100\text{ mL}$ of solution contains $X\text{ g}$ of solute.

### Volume Percentage ($\%\text{ v/V}$)

When both the solute and the solvent are liquids (such as alcohol in water), measuring both by volume is the most convenient method. Volume percentage is the number of parts by volume of solute per hundred parts by volume of solution.

$$
\%\left(\frac{v}{V}\right) = \frac{\text{volume of solute}}{\text{volume of solution}} \times 100
$$

### Parts per Million ($\text{ppm}$)

Percentage works well when a solute makes up a noticeable fraction of a mixture, but what if you are measuring trace contaminants like hardness in drinking water or pollutants in air? Writing $0.0002\%$ is clumsy. Instead, chemists scale the ratio to one million ($10^6$) parts.

$$
\text{ppm of substance} = \frac{\text{Mass of solute} \times 10^6}{\text{Mass of solution}} = \frac{\text{Volume of solute} \times 10^6}{\text{Volume of solution}}
$$

## Mole Fraction ($\chi$)

Chemical reactions and physical properties like vapour pressure depend on the *number of particles* (moles) rather than just grams or millilitres. Mole fraction gives the fraction of total moles contributed by a single component.

For a solution containing $n_A$ moles of solute $A$ and $n_B$ moles of solvent $B$, the mole fraction of each component is the ratio of its moles to the total moles in the solution:

$$
\chi_A = \frac{n_A}{n_A + n_B} = \frac{n_A}{\sum n}
$$

$$
\chi_B = \frac{n_B}{n_A + n_B} = \frac{n_B}{\sum n}
$$

For any binary solution of $A$ and $B$, the fractions must add up to $1$:

$$
\chi_A + \chi_B = 1
$$

Because mole fraction depends only on numbers of moles, it is dimensionless and independent of temperature.

## Molarity ($M$) and Its Relationships

### Molarity ($M$)

When working with liquid solutions in volumetric flasks, chemists want to know how many moles of solute are packed into each litre of solution. **Molarity ($M$)** is defined as the number of moles of solute dissolved per litre of solution.

![Step-by-step procedure for preparing a standard solution in a volumetric flask](assets/standard-solution-prep.webp)
*Figure: Preparing a standard solution of known molarity by dissolving a weighed solute and adding distilled water up to the volumetric mark.*

Let $w_A\text{ g}$ of solute with molecular mass $m_A$ be dissolved in $V\text{ L}$ of solution, and let $d$ be the density of the solution in $\text{g/mL}$:

$$
M = \frac{\text{Number of moles of solute}}{\text{Volume of solution (in L)}} = \frac{w_A}{m_A \times V} = \frac{c\text{ (g/L)}}{m_A} = \frac{\% W/W \times d \times 10}{m_A}
$$

Because molarity depends on the volume of the solution, **molarity changes with temperature** (as liquids expand or contract when heated or cooled).

Common named molar concentrations are listed below:

| Molarity | Name | Meaning |
| :--- | :--- | :--- |
| $1\text{ M}$ | Molar solution | $1\text{ mol}$ of solute per litre of solution |
| $0.5\text{ M}$ or $M/2$ | Semimolar | $0.5\text{ mol}$ of solute per litre of solution |
| $0.1\text{ M}$ or $M/10$ | Decimolar | $0.1\text{ mol}$ of solute per litre of solution |
| $0.01\text{ M}$ or $M/100$ | Centimolar | $0.01\text{ mol}$ of solute per litre of solution |
| $0.001\text{ M}$ or $M/1000$ | Millimolar | $0.001\text{ mol}$ of solute per litre of solution |

### Dilution and Mixing of Solutions

Adding pure solvent to a solution increases its volume without changing the total number of moles of solute inside. Therefore, the moles of solute before dilution equal the moles of solute after dilution:

![Beakers showing a concentrated solution before dilution and a fainter, larger-volume solution after adding solvent](assets/dilution-law-beakers.webp)
*Figure: Visualizing the dilution law: adding solvent increases total volume and lowers concentration while keeping the number of solute particles constant.*

$$
M_1 V_1 = M_2 V_2
$$

Similarly, if you mix three samples of solutions containing the same solute and solvent with molarities $M_1, M_2, M_3$ and volumes $V_1, V_2, V_3$, the total moles of solute are conserved. The resultant molarity $M_R$ is:

$$
M_1 V_1 + M_2 V_2 + M_3 V_3 = M_R (V_1 + V_2 + V_3)
$$

### Relation Between Molarity ($M$) and Mole Fraction

Suppose a solution is formed by mixing $n_A$ moles of solvent (molar mass $m_A$, mole fraction $x_A$) and $n_B$ moles of solute (molar mass $m_B$, mole fraction $x_B$), and the solution has density $d\text{ g/mL}$.

Step 1: Write the total mass of the solution:

$$
\text{Mass of solution} = n_A m_A + n_B m_B
$$

Step 2: Find the volume of the solution in $\text{mL}$ using density $d$:

$$
\text{Volume of solution (in mL)} = \frac{\text{Mass}}{\text{Density}} = \frac{n_A m_A + n_B m_B}{d}
$$

Step 3: Substitute into the molarity formula (converting $\text{mL}$ to $\text{L}$ via $\times 1000$):

$$
M = n_B \times \frac{1000}{\text{Volume of solution (in mL)}} = \frac{n_B \times 1000 \times d}{n_A m_A + n_B m_B}
$$

Step 4: Divide both numerator and denominator by $(n_A + n_B)$ so that mole fractions $x_A = \frac{n_A}{n_A + n_B}$ and $x_B = \frac{n_B}{n_A + n_B}$ appear:

$$
M = \frac{x_B \times 1000 \times d}{x_A m_A + x_B m_B}
$$

## Molality ($m$) and Conversion to Molarity

### Molality ($m$)

Because volume expands with temperature, molarity shifts when a solution warms up or cools down. To measure concentration in a way that stays fixed across temperatures (essential for colligative properties like boiling point elevation and freezing point depression), chemists use **molality ($m$)** the number of moles of solute dissolved in $1000\text{ g}$ ($1\text{ kg}$) of solvent.

$$
m = \frac{\text{Number of moles of solute}}{\text{Mass of solvent in kg}} = \frac{\text{Number of moles of solute} \times 1000}{\text{Mass of solvent in g}}
$$

Because molality uses only mass (moles and grams of solvent), **molality is independent of temperature**.

### Deriving the Relation Between Molality ($m$) and Molarity ($M$)

Let a solution have volume $V\text{ mL}$, density $d\text{ g mL}^{-1}$, and contain $n$ moles of solute of molecular mass $m_A$.

Step 1: Take the ratio of Molarity to Molality:

$$
\frac{M}{m} = \frac{\text{moles of solute}}{\text{volume of solution (in L)}} \times \frac{\text{mass of solvent (in kg)}}{\text{moles of solute}} = \frac{\text{mass of solvent (in kg)}}{\text{volume of solution (in L)}} = \frac{\text{mass of solvent (in g)}}{\text{volume of solution (in mL)}} = \frac{W}{V}
$$

Step 2: Express the mass of solvent $W$ (in grams) as the difference between the mass of solution and the mass of solute:

$$
\text{Mass of solution} = V \times d
$$

$$
\text{Mass of solute} = n \times m_A
$$

$$
W = (V \times d) - (n \times m_A)
$$

Step 3: Substitute $W$ into $\frac{M}{m} = \frac{W}{V}$ and solve for $m$:

$$
\frac{M}{m} = \frac{(V \times d) - (n \times m_A)}{V} \implies m = \frac{M \times V}{(V \times d) - (n \times m_A)} = \frac{M}{d - \left(\frac{n}{V} \times m_A\right)}
$$

Step 4: Since $M = \frac{n \times 1000}{V}$, we have $\frac{n}{V} = \frac{M}{1000}$. Substituting this gives:

$$
m = \frac{M}{d - \left(\frac{M \times m_A}{1000}\right)} = \frac{M \times 1000}{1000d - M \cdot m_A}
$$

## Normality ($N$) and Strength ($S$)

### Normality ($N$)

In acid-base and redox reactions, one mole of $\text{H}_2\text{SO}_4$ reacts with twice as much base as one mole of $\text{HCl}$. **Normality ($N$)** accounts for this reactive capacity directly by counting **gram equivalents** instead of moles. It is defined as the number of gram equivalents of solute dissolved in one litre of solution.

**Equivalent weight** is the mass of a substance that reacts with or displaces $1\text{ g}$ of hydrogen, $8\text{ g}$ of oxygen, or $35.5\text{ g}$ of chlorine.

$$
N = \frac{\text{Number of gram equivalents of solute}}{\text{Volume of solution in L}} = \frac{\text{weight of solute in g}}{\text{equivalent weight} \times \text{volume of solution (L)}} = \frac{\text{strength of solution in g/L}}{\text{Equivalent weight of solute}}
$$

When density $d$ (in $\text{g/mL}$) and $\% \text{ strength}$ ($\%\text{ w/W}$) are given:

$$
N = \frac{\% \text{ strength} \times d \times 10}{\text{Eq. mass}}
$$

Standard normality labels follow the same naming pattern as molarity:

| Normality | Name | Meaning |
| :--- | :--- | :--- |
| $1\text{ N}$ | Normal | $1\text{ g equivalent}$ of solute per litre of solution |
| $N/2$ | Seminormal | $0.5\text{ g equivalent}$ of solute per litre of solution |
| $N/10$ | Decinormal | $0.1\text{ g equivalent}$ of solute per litre of solution |
| $N/100$ | Centinormal | $0.01\text{ g equivalent}$ of solute per litre of solution |
| $N/1000$ | Millinormal | $0.001\text{ g equivalent}$ of solute per litre of solution |

### Relation Between Molarity and Normality

Because $\text{Number of equivalents} = \text{Number of moles} \times \text{Valency factor}$ ($n$-factor), and $\text{Equivalent weight} = \frac{\text{Molecular weight}}{n}$:

$$
M \times \text{Molecular weight of solute} = N \times \text{Equivalent weight of solute}
$$

$$
N = \frac{M \times \text{Molecular weight}}{\text{Molecular weight} / n} = M \times n
$$

where $n$ is the valency factor ($n$-factor).

### Strength ($S$ in $\text{g/L}$)

**Strength ($S$)** is the mass of solute (in grams) dissolved in one litre of solution:

$$
S = \frac{\text{wt. of solute in g} \times 1000}{\text{volume of solution in mL}} = M \times \text{Mol. wt. of solute} = N \times \text{Eq. wt. of solute}
$$

```mermaid
flowchart LR
    P["% w/W and Density (d)"] -->|"M = (% x d x 10) / M_wt"| M["Molarity (M)"]
    P -->|"N = (% x d x 10) / Eq_wt"| N["Normality (N)"]
    M -->|"N = M x n-factor"| N
    M -->|"m = (1000M) / (1000d - M x m_A)"| m["Molality (m)"]
    M -->|"S = M x Mol. wt."| S["Strength (S in g/L)"]
    N -->|"S = N x Eq. wt."| S
```

## Progressive Worked Examples

### Example 1: Molarity and Normality of $\text{NaOH}$ Solution

**Problem:** If $0.4\text{ g}$ of $\text{NaOH}$ ($\text{M. wt.} = 40\text{ g mol}^{-1}$) is present in $80\text{ mL}$ of solution, what are its molarity and normality?

**Idea / Strategy:** Convert the given mass into moles using the molar mass, express the volume in litres (via the $\times 1000$ factor for $\text{mL}$), and use $N = M \times n$ where $n = 1$ for $\text{NaOH}$.

$$
\text{Molarity} = \frac{\text{wt. of solute} \times 1000}{\text{M. wt. of solute} \times \text{volume of solution (mL)}}
$$

$$
\text{Molarity} = \frac{0.4 \times 1000}{40 \times 80} = 0.125\text{ M}
$$

Since the valency factor ($n$-factor) of $\text{NaOH}$ is $1$, its normality equals its molarity:

$$
N = 0.125 \times 1 = 0.125\text{ N}
$$

### Example 2: Normality of Phosphoric Acid ($\text{H}_3\text{PO}_4$)

**Problem:** Find the normality of a $1.5\text{ M}$ $\text{H}_3\text{PO}_4$ solution.

**Idea / Strategy:** Use the direct bridge $N = M \times n$, where the $n$-factor for an acid is its basicity (number of replaceable $\text{H}^+$ ions).

For $\text{H}_3\text{PO}_4$, the basicity is $3$, so $n = 3$:

$$
N = M \times n = 1.5 \times 3 = 4.5\text{ N}
$$

### Example 3: Dilution of Hydrochloric Acid

**Problem:** How much volume of $10\text{ M}$ $\text{HCl}$ should be diluted with water to prepare $2.00\text{ L}$ of $5\text{ M}$ $\text{HCl}$?

**Idea / Strategy:** Dilution conserves the moles of solute, so apply $M_1 V_1 = M_2 V_2$.

Here $M_1 = 10\text{ M}$, $M_2 = 5\text{ M}$, and $V_2 = 2.00\text{ L}$:

$$
10 \times V_1 = 5 \times 2.00
$$

$$
V_1 = \frac{5 \times 2.00}{10} = 1.00\text{ L}
$$

### Example 4: Mass of $\text{H}_2\text{SO}_4$ from Normality and Volume

**Problem:** Find the weight of $\text{H}_2\text{SO}_4$ present in $150\text{ mL}$ of an $\frac{N}{7}$ $\text{H}_2\text{SO}_4$ solution.

**Idea / Strategy:** Rearrange the normality definition to solve for mass: $\text{wt. in g} = \text{Eq. wt.} \times N \times V\text{ (in L)}$.

For $\text{H}_2\text{SO}_4$, molecular mass $= 98\text{ g mol}^{-1}$ and $n = 2$, so $\text{Eq. wt.} = \frac{98}{2} = 49$. Also, $N = \frac{1}{7}$ and $V = \frac{150}{1000}\text{ L}$:

$$
\text{wt. in gram} = 49 \times \frac{1}{7} \times \frac{150}{1000} = \frac{21}{20} = 1.05\text{ g}
$$

### Example 5: Molarity of Concentrated $93\%$ $\text{H}_2\text{SO}_4$

**Problem:** Find the molarity of $1\text{ L}$ of $93\%$ $\text{H}_2\text{SO}_4$ whose density is $1.84\text{ g/mL}$.

**Idea / Strategy:** Apply the direct $\% \text{ strength}$-to-molarity formula $M = \frac{\%\text{ w/W} \times d \times 10}{\text{Mol. wt.}}$, using $\text{Mol. wt. of H}_2\text{SO}_4 = 98\text{ g mol}^{-1}$.

$$
M = \frac{93 \times 1.84 \times 1000}{98 \times 100} = \frac{93 \times 1.84 \times 10}{98} = 17.46\text{ M}
$$

### Example 6: Normality of Aqueous $\text{NaOH}$

**Problem:** A $100\text{ cm}^3$ solution is prepared by dissolving $2\text{ g}$ of $\text{NaOH}$ in water. Calculate the normality of the solution.

**Idea / Strategy:** First find the number of gram equivalents of $\text{NaOH}$ ($\text{Eq. wt.} = 40$), then divide by the volume of solution in litres.

$$
2\text{ g NaOH} = \frac{2}{40}\text{ g eq.} = \frac{1}{20}\text{ g eq.}
$$

Since $100\text{ cm}^3 = \frac{100}{1000}\text{ L}$:

$$
N = \frac{1/20}{100} \times 1000 = \frac{1}{2} = 0.5\text{ N}
$$

### Example 7: Weight Fraction and Weight Percentage of Aspirin

**Problem:** Find the percentage by weight and weight fraction of aspirin in a solution prepared by dissolving $3.65\text{ g}$ of aspirin in $25.08\text{ g}$ of water.

**Idea / Strategy:** Sum the masses of solute and solvent to get the total mass of the solution, then compute the ratio for weight fraction and multiply by $100$ for weight percentage.

$$
\text{weight of solution} = 3.65 + 25.08 = 28.73\text{ g}
$$

$$
\text{weight fraction} = \frac{3.65}{28.73} = 0.127
$$

$$
\text{weight percent} = 0.127 \times 100 = 12.7\%
$$

### Example 8: Volume Fraction and Volume Percentage of Isopropyl Alcohol

**Problem:** A solution was prepared by adding $125\text{ cm}^3$ of isopropyl alcohol to water until the total volume of the solution was $175\text{ cm}^3$. Find the volume fraction and volume percent of isopropyl alcohol in the solution.

**Idea / Strategy:** Divide the solute volume directly by the total solution volume for volume fraction, and multiply by $100$ for volume percent.

$$
\text{volume of solute} = 125\text{ cm}^3, \quad \text{volume of solution} = 175\text{ cm}^3
$$

$$
\text{volume fraction} = \frac{125}{175} = 0.714
$$

$$
\text{volume percent} = \frac{125}{175} \times 100 = 71.4\%
$$

### Example 9: Molarity and Normality of $13\%$ $\text{H}_2\text{SO}_4$

**Problem:** The density of a solution containing $13\%$ by mass of sulphuric acid is $1.09\text{ g/mL}$. Calculate the molarity and normality of the solution.

**Idea / Strategy:** Assume $100\text{ g}$ of solution (containing $13\text{ g}$ $\text{H}_2\text{SO}_4$), convert $100\text{ g}$ to volume in litres using density, and compute molarity; alternatively use the shortcut formulas and $N = M \times n$.

$$
\text{Volume of } 100\text{ g of solution} = \frac{100}{d} = \frac{100}{1.09}\text{ mL} = \frac{100}{1.09 \times 1000}\text{ L} = \frac{1}{1.09 \times 10}\text{ L}
$$

$$
\text{Moles of H}_2\text{SO}_4\text{ in } 100\text{ g solution} = \frac{13}{98}
$$

$$
M = \frac{\text{Moles of H}_2\text{SO}_4}{\text{Volume of solution in L}} = \frac{13}{98} \times (1.09 \times 10) = 1.445\text{ M}
$$

Using the shortcut formula:

$$
M = \frac{\% \text{ strength} \times d \times 10}{\text{Mol. mass}} = \frac{13 \times 1.09 \times 10}{98} = 1.445\text{ M}
$$

For normality, since $n = \frac{\text{Mol. mass}}{\text{Eq. mass}} = \frac{98}{49} = 2$:

$$
N = M \times n = 1.445 \times 2 = 2.89\text{ N}
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Mass percentage ($\%\text{ w/W}$) | $\frac{\text{wt. of solute}}{\text{wt. of solution}} \times 100$ | Grams of solute per $100\text{ g}$ solution (dimensionless) |
| Mass-volume percentage ($\%\text{ W/V}$) | $\frac{\text{wt. of solute (g)}}{\text{volume of solution (mL)}} \times 100$ | Grams of solute per $100\text{ mL}$ solution |
| Volume percentage ($\%\text{ v/V}$) | $\frac{\text{volume of solute}}{\text{volume of solution}} \times 100$ | Volume of solute per $100$ parts volume of solution |
| Parts per million ($\text{ppm}$) | $\frac{\text{Mass of solute} \times 10^6}{\text{Mass of solution}}$ | Trace concentration (water hardness, air pollution) |
| Mole fraction ($\chi_A$) | $\frac{n_A}{n_A + n_B}$, with $\chi_A + \chi_B = 1$ | Ratio of component moles to total moles (dimensionless) |
| Molarity ($M$) | $\frac{\text{moles of solute}}{V\text{ (L)}} = \frac{\%\text{ W/W} \times d \times 10}{m_A}$ | $\text{mol L}^{-1}$ ($\text{M}$); temperature-dependent |
| Dilution / Mixing | $M_1 V_1 = M_2 V_2$; $\sum M_i V_i = M_R \sum V_i$ | Conservation of solute moles |
| Molarity–Mole Fraction | $M = \frac{x_B \times 1000 \times d}{x_A m_A + x_B m_B}$ | $B$ = solute, $A$ = solvent, $d$ in $\text{g/mL}$ |
| Molality ($m$) | $\frac{\text{moles of solute} \times 1000}{\text{mass of solvent (g)}}$ | $\text{mol kg}^{-1}$ ($m$); temperature-independent |
| Molality–Molarity | $m = \frac{M \times 1000}{1000d - M \cdot m_A}$ | $m_A$ = solute molar mass, $d$ in $\text{g/mL}$ |
| Normality ($N$) | $\frac{\text{g eq. of solute}}{V\text{ (L)}} = M \times n = \frac{\%\text{ strength} \times d \times 10}{\text{Eq. mass}}$ | $\text{g eq. L}^{-1}$ ($\text{N}$); $n$ = valency factor |
| Strength ($S$) | $\frac{\text{wt. (g)} \times 1000}{V\text{ (mL)}} = M \times \text{Mol. wt.} = N \times \text{Eq. wt.}$ | $\text{g L}^{-1}$ |

## Common Mistakes and JEE Traps

1. **Dividing by solution mass instead of solvent mass in molality:**
   - **Wrong:** Calculating molality using the total mass of the solution ($W_{\text{solute}} + W_{\text{solvent}}$).
   - **Right:** Molality always uses the **mass of solvent only** (in $\text{kg}$ or $1000\text{ g}$). In the conversion $m = \frac{1000M}{1000d - M \cdot m_A}$, the denominator $1000d - M \cdot m_A$ explicitly subtracts the solute mass from the solution mass to isolate the solvent mass.
2. **Assuming molarity is temperature-independent:**
   - **Wrong:** Treating $M$ as constant when a solution is heated or cooled.
   - **Right:** Volume changes with temperature, so **molarity, normality, and $\% \text{ W/V}$ depend on temperature**, whereas **molality, mole fraction, and $\% \text{ w/W}$ are temperature-independent**.
3. **Confusing $n$-factor with the number of hydrogen atoms:**
   - **Wrong:** Writing $N = M$ for every acid, or blindly taking $n$ without checking basicity.
   - **Right:** Multiply molarity by the substance's valency factor ($n$-factor) for instance, basicity is $3$ for $\text{H}_3\text{PO}_4$ and $2$ for $\text{H}_2\text{SO}_4$, so $N = M \times n$.
4. **Adding solute and solvent volumes directly during mixing or $\% \text{ W/V}$ calculations:**
   - **Wrong:** Assuming $125\text{ cm}^3$ of alcohol plus $50\text{ cm}^3$ of water always equals $175\text{ cm}^3$, or forgetting that $13\%\text{ w/W}$ means $13\text{ g}$ in $100\text{ g}$ of solution (not $100\text{ mL}$).
   - **Right:** Always convert mass of solution to volume of solution using density ($V = \text{Mass}/d$) before computing molarity or normality.

## Quick Check (Try It Yourself)

**Question 1:** If $10\text{ g}$ of $\text{NaOH}$ ($\text{M. wt.} = 40\text{ g mol}^{-1}$) is dissolved in $250\text{ mL}$ of solution, calculate its molarity and its strength in $\text{g/L}$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the molarity:

$$M = \frac{\text{wt. of solute} \times 1000}{\text{M. wt.} \times V\text{ (mL)}} = \frac{10 \times 1000}{40 \times 250} = 1.0\text{ M}$$

Next, use $S = M \times \text{Mol. wt.}$ to find the strength:

$$S = 1.0 \times 40 = 40\text{ g/L}$$

</details>

**Question 2:** Explain why molality ($m$) does not change when the temperature of a solution is raised, whereas molarity ($M$) does.

<details>
<summary>Show Answer & Explanation</summary>

Molality is defined as moles of solute per kilogram of solvent. Since both moles and mass are unaffected by temperature changes, **molality is independent of temperature**. Molarity is defined as moles of solute per litre of solution; because the volume of a liquid changes with temperature, **molarity depends on temperature**.

</details>

**Question 3:** $200\text{ mL}$ of $1.5\text{ M}$ $\text{HCl}$ is mixed with $300\text{ mL}$ of $2.0\text{ M}$ $\text{HCl}$. Calculate the resultant molarity of the mixture.

<details>
<summary>Show Answer & Explanation</summary>

Using the molarity of mixing equation $M_1 V_1 + M_2 V_2 = M_R (V_1 + V_2)$:

$$M_R = \frac{(1.5 \times 200) + (2.0 \times 300)}{200 + 300} = \frac{300 + 600}{500} = \frac{900}{500} = 1.8\text{ M}$$

</details>

