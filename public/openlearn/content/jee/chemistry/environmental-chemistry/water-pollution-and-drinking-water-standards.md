# Water Pollution and Drinking Water Standards

## Introduction

Every glass of tap water you drink looks clear, yet its safety depends on invisible dissolved gases, microscopic organisms, and trace ions measured in parts per million or parts per billion. Water pollution originates from human activities, and even small shifts in what is dissolved in rivers, lakes, or groundwater can determine whether aquatic ecosystems thrive or collapse, and whether drinking water protects health or causes chronic illness.

Think of a river or lake as a busy city sharing a limited supply of oxygen. Normally, enough oxygen dissolves in the water to support fish and other aquatic animals. However, when organic waste or excess nutrients enter the water, decomposer bacteria or dense plant populations multiply rapidly and consume that shared oxygen, suffocating animal life. Similarly, in drinking water, trace ions act like seasoning in food: the right tiny amount of fluoride strengthens tooth enamel, whereas slightly higher concentrations of fluoride, lead, nitrate, sulphate, or heavy metals turn a daily necessity into a health hazard.

**Prerequisites:** Before starting this lesson, you should be familiar with basic chemical formulas (such as $\text{Ca}^{2+}$, $\text{PO}_4^{3-}$, $\text{OH}^-$, $\text{F}^-$, $\text{SO}_4^{2-}$, and $\text{NO}_3^-$) and the idea of solution concentration expressed in parts per million ($\text{ppm}$), parts per billion ($\text{ppb}$), and milligrams per cubic decimetre ($\text{mg dm}^{-3}$).

---

## Causes of Water Pollution

Water pollution originates from human activities and is grouped into three major categories: **pathogens**, **organic wastes**, and **chemical pollutants**.

### Pathogens

**Pathogens** are disease-causing agents, and they are the **most serious water pollutants**. Unlike chemical contaminants that may take years to cause chronic harm, pathogens in contaminated water can cause immediate infectious diseases when ingested.

### Organic Wastes, Dissolved Oxygen (DO), and BOD

Organic matter such as leaves, grass, trash, and similar debris pollutes water as a consequence of surface runoff. Once this organic matter enters a water body, a large population of bacteria decomposes it. Because these bacteria use aerobic respiration, they consume the **dissolved oxygen (DO)** present in the water.

The concentration of dissolved oxygen is critical for aquatic life:

- **Cold water DO:** In cold water, dissolved oxygen can reach a concentration up to **$10\text{ ppm}$** (parts per million).
- **Fish growth threshold:** If the concentration of dissolved oxygen falls **below $6\text{ ppm}$**, the growth of fish gets inhibited.

To measure how heavily a water sample is loaded with biodegradable organic waste, environmental chemists use **Biochemical Oxygen Demand (BOD)**. Intuitively, BOD tells you how much oxygen bacteria will "steal" from the water to clean up the organic trash inside it the dirtier the water, the higher the oxygen demand.

**Definition:** **Biochemical Oxygen Demand (BOD)** is the amount of oxygen required by bacteria to break down the organic matter present in a certain volume of a sample of water.

```mermaid
flowchart LR
    A["Organic waste runoff (leaves, grass, trash)"] --> B["Bacterial population multiplies"]
    B --> C["Bacteria consume Dissolved Oxygen (DO)"]
    C --> D["High BOD (>= 17 ppm) & Low DO (< 6 ppm)"]
    D --> E["Fish growth inhibited / aquatic life harmed"]
```

Based on BOD values, water quality is classified as follows:

| Water Quality Category | BOD Value | Interpretation |
| :--- | :--- | :--- |
| Clean water | $< 5\text{ ppm}$ | Little biodegradable organic matter; DO remains healthy |
| Highly polluted water | $\ge 17\text{ ppm}$ | Heavy organic load; severe oxygen depletion risk |

### Chemical Pollutants and Eutrophication

**Chemical pollutants** include water-soluble inorganic chemicals such as **heavy metals** for example, **cadmium ($\text{Cd}$)**, **mercury ($\text{Hg}$)**, and **nickel ($\text{Ni}$)** which constitute an important class of water pollutants.

![Diagram illustrating the process of eutrophication in a water body](assets/eutrophication-scheme.webp)
*Figure: Scheme of eutrophication showing how nutrient enrichment leads to dense plant/algal growth, oxygen depletion, and loss of animal life.*

Another major consequence of chemical and nutrient runoff into water bodies is **eutrophication**. Intuitively, adding excess nutrients to a lake acts like over-fertilizing a garden: plants and algae grow out of control on the surface, and when they die and decay, oxygen is stripped from the water below.

**Definition:** **Eutrophication** is the process in which nutrient-enriched water bodies support a dense plant population, which kills animal life by depriving it of oxygen and results in a subsequent loss of biodiversity.

---

## International Standards for Drinking Water

To ensure water is safe for human consumption, international standards set strict concentration limits for key ions and metals. Notice how concentration units connect: for dilute aqueous solutions (where $1\text{ dm}^3 \approx 1\text{ kg}$), $1\text{ ppm}$ corresponds to $1\text{ mg dm}^{-3}$, while $1\text{ ppb}$ is a thousand times smaller ($1\text{ ppm} = 1000\text{ ppb}$).

### Fluoride ($\text{F}^-$)

Fluoride is a classic example where both deficiency and excess cause health problems:

- **Deficiency and optimal level:** A deficiency of fluoride ions in drinking water causes diseases such as **tooth decay**. Therefore, soluble fluoride is often added to drinking water to bring its concentration up to **$1\text{ ppm}$** (or **$1\text{ mg dm}^{-3}$**).
- **Moderate excess ($> 2\text{ ppm}$):** A fluoride ion concentration above $2\text{ ppm}$ causes **brown mottling of teeth**.
- **High excess ($> 10\text{ ppm}$):** Excess fluoride over $10\text{ ppm}$ causes **harmful effects to bones and teeth**.

Why does $1\text{ ppm}$ of fluoride protect teeth? Tooth enamel consists of **hydroxyapatite**, which has the formula $[3(\text{Ca}_3(\text{PO}_4)_2.\text{Ca(OH)}_2]$. Fluoride ions convert hydroxyapatite on the surface of teeth into **fluorapatite**, $[3(\text{Ca}_3(\text{PO}_4)_2.\text{CaF}_2]$, which is much harder and more resistant to decay.

### Conversion of Hydroxyapatite to Fluorapatite

Let us write out the chemical change when $\text{F}^-$ ions replace $\text{OH}^-$ ions in tooth enamel:

$$
[3(\text{Ca}_3(\text{PO}_4)_2.\text{Ca(OH)}_2] + 2\text{F}^- \longrightarrow [3(\text{Ca}_3(\text{PO}_4)_2.\text{CaF}_2] + 2\text{OH}^-
$$

Because $\text{F}^-$ ions replace the hydroxide ions in the crystal lattice, the resulting fluorapatite layer is significantly harder than the original hydroxyapatite enamel.

### Lead, Sulphate, and Nitrate

Other non-metal ions and toxic metals also have strict drinking water limits:

| Ion / Element | Prescribed Upper Limit | Health Effects of Excess |
| :--- | :--- | :--- |
| **Fluoride ($\text{F}^-$)** | $1\text{ ppm}$ ($1\text{ mg dm}^{-3}$) optimal; $> 2\text{ ppm}$ unsafe | $< 1\text{ ppm}$: tooth decay; $> 2\text{ ppm}$: brown mottling of teeth; $> 10\text{ ppm}$: harms bones and teeth |
| **Lead ($\text{Pb}$)** | About $50\text{ ppb}$ | Damages kidney, liver, reproductive system, etc. |
| **Sulphate ($\text{SO}_4^{2-}$)** | $500\text{ ppm}$ | $> 500\text{ ppm}$ causes laxative effect (harmless at moderate levels) |
| **Nitrate ($\text{NO}_3^-$)** | $50\text{ ppm}$ | Excess causes methemoglobinemia ('blue baby' syndrome) |

### Maximum Prescribed Concentration of Some Metals in Drinking Water

Trace metals are regulated tightly in drinking water because even milligram-per-litre quantities can be toxic or degrade water quality.

| Metal | Maximum Concentration ($\text{ppm}$ or $\text{mg dm}^{-3}$) |
| :--- | :--- |
| **$\text{Fe}$ (Iron)** | $0.2$ |
| **$\text{Mn}$ (Manganese)** | $0.05$ |
| **$\text{Al}$ (Aluminium)** | $0.2$ |
| **$\text{Cu}$ (Copper)** | $3.0$ |
| **$\text{Zn}$ (Zinc)** | $5.0$ |
| **$\text{Cd}$ (Cadmium)** | $0.005$ |

Notice that **cadmium ($\text{Cd}$)** has the lowest prescribed limit in this table ($0.005\text{ ppm}$), reflecting its high toxicity as a heavy metal, whereas essential trace elements like **zinc ($\text{Zn}$)** and **copper ($\text{Cu}$)** have higher permissible limits ($5.0\text{ ppm}$ and $3.0\text{ ppm}$, respectively).

---

## Progressive Worked Examples

### Example 1: Assessing River Water Quality from DO and BOD

Two water samples are collected from different stretches of a river:
- **Sample X:** $\text{DO} = 8.5\text{ ppm}$, $\text{BOD} = 3.2\text{ ppm}$
- **Sample Y:** $\text{DO} = 4.2\text{ ppm}$, $\text{BOD} = 21.0\text{ ppm}$

Classify each sample as clean or polluted and explain the impact on fish life.

**Idea / Strategy:** Compare the given BOD values against the clean-water threshold ($< 5\text{ ppm}$) and highly polluted threshold ($\ge 17\text{ ppm}$), and compare the DO values against the fish-growth threshold ($6\text{ ppm}$).

1. **Evaluate Sample X:**
   - The BOD is $3.2\text{ ppm}$, which is less than $5\text{ ppm}$. Therefore, **Sample X is clean water**.
   - The DO is $8.5\text{ ppm}$, which is well above $6\text{ ppm}$ (and within the cold-water maximum of $10\text{ ppm}$). Fish growth is healthy and not inhibited.

2. **Evaluate Sample Y:**
   - The BOD is $21.0\text{ ppm}$, which is greater than or equal to $17\text{ ppm}$. Therefore, **Sample Y is highly polluted water** containing a large amount of organic waste.
   - The DO is $4.2\text{ ppm}$, which is below $6\text{ ppm}$. Because dissolved oxygen is below the $6\text{ ppm}$ threshold, **the growth of fish gets inhibited**.

---

### Example 2: Unit Conversions in Drinking Water Standards

A municipal water test reports that a sample contains $0.045\text{ mg dm}^{-3}$ of lead ($\text{Pb}$) and $1.5\text{ mg dm}^{-3}$ of fluoride ($\text{F}^-$). Check whether each concentration is within the prescribed drinking water limits.

**Idea / Strategy:** Convert $\text{mg dm}^{-3}$ to $\text{ppm}$ using $1\text{ mg dm}^{-3} = 1\text{ ppm}$, and convert $\text{ppm}$ to $\text{ppb}$ using $1\text{ ppm} = 1000\text{ ppb}$ so we can compare directly with the lead limit ($50\text{ ppb}$) and fluoride thresholds.

1. **Check Lead ($\text{Pb}$):**
   - Since $1\text{ mg dm}^{-3} = 1\text{ ppm}$, the lead concentration is:

$$
0.045\text{ mg dm}^{-3} = 0.045\text{ ppm}
$$

   - Convert $\text{ppm}$ to $\text{ppb}$ by multiplying by $1000$:

$$
0.045\text{ ppm} \times 1000 = 45\text{ ppb}
$$

   - Compare with the prescribed upper limit of $50\text{ ppb}$: since $45\text{ ppb} < 50\text{ ppb}$, **lead is within the prescribed upper limit**.

2. **Check Fluoride ($\text{F}^-$):**
   - Convert to $\text{ppm}$:

$$
1.5\text{ mg dm}^{-3} = 1.5\text{ ppm}
$$

   - Compare with fluoride thresholds: $1.5\text{ ppm}$ is slightly above the $1\text{ ppm}$ target added to prevent tooth decay, but it is still **below $2\text{ ppm}$**, so it will not cause brown mottling of teeth.

---

### Example 3: Screening a Multi-Ion Drinking Water Sample

A groundwater sample from an agricultural-industrial area gives the following test results:
- Nitrate ($\text{NO}_3^-$): $65\text{ ppm}$
- Sulphate ($\text{SO}_4^{2-}$): $420\text{ ppm}$
- Iron ($\text{Fe}$): $0.15\text{ ppm}$
- Cadmium ($\text{Cd}$): $0.012\text{ ppm}$

Identify which pollutants exceed international drinking water standards and state the health or environmental concern associated with each violation.

**Idea / Strategy:** Compare every measured value one by one against the International Standards for Drinking Water and the maximum prescribed metal concentrations table.

1. **Nitrate ($\text{NO}_3^-$):** Measured $= 65\text{ ppm}$; maximum limit $= 50\text{ ppm}$. Since $65\text{ ppm} > 50\text{ ppm}$, nitrate **exceeds** the limit. Excess nitrate causes **methemoglobinemia ('blue baby' syndrome)**.
2. **Sulphate ($\text{SO}_4^{2-}$):** Measured $= 420\text{ ppm}$; threshold for laxative effect $= 500\text{ ppm}$. Since $420\text{ ppm} < 500\text{ ppm}$, sulphate is **within** the harmless moderate range.
3. **Iron ($\text{Fe}$):** Measured $= 0.15\text{ ppm}$; maximum prescribed concentration $= 0.2\text{ ppm}$. Since $0.15\text{ ppm} < 0.2\text{ ppm}$, iron is **within** the limit.
4. **Cadmium ($\text{Cd}$):** Measured $= 0.012\text{ ppm}$; maximum prescribed concentration $= 0.005\text{ ppm}$. Since $0.012\text{ ppm} > 0.005\text{ ppm}$, cadmium **exceeds** the limit (it is more than twice the allowed maximum) and is a toxic heavy metal pollutant.

**Conclusion:** The sample is unsafe to drink due to excess **nitrate** and **cadmium**.

---

## Quick Formula Summary

| Quantity | Formula / Threshold | Meaning / Units |
| :--- | :--- | :--- |
| **Unit Equivalence** | $1\text{ ppm} = 1\text{ mg dm}^{-3} = 1000\text{ ppb}$ | Concentration conversion for dilute water samples |
| **Cold Water DO** | $\text{DO} \le 10\text{ ppm}$ | Maximum dissolved oxygen in cold water ($\text{ppm}$) |
| **Fish Growth DO Limit** | $\text{DO} < 6\text{ ppm}$ | Threshold below which fish growth is inhibited ($\text{ppm}$) |
| **Clean Water BOD** | $\text{BOD} < 5\text{ ppm}$ | Low organic waste load ($\text{ppm}$ of $\text{O}_2$) |
| **Highly Polluted BOD** | $\text{BOD} \ge 17\text{ ppm}$ | Heavy organic waste load ($\text{ppm}$ of $\text{O}_2$) |
| **Enamel Hardening** | $[3(\text{Ca}_3(\text{PO}_4)_2.\text{Ca(OH)}_2] \xrightarrow{\text{F}^-} [3(\text{Ca}_3(\text{PO}_4)_2.\text{CaF}_2]$ | Hydroxyapatite converted to harder fluorapatite |

---

## Common Mistakes and JEE Traps

1. **Confusing $\text{ppm}$ and $\text{ppb}$ for Lead ($\text{Pb}$):**
   - **Wrong:** Treating the upper limit of lead as $50\text{ ppm}$.
   - **Right:** The prescribed upper limit of lead in drinking water is **$50\text{ ppb}$** ($0.05\text{ ppm}$), whereas the maximum limit of **nitrate** is **$50\text{ ppm}$**. Mixing up $\text{ppb}$ and $\text{ppm}$ is a classic exam trap!

2. **Reversing the BOD and DO relationship:**
   - **Wrong:** Thinking that clean water has a high BOD value because it has plenty of oxygen.
   - **Right:** **DO** is the oxygen *available* in water (high in clean cold water, up to $10\text{ ppm}$), whereas **BOD** is the oxygen *demanded* by bacteria to break down waste (low in clean water, $< 5\text{ ppm}$, and high in polluted water, $\ge 17\text{ ppm}$).

3. **Mixing up Fluoride concentration effects:**
   - **Wrong:** Assuming any fluoride above $1\text{ ppm}$ immediately harms bones, or forgetting the $2\text{ ppm}$ threshold.
   - **Right:** Up to **$1\text{ ppm}$** prevents tooth decay; **$> 2\text{ ppm}$** causes brown mottling of teeth; **$> 10\text{ ppm}$** causes harmful effects to bones and teeth.

4. **Confusing Aluminium ($\text{Al}$) / Iron ($\text{Fe}$) with Copper ($\text{Cu}$) / Zinc ($\text{Zn}$) limits:**
   - **Wrong:** Assuming all metals in the drinking water table have limits below $1\text{ ppm}$.
   - **Right:** While $\text{Fe}$ ($0.2\text{ ppm}$), $\text{Al}$ ($0.2\text{ ppm}$), $\text{Mn}$ ($0.05\text{ ppm}$), and $\text{Cd}$ ($0.005\text{ ppm}$) are well below $1\text{ ppm}$, **$\text{Cu}$ ($3.0\text{ ppm}$)** and **$\text{Zn}$ ($5.0\text{ ppm}$)** have limits greater than $1\text{ ppm}$.

---

## Quick Check (Try It Yourself)

1. A river water sample has a BOD of $19\text{ ppm}$ and a dissolved oxygen concentration of $4.8\text{ ppm}$. What does this indicate about the water quality and aquatic life?

<details>
<summary>Show Answer & Explanation</summary>

The water is **highly polluted** because its BOD ($19\text{ ppm}$) is greater than or equal to $17\text{ ppm}$. In addition, because the dissolved oxygen concentration ($4.8\text{ ppm}$) is below $6\text{ ppm}$, **the growth of fish gets inhibited**.

</details>

2. Explain why adding $1\text{ ppm}$ of soluble fluoride to drinking water helps prevent tooth decay, and state what happens if the fluoride concentration exceeds $2\text{ ppm}$ and $10\text{ ppm}$.

<details>
<summary>Show Answer & Explanation</summary>

At up to $1\text{ ppm}$ ($1\text{ mg dm}^{-3}$), $\text{F}^-$ ions convert tooth enamel hydroxyapatite, $[3(\text{Ca}_3(\text{PO}_4)_2.\text{Ca(OH)}_2]$, into much harder fluorapatite, $[3(\text{Ca}_3(\text{PO}_4)_2.\text{CaF}_2]$, protecting against tooth decay. Above $2\text{ ppm}$, fluoride causes **brown mottling of teeth**, and above $10\text{ ppm}$, it causes **harmful effects to bones and teeth**.

</details>

3. Match the following drinking water pollutants with their maximum prescribed limits and excess health effects: (a) Nitrate, (b) Sulphate, (c) Lead, (d) Cadmium.

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Nitrate:** Maximum limit is $50\text{ ppm}$; excess causes **methemoglobinemia ('blue baby' syndrome)**.
- **(b) Sulphate:** Above $500\text{ ppm}$ causes a **laxative effect** (harmless at moderate levels).
- **(c) Lead:** Prescribed upper limit is about $50\text{ ppb}$; excess damages the **kidney, liver, and reproductive system**.
- **(d) Cadmium:** Maximum prescribed concentration is $0.005\text{ ppm}$ ($0.005\text{ mg dm}^{-3}$); it is a toxic heavy metal pollutant.

</details>

