## Introduction

Transition metals sit in the middle of the periodic table and are famous for adopting multiple oxidation states. Two of their highest-oxidation-state oxyanions dichromate ($\text{Cr}_2\text{O}_7^{2-}$, containing $\text{Cr}$ in the $+6$ state) and permanganate ($\text{MnO}_4^-$, containing $\text{Mn}$ in the $+7$ state) give us two of the most powerful and widely used oxidising agents in chemistry: **potassium dichromate** ($\text{K}_2\text{Cr}_2\text{O}_7$) and **potassium permanganate** ($\text{KMnO}_4$).

Why do these two compounds matter? In analytical laboratories, $\text{K}_2\text{Cr}_2\text{O}_7$ serves as a rock-solid **primary standard** for volumetric titrations, while $\text{KMnO}_4$ is a staple self-indicating oxidising agent in both analytical and preparative organic chemistry, as well as an industrial bleaching and decolourising agent.

Think of an oxidising agent like a **high-voltage battery** waiting to pull electrons from whatever it touches. Because chromium in $\text{Cr}_2\text{O}_7^{2-}$ ($+6$) and manganese in $\text{MnO}_4^-$ ($+7$) are stripped of their valence electrons, they strongly attract electrons from reducing agents such as $\text{Fe}^{2+}$, $\text{I}^-$, $\text{Sn}^{2+}$, and $\text{H}_2\text{S}$.

**Prerequisites:** You should be comfortable with basic oxidation number calculations, balancing redox half-reactions in acidic and neutral media, and the concept of primary standards in volumetric analysis.

---

## Potassium Dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$)

### Preparation of $\text{K}_2\text{Cr}_2\text{O}_7$

Potassium dichromate is prepared in a sequence of steps starting from chromite ore ($\text{FeCr}_2\text{O}_4$), which is first converted into sodium chromate ($\text{Na}_2\text{CrO}_4$), then acidified to sodium dichromate ($\text{Na}_2\text{Cr}_2\text{O}_7$), and finally converted into $\text{K}_2\text{Cr}_2\text{O}_7$ by double decomposition.

```mermaid
flowchart TD
    A["Chromite Ore (FeCr2O4) + Na2CO3 + CaO + O2 (1000-1300 C)"] --> B["Dissolve in water & filter"]
    B --> C["Residue: Fe2O3"]
    B --> D["Filtrate: Na2CrO4"]
    D --> E["Add conc. H2SO4"]
    E --> F["Crystallise Na2SO4 first (solubility peaks near 32 C)"]
    F --> G["Evaporate to get red Na2Cr2O7.2H2O"]
    G --> H["Hot conc. Na2Cr2O7 + 2KCl (double decomposition)"]
    H --> I["NaCl crystallises hot -> filter off"]
    I --> J["Cool filtrate -> K2Cr2O7 crystallises out"]
```

**Step 1: Conversion of chromite ore to sodium chromate ($\text{Na}_2\text{CrO}_4$).**
Chromite ore is heated to red hot ($1000^\circ\text{C}\text{--}1300^\circ\text{C}$) with sodium carbonate in the presence of air. Lime ($\text{CaO}$) is added along with $\text{Na}_2\text{CO}_3$ to keep the mass porous so air has access to all parts and to prevent fusion.

$$
4\text{FeCr}_2\text{O}_4 + 8\text{Na}_2\text{CO}_3 + 7\text{O}_2 \xrightarrow{1000^\circ\text{C}\text{--}1300^\circ\text{C}} 8\text{Na}_2\text{CrO}_4 + 2\text{Fe}_2\text{O}_3 + 8\text{CO}_2
$$

When the cooled mass is dissolved in water and filtered, insoluble $\text{Fe}_2\text{O}_3$ remains as the residue, while soluble $\text{Na}_2\text{CrO}_4$ passes into the filtrate.

**Step 2: Acidification of $\text{Na}_2\text{CrO}_4$ with concentrated $\text{H}_2\text{SO}_4$.**
The yellow solution of sodium chromate is treated with concentrated sulphuric acid to convert chromate into dichromate:

$$
2\text{Na}_2\text{CrO}_4 + \text{H}_2\text{SO}_4\text{ (conc.)} \longrightarrow \text{Na}_2\text{SO}_4 + \text{Na}_2\text{Cr}_2\text{O}_7 + \text{H}_2\text{O}
$$

Notice that $\text{Na}_2\text{SO}_4$ is a by-product in the same solution. Its solubility in water **increases up to $32^\circ\text{C}$ and then decreases** above $32^\circ\text{C}$. By choosing a suitable temperature, $\text{Na}_2\text{SO}_4$ is crystallised out first and separated. On further evaporation of the remaining solution, sodium dichromate crystallises out as red crystals of $\text{Na}_2\text{Cr}_2\text{O}_7\text{.2H}_2\text{O}$.

**Step 3: Double decomposition with $\text{KCl}$.**
Sodium dichromate is much more soluble in water than potassium dichromate. Treating a hot, concentrated solution of $\text{Na}_2\text{Cr}_2\text{O}_7$ with potassium chloride ($\text{KCl}$) triggers a double decomposition reaction:

$$
\text{Na}_2\text{Cr}_2\text{O}_7\text{ (hot conc.)} + 2\text{KCl} \longrightarrow \text{K}_2\text{Cr}_2\text{O}_7 + 2\text{NaCl}
$$

Because $\text{NaCl}$ is less soluble in hot water than $\text{K}_2\text{Cr}_2\text{O}_7$, $\text{NaCl}$ crystallises out first from the hot solution and is filtered off. Upon cooling the filtrate, orange-red crystals of $\text{K}_2\text{Cr}_2\text{O}_7$ crystallise out.

---

### pH-Dependent Interconversion of Chromate and Dichromate

In aqueous solution, chromate ($\text{CrO}_4^{2-}$) and dichromate ($\text{Cr}_2\text{O}_7^{2-}$) ions exist in a dynamic, pH-dependent equilibrium. Importantly, **the oxidation state of chromium is $+6$ in both ions** converting one to the other is an acid-base condensation/hydrolysis process, *not* a redox reaction.

- **In acidic medium (low pH):** Adding $\text{H}^+$ shifts the equilibrium toward dichromate:

$$
2\text{CrO}_4^{2-} + 2\text{H}^+ \longrightarrow \text{Cr}_2\text{O}_7^{2-} + \text{H}_2\text{O}
$$

- **In basic/alkaline medium (high pH):** Adding $\text{OH}^-$ shifts the equilibrium back to chromate:

$$
\text{Cr}_2\text{O}_7^{2-} + 2\text{OH}^- \longrightarrow 2\text{CrO}_4^{2-} + \text{H}_2\text{O}
$$

---

### Structures of Chromate and Dichromate Ions

Understanding the geometry of these two ions explains why their $\text{Cr}-\text{O}$ bond lengths differ.

- **Chromate ion ($\text{CrO}_4^{2-}$):** The central $\text{Cr}$ atom is surrounded by four oxygen atoms in a **tetrahedral** arrangement.
- **Dichromate ion ($\text{Cr}_2\text{O}_7^{2-}$):** Consists of **two tetrahedra sharing one corner** (a single bridging oxygen atom).
  - The $\text{Cr}-\text{O}-\text{Cr}$ bond angle at the shared oxygen is **$126^\circ$**.
  - The **bridging $\text{Cr}-\text{O}$ bond length** is **$179\text{ pm}$**.
  - The **terminal $\text{Cr}-\text{O}$ bond length** is **$163\text{ pm}$**.

Because each terminal oxygen shares multiple-bond character with only one chromium atom, the terminal $\text{Cr}-\text{O}$ bonds ($163\text{ pm}$) are shorter and stronger than the bridging $\text{Cr}-\text{O}$ bonds ($179\text{ pm}$), where the oxygen must bond to two chromium atoms.

| Property | Chromate Ion ($\text{CrO}_4^{2-}$) | Dichromate Ion ($\text{Cr}_2\text{O}_7^{2-}$) |
| :--- | :--- | :--- |
| Oxidation state of $\text{Cr}$ | $+6$ | $+6$ |
| Geometry | Tetrahedral | Two corner-sharing tetrahedra |
| $\text{Cr}-\text{O}-\text{Cr}$ bond angle | Not applicable | $126^\circ$ |
| Bridging $\text{Cr}-\text{O}$ bond length | Not applicable | $179\text{ pm}$ |
| Terminal $\text{Cr}-\text{O}$ bond length | Equal $\text{Cr}-\text{O}$ bonds | $163\text{ pm}$ |
| Favoured pH condition | Alkaline / basic ($\text{OH}^-$) | Acidic ($\text{H}^+$) |

---

### Solubility and Analytical Use: $\text{Na}_2\text{Cr}_2\text{O}_7$ vs $\text{K}_2\text{Cr}_2\text{O}_7$

Both $\text{Na}_2\text{Cr}_2\text{O}_7$ and $\text{K}_2\text{Cr}_2\text{O}_7$ are strong oxidising agents, but they serve different practical roles because of their physical properties:

- **Sodium dichromate ($\text{Na}_2\text{Cr}_2\text{O}_7$):** Has **greater solubility in water**, making it extensively used as an oxidising agent in **organic chemistry**. However, $\text{Na}_2\text{Cr}_2\text{O}_7$ is **deliquescent** (it absorbs moisture from the air), so its mass and solution concentration change over time meaning it **cannot** be used as a primary standard.
- **Potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$):** Contains **no water of crystallisation** and is **not deliquescent**. Because it can be weighed accurately on a chemical balance and dissolved in a measured volume of water to give a solution of exact known strength, $\text{K}_2\text{Cr}_2\text{O}_7$ is used as a **primary standard in volumetric analysis** (for example, standardising $\text{Na}_2\text{S}_2\text{O}_3$ solutions in iodometry).

---

### Acidic Oxidising Action of Potassium Dichromate

In acidic solution, the dichromate ion acts as a powerful oxidising agent, getting reduced from $\text{Cr}(+6)$ to green $\text{Cr}^{3+}$ ($+3$) according to the half-reaction:

$$
\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O} \quad (E^\circ = 1.33\text{ V})
$$

Notice that $1\text{ mol}$ of $\text{Cr}_2\text{O}_7^{2-}$ accepts **$6\text{ mol}$ of electrons**. To write the balanced ionic equation for any reducing agent, simply match its oxidation half-reaction to $6e^-$ and add the two half-reactions together:

1. **Iodides ($\text{I}^-$) to iodine ($\text{I}_2$):**

$$
6\text{I}^- \longrightarrow 3\text{I}_2 + 6e^-
$$

2. **Hydrogen sulphide ($\text{H}_2\text{S}$) to sulphur ($\text{S}$):**

$$
3\text{H}_2\text{S} \longrightarrow 6\text{H}^+ + 3\text{S} + 6e^-
$$

3. **Tin(II) ($\text{Sn}^{2+}$) to tin(IV) ($\text{Sn}^{4+}$):**

$$
3\text{Sn}^{2+} \longrightarrow 3\text{Sn}^{4+} + 6e^-
$$

4. **Iron(II) ($\text{Fe}^{2+}$) to iron(III) ($\text{Fe}^{3+}$):**

$$
6\text{Fe}^{2+} \longrightarrow 6\text{Fe}^{3+} + 6e^-
$$

Adding the $\text{Fe}^{2+}$ half-reaction to the dichromate half-reaction gives the full ionic equation:

$$
\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{Fe}^{2+} \longrightarrow 2\text{Cr}^{3+} + 6\text{Fe}^{3+} + 7\text{H}_2\text{O}
$$

---

## Potassium Permanganate ($\text{KMnO}_4$)

In potassium permanganate, manganese is in its highest oxidation state ($+7$) inside the purple, tetrahedral **permanganate ion ($\text{MnO}_4^-$)**. Like dichromate, it is a potent oxidising agent, and its behaviour depends on the reaction medium, laboratory preparation method, and temperature.

### Structure of the Permanganate Ion

The permanganate ion ($\text{MnO}_4^-$) has a **tetrahedral** geometry with manganese at the centre surrounded by four oxygen atoms.

---

### Oxidising Property in Neutral or Weakly Acidic Solution

In neutral or weakly acidic solutions, $\text{KMnO}_4$ oxidises $\text{Mn}^{2+}$ salts (such as $\text{MnSO}_4$) to insoluble manganese(IV) oxide ($\text{MnO}_2$), in the presence of $\text{Zn}^{2+}$ ions or $\text{ZnO}$:

$$
2\text{KMnO}_4 + 3\text{MnSO}_4 + 2\text{H}_2\text{O} \xrightarrow{\text{Zn}^{2+}\text{ or }\text{ZnO}} 5\text{MnO}_2 + \text{K}_2\text{SO}_4 + 2\text{H}_2\text{SO}_4
$$

In ionic form, this reaction is:

$$
2\text{MnO}_4^- + 3\text{Mn}^{2+} + 2\text{H}_2\text{O} \longrightarrow 5\text{MnO}_2 + 4\text{H}^+
$$

**Why is $\text{Zn}^{2+}$ or $\text{ZnO}$ required?** In the absence of $\text{Zn}^{2+}$ ions, some of the $\text{Mn}^{2+}$ ions escape complete oxidation by forming an insoluble precipitate of **manganous permanganite**, $\text{Mn}^{\text{II}}[\text{Mn}^{\text{IV}}\text{O}_3]$. Adding $\text{Zn}^{2+}$ or $\text{ZnO}$ prevents this side-product from trapping $\text{Mn}^{2+}$.

---

### Laboratory Conversion of $\text{Mn}^{2+}$ to $\text{MnO}_4^-$

Because $\text{MnO}_4^-$ is such a strong oxidising agent, oxidising $\text{Mn}^{2+}$ all the way up to $\text{MnO}_4^-$ in the laboratory requires exceptionally strong oxidants. The following laboratory reagents convert $\text{Mn}^{2+}$ to $\text{MnO}_4^-$:

1. $\text{PbO}_2$
2. $\text{Pb}_3\text{O}_4 + \text{HNO}_3$
3. $\text{Pb}_2\text{O}_3 + \text{HNO}_3$
4. $\text{NaBiO}_3 / \text{H}^+$
5. $(\text{NH}_4)_2\text{S}_2\text{O}_8 / \text{H}^+$
6. $\text{KIO}_4 / \text{H}^+$

---

### Heating Effects on $\text{KMnO}_4$

Heating solid potassium permanganate causes stepwise thermal decomposition, releasing oxygen gas ($\text{O}_2$):

- **At $200^\circ\text{C}$:** $\text{KMnO}_4$ decomposes into green potassium manganate ($\text{K}_2\text{MnO}_4$), black manganese dioxide ($\text{MnO}_2$), and oxygen gas:

$$
2\text{KMnO}_4 \xrightarrow{\Delta,\; 200^\circ\text{C}} \text{K}_2\text{MnO}_4\text{ (green)} + \text{MnO}_2\text{ (black)} + \text{O}_2
$$

- **At red hot:** Upon stronger heating (red hot), the green $\text{K}_2\text{MnO}_4$ decomposes further to $\text{K}_2\text{MnO}_3$ and oxygen gas:

$$
2\text{K}_2\text{MnO}_4 \xrightarrow{\text{red hot}} 2\text{K}_2\text{MnO}_3 + \text{O}_2
$$

---

### Uses of $\text{KMnO}_4$

All major uses of potassium permanganate stem from its strong oxidising power:

- **Analytical chemistry:** Widely used as an oxidising titrant (note that it is *not* a primary standard, as it is difficult to obtain in high purity free from $\text{MnO}_2$ and slowly reduces to $\text{MnO}_2$ in light or acid, so it is stored in dark bottles and standardised before use).
- **Preparative organic chemistry:** A favourite oxidant for organic synthesis.
- **Textile bleaching:** Used for bleaching wool, cotton, silk, and other textile fibres.
- **Oil decolourisation:** Used for the decolourisation of oils.

---

## Progressive Worked Examples

### Example 1: Choosing a Primary Standard and Standardising $\text{Na}_2\text{S}_2\text{O}_3$

Why is $\text{K}_2\text{Cr}_2\text{O}_7$ preferred over $\text{Na}_2\text{Cr}_2\text{O}_7$ in the analytical laboratory, and how is it used to standardise a sodium thiosulphate ($\text{Na}_2\text{S}_2\text{O}_3$) solution?

**Idea / Strategy:** Compare the hydration and hygroscopic behaviour of both dichromates, then use the acidic oxidation of $\text{I}^-$ by $\text{Cr}_2\text{O}_7^{2-}$ to generate a known amount of $\text{I}_2$ for iodometric titration.

**Step 1: Compare $\text{Na}_2\text{Cr}_2\text{O}_7$ and $\text{K}_2\text{Cr}_2\text{O}_7$.**
$\text{Na}_2\text{Cr}_2\text{O}_7$ is deliquescent (it absorbs atmospheric moisture and changes its concentration), so it cannot be used as a primary standard. In contrast, $\text{K}_2\text{Cr}_2\text{O}_7$ has no water of crystallisation and is not deliquescent, so an exact mass can be weighed and dissolved in a measured volume of water to prepare a primary standard solution.

**Step 2: Liberate $\text{I}_2$ using $\text{KI}$ in acidic medium.**
Add excess $\text{KI}$ to a known volume of the acidified primary standard $\text{K}_2\text{Cr}_2\text{O}_7$ solution:

$$
\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{I}^- \longrightarrow 2\text{Cr}^{3+} + 3\text{I}_2 + 7\text{H}_2\text{O}
$$

**Step 3: Titrate the liberated $\text{I}_2$.**
The exact amount of $\text{I}_2$ liberated ($3\text{ mol}$ $\text{I}_2$ per $1\text{ mol}$ $\text{Cr}_2\text{O}_7^{2-}$) is then estimated by titrating against the $\text{Na}_2\text{S}_2\text{O}_3$ ($\text{S}_2\text{O}_3^{2-}$) solution, allowing its exact concentration to be determined.

---

### Example 2: Balancing the Oxidation of $\text{Sn}^{2+}$ by Acidified $\text{K}_2\text{Cr}_2\text{O}_7$

Write the complete balanced ionic equation for the oxidation of tin(II) ions ($\text{Sn}^{2+}$) to tin(IV) ions ($\text{Sn}^{4+}$) by acidified potassium dichromate.

**Idea / Strategy:** Write the dichromate reduction half-reaction ($6e^-$ gained) and scale the $\text{Sn}^{2+}$ oxidation half-reaction so that $6e^-$ are lost, then add them.

**Step 1: Reduction half-reaction for dichromate in acid.**

$$
\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}
$$

**Step 2: Oxidation half-reaction for $\text{Sn}^{2+}$ scaled to $6e^-$.**
Each $\text{Sn}^{2+}$ loses $2e^-$ to become $\text{Sn}^{4+}$, so we multiply by $3$:

$$
3\text{Sn}^{2+} \longrightarrow 3\text{Sn}^{4+} + 6e^-
$$

**Step 3: Add the two half-reactions and cancel $6e^-$.**

$$
\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 3\text{Sn}^{2+} \longrightarrow 2\text{Cr}^{3+} + 3\text{Sn}^{4+} + 7\text{H}_2\text{O}
$$

---

### Example 3: Thermal Decomposition and Neutral-Medium Oxidation of $\text{KMnO}_4$

Suppose $2\text{ mol}$ of solid $\text{KMnO}_4$ is first heated to $200^\circ\text{C}$, and the solid $\text{K}_2\text{MnO}_4$ formed is then heated to red hot. How many moles of $\text{O}_2$ gas are evolved in total?

**Idea / Strategy:** Apply the two-step thermal decomposition equations sequentially, tracking the moles of $\text{K}_2\text{MnO}_4$ produced in the first step and consumed in the second.

**Step 1: Heating at $200^\circ\text{C}$.**

$$
2\text{KMnO}_4 \xrightarrow{200^\circ\text{C}} \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2
$$

From $2\text{ mol}$ of $\text{KMnO}_4$, we obtain **$1\text{ mol}$ of $\text{O}_2$** and **$1\text{ mol}$ of $\text{K}_2\text{MnO}_4$** (plus $1\text{ mol}$ of $\text{MnO}_2$).

**Step 2: Heating $\text{K}_2\text{MnO}_4$ to red hot.**

$$
2\text{K}_2\text{MnO}_4 \xrightarrow{\text{red hot}} 2\text{K}_2\text{MnO}_3 + \text{O}_2
$$

Since we have $1\text{ mol}$ of $\text{K}_2\text{MnO}_4$, dividing the equation by $2$ gives **$0.5\text{ mol}$ of $\text{O}_2$**.

**Step 3: Total $\text{O}_2$ evolved.**

$$
\text{Total } \text{O}_2 = 1\text{ mol} + 0.5\text{ mol} = 1.5\text{ mol}
$$

---

## Quick Formula Summary

| Quantity / Reaction | Formula / Equation | Meaning / Key Details |
| :--- | :--- | :--- |
| Acidification of $\text{Na}_2\text{CrO}_4$ | $2\text{Na}_2\text{CrO}_4 + \text{H}_2\text{SO}_4 \rightarrow \text{Na}_2\text{SO}_4 + \text{Na}_2\text{Cr}_2\text{O}_7 + \text{H}_2\text{O}$ | $\text{Na}_2\text{SO}_4$ solubility peaks at $32^\circ\text{C}$; red $\text{Na}_2\text{Cr}_2\text{O}_7\text{.2H}_2\text{O}$ forms |
| Double decomposition to $\text{K}_2\text{Cr}_2\text{O}_7$ | $\text{Na}_2\text{Cr}_2\text{O}_7 + 2\text{KCl} \rightarrow \text{K}_2\text{Cr}_2\text{O}_7 + 2\text{NaCl}$ | $\text{NaCl}$ filtered hot; $\text{K}_2\text{Cr}_2\text{O}_7$ crystallises on cooling |
| Chromate–dichromate equilibrium | $2\text{CrO}_4^{2-} + 2\text{H}^+ \rightleftharpoons \text{Cr}_2\text{O}_7^{2-} + \text{H}_2\text{O}$ | Both have $\text{Cr}(+6)$; acid gives $\text{Cr}_2\text{O}_7^{2-}$, base gives $\text{CrO}_4^{2-}$ |
| Dichromate reduction half-reaction | $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \rightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ | Standard potential $E^\circ = 1.33\text{ V}$ |
| $\text{KMnO}_4$ + $\text{MnSO}_4$ (neutral/weak acid) | $2\text{KMnO}_4 + 3\text{MnSO}_4 + 2\text{H}_2\text{O} \rightarrow 5\text{MnO}_2 + \text{K}_2\text{SO}_4 + 2\text{H}_2\text{SO}_4$ | Needs $\text{Zn}^{2+}$ or $\text{ZnO}$ to prevent insoluble $\text{Mn}^{\text{II}}[\text{Mn}^{\text{IV}}\text{O}_3]$ |
| $\text{KMnO}_4$ heating at $200^\circ\text{C}$ | $2\text{KMnO}_4 \rightarrow \text{K}_2\text{MnO}_4 + \text{MnO}_2 + \text{O}_2$ | Products: green $\text{K}_2\text{MnO}_4$, black $\text{MnO}_2$, $\text{O}_2$ |
| $\text{K}_2\text{MnO}_4$ heating at red hot | $2\text{K}_2\text{MnO}_4 \rightarrow 2\text{K}_2\text{MnO}_3 + \text{O}_2$ | Further loss of $\text{O}_2$ at red heat |

---

## Common Mistakes and JEE Traps

1. **Mistake: Thinking chromate ($\text{CrO}_4^{2-}$) to dichromate ($\text{Cr}_2\text{O}_7^{2-}$) is a redox reaction.**
   - **Wrong:** Assuming $\text{Cr}$ changes oxidation state when $\text{H}^+$ or $\text{OH}^-$ is added.
   - **Right:** Chromium is in the **$+6$** oxidation state in *both* $\text{CrO}_4^{2-}$ and $\text{Cr}_2\text{O}_7^{2-}$. The pH-dependent interconversion is a non-redox equilibrium.

2. **Mistake: Treating all $\text{Cr}-\text{O}$ bonds in $\text{Cr}_2\text{O}_7^{2-}$ as identical.**
   - **Wrong:** Assuming all seven $\text{Cr}-\text{O}$ distances in dichromate are equal.
   - **Right:** Only the six **terminal** $\text{Cr}-\text{O}$ bonds are $163\text{ pm}$; the two **bridging** $\text{Cr}-\text{O}$ bonds are longer at $179\text{ pm}$, with a $\text{Cr}-\text{O}-\text{Cr}$ angle of $126^\circ$.

3. **Mistake: Using $\text{Na}_2\text{Cr}_2\text{O}_7$ as a primary standard in volumetric analysis.**
   - **Wrong:** Choosing $\text{Na}_2\text{Cr}_2\text{O}_7$ because it has higher water solubility.
   - **Right:** $\text{Na}_2\text{Cr}_2\text{O}_7$ is deliquescent (and crystallises as $\text{Na}_2\text{Cr}_2\text{O}_7\text{.2H}_2\text{O}$), so its concentration drifts. Only anhydrous, non-deliquescent **$\text{K}_2\text{Cr}_2\text{O}_7$** is a primary standard.

4. **Mistake: Omitting $\text{Zn}^{2+}$ / $\text{ZnO}$ when $\text{KMnO}_4$ oxidises $\text{Mn}^{2+}$.**
   - **Wrong:** Assuming $2\text{MnO}_4^- + 3\text{Mn}^{2+} + 2\text{H}_2\text{O} \rightarrow 5\text{MnO}_2 + 4\text{H}^+$ goes cleanly without additives.
   - **Right:** Without $\text{Zn}^{2+}$ or $\text{ZnO}$, some $\text{Mn}^{2+}$ escapes oxidation by forming insoluble manganous permanganite, $\text{Mn}^{\text{II}}[\text{Mn}^{\text{IV}}\text{O}_3]$.

---

## Quick Check (Try It Yourself)

**Question 1:** During the preparation of $\text{Na}_2\text{Cr}_2\text{O}_7$ from $\text{Na}_2\text{CrO}_4$ and concentrated $\text{H}_2\text{SO}_4$, why must the temperature be carefully controlled around $32^\circ\text{C}$, and what happens in the next step when hot concentrated $\text{Na}_2\text{Cr}_2\text{O}_7$ is treated with $\text{KCl}$?

<details>
<summary>Show Answer & Explanation</summary>

The solubility of the by-product $\text{Na}_2\text{SO}_4$ increases up to $32^\circ\text{C}$ and then decreases above $32^\circ\text{C}$, so a suitable temperature is employed to crystallise out $\text{Na}_2\text{SO}_4$ first before evaporating the solution to obtain red $\text{Na}_2\text{Cr}_2\text{O}_7\text{.2H}_2\text{O}$ crystals. In the next step, double decomposition with $\text{KCl}$ produces $\text{K}_2\text{Cr}_2\text{O}_7$ and $\text{NaCl}$; $\text{NaCl}$ crystallises out first while hot and is filtered off, and $\text{K}_2\text{Cr}_2\text{O}_7$ crystallises out on cooling.

</details>

**Question 2:** Write the balanced ionic equation for the oxidation of $\text{H}_2\text{S}$ to $\text{S}$ by acidified $\text{K}_2\text{Cr}_2\text{O}_7$.

<details>
<summary>Show Answer & Explanation</summary>

Combine the reduction half-reaction of dichromate with the oxidation half-reaction of $\text{H}_2\text{S}$:

$$\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6e^- \longrightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$$

$$3\text{H}_2\text{S} \longrightarrow 6\text{H}^+ + 3\text{S} + 6e^-$$

Adding both half-reactions and cancelling $6e^-$ and $6\text{H}^+$ gives:

$$\text{Cr}_2\text{O}_7^{2-} + 8\text{H}^+ + 3\text{H}_2\text{S} \longrightarrow 2\text{Cr}^{3+} + 3\text{S} + 7\text{H}_2\text{O}$$

</details>

**Question 3:** Name three laboratory reagents that convert $\text{Mn}^{2+}$ to $\text{MnO}_4^-$, and state the solid products formed when $\text{KMnO}_4$ is heated at $200^\circ\text{C}$.

<details>
<summary>Show Answer & Explanation</summary>

Any three of the following six laboratory reagents convert $\text{Mn}^{2+}$ to $\text{MnO}_4^-$: $\text{PbO}_2$, $\text{Pb}_3\text{O}_4 + \text{HNO}_3$, $\text{Pb}_2\text{O}_3 + \text{HNO}_3$, $\text{NaBiO}_3 / \text{H}^+$, $(\text{NH}_4)_2\text{S}_2\text{O}_8 / \text{H}^+$, or $\text{KIO}_4 / \text{H}^+$.

When $\text{KMnO}_4$ is heated at $200^\circ\text{C}$, the solid products formed are green $\text{K}_2\text{MnO}_4$ and black $\text{MnO}_2$ (along with $\text{O}_2$ gas):

$$2\text{KMnO}_4 \xrightarrow{200^\circ\text{C}} \text{K}_2\text{MnO}_4\text{ (green)} + \text{MnO}_2\text{ (black)} + \text{O}_2$$

</details>

