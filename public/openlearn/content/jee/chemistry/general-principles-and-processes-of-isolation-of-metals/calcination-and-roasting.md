# Conversion of Ores to Oxides by Calcination and Roasting

## Introduction

Imagine you want to bake a loaf of bread, but your flour is mixed with damp clumps and raw husks, or you are trying to cook a stew with ingredients that are still frozen solid. Before you can actually cook the final dish, you need a preparation step that drives off excess moisture and converts raw, stubborn ingredients into a form that reacts cleanly.

In **metallurgy** the scientific and technological process used to extract and isolate a metal from its ore the exact same logic applies. After an ore is mined, it goes through a sequence of major steps: crushing, dressing (concentration), **conversion of the ore into its oxide**, reduction of the oxide to the metal, and finally purification (refining). Why do metallurgists convert concentrated ores into **metal oxides** before reducing them to pure metals? Because metal oxides are much easier to reduce (using carbon, carbon monoxide, or other reducing agents) than raw carbonates, hydroxides, or sulphides.

```mermaid
flowchart LR
    A[Crushing of Ore] --> B[Concentration of Ore]
    B --> C[Conversion to Oxides]
    C --> D[Reduction to Metal]
    D --> E[Purification / Refining]
    C --> C1[Calcination: Hydroxides and Carbonates]
    C --> C2[Roasting: Sulphide Ores]
```

**Prerequisites:** Before starting this lesson, you should be familiar with basic chemical formulas of common ores (oxides, carbonates, hydroxides, and sulphides) and how to balance simple chemical equations.

## Calcination: Heating in the Absence of Air

Think of **calcination** like gently drying and baking clay pottery in a closed kiln. You apply heat to drive out trapped water or gas, without melting the solid or letting outside air react with it.

**Calcination** is a process in which a concentrated ore is heated, generally in the **absence of air**, at a temperature **below its melting point** to expel water from a hydrated oxide or carbon dioxide ($\text{CO}_2$) from a carbonate.

### Calcination of Hydrated Oxides and Hydroxides

When an ore contains water molecules locked inside its crystal structure (hydrated oxides) or hydroxide groups, heating below the melting point drives off water vapour ($\text{H}_2\text{O}$), leaving behind the anhydrous metal oxide.

For **bauxite** ($\text{Al}_2\text{O}_3.2\text{H}_2\text{O}$) and **aluminium hydroxide** ($\text{Al(OH)}_3$):

$$
\text{Al}_2\text{O}_3.2\text{H}_2\text{O} \xrightarrow{\Delta} \text{Al}_2\text{O}_3 + 2\text{H}_2\text{O}
$$

$$
2\text{Al(OH)}_3 \xrightarrow{\Delta} \text{Al}_2\text{O}_3 + 3\text{H}_2\text{O}
$$

For **limonite** ($\text{Fe}_2\text{O}_3.3\text{H}_2\text{O}$), heating expels water to give iron(III) oxide:

$$
2\text{Fe}_2\text{O}_3.3\text{H}_2\text{O} \xrightarrow{\Delta} 2\text{Fe}_2\text{O}_3 + 3\text{H}_2\text{O}
$$

### Calcination of Carbonate Ores

Carbonate ores decompose upon heating in the absence of air to form the corresponding metal oxide and carbon dioxide gas ($\text{CO}_2\uparrow$).

For **limestone** ($\text{CaCO}_3$):

$$
\text{CaCO}_3 \xrightarrow{\Delta} \text{CaO} + \text{CO}_2
$$

For **dolomite** ($\text{CaCO}_3.\text{MgCO}_3$), both carbonate components decompose together:

$$
\text{CaCO}_3.\text{MgCO}_3 \xrightarrow{\Delta} \text{CaO} + \text{MgO} + 2\text{CO}_2\uparrow
$$

For **magnesite** ($\text{MgCO}_3$):

$$
\text{MgCO}_3 \xrightarrow{\Delta} \text{MgO} + \text{CO}_2\uparrow
$$

For **calamine** ($\text{ZnCO}_3$):

$$
\text{ZnCO}_3 \xrightarrow{\Delta} \text{ZnO} + \text{CO}_2\uparrow
$$

For **siderite** ($\text{FeCO}_3$):

$$
\text{FeCO}_3 \xrightarrow{\Delta} \text{FeO} + \text{CO}_2\uparrow
$$

### Advantages of Calcination

Before we move to sulphide ores, let us summarize why calcination is so valuable in preparing carbonate and hydrated ores for reduction:

| Advantage | What Happens During Calcination | Why It Helps Extraction |
| :--- | :--- | :--- |
| Moisture removal | Trapped water and water of hydration are expelled as steam | Prevents unwanted side reactions and saves heat in the furnace |
| Organic matter destroyed | Organic impurities burn off or decompose under heat | Leaves a cleaner ore concentrate |
| Conversion to oxides | Hydroxide and carbonate ores decompose into metal oxides | Oxides are much easier to reduce to free metal |
| Porous structure | Escaping gases ($\text{H}_2\text{O}$ and $\text{CO}_2$) leave tiny pores | The ore becomes porous and easily workable for reduction |

## Roasting: Heating Sulphide Ores in Excess Air

Unlike carbonates and hydroxides, **sulphide ores** (such as zinc blende $\text{ZnS}$, galena $\text{PbS}$, and copper glance $\text{Cu}_2\text{S}$) cannot simply decompose by heat alone to give an oxide there is no oxygen in a metal sulphide! You must supply oxygen from the air.

**Roasting** is the removal of excess sulphur contained in sulphide ores by heating **in an excess of air**. In general:

$$
\text{Metal sulphides} \longrightarrow \text{Metal oxide} + \text{SO}_2
$$

### The Reverberatory Furnace and How Roasting Works

The concentrated sulphide ore is heated in a **reverberatory furnace**, **below its melting point or fusion temperature**, in the presence of an **excess of air**, with or without the addition of an external substance. Keeping the temperature below the fusion point is crucial so that the solid ore particles do not melt into a compact mass, allowing air to circulate freely around them.

![Schematic diagram of a reverberatory furnace showing the firebox, hearth, roof, and chimney](assets/reverberatory-furnace.webp)
*Figure: Schematic of a reverberatory furnace where concentrated sulphide ores are heated below their fusion temperature in an excess of air during roasting.*

### Key Roasting Reactions

Depending on the ore and temperature, roasting converts metal sulphides into metal oxides (and sometimes partially into metal sulphates) while releasing sulphur dioxide ($\text{SO}_2$).

For **zinc blende** ($\text{ZnS}$), roasting produces zinc oxide and can also form zinc sulphate:

$$
2\text{ZnS} + 3\text{O}_2 \longrightarrow 2\text{ZnO} + 2\text{SO}_2
$$

$$
\text{ZnS} + 2\text{O}_2 \longrightarrow \text{ZnSO}_4
$$

For **copper glance** ($\text{Cu}_2\text{S}$):

$$
2\text{Cu}_2\text{S} + 3\text{O}_2 \longrightarrow 2\text{Cu}_2\text{O} + 2\text{SO}_2
$$

For **iron pyrites** ($\text{FeS}_2$):

$$
4\text{FeS}_2 + 11\text{O}_2 \longrightarrow 2\text{Fe}_2\text{O}_3 + 8\text{SO}_2
$$

For **cinnabar** ($\text{HgS}$):

$$
\text{HgS} + \text{O}_2 \longrightarrow \text{HgO} + \text{SO}_2
$$

For **arsenic sulphide** ($\text{As}_2\text{S}_3$):

$$
2\text{As}_2\text{S}_3 + 9\text{O}_2 \longrightarrow 2\text{As}_2\text{O}_3 + 6\text{SO}_2
$$

For **galena** ($\text{PbS}$), roasting forms lead(II) oxide and can also form lead(II) sulphate:

$$
2\text{PbS} + 3\text{O}_2 \longrightarrow 2\text{PbO} + 2\text{SO}_2
$$

$$
\text{PbS} + 2\text{O}_2 \longrightarrow \text{PbSO}_4
$$

### Advantages of Roasting

1. **Excess sulphur is removed as a volatile oxide:** Free sulphur reacts with oxygen from air and escapes as $\text{SO}_2$ gas:

$$
\text{S} + \text{O}_2 \longrightarrow \text{SO}_2
$$

2. **Metal sulphide is converted into metal oxide:** Metal oxides are far easier to reduce to pure metals than metal sulphides.
3. **Arsenic and antimony impurities are removed as volatile oxides:** Arsenic and antimony impurities react with oxygen to form volatile $\text{As}_2\text{O}_3$ and $\text{Sb}_2\text{O}_3$, which escape as gases:

$$
\text{Sb}_4 + 3\text{O}_2 \longrightarrow 2\text{Sb}_2\text{O}_3
$$

$$
\text{As}_4 + 3\text{O}_2 \longrightarrow 2\text{As}_2\text{O}_3
$$

## Comparing Calcination and Roasting

A key distinction in metallurgy is the nature of the chemical change taking place. In **roasting**, definite chemical changes like **oxidation**, **chlorination**, etc., take place. In **calcination**, **no major chemical changes** occur only thermal expulsion of water or $\text{CO}_2$ from the ore.

| Feature | Calcination | Roasting |
| :--- | :--- | :--- |
| Air supply | Absence of air | Excess of air |
| Type of ore | Hydrated oxides, hydroxides, and carbonate ores | Sulphide ores |
| Temperature | Below melting point | Below melting point / fusion temperature |
| Furnace used | Kiln or furnace without air blast | Reverberatory furnace |
| Gas evolved | $\text{H}_2\text{O}$ (steam) or $\text{CO}_2$ | $\text{SO}_2$ (and volatile $\text{As}_2\text{O}_3$, $\text{Sb}_2\text{O}_3$) |
| Nature of change | No major chemical change (thermal decomposition/dehydration) | Definite chemical change (oxidation, chlorination, etc.) |

## Worked Examples

### Example 1: Choosing Between Calcination and Roasting

**Idea / Strategy:** Identify the chemical class of each ore (carbonate, hydrated oxide, or sulphide). Carbonates and hydrated oxides undergo calcination (absence of air), whereas sulphides undergo roasting (excess of air).

Classify the following concentrated ores according to whether they require calcination or roasting, and write the conversion reaction for each: (a) Calamine ($\text{ZnCO}_3$), (b) Zinc blende ($\text{ZnS}$), and (c) Limonite ($\text{Fe}_2\text{O}_3.3\text{H}_2\text{O}$).

**Step 1:** Analyze (a) Calamine ($\text{ZnCO}_3$).
Calamine is a carbonate ore. Heating it in the absence of air below its melting point expels $\text{CO}_2$ gas. Therefore, it undergoes **calcination**:

$$
\text{ZnCO}_3 \xrightarrow{\Delta} \text{ZnO} + \text{CO}_2\uparrow
$$

**Step 2:** Analyze (b) Zinc blende ($\text{ZnS}$).
Zinc blende is a sulphide ore. It must be heated in an excess of air in a reverberatory furnace below its melting point to remove sulphur as $\text{SO}_2$ and form the oxide. Therefore, it undergoes **roasting**:

$$
2\text{ZnS} + 3\text{O}_2 \longrightarrow 2\text{ZnO} + 2\text{SO}_2
$$

**Step 3:** Analyze (c) Limonite ($\text{Fe}_2\text{O}_3.3\text{H}_2\text{O}$).
Limonite is a hydrated oxide ore. Heating it in the absence of air expels water of hydration. Therefore, it undergoes **calcination**:

$$
2\text{Fe}_2\text{O}_3.3\text{H}_2\text{O} \xrightarrow{\Delta} 2\text{Fe}_2\text{O}_3 + 3\text{H}_2\text{O}
$$

### Example 2: Stoichiometry of Roasting Iron Pyrites

**Idea / Strategy:** Write the balanced roasting equation for iron pyrites ($\text{FeS}_2$), then use the mole ratio between $\text{FeS}_2$ and $\text{SO}_2$ to find the moles of gas evolved.

How many moles of $\text{SO}_2$ gas are produced when $2\text{ mol}$ of iron pyrites ($\text{FeS}_2$) are completely roasted in an excess of air?

**Step 1:** Write the balanced roasting reaction for iron pyrites:

$$
4\text{FeS}_2 + 11\text{O}_2 \longrightarrow 2\text{Fe}_2\text{O}_3 + 8\text{SO}_2
$$

**Step 2:** Determine the mole ratio of $\text{FeS}_2$ to $\text{SO}_2$:
From the balanced equation, $4\text{ mol}$ of $\text{FeS}_2$ produce $8\text{ mol}$ of $\text{SO}_2$.

**Step 3:** Calculate the moles of $\text{SO}_2$ from $2\text{ mol}$ of $\text{FeS}_2$:

$$
\text{Moles of } \text{SO}_2 = 2\text{ mol } \text{FeS}_2 \times \frac{8\text{ mol } \text{SO}_2}{4\text{ mol } \text{FeS}_2} = 4\text{ mol}
$$

Thus, $4\text{ mol}$ of $\text{SO}_2$ are released.

### Example 3: Mass Loss During Calcination of Dolomite

**Idea / Strategy:** Write the balanced calcination equation for dolomite ($\text{CaCO}_3.\text{MgCO}_3$), identify the gaseous product ($\text{CO}_2$), and compute the mass of $\text{CO}_2$ expelled per mole of dolomite.

Calculate the percentage loss in mass when $1\text{ mol}$ of pure dolomite ($\text{CaCO}_3.\text{MgCO}_3$) is completely calcined. (Molar masses: $\text{Ca} = 40\text{ g/mol}$, $\text{Mg} = 24\text{ g/mol}$, $\text{C} = 12\text{ g/mol}$, $\text{O} = 16\text{ g/mol}$.)

**Step 1:** Write the calcination reaction for dolomite:

$$
\text{CaCO}_3.\text{MgCO}_3 \xrightarrow{\Delta} \text{CaO} + \text{MgO} + 2\text{CO}_2\uparrow
$$

**Step 2:** Calculate the molar mass of $\text{CaCO}_3.\text{MgCO}_3$:

$$
M_{\text{CaCO}_3.\text{MgCO}_3} = (40 + 12 + 3 \times 16) + (24 + 12 + 3 \times 16) = 100 + 84 = 184\text{ g/mol}
$$

**Step 3:** Calculate the mass of $2\text{ mol}$ of $\text{CO}_2$ expelled:

$$
m_{\text{CO}_2} = 2 \times (12 + 2 \times 16) = 2 \times 44 = 88\text{ g}
$$

**Step 4:** Compute the percentage mass loss:

$$
\text{Percentage mass loss} = \frac{88}{184} \times 100\% \approx 47.83\%
$$

## Quick Formula Summary

| Process / Quantity | Formula / Reaction | Meaning / Units |
| :--- | :--- | :--- |
| Calcination (general) | $\text{Carbonate / Hydrated ore} \xrightarrow{\Delta,\text{ no air}} \text{Oxide} + \text{CO}_2\text{ or }\text{H}_2\text{O}$ | Heating below melting point in absence of air |
| Dolomite calcination | $\text{CaCO}_3.\text{MgCO}_3 \xrightarrow{\Delta} \text{CaO} + \text{MgO} + 2\text{CO}_2\uparrow$ | Expels $2\text{ mol}$ $\text{CO}_2$ per mol dolomite |
| Roasting (general) | $\text{Metal sulphide} + \text{O}_2 \longrightarrow \text{Metal oxide} + \text{SO}_2$ | Heating below fusion temperature in excess air |
| Zinc blende roasting | $2\text{ZnS} + 3\text{O}_2 \longrightarrow 2\text{ZnO} + 2\text{SO}_2$ | Primary oxide formation (also forms $\text{ZnSO}_4$) |
| Iron pyrites roasting | $4\text{FeS}_2 + 11\text{O}_2 \longrightarrow 2\text{Fe}_2\text{O}_3 + 8\text{SO}_2$ | Oxidizes $\text{FeS}_2$ to $\text{Fe}_2\text{O}_3$ and $\text{SO}_2$ |
| Impurity removal (roasting) | $\text{As}_4 + 3\text{O}_2 \longrightarrow 2\text{As}_2\text{O}_3$ | Removes As (and similarly Sb) as volatile oxides |

## Common Mistakes and JEE Traps

1. **Confusing the air requirement:**
   - **Wrong:** Heating carbonate ores in excess air during calcination, or heating sulphide ores in the absence of air during roasting.
   - **Right:** **Calcination** is carried out in the **absence of air** (the oxygen is already inside the carbonate or hydroxide), while **roasting** requires an **excess of air** to supply $\text{O}_2$ for oxidation.

2. **Heating above the melting point:**
   - **Wrong:** Melting the ore completely during calcination or roasting.
   - **Right:** Both calcination and roasting are strictly carried out **below the melting point / fusion temperature** of the ore so that gases can escape easily and the solid becomes porous rather than fusing into a non-porous lump.

3. **Assuming roasting only forms metal oxides:**
   - **Wrong:** Assuming $\text{ZnS}$ and $\text{PbS}$ only produce $\text{ZnO}$ and $\text{PbO}$ during roasting.
   - **Right:** During roasting of $\text{ZnS}$ and $\text{PbS}$, **sulphates** ($\text{ZnSO}_4$ and $\text{PbSO}_4$) can also be formed alongside the oxides via $\text{ZnS} + 2\text{O}_2 \longrightarrow \text{ZnSO}_4$ and $\text{PbS} + 2\text{O}_2 \longrightarrow \text{PbSO}_4$.

4. **Thinking calcination causes oxidation:**
   - **Wrong:** Saying calcination involves major oxidation of the ore.
   - **Right:** **Roasting** involves definite chemical changes such as **oxidation** and **chlorination**, whereas **calcination** involves **no major chemical changes** beyond expelling $\text{H}_2\text{O}$ or $\text{CO}_2$.

## Quick Check (Try It Yourself)

1. Identify the gas evolved when siderite ($\text{FeCO}_3$) is calcined, and write the balanced chemical equation.

<details>
<summary>Show Answer & Explanation</summary>

The gas evolved is **carbon dioxide ($\text{CO}_2$)**.

$$
\text{FeCO}_3 \xrightarrow{\Delta} \text{FeO} + \text{CO}_2\uparrow
$$

Siderite is a carbonate ore, so heating it in the absence of air below its melting point expels $\text{CO}_2$ and leaves ferrous oxide ($\text{FeO}$).

</details>

2. Name two volatile impurity oxides removed during the roasting of sulphide ores, and write the balanced equation for the removal of antimony ($\text{Sb}_4$) impurity.

<details>
<summary>Show Answer & Explanation</summary>

The two volatile impurity oxides removed during roasting are **arsenic(III) oxide ($\text{As}_2\text{O}_3$)** and **antimony(III) oxide ($\text{Sb}_2\text{O}_3$)**.

$$
\text{Sb}_4 + 3\text{O}_2 \longrightarrow 2\text{Sb}_2\text{O}_3
$$

</details>

3. Why must the temperature during roasting in a reverberatory furnace be kept below the fusion temperature of the sulphide ore?

<details>
<summary>Show Answer & Explanation</summary>

The temperature is kept below the melting point or fusion temperature so that the ore does not melt into a fused mass. Keeping the ore solid allows **excess air** to contact the ore surface efficiently for oxidation and lets volatile gases such as $\text{SO}_2$, $\text{As}_2\text{O}_3$, and $\text{Sb}_2\text{O}_3$ escape freely.

</details>

