## Introduction

When two molecules share the exact same molecular formula and the exact same bond connectivity, they can still behave like completely different substances if their atoms are locked in different spatial positions around a double bond or ring. This phenomenon is called **geometrical isomerism** (G.I.). Because restricted rotation prevents one isomer from twisting into the other at room temperature, chemists need a precise language to name each isomer unambiguously, a systematic way to count how many isomers exist for polyenes, and clear rules to predict how their physical properties differ.

Think of a double bond like a rigid wooden plank nailed with two nails at each end instead of one: you cannot spin the ends relative to each other without breaking a nail (the $\pi$ bond). If you place two heavy boxes on the same side of the plank, the plank tilts and feels crowded; if you place them on opposite sides, the load is balanced and less crowded. That simple balance-versus-crowding idea explains why *cis* and *trans* isomers differ in polarity, boiling point, crystal packing, melting point, and stability.

**Prerequisites:** You should be comfortable with basic Lewis structures, hybridization ($sp^2$ carbons in alkenes), atomic numbers and atomic masses of common elements, and the two basic conditions for geometrical isomerism (restricted rotation and two different groups at each end of the restricted bond).

---

## Nomenclature Systems for Geometrical Isomers

Chemists use three complementary naming systems depending on the type of restricted-rotation system and the substituents attached to it: **cis–trans**, **syn–anti**, and **E–Z**.

### 1. The cis–trans System

The **cis–trans** system is the classic way to name disubstituted alkenes and cyclic compounds when at least one pair of similar (or identical) groups appears on the two ends of the double bond.

![Structural comparison of cis-2-butene and trans-2-butene](assets/cis-trans-but-2-ene-svg.webp)
*Figure: cis-2-butene (methyl groups on the same side) and trans-2-butene (methyl groups on opposite sides).*

- **cis isomer:** Similar groups are on the **same side** of the restricted bond.
- **trans isomer:** Similar groups are on **opposite (different) sides** of the restricted bond.

For example, in 2-butene ($\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_3$), when both $-\text{CH}_3$ groups are on the same side (and both $-\text{H}$ atoms are on the other side), it is **cis-2-butene**. When the $-\text{CH}_3$ groups are on opposite sides, it is **trans-2-butene**. Similarly, even if the other two groups are different such as $C(a)(x)=C(a)(y)$ we can still call it *cis* when the two $a$ groups are on the same side, and *trans* when they are on opposite sides.

**Limitation:** When all four groups attached to the double bond are different (for example, $\text{Br}(\text{Cl})\text{C}=\text{C}(\text{F})(\text{I})$), there is no pair of identical groups to compare, so the *cis–trans* system fails.

### 2. The syn–anti System

For compounds containing $\text{C}=\text{N}$ double bonds (such as **aldoximes**) and $\text{N}=\text{N}$ double bonds (such as **azo compounds**), the **syn–anti** nomenclature is traditionally used.

![Structural comparison of syn and anti oxime isomers](assets/syn-anti-oxime-svg.webp)
*Figure: syn and anti geometrical isomers across a C=N double bond in an oxime.*

- **Acetaldoxime** ($\text{CH}_3-\text{CH}=\text{N}-\text{OH}$): When $-\text{H}$ (on carbon) and $-\text{OH}$ (on nitrogen) are on the **same side** of the $\text{C}=\text{N}$ bond, it is **syn-acetaldoxime**. When $-\text{H}$ and $-\text{OH}$ are on **opposite sides**, it is **anti-acetaldoxime**.
- **Benzaldoxime** ($\text{Ph}-\text{CH}=\text{N}-\text{OH}$): Just like acetaldoxime, when $-\text{H}$ and $-\text{OH}$ are on the **same side**, it is **syn-benzaldoxime**; when they are on **opposite sides**, it is **anti-benzaldoxime**.
- **Azobenzene** ($\text{Ph}-\text{N}=\text{N}-\text{Ph}$): When the two phenyl ($-\text{Ph}$) groups are on the **same side** of the $-\text{N}=\text{N}-$ bond, it is **syn-azobenzene**. When the two $-\text{Ph}$ groups are on **opposite sides**, it is **anti-azobenzene**.

### 3. The E–Z System

To handle *any* double bond especially trisubstituted and tetrasubstituted alkenes where *cis–trans* fails chemists use the universal **E–Z system**, based on German words:

![Diagram showing E (opposite) and Z (same side) priority groups across a carbon-carbon double bond](assets/e-z-notation-alkenes-svg.webp)
*Figure: E (Entgegen, high-priority groups on opposite sides) and Z (Zusammen, high-priority groups on the same side) notation in alkenes.*

- **E (Entgegen = opposite):** The two **high-priority (HP)** groups (one from each end of the double bond) are on **opposite sides**.
- **Z (Zussamen = same):** The two **high-priority (HP)** groups are on the **same side**.

```mermaid
flowchart TD
    A["Restricted rotation system"] --> B{"Are there similar groups on both ends?"}
    B -- "Yes (alkene / ring)" --> C["cis-trans system"]
    B -- "Yes (oxime / azo)" --> D["syn-anti system"]
    B -- "No (all 4 groups different) or universal naming" --> E["E-Z system using CIP priority rules"]
```

---

## Cahn–Ingold–Prelog (CIP) Priority Rules

To assign **E** or **Z**, we must rank the two substituents at each end of the double bond as **High Priority (HP)** and **Low Priority (LP)** using the six **Cahn–Ingold–Prelog (CIP)** sequence rules.

### Rule 1: Atomic Number

Priority is directly proportional to the **atomic number** ($Z$) of the atom directly attached to the restricted rotatory system:

$$
\text{Priority} \propto \text{Atomic Number } (Z)
$$

For example, in $\text{F}(\text{Cl})\text{C}=\text{C}(\text{Br})(\text{I})$:
- On the left carbon: $\text{Cl}$ ($Z = 17$) has higher priority than $\text{F}$ ($Z = 9$).
- On the right carbon: $\text{I}$ ($Z = 53$) has higher priority than $\text{Br}$ ($Z = 35$).

**Special case   Lone Pair (LP):** When a nitrogen atom is part of the double bond (as in imines or oximes), it carries a lone pair of electrons. A **lone pair (LP)** is treated as having **atomic number $0$**, so it always has the **lowest priority** (even lower than hydrogen, $Z = 1$).

### Rule 2: Atomic Weight (Isotopes)

When two directly attached atoms are **isotopes** of the same element (same atomic number), priority is directly proportional to **atomic weight** (mass number):

$$
\text{Priority} \propto \text{Atomic Weight}
$$

For example, between deuterium ($\text{D}$, mass $2$) and hydrogen ($\text{H}$, mass $1$), $\text{D} > \text{H}$. Between $^{13}\text{C}$ and $^{12}\text{C}$, $^{13}\text{C} > {}^{12}\text{C}$.

### Rule 3: Moving to the Next Atom

If Rule 1 fails at the first directly attached atom (a tie in atomic number), move outward to the **atoms attached to it**, list them in decreasing order of atomic number, and compare atom by atom at the **first point of difference**.

For example, compare $-\text{CH}_2\text{Cl}$ and $-\text{CH}_2\text{CH}_2\text{I}$:
- Both attach through a carbon atom ($Z = 6$).
- The carbon in $-\text{CH}_2\text{Cl}$ is bonded to $(\text{Cl}, \text{H}, \text{H})$.
- The carbon in $-\text{CH}_2\text{CH}_2\text{I}$ is bonded to $(\text{C}, \text{H}, \text{H})$.
- Comparing the highest-ranking atom in each list: $\text{Cl}$ ($Z = 17$) beats $\text{C}$ ($Z = 6$). Therefore, $-\text{CH}_2\text{Cl} > -\text{CH}_2\text{CH}_2\text{I}$ (you do *not* move further to $\text{I}$ because the tie was already broken at the first point of difference).

### Rule 4: Multiple Bonds (Dummy / Duplicate Atoms)

If a directly attached group contains a **double or triple bond**, expand it by replacing the $\pi$ bond(s) with **duplicate (dummy) atoms** bonded to each atom of the multiple bond:

- $-\text{CH}=\text{CH}_2$ expands to $-\text{CH}(\text{C})-\text{CH}_2(\text{C})$, so the first carbon is bonded to $(\text{C}, \text{C}, \text{H})$.
- $-\text{C}\equiv\text{CH}$ expands to $-\text{C}(\text{C})_2-\text{CH}(\text{C})_2$, so the first carbon is bonded to $(\text{C}, \text{C}, \text{C})$.
- $-\text{CH}=\text{O}$ (aldehyde) expands so the carbon is bonded to $(\text{O}, \text{O}, \text{H})$.
- $-\text{C}\equiv\text{N}$ (nitrile) expands so the carbon is bonded to $(\text{N}, \text{N}, \text{N})$.

Thus, comparing $-\text{C}\equiv\text{CH}$ versus $-\text{CH}=\text{CH}_2$: $(\text{C}, \text{C}, \text{C}) > (\text{C}, \text{C}, \text{H})$, so $-\text{C}\equiv\text{CH}$ has higher priority.

### Rule 5: Original vs. Converted Multiple Bond

If, after expanding a multiple bond with dummy atoms, the resulting connectivity becomes **identical** to an original single-bonded group, **higher priority is given to the original (real) group** over the converted one.

### Rule 6: Stereochemical Descriptor Priority

When two substituent branches are constitutionally identical and differ only in their stereochemical configuration, priority follows this fixed hierarchy:

- **cis $>$ trans**
- **Z $>$ E**
- **R $>$ S**

For instance, if a central $\text{C}=\text{C}$ double bond has a $(Z)$-alkenyl branch and an $(E)$-alkenyl branch on the same carbon, the $(Z)$-branch is **HP** and the $(E)$-branch is **LP**.

---

## Worked Examples: E–Z Assignment

### Example 1: Isotopes and Alkyl Chains

Assign the **E** or **Z** configuration to the alkene $\text{H}(\text{D})\text{C}=\text{C}(\text{CH}_3)(\text{CH}_2\text{CH}_3)$, where $\text{H}$ and $\text{CH}_3$ are on the top side, and $\text{D}$ and $\text{CH}_2\text{CH}_3$ are on the bottom side.

**Idea / Strategy:** Rank the two groups on each carbon independently using CIP Rules 1–3, then check whether the two HP groups lie on the same side (**Z**) or opposite sides (**E**).

1. **Left carbon** (attached to $\text{H}$ and $\text{D}$): Both are isotopes of hydrogen ($Z = 1$). By **Rule 2** (atomic weight), $\text{D}$ (mass $2$) $>$ $\text{H}$ (mass $1$). So $\text{D}$ is **HP** (bottom) and $\text{H}$ is **LP** (top).
2. **Right carbon** (attached to $-\text{CH}_3$ and $-\text{CH}_2\text{CH}_3$): Both attach via carbon ($Z = 6$). By **Rule 3**, $-\text{CH}_3$ has $(\text{H}, \text{H}, \text{H})$ while $-\text{CH}_2\text{CH}_3$ has $(\text{C}, \text{H}, \text{H})$. Since $\text{C} > \text{H}$, $-\text{CH}_2\text{CH}_3$ is **HP** (bottom) and $-\text{CH}_3$ is **LP** (top).
3. **Compare positions:** Both **HP** groups ($\text{D}$ and $-\text{CH}_2\text{CH}_3$) are on the **same side** (bottom). Therefore, the configuration is **Z**.

### Example 2: Comparing $-\text{CH}_2\text{Cl}$ and $-\text{CH}_3$

Assign the **E** or **Z** configuration to $\text{CH}_3(\text{CH}_2\text{CH}_3)\text{C}=\text{C}(\text{CH}_3)(\text{CH}_2\text{Cl})$, where $-\text{CH}_3$ and $-\text{CH}_3$ are on the top side, while $-\text{CH}_2\text{CH}_3$ and $-\text{CH}_2\text{Cl}$ are on the bottom side. (Wait: let us also check the case where $-\text{CH}_3$ is top-left, $-\text{CH}_2\text{CH}_3$ is bottom-left, $-\text{CH}_2\text{Cl}$ is top-right, and $-\text{CH}_3$ is bottom-right.)

**Idea / Strategy:** Apply Rule 3 to break carbon–carbon ties at the first point of difference.

1. **Left carbon:** $-\text{CH}_2\text{CH}_3$ $[\text{C}, \text{H}, \text{H}]$ $>$ $-\text{CH}_3$ $[\text{H}, \text{H}, \text{H}]$. Thus $-\text{CH}_2\text{CH}_3$ is **HP** (bottom) and $-\text{CH}_3$ is **LP** (top).
2. **Right carbon:** $-\text{CH}_2\text{Cl}$ $[\text{Cl}, \text{H}, \text{H}]$ $>$ $-\text{CH}_3$ $[\text{H}, \text{H}, \text{H}]$. Thus $-\text{CH}_2\text{Cl}$ is **HP** (top) and $-\text{CH}_3$ is **LP** (bottom).
3. **Compare positions:** The two **HP** groups ($-\text{CH}_2\text{CH}_3$ on bottom-left and $-\text{CH}_2\text{Cl}$ on top-right) are on **opposite sides**. Therefore, the configuration is **E**.

### Example 3: E–Z Assignment with a Lone Pair

Assign the **E** or **Z** configuration to an oxime or imine where the $\text{C}=\text{N}$ double bond has $-\text{H}$ (top) and $-\text{COOH}$ (bottom) on carbon, and $-\text{OH}$ (top) and a lone pair $[\text{LP}]$ (bottom) on nitrogen.

**Idea / Strategy:** Treat the lone pair $[\text{LP}]$ on nitrogen as an atom of atomic number $0$, and expand $-\text{COOH}$ using Rule 4.

1. **Carbon end** (attached to $-\text{H}$ and $-\text{COOH}$): Carbon ($Z = 6$) beats hydrogen ($Z = 1$) by **Rule 1** (and $-\text{COOH}$ expands to $[\text{O}, \text{O}, \text{O}]$). Thus $-\text{COOH}$ is **HP** (bottom) and $-\text{H}$ is **LP** (top).
2. **Nitrogen end** (attached to $-\text{OH}$ and $[\text{LP}]$): Oxygen ($Z = 8$) beats the lone pair ($Z = 0$). Thus $-\text{OH}$ is **HP** (top) and $[\text{LP}]$ is **LP** (bottom).
3. **Compare positions:** The two **HP** groups ($-\text{COOH}$ on bottom-left and $-\text{OH}$ on top-right) are on **opposite sides**. Therefore, the configuration is **E**.

---

## Counting Geometrical Isomers

When a molecule has multiple units capable of showing geometrical isomerism (such as $n$ double bonds that each satisfy the G.I. conditions) and **optical isomerism is absent**, we can calculate the total number of geometrical isomers directly using the symmetry of the molecule.

Let $n$ be the number of units (double bonds or stereogenic centers) that can show geometrical isomerism.

### Case I: Unsymmetrical Compounds

If the two ends of the molecule are different (the molecule is **unsymmetrical**), each of the $n$ units independently has $2$ possible configurations (*cis*/*trans* or *E*/*Z*). By the fundamental counting principle:

$$
\text{Number of Geometrical Isomers} = 2^n
$$

### Case II: Symmetrical Compounds

If the two ends of the molecule are identical (the molecule is **symmetrical**), certain combinations become identical when flipped end-to-end, reducing the count. The total number of geometrical isomers is:

$$
\text{Number of Geometrical Isomers} = 2^{n-1} + 2^{p-1}
$$

where $p$ depends on whether $n$ is even or odd:

- For **even $n$**: $p = \frac{n}{2}$
- For **odd $n$**: $p = \frac{n + 1}{2}$

### Example 4: Counting G.I. in Unsymmetrical and Symmetrical Polyenes

Calculate the number of geometrical isomers (assuming no optical isomerism) for:
(a) An unsymmetrical triene with $n = 3$ G.I.-active double bonds.
(b) A symmetrical diene with $n = 2$ G.I.-active double bonds.
(c) A symmetrical triene with $n = 3$ G.I.-active double bonds.

**Idea / Strategy:** First identify whether the compound is unsymmetrical or symmetrical, then apply $2^n$ (unsymmetrical) or $2^{n-1} + 2^{p-1}$ (symmetrical) with the correct $p$ for even or odd $n$.

1. **Part (a)   Unsymmetrical, $n = 3$:**
   

$$
\text{GI} = 2^n = 2^3 = 8
$$

2. **Part (b)   Symmetrical, $n = 2$ (even):**
   Since $n$ is even, $p = \frac{n}{2} = \frac{2}{2} = 1$.
   

$$
\text{GI} = 2^{2-1} + 2^{1-1} = 2^1 + 2^0 = 2 + 1 = 3
$$

3. **Part (c)   Symmetrical, $n = 3$ (odd):**
   Since $n$ is odd, $p = \frac{n+1}{2} = \frac{3+1}{2} = 2$.
   

$$
\text{GI} = 2^{3-1} + 2^{2-1} = 2^2 + 2^1 = 4 + 2 = 6
$$

---

## Physical Properties of cis–trans Isomers

Because *cis* and *trans* isomers place identical groups on the same side versus opposite sides, their molecular polarity, symmetry, and steric crowding differ significantly. Here is how those structural differences govern five key physical properties:

| S.No. | Physical Property | Comparison | Remarks |
| :--- | :--- | :--- | :--- |
| 1 | Dipole moment ($\mu$) | $\text{cis} > \text{trans}$ | The *cis* isomer has a net resultant of bond dipoles, whereas in the *trans* isomer the bond dipoles cancel out (for example, *cis*-2-butene has $\mu \neq 0$, while *trans*-2-butene has $\mu = 0$). |
| 2 | Boiling point | $\text{cis} > \text{trans}$ | Molecules with higher dipole moment have higher boiling points due to stronger intermolecular forces of attraction. |
| 3 | Solubility (in $\text{H}_2\text{O}$) | $\text{cis} > \text{trans}$ | More polar molecules interact more favorably with polar water molecules and are therefore more soluble in $\text{H}_2\text{O}$. |
| 4 | Melting point | $\text{trans} > \text{cis}$ | More symmetric isomers have higher melting points because they pack better into a crystalline lattice, and *trans* isomers are more symmetric than *cis*. |
| 5 | Stability | $\text{trans} > \text{cis}$ | Molecules with greater van der Waals strain are less stable; in the *cis* isomer, bulky groups are closer together, creating larger van der Waals strain. |

**Important nuance on dipole moment:** While $\mu = 0$ for symmetrical *trans* alkenes like *trans*-2-butene, if the two ends have different groups (for example, *trans*-2-pentene or $\text{CH}_3(\text{H})\text{C}=\text{C}(\text{H})(\text{Cl})$), the individual bond dipoles do not completely cancel, so $\mu \neq 0$ even for the *trans* isomer.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Conditions |
| :--- | :--- | :--- |
| CIP Rule 1 | $\text{Priority} \propto Z$ | Higher atomic number of directly attached atom wins; lone pair has $Z = 0$ |
| CIP Rule 2 | $\text{Priority} \propto \text{Atomic Weight}$ | Used when directly attached atoms are isotopes (e.g., $\text{D} > \text{H}$) |
| CIP Rule 6 | $\text{cis} > \text{trans}$, $\text{Z} > \text{E}$, $\text{R} > \text{S}$ | Priority among stereochemically distinct identical groups |
| G.I. count (unsymmetrical) | $2^n$ | $n$ = number of G.I.-active units (no optical isomerism) |
| G.I. count (symmetrical, even $n$) | $2^{n-1} + 2^{p-1}$ with $p = \frac{n}{2}$ | Symmetrical ends, even $n$ (no optical isomerism) |
| G.I. count (symmetrical, odd $n$) | $2^{n-1} + 2^{p-1}$ with $p = \frac{n+1}{2}$ | Symmetrical ends, odd $n$ (no optical isomerism) |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming *cis* always means *Z* and *trans* always means *E*.
   **Right:** *cis–trans* compares **similar** groups, whereas *E–Z* compares **CIP high-priority** groups. Always determine CIP priorities independently; a *trans* alkene can be *Z* (or *E*) depending on the substituents.

2. **Wrong:** Summing the atomic numbers of all atoms in a substituent chain in Rule 3 (e.g., thinking $-\text{CH}_2\text{CH}_2\text{I}$ beats $-\text{CH}_2\text{Cl}$ because $\text{I}$ has $Z = 53$).
   **Right:** Compare atom-by-atom outward from the double bond and stop at the **first point of difference**. At the first carbon, $-\text{CH}_2\text{Cl}$ has $(\text{Cl}, \text{H}, \text{H})$ while $-\text{CH}_2\text{CH}_2\text{I}$ has $(\text{C}, \text{H}, \text{H})$, so $\text{Cl}$ ($Z = 17$) beats $\text{C}$ ($Z = 6$) immediately.

3. **Wrong:** Thinking *cis* isomers have higher melting points than *trans* isomers because *cis* has a higher boiling point.
   **Right:** Boiling point depends on dipole–dipole attraction ($\text{cis} > \text{trans}$), whereas **melting point** depends on crystal lattice packing symmetry, so **$\text{trans} > \text{cis}$**.

4. **Wrong:** Using $p = \frac{n}{2}$ for odd $n$ in symmetrical polyenes.
   **Right:** For odd $n$, $p = \frac{n+1}{2}$ (an integer), so for $n = 3$, $p = 2$ and $\text{GI} = 2^2 + 2^1 = 6$.

---

## Quick Check (Try It Yourself)

1. Assign **E** or **Z** to a $\text{C}=\text{C}$ double bond where the left carbon is bonded to $-\text{CH}=\text{CH}_2$ (top) and $-\text{C}\equiv\text{CH}$ (bottom), and the right carbon is bonded to $-\text{D}$ (top) and $-\text{H}$ (bottom).

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **E**

By CIP Rule 4, $-\text{C}\equiv\text{CH}$ expands to a carbon bonded to $(\text{C}, \text{C}, \text{C})$, whereas $-\text{CH}=\text{CH}_2$ expands to a carbon bonded to $(\text{C}, \text{C}, \text{H})$. Thus $-\text{C}\equiv\text{CH}$ is **HP** (bottom-left). On the right carbon, by Rule 2, $\text{D}$ (mass $2$) $>$ $\text{H}$ (mass $1$), so $\text{D}$ is **HP** (top-right). Because the two HP groups are on opposite sides, the configuration is **E**.

</details>

2. How many geometrical isomers are possible for a symmetrical tetraene ($n = 4$) that shows no optical isomerism?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $10$

Since the compound is symmetrical and $n = 4$ is even, we have:

$$p = \frac{n}{2} = \frac{4}{2} = 2$$

$$\text{GI} = 2^{4-1} + 2^{2-1} = 2^3 + 2^1 = 8 + 2 = 10$$

</details>

3. Between *cis*-2-butene and *trans*-2-butene, which isomer has (a) the higher boiling point and (b) the higher melting point? Briefly state why.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** (a) *cis*-2-butene has the higher boiling point; (b) *trans*-2-butene has the higher melting point.

- **Boiling point ($\text{cis} > \text{trans}$):** *cis*-2-butene has a net dipole moment ($\mu \neq 0$), leading to stronger intermolecular attractions than *trans*-2-butene ($\mu = 0$).
- **Melting point ($\text{trans} > \text{cis}$):** *trans*-2-butene is more symmetrical, allowing better packing in the crystalline lattice.

</details>

