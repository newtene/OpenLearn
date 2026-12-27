## Introduction

Imagine trying to describe a complex piece of machinery over the phone without a standard naming system you might call a part "the spinning metal ring with three clamps," while someone else calls it "the three-clamp rotor." Chemistry faced the exact same problem when coordination compounds were first discovered. Early chemists named complexes after their discoverers or colors such as *Prussian blue*, *Zeise's salt*, or *Switzer's reagent* which gave no clue about the central metal, its oxidation state, or the ligands attached to it.

To solve this, the International Union of Pure and Applied Chemistry (IUPAC) established a systematic nomenclature derived from the suggestions of Alfred Werner and recommended by the Inorganic Nomenclature Committee of the IUPAC. Just like reading an address from the recipient's name down to the street and city, IUPAC nomenclature gives every coordination compound a unique, unambiguous name that reveals its exact composition, ligand types, and metal oxidation state at a glance.

**Prerequisites:** Before diving into naming rules, you should be comfortable identifying the **coordination sphere** (written inside square brackets, such as $[\text{Co(NH}_3)_6]^{3+}$), the **ionisation sphere** (ionisable counter-ions outside the brackets), **central metal ions**, **ligands** (electron-pair donors), and calculating basic **oxidation states**.

---

## The Core Blueprint: Naming Order and Workflow

Before naming any coordination compound, think of it like naming a simple ionic salt such as sodium chloride ($\text{NaCl}$): you always name the positive ion (cation) first and the negative ion (anion) second. Coordination compounds follow this exact same salt-naming logic, with one extra layer inside the square brackets: you must name all the attached ligands before naming the central metal ion.

```mermaid
flowchart TD
    A["Inspect Formula: Identify Cation and Anion"] --> B["Name Positive Part First (Cation or Cationic Complex)"]
    B --> C["Inside Coordination Sphere: List All Ligands Alphabetically"]
    C --> D["Apply Numerical Prefixes (di/tri vs. bis/tris)"]
    D --> E["Name Central Metal Ion"]
    E --> F{"Is the Complex Sphere Anionic?"}
    F -- "Yes" --> G["Add '-ate' Suffix to Metal Name + Oxidation State in (Roman Numerals)"]
    F -- "No (Neutral or Cationic)" --> H["Keep Metal Name As-Is + Oxidation State in (Roman Numerals)"]
    G --> I["Name Outer-Sphere Anion (if any)"]
    H --> I
```

### Rule 1: Positive Part First, Ligands Before Metal

Like simple salts, the **positive part** of the coordination compound is always named first, followed by the negative part. For example, in $\text{K}_4[\text{Fe(CN)}_6]$, potassium ($\text{K}^+$) is the positive counter-ion in the ionisation sphere, so the name begins with **potassium**. Conversely, in $[\text{Co(NH}_3)_6]\text{Cl}_3$, the coordination sphere itself is cationic ($[\text{Co(NH}_3)_6]^{3+}$), so the complex cation is named first, and the outer-sphere anion (**chloride**) is named last.

### Rule 2: Alphabetical Ordering of Ligands

When more than one type of ligand is attached to the central metal ion, the ligands are named in **alphabetical order** (ignoring numerical prefixes such as *di-*, *tri-*, *bis-*, or *tris-* when alphabetizing).

*Historical note:* Prior to the current IUPAC convention, ligands were ordered by charge: negative ligands first, followed by neutral ligands, and then positive ligands. Modern IUPAC nomenclature strictly uses alphabetical order regardless of ligand charge.

---

## Classifying and Naming Ligands

Ligands inside the coordination sphere can be **neutral**, **anionic (negative)**, or **cationic (positive)**. Each category follows a specific naming rule.

### Neutral Ligands

Most neutral ligands are named simply as the **neutral molecule** itself. However, four very common neutral ligands have special IUPAC names that you must memorize because they appear in almost every problem.

| Ligand Formula | Ligand Type | IUPAC Ligand Name |
| :--- | :--- | :--- |
| $\text{C}_5\text{H}_5\text{N}$ | Standard neutral molecule | pyridine |
| $(\text{C}_6\text{H}_5)_3\text{P}$ ($\text{PPh}_3$) | Standard neutral molecule | triphenyl phosphine (triphenylphosphine) |
| $\text{H}_2\text{N}-\text{CH}_2-\text{CH}_2-\text{NH}_2$ ($\text{en}$) | Standard neutral molecule | ethylenediamine (ethylene diamine) |
| $\text{CO}$ | Special exception | **carbonyl** |
| $\text{NO}$ | Special exception | **nitrosyl** |
| $\text{H}_2\text{O}$ | Special exception | **aqua** |
| $\text{NH}_3$ | Special exception | **ammine** (note the double *m*) |

*Tip:* Notice that $\text{NH}_3$ as a ligand is spelled **ammine** with two *m*'s, distinguishing it from organic amines (with one *m*).

### Anionic Ligands Ending in "-ide"

When an anionic ligand's parent name ends in **-ide**, replace the **-ide** ending with **-o** (in modern IUPAC usage, often **-ido**).

| Symbol | Ligand Name | Symbol | Ligand Name |
| :--- | :--- | :--- | :--- |
| $\text{Cl}^-$ | chloro / chlorido | $\text{N}^{3-}$ | nitrido |
| $\text{Br}^-$ | bromo / bromido | $\text{O}_2^{2-}$ | peroxo |
| $\text{CN}^-$ | cyano (cyanido) | $\text{B}^{3-}$ | borido |
| $\text{O}^{2-}$ | oxo | $\text{S}^{2-}$ | sulphido |
| $\text{OH}^-$ | hydroxo | $\text{NH}_2^-$ | imido |
| $\text{H}^-$ | hydrido | $\text{N}_3^-$ | azido |

### Anionic Ligands Ending in "-ite" or "-ate"

When an anionic ligand's name ends in **-ite** or **-ate**, drop the final **-e** and replace it with **-o**, turning **-ite** into **-ito** and **-ate** into **-ato**.

| Symbol | Parent Ion Name | IUPAC Ligand Name |
| :--- | :--- | :--- |
| $\text{CO}_3^{2-}$ | carbonate | carbonato |
| $\text{C}_2\text{O}_4^{2-}$ ($\text{ox}$) | oxalate | oxalato |
| $\text{SO}_4^{2-}$ | sulphate | sulphato |
| $\text{NO}_3^-$ | nitrate | nitrato |
| $\text{S}_2\text{O}_3^{2-}$ | thiosulphate | thiosulphato |
| $\text{SO}_3^{2-}$ | sulphite | sulphito |
| $\text{CH}_3\text{COO}^-$ | acetate | acetato |
| $\text{NO}_2^-$ (bonded via $\text{O}$) | nitrite | **nitrito** (nitrito-O) |
| $\text{NO}_2^-$ (bonded via $\text{N}$) | nitrite | **nitro** (nitro-N) |

### Positive (Cationic) Ligands

Although rare compared to neutral and anionic ligands, positively charged ligands do occur (most notably in the Brown Ring Complex and sodium nitroprusside). Positive ligands always end with the suffix **-ium**.

| Symbol | IUPAC Ligand Name |
| :--- | :--- |
| $\text{NH}_2-\text{NH}_3^+$ ($\text{N}_2\text{H}_5^+$) | hydrazinium |
| $\text{NO}_2^+$ | nitronium |
| $\text{NO}^+$ | nitrosonium (nitrosylium) |

---

## Numerical Prefixes, Metal Names, and Oxidation States

Once you know the individual ligand names, you need to indicate how many of each ligand are present and then name the central metal ion accurately.

### Simple Prefixes (`di`, `tri`, `tetra`) vs. Complex Prefixes (`bis`, `tris`, `tetrakis`)

If a simple monodentate ligand appears more than once, use the standard Greek prefixes: **di-** (2), **tri-** (3), **tetra-** (4), **penta-** (5), **hexa-** (6).

However, if the ligand's own name **already contains a numerical prefix** (such as *ethylenediamine*, *dipyridyl*, or *triphenylphosphine*), using *di-* or *tri-* would sound confusing (e.g., "diethylenediamine" sounds like two separate ethyls and a diamine). Instead, place the ligand name in parentheses and use **bis-** (2), **tris-** (3), or **tetrakis-** (4).

* Example: $[\text{Fe(en)}_3]\text{Cl}_3$ $\rightarrow$ **tris(ethylenediamine)iron(III) chloride** (not *triethylenediamine*).
* Example: $[\text{Ni(Gly)}_2]$ $\rightarrow$ **bis(glycinato)nickel(II)**.

### Central Metal Ion: Neutral/Cationic vs. Anionic Suffix "-ate"

After listing all ligands alphabetically, name the central metal ion followed immediately by its **oxidation state in Roman numerals inside parentheses**, such as $\text{(II)}$, $\text{(III)}$, or $\text{(IV)}$.

1. **Neutral or Cationic Complex:** Keep the metal's standard English name (e.g., *cobalt*, *chromium*, *platinum*, *iron*, *ruthenium*).
2. **Anionic Complex:** Change the metal's ending to **-ate** (often using the Latin root for certain metals, such as *ferrate* for iron).

| Complex Formula | Complex Sphere Charge | Metal Name Used | IUPAC Name |
| :--- | :--- | :--- | :--- |
| $\text{K}_4[\text{Fe(CN)}_6]$ | Anionic ($[\text{Fe(CN)}_6]^{4-}$) | ferrate | Potassium hexacyanoferrate(II) |
| $\text{K}_2[\text{PtCl}_6]$ | Anionic ($[\text{PtCl}_6]^{2-}$) | platinate | Potassium hexachloroplatinate(IV) |
| $[\text{Co(NH}_3)_6]\text{Cl}_3$ | Cationic ($[\text{Co(NH}_3)_6]^{3+}$) | cobalt | Hexamminecobalt(III) chloride |
| $[\text{Cr(H}_2\text{O})_4\text{Cl}_2]\text{Cl}$ | Cationic ($[\text{Cr(H}_2\text{O})_4\text{Cl}_2]^+$) | chromium | Tetraaquadichlorochromium(III) chloride |
| $[\text{Pt(NH}_3)_2\text{Cl}_4]$ | Neutral ($0$) | platinum | Diamminetetrachloroplatinum(IV) |
| $[\text{Co(NH}_3)_3\text{Cl}_3]$ | Neutral ($0$) | cobalt | Triamminetrichlorocobalt(III) |
| $\text{K}_3[\text{Co(NO}_2)_6]$ | Anionic ($[\text{Co(NO}_2)_6]^{3-}$) | cobaltate | Potassium hexanitrocobaltate(III) |
| $[\text{NiCl}_4]^{2-}$ | Anionic ($2-$) | nickelate | Tetrachloronickelate(II) ion |
| $[\text{Ru(NH}_3)_5\text{Cl}]^{2+}$ | Cationic ($2+$) | ruthenium | Pentamminechlororuthenium(III) ion |

---

## Polynuclear Complexes and $\mu$-Bridging Notation

Some coordination compounds contain **two or more metal atoms** linked together within the same complex ion; these are called **polynuclear complexes**. A ligand that connects two metal centers simultaneously is called a **bridging ligand** (or bridge group).

To name a polynuclear complex, place the Greek letter **$\mu$** (mu) with a hyphen immediately before the name of each different bridging ligand. If there are multiple bridging ligands, repeat $\mu$ before each one.

### Example 1: Naming a Polynuclear $\mu$-Bridged Cobalt Complex

Name the complex $[(\text{en})_2\text{Co}(\mu\text{-NH}_2)(\mu\text{-OH})\text{Co(en)}_2](\text{SO}_4)_2$.

**Idea / Strategy:** Break the molecule into three parts: the left metal unit, the bridging ligands in the middle (with $\mu$- prefixes), and the right metal unit, followed by the outer-sphere sulphate anions. Calculate the oxidation state of each $\text{Co}$ atom using total charge balance.

**Step 1: Find the oxidation state of each $\text{Co}$ atom.**
Let the oxidation state of each $\text{Co}$ be $x$. The neutral ligand $\text{en}$ has charge $0$, the bridging amido group ($\text{NH}_2^-$) has charge $-1$, the bridging hydroxo group ($\text{OH}^-$) has charge $-1$, and the two outer-sphere $\text{SO}_4^{2-}$ ions contribute $2 \times (-2) = -4$. Since the overall compound is neutral:

$$
2x + 4(0) + (-1) + (-1) + 2(-2) = 0
$$

$$
2x - 6 = 0 \implies x = +3
$$

Each cobalt ion is in the $\text{+3}$ oxidation state, written as $\text{cobalt(III)}$.

**Step 2: Name the terminal and bridging units.**
Each cobalt is attached to two ethylenediamine ligands. Because "ethylenediamine" contains the numerical prefix *di-*, use **bis(ethylenediamine)**. The two bridging ligands are $\text{NH}_2^-$ ($\mu$-amido) and $\text{OH}^-$ ($\mu$-hydroxo), listed alphabetically.

**Step 3: Assemble the full name with the outer-sphere anion.**
Putting the cation together before the sulphate counter-ion gives:
**bis(ethylenediamine)cobalt(III)-$\mu$-amido-$\mu$-hydroxobis(ethylenediamine)cobalt(III) sulphate**.

---

## Progressive Worked Examples

### Example 2: Naming an Anionic Complex with Mixed Counter-Ions and Ligands

Write the IUPAC name of $\text{K}_4[\text{Fe(CN)}_6]$ and determine the oxidation state of iron.

**Idea / Strategy:** Identify the cation and anion first, calculate the central metal oxidation state from the charge on the coordination sphere, and apply the *-ate* suffix because the complex ion is anionic.

**Step 1: Separate cation and complex anion.**
Potassium ($\text{K}^+$) is the outer-sphere cation, so it is named first: **Potassium**. The complex ion is $[\text{Fe(CN)}_6]^{4-}$, which is anionic.

**Step 2: Calculate the oxidation state of $\text{Fe}$.**
Let the oxidation state of $\text{Fe}$ be $x$. Each $\text{CN}^-$ ligand has a $-1$ charge:

$$
4(+1) + x + 6(-1) = 0 \implies x - 2 = 0 \implies x = +2
$$

**Step 3: Name the ligands and anionic metal.**
Six $\text{CN}^-$ ligands are named **hexacyano** (or hexacyanido). Because $[\text{Fe(CN)}_6]^{4-}$ is anionic, iron becomes **ferrate(II)**.
**IUPAC Name:** **Potassium hexacyanoferrate(II)**.

---

### Example 3: Naming a Cationic Heteroleptic Complex

Write the IUPAC name of $[\text{Cr(H}_2\text{O})_4\text{Cl}_2]\text{Cl}$.

**Idea / Strategy:** Name the cationic coordination sphere first by alphabetizing the ligands (*aqua* before *chloro*), calculate the oxidation state of $\text{Cr}$, and end with the outer-sphere anion.

**Step 1: Identify and alphabetize the ligands.**
The sphere contains $4\ \text{H}_2\text{O}$ (**aqua**) and $2\ \text{Cl}^-$ (**chloro**). Alphabetically, *a* comes before *c*, so **tetraaqua** precedes **dichloro**.

**Step 2: Calculate the oxidation state of $\text{Cr}$.**
Water is neutral ($0$), inner-sphere $\text{Cl}^-$ is $-1$, and outer-sphere $\text{Cl}^-$ is $-1$:

$$
x + 4(0) + 2(-1) + (-1) = 0 \implies x = +3
$$

**Step 3: Assemble the name.**
Since the complex ion is cationic, chromium keeps its standard name: **chromium(III)**, followed by **chloride**.
**IUPAC Name:** **Tetraaquadichlorochromium(III) chloride**.

---

## IUPAC Names of Important Specific Complexes

Several historically famous coordination compounds appear repeatedly in exams because they test subtle rules such as mixed-valence iron states, $\eta$-hapticity, geometric prefixes, and cationic nitrosylium ($\text{NO}^+$) ligands.

### Prussian Blue, Turnbull's Blue, and Ferrocyanides

When iron appears both outside and inside the coordination sphere, the outer iron is named as a simple cation first, and the inner iron (inside the anionic $[\text{Fe(CN)}_6]^{n-}$ sphere) takes the **-ate** ending (*ferrate*).

![Octahedral chemical structure of the hexacyanidoferrate(II) complex anion (Fe(CN)6)4-](assets/hexacyanidoferrate-ii.webp)
*Figure: The octahedral [Fe(CN)6]4- (hexacyanidoferrate(II)) anion present in K4[Fe(CN)6] and Prussian blue.*

* **Prussian Blue**, $\text{Fe}_4[\text{Fe(CN)}_6]_3$: Consists of $\text{Fe}^{3+}$ cations and $[\text{Fe(CN)}_6]^{4-}$ anions (ferriferrocyanide).
  **IUPAC Name:** **Iron(III) hexacyanidoferrate(II)**
* **Turnbull's Blue**, $\text{Fe}_3[\text{Fe(CN)}_6]_2$: Consists of $\text{Fe}^{2+}$ cations and $[\text{Fe(CN)}_6]^{3-}$ anions (ferroferricyanide).
  **IUPAC Name:** **Iron(II) hexacyanidoferrate(III)**
* **Ferroferrocyanide**, $\text{Fe}_2[\text{Fe(CN)}_6]$: Consists of $\text{Fe}^{2+}$ cations and $[\text{Fe(CN)}_6]^{4-}$ anions.
  **IUPAC Name:** **Iron(II) hexacyanidoferrate(II)**

### Cis-platin and Zeise's Salt

* **Cis-platin**, $\text{cis-}[\text{Pt(NH}_3)_2\text{Cl}_2]$: A square-planar anti-cancer complex with two $\text{NH}_3$ ligands on the same side (*cis*). Both ligands are listed alphabetically (*ammine* before *chlorido*), and platinum keeps its name because the complex is neutral.
  **IUPAC Name:** **cis-diamminedichloridoplatinum(II)**
* **Zeise's salt**, $\text{K}[\text{PtCl}_3(\text{C}_2\text{H}_4)]$: An organometallic $\pi$-bonded complex where ethylene ($\text{C}_2\text{H}_4$) coordinates through both carbon atoms ($\eta^2$-ethene, donating $2\pi$ electrons). Since the complex sphere is anionic, platinum becomes *platinate(II)*.
  **IUPAC Name:** **Potassium trichlorido$\eta^2$-etheneplatinate(II)**

![Skeletal structure of Zeise's salt, potassium trichlorido(eta2-ethene)platinate(II)](assets/zeise-salt.webp)
*Figure: Structure of Zeise's salt, K[PtCl3(C2H4)], showing the eta2-coordinated ethylene ligand and three chlorido ligands around platinum(II).*

### Brown Ring Complex and Sodium Nitroprusside ($\text{NO}^+$ Complexes)

In both of these classic complexes, the nitrosyl ligand is coordinated as the **positive nitrosylium ion** ($\text{NO}^+$), which lowers the formal oxidation state of iron!

* **Brown Ring Complex**, $[\text{Fe(H}_2\text{O})_5(\text{NO})]\text{SO}_4$: Here, $\text{NO}$ is present as $\text{NO}^+$ ($+1$), $\text{H}_2\text{O}$ is neutral ($0$), and $\text{SO}_4^{2-}$ is $-2$, so iron is in the $+1$ oxidation state: $x + 5(0) + (+1) + (-2) = 0 \implies x = +1$.
  **IUPAC Name:** **Pentaaquanitrosyliumiron(I) sulphate**
* **Sodium nitroprusside**, $\text{Na}_2[\text{Fe(CN)}_5(\text{NO})]$: Here, $\text{NO}$ is $\text{NO}^+$ ($+1$), five $\text{CN}^-$ ligands contribute $-5$, and two $\text{Na}^+$ ions contribute $+2$: $2(+1) + x + 5(-1) + (+1) = 0 \implies x = +2$.
  **IUPAC Name:** **Sodium pentacyanidonitrosyliumferrate(II)**

### Wilkinson's Catalyst and Switzer's Reagent

* **Wilkinson's catalyst**, $[\text{Rh(PPh}_3)_3\text{Cl}]$: A neutral rhodium(I) complex containing one $\text{Cl}^-$ (**chlorido**) and three triphenylphosphine ($\text{PPh}_3$) ligands (**tris(triphenylphosphine)**). Alphabetically, *chlorido* comes before *triphenylphosphine*.
  **IUPAC Name:** **Chloridotris-(triphenylphosphine)rhodium(I)**
* **Switzer's reagent**, $[\text{Cu(NH}_3)_4]\text{SO}_4$: A cationic copper(II) complex with four ammine ligands and an outer-sphere sulphate ion.
  **IUPAC Name:** **Tetraamminecopper(II) sulphate**

---

## Quick Formula Summary

| Quantity / Rule | Formula / Pattern | Meaning / Application |
| :--- | :--- | :--- |
| **Charge Balance** | $\text{Oxidation State} + \sum \text{Ligand Charges} = \text{Sphere Charge}$ | Determines Roman numeral for central metal |
| **Salt Naming Order** | $\text{Cation Name} + \text{Anion Name}$ | Positive part is always written first |
| **Sphere Naming Order** | $\text{Ligands (alphabetical)} + \text{Metal(Roman)}$ | Ligands precede metal; ignore *di/tri/bis/tris* when sorting |
| **Anionic Metal Suffix** | $\text{Metal Root} + \text{-ate(Roman)}$ | Used only when the coordination sphere is negatively charged |
| **Complex Ligand Prefix** | $\text{bis/tris/tetrakis(ligand)}$ | Used when ligand name already contains *di-*, *tri-*, etc. |
| **Bridging Ligand** | $\mu\text{-ligand}$ | Prefix for ligands connecting two metal centers |

---

## Common Mistakes and JEE Traps

1. **Trap 1: Alphabetizing with numerical prefixes**
   * *Wrong:* Naming $[\text{Cr(H}_2\text{O})_4\text{Cl}_2]\text{Cl}$ as "dichlorotetraaquachromium(III) chloride" because *d* comes before *t*.
   * *Right:* Ignore *di-* and *tetra-* when alphabetizing. Compare **a**qua vs. **c**hloro $\rightarrow$ **tetraaquadichlorochromium(III) chloride**.

2. **Trap 2: Using `di/tri` for `en` or `PPh3`**
   * *Wrong:* Calling $[\text{Fe(en)}_3]\text{Cl}_3$ "triethylenediamineiron(III) chloride."
   * *Right:* Because *ethylenediamine* already contains "di-", use **tris(ethylenediamine)iron(III) chloride**.

3. **Trap 3: Treating $\text{NO}$ as neutral in Brown Ring Complex and Sodium Nitroprusside**
   * *Wrong:* Assuming $\text{NO}$ is neutral ($0$), which gives $\text{Fe(II)}$ in $[\text{Fe(H}_2\text{O})_5(\text{NO})]\text{SO}_4$ and $\text{Fe(III)}$ in $\text{Na}_2[\text{Fe(CN)}_5(\text{NO})]$.
   * *Right:* In both complexes, $\text{NO}$ is coordinated as **$\text{NO}^+$ (nitrosylium)**, giving **iron(I)** in the Brown Ring Complex and **ferrate(II)** in sodium nitroprusside.

4. **Trap 4: Forgetting `-ate` on anionic complexes (or adding it to cationic/neutral ones)**
   * *Wrong:* Naming $\text{K}_4[\text{Fe(CN)}_6]$ as "potassium hexacyanoiron(II)" or $[\text{Pt(NH}_3)_2\text{Cl}_2]$ as "diamminedichloroplatinate(II)."
   * *Right:* Use **-ate** (*ferrate*) only for anionic spheres, and keep the plain metal name (*platinum*) for neutral or cationic spheres.

---

## Quick Check (Try It Yourself)

1. Write the IUPAC name of $\text{K}_2[\text{PtCl}_6]$, making sure to identify the oxidation state of platinum.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Potassium hexachloroplatinate(IV)**

Let the oxidation state of $\text{Pt}$ be $x$. Each $\text{K}^+$ is $+1$ and each $\text{Cl}^-$ is $-1$:

$$
2(+1) + x + 6(-1) = 0 \implies x = +4
$$

Because the coordination sphere $[\text{PtCl}_6]^{2-}$ is anionic, platinum takes the **-ate** suffix to become **platinate(IV)**.

</details>

2. Why is $[\text{Fe(en)}_3]\text{Cl}_3$ named **tris(ethylenediamine)iron(III) chloride** instead of *triethylenediamineiron(III) chloride*?

<details>
<summary>Show Answer & Explanation</summary>

Because the ligand name **ethylenediamine** already contains a numerical prefix (**di-**). IUPAC rules require using **bis-**, **tris-**, and **tetrakis-** (with the ligand name in parentheses) instead of *di-*, *tri-*, and *tetra-* whenever the ligand's own name includes a numerical prefix.

</details>

3. Determine the oxidation state of iron and the IUPAC name of **Turnbull's blue**, $\text{Fe}_3[\text{Fe(CN)}_6]_2$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Iron(II) hexacyanidoferrate(III)**

Turnbull's blue is composed of $\text{Fe}^{2+}$ cations outside the bracket and $[\text{Fe(CN)}_6]^{3-}$ anions inside the bracket. For the complex anion $[\text{Fe(CN)}_6]^{3-}$:

$$
x + 6(-1) = -3 \implies x = +3
$$

Thus, the outer iron is **Iron(II)** and the anionic complex is **hexacyanidoferrate(III)**.

</details>

