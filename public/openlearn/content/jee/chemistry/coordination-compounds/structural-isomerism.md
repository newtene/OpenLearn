# Structural Isomerism in Coordination Compounds

## Introduction

Why do two coordination compounds with the exact same chemical formula sometimes have completely different colours, release different ions in water, or react differently with acids? The answer lies in **isomerism** the phenomenon where compounds share the same molecular formula but differ in how their atoms are connected or arranged in space.

Think of a coordination compound like a house with a fenced yard: some guests are inside the house (the **coordination sphere**, written inside square brackets `[...]`), while others wait outside on the porch (the **ionisation sphere**, written outside the brackets). Even if the total number of people is identical, swapping who is inside and who is outside or changing how someone inside holds hands with the host creates a fundamentally different arrangement.

Before diving in, make sure you are comfortable with two prerequisites:
- **Coordination sphere vs. ionisation sphere:** Ligands inside `[...]` are directly bonded to the central metal ion and do not ionise in solution, whereas counter-ions outside `[...]` dissociate freely in water.
- **Ligands and denticity:** Neutral molecules or anions that donate electron pairs to the central metal ion (such as $\text{NH}_3$, $\text{H}_2\text{O}$, $\text{Cl}^-$, or bidentate ligands like $\text{C}_2\text{O}_4^{2-}$).

---

## Classification of Isomerism

Isomerism in coordination compounds splits into two main branches: **structural isomerism** (different chemical linkages or distribution of ligands) and **stereoisomerism** (same linkages, different spatial orientation around the metal ion).

```mermaid
flowchart TD
    A[Type of Isomerism] --> B[Structural Isomerism]
    A --> C[Stereoisomerism]
    B --> B1[Ionisation]
    B --> B2[Hydrate]
    B --> B3[Coordination]
    B --> B4[Linkage]
    B --> B5[Ligand]
    B --> B6[Coordination Position]
    B --> B7[Polymerisation - not true isomerism]
    C --> C1[Geometrical]
    C --> C2[Optical]
```

In this lesson, we focus exclusively on **structural isomerism**, which arises due to differences in the type of chemical linkages and the distribution of ligands within and outside the coordination sphere.

---

## Types of Structural Isomerism

### 1. Ionisation Isomerism

When a complex dissolves in water, only the ions outside the square brackets break free. If an anion inside the coordination sphere swaps places with a counter-ion in the ionisation sphere, the two resulting complexes have the same overall formula but produce completely different ions in solution.

**Ionisation isomerism** is due to the exchange of groups or ions between the coordination sphere and the ionisation sphere.

| Isomer Pair | Colour (if noted) | Ions Released in Solution |
| :--- | :--- | :--- |
| $[\text{Co}(\text{NH}_3)_4\text{Br}_2]\text{SO}_4$ vs. $[\text{Co}(\text{NH}_3)_4\text{SO}_4]\text{Br}_2$ | Red-violet vs. Red | $\text{SO}_4^{2-}$ vs. $\text{Br}^-$ |
| $[\text{Pt}(\text{NH}_3)_4\text{Cl}_2]\text{Br}_2$ vs. $[\text{Pt}(\text{NH}_3)_4\text{Br}_2]\text{Cl}_2$ |   | $\text{Br}^-$ vs. $\text{Cl}^-$ |
| $[\text{Co}(\text{NH}_3)_4(\text{NO}_3)_2]\text{SO}_4$ vs. $[\text{Co}(\text{NH}_3)_4\text{SO}_4](\text{NO}_3)_2$ |   | $\text{SO}_4^{2-}$ vs. $\text{NO}_3^-$ |

Because they release different free ions, ionisation isomers are easily distinguished by simple precipitation tests for instance, adding $\text{BaCl}_2$ tests for free $\text{SO}_4^{2-}$, while adding $\text{AgNO}_3$ tests for free $\text{Cl}^-$ or $\text{Br}^-$.

---

### 2. Hydrate Isomerism

Water is special because it can act either as a coordinated ligand inside `[...]` or as uncoordinated water of crystallisation outside `[...]`. Moving water molecules across the bracket boundary changes both the colour of the crystal and the number of free halide ions available to react.

**Hydrate isomerism** is due to the presence of a different number of water molecules inside a coordination sphere.

A classic example is $\text{Cr}(\text{H}_2\text{O})_6\text{Cl}_3$, which exists in three distinct forms:

| Formula | Colour | $\text{H}_2\text{O}$ Inside Sphere | Free $\text{Cl}^-$ Ions per Formula Unit |
| :--- | :--- | :--- | :--- |
| $[\text{Cr}(\text{H}_2\text{O})_6]\text{Cl}_3$ | Violet | $6$ | $3$ |
| $[\text{Cr}(\text{H}_2\text{O})_5\text{Cl}]\text{Cl}_2.\text{H}_2\text{O}$ | Green | $5$ | $2$ |
| $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2]\text{Cl}.2\text{H}_2\text{O}$ | Dark green | $4$ | $1$ |

Other hydrate isomers include $[\text{Co}(\text{NH}_3)_4(\text{H}_2\text{O})\text{Cl}]\text{Cl}_2$ and $[\text{Co}(\text{NH}_3)_4\text{Cl}_2]\text{Cl}.\text{H}_2\text{O}$.

---

### 3. Linkage Isomerism

Some monodentate ligands have two different atoms capable of donating a lone pair, yet they can only bind through one atom at a time. These "two-faced" ligands are called **ambidentate ligands**, such as $\text{NO}_2^-$, $\text{CN}^-$, and $\text{SCN}^-$.

**Linkage isomerism** arises due to the presence of ambidentate ligands that have two donor atoms, where at a time only one atom is directly linked to the central metal atom of the complex. Such isomers are distinguished by **infrared (IR) spectroscopy**.

Consider the cobalt complex with $\text{NO}_2^-$:
- $[\text{Co}(\text{NH}_3)_5\text{NO}_2]\text{Cl}_2$: Coordinated through nitrogen ($\text{NO}_2^-$, **nitro** ligand). This isomer is **yellow** and **stable to acids**.
- $[\text{Co}(\text{NH}_3)_5\text{ONO}]\text{Cl}_2$: Coordinated through oxygen ($\text{ONO}^-$, **nitrito** ligand). This isomer is **red** and **decomposed by acids**.

---

### 4. Coordination Isomerism

When a salt contains *both* a complex cation and a complex anion, the ligands can trade places between the two metal centres.

**Coordination isomerism** is exhibited when a complex has two complex ions in it (one cationic and one anionic) and is caused by the interchange of ligands between the two complex ions of the same complex.

Key examples include:
- $[\text{Co}(\text{NH}_3)_6][\text{Cr}(\text{CN})_6]$ and $[\text{Cr}(\text{NH}_3)_6][\text{Co}(\text{CN})_6]$
- $[\text{Co}(\text{NH}_3)_6][\text{Cr}(\text{C}_2\text{O}_4)_3]$ and $[\text{Cr}(\text{NH}_3)_6][\text{Co}(\text{C}_2\text{O}_4)_3]$

Notice that the metal centres stay intact while the entire set of ligands swaps between the cationic and anionic coordination spheres.

---

### 5. Ligand Isomerism

Sometimes the metal and its coordination number stay identical, but the organic ligand itself exists in two different structural forms.

**Ligand isomerism** occurs in complexes that have the same molecular formula but differ with respect to the structure of their ligands.

For example, the diamine ligand with formula $\text{C}_3\text{H}_6(\text{NH}_2)_2$ has two structural forms:
- **1,3-diaminopropane:** $\text{NH}_2\text{-CH}_2\text{-CH}_2\text{-CH}_2\text{-NH}_2$
- **1,2-diaminopropane (propylene diamine):** $\text{CH}_3\text{-CH}(\text{NH}_2)\text{-CH}_2(\text{NH}_2)$

Consequently, the iron complex $[\text{Fe}(\text{H}_2\text{O})_2\text{C}_3\text{H}_6(\text{NH}_2)_2\text{Cl}_2]$ has two distinct ligand isomers:
- $[\text{Fe}(\text{H}_2\text{O})_2(\text{CH}_3\text{-CH}(\text{NH}_2)\text{-CH}_2\text{NH}_2)\text{Cl}_2]$
- $[\text{Fe}(\text{H}_2\text{O})_2(\text{NH}_2\text{CH}_2\text{-CH}_2\text{-CH}_2\text{NH}_2)\text{Cl}_2]$

---

### 6. Coordination Position Isomerism

In **polynuclear complexes** (complexes with two or more metal atoms connected by bridging ligands), ligands can be distributed differently between the individual metal nuclei.

**Coordination position isomerism** is shown by polynuclear complexes due to the interchange of ligands between the different metal nuclei.

For example, consider the chloride-bridged palladium dimer containing $\text{PPh}_3$ and $\text{Cl}$ ligands, where two bridging $\text{Cl}$ ligands connect two $\text{Pd}$ centres:
- **Symmetrical distribution:** Each $\text{Pd}$ atom carries one terminal $\text{Cl}$ and one $\text{PPh}_3$ ligand, written as $[\text{Cl}(\text{Ph}_3\text{P})\text{Pd}(\mu\text{-Cl})_2\text{Pd}(\text{PPh}_3)\text{Cl}]$.
- **Unsymmetrical distribution:** One $\text{Pd}$ atom carries both $\text{PPh}_3$ ligands while the other $\text{Pd}$ atom carries both terminal $\text{Cl}$ ligands, written as $[(\text{Ph}_3\text{P})_2\text{Pd}(\mu\text{-Cl})_2\text{PdCl}_2]$.

---

### 7. Polymerisation Isomerism

Be careful with the name of this category it is a classic exam trap.

**Polymerisation isomerism** is **not true isomerism** because it occurs between compounds having the **same empirical formula** but **different molecular weights**.

For example:
- $[\text{Pt}(\text{NH}_3)_2\text{Cl}_2]$ (empirical formula $\text{PtN}_2\text{H}_6\text{Cl}_2$, $1$ unit)
- $[\text{Pt}(\text{NH}_3)_4][\text{PtCl}_4]$ (empirical formula $\text{PtN}_2\text{H}_6\text{Cl}_2$, molecular formula $\text{Pt}_2(\text{NH}_3)_4\text{Cl}_4$, double the molecular weight)

Because their molecular formulas (and molecular weights) are different, they are not true isomers of one another.

---

## Worked Examples

### Example 1: Identifying the Ionisation Isomer of $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{NO}_2)]\text{Cl}$

Find the ionisation isomer of $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{NO}_2)]\text{Cl}$ and state the ion each isomer releases in aqueous solution.

**Idea / Strategy:** To form an ionisation isomer, exchange an anionic ligand inside the coordination sphere `[...]` with the counter-ion outside `[...]`, keeping the central metal, coordination number ($6$), and overall formula identical.

**Step 1: Identify the ions inside and outside the coordination sphere.**
In $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{NO}_2)]\text{Cl}$:
- Inside `[...]`: four $\text{H}_2\text{O}$, one $\text{Cl}^-$, and one $\text{NO}_2^-$
- Outside `[...]`: one $\text{Cl}^-$ ion

When dissolved in water, this complex ionises as:

$$
[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{NO}_2)]\text{Cl} \longrightarrow [\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{NO}_2)]^+ + \text{Cl}^-
$$

**Step 2: Swap a different anionic ligand with the outer $\text{Cl}^-$.**
Swapping the inner $\text{Cl}^-$ with the outer $\text{Cl}^-$ gives the exact same formula, so we must swap the inner $\text{NO}_2^-$ with the outer $\text{Cl}^-$:

$$
[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2](\text{NO}_2) \longrightarrow [\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2]^+ + \text{NO}_2^-
$$

**Answer:** The ionisation isomer is $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2](\text{NO}_2)$. The original complex releases $\text{Cl}^-$ ions, whereas its ionisation isomer releases $\text{NO}_2^-$ ions.

---

### Example 2: Isomerism Shown by $[\text{Co}(\text{NH}_3)_4\text{Br}_2]\text{Cl}$

Determine whether $[\text{Co}(\text{NH}_3)_4\text{Br}_2]\text{Cl}$ exhibits ionisation isomerism, geometrical isomerism, optical isomerism, or a combination of these.

**Idea / Strategy:** Check two things separately: (1) Can an anionic ligand inside `[...]` swap with the outer counter-ion to produce a different ion in solution? (2) Does the $[\text{Ma}_4\text{b}_2]$ octahedral geometry allow *cis*/*trans* or optical isomers?

**Step 1: Check for ionisation isomerism.**
The complex has $\text{Br}^-$ inside the coordination sphere and $\text{Cl}^-$ outside. Exchanging one $\text{Br}^-$ with $\text{Cl}^-$ produces a distinct complex that releases $\text{Br}^-$ instead of $\text{Cl}^-$:

$$
[\text{Co}(\text{NH}_3)_4\text{Br}_2]\text{Cl} \rightleftharpoons [\text{Co}(\text{NH}_3)_4\text{BrCl}]\text{Br}
$$

Thus, it shows **ionisation isomerism**.

**Step 2: Check for stereoisomerism.**
The complex ion $[\text{Co}(\text{NH}_3)_4\text{Br}_2]^+$ is of the octahedral $[\text{Ma}_4\text{b}_2]$ type:
- It has $2$ **geometrical isomers** (*cis*, where the two $\text{Br}^-$ ligands are adjacent at $90^\circ$, and *trans*, where they are opposite at $180^\circ$).
- Both *cis* and *trans* forms possess a plane of symmetry, so it is **optically inactive** (no optical isomerism).

**Answer:** $[\text{Co}(\text{NH}_3)_4\text{Br}_2]\text{Cl}$ exhibits both **geometrical and ionisation isomerism**.

---

### Example 3: Quantifying Free Chloride Ions in Hydrate Isomers

What volume (in $\text{mL}$) of $0.1\text{ M}$ $\text{AgNO}_3$ is required for the complete precipitation of chloride ions present in $30\text{ mL}$ of a $0.01\text{ M}$ solution of $[\text{Cr}(\text{H}_2\text{O})_5\text{Cl}]\text{Cl}_2.\text{H}_2\text{O}$ as $\text{AgCl}$?

**Idea / Strategy:** Only the $\text{Cl}^-$ ions in the ionisation sphere (outside `[...]`) precipitate with $\text{Ag}^+$. Count those free $\text{Cl}^-$ ions per formula unit, find the moles of $\text{Cl}^-$, and equate to moles of $\text{AgNO}_3$.

**Step 1: Determine the number of ionisable $\text{Cl}^-$ ions.**
In $[\text{Cr}(\text{H}_2\text{O})_5\text{Cl}]\text{Cl}_2.\text{H}_2\text{O}$, one $\text{Cl}^-$ is coordinated inside `[...]` and **$2$ $\text{Cl}^-$ ions** are outside in the ionisation sphere.

**Step 2: Calculate moles of free $\text{Cl}^-$ ions.**

$$
\text{Moles of } \text{Cl}^- = 2 \times V_{\text{complex}} \times M_{\text{complex}} = 2 \times 0.03\text{ L} \times 0.01\text{ mol/L} = 6 \times 10^{-4}\text{ mol}
$$

**Step 3: Equate moles of $\text{Ag}^+$ to moles of $\text{Cl}^-$.**
Since $\text{Ag}^+ + \text{Cl}^- \to \text{AgCl}\downarrow$ is a $1:1$ reaction:

$$
V_{\text{AgNO}_3}\text{ (in L)} \times 0.1\text{ mol/L} = 6 \times 10^{-4}\text{ mol}
$$

$$
V_{\text{AgNO}_3} = \frac{6 \times 10^{-4}}{0.1} = 6 \times 10^{-3}\text{ L} = 6\text{ mL}
$$

**Answer:** $6\text{ mL}$ of $0.1\text{ M}$ $\text{AgNO}_3$ is required.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Ionisation Isomerism | $[\text{M}(\text{L})_n\text{X}]\text{Y} \rightleftharpoons [\text{M}(\text{L})_n\text{Y}]\text{X}$ | Exchange of ionisable groups between coordination and ionisation spheres |
| Hydrate Isomerism | $[\text{Cr}(\text{H}_2\text{O})_6]\text{Cl}_3 \to [\text{Cr}(\text{H}_2\text{O})_{6-x}\text{Cl}_x]\text{Cl}_{3-x}.x\text{H}_2\text{O}$ | Distribution of $\text{H}_2\text{O}$ inside vs. outside sphere ($x = 0, 1, 2$) |
| Coordination Isomerism | $[\text{M}_1(\text{L}_1)_a][\text{M}_2(\text{L}_2)_b] \rightleftharpoons [\text{M}_2(\text{L}_1)_a][\text{M}_1(\text{L}_2)_b]$ | Interchange of ligands between cationic and anionic complex ions |
| Linkage Isomerism | $[\text{M}(\text{L})_n(\text{NO}_2)] \rightleftharpoons [\text{M}(\text{L})_n(\text{ONO})]$ | Ambidentate ligand ($\text{NO}_2^-$, $\text{CN}^-$, $\text{SCN}^-$) binding via different donor atoms |
| Polymerisation Isomerism | $[\text{Pt}(\text{NH}_3)_2\text{Cl}_2]$ vs. $[\text{Pt}(\text{NH}_3)_4][\text{PtCl}_4]$ | Same empirical formula, different molecular weights (not true isomerism) |

---

## Common Mistakes and JEE Traps

1. **Treating polymerisation isomerism as true isomerism**
   - **Wrong:** Classifying $[\text{Pt}(\text{NH}_3)_2\text{Cl}_2]$ and $[\text{Pt}(\text{NH}_3)_4][\text{PtCl}_4]$ as true structural isomers because they have the same empirical formula.
   - **Right:** Polymerisation isomerism is **not true isomerism** because the two compounds have different molecular formulas and different molecular weights.

2. **Confusing linkage isomerism with ionisation isomerism**
   - **Wrong:** Saying $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{ONO})]\text{Cl}$ is the *ionisation* isomer of $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}(\text{NO}_2)]\text{Cl}$.
   - **Right:** Changing $-\text{NO}_2$ to $-\text{ONO}$ inside the coordination sphere is **linkage isomerism** (same counter-ion $\text{Cl}^-$). The **ionisation** isomer must swap $\text{NO}_2^-$ with the outer $\text{Cl}^-$ to give $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2](\text{NO}_2)$.

3. **Counting coordinated ligands in precipitation tests**
   - **Wrong:** Assuming $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2]\text{Cl}.2\text{H}_2\text{O}$ precipitates $3$ moles of $\text{AgCl}$ per mole of complex.
   - **Right:** Only the $\text{Cl}^-$ ions **outside** `[...]` ionise in water; $[\text{Cr}(\text{H}_2\text{O})_4\text{Cl}_2]\text{Cl}.2\text{H}_2\text{O}$ precipitates only **$1$ mole** of $\text{AgCl}$.

---

## Quick Check (Try It Yourself)

**Question 1:** Which type of structural isomerism is exhibited by the pair $[\text{Co}(\text{NH}_3)_6][\text{Cr}(\text{CN})_6]$ and $[\text{Cr}(\text{NH}_3)_6][\text{Co}(\text{CN})_6]$?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Coordination isomerism**.

Both compounds contain a complex cation and a complex anion, and the ligands ($\text{NH}_3$ and $\text{CN}^-$) are interchanged between the two metal centres ($\text{Co}$ and $\text{Cr}$).

</details>

**Question 2:** How do the nitro isomer $[\text{Co}(\text{NH}_3)_5\text{NO}_2]\text{Cl}_2$ and the nitrito isomer $[\text{Co}(\text{NH}_3)_5\text{ONO}]\text{Cl}_2$ differ in colour and stability toward acids?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** The nitro isomer ($-\text{NO}_2$, N-bonded) is **yellow** and **stable to acids**, whereas the nitrito isomer ($-\text{ONO}$, O-bonded) is **red** and **decomposed by acids**.

</details>

**Question 3:** Identify the type of structural isomerism shown by the two forms of $[\text{Fe}(\text{H}_2\text{O})_2\text{C}_3\text{H}_6(\text{NH}_2)_2\text{Cl}_2]$ containing 1,3-diaminopropane versus 1,2-diaminopropane.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Ligand isomerism**.

The two complexes have the same molecular formula, but the $\text{C}_3\text{H}_6(\text{NH}_2)_2$ ligand itself exists as two different structural isomers (1,3-diaminopropane and 1,2-diaminopropane).

</details>

