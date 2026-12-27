## Introduction

When you dig an ore out of the ground, the valuable metal compound is mixed with unwanted earthy materials called **gangue** (such as sand, clay, or rock). Sometimes physical methods like washing with water or using magnets cannot separate the ore from the gangue cleanly, especially when their densities or magnetic properties are too similar or when the metal is trapped inside a rock matrix. In these cases, metallurgy turns to **chemical separation**, also known as **leaching**.

Think of leaching like making tea. When you pour hot water over tea leaves, the flavourful compounds dissolve into the liquid, while the solid tea leaves stay behind in the strainer and are easily filtered out. In chemical leaching, instead of hot water, we treat the powdered ore with a carefully chosen chemical reagent such as a strong base or a dilute cyanide solution that dissolves *only* the desired metal or metal oxide, leaving the unwanted impurities behind as an insoluble solid (or vice versa in later steps).

Before diving into this lesson, it helps to be comfortable with:
- Basic stoichiometry and balancing chemical equations.
- Acid-base reactions (especially amphoteric oxides like $\mathrm{Al_2O_3}$ reacting with bases).
- Oxidation, reduction, and simple metal displacement reactions.

---

## Principle of Chemical Separation by Leaching

Concentration (or dressing/benefaction) of an ore means removing unwanted gangue before extracting the metal. **Leaching** is a chemical concentration method used when physical separation is not enough.

In leaching, the crushed and powdered ore is treated with a suitable reagent such as an **acid**, a **base**, or another **suitable chemical reagent**. The reagent is chosen so that:
1. The desired ore or metal reacts with the reagent and **dissolves** into solution.
2. The impurities (gangue) **remain insoluble** and can be filtered off.
3. The concentrated metal compound or pure metal is then **recovered from the solution** by a suitable chemical method (such as precipitation or displacement).

Two classic industrial examples of leaching are **Bayer's process** for aluminium and the **cyanide process** for silver and gold.

---

## Bayer's Process: Extracting Alumina from Red Bauxite

Bauxite is the principal ore of aluminium. In **red bauxite**, the main impurity is iron oxide ($\mathrm{Fe_2O_3}$), along with silica ($\mathrm{SiO_2}$) and titanium oxide ($\mathrm{TiO_2}$). Because iron oxide and titanium oxide are basic or inert toward alkalis while aluminium oxide ($\mathrm{Al_2O_3}$) is amphoteric, we can separate them chemically using a strong base.

![Flow diagram of the Bayer process for extracting alumina from bauxite](assets/bayer-process.webp)
*Figure: Overview of the Bayer process showing digestion of bauxite with NaOH, separation of insoluble red mud impurities, precipitation of hydrated alumina, and calcination to pure alumina.*

```mermaid
flowchart TD
    A["Powdered Red Bauxite (Al2O3 + Fe2O3 + TiO2 + SiO2)"] --> B["Digestion: Conc. NaOH at 473-523 K, 35-36 bar"]
    B --> C["Insoluble Impurities Filtered Out (Fe oxides, TiO2)"]
    B --> D["Solution: Na[Al(OH)4] + Sodium Silicate"]
    D --> E["Neutralisation with CO2 gas + Seeding with hydrated Al2O3"]
    E --> F["Precipitate: Al2O3.xH2O(s)"]
    E --> G["Remains in Solution: Sodium Silicate + NaHCO3"]
    F --> H["Filter, Dry, and Heat at 1470 K"]
    H --> I["Pure Alumina: Al2O3(s)"]
```

### Step 1: Digestion with Concentrated Sodium Hydroxide

To dissolve $\mathrm{Al_2O_3}$ selectively, the powdered red bauxite is heated with a concentrated solution of sodium hydroxide ($\mathrm{NaOH}$) at **$473\text{--}523\text{ K}$** and **$35\text{--}36\text{ bar}$** pressure. This high-temperature, high-pressure treatment is called **digestion**.

During digestion, $\mathrm{Al_2O_3}$ reacts with $\mathrm{NaOH}$ and water to form soluble **sodium aluminate**:

$$
\mathrm{Al_2O_3(s) + 2NaOH(aq) + 3H_2O(l) \rightarrow 2Na[Al(OH)_4](aq)}
$$

At the same time, the silica impurity ($\mathrm{SiO_2}$) also dissolves by reacting with $\mathrm{NaOH}$ to form soluble **sodium silicate**. Meanwhile, the iron oxides and titanium oxide ($\mathrm{TiO_2}$) do not dissolve; they remain behind as insoluble solids and are separated by filtration.

### Step 2: Neutralisation with $\mathrm{CO_2}$ and Seeding

Now we have a clear solution containing sodium aluminate and sodium silicate. To recover aluminium without bringing silica along, the alkaline sodium aluminate solution is neutralised by passing **$\mathrm{CO_2}$ gas** through it.

To help the solid form quickly and cleanly, a small amount of freshly prepared hydrated $\mathrm{Al_2O_3}$ is added to the solution. This technique is called **seeding**, and it induces the precipitation of hydrated alumina:

$$
\mathrm{2Na[Al(OH)_4](aq) + 2CO_2(g) \rightarrow Al_2O_3.xH_2O(s) + 2NaHCO_3(aq)}
$$

Crucially, **sodium silicate remains dissolved in the solution**, so the precipitated $\mathrm{Al_2O_3.xH_2O(s)}$ is free from silica as well as from iron and titanium oxides.

### Step 3: Filtration, Drying, and Heating (Calcination)

The precipitated hydrated alumina ($\mathrm{Al_2O_3.xH_2O}$) is filtered out from the solution, washed, dried, and strongly heated at **$1470\text{ K}$** to drive off the water of hydration and obtain pure alumina:

$$
\mathrm{Al_2O_3.xH_2O(s) \xrightarrow{1470\text{ K}} Al_2O_3(s) + xH_2O(g)}
$$

---

## Cyanide Process: Leaching Silver and Gold

Silver ($\mathrm{Ag}$) and gold ($\mathrm{Au}$) are unreactive noble metals often found in native state or dispersed in large amounts of rock. Simple acid or base washing will not dissolve them. Instead, they are extracted by **hydrometallurgy** using the **cyanide process**, which relies on **complex formation** followed by **metal displacement**.

### Step 1: Leaching with Dilute Cyanide in Air

The powdered ore or metal is leached with a **dilute solution of $\mathrm{NaCN}$ or $\mathrm{KCN}$** in the presence of **air (or $\mathrm{O_2}$)**. Oxygen oxidises the metal ($\mathrm{M = Ag}$ or $\mathrm{Au}$), while cyanide ions ($\mathrm{CN^-}$) stabilise the resulting metal ion by forming a soluble dicyano complex ion, $[\mathrm{M(CN)_2}]^-$:

$$
\mathrm{4M(s) + 8CN^-(aq) + 2H_2O(l) + O_2(g) \rightarrow 4[M(CN)_2]^-(aq) + 4OH^-(aq)}
$$

Here, $\mathrm{M}$ stands for either $\mathrm{Ag}$ or $\mathrm{Au}$. The insoluble rocky gangue is left behind and filtered off, leaving the precious metal dissolved in the aqueous solution.

### Step 2: Displacement with Zinc Scrap

Once the metal is in solution as $[\mathrm{M(CN)_2}]^-$, it is recovered by adding **zinc scrap** ($\mathrm{Zn}$). Because zinc is more electropositive (a stronger reducing agent) than silver and gold, it displaces $\mathrm{Ag}$ or $\mathrm{Au}$ from the complex and forms a soluble tetracyanozincate(II) complex, $[\mathrm{Zn(CN)_4}]^{2-}$:

$$
\mathrm{2[M(CN)_2]^-(aq) + Zn(s) \rightarrow [Zn(CN)_4]^{2-}(aq) + 2M(s)}
$$

The displaced silver or gold precipitates out as a solid and is collected.

---

## Comparing Bayer's Process and the Cyanide Process

| Feature | Bayer's Process | Cyanide Process |
| :--- | :--- | :--- |
| **Target Metals / Ore** | Aluminium from red bauxite ($\mathrm{Al_2O_3}$) | Silver ($\mathrm{Ag}$) and Gold ($\mathrm{Au}$) |
| **Leaching Reagent** | Concentrated $\mathrm{NaOH}$ | Dilute $\mathrm{NaCN}$ or $\mathrm{KCN}$ with air ($\mathrm{O_2}$) |
| **Conditions** | $473\text{--}523\text{ K}$, $35\text{--}36\text{ bar}$ | Ambient temperature in presence of $\mathrm{O_2}$ and $\mathrm{H_2O}$ |
| **Soluble Species Formed** | $\mathrm{Na[Al(OH)_4](aq)}$ (sodium aluminate) | $[\mathrm{M(CN)_2}]^-\mathrm{(aq)}$ (dicyano complex) |
| **Impurities Left Behind** | Iron oxides and $\mathrm{TiO_2}$ (insoluble); $\mathrm{SiO_2}$ stays in solution as sodium silicate during precipitation | Insoluble rocky gangue |
| **Recovery Method** | Neutralisation with $\mathrm{CO_2}$ + seeding, then heating at $1470\text{ K}$ | Displacement using zinc scrap ($\mathrm{Zn}$) |

---

## Worked Examples

### Example 1: Stoichiometry of Bayer's Digestion Step

**Idea / Strategy:** Use the balanced chemical equation for the digestion of $\mathrm{Al_2O_3}$ in $\mathrm{NaOH}$ to relate the moles of $\mathrm{Al_2O_3}$ to the moles of $\mathrm{NaOH}$ and $\mathrm{Na[Al(OH)_4]}$ formed.

Suppose $1\text{ mol}$ of pure $\mathrm{Al_2O_3(s)}$ in red bauxite is digested completely with excess concentrated $\mathrm{NaOH}$ at $500\text{ K}$ and $35\text{ bar}$. How many moles of $\mathrm{NaOH}$ are consumed, and how many moles of $\mathrm{Na[Al(OH)_4]}$ are produced?

1. Write the balanced digestion equation:

$$
\mathrm{Al_2O_3(s) + 2NaOH(aq) + 3H_2O(l) \rightarrow 2Na[Al(OH)_4](aq)}
$$

2. Read the mole ratios directly from the stoichiometric coefficients:
   - $1\text{ mol}$ of $\mathrm{Al_2O_3}$ reacts with **$2\text{ mol}$ of $\mathrm{NaOH}$**.
   - $1\text{ mol}$ of $\mathrm{Al_2O_3}$ produces **$2\text{ mol}$ of $\mathrm{Na[Al(OH)_4]}$**.

Therefore, $2\text{ mol}$ of $\mathrm{NaOH}$ are consumed and $2\text{ mol}$ of $\mathrm{Na[Al(OH)_4]}$ are formed.

---

### Example 2: Fate of Impurities in Bayer's Process

**Idea / Strategy:** Track each of the three main impurities in red bauxite ($\mathrm{Fe_2O_3}$, $\mathrm{TiO_2}$, $\mathrm{SiO_2}$) through both the digestion step and the $\mathrm{CO_2}$ precipitation step.

A sample of red bauxite contains $\mathrm{Al_2O_3}$, $\mathrm{Fe_2O_3}$, $\mathrm{TiO_2}$, and $\mathrm{SiO_2}$. At which stage is each impurity separated from aluminium?

1. **During digestion with concentrated $\mathrm{NaOH}$ ($473\text{--}523\text{ K}$, $35\text{--}36\text{ bar}$):**
   - $\mathrm{Al_2O_3}$ dissolves as $\mathrm{Na[Al(OH)_4](aq)}$.
   - $\mathrm{SiO_2}$ also dissolves as sodium silicate.
   - **$\mathrm{Fe_2O_3}$ and $\mathrm{TiO_2}$ remain insoluble** and are removed immediately by filtration.

2. **During neutralisation with $\mathrm{CO_2}$ and seeding:**
   - $\mathrm{Na[Al(OH)_4](aq)}$ precipitates as $\mathrm{Al_2O_3.xH_2O(s)}$.
   - **Sodium silicate ($\mathrm{SiO_2}$ derived) remains in solution** and is separated when $\mathrm{Al_2O_3.xH_2O(s)}$ is filtered out.

Thus, $\mathrm{Fe_2O_3}$ and $\mathrm{TiO_2}$ are removed after digestion, whereas $\mathrm{SiO_2}$ is removed after precipitation of hydrated alumina.

---

### Example 3: Mole Ratios in the Cyanide Process for Gold

**Idea / Strategy:** Combine the mole ratios of the two sequential steps in the cyanide process leaching with $\mathrm{CN^-}$ and $\mathrm{O_2}$, followed by displacement with $\mathrm{Zn}$ to find how much $\mathrm{O_2}$, $\mathrm{CN^-}$, and $\mathrm{Zn}$ are needed per mole of gold ($\mathrm{Au}$).

If $4\text{ mol}$ of $\mathrm{Au(s)}$ are leached and recovered completely by the cyanide process, how many moles of $\mathrm{O_2(g)}$, $\mathrm{CN^-(aq)}$, and $\mathrm{Zn(s)}$ are required?

1. **Leaching step:**

$$
\mathrm{4Au(s) + 8CN^-(aq) + 2H_2O(l) + O_2(g) \rightarrow 4[Au(CN)_2]^-(aq) + 4OH^-(aq)}
$$

   For $4\text{ mol}$ of $\mathrm{Au}$, the equation requires **$8\text{ mol}$ of $\mathrm{CN^-}$** and **$1\text{ mol}$ of $\mathrm{O_2}$**, producing $4\text{ mol}$ of $[\mathrm{Au(CN)_2}]^-$.

2. **Displacement step:**

$$
\mathrm{2[Au(CN)_2]^-(aq) + Zn(s) \rightarrow [Zn(CN)_4]^{2-}(aq) + 2Au(s)}
$$

   Since $2\text{ mol}$ of $[\mathrm{Au(CN)_2}]^-$ require $1\text{ mol}$ of $\mathrm{Zn}$, all $4\text{ mol}$ of $[\mathrm{Au(CN)_2}]^-$ require:

$$
n_{\mathrm{Zn}} = \frac{4}{2} \times 1\text{ mol} = 2\text{ mol}
$$

Thus, recovering $4\text{ mol}$ of $\mathrm{Au}$ requires $8\text{ mol}$ of $\mathrm{CN^-}$, $1\text{ mol}$ of $\mathrm{O_2}$, and $2\text{ mol}$ of $\mathrm{Zn}$.

---

## Quick Formula Summary

| Quantity / Step | Formula / Equation | Meaning / Conditions |
| :--- | :--- | :--- |
| **Bayer's Digestion** | $\mathrm{Al_2O_3(s) + 2NaOH(aq) + 3H_2O(l) \rightarrow 2Na[Al(OH)_4](aq)}$ | $473\text{--}523\text{ K}$, $35\text{--}36\text{ bar}$; $\mathrm{Fe_2O_3}$, $\mathrm{TiO_2}$ stay insoluble |
| **Bayer's Precipitation** | $\mathrm{2Na[Al(OH)_4](aq) + 2CO_2(g) \rightarrow Al_2O_3.xH_2O(s) + 2NaHCO_3(aq)}$ | Neutralisation + seeding; sodium silicate stays in solution |
| **Bayer's Heating** | $\mathrm{Al_2O_3.xH_2O(s) \rightarrow Al_2O_3(s) + xH_2O(g)}$ | Heated at $1470\text{ K}$ to yield pure $\mathrm{Al_2O_3}$ |
| **Cyanide Leaching** | $\mathrm{4M(s) + 8CN^-(aq) + 2H_2O(l) + O_2(g) \rightarrow 4[M(CN)_2]^-(aq) + 4OH^-(aq)}$ | $\mathrm{M = Ag}$ or $\mathrm{Au}$; dilute $\mathrm{NaCN}$ or $\mathrm{KCN}$ in air ($\mathrm{O_2}$) |
| **Zinc Displacement** | $\mathrm{2[M(CN)_2]^-(aq) + Zn(s) \rightarrow [Zn(CN)_4]^{2-}(aq) + 2M(s)}$ | $\mathrm{Zn}$ scrap displaces $\mathrm{Ag}$ or $\mathrm{Au}$ from the complex |

---

## Common Mistakes and JEE Traps

- **Wrong:** Thinking $\mathrm{SiO_2}$ stays insoluble during Bayer's digestion along with $\mathrm{Fe_2O_3}$ and $\mathrm{TiO_2}$.
  **Right:** $\mathrm{SiO_2}$ *does* dissolve in concentrated $\mathrm{NaOH}$ as sodium silicate; it is separated later because it remains in solution when $\mathrm{Al_2O_3.xH_2O}$ precipitates upon passing $\mathrm{CO_2}$.

- **Wrong:** Assuming $\mathrm{Au}$ or $\mathrm{Ag}$ dissolves in dilute $\mathrm{NaCN}$ without air.
  **Right:** Air ($\mathrm{O_2}$) is essential as the oxidising agent in cyanide leaching; without $\mathrm{O_2}$, the reaction $\mathrm{4M + 8CN^- + 2H_2O + O_2 \rightarrow 4[M(CN)_2]^- + 4OH^-}$ cannot proceed.

- **Wrong:** Writing the zinc displacement product as $[\mathrm{Zn(CN)_2}]$ or using a $1:1$ mole ratio between $[\mathrm{M(CN)_2}]^-$ and $\mathrm{Zn}$.
  **Right:** Zinc forms the tetracyano complex $[\mathrm{Zn(CN)_4}]^{2-}$, so $1\text{ mol}$ of $\mathrm{Zn}$ displaces $2\text{ mol}$ of $\mathrm{M}$ ($2:1$ ratio of $[\mathrm{M(CN)_2}]^-$ to $\mathrm{Zn}$).

---

## Quick Check (Try It Yourself)

1. In Bayer's process for red bauxite, what is the role of adding a small amount of freshly prepared hydrated $\mathrm{Al_2O_3}$ during $\mathrm{CO_2}$ neutralisation, and what is this step called?

<details>
<summary>Show Answer & Explanation</summary>

This step is called **seeding**. Adding a small amount of freshly prepared hydrated $\mathrm{Al_2O_3}$ induces the precipitation of $\mathrm{Al_2O_3.xH_2O(s)}$ from the sodium aluminate solution according to:

$$
\mathrm{2Na[Al(OH)_4](aq) + 2CO_2(g) \rightarrow Al_2O_3.xH_2O(s) + 2NaHCO_3(aq)}
$$

</details>

2. Which impurities in red bauxite remain undissolved during digestion with concentrated $\mathrm{NaOH}$ at $473\text{--}523\text{ K}$ and $35\text{--}36\text{ bar}$?

<details>
<summary>Show Answer & Explanation</summary>

**Iron oxides** and **titanium oxide ($\mathrm{TiO_2}$)** remain insoluble during digestion and are filtered off. Meanwhile, $\mathrm{Al_2O_3}$ dissolves as sodium aluminate and $\mathrm{SiO_2}$ dissolves as sodium silicate.

</details>

3. How many moles of $\mathrm{Zn(s)}$ are needed to displace $6\text{ mol}$ of $\mathrm{Ag(s)}$ from $[\mathrm{Ag(CN)_2}]^-\mathrm{(aq)}$ in the cyanide process?

<details>
<summary>Show Answer & Explanation</summary>

From the balanced displacement equation:

$$
\mathrm{2[Ag(CN)_2]^-(aq) + Zn(s) \rightarrow [Zn(CN)_4]^{2-}(aq) + 2Ag(s)}
$$

$1\text{ mol}$ of $\mathrm{Zn}$ produces $2\text{ mol}$ of $\mathrm{Ag}$. Therefore, to displace $6\text{ mol}$ of $\mathrm{Ag}$, you need:

$$
n_{\mathrm{Zn}} = \frac{6}{2} = 3\text{ mol}
$$

</details>

