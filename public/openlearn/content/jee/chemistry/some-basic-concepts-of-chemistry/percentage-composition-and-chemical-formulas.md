## Introduction

Imagine you are baking a cake from a recipe that calls for flour, sugar, and butter. If someone hands you a slice of that cake, the **fraction** of flour, sugar, and butter by weight in your slice is the exact same as in the whole cake whether you examine a tiny crumb or the entire loaf. Chemistry works the same way. Every pure chemical compound has a fixed, unchangeable recipe of elements by mass.

Understanding **percentage composition** and **chemical formulas** lets you move seamlessly in two directions:
1. **Formula to composition:** Given a compound's formula, calculate the exact mass percentage of every element (or constituent species in an ore) inside it.
2. **Composition to formula:** Given laboratory mass-percentage data from an unknown sample, deduce its simplest atomic ratio (**empirical formula**) and, with molar mass, its true molecular formula (**molecular formula**).

Before starting this lesson, make sure you are comfortable with **relative atomic mass** (in $\text{a.m.u.}$ or $\text{u}$), **molecular mass** (sum of atomic masses in a molecule), **the mole concept** ($1\text{ mol} = 6.022 \times 10^{23}$ particles), and **vapour density** ($\text{Molar mass} = 2 \times \text{Vapour Density}$).

---

## Percentage Composition of a Compound

By the **Law of Definite Proportions**, any pure sample of a compound always contains the same elements combined in a fixed mass ratio, regardless of its source or method of preparation. **Percentage composition** expresses this fixed recipe as the mass of each constituent element present in $100$ parts by mass of the compound.

To find the mass percentage of an element, we compare the total mass contributed by all atoms of that element in one molecule (or one mole) to the total molecular mass (or molar mass) of the compound:

$$
\text{Percentage mass of an element} = \frac{(\text{No. of atoms of element}) \times (\text{Atomic mass of element}) \times 100}{\text{Molecular mass of substance}}
$$

### Mineral and Ore Formula Unit Mass Percentage

When analyzing naturally occurring **minerals or ores**, we often want the mass percentage not just of a single element, but of a particular constituent species (such as an oxide component) within one formula unit. The same part-over-whole logic applies:

$$
\text{Mass \% of constituent species} = \frac{[\text{Total mass of constituent species in one formula unit}] \times 100}{\text{Formula mass}}
$$

For example, consider **magnetite** ($\text{Fe}_3\text{O}_4$). Its formula mass is:

$$
\text{Formula mass of } \text{Fe}_3\text{O}_4 = 3 \times 56 + 4 \times 16 = 168 + 64 = 232
$$

Since the atomic mass of iron ($\text{Fe}$) is $56$ and the formula mass of $\text{FeO}$ is $56 + 16 = 72$:

$$
\text{Percentage of } \text{Fe in } \text{Fe}_3\text{O}_4 = \frac{3 \times 56 \times 100}{232} = 72.4\%
$$

$$
\text{Percentage of } \text{FeO in } \text{Fe}_3\text{O}_4 = \frac{72 \times 100}{232} = 31\%
$$

---

## Constant Mass Ratio and Constant Mass Percentage

Because every molecule of a pure compound has the same atomic composition, two powerful invariance rules hold for **any** sample size of that compound:

![Diagram illustrating the Law of Definite Proportions by mass](assets/law-of-definite-proportions.webp)
*Figure: The Law of Definite Proportions: a pure compound always contains its constituent elements in a fixed proportion by mass, regardless of sample size.*

1. The **ratio of the masses of any two elements** in a compound is a constant (independent of the amount of compound taken).
2. The **mass percentage of an element** in a compound is a constant (independent of the amount of compound taken).

Consider **potassium permanganate** ($\text{KMnO}_4$). If $M$ denotes molar mass and $m$ denotes the actual mass (or mass percentage) of an element in a sample:

- With respect to potassium ($\text{K}$):

$$
\frac{M_{\text{K}}}{M_{\text{KMnO}_4}} = \frac{m_{\text{K}}}{m_{\text{KMnO}_4}}
$$

- With respect to oxygen ($\text{O}$), which has $4$ atoms per formula unit:

$$
\frac{4 M_{\text{O}}}{M_{\text{KMnO}_4}} = \frac{m_{\text{O}}}{m_{\text{KMnO}_4}}
$$

This constant-ratio property is a tremendous shortcut in stoichiometry: you can directly equate the theoretical mass ratio from the formula to the experimental mass ratio of any sample, without needing to convert to moles first.

---

## Worked Examples: Percentage Composition & Constant Mass Ratio

### Example 1: Mass Percentage of N and H in Ammonia

Calculate the mass percentage of nitrogen ($\text{N}$) and hydrogen ($\text{H}$) in ammonia ($\text{NH}_3$). (Atomic masses: $\text{N} = 14$, $\text{H} = 1$)

**Idea / Strategy:** Compute the mass of $1\text{ mol}$ of $\text{NH}_3$ and divide each element's mass contribution in $1\text{ mol}$ by the molar mass of $\text{NH}_3$, then multiply by $100$.

Every molecule of ammonia has the formula $\text{NH}_3$, so $1\text{ mol}$ of $\text{NH}_3$ ($17\text{ g}$) always contains $1\text{ mol}$ of $\text{N}$ ($14\text{ g}$) and $3\text{ mol}$ of $\text{H}$ ($3\text{ g}$).

$$
\text{Mass \% of N in } \text{NH}_3 = \frac{\text{Mass of N in } 1\text{ mol } \text{NH}_3}{\text{Mass of } 1\text{ mol of } \text{NH}_3} \times 100 = \frac{14}{17} \times 100 = 82.35\%
$$

$$
\text{Mass \% of H in } \text{NH}_3 = \frac{\text{Mass of H in } 1\text{ mol } \text{NH}_3}{\text{Mass of } 1\text{ mol of } \text{NH}_3} \times 100 = \frac{3}{17} \times 100 = 17.65\%
$$

### Example 2: Grams of Potassium Perchlorate Containing 40 g of Oxygen

How many grams of $\text{KClO}_4$ contain $40\text{ g}$ of oxygen? (Atomic masses: $\text{K} = 39$, $\text{Cl} = 35.5$, $\text{O} = 16$)

**Idea / Strategy:** Use the constant mass ratio between oxygen and the whole compound $\text{KClO}_4$.

Let $x$ be the mass (in grams) of $\text{KClO}_4$ containing $40\text{ g}$ of $\text{O}$. In one formula unit of $\text{KClO}_4$:

$$
\text{Molar mass of } \text{KClO}_4 = 39 + 35.5 + 4(16) = 39 + 35.5 + 64 = 138.5\text{ g mol}^{-1}
$$

Equating the sample mass ratio to the formula mass ratio:

$$
\frac{40}{x} = \frac{64}{35.5 + 39 + 64}
$$

$$
\frac{40}{x} = \frac{64}{138.5} \Rightarrow x = \frac{40 \times 138.5}{64} = 86.5\text{ g}
$$

### Example 3: Mass of Copper in Chalcopyrite

Calculate the mass of $\text{Cu}$ in $3.67 \times 10^3\text{ g}$ of $\text{CuFeS}_2$. (Atomic masses: $\text{Cu} = 63.5$, $\text{Fe} = 56$, $\text{S} = 32$)

**Idea / Strategy:** Set the ratio $\frac{w_{\text{Cu}}}{w_{\text{CuFeS}_2}}$ equal to the constant ratio from its molar mass.

First, find the molar mass of $\text{CuFeS}_2$:

$$
\text{Molar mass of } \text{CuFeS}_2 = 63.5 + 56 + 2(32) = 183.5\text{ g mol}^{-1}
$$

Since $\frac{w_{\text{Cu}}}{w_{\text{CuFeS}_2}}$ is constant:

$$
\frac{63.5}{183.5} = \frac{w_{\text{Cu}}}{3.67 \times 10^3}
$$

$$
w_{\text{Cu}} = \frac{63.5 \times 3.67 \times 10^3}{183.5} = 1270\text{ g}
$$

### Example 4: Mass of Sulfuric Acid Containing 32 g of Oxygen

What mass of $\text{H}_2\text{SO}_4$ contains $32\text{ g}$ of oxygen? (Atomic masses: $\text{H} = 1$, $\text{S} = 32$, $\text{O} = 16$)

**Idea / Strategy:** Use the constant mass ratio $\frac{w_{\text{O}}}{w_{\text{H}_2\text{SO}_4}}$ from the molar mass of $\text{H}_2\text{SO}_4$ ($98\text{ g mol}^{-1}$).

One mole of $\text{H}_2\text{SO}_4$ ($98\text{ g}$) contains $4\text{ mol}$ of $\text{O}$ atoms ($4 \times 16 = 64\text{ g}$). Equating the ratios:

$$
\frac{64}{98} = \frac{32}{w_{\text{H}_2\text{SO}_4}}
$$

$$
w_{\text{H}_2\text{SO}_4} = \frac{32 \times 98}{64} = 49\text{ g}
$$

### Example 5: Mass of Magnesium in Magnesium Sulfate from Oxygen Atom Count

A sample of $\text{MgSO}_4$ has $6.022 \times 10^{20}$ oxygen atoms. What is the mass of $\text{Mg}$ in the sample? (Atomic masses: $\text{Mg} = 24$, $\text{O} = 16$)

**Idea / Strategy:** First convert the given number of oxygen atoms into mass of oxygen, then use the constant mass ratio between $\text{O}$ and $\text{Mg}$ in $\text{MgSO}_4$.

In $\text{MgSO}_4$, the mass ratio of oxygen to magnesium is constant:

$$
\frac{\text{mass of O}}{\text{mass of Mg}} = \frac{16 \times 4}{24} = \frac{64}{24} = \frac{8}{3}
$$

Now find the mass of $6.022 \times 10^{20}$ oxygen atoms:

$$
\text{Mass of O atoms} = \frac{6.022 \times 10^{20}}{6.022 \times 10^{23}} \times 16 = 16 \times 10^{-3}\text{ g}
$$

Equating this to the constant ratio:

$$
\frac{8}{3} = \frac{16 \times 10^{-3}}{\text{mass of Mg}} \Rightarrow \text{Mass of Mg} = \frac{3 \times 16 \times 10^{-3}}{8} = 6 \times 10^{-3}\text{ g}
$$

### Example 6: Atomic Mass of a Metal from Carbonate Mass Percentage

If the mass percentage of oxygen in a monovalent metal carbonate $\text{M}_2\text{CO}_3$ is $48\%$, find the atomic mass of metal $\text{M}$. (Atomic masses: $\text{C} = 12$, $\text{O} = 16$)

**Idea / Strategy:** Write the percentage mass formula for oxygen in $\text{M}_2\text{CO}_3$ in terms of the unknown atomic mass $A$ of metal $\text{M}$, and solve for $A$.

Let $A$ be the atomic mass of metal $\text{M}$. The formula mass of $\text{M}_2\text{CO}_3$ is $2A + 12 + 3(16)$. Setting the mass percentage of oxygen to $48\%$:

$$
\frac{3 \times 16}{2A + 12 + 3(16)} \times 100 = 48
$$

$$
\frac{48}{2A + 60} \times 100 = 48 \Rightarrow 2A + 60 = 100 \Rightarrow 2A = 40 \Rightarrow A = 20
$$

### Example 7: Water of Crystallisation from Moisture Loss

Find the value of $X$ if $36.6\text{ g}$ of $\text{BaCl}_2\cdot X\text{H}_2\text{O}$ on strong heating loses $5.4\text{ g}$ of moisture. (Atomic masses: $\text{Ba} = 137$, $\text{Cl} = 35.5$, $\text{H} = 1$, $\text{O} = 16$)

**Idea / Strategy:** The moisture lost upon strong heating is the water of crystallisation ($\text{H}_2\text{O}$). Equate the ratio of water mass to total hydrate mass in the sample to its formula ratio.

In $36.6\text{ g}$ of $\text{BaCl}_2\cdot X\text{H}_2\text{O}$, there is $5.4\text{ g}$ of $\text{H}_2\text{O}$. The formula mass of $\text{BaCl}_2$ is $137 + 2(35.5) = 137 + 71 = 208$, and $X$ moles of $\text{H}_2\text{O}$ have mass $18X$.

$$
\frac{w_{\text{H}_2\text{O}}}{w_{\text{BaCl}_2\cdot X\text{H}_2\text{O}}} = \text{constant} = \frac{5.4}{36.6} = \frac{18X}{137 + 71 + 18X}
$$

$$
\frac{5.4}{36.6} = \frac{18X}{208 + 18X}
$$

Simplifying $\frac{5.4}{36.6} = \frac{9}{61}$:

$$
9(208 + 18X) = 61(18X) \Rightarrow 1872 + 162X = 1098X \Rightarrow 936X = 1872 \Rightarrow X = 2
$$

### Example 8: Molecular Mass of Haemoglobin

A $0.492\text{ g}$ sample of haemoglobin has $0.34\%$ by mass of $\text{Fe}$. If each molecule of haemoglobin has $4$ $\text{Fe}$ atoms, find its molecular mass. (Atomic mass of $\text{Fe} = 56$)

**Idea / Strategy:** Since mass percentage is independent of sample size, $0.34\%$ of the total molecular mass $M$ must equal the mass of the $4$ iron atoms in one molecule. (The sample mass $0.492\text{ g}$ is extra information not needed here.)

Let $M$ be the molecular mass of haemoglobin:

$$
\frac{0.34}{100} \times M = 4 \times 56
$$

$$
M = \frac{224 \times 100}{0.34} = 65882.3\text{ a.m.u.}
$$

---

## Empirical Formula vs. Molecular Formula

Once we know the percentage composition of an unknown compound from experiment, we can work backward to find its chemical formula. There are two distinct formulas to know:

![Various representations of benzene including empirical formula and molecular formula](assets/benzene-representations.webp)
*Figure: Representations of benzene comparing its empirical formula (CH) with its molecular formula (C6H6) and structural depictions.*

- **Empirical formula:** A chemical formula showing the constituent atoms of a compound in their **simplest whole-number ratio**.
- **Molecular formula:** A chemical formula showing the **actual number of atoms** of each element present in one molecule of the compound.

The molecular formula is always an integral multiple of the empirical formula:

$$
\text{Molecular formula} = \text{Empirical formula} \times n
$$

where the integer $n$ is given by:

$$
n = \frac{\text{Molecular formula mass}}{\text{Empirical formula mass}}
$$

When $n = 1$, the molecular formula and empirical formula are identical. When $n > 1$, multiple different compounds can share the exact same empirical formula!

| Property / Compound | Hydrogen Peroxide | Benzene | Ethane | Acetic Acid |
| :--- | :--- | :--- | :--- | :--- |
| **Molecular Formula** | $\text{H}_2\text{O}_2$ | $\text{C}_6\text{H}_6$ | $\text{C}_2\text{H}_6$ | $\text{C}_2\text{H}_4\text{O}_2$ |
| **Actual Atom Ratio** | $2 : 2$ | $6 : 6$ | $2 : 6$ | $2 : 4 : 2$ |
| **Simplest Ratio** | $1 : 1$ | $1 : 1$ | $1 : 3$ | $1 : 2 : 1$ |
| **Empirical Formula** | $\text{HO}$ | $\text{CH}$ | $\text{CH}_3$ | $\text{CH}_2\text{O}$ |

---

## Step-by-Step Procedures for Formula Determination

To go from raw experimental percentages to a complete molecular formula, follow this two-stage workflow:

```mermaid
flowchart TD
    A["1. Find % by weight of each element"] --> B["2. Divide % by atomic weight -> Atomic Ratio"]
    B --> C["3. Divide by minimum atomic ratio -> Simplest Ratio"]
    C --> D["4. Multiply by integer if fractional -> Whole Numbers"]
    D --> E["5. Write Empirical Formula"]
    E --> F["6. Calculate Empirical Formula Mass"]
    F --> G["7. Compute n = Molecular Mass / Empirical Mass"]
    G --> H["8. Molecular Formula = Empirical Formula x n"]
```

### 5-Step Procedure for Determining the Empirical Formula

### Step 1: Find the percentage by weight
Identify the percentage by weight of every element present in the compound. (If percentages do not add up to $100\%$, the remainder is typically oxygen unless stated otherwise.)

### Step 2: Calculate the atomic ratio
Divide the percentage by weight of each element by its atomic weight. This gives the relative **atomic ratio** (number of moles per $100\text{ g}$) of each element.

### Step 3: Find the simplest ratio
Divide every element's atomic ratio by the **minimum value** among all the atomic ratios to obtain the simplest ratio of atoms.

### Step 4: Convert fractions to whole numbers
If any value in the simplest ratio is fractional (for example, $1.5$ or $1.33$), round it to the nearest whole number if it is very close, or multiply **all** ratios by a suitable small integer (such as $2$ or $3$) to convert every ratio into a whole number.

### Step 5: Write the empirical formula
Use the resulting whole-number ratios as the subscripts for each element to write the empirical formula.

### 3-Step Procedure for Determining the Molecular Formula

### Step 1: Find the empirical formula mass
Add together the atomic masses of all the atoms present in the empirical formula.

### Step 2: Find the multiplier $n$
Divide the experimentally determined molecular mass (for example, from $\text{Molar mass} = 2 \times \text{Vapour Density}$) by the empirical formula mass:

$$
n = \frac{\text{Molecular mass}}{\text{Empirical formula mass}}
$$

### Step 3: Multiply to get the molecular formula
Multiply every subscript in the empirical formula by $n$ to obtain the molecular formula.

---

## Worked Examples: Empirical and Molecular Formulas

### Example 9: Empirical Formula of an Iron Oxide

Determine the empirical formula of an oxide of iron that contains $70\%$ $\text{Fe}$ and $30\%$ $\text{O}$ by mass. (Atomic masses: $\text{Fe} = 56$, $\text{O} = 16$)

**Idea / Strategy:** Apply the 5-step empirical formula procedure systematically in a table.

| Element | Mass % | Atomic Mass | Atomic Ratio ($\frac{\%}{\text{At. Mass}}$) | Simplest Ratio ($\div 1.25$) | Whole-Number Ratio ($\times 2$) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\text{Fe}$ | $70$ | $56$ | $\frac{70}{56} = 1.25$ | $\frac{1.25}{1.25} = 1$ | $1 \times 2 = 2$ |
| $\text{O}$ | $30$ | $16$ | $\frac{30}{16} = 1.875$ | $\frac{1.875}{1.25} = 1.5$ | $1.5 \times 2 = 3$ |

Since $1.5$ is fractional, multiplying both ratios by $2$ gives whole numbers $2$ and $3$. Therefore, the empirical formula is $\text{Fe}_2\text{O}_3$.

### Example 10: Molecular Formula from Percentage Composition and Vapour Density

An organic compound contains $49.3\%$ carbon, $6.84\%$ hydrogen, and its vapour density ($\text{V.D.}$) is $73$. Find the molecular formula of the compound. (Atomic masses: $\text{C} = 12$, $\text{H} = 1$, $\text{O} = 16$)

**Idea / Strategy:** Since $\text{V.D.}$ is given, we can immediately find the molar mass using $M = 2 \times \text{V.D.}$, and then directly compute the moles of each element in $1\text{ mol}$ of the compound.

First, find the molecular mass:

$$
\text{V.D.} = 73 \Rightarrow M = 2 \times 73 = 146\text{ g mol}^{-1}
$$

Notice that the percentages of $\text{C}$ and $\text{H}$ sum to $49.3 + 6.84 = 56.14\%$, so the remaining percentage is oxygen:

$$
\% \text{ of O} = 100 - (49.3 + 6.84) = 43.86\%
$$

Now calculate the mass and moles of each element in $1\text{ mol}$ ($146\text{ g}$) of the compound:

- Carbon: $146 \times \frac{49.3}{100} = 71.978\text{ g} \Rightarrow \frac{71.978}{12} \approx 6\text{ mol}$
- Hydrogen: $146 \times \frac{6.84}{100} = 9.9864\text{ g} \Rightarrow \frac{9.9864}{1} \approx 10\text{ mol}$
- Oxygen: $146 \times \frac{43.86}{100} = 64.0356\text{ g} \Rightarrow \frac{64.0356}{16} \approx 4\text{ mol}$

Therefore, the molecular formula is $\text{C}_6\text{H}_{10}\text{O}_4$.

### Example 11: Molecular Formula from Empirical Formula and Equal Gas Volume Mass

The empirical formula of an organic compound containing carbon and hydrogen is $\text{CH}_2$. The mass of $1\text{ litre}$ of the organic gas is exactly equal to the mass of $1\text{ litre}$ of $\text{N}_2$ under the same conditions. Find the molecular formula of the organic gas. (Atomic masses: $\text{C} = 12$, $\text{H} = 1$, $\text{N} = 14$)

**Idea / Strategy:** Use the ideal gas law $PV = \frac{m}{M}RT$. When $V$, $P$, $T$, and mass $m$ are identical for two gases, their molar masses $M$ must also be identical.

First, calculate the empirical formula mass of $\text{CH}_2$:

$$
\text{Empirical mass of } \text{CH}_2 = 12 + 2(1) = 14
$$

Since $1\text{ litre}$ of the organic gas has the same mass as $1\text{ litre}$ of $\text{N}_2$ at the same temperature and pressure, $V, P, T,$ and $m$ are the same, so from $PV = \frac{m}{M}RT$, the molar mass of the organic gas equals the molar mass of $\text{N}_2$ ($28\text{ g mol}^{-1}$):

$$
n = \frac{\text{Molecular mass}}{\text{Empirical mass}} = \frac{28}{14} = 2
$$

$$
\text{Molecular formula} = 2 \times \text{CH}_2 = \text{C}_2\text{H}_4
$$

### Example 12: Identifying Compounds with the Same Empirical Formula

Which of the following compounds have the same empirical formula: $\text{C}_2\text{H}_2$, $\text{C}_2\text{H}_4$, $\text{C}_2\text{H}_6$, $\text{C}_6\text{H}_6$?

**Idea / Strategy:** Reduce the subscripts of each molecular formula by their greatest common divisor to find each compound's empirical formula, then compare.

- $\text{C}_2\text{H}_2$: ratio $2 : 2 \rightarrow 1 : 1 \rightarrow \text{CH}$
- $\text{C}_2\text{H}_4$: ratio $2 : 4 \rightarrow 1 : 2 \rightarrow \text{CH}_2$
- $\text{C}_2\text{H}_6$: ratio $2 : 6 \rightarrow 1 : 3 \rightarrow \text{CH}_3$
- $\text{C}_6\text{H}_6$: ratio $6 : 6 \rightarrow 1 : 1 \rightarrow \text{CH}$

Therefore, $\text{C}_2\text{H}_2$ and $\text{C}_6\text{H}_6$ have the same empirical formula ($\text{CH}$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Mass % of Element** | $\frac{(\text{No. of atoms}) \times (\text{At. mass}) \times 100}{\text{Molecular mass}}$ | Grams of element per $100\text{ g}$ of compound ($\%$) |
| **Mass % in Mineral / Ore** | $\frac{[\text{Total mass of species in 1 formula unit}] \times 100}{\text{Formula mass}}$ | Grams of constituent species per $100\text{ g}$ of ore ($\%$) |
| **Constant Mass Ratio** | $\frac{n_{\text{A}} M_{\text{A}}}{M_{\text{compound}}} = \frac{m_{\text{A}}}{m_{\text{compound}}}$ | $M$: molar mass; $m$: sample mass or mass $\%$ |
| **Vapour Density Relation** | $M_{\text{gas}} = 2 \times \text{V.D.}$ | Molar mass ($\text{g mol}^{-1}$) from dimensionless $\text{V.D.}$ |
| **Integral Multiplier ($n$)** | $n = \frac{\text{Molecular formula mass}}{\text{Empirical formula mass}}$ | Dimensionless positive integer ($1, 2, 3, \dots$) |
| **Molecular Formula** | $\text{Molecular formula} = \text{Empirical formula} \times n$ | Actual atom counts per molecule |

---

## Common Mistakes and JEE Traps

1. **Forgetting to multiply by the number of atoms in a formula unit:**
   - **Wrong:** Writing the mass of oxygen in $\text{KMnO}_4$ as $16$ instead of $4 \times 16 = 64$.
   - **Right:** Always multiply the atomic mass by the subscript of that element in the formula ($\frac{4 M_{\text{O}}}{M_{\text{KMnO}_4}}$).
2. **Rounding fractional atomic ratios prematurely (e.g., rounding $1.5$ to $2$):**
   - **Wrong:** In the iron oxide problem ($70\%$ Fe, $30\%$ O), rounding the simplest ratio $1 : 1.5$ directly to $1 : 2$ to get $\text{FeO}_2$.
   - **Right:** Multiply **all** ratios by a common integer ($2$) so $1 : 1.5$ becomes $2 : 3$, giving $\text{Fe}_2\text{O}_3$.
3. **Using Vapour Density directly as Molar Mass:**
   - **Wrong:** Setting $M = \text{V.D.} = 73$ instead of $2 \times 73$.
   - **Right:** Remember that vapour density is relative to $\text{H}_2$ ($M_{\text{H}_2} = 2$), so $M = 2 \times \text{V.D.} = 146\text{ g mol}^{-1}$.
4. **Assuming the missing percentage is zero when percentages do not sum to $100\%$:**
   - **Wrong:** Ignoring the missing $43.86\%$ in Example 10 when only $\text{C}$ ($49.3\%$) and $\text{H}$ ($6.84\%$) are listed.
   - **Right:** Check the sum of given percentages; the remainder ($100 - 56.14 = 43.86\%$) is oxygen.

---

## Quick Check (Try It Yourself)

1. Calculate the mass percentage of iron ($\text{Fe}$) in magnetite ($\text{Fe}_3\text{O}_4$). (Atomic masses: $\text{Fe} = 56$, $\text{O} = 16$)

<details>
<summary>Show Answer & Explanation</summary>

The formula mass of $\text{Fe}_3\text{O}_4$ is $3(56) + 4(16) = 168 + 64 = 232$.

$$\text{Percentage of Fe} = \frac{3 \times 56 \times 100}{232} = 72.4\%$$

</details>

2. An organic compound has the empirical formula $\text{CH}_2\text{O}$ and a vapour density of $30$. What is its molecular formula? (Atomic masses: $\text{C} = 12$, $\text{H} = 1$, $\text{O} = 16$)

<details>
<summary>Show Answer & Explanation</summary>

First, find the molecular mass from vapour density:

$$M = 2 \times \text{V.D.} = 2 \times 30 = 60\text{ g mol}^{-1}$$

Next, find the empirical formula mass of $\text{CH}_2\text{O}$:

$$\text{Empirical formula mass} = 12 + 2(1) + 16 = 30$$

Compute $n$:

$$n = \frac{60}{30} = 2$$

Multiply the empirical formula by $n = 2$ to get $\text{C}_2\text{H}_4\text{O}_2$.

</details>

3. What mass of $\text{CuFeS}_2$ contains $127\text{ g}$ of copper? (Atomic masses: $\text{Cu} = 63.5$, $\text{Fe} = 56$, $\text{S} = 32$)

<details>
<summary>Show Answer & Explanation</summary>

The molar mass of $\text{CuFeS}_2$ is $63.5 + 56 + 2(32) = 183.5\text{ g mol}^{-1}$. Using the constant mass ratio:

$$\frac{63.5}{183.5} = \frac{127}{w_{\text{CuFeS}_2}} \Rightarrow w_{\text{CuFeS}_2} = \frac{127 \times 183.5}{63.5} = 2 \times 183.5 = 367\text{ g}$$

</details>

