## Introduction

Look around your room: the foil wrapping a chocolate bar, the lightweight frame of a bicycle or laptop, the galvanized iron railing outside, and the outer casing of a dry-cell battery all rely on two workhorse metals **aluminium** ($\mathrm{Al}$) and **zinc** ($\mathrm{Zn}$). Neither metal is found lying around in pure metallic form in the Earth's crust. Instead, they are locked inside rocky minerals mixed with clay, sand, and iron oxides.

Think of extracting a metal like baking a cake in reverse or more accurately, like separating gold dust from mud and then unlocking a chemical safe. First, you wash away the obvious dirt (**concentration**). Next, you convert the mineral into a clean oxide (**calcination** or **roasting**). Then, you break the strong chemical bond holding the metal to oxygen (**reduction**) either by blasting it with carbon at intense heat (for zinc) or by passing a powerful electric current through a molten bath (for aluminium). Finally, you polish the metal to near-perfection (**electrolytic refining**).

Before diving in, it helps to know three basic ideas:
1. **Oxidation and reduction**: Reduction means a metal ion gains electrons to become a neutral metal atom (for example, $\mathrm{Al^{3+} + 3e^- \rightarrow Al}$).
2. **Electrolysis**: Using direct electric current to drive a non-spontaneous chemical reaction in a molten salt or aqueous solution.
3. **Reactivity series**: Aluminium is highly electropositive (very reactive), so carbon cannot easily pull oxygen away from $\mathrm{Al_2O_3}$ at normal furnace temperatures hence it needs electrolysis. Zinc is less electropositive, so carbon can reduce $\mathrm{ZnO}$ at high temperature.

---

## Overview of Aluminium vs. Zinc Extraction

Because aluminium and zinc sit at different positions in the reactivity series, their extraction pathways diverge at the reduction step.

```mermaid
flowchart TD
    A["Bauxite Ore: AlO_x(OH)_(3-2x)"] --> B["Step 1: Concentration (Baeyer's / Hall's / Serpeck's)"]
    B --> C["Step 2: Calcination at 1500°C -> Al2O3"]
    C --> D["Step 3: Hall-Heroult Electrolytic Reduction (950°C) -> 99.8% Al"]
    D --> E["Step 4: Hoop's Electrolytic Refining -> 99.98% Al"]

    F["Zinc Ore: ZnS or ZnCO3"] --> G["Step 1: Froth Floatation (for ZnS)"]
    G --> H["Step 2: Roasting (ZnS, 700°C) / Calcination (ZnCO3) -> ZnO"]
    H --> I["Step 3: Vertical Retort Carbon Reduction (1673 K) -> Zinc Spelter"]
    I --> J["Step 4: Electrolytic Refining -> 99.95% Zn"]
```

---

## Extraction of Aluminium

The principal ore of aluminium is **bauxite**, which has the general formula $\mathrm{AlO_x(OH)_{3-2x}}$ where $0 < x < 1$ (often written in hydrated oxide form as $\mathrm{Al_2O_3.2H_2O}$ or $\mathrm{Al_2O_3.xH_2O}$). Raw bauxite usually contains impurities such as silica ($\mathrm{SiO_2}$), iron oxides ($\mathrm{Fe_2O_3}$), and titanium oxide ($\mathrm{TiO_2}$). Depending on which impurity dominates, bauxite is classified as **red bauxite** (rich in $\mathrm{Fe_2O_3}$) or **white bauxite** (rich in $\mathrm{SiO_2}$).

### Step 1: Concentration of Bauxite Ore (Leaching)

Why can't we just melt raw bauxite and electrolyse it directly? Because any iron or silicon impurities would get reduced alongside aluminium, ruining the metal's properties. Instead, we use **chemical leaching** to dissolve only the aluminium compound (or convert it selectively) and leave the impurities behind. There are three industrial methods.

#### Baeyer's Process (Red Bauxite)

Baeyer's process is used for **red bauxite**, where the main impurity is iron oxide ($\mathrm{Fe_2O_3}$). Aluminium oxide is amphoteric (it reacts with strong bases), whereas basic $\mathrm{Fe_2O_3}$ does not dissolve in $\mathrm{NaOH}$.

![Flow diagram of the Bayer process for purifying bauxite into alumina](assets/bayer-process.webp)
*Figure: Schematic overview of the Bayer process for concentrating red bauxite into pure alumina.*

1. **Digestion**: Powdered bauxite is heated with a concentrated solution of $\mathrm{NaOH}$ at $473\text{--}523\text{ K}$ and $35\text{--}36\text{ bar}$ pressure. Alumina dissolves as soluble sodium aluminate, while $\mathrm{SiO_2}$ also dissolves as sodium silicate, leaving iron and titanium oxides behind as undissolved residue:

$$
\mathrm{Al_2O_3(s) + 2NaOH(aq) + 3H_2O(l) \rightarrow 2Na[Al(OH)_4](aq)}
$$

2. **Neutralisation and Seeding**: The clear sodium aluminate solution is neutralised by passing $\mathrm{CO_2}$ gas. To speed up precipitation, a small amount of freshly prepared hydrated alumina is added a technique called **seeding** (like dropping a tiny crystal into a supersaturated sugar syrup to start rock-candy growth):

$$
\mathrm{2Na[Al(OH)_4](aq) + 2CO_2(g) \rightarrow Al_2O_3.xH_2O(s) + 2NaHCO_3(aq)}
$$

3. **Filtration and Heating**: Sodium silicate stays dissolved in the solution. The precipitated hydrated alumina is filtered, dried, and heated at $1470\text{ K}$ to drive off water and recover pure alumina:

$$
\mathrm{Al_2O_3.xH_2O(s) \xrightarrow{1470\text{ K}} Al_2O_3(s) + xH_2O(g)}
$$

#### Hall's Process (Red Bauxite)

Hall's process is an alternative dry-fusion route for **red bauxite**:

1. Bauxite ore is fused with sodium carbonate ($\mathrm{Na_2CO_3}$) to form soluble sodium meta-aluminate ($\mathrm{NaAlO_2}$), which is extracted with water to form a clear solution.
2. The solution is warmed to $50\text{--}60^\circ\text{C}$ while $\mathrm{CO_2}$ gas is circulated through it, precipitating aluminium hydroxide and regenerating $\mathrm{Na_2CO_3}$:

$$
\mathrm{2NaAlO_2(aq) + 3H_2O(l) + CO_2(g) \xrightarrow{50\text{--}60^\circ\text{C}} 2Al(OH)_3(s) + Na_2CO_3(aq)}
$$

#### Serpeck's Process (White Bauxite)

When the ore is **white bauxite** (where the main impurity is silica, $\mathrm{SiO_2}$), dissolving in $\mathrm{NaOH}$ would wastefully dissolve large amounts of $\mathrm{SiO_2}$ as well. Serpeck's process solves this using nitrogen and coke at very high temperature:

1. Bauxite ore, coke ($\mathrm{C}$), and nitrogen ($\mathrm{N_2}$) are heated at $1800^\circ\text{C}$ to form aluminium nitride ($\mathrm{AlN}$), which is then hydrolysed with water to precipitate $\mathrm{Al(OH)_3}$ and evolve useful ammonia gas ($\mathrm{NH_3}$):

$$
\mathrm{Al_2O_3 + 3C + N_2 \xrightarrow{1800^\circ\text{C}} 2AlN + 3CO}
$$

$$
\mathrm{AlN + 3H_2O \rightarrow Al(OH)_3\downarrow + NH_3\uparrow}
$$

2. Simultaneously, the silica gangue is reduced by carbon and removed:

$$
\mathrm{C + SiO_2\text{ (gangue)} \rightarrow CO_2 + Si}
$$

| Process | Type of Bauxite | Main Impurity | Key Reagent(s) | Temperature / Pressure | Key By-product / Feature |
|---|---|---|---|---|---|
| Baeyer's | Red bauxite | $\mathrm{Fe_2O_3}$ | Conc. $\mathrm{NaOH}$, then $\mathrm{CO_2}$ | $473\text{--}523\text{ K}$, $35\text{--}36\text{ bar}$; $1470\text{ K}$ | Uses seeding; $\mathrm{SiO_2}$ stays as silicate |
| Hall's | Red bauxite | $\mathrm{Fe_2O_3}$ | Fused $\mathrm{Na_2CO_3}$, then $\mathrm{CO_2}$ | $50\text{--}60^\circ\text{C}$ during $\mathrm{CO_2}$ | Regenerates $\mathrm{Na_2CO_3}$ |
| Serpeck's | White bauxite | $\mathrm{SiO_2}$ | Coke ($\mathrm{C}$) + $\mathrm{N_2}$, then $\mathrm{H_2O}$ | $1800^\circ\text{C}$ | Evolves useful $\mathrm{NH_3}$ gas |

---

### Step 2: Calcination

The aluminium hydroxide ($\mathrm{Al(OH)_3}$) obtained from Hall's or Serpeck's process (or hydrated alumina from Baeyer's process) is strongly heated (**calcined**) at $1500^\circ\text{C}$ in the absence of air to convert it into pure, anhydrous alumina ($\mathrm{Al_2O_3}$):

$$
\mathrm{2Al(OH)_3(s) \xrightarrow{1500^\circ\text{C}} Al_2O_3(s) + 3H_2O(g)}
$$

---

### Step 3: Electrolytic Reduction (Hall-Héroult Process)

Pure $\mathrm{Al_2O_3}$ has two major problems for electrolysis: an extremely high melting point (over $2000^\circ\text{C}$) and poor electrical conductivity when molten. To solve this, purified $\mathrm{Al_2O_3}$ is dissolved in a molten mixture of **cryolite** ($\mathrm{Na_3AlF_6}$) and **fluorspar** ($\mathrm{CaF_2}$):

![Schematic diagram of a Hall-Heroult electrolytic cell for aluminium extraction](assets/hall-heroult-cell.webp)
*Figure: Hall-Heroult electrolytic cell showing the carbon-lined cathode, graphite anodes, molten cryolite-alumina bath, and molten aluminium pool.*

- **$\mathrm{Na_3AlF_6}$ and $\mathrm{CaF_2}$** lower the melting point of the mixture (allowing operation at $950^\circ\text{C}$) and increase electrical conductivity.
- **$\mathrm{CaF_2}$** specifically decreases the viscosity of the molten electrolyte so ions move more freely.

The electrolysis is carried out at $950^\circ\text{C}$ in a **steel vessel with a carbon lining** acting as the **cathode**, while **graphite rods** dip into the melt as the **anode**.

**Electrode reactions:**

At the **cathode** (reduction):

$$
\mathrm{Al^{3+}(\text{melt}) + 3e^- \rightarrow Al(l)}
$$

At the **anode** (oxidation): Oxygen liberated at the anode reacts immediately with the carbon of the graphite rods to form $\mathrm{CO}$ and $\mathrm{CO_2}$:

$$
\mathrm{C(s) + O^{2-}(\text{melt}) \rightarrow CO(g) + 2e^-}
$$

$$
\mathrm{C(s) + 2O^{2-}(\text{melt}) \rightarrow CO_2(g) + 4e^-}
$$

Combining the stoichiometry gives the **overall cell reaction**:

$$
\mathrm{2Al_2O_3 + 3C \rightarrow 4Al + 3CO_2}
$$

Because the anode literally burns away as $\mathrm{CO}$ and $\mathrm{CO_2}$, **about $0.5\text{ kg}$ of carbon anode is consumed for every $1\text{ kg}$ of aluminium produced**, so the graphite anodes must be replaced periodically. The molten aluminium collects at the bottom and is about **$99.8\%$ pure**.

---

### Step 4: Electrolytic Refining (Hoop's Process)

To upgrade $99.8\%$ aluminium to **$99.98\%$ pure aluminium**, **Hoop's process** is used. Unlike ordinary cells, no solid metal electrodes dip into the active interface instead, three molten layers of different densities stack inside an **iron vessel lined with carbon**:

1. **Bottom layer (Anode)**: Molten impure aluminium (heaviest).
2. **Middle layer (Electrolyte)**: A molten mixture of fluorides (intermediate density).
3. **Top layer (Cathode)**: Molten pure aluminium (lightest), from which pure $\mathrm{Al}$ is drawn off via a tapping hole.

**Carbon dust** is sprayed over the top molten aluminium layer for two practical reasons: it prevents heat loss from the hot bath, and it minimises the blinding metallic lustre (glaze) that is harmful to workers' eyes.

---

### Uses of Aluminium

1. **Packaging**: Aluminium foils are used as wrappers for chocolates and food items.
2. **Coatings**: Fine aluminium dust is used in paints and lacquers.
3. **Thermite reduction**: Because $\mathrm{Al}$ is highly reactive and has a strong affinity for oxygen, it reduces high-melting metal oxides such as chromium and manganese oxides ($\mathrm{Cr_2O_3 + 2Al \rightarrow 2Cr + Al_2O_3}$; $\mathrm{3Mn_3O_4 + 8Al \rightarrow 9Mn + 4Al_2O_3}$).
4. **Electrical conductors**: Aluminium wires are widely used for electrical transmission.
5. **Lightweight alloys**: Alloys containing aluminium are light and strong, making them valuable in structural and transport applications.

---

## Extraction of Zinc

### Important Minerals of Zinc

Zinc occurs in nature primarily as sulphide, oxide, and carbonate ores:

| Mineral Name | Chemical Formula | Ore Type |
|---|---|---|
| Zinc blende (Black jack / Sphalerite) | $\mathrm{ZnS}$ | Sulphide ore |
| Zincite (Philosopher's wool) | $\mathrm{ZnO}$ | Oxide ore |
| Calamine | $\mathrm{ZnCO_3}$ | Carbonate ore |

---

### Step 1: Concentration by Froth Floatation

Low-grade sulphide ore (**zinc blende**, $\mathrm{ZnS}$) is concentrated by the **froth floatation** method. This relies on differential wettability: the sulphide ore particles are preferentially wetted by oil, whereas the earthy gangue particles are preferentially wetted by water.

- **Frothers** (such as pine oil or camphor oil) create a stable froth that rises to the top.
- **Froth stabilisers** (aniline and cresol) keep the froth stable for a longer time.
- **Collectors** (pine oil, fatty acids, or potassium/sodium ethyl xanthate) attach to $\mathrm{ZnS}$ particles, making them water-repellent so they enter the froth.
- **Activating and depressing agents**: When galena ($\mathrm{PbS}$) occurs mixed with $\mathrm{ZnS}$ and $\mathrm{FeS_2}$, $\mathrm{NaCN}$ and $\mathrm{Na_2CO_3}$ act as **depressants** for $\mathrm{ZnS}$ and $\mathrm{FeS_2}$ so $\mathrm{PbS}$ floats first. Adding $\mathrm{CuSO_4}$ (**activator**) then activates $\mathrm{ZnS}$ so it floats into the froth.

---

### Step 2: Conversion to Zinc Oxide (Roasting and Calcination)

Before reduction, both sulphide and carbonate ores are converted into zinc oxide ($\mathrm{ZnO}$):

- **Roasting of $\mathrm{ZnS}$**: Concentrated zinc blende is heated in excess air at $700^\circ\text{C}$, producing a mixture of $\mathrm{ZnO}$ (with $\mathrm{SO_2}$ gas) and $\mathrm{ZnSO_4}$:

$$
\mathrm{2ZnS + 3O_2 \xrightarrow{700^\circ\text{C}} 2ZnO + 2SO_2\uparrow}
$$

$$
\mathrm{ZnS + 2O_2 \xrightarrow{700^\circ\text{C}} ZnSO_4}
$$

- **Calcination of $\mathrm{ZnCO_3}$**: Calamine ($\mathrm{ZnCO_3}$) is heated in the absence of air to expel $\mathrm{CO_2}$:

$$
\mathrm{ZnCO_3 \xrightarrow{\text{calcination}} ZnO + CO_2\uparrow}
$$

---

### Step 3: Carbon Reduction (Vertical Retort Process)

Zinc oxide is reduced using coke ($\mathrm{C}$) at a higher temperature than copper reduction. To ensure good contact and heat transfer, $\mathrm{ZnO}$ is mixed with coke and clay and pressed into **briquettes**, then heated in a **vertical retort** at $1673\text{ K}$:

![Diagram of the vertical retort process for reducing zinc oxide to zinc](assets/zinc-vertical-retort.webp)
*Figure: Vertical retort furnace for the carbon reduction of zinc oxide briquettes and condensation of zinc vapour.*

$$
\mathrm{ZnO + C\text{ (coke)} \xrightarrow{1673\text{ K}} Zn + CO}
$$

At $1673\text{ K}$, zinc is produced as a vapour and distilled off into a condenser. It is collected by **rapid chilling** (to prevent re-oxidation) to give solid crude zinc called **zinc spelter**.

---

### Step 4: Electrolytic Refining of Zinc

Zinc spelter is purified to **$99.95\%$ pure zinc** by electrolysis:

- **Anode**: Impure zinc
- **Cathode**: Thin aluminium ($\mathrm{Al}$) rod
- **Electrolyte**: Aqueous solution of $\mathrm{ZnSO_4}$ + dilute $\mathrm{H_2SO_4}$

During electrolysis, pure zinc deposits onto the $\mathrm{Al}$-rod cathode. It is scraped off and melted to obtain $99.95\%$ pure zinc.

---

### Uses of Zinc

1. **Alloys**: Used to make **brass** ($\mathrm{Cu}\ 60\%, \mathrm{Zn}\ 40\%$), **German silver** ($\mathrm{Cu}\ 25\text{--}30\%, \mathrm{Zn}\ 25\text{--}30\%, \mathrm{Ni}\ 40\text{--}50\%$), and **electron** alloy (an alloy of $\mathrm{Mg}$ with smaller amounts of $\mathrm{Al, Y, Ag, Gd, Zn}$).
2. **Cyanide process**: Used to displace silver and gold from their soluble dicyano complexes:

$$
\mathrm{2[M(CN)_2]^-(aq) + Zn(s) \rightarrow [Zn(CN)_4]^{2-}(aq) + 2M(s)\quad (M = Ag\text{ or }Au)}
$$

3. **Batteries and dry cells**: Used in large quantities to make the cathode container in dry cells and batteries.
4. **Reducing agents**: $\mathrm{Zn\text{-}Cu}$ couple, $\mathrm{Zn\text{-}Hg}$ (zinc amalgam), and zinc dust act as reducing agents in organic reactions, and zinc dust is used in the manufacture of dye-stuffs and paints.
5. **Galvanization**: A large amount of zinc is coated onto iron articles to protect them from rusting.

---

## Progressive Worked Examples

### Example 1: Choosing the Right Concentration Process for Bauxite

A mineral sample of bauxite contains silica ($\mathrm{SiO_2}$) as the major impurity and appears white, whereas a second sample from another mine is reddish-brown due to $\mathrm{Fe_2O_3}$. Which concentration process is best suited for each sample, and what useful gas is released from the white bauxite route?

**Idea / Strategy:** Match the colour/impurity of bauxite to the selective chemical leaching method alkali digestion or carbonate fusion for red bauxite ($\mathrm{Fe_2O_3}$ impurity), and high-temperature nitridation for white bauxite ($\mathrm{SiO_2}$ impurity).

1. **Reddish-brown sample ($\mathrm{Fe_2O_3}$ impurity)**: This is **red bauxite**. Use **Baeyer's process** (digestion with concentrated $\mathrm{NaOH}$ at $473\text{--}523\text{ K}$ and $35\text{--}36\text{ bar}$) or **Hall's process** (fusion with $\mathrm{Na_2CO_3}$). In both cases, amphoteric $\mathrm{Al_2O_3}$ forms soluble aluminate while basic $\mathrm{Fe_2O_3}$ remains insoluble.
2. **White sample ($\mathrm{SiO_2}$ impurity)**: This is **white bauxite**. Use **Serpeck's process**, heating the ore with coke and $\mathrm{N_2}$ at $1800^\circ\text{C}$ to form $\mathrm{AlN}$, while $\mathrm{SiO_2}$ is reduced by carbon ($\mathrm{C + SiO_2 \rightarrow CO_2 + Si}$).
3. **Useful gas evolved**: Hydrolysis of $\mathrm{AlN}$ produces $\mathrm{Al(OH)_3}$ and evolves **ammonia gas ($\mathrm{NH_3}$)**.

---

### Example 2: Carbon Anode Consumption in the Hall-Héroult Process

Suppose an electrolytic cell produces $20\text{ kg}$ of aluminium by the Hall-Héroult process. Using the industrial rule of thumb from the extraction process, estimate how much carbon anode is burnt away, and explain why the anode must be replaced periodically.

**Idea / Strategy:** Use the empirical anode consumption ratio stated for the Hall-Héroult cell and link it to the anode half-reactions.

1. **Anode reaction**: Oxygen liberated at the graphite anode oxidises carbon to $\mathrm{CO}$ and $\mathrm{CO_2}$:

$$
\mathrm{C(s) + O^{2-}(\text{melt}) \rightarrow CO(g) + 2e^-}
$$

$$
\mathrm{C(s) + 2O^{2-}(\text{melt}) \rightarrow CO_2(g) + 4e^-}
$$

2. **Empirical consumption**: About $0.5\text{ kg}$ of carbon anode is burnt away per $1\text{ kg}$ of aluminium produced.
3. **Calculation for $20\text{ kg}$ of $\mathrm{Al}$**:

$$
m_{\mathrm{C}} \approx 20\text{ kg Al} \times 0.5\text{ kg C/kg Al} = 10\text{ kg of carbon anode}
$$

4. **Operational consequence**: Because the graphite rods are continuously oxidised to $\mathrm{CO}$ and $\mathrm{CO_2}$ gas, they corrode and shrink over time, so they must be replaced periodically.

---

### Example 3: Tracing Zinc from Ore to High-Purity Metal

Trace the complete chemical and physical steps to convert a mixture of **calamine ($\mathrm{ZnCO_3}$)** and **zinc blende ($\mathrm{ZnS}$)** into $99.95\%$ pure zinc, naming the product obtained right after carbon reduction.

**Idea / Strategy:** Separate the pre-reduction steps (froth floatation + roasting for $\mathrm{ZnS}$; calcination for $\mathrm{ZnCO_3}$) that converge on $\mathrm{ZnO}$, then follow through vertical retort reduction and electrolytic refining.

1. **Concentration**: Concentrate $\mathrm{ZnS}$ using **froth floatation** (pine oil frother, collector, and stabiliser).
2. **Conversion to $\mathrm{ZnO}$**:
   - Roast $\mathrm{ZnS}$ in excess air at $700^\circ\text{C}$ to form $\mathrm{ZnO + SO_2}$ (along with some $\mathrm{ZnSO_4}$).
   - Calcine $\mathrm{ZnCO_3}$ in the absence of air to form $\mathrm{ZnO + CO_2\uparrow}$.
3. **Carbon reduction**: Mix $\mathrm{ZnO}$ with coke and clay into briquettes and heat in a **vertical retort** at $1673\text{ K}$:

$$
\mathrm{ZnO + C \xrightarrow{1673\text{ K}} Zn + CO}
$$

   Rapid chilling of the distilled zinc vapour yields **zinc spelter**.
4. **Electrolytic refining**: Use impure zinc spelter as the anode, a thin $\mathrm{Al}$-rod as the cathode, and $\mathrm{ZnSO_4 + \text{dil. } H_2SO_4}$ as the electrolyte. Scraping and melting the cathode deposit yields **$99.95\%$ pure zinc**.

---

## Quick Formula Summary

| Quantity / Step | Formula / Reaction | Meaning / Conditions |
|---|---|---|
| Bauxite ore | $\mathrm{AlO_x(OH)_{3-2x}}$ | General formula ($0 < x < 1$) |
| Baeyer's digestion | $\mathrm{Al_2O_3 + 2NaOH + 3H_2O \rightarrow 2Na[Al(OH)_4]}$ | $473\text{--}523\text{ K}$, $35\text{--}36\text{ bar}$ |
| Baeyer's calcination | $\mathrm{Al_2O_3.xH_2O \rightarrow Al_2O_3 + xH_2O}$ | $1470\text{ K}$ |
| Serpeck's leaching | $\mathrm{Al_2O_3 + 3C + N_2 \rightarrow 2AlN + 3CO}$ | $1800^\circ\text{C}$; $\mathrm{AlN + 3H_2O \rightarrow Al(OH)_3 + NH_3}$ |
| Alumina calcination | $\mathrm{2Al(OH)_3 \rightarrow Al_2O_3 + 3H_2O}$ | $1500^\circ\text{C}$ |
| Hall-Héroult overall | $\mathrm{2Al_2O_3 + 3C \rightarrow 4Al + 3CO_2}$ | $950^\circ\text{C}$ in $\mathrm{Na_3AlF_6 + CaF_2}$; $99.8\%$ pure $\mathrm{Al}$ |
| Hall-Héroult cathode | $\mathrm{Al^{3+} + 3e^- \rightarrow Al(l)}$ | Carbon-lined steel cathode |
| Hall-Héroult anode | $\mathrm{C + O^{2-} \rightarrow CO + 2e^-}$; $\mathrm{C + 2O^{2-} \rightarrow CO_2 + 4e^-}$ | $\sim 0.5\text{ kg C}$ burnt per $\text{kg Al}$ |
| Zinc blende roasting | $\mathrm{2ZnS + 3O_2 \rightarrow 2ZnO + 2SO_2}$ | $700^\circ\text{C}$ (also forms $\mathrm{ZnSO_4}$) |
| Calamine calcination | $\mathrm{ZnCO_3 \rightarrow ZnO + CO_2}$ | Absence of air |
| Zinc carbon reduction | $\mathrm{ZnO + C \rightarrow Zn + CO}$ | Vertical retort at $1673\text{ K}$; rapid chilling gives zinc spelter |

---

## Common Mistakes and JEE Traps

1. **Confusing the roles of $\mathrm{Na_3AlF_6}$ and $\mathrm{CaF_2}$ in Hall-Héroult**:
   - **Wrong:** Thinking $\mathrm{Na_3AlF_6}$ and $\mathrm{CaF_2}$ are reduced to sodium or calcium metal at the cathode.
   - **Right:** Both cryolite ($\mathrm{Na_3AlF_6}$) and fluorspar ($\mathrm{CaF_2}$) act as a molten flux to lower the melting point of $\mathrm{Al_2O_3}$ and increase conductivity, while $\mathrm{CaF_2}$ also decreases viscosity. Only $\mathrm{Al^{3+}}$ is reduced to $\mathrm{Al}$ at the cathode.

2. **Mixing up Baeyer's and Serpeck's processes**:
   - **Wrong:** Using Baeyer's process for white bauxite rich in $\mathrm{SiO_2}$, or claiming $\mathrm{NH_3}$ is evolved in Baeyer's process.
   - **Right:** Baeyer's (and Hall's) process is for **red bauxite** ($\mathrm{Fe_2O_3}$ impurity). **Serpeck's process** is for **white bauxite** ($\mathrm{SiO_2}$ impurity) and is the process that evolves $\mathrm{NH_3}$ gas.

3. **Assuming solid electrodes are used in Hoop's process**:
   - **Wrong:** Saying solid impure $\mathrm{Al}$ plates are hung in an aqueous solution during Hoop's process.
   - **Right:** In Hoop's process, **no solid electrodes are used** at the active layers three molten layers (impure $\mathrm{Al}$ at the bottom as anode, molten fluorides in the middle, and pure $\mathrm{Al}$ at the top as cathode) are separated by density, yielding $99.98\%$ pure $\mathrm{Al}$.

4. **Confusing the cathode material in electrolytic refining of zinc**:
   - **Wrong:** Assuming the cathode in zinc electro-refining is a pure zinc sheet (as in copper refining).
   - **Right:** In the electrolytic refining of zinc ($\mathrm{ZnSO_4 + \text{dil. } H_2SO_4}$ electrolyte), the cathode is a **thin aluminium ($\mathrm{Al}$) rod**, from which deposited $99.95\%$ pure zinc is scraped off and melted.

---

## Quick Check (Try It Yourself)

1. Why is **carbon dust** sprayed over the top molten pure aluminium layer in **Hoop's process**?

<details>
<summary>Show Answer & Explanation</summary>

Carbon dust is sprayed over the molten aluminium layer for two reasons:
1. To **avoid heat loss** from the molten bath.
2. To **minimise the metallic lustre (glaze)** of molten aluminium, which is harmful to workers' eyes.

</details>

2. In the froth floatation of a sulphide ore containing both $\mathrm{PbS}$ (galena) and $\mathrm{ZnS}$ (zinc blende), what is the role of $\mathrm{NaCN}$ and $\mathrm{CuSO_4}$?

<details>
<summary>Show Answer & Explanation</summary>

- **$\mathrm{NaCN}$ (with $\mathrm{Na_2CO_3}$)** acts as a **depressing agent**: it depresses the floatation property of $\mathrm{ZnS}$ (and $\mathrm{FeS_2}$) so that mainly $\mathrm{PbS}$ passes into the froth first.
- **$\mathrm{CuSO_4}$** acts as an **activating agent**: after $\mathrm{PbS}$ is collected, adding $\mathrm{CuSO_4}$ activates the floatation property of $\mathrm{ZnS}$ grains so they can be removed with the froth.

</details>

3. What is **zinc spelter**, at what temperature is it produced in the vertical retort process, and what purity is achieved after electrolytic refining?

<details>
<summary>Show Answer & Explanation</summary>

- **Zinc spelter** is the crude zinc obtained when zinc vapour from carbon reduction of $\mathrm{ZnO}$ ($\mathrm{ZnO + C \rightarrow Zn + CO}$) is distilled off and collected by **rapid chilling**.
- The vertical retort reduction is carried out at **$1673\text{ K}$** using briquettes of $\mathrm{ZnO}$, coke, and clay.
- After electrolytic refining (impure $\mathrm{Zn}$ anode, thin $\mathrm{Al}$-rod cathode, $\mathrm{ZnSO_4 + \text{dil. } H_2SO_4}$ electrolyte), zinc reaches **$99.95\%$ purity**.

</details>

