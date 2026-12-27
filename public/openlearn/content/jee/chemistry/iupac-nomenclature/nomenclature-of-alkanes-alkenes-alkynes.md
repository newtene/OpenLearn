## Introduction

Imagine trying to give someone directions to a house in a city where every street has three different nicknames and no house numbers. You would get lost almost immediately. In organic chemistry, millions of carbon compounds exist, and early chemists used common names based on where a substance came from. As the number of known molecules exploded, that system broke down.

The International Union of Pure and Applied Chemistry (**IUPAC**) created a universal, step-by-step naming system so that any chemist anywhere in the world can read a single name and draw the exact same molecular structure and vice versa. Think of an IUPAC name like a **postal address**: the parent chain is the main street, the locant numbers are the house numbers, and the substituents are the specific features at each address.

Before diving in, make sure you are comfortable with:
- Carbon's valency of $4$ (each carbon atom forms four covalent bonds).
- Condensed structural formulas (such as $\text{CH}_3\text{CH}_2\text{CH}_3$) and bond-line (zig-zag) representations where line junctions and terminals represent carbon atoms.

## Building Blocks of an IUPAC Name

Every systematic IUPAC name for a hydrocarbon is assembled from a **word root** and a **primary suffix** (with prefixes added for branches or rings, and a secondary suffix if functional groups are present). Before naming any specific molecule, you need to know the core vocabulary for chain lengths and bond saturation.

The **word root** tells you how many carbon atoms are in the longest continuous parent chain.

| Number of Carbons | Word Root | Number of Carbons | Word Root |
| :--- | :--- | :--- | :--- |
| $1$ | Meth | $8$ | Oct |
| $2$ | Eth | $9$ | Non |
| $3$ | Prop | $10$ | Dec |
| $4$ | But | $11$ | Undec |
| $5$ | Pent | $12$ | Dodec |
| $6$ | Hex | $13$ | Tridec |
| $7$ | Hept |   |   |

The **primary suffix** is attached directly after the word root to show whether the carbon chain is saturated (only single bonds) or unsaturated (contains double or triple bonds). If more than one double or triple bond is present, numerical prefixes such as *di* (two), *tri* (three), or *tetra* (four) are placed before the suffix.

| Type of Carbon Chain | Primary Suffix | General Name |
| :--- | :--- | :--- |
| Saturated (all $\text{C}-\text{C}$ single bonds) | -ane | Alkane |
| Unsaturated with one $\text{C}=\text{C}$ double bond | -ene | Alkene |
| Unsaturated with one $\text{C}\equiv\text{C}$ triple bond | -yne | Alkyne |
| Unsaturated with two $\text{C}=\text{C}$ double bonds | -diene | Alkadiene |
| Unsaturated with two $\text{C}\equiv\text{C}$ triple bonds | -diyne | Alkadiyne |

## IUPAC Rules for Alkanes

Alkanes are saturated hydrocarbons containing only single carbon-carbon bonds. Naming a branched alkane follows a strict, logical sequence of four rules.

![Schematic illustrating longest carbon chain selection and numbering in an alkane](assets/iupac-alkane-numbering.webp)
*Figure: Identifying the longest continuous carbon chain and numbering it to give substituents the lowest locants.*

```mermaid
flowchart TD
    A["1. Find longest continuous carbon chain"] --> B{"Tie in chain length?"}
    B -- Yes --> C["Pick chain with MORE substituents"]
    B -- No --> D["2. Number from end giving lowest locants"]
    C --> D
    D --> E["3. Name substituents; use di/tri or bis/tris"]
    E --> F["4. List alphabetically (ignore di, tri, tetra)"]
```

### Rule 1: Longest Continuous Carbon Chain and Tie-Breaker

First, identify the **longest continuous chain of carbon atoms** in the molecule. This chain does not have to be drawn in a straight horizontal line it can bend up, down, or sideways as long as the carbon atoms are connected continuously without lifting your pencil.

What happens if two different paths give the exact same maximum length? **Tie-breaker rule:** When chains of equal lengths compete for selection, choose the chain that has the **greater number of substituents (side chains)**.

Consider a molecule with a $7$-carbon parent chain competing in two ways:
- **Path A (Correct):** Tracing the $7$-carbon chain along $\text{CH}_3\text{-CH}_2\text{-CH(CH}_3\text{)-CH(CH}_2\text{CH}_3\text{)-CH(CH}_2\text{CH}_2\text{CH}_3\text{)}\dots$? Specifically, when the $7$-carbon backbone is chosen so that a methyl group ($-\text{CH}_3$), an ethyl group ($-\text{C}_2\text{H}_5$), and a propyl group ($-\text{CH}_2\text{CH}_2\text{CH}_3$) branch off it, there are **$3$ side chains**.
- **Path B (Incorrect):** Tracing an alternative $7$-carbon path through the ethyl branch instead leaves the remaining carbons grouped into only **$2$ side chains**.

Because $3$ substituents beat $2$ substituents, the $7$-carbon chain with $3$ side chains is selected as the parent chain (**heptane**).

### Rule 2: Lowest Locant Numbering Rule

Once you have selected the parent chain, number its carbon atoms consecutively from one end to the other so that the attached substituents receive the **lowest possible numbers (locants)**.

In the $7$-carbon example above:
- Numbering from the end closest to the methyl and ethyl branches places the three substituents at positions **$2, 3, 4$**.
- Numbering from the opposite end places them at positions **$4, 5, 6$**.

Comparing the two sets, $(2, 3, 4)$ is lower than $(4, 5, 6)$, so we lock in the $(2, 3, 4)$ numbering.

### Rule 3: Alphabetical Order and Multiplicative Prefixes

Each alkyl substituent is named according to the number of carbons it contains (methyl for $-\text{CH}_3$, ethyl for $-\text{C}_2\text{H}_5$, propyl for $-\text{CH}_2\text{CH}_2\text{CH}_3$) and preceded by its locant number.

If the same substituent appears more than once, combine them using the multiplicative prefixes **di** (two), **tri** (three), **tetra** (four), etc., and list all of their locants.

When assembling the final name:
1. List substituents in **alphabetical order** just before the parent name.
2. **Ignore** multiplicative prefixes (*di*, *tri*, *tetra*) when deciding alphabetical order compare *ethyl*, *methyl*, and *propyl* directly.
3. Separate numbers from each other with **commas** ($,$).
4. Separate numbers from words with **hyphens** ($-$).
5. Write the entire name as a **single word** with no spaces.

### Example 1: Naming a Multi-Substituted Alkane (3-Ethyl-2,3-dimethyl-4-propylheptane)

**Idea / Strategy:** Select the longest chain with the maximum number of substituents, number to give the lowest locants, group identical substituents with *di*, and alphabetize by root substituent name.

1. **Longest chain:** The longest continuous chain with the maximum number of side chains has $7$ carbons, so the word root is **hept** and the parent name is **heptane**.
2. **Numbering:** Numbering from the end that gives the lowest locants places substituents at carbons $2, 3,$ and $4$ (rather than $4, 5,$ and $6$).
3. **Identify substituents:** Carbon $2$ has a methyl group ($-\text{CH}_3$), carbon $3$ has both a methyl group ($-\text{CH}_3$) and an ethyl group ($-\text{C}_2\text{H}_5$), and carbon $4$ has a propyl group ($-\text{CH}_2\text{CH}_2\text{CH}_3$).
4. **Combine identical groups:** Two methyl groups at carbons $2$ and $3$ become **2,3-dimethyl**.
5. **Alphabetize (ignoring *di*):** Compare **e**thyl, **m**ethyl, and **p**ropyl. Ethyl comes first, methyl second, and propyl third.
6. **Assemble as one word:** **3-ethyl-2,3-dimethyl-4-propylheptane**.

### Rule 4: Complex Substituent Prefixes (bis, tris, tetrakis)

Sometimes a substituent attached to the main chain is itself branched this is called a **complex substituent** (for example, a $1,1$-dimethylethyl group). If the same complex substituent appears more than once in a molecule, using *di*, *tri*, or *tetra* would be confusing because the complex substituent's own name might already contain *di* or *tri*.

To avoid confusion, replace *di*, *tri*, *tetra* with **bis** (two), **tris** (three), and **tetrakis** (four), and enclose the complex substituent's name in parentheses.

### Example 2: Complex Substituents (4,6-bis-(1,1-dimethylethyl)decane)

**Idea / Strategy:** Identify the longest chain, locate the identical branched (complex) substituents, and use *bis* with parentheses.

1. **Longest chain:** The main continuous chain has $10$ carbons, giving the parent name **decane**.
2. **Numbering:** Numbering along the $10$-carbon chain places the two identical branched substituents at carbons **$4$** and **$6$**.
3. **Name the complex substituent:** Each substituent at C4 and C6 is a $2$-carbon ethyl chain carrying two methyl groups on its first carbon (the carbon attached to the main chain), so it is named **1,1-dimethylethyl**.
4. **Apply the complex prefix:** Because there are two identical `1,1-dimethylethyl` groups, use **bis** instead of *di*.
5. **Assemble the name:** **4,6-bis-(1,1-dimethylethyl)decane**.

## IUPAC Rules for Alkenes and Alkynes

Alkenes contain at least one carbon-carbon double bond ($\text{C}=\text{C}$), and alkynes contain at least one carbon-carbon triple bond ($\text{C}\equiv\text{C}$). Because multiple bonds define the reactive character of these molecules, they take priority over simple alkyl branches during both chain selection and numbering.

![Schematic illustrating IUPAC nomenclature of alkenes with double bond numbering](assets/iupac-alkene-nomenclature.webp)
*Figure: Selecting and numbering the longest carbon chain containing a carbon-carbon double bond.*

### Selecting the Chain and Numbering Multiple Bonds

1. **Chain selection:** Select the longest continuous carbon chain that **contains the carbon-carbon double or triple bond**. Note that this need not be the longest chain in the molecule as a whole! If a longer chain exists that excludes the multiple bond, you must still pick the chain containing the multiple bond.
2. **Numbering:** Number the selected parent chain from the end that gives the **lowest possible locant** to the doubly or triply bonded carbon atom. Indicate the position of the multiple bond using the **smaller** of the two numbers assigned to the carbons of that bond (placed just before `-ene` or `-yne`).

### Numbering Alkenes, Alkynes, and Alkenynes

What if a single hydrocarbon contains **both** a double bond and a triple bond?
- Such a compound is always named as an **alkenyne** (ending in `-en-yne`, never `-yn-ene`).
- Number the chain so that the double and triple bonds together get the **lowest possible set of locants**.
- **Tie-breaker:** If numbering from either end gives the **exact same set of locants** for the multiple bonds, give preference (the lower number) to the **double bond** over the triple bond.

![Schematic illustrating IUPAC nomenclature of alkynes with triple bonds](assets/iupac-alkyne-nomenclature.webp)
*Figure: Examples of IUPAC alkyne naming with the -yne primary suffix.*

### Example 3: Double vs. Triple Bond Tie-Breaker (pent-1-en-4-yne)

**Idea / Strategy:** Compare the locant sets from both ends for $\text{HC}\equiv\text{C}-\text{CH}_2-\text{CH}=\text{CH}_2$; when they tie, prioritize the double bond.

1. **Parent chain:** The continuous chain containing both multiple bonds has $5$ carbons, so the word root is **pent** and the class is an **alkenyne**.
2. **Test numbering from left to right:** $\overset{1}{\text{H}}\text{C}\equiv\overset{2}{\text{C}}-\overset{3}{\text{CH}}_2-\overset{4}{\text{CH}}=\overset{5}{\text{CH}}_2$ gives multiple bonds at positions **$1$** and **$4$**.
3. **Test numbering from right to left:** $\overset{5}{\text{H}}\text{C}\equiv\overset{4}{\text{C}}-\overset{3}{\text{CH}}_2-\overset{2}{\text{CH}}=\overset{1}{\text{CH}}_2$ also gives multiple bonds at positions **$1$** and **$4$**.
4. **Break the tie:** Since both directions give $(1, 4)$, the double bond gets priority and takes locant **$1$**, while the triple bond takes locant **$4$**.
5. **Assemble the name:** **pent-1-en-4-yne**.

### Example 4: Chain Selection with a Double Bond (3-ethyl-3-methylhex-1-ene)

**Idea / Strategy:** Ensure the longest chain includes the $\text{C}=\text{C}$ double bond, number from the double-bond end, and alphabetize the substituents.

1. **Parent chain:** Consider $\text{CH}_3\text{-CH}_2\text{-C(CH}_3\text{)(CH=CH}_2\text{)-CH}_2\text{-CH}_2\text{-CH}_3$. Tracing from the $=\text{CH}_2$ carbon through C3 and down the $3$-carbon propyl arm gives a $6$-carbon chain containing the double bond (**hexene**).
2. **Numbering:** Numbering from the $=\text{CH}_2$ end gives the double bond locant **$1$** (between C1 and C2), so the parent is **hex-1-ene**.
3. **Identify substituents:** Carbon $3$ holds both an ethyl group ($-\text{CH}_2\text{CH}_3$) and a methyl group ($-\text{CH}_3$).
4. **Alphabetize and assemble:** *Ethyl* comes before *methyl*, giving **3-ethyl-3-methylhex-1-ene**.

### Example 5: Symmetrical Alkene with Multiple Identical Branches (2,2,5,5-tetramethylhex-3-ene)

**Idea / Strategy:** Identify the chain through the central double bond, verify symmetry, and combine all four methyl substituents with *tetra*.

1. **Parent chain:** In $\text{CH}_3\text{-C(CH}_3\text{)}_2\text{-CH=CH-C(CH}_3\text{)}_2\text{-CH}_3$, the longest continuous chain containing the double bond has $6$ carbons (**hexene**).
2. **Numbering:** The double bond sits right in the middle between C3 and C4 from either end, so it gets locant **$3$** (**hex-3-ene**).
3. **Identify substituents:** Carbon $2$ has two methyl groups, and carbon $5$ has two methyl groups ($2, 2, 5, 5$ from either end).
4. **Combine and assemble:** Four identical methyl groups use the prefix **tetra**, giving **2,2,5,5-tetramethylhex-3-ene**.

## Quick Formula Summary

| Quantity / Rule | Pattern / Formula | Meaning / Convention |
| :--- | :--- | :--- |
| Alkane name | $\text{Prefix} + \text{Word Root} + \text{ane}$ | Saturated hydrocarbon; all single bonds |
| Alkene name | $\text{Prefix} + \text{Word Root} + \text{locant} + \text{ene}$ | Contains $\text{C}=\text{C}$; locant is lower C number |
| Alkyne name | $\text{Prefix} + \text{Word Root} + \text{locant} + \text{yne}$ | Contains $\text{C}\equiv\text{C}$; locant is lower C number |
| Alkenyne name | $\text{Word Root} + \text{locant-en} + \text{locant-yne}$ | Both $\text{C}=\text{C}$ and $\text{C}\equiv\text{C}$; $\text{C}=\text{C}$ wins ties |
| Simple multipliers | $\text{di}, \text{tri}, \text{tetra}$ | $2, 3, 4$ identical simple substituents (ignored in alphabetizing) |
| Complex multipliers | $\text{bis}, \text{tris}, \text{tetrakis}$ | $2, 3, 4$ identical complex (branched) substituents |
| Punctuation | Commas between numbers; hyphens between number and word | Single-word name with no spaces |

## Common Mistakes and JEE Traps

1. **Trap: Picking a straight horizontal chain instead of a bent longest chain.**
   - *Wrong:* Assuming the horizontal line of carbons in a condensed formula is always the parent chain.
   - *Right:* Trace every continuous path, including bends, and if two paths tie in length, pick the one with **more substituents**.

2. **Trap: Alphabetizing using multiplicative prefixes (*di*, *tri*, *tetra*).**
   - *Wrong:* Writing `2,3-dimethyl-3-ethyl-4-propylheptane` because `d` comes before `e`.
   - *Right:* Ignore *di*, *tri*, and *tetra* when alphabetizing. Compare **e**thyl vs. **m**ethyl vs. **p**ropyl to get **3-ethyl-2,3-dimethyl-4-propylheptane**.

3. **Trap: Always giving the double bond locant $1$ in an alkenyne even when there is no tie.**
   - *Wrong:* Numbering $\text{CH}_3\text{-CH=CH-C}\equiv\text{CH}$ from the left so the double bond gets $2$ instead of $3$.
   - *Right:* Number from the right to get the lowest overall locant set $(1, 3)$ rather than $(2, 4)$, giving **pent-3-en-1-yne**. Only give the double bond preference when both ends yield the **exact same** locant set (as in **pent-1-en-4-yne**).

4. **Trap: Using *di* instead of *bis* for complex substituents.**
   - *Wrong:* Writing `4,6-di-(1,1-dimethylethyl)decane`.
   - *Right:* Use **bis**, **tris**, or **tetrakis** for repeated complex substituents: **4,6-bis-(1,1-dimethylethyl)decane**.

## Quick Check (Try It Yourself)

1. Two different $7$-carbon chains can be traced in an alkane: Chain X has $2$ substituents, while Chain Y has $3$ substituents. Which chain must be chosen as the parent chain, and why?

<details>
<summary>Show Answer & Explanation</summary>

**Chain Y** must be chosen as the parent chain. When two or more continuous carbon chains of equal maximum length compete for selection, IUPAC rules require selecting the chain that carries the **greater number of substituents** ($3$ side chains beat $2$ side chains).

</details>

2. Write the correct IUPAC name for a $7$-carbon alkane that has two methyl groups at C2 and C3, an ethyl group at C3, and a propyl group at C4.

<details>
<summary>Show Answer & Explanation</summary>

**3-ethyl-2,3-dimethyl-4-propylheptane**. The parent chain is *heptane* ($7$ carbons). The substituents are ethyl (at $3$), dimethyl (at $2,3$), and propyl (at $4$). Alphabetizing ignores *di* and compares **e**thyl, **m**ethyl, and **p**ropyl, placing *3-ethyl* first, *2,3-dimethyl* second, and *4-propyl* third, all written as one word.

</details>

3. What is the IUPAC name of $\text{HC}\equiv\text{C}-\text{CH}_2-\text{CH}=\text{CH}_2$, and which bond gets locant $1$?

<details>
<summary>Show Answer & Explanation</summary>

The IUPAC name is **pent-1-en-4-yne**, and the **double bond ($\text{C}=\text{C}$)** gets locant $1$. Numbering from either end gives multiple bonds at positions $1$ and $4$. Because the locants tie, the double bond is given preference over the triple bond.

</details>

