## Introduction

Why do dihalides matter? When a single halogen atom on an alkane gives us a monohalide, it acts like a single handle for chemical reactions. Place **two** halogen atoms on a carbon chain, and suddenly you have a versatile building block capable of forming carbon–carbon triple bonds (alkynes), diols (glycols used in antifreeze and polymers), or carbonyl compounds (aldehydes and ketones).

Think of a dihalide like a jacket with two zippers. If both zippers are sewn onto the exact same spot, they behave very differently from two zippers placed on neighboring panels, or two zippers placed at opposite ends of the coat. In organic chemistry, the **relative position** of the two halogen atoms completely dictates how the molecule is made and how it reacts.

Before diving in, make sure you are comfortable with basic IUPAC naming of alkanes and alkenes, Markovnikov's rule for electrophilic addition, and the general idea of elimination versus nucleophilic substitution.

---

## Classification of Dihalides

Dihalides are halogen derivatives obtained by replacing **two hydrogen atoms** of an alkane molecule with **two halogen atoms** ($\text{X} = \text{F}, \text{Cl}, \text{Br}, \text{I}$). Every saturated acyclic dihalide shares the same general molecular formula:

$$
\text{C}_n\text{H}_{2n}\text{X}_2
$$

Depending on where the two halogen atoms sit on the carbon skeleton, dihalides are divided into three classes.

```mermaid
flowchart TD
    A["Dihalides (General formula: CnH2nX2)"] --> B["Geminal (gem-) dihalides<br/>Both X on SAME carbon"]
    A --> C["Vicinal (vic-) dihalides<br/>X on ADJACENT carbons"]
    A --> D["Alpha,delta-dihalides (Polymethylene halides)<br/>X on TERMINAL carbons (separated by 3+ carbons)"]
```

### 1. Geminal Dihalides (*gem*-Dihalides)

The term *gem* comes from *geminal* (meaning "same position" or twin). In a **gem-dihalide**, two similar halogen atoms are attached to the **same carbon atom**.

Because both halogens share one carbon, their common names use the **alkylidene** prefix (or **methylene** for one carbon):

* **Methylene dihalide** ($\text{CH}_2\text{X}_2$): For example, dichloromethane ($\text{CH}_2\text{Cl}_2$), also called methylene chloride or methylene dichloride, is a geminal compound.
* **Ethylidene dihalide** ($\text{CH}_3\text{CHX}_2$): IUPAC name **1,1-dihaloethane**.
* **Isopropylidene dihalide** ($\text{CH}_3\text{CX}_2\text{CH}_3$): IUPAC name **2,2-dihalopropane**.

### 2. Vicinal Dihalides (*vic*-Dihalides)

The term *vic* comes from *vicinal* (meaning "adjacent" or neighboring). In a **vic-dihalide**, the two halogen atoms are attached to **adjacent carbon atoms** (positions $1$ and $2$ relative to each other).

Their common names are formed from the corresponding alkene name followed by "dihalide":

* **Ethylene dihalide** ($\text{CH}_2\text{X–CH}_2\text{X}$): IUPAC name **1,2-dihaloethane**.
* **Propylene dihalide** ($\text{CH}_3\text{–CHX–CH}_2\text{X}$): IUPAC name **1,2-dihalopropane**.

Notice that *gem*-dihalides and *vic*-dihalides with the same number of carbons have the same molecular formula ($\text{C}_n\text{H}_{2n}\text{X}_2$) but differ in the positions of the halogen atoms on the carbon chain. Therefore, **vic-dihalides and gem-dihalides are position isomers** of each other (for $n \ge 2$).

### 3. $\alpha,\delta$-Dihalides (Polymethylene Halides)

In **$\alpha,\delta$-dihalides**, the two halogen atoms are attached to the **terminal carbon atoms** of a chain, separated by $3$ or more carbon atoms. They are also called **polymethylene halides** because the chain between the halogens consists of repeating $-\text{CH}_2-$ (methylene) units.

* **Tetramethylene dichloride** ($\text{Cl–CH}_2\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–Cl}$): IUPAC name **1,4-dichlorobutane**.
* **1,3-Dibromopropane** ($\text{Br–CH}_2\text{–CH}_2\text{–CH}_2\text{–Br}$): Another terminal dihalide grouped under this category.

### Comparison of the Three Classes

| Class | Halogen Position | Common Naming Pattern | Key Example (Formula & IUPAC Name) |
| :--- | :--- | :--- | :--- |
| **gem-Dihalide** | Same carbon atom | Alkylidene dihalide | $\text{CH}_3\text{CHX}_2$ (1,1-dihaloethane, ethylidene dihalide) |
| **gem-Dihalide** | Same carbon atom | Alkylidene dihalide | $\text{CH}_3\text{CX}_2\text{CH}_3$ (2,2-dihalopropane, isopropylidene dihalide) |
| **vic-Dihalide** | Adjacent carbon atoms | Alkylene dihalide | $\text{CH}_2\text{X–CH}_2\text{X}$ (1,2-dihaloethane, ethylene dihalide) |
| **vic-Dihalide** | Adjacent carbon atoms | Alkylene dihalide | $\text{CH}_3\text{–CHX–CH}_2\text{X}$ (1,2-dihalopropane, propylene dihalide) |
| **$\alpha,\delta$-Dihalide** | Terminal carbons ($3+$ carbons apart) | Polymethylene dihalide | $\text{Cl–(CH}_2)_4\text{–Cl}$ (1,4-dichlorobutane, tetramethylene dichloride) |

---

## General Methods of Preparation

Each class of dihalide has its own signature synthetic routes. Instead of memorizing reactions in isolation, notice how the starting functional group naturally places the two halogens where we want them: a $\text{C=O}$ group or $\text{C}\equiv\text{C}$ bond puts both halogens on one carbon (*gem*), a $\text{C=C}$ bond or $1,2$-diol puts them on adjacent carbons (*vic*), and terminal alkenes or small strained rings place them at the ends ($\alpha,\delta$).

### Preparation of gem-Dihalides

#### 1. Action of $\text{PCl}_5$ or $\text{PBr}_5$ on Carbonyl Compounds

An aldehyde or ketone has a carbon–oxygen double bond ($\text{C=O}$). Treating a carbonyl compound with phosphorus pentachloride ($\text{PCl}_5$) or phosphorus pentabromide ($\text{PBr}_5$) replaces the doubly bonded oxygen atom with two halogen atoms on that exact same carbonyl carbon, forming $\text{POX}_3$ as a byproduct.

* **From acetaldehyde (ethanal) with $\text{PCl}_5$:**

$$
\text{CH}_3\text{–CHO} + \text{PCl}_5 \longrightarrow \text{CH}_3\text{–CHCl}_2 + \text{POCl}_3
$$

Here, acetaldehyde gives **ethylidene chloride** (1,1-dichloroethane).

* **From acetone (propanone) with $\text{PBr}_5$:**

$$
\text{CH}_3\text{–CO–CH}_3 + \text{PBr}_5 \longrightarrow \text{CH}_3\text{–CBr}_2\text{–CH}_3 + \text{POBr}_3
$$

Here, acetone gives **2,2-dibromopropane** (isopropylidene bromide).

#### 2. Addition of Two Moles of $\text{HX}$ on Alkynes

An alkyne ($\text{C}\equiv\text{C}$) has two $\pi$ bonds, so it can add **two molecules** of a halogen acid ($\text{HX}$, such as $\text{HBr}$) sequentially. Both additions follow Markovnikov's rule: the second $\text{Br}$ atom attaches to the carbon that already carries the first $\text{Br}$ atom (since the intermediate carbocation is stabilized by resonance/lone-pair donation from the first halogen), yielding a *gem*-dihalide.

* **From ethyne (acetylene) with $2\text{ HBr}$:**

$$
\text{CH}\equiv\text{CH} + \text{HBr} \longrightarrow \text{CH}_2\text{=CHBr} \xrightarrow{\text{HBr}} \text{CH}_3\text{–CHBr}_2
$$

Ethyne first forms vinyl bromide ($\text{CH}_2\text{=CHBr}$), which then adds a second mole of $\text{HBr}$ to give **1,1-dibromoethane**.

* **From propyne with $2\text{ HBr}$:**

$$
\text{CH}_3\text{–C}\equiv\text{CH} + \text{HBr} \longrightarrow \text{CH}_3\text{–C(Br)=CH}_2 \xrightarrow{\text{HBr}} \text{CH}_3\text{–CBr}_2\text{–CH}_3
$$

Propyne adds $\text{HBr}$ according to Markovnikov's rule in both steps to give **2,2-dibromopropane**.

---

### Preparation of vic-Dihalides

#### 1. Addition of Halogens ($\text{X}_2$) to Alkenes

Treating an alkene with $\text{Cl}_2$ or $\text{Br}_2$ (usually in an inert solvent such as $\text{CCl}_4$; $\text{F}_2$ and $\text{I}_2$ are not used here) adds one halogen atom to each carbon of the double bond, directly producing a *vic*-dihalide.

![Reaction scheme showing ethene reacting with bromine to form 1,2-dibromoethane](assets/ethene-to-12-dibromoethane.webp)
*Figure: Addition of bromine across the double bond of ethene produces the vicinal dihalide 1,2-dibromoethane.*

* **From ethene:**

$$
\text{CH}_2\text{=CH}_2 + \text{Br}_2 \longrightarrow \text{CH}_2\text{Br–CH}_2\text{Br}
$$

This produces **1,2-dibromoethane**.

* **From propene:**

$$
\text{CH}_3\text{–CH=CH}_2 + \text{Br}_2 \longrightarrow \text{CH}_3\text{–CH(Br)–CH}_2\text{Br}
$$

This produces **1,2-dibromopropane**.

**Mechanism insight (Bridged Halonium Ion & Anti Addition):**
In step 1, the alkene $\pi$ bond attacks $\text{X–X}$ to form a cyclic **bridged halonium ion** (bridged carbocation) and $\text{X}^-$. Because the bridged ring blocks one face of the carbons and prevents carbocation rearrangement, $\text{X}^-$ attacks from the **back side** in step 2. Thus, halogen addition to alkenes is a stereospecific **anti addition** with **no rearrangement**:
* *cis*-2-butene $+ \text{Br}_2 / \text{CCl}_4 \longrightarrow (\pm)$-2,3-dibromobutane (racemic mixture)
* *trans*-2-butene $+ \text{Br}_2 / \text{CCl}_4 \longrightarrow$ *meso*-2,3-dibromobutane

#### 2. Action of $\text{PCl}_5$ on Glycols

Just as $\text{PCl}_5$ converts a monohydric alcohol ($\text{R–OH}$) into $\text{R–Cl}$, treating a 1,2-diol (glycol) with two equivalents of $\text{PCl}_5$ replaces both $-\text{OH}$ groups with $-\text{Cl}$ atoms without carbocation rearrangement.

$$
\text{HO–CH}_2\text{–CH}_2\text{–OH} + 2\text{PCl}_5 \longrightarrow \text{Cl–CH}_2\text{–CH}_2\text{–Cl} + 2\text{POCl}_3 + 2\text{HCl}
$$

Ethylene glycol reacts with $2\text{PCl}_5$ to yield **1,2-dichloroethane** (ethylene dichloride).

---

### Preparation of $\alpha,\delta$-Dihalides

#### 1. Addition of $\text{HBr}$ to Allyl Bromide

Adding $\text{HBr}$ to allyl bromide ($\text{CH}_2\text{=CH–CH}_2\text{Br}$) places the second bromine atom at the terminal carbon, forming a 1,3-dihalide:

$$
\text{CH}_2\text{=CH–CH}_2\text{Br} + \text{HBr} \longrightarrow \text{Br–CH}_2\text{–CH}_2\text{–CH}_2\text{Br}
$$

The product is **1,3-dibromopropane**.

#### 2. Free-Radical Chlorination with $\text{Cl}_2 / h\nu$

Small, strained cycloalkanes undergo ring-opening addition when treated with $\text{Cl}_2$ in the presence of light ($h\nu$), placing chlorine atoms at both terminal carbons:

* **Cyclopropane** $+ \text{Cl}_2 \xrightarrow{h\nu} \text{Cl–CH}_2\text{–CH}_2\text{–CH}_2\text{–Cl}$ (1,3-dichloropropane)
* **Cyclobutane** $+ \text{Cl}_2 \xrightarrow{h\nu} \text{Cl–CH}_2\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–Cl}$ (1,4-dichlorobutane)

Larger, less strained rings such as cyclopentane or methylcyclopentane have **less tendency to open the ring**; instead, they undergo normal free-radical substitution with $\text{Cl}_2 / h\nu$ to give a monochlorocycloalkane and $\text{HCl}$.

---

## Chemical Properties of Dihalides

Before looking at specific reactions, keep in mind one key reactivity trend: **gem-dihalides are less reactive than vicinal dihalides or monohalides** toward nucleophilic substitution. Why? In a *gem*-dihalide, the strong electron-attracting $-I$ effect of the first halogen atom pulls electron density away, making the second halogen atom much harder to replace.

### 1. Dehydrohalogenation to Alkynes ($\text{alc. KOH}$ and $\text{NaNH}_2$)

Both *gem*-dihalides and *vic*-dihalides lose two molecules of $\text{HX}$ when treated with strong bases typically (i) **alcoholic $\text{KOH}$** followed by (ii) **$\text{NaNH}_2$** to form an **alkyne**.

![Two-step double elimination mechanism converting a vicinal dihalide into an alkyne](assets/vicinal-dihalide-elimination-alkyne.webp)
*Figure: Two-step dehydrohalogenation of a vicinal dihalide via a vinyl halide intermediate to form an alkyne.*

Why two reagents? The first elimination with $\text{alc. KOH}$ removes one $\text{HX}$ to form a vinyl halide ($\text{C=C–X}$). Vinyl halides are stubborn and resist further elimination, so a stronger base like sodamide ($\text{NaNH}_2$) is used in the second step to remove the second $\text{HX}$ and form the triple bond.

* **From a *vic*-dihalide (ethylene dihalide):**

$$
\text{CH}_2\text{X–CH}_2\text{X} \xrightarrow{\text{(i) alc. KOH, (ii) NaNH}_2} \text{CH}\equiv\text{CH}
$$

* **From a *gem*-dihalide (ethylidene dihalide):**

$$
\text{CH}_3\text{–CHX}_2 \xrightarrow{\text{(i) alc. KOH, (ii) NaNH}_2} \text{CH}\equiv\text{CH}
$$

Both pathways converge on the same alkyne (ethyne).

### 2. Hydrolysis with $\text{aq. KOH}$   Distinction Test Between *gem*- and *vic*-Dihalides

Boiling a dihalide with **aqueous $\text{KOH}$** ($\text{KOH(aq.)}$) replaces each halogen atom with an $-\text{OH}$ group via nucleophilic substitution. Because the resulting diols behave completely differently depending on whether the $-\text{OH}$ groups are on adjacent carbons or the same carbon, **hydrolysis with $\text{aq. KOH}$ serves as a classic distinction test between *gem*-dihalides and *vic*-dihalides**:

* **Vic-dihalides give stable 1,2-diols (glycols):**
  * Ethylene dichloride ($\text{Cl–CH}_2\text{–CH}_2\text{–Cl}$) forms **ethylene glycol** (ethane-1,2-diol):

$$
\text{Cl–CH}_2\text{–CH}_2\text{–Cl} + 2\text{KOH(aq.)} \longrightarrow \text{HO–CH}_2\text{–CH}_2\text{–OH} + 2\text{KCl}
$$

  * Propylene dihalide ($\text{CH}_3\text{–CHX–CH}_2\text{X}$) forms **propane-1,2-diol**:

$$
\text{CH}_3\text{–CHX–CH}_2\text{X} + 2\text{KOH(aq.)} \longrightarrow \text{CH}_3\text{–CH(OH)–CH}_2\text{–OH} + 2\text{KX}
$$

* **Gem-dihalides give aldehydes or ketones:**
  Two $-\text{OH}$ groups on the same carbon atom form an unstable *gem*-diol, which immediately loses a molecule of water ($\text{H}_2\text{O}$) to yield a carbonyl compound ($\text{C=O}$):
  * A **terminal *gem*-dihalide** ($\text{R–CHX}_2$) gives an **aldehyde** ($\text{R–CHO}$).
  * A **non-terminal *gem*-dihalide** (e.g., $\text{CH}_3\text{–CX}_2\text{–CH}_3$) gives a **ketone** (e.g., acetone, $\text{CH}_3\text{–CO–CH}_3$).

| Test Reagent | *vic*-Dihalide Result | *gem*-Dihalide Result |
| :--- | :--- | :--- |
| **$\text{KOH(aq.)}$ (Hydrolysis)** | Stable **1,2-diol (glycol)** | **Aldehyde** (if terminal) or **Ketone** (if internal) |
| **(i) $\text{alc. KOH}$, (ii) $\text{NaNH}_2$** | **Alkyne** (double dehydrohalogenation) | **Alkyne** (double dehydrohalogenation) |

---

## Progressive Worked Examples

### Example 1: Classifying Dihalides and Identifying Isomers

Classify each of the following compounds as a *gem*-dihalide, *vic*-dihalide, or $\alpha,\delta$-dihalide, and identify which two are position isomers of each other:
(a) $\text{CH}_3\text{CHCl}_2$, (b) $\text{ClCH}_2\text{CH}_2\text{Cl}$, (c) $\text{ClCH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{Cl}$.

**Idea / Strategy:** Count the carbons separating the two halogen atoms. Same carbon means *gem*; adjacent carbons ($1,2$) mean *vic*; terminal carbons separated by $3+$ carbons mean $\alpha,\delta$. Position isomers share the exact same molecular formula and carbon skeleton.

1. **(a) $\text{CH}_3\text{CHCl}_2$:** Both $\text{Cl}$ atoms are on C-1 (the same carbon). It is a **gem-dihalide** (ethylidene chloride, 1,1-dichloroethane), formula $\text{C}_2\text{H}_4\text{Cl}_2$.
2. **(b) $\text{ClCH}_2\text{CH}_2\text{Cl}$:** The two $\text{Cl}$ atoms are on C-1 and C-2 (adjacent carbons). It is a **vic-dihalide** (ethylene dichloride, 1,2-dichloroethane), formula $\text{C}_2\text{H}_4\text{Cl}_2$.
3. **(c) $\text{ClCH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{Cl}$:** The two $\text{Cl}$ atoms are on terminal carbons C-1 and C-4. It is an **$\alpha,\delta$-dihalide / polymethylene halide** (tetramethylene dichloride, 1,4-dichlorobutane), formula $\text{C}_4\text{H}_8\text{Cl}_2$.
4. **Position isomers:** Compounds **(a)** and **(b)** both have the molecular formula $\text{C}_2\text{H}_4\text{Cl}_2$ and differ only in the positions of the chlorine atoms ($1,1$ vs $1,2$), so they are position isomers.

---

### Example 2: Choosing the Right Synthesis Route

How would you prepare (a) **2,2-dibromopropane** from propyne, and (b) **1,2-dichloroethane** from ethylene glycol?

**Idea / Strategy:** Match the target dihalide class to its starting material. A *gem*-dihalide comes from an alkyne $+ 2\text{ HX}$; a *vic*-dihalide comes from a 1,2-diol (glycol) $+ 2\text{ PCl}_5$.

1. **(a) Target: 2,2-dibromopropane ($\text{CH}_3\text{CBr}_2\text{CH}_3$, *gem*-dihalide):**
   Treat propyne with two moles of $\text{HBr}$:

   

$$
\text{CH}_3\text{–C}\equiv\text{CH} + \text{HBr} \longrightarrow \text{CH}_3\text{–C(Br)=CH}_2 \xrightarrow{\text{HBr}} \text{CH}_3\text{–CBr}_2\text{–CH}_3
$$

2. **(b) Target: 1,2-dichloroethane ($\text{ClCH}_2\text{CH}_2\text{Cl}$, *vic*-dihalide):**
   Treat ethylene glycol ($\text{HOCH}_2\text{CH}_2\text{OH}$) with $2\text{ equivalents}$ of $\text{PCl}_5$:

   

$$
\text{HO–CH}_2\text{–CH}_2\text{–OH} + 2\text{PCl}_5 \longrightarrow \text{Cl–CH}_2\text{–CH}_2\text{–Cl} + 2\text{POCl}_3 + 2\text{HCl}
$$

---

### Example 3: Distinguishing Isomeric Dihalides by Hydrolysis

Two isomeric dihalides $\mathbf{A}$ and $\mathbf{B}$ have the molecular formula $\text{C}_3\text{H}_6\text{Cl}_2$. When boiled with $\text{KOH(aq.)}$, $\mathbf{A}$ gives a compound $\mathbf{C}$ that has two $-\text{OH}$ groups (a diol), while $\mathbf{B}$ gives acetone ($\text{CH}_3\text{COCH}_3$). Identify $\mathbf{A}$, $\mathbf{B}$, and $\mathbf{C}$.

**Idea / Strategy:** Recall the $\text{aq. KOH}$ distinction test: *vic*-dihalides hydrolyze to stable 1,2-diols, whereas *gem*-dihalides hydrolyze to aldehydes or ketones.

1. Since $\mathbf{A}$ gives a stable diol $\mathbf{C}$ with $\text{KOH(aq.)}$, $\mathbf{A}$ must be a **vic-dihalide**. For $\text{C}_3\text{H}_6\text{Cl}_2$, the *vic*-dihalide is **1,2-dichloropropane** ($\text{CH}_3\text{–CHCl–CH}_2\text{Cl}$).
2. Hydrolysis of $\mathbf{A}$ gives $\mathbf{C}$ = **propane-1,2-diol** ($\text{CH}_3\text{–CH(OH)–CH}_2\text{–OH}$).
3. Since $\mathbf{B}$ gives **acetone** ($\text{CH}_3\text{COCH}_3$), the two chlorine atoms must both be on the central carbon (C-2). Thus, $\mathbf{B}$ is the *gem*-dihalide **2,2-dichloropropane** ($\text{CH}_3\text{–CCl}_2\text{–CH}_3$).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| General formula of acyclic dihalide | $\text{C}_n\text{H}_{2n}\text{X}_2$ | Two $\text{H}$ atoms of $\text{C}_n\text{H}_{2n+2}$ replaced by $\text{X}$ |
| *gem*-Dihalide from carbonyl | $\text{R}_2\text{C=O} + \text{PX}_5 \rightarrow \text{R}_2\text{CX}_2 + \text{POX}_3$ | $\text{X} = \text{Cl}, \text{Br}$; forms *gem*-dihalide |
| *gem*-Dihalide from alkyne | $\text{R–C}\equiv\text{CH} + 2\text{HX} \rightarrow \text{R–CX}_2\text{–CH}_3$ | Markovnikov addition of $2\text{ moles}$ $\text{HX}$ |
| *vic*-Dihalide from alkene | $\text{R–CH=CH}_2 + \text{X}_2 \rightarrow \text{R–CHX–CH}_2\text{X}$ | $\text{X}_2 = \text{Cl}_2, \text{Br}_2$; anti addition, no rearrangement |
| *vic*-Dihalide from glycol | $\text{HO–CH}_2\text{CH}_2\text{–OH} + 2\text{PCl}_5 \rightarrow \text{ClCH}_2\text{CH}_2\text{Cl} + 2\text{POCl}_3 + 2\text{HCl}$ | Replaces both $-\text{OH}$ groups with $-\text{Cl}$ |
| Dehydrohalogenation to alkyne | $\text{R–CHX–CH}_2\text{X} \xrightarrow{\text{(i) alc. KOH, (ii) NaNH}_2} \text{R–C}\equiv\text{CH}$ | Double elimination from *gem*- or *vic*-dihalide |
| Hydrolysis of *vic*-dihalide | $\text{ClCH}_2\text{CH}_2\text{Cl} + 2\text{KOH(aq.)} \rightarrow \text{HOCH}_2\text{CH}_2\text{OH} + 2\text{KCl}$ | Forms stable 1,2-diol (glycol) |
| Hydrolysis of *gem*-dihalide | $\text{CH}_3\text{CX}_2\text{CH}_3 \xrightarrow{\text{KOH(aq.)}} \text{CH}_3\text{COCH}_3$ | Forms aldehyde (terminal) or ketone (internal) |

---

## Common Mistakes and JEE Traps

1. **Confusing *alc. KOH* with *aq. KOH*:**
   * *Trap:* Treating a *vic*-dihalide with $\text{alc. KOH}$ and writing a 1,2-diol as the product.
   * *Correction:* **Aqueous $\text{KOH}$** causes **hydrolysis** (substitution $\rightarrow$ diol from *vic*, aldehyde/ketone from *gem*). **Alcoholic $\text{KOH}$** (followed by $\text{NaNH}_2$) causes **dehydrohalogenation** (elimination $\rightarrow$ alkyne).
2. **Expecting a stable *gem*-diol from $\text{KOH(aq.)}$ on a *gem*-dihalide:**
   * *Trap:* Leaving the product as $\text{CH}_3\text{CH(OH)}_2$ when hydrolyzing $\text{CH}_3\text{CHCl}_2$.
   * *Correction:* Two $-\text{OH}$ groups on the same carbon are unstable and lose $\text{H}_2\text{O}$ immediately to form a carbonyl compound ($\text{CH}_3\text{CHO}$ from $\text{CH}_3\text{CHCl}_2$, or $\text{CH}_3\text{COCH}_3$ from $\text{CH}_3\text{CCl}_2\text{CH}_3$).
3. **Thinking $\text{Cl}_2 / h\nu$ opens all cycloalkane rings:**
   * *Trap:* Opening a cyclopentane ring with $\text{Cl}_2 / h\nu$ to get 1,5-dichloropentane.
   * *Correction:* Only small, strained rings (cyclopropane, cyclobutane) readily undergo ring-opening addition with $\text{Cl}_2 / h\nu$ to form $\alpha,\delta$-dihalides; 5-membered rings have much less tendency to open and undergo substitution ($+\text{ HCl}$).
4. **Assuming *gem*-dihalides are more reactive than monohalides in substitution:**
   * *Trap:* Thinking two halogens on the same carbon make substitution twice as fast.
   * *Correction:* *gem*-Dihalides are **less reactive** than *vic*-dihalides or monohalides because the strong $-I$ effect of one halogen makes the second halogen harder to displace.

---

## Quick Check (Try It Yourself)

1. What is the IUPAC name and classification of **isopropylidene dibromide**?

<details>
<summary>Show Answer & Explanation</summary>

Isopropylidene dibromide has the structure $\text{CH}_3\text{–CBr}_2\text{–CH}_3$. Since both bromine atoms are attached to the same carbon (C-2), it is a **gem-dihalide**, and its IUPAC name is **2,2-dibromopropane**.

</details>

2. Predict the major organic product when **acetaldehyde** ($\text{CH}_3\text{CHO}$) reacts with $\text{PCl}_5$, and state what happens if that product is then treated with $\text{KOH(aq.)}$.

<details>
<summary>Show Answer & Explanation</summary>

Acetaldehyde reacts with $\text{PCl}_5$ to give **1,1-dichloroethane** (ethylidene chloride, $\text{CH}_3\text{CHCl}_2$) along with $\text{POCl}_3$:

$$
\text{CH}_3\text{CHO} + \text{PCl}_5 \longrightarrow \text{CH}_3\text{CHCl}_2 + \text{POCl}_3
$$

When $\text{CH}_3\text{CHCl}_2$ is hydrolyzed with $\text{KOH(aq.)}$, it forms an unstable *gem*-diol that loses $\text{H}_2\text{O}$ to regenerate **acetaldehyde** ($\text{CH}_3\text{CHO}$).

</details>

3. What product is formed when **1,2-dibromopropane** is treated with (i) $\text{alc. KOH}$ followed by (ii) $\text{NaNH}_2$?

<details>
<summary>Show Answer & Explanation</summary>

1,2-Dibromopropane ($\text{CH}_3\text{–CHBr–CH}_2\text{Br}$) is a *vic*-dihalide. Double dehydrohalogenation with (i) $\text{alc. KOH}$ and (ii) $\text{NaNH}_2$ removes two moles of $\text{HBr}$ to form **propyne** ($\text{CH}_3\text{–C}\equiv\text{CH}$).

</details>

