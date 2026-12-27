# Sulphuric Acid, Oxoacids of Sulphur, and Thiosulphate

## Introduction

Have you ever wondered how a single chemical can power a car battery, help grow the food on your plate, and refine the fuel in a vehicle? **Sulphuric acid ($\text{H}_2\text{SO}_4$)** is so central to modern industry that a nation's industrial strength is often judged by the quantity of sulphuric acid it produces and consumes.

Think of concentrated sulphuric acid as a relentless "water magnet" and an acidic workhorse rolled into one: just as a dry sponge pulls moisture out of a damp table, concentrated $\text{H}_2\text{SO}_4$ strips water molecules right out of sugar, leaving behind pure black carbon. Alongside $\text{H}_2\text{SO}_4$, sulphur forms a rich family of **oxoacids** (oxygen-containing acids) and **sodium thiosulphate ($\text{Na}_2\text{S}_2\text{O}_3\cdot 5\text{H}_2\text{O}$)**, a classic laboratory reducing agent famous for its crisp reactions with halogens like iodine.

Before diving in, it helps to be comfortable with:
- Oxidation states and balancing redox equations
- Le Chatelier's principle (how temperature and pressure shift reversible equilibria)
- Basic acid–base equilibria and dissociation constants ($K_a$)

---

## Industrial Manufacture of Sulphuric Acid: The Contact Process

To make millions of tonnes of sulphuric acid cheaply and continuously, industry uses the **Contact Process**. The name comes from the crucial middle step, where $\text{SO}_2$ and $\text{O}_2$ gases must make direct *contact* on the surface of a solid catalyst ($\text{V}_2\text{O}_5$).

### Step-by-Step Chemistry of the Contact Process

1. **Generating $\text{SO}_2$:** Sulphur or sulphide ores (such as iron pyrites, $\text{FeS}_2$) are burned in air to produce sulphur dioxide:

$$
\text{S}(\text{s}) + \text{O}_2(\text{g}) \rightarrow \text{SO}_2(\text{g})
$$

$$
4\text{FeS}_2(\text{s}) + 11\text{O}_2(\text{g}) \rightarrow 2\text{Fe}_2\text{O}_3(\text{s}) + 8\text{SO}_2(\text{g})
$$

2. **Purifying the Gas Stream:** Before the gas reaches the catalyst, dust and catalyst poisons especially arsenic compounds must be completely removed, otherwise they ruin the $\text{V}_2\text{O}_5$ catalyst.
3. **Catalytic Oxidation of $\text{SO}_2$ to $\text{SO}_3$:** This is the key reversible, exothermic step:

$$
2\text{SO}_2(\text{g}) + \text{O}_2(\text{g}) \xrightleftharpoons{\text{V}_2\text{O}_5} 2\text{SO}_3(\text{g}) \qquad \Delta_r H^\circ = -196.6\text{ kJ mol}^{-1}
$$

Why are **$720\text{ K}$** and **$2\text{ bar}$** chosen in practice? Because the forward reaction is exothermic ($\Delta_r H^\circ < 0$) and reduces the number of gas moles ($3\text{ mol} \to 2\text{ mol}$, a decrease in volume), Le Chatelier's principle says **low temperature** and **high pressure** give the highest equilibrium yield. However, if the temperature is too low, the reaction rate becomes too slow. Operating at $720\text{ K}$ and $2\text{ bar}$ strikes a practical balance between fast kinetics and high yield.

4. **Absorption in Concentrated $\text{H}_2\text{SO}_4$ to Form Oleum:** $\text{SO}_3$ gas is absorbed in concentrated $\text{H}_2\text{SO}_4$ (not directly in water) to form **oleum** ($\text{H}_2\text{S}_2\text{O}_7$, pyrosulphuric acid):

$$
\text{SO}_3 + \text{H}_2\text{SO}_4 \rightarrow \text{H}_2\text{S}_2\text{O}_7\text{ (Oleum)}
$$

5. **Dilution of Oleum:** Oleum is diluted with water to obtain $\text{H}_2\text{SO}_4$ of the desired concentration. In industry, absorption and dilution are carried out simultaneously to keep the process continuous and reduce cost. The sulphuric acid obtained by the Contact Process is **$96\text{--}98\%$ pure**.

### Plant Flow Diagram

The complete purification and conversion train moves step by step from the burner to the absorption tower:

```mermaid
flowchart LR
    A["Sulphur Burner (S + Air -> Impure SO2 + O2)"] --> B["Dust Precipitator"]
    B --> C["Washing and Cooling Tower (Water spray -> Waste water)"]
    C --> D["Drying Tower (Conc. H2SO4 spray -> Waste acid)"]
    D --> E["Arsenic Purifier (Gelatinous hydrated ferric oxide)"]
    E --> F["Preheater"]
    F --> G["Catalytic Converter (V2O5 at 720 K, 2 bar -> SO3)"]
    G --> H["Quartz Absorption Tower (Conc. H2SO4 -> Oleum H2S2O7)"]
```

Each unit has a specific job: the **dust precipitator** settles solid particles, the **washing and cooling tower** scrubs soluble impurities with a water spray, the **drying tower** removes moisture using a spray of concentrated $\text{H}_2\text{SO}_4$, and the **arsenic purifier** containing **gelatinous hydrated ferric oxide** traps arsenic impurities before the **preheater** warms the dry gas for the $\text{V}_2\text{O}_5$ catalytic converter.

---

## Properties and Uses of Sulphuric Acid

### Physical Properties and Safe Dilution

Sulphuric acid is a colourless, dense, oily liquid. Its key physical constants are summarised below.

| Property | Value |
| :--- | :--- |
| Specific gravity (at $298\text{ K}$) | $1.84$ |
| Freezing point | $283\text{ K}$ |
| Boiling point | $611\text{ K}$ |
| Industrial purity (Contact Process) | $96\text{--}98\%$ |

Because $\text{H}_2\text{SO}_4$ dissolves in water with the evolution of a **large quantity of heat**, dilution must be done carefully: **concentrated acid must always be added slowly into water with constant stirring**, never water into concentrated acid.

### Chemical Properties

The reactions of sulphuric acid stem from four core characteristics:
1. Low volatility
2. Strong acidic character
3. Strong affinity for water (dehydrating nature)
4. Ability to act as an oxidising agent

### Low Volatility: Displacing Volatile Acids

Because $\text{H}_2\text{SO}_4$ has a high boiling point ($611\text{ K}$) and low volatility, it can displace more volatile acids from their metal salts ($\text{M} = \text{metal}$, $\text{X} = \text{F}, \text{Cl}, \text{NO}_3$):

$$
2\text{MX} + \text{H}_2\text{SO}_4 \rightarrow 2\text{HX} + \text{M}_2\text{SO}_4
$$

### Diprotic Acidic Character

In aqueous solution, $\text{H}_2\text{SO}_4$ ionises in two steps:

$$
\text{H}_2\text{SO}_4(\text{aq}) + \text{H}_2\text{O}(\text{l}) \rightarrow \text{H}_3\text{O}^+(\text{aq}) + \text{HSO}_4^-(\text{aq}) \qquad K_{a1} > 10\text{ (very large)}
$$

$$
\text{HSO}_4^-(\text{aq}) + \text{H}_2\text{O}(\text{l}) \rightarrow \text{H}_3\text{O}^+(\text{aq}) + \text{SO}_4^{2-}(\text{aq}) \qquad K_{a2} = 1.2 \times 10^{-2}
$$

Because $K_{a1} > 10$, $\text{H}_2\text{SO}_4$ is largely dissociated into $\text{H}^+$ and $\text{HSO}_4^-$ in water. Being diprotic, it forms two series of salts: **normal sulphates** (such as $\text{Na}_2\text{SO}_4$ and $\text{CuSO}_4$) and **acid sulphates** (such as $\text{NaHSO}_4$).

### Strong Dehydrating Agent

Concentrated $\text{H}_2\text{SO}_4$ dries wet gases that do not react with it and removes water from organic compounds. Its dehydration of carbohydrates produces black carbon (**charring**):

$$
\text{C}_{12}\text{H}_{22}\text{O}_{11} \xrightarrow{\text{conc. H}_2\text{SO}_4} 12\text{C} + 11\text{H}_2\text{O}
$$

$$
\text{C}_6\text{H}_{12}\text{O}_6 \xrightarrow{\text{conc. H}_2\text{SO}_4,\ -6\text{H}_2\text{O}} 6\text{C}
$$

It also dehydrates carboxylic acids such as oxalic acid and formic acid:

$$
(\text{COOH})_2 \xrightarrow{\text{conc. H}_2\text{SO}_4,\ -\text{H}_2\text{O}} \text{CO} + \text{CO}_2
$$

$$
\text{HCO}_2\text{H} \xrightarrow{-\text{H}_2\text{O}} \text{CO}
$$

**Important comparison:** $\text{P}_2\text{O}_5$ ($\text{P}_4\text{O}_{10}$) is an even stronger dehydrating agent than $\text{H}_2\text{SO}_4$ it can dehydrate $\text{H}_2\text{SO}_4$ itself to $\text{SO}_3$:

$$
\text{H}_2\text{SO}_4 + \text{P}_2\text{O}_5 \rightarrow 2\text{HPO}_3 + \text{SO}_3
$$

### Moderately Strong Oxidising Agent

Hot concentrated $\text{H}_2\text{SO}_4$ is a moderately strong oxidising agent, intermediate in strength between phosphoric acid and nitric acid. Both metals and non-metals are oxidised while $\text{H}_2\text{SO}_4$ is reduced to $\text{SO}_2$:

$$
\text{Cu} + 2\text{H}_2\text{SO}_4(\text{conc.}) \rightarrow \text{CuSO}_4 + \text{SO}_2 + 2\text{H}_2\text{O}
$$

$$
2\text{HX} + \text{H}_2\text{SO}_4(\text{conc.}) \rightarrow \text{X}_2 + \text{SO}_2 + 2\text{H}_2\text{O} \qquad (\text{X} = \text{Br}, \text{I})
$$

$$
3\text{S} + 2\text{H}_2\text{SO}_4(\text{conc.}) \rightarrow 3\text{SO}_2 + 2\text{H}_2\text{O}
$$

$$
\text{C} + 2\text{H}_2\text{SO}_4(\text{conc.}) \rightarrow \text{CO}_2 + 2\text{SO}_2 + 2\text{H}_2\text{O}
$$

$$
2\text{P} + 5\text{H}_2\text{SO}_4(\text{conc.}) \rightarrow 2\text{H}_3\text{PO}_4 + 5\text{SO}_2 + 2\text{H}_2\text{O}
$$

### Reaction with $\text{PCl}_5$

With phosphorus pentachloride, $\text{H}_2\text{SO}_4$ reacts to give **sulphuryl chloride ($\text{SO}_2\text{Cl}_2$)**, a good chlorinating agent (also formed by $\text{SO}_2 + \text{Cl}_2 \rightarrow \text{SO}_2\text{Cl}_2$):

$$
\text{H}_2\text{SO}_4 + 2\text{PCl}_5 \rightarrow \text{SO}_2\text{Cl}_2 + 2\text{POCl}_3 + 2\text{HCl}
$$

### Industrial Uses of Sulphuric Acid

The bulk of $\text{H}_2\text{SO}_4$ is consumed in manufacturing **fertilisers** (such as ammonium sulphate and superphosphate). Its other major uses are:
- Petroleum refining
- Manufacture of pigments, paints, and dyestuff intermediates
- Detergent industry
- Metallurgical applications (cleansing metals before enamelling, electroplating, and galvanising)
- Storage batteries
- Manufacture of nitrocellulose products
- Laboratory reagent

---

## Oxoacids of Sulphur

Sulphur forms a wide series of oxoacids: $\text{H}_2\text{SO}_3$, $\text{H}_2\text{S}_2\text{O}_3$, $\text{H}_2\text{S}_2\text{O}_4$, $\text{H}_2\text{S}_2\text{O}_5$, $\text{H}_2\text{S}_x\text{O}_6$ ($x = 2\text{ to }5$), $\text{H}_2\text{SO}_4$, $\text{H}_2\text{S}_2\text{O}_7$, $\text{H}_2\text{SO}_5$, and $\text{H}_2\text{S}_2\text{O}_8$. Several of these are unstable as free acids and cannot be isolated pure, so they are known only in aqueous solution or as their salts.

### Structures of Key Oxoacids

To understand their reactivity and basicity, count the $-\text{OH}$ groups (ionisable protons), $\text{S}=\text{O}$ double bonds, and any bridging linkages ($-\text{O}-$ or $-\text{O}-\text{O}-$):

![Structural formula of peroxodisulphuric acid H2S2O8](assets/peroxodisulfuric-acid-structure.webp)
*Figure: Structural formula of peroxodisulphuric acid (H2S2O8) showing the S-O-O-S peroxo bridge.*

![Structural formula of pyrosulphuric acid H2S2O7](assets/pyrosulfuric-acid-structure.webp)
*Figure: Structural formula of pyrosulphuric acid (oleum, H2S2O7) showing the central S-O-S oxo bridge.*

![Structural formula of sulphuric acid H2SO4](assets/sulfuric-acid-structure.webp)
*Figure: Structural formula of sulphuric acid (H2SO4) showing two S=O double bonds and two -OH groups.*

| Oxoacid | Formula | Key Structural Features |
| :--- | :--- | :--- |
| Sulphurous acid | $\text{H}_2\text{SO}_3$ | One lone pair on $\text{S}$, one $\text{S}=\text{O}$, two $-\text{OH}$ groups |
| Sulphuric acid | $\text{H}_2\text{SO}_4$ | Two $\text{S}=\text{O}$ bonds, two $-\text{OH}$ groups (tetrahedral around $\text{S}$) |
| Peroxodisulphuric acid | $\text{H}_2\text{S}_2\text{O}_8$ | Two $\text{S}$ centres, each with two $\text{S}=\text{O}$ and one $-\text{OH}$, joined by a peroxo $-\text{O}-\text{O}-$ bridge |
| Pyrosulphuric acid (Oleum) | $\text{H}_2\text{S}_2\text{O}_7$ | Two $\text{S}$ centres, each with two $\text{S}=\text{O}$ and one $-\text{OH}$, joined by an oxo $-\text{O}-$ bridge |

Notice that all four of these important oxoacids have **two $-\text{OH}$ groups**, making each of them **dibasic** (diprotic).

---

## Sodium Thiosulphate ($\text{Na}_2\text{S}_2\text{O}_3\cdot 5\text{H}_2\text{O}$)

Sodium thiosulphate crystallises as monoclinic crystals of the pentahydrate, $\text{Na}_2\text{S}_2\text{O}_3\cdot 5\text{H}_2\text{O}$. Think of thiosulphate ($\text{S}_2\text{O}_3^{2-}$) as a sulphate ion ($\text{SO}_4^{2-}$) in which one oxygen atom has been replaced by a sulphur atom (*thio* means sulphur).

### Six Preparation Methods

1. **Boiling $\text{Na}_2\text{SO}_3$ with Sulphur:** Boiling sodium sulphite solution with powdered sulphur followed by evaporation gives monoclinic crystals of $\text{Na}_2\text{S}_2\text{O}_3\cdot 5\text{H}_2\text{O}$:

$$
\text{Na}_2\text{SO}_3(\text{aq}) + \text{S} \xrightarrow{\text{boiling}} \text{Na}_2\text{S}_2\text{O}_3 \xrightarrow{\text{evaporation}} \text{Na}_2\text{S}_2\text{O}_3\cdot 5\text{H}_2\text{O}
$$

*(Here $\text{Na}_2\text{SO}_3$ itself can be generated by passing $\text{SO}_2$ into $\text{Na}_2\text{CO}_3$: $\text{Na}_2\text{CO}_3 + 2\text{SO}_2 + \text{H}_2\text{O} \rightarrow 2\text{NaHSO}_3 + \text{CO}_2$, followed by $2\text{NaHSO}_3 + \text{Na}_2\text{CO}_3 \rightarrow 2\text{Na}_2\text{SO}_3 + \text{H}_2\text{O} + \text{CO}_2$.)*

2. **From Salt Cake and Coke:** Roasting salt cake ($\text{Na}_2\text{SO}_4$) with coke ($4\text{C}$) gives $\text{Na}_2\text{S}$, into which $\text{SO}_2$ is passed:

$$
\text{Na}_2\text{SO}_4 + 4\text{C} \xrightarrow{\text{roasting}} \text{Na}_2\text{S} + 4\text{CO}
$$

$$
3\text{SO}_2 + 2\text{Na}_2\text{S} \rightarrow 2\text{Na}_2\text{S}_2\text{O}_3 + \text{S}
$$

3. **From $\text{Na}_2\text{S}$, $\text{Na}_2\text{CO}_3$, and $\text{SO}_2$:**

$$
2\text{Na}_2\text{S} + \text{Na}_2\text{CO}_3 + 4\text{SO}_2 \rightarrow 3\text{Na}_2\text{S}_2\text{O}_3 + \text{CO}_2
$$

4. **Boiling Sulphur with Alkalis ($\text{NaOH}$ or $\text{Ca(OH)}_2$):**

$$
6\text{NaOH} + 4\text{S} \rightarrow \text{Na}_2\text{S}_2\text{O}_3 + 2\text{Na}_2\text{S} + 3\text{H}_2\text{O}
$$

$$
3\text{Ca(OH)}_2 + 12\text{S} \rightarrow \text{CaS}_2\text{O}_3 + 2\text{CaS}_5 + 3\text{H}_2\text{O}
$$

5. **Spring Reaction:** Treating a mixture of $\text{Na}_2\text{SO}_3$ and $\text{Na}_2\text{S}$ with iodine:

$$
\text{Na}_2\text{SO}_3 + \text{Na}_2\text{S} + \text{I}_2 \rightarrow \text{Na}_2\text{S}_2\text{O}_3 + 2\text{NaI}
$$

6. **Aerial Oxidation of $\text{Na}_2\text{S}$:** Sodium sulphide is readily oxidised by air in the presence of water:

$$
2\text{Na}_2\text{S} + 2\text{O}_2 + \text{H}_2\text{O} \rightarrow \text{Na}_2\text{S}_2\text{O}_3 + 2\text{NaOH}
$$

### Thermal Decomposition and Acid Reaction

On heating strongly, anhydrous $\text{Na}_2\text{S}_2\text{O}_3$ disproportionates into sodium pentasulphide and sodium sulphate:

$$
4\text{Na}_2\text{S}_2\text{O}_3 \xrightarrow{\Delta} \text{Na}_2\text{S}_5 + 3\text{Na}_2\text{SO}_4
$$

When treated with dilute acid ($\text{H}^+$), thiosulphuric acid ($\text{H}_2\text{S}_2\text{O}_3$) forms transiently and immediately decomposes to give $\text{SO}_2$ gas and a **white turbidity of elemental sulphur**:

$$
\text{Na}_2\text{S}_2\text{O}_3 + 2\text{H}^+ \rightarrow \text{H}_2\text{S}_2\text{O}_3 \rightarrow \text{H}_2\text{O} + \text{SO}_2 + \text{S}\downarrow\text{ (white turbidity)}
$$

### Key Redox Reactions of Thiosulphate

Thiosulphate behaves differently depending on the oxidising strength of the halogen species:

![Structural formula of tetrathionate ion S4O6^2-](content/jee/chemistry/redox-reactions/assets/tetrathionate-ion-2d.webp)
*Figure: Structure of the tetrathionate ion (S4O6^2-), formed when thiosulphate reacts with iodine.*

- **With Iodine ($\text{I}_2$):** A mild oxidising agent converts thiosulphate quantitatively to the **tetrathionate ion ($\text{S}_4\text{O}_6^{2-}$)**:

$$
2\text{S}_2\text{O}_3^{2-} + \text{I}_2 \rightarrow \text{S}_4\text{O}_6^{2-} + 2\text{I}^-
$$

- **With Chlorine Water or Bromine Water:** Stronger oxidising agents oxidise thiosulphate to **sulphate ($\text{SO}_4^{2-}$)** and **elemental sulphur ($\text{S}$)**:

$$
\text{S}_2\text{O}_3^{2-} + \text{X}_2 + \text{H}_2\text{O} \rightarrow \text{SO}_4^{2-} + \text{S} + 2\text{HX} \qquad (\text{X} = \text{Cl}, \text{Br})
$$

With excess chlorine water, oxidation proceeds completely to sulphate without leaving free sulphur:

$$
\text{Na}_2\text{S}_2\text{O}_3 + 4\text{Cl}_2 + 5\text{H}_2\text{O} \rightarrow \text{Na}_2\text{SO}_4 + \text{H}_2\text{SO}_4 + 8\text{HCl}
$$

- **With Hypoiodite ($\text{OI}^-$) in Alkaline Medium:**

$$
\text{S}_2\text{O}_3^{2-} + 4\text{OI}^- + 2\text{OH}^- \rightarrow 2\text{SO}_4^{2-} + 4\text{I}^- + \text{H}_2\text{O}
$$

---

## Worked Examples

### Example 1: Choosing Conditions in the Contact Process

In the Contact Process step $2\text{SO}_2(\text{g}) + \text{O}_2(\text{g}) \rightleftharpoons 2\text{SO}_3(\text{g})$ with $\Delta_r H^\circ = -196.6\text{ kJ mol}^{-1}$, why is the plant operated at $720\text{ K}$ rather than room temperature ($298\text{ K}$)?

**Idea / Strategy:** Compare thermodynamic favourability (Le Chatelier's principle) against kinetic rate, as both govern industrial yield per hour.

1. Since $\Delta_r H^\circ = -196.6\text{ kJ mol}^{-1} < 0$, lowering the temperature shifts the equilibrium to the right and increases the equilibrium percentage of $\text{SO}_3$.
2. However, at very low temperatures (such as $298\text{ K}$), the reaction rate is far too slow even in the presence of $\text{V}_2\text{O}_5$.
3. Operating at **$720\text{ K}$** and **$2\text{ bar}$** gives a fast enough reaction rate while still maintaining a high conversion to $\text{SO}_3$.

### Example 2: Distinguishing $\text{H}_2\text{SO}_4$ as a Dehydrating Agent vs. Oxidising Agent

Identify the role of concentrated $\text{H}_2\text{SO}_4$ in each of these two reactions:
(a) $(\text{COOH})_2 \xrightarrow{\text{conc. H}_2\text{SO}_4} \text{CO} + \text{CO}_2 + \text{H}_2\text{O}$
(b) $\text{C} + 2\text{H}_2\text{SO}_4(\text{conc.}) \rightarrow \text{CO}_2 + 2\text{SO}_2 + 2\text{H}_2\text{O}$

**Idea / Strategy:** Check whether the oxidation state of sulphur changes from $+6$ in $\text{H}_2\text{SO}_4$ to $+4$ in $\text{SO}_2$, or whether $\text{H}_2\text{SO}_4$ simply removes $\text{H}_2\text{O}$.

1. In **(a)**, $\text{H}_2\text{SO}_4$ is not reduced to $\text{SO}_2$; it removes one molecule of $\text{H}_2\text{O}$ from oxalic acid ($\text{C}_2\text{H}_2\text{O}_4 - \text{H}_2\text{O} = \text{CO} + \text{CO}_2$). Therefore, $\text{H}_2\text{SO}_4$ acts as a **dehydrating agent**.
2. In **(b)**, carbon is oxidised from $0$ to $+4$ ($\text{CO}_2$), while sulphur in $\text{H}_2\text{SO}_4$ is reduced from $+6$ to $+4$ ($\text{SO}_2$). Therefore, $\text{H}_2\text{SO}_4$ acts as an **oxidising agent**.

### Example 3: Comparing Products of Thiosulphate with $\text{I}_2$ vs. $\text{Cl}_2$ Water

Explain why $\text{Na}_2\text{S}_2\text{O}_3$ gives $\text{S}_4\text{O}_6^{2-}$ with $\text{I}_2$ but $\text{SO}_4^{2-}$ with excess $\text{Cl}_2$ water.

**Idea / Strategy:** Compare the oxidising power of $\text{I}_2$ versus $\text{Cl}_2$ and compute the change in average oxidation state of sulphur.

1. In $\text{S}_2\text{O}_3^{2-}$, the average oxidation state of sulphur is $+2$.
2. $\text{I}_2$ is a milder oxidising agent and oxidises $\text{S}_2\text{O}_3^{2-}$ only to $\text{S}_4\text{O}_6^{2-}$ (average oxidation state $+2.5$):

$$
2\text{S}_2\text{O}_3^{2-} + \text{I}_2 \rightarrow \text{S}_4\text{O}_6^{2-} + 2\text{I}^-
$$

3. $\text{Cl}_2$ is a much stronger oxidising agent and oxidises sulphur all the way to its highest oxidation state $+6$ in $\text{SO}_4^{2-}$:

$$
\text{Na}_2\text{S}_2\text{O}_3 + 4\text{Cl}_2 + 5\text{H}_2\text{O} \rightarrow \text{Na}_2\text{SO}_4 + \text{H}_2\text{SO}_4 + 8\text{HCl}
$$

---

## Quick Formula Summary

| Quantity / Process | Formula / Expression | Meaning / Units or Conditions |
| :--- | :--- | :--- |
| Contact Process oxidation | $2\text{SO}_2 + \text{O}_2 \xrightleftharpoons{\text{V}_2\text{O}_5} 2\text{SO}_3$ | $\Delta_r H^\circ = -196.6\text{ kJ mol}^{-1}$; $720\text{ K}$, $2\text{ bar}$ |
| Oleum formation | $\text{SO}_3 + \text{H}_2\text{SO}_4 \rightarrow \text{H}_2\text{S}_2\text{O}_7$ | Absorption in conc. $\text{H}_2\text{SO}_4$ |
| $\text{H}_2\text{SO}_4$ ionisation | $K_{a1} > 10$, $K_{a2} = 1.2 \times 10^{-2}$ | Strong first dissociation; weaker second |
| Physical constants of $\text{H}_2\text{SO}_4$ | Sp. gr. $= 1.84$ ($298\text{ K}$), f.p. $= 283\text{ K}$, b.p. $= 611\text{ K}$ | Purity $96\text{--}98\%$ from Contact Process |
| Stronger dehydrating agent | $\text{H}_2\text{SO}_4 + \text{P}_2\text{O}_5 \rightarrow 2\text{HPO}_3 + \text{SO}_3$ | $\text{P}_2\text{O}_5$ dehydrates $\text{H}_2\text{SO}_4$ |
| Chlorination with $\text{PCl}_5$ | $\text{H}_2\text{SO}_4 + 2\text{PCl}_5 \rightarrow \text{SO}_2\text{Cl}_2 + 2\text{POCl}_3 + 2\text{HCl}$ | Produces sulphuryl chloride |
| Thiosulphate + acid | $\text{Na}_2\text{S}_2\text{O}_3 + 2\text{H}^+ \rightarrow \text{H}_2\text{O} + \text{SO}_2 + \text{S}\downarrow$ | White turbidity of $\text{S}$ |
| Thiosulphate + $\text{I}_2$ | $2\text{S}_2\text{O}_3^{2-} + \text{I}_2 \rightarrow \text{S}_4\text{O}_6^{2-} + 2\text{I}^-$ | Forms tetrathionate ion |

---

## Common Mistakes and JEE Traps

1. **Adding water to concentrated $\text{H}_2\text{SO}_4$:**
   - **Wrong:** Pouring water into concentrated $\text{H}_2\text{SO}_4$ during dilution.
   - **Right:** Dilution is highly exothermic; always add concentrated $\text{H}_2\text{SO}_4$ **slowly into water with constant stirring** so the large heat is safely absorbed.

2. **Confusing the roles of the arsenic purifier and drying tower:**
   - **Wrong:** Thinking conc. $\text{H}_2\text{SO}_4$ removes arsenic impurities.
   - **Right:** Conc. $\text{H}_2\text{SO}_4$ in the drying tower removes moisture; **gelatinous hydrated ferric oxide** in the arsenic purifier removes arsenic impurities.

3. **Assuming $\text{H}_2\text{SO}_4$ is the strongest dehydrating agent:**
   - **Wrong:** Treating $\text{H}_2\text{SO}_4$ as stronger than $\text{P}_2\text{O}_5$.
   - **Right:** $\text{P}_2\text{O}_5$ is a stronger dehydrating agent than $\text{H}_2\text{SO}_4$ and converts $\text{H}_2\text{SO}_4$ into $\text{SO}_3$ and $\text{HPO}_3$.

4. **Mixing up thiosulphate products with $\text{I}_2$ vs. $\text{Cl}_2$:**
   - **Wrong:** Writing $\text{SO}_4^{2-}$ for the reaction of $\text{Na}_2\text{S}_2\text{O}_3$ with $\text{I}_2$.
   - **Right:** $\text{I}_2$ oxidises $\text{S}_2\text{O}_3^{2-}$ to $\text{S}_4\text{O}_6^{2-}$, whereas $\text{Cl}_2$ water (or $\text{OI}^-$ in alkali) oxidises it to $\text{SO}_4^{2-}$.

---

## Quick Check (Try It Yourself)

1. What substance is placed inside the arsenic purifier of a Contact Process plant, and why must arsenic be removed before the catalytic converter?

<details>
<summary>Show Answer & Explanation</summary>

The arsenic purifier contains **gelatinous hydrated ferric oxide**. Arsenic compounds act as impurities that poison the $\text{V}_2\text{O}_5$ catalyst in the catalytic converter, so they must be removed before the gas stream enters the converter.

</details>

2. Write the balanced chemical equation for the dehydration of oxalic acid by concentrated $\text{H}_2\text{SO}_4$.

<details>
<summary>Show Answer & Explanation</summary>

Concentrated $\text{H}_2\text{SO}_4$ removes one molecule of water from oxalic acid, leaving behind carbon monoxide and carbon dioxide:

$$(\text{COOH})_2 \xrightarrow{\text{conc. H}_2\text{SO}_4} \text{CO} + \text{CO}_2 + \text{H}_2\text{O}$$

</details>

3. What is observed when dilute acid is added to an aqueous solution of $\text{Na}_2\text{S}_2\text{O}_3$, and what are the products formed?

<details>
<summary>Show Answer & Explanation</summary>

A **white turbidity** of elemental sulphur ($\text{S}\downarrow$) appears along with $\text{SO}_2$ gas and water, because the intermediate thiosulphuric acid ($\text{H}_2\text{S}_2\text{O}_3$) is unstable and decomposes immediately:

$$\text{Na}_2\text{S}_2\text{O}_3 + 2\text{H}^+ \rightarrow \text{H}_2\text{S}_2\text{O}_3 \rightarrow \text{H}_2\text{O} + \text{SO}_2 + \text{S}\downarrow$$

</details>

