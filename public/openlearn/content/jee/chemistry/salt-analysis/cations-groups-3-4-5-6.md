## Introduction

Imagine you are handed a mystery mineral sample or an industrial wastewater sample and asked: *which dissolved metal ions are hiding inside?* You cannot see individual ions with a microscope, and many of them form colourless solutions that look identical to plain water. Yet in analytical chemistry, you can separate and identify every single cation systematically just like sorting a mixed jar of coins through a series of progressively finer sieves.

In wet qualitative analysis, each "sieve" is a **group reagent** added in a strict sequence. Earlier steps (Groups I and II) remove $\text{Pb}^{2+}$, $\text{Cu}^{2+}$, and $\text{As}^{3+}$ as chlorides and acid-insoluble sulphides. Once those are out of the way, we move to **Groups III, IV, V, and VI**, which cover nine essential cations: $\text{Fe}^{3+}$, $\text{Al}^{3+}$, $\text{Zn}^{2+}$, $\text{Mn}^{2+}$, $\text{Ni}^{2+}$, $\text{Co}^{2+}$, $\text{Ba}^{2+}$, $\text{Sr}^{2+}$, $\text{Ca}^{2+}$, and $\text{Mg}^{2+}$.

**Prerequisites:** Before diving in, you should be comfortable with:
- Balancing simple chemical equations and ionic equations.
- Basic acid–base concepts ($\text{HCl}$, $\text{HNO}_3$, $\text{NH}_4\text{OH}$, $\text{NaOH}$, and $\text{CH}_3\text{COOH}$).
- The idea of precipitation (an insoluble solid forming when two clear solutions mix) and complex formation.

---

## Overview: The Group Separation Roadmap

Before testing individual ions, let us see how the four groups fit together in sequence. Each group uses a specific reagent on the original solution (when preceding groups are absent) to precipitate its cations as hydroxides, sulphides, or carbonates, leaving Group VI ($\text{Mg}^{2+}$) in solution until the very end.

```mermaid
flowchart TD
    A["Original Solution (Groups I & II absent)"] --> B["Heat with conc. HNO3, cool + solid NH4Cl + excess NH4OH"]
    B -->|Precipitate| C["Group III: Fe3+, Al3+ as Hydroxides"]
    B -->|No Precipitate| D["Pass H2S gas in NH4OH solution"]
    D -->|Precipitate| E["Group IV: Zn2+, Mn2+, Ni2+, Co2+ as Sulphides"]
    D -->|No Precipitate| F["Original Solution + solid NH4Cl + excess NH4OH + solid (NH4)2CO3"]
    F -->|Precipitate| G["Group V: Ba2+, Sr2+, Ca2+ as Carbonates"]
    F -->|No Precipitate| H["Group VI: Test Original Solution for Mg2+"]
```

| Analytical Group | Cations | Group Reagent | Precipitate Form |
| :--- | :--- | :--- | :--- |
| Group III | $\text{Al}^{3+}$, $\text{Fe}^{3+}$ | $\text{NH}_4\text{OH}$ in presence of solid $\text{NH}_4\text{Cl}$ | Hydroxides |
| Group IV | $\text{Co}^{2+}$, $\text{Ni}^{2+}$, $\text{Mn}^{2+}$, $\text{Zn}^{2+}$ | $\text{H}_2\text{S}$ gas in presence of $\text{NH}_4\text{OH}$ | Sulphides |
| Group V | $\text{Ba}^{2+}$, $\text{Sr}^{2+}$, $\text{Ca}^{2+}$ | $(\text{NH}_4)_2\text{CO}_3$ in presence of $\text{NH}_4\text{OH}$ (and $\text{NH}_4\text{Cl}$) | Carbonates |
| Group VI | $\text{Mg}^{2+}$ | None (tested directly in solution) |   |

---

## Group III Cations: $\text{Fe}^{3+}$ and $\text{Al}^{3+}$

### Why Oxidise First, Then Precipitate?

If Group II is absent, take the original solution and add 2–3 drops of concentrated $\text{HNO}_3$, heating for a few minutes. Why? Iron in a salt might be present in the ferrous state ($\text{Fe}^{2+}$) rather than the ferric state ($\text{Fe}^{3+}$). Heating with concentrated $\text{HNO}_3$ oxidises $\text{Fe}^{2+}$ to $\text{Fe}^{3+}$ so that iron precipitates cleanly with Group III:

$$
2\text{FeCl}_2 + 2\text{HCl} + [\text{O}] \longrightarrow 2\text{FeCl}_3 + \text{H}_2\text{O}
$$

After cooling, add a small amount of solid ammonium chloride ($\text{NH}_4\text{Cl}$) and an excess of ammonium hydroxide ($\text{NH}_4\text{OH}$) solution until the mixture smells of ammonia, then shake the test tube.

- A **gelatinous white precipitate** indicates $\text{Al}^{3+}$ ($\text{Al}(\text{OH})_3$).
- A **brown (reddish-brown) precipitate** indicates $\text{Fe}^{3+}$ ($\text{Fe}(\text{OH})_3$).

Both hydroxide precipitates are dissolved in dilute $\text{HCl}$ to form their corresponding soluble chlorides ($\text{AlCl}_3$ and $\text{FeCl}_3$), and each resulting solution is divided into two parts for confirmatory tests (Table 14).

### Confirmatory Tests for $\text{Al}^{3+}$

1. **Sodium Hydroxide ($\text{NaOH}$) Test:** To the first part of the $\text{AlCl}_3$ solution, add $\text{NaOH}$ solution and warm. First, a white gelatinous precipitate of aluminium hydroxide forms. On adding excess $\text{NaOH}$, this precipitate dissolves because $\text{Al}(\text{OH})_3$ reacts to form soluble sodium meta-aluminate:

$$
\text{AlCl}_3 + 3\text{NaOH} \longrightarrow \text{Al}(\text{OH})_3 \downarrow + 3\text{NaCl}
$$

$$
\text{Al}(\text{OH})_3 + \text{NaOH} \longrightarrow \text{NaAlO}_2 + 2\text{H}_2\text{O}
$$

2. **Lake Test (Blue Litmus + $\text{NH}_4\text{OH}$):** To the second part of the acidic solution, add blue litmus solution; the solution turns red because it is acidic. Now add $\text{NH}_4\text{OH}$ solution drop by drop along the sides of the test tube. Once the solution becomes alkaline, $\text{Al}(\text{OH})_3$ precipitates and adsorbs the blue dye from the solution, forming an insoluble adsorption complex called a **lake** seen as a **blue floating mass in a colourless solution**.

### Confirmatory Tests for $\text{Fe}^{3+}$

First, the reddish-brown ferric hydroxide precipitate dissolves in dilute $\text{HCl}$:

![Idealized crystal unit cell of Prussian blue](assets/prussian-blue-svg.webp)
*Figure: Idealized unit cell of Prussian blue, Fe4[Fe(CN)6]3, formed as a deep blue precipitate when Fe3+ reacts with potassium ferrocyanide.*

$$
\text{Fe}(\text{OH})_3 + 3\text{HCl} \longrightarrow \text{FeCl}_3 + 3\text{H}_2\text{O}
$$

1. **Potassium Ferrocyanide Test:** To the first part, add potassium ferrocyanide (potassium hexacyanoferrate(II)), $\text{K}_4[\text{Fe}(\text{CN})_6]$. A deep **Prussian blue** precipitate of ferric ferrocyanide forms:

$$
4\text{FeCl}_3 + 3\text{K}_4[\text{Fe}(\text{CN})_6] \longrightarrow \text{Fe}_4[\text{Fe}(\text{CN})_6]_3 \downarrow + 12\text{KCl}
$$

If $\text{K}_4[\text{Fe}(\text{CN})_6]$ is added in **excess**, a product of composition $\text{KFe}[\text{Fe}(\text{CN})_6]$ forms instead. This is called **soluble Prussian blue** it tends to form a colloidal solution that cannot be filtered:

$$
\text{FeCl}_3 + \text{K}_4[\text{Fe}(\text{CN})_6] \longrightarrow \text{KFe}[\text{Fe}(\text{CN})_6] + 3\text{KCl}
$$

2. **Potassium Thiocyanate Test:** To the second part, add potassium thiocyanate (potassium sulphocyanide, $\text{KSCN}$) solution. A striking **blood-red colouration** confirms $\text{Fe}^{3+}$:

$$
\text{Fe}^{3+} + \text{SCN}^- \longrightarrow [\text{Fe}(\text{SCN})]^{3+}
$$

| Group III Precipitate | Dissolution Step | Test (a) & Observation | Test (b) & Observation |
| :--- | :--- | :--- | :--- |
| White gelatinous ($\text{Al}^{3+}$) | Dissolve in dil. $\text{HCl}$, divide in two | $+\ \text{NaOH}$ (warm) $\to$ white gelatinous ppt soluble in excess $\text{NaOH}$ ($\text{NaAlO}_2$) | $+\ \text{blue litmus} + \text{NH}_4\text{OH}$ drop by drop $\to$ blue floating mass in colourless solution (lake test) |
| Brown ($\text{Fe}^{3+}$) | Dissolve in dil. $\text{HCl}$, divide in two | $+\ \text{K}_4[\text{Fe}(\text{CN})_6] \to$ Prussian blue ppt ($\text{Fe}_4[\text{Fe}(\text{CN})_6]_3$); soluble Prussian blue in excess | $+\ \text{KSCN} \to$ blood-red colouration ($[\text{Fe}(\text{SCN})]^{3+}$) |

---

## Group IV Cations: $\text{Zn}^{2+}$, $\text{Mn}^{2+}$, $\text{Ni}^{2+}$, and $\text{Co}^{2+}$

If Group III gives no precipitate, pass $\text{H}_2\text{S}$ gas through the ammoniacal ($\text{NH}_4\text{OH}$) solution for a few minutes. Group IV cations precipitate as their sulphides, and the colour of the precipitate immediately narrows down the possibilities:
- **White precipitate:** $\text{ZnS}$ ($\text{Zn}^{2+}$)
- **Flesh-coloured precipitate:** $\text{MnS}$ ($\text{Mn}^{2+}$)
- **Black precipitate:** $\text{NiS}$ or $\text{CoS}$ ($\text{Ni}^{2+}$ or $\text{Co}^{2+}$)

### Confirmatory Tests for $\text{Zn}^{2+}$ (White Sulphide Precipitate)

Dissolve the white $\text{ZnS}$ precipitate in dilute $\text{HCl}$ by boiling, and divide the resulting $\text{ZnCl}_2$ solution into two parts:

$$
\text{ZnS} + 2\text{HCl} \longrightarrow \text{ZnCl}_2 + \text{H}_2\text{S} \uparrow
$$

1. **$\text{NaOH}$ Test:** To the first part, add $\text{NaOH}$ solution. A white precipitate of $\text{Zn}(\text{OH})_2$ forms, which dissolves in excess $\text{NaOH}$ on heating to give soluble sodium zincate ($\text{Na}_2\text{ZnO}_2$):

$$
\text{ZnCl}_2 + 2\text{NaOH} \longrightarrow \text{Zn}(\text{OH})_2 \downarrow + 2\text{NaCl}
$$

$$
\text{Zn}(\text{OH})_2 + 2\text{NaOH} \longrightarrow \text{Na}_2\text{ZnO}_2 + 2\text{H}_2\text{O}
$$

2. **Potassium Ferrocyanide Test:** Neutralise the second part with $\text{NH}_4\text{OH}$ solution and add $\text{K}_4[\text{Fe}(\text{CN})_6]$ solution. A **white or bluish-white precipitate** of zinc ferrocyanide confirms $\text{Zn}^{2+}$:

$$
2\text{ZnCl}_2 + \text{K}_4[\text{Fe}(\text{CN})_6] \longrightarrow \text{Zn}_2[\text{Fe}(\text{CN})_6] \downarrow + 4\text{KCl}
$$

### Confirmatory Test for $\text{Mn}^{2+}$ (Flesh-Coloured Sulphide Precipitate)

Dissolve the flesh-coloured $\text{MnS}$ precipitate in dilute $\text{HCl}$ by boiling, then add $\text{NaOH}$ solution in excess. First, a white precipitate of $\text{Mn}(\text{OH})_2$ forms, which **turns brown on keeping** due to atmospheric oxidation into hydrated manganese dioxide, $\text{MnO}(\text{OH})_2$:

$$
\text{MnS} + 2\text{HCl} \longrightarrow \text{MnCl}_2 + \text{H}_2\text{S} \uparrow
$$

$$
\text{MnCl}_2 + 2\text{NaOH} \longrightarrow \text{Mn}(\text{OH})_2 \downarrow + 2\text{NaCl}
$$

$$
\text{Mn}(\text{OH})_2 + [\text{O}] \longrightarrow \text{MnO}(\text{OH})_2
$$

### Confirmatory Tests for $\text{Ni}^{2+}$ and $\text{Co}^{2+}$ (Black Sulphide Precipitate)

Unlike $\text{ZnS}$ and $\text{MnS}$, black $\text{NiS}$ and $\text{CoS}$ do not dissolve easily in dilute $\text{HCl}$. Instead, dissolve the black precipitate in **aqua regia** (a mixture of conc. $\text{HNO}_3$ and conc. $\text{HCl}$), heat the solution to dryness (evaporate), cool, and dissolve the residue in water:

![Chemical structure of potassium hexanitritocobaltate(III)](assets/potassium-cobaltinitrite-svg.webp)
*Figure: Structure of potassium hexanitritocobaltate(III), K3[Co(NO2)6], the yellow precipitate confirming Co2+.*

![Chemical structure of the nickel dimethylglyoxime complex](assets/ni-dmg-complex-svg.webp)
*Figure: Structure of the bright red nickel(II) dimethylglyoxime complex formed when Ni2+ reacts with dimethylglyoxime in alkaline NH4OH.*

$$
3\text{NiS} + 2\text{HNO}_3 + 6\text{HCl} \longrightarrow 3\text{NiCl}_2 + 2\text{NO} \uparrow + 3\text{S} + 4\text{H}_2\text{O}
$$

$$
\text{CoS} + \text{HNO}_3 + 3\text{HCl} \longrightarrow \text{CoCl}_2 + \text{NOCl} + \text{S} + 2\text{H}_2\text{O}
$$

Divide this aqueous solution into two parts:

1. **Test for $\text{Ni}^{2+}$ (Dimethylglyoxime Test):** Make the first part alkaline with $\text{NH}_4\text{OH}$ solution, add a few drops of **dimethylglyoxime (DMG)**, and shake. Formation of a **bright (brilliant) red precipitate** of the stable nickel–dimethylglyoxime complex confirms $\text{Ni}^{2+}$:

$$
\text{NiCl}_2 + 2\text{NH}_4\text{OH} + 2\text{C}_4\text{H}_8\text{N}_2\text{O}_2 \longrightarrow \text{Ni}(\text{C}_4\text{H}_7\text{N}_2\text{O}_2)_2 \downarrow + 2\text{NH}_4\text{Cl} + 2\text{H}_2\text{O}
$$

2. **Test for $\text{Co}^{2+}$ (Potassium Nitrite Test):** Neutralise the second part with $\text{NH}_4\text{OH}$ solution, acidify it with dilute acetic acid ($\text{CH}_3\text{COOH}$), and add solid potassium nitrite ($\text{KNO}_2$). A **yellow precipitate** of potassium hexanitritocobaltate(III) confirms $\text{Co}^{2+}$:

$$
\text{CoCl}_2 + 7\text{KNO}_2 + 2\text{CH}_3\text{COOH} \longrightarrow \text{K}_3[\text{Co}(\text{NO}_2)_6] \downarrow + 2\text{KCl} + 2\text{CH}_3\text{COOK} + \text{NO} \uparrow + \text{H}_2\text{O}
$$

| Group IV Precipitate | Dissolution Step | Confirmatory Reagent(s) | Key Observation |
| :--- | :--- | :--- | :--- |
| White ($\text{Zn}^{2+}$) | Boil in dil. $\text{HCl}$ | (a) $\text{NaOH}$ (b) $\text{NH}_4\text{OH} + \text{K}_4[\text{Fe}(\text{CN})_6]$ | (a) White ppt soluble in excess $\text{NaOH}$ ($\text{Na}_2\text{ZnO}_2$) (b) Bluish-white ppt ($\text{Zn}_2[\text{Fe}(\text{CN})_6]$) |
| Flesh-coloured ($\text{Mn}^{2+}$) | Boil in dil. $\text{HCl}$ | Excess $\text{NaOH}$ | White $\text{Mn}(\text{OH})_2$ ppt turning brown ($\text{MnO}(\text{OH})_2$) on keeping |
| Black ($\text{Ni}^{2+}$, $\text{Co}^{2+}$) | Aqua regia $\to$ evaporate $\to$ water | (a) $\text{NH}_4\text{OH} + \text{DMG}$ (b) $\text{NH}_4\text{OH} + \text{dil. CH}_3\text{COOH} + \text{KNO}_2$ | (a) Bright red ppt ($\text{Ni}^{2+}$) (b) Yellow ppt of $\text{K}_3[\text{Co}(\text{NO}_2)_6]$ ($\text{Co}^{2+}$) |

---

## Group V Cations: $\text{Ba}^{2+}$, $\text{Sr}^{2+}$, and $\text{Ca}^{2+}$

If Group IV gives no precipitate, take the original solution and add a small amount of solid $\text{NH}_4\text{Cl}$, an excess of $\text{NH}_4\text{OH}$ solution, and solid ammonium carbonate, $(\text{NH}_4)_2\text{CO}_3$. A **white precipitate** indicates Group V cations ($\text{BaCO}_3$, $\text{SrCO}_3$, or $\text{CaCO}_3$).

Preserve a small amount of the white precipitate for the **flame test** (using a clean platinum wire loop dipped in a paste of the precipitate and conc. $\text{HCl}$). Dissolve the remaining precipitate by boiling with dilute acetic acid ($\text{CH}_3\text{COOH}$), converting the carbonates into soluble acetates, and divide the solution into three parts (Table 16).

### Confirmatory Tests for $\text{Ba}^{2+}$

1. **Potassium Chromate Test:** To the first part of the acetic acid solution, add $\text{K}_2\text{CrO}_4$ solution. A **yellow precipitate** of barium chromate forms:

$$
\text{BaCO}_3 + 2\text{CH}_3\text{COOH} \longrightarrow (\text{CH}_3\text{COO})_2\text{Ba} + \text{H}_2\text{O} + \text{CO}_2 \uparrow
$$

$$
(\text{CH}_3\text{COO})_2\text{Ba} + \text{K}_2\text{CrO}_4 \longrightarrow \text{BaCrO}_4 \downarrow + 2\text{CH}_3\text{COOK}
$$

2. **Flame Test:** Perform the flame test with the preserved precipitate and conc. $\text{HCl}$. A **grassy green flame** confirms $\text{Ba}^{2+}$.

### Confirmatory Tests for $\text{Sr}^{2+}$

1. **Ammonium Sulphate Test:** If $\text{Ba}^{2+}$ is absent, take the second part and add $(\text{NH}_4)_2\text{SO}_4$ solution. Heat, scratch the inner sides of the test tube with a glass rod, and cool. A **white precipitate** of strontium sulphate forms:

$$
\text{SrCO}_3 + 2\text{CH}_3\text{COOH} \longrightarrow (\text{CH}_3\text{COO})_2\text{Sr} + \text{H}_2\text{O} + \text{CO}_2 \uparrow
$$

$$
(\text{CH}_3\text{COO})_2\text{Sr} + (\text{NH}_4)_2\text{SO}_4 \longrightarrow \text{SrSO}_4 \downarrow + 2\text{CH}_3\text{COONH}_4
$$

2. **Flame Test:** A **crimson-red flame** confirms $\text{Sr}^{2+}$.

### Confirmatory Tests for $\text{Ca}^{2+}$

1. **Ammonium Oxalate Test:** If both $\text{Ba}^{2+}$ and $\text{Sr}^{2+}$ are absent, take the third part, add $(\text{NH}_4)_2\text{C}_2\text{O}_4$ solution, and shake well. A **white precipitate** of calcium oxalate forms:

$$
\text{CaCO}_3 + 2\text{CH}_3\text{COOH} \longrightarrow (\text{CH}_3\text{COO})_2\text{Ca} + \text{H}_2\text{O} + \text{CO}_2 \uparrow
$$

$$
(\text{CH}_3\text{COO})_2\text{Ca} + (\text{NH}_4)_2\text{C}_2\text{O}_4 \longrightarrow (\text{COO})_2\text{Ca} \downarrow + 2\text{CH}_3\text{COONH}_4
$$

2. **Flame Test:** A **brick-red flame**, which appears **greenish-yellow through blue glass**, confirms $\text{Ca}^{2+}$.

| Cation | Wet Confirmatory Reagent | Precipitate & Colour | Flame Test (Naked Eye) | Flame Through Blue Glass |
| :--- | :--- | :--- | :--- | :--- |
| $\text{Ba}^{2+}$ | $\text{K}_2\text{CrO}_4$ | $\text{BaCrO}_4$ (Yellow) | Grassy green | Bluish green |
| $\text{Sr}^{2+}$ | $(\text{NH}_4)_2\text{SO}_4$ + heat + scratch | $\text{SrSO}_4$ (White) | Crimson-red | Purple |
| $\text{Ca}^{2+}$ | $(\text{NH}_4)_2\text{C}_2\text{O}_4$ | $(\text{COO})_2\text{Ca}$ (White) | Brick-red | Greenish-yellow |

---

## Group VI Cation: $\text{Mg}^{2+}$

### Why Does $\text{Mg}^{2+}$ Stay Soluble in Group V?

Magnesium is an alkaline earth metal just like $\text{Ba}$, $\text{Sr}$, and $\text{Ca}$, so you might wonder why $\text{MgCO}_3$ does not precipitate in Group V when we add $(\text{NH}_4)_2\text{CO}_3$. The reason is the presence of ammonium salts ($\text{NH}_4\text{Cl}$ and $\text{NH}_4\text{OH}$). Ammonium ions react with carbonate ions and shift the equilibrium to the right:

$$
\text{NH}_4^+ + \text{CO}_3^{2-} \longrightarrow \text{NH}_3 + \text{HCO}_3^-
$$

Because $\text{CO}_3^{2-}$ is consumed to form $\text{HCO}_3^-$, the concentration of carbonate ions never reaches the level needed to precipitate $\text{MgCO}_3$. Thus, $\text{Mg}^{2+}$ remains dissolved and is tested in Group VI.

### Confirmatory Test for $\text{Mg}^{2+}$

If Group V is absent, take the original solution, add $\text{NH}_4\text{OH}$ solution followed by disodium hydrogen phosphate ($\text{Na}_2\text{HPO}_4$) solution, heat, and scratch the inner walls of the test tube with a glass rod. A **white crystalline precipitate** of magnesium ammonium phosphate confirms $\text{Mg}^{2+}$:

$$
\text{Mg}^{2+} + \text{Na}_2\text{HPO}_4 + \text{NH}_4\text{OH} \longrightarrow \text{Mg}(\text{NH}_4)\text{PO}_4 \downarrow + 2\text{Na}^+ + \text{H}_2\text{O}
$$

---

## Progressive Worked Examples

### Example 1: Identifying an Unknown Group III Cation

A colourless aqueous salt solution gives no precipitate with dil. $\text{HCl}$ or $\text{H}_2\text{S}$ in dil. $\text{HCl}$. When heated with conc. $\text{HNO}_3$, cooled, and treated with solid $\text{NH}_4\text{Cl}$ and excess $\text{NH}_4\text{OH}$, it produces a **gelatinous white precipitate**. The precipitate is dissolved in dil. $\text{HCl}$ and divided into two parts. Part 1 gives a white gelatinous precipitate with $\text{NaOH}$ that dissolves in excess $\text{NaOH}$. Part 2 is treated with blue litmus and then $\text{NH}_4\text{OH}$ dropwise. Predict the cation and the observation in Part 2.

**Idea / Strategy:** Match the Group III precipitate colour to Table 14, track the amphoteric dissolution in excess $\text{NaOH}$, and identify the lake test in Part 2.

1. A gelatinous white precipitate in Group III ($\text{NH}_4\text{Cl} + \text{NH}_4\text{OH}$) indicates $\text{Al}^{3+}$ as $\text{Al}(\text{OH})_3$.
2. Dissolving in dil. $\text{HCl}$ gives $\text{AlCl}_3$. In Part 1, $\text{NaOH}$ forms $\text{Al}(\text{OH})_3$, which dissolves in excess $\text{NaOH}$ to form soluble sodium meta-aluminate ($\text{NaAlO}_2$).
3. In Part 2, blue litmus turns red in the acidic $\text{AlCl}_3$ solution. Adding $\text{NH}_4\text{OH}$ dropwise precipitates $\text{Al}(\text{OH})_3$, which adsorbs the blue dye to form a **blue floating mass in a colourless solution** (the lake test).

### Example 2: Distinguishing Two Black Sulphides in Group IV

A student passes $\text{H}_2\text{S}$ into an ammoniacal solution (after confirming Groups I–III are absent) and obtains a **black precipitate**. She dissolves it in aqua regia, heats the solution to dryness, and dissolves the residue in water. When she makes one portion alkaline with $\text{NH}_4\text{OH}$ and adds dimethylglyoxime, no red precipitate appears. Instead, neutralising the second portion with $\text{NH}_4\text{OH}$, acidifying with dil. $\text{CH}_3\text{COOH}$, and adding solid $\text{KNO}_2$ yields a **yellow precipitate**. Identify the cation and write the balanced reactions from aqua regia onward.

**Idea / Strategy:** Black sulphides in Group IV are $\text{NiS}$ or $\text{CoS}$. Use the negative DMG test to rule out $\text{Ni}^{2+}$ and the yellow $\text{KNO}_2$ precipitate to confirm $\text{Co}^{2+}$.

1. The black precipitate is $\text{CoS}$ (not $\text{NiS}$, since $\text{Ni}^{2+}$ would give a bright red precipitate with DMG in alkaline $\text{NH}_4\text{OH}$).
2. Dissolution of $\text{CoS}$ in aqua regia gives $\text{CoCl}_2$:

$$
\text{CoS} + \text{HNO}_3 + 3\text{HCl} \longrightarrow \text{CoCl}_2 + \text{NOCl} + \text{S} + 2\text{H}_2\text{O}
$$

3. Neutralising with $\text{NH}_4\text{OH}$, acidifying with dil. $\text{CH}_3\text{COOH}$, and adding $\text{KNO}_2$ precipitates yellow potassium hexanitritocobaltate(III):

$$
\text{CoCl}_2 + 7\text{KNO}_2 + 2\text{CH}_3\text{COOH} \longrightarrow \text{K}_3[\text{Co}(\text{NO}_2)_6] \downarrow + 2\text{KCl} + 2\text{CH}_3\text{COOK} + \text{NO} \uparrow + \text{H}_2\text{O}
$$

### Example 3: Why Group V Fails for $\text{Mg}^{2+}$ and How Group VI Succeeds

A white salt is water-soluble and shows no precipitate in Groups I through V. When the original solution is treated with $\text{NH}_4\text{OH}$ and $\text{Na}_2\text{HPO}_4$, followed by heating and scratching the test tube walls, a white crystalline precipitate forms. Explain why $(\text{NH}_4)_2\text{CO}_3$ in Group V did not precipitate this cation, and identify the white crystalline precipitate.

**Idea / Strategy:** Connect the absence of a Group V precipitate to the $\text{NH}_4^+$ / $\text{CO}_3^{2-}$ equilibrium, then identify the Group VI phosphate precipitate.

1. In Group V, solid $\text{NH}_4\text{Cl}$ and $\text{NH}_4\text{OH}$ supply $\text{NH}_4^+$ ions, which react with $\text{CO}_3^{2-}$ from $(\text{NH}_4)_2\text{CO}_3$:

$$
\text{NH}_4^+ + \text{CO}_3^{2-} \longrightarrow \text{NH}_3 + \text{HCO}_3^-
$$

2. This shifts the equilibrium to the right, keeping the $\text{CO}_3^{2-}$ concentration too low to precipitate $\text{MgCO}_3$.
3. In Group VI, $\text{Mg}^{2+}$ reacts with $\text{Na}_2\text{HPO}_4$ in the presence of $\text{NH}_4\text{OH}$ to form the white crystalline precipitate of **magnesium ammonium phosphate**, $\text{Mg}(\text{NH}_4)\text{PO}_4$.

---

## Quick Formula Summary

| Quantity / Compound | Formula | Meaning / Role in Analysis |
| :--- | :--- | :--- |
| Sodium meta-aluminate | $\text{NaAlO}_2$ | Soluble product when $\text{Al}(\text{OH})_3$ dissolves in excess $\text{NaOH}$ |
| Prussian blue | $\text{Fe}_4[\text{Fe}(\text{CN})_6]_3$ | Blue ppt confirming $\text{Fe}^{3+}$ with $\text{K}_4[\text{Fe}(\text{CN})_6]$ |
| Soluble Prussian blue | $\text{KFe}[\text{Fe}(\text{CN})_6]$ | Colloidal product formed with excess $\text{K}_4[\text{Fe}(\text{CN})_6]$ |
| Ferric thiocyanate complex | $[\text{Fe}(\text{SCN})]^{3+}$ | Blood-red complex confirming $\text{Fe}^{3+}$ with $\text{KSCN}$ |
| Sodium zincate | $\text{Na}_2\text{ZnO}_2$ | Soluble product when $\text{Zn}(\text{OH})_2$ dissolves in excess $\text{NaOH}$ |
| Zinc ferrocyanide | $\text{Zn}_2[\text{Fe}(\text{CN})_6]$ | White / bluish-white ppt confirming $\text{Zn}^{2+}$ |
| Hydrated manganese dioxide | $\text{MnO}(\text{OH})_2$ | Brown oxidation product of white $\text{Mn}(\text{OH})_2$ in air |
| Potassium hexanitritocobaltate(III) | $\text{K}_3[\text{Co}(\text{NO}_2)_6]$ | Yellow ppt confirming $\text{Co}^{2+}$ with $\text{KNO}_2$ in dil. $\text{CH}_3\text{COOH}$ |
| Barium chromate | $\text{BaCrO}_4$ | Yellow ppt confirming $\text{Ba}^{2+}$ with $\text{K}_2\text{CrO}_4$ |
| Strontium sulphate | $\text{SrSO}_4$ | White ppt confirming $\text{Sr}^{2+}$ with $(\text{NH}_4)_2\text{SO}_4$ |
| Calcium oxalate | $(\text{COO})_2\text{Ca}$ | White ppt confirming $\text{Ca}^{2+}$ with $(\text{NH}_4)_2\text{C}_2\text{O}_4$ |
| Magnesium ammonium phosphate | $\text{Mg}(\text{NH}_4)\text{PO}_4$ | White crystalline ppt confirming $\text{Mg}^{2+}$ with $\text{Na}_2\text{HPO}_4 + \text{NH}_4\text{OH}$ |

---

## Common Mistakes and JEE Traps

1. **Skipping conc. $\text{HNO}_3$ in Group III:**
   - *Wrong:* Adding $\text{NH}_4\text{Cl} + \text{NH}_4\text{OH}$ directly without heating with conc. $\text{HNO}_3$.
   - *Right:* Always heat the original solution with 2–3 drops of conc. $\text{HNO}_3$ first so any $\text{Fe}^{2+}$ is oxidised to $\text{Fe}^{3+}$ before Group III precipitation.
2. **Adding excess $\text{K}_4[\text{Fe}(\text{CN})_6]$ to $\text{Fe}^{3+}$ expecting a filterable precipitate:**
   - *Wrong:* Assuming all Prussian blue is insoluble and filterable regardless of reagent amount.
   - *Right:* Excess $\text{K}_4[\text{Fe}(\text{CN})_6]$ forms $\text{KFe}[\text{Fe}(\text{CN})_6]$ (soluble Prussian blue), which forms a colloidal solution that cannot be filtered.
3. **Trying to dissolve $\text{NiS}$ or $\text{CoS}$ in dilute $\text{HCl}$:**
   - *Wrong:* Treating the black Group IV precipitate with dil. $\text{HCl}$ like $\text{ZnS}$ or $\text{MnS}$.
   - *Right:* Black $\text{NiS}$ and $\text{CoS}$ must be dissolved in **aqua regia**, evaporated to dryness, cooled, and then dissolved in water.
4. **Testing for $\text{Sr}^{2+}$ or $\text{Ca}^{2+}$ before confirming $\text{Ba}^{2+}$ is absent:**
   - *Wrong:* Adding $(\text{NH}_4)_2\text{SO}_4$ or $(\text{NH}_4)_2\text{C}_2\text{O}_4$ directly to the Group V acetate solution without checking $\text{Ba}^{2+}$ first.
   - *Right:* Confirm $\text{Ba}^{2+}$ is absent before testing for $\text{Sr}^{2+}$, and confirm both $\text{Ba}^{2+}$ and $\text{Sr}^{2+}$ are absent before testing for $\text{Ca}^{2+}$.

---

## Quick Check (Try It Yourself)

1. In the confirmatory test for $\text{Fe}^{3+}$ using $\text{K}_4[\text{Fe}(\text{CN})_6]$, what is the formula and behaviour of the product formed when potassium ferrocyanide is added in excess?

<details>
<summary>Show Answer & Explanation</summary>

When $\text{K}_4[\text{Fe}(\text{CN})_6]$ is added in excess to $\text{FeCl}_3$, it forms **soluble Prussian blue**, $\text{KFe}[\text{Fe}(\text{CN})_6]$:

$$
\text{FeCl}_3 + \text{K}_4[\text{Fe}(\text{CN})_6] \longrightarrow \text{KFe}[\text{Fe}(\text{CN})_6] + 3\text{KCl}
$$

It tends to form a **colloidal solution** and cannot be filtered.

</details>

2. A flesh-coloured Group IV sulphide precipitate is dissolved in boiling dil. $\text{HCl}$, and excess $\text{NaOH}$ is added. What initial precipitate forms, and why does its colour change on standing?

<details>
<summary>Show Answer & Explanation</summary>

The flesh-coloured precipitate is $\text{MnS}$ ($\text{Mn}^{2+}$). Boiling with dil. $\text{HCl}$ forms $\text{MnCl}_2$, and excess $\text{NaOH}$ produces a **white precipitate** of $\text{Mn}(\text{OH})_2$:

$$
\text{MnCl}_2 + 2\text{NaOH} \longrightarrow \text{Mn}(\text{OH})_2 \downarrow + 2\text{NaCl}
$$

On keeping, $\text{Mn}(\text{OH})_2$ undergoes atmospheric oxidation to form **brown hydrated manganese dioxide**, $\text{MnO}(\text{OH})_2$:

$$
\text{Mn}(\text{OH})_2 + [\text{O}] \longrightarrow \text{MnO}(\text{OH})_2
$$

</details>

3. How does the flame test distinguish $\text{Ba}^{2+}$, $\text{Sr}^{2+}$, and $\text{Ca}^{2+}$ (including the blue glass observation for $\text{Ca}^{2+}$)?

<details>
<summary>Show Answer & Explanation</summary>

Using the preserved Group V carbonate precipitate made into a paste with conc. $\text{HCl}$ on a platinum wire loop:
- $\text{Ba}^{2+}$ gives a **grassy green** flame.
- $\text{Sr}^{2+}$ gives a **crimson-red** flame.
- $\text{Ca}^{2+}$ gives a **brick-red** flame to the naked eye, which appears **greenish-yellow** when viewed through blue glass.

</details>

