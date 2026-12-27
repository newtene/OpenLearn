## Introduction

Imagine you are trying to figure out the exact layout of a train made of linked cars, but you cannot see inside the couplings. If you had a specialized tool that only uncoupled cars carrying matching red flags on adjacent cars, counting the uncoupled pieces would immediately tell you how many flagged cars were lined up next to each other. In organic chemistry, **periodic acid ($\text{HIO}_4$)** works in a remarkably similar way for **diols** and **polyols** alcohols containing two or more $-\text{OH}$ (hydroxyl) groups.

When $-\text{OH}$ groups are attached to **vicinal** (adjacent) carbon atoms, $\text{HIO}_4$ selectively cleaves the carbon–carbon bond between them and oxidizes those carbons into **aldehydes** and **ketones** (or **carboxylic acids** when an interior carbon in a polyol chain is cleaved on both sides). Because each vicinal cleavage corresponds to a specific pair of adjacent functional groups, chemists use this reaction not only to synthesize carbonyl compounds, but also to **identify the number of $-\text{OH}$ groups in a polyol**.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Recognizing **monohydric** (one $-\text{OH}$), **dihydric** (two $-\text{OH}$, such as glycol), and **polyhydric** (polyol) aliphatic alcohols, where $-\text{OH}$ is attached to an $sp^3$ carbon.
- Distinguishing **vicinal** (adjacent, $1,2$-) positions from non-adjacent ($1,3$- or farther) positions on a carbon chain.
- Recognizing basic carbonyl functional groups: **aldehydes** ($-\text{CHO}$), **ketones** ($>\text{C}=\text{O}$), and **carboxylic acids** ($-\text{COOH}$).

---

## What Is Periodic Acid ($\text{HIO}_4$) Oxidation?

When diols or polyols in which $-\text{OH}$ groups are attached to **vicinal carbon atoms** react with **periodic acid ($\text{HIO}_4$)**, the carbon–carbon ($\text{C}-\text{C}$) bond connecting those adjacent carbons breaks, forming **aldehydes** and **ketones** (and carboxylic acids for doubly cleaved interior carbons).

![Chemical scheme of the Malaprade periodic acid oxidation of a vicinal diol](assets/malaprade-reaction.webp)
*Figure: Periodic acid oxidation (Malaprade reaction) cleaving a vicinal diol into carbonyl products.*

### The Bond-Cleavage Intuition

To predict the exact products of $\text{HIO}_4$ cleavage without memorizing every case, think of the reaction as a simple two-step accounting rule:

1. **Cleave the $\text{C}-\text{C}$ bond** between the two adjacent functional carbons and **attach one $-\text{OH}$ group to each cleaved carbon** (so each carbon gains an extra $-\text{OH}$ for every $\text{C}-\text{C}$ bond broken at that atom).
2. **Eliminate water ($\text{H}_2\text{O}$)** whenever a single carbon ends up holding two (or three) $-\text{OH}$ groups two $-\text{OH}$ groups on the same carbon lose one $\text{H}_2\text{O}$ molecule to form a $\text{C}=\text{O}$ double bond.

Let us see how this works for a general vicinal $\text{C}-\text{C}$ bond:

$$
-\text{C}(\text{OH})-\text{C}(\text{OH})- \xrightarrow{\text{HIO}_4} -\text{C}(\text{OH})_2 + (\text{HO})_2\text{C}- \xrightarrow{-2\text{H}_2\text{O}} -\text{C}(=\text{O}) + \text{O}=\text{C}-
$$

Notice why this is so useful analytically: if a polyol has $n$ adjacent $-\text{OH}$ groups in a continuous chain, there are $(n - 1)$ vicinal $\text{C}-\text{C}$ bonds between them. Breaking those $(n - 1)$ bonds consumes $(n - 1)$ equivalents of $\text{HIO}_4$ and produces $n$ one-carbon (or end-group) fragments, directly revealing the **number of $-\text{OH}$ groups in the polyol**.

---

## Structural Condition for Oxidation by $\text{HIO}_4$

Not every molecule with $-\text{OH}$ or $\text{C}=\text{O}$ groups reacts with $\text{HIO}_4$. For oxidation by $\text{HIO}_4$ to occur, the molecule must satisfy a strict **adjacency requirement**:

![General glycol cleavage reaction scheme showing vicinal diol bond cleavage](assets/glycol-cleavage.webp)
*Figure: General glycol cleavage of a vicinal diol into two carbonyl compounds.*

> **Condition for oxidation by $\text{HIO}_4$:** At least **two $-\text{OH}$ groups**, OR **two $\text{C}=\text{O}$ groups**, OR **one $-\text{OH}$ group and one $\text{C}=\text{O}$ group** must be on **adjacent (vicinal) carbons**.

The table below summarizes which structural pairs on adjacent carbons undergo cleavage with $\text{HIO}_4$ and which do not.

| Functional Groups on Adjacent Carbons | Structural Motif | Reacts with $\text{HIO}_4$? | Reason |
| :--- | :--- | :--- | :--- |
| Two $-\text{OH}$ groups (vicinal diol) | $-\text{CH}(\text{OH})-\text{CH}(\text{OH})-$ | Yes | Meets the "at least two $-\text{OH}$ on adjacent carbons" condition |
| One $-\text{OH}$ and one $\text{C}=\text{O}$ group | $-\text{CH}(\text{OH})-\text{C}(=\text{O})-$ | Yes | Meets the "one $-\text{OH}$ and one $\text{C}=\text{O}$ on adjacent carbons" condition |
| Two $\text{C}=\text{O}$ groups ($\alpha$-dicarbonyl) | $-\text{C}(=\text{O})-\text{C}(=\text{O})-$ | Yes | Meets the "two $\text{C}=\text{O}$ on adjacent carbons" condition |
| Two $-\text{OH}$ groups separated by a $\text{CH}_2$ ($1,3$-diol) | $-\text{CH}(\text{OH})-\text{CH}_2-\text{CH}(\text{OH})-$ | No | Functional groups are not on adjacent carbons |
| Only one $-\text{OH}$ group (monohydric alcohol) | $\text{R}-\text{CH}_2-\text{OH}$ | No | Needs a second $-\text{OH}$ or $\text{C}=\text{O}$ on an adjacent carbon |

You can use the following decision flowchart to check whether any given molecule will react with $\text{HIO}_4$ and how to find its products.

```mermaid
flowchart TD
    A["Inspect adjacent C-C bonds in molecule"] --> B{"Does an adjacent C-C pair have 2 -OH, 2 C=O, or 1 -OH + 1 C=O?"}
    B -- "No" --> C["No reaction with HIO4"]
    B -- "Yes" --> D["Cleave that adjacent C-C bond"]
    D --> E["Attach one -OH to each cleaved carbon"]
    E --> F["Remove H2O from carbons with 2 or 3 -OH groups"]
    F --> G["Read final products: aldehydes, ketones, or carboxylic acids"]
```

---

## Progressive Worked Examples

### Example 1: Cleavage of Ethylene Glycol

**Problem:** Predict the products formed when **ethylene glycol** ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$) is treated with $\text{HIO}_4$.

**Idea / Strategy:** Check whether the two $-\text{OH}$ groups are on adjacent carbons. If they are, cleave the $\text{C}-\text{C}$ bond between them, add $-\text{OH}$ to each carbon, and eliminate $\text{H}_2\text{O}$ from each geminal diol intermediate.

**Step 1: Verify the structural condition.**
Ethylene glycol has the structure $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$. The two $-\text{OH}$ groups are attached to adjacent (vicinal) carbons $\text{C}_1$ and $\text{C}_2$, so oxidation by $\text{HIO}_4$ takes place.

**Step 2: Cleave the vicinal $\text{C}-\text{C}$ bond and attach $-\text{OH}$ to each carbon.**
Breaking the $\text{C}_1-\text{C}_2$ bond and adding one $-\text{OH}$ to each carbon gives two identical geminal diol intermediates:

$$
\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH} \xrightarrow{\text{HIO}_4} \text{HO}-\text{CH}_2-\text{OH} + \text{HO}-\text{CH}_2-\text{OH}
$$

**Step 3: Eliminate water ($\text{H}_2\text{O}$) to form carbonyl products.**
Each $\text{HO}-\text{CH}_2-\text{OH}$ unit has two $-\text{OH}$ groups on the same carbon, so each loses one $\text{H}_2\text{O}$ molecule ($-2\text{H}_2\text{O}$ in total):

$$
\text{HO}-\text{CH}_2-\text{OH} + \text{HO}-\text{CH}_2-\text{OH} \xrightarrow{-2\text{H}_2\text{O}} \text{HCHO} + \text{HCHO}
$$

**Answer:** Ethylene glycol reacts with $\text{HIO}_4$ to form **two molecules of formaldehyde ($\text{HCHO}$)** with the loss of $2\text{H}_2\text{O}$.

---

### Example 2: Cleavage of Glycerol (A Triol)

**Problem:** Predict the products formed when **glycerol** ($\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH}$) is treated with $\text{HIO}_4$.

**Idea / Strategy:** Glycerol has three $-\text{OH}$ groups on three consecutive carbons, meaning there are **two** vicinal $\text{C}-\text{C}$ bonds that satisfy the $\text{HIO}_4$ condition. Cleave both bonds, attach $-\text{OH}$ for every bond broken at each carbon, and eliminate $\text{H}_2\text{O}$ to see why the terminal carbons give an aldehyde while the middle carbon gives a carboxylic acid.

**Step 1: Identify all qualifying vicinal $\text{C}-\text{C}$ bonds.**
In glycerol, $\text{C}_1$ and $\text{C}_2$ both carry $-\text{OH}$, and $\text{C}_2$ and $\text{C}_3$ both carry $-\text{OH}$. Therefore, both the $\text{C}_1-\text{C}_2$ bond and the $\text{C}_2-\text{C}_3$ bond are cleaved.

**Step 2: Cleave both bonds and attach $-\text{OH}$ at each broken valency.**
- Terminal $\text{C}_1$ breaks one bond, gaining one $-\text{OH}$ to become $\text{HO}-\text{CH}_2-\text{OH}$.
- Middle $\text{C}_2$ breaks **two** bonds (one on the left, one on the right), gaining **two** $-\text{OH}$ groups in addition to its original $-\text{OH}$, becoming $\text{HC}(\text{OH})_3$.
- Terminal $\text{C}_3$ breaks one bond, gaining one $-\text{OH}$ to become $\text{HO}-\text{CH}_2-\text{OH}$.

$$
\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH} \xrightarrow{\text{HIO}_4} \text{HO}-\text{CH}_2-\text{OH} + \text{HC}(\text{OH})_3 + \text{HO}-\text{CH}_2-\text{OH}
$$

**Step 3: Eliminate water ($\text{H}_2\text{O}$) from each intermediate.**
Each of the three intermediates loses one molecule of $\text{H}_2\text{O}$ ($-3\text{H}_2\text{O}$ in total):
- Left $\text{HO}-\text{CH}_2-\text{OH} \xrightarrow{-\text{H}_2\text{O}} \text{HCHO}$
- Middle $\text{HC}(\text{OH})_3 \xrightarrow{-\text{H}_2\text{O}} \text{HCOOH}$
- Right $\text{HO}-\text{CH}_2-\text{OH} \xrightarrow{-\text{H}_2\text{O}} \text{HCHO}$

$$
\text{HO}-\text{CH}_2-\text{OH} + \text{HC}(\text{OH})_3 + \text{HO}-\text{CH}_2-\text{OH} \xrightarrow{-3\text{H}_2\text{O}} \text{HCHO} + \text{HCOOH} + \text{HCHO}
$$

**Answer:** Glycerol reacts with $\text{HIO}_4$ to form **two molecules of formaldehyde ($\text{HCHO}$) and one molecule of formic acid ($\text{HCOOH}$)** with the loss of $3\text{H}_2\text{O}$.

---

### Example 3: Testing Reactivity and Counting $-\text{OH}$ Groups in Polyols

**Problem:** A student has two unknown diols: Compound X ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$, a $1,3$-diol) and Compound Y ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{CH}_3$, a $2,3$-diol). Which compound reacts with $\text{HIO}_4$, what product(s) does it give, and how does the reaction help identify the number of $-\text{OH}$ groups?

**Idea / Strategy:** Check the adjacency condition for both compounds. Only a compound with $-\text{OH}$ (or $\text{C}=\text{O}$) groups on **adjacent** carbons will cleave. For the reactive compound, apply the cleave-and-hydrate rule.

**Step 1: Check Compound X ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$).**
Here, the $-\text{OH}$ groups are on $\text{C}_1$ and $\text{C}_3$, separated by a $-\text{CH}_2-$ carbon ($\text{C}_2$). Because the $-\text{OH}$ groups are **not** on adjacent carbons, Compound X gives **no reaction** with $\text{HIO}_4$.

**Step 2: Check Compound Y ($\text{CH}_3-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{CH}_3$).**
Here, the two $-\text{OH}$ groups are on adjacent carbons ($\text{C}_2$ and $\text{C}_3$). Thus, Compound Y satisfies the condition for oxidation by $\text{HIO}_4$.

**Step 3: Cleave the $\text{C}_2-\text{C}_3$ bond of Compound Y and eliminate water.**
Cleaving the $\text{C}_2-\text{C}_3$ bond and adding $-\text{OH}$ to each cleaved carbon gives two identical $\text{CH}_3-\text{CH}(\text{OH})_2$ intermediates, which lose $2\text{H}_2\text{O}$:

$$
\text{CH}_3-\text{CH}(\text{OH})-\text{CH}(\text{OH})-\text{CH}_3 \xrightarrow{\text{HIO}_4} 2\,\text{CH}_3-\text{CH}(\text{OH})_2 \xrightarrow{-2\text{H}_2\text{O}} 2\,\text{CH}_3\text{CHO}
$$

**Step 4: Connect to $-\text{OH}$ group counting.**
Each $\text{HIO}_4$ cleavage occurs at a vicinal pair, and in a continuous polyol chain, the number of cleaved fragments (here $2$ molecules of acetaldehyde, $\text{CH}_3\text{CHO}$) and the number of vicinal bonds broken ($1$ bond) confirm that Compound Y has $2$ adjacent $-\text{OH}$ groups.

**Answer:** Only **Compound Y** reacts with $\text{HIO}_4$, yielding **two molecules of acetaldehyde ($\text{CH}_3\text{CHO}$)**; Compound X does not react because its $-\text{OH}$ groups are not vicinal.

---

## Quick Formula Summary

| Quantity / Transformation | Formula / Rule | Meaning / Application |
| :--- | :--- | :--- |
| Adjacency condition | At least $2\text{ }(-\text{OH})$, or $2\text{ }(\text{C}=\text{O})$, or $1\text{ }(-\text{OH}) + 1\text{ }(\text{C}=\text{O})$ on adjacent carbons | Determines whether a compound reacts with $\text{HIO}_4$ |
| Ethylene glycol cleavage | $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH} \xrightarrow{\text{HIO}_4,\, -2\text{H}_2\text{O}} 2\,\text{HCHO}$ | Cleaves $1$ vicinal $\text{C}-\text{C}$ bond to give $2$ formaldehyde molecules |
| Glycerol cleavage | $\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH} \xrightarrow{\text{HIO}_4,\, -3\text{H}_2\text{O}} 2\,\text{HCHO} + \text{HCOOH}$ | Cleaves $2$ vicinal $\text{C}-\text{C}$ bonds; interior $-\text{CH}(\text{OH})-$ forms formic acid |
| Terminal $-\text{CH}_2\text{OH}$ product | $-\text{CH}_2\text{OH} \rightarrow \text{HCHO}$ | End $-\text{CH}_2\text{OH}$ group on a vicinal chain becomes formaldehyde |
| Interior $-\text{CH}(\text{OH})-$ product | $-\text{CH}(\text{OH})- \rightarrow \text{HCOOH}$ | Middle $-\text{CH}(\text{OH})-$ group cleaved on both sides becomes formic acid |

---

## Common Mistakes and JEE Traps

1. **Assuming any diol reacts with $\text{HIO}_4$**
   - **Wrong:** Thinking $1,3$-propanediol ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$) or $1,4$-butanediol cleaves with $\text{HIO}_4$ just because it has two $-\text{OH}$ groups.
   - **Right:** $\text{HIO}_4$ only cleaves bonds between **adjacent** carbons bearing at least two $-\text{OH}$, two $\text{C}=\text{O}$, or one $-\text{OH}$ and one $\text{C}=\text{O}$. Non-adjacent diols do not react.

2. **Forgetting that $\alpha$-hydroxy carbonyls and $\alpha$-dicarbonyls also react**
   - **Wrong:** Checking only for two adjacent $-\text{OH}$ groups and concluding that $-\text{CH}(\text{OH})-\text{C}(=\text{O})-$ or $-\text{C}(=\text{O})-\text{C}(=\text{O})-$ will not react.
   - **Right:** The condition explicitly includes **two $\text{C}=\text{O}$ groups** or **one $-\text{OH}$ and one $\text{C}=\text{O}$ group** on adjacent carbons.

3. **Predicting an aldehyde instead of a carboxylic acid for an interior $-\text{CH}(\text{OH})-$ carbon in a polyol**
   - **Wrong:** Treating the middle carbon of glycerol ($\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH}$) as forming $\text{HCHO}$ or $\text{CO}_2$.
   - **Right:** Because the middle $-\text{CH}(\text{OH})-$ carbon is cleaved on **both** sides, it gains two $-\text{OH}$ groups to form $\text{HC}(\text{OH})_3$, which loses $\text{H}_2\text{O}$ to give **formic acid ($\text{HCOOH}$)**.

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following compounds will **not** undergo oxidation with $\text{HIO}_4$: (a) $\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$, (b) $\text{HO}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$, or (c) $\text{CH}_3-\text{C}(=\text{O})-\text{CH}(\text{OH})-\text{CH}_3$?

<details>
<summary>Show Answer & Explanation</summary>

Compound **(b) $\text{HO}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$** will **not** undergo oxidation with $\text{HIO}_4$.

Its two $-\text{OH}$ groups are on $\text{C}_1$ and $\text{C}_3$, which are not adjacent carbons. Compound (a) has two $-\text{OH}$ groups on adjacent carbons, and compound (c) has one $\text{C}=\text{O}$ group and one $-\text{OH}$ group on adjacent carbons, so both (a) and (c) satisfy the $\text{HIO}_4$ oxidation condition.

</details>

**Question 2:** In the $\text{HIO}_4$ oxidation of glycerol ($\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_2-\text{OH}$), how many molecules of $\text{H}_2\text{O}$ are eliminated in total from the hydrated intermediates, and what is the product formed from the middle carbon?

<details>
<summary>Show Answer & Explanation</summary>

A total of **$3\text{H}_2\text{O}$** molecules are eliminated, and the middle carbon forms **formic acid ($\text{HCOOH}$)**.

Cleaving both vicinal $\text{C}-\text{C}$ bonds gives $\text{HO}-\text{CH}_2-\text{OH}$, $\text{HC}(\text{OH})_3$, and $\text{HO}-\text{CH}_2-\text{OH}$:

$$
\text{HO}-\text{CH}_2-\text{OH} + \text{HC}(\text{OH})_3 + \text{HO}-\text{CH}_2-\text{OH} \xrightarrow{-3\text{H}_2\text{O}} \text{HCHO} + \text{HCOOH} + \text{HCHO}
$$

</details>

**Question 3:** What product(s) are formed when $\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_3$ (propane-$1,2$-diol) reacts with $\text{HIO}_4$?

<details>
<summary>Show Answer & Explanation</summary>

Propane-$1,2$-diol forms **one molecule of formaldehyde ($\text{HCHO}$)** and **one molecule of acetaldehyde ($\text{CH}_3\text{CHO}$)**.

Cleaving the $\text{C}_1-\text{C}_2$ bond and attaching one $-\text{OH}$ to each carbon gives $\text{HO}-\text{CH}_2-\text{OH}$ and $\text{CH}_3-\text{CH}(\text{OH})_2$, which lose $2\text{H}_2\text{O}$:

$$
\text{HO}-\text{CH}_2-\text{CH}(\text{OH})-\text{CH}_3 \xrightarrow{\text{HIO}_4,\, -2\text{H}_2\text{O}} \text{HCHO} + \text{CH}_3\text{CHO}
$$

</details>

