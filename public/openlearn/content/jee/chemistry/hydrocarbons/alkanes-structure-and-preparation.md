## Introduction

Every time you turn on a cooking stove fueled by natural gas (methane) or light a portable camp stove (butane or propane), you are harnessing the stored chemical energy of **alkanes**. Alkanes form the structural backbone of organic chemistry: they are the simplest family of hydrocarbons and serve as the starting framework from which alcohols, halides, carboxylic acids, and polymers are built.

Think of an alkane as a **fully booked train**: every carbon atom has already used all four of its bonding seats to hold single bonds to neighboring carbons or hydrogens. Because there are no empty seats (no double or triple bonds) and no weak spots, most ordinary laboratory reagents simply bounce off without reacting.

**Prerequisites:** Before diving in, you should be comfortable with basic covalent bonding, carbon's tetravalency, and $sp^3$ orbital hybridization.

---

## Alkanes: Structure, Inertness, and Characteristics

Alkanes are **branched and unbranched aliphatic saturated hydrocarbons**. In an alkane, every carbon-carbon and carbon-hydrogen linkage is a single covalent bond meaning all bonds in an alkane are exclusively **$\sigma$ (sigma) bonds**.

### Why Are Alkanes Called Paraffins?

Alkanes are remarkably unreactive under ordinary conditions. They do **not** react with:
- Dilute or concentrated $\text{HCl}$, $\text{H}_2\text{SO}_4$, or $\text{HNO}_3$
- Caustic soda ($\text{NaOH}$)
- Acidic or basic $\text{K}_2\text{Cr}_2\text{O}_7$ and $\text{KMnO}_4$

Because of this chemical inertness, alkanes are historically called **paraffins** (from Latin *parum* = little, *affinis* = reactivity). Two structural features explain this stability:
1. **Strong $\sigma$ bonds:** All $\text{C}-\text{C}$ and $\text{C}-\text{H}$ bonds are strong $\sigma$ bonds that resist attack by acids or oxidants at room temperature.
2. **Low bond polarity:** The $\text{C}-\text{C}$ bond is completely non-polar, and the $\text{C}-\text{H}$ bond is only weakly polar. As a result, polar reagents (electrophiles and nucleophiles) find no electron-rich or electron-deficient site to attack under ordinary conditions.

### Key Structural and Bond Characteristics

The table below summarizes the fundamental geometric and energetic parameters of alkanes. Notice how the $\text{C}-\text{H}$ bond is significantly stronger and shorter than the $\text{C}-\text{C}$ bond, while the $sp^3$ hybridization fixes the tetrahedral bond angle.

![Tetrahedral geometry of methane showing four equivalent C-H sigma bonds](assets/methane-tetrahedral.webp)
*Figure: Tetrahedral structure of methane (sp3 hybridized carbon with 109 deg 28 min bond angles).*

| Property | Value / Description |
| :--- | :--- |
| General formula | $C_nH_{2n+2}$ |
| $\text{C}-\text{C}$ bond energy | $82.67\text{ kcal/mol}$ |
| $\text{C}-\text{H}$ bond energy | $98.67\text{ kcal/mol}$ |
| Bond angle | $109^\circ 28'$ |
| $\text{C}-\text{C}$ bond length | $1.54\text{ \AA}$ |
| $\text{C}-\text{H}$ bond length | $1.112\text{ \AA}$ |
| Hybridization on $\text{C}$ | $sp^3$ |
| Molecular shape | Tetrahedral |

---

## General Methods of Preparation of Alkanes

Preparing an alkane usually follows one of three strategic goals: **saturating** a multiple bond, **coupling** two carbon chains together, or **reducing/removing** an existing functional group.

```mermaid
flowchart TD
    A["Goal: Prepare an Alkane"] --> B["Same Carbon Count"]
    A --> C["Increase Carbon Count (Coupling)"]
    A --> D["Decrease Carbon Count (Step Down)"]
    B --> B1["Hydrogenation of Alkenes/Alkynes"]
    B --> B2["Reduction of Alkyl Halides"]
    B --> B3["Red P + HI / Clemmensen / Wolff-Kishner"]
    B --> B4["Grignard + Active H"]
    C --> C1["Wurtz / Frankland (Symmetrical)"]
    C --> C2["Corey-House / RMgX + R'X (Unsymmetrical)"]
    C --> C3["Kolbe's Electrolysis (R-R)"]
    D --> D1["Soda-Lime Decarboxylation"]
```

---

### 1. Catalytic Hydrogenation of Alkenes and Alkynes (Sabatier–Senderens Reaction)

Unsaturated hydrocarbons (alkenes and alkynes) add hydrogen across their $\pi$ bonds in the presence of a metal catalyst to form saturated alkanes.

![Catalytic hydrogenation of unsaturated hydrocarbons to saturated alkanes](assets/hydrogenation-reactions.webp)
*Figure: Catalytic hydrogenation saturates multiple bonds to yield alkanes.*

For an alkene:

$$
\text{R}-\text{CH}=\text{CH}-\text{R} + \text{H}_2 \xrightarrow{\text{Catalyst}} \text{R}-\text{CH}_2-\text{CH}_2-\text{R}
$$

For an alkyne (requires two moles of $\text{H}_2$):

$$
\text{R}-\text{C}\equiv\text{C}-\text{R} + 2\text{H}_2 \xrightarrow{\text{Catalyst}} \text{R}-\text{CH}_2-\text{CH}_2-\text{R}
$$

**Catalysts used:**
- **$\text{Pd}$ or $\text{Pt}$:** Works at ordinary (room) temperature and pressure.
- **$\text{Ni}$ at $200\text{--}300^\circ\text{C}$:** The classic **Sabatier and Senderens** condition.
- **Raney Nickel:** Works at room temperature. Raney nickel is prepared by boiling a $\text{Ni}/\text{Al}$ alloy with $\text{NaOH}$; aluminum dissolves, leaving nickel in a finely divided, highly active state.

**Important Exception:** **Methane ($\text{CH}_4$) cannot be prepared** by catalytic hydrogenation, because alkenes and alkynes must contain at least two carbon atoms.

---

### 2. Reduction of Alkyl Halides

Replacing the halogen atom ($\text{X}$) of an alkyl halide ($\text{R}-\text{X}$) with hydrogen produces an alkane with the same carbon skeleton:

$$
\text{R}-\text{X} + 2\text{H}\text{ (nascent hydrogen)} \longrightarrow \text{R}-\text{H} + \text{HX}
$$

**Common reducing systems:**
- $\text{Zn} + \text{HCl}$
- $\text{Zn} + \text{CH}_3\text{COOH}$
- $\text{Zn}-\text{Cu}$ couple in $\text{C}_2\text{H}_5\text{OH}$
- Red $\text{P} + \text{HI}$
- $\text{Al} + \text{Hg} + \text{ethanol}$
- Catalytic $\text{H}_2/\text{Pd}$, $\text{H}_2/\text{Ni}$, or $\text{LiAlH}_4$

**Electron-Transfer Mechanism:**
Reduction occurs via electron transfer from the metal (such as $\text{Zn}$) to the polarized $\text{R}^{\delta+}-\text{X}^{\delta-}$ substrate:

$$
\text{Zn} \longrightarrow \text{Zn}^{2+} + 2e^-
$$

$$
\text{R}-\text{X} + 2e^- \longrightarrow \text{R}^- + \text{X}^-
$$

$$
\text{R}^- + \text{H}^+\text{Cl}^- \longrightarrow \text{R}-\text{H} + \text{Cl}^-
$$

$$
\text{Zn}^{2+} + 2\text{Cl}^- \longrightarrow \text{ZnCl}_2
$$

**Key tip:** To find which alkyl halide gives a desired alkane upon reduction, simply replace any one $\text{H}$ atom of the target alkane with a halogen atom ($\text{X}$).

---

### 3. Wurtz Reaction

When an alkyl halide is heated with metallic sodium in **dry ether**, two alkyl groups couple to form a higher symmetrical alkane:

![Wurtz synthesis of ethane from methyl halide and sodium](assets/wurtz-ethane.webp)
*Figure: Wurtz coupling of two alkyl halide molecules with sodium in dry ether to form a symmetrical alkane.*

$$
\text{R}-\text{X} + 2\text{Na} + \text{X}-\text{R} \xrightarrow{\text{Dry ether}} \text{R}-\text{R} + 2\text{NaX}
$$

**Why must the ether be strictly dry?**
If moisture ($\text{H}_2\text{O}$) is present, sodium reacts with water to form $\text{NaOH}$, which then converts the alkyl halide into an alcohol instead of an alkane:

$$
2\text{Na} + \text{H}_2\text{O} \longrightarrow 2\text{NaOH} + \text{H}_2
$$

$$
\text{CH}_3\text{I} + \text{NaOH} \longrightarrow \text{CH}_3\text{OH} + \text{NaI}
$$

**Key Limitations of the Wurtz Reaction:**
- **Methane cannot be prepared** because coupling two alkyl groups always yields at least two carbons.
- **Best for symmetrical (even-carbon) alkanes:** The product contains double the number of carbons present in the starting alkyl halide.
- **Unsuitable for odd-carbon (unsymmetrical) alkanes:** Using two different alkyl halides ($\text{R}-\text{X}$ and $\text{R}'-\text{X}$) produces a mixture of all possible coupling products ($\text{R}-\text{R}$, $\text{R}'-\text{R}'$, and $\text{R}-\text{R}'$). Because their boiling points are close to each other, separating them is difficult.
- **Fails with tertiary ($3^\circ$) alkyl halides.**

**Two Proposed Mechanisms:**

#### (a) Ionic Mechanism

$$
2\text{Na} \longrightarrow 2\text{Na}^+ + 2e^-
$$

$$
\text{R}-\text{X} + 2e^- \longrightarrow \text{R}^- + \text{X}^-
$$

$$
\text{R}-\text{X} + \text{R}^- \longrightarrow \text{R}-\text{R} + \text{X}^-
$$

$$
2\text{Na}^+ + 2\text{X}^- \longrightarrow 2\text{NaX}
$$

For example, $2\text{C}_2\text{H}_5-\text{I} + 2\text{Na} \longrightarrow \text{C}_2\text{H}_5-\text{C}_2\text{H}_5 + 2\text{NaI}$ ($n$-butane).

#### (b) Free Radical Mechanism

$$
\text{Na} \longrightarrow \text{Na}^+ + e^-
$$

$$
\text{R}-\text{X} + e^- \longrightarrow \text{R}^\bullet + \text{X}^-
$$

$$
\text{R}^\bullet + \text{R}^\bullet \longrightarrow \text{R}-\text{R}
$$

$$
\text{Na}^+ + \text{X}^- \longrightarrow \text{NaX}
$$

**Disproportionation Side Products:**
Alkyl free radicals can also undergo **disproportionation**, where one radical abstracts a hydrogen atom from another:

$$
\text{C}_2\text{H}_5^\bullet + \text{C}_2\text{H}_5^\bullet \longrightarrow \text{C}_2\text{H}_4\text{ (ethylene)} + \text{C}_2\text{H}_6\text{ (ethane)}
$$

This explains why trace amounts of ethylene ($\text{C}_2\text{H}_4$) and ethane ($\text{C}_2\text{H}_6$) are detected alongside $n$-butane when ethyl halide undergoes the Wurtz reaction.

### Example 1: Self-Coupling of Isopropyl Chloride
If two moles of isopropyl chloride react with $\text{Na}$ in dry ether, which alkane is obtained?

**Idea / Strategy:** Identify the alkyl group $\text{R}$ in isopropyl chloride, then join two identical $\text{R}$ groups at the carbon that originally held the chlorine atom.

1. Isopropyl chloride is $(\text{CH}_3)_2\text{CH}-\text{Cl}$, so $\text{R} = (\text{CH}_3)_2\text{CH}-$.
2. Coupling two isopropyl groups gives $(\text{CH}_3)_2\text{CH}-\text{CH}(\text{CH}_3)_2$.
3. Numbering the longest 4-carbon chain gives **2,3-dimethylbutane**.

### Example 2: Cross-Coupling of Isopropyl Chloride and Ethyl Chloride
If isopropyl chloride and ethyl chloride react together with $\text{Na}$ in dry ether, which alkanes are formed?

**Idea / Strategy:** Two different alkyl halides ($\text{R}_1-\text{Cl}$ and $\text{R}_2-\text{Cl}$) form three coupling products: $\text{R}_1-\text{R}_1$, $\text{R}_2-\text{R}_2$, and $\text{R}_1-\text{R}_2$.

1. Ethyl + ethyl ($\text{C}_2\text{H}_5-\text{C}_2\text{H}_5$) $\longrightarrow$ **$n$-butane**.
2. Isopropyl + ethyl ($(\text{CH}_3)_2\text{CH}-\text{CH}_2\text{CH}_3$) $\longrightarrow$ **2-methylbutane**.
3. Isopropyl + isopropyl ($(\text{CH}_3)_2\text{CH}-\text{CH}(\text{CH}_3)_2$) $\longrightarrow$ **2,3-dimethylbutane**.

### Example 3: Identifying Alkanes That Cannot Be Made by Wurtz Reaction
Which of the following compounds cannot be obtained in good yield as a single product from the Wurtz reaction: (A) ethane, (B) butane, (C) isobutane, (D) hexane?

**Idea / Strategy:** The Wurtz reaction produces symmetrical alkanes with an even number of carbons formed by joining two identical halves.

1. Ethane ($\text{CH}_3-\text{CH}_3$), $n$-butane ($\text{C}_2\text{H}_5-\text{C}_2\text{H}_5$), and $n$-hexane ($\text{C}_3\text{H}_7-\text{C}_3\text{H}_7$) can each be split into two identical alkyl halves.
2. **Isobutane** ($\text{CH}_3-\text{CH}(\text{CH}_3)_2$) is an **unsymmetrical** alkane and cannot be obtained cleanly from a single alkyl halide.

**Answer:** **(C) Isobutane**.

### Example 4: Wurtz Reaction of Ethyl Chloride and $n$-Propyl Chloride
When ethyl chloride ($\text{C}_2\text{H}_5\text{Cl}$) and $n$-propyl chloride ($\text{C}_3\text{H}_7\text{Cl}$) undergo the Wurtz reaction, which product is **not** obtained: (A) $n$-butane, (B) $n$-pentane, (C) $n$-hexane, (D) isobutane?

**Idea / Strategy:** Write out all three possible straight-chain coupling combinations from $\text{C}_2\text{H}_5-$ and $\text{C}_3\text{H}_7-$.

$$
\text{C}_2\text{H}_5-\text{Cl} + \text{C}_3\text{H}_7-\text{Cl} \xrightarrow{\text{Na, dry ether}} \text{C}_2\text{H}_5-\text{C}_2\text{H}_5\text{ ($n$-butane)} + \text{C}_3\text{H}_7-\text{C}_3\text{H}_7\text{ ($n$-hexane)} + \text{C}_2\text{H}_5-\text{C}_3\text{H}_7\text{ ($n$-pentane)}
$$

No branched propyl or ethyl radicals are present, so **isobutane** is not formed.

**Answer:** **(D) Isobutane**.

---

### 4. Corey–House Synthesis

Unlike the Wurtz reaction, the **Corey–House synthesis** cleanly prepares **both symmetrical and unsymmetrical alkanes** ($\text{R}-\text{R}'$) in high yield without statistical mixtures.

**Three-step sequence:**

1. Convert an alkyl halide to an alkyllithium:

$$
\text{RX} + 2\text{Li} \longrightarrow \text{RLi} + \text{LiX}
$$

2. Form a lithium dialkylcuprate (Gilman reagent):

$$
2\text{RLi} + \text{CuX} \longrightarrow \text{R}_2\text{CuLi} + \text{LiX}
$$

3. Couple with a second alkyl halide $\text{R}'\text{X}$:

$$
\text{R}_2\text{CuLi} + \text{R}'\text{X} \longrightarrow \text{R}-\text{R}' + \text{RCu} + \text{LiX}
$$

### Example 5: Choosing a Method for Unsymmetrical Alkanes
Which of the following reactions can be employed for getting unsymmetrical alkanes in good yield: (A) Wurtz reaction, (B) Corey–House reaction, (C) Both, (D) None of these?

**Idea / Strategy:** Compare the product selectivity of Wurtz vs. Corey–House coupling.

1. The Wurtz reaction is suitable only for symmetrical (even-carbon) alkanes because mixing two halides gives a mixture of three alkanes.
2. The Corey–House reaction couples $\text{R}_2\text{CuLi}$ selectively with $\text{R}'\text{X}$ to give $\text{R}-\text{R}'$.

**Answer:** **(B) Corey–House reaction**.

---

### 5. Frankland Reaction

If **zinc ($\text{Zn}$)** is used in place of sodium in the coupling of alkyl halides, the reaction is called the **Frankland reaction**, and $\text{R}_2\text{Zn}$ is known as **Frankland's reagent**:

$$
\text{R}-\text{X} + 2\text{Zn} + \text{R}-\text{X} \longrightarrow \text{R}_2\text{Zn} + \text{ZnX}_2
$$

$$
\text{R}_2\text{Zn} + \text{R}-\text{X} \longrightarrow \text{R}-\text{R} + \text{RZnX}
$$

---

### 6. Decarboxylation of Carboxylic Acid Salts (Soda-Lime Method)

Dry distillation of the sodium or potassium salt of a saturated monocarboxylic acid with **soda lime** ($\text{NaOH} + \text{CaO}$) eliminates $\text{CO}_2$ (as carbonate) and replaces the $-\text{COOH}$ group with $-\text{H}$:

$$
\text{RCOONa} + \text{NaOH} \xrightarrow{\text{CaO}, \Delta} \text{R}-\text{H} + \text{Na}_2\text{CO}_3
$$

**Key Points:**
- **Stepping down a homologous series:** The alkane formed always contains **one carbon atom less** than the original carboxylic acid salt.
- **Preparation of soda lime:** Prepared by soaking quicklime ($\text{CaO}$) with $\text{NaOH}$ solution and drying the product.
- **Special case   Sodium formate:** Decarboxylation of sodium formate ($\text{HCOONa}$) yields **$\text{H}_2$** gas rather than an alkane.

### Example 6: Soda-Lime Decarboxylation of Sodium Propionate
Sodium propionate ($\text{CH}_3\text{CH}_2\text{COONa}$) on decarboxylation with soda lime gives which alkane?

**Idea / Strategy:** Decarboxylation with soda lime removes the $-\text{COONa}$ carbon as $\text{Na}_2\text{CO}_3$, leaving an alkane with one fewer carbon atom.

1. Sodium propionate has $3$ carbons ($\text{C}_2\text{H}_5\text{COONa}$).
2. Removing the carboxylate carbon gives $\text{C}_2\text{H}_6$ (**ethane**).

---

### 7. Kolbe's Electrolytic Process

Electrolysis of a concentrated aqueous solution of the sodium or potassium salt of a saturated monocarboxylic acid produces an alkane at the **anode**:

$$
2\text{RCOONa} + 2\text{H}_2\text{O} \xrightarrow{\text{Electrolysis}} \underbrace{\text{R}-\text{R} + 2\text{CO}_2}_{\text{At Anode}} + \underbrace{2\text{NaOH} + \text{H}_2}_{\text{At Cathode}}
$$

**Free Radical Mechanism (Example: Sodium Propionate, $\text{C}_2\text{H}_5\text{COONa}$):**

1. **Ionization:**

$$
\text{C}_2\text{H}_5\text{COONa} \xrightarrow{\text{H}_2\text{O}} \text{C}_2\text{H}_5\text{COO}^- + \text{Na}^+
$$

2. **At the Anode (oxidation & decarboxylation):**

$$
\text{C}_2\text{H}_5\text{COO}^- \xrightarrow{-e^-} \text{C}_2\text{H}_5\text{COO}^\bullet \xrightarrow{\text{Fragmentation}} \text{C}_2\text{H}_5^\bullet + \text{CO}_2
$$

Two $\text{C}_2\text{H}_5^\bullet$ radicals couple to give **$n$-butane** ($\text{C}_2\text{H}_5-\text{C}_2\text{H}_5$, major product). Side reactions at the anode also produce **ethylene** and **ethane** (by disproportionation) as well as **ethyl propionate** (ester).

3. **At the Cathode (reduction):**

$$
\text{Na}^+ + e^- \longrightarrow \text{Na}
$$

$$
\text{Na} + \text{H}_2\text{O} \longrightarrow \text{NaOH} + \frac{1}{2}\text{H}_2\uparrow
$$

**Key Points:**
- **Methane cannot be prepared** by Kolbe's electrolysis because the alkane is formed by the union of two alkyl radicals (giving at least $2$ carbons).
- A mixture of two different carboxylic acid salts forms **all probable alkanes**.
- Alkyl groups at the $\alpha$-position **decrease** the yield of alkanes.
- **True aromatic acids** do not undergo Kolbe's electrolysis.
- Because $\text{NaOH}$ accumulates in the solution over time, the **pH of the solution increases** during electrolysis.

---

### 8. Reduction of Alkanols, Alkanals, Alkanones, and Alkanoic Acids (Red $\text{P} + \text{HI}$)

Alcohols (alkanols), aldehydes (alkanals), ketones (alkanones), and carboxylic acids (alkanoic acids) are all completely reduced to the corresponding alkane (same carbon count) when heated with **red phosphorus and $\text{HI}$**:

$$
\text{R}-\text{OH} + 2\text{HI} \xrightarrow{\text{Red P}} \text{R}-\text{H} + \text{H}_2\text{O} + \text{I}_2
$$

$$
\text{R}-\text{CHO} + 4\text{HI} \xrightarrow{\text{Red P}} \text{R}-\text{CH}_3 + \text{H}_2\text{O} + 2\text{I}_2
$$

$$
\text{R}-\text{CO}-\text{R}' + 4\text{HI} \xrightarrow{\text{Red P}} \text{R}-\text{CH}_2-\text{R}' + \text{H}_2\text{O} + 2\text{I}_2
$$

$$
\text{R}-\text{COOH} + 6\text{HI} \xrightarrow{\text{Red P}} \text{R}-\text{CH}_3 + 2\text{H}_2\text{O} + 3\text{I}_2
$$

**Why is Red Phosphorus added?**
During the reduction, $\text{I}_2$ is formed as a by-product. In the presence of $\text{I}_2$, the reverse/side reaction can convert the alkane into an alkyl iodide. Red $\text{P}$ is added specifically to **remove $\text{I}_2$** from the reaction mixture.

---

### 9. Clemmensen Reduction

Carbonyl compounds (preferably **ketones**) are reduced directly to alkanes using **zinc amalgam ($\text{Zn}-\text{Hg}$) and concentrated $\text{HCl}$**:

![Clemmensen reduction of a carbonyl group to a methylene group using Zn-Hg and HCl](assets/clemmensen-reduction.webp)
*Figure: Clemmensen reduction converts a ketone carbonyl into a CH2 group using Zn-Hg and concentrated HCl.*

$$
\text{R}-\text{CO}-\text{R}' \xrightarrow{\text{Zn}-\text{Hg / conc. HCl}} \text{R}-\text{CH}_2-\text{R}' + \text{H}_2\text{O}
$$

**Important Exceptions:** **Methane ($\text{CH}_4$), ethane ($\text{CH}_3-\text{CH}_3$), isobutane, and neopentane** cannot be obtained from ketones by Clemmensen reduction because none of these four alkanes contain a $-\text{CH}_2-$ group.

---

### 10. Wolff–Kishner Reduction

Aldehydes (alkanals) and ketones (alkanones) are also converted to alkanes under basic conditions by heating with **hydrazine ($\text{NH}_2\text{NH}_2$)** and a strong base ($\text{KOH}$ in ethylene glycol):

$$
\text{R}-\text{CO}-\text{R}' \xrightarrow{\text{NH}_2\text{NH}_2,\; \text{KOH / }\Delta} \text{R}-\text{CH}_2-\text{R}' + \text{N}_2 + \text{H}_2\text{O}
$$

---

### 11. From Grignard Reagents ($\text{R}-\text{Mg}-\text{X}$)

Grignard reagents can prepare alkanes in two ways:

#### (a) Reaction with Active Hydrogen Compounds (Same Carbon Count)
When $\text{R}-\text{Mg}-\text{X}$ reacts with any compound containing an **active (acidic) hydrogen** atom (such as $\text{H}_2\text{O}$, alcohols $\text{ROH}$, or amines $\text{RNH}_2$), it yields the alkane $\text{R}-\text{H}$ with the same number of carbons as the Grignard reagent:

$$
\text{R}-\text{Mg}-\text{X} + \text{H}-\text{O}-\text{H} \longrightarrow \text{R}-\text{H} + \text{Mg(OH)X}
$$

$$
\text{R}-\text{Mg}-\text{X} + \text{R}'-\text{O}-\text{H} \longrightarrow \text{R}-\text{H} + \text{Mg(OR}')\text{X}
$$

$$
\text{R}-\text{Mg}-\text{X} + \text{R}'-\text{NH}_2 \longrightarrow \text{R}-\text{H} + \text{Mg(NHR}')\text{X}
$$

This reaction is used quantitatively to determine the number of active hydrogen atoms in an organic compound, a procedure known as **Zerewitinoff's method**.

#### (b) Reaction with Alkyl Halides (Higher Alkanes)
Grignard reagents react with alkyl halides ($\text{R}'-\text{X}$) to form higher alkanes:

$$
\text{R}-\text{Mg}-\text{X} + \text{R}'-\text{X} \longrightarrow \text{R}-\text{R}' + \text{MgX}_2
$$

### Example 7: Active Hydrogen Test with Grignard Reagent
Which of the following does **not** give an alkane with $\text{R}-\text{Mg}-\text{X}$: (A) $\text{Ph}-\text{OH}$, (B) $\text{Cl}-\text{NH}_2$, (C) $\text{CH}_3\text{COOH}$, (D) $\text{HCl}$?

**Idea / Strategy:** A compound gives an alkane $\text{R}-\text{H}$ with $\text{RMgX}$ only if it donates an active hydrogen ($\text{H}^+$) to the nucleophilic $\text{R}^{\delta-}$ group.

1. $\text{Ph}-\text{OH}$, $\text{CH}_3\text{COOH}$, and $\text{HCl}$ all possess acidic/active hydrogen atoms and immediately protonate $\text{R}-\text{Mg}-\text{X}$ to form $\text{R}-\text{H}$.
2. Chloramine ($\text{Cl}-\text{NH}_2$) reacts via nucleophilic attack on nitrogen instead, yielding an amine ($\text{R}-\text{NH}_2$) rather than an alkane.

**Answer:** **(B) $\text{Cl}-\text{NH}_2$**.

---

### 12. Hydrolysis of Metal Carbides

**Only methane ($\text{CH}_4$)** can be prepared by the hydrolysis of aluminum carbide ($\text{Al}_4\text{C}_3$) or beryllium carbide ($\text{Be}_2\text{C}$):

$$
\text{Al}_4\text{C}_3 + 12\text{H}_2\text{O} \xrightarrow{\Delta} 4\text{Al(OH)}_3 + 3\text{CH}_4
$$

$$
\text{Be}_2\text{C} + 4\text{H}_2\text{O} \xrightarrow{\Delta} 2\text{Be(OH)}_2 + \text{CH}_4
$$

---

## Quick Formula Summary

| Quantity / Method | Formula / Reaction | Meaning / Key Condition |
| :--- | :--- | :--- |
| General formula of alkanes | $C_nH_{2n+2}$ | Saturated acyclic hydrocarbons ($sp^3$, $109^\circ 28'$) |
| Sabatier–Senderens hydrogenation | $\text{Alkene} + \text{H}_2 \xrightarrow{\text{Ni, }200\text{--}300^\circ\text{C}} \text{Alkane}$ | Also $\text{Pd/Pt}$ or Raney $\text{Ni}$ (rt); no $\text{CH}_4$ |
| Wurtz reaction | $2\text{RX} + 2\text{Na} \xrightarrow{\text{Dry ether}} \text{R}-\text{R} + 2\text{NaX}$ | Symmetrical even alkanes; fails for $3^\circ\text{RX}$ and $\text{CH}_4$ |
| Corey–House synthesis | $\text{R}_2\text{CuLi} + \text{R}'\text{X} \to \text{R}-\text{R}' + \text{RCu} + \text{LiX}$ | Best for unsymmetrical alkanes $\text{R}-\text{R}'$ |
| Soda-lime decarboxylation | $\text{RCOONa} + \text{NaOH} \xrightarrow{\text{CaO},\Delta} \text{R}-\text{H} + \text{Na}_2\text{CO}_3$ | Steps down series by $1$ carbon ($\text{HCOONa} \to \text{H}_2$) |
| Kolbe's electrolysis | $2\text{RCOONa} + 2\text{H}_2\text{O} \to \text{R}-\text{R} + 2\text{CO}_2 + 2\text{NaOH} + \text{H}_2$ | $\text{R}-\text{R} + \text{CO}_2$ at anode; $\text{NaOH} + \text{H}_2$ at cathode |
| Clemmensen / Wolff–Kishner | $\text{R}-\text{CO}-\text{R}' \to \text{R}-\text{CH}_2-\text{R}'$ | $\text{Zn}-\text{Hg}/\text{HCl}$ (acidic) or $\text{NH}_2\text{NH}_2/\text{KOH}$ (basic) |
| Metal carbide hydrolysis | $\text{Al}_4\text{C}_3 + 12\text{H}_2\text{O} \xrightarrow{\Delta} 4\text{Al(OH)}_3 + 3\text{CH}_4$ | Also $\text{Be}_2\text{C} + 4\text{H}_2\text{O} \xrightarrow{\Delta} 2\text{Be(OH)}_2 + \text{CH}_4$ |

---

## Common Mistakes and JEE Traps

1. **Using Wurtz reaction for odd-carbon or unsymmetrical alkanes:**
   - *Wrong:* Assuming $\text{CH}_3\text{Cl} + \text{C}_2\text{H}_5\text{Cl} + \text{Na}/\text{dry ether}$ gives pure propane.
   - *Right:* It gives a mixture of ethane, propane, and $n$-butane with close boiling points; use the **Corey–House synthesis** for pure unsymmetrical alkanes.

2. **Forgetting which methods cannot produce methane ($\text{CH}_4$):**
   - *Wrong:* Trying to prepare $\text{CH}_4$ by catalytic hydrogenation, Wurtz reaction, or Kolbe's electrolysis.
   - *Right:* All three require at least $2$ carbons in the product. Prepare $\text{CH}_4$ via **soda-lime decarboxylation** of $\text{CH}_3\text{COONa}$, **reduction** of $\text{CH}_3\text{X}$, **Grignard** ($\text{CH}_3\text{MgX} + \text{H}_2\text{O}$), or **hydrolysis of $\text{Al}_4\text{C}_3$ / $\text{Be}_2\text{C}$**.

3. **Wet ether in the Wurtz reaction:**
   - *Wrong:* Ignoring trace water in the ether solvent.
   - *Right:* Sodium reacts with $\text{H}_2\text{O}$ to form $\text{NaOH}$, which converts $\text{R}-\text{X}$ into an alcohol ($\text{R}-\text{OH}$) instead of $\text{R}-\text{R}$.

4. **Assuming all ketones can make any alkane via Clemmensen reduction:**
   - *Wrong:* Thinking $\text{CH}_4$, $\text{C}_2\text{H}_6$, isobutane, or neopentane can be made from ketones.
   - *Right:* Clemmensen reduction converts $\text{C}=\text{O}$ into $-\text{CH}_2-$, so alkanes lacking a $-\text{CH}_2-$ group ($\text{CH}_4$, $\text{C}_2\text{H}_6$, isobutane, neopentane) cannot be made from ketones.

---

## Quick Check (Try It Yourself)

1. Why does the pH of the electrolyte solution increase during Kolbe's electrolysis of an aqueous sodium carboxylate ($\text{RCOONa}$) solution?

<details>
<summary>Show Answer & Explanation</summary>

At the cathode, water is reduced to produce $\text{OH}^-$ ions (forming $\text{NaOH}$ in solution) and $\text{H}_2$ gas:

$$2\text{Na}^+ + 2e^- + 2\text{H}_2\text{O} \longrightarrow 2\text{NaOH} + \text{H}_2\uparrow$$

As electrolysis proceeds, the concentration of $\text{NaOH}$ in the solution increases, causing the pH to rise over time.

</details>

2. Predict the alkane formed when sodium butanoate ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COONa}$) is heated with soda lime ($\text{NaOH} + \text{CaO}$).

<details>
<summary>Show Answer & Explanation</summary>

Soda-lime decarboxylation removes the $-\text{COONa}$ group as $\text{Na}_2\text{CO}_3$ and replaces it with $-\text{H}$, stepping down the carbon chain by one carbon:

$$\text{CH}_3\text{CH}_2\text{CH}_2\text{COONa} + \text{NaOH} \xrightarrow{\text{CaO},\; \Delta} \text{CH}_3\text{CH}_2\text{CH}_3 + \text{Na}_2\text{CO}_3$$

The product is **propane** ($\text{C}_3\text{H}_8$).

</details>

3. What is the role of red phosphorus ($\text{Red P}$) in the reduction of alcohols or carboxylic acids with $\text{HI}$?

<details>
<summary>Show Answer & Explanation</summary>

During reduction with $\text{HI}$, molecular iodine ($\text{I}_2$) is formed as a by-product, which can drive the reverse/side reaction and convert the alkane back into an alkyl iodide. Red phosphorus is added to remove $\text{I}_2$ from the reaction mixture so the reduction proceeds cleanly to the alkane.

</details>

