## Introduction

Imagine walking into a massive pharmacy or chemical warehouse where thousands of bottles are labeled only with random nicknames no system, no pattern, and no clue what is actually inside. In organic chemistry, molecules can carry one, two, or even five different reactive groups at once. Without a universal naming grammar, two chemists talking about the same molecule could end up using completely different names, leading to confusion in research, medicine, and industry.

Think of an **IUPAC name** like a formal postal address for a molecule. Every component from the main street (the **parent carbon chain**) to the house number (the **locant**) and the most important landmark (the **principal functional group**) follows a strict, predictable order. When a molecule has multiple functional groups (a **polyfunctional compound**), IUPAC rules act like a tie-breaking hierarchy: one group is crowned the "boss" (written as the **secondary suffix** at the end of the name), while all other groups step down into supporting roles (written as **prefixes** at the front).

Before diving into polyfunctional compounds, make sure you are comfortable with:
- Identifying basic word roots ($\text{meth-}$, $\text{eth-}$, $\text{prop-}$, $\text{but-}$, $\text{pent-}$, $\text{hex-}$, $\text{hept-}$, etc.) and primary suffixes ($-\text{ane}$, $-\text{ene}$, $-\text{yne}$).
- Recognizing simple alkyl substituents such as methyl ($-\text{CH}_3$) and ethyl ($-\text{CH}_2\text{CH}_3$).

By the end of this lesson, you will know how to classify functional groups, select and number the principal carbon chain, use the complete 14-tier priority table (including carbon-included vs. carbon-excluded suffixes), and systematically name any functional or polyfunctional compound.

---

## The Anatomy of a Complete IUPAC Name

Before we compare functional groups, let us anchor ourselves in the master blueprint of every IUPAC name. Just as a sentence follows a grammatical order, a complete IUPAC name is assembled from five building blocks in a fixed sequence:

$$\text{Secondary Prefix} + \text{Primary Prefix} + \text{Word Root} + \text{Primary Suffix} + \text{Secondary Suffix}$$

Each piece has a specific job:
- **Secondary Prefix:** Names substituents and lower-priority functional groups (e.g., $\text{chloro-}$, $\text{amino-}$, $\text{oxo-}$).
- **Primary Prefix:** Distinguishes cyclic from acyclic systems (e.g., $\text{cyclo-}$ for rings; omitted for open chains).
- **Word Root:** Gives the number of carbons in the principal carbon chain (e.g., $\text{pent-}$ for 5, $\text{hept-}$ for 7).
- **Primary Suffix:** Indicates saturation or unsaturation ($-\text{ane}$, $-\text{ene}$, $-\text{yne}$).
- **Secondary Suffix:** Identifies the **principal functional group** the single highest-priority group in the molecule.

---

## Classification of Functional Groups

To select the right parent chain, you first need to know whether a functional group sits *inside* or *on* a carbon chain, or whether it *ends* the chain. Organic functional groups are divided into two structural classes:

```mermaid
flowchart TD
    A["Functional Groups"] --> B["Non-Chain-Terminating"]
    A --> C["Chain-Terminating"]
    B --> B1["–N=N– (Azo)"]
    B --> B2[">C=O (Ketone)"]
    B --> B3["–X (Halo)"]
    B --> B4["–C(=O)–O–C(=O)– (Anhydride)"]
    B --> B5["–O– (Ether)"]
    C --> C1["–COOH (Carboxylic acid)"]
    C --> C2["–COOR (Ester)"]
    C --> C3["–COX (Acid halide)"]
    C --> C4["–CONH₂ (Amide)"]
    C --> C5["–CN (Cyanide)"]
    C --> C6["–CHO (Aldehyde)"]
```

### Non-Chain-Terminating Functional Groups

**Non-chain-terminating functional groups** do not stop a carbon chain from continuing. Either they are attached as side atoms/groups (like $-\text{X}$ or $-\text{OH}$), or they sit between two carbon segments (like $>\text{C}=\text{O}$, $-\text{O}-$, $-\text{N}=\text{N}-$, or $-\text{C}(=\text{O})-\text{O}-\text{C}(=\text{O})-$). Because they do not force the chain to end, the parent chain can pass right through or past them.

Key examples of non-chain-terminating groups include:
1. $-\text{N}=\text{N}-$ (azo group)
2. $>\text{C}=\text{O}$ (ketone carbonyl)
3. $-\text{X}$ (halo group: $-\text{F}$, $-\text{Cl}$, $-\text{Br}$, $-\text{I}$)
4. $-\text{C}(=\text{O})-\text{O}-\text{C}(=\text{O})-$ (acid anhydride)
5. $-\text{O}-$ (ether linkage)

### Chain-Terminating Functional Groups

**Chain-terminating functional groups** have a carbon atom that already uses three of its four bonds to connect to heteroatoms (oxygen or nitrogen), leaving only **one** bond available to attach to the rest of the carbon skeleton. Because of that single attachment point, these groups always sit at the **end** of a carbon chain.

The six classic chain-terminating functional groups are:
1. $-\text{COOH}$ (carboxylic acid)
2. $-\text{COOR}$ (ester)
3. $-\text{COX}$ (acid halide)
4. $-\text{CONH}_2$ (amide)
5. $-\text{CN}$ (cyanide / nitrile)
6. $-\text{CHO}$ (aldehyde)

When one of these groups is the principal functional group in an open chain, its carbon atom is almost always numbered **C-1**.

---

## Parent Chain Selection and Numbering Priority

When a molecule contains functional groups, multiple bonds, and side chains, you cannot simply pick the longest chain at random. You must follow a strict hierarchy for both **choosing** the parent chain and **numbering** it.

### Rules for Parent Chain Selection

1. **Maximum functional groups and unsaturation:** Select the longest possible continuous carbon chain that contains the **principal functional group** and the **maximum number of multiple bonds** ($\text{C}=\text{C}$ and $\text{C}\equiv\text{C}$). Even if a longer chain exists, it is rejected if it leaves out the principal functional group or a multiple bond.
   - For example, in $\text{CH}_3-\text{CH}_2-\text{CH}(\text{CH}_2\text{OH})-\text{CH}_2-\text{CH}_3$, the longest straight chain has 5 carbons, but it misses the $-\text{CH}_2\text{OH}$ group. The correct parent chain contains **4 carbons** (including the carbon attached to $-\text{OH}$).
   - Similarly, in $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}(\text{CH}=\text{CH}_2)-\text{CH}_2-\text{COOC}_2\text{H}_5$, the longest chain has 6 carbons, but including the $-\text{CH}=\text{CH}_2$ double bond gives a **5-carbon** parent chain (`ethyl 3-propylpent-4-enoate` pattern, prioritizing unsaturation over raw length).
2. **Cyclic vs. acyclic parent chain:** If a functional group is attached to an open chain and a ring is also present, the main chain is chosen where the **principal functional group** lies (e.g., $1\text{-cyclohexylpropan-}2\text{-ol}$, where $-\text{OH}$ is on the 3-carbon chain). If the principal functional group is attached directly to the ring (e.g., $2\text{-propylcyclohexan-}1\text{-ol}$), the ring becomes the parent chain.
3. **Chain-terminating group directly on a ring:** When a chain-terminating functional group is attached directly to a ring, its carbon cannot be numbered as part of the ring. Therefore, the **ring** is taken as the parent chain and a **carbon-excluded special suffix** is used (such as `cyclohexanecarbonitrile` or `cyclohexanecarbaldehyde`).

### Rules for Numbering Priority

Once the parent chain is selected, number it from the end that gives the **lowest possible locant** according to the following strict priority order:

$$\text{Principal Functional Group} > \text{Double Bond } (\text{C}=\text{C}) > \text{Triple Bond } (\text{C}\equiv\text{C}) > \text{Substituents}$$

### Multiple Identical Chain-Terminating Groups

What if a molecule has **two** identical chain-terminating functional groups at opposite ends (such as two $-\text{COOH}$ groups or two $-\text{CN}$ groups)?
- Select the principal carbon chain so that it **includes both functional groups**.
- Number the chain from the end that gives the **lowest locant** to any unsaturation or substituent present.
- Use numerical prefixes (`di-`, `tri-`) before the suffix without dropping the final `-e` of the primary suffix:
  - $\text{HOOC}-\text{CH}_2-\text{CH}_2-\text{COOH} \rightarrow$ **Butane-1,4-dioic acid**
  - $\text{NC}-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_2-\text{CN} \rightarrow$ **2-Methylpentanedinitrile**

---

## Functional Group Priority Table (1 to 14)

In polyfunctional compounds, only **one** functional group the one highest in the priority table gets to be the **principal functional group** (written as the **secondary suffix**). Every other functional group present in the molecule is treated as a **substituent** and written as a **secondary prefix** in alphabetical order.

![General structure of a ketone functional group](assets/ketone-group-svg.webp)
*Figure: General structure of a ketone functional group (>C=O), a non-chain-terminating carbonyl group.*

![General structure of an aldehyde functional group](assets/aldehyde-group-svg.webp)
*Figure: General structure of an aldehyde functional group (-CHO), a chain-terminating carbonyl group.*

![General structure of a carboxylic acid functional group](assets/carboxylic-acid-group-svg.webp)
*Figure: General structure of the highest-priority carboxylic acid functional group (R-COOH).*

Notice that for chain-terminating groups (Entries 1, 4, 5, 6, 7, 8, and 9), there are often **two** suffix forms:
- **Carbon-included suffix** (shown with `(C)`): Used when the functional group's carbon is counted as part of the parent chain (e.g., `-oic acid`, `-nitrile`).
- **Carbon-excluded special suffix** (shown without `(C)`): Used when the functional group's carbon is *not* part of the parent chain, such as when the group is attached directly to a ring (e.g., `-carboxylic acid`, `-carbonitrile`, `-carbaldehyde`).

| Priority | Functional Group | Structure / Notation | Prefix (when subordinate) | Suffix (when principal) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Carboxylic acid | $-(\text{C})\text{OOH}$ (C included) / $-\text{COOH}$ (C excluded) | `carboxy` | `oic acid` / `carboxylic acid` |
| **2** | Sulphonic acid | $-\text{SO}_3\text{H}$ | `sulpho` | `sulphonic acid` |
| **3** | Anhydride | $-(\text{C}=\text{O})-\text{O}-(\text{C}=\text{O})-$ | $\times$ | `oic anhydride` |
| **4** | Ester | $-(\text{C})\text{OOR}$ (C included) / $-\text{COOR}$ (C excluded) | `alkoxycarbonyl` or `carbalkoxy` | `alkyl ... oate` / `alkyl ... carboxylate` |
| **5** | Acid halide | $-(\text{C})\text{OX}$ (C included) / $-\text{COX}$ (C excluded) | `haloformyl` | `oyl halide` / `carbonyl halide` |
| **6** | Amide | $-(\text{C})\text{ONH}_2$ (C included) / $-\text{CONH}_2$ (C excluded) | `carbamoyl` | `amide` / `carboxamide` |
| **7** | Cyanide (Nitrile) | $-(\text{C})\text{N}$ (C included) / $-\text{CN}$ (C excluded) | `cyano` | `nitrile` / `carbonitrile` |
| **8** | Isocyanide | $-\text{NC}$ ($-\text{N}\equiv\text{C}$) | `isocyano` or `carbylamino` | `isonitrile` |
| **9** | Aldehyde | $-\text{CHO}$ | `formyl` (or `oxo` when C included) | `al` (C included) / `carbaldehyde` (C excluded) |
| **10** | Ketone | $>\text{C}=\text{O}$ | `keto` / `oxo` | `one` |
| **11** | Alcohol | $-\text{OH}$ | `hydroxy` | `ol` |
| **12** | Thioalcohol | $-\text{SH}$ | `mercapto` | `thiol` |
| **13** | Amine | $-\text{NH}_2$ | `amino` | `amine` |
| **14** | Ether | $-\text{OR}$ | `alkoxy` | $\times$ |

### Groups Always Treated as Substituents

Certain functional groups **never** act as the principal functional group and have no secondary suffix. Regardless of whether the molecule is monofunctional or polyfunctional, they are **always** written as secondary prefixes:
- **Halo groups:** $-\text{F}$ (`fluoro`), $-\text{Cl}$ (`chloro`), $-\text{Br}$ (`bromo`), $-\text{I}$ (`iodo`)
- **Nitroso group:** $-\text{NO}$ (`nitroso`)
- **Nitro group:** $-\text{NO}_2$ (`nitro`)

---

## Worked Examples

Let us apply these rules step by step to six classic examples.

### Example 1: Polyfunctional Alcohol with Substituents

Name the compound: $\text{CH}_3-\text{CH}(\text{NH}_2)-\text{CH}(\text{Cl})-\text{CH}(\text{OH})-\text{CH}_3$

**Idea / Strategy:** Identify all functional groups, compare their priorities in the table to pick the principal functional group, and number from the end closest to it.

1. **Identify groups:** $-\text{OH}$ (alcohol, priority 11), $-\text{NH}_2$ (amine, priority 13), and $-\text{Cl}$ (halo, always a substituent).
2. **Principal functional group:** $-\text{OH}$ has higher priority than $-\text{NH}_2$ and $-\text{Cl}$, so $-\text{OH}$ gets the suffix `-ol`, while $-\text{NH}_2$ (`amino`) and $-\text{Cl}$ (`chloro`) act as prefixes.
3. **Select and number the chain:** The longest chain containing $-\text{OH}$ has 5 carbons (`pent-`). Number from the right so $-\text{OH}$ gets the lowest locant: $\text{C-1}$ is the rightmost $\text{CH}_3$, placing $-\text{OH}$ at $\text{C-2}$, $-\text{Cl}$ at $\text{C-3}$, and $-\text{NH}_2$ at $\text{C-4}$.
4. **Assemble alphabetically:** `amino` comes before `chloro`.

$$\text{4-amino-3-chloropentan-2-ol}$$

---

### Example 2: Carboxylic Acid with a Ketone Group

Name the compound: $\text{CH}_3-\text{C}(=\text{O})-\text{CH}_2-\text{COOH}$

**Idea / Strategy:** Compare $-\text{COOH}$ and $>\text{C}=\text{O}$ in the priority table; treat the lower-priority group as a prefix.

1. **Identify groups:** $-\text{COOH}$ (carboxylic acid, priority 1) and $>\text{C}=\text{O}$ (ketone, priority 10).
2. **Principal functional group:** $-\text{COOH} > >\text{C}=\text{O}$, so $-\text{COOH}$ takes the suffix `-oic acid` and the ketone oxygen is named with the prefix `oxo`.
3. **Select and number the chain:** The longest chain containing both groups has 4 carbons (`but-`), saturated (`-an-`). Numbering starts at the $-\text{COOH}$ carbon ($\text{C-1}$), placing the ketone carbonyl at $\text{C-3}$.
4. **Assemble the name:**

$$\text{3-oxobutan-1-oic acid}$$

---

### Example 3: Aldehyde with a Ketone Group

Name the compound: $\text{CH}_3-\text{C}(=\text{O})-\text{CH}_2-\text{CH}_2-\text{CHO}$

**Idea / Strategy:** Between an aldehyde and a ketone, the aldehyde ranks higher (priority 9 vs. 10) and takes carbon 1.

1. **Identify groups:** $-\text{CHO}$ (aldehyde, priority 9) and $>\text{C}=\text{O}$ (ketone, priority 10).
2. **Principal functional group:** $-\text{CHO} > >\text{C}=\text{O}$, so $-\text{CHO}$ takes the suffix `-al` and the ketone takes the prefix `oxo`.
3. **Select and number the chain:** The chain has 5 carbons (`pent-`), numbered from the $-\text{CHO}$ carbon as $\text{C-1}$, which puts the $>\text{C}=\text{O}$ at $\text{C-4}$.
4. **Assemble the name:**

$$\text{4-oxopentan-1-al}$$

---

### Example 4: Carboxylic Acid with Both Ketone and Aldehyde Groups

Name the compound: $\text{O}=\text{CH}-\text{CH}_2-\text{CH}_2-\text{C}(=\text{O})-\text{CH}_2-\text{COOH}$

**Idea / Strategy:** $-\text{COOH}$ (priority 1) outranks both $-\text{CHO}$ (priority 9) and $>\text{C}=\text{O}$ (priority 10). Notice the two valid ways to handle the terminal $-\text{CHO}$ group.

1. **Principal functional group:** $-\text{COOH}$ is at $\text{C-1}$ and takes the suffix `-oic acid`.
2. **Method A (include the $-\text{CHO}$ carbon in the parent chain):**
   - The chain has 6 carbons (`hex-`), with carbonyl oxygens (`=O`) at $\text{C-3}$ and $\text{C-6}$.
   - Both are denoted by `oxo` prefixes, giving **3,6-dioxohexanoic acid**.
3. **Method B (treat the entire $-\text{CHO}$ group as a `formyl` substituent):**
   - The parent chain has 5 carbons (`pent-`), with the ketone at $\text{C-3}$ (`3-oxo`) and the $-\text{CHO}$ group attached to $\text{C-5}$ (`5-formyl`).
   - Listing prefixes alphabetically (`formyl` before `oxo`) gives **5-formyl-3-oxopentanoic acid**.

$$\text{3,6-dioxohexanoic acid} \quad \text{or} \quad \text{5-formyl-3-oxopentanoic acid}$$

---

### Example 5: Branched Nitrile

Name the compound: $\text{NC}-\text{CH}_2-\text{CH}(\text{C}_2\text{H}_5)-\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}_2-\text{CH}_3$

**Idea / Strategy:** Include the carbon of the $-\text{CN}$ group as $\text{C-1}$ and find the longest carbon chain extending from it.

1. **Identify the functional group:** $-\text{CN}$ (cyanide/nitrile, priority 7). Because its carbon is part of the chain, use the suffix `-nitrile`.
2. **Select and number the chain:** Starting at the $-\text{CN}$ carbon ($\text{C-1}$), the longest continuous chain has 7 carbons (`hept-`). There are no multiple bonds, so the primary suffix is `-ane-` (note: the final `e` of `ane` is retained before `nitrile` because `n` is a consonant).
3. **Locate substituents:** $\text{C-3}$ carries an ethyl group ($-\text{CH}_2\text{CH}_3$) and $\text{C-5}$ carries a methyl group ($-\text{CH}_3$).
4. **Assemble alphabetically:** `ethyl` before `methyl`.

$$\text{3-ethyl-5-methylheptanenitrile}$$

---

### Example 6: Unsaturated Branched Aldehyde

Name the compound: $\text{CH}_3-\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}=\text{CH}-\text{CH}_2-\text{CHO}$

**Idea / Strategy:** Include both the $-\text{CHO}$ group and the $\text{C}=\text{C}$ double bond in the parent chain, numbering from $-\text{CHO}$ as $\text{C-1}$.

1. **Identify groups:** $-\text{CHO}$ (aldehyde, priority 9) and a $\text{C}=\text{C}$ double bond.
2. **Select and number the chain:** The longest chain containing both $-\text{CHO}$ and the double bond has 7 carbons (`hept-`). Numbering from the $-\text{CHO}$ carbon ($\text{C-1}$) places the double bond between $\text{C-3}$ and $\text{C-4}$ (locant `3-en`) and the methyl substituent at $\text{C-5}$.
3. **Assemble the name:** Drop the final `e` of `-ene` before `-al`.

$$\text{5-methylhept-3-en-1-al}$$

---

## Quick Formula Summary

| Quantity / Rule | Formula / Sequence | Meaning / Application |
| :--- | :--- | :--- |
| Complete IUPAC Name | $\text{Sec. Prefix} + \text{Pri. Prefix} + \text{Word Root} + \text{Pri. Suffix} + \text{Sec. Suffix}$ | Fixed assembly order for every organic compound |
| Numbering Priority | $\text{Principal FG} > \text{Double Bond} > \text{Triple Bond} > \text{Substituents}$ | Determines which end of the parent chain gets $\text{C-1}$ |
| Carbon-Included vs. Excluded | $-(\text{C})\text{OOH}$ (`-oic acid`) vs. $-\text{COOH}$ (`-carboxylic acid`) | Use carbon-excluded suffix when the FG carbon is outside the parent chain (e.g., on a ring) |
| Multiple Identical Terminating FGs | $\text{Alkane-}1,n\text{-dioic acid}$ / $\text{Alkanedinitrile}$ | Include both terminal FGs in the chain; retain `-e` before `di-` |
| Always-Substituent Groups | $-\text{X}$ (`halo`), $-\text{NO}$ (`nitroso`), $-\text{NO}_2$ (`nitro`), $-\text{OR}$ (`alkoxy`) | Never act as principal functional groups; always prefixes |

---

## Common Mistakes and JEE Traps

- **Trap 1: Picking the longest chain instead of the functional-group chain.**
  - *Wrong:* Choosing a 5-carbon chain in $\text{CH}_3-\text{CH}_2-\text{CH}(\text{CH}_2\text{OH})-\text{CH}_2-\text{CH}_3$ and calling it a pentane derivative.
  - *Right:* The parent chain **must** contain the principal functional group ($-\text{OH}$), giving a 4-carbon chain (`2-ethylbutan-1-ol`).
- **Trap 2: Forgetting to count the carbon of a chain-terminating group.**
  - *Wrong:* Counting only the $\text{CH}_2$ carbons in $\text{CH}_3-\text{CH}_2-\text{CN}$ and naming it ethanenitrile.
  - *Right:* The carbon of $-\text{CN}$ is $\text{C-1}$ of the open chain, so $\text{CH}_3-\text{CH}_2-\text{CN}$ has 3 carbons: **propanenitrile**.
- **Trap 3: Using `-oic acid` or `-nitrile` when the group is directly attached to a ring.**
  - *Wrong:* Naming $\text{C}_6\text{H}_{11}-\text{CN}$ as cyclohexanenitrile.
  - *Right:* Because the $-\text{CN}$ carbon is outside the cyclohexane ring, use the carbon-excluded special suffix: **cyclohexanecarbonitrile**.
- **Trap 4: Giving a lower locant to a substituent or double bond than to the principal functional group.**
  - *Wrong:* Numbering $\text{CH}_3-\text{CH}(\text{NH}_2)-\text{CH}(\text{Cl})-\text{CH}(\text{OH})-\text{CH}_3$ from the left to give $-\text{NH}_2$ locant 2.
  - *Right:* Principal functional group ($-\text{OH}$) always beats substituents, so number from the right to get **4-amino-3-chloropentan-2-ol**.

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following functional groups is **non-chain-terminating**?
A) $-\text{CONH}_2$
B) $-\text{CHO}$
C) $>\text{C}=\text{O}$
D) $-\text{CN}$

<details>
<summary>Show Answer & Explanation</summary>

**Correct Answer:** C) $>\text{C}=\text{O}$

A ketone carbonyl ($>\text{C}=\text{O}$) sits inside a carbon chain with two carbon-carbon attachments, so it does not terminate the chain. In contrast, $-\text{CONH}_2$, $-\text{CHO}$, and $-\text{CN}$ have only one free valence and always sit at the end of a chain.

</details>

**Question 2:** What is the correct IUPAC prefix and carbon-excluded suffix for an **acid halide** ($-\text{COX}$) when it is (a) a subordinate group and (b) the principal group directly attached to a ring?

<details>
<summary>Show Answer & Explanation</summary>

(a) When subordinate (lower priority than another group such as $-\text{COOH}$), $-\text{COX}$ uses the prefix **`haloformyl`**.
(b) When it is the principal functional group attached directly to a ring (carbon excluded from the parent ring), it uses the special suffix **`carbonyl halide`** (instead of `-oyl halide`).

</details>

**Question 3:** Write the IUPAC name of $\text{HOOC}-\text{CH}_2-\text{CH}_2-\text{COOH}$ and explain why the `-e` of `butane` is retained.

<details>
<summary>Show Answer & Explanation</summary>

**IUPAC Name:** **Butane-1,4-dioic acid**

Both $-\text{COOH}$ groups are identical chain-terminating groups, so the 4-carbon chain (`butane`) includes both carbons ($\text{C-1}$ and $\text{C-4}$). Because the suffix begins with the consonant `d` (`dioic acid`), the final `-e` of `butane` is retained.

</details>

