## Introduction

Every metal we rely on in daily life from the tin solder holding circuit boards together and the lead in storage batteries, to lightweight magnesium alloys in aerospace, reactive sodium in chemical synthesis, and precious silver and gold in electronics and coinage begins locked inside rocks, brines, or seawater. You cannot simply melt a rock and pour out pure metal; nature hides metals as stubborn oxides, sulphides, halides, and carbonates mixed with unwanted rocky material called gangue.

Think of metal extraction like sorting and cleaning a complex pantry spill where flour, iron filings, salt, and sand are all mixed together. You would not use one single tool for all of them: you might use a magnet for the iron, water to dissolve the salt, and heat or electricity to separate chemically bound ingredients. In metallurgy, we match the extraction strategy pyrometallurgy (heat and chemical reduction), hydrometallurgy (aqueous leaching and displacement), or electrometallurgy (electrolysis of molten salts) to the reactivity of the metal and the chemistry of its ore.

**Prerequisites:** Before diving in, you should be comfortable with basic redox reactions (oxidation and reduction), the reactivity series of metals, and the fundamental metallurgical steps of concentration, calcination, roasting, smelting, and refining.

```mermaid
flowchart TD
    A["Raw Ore + Gangue"] --> B["Concentration (Gravity, Magnetic, Froth Flotation)"]
    B --> C{"Metal Reactivity"}
    C -->|"Less Reactive (Sn, Pb)"| D["Pyrometallurgy: Roasting + Carbon / Self-Reduction"]
    C -->|"Highly Electropositive (Mg, Na)"| E["Electrometallurgy: Electrolysis of Fused Halides"]
    C -->|"Noble Metals (Ag, Au)"| F["Hydrometallurgy: Cyanide Leaching + Zn Displacement"]
    D --> G["Refining (Poling, Liquation, Electrorefining)"]
    E --> H["Purification (Vacuum Distillation)"]
    F --> I["Refining (Parke's, Cupellation, Electrorefining)"]
```

---

## Extraction of Tin ($\text{Sn}$)

Tin is extracted primarily from its oxide ore **cassiterite** (also called **tinstone**, $\text{SnO}_2$). Raw cassiterite is rarely pure; it typically carries three major types of impurities: silica ($\text{SiO}_2$), sulphides of iron and copper, and **wolframite** ($\text{FeWO}_4 + \text{MnWO}_4$). Because each impurity has a different physical or chemical property, we remove them in a logical sequence before reducing the oxide to metal.

### Step 1: Crushing and Gravity Concentration

The ore is first crushed and washed with a stream of running water. Because $\text{SnO}_2$ is much denser than lighter earthy and silicious impurities, water carries away the lighter gangue while the heavier tinstone settles behind.

### Step 2: Electromagnetic Separation

Even after gravity washing, wolframite ($\text{FeWO}_4 + \text{MnWO}_4$) remains mixed with cassiterite because both are heavy. However, wolframite is magnetic whereas $\text{SnO}_2$ is non-magnetic. Passing the powdered ore on a moving belt over an electromagnetic roller pulls the magnetic wolframite aside, leaving behind non-magnetic $\text{SnO}_2$.

### Step 3: Roasting, Leaching, and Washing to Black Tin

Next, the concentrated ore is heated strongly in the presence of air (**roasting**). This serves two purposes:
- Volatile impurities escape as their gaseous oxides: sulphur as $\text{SO}_2$, arsenic as $\text{As}_2\text{O}_3$, and antimony as $\text{Sb}_2\text{O}_3$.
- Copper and iron pyrites are oxidised into their corresponding oxides and water-soluble sulphates:

$$
\text{CuS} + 2\text{O}_2 \rightarrow \text{CuSO}_4
$$

$$
\text{FeS} + 2\text{O}_2 \rightarrow \text{FeSO}_4
$$

The roasted mass is then **leached** with water to dissolve $\text{CuSO}_4$ and $\text{FeSO}_4$, followed by **washing** with running water to carry away fine iron oxide particles formed during roasting. The resulting concentrated ore contains $60\text{--}70\%\ \text{SnO}_2$ and is known as **black tin**.

### Step 4: Smelting (Carbon Reduction)

To free tin from oxygen, black tin is mixed with anthracite coal (coke) and heated to about $1500\text{ K}$ in a reverberatory furnace. If silica ($\text{SiO}_2$) is still present as an acidic impurity, limestone ($\text{CaCO}_3$, providing basic $\text{CaO}$ flux) is added.

First, carbon reduces $\text{SnO}_2$, while any $\text{SnO}$ that forms can combine with $\text{SiO}_2$ to form tin silicate slag ($\text{SnSiO}_3$):

$$
\text{SnO}_2 + \text{C} \rightarrow \text{SnO} + \text{CO}
$$

$$
\text{SnO} + \text{SiO}_2 \rightarrow \text{SnSiO}_3
$$

Adding $\text{CaO}$ flux prevents tin loss by forming calcium silicate slag ($\text{CaSiO}_3$) and releasing tin with carbon:

$$
\text{CaO} + \text{SiO}_2 \rightarrow \text{CaSiO}_3
$$

$$
\text{SnSiO}_3 + \text{CaO} + \text{C} \rightarrow \text{Sn} + \text{CaSiO}_3 + \text{CO}
$$

Alternatively, scrap iron can displace tin from tin silicate:

$$
\text{SnSiO}_3 + \text{Fe} \rightarrow \text{Sn} + \text{FeSiO}_3
$$

### Step 5: Refining of Impure Tin

Crude tin obtained from smelting still contains impurities of $\text{Cu}$, $\text{Fe}$, $\text{W}$, and unreduced $\text{SnO}_2$ (from incomplete reduction). Two refining methods are used:

1. **Poling:** Molten impure tin is taken in a big pot and stirred with poles of green wood. At high temperature, green wood liberates hydrocarbon gases that convert to methane ($\text{CH}_4$), which reduces $\text{SnO}_2$ back to pure tin while impurities of $\text{Cu}$, $\text{Fe}$, and $\text{W}$ rise to the surface as scum and are skimmed off.
2. **Electrorefining:** For higher purity, electrolysis is carried out using:
   - **Anode:** Impure $\text{Sn}$
   - **Cathode:** Pure $\text{Sn}$
   - **Electrolyte:** $\text{SnSO}_4$ solution + dilute $\text{H}_2\text{SO}_4$

---

## Extraction of Lead ($\text{Pb}$)

Lead is extracted from its principal sulphide ore, **galena** ($\text{PbS}$). Depending on how impure the ore is, metallurgy uses either **carbon reduction** (for high-impurity ore) or **self-reduction** (for low-impurity ore).

### Concentration by Froth Floatation

Galena is a sulphide ore and is concentrated by **froth floatation**, where ore particles are preferentially wetted by oil (pine oil/collectors like potassium ethyl xanthate) and rise with air bubbles while gangue is wetted by water. Because galena often contains zinc blende ($\text{ZnS}$) and iron pyrites ($\text{FeS}_2$) as impurities, **depressing agents** ($\text{NaCN}$ and $\text{Na}_2\text{CO}_3$) are added to suppress the floatation of $\text{ZnS}$ and $\text{FeS}_2$, allowing $\text{PbS}$ to pass selectively into the froth.

### Route 1: Carbon Reduction Process (High Impurity Content)

When the ore has high impurity content, it is roasted completely to oxide and then reduced with coke in a blast furnace:

1. **Roasting:** Concentrated $\text{PbS}$ is roasted in air with limestone ($\text{CaCO}_3$):

$$
2\text{PbS}(s) + 3\text{O}_2(g) \xrightarrow{\Delta} 2\text{PbO}(s) + 2\text{SO}_2(g)
$$

2. **Smelting:** The roasted $\text{PbO}$ is reduced with coke and $\text{Fe}_2\text{O}_3$ in a blast furnace:

$$
2\text{PbO}(s) + \text{C}(s) \xrightarrow{\Delta} 2\text{Pb}(l) + \text{CO}_2(g)
$$

### Route 2: Self-Reduction Process (Low Impurity Content)

When the impurity content is low, no external reducing agent is needed! The sulphide ore itself reduces the oxide/sulphate formed during partial roasting.

First, $\text{PbS}$ is **partially oxidised** by heating and blowing air through it. Then the air supply is turned off and heating is continued in the absence of air, allowing unroasted $\text{PbS}$ to reduce $\text{PbO}$ (and $\text{PbSO}_4$ formed in parallel):

$$
2\text{PbS} + 3\text{O}_2 \xrightarrow{\text{Roasting}} 2\text{PbO} + 2\text{SO}_2\uparrow
$$

$$
\text{PbS} + 2\text{PbO} \xrightarrow{\text{High temp, absence of air}} 3\text{Pb} + \text{SO}_2\uparrow
$$

Parallel reactions also occur via lead sulphate:

$$
\text{PbS} + 2\text{O}_2 \rightarrow \text{PbSO}_4
$$

$$
\text{PbS} + \text{PbSO}_4 \rightarrow 2\text{Pb} + 2\text{SO}_2\uparrow
$$

### Refining of Lead

Crude lead is purified by **liquation** (melting lead away from higher-melting impurities) and **Bett's electrorefining**, which yields $99.95\%$ pure lead:
- **Anode:** Impure $\text{Pb}$
- **Cathode:** Pure $\text{Pb}$
- **Electrolyte:** $\text{Pb}[\text{SiF}_6] + \text{H}_2\text{SiF}_6 + \text{gelatine}$ (gelatine adjusts viscosity for smooth deposition)

---

## Extraction of Magnesium ($\text{Mg}$)

Magnesium is a highly electropositive metal, so its oxide ($\text{MgO}$) is very stable. While carbon reduction of $\text{MgO}$ is thermodynamically possible only at extreme temperatures around $2000^\circ\text{C}$ under vacuum (requiring rapid **shock-cooling** or quenching of $\text{Mg}$ and $\text{CO}$ gases to prevent the reversible reaction $\text{MgO} + \text{C} \rightleftharpoons \text{Mg} + \text{CO}$ from shifting back), industrial extraction relies primarily on **Dow's process** (from seawater) and the **Pidgeon process** (from dolomite), as well as extraction from **carnallite** ($\text{KCl}\cdot\text{MgCl}_2\cdot 6\text{H}_2\text{O}$) and **magnesite** ($\text{MgCO}_3$).

### Dow's Process (From Seawater)

Seawater contains $0.13\%$ magnesium as chloride and sulphate. Dow's process converts this dissolved magnesium into anhydrous $\text{MgCl}_2$ and electrolyses it:

1. **Precipitation as $\text{Mg(OH)}_2$:** Slaked lime ($\text{Ca(OH)}_2$) precipitates insoluble magnesium hydroxide:

$$
\text{MgCl}_2 + \text{Ca(OH)}_2 \rightarrow \text{Mg(OH)}_2\downarrow + \text{CaCl}_2
$$

2. **Formation of hexahydrated $\text{MgCl}_2$:** The precipitate is dissolved in aqueous $\text{HCl}$, concentrated, and crystallised to give $\text{MgCl}_2\cdot 6\text{H}_2\text{O}$:

$$
\text{Mg(OH)}_2 + 2\text{HCl}(aq) \rightarrow \text{MgCl}_2 + 2\text{H}_2\text{O}
$$

3. **Preparation of anhydrous $\text{MgCl}_2$:** The crystals cannot be dehydrated by simple heating in air because they undergo **hydrolysis** to magnesium oxide:

$$
\text{MgCl}_2\cdot 6\text{H}_2\text{O} \xrightarrow{\Delta} \text{MgO} + 5\text{H}_2\text{O} + 2\text{HCl}
$$

To suppress hydrolysis, calcination is performed in a current of **dry $\text{HCl}(g)$**:

$$
\text{MgCl}_2\cdot 6\text{H}_2\text{O} \xrightarrow{\Delta,\ \text{Dry HCl}(g)} \text{MgCl}_2 + 6\text{H}_2\text{O}
$$

4. **Electrolysis of fused anhydrous $\text{MgCl}_2$:** Anhydrous $\text{MgCl}_2$ is mixed with $\text{NaCl}$ and $\text{CaCl}_2$ (to lower the melting point and increase conductivity) and electrolysed at $973\text{--}1023\text{ K}$:
   - **Cathode:** Iron cell (steel container): $\text{Mg}^{2+} + 2e^- \rightarrow \text{Mg}$ ($99\%$ pure)
   - **Anode:** Graphite electrode: $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$

A stream of **coal gas** (an inert/reducing atmosphere) is passed through the pot to prevent oxidation of molten magnesium. The liquid magnesium obtained is further purified by **vacuum distillation** at $1\text{ mm of Hg}$ and $873\text{ K}$.

*(Note: From **carnallite**, $\text{KCl}\cdot\text{MgCl}_2\cdot 6\text{H}_2\text{O}$, the ore is similarly dehydrated in dry $\text{HCl}$ gas and electrolysed. From **magnesite**, $\text{MgCO}_3$ is calcined to $\text{MgO} + \text{CO}_2$, then heated with coke in dry $\text{Cl}_2$ gas: $\text{MgO} + \text{C} + \text{Cl}_2 \xrightarrow{\Delta} \text{MgCl}_2 + \text{CO}$, followed by electrolysis.)*

### Pidgeon Process (From Dolomite)

In the Pidgeon process, **dolomite** ($\text{CaCO}_3\cdot\text{MgCO}_3$) is first calcined at high temperature to form mixed oxides:

$$
\text{CaCO}_3\cdot\text{MgCO}_3 \xrightarrow{\Delta} \text{CaO}\cdot\text{MgO} + 2\text{CO}_2
$$

The calcined dolomite is then reduced by **ferrosilicon alloy** ($\text{Fe-Si}$) at $1150^\circ\text{C}$ ($1273\text{ K}$) under reduced pressure, distilling out magnesium vapour:

$$
2\text{CaO}\cdot\text{MgO} + \text{Fe-Si} \xrightarrow{1150^\circ\text{C},\ \text{reduced pressure}} 2\text{Mg}\uparrow + \text{Fe} + \text{Ca}_2\text{SiO}_4
$$

---

## Extraction of Sodium ($\text{Na}$)

Sodium is far too reactive to be reduced by carbon or isolated from aqueous solution (where water would reduce instead of $\text{Na}^+$). Therefore, metallic sodium is manufactured by the **electrolytic reduction** of fused sodium chloride in **Down's cell**.

### Extraction of Sodium (Down's Cell)

Pure $\text{NaCl}$ has a very high melting point, so a fused mixture of **$\text{NaCl}$ and $\text{CaCl}_2$** is used. Adding $\text{CaCl}_2$ serves three key purposes:
1. Lowers the melting point of the main electrolyte ($\text{NaCl}$).
2. Enhances electrical conductivity.
3. Reduces corrosion troubles in the cell.

Down's cell uses a **circular iron cathode** and a **carbon (graphite) anode**. On fusion, $\text{NaCl}$ ionises ($\text{NaCl} \rightleftharpoons \text{Na}^+ + \text{Cl}^-$), and during electrolysis:

- **At Cathode (Reduction):**

$$
\text{Na}^+ + e^- \rightarrow \text{Na}
$$

- **At Anode (Oxidation):**

$$
\text{Cl}^- \rightarrow \text{Cl} + e^-, \quad \text{Cl} + \text{Cl} \rightarrow \text{Cl}_2(g)
$$

Molten metallic sodium collects at the iron cathode while chlorine gas is collected at the carbon anode.

---

## Extraction of Silver ($\text{Ag}$)

Silver occurs in both the free (native) state and combined state. Its main ore is **argentite** (silver glance, $\text{Ag}_2\text{S}$). Other important ores include **copper silver glance** ($\text{Cu}_2\text{S}\cdot\text{Ag}_2\text{S}$), **horn silver** ($\text{AgCl}$), **pyrargyrite** (ruby silver, $\text{Ag}_2\text{S}\cdot\text{Sb}_2\text{S}_3$), and **argentiferous lead** ($\text{PbS}$ containing $0.01\text{--}0.1\%\ \text{Ag}$).

### Step 1: Concentration

Both argentite ($\text{Ag}_2\text{S}$) and argentiferous galena ($\text{PbS}$) are sulphide ores, so they are concentrated by **froth floatation**.

### Step 2: Leaching and Reduction (MacArthur-Forest Cyanide Process)

Because silver is a noble metal, it is extracted by **hydrometallurgy** using a dilute solution of $\text{NaCN}$ in the presence of air ($\text{O}_2$):

1. **Formation of the cyanide complex:** Powdered argentite reacts reversibly with $\text{NaCN}$ to form soluble sodium argentocyanide:

$$
\text{Ag}_2\text{S} + 4\text{NaCN} \rightleftharpoons 2\text{Na}[\text{Ag(CN)}_2] + \text{Na}_2\text{S}
$$

To drive this reversible reaction forward and prevent $\text{Na}_2\text{S}$ from reacting back, oxygen and water oxidise $\text{Na}_2\text{S}$ into $\text{Na}_2\text{SO}_4$ and sulphur (which do not react with sodium argentocyanide):

$$
\text{Na}_2\text{S} \xrightarrow{\text{O}_2 + \text{H}_2\text{O}} \text{Na}_2\text{SO}_4 + \text{S} + 2\text{NaOH}
$$

2. **Displacement of $\text{Ag}$ by Zinc:** Zinc scrap, being more electropositive than silver, displaces metallic silver as a black precipitate, which is then fused with $\text{KNO}_3$ to obtain shining (impure) solid silver:

$$
2\text{Na}[\text{Ag(CN)}_2] + \text{Zn} \rightarrow \text{Na}_2[\text{Zn(CN)}_4] + 2\text{Ag}\downarrow
$$

*(Note: Another hydrometallurgical route is the **Ziervogel process**, where $\text{Ag}_2\text{S}$ is roasted at $85^\circ\text{C}$ to $\text{Ag}_2\text{SO}_4$ and displaced with scrap copper: $\text{Ag}_2\text{SO}_4(aq) + \text{Cu} \rightarrow \text{CuSO}_4(aq) + 2\text{Ag}(s)$.)*

### Step 3: Purification of Silver

Depending on whether silver is separated from argentiferous lead or refined further, four methods are used:

1. **Parke's Process (Distribution Law):** Molten zinc is added to molten argentiferous lead. Because molten $\text{Ag}$ is much more soluble in molten $\text{Zn}$ than in molten $\text{Pb}$, silver distributes into the zinc layer. The $\text{Zn/Ag}$ alloy has a lower density than $\text{Pb}$ (so it forms the upper layer) and a higher melting point than $\text{Pb}$ (so it freezes first). The upper $\text{Zn/Ag}$ layer is skimmed off, and $\text{Ag}$ is separated by **distillation** (vaporising $\text{Zn}$).
2. **Pattinson's Method (Fractional Crystallisation):** The $\text{Ag/Pb}$ alloy is melted and slowly cooled. Pure $\text{Pb}$ crystallises out first and is removed; repeating this enriches the concentration of $\text{Ag}$ in the remaining melt.
3. **Cupellation (Removal of Lead):** Impure molten silver containing $\text{Pb}$ is heated in a boat-shaped dish (**cupel**) made of bone ash or cement while a blast of air is blown over it. Lead oxidises to volatile lead oxide (litharge), which escapes with the air blast, leaving pure silver behind:

$$
2\text{Pb}(g) + \text{O}_2(g) \rightarrow 2\text{PbO}(g)
$$

4. **Electrolytic Refining:**
   - **Anode:** Impure $\text{Ag}$
   - **Cathode:** Pure $\text{Ag}$
   - **Electrolyte:** $\text{AgNO}_3 + 1\%\ \text{HNO}_3$ (dilute $\text{HNO}_3$ increases ionisation and prevents hydrolysis of $\text{AgNO}_3$ via the common ion effect)

---

## Extraction of Gold ($\text{Au}$)

Gold occurs primarily in the **free (native) state** in nature. Its extraction mirrors that of silver using the **MacArthur-Forest cyanide process**.

### Step 1: Crushing, Grinding, and Cyanide Leaching

The crushed native ore is leached with dilute $\text{NaCN}$ solution in the presence of atmospheric oxygen ($\text{O}_2$) and water to form a soluble aurocyanide complex:

$$
4\text{Au} + 8\text{NaCN} + \text{O}_2 + 2\text{H}_2\text{O} \rightarrow 4\text{Na}[\text{Au(CN)}_2] + 4\text{NaOH}
$$

### Step 2: Displacement with Zinc

Metallic gold is precipitated from the complex solution by adding zinc scrap:

$$
2\text{Na}[\text{Au(CN)}_2] + \text{Zn} \rightarrow \text{Na}_2[\text{Zn(CN)}_4] + 2\text{Au}\downarrow
$$

### Step 3: Electrolytic Refining

Crude gold is purified by electrolysis using:
- **Anode:** Impure $\text{Au}$
- **Cathode:** Pure $\text{Au}$
- **Electrolyte:** $\text{AuCl}_3$ solution + dilute $\text{HCl}$

---

## Worked Examples

### Example 1: Designing the Concentration Sequence for Cassiterite

**Idea / Strategy:** Match each impurity in raw cassiterite ($\text{SnO}_2$) to the physical or chemical step that removes it without losing $\text{SnO}_2$.

**Problem:** A sample of cassiterite ore contains silica ($\text{SiO}_2$), wolframite ($\text{FeWO}_4 + \text{MnWO}_4$), and sulphides of copper and iron ($\text{CuS}$, $\text{FeS}$). Trace the exact sequence of steps needed to convert this raw ore into **black tin** ($60\text{--}70\%\ \text{SnO}_2$).

**Solution:**
1. **Crushing and gravity washing:** Wash the crushed ore with running water to remove lighter earthy and silicious impurities ($\text{SiO}_2$).
2. **Electromagnetic separation:** Pass the dried concentrate over a magnetic roller. Magnetic wolframite ($\text{FeWO}_4 + \text{MnWO}_4$) is separated from non-magnetic $\text{SnO}_2$.
3. **Roasting:** Heat in air so volatile impurities escape and metal sulphides convert to sulphates/oxides:

$$
\text{CuS} + 2\text{O}_2 \rightarrow \text{CuSO}_4, \quad \text{FeS} + 2\text{O}_2 \rightarrow \text{FeSO}_4
$$

4. **Leaching and washing:** Dissolve $\text{CuSO}_4$ and $\text{FeSO}_4$ in water (leaching), then wash with running water to remove fine iron oxide, leaving black tin ($60\text{--}70\%\ \text{SnO}_2$).

### Example 2: Choosing Between Carbon Reduction and Self-Reduction for Galena

**Idea / Strategy:** Check the impurity level of galena ($\text{PbS}$) and match it to the industrial reduction route.

**Problem:** Two batches of galena ($\text{PbS}$) are concentrated by froth floatation using potassium ethyl xanthate, $\text{NaCN}$, and $\text{Na}_2\text{CO}_3$. Batch A has high impurity content; Batch B has very low impurity content. How are they reduced differently, and what chemical equations govern Batch B?

**Solution:**
1. **Role of floatation additives:** Potassium ethyl xanthate acts as the collector for $\text{PbS}$, while $\text{NaCN}$ and $\text{Na}_2\text{CO}_3$ depress $\text{ZnS}$ and $\text{FeS}_2$ so only $\text{PbS}$ enters the froth.
2. **Batch A (high impurity):** Uses the **carbon reduction process** roast completely with $\text{CaCO}_3$ ($2\text{PbS} + 3\text{O}_2 \rightarrow 2\text{PbO} + 2\text{SO}_2$), then smelt with coke and $\text{Fe}_2\text{O}_3$ ($2\text{PbO} + \text{C} \rightarrow 2\text{Pb} + \text{CO}_2$).
3. **Batch B (low impurity):** Uses the **self-reduction process**. First, air is blown to partially oxidise $\text{PbS}$, then air is shut off and heating continues:

$$
2\text{PbS} + 3\text{O}_2 \rightarrow 2\text{PbO} + 2\text{SO}_2, \quad \text{PbS} + 2\text{PbO} \rightarrow 3\text{Pb} + \text{SO}_2
$$

$$
\text{PbS} + 2\text{O}_2 \rightarrow \text{PbSO}_4, \quad \text{PbS} + \text{PbSO}_4 \rightarrow 2\text{Pb} + 2\text{SO}_2
$$

### Example 3: Why Dehydrating $\text{MgCl}_2\cdot 6\text{H}_2\text{O}$ Requires Dry $\text{HCl}(g)$

**Idea / Strategy:** Compare thermal decomposition in air versus in a dry $\text{HCl}(g)$ atmosphere using Le Chatelier's principle.

**Problem:** In Dow's process, why can't $\text{MgCl}_2\cdot 6\text{H}_2\text{O}$ crystals simply be heated in air to obtain anhydrous $\text{MgCl}_2$ for electrolysis?

**Solution:**
1. When $\text{MgCl}_2\cdot 6\text{H}_2\text{O}$ is heated alone, water of crystallisation hydrolyses $\text{MgCl}_2$ into solid magnesium oxide ($\text{MgO}$) and $\text{HCl}$ gas:

$$
\text{MgCl}_2\cdot 6\text{H}_2\text{O} \xrightarrow{\Delta} \text{MgO} + 5\text{H}_2\text{O} + 2\text{HCl}
$$

2. Since $\text{MgO}$ is non-conducting and cannot be electrolysed in the chloride bath, simple heating ruins the feed.
3. Heating in a stream of **dry $\text{HCl}(g)$** suppresses this hydrolysis reaction, yielding pure anhydrous $\text{MgCl}_2$:

$$
\text{MgCl}_2\cdot 6\text{H}_2\text{O} \xrightarrow{\Delta,\ \text{Dry HCl}(g)} \text{MgCl}_2 + 6\text{H}_2\text{O}
$$

### Example 4: Stoichiometry and Role of $\text{O}_2$ in Cyanide Leaching of Gold and Silver

**Idea / Strategy:** Use the balanced cyanide leaching equations to identify the role of $\text{O}_2$ and the molar ratio of $\text{NaCN}$ to metal.

**Problem:** Compare the role of $\text{O}_2$ in leaching $\text{Ag}_2\text{S}$ versus native $\text{Au}$ in the MacArthur-Forest cyanide process, and state how many moles of $\text{Zn}$ are needed to precipitate $2\text{ mol}$ of $\text{Au}$ from $\text{Na}[\text{Au(CN)}_2]$.

**Solution:**
1. **In $\text{Ag}_2\text{S}$ leaching:** $\text{Ag}_2\text{S} + 4\text{NaCN} \rightleftharpoons 2\text{Na}[\text{Ag(CN)}_2] + \text{Na}_2\text{S}$ is reversible. Here, $\text{O}_2 + \text{H}_2\text{O}$ oxidises $\text{Na}_2\text{S}$ to $\text{Na}_2\text{SO}_4 + \text{S} + 2\text{NaOH}$ to make the reaction irreversible.
2. **In $\text{Au}$ leaching:** Native gold is in the $0$ oxidation state and must be oxidised to $\text{Au}^+$:

$$
4\text{Au} + 8\text{NaCN} + \text{O}_2 + 2\text{H}_2\text{O} \rightarrow 4\text{Na}[\text{Au(CN)}_2] + 4\text{NaOH}
$$

3. **Zinc displacement:** From $2\text{Na}[\text{Au(CN)}_2] + \text{Zn} \rightarrow \text{Na}_2[\text{Zn(CN)}_4] + 2\text{Au}$, exactly **$1\text{ mol}$ of $\text{Zn}$** is required to precipitate $2\text{ mol}$ of $\text{Au}$.

---

## Quick Formula Summary

| Metal / Process | Key Reaction / Electrolyte | Conditions / Purpose |
| :--- | :--- | :--- |
| **Tin** (Smelting) | $\text{SnSiO}_3 + \text{CaO} + \text{C} \rightarrow \text{Sn} + \text{CaSiO}_3 + \text{CO}$ | Reverberatory furnace at $1500\text{ K}$; $\text{CaO}$ flux removes $\text{SiO}_2$ |
| **Tin** (Electrorefining) | Electrolyte: $\text{SnSO}_4 + \text{dil. H}_2\text{SO}_4$ | Anode: Impure $\text{Sn}$; Cathode: Pure $\text{Sn}$ |
| **Lead** (Self-Reduction) | $\text{PbS} + 2\text{PbO} \rightarrow 3\text{Pb} + \text{SO}_2$ | High temperature, absence of air (low-impurity ore) |
| **Lead** (Bett's Refining) | Electrolyte: $\text{Pb}[\text{SiF}_6] + \text{H}_2\text{SiF}_6 + \text{gelatine}$ | Yields $99.95\%$ pure $\text{Pb}$ at cathode |
| **Magnesium** (Dow's) | $\text{MgCl}_2\cdot 6\text{H}_2\text{O} \xrightarrow{\Delta,\ \text{Dry HCl}(g)} \text{MgCl}_2 + 6\text{H}_2\text{O}$ | Electrolysis of $\text{MgCl}_2 + \text{NaCl} + \text{CaCl}_2$ at $973\text{--}1023\text{ K}$ |
| **Magnesium** (Pidgeon) | $2\text{CaO}\cdot\text{MgO} + \text{Fe-Si} \rightarrow 2\text{Mg}\uparrow + \text{Fe} + \text{Ca}_2\text{SiO}_4$ | $1150^\circ\text{C}$ ($1273\text{ K}$) under reduced pressure |
| **Sodium** (Down's Cell) | Cathode: $\text{Na}^+ + e^- \rightarrow \text{Na}$; Anode: $2\text{Cl}^- \rightarrow \text{Cl}_2 + 2e^-$ | Fused $\text{NaCl} + \text{CaCl}_2$; iron cathode, carbon anode |
| **Silver** (Cyanide) | $\text{Ag}_2\text{S} + 4\text{NaCN} \rightleftharpoons 2\text{Na}[\text{Ag(CN)}_2] + \text{Na}_2\text{S}$ | Air oxidises $\text{Na}_2\text{S}$; $\text{Zn}$ displaces $\text{Ag}$ |
| **Gold** (Cyanide) | $4\text{Au} + 8\text{NaCN} + \text{O}_2 + 2\text{H}_2\text{O} \rightarrow 4\text{Na}[\text{Au(CN)}_2] + 4\text{NaOH}$ | $\text{Zn}$ displaces $\text{Au}$; refined in $\text{AuCl}_3 + \text{dil. HCl}$ |

---

## Common Mistakes and JEE Traps

- **Trap 1   Heating $\text{MgCl}_2\cdot 6\text{H}_2\text{O}$ without $\text{HCl}(g)$:**
  - *Wrong:* Assuming simple heating gives anhydrous $\text{MgCl}_2$.
  - *Right:* Simple heating causes hydrolysis to $\text{MgO} + 5\text{H}_2\text{O} + 2\text{HCl}$. Dry $\text{HCl}(g)$ is mandatory to obtain anhydrous $\text{MgCl}_2$.

- **Trap 2   Confusing the reducing agent in the Pidgeon process vs. Dow's process:**
  - *Wrong:* Thinking dolomite is electrolysed directly in the Pidgeon process.
  - *Right:* Dow's process uses **electrolysis** of fused $\text{MgCl}_2$, whereas the Pidgeon process reduces calcined dolomite ($\text{CaO}\cdot\text{MgO}$) thermally with **ferrosilicon ($\text{Fe-Si}$)** under reduced pressure.

- **Trap 3   Mixing up the roles of $\text{CaCl}_2$ in Down's cell and $\text{O}_2$ in silver leaching:**
  - *Wrong:* Thinking $\text{CaCl}_2$ is added to Down's cell to extract calcium, or that $\text{O}_2$ is not needed when leaching $\text{Ag}_2\text{S}$.
  - *Right:* $\text{CaCl}_2$ lowers the melting point of $\text{NaCl}$, increases conductivity, and reduces corrosion; in $\text{Ag}_2\text{S}$ leaching, $\text{O}_2$ is essential to oxidise $\text{Na}_2\text{S}$ to $\text{Na}_2\text{SO}_4 + \text{S}$ so the equilibrium shifts irreversibly forward.

- **Trap 4   Confusing Parke's process with Cupellation:**
  - *Wrong:* Saying Parke's process oxidises lead to $\text{PbO}$.
  - *Right:* **Parke's process** separates $\text{Ag}$ from molten $\text{Pb}$ using molten $\text{Zn}$ based on the **distribution law** (higher solubility of $\text{Ag}$ in $\text{Zn}$, lower density and higher melting point of $\text{Zn/Ag}$), whereas **cupellation** removes remaining $\text{Pb}$ by **oxidation** to volatile $\text{PbO}$ in a bone-ash cupel.

---

## Quick Check (Try It Yourself)

1. Why is wolframite ($\text{FeWO}_4 + \text{MnWO}_4$) separated from cassiterite ($\text{SnO}_2$) using electromagnetic separation rather than gravity washing?

<details>
<summary>Show Answer & Explanation</summary>

Both cassiterite ($\text{SnO}_2$) and wolframite ($\text{FeWO}_4 + \text{MnWO}_4$) are heavy minerals, so gravity washing cannot separate them effectively. However, wolframite is **magnetic** while $\text{SnO}_2$ is **non-magnetic**, allowing electromagnetic separation to pull wolframite away cleanly.

</details>

2. In Bett's electrorefining of lead, what are the anode, cathode, and electrolyte, and why is gelatine added?

<details>
<summary>Show Answer & Explanation</summary>

The anode is **impure $\text{Pb}$**, the cathode is **pure $\text{Pb}$**, and the electrolyte is **$\text{Pb}[\text{SiF}_6] + \text{H}_2\text{SiF}_6 + \text{gelatine}$**. Gelatine is added to **adjust the viscosity** of the electrolyte, yielding $99.95\%$ pure lead at the cathode.

</details>

3. What gas is passed over molten magnesium during electrolysis of fused $\text{MgCl}_2$, and how is the liquid magnesium purified afterward?

<details>
<summary>Show Answer & Explanation</summary>

A stream of **coal gas** (an inert/protective gas stream) is passed through the pot to prevent oxidation of the freshly formed magnesium metal. The liquid magnesium is then purified by **distillation under reduced pressure** ($1\text{ mm of Hg}$ at $873\text{ K}$).

</details>

