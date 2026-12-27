## Introduction

When you learn organic chemistry, you quickly notice that molecules are built like modular toys. Just as a toy car is made by snapping wheels, doors, and spoilers onto a main chassis, organic molecules are built by attaching smaller carbon-containing pieces called **radicals** or **substituent groups** onto a parent chain or functional group. Knowing how to name these pieces (such as *isopropyl*, *neopentyl*, *allyl*, *propargyl*, *phenyl*, or *benzyl*) lets you read and write the names of thousands of organic compounds effortlessly, from simple solvents like allyl alcohol to aromatic compounds like benzaldehyde and benzoic acid.

Think of a hydrocarbon molecule as a complete puzzle piece with no open connectors. If you pull off one hydrogen atom, you leave behind an open "plug" (a **vacant valency** or free bond) where a functional group such as $-\text{OH}$, $-\text{CHO}$, or $-\text{COOH}$ can snap in. Depending on whether you remove one, two, or three hydrogens and which carbon you remove them from you get different radicals with distinct common and IUPAC names.

Before starting this lesson, you should be familiar with:
- Basic **word roots** for carbon chain lengths ($\text{meth} = 1$, $\text{eth} = 2$, $\text{prop} = 3$, $\text{but} = 4$, $\text{pent} = 5$).
- The difference between **alkanes** (single bonds), **alkenes** (double bonds), **alkynes** (triple bonds), and **aromatic rings** (such as benzene and toluene).

---

## How Hydrocarbon Radicals Are Formed

Every hydrocarbon radical starts with a parent hydrocarbon from which one or more hydrogen atoms are removed. Removing one hydrogen produces a **monovalent radical** (one free bond), removing a second hydrogen produces a **bivalent radical** (two free bonds), and removing a third hydrogen produces a **trivalent radical** (three free bonds).

```mermaid
flowchart LR
    A["Parent Alkane<br/>(Saturated Hydrocarbon)"] -->|"-H"| B["Alkyl Group<br/>(Monovalent Radical, R-)"]
    B -->|"-H"| C["Bivalent Radical"]
    C -->|"-H"| D["Trivalent Radical"]
```

For saturated hydrocarbons (alkanes, general formula $C_nH_{2n+2}$), removing one hydrogen gives an **alkyl group**, represented by $R-$ with the general formula:

$$
R = C_nH_{2n+1}-
$$

For the simplest alkanes, there is only one type of hydrogen, so only one alkyl radical is possible:
- Methane ($CH_4$) $\rightarrow$ **Methyl** ($-CH_3$)
- Ethane ($C_2H_6$) $\rightarrow$ **Ethyl** ($-C_2H_5$)

Once the chain reaches three or more carbons, removing a hydrogen from different positions creates structurally different radicals, which is why prefixes like $n$-, *iso-*, *neo-*, *sec-*, and *tert-* are used.

---

## Alkyl Radicals: Normal, Iso, Neo, Secondary, and Tertiary

### Normal ($n$-) Alkyl Groups

Intuitively, a "normal" chain is an unbranched, straight line of carbon atoms where the open connector sits right at one end. A **normal group** is represented by the prefix **$n$-** and has a straight chain of carbon atoms with the free bond located on either the first carbon atom or the last (terminal) carbon atom.

- From propane ($CH_3-CH_2-CH_3$): **$n$-propyl** is $CH_3-CH_2-CH_2-$
- From butane ($CH_3-CH_2-CH_2-CH_3$): **$n$-butyl** is $CH_3-CH_2-CH_2-CH_2-$
- From $n$-pentane ($CH_3-CH_2-CH_2-CH_2-CH_3$): **$n$-pentyl** is $CH_3-CH_2-CH_2-CH_2-CH_2-$

### Iso and Neo Alkyl Groups

When a chain branches near its tail end (away from the free bond), we use **iso-** or **neo-** to describe that branching pattern.

An **iso group** has a methyl ($-CH_3$) branch attached to the **second-last carbon atom** of the chain, giving the characteristic terminal unit:

$$
CH_3-CH(CH_3)-
$$

Examples of iso groups include:
- **Isopropyl** (from propane): $CH_3-CH(CH_3)-$
- **Isobutyl** (from isobutane): $CH_3-CH(CH_3)-CH_2-$
- **Isopentyl** or **3-methylbutyl** (from isopentane): $CH_3-CH(CH_3)-CH_2-CH_2-$

A **neo group** goes one step further: **two methyl groups** are attached to the **second-last carbon atom**, forming a quaternary-like end cap before the final $-CH_2-$ attachment point.

- **Neopentyl** (from neopentane, $(CH_3)_4C$): $CH_3-C(CH_3)_2-CH_2-$

### Secondary ($sec$-) Alkyl Groups

Instead of looking at the tail of the chain, **secondary ($sec$-)** and **tertiary ($tert$-)** look directly at the **carbon atom holding the free bond**. When **two alkyl groups** are attached to the same carbon atom bearing the free valency, the group is named **secondary**.

- **Secondary butyl ($sec$-butyl)** (from butane): $CH_3-CH_2-CH(CH_3)-$
- **Active secondary pentyl** (from $n$-pentane): $CH_3-CH_2-CH_2-CH(CH_3)-$
- **1-Ethylpropyl** or **$sec$-pentyl** (from $n$-pentane): $CH_3-CH_2-CH(CH_2-CH_3)-$

### Tertiary ($tert$-) Alkyl Groups

When **three alkyl groups** (similar or dissimilar) are attached to the same carbon atom bearing the free valency, the group is named **tertiary**.

![Chemical structure of the tertiary butyl group](assets/tert-butyl-group.webp)
*Figure: Structure of the tert-butyl group showing three methyl groups attached to the carbon bearing the free bond.*

- **Tertiary butyl ($tert$-butyl)** (from isobutane): $CH_3-C(CH_3)_2-$
- **Tertiary pentyl** (also called **1,1-dimethylpropyl** or **$tert$-amyl**, from isopentane): $CH_3-CH_2-C(CH_3)_2-$

### Important Notes on Pentyl (Amyl) and Optical Activity

Two key rules apply to five-carbon and chiral alkyl radicals:
1. **Pentyl = Amyl:** The five-carbon pentyl group is also commonly called the **amyl** group. Thus, $tert$-pentyl is also known as **$tert$-amyl**, and active pentyl ($-CH_2-CH(CH_3)-CH_2-CH_3$, from isopentane) is also called **active amyl**.
2. **Optical Activity:** A radical is **optically active** when all four valencies of a carbon atom (once bonded to a substituent) are attached to four different atoms or groups. For example:
   - **Active $sec$-pentyl**: $CH_3-CH_2-CH_2-CH(CH_3)-$ has a carbon bonded to $-H$, $-CH_3$, $-CH_2CH_2CH_3$, and the free bond.
   - **Active isopentyl** (**1,2-dimethylpropyl**): $CH_3-CH(CH_3)-CH(CH_3)-$
   - **Active pentyl** (**active amyl**): $-CH_2-CH(CH_3)-CH_2-CH_3$

| Prefix / Type | Structural Criterion | Key Examples |
| :--- | :--- | :--- |
| Normal ($n$-) | Straight chain; free bond on terminal carbon | $n$-propyl ($CH_3CH_2CH_2-$), $n$-butyl ($CH_3CH_2CH_2CH_2-$) |
| Iso | One $-CH_3$ on second-last carbon | isopropyl ($CH_3CH(CH_3)-$), isobutyl, isopentyl |
| Neo | Two $-CH_3$ on second-last carbon | neopentyl ($CH_3C(CH_3)_2CH_2-$) |
| Secondary ($sec$-) | Two alkyl groups on carbon with free bond | $sec$-butyl, active $sec$-pentyl, $sec$-pentyl |
| Tertiary ($tert$-) | Three alkyl groups on carbon with free bond | $tert$-butyl ($CH_3C(CH_3)_2-$), $tert$-pentyl ($tert$-amyl) |

---

## Alkenyl and Alkynyl Radicals

Just as alkanes lose a hydrogen to form alkyl groups, unsaturated hydrocarbons alkenes and alkynes lose one hydrogen atom to form **alkenyl** and **alkynyl** radicals. Because multiple bonds restrict where hydrogens sit, the position of the free bond relative to the double or triple bond determines the name.

### Alkenyl Radicals (Alkene Minus One Hydrogen)

Removing one hydrogen from an alkene gives an **alkenyl** radical ($\text{Alkene} \xrightarrow{-H} \text{Alkenyl}$).

![Chemical structure of the allyl (2-propenyl) radical](assets/allyl-group.webp)
*Figure: Structure of the allyl (2-propenyl) group with the free bond on the saturated CH2 carbon adjacent to the double bond.*

- From ethene ($CH_2=CH_2$):
  - $CH_2=CH-$ is called **ethenyl** (commonly **vinyl**).
- From propene ($CH_3-CH=CH_2$), three distinct radicals arise depending on which hydrogen is removed:
  - Removing H from the $=CH_2$ end gives $CH_3-CH=CH-$, called **1-propenyl**.
  - Removing H from the internal $=CH-$ carbon gives $CH_2=C(CH_3)-$, called **isopropenyl** or **1-methylethenyl**.
  - Removing H from the saturated $-CH_3$ carbon gives $-CH_2-CH=CH_2$, called **2-propenyl** (commonly **allyl**).

### Alkynyl Radicals (Alkyne Minus One Hydrogen)

Removing one hydrogen from an alkyne gives an **alkynyl** radical ($\text{Alkyne} \xrightarrow{-H} \text{Alkynyl}$).

![Chemical structure of the propargyl (2-propynyl) radical](assets/propargyl-group.webp)
*Figure: Structure of the propargyl (2-propynyl) group showing the CH2 attachment point adjacent to the carbon-carbon triple bond.*

- From ethyne ($CH \equiv CH$):
  - $CH \equiv C-$ is called **ethynyl**.
- From propyne ($CH_3-C \equiv CH$), two radicals are possible:
  - Removing the acetylenic H gives $CH_3-C \equiv C-$, called **1-propynyl**.
  - Removing H from the methyl group gives $-CH_2-C \equiv CH$, called **2-propynyl** (commonly **propargyl**).

| Parent Hydrocarbon | Radical Formula | IUPAC Name | Common Name |
| :--- | :--- | :--- | :--- |
| Ethene ($CH_2=CH_2$) | $CH_2=CH-$ | Ethenyl | Vinyl |
| Propene ($CH_3-CH=CH_2$) | $CH_3-CH=CH-$ | 1-Propenyl |   |
| Propene ($CH_3-CH=CH_2$) | $CH_2=C(CH_3)-$ | 1-Methylethenyl | Isopropenyl |
| Propene ($CH_3-CH=CH_2$) | $-CH_2-CH=CH_2$ | 2-Propenyl | Allyl |
| Ethyne ($CH \equiv CH$) | $CH \equiv C-$ | Ethynyl |   |
| Propyne ($CH_3-C \equiv CH$) | $CH_3-C \equiv C-$ | 1-Propynyl |   |
| Propyne ($CH_3-C \equiv CH$) | $-CH_2-C \equiv CH$ | 2-Propynyl | Propargyl |

---

## Aryl Radicals and Derived Aromatic Compounds

Aromatic hydrocarbons form **aryl radicals** when hydrogen atoms are removed either directly from the benzene ring or from an attached side chain such as the methyl group of toluene.

### Phenyl and Phenylene

Starting from benzene (historically called *phene*, $C_6H_6$):
- Removing one hydrogen gives **phenyl** ($-C_6H_5$), the standard substituent name for a benzene ring.
- Removing a second hydrogen from the ring gives the bivalent radical **phenylene** ($-C_6H_4-$).

### Benzyl, Benzal, and Benzo Radicals

When you start with **toluene** ($C_6H_5-CH_3$) and remove hydrogens sequentially from the side-chain methyl group, you generate a series of monovalent, bivalent, and trivalent radicals:

![Chemical structure of the benzyl group](assets/benzyl-group.webp)
*Figure: Structure of the monovalent benzyl group (C6H5-CH2-) derived from toluene by removing one side-chain hydrogen.*

$$
C_6H_5-CH_3 \xrightarrow{-H} C_6H_5-CH_2- \text{ (Benzyl)}
$$

$$
C_6H_5-CH_2- \xrightarrow{-H} C_6H_5-CH= \text{ (Benzal or Benzylidene)}
$$

$$
C_6H_5-CH= \xrightarrow{-H} C_6H_5-C\equiv \text{ (Benzo or Benzylidyne)}
$$

Notice how **benzyl** ($C_6H_5-CH_2-$) has a $-CH_2-$ linker between the benzene ring and the functional group, whereas **phenyl** ($-C_6H_5$) attaches the ring directly.

### Ortho, Meta, and Para Tolyl Radicals

If instead of removing a hydrogen from toluene's $-CH_3$ group, you remove one hydrogen directly from the **benzene ring** of toluene, you obtain **tolyl** radicals. The position of the free bond relative to the $-CH_3$ group is indicated by **ortho ($o$-)** for 1,2-positions, **meta ($m$-)** for 1,3-positions, and **para ($p$-)** for 1,4-positions:
- **$o$-tolyl**: free bond at carbon 2 (adjacent to $-CH_3$)
- **$m$-tolyl**: free bond at carbon 3
- **$p$-tolyl**: free bond at carbon 4 (opposite $-CH_3$)

### Derived Aromatic Examples

Recognizing phenyl, benzyl, benzal, and benzo radicals makes it easy to connect common and IUPAC names of aromatic compounds:
- **Benzyl alcohol** ($C_6H_5-CH_2-OH$): formed by attaching $-OH$ to the benzyl group; its IUPAC name is **phenylmethanol**.
- **Benzaldehyde** ($C_6H_5-CHO$): contains the aldehyde group directly on the phenyl ring.
- **Benzoic acid** ($C_6H_5-COOH$): contains the carboxylic acid group directly on the phenyl ring (and derivatives like benzoic anhydride, $C_6H_5-CO-O-CO-C_6H_5$, and benzamide, $C_6H_5-CONH_2$).

---

## Worked Examples

### Example 1: Distinguishing Isobutyl, sec-Butyl, and tert-Butyl
**Idea / Strategy:** Count the total carbons (4 for all butyl groups) and check whether the branching is at the second-last carbon (*iso-*) or directly at the carbon bearing the free bond (*sec-* or *tert-*).

1. Write the structure of **isobutyl**: start with an *iso* tail ($CH_3-CH(CH_3)-$) and add $-CH_2-$ for the fourth carbon, giving $CH_3-CH(CH_3)-CH_2-$. Notice the free bond is on a primary ($1^\circ$) carbon.
2. Write the structure of **$sec$-butyl**: put two alkyl groups (methyl and ethyl) directly on the carbon with the free bond, giving $CH_3-CH_2-CH(CH_3)-$. Here the free bond is on a secondary ($2^\circ$) carbon.
3. Write the structure of **$tert$-butyl**: put three methyl groups directly on the carbon with the free bond, giving $CH_3-C(CH_3)_2-$. Here the free bond is on a tertiary ($3^\circ$) carbon.

### Example 2: Naming Radicals from Propene and Propyne
**Idea / Strategy:** Number the parent unsaturated chain from the carbon bearing the free bond (or locate the multiple bond relative to the free bond) and distinguish saturated $-CH_2-$ linkers (*allyl* / *propargyl*) from vinylic/acetylenic attachments.

1. For $CH_2=CH-CH_2-$, the free bond is on carbon 1 (the $-CH_2-$ group) and the double bond starts at carbon 2. Its IUPAC name is **2-propenyl**, and its common name is **allyl** (as seen in allyl alcohol, $CH_2=CH-CH_2-OH$).
2. For $CH_3-C \equiv C-$, the free bond is directly on the triply bonded carbon (carbon 1). Its IUPAC name is **1-propynyl**.
3. For $-CH_2-C \equiv CH$, the free bond is on the $-CH_2-$ group (carbon 1) while the triple bond starts at carbon 2. Its IUPAC name is **2-propynyl**, and its common name is **propargyl**.

### Example 3: Identifying Phenyl vs. Benzyl vs. Tolyl
**Idea / Strategy:** Check whether the $-CH_2-$ or $-CH_3$ carbon is intact on the ring and where the free bond sits.

1. $-C_6H_5$ has 6 carbons and no side chain; it is **phenyl** (from benzene).
2. $C_6H_5-CH_2-$ has 7 carbons with the free bond on the side-chain carbon; it is **benzyl** (from toluene).
3. $p-CH_3-C_6H_4-$ also has 7 carbons, but the $-CH_3$ group is intact and the free bond is on the ring at position 4; it is **$p$-tolyl**.

---

## Quick Formula Summary

| Quantity / Radical | Formula / Structure | Meaning / Parent Hydrocarbon |
| :--- | :--- | :--- |
| Alkyl radical ($R-$) | $C_nH_{2n+1}-$ | Monovalent radical from alkane ($C_nH_{2n+2} - H$) |
| Vinyl (Ethenyl) | $CH_2=CH-$ | Monovalent radical from ethene ($CH_2=CH_2 - H$) |
| Allyl (2-Propenyl) | $-CH_2-CH=CH_2$ | Monovalent radical from propene ($-CH_3$ loses H) |
| Propargyl (2-Propynyl) | $-CH_2-C \equiv CH$ | Monovalent radical from propyne ($-CH_3$ loses H) |
| Phenyl | $-C_6H_5$ | Monovalent radical from benzene ($C_6H_6 - H$) |
| Phenylene | $-C_6H_4-$ | Bivalent radical from benzene ($C_6H_6 - 2H$) |
| Benzyl | $C_6H_5-CH_2-$ | Monovalent radical from toluene side chain |
| Benzal (Benzylidene) | $C_6H_5-CH=$ | Bivalent radical from toluene side chain |
| Benzo (Benzylidyne) | $C_6H_5-C \equiv$ | Trivalent radical from toluene side chain |

---

## Common Mistakes and JEE Traps

1. **Confusing Isobutyl with $sec$-Butyl or $tert$-Butyl:**
   - **Wrong:** Calling $CH_3-CH_2-CH(CH_3)-$ "isobutyl" because it is branched.
   - **Right:** $CH_3-CH_2-CH(CH_3)-$ has two alkyl groups on the carbon with the free bond, so it is **$sec$-butyl**. **Isobutyl** is $CH_3-CH(CH_3)-CH_2-$, where the methyl branch is on the second-last carbon.

2. **Confusing Phenyl ($-C_6H_5$) with Benzyl ($C_6H_5-CH_2-$):**
   - **Wrong:** Writing $C_6H_5-OH$ as "benzyl alcohol".
   - **Right:** $C_6H_5-CH_2-OH$ is **benzyl alcohol** (phenylmethanol), because it contains the $C_6H_5-CH_2-$ benzyl group.

3. **Mixing Up Vinyl/Allyl and 1-Propenyl/2-Propenyl Numbering:**
   - **Wrong:** Calling $CH_3-CH=CH-$ "allyl" or calling $-CH_2-CH=CH_2$ "1-propenyl".
   - **Right:** Numbering starts at the carbon with the free bond. Thus $CH_3-CH=CH-$ is **1-propenyl**, while $-CH_2-CH=CH_2$ is **2-propenyl (allyl)**.

4. **Forgetting Which Pentyl Radicals Are Optically Active:**
   - **Wrong:** Assuming $sec$-pentyl ($CH_3-CH_2-CH(CH_2CH_3)-$) is optically active.
   - **Right:** $CH_3-CH_2-CH(CH_2CH_3)-$ has two identical ethyl groups on the free-bond carbon, so it is *not* optically active. **Active $sec$-pentyl** is $CH_3-CH_2-CH_2-CH(CH_3)-$, which has four different groups once attached.

---

## Quick Check (Try It Yourself)

1. Identify the common name and IUPAC name of the radical $CH_3-CH(CH_3)-CH_2-CH_2-$.

<details>
<summary>Show Answer & Explanation</summary>

The radical has 5 carbons with one $-CH_3$ branch on the second-last carbon, so its common name is **isopentyl** (derived from isopentane). Numbering from the carbon with the free bond gives the methyl branch at carbon 3 on a 4-carbon chain, so its IUPAC name is **3-methylbutyl**.

</details>

2. Write the structures of **isopropenyl** and **propargyl** radicals and state their IUPAC names.

<details>
<summary>Show Answer & Explanation</summary>

- **Isopropenyl**: $CH_2=C(CH_3)-$, IUPAC name **1-methylethenyl** (formed by removing H from the middle carbon of propene).
- **Propargyl**: $-CH_2-C \equiv CH$, IUPAC name **2-propynyl** (formed by removing H from the $-CH_3$ group of propyne).

</details>

3. How do **benzyl**, **benzal**, and **benzo** radicals differ in valency and structure?

<details>
<summary>Show Answer & Explanation</summary>

All three are derived by removing hydrogen atoms from the $-CH_3$ side chain of toluene ($C_6H_5-CH_3$):
- **Benzyl** ($C_6H_5-CH_2-$) is **monovalent** (1 H removed).
- **Benzal / Benzylidene** ($C_6H_5-CH=$) is **bivalent** (2 H removed).
- **Benzo / Benzylidyne** ($C_6H_5-C\equiv$) is **trivalent** (3 H removed).

</details>

