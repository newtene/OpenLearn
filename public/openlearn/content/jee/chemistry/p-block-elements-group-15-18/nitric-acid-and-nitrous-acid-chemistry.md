# Nitric Acid and Nitrous Acid Chemistry

## Introduction

Nitrogen forms several oxoacids, among which **nitric acid** ($HNO_3$) and **nitrous acid** ($HNO_2$) are the most important in both industrial chemistry and laboratory analysis. Historically, alchemists named nitric acid *aqua fortis* literally "strong water" because it could dissolve almost every metal known at the time, even silver, while leaving gold untouched. Today, nitric acid is a cornerstone of modern chemical industry, used to manufacture ammonium nitrate fertilisers, explosives such as nitroglycerin and trinitrotoluene (TNT), rocket fuel oxidisers, and stainless steel pickling baths.

Think of nitric acid as a **two-in-one chemical tool**: in dilute form with water, it acts as a textbook strong acid donating $H^+$ ions, while its nitrate core ($N$ in the $+5$ oxidation state) acts as a powerful electron-hungry oxidiser. Nitrous acid ($HNO_2$), where nitrogen sits in the intermediate $+3$ oxidation state, is even more versatile like a chemical chameleon, it can either accept electrons (oxidising agent) or donate them (reducing agent) depending on its partner.

Before diving into this lesson, you should be comfortable with:
- Balancing redox reactions and assigning oxidation states.
- Basic acid–base equilibria and Le Chatelier's principle.
- Simple organic functional groups (amines, alcohols, and aromatic rings).

---

## Preparation of Nitric Acid ($HNO_3$)

### Laboratory Method

In the laboratory, nitric acid is prepared by displacing a volatile acid from its salt using a less volatile, high-boiling acid. When potassium nitrate ($KNO_3$) or sodium nitrate ($NaNO_3$) is heated with concentrated sulphuric acid ($H_2SO_4$) in a glass retort, nitric acid vapours distil over and are condensed.

$$
KNO_3 + H_2SO_4 \rightarrow KHSO_4 + HNO_3
$$

$$
NaNO_3 + H_2SO_4 \rightarrow NaHSO_4 + HNO_3
$$

### Industrial Manufacture: The Ostwald Process

On an industrial scale, nitric acid is manufactured by **Ostwald's process**, which converts ammonia ($NH_3$) into nitric acid using atmospheric oxygen and water in three continuous stages.

![Flow scheme of the Ostwald process for nitric acid synthesis](assets/ostwald-process-scheme.webp)
*Figure: Schematic overview of the Ostwald process converting ammonia and air into nitric acid with NO recycling.*

```mermaid
flowchart LR
    A["NH3 + Air (O2)"] -->|"Pt/Rh gauze, 500 K, 9 bar"| B["NO + H2O"]
    B -->|"O2 (Air)"| C["NO2"]
    C -->|"H2O (Absorption)"| D["HNO3 (~68%) + NO (recycled)"]
    D -->|"Conc. H2SO4 dehydration"| E["HNO3 (98%)"]
```

**Step 1: Catalytic Oxidation of Ammonia**
Ammonia gas is mixed with excess atmospheric oxygen and passed over a platinum–rhodium ($Pt/Rh$) gauze catalyst at $500\text{ K}$ and $9\text{ bar}$ pressure to form nitric oxide ($NO$).

$$
4NH_3(g) + 5O_2(g) \xrightarrow{Pt/Rh\text{ gauze},\ 500\text{ K},\ 9\text{ bar}} 4NO(g) + 6H_2O(g)
$$

**Step 2: Oxidation of Nitric Oxide**
The nitric oxide formed combines spontaneously with oxygen to produce brown nitrogen dioxide ($NO_2$) gas.

$$
2NO(g) + O_2(g) \rightleftharpoons 2NO_2(g)
$$

**Step 3: Absorption in Water and Recycling**
Nitrogen dioxide is dissolved in water to yield aqueous nitric acid. The nitric oxide byproduct is not wasted it is recycled back to Step 2.

$$
3NO_2(g) + H_2O(l) \rightarrow 2HNO_3(aq) + NO(g)
$$

**Step 4: Concentration**
Simple distillation concentrates the aqueous nitric acid up to approximately $68\%$ by mass (forming a constant-boiling azeotrope). Further concentration up to $98\%$ is achieved by dehydrating the $68\%$ acid with concentrated sulphuric acid ($H_2SO_4$).

### The Birkeland–Eyde Arc Process

An older industrial route, the **Birkeland–Eyde process** (or arc process), fixes atmospheric nitrogen directly using a high-temperature electric arc ($3000^\circ\text{C}$). Because the $N \equiv N$ triple bond is extremely strong, immense thermal energy is needed to force nitrogen and oxygen to react.

**Step 1: Electric Arc Fixation (Endothermic)**

$$
N_2 + O_2 \xrightarrow{3000^\circ\text{C, Electric Arc}} 2NO - \text{heat}
$$

**Step 2: Oxidation to Nitrogen Dioxide**

$$
NO + \frac{1}{2}O_2 \rightarrow NO_2
$$

**Step 3: Disproportionation in Water**

$$
2NO_2 + H_2O \rightarrow HNO_2 + HNO_3
$$

**Step 4: Decomposition of Nitrous Acid**

$$
3HNO_2 \rightarrow HNO_3 + 2NO + H_2O
$$

---

## Physical Properties of Nitric Acid

Pure nitric acid is a colourless liquid, though it is rarely seen completely colourless in ordinary reagent bottles due to light-induced breakdown. Its key physical properties are summarised below.

![Chemical structure of nitric acid](assets/nitric-acid-structure.webp)
*Figure: Structural formula of nitric acid (HNO3).*

| Property | Value / Description |
| :--- | :--- |
| Appearance | Colourless liquid (turns yellow/brown on exposure to sunlight) |
| Freezing point | $231.4\text{ K}$ |
| Boiling point | $355.6\text{ K}$ |
| Lab-grade concentration | $\sim 68\%$ $HNO_3$ by mass |
| Specific gravity (lab grade) | $1.504$ |
| Physiological effect | Extremely corrosive to skin; causes painful sores and yellow stains |

When exposed to sunlight, nitric acid undergoes **photochemical decomposition** to produce brown $NO_2$ gas, which dissolves in the acid and imparts a yellow or brown tint:

$$
4HNO_3 \xrightarrow{\text{Sunlight}} 4NO_2 + 2H_2O + O_2
$$

To restore the colourless appearance, the yellow or brown acid is gently warmed to $60^\circ\text{–}80^\circ\text{C}$ while bubbling **dry air** through it, driving off the dissolved $NO_2$.

---

## Chemical Properties of Nitric Acid

### Acidic Character

In aqueous solution, nitric acid behaves as a strong monoprotic acid, ionising completely to give hydronium ($H_3O^+$) and nitrate ($NO_3^-$) ions:

$$
HNO_3(aq) + H_2O(l) \rightarrow H_3O^+(aq) + NO_3^-(aq)
$$

### Oxidising Nature via Nascent Oxygen

Because nitrogen is in its maximum $+5$ oxidation state, $HNO_3$ readily decomposes to release **nascent oxygen** ($[O]$), making it a powerful oxidising agent. Concentrated $HNO_3$ typically reduces to $NO_2$, whereas dilute $HNO_3$ tends to reduce to $NO$:

$$
2HNO_3 \rightarrow H_2O + 2NO_2 + [O]
$$

$$
2HNO_3 \rightarrow H_2O + 2NO + 3[O]
$$

### Oxidation of Non-Metals and Metalloids

Hot, concentrated nitric acid oxidises non-metals and metalloids to their corresponding **oxyacids in the highest oxidation state**, liberating $NO_2$ gas.

| Element | Category | Product Oxyacid | Balanced Chemical Equation |
| :--- | :--- | :--- | :--- |
| Sulphur ($S$) | Non-metal | Sulphuric acid ($H_2SO_4$) | $S + 6HNO_3 \rightarrow H_2SO_4 + 6NO_2 + 2H_2O$ |
| Carbon ($C$) | Non-metal | Carbonic acid ($H_2CO_3$) | $C + 4HNO_3 \rightarrow H_2CO_3 + 4NO_2 + 2H_2O$ |
| Phosphorus ($P$) | Non-metal | Orthophosphoric acid ($H_3PO_4$) | $2P + 10HNO_3 \rightarrow 2H_3PO_4 + 10NO_2 + 2H_2O$ |
| Iodine ($I_2$) | Non-metal | Iodic acid ($HIO_3$) | $I_2 + 10HNO_3 \rightarrow 2HIO_3 + 10NO_2 + 4H_2O$ |
| Arsenic ($As$) | Metalloid | Arsenic acid ($H_3AsO_4$) | $As + 5HNO_3 \rightarrow H_3AsO_4 + 5NO_2 + H_2O$ |
| Antimony ($Sb$) | Metalloid | Antimonic acid ($H_3SbO_4$) | $Sb + 5HNO_3 \rightarrow H_3SbO_4 + 5NO_2 + H_2O$ |
| Tin ($Sn$) | Metalloid/Metal | Meta-stannic acid ($H_2SnO_3$) | $Sn + 4HNO_3 \rightarrow H_2SnO_3 + 4NO_2 + H_2O$ |

### Oxidation of Compounds: Stannous Chloride ($SnCl_2$)

In the presence of hydrochloric acid ($HCl$), stannous chloride ($SnCl_2$) is oxidised to stannic chloride ($SnCl_4$), while nitric acid is reduced simultaneously to hydroxylamine ($NH_2OH$) and ammonium nitrate ($NH_4NO_3$):

$$
2HNO_3 + 14[H] \rightarrow NH_2OH + NH_3 + 5H_2O
$$

$$
NH_3 + HNO_3 \rightarrow NH_4NO_3
$$

Combining these gives the overall balanced equation:

$$
7SnCl_2 + 14HCl + 3HNO_3 \rightarrow 7SnCl_4 + NH_2OH + NH_4NO_3 + 5H_2O
$$

### Oxidation of Organic Compounds

Nitric acid reacts vigorously and sometimes violently with organic matter:
- **Sawdust** catches fire spontaneously when concentrated nitric acid is poured onto it.
- **Turpentine oil** bursts into flames when treated with fuming nitric acid.
- **Toluene** ($C_6H_5CH_3$) is oxidised to **benzoic acid** ($C_6H_5COOH$) by dilute $HNO_3$.
- **Cane sugar** (sucrose, $C_{12}H_{22}O_{11}$) is oxidised to **oxalic acid** ($(COOH)_2$):

$$
C_{12}H_{22}O_{11} + 36HNO_3 \rightarrow 6(COOH)_2 + 36NO_2 + 23H_2O
$$

*(Note: Nitric acid also reacts with proteins to form a yellow nitro compound called **xanthoprotein**, which is why it stains skin and wool yellow.)*

---

## Reactions of Nitric Acid with Metals

Concentrated nitric acid is a strong oxidiser that attacks most metals. Unlike $HCl$ or dilute $H_2SO_4$, nitric acid rarely liberates $H_2$ gas; instead, the reduction product depends on the **nature of the metal**, **concentration of the acid**, **temperature**, and **presence of impurities**.

### Copper ($Cu$) and Zinc ($Zn$) with Dilute vs. Concentrated $HNO_3$

| Metal | Dilute $HNO_3$ Reaction | Concentrated $HNO_3$ Reaction |
| :--- | :--- | :--- |
| Copper ($Cu$) | $3Cu + 8HNO_3(\text{dil.}) \rightarrow 3Cu(NO_3)_2 + 2NO + 4H_2O$ | $Cu + 4HNO_3(\text{conc.}) \rightarrow Cu(NO_3)_2 + 2NO_2 + 2H_2O$ |
| Zinc ($Zn$) | $4Zn + 10HNO_3(\text{dil.}) \rightarrow 4Zn(NO_3)_2 + N_2O + 5H_2O$ | $Zn + 4HNO_3(\text{conc.}) \rightarrow Zn(NO_3)_2 + 2NO_2 + 2H_2O$ |

### Noble Metals and Aqua Regia

Noble metals such as **gold ($Au$)** and **platinum ($Pt$)** resist attack by pure nitric acid. However, they dissolve readily in **aqua regia** ("royal water"), a freshly prepared mixture of **$25\%$ concentrated $HNO_3$ and $75\%$ concentrated $HCl$** ($1:3$ by volume):

$$
Au + 4H^+ + NO_3^- + 4Cl^- \rightarrow AuCl_4^- + NO + 2H_2O
$$

$$
3Pt + 16H^+ + 4NO_3^- + 18Cl^- \rightarrow 3PtCl_6^{2-} + 4NO + 8H_2O
$$

### Passivity of Chromium ($Cr$) and Aluminium ($Al$)

Metals such as **chromium ($Cr$)** and **aluminium ($Al$)** do not dissolve in concentrated nitric acid. Instead, the acid rapidly oxidises the metal surface to form a thin, impervious, protective **passive film of metal oxide**, which halts any further reaction.

### Armstrong's Nascent Hydrogen Theory

To explain why different metals and acid concentrations yield different nitrogen reduction products ($NO_2$, $NO$, $N_2O$, $N_2$, or $NH_3$), **Armstrong** proposed that the primary step is the displacement of **nascent hydrogen** ($[H]$):

$$
\text{Metal} + HNO_3 \rightarrow \text{Metal Nitrate} + [H]
$$

Before this nascent hydrogen can escape as $H_2$ gas, it reduces excess $HNO_3$ in secondary steps:

$$
2HNO_3 + 2[H] \rightarrow 2NO_2 + 2H_2O
$$

$$
2HNO_3 + 6[H] \rightarrow 2NO + 4H_2O
$$

$$
2HNO_3 + 8[H] \rightarrow N_2O + 5H_2O
$$

$$
2HNO_3 + 10[H] \rightarrow N_2 + 6H_2O
$$

$$
2HNO_3 + 16[H] \rightarrow 2NH_3 + 6H_2O
$$

---

## Nitrous Acid: Preparation and Dual Redox Nature

![Chemical structure of nitrous acid with lone pairs](assets/nitrous-acid-structure.webp)
*Figure: Structural formula of nitrous acid (HNO2) showing lone pairs on nitrogen and oxygen.*

### Preparation of Nitrous Acid ($HNO_2$)

Nitrous acid is an unstable weak acid prepared in solution either by treating a metal nitrite with a dilute mineral acid ($HCl$ or $H_2SO_4$) or by dissolving its anhydride, dinitrogen trioxide ($N_2O_3$), in water:

$$
N_2O_3 + H_2O \rightarrow 2HNO_2
$$

### Oxidising Properties of $HNO_2$

Because $HNO_2$ readily decomposes to liberate nascent oxygen, it acts as a strong oxidising agent, reducing itself to $NO$:

$$
2HNO_2 \rightarrow H_2O + 2NO + [O]
$$

- **Potassium iodide ($KI$):** $2KI + 2HNO_2 + 2HCl \rightarrow 2KCl + 2H_2O + 2NO + I_2$
- **Stannous chloride ($SnCl_2$):** $SnCl_2 + 2HNO_2 + 2HCl \rightarrow SnCl_4 + 2NO + 2H_2O$
- **Sulphur dioxide ($SO_2$):** $SO_2 + 2HNO_2 \rightarrow H_2SO_4 + 2NO$
- **Hydrogen sulphide ($H_2S$):** $H_2S + 2HNO_2 \rightarrow 2H_2O + S\downarrow + 2NO$
- **Ferrous sulphate ($FeSO_4$):** $2FeSO_4 + 2HNO_2 + H_2SO_4 \rightarrow Fe_2(SO_4)_3 + 2NO + 2H_2O$
- **Sodium arsenite ($Na_3AsO_3$):** $Na_3AsO_3 + 2HNO_2 \rightarrow Na_3AsO_4 + 2NO + H_2O$

### Reducing Properties of $HNO_2$

Because nitrogen in $HNO_2$ is in the $+3$ state, it can also be oxidised to $+5$ ($HNO_3$) by stronger oxidants:

$$
HNO_2 + [O] \rightarrow HNO_3
$$

- **Acidified potassium permanganate ($KMnO_4$):**

$$
2KMnO_4 + 5HNO_2 + 3H_2SO_4 \rightarrow K_2SO_4 + 2MnSO_4 + 5HNO_3 + 3H_2O
$$

- **Acidified potassium dichromate ($K_2Cr_2O_7$):**

$$
K_2Cr_2O_7 + 3HNO_2 + 4H_2SO_4 \rightarrow K_2SO_4 + Cr_2(SO_4)_3 + 3HNO_3 + 4H_2O
$$

- **Hydrogen peroxide ($H_2O_2$):**

$$
H_2O_2 + HNO_2 \rightarrow H_2O + HNO_3
$$

### Reactions of $HNO_2$ with Ammonia and $-NH_2$ Compounds

Nitrous acid reacts characteristically with ammonia and amino ($-NH_2$) compounds, typically liberating nitrogen gas ($N_2$):

| Reactant | Reaction Equation | Key Product / Significance |
| :--- | :--- | :--- |
| Ammonia ($NH_3$) | $HNO_2 + NH_3 \rightarrow NH_4NO_2 \rightarrow N_2 + 2H_2O$ | Nitrogen gas via ammonium nitrite |
| Urea ($NH_2CONH_2$) | $2HNO_2 + NH_2CONH_2 \rightarrow 2N_2 + CO_2 + 3H_2O$ | $N_2$ and $CO_2$ gases |
| Ethylamine ($C_2H_5NH_2$) | $HNO_2 + C_2H_5NH_2 \rightarrow C_2H_5OH + N_2 + H_2O$ | Ethanol ($C_2H_5OH$) + $N_2$ |
| Aniline hydrochloride ($<5^\circ\text{C}$) | $HNO_2 + C_6H_5NH_3^+Cl^- \xrightarrow{<5^\circ\text{C}} C_6H_5N_2^+Cl^- + 2H_2O$ | Benzene diazonium chloride (**diazotisation**) |
| Thiourea ($NH_2CSNH_2$) | $HNO_2 + NH_2CSNH_2 \rightarrow N_2\uparrow + H^+ + SCN^- + 2H_2O$ | Thiocyanate ion ($SCN^-$) + $N_2$ |
| Sulphamic acid ($NH_2SO_3H$) | $HNO_2 + NH_2SO_3H \rightarrow N_2\uparrow + 2H^+ + SO_4^{2-} + H_2O$ | Sulphate ion ($SO_4^{2-}$) + $N_2$ |

---

## Progressive Worked Examples

### Example 1: Identifying Products of Copper and Zinc with Dilute vs. Concentrated $HNO_3$

**Problem:** Write the balanced chemical equations for the reaction of (a) copper with dilute $HNO_3$, and (b) zinc with dilute $HNO_3$. Identify the gaseous nitrogen product in each case.

**Idea / Strategy:** Remember that dilute $HNO_3$ produces different reduction products depending on the reducing strength of the metal: moderately reactive $Cu$ reduces dilute $HNO_3$ to $NO$, whereas more electropositive $Zn$ reduces dilute $HNO_3$ further down to $N_2O$.

**Step-by-step solution:**
1. For copper with dilute $HNO_3$, $Cu$ is oxidised to $Cu^{2+}$ (as $Cu(NO_3)_2$) and $HNO_3$ is reduced to nitric oxide ($NO$):

$$
3Cu + 8HNO_3(\text{dilute}) \rightarrow 3Cu(NO_3)_2 + 2NO + 4H_2O
$$

2. For zinc with dilute $HNO_3$, $Zn$ is oxidised to $Zn^{2+}$ (as $Zn(NO_3)_2$) and $HNO_3$ is reduced to nitrous oxide ($N_2O$):

$$
4Zn + 10HNO_3(\text{dilute}) \rightarrow 4Zn(NO_3)_2 + N_2O + 5H_2O
$$

**Answer:** The gaseous products are $NO$ for copper and $N_2O$ for zinc.

---

### Example 2: Stoichiometry of Ostwald's Process and Recycling

**Problem:** Starting with $4\text{ mol}$ of $NH_3$ in Ostwald's process, how many moles of $HNO_3$ are produced in a single pass through the three steps before recycling the $NO$ formed in Step 3?

**Idea / Strategy:** Trace the molar ratios sequentially through the three balanced equations of the Ostwald process.

**Step-by-step solution:**
1. Step 1 converts $4\text{ mol}$ of $NH_3$ into $4\text{ mol}$ of $NO$:

$$
4NH_3 + 5O_2 \rightarrow 4NO + 6H_2O
$$

2. Step 2 oxidises $4\text{ mol}$ of $NO$ into $4\text{ mol}$ of $NO_2$:

$$
4NO + 2O_2 \rightarrow 4NO_2
$$

3. Step 3 absorbs $NO_2$ in water in a $3:2$ molar ratio ($3\text{ mol } NO_2 \rightarrow 2\text{ mol } HNO_3$):

$$
4\text{ mol } NO_2 \times \frac{2\text{ mol } HNO_3}{3\text{ mol } NO_2} = \frac{8}{3}\text{ mol } HNO_3 \approx 2.67\text{ mol } HNO_3
$$

**Answer:** $\frac{8}{3}\text{ mol}$ ($\approx 2.67\text{ mol}$) of $HNO_3$ are produced in the first pass, along with $\frac{4}{3}\text{ mol}$ of $NO$ that gets recycled back into Step 2.

---

### Example 3: Dual Redox Role of $HNO_2$ with $KI$ and $KMnO_4$

**Problem:** Explain why $HNO_2$ acts as an oxidising agent with $KI/HCl$ but as a reducing agent with acidified $KMnO_4$. Write both balanced equations and identify the oxidation state change of nitrogen in each.

**Idea / Strategy:** Check the oxidation state of nitrogen in $HNO_2$ ($+3$). Since nitrogen can exist in lower ($+2$ in $NO$) and higher ($+5$ in $HNO_3$) oxidation states, compare the relative oxidising strength of the partner species.

**Step-by-step solution:**
1. In $HNO_2$, the oxidation state of nitrogen is $+3$: $(+1) + x + 2(-2) = 0 \implies x = +3$.
2. With $KI$ in $HCl$, $I^-$ ($-1$) is a reducing agent. $HNO_2$ oxidises $I^-$ to $I_2$ ($0$) while nitrogen is reduced from $+3$ to $+2$ in $NO$:

$$
2KI + 2HNO_2 + 2HCl \rightarrow 2KCl + 2H_2O + 2NO + I_2
$$

3. With acidified $KMnO_4$, $MnO_4^-$ ($Mn$ in $+7$) is a stronger oxidising agent than $HNO_2$. Thus, $MnO_4^-$ oxidises $HNO_2$ ($+3$) to $HNO_3$ ($+5$), while $Mn$ is reduced from $+7$ to $+2$ ($MnSO_4$):

$$
2KMnO_4 + 5HNO_2 + 3H_2SO_4 \rightarrow K_2SO_4 + 2MnSO_4 + 5HNO_3 + 3H_2O
$$

**Answer:** Nitrogen changes from $+3$ to $+2$ (reduction, so $HNO_2$ is the oxidising agent) with $KI/HCl$, and from $+3$ to $+5$ (oxidation, so $HNO_2$ is the reducing agent) with acidified $KMnO_4$.

---

## Quick Formula Summary

| Quantity / Process | Formula / Equation | Meaning / Conditions |
| :--- | :--- | :--- |
| Ostwald Step 1 | $4NH_3 + 5O_2 \rightarrow 4NO + 6H_2O$ | $Pt/Rh$ gauze, $500\text{ K}$, $9\text{ bar}$ |
| Ostwald Concentration | $68\% \xrightarrow{\text{conc. } H_2SO_4} 98\%$ | Distillation gives $68\%$; $H_2SO_4$ dehydrates to $98\%$ |
| Photochemical Decomposition | $4HNO_3 \rightarrow 4NO_2 + 2H_2O + O_2$ | Sunlight turns acid yellow/brown; remove via $60^\circ\text{–}80^\circ\text{C}$ + dry air |
| Aqua Regia | $25\%\text{ conc. } HNO_3 + 75\%\text{ conc. } HCl$ | $1:3$ mixture; dissolves $Au$ ($AuCl_4^-$) and $Pt$ ($PtCl_6^{2-}$) |
| Non-metal Oxidation | $E + HNO_3(\text{conc.}) \rightarrow \text{Oxyacid} + NO_2 + H_2O$ | $S \rightarrow H_2SO_4$, $C \rightarrow H_2CO_3$, $P \rightarrow H_3PO_4$, $I_2 \rightarrow HIO_3$ |
| $SnCl_2$ Oxidation | $7SnCl_2 + 14HCl + 3HNO_3 \rightarrow 7SnCl_4 + NH_2OH + NH_4NO_3 + 5H_2O$ | Forms both hydroxylamine and ammonium nitrate |
| Nitrous Acid Redox | $HNO_2\ (+3) \rightarrow NO\ (+2)$ or $HNO_3\ (+5)$ | Oxidant with $KI$, $SnCl_2$, $H_2S$; Reductant with $KMnO_4$, $K_2Cr_2O_7$, $H_2O_2$ |
| Diazotisation | $HNO_2 + C_6H_5NH_3^+Cl^- \rightarrow C_6H_5N_2^+Cl^- + 2H_2O$ | Temperature must be kept $<5^\circ\text{C}$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $Zn$ and $Cu$ give the same gas with dilute $HNO_3$:**
   - **Wrong:** Thinking both $Cu$ and $Zn$ produce $NO$ with dilute $HNO_3$.
   - **Right:** With dilute $HNO_3$, $Cu$ gives **$NO$**, whereas $Zn$ gives **$N_2O$**. Both give **$NO_2$** only with concentrated $HNO_3$.

2. **Confusing the $HNO_3 : HCl$ ratio in aqua regia:**
   - **Wrong:** Mixing $3$ parts conc. $HNO_3$ with $1$ part conc. $HCl$.
   - **Right:** Aqua regia is **$1$ part conc. $HNO_3$ ($25\%$) and $3$ parts conc. $HCl$ ($75\%$)**.

3. **Thinking $Al$ and $Cr$ do not react with conc. $HNO_3$ because they are noble metals:**
   - **Wrong:** Grouping $Al$ and $Cr$ with $Au$ and $Pt$ as unreactive noble metals.
   - **Right:** $Au$ and $Pt$ are truly unreactive toward $HNO_3$ alone, whereas $Al$ and $Cr$ become **passive** due to a thin, protective surface oxide film.

4. **Forgetting the temperature condition for diazotisation:**
   - **Wrong:** Reacting aniline hydrochloride with $HNO_2$ at room temperature and expecting benzene diazonium chloride.
   - **Right:** Diazotisation requires **$T < 5^\circ\text{C}$** ($0^\circ\text{–}5^\circ\text{C}$); at higher temperatures, the diazonium salt decomposes.

---

## Quick Check (Try It Yourself)

**Question 1:** Why does laboratory-grade nitric acid often appear yellow or brown on standing, and how can this colour be removed?

<details>
<summary>Show Answer & Explanation</summary>

Nitric acid undergoes photochemical decomposition in sunlight to produce brown $NO_2$ gas, which dissolves in the liquid:

$$4HNO_3 \xrightarrow{\text{Sunlight}} 4NO_2 + 2H_2O + O_2$$

The yellow or brown colour is removed by warming the acid to $60^\circ\text{–}80^\circ\text{C}$ and bubbling **dry air** through it to sweep out the dissolved $NO_2$.

</details>

**Question 2:** What are the products when $SnCl_2$ is oxidised by $HNO_3$ in the presence of $HCl$?

<details>
<summary>Show Answer & Explanation</summary>

Stannous chloride is oxidised to stannic chloride ($SnCl_4$), while nitric acid is reduced to **hydroxylamine ($NH_2OH$)** and **ammonium nitrate ($NH_4NO_3$)**:

$$7SnCl_2 + 14HCl + 3HNO_3 \rightarrow 7SnCl_4 + NH_2OH + NH_4NO_3 + 5H_2O$$

</details>

**Question 3:** Predict the products when nitrous acid ($HNO_2$) reacts with (a) urea ($NH_2CONH_2$) and (b) sulphamic acid ($NH_2SO_3H$).

<details>
<summary>Show Answer & Explanation</summary>

In both cases, nitrogen gas ($N_2$) is liberated:
- **(a) With urea:**

$$2HNO_2 + NH_2CONH_2 \rightarrow 2N_2 + CO_2 + 3H_2O$$

- **(b) With sulphamic acid:**

$$HNO_2 + NH_2SO_3H \rightarrow N_2\uparrow + 2H^+ + SO_4^{2-} + H_2O$$

</details>

