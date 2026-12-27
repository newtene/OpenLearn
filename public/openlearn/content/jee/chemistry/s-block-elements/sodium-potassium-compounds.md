## Introduction

Think about two everyday scenes that could not seem more different: tossing a pinch of baking soda into cake batter so it rises in the oven, and a nerve cell firing an electrical signal in your brain as you read this sentence. Both depend directly on the chemistry of **sodium** ($\text{Na}$) and **potassium** ($\text{K}$) compounds.

On an industrial scale, sodium compounds such as **washing soda**, **caustic soda**, **common salt**, and **baking soda** form the backbone of glassmaking, soap production, paper manufacturing, and water softening. Inside the human body, $\text{Na}^+$ and $\text{K}^+$ ions sit on opposite sides of cell membranes like water held behind a hydroelectric dam, powering nerve impulses, enzyme activity, and nutrient transport.

**Prerequisites:** Before starting this lesson, you should be familiar with basic chemical equation balancing, molarity ($\text{mmol L}^{-1}$), the concept of ionic solubility, and acid-base hydrolysis of salts.

---

## Industrially Important Compounds of Sodium

Four sodium compounds dominate industrial chemistry: **sodium carbonate** ($\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$), **sodium chloride** ($\text{NaCl}$), **sodium hydroxide** ($\text{NaOH}$), and **sodium hydrogencarbonate** ($\text{NaHCO}_3$).

### Sodium Carbonate (Washing Soda, $\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$)

Sodium carbonate is manufactured commercially by the **Solvay Process**. The core trick of the Solvay process is **selective precipitation**: when ammonium hydrogencarbonate reacts with concentrated sodium chloride (brine), **sodium hydrogencarbonate** ($\text{NaHCO}_3$) has a low enough solubility that it precipitates out as solid crystals, allowing it to be separated and heated into sodium carbonate.

### The Solvay Process (Ammonia-Soda Process)

To see how raw materials (brine $\text{NaCl}$, limestone $\text{CaCO}_3$ as a source of $\text{CO}_2$ and $\text{Ca(OH)}_2$, and recycled ammonia $\text{NH}_3$) flow through the plant, follow the reaction loop below:

![Flow diagram of the four principal chemical reactions in the Solvay process producing soda ash from limestone and salt brine](assets/solvay-process.webp)
*Figure: Flow of reactants and products in the Solvay process for manufacturing sodium carbonate (soda ash) from NaCl brine and limestone, with ammonia recycling.*

```mermaid
flowchart TD
    A["Ammoniated Brine: NH3 + H2O + CO2"] --> B["(NH4)2CO3"]
    B -->|"+ H2O + CO2"| C["2 NH4HCO3"]
    C -->|"+ NaCl (Brine)"| D["NaHCO3 (precipitate) + NH4Cl (solution)"]
    D -->|"Heat NaHCO3"| E["Na2CO3 + CO2 + H2O"]
    D -->|"Treat NH4Cl with Ca(OH)2"| F["2 NH3 (recycled) + CaCl2 (by-product) + H2O"]
    F -.->|"Ammonia recovered"| A
```

Here are the step-by-step chemical equations for the Solvay process:

1. **Formation of ammonium carbonate:** Carbon dioxide is passed into a concentrated $\text{NaCl}$ solution saturated with ammonia:

$$
2\text{NH}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow (\text{NH}_4)_2\text{CO}_3
$$

2. **Formation of ammonium hydrogencarbonate:** Further $\text{CO}_2$ converts ammonium carbonate into ammonium hydrogencarbonate:

$$
(\text{NH}_4)_2\text{CO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow 2\text{NH}_4\text{HCO}_3
$$

3. **Precipitation of sodium hydrogencarbonate:** Ammonium hydrogencarbonate reacts with $\text{NaCl}$, and $\text{NaHCO}_3$ separates out as crystals due to its low solubility:

$$
\text{NH}_4\text{HCO}_3 + \text{NaCl} \rightarrow \text{NH}_4\text{Cl} + \text{NaHCO}_3 \downarrow
$$

4. **Thermal decomposition to sodium carbonate:** The separated $\text{NaHCO}_3$ crystals are heated to yield anhydrous sodium carbonate, releasing $\text{CO}_2$ and $\text{H}_2\text{O}$:

$$
2\text{NaHCO}_3 \xrightarrow{\Delta} \text{Na}_2\text{CO}_3 + \text{CO}_2 + \text{H}_2\text{O}
$$

5. **Ammonia recovery:** Ammonia is too valuable to waste. The remaining $\text{NH}_4\text{Cl}$ solution is treated with slaked lime, $\text{Ca(OH)}_2$, regenerating $\text{NH}_3$ and leaving **calcium chloride ($\text{CaCl}_2$)** as the by-product:

$$
2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \rightarrow 2\text{NH}_3 + \text{CaCl}_2 + \text{H}_2\text{O}
$$

**Why the Solvay Process Cannot Manufacture $\text{K}_2\text{CO}_3$:**

If you try to swap $\text{NaCl}$ for $\text{KCl}$ in Step 3, the intermediate **potassium hydrogencarbonate ($\text{KHCO}_3$)** is **too soluble in water** to precipitate when ammonium hydrogencarbonate is added to a saturated $\text{KCl}$ solution. Because $\text{KHCO}_3$ stays dissolved alongside $\text{NH}_4\text{Cl}$, it cannot be filtered out, so the Solvay process fails for $\text{K}_2\text{CO}_3$.

### Properties and Uses of Sodium Carbonate

Sodium carbonate is a white crystalline solid that exists as the decahydrate $\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$ (washing soda) and is readily soluble in water.

- **Stepwise dehydration on heating:** At $373\text{ K}$, washing soda loses $9$ molecules of water of crystallization to form the monohydrate. Above $373\text{ K}$, it loses the final water molecule to become an anhydrous white powder called **soda ash** ($\text{Na}_2\text{CO}_3$):

$$
\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O} \xrightarrow{373\text{ K}} \text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O} + 9\text{H}_2\text{O}
$$

$$
\text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O} \xrightarrow{>373\text{ K}} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}
$$

- **Alkaline aqueous solution:** In water, the carbonate ion ($\text{CO}_3^{2-}$) undergoes hydrolysis to produce hydroxide ions ($\text{OH}^-$), making the solution alkaline:

$$
\text{CO}_3^{2-} + \text{H}_2\text{O} \rightarrow \text{HCO}_3^- + \text{OH}^-
$$

- **Major uses:** Water softening, laundering, and cleaning; manufacture of glass, soap, borax, and caustic soda; paper, paints, and textile industries; and as an important laboratory reagent in both qualitative and quantitative analysis.

### Sodium Chloride ($\text{NaCl}$)

Sea water is the most abundant source of sodium chloride, containing $2.7\%$ to $2.9\%$ $\text{NaCl}$ by mass. In tropical countries like India, about $50\text{ lakh tons}$ of common salt are produced annually by solar evaporation of sea water.

Crude $\text{NaCl}$ obtained by crystallizing brine contains $\text{Na}_2\text{SO}_4$, $\text{CaSO}_4$, $\text{CaCl}_2$, and $\text{MgCl}_2$ as impurities. Notice that **$\text{CaCl}_2$ and $\text{MgCl}_2$ are deliquescent** they absorb moisture from the atmosphere and make crude table salt damp.

To purify crude $\text{NaCl}$:
1. Dissolve it in a minimum amount of water and filter off insoluble impurities.
2. Saturate the solution with **hydrogen chloride ($\text{HCl}$) gas**. Pure $\text{NaCl}$ crystals separate out, while the more soluble $\text{CaCl}_2$ and $\text{MgCl}_2$ remain dissolved in solution.

Pure $\text{NaCl}$ melts at $1081\text{ K}$ and has a solubility of $36.0\text{ g}$ per $100\text{ g}$ of water at $273\text{ K}$, which does not increase appreciably with temperature. Its uses include table salt, preparing $\text{Na}_2\text{O}_2$, $\text{NaOH}$, and $\text{Na}_2\text{CO}_3$, making a laboratory **freezing mixture** with ice (reaching $-23^\circ\text{C}$), and melting ice and snow on roads.

### Sodium Hydroxide (Caustic Soda, $\text{NaOH}$)

Sodium hydroxide is produced commercially by electrolyzing brine ($\text{NaCl}$ solution) in a **Castner-Kellner cell** using a **mercury cathode** and a **carbon anode** (modern anodes use corrosion-resistant titanium-coated steel).

- **At the cathode:** Sodium ions discharge and dissolve in mercury to form sodium amalgam:

$$
\text{Na}^+ + e^- \xrightarrow{\text{Hg}} \text{Na-amalgam}
$$

- **At the anode:** Chloride ions are oxidized to chlorine gas:

$$
\text{Cl}^- \rightarrow \frac{1}{2}\text{Cl}_2 + e^-
$$

- **Amalgam hydrolysis:** Treating the sodium amalgam with water regenerates mercury and yields $\text{NaOH}$ and hydrogen gas:

$$
2\text{Na-amalgam} + 2\text{H}_2\text{O} \rightarrow 2\text{NaOH} + 2\text{Hg} + \text{H}_2
$$

Sodium hydroxide is a white, translucent, deliquescent solid melting at $591\text{ K}$. It dissolves readily in water to give a strongly alkaline solution, and its surface reacts with atmospheric $\text{CO}_2$ to form $\text{Na}_2\text{CO}_3$. It is used in manufacturing soap, paper, artificial silk, and chemicals; petroleum refining; bauxite purification; mercerising cotton fabrics in textiles; preparing pure fats and oils; and as a laboratory reagent.

### Sodium Hydrogencarbonate (Baking Soda, $\text{NaHCO}_3$)

Sodium hydrogencarbonate is called **baking soda** because it decomposes on heating to release bubbles of $\text{CO}_2$, leaving tiny holes in cakes and pastries that make them light and fluffy.

It is prepared by saturating an aqueous $\text{Na}_2\text{CO}_3$ solution with $\text{CO}_2$; being less soluble, the white crystalline powder of $\text{NaHCO}_3$ separates out:

$$
\text{Na}_2\text{CO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow 2\text{NaHCO}_3
$$

In addition to baking, $\text{NaHCO}_3$ serves as a mild antiseptic for skin infections and is used in **fire extinguishers**.

Before comparing all four sodium compounds, notice how each one connects back to $\text{NaCl}$ as the starting feedstock:

| Compound | Common Name | Industrial Preparation | Key Property / Reaction | Main Uses |
| :--- | :--- | :--- | :--- | :--- |
| $\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$ | Washing soda | Solvay process | Dehydrates to soda ash above $373\text{ K}$; alkaline via $\text{CO}_3^{2-}$ hydrolysis | Water softening, glass, soap, borax, paper |
| $\text{NaCl}$ | Common / table salt | Solar evaporation of brine; purified with $\text{HCl}$ gas | Melts at $1081\text{ K}$; solubility $36.0\text{ g}/100\text{ g}$ $\text{H}_2\text{O}$ at $273\text{ K}$ | Domestic salt, feedstock for $\text{NaOH}$ and $\text{Na}_2\text{CO}_3$, freezing mixture |
| $\text{NaOH}$ | Caustic soda | Castner-Kellner cell (electrolysis of brine) | White deliquescent solid ($591\text{ K}$ m.p.); absorbs atmospheric $\text{CO}_2$ | Soap, paper, bauxite purification, mercerising cotton |
| $\text{NaHCO}_3$ | Baking soda | Saturating $\text{Na}_2\text{CO}_3$ solution with $\text{CO}_2$ | Decomposes on heating to release $\text{CO}_2$ gas | Baking, mild skin antiseptic, fire extinguishers |

---

## Potassium Carbonate ($\text{K}_2\text{CO}_3$)

Potassium carbonate, also known as **potash** or **pearl ash**, is a white **deliquescent** powder that is highly soluble in water. Because $\text{KHCO}_3$ is too soluble to precipitate in the Solvay process, $\text{K}_2\text{CO}_3$ is instead prepared by the **Le-Blanc process**, in which $\text{KCl}$ is converted to $\text{K}_2\text{SO}_4$ using $\text{H}_2\text{SO}_4$ and then heated with $\text{CaCO}_3$ and carbon:

$$
\text{KCl} + \text{H}_2\text{SO}_4 \rightarrow \text{KHSO}_4 + \text{HCl}
$$

$$
\text{KHSO}_4 + \text{KCl} \rightarrow \text{K}_2\text{SO}_4 + \text{HCl}
$$

$$
\text{K}_2\text{SO}_4 + \text{CaCO}_3 + 2\text{C} \rightarrow \text{K}_2\text{CO}_3 + \text{CaS} + 2\text{CO}_2
$$

**Uses of $\text{K}_2\text{CO}_3$:**
- Manufacture of **hard glass**.
- Mixed with $\text{Na}_2\text{CO}_3$ to form a **fusion mixture** ($\text{K}_2\text{CO}_3 + \text{Na}_2\text{CO}_3$) used in the laboratory.

---

## Biological Importance of Sodium and Potassium

Even though $\text{Na}^+$ and $\text{K}^+$ sit right next to each other in Group 1 and behave very similarly in a test tube, living cells treat them as completely distinct tools. They differ quantitatively in how easily they cross cell membranes, how they are transported, and how efficiently they activate enzymes.

### Abundance and Fluid Distribution in a $70\text{ kg}$ Human

A typical $70\text{ kg}$ man contains about **$90\text{ g}$ of $\text{Na}$** and **$170\text{ g}$ of $\text{K}$** vastly more than trace transition metals such as iron ($5\text{ g}$) or copper ($0.06\text{ g}$).

Crucially, $\text{Na}^+$ and $\text{K}^+$ are compartmentalized on opposite sides of the cell membrane:

- **Extracellular $\text{Na}^+$:** Sodium ions reside primarily **outside** cells, in blood plasma ($143\text{ mmol L}^{-1}$) and in the interstitial fluid surrounding cells. They participate in **nerve signal transmission**, **regulating water flow across cell membranes**, and **transporting sugars and amino acids into cells**.
- **Intracellular $\text{K}^+$:** Potassium ions are the most abundant cations **inside** cell fluids. Inside cells, $\text{K}^+$ ions **activate many enzymes**, **participate in the oxidation of glucose to produce ATP**, and together with $\text{Na}^+$ **transmit nerve signals**.

The table below contrasts the sharp concentration gradients across a red blood cell (RBC) membrane:

| Ion | Blood Plasma (Extracellular) | Red Blood Cell (Intracellular) | Primary Biological Roles |
| :--- | :--- | :--- | :--- |
| $\text{Na}^+$ | $143\text{ mmol L}^{-1}$ | $10\text{ mmol L}^{-1}$ | Nerve signals, water flow regulation, sugar and amino acid transport |
| $\text{K}^+$ | $5\text{ mmol L}^{-1}$ | $105\text{ mmol L}^{-1}$ | Enzyme activation, glucose oxidation to ATP, nerve signals |

### The Sodium-Potassium Pump and ATP

Maintaining a $143:10$ ratio for $\text{Na}^+$ outside vs. inside and a $105:5$ ratio for $\text{K}^+$ inside vs. outside does not happen spontaneously ions naturally tend to diffuse down their concentration gradients. Cell membranes therefore operate a discriminatory active-transport mechanism called the **sodium-potassium pump**.

![Diagram of the sodium-potassium pump transporting Na+ out of the cell and K+ into the cell using ATP](assets/sodium-potassium-pump.webp)
*Figure: Primary active transport by the sodium-potassium pump across the cell membrane, powered by ATP hydrolysis to maintain extracellular Na+ and intracellular K+ gradients.*

Running this pump is energetically expensive: it consumes **more than one-third of all the ATP** used by a resting animal, which corresponds to roughly **$15\text{ kg}$ of ATP per $24\text{ h}$** in a resting human.

---

## Worked Examples

### Example 1: Mass Loss on Heating Washing Soda

**Idea / Strategy:** Washing soda ($\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$) loses $9\text{ H}_2\text{O}$ at $373\text{ K}$ and the remaining $1\text{ H}_2\text{O}$ above $373\text{ K}$ to form anhydrous soda ash ($\text{Na}_2\text{CO}_3$). Compare the molar masses at each stage to find the mass of soda ash obtained from $28.6\text{ g}$ of washing soda.

1. Calculate the molar mass of washing soda ($\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$):

$$
M(\text{Na}_2\text{CO}_3) = 2(23) + 12 + 3(16) = 106\text{ g mol}^{-1}
$$

$$
M(\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}) = 106 + 10(18) = 286\text{ g mol}^{-1}
$$

2. Find the number of moles in $28.6\text{ g}$ of washing soda:

$$
n = \frac{28.6\text{ g}}{286\text{ g mol}^{-1}} = 0.10\text{ mol}
$$

3. Above $373\text{ K}$, $1\text{ mol}$ of $\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$ produces $1\text{ mol}$ of anhydrous $\text{Na}_2\text{CO}_3$:

$$
\text{Mass of soda ash} = 0.10\text{ mol} \times 106\text{ g mol}^{-1} = 10.6\text{ g}
$$

### Example 2: Ammonia Recovery and By-Product in the Solvay Process

**Idea / Strategy:** Trace the molar stoichiometry from $\text{NaHCO}_3$ precipitation to ammonia recovery using $\text{Ca(OH)}_2$ to determine how much $\text{CaCl}_2$ by-product forms per mole of $\text{Na}_2\text{CO}_3$ produced.

1. To make $1\text{ mol}$ of $\text{Na}_2\text{CO}_3$, the decomposition step requires $2\text{ mol}$ of $\text{NaHCO}_3$:

$$
2\text{NaHCO}_3 \rightarrow \text{Na}_2\text{CO}_3 + \text{CO}_2 + \text{H}_2\text{O}
$$

2. Producing $2\text{ mol}$ of $\text{NaHCO}_3$ in the brine step also generates $2\text{ mol}$ of $\text{NH}_4\text{Cl}$:

$$
2\text{NH}_4\text{HCO}_3 + 2\text{NaCl} \rightarrow 2\text{NH}_4\text{Cl} + 2\text{NaHCO}_3
$$

3. Treating $2\text{ mol}$ of $\text{NH}_4\text{Cl}$ with $1\text{ mol}$ of $\text{Ca(OH)}_2$ recovers $2\text{ mol}$ of $\text{NH}_3$ and produces $1\text{ mol}$ of $\text{CaCl}_2$:

$$
2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \rightarrow 2\text{NH}_3 + \text{CaCl}_2 + \text{H}_2\text{O}
$$

Therefore, **$1\text{ mol}$ of $\text{CaCl}_2$** ($111\text{ g}$) is formed as a by-product for every $1\text{ mol}$ of $\text{Na}_2\text{CO}_3$ manufactured.

### Example 3: Comparing Extracellular and Intracellular Ion Gradients

**Idea / Strategy:** Use the blood plasma and red blood cell (RBC) concentrations to compute the concentration ratios of $\text{Na}^+$ and $\text{K}^+$ across the cell membrane.

1. For $\text{Na}^+$ (extracellular vs. intracellular):

$$
\frac{[\text{Na}^+]_{\text{plasma}}}{[\text{Na}^+]_{\text{RBC}}} = \frac{143\text{ mmol L}^{-1}}{10\text{ mmol L}^{-1}} = 14.3
$$

Sodium is $14.3$ times more concentrated outside the red blood cell than inside.

2. For $\text{K}^+$ (intracellular vs. extracellular):

$$
\frac{[\text{K}^+]_{\text{RBC}}}{[\text{K}^+]_{\text{plasma}}} = \frac{105\text{ mmol L}^{-1}}{5\text{ mmol L}^{-1}} = 21
$$

Potassium is $21$ times more concentrated inside the red blood cell than outside. These steep opposite gradients are actively maintained by the sodium-potassium pump.

---

## Quick Formula Summary

| Quantity / Process | Formula / Equation | Meaning / Conditions |
| :--- | :--- | :--- |
| Washing soda dehydration (step 1) | $\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O} \xrightarrow{373\text{ K}} \text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O} + 9\text{H}_2\text{O}$ | Forms monohydrate at $373\text{ K}$ |
| Washing soda dehydration (step 2) | $\text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O} \xrightarrow{>373\text{ K}} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}$ | Forms anhydrous soda ash above $373\text{ K}$ |
| Carbonate hydrolysis | $\text{CO}_3^{2-} + \text{H}_2\text{O} \rightarrow \text{HCO}_3^- + \text{OH}^-$ | Explains alkaline aqueous solution of $\text{Na}_2\text{CO}_3$ |
| Solvay precipitation | $\text{NH}_4\text{HCO}_3 + \text{NaCl} \rightarrow \text{NH}_4\text{Cl} + \text{NaHCO}_3$ | Low solubility of $\text{NaHCO}_3$ drives separation |
| Solvay $\text{NH}_3$ recovery | $2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \rightarrow 2\text{NH}_3 + \text{CaCl}_2 + \text{H}_2\text{O}$ | Recycles $\text{NH}_3$; $\text{CaCl}_2$ is the by-product |
| Castner-Kellner amalgam reaction | $2\text{Na-amalgam} + 2\text{H}_2\text{O} \rightarrow 2\text{NaOH} + 2\text{Hg} + \text{H}_2$ | Produces caustic soda from brine electrolysis |
| Baking soda preparation | $\text{Na}_2\text{CO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow 2\text{NaHCO}_3$ | $\text{NaHCO}_3$ precipitates as white powder |

---

## Common Mistakes and JEE Traps

1. **Assuming the Solvay process works for $\text{K}_2\text{CO}_3$:**
   - **Wrong:** Writing $\text{NH}_4\text{HCO}_3 + \text{KCl} \rightarrow \text{KHCO}_3\downarrow + \text{NH}_4\text{Cl}$ and concluding $\text{K}_2\text{CO}_3$ is made by the Solvay process.
   - **Right:** $\text{KHCO}_3$ is too soluble in water to precipitate from saturated $\text{KCl}$, so it cannot be separated from $\text{NH}_4\text{Cl}$. $\text{K}_2\text{CO}_3$ is made by the Le-Blanc process instead.

2. **Confusing the dehydration products of washing soda at $373\text{ K}$ vs. above $373\text{ K}$:**
   - **Wrong:** Saying $\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$ becomes completely anhydrous soda ash at $373\text{ K}$.
   - **Right:** At $373\text{ K}$, it stops at the monohydrate ($\text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O}$); anhydrous soda ash ($\text{Na}_2\text{CO}_3$) forms **above $373\text{ K}$**.

3. **Reversing $\text{Na}^+$ and $\text{K}^+$ locations in biological fluids:**
   - **Wrong:** Thinking $\text{Na}^+$ is mainly inside cells and $\text{K}^+$ is mainly in blood plasma.
   - **Right:** $\text{Na}^+$ is primarily **extracellular** ($143\text{ mmol L}^{-1}$ in plasma vs. $10\text{ mmol L}^{-1}$ in RBC), while $\text{K}^+$ is primarily **intracellular** ($105\text{ mmol L}^{-1}$ in RBC vs. $5\text{ mmol L}^{-1}$ in plasma).

4. **Misidentifying why crude $\text{NaCl}$ absorbs moisture:**
   - **Wrong:** Thinking pure $\text{NaCl}$ is deliquescent.
   - **Right:** Pure $\text{NaCl}$ is not deliquescent; crude common salt absorbs moisture because of **$\text{CaCl}_2$ and $\text{MgCl}_2$ impurities**, which are deliquescent.

---

## Quick Check (Try It Yourself)

1. What is the chemical formula and common name of the product formed when washing soda ($\text{Na}_2\text{CO}_3\cdot 10\text{H}_2\text{O}$) is heated above $373\text{ K}$?

<details>
<summary>Show Answer & Explanation</summary>

The product is anhydrous **$\text{Na}_2\text{CO}_3$**, commonly called **soda ash**. At $373\text{ K}$, washing soda first loses $9$ water molecules to form $\text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O}$, and above $373\text{ K}$ it loses the remaining water molecule:

$$\text{Na}_2\text{CO}_3\cdot \text{H}_2\text{O} \xrightarrow{>373\text{ K}} \text{Na}_2\text{CO}_3 + \text{H}_2\text{O}$$

</details>

2. Why is $\text{Ca(OH)}_2$ added to the $\text{NH}_4\text{Cl}$ solution in the Solvay process, and what by-product is obtained?

<details>
<summary>Show Answer & Explanation</summary>

$\text{Ca(OH)}_2$ is added to **recover ammonia ($\text{NH}_3$)** so it can be reused in the process. **Calcium chloride ($\text{CaCl}_2$)** is obtained as the by-product:

$$2\text{NH}_4\text{Cl} + \text{Ca(OH)}_2 \rightarrow 2\text{NH}_3 + \text{CaCl}_2 + \text{H}_2\text{O}$$

</details>

3. In a resting $70\text{ kg}$ human, which ion is more abundant in total body mass ($\text{Na}$ or $\text{K}$), and approximately how much ATP does the sodium-potassium pump consume in $24\text{ h}$?

<details>
<summary>Show Answer & Explanation</summary>

**Potassium ($\text{K}$)** is more abundant in total body mass ($170\text{ g}$ of $\text{K}$ vs. $90\text{ g}$ of $\text{Na}$ in a $70\text{ kg}$ man). The sodium-potassium pump consumes more than one-third of resting ATP, which equals about **$15\text{ kg}$ of ATP per $24\text{ h}$** in a resting human.

</details>

