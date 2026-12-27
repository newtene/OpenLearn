## Introduction

Imagine having a box of LEGO bricks containing 6 black carbon blocks and 14 white hydrogen blocks. Even though you use the exact same set of bricks every single time, you can snap them together into a long straight chain, a branched tree, or a compact cluster. In organic chemistry, this phenomenon is called **isomerism**, a term introduced by Berzelius: two or more organic compounds that share the **same molecular formula** and **molecular weight** but exhibit **different physical and chemical properties** are called **isomers**.

Why does this matter? Because molecular connectivity dictates how a molecule behaves its boiling point, reactivity, and biological role all depend on how its atoms are wired together. Before diving in, you only need two prerequisites: knowing how to count carbon and hydrogen atoms in condensed structural formulas and basic IUPAC numbering (identifying the longest carbon chain and substituent locants).

Isomerism splits into two major branches: **Structural Isomerism** (different atom-to-atom connectivity) and **Stereoisomerism** (same connectivity, different 3D spatial arrangement).

```mermaid
flowchart TD
    A["Isomerism"] --> B["Structural Isomerism"]
    A --> C["Stereoisomerism"]
    B --> B1["Chain"]
    B --> B2["Position"]
    B --> B3["Ring-Chain"]
    B --> B4["Functional"]
    B --> B5["Metamerism"]
    B --> B6["Tautomerism"]
    C --> C1["Conformational"]
    C --> C2["Configurational"]
    C2 --> D1["Geometrical"]
    C2 --> D2["Optical"]
```

## Overview of Structural Isomerism

**Structural isomers** are organic compounds that have the same molecular formula but different structural formulas (different connectivity of atoms). Depending on *how* the connectivity differs, structural isomerism is divided into six distinct types.

Before comparing them in a table, keep this mental hierarchy in mind: first check whether the functional group or ring/chain mode changes; if both stay the same, check whether the carbon skeleton (chain) or the substituent/functional group position (locant) changes.

| S.No. | Isomers | Characteristics | Conditions |
| :--- | :--- | :--- | :--- |
| 1 | Chain Isomers | Different size of main chain or side chain | Same functional group |
| 2 | Positional Isomers | Different position of locant | Same carbon skeleton and same functional group |
| 3 | Ring-Chain Isomers | Difference in open-chain and closed-chain structure | Different mode of linkage (open chain or closed chain) |
| 4 | Functional Isomers | Different functional group | Chain and positional isomerism is not considered |
| 5 | Metamerism | Different nature of alkyl group along a polyvalent functional group on either side | Same nature of functional group; chain and positional isomerism is ignored |
| 6 | Tautomerism | Different position of an atom, usually a hydrogen atom | The two isomers remain in dynamic equilibrium with each other |

## Chain Isomerism (CI)

Think of **Chain Isomerism** as rearranging the carbon backbone of a molecule without changing what is attached to it or where it is attached. Formally, compounds that have the **same molecular formula**, **same functional group**, and **same position** of the functional group, multiple bond, or substituent, but a **different arrangement of the carbon chain** (size of the main chain or side chain), show chain isomerism.

Key rules to remember for Chain Isomerism:

- **Same functional group:** Both isomers must belong to the same functional group class (for instance, both are alkanes, both are alcohols, or both are carboxylic acids).
- **Same locant position:** The functional group or multiple bond stays at the same position number on the parent chain; only the length or branching of the carbon chain changes.

### Examples of Chain Isomerism

- **Alkanes ($\text{C}_4\text{H}_{10}$):** Butane ($\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_3$, 4-carbon main chain) and 2-methylpropane ($\text{CH}_3\text{–CH(CH}_3\text{)–CH}_3$, 3-carbon main chain) are chain isomers.
- **Alcohols ($\text{C}_4\text{H}_{10}\text{O}$):** 1-Butanol ($\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–OH}$, 4-carbon main chain) and 2-methyl-1-propanol ($\text{CH}_3\text{–CH(CH}_3\text{)–CH}_2\text{–OH}$, 3-carbon main chain) both have the $-\text{OH}$ group at position 1, differing only in their carbon chain.
- **Carboxylic Acids ($\text{C}_5\text{H}_{10}\text{O}_2$):** Pentanoic acid ($\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–COOH}$, 5-carbon main chain), 2-methylbutanoic acid ($\text{CH}_3\text{–CH}_2\text{–CH(CH}_3\text{)–COOH}$, 4-carbon main chain), and 2,2-dimethylpropanoic acid ($\text{(CH}_3\text{)}_3\text{C–COOH}$, 3-carbon main chain) are all chain isomers of one another.

## Position Isomerism (PI)

If Chain Isomerism changes the *skeleton*, **Position Isomerism** keeps the skeleton frozen and moves the *attachment*. Compounds that have the **same molecular formula**, **same functional group**, and **same parent carbon chain** (same carbon skeleton), but a **different position (locant)** of the functional group, multiple bond, or substituents, are called **position isomers**.

![Structural isomers of butanol showing 1-butanol, 2-butanol, 2-methyl-1-propanol, and 2-methyl-2-propanol](assets/butanol-isomers.webp)
*Figure: Structural isomers of butanol illustrating how both the carbon skeleton and the hydroxyl group locant can vary.*

### Examples of Position Isomerism

- **Alkenes ($\text{C}_4\text{H}_8$):** But-1-ene ($\text{CH}_2\text{=CH–CH}_2\text{–CH}_3$) and but-2-ene ($\text{CH}_3\text{–CH=CH–CH}_3$) share the same 4-carbon straight chain, differing only in the double-bond locant (position 1 vs. position 2).
- **Alcohols ($\text{C}_4\text{H}_{10}\text{O}$):** 1-Butanol ($\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–OH}$) and 2-butanol ($\text{CH}_3\text{–CH}_2\text{–CH(OH)–CH}_3$) share the same 4-carbon chain, differing in the $-\text{OH}$ locant.
- **Haloalkanes ($\text{C}_4\text{H}_9\text{Cl}$):** 1-Chlorobutane ($\text{CH}_3\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–Cl}$) and 2-chlorobutane ($\text{CH}_3\text{–CH}_2\text{–CH(Cl)–CH}_3$) share the same 4-carbon chain, differing in the $-\text{Cl}$ locant.

## Ring-Chain Isomerism (RCI)

Sometimes the same set of atoms can either stretch out into an open chain or bite its own tail to form a closed ring. **Ring-Chain Isomerism** occurs when compounds have the **same molecular formula** but a **different mode of linking** of carbon atoms one is an **open-chain** structure and the other is a **closed-chain (ring)** structure.

For example, consider the molecular formula $\text{C}_3\text{H}_6$:

- **Open-chain isomer:** Propene ($\text{CH}_3\text{–CH=CH}_2$)
- **Closed-chain (ring) isomer:** Cyclopropane (a three-membered $\text{–CH}_2\text{–CH}_2\text{–CH}_2\text{–}$ ring)

Because both have the formula $\text{C}_3\text{H}_6$ and differ in open-chain versus closed-chain linkage, propene and cyclopropane are **ring-chain isomers**.

## Worked Examples

### Example 1: Total Structural Isomers of Hexane ($\text{C}_6\text{H}_{14}$)

**Idea / Strategy:** Systematically shorten the main carbon chain one carbon at a time starting from 6 carbons, then 5 carbons with a methyl branch, then 4 carbons with two methyl branches and check every unique locant position without repeating structures.

![Skeletal structures of the five structural isomers of hexane](assets/hexane-isomers-svg.webp)
*Figure: The five structural isomers of hexane (C6H14): hexane, 2-methylpentane, 3-methylpentane, 2,3-dimethylbutane, and 2,2-dimethylbutane.*

1. **6-carbon main chain (unbranched):**
   - **(a) Hexane:** $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_2\text{CH}_3$
2. **5-carbon main chain with one methyl ($\text{–CH}_3$) branch:**
   - **(b) 2-Methylpentane:** $\text{CH}_3\text{CH}_2\text{CH}_2\text{CH(CH}_3\text{)CH}_3$
   - **(c) 3-Methylpentane:** $\text{CH}_3\text{CH}_2\text{CH(CH}_3\text{)CH}_2\text{CH}_3$
3. **4-carbon main chain with two methyl ($\text{–CH}_3$) branches:**
   - **(d) 2,3-Dimethylbutane:** $\text{CH}_3\text{CH(CH}_3\text{)CH(CH}_3\text{)CH}_3$
   - **(e) 2,2-Dimethylbutane:** $\text{CH}_3\text{C(CH}_3\text{)}_2\text{CH}_2\text{CH}_3$

Therefore, $\text{C}_6\text{H}_{14}$ has **5 structural isomers** in total. Notice the exact isomer relationships among them:

- **Chain Isomers:** **(a) & (b)**, **(b) & (d)**, **(a) & (c)**, and **(c) & (d)** (different main-chain lengths).
- **Position Isomers:** **(b) & (c)** (methyl group at C-2 vs. C-3 on a 5-carbon chain) and **(d) & (e)** (methyl groups at C-2,3 vs. C-2,2 on a 4-carbon chain).

### Example 2: Minimum Carbons for Chain and Position Isomerism in Alkenes

**Idea / Strategy:** Test the smallest alkenes ($\text{C}_2\text{H}_4$, $\text{C}_3\text{H}_6$, $\text{C}_4\text{H}_8$) to find the minimum number of carbons needed to (1) create two different carbon skeletons with a double bond at the same locant, and (2) move the double bond to two distinct locants on the same carbon skeleton.

- **Chain Isomerism in Alkenes:** Ethene ($\text{C}_2$) and propene ($\text{C}_3$) have only one possible carbon skeleton. At **$4$ carbons** ($\text{C}_4\text{H}_8$), we can form **but-1-ene** ($\text{CH}_2\text{=CH–CH}_2\text{–CH}_3$, 4C chain) and **2-methylpropene** ($\text{CH}_2\text{=C(CH}_3\text{)–CH}_3$, 3C chain), both with the double bond at position 1. Thus, the minimum is **$4$**.
- **Position Isomerism in Alkenes:** In ethene ($\text{C}_2$) and propene ($\text{C}_3$), the double bond can only be at position 1. At **$4$ carbons** ($\text{C}_4\text{H}_8$), we get **but-1-ene** ($\text{CH}_2\text{=CH–CH}_2\text{–CH}_3$) and **but-2-ene** ($\text{CH}_3\text{–CH=CH–CH}_3$). Thus, the minimum is **$4$**.

**Answer:** $4, 4$.

### Example 3: Minimum Carbons for Chain and Position Isomerism in Alkynes

**Idea / Strategy:** Apply the same test to alkynes ($\text{C}\equiv\text{C}$). Keep in mind that a triple-bonded carbon can form only one additional single bond, which restricts branching at the triple-bond carbons.

- **Chain Isomerism in Alkynes:** At $4$ carbons ($\text{C}_4\text{H}_6$), branching a 3-carbon chain is impossible without exceeding carbon's valency of 4 at the triple-bonded carbon. At **$5$ carbons** ($\text{C}_5\text{H}_8$), we can form **pent-1-yne** ($\text{HC}\equiv\text{C–CH}_2\text{–CH}_2\text{–CH}_3$, 5C chain) and **3-methylbut-1-yne** ($\text{HC}\equiv\text{C–CH(CH}_3\text{)–CH}_3$, 4C chain). Thus, the minimum is **$5$**.
- **Position Isomerism in Alkynes:** At **$4$ carbons** ($\text{C}_4\text{H}_6$), the triple bond can occupy two distinct positions on the unbranched 4-carbon chain: **but-1-yne** ($\text{HC}\equiv\text{C–CH}_2\text{–CH}_3$) and **but-2-yne** ($\text{CH}_3\text{–C}\equiv\text{C–CH}_3$). Thus, the minimum is **$4$**.

**Answer:** $5, 4$.

## Quick Formula Summary

| Quantity | Formula / Value | Meaning / Units |
| :--- | :--- | :--- |
| Total structural isomers of hexane | $5$ isomers for $\text{C}_6\text{H}_{14}$ | Hexane, 2-methylpentane, 3-methylpentane, 2,3-dimethylbutane, 2,2-dimethylbutane |
| Minimum carbons for alkene CI, PI | $4, 4$ carbons | $\text{C}_4\text{H}_8$ is the smallest alkene showing both chain and position isomerism |
| Minimum carbons for alkyne CI, PI | $5, 4$ carbons | $\text{C}_5\text{H}_8$ for chain isomerism; $\text{C}_4\text{H}_6$ for position isomerism |
| Ring-chain isomer pair example | $\text{C}_3\text{H}_6$ | Propene (open chain) and cyclopropane (closed chain) |

## Common Mistakes and JEE Traps

- **Trap 1   Confusing Chain and Position Isomers in $\text{C}_6\text{H}_{14}$:**
  - *Wrong:* Calling 2-methylpentane and 3-methylpentane chain isomers because they are both branched isomers of hexane.
  - *Right:* Both 2-methylpentane and 3-methylpentane have a **5-carbon parent chain**; only the methyl locant changes (C-2 vs. C-3), so they are **position isomers**. Similarly, 2,3-dimethylbutane and 2,2-dimethylbutane are **position isomers**.
- **Trap 2   Assuming Alkenes and Alkynes Have the Same Minimum Carbon Count for Chain Isomerism:**
  - *Wrong:* Answering $4, 4$ for alkynes just like alkenes.
  - *Right:* An alkene can branch at the $\text{C=C}$ carbon (2-methylpropene has 4 carbons), whereas a triple-bonded carbon has only one remaining valency, pushing the first branched alkyne (3-methylbut-1-yne) to **5 carbons**. So alkynes require **$5$ carbons for CI** and **$4$ carbons for PI**.
- **Trap 3   Misclassifying Ring-Chain Isomers as Functional Isomers:**
  - *Wrong:* Treating propene and cyclopropane solely as different functional groups without noting their linkage difference.
  - *Right:* When one isomer is open-chain and the other is closed-chain with the same molecular formula (such as propene and cyclopropane, $\text{C}_3\text{H}_6$), their primary structural relationship is **ring-chain isomerism**.

## Quick Check (Try It Yourself)

1. Identify the relationship between **2,2-dimethylbutane** and **2-methylpentane**.

<details>
<summary>Show Answer & Explanation</summary>

They are **chain isomers**. Both have the molecular formula $\text{C}_6\text{H}_{14}$, but 2-methylpentane has a 5-carbon main chain while 2,2-dimethylbutane has a 4-carbon main chain.

</details>

2. Why are **1-chlorobutane** and **2-chlorobutane** classified as position isomers rather than chain isomers?

<details>
<summary>Show Answer & Explanation</summary>

Both compounds have the same molecular formula ($\text{C}_4\text{H}_9\text{Cl}$), the same functional group/substituent ($-\text{Cl}$), and the same 4-carbon parent chain. They differ only in the **locant position** of the chloro substituent (C-1 vs. C-2).

</details>

3. What is the minimum number of carbon atoms required for an alkyne to exhibit chain isomerism, and why is it higher than for an alkene?

<details>
<summary>Show Answer & Explanation</summary>

An alkyne requires **$5$ carbon atoms** for chain isomerism (for example, pent-1-yne and 3-methylbut-1-yne), whereas an alkene requires only **$4$ carbon atoms** (but-1-ene and 2-methylpropene). A triple-bonded carbon can form only one additional single bond, so a methyl branch cannot be placed on it, requiring an extra carbon in the chain for branching.

</details>

