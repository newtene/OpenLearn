## Introduction

Imagine you walk into a stationery store to buy staples or a bakery to buy flour. You would never ask the shopkeeper for "1,000,000 grains of flour" or "5,420 individual staples" you buy flour by the kilogram and eggs by the dozen. Atoms and molecules are unimaginably tiny, so even a drop of water or a pinch of salt contains trillions upon trillions of particles. Counting them one by one is impossible.

To solve this problem, chemists invented a counting unit tailored to the atomic scale: **the mole**. Just as a dozen always means 12 items and a gross always means 144 items, a mole always means a specific, enormous number of chemical entities. Mastering the mole concept along with how it connects to mass, gas volume via the **ideal gas equation**, and **density** is the foundation for every quantitative calculation in chemistry.

**Prerequisites:** Before starting, you should be comfortable with basic unit conversions, scientific notation (powers of 10), and writing simple chemical formulas (such as $\text{H}_2\text{O}$ or $\text{CO}_2$).

## The Mole, Avogadro's Number, and Molar Mass

Because atoms and molecules are so small, even a tiny sample of any substance contains an enormous number of particles. To handle such large counts conveniently, the **14th Geneva Conference on Weights and Measures** adopted the **mole** (symbol: $\text{mol}$) as the **seventh basic SI unit** for the **amount of substance** (symbol: $n$).

![Diagram illustrating one mole based on carbon-12 and Avogadro's number](assets/mole-c12.webp)
*Figure: One mole of a substance corresponds to the number of entities in 12 g of carbon-12, defined by Avogadro's number.*

### Defining the Mole and Avogadro's Number

A **mole** is defined as the amount of a substance that contains as many entities (atoms, molecules, ions, or any other particles) as there are atoms in exactly $12\text{ g}$ of the carbon-12 ($\text{C-12}$) isotope.

That fixed number of entities in one mole is called **Avogadro's number** ($N_A$):

$$
N_A = 6.022 \times 10^{23}\text{ mol}^{-1}
$$

Think of it as a "chemist's dozen":
- $1\text{ dozen eggs} = 12\text{ eggs}$
- $1\text{ gross of pencils} = 144\text{ pencils}$
- $1\text{ mole of ethanol} = 6.022 \times 10^{23}\text{ ethanol molecules}$

### Atomic Mass Unit and Molar Mass

The **atomic mass unit** ($\text{a.m.u.}$ or unified mass $\text{u}$) is defined as $\frac{1}{12}\text{th}$ of the mass of a single $\text{C-12}$ atom. Since the mass of one $\text{C-12}$ atom is $1.9924 \times 10^{-23}\text{ g}$:

$$
1\text{ a.m.u.} = \frac{1.9924 \times 10^{-23}\text{ g}}{12} = 1.67 \times 10^{-24}\text{ g} = \frac{1}{6.022 \times 10^{23}}\text{ g} = \frac{1}{N_A}\text{ g}
$$

*(Note: In many numerical problems, $1\text{ a.m.u.} \approx 1.66 \times 10^{-24}\text{ g}$ is used for convenience.)*

The **molar mass** of a substance is the mass of one mole of that substance. By definition, $\text{C-12}$ has a molar mass of exactly $12\text{ g/mol}$.

### Gram-Atom, Gram-Molecule, and Gram-Ion

In older and competitive-exam terminology, you will frequently see the terms "gram-atom", "gram-molecule", and "gram-ion". Do not confuse these with "mass in grams" they actually refer to **moles of particles**:

![Comparison of mass and molar mass for equal numbers of moles of iron and gold](assets/mass-vs-moles.webp)
*Figure: Equal moles of different elements contain the same number of atoms but have different masses depending on their molar mass.*

- **1 gram-atom** $= 1\text{ mole of atoms} = N_A\text{ atoms}$. Its mass in grams is the **Gram Atomic Mass (GAM)**, which is the numerical value of the atomic mass expressed in grams (e.g., $\text{GAM}$ of oxygen $= 16\text{ g}$).
- **1 gram-molecule** $= 1\text{ mole of molecules} = N_A\text{ molecules}$. Its mass in grams is the **Gram Molecular Mass (GMM)**, which is the numerical value of the molecular mass expressed in grams (e.g., $\text{GMM}$ of $\text{H}_2\text{SO}_4 = 98\text{ g}$).
- **1 gram-ion** $= 1\text{ mole of ions} = N_A\text{ ions}$.

## Three Methods to Calculate Moles

Depending on what information a problem gives you particle count, mass, or gas volume you can convert directly to moles using one of three standard formulas.

### Method 1: From Number of Particles

If you know the total number of atoms, molecules, or ions ($N$), divide by Avogadro's number:

$$
n = \frac{\text{Given number of particles }(N)}{N_A}
$$

### Method 2: From Mass

If you know the mass of the substance in grams, divide by its Gram Atomic Mass ($\text{GAM}$) for elements or Gram Molecular Mass ($\text{GMM}$) for molecules:

$$
n = \frac{\text{Given mass of substance (in g)}}{\text{GAM or GMM}}
$$

### Method 3: From Gas Volume at STP

By Avogadro's hypothesis, equal volumes of all gases under similar conditions of temperature and pressure contain equal numbers of molecules. At **STP** (Standard Temperature and Pressure: $273.15\text{ K}$ and $1\text{ bar}$), $1\text{ mole}$ of any ideal gas occupies **$22.7\text{ L}$** (standard molar volume):

$$
n = \frac{\text{Volume of gas at STP (in L)}}{22.7\text{ L}}
$$

Under the older convention of **$0^\circ\text{C}$ and $1\text{ atm}$**, $1\text{ mole}$ of an ideal gas occupies **$22.4\text{ L}$** (gram molecular volume):

$$
n = \frac{\text{Volume of gas at } 0^\circ\text{C}\text{ and } 1\text{ atm (in L)}}{22.4\text{ L}}
$$

### Mole Interconversion Diagram

Because the mole sits at the bridge between the microscopic world (particles) and the macroscopic world (mass and gas volume), you can move between any two quantities by passing through moles:

```mermaid
flowchart LR
    P["Number of Particles (N)"] -->|"÷ NA"| M["Moles (n)"]
    M -->|"× NA"| P
    W["Mass in grams (w)"] -->|"÷ Molar Mass (GAM or GMM)"| M
    M -->|"× Molar Mass (GAM or GMM)"| W
    V["Gas Volume at STP / 0°C, 1 atm (in L)"] -->|"÷ 22.7 L (STP) or ÷ 22.4 L (0°C, 1 atm)"| M
    M -->|"× 22.7 L (STP) or × 22.4 L (0°C, 1 atm)"| V
```

## The Ideal Gas Equation

What if a gas is **not** at STP or $0^\circ\text{C}$ and $1\text{ atm}$? Under any arbitrary condition of pressure ($P$), volume ($V$), and absolute temperature ($T$), you can calculate the number of moles ($n$) of an ideal gas using the **Ideal Gas Equation**:

![Diagram showing how Boyle's, Charles's, Gay-Lussac's, and Avogadro's laws combine into the ideal gas law](assets/ideal-gas-laws.webp)
*Figure: Relationships connecting pressure, volume, temperature, and moles in the ideal gas equation PV = nRT.*

$$
PV = nRT \implies n = \frac{PV}{RT}
$$

Here, $R$ is the **Universal Gas Constant**. Always choose the value of $R$ that matches your units of pressure and volume:

- $R = 0.082\text{ L-atm K}^{-1}\text{mol}^{-1}$ (or $0.0821\text{ L-atm K}^{-1}\text{mol}^{-1}$)
- $R = 8.314\text{ J K}^{-1}\text{mol}^{-1}$
- $R = 2\text{ cal K}^{-1}\text{mol}^{-1}$

*(Note on gases collected over water: When a gas is collected over water, the measured pressure is the sum of the pressure of the dry gas and the vapour pressure of water, also called **Aqueous Tension**. Always subtract the aqueous tension from the measured pressure before calculating moles.)*

### Unit Conversion Tables

Before plugging numbers into $PV = nRT$, convert $P$, $V$, and $T$ into consistent units using the relationships below.

**Pressure ($P$) Conversions:**

| Unit | Equivalent to $1\text{ atm}$ | Notes |
| :--- | :--- | :--- |
| Atmosphere ($\text{atm}$) | $1\text{ atm}$ | Standard reference |
| Centimetres of mercury ($\text{cm Hg}$) | $76\text{ cm Hg}$ | $1\text{ bar} = 75\text{ cm Hg}$ |
| Millimetres of mercury ($\text{mm Hg}$) | $760\text{ mm Hg}$ | $1\text{ mm Hg} = 1\text{ torr}$ |
| Torr ($\text{torr}$) | $760\text{ torr}$ | $1\text{ torr} = 1\text{ mm Hg}$ |
| CGS unit ($\text{dyne/cm}^2$) | $1.01325 \times 10^6\text{ dyne/cm}^2$ | $10\text{ dyne/cm}^2 = 1\text{ Pa}$ |
| SI unit ($\text{N/m}^2$ or $\text{Pa}$) | $1.01325 \times 10^5\text{ Pa}$ | $1\text{ N/m}^2 = 1\text{ Pa}$ |
| Bar ($\text{bar}$) | $1.01325\text{ bar}$ | $1\text{ bar} = 10^5\text{ Pa}$ |

**Volume ($V$) Conversions:**

| Unit | Equivalent |
| :--- | :--- |
| Millilitre ($\text{mL}$) | $1\text{ mL} = 1\text{ cm}^3 = 1\text{ c.c.}$ |
| Litre ($\text{L}$) | $1\text{ L} = 1000\text{ mL} = 1\text{ dm}^3$ |
| Cubic metre ($\text{m}^3$) | $1\text{ m}^3 = 1000\text{ L}$ |

**Temperature ($T$) Conversion:**

Always convert Celsius ($t$) to **Kelvin** ($T$):

$$
T\text{ (in K)} = 273.15 + t\text{ (in } ^\circ\text{C)}
$$

*(Normally, $T = 273 + t$ is used in numerical calculations.)*

## Density and Vapour Density

Density tells us how much mass is packed into a given volume. Depending on whether we compare a substance to a standard reference or measure its mass per unit volume directly, we distinguish between **absolute density** and **relative density**.

### Absolute and Relative Density (Liquids and Solids)

- **Absolute density:** The mass per unit volume of a substance:

$$
d = \frac{\text{Mass}}{\text{Volume}}
$$

- **Relative density (or Specific Gravity):** The ratio of the density of a substance to the density of water at $4^\circ\text{C}$ ($1\text{ g mL}^{-1}$):

$$
\text{Relative density} = \frac{\text{Density of the substance}}{\text{Density of water at } 4^\circ\text{C } (1\text{ g mL}^{-1})}
$$

### Absolute Density of Gases

For an ideal gas, we can derive its absolute density directly from $PV = nRT$ by writing $n = \frac{m}{M}$, where $m$ is the mass of the gas and $M$ is its molar mass:

$$
PV = \frac{m}{M}RT \implies \frac{m}{V} = \frac{PM}{RT}
$$

Thus, the absolute density of a gas is:

$$
d = \frac{PM}{RT}
$$

### Vapour Density ($\text{V.D.}$)

**Vapour density** is defined as the density of a gas with respect to hydrogen gas ($\text{H}_2$) at the **same temperature and pressure**. Using the gas density formula $d = \frac{PM}{RT}$:

$$
\text{V.D.} = \frac{d_{\text{gas}}}{d_{\text{H}_2}} = \frac{\frac{P M_{\text{gas}}}{RT}}{\frac{P M_{\text{H}_2}}{RT}} = \frac{M_{\text{gas}}}{M_{\text{H}_2}}
$$

Since the molar mass of $\text{H}_2$ is $2\text{ g/mol}$, this simplifies to a key relationship:

$$
\text{V.D.} = \frac{M_{\text{gas}}}{2} \implies M_{\text{gas}} = 2 \times \text{V.D.}
$$

### Average Molar Mass and Vapour Density of a Gas Mixture

For a mixture of non-reacting gases $A, B, C, \dots$ with molar masses $M_A, M_B, M_C, \dots$ and moles $n_A, n_B, n_C, \dots$, the **average molar mass** ($M_{\text{avg}}$) is the total mass divided by the total moles:

$$
M_{\text{avg}} = \frac{\text{Total mass of mixture}}{\text{Total moles}} = \frac{M_A n_A + M_B n_B + M_C n_C + \dots}{n_A + n_B + n_C + \dots} = \sum M_i X_i
$$

where $X_i$ is the mole fraction of the $i$-th gas. The vapour density of the mixture is then $\text{V.D.}_{\text{mix}} = \frac{M_{\text{avg}}}{2}$.

## Worked Examples

### Example 1: Moles, Atomic Mass, and Particle Counts

Find the following quantities:
1. Number of moles in $10^{20}$ atoms of $\text{Cu}$.
2. Mass of $200$ $^{16}_{8}\text{O}$ atoms in $\text{a.m.u.}$
3. Mass of $100$ atoms of $^{14}_{7}\text{N}$ in grams.
4. Number of molecules and atoms in $54\text{ g}$ of $\text{H}_2\text{O}$.
5. Number of atoms in $88\text{ g}$ of $\text{CO}_2$.

**Idea / Strategy:** Use $n = \frac{N}{N_A}$ for particle counts, $n = \frac{\text{mass}}{\text{molar mass}}$ for masses, and $1\text{ a.m.u.} = 1.66 \times 10^{-24}\text{ g}$ to convert atomic masses to grams.

1. **Moles of $\text{Cu}$:**

$$
n = \frac{10^{20}}{N_A}\text{ mol}
$$

2. **Mass of $200$ $^{16}_{8}\text{O}$ atoms in $\text{a.m.u.}$:**

   Mass of $1$ $^{16}_{8}\text{O}$ atom $= 16\text{ a.m.u.}$

$$
\text{Mass of } 200\text{ atoms} = 16 \times 200 = 3200\text{ a.m.u.}
$$

3. **Mass of $100$ $^{14}_{7}\text{N}$ atoms in grams:**

   Mass of $1$ $^{14}_{7}\text{N}$ atom $= 14\text{ a.m.u.} = 14 \times 1.66 \times 10^{-24}\text{ g}$

$$
\text{Mass of } 100\text{ atoms} = 100 \times 14 \times 1.66 \times 10^{-24}\text{ g} = 1400 \times 1.66 \times 10^{-24}\text{ g}
$$

4. **Molecules and atoms in $54\text{ g}$ $\text{H}_2\text{O}$:**

   Molar mass of $\text{H}_2\text{O} = 18\text{ g/mol}$.

$$
n_{\text{H}_2\text{O}} = \frac{54}{18} = 3\text{ mol}
$$

$$
\text{Number of }\text{H}_2\text{O}\text{ molecules} = 3N_A
$$

   Since each $\text{H}_2\text{O}$ molecule contains $3$ atoms ($2\text{ H} + 1\text{ O}$):

$$
\text{Number of atoms} = 3 \times 3N_A = 9N_A
$$

5. **Atoms in $88\text{ g}$ $\text{CO}_2$:**

   Molar mass of $\text{CO}_2 = 44\text{ g/mol}$.

$$
n_{\text{CO}_2} = \frac{88}{44} = 2\text{ mol}
$$

   Each $\text{CO}_2$ molecule contains $3$ atoms ($1\text{ C} + 2\text{ O}$):

$$
\text{Number of atoms} = 2 \times 3N_A = 6N_A
$$

### Example 2: Mass of a Single Carbon-12 Atom

What is the mass of one $^{12}\text{C}$ atom in grams?

**Idea / Strategy:** Multiply the atomic weight of $^{12}\text{C}$ ($12\text{ a.m.u.}$) by the mass of $1\text{ a.m.u.}$ in grams ($1.66 \times 10^{-24}\text{ g}$).

$$
\text{Mass of } 1\text{ atom of }^{12}\text{C} = 1.66 \times 10^{-24}\text{ g} \times 12 = 19.92 \times 10^{-24}\text{ g} = 1.992 \times 10^{-23}\text{ g}
$$

### Example 3: Mass of Oxygen Atoms in Acetic Acid

Calculate the mass of $\text{O}$ atoms in $6\text{ g}$ of $\text{CH}_3\text{COOH}$.

**Idea / Strategy:** Find the moles of $\text{CH}_3\text{COOH}$, multiply by $2$ (since each molecule has $2$ oxygen atoms) to get moles of $\text{O}$ atoms, and then multiply by the atomic mass of oxygen ($16\text{ g/mol}$).

Molar mass of $\text{CH}_3\text{COOH} = 2(12) + 4(1) + 2(16) = 60\text{ g/mol}$.

$$
n_{\text{CH}_3\text{COOH}} = \frac{6}{60} = 0.1\text{ mol}
$$

Since $1\text{ mol}$ $\text{CH}_3\text{COOH}$ contains $2\text{ mol}$ $\text{O}$ atoms:

$$
n_{\text{O}} = 0.1 \times 2 = 0.2\text{ mol}
$$

$$
\text{Mass of oxygen} = 0.2 \times 16 = 3.2\text{ g}
$$

### Example 4: Sucrose Molecules in a Given Mass

How many sucrose molecules ($\text{C}_{12}\text{H}_{22}\text{O}_{11}$) are present in $3.42\text{ g}$ of sucrose?

**Idea / Strategy:** Calculate the molar mass of sucrose, divide the given mass by the molar mass to get moles, and multiply by $N_A$.

Molar mass of $\text{C}_{12}\text{H}_{22}\text{O}_{11} = 12(12) + 22(1) + 11(16) = 342\text{ g/mol}$.

$$
n = \frac{3.42}{342} = 0.01\text{ mol}
$$

$$
\text{Molecules of sucrose} = 0.01 N_A = 0.01 \times 6.022 \times 10^{23} = 6.022 \times 10^{21}
$$

### Example 5: Oxygen Molecules in a Trace Sample

What is the number of $\text{O}_2$ molecules in a $3.2 \times 10^{-15}\text{ g}$ sample of oxygen?

**Idea / Strategy:** Divide the given mass by the molar mass of $\text{O}_2$ ($32\text{ g/mol}$) to find moles, then multiply by $N_A$.

$$
n_{\text{O}_2} = \frac{3.2 \times 10^{-15}}{32} = 10^{-16}\text{ mol}
$$

$$
\text{Molecules of }\text{O}_2 = 10^{-16} N_A = 6.022 \times 10^{7}
$$

### Example 6: Protons in Liquid Water

Find the number of protons in $180\text{ mL}$ of $\text{H}_2\text{O}$ (given density of water $= 1\text{ g/mL}$).

**Idea / Strategy:** Convert volume to mass using density, mass to moles of $\text{H}_2\text{O}$, and then multiply by the number of protons in one $\text{H}_2\text{O}$ molecule ($2 \times 1 + 8 = 10$ protons).

$$
\text{Mass of water} = \text{density} \times \text{volume} = 1\text{ g/mL} \times 180\text{ mL} = 180\text{ g}
$$

$$
n_{\text{H}_2\text{O}} = \frac{180}{18} = 10\text{ mol}
$$

Since $1\text{ mol}$ of $\text{H}_2\text{O}$ has $10\text{ mol}$ of protons ($2$ from two $\text{H}$ atoms and $8$ from one $\text{O}$ atom):

$$
\text{Moles of protons} = 10 \times 10 = 100\text{ mol}
$$

$$
\text{Number of protons} = 100 N_A = 6.022 \times 10^{25}\text{ protons}
$$

### Example 7: Mass of Hydrated Salt for a Given Number of Oxygen Atoms

What mass of $\text{Na}_2\text{SO}_4.7\text{H}_2\text{O}$ contains exactly $6.022 \times 10^{22}$ atoms of oxygen?

**Idea / Strategy:** Count the total $\text{O}$ atoms per formula unit ($4$ in $\text{SO}_4$ plus $7$ in $7\text{H}_2\text{O}$, giving $11\text{ O}$ atoms) and set up a direct proportion between the number of $\text{O}$ atoms and the molar mass of the compound ($275\text{ g/mol}$).

$1\text{ mole}$ of $\text{Na}_2\text{SO}_4.7\text{H}_2\text{O}$ ($275\text{ g}$) contains $11\text{ mol}$ of $\text{O}$ atoms, which equals $11 N_A = 11 \times 6.022 \times 10^{23}$ $\text{O}$ atoms.

Therefore, the mass containing $6.022 \times 10^{22}$ $\text{O}$ atoms is:

$$
\text{Mass} = \frac{275}{11 \times 6.022 \times 10^{23}} \times 6.022 \times 10^{22}\text{ g} = \frac{275}{110}\text{ g} = 2.5\text{ g}
$$

### Example 8: Calculating Gram-Molecules Across Eight Scenarios

Calculate the number of gram-molecules (moles of molecules) in each of the following (take $N_A = 6 \times 10^{23}$ where needed):
1. $3.2\text{ g}$ $\text{CH}_4$
2. $70\text{ g}$ nitrogen ($\text{N}_2$)
3. $4.5 \times 10^{24}$ molecules of ozone ($\text{O}_3$)
4. $2.4 \times 10^{21}$ atoms of hydrogen (as $\text{H}_2$ molecules)
5. $11.2\text{ L}$ ideal gas at $0^\circ\text{C}$ and $1\text{ atm}$
6. $4.54\text{ mL}$ $\text{SO}_3$ gas at STP
7. $8.21\text{ L}$ $\text{C}_2\text{H}_6$ gas at $400\text{ K}$ and $2\text{ atm}$
8. $164.2\text{ mL}$ $\text{He}$ gas at $27^\circ\text{C}$ and $570\text{ torr}$

**Idea / Strategy:** Match each part to the appropriate mole formula: mass/GMM for (1)–(2), $N/N_A$ for (3)–(4), molar volume at $0^\circ\text{C}/1\text{ atm}$ or STP for (5)–(6), and $PV = nRT$ for (7)–(8).

1. **For $3.2\text{ g}$ $\text{CH}_4$** ($M = 16\text{ g/mol}$):

$$
n = \frac{3.2}{16} = 0.2\text{ mol}
$$

2. **For $70\text{ g}$ $\text{N}_2$** ($M = 28\text{ g/mol}$):

$$
n = \frac{70}{28} = 2.5\text{ mol}
$$

3. **For $4.5 \times 10^{24}$ molecules of $\text{O}_3$**:

$$
n = \frac{4.5 \times 10^{24}}{6 \times 10^{23}} = 7.5\text{ mol}
$$

4. **For $2.4 \times 10^{21}$ atoms of hydrogen** (each $\text{H}_2$ molecule has $2\text{ H}$ atoms, so number of $\text{H}_2$ molecules $= \frac{2.4 \times 10^{21}}{2}$):

$$
n_{\text{H}_2} = \frac{2.4 \times 10^{21}}{2 \times 6 \times 10^{23}} = 0.002\text{ mol}
$$

5. **For $11.2\text{ L}$ ideal gas at $0^\circ\text{C}$ and $1\text{ atm}$**:

$$
n = \frac{11.2}{22.4} = 0.5\text{ mol}
$$

6. **For $4.54\text{ mL}$ $\text{SO}_3$ gas at STP** ($1\text{ mol}$ at STP occupies $22.7\text{ L} = 22700\text{ mL}$):

$$
n = \frac{4.54}{22700} = 2 \times 10^{-4}\text{ mol}
$$

7. **For $8.21\text{ L}$ $\text{C}_2\text{H}_6$ at $400\text{ K}$ and $2\text{ atm}$**:

$$
n = \frac{PV}{RT} = \frac{2 \times 8.21}{0.0821 \times 400} = 0.5\text{ mol}
$$

8. **For $164.2\text{ mL}$ $\text{He}$ gas at $27^\circ\text{C}$ and $570\text{ torr}$**:

   Convert units first: $P = \frac{570}{760}\text{ atm}$, $V = 164.2 \times 10^{-3}\text{ L}$, $T = 27 + 273 = 300\text{ K}$.

$$
n = \frac{PV}{RT} = \frac{\left(\frac{570}{760}\text{ atm}\right) \times \left(164.2 \times 10^{-3}\text{ L}\right)}{0.0821 \times 300} = 0.005\text{ mol}
$$

### Example 9: Molecules and Atoms in Ozone Gas

What is the number of molecules and atoms in $112\text{ L}$ of $\text{O}_3\text{(g)}$ at $0^\circ\text{C}$ and $1\text{ atm}$?

**Idea / Strategy:** Divide the gas volume by $22.4\text{ L}$ to get moles of $\text{O}_3$ molecules, then multiply by $3$ to get moles of oxygen atoms.

$$
n_{\text{O}_3} = \frac{112}{22.4} = 5\text{ mol}
$$

$$
\text{Number of }\text{O}_3\text{ molecules} = 5N_A
$$

Since each $\text{O}_3$ molecule contains $3$ oxygen atoms:

$$
\text{Moles of atoms} = 5 \times 3 = 15\text{ mol} \implies \text{Number of atoms} = 15N_A
$$

### Example 10: Vapour Density of a Gas Mixture

A gaseous mixture of $\text{H}_2$ and $\text{NH}_3$ contains $68\%$ by mass of $\text{NH}_3$. Calculate the vapour density of the mixture.

**Idea / Strategy:** Assume $100\text{ g}$ of the mixture, find the moles of each gas, compute $M_{\text{avg}} = \frac{\text{Total mass}}{\text{Total moles}}$, and divide by $2$ to get the vapour density.

In $100\text{ g}$ of the mixture:
- Mass of $\text{NH}_3 = 68\text{ g}$ ($M_{\text{NH}_3} = 17\text{ g/mol}$) $\implies n_{\text{NH}_3} = \frac{68}{17} = 4\text{ mol}$
- Mass of $\text{H}_2 = 100 - 68 = 32\text{ g}$ ($M_{\text{H}_2} = 2\text{ g/mol}$) $\implies n_{\text{H}_2} = \frac{32}{2} = 16\text{ mol}$

$$
M_{\text{avg}} = \frac{\text{Total mass}}{\text{Total moles}} = \frac{100}{4 + 16} = \frac{100}{20} = 5\text{ g/mol}
$$

$$
\text{V.D.} = \frac{M_{\text{avg}}}{2} = \frac{5}{2} = 2.5
$$

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Moles from particle count | $n = \frac{N}{N_A}$ | $N =$ number of entities; $N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$ |
| Moles from mass | $n = \frac{w}{\text{GAM or GMM}}$ | $w =$ mass in $\text{g}$; $\text{GAM/GMM}$ in $\text{g/mol}$ |
| Moles from gas volume (STP) | $n = \frac{V_{\text{STP}}}{22.7\text{ L}}$ | $V_{\text{STP}}$ in $\text{L}$ at $273.15\text{ K}$ and $1\text{ bar}$ |
| Moles from gas volume ($0^\circ\text{C}, 1\text{ atm}$) | $n = \frac{V}{22.4\text{ L}}$ | $V$ in $\text{L}$ at $0^\circ\text{C}$ and $1\text{ atm}$ |
| Ideal Gas Equation | $PV = nRT$ | $R = 0.082\text{ L-atm K}^{-1}\text{mol}^{-1}$ or $8.314\text{ J K}^{-1}\text{mol}^{-1}$ |
| Absolute gas density | $d = \frac{PM}{RT}$ | $M =$ molar mass; $T$ in $\text{K}$ |
| Vapour Density | $\text{V.D.} = \frac{M_{\text{gas}}}{2}$ | Dimensionless ($M_{\text{gas}} = 2 \times \text{V.D.}$) |
| Average molar mass of mixture | $M_{\text{avg}} = \frac{\sum M_i n_i}{\sum n_i} = \sum M_i X_i$ | $X_i =$ mole fraction of component $i$ |

## Common Mistakes and JEE Traps

1. **Confusing $22.7\text{ L}$ (STP) with $22.4\text{ L}$ ($0^\circ\text{C}, 1\text{ atm}$):**
   - *Wrong:* Using $22.4\text{ L}$ when a problem explicitly specifies STP ($1\text{ bar}$ and $273.15\text{ K}$).
   - *Right:* Use $22.7\text{ L}$ at STP ($1\text{ bar}, 273.15\text{ K}$) and $22.4\text{ L}$ when the conditions are given as $0^\circ\text{C}$ and $1\text{ atm}$.

2. **Forgetting atomicity when asked for "moles of molecules" vs. "moles of atoms":**
   - *Wrong:* Saying $2.4 \times 10^{21}$ hydrogen atoms equals $\frac{2.4 \times 10^{21}}{N_A}$ gram-molecules of $\text{H}_2$.
   - *Right:* Since each $\text{H}_2$ molecule has $2$ atoms, divide the atom count by $2$ first to get the number of molecules, then divide by $N_A$.

3. **Using Celsius instead of Kelvin in $PV = nRT$:**
   - *Wrong:* Plugging $t = 27^\circ\text{C}$ directly into $PV = nRT$ or $d = \frac{PM}{RT}$.
   - *Right:* Always convert to Kelvin first: $T = 27 + 273 = 300\text{ K}$.

4. **Mismatched units for $P$, $V$, and $R$:**
   - *Wrong:* Plugging $P$ in $\text{torr}$ and $V$ in $\text{mL}$ alongside $R = 0.082\text{ L-atm K}^{-1}\text{mol}^{-1}$.
   - *Right:* Convert $P$ to $\text{atm}$ ($\div 760$) and $V$ to $\text{L}$ ($\div 1000$) before using $R = 0.082\text{ L-atm K}^{-1}\text{mol}^{-1}$.

## Quick Check (Try It Yourself)

**Question 1:** How many moles of carbon atoms and how many molecules of ethane are present in $3\text{ moles}$ of ethane ($\text{C}_2\text{H}_6$)?

<details>
<summary>Show Answer & Explanation</summary>

Each molecule of $\text{C}_2\text{H}_6$ contains $2\text{ C}$ atoms. Therefore, in $3\text{ moles}$ of $\text{C}_2\text{H}_6$:
- **Moles of carbon atoms** $= 3 \times 2 = 6\text{ mol}$ (or $6\text{ gram-atoms}$).
- **Number of ethane molecules** $= 3 N_A = 3 \times 6.022 \times 10^{23} = 1.8066 \times 10^{24}\text{ molecules}$.

</details>

**Question 2:** A gas has a vapour density of $22$. What is its molar mass, and what volume will $22\text{ g}$ of this gas occupy at $0^\circ\text{C}$ and $1\text{ atm}$?

<details>
<summary>Show Answer & Explanation</summary>

Using $M_{\text{gas}} = 2 \times \text{V.D.}$:

$$M_{\text{gas}} = 2 \times 22 = 44\text{ g/mol}$$

Moles in $22\text{ g}$ of the gas:

$$n = \frac{22}{44} = 0.5\text{ mol}$$

At $0^\circ\text{C}$ and $1\text{ atm}$, $1\text{ mol}$ occupies $22.4\text{ L}$, so $0.5\text{ mol}$ occupies:

$$V = 0.5 \times 22.4 = 11.2\text{ L}$$

</details>

**Question 3:** Calculate the number of atoms in: (a) $52\text{ u}$ of $\text{He}$ and (b) $52\text{ g}$ of $\text{He}$. (Atomic mass of $\text{He} = 4\text{ u}$)

<details>
<summary>Show Answer & Explanation</summary>

**(a) $52\text{ u}$ of $\text{He}$:** Since $1$ atom of $\text{He}$ has a mass of $4\text{ u}$, the number of atoms is:

$$\text{Number of atoms} = \frac{52\text{ u}}{4\text{ u/atom}} = 13\text{ atoms}$$

**(b) $52\text{ g}$ of $\text{He}$:** Molar mass of $\text{He} = 4\text{ g/mol}$.

$$n = \frac{52}{4} = 13\text{ mol}$$

$$\text{Number of atoms} = 13 N_A = 13 \times 6.022 \times 10^{23}\text{ atoms}$$

</details>

