## Introduction

Imagine trying to order a specific part for a bicycle if every city in the world called it by a different local nickname. Without a universal naming system, engineers could never be sure they were talking about the exact same object. Organic chemistry faces an even bigger challenge: millions of carbon-based molecules exist, and many share identical molecular formulas while having completely different atomic arrangements.

The **IUPAC** (International Union of Pure and Applied Chemistry) system solves this problem by acting like a standardized address system for molecules. Just as a postal address moves from street number to city and country in a fixed order, an IUPAC name is built from up to **five modular components** assembled in a strict sequence.

**Prerequisites:** Before starting this lesson, you should be comfortable reading basic condensed structural formulas (such as $\text{CH}_3\text{CH}_2\text{OH}$), recognizing single, double, and triple carbon-carbon bonds, and knowing that carbon forms four covalent bonds.

## The Uniqueness Principle and Five-Part Blueprint

The defining strength of IUPAC nomenclature is its **uniqueness principle**: any given molecular structure has **only one** IUPAC name, and any given IUPAC name denotes **only one** molecular structure. There is zero ambiguity if you know the rules, you can translate any structure into its exact name and reconstruct the exact structure from its name.

Every complete IUPAC name is constructed by combining up to five parts in the following fixed sequence:

$$
\text{Secondary prefix} + \text{Primary prefix} + \text{Word root} + \text{Primary suffix} + \text{Secondary suffix}
$$

Not every molecule needs all five parts for instance, a simple open-chain alkane only uses a word root and a primary suffix but whenever multiple parts are present, they must appear in this exact order.

```mermaid
flowchart LR
    A["Secondary Prefix<br/>(Substituents / Side Chains)"] --> B["Primary Prefix<br/>(Cyclic vs. Acyclic)"]
    B --> C["Word Root<br/>(Carbon Chain Length)"]
    C --> D["Primary Suffix<br/>(Bond Saturation)"]
    D --> E["Secondary Suffix<br/>(Principal Functional Group)"]
```

## 1. Word Root: Counting the Principal Carbon Chain

The **word root** is the basic unit of an IUPAC name. It tells you the number of carbon atoms in the **principal chain** the longest possible continuous chain of carbon atoms that includes the principal functional group (and is based upon the common names of alkanes).

Before naming any other feature, you count the carbons in this parent chain and select the matching root word from the table below:

| Number of Carbons | Root Word | Number of Carbons | Root Word |
| --- | --- | --- | --- |
| 1 | Meth | 8 | Oct |
| 2 | Eth | 9 | Non |
| 3 | Prop | 10 | Dec |
| 4 | But | 11 | Undec |
| 5 | Pent | 12 | Dodec |
| 6 | Hex | 13 | Tridec |
| 7 | Hept | | |

## 2. Primary Suffix: Saturation and Multiple Bonds

Once you know the length of the parent carbon chain, you need to specify whether the carbon-carbon bonds in that chain are all single bonds (**saturated**) or contain double or triple bonds (**unsaturated**). A **primary suffix** is always added directly after the word root to convey this information.

| Type of Carbon Chain | Primary Suffix | General Name |
| --- | --- | --- |
| Saturated (all single bonds) | -ane | Alkane |
| Unsaturated with one double bond | -ene | Alkene |
| Unsaturated with one triple bond | -yne | Alkyne |

If the parent carbon chain contains two, three, or more double or triple bonds, numerical prefixes such as **di** (for two), **tri** (for three), and **tetra** (for four) are added before the primary suffix:

| Type of Carbon Chain | Primary Suffix | General Name |
| --- | --- | --- |
| Unsaturated with two double bonds | -diene | Alkadiene |
| Unsaturated with two triple bonds | -diyne | Alkadiyne |

## 3. Secondary Suffix: Identifying the Principal Functional Group

A **secondary suffix** is added after the primary suffix to indicate the nature of the principal **functional group** present in the organic compound. Functional groups are the reactive parts of a molecule that give it its characteristic chemical behavior.

| Class of Organic Compounds | Functional Group | Secondary Suffix |
| --- | --- | --- |
| Alcohols | $-\text{OH}$ | -ol |
| Aldehydes | $-\text{CHO}$ | -al |
| Ketones | $>\text{C}=\text{O}$ | -one |
| Carboxylic acids | $-\text{COOH}$ | -oic acid |
| Acid amides | $-\text{CONH}_2$ | -amide |
| Acid chlorides | $-\text{COX}$ | -oyl halide |
| Esters | $-\text{COOR}$ | alkanoate |
| Nitriles | $-\text{CN}$ | -nitrile |
| Thioalcohols | $-\text{SH}$ | -thiol |
| Amines | $-\text{NH}_2$ | -amine |

**Vowel-drop rule:** When combining a primary suffix (`-ane`, `-ene`, or `-yne`) with a secondary suffix that begins with a vowel (such as `-ol`, `-al`, `-one`, `-oic acid`, `-amide`, or `-amine`), the terminal **e** of the primary suffix is dropped (written as `an(e)`, `en(e)`, or `yn(e)`). When the secondary suffix begins with a consonant (such as `-nitrile` or `-thiol`), the terminal **e** is kept.

## 4. Primary Prefix: Cyclic vs. Acyclic Architecture

A **primary prefix** is placed immediately before the word root simply to distinguish **cyclic** compounds from **acyclic** (open-chain) compounds.

![Skeletal structural diagram of cyclopentane showing a five-membered carbocyclic ring](assets/cyclopentane.webp)
*Figure: Cyclopentane: a five-carbon saturated carbocyclic ring named by combining the primary prefix cyclo, word root pent, and primary suffix ane.*

For **carbocyclic** compounds cyclic compounds containing only carbon atoms in the ring the primary prefix **cyclo** is added right before the word root. For example, a 5-carbon saturated ring is built as:

$$
\text{cyclo} \ (\text{primary prefix}) + \text{pent} \ (\text{word root}) + \text{ane} \ (\text{primary suffix}) = \text{Cyclopentane}
$$

If the prefix **cyclo** is absent, it simply indicates that the compound is acyclic (an open chain).

## 5. Secondary Prefix: Substituents and Side Chains

In the IUPAC system, certain groups are not treated as principal functional groups; instead, they are treated as **substituents** (or side chains). These are named using **secondary prefixes**, which are placed immediately before the word root (or before the primary prefix in the case of carbocyclic compounds) in **alphabetical order**.

Some groups are **always** treated as substituents, regardless of whether the compound is monofunctional or polyfunctional:

| Substituent Group | Secondary Prefix |
| --- | --- |
| $-\text{F}$ | Fluoro |
| $-\text{Cl}$ | Chloro |
| $-\text{Br}$ | Bromo |
| $-\text{I}$ | Iodo |
| $-\text{NO}$ | Nitroso |
| $-\text{NO}_2$ | Nitro |
| $-\text{OR}$ (ether) | Alkoxy |
| Alkyl side chains ($-\text{CH}_3$, $-\text{C}_2\text{H}_5$, etc.) | Methyl, Ethyl, etc. |

When multiple substituents are present, each substituent is preceded by its carbon position number (locant) and arranged alphabetically. Numerical prefixes like `di`, `tri`, and `tetra` (used when the same substituent appears more than once) are **not** considered when deciding alphabetical order. For example, in `4-Amino-3-chloropentan-2-ol`, both $-\text{NH}_2$ (`amino`) and $-\text{Cl}$ (`chloro`) are treated as substituents and listed alphabetically before the word root `pent`.

## Worked Examples: Building IUPAC Names Step by Step

### Example 1: Ethanol ($\text{CH}_3\text{CH}_2\text{OH}$)

**Idea / Strategy:** Identify the longest carbon chain containing the functional group, determine its saturation, and attach the functional group suffix while applying the vowel-drop rule.

![Chemical structure of ethanol showing a two-carbon chain bonded to an -OH functional group](assets/ethanol-structure.webp)
*Figure: Structure of ethanol, built from the two-carbon word root Eth, saturated primary suffix an(e), and alcohol secondary suffix -ol.*

1. **Primary and Secondary Prefix:** The chain is open (acyclic) and has no substituents, so no prefixes are needed.
2. **Word Root:** The carbon chain has $2$ carbon atoms ($\text{CH}_3-\text{CH}_2-$), so the word root is **Eth**.
3. **Primary Suffix:** All carbon-carbon bonds are single (saturated), giving **ane**.
4. **Secondary Suffix:** The functional group is $-\text{OH}$ (alcohol), which has the secondary suffix **-ol**.
5. **Combine:** Drop the terminal `e` from `ane` because `-ol` starts with a vowel:

$$
\text{Eth} + \text{an(e)} + \text{ol} = \text{Ethanol}
$$

### Example 2: Propanamine ($\text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2$) and Propanenitrile ($\text{CH}_3\text{CH}_2\text{CN}$)

**Idea / Strategy:** Count every carbon in the principal chain including the carbon inside the $-\text{CN}$ group and notice when the terminal `e` of `-ane` is dropped versus kept.

For $\text{CH}_3\text{CH}_2\text{CH}_2\text{NH}_2$:
1. **Word Root:** There are $3$ carbons in the chain, giving **Prop**.
2. **Primary Suffix:** The chain is saturated, giving **ane**.
3. **Secondary Suffix:** The $-\text{NH}_2$ group is an amine, giving **-amine**.
4. **Combine:** Drop the terminal `e` before the vowel `a`:

$$
\text{Prop} + \text{an(e)} + \text{amine} = \text{Propanamine}
$$

For $\text{CH}_3\text{CH}_2\text{CN}$:
1. **Word Root:** Counting the carbon in $-\text{CN}$, the principal chain has $3$ carbons, giving **Prop**.
2. **Primary Suffix:** The carbon-carbon bonds are single, giving **ane**.
3. **Secondary Suffix:** The $-\text{CN}$ group is a nitrile, giving **-nitrile**.
4. **Combine:** Keep the terminal `e` because `-nitrile` starts with a consonant (`n`):

$$
\text{Prop} + \text{ane} + \text{nitrile} = \text{Propanenitrile}
$$

### Example 3: Butanoic Acid ($\text{CH}_3\text{CH}_2\text{CH}_2\text{COOH}$)

**Idea / Strategy:** Include the carbonyl carbon of $-\text{COOH}$ in the principal chain count, then combine the root, saturation suffix, and carboxylic acid suffix.

1. **Word Root:** Counting all $4$ carbons ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{COOH}$), the word root is **But**.
2. **Primary Suffix:** All carbon-carbon bonds are single, giving **ane**.
3. **Secondary Suffix:** The $-\text{COOH}$ functional group takes **-oic acid**.
4. **Combine:** Drop the terminal `e` before the vowel `o`:

$$
\text{But} + \text{an(e)} + \text{oic acid} = \text{Butanoic acid}
$$

### Example 4: Propenal ($\text{CH}_2=\text{CHCHO}$) and Propynoic Acid ($\text{HC}\equiv\text{CCOOH}$)

**Idea / Strategy:** When a molecule has both an unsaturated carbon-carbon bond and a functional group, the primary suffix captures the double or triple bond while the secondary suffix captures the functional group.

For $\text{CH}_2=\text{CHCHO}$:
1. **Word Root:** Counting the carbon in $-\text{CHO}$, there are $3$ carbons: **Prop**.
2. **Primary Suffix:** There is one $\text{C}=\text{C}$ double bond, giving **ene**.
3. **Secondary Suffix:** The $-\text{CHO}$ aldehyde group takes **-al**.
4. **Combine:** Drop the terminal `e` before `a`:

$$
\text{Prop} + \text{en(e)} + \text{al} = \text{Propenal}
$$

For $\text{HC}\equiv\text{CCOOH}$:
1. **Word Root:** Counting the carbon in $-\text{COOH}$, there are $3$ carbons: **Prop**.
2. **Primary Suffix:** There is one $\text{C}\equiv\text{C}$ triple bond, giving **yne**.
3. **Secondary Suffix:** The $-\text{COOH}$ group takes **-oic acid**.
4. **Combine:** Drop the terminal `e` before `o`:

$$
\text{Prop} + \text{yn(e)} + \text{oic acid} = \text{Propynoic acid}
$$

### Example 5: Cyclopentane and Substituted Chains

**Idea / Strategy:** Use the primary prefix `cyclo` for carbocyclic rings, and place secondary prefixes in alphabetical order before the word root.

For a 5-carbon saturated carbocyclic ring ($\text{C}_5\text{H}_{10}$):
1. **Primary Prefix:** Carbocyclic ring $\rightarrow$ **Cyclo**.
2. **Word Root:** $5$ ring carbons $\rightarrow$ **pent**.
3. **Primary Suffix:** Saturated ring $\rightarrow$ **ane**.
4. **Combine:** $\text{Cyclo} + \text{pent} + \text{ane} = \text{Cyclopentane}$.

For a 7-carbon saturated chain with ethyl at C3, methyl groups at C2 and C3, and propyl at C4:
1. **Word Root + Primary Suffix:** $7$ carbons, saturated $\rightarrow$ **heptane**.
2. **Secondary Prefixes:** `ethyl`, `dimethyl` (two methyls), and `propyl`.
3. **Alphabetical Order:** Ignore `di` when alphabetizing, so `ethyl` comes before `methyl`, which comes before `propyl`.
4. **Combine:** **3-Ethyl-2,3-dimethyl-4-propylheptane**.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| --- | --- | --- |
| Complete IUPAC Name Sequence | $\text{Secondary prefix} + \text{Primary prefix} + \text{Word root} + \text{Primary suffix} + \text{Secondary suffix}$ | Fixed left-to-right order of all five name components |
| Uniqueness Principle | $\text{1 Molecular Structure} \leftrightarrow \text{1 IUPAC Name}$ | Bijective mapping between structure and systematic name |
| Acyclic vs. Carbocyclic Ring | $\text{cyclo} + \text{Word root} + \text{Primary suffix}$ | Primary prefix `cyclo` marks carbocyclic rings; omitted for open chains |
| Vowel-Drop Rule | $\text{an(e)} / \text{en(e)} / \text{yn(e)} + \text{vowel-initial secondary suffix}$ | Terminal `e` of primary suffix is dropped before `-ol`, `-al`, `-one`, `-oic acid`, `-amide`, `-amine` |

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correction (Right) | Why It Matters |
| --- | --- | --- |
| **Writing `Propanenitril` or `Propannitrile`:** Dropping `e` before `-nitrile` | **Propanenitrile** | The terminal `e` of `-ane` is only dropped when the secondary suffix starts with a **vowel** (`-ol`, `-al`, `-one`, `-oic acid`, `-amide`, `-amine`), not when it starts with a consonant like `n` in `-nitrile`. |
| **Forgetting to count the carbon of $-\text{COOH}$, $-\text{CHO}$, or $-\text{CN}$:** Naming $\text{CH}_3\text{CH}_2\text{CN}$ as *Ethanenitrile* | **Propanenitrile** ($3$ carbons) | Carbon-containing chain-terminating functional groups contribute their own carbon to the principal chain word root. |
| **Alphabetizing using `di` or `tri`:** Putting *2,3-dimethyl* before *3-ethyl* because `d` precedes `e` | **3-Ethyl-2,3-dimethyl-...** | Multiplying prefixes (`di`, `tri`, `tetra`) are ignored when determining alphabetical order of secondary prefixes. |
| **Treating $-\text{NO}_2$ or $-\text{Cl}$ as secondary suffixes:** Trying to end a name with `-nitro` or `-chloro` | Use them as **secondary prefixes** (`nitro-`, `chloro-`) | Halo groups, nitro ($-\text{NO}_2$), nitroso ($-\text{NO}$), and alkoxy ($-\text{OR}$) are always treated as substituents, never as principal functional groups. |

## Quick Check (Try It Yourself)

**Question 1:** Break down the IUPAC name **Cyclopentane** into its constituent components according to the five-part sequence.

<details>
<summary>Show Answer & Explanation</summary>

- **Secondary prefix:** None (no substituents)
- **Primary prefix:** **Cyclo** (indicates a carbocyclic ring)
- **Word root:** **pent** ($5$ carbon atoms in the ring)
- **Primary suffix:** **ane** (saturated ring with only single bonds)
- **Secondary suffix:** None (no functional group)

Combined name: $\text{Cyclo} + \text{pent} + \text{ane} = \text{Cyclopentane}$.

</details>

**Question 2:** What is the word root for a principal chain of $12$ carbons, and what primary suffix is used if the chain contains two triple bonds?

<details>
<summary>Show Answer & Explanation</summary>

For $12$ carbons, the word root is **Dodec**. If the chain contains two triple bonds, the numerical prefix **di** is added to **-yne**, giving the primary suffix **-diyne** (general name: **Alkadiyne**).

</details>

**Question 3:** Identify the word root, primary suffix, and secondary suffix for $\text{HC}\equiv\text{CCOOH}$, and write its IUPAC name.

<details>
<summary>Show Answer & Explanation</summary>

- **Word root:** **Prop** ($3$ carbons, including the $-\text{COOH}$ carbon)
- **Primary suffix:** **yn(e)** (one carbon-carbon triple bond; terminal `e` is dropped)
- **Secondary suffix:** **oic acid** (carboxylic acid functional group $-\text{COOH}$)

Combined IUPAC name: **Propynoic acid**.

</details>

