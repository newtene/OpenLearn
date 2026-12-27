## Introduction

Imagine keeping track of money in a shared household using an IOU ledger. Even when roommates trade chores or split bills without handing over physical cash, you can still assign a positive or negative balance to each person to know who owes whom. In chemistry, **oxidation number** (and **oxidation state**) plays the exact role of that electron ledger: it tracks how electrons are shared, gained, or lost when atoms combine to form compounds.

Why does this matter? Every redox reaction from rusting iron and battery discharge to biological respiration and industrial bleaching is driven by electron transfer. Without a reliable way to assign oxidation numbers, you cannot identify which species is oxidized, which is reduced, or how to balance a redox equation.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic atomic structure and valence electrons
- Reading group numbers on the periodic table
- The concept of electronegativity and ionic versus covalent bonding

---

## Defining Oxidation Number and Oxidation State

When an atom moves from its free, uncombined elemental form into a chemical compound, its electron environment changes. **Oxidation number (O.N.)** represents the number of electrons gained or lost by an atom when it changes into a compound from its free state or, equivalently, the charge developed on an atom when it is in combination.

- If an atom **gains** electrons during compound formation, its oxidation number is given a **negative ($-$)** sign.
- If an atom **loses** electrons during compound formation, its oxidation number is given a **positive ($+$)** sign.
- In **ionic compounds**, the oxidation number represents a **real charge** on the ion.
- In **covalent compounds**, the oxidation number represents an **imaginary charge** assigned by imagining that shared electrons belong to the more electronegative atom.

For all practical purposes, **oxidation state (O.S.)** is defined as the **oxidation number per atom**, and the two terms are often used interchangeably.

### Maximum and Minimum Oxidation Number Bounds

Before applying algebraic rules, it helps to know the natural boundaries for any element based on its position in the periodic table. An atom cannot lose more valence electrons than it has, nor can it gain more electrons than needed to complete its octet.

For a representative element, the maximum oxidation number equals its periodic table group number:

$$
\text{Maximum O.N.} = \text{Group Number}
$$

The minimum oxidation number equals its group number minus $8$:

$$
\text{Minimum O.N.} = \text{Group Number} - 8
$$

---

## Core Rules for Deriving Oxidation State

To calculate oxidation numbers systematically without drawing every Lewis structure from scratch, chemists use a standard set of rules.

```mermaid
flowchart TD
    A["Start: Identify the species"] --> B{"Is it a free element?"}
    B -- "Yes (Na, Cu, Cl2, O2)" --> C["O.S. = 0"]
    B -- "No" --> D["Check sum rule"]
    D --> E{"Neutral molecule or complex ion?"}
    E -- "Neutral molecule" --> F["Sum of all O.S. = 0"]
    E -- "Complex ion" --> G["Sum of all O.S. = Net charge"]
    F --> H["Assign fixed/standard values: Group IA (+1), Group IIA (+2), Neutral ligands (0)"]
    G --> H
    H --> I["Assign H (+1, -1 in metal hydrides) and O (-2, exceptions: peroxides -1, superoxides -1/2, OF2 +2)"]
    I --> J["Solve for the unknown atom"]
```

### Rule 1: Free State Elements

The oxidation state of an element in its free (uncombined) state is always **zero**. For example, the oxidation state of $\text{Na}$, $\text{Cu}$, $\text{I}$, $\text{Cl}$, and $\text{O}$ in their elemental forms is $0$.

### Rule 2: Sum of Oxidation States in a Neutral Molecule

In any neutral molecule, the total positive charge must balance the total negative charge. Therefore, the sum of the oxidation states of all atoms in a neutral molecule is **zero**.

### Rule 3: Sum of Oxidation States in a Complex Ion

In a polyatomic or complex ion, the atoms collectively carry the net charge of the ion. Thus, the sum of the oxidation states of all atoms in a complex ion equals the **net charge** present on it.

### Rule 4: Neutral Ligands in Complex Compounds

In coordination complexes, neutral molecules acting as ligands such as $\text{CO}$, $\text{NO}$, $\text{NH}_3$, and $\text{H}_2\text{O}$ have a net oxidation state of **zero**.

### Rule 5: Oxygen and Its Exceptions

Generally, the oxidation state of oxygen is **$-2$**. However, three important exceptions occur when oxygen is bonded to itself or to fluorine:
- In **hydrogen peroxide ($\text{H}_2\text{O}_2$)** and other peroxides, oxygen has an oxidation state of **$-1$**.
- In **superoxides of alkali metals** (such as $\text{KO}_2$ and $\text{RbO}_2$), oxygen has an oxidation state of **$-1/2$**.
- In **oxygen difluoride ($\text{OF}_2$)**, because fluorine is more electronegative than oxygen, oxygen has an oxidation state of **$+2$**.

### Rule 6: Hydrogen and Metallic Hydrides

Generally, hydrogen has an oxidation state of **$+1$** (when bonded to non-metals). In **metallic hydrides** (where hydrogen is bonded to more electropositive metals), hydrogen takes electrons and has an oxidation state of **$-1$**.

### Rule 7: Halogens

Generally, halogen atoms have an oxidation state of **$-1$**. However, in **interhalogen compounds** (compounds formed between two different halogens), the less electronegative halogen exhibits a positive oxidation state, so its oxidation state changes.

### Rule 8: Alkali and Alkaline Earth Metals

In their compounds, **alkali metals** (Group IA) always show an oxidation state of **$+1$**, and **alkaline earth metals** (Group IIA) always show an oxidation state of **$+2$**.

### Rule 9: Variable Oxidation States of Transition Elements

Transition elements can use both outer $s$ and inner $d$ electrons in bonding, so their oxidation state varies from compound to compound. A classic example is **manganese ($\text{Mn}$)**, which exhibits oxidation states from **$+1$ to $+7$**:

![Chart of variable oxidation states of transition metals including manganese from +1 to +7](content/jee/chemistry/d-and-f-block-elements/assets/transition-metal-oxidation-states.webp)
*Figure: Variable oxidation states exhibited by transition metals across the d-block, illustrating manganese spanning multiple states up to +7.*

| Manganese Species | Formula | Oxidation State of $\text{Mn}$ |
|---|---|---|
| Manganese(I) oxide | $\text{Mn}_2\text{O}$ | $+1$ |
| Manganese(II) oxide | $\text{MnO}$ | $+2$ |
| Trimanganese tetraoxide | $\text{Mn}_3\text{O}_4$ | $+8/3$ |
| Manganese dioxide | $\text{MnO}_2$ | $+4$ |
| Manganese(V) oxide | $\text{Mn}_2\text{O}_5$ | $+5$ |
| Manganate ion | $\text{MnO}_4^{2-}$ | $+6$ |
| Permanganate ion | $\text{MnO}_4^{-}$ | $+7$ |

### Rule 10: Allowed Values of Oxidation State

An atom's oxidation state is not restricted to whole numbers it may be **fractional, negative, zero, or positive**.

---

## Oxidation State as a Periodic Property

Because oxidation state depends directly on an atom's electronic configuration, it varies systematically across the periodic table:

| Periodic Group | Typical Oxidation States | Notes |
|---|---|---|
| **Group IA** (Alkali metals) | $+1$ | Always $+1$ in compounds |
| **Group IIA** (Alkaline earth metals) | $+2$ | Always $+2$ in compounds |
| **Group IIIA** | $+3$ (max normal), also $+2$, $+1$ | Maximum normal O.S. is $+3$ |
| **Group IVA** | $+4$ to $-4$ | Maximum is $+4$; minimum is $-4$ |
| **Non-metals** | Multiple states | $\text{Maximum O.S.} - \text{Minimum O.S.} = 8$ |

For example, sulfur belongs to Group VIA, so its maximum oxidation number is $+6$, and by the non-metal relation its minimum oxidation number is $6 - 8 = -2$ (giving a span of $+6 - (-2) = 8$).

---

## Progressive Worked Examples: Standard Rules

### Example 1: Simple Ions and Molecules ($\text{ClO}^-$, $\text{NO}_2^-$, $\text{NO}_3^-$, $\text{CCl}_4$)

**Idea / Strategy:** Assign standard oxidation states to oxygen ($-2$) and chlorine ($-1$), then set the sum of all atoms equal to the net charge of the species ($0$ for neutral molecules, or the ionic charge for ions).

1. **Hypochlorite ion ($\text{ClO}^-$):**
   Let the oxidation state of $\text{Cl}$ be $x$. The net charge on the ion is $-1$, and $\text{O} = -2$:

$$
x + (-2) = -1 \implies x = +1
$$

2. **Nitrite ion ($\text{NO}_2^-$):**
   Let the oxidation state of $\text{N}$ be $x$. With two oxygen atoms at $-2$ each and a net charge of $-1$:

$$
x + 2(-2) = -1 \implies x - 4 = -1 \implies x = +3
$$

3. **Nitrate ion ($\text{NO}_3^-$):**
   Let the oxidation state of $\text{N}$ be $x$. With three oxygen atoms at $-2$ each and a net charge of $-1$:

$$
x + 3(-2) = -1 \implies x - 6 = -1 \implies x = +5
$$

4. **Carbon tetrachloride ($\text{CCl}_4$):**
   Let the oxidation state of $\text{C}$ be $x$. Each $\text{Cl}$ has an oxidation state of $-1$, and the molecule is neutral:

$$
x + 4(-1) = 0 \implies x = +4
$$

### Example 2: Transition Metal Oxoanions ($\text{K}_2\text{CrO}_4$ and $\text{KMnO}_4$)

**Idea / Strategy:** Alkali metals ($\text{K}$) always take $+1$ and oxygen takes $-2$. Set the total sum to $0$ and solve for the transition metal.

1. **Potassium chromate ($\text{K}_2\text{CrO}_4$):**
   Let the oxidation state of $\text{Cr}$ be $x$:

$$
2(+1) + x + 4(-2) = 0 \implies 2 + x - 8 = 0 \implies x = +6
$$

2. **Potassium permanganate ($\text{KMnO}_4$):**
   Let the oxidation state of $\text{Mn}$ be $x$:

$$
1(+1) + x + 4(-2) = 0 \implies 1 + x - 8 = 0 \implies x = +7
$$

---

## Oxidation Number for Coordinate (Dative) Bonds

A **coordinate (dative) bond** ($\text{A} \rightarrow \text{B}$) forms when one atom (the donor) supplies both electrons for the shared pair to another atom (the acceptor). How this affects oxidation numbers depends on the relative electronegativity ($\text{EN}$) of the two bonded atoms:

### Case (a): Less Electronegative Donor to More Electronegative Acceptor ($\text{EN}_{\text{acceptor}} > \text{EN}_{\text{donor}}$)

When the acceptor is more electronegative than the donor, the electron-pair donor receives **$+2$** and the electron-pair acceptor receives **$-2$**.

In **sulfuric acid ($\text{H}_2\text{SO}_4$)**, the central sulfur atom forms two single covalent bonds to $-\text{OH}$ groups and two coordinate (dative) bonds donating electron pairs to two terminal oxygen atoms ($\text{S} \rightarrow \text{O}$). Because $\text{S}$ is less electronegative than $\text{O}$, each dative bond contributes $+2$ to $\text{S}$ and $-2$ to that $\text{O}$ atom. Together with $+1$ from each of the two $-\text{OH}$ bonds, sulfur's total oxidation number is $+6$.

### Case (b): Between Atoms of the Same Electronegativity ($\text{EN}_{\text{acceptor}} = \text{EN}_{\text{donor}}$)

When a coordinate bond connects two atoms of the same element (and thus equal electronegativity), the donor still gets **$+2$** and the acceptor still gets **$-2$**.

### Example 3: Average vs. Individual Oxidation States in $\text{Na}_2\text{S}_2\text{O}_3$

**Idea / Strategy:** First compute the algebraic average oxidation state of sulfur, then examine the molecular structure of sodium thiosulfate ($\text{Na}_2\text{S}_2\text{O}_3$) to find the individual oxidation state of each sulfur atom.

1. **Algebraic average:**
   Let the average oxidation state of $\text{S}$ be $x$. With $\text{Na} = +1$ and $\text{O} = -2$:

$$
2(+1) + 2(x) + 3(-2) = 0 \implies 2 + 2x - 6 = 0 \implies x = +2
$$

2. **Individual structural values:**
   In the structure of $\text{Na}_2\text{S}_2\text{O}_3$, one central sulfur atom ($\text{S}_1$) is bonded to two $-\text{ONa}$ groups (each contributing $+1$ to $\text{S}_1$), one oxygen atom via a dative bond ($\text{S}_1 \rightarrow \text{O}$, contributing $+2$ to $\text{S}_1$ and $-2$ to $\text{O}$), and a second sulfur atom ($\text{S}_2$) via a dative bond ($\text{S}_1 \rightarrow \text{S}_2$). Because $\text{S}_1$ is the electron-pair donor to $\text{S}_2$, $\text{S}_1$ gets $+2$ from this bond while $\text{S}_2$ (the acceptor) gets **$-2$**. Summing all contributions on $\text{S}_1$ gives $+1 + 1 + 2 + 2 = +6$. Thus:
   - $\text{S}_1 = +6$
   - $\text{S}_2 = -2$
   - Average $= \frac{+6 + (-2)}{2} = +2$

### Case (c): More Electronegative Donor to Less Electronegative Acceptor

When a coordinate bond is formed from a high-electronegativity element to a low-electronegativity element, a change in oxidation number is shown by both elements connected by the coordinate bond, as illustrated in $\text{HCN}$ (where $\text{H}^{+1} - \text{N}^{0} \rightarrow \text{C}^{0}$).

---

## Miscellaneous Structural Examples with Peroxide Linkages

Sometimes the standard rule ($\text{O} = -2$) produces an impossible oxidation number that exceeds the element's group number! Whenever that happens, suspect a **peroxide linkage ($-\text{O}-\text{O}-$)**, where each peroxide linkage contributes **$-2$** total (or $-1$ per peroxide oxygen atom).

### Example 4: Peroxide Linkages in $\text{CrO}_5$, $\text{K}_3\text{CrO}_8$, and $\text{H}_2\text{SO}_5$

**Idea / Strategy:** Naive algebra on $\text{CrO}_5$ gives $+10$, which exceeds chromium's maximum possible oxidation state. Use the actual molecular structure to count peroxide linkages ($-2$ per $-\text{O}-\text{O}-$ pair) separately from normal oxo ($\text{O}^{2-}$) or hydroxo ($-\text{OH}$) groups.

![2D chemical structure of CrO5 showing two peroxide linkages and one Cr=O double bond](assets/cro5-2d.webp)
*Figure: Structure of CrO5 showing two peroxide (-O-O-) linkages and one Cr=O double bond, giving chromium an oxidation state of +6.*

1. **Chromium(VI) oxide peroxide ($\text{CrO}_5$):**
   In the butterfly-like structure of $\text{CrO}_5$, chromium is bonded to **two peroxide linkages** and **one $\text{Cr}=\text{O}$ double bond**. Each peroxide linkage contributes $-2$, and the double-bonded oxygen contributes $-2$. Let the oxidation number of $\text{Cr}$ be $x$:

$$
x + 2(-2) + (-2) = 0 \implies x - 6 = 0 \implies x = +6
$$

2. **Potassium peroxochromate ($\text{K}_3\text{CrO}_8$, containing $\text{CrO}_8^{3-}$):**
   In the $\text{CrO}_8^{3-}$ ion, there are **four peroxide linkages** around chromium, each contributing $-2$, and the net charge on the ion is $-3$. Let the oxidation number of $\text{Cr}$ be $x$:

$$
x + 4(-2) = -3 \implies x - 8 = -3 \implies x = +5
$$

3. **Peroxymonosulfuric acid ($\text{H}_2\text{SO}_5$):**
   From its structure ($\text{H}-\text{O}-\text{O}-\text{S}(=\text{O})_2-\text{OH}$), there is **one peroxide linkage** (contributing $-2$), **two $\text{S}=\text{O}$ double bonds** (contributing $-2$ each), and **one $-\text{OH}$ group** (where $\text{O} = -2$ and $\text{H} = +1$), along with the $\text{H}$ attached to the peroxide linkage ($+1$). Let the oxidation number of $\text{S}$ be $x$:

$$
(+1) + (-2) + x + 2(-2) + (-2) + (+1) = 0 \implies x + 2 - 8 = 0 \implies x = +6
$$

---

## Fractional Oxidation States and Their Structural Paradoxes

You will often calculate a fractional oxidation state using the standard algebraic formula. A fractional value does **not** mean an atom carries a fraction of an electron; instead, it is the **average oxidation state** of atoms of the same element sitting in different bonding environments within the structure.

### Superoxides and Mixed Oxides

- **Alkali metal superoxides ($\text{KO}_2$, $\text{RbO}_2$):** Since the alkali metal is $+1$, the two oxygen atoms share $-1$, giving each oxygen atom an oxidation state of **$-1/2$**.
- **Magnetite ($\text{Fe}_3\text{O}_4$):** Algebra gives $3x + 4(-2) = 0 \implies x = +8/3$. This occurs because $\text{Fe}_3\text{O}_4$ is a **mixed oxide** composed of $\text{FeO}$ (where $\text{Fe} = +2$) and $\text{Fe}_2\text{O}_3$ (where $\text{Fe} = +3$).
- **Boron compounds:** In $\text{B}_4\text{O}_{10}$ and $\text{B}_5\text{H}_9$, the average oxidation states of boron are **$+2.5$** and **$+1.8$**, respectively.

### Example 5: Resolving Structural Paradoxes in $\text{C}_3\text{O}_2$, $\text{Br}_3\text{O}_8$, and $\text{S}_4\text{O}_6^{2-}$

**Idea / Strategy:** Compare the algebraic average oxidation state with the individual oxidation states obtained by inspecting the symmetry and bonding of the central versus terminal atoms.

![2D structure of the tetrathionate ion S4O6^2-](assets/tetrathionate-ion-2d.webp)
*Figure: Structure of the tetrathionate ion (S4O6^2-), showing terminal sulfur atoms (+5) and central sulfur atoms (0) that average to +2.5.*

![2D linear structure of carbon suboxide C3O2](assets/carbon-suboxide.webp)
*Figure: Linear structure of carbon suboxide (C3O2), where terminal carbons have oxidation state +2 and the central carbon has oxidation state 0.*

1. **Carbon suboxide ($\text{C}_3\text{O}_2$):**
   Algebraic average: $3x + 2(-2) = 0 \implies x = +4/3$.
   Structurally, the molecule is linear: $\text{O}=\text{C}=\text{C}^*=\text{C}=\text{O}$.
   - Each **terminal carbon** is double-bonded to one oxygen ($+2$) and one carbon ($0$), giving **$+2$**.
   - The **middle carbon ($\text{C}^*$)** is bonded only to two identical carbon atoms, giving **$0$**.
   - Average: $\frac{+2 + 0 + 2}{3} = +\frac{4}{3}$.

2. **Tribromooctaoxide ($\text{Br}_3\text{O}_8$):**
   Algebraic average: $3x + 8(-2) = 0 \implies x = +16/3$.
   Structurally, the three bromine atoms are linked in a chain ($\text{Br}-\text{Br}^*-\text{Br}$), with each terminal bromine bonded to three oxygens and the middle bromine bonded to two oxygens.
   - Each **terminal bromine** is in the **$+6$** oxidation state.
   - The **middle bromine ($\text{Br}^*$)** is in the **$+4$** oxidation state.
   - Average: $\frac{+6 + 4 + 6}{3} = +\frac{16}{3}$.

3. **Tetrathionate ion ($\text{S}_4\text{O}_6^{2-}$, as in $\text{Na}_2\text{S}_4\text{O}_6$):**
   Algebraic average: $4x + 6(-2) = -2 \implies 4x = +10 \implies x = +2.5$.
   Structurally, four sulfur atoms form a chain ($-\text{O}-\text{S}-\text{S}^*-\text{S}^*-\text{S}-\text{O}^-$), where each terminal sulfur carries three oxygens and the two middle sulfurs ($\text{S}^*$) are bonded only to other sulfur atoms.
   - Each **terminal sulfur** is in the **$+5$** oxidation state.
   - Each **middle sulfur ($\text{S}^*$)** is in the **$0$** oxidation state.
   - Average: $\frac{+5 + 0 + 0 + 5}{4} = +2.5$.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
|---|---|---|
| Maximum Oxidation Number | $\text{Group Number}$ | Highest possible O.N. for a representative element (dimensionless) |
| Minimum Oxidation Number | $\text{Group Number} - 8$ | Lowest possible O.N. for a representative element (dimensionless) |
| Non-metal O.S. Span | $\text{Max O.S.} - \text{Min O.S.} = 8$ | Total range between maximum and minimum oxidation states |
| Neutral Molecule Sum Rule | $\sum (\text{O.S.}) = 0$ | Sum of all atomic oxidation states in a neutral molecule |
| Complex Ion Sum Rule | $\sum (\text{O.S.}) = q_{\text{net}}$ | Sum of all atomic oxidation states equals net ionic charge $q_{\text{net}}$ |
| Average Oxidation State | $\text{O.S.}_{\text{avg}} = \frac{\sum \text{O.S.}_{\text{individual}}}{n}$ | Mean O.S. across $n$ atoms of the same element in a species |

---

## Common Mistakes and JEE Traps

1. **Blindly using $\text{O} = -2$ for $\text{CrO}_5$ or $\text{H}_2\text{SO}_5$:**
   - **Wrong:** Setting $x + 5(-2) = 0$ in $\text{CrO}_5$ and concluding $\text{Cr} = +10$.
   - **Right:** Check the maximum group oxidation state first ($+6$ for $\text{Cr}$). Recognize the two peroxide linkages ($-2$ each) and one $\text{Cr}=\text{O}$ bond ($-2$) to get $\text{Cr} = +6$.

2. **Treating fractional oxidation states as literal charges on individual atoms:**
   - **Wrong:** Assuming each sulfur atom in $\text{Na}_2\text{S}_4\text{O}_6$ actually has a $+2.5$ charge.
   - **Right:** Recognize $+2.5$ as an **average** across four sulfur atoms whose true individual oxidation states are $+5, 0, 0, +5$.

3. **Forgetting the exception for hydrogen in metallic hydrides:**
   - **Wrong:** Assigning $\text{H} = +1$ in every compound.
   - **Right:** Hydrogen is $+1$ with non-metals, but **$-1$** in metallic hydrides.

4. **Ignoring coordinate (dative) bond direction in $\text{Na}_2\text{S}_2\text{O}_3$:**
   - **Wrong:** Assuming both sulfur atoms in $\text{Na}_2\text{S}_2\text{O}_3$ are $+2$.
   - **Right:** The central donor sulfur ($\text{S}_1$) is **$+6$** and the terminal acceptor sulfur ($\text{S}_2$) is **$-2$**; $+2$ is only their average.

---

## Quick Check (Try It Yourself)

1. What is the oxidation state of chromium in $\text{K}_3\text{CrO}_8$, and how many peroxide linkages does the $\text{CrO}_8^{3-}$ ion contain?

<details>
<summary>Show Answer & Explanation</summary>

The oxidation state of chromium is **$+5$**, and $\text{CrO}_8^{3-}$ contains **four** peroxide linkages.

Each peroxide linkage ($-\text{O}-\text{O}-$) contributes $-2$ to the sum. Setting the sum equal to the net charge $-3$:

$$
x + 4(-2) = -3 \implies x - 8 = -3 \implies x = +5
$$

</details>

2. Find the average oxidation state and the individual oxidation states of all bromine atoms in $\text{Br}_3\text{O}_8$.

<details>
<summary>Show Answer & Explanation</summary>

The average oxidation state is **$+16/3$**, while the individual oxidation states are **$+6$** for each of the two terminal bromine atoms and **$+4$** for the middle bromine atom.

Algebraically:

$$
3x + 8(-2) = 0 \implies x = +\frac{16}{3}
$$

Structurally, the two terminal $\text{Br}$ atoms are each bonded to three oxygens ($+6$), and the central $\text{Br}$ atom is bonded to two oxygens ($+4$).

</details>

3. What is the oxidation state of oxygen in $\text{OF}_2$ and in $\text{KO}_2$?

<details>
<summary>Show Answer & Explanation</summary>

In $\text{OF}_2$, oxygen has an oxidation state of **$+2$**; in $\text{KO}_2$ (potassium superoxide), oxygen has an oxidation state of **$-1/2$**.

In $\text{OF}_2$, fluorine is $-1$, so $x + 2(-1) = 0 \implies x = +2$. In $\text{KO}_2$, potassium (an alkali metal) is $+1$, so $+1 + 2x = 0 \implies x = -1/2$.

</details>

