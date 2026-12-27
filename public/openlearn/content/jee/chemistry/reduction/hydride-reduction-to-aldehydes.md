## Introduction

Imagine trying to toast a slice of bread just enough to make it warm and golden, without letting it burn into charcoal. If you use a blowtorch at full blast, the bread goes straight past golden to burnt in a split second. In organic chemistry, reducing carboxylic acid derivatives such as acyl halides, esters, and nitriles to **aldehydes** faces the exact same challenge. Aldehydes themselves are reactive toward strong reducing agents and are easily over-reduced all the way to **alcohols** (or amines in the case of nitriles).

Why does this matter? Aldehydes ($\text{R}-\text{CH}=\text{O}$) are among the most versatile building blocks in organic synthesis, used to make fragrances, pharmaceuticals, polymers, and fine chemicals. Learning how to stop a reduction cleanly at the aldehyde stage using specialized bulky hydride reagents like **lithium tri-tert-butoxyaluminium hydride** ($\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3$) and **DIBAL-H** at **$-78^\circ\text{C}$** gives you precise control over functional group transformations.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Recognizing functional groups: acyl chlorides ($\text{RCOCl}$), esters ($\text{RCOOR}'$), nitriles ($\text{R}-\text{C}\equiv\text{N}$), and aldehydes ($\text{RCHO}$).
- The basic idea of reduction in organic chemistry as the addition of hydride ($\text{H}^-$) or hydrogen to a polar multiple bond ($\text{C}=\text{O}$ or $\text{C}\equiv\text{N}$).

---

## Why Partial Reduction Needs Mild Reagents and Low Temperature

When a strong, unhindered reducing agent reacts with an acyl chloride or ester, it does not stop at the aldehyde. Because the aldehyde product is also electrophilic at its carbonyl carbon, a second equivalent of hydride attacks it immediately, leading to over-reduction.

![Chemical structure of the diisobutylaluminium hydride (DIBAL-H) dimer](assets/dibal-h-dimer.webp)
*Figure: Structure of diisobutylaluminium hydride (DIBAL-H) shown in its dimeric form, illustrating the bulky isobutyl groups attached to aluminium.*

To stop cleanly at the aldehyde stage, chemists control two levers:
1. **Steric bulk on the reagent:** Replacing small hydrogen atoms on aluminium with bulky groups (such as *tert*-butoxy or isobutyl groups) moderates the reagent's reactivity.
2. **Low temperature ($-78^\circ\text{C}$):** Keeping the reaction cold stabilizes the tetrahedral or iminium intermediate formed after a single hydride transfer. Because this intermediate does not break down into a free aldehyde until water ($\text{H}_2\text{O}$) is added in a separate second step, no free aldehyde is present in the flask to react with remaining hydride.

```mermaid
flowchart LR
    A["Acyl Chloride, Ester, or Nitrile"] -->|"(i) Mild/Bulky Hydride at -78 °C"| B["Stabilized Intermediate (No free aldehyde yet)"]
    B -->|"(ii) H2O hydrolysis"| C["Aldehyde (RCHO)"]
```

---

## Reduction of Acyl Chlorides to Aldehydes

Acyl chlorides ($\text{RCOCl}$) are the most reactive carboxylic acid derivatives. To reduce them partially to aldehydes without forming primary alcohols, we treat them with either **lithium tri-*tert*-butoxyaluminium hydride**, $\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3$ (often written as $\text{LiAlH}(t\text{-BuO})_3$), or **DIBAL-H** at **$-78^\circ\text{C}$**, followed by aqueous workup ($\text{H}_2\text{O}$).

### General Reaction for Acyl Chlorides

Intuitively, the bulky *tert*-butoxy groups around aluminium leave only one hydride ion available and slow down its reactivity enough that it selectively attacks the very electrophilic acyl chloride, rather than over-reducing the product.

$$
\text{R}-\text{C}(=\text{O})-\text{Cl} \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{DIBAL-H or }\text{LiAlH}(t\text{-BuO})_3,\,-78^\circ\text{C}} \text{R}-\text{C}(=\text{O})-\text{H}
$$

### Step-by-Step Breakdown

1. **Step (i)   Hydride transfer at $-78^\circ\text{C}$:** The acyl chloride reacts with $\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3$ or $\text{DIBAL-H}$ at $-78^\circ\text{C}$. A single hydride ($\text{H}^-$) adds to the carbonyl carbon, and chloride ($\text{Cl}^-$) is displaced (or held in a cold complex).
2. **Step (ii)   Hydrolysis with $\text{H}_2\text{O}$:** Adding water completes the workup and yields the aldehyde $\text{RCHO}$.

---

## Reduction of Esters to Aldehydes

Esters ($\text{RCOOR}'$) are less reactive than acyl chlorides, so they require **DIBAL-H** (diisobutylaluminium hydride) in **hexane** at **$-78^\circ\text{C}$**, followed by **hydrolysis of the intermediate with $\text{H}_2\text{O}$**.

![Reaction mechanism for DIBAL-H reduction of an ester to an aldehyde](assets/dibal-h-reduction-mechanism.webp)
*Figure: Mechanism of DIBAL-H reduction of an ester at low temperature followed by hydrolysis to yield the aldehyde.*

### General Reaction for Esters

At $-78^\circ\text{C}$ in a non-polar solvent like hexane, DIBAL-H transfers one hydride to the ester carbonyl carbon to form a stable tetrahedral aluminium alkoxide intermediate. Because this intermediate does not collapse to the aldehyde at $-78^\circ\text{C}$, further reduction is prevented until water is added.

$$
\text{R}-\text{C}(=\text{O})-\text{OR}' \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{DIBAL-H, hexane, }-78^\circ\text{C}} \text{R}-\text{C}(=\text{O})-\text{H}
$$

### Step-by-Step Breakdown

1. **Step (i)   Low-temperature reduction:** Treat $\text{RCOOR}'$ with $\text{DIBAL-H}$ in hexane at $-78^\circ\text{C}$. One hydride adds to the ester carbonyl, forming a cold, stabilized tetrahedral intermediate.
2. **Step (ii)   Aqueous hydrolysis:** Add $\text{H}_2\text{O}$ to hydrolyze the intermediate. The $-\text{OR}'$ leaving group departs (forming $\text{R}'\text{OH}$ as the byproduct) and the aldehyde $\text{RCHO}$ is released.

---

## Reduction of Nitriles to Aldehydes

Nitriles ($\text{R}-\text{C}\equiv\text{N}$) contain a carbon-nitrogen triple bond. Just like esters, nitriles can be partially reduced to aldehydes using **DIBAL-H** in **hexane** at **$-78^\circ\text{C}$**, followed by **hydrolysis of the intermediate with $\text{H}_2\text{O}$**.

### General Reaction for Nitriles

Here, DIBAL-H adds one hydride across the $\text{C}\equiv\text{N}$ triple bond to produce an aluminium-coordinated imine intermediate. Because the reaction is held at $-78^\circ\text{C}$, a second hydride does not add. When water is introduced in step (ii), the imine intermediate is hydrolyzed to the aldehyde.

$$
\text{R}-\text{C}\equiv\text{N} \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{DIBAL-H, hexane, }-78^\circ\text{C}} \text{R}-\text{C}(=\text{O})-\text{H}
$$

### Step-by-Step Breakdown

1. **Step (i)   Hydride addition at $-78^\circ\text{C}$:** Treat $\text{R}-\text{C}\equiv\text{N}$ with $\text{DIBAL-H}$ in hexane at $-78^\circ\text{C}$. One hydride adds to the nitrile carbon, reducing the triple bond to a $\text{C}=\text{N}$ intermediate complex.
2. **Step (ii)   Hydrolysis:** Add $\text{H}_2\text{O}$ to hydrolyze the imine intermediate into the aldehyde $\text{RCHO}$.

---

## Comparing the Three Substrates

The table below summarizes the substrates, reagents, solvents, temperature, and products across all three partial reductions.

| Substrate | Functional Group | Reagent (Step i) | Solvent & Temperature | Workup (Step ii) | Product |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Acyl chloride | $\text{RCOCl}$ | $\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3$ or $\text{DIBAL-H}$ | $-78^\circ\text{C}$ | $\text{H}_2\text{O}$ | $\text{RCHO}$ |
| Ester | $\text{RCOOR}'$ | $\text{DIBAL-H}$ | Hexane, $-78^\circ\text{C}$ | $\text{H}_2\text{O}$ | $\text{RCHO}$ |
| Nitrile | $\text{R}-\text{C}\equiv\text{N}$ | $\text{DIBAL-H}$ | Hexane, $-78^\circ\text{C}$ | $\text{H}_2\text{O}$ | $\text{RCHO}$ |

---

## Worked Examples

### Example 1: Partial Reduction of Propanoyl Chloride

Predict the major product when propanoyl chloride ($\text{CH}_3\text{CH}_2\text{COCl}$) is treated with (i) $\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3$ at $-78^\circ\text{C}$, followed by (ii) $\text{H}_2\text{O}$.

**Idea / Strategy:** Identify the functional group ($\text{RCOCl}$) and the selective bulky hydride reagent ($\text{LiAlH}(t\text{-BuO})_3$ at $-78^\circ\text{C}$). Replace the $-\text{Cl}$ atom with $-\text{H}$ while keeping the carbon chain intact.

1. Identify the acyl group: $\text{R} = \text{CH}_3\text{CH}_2-$ (ethyl group attached to $\text{C}=\text{O}$, 3 carbons total).
2. Apply the acyl chloride partial reduction:

$$
\text{CH}_3\text{CH}_2\text{COCl} \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3,\,-78^\circ\text{C}} \text{CH}_3\text{CH}_2\text{CHO}
$$

3. Name the product: **Propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$).

### Example 2: Partial Reduction of Methyl Benzoate

Predict the organic aldehyde formed when methyl benzoate ($\text{C}_6\text{H}_5\text{COOCH}_3$) is treated with (i) $\text{DIBAL-H}$ in hexane at $-78^\circ\text{C}$, followed by (ii) $\text{H}_2\text{O}$.

**Idea / Strategy:** Recognize the ester functional group ($\text{RCOOR}'$) and the $\text{DIBAL-H}/\text{hexane}/-78^\circ\text{C}$ conditions. The acyl part ($\text{R}-\text{C}=\text{O}$) becomes the aldehyde ($\text{R}-\text{CHO}$), while the $-\text{OR}'$ group leaves upon hydrolysis.

1. Split the ester into its acyl part and alkoxy leaving group: $\text{R} = \text{C}_6\text{H}_5-$ and $-\text{OR}' = -\text{OCH}_3$.
2. Apply the ester partial reduction:

$$
\text{C}_6\text{H}_5\text{COOCH}_3 \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{DIBAL-H, hexane, }-78^\circ\text{C}} \text{C}_6\text{H}_5\text{CHO}
$$

3. Name the product: **Benzaldehyde** ($\text{C}_6\text{H}_5\text{CHO}$).

### Example 3: Partial Reduction of Butanenitrile

What is the major product when butanenitrile ($\text{CH}_3\text{CH}_2\text{CH}_2\text{C}\equiv\text{N}$) reacts with (i) $\text{DIBAL-H}$ in hexane at $-78^\circ\text{C}$, followed by (ii) $\text{H}_2\text{O}$?

**Idea / Strategy:** For a nitrile ($\text{R}-\text{C}\equiv\text{N}$), the nitrile carbon itself becomes the aldehyde carbonyl carbon ($\text{R}-\text{CHO}$). Count carbons carefully so you do not lose or gain a carbon atom.

1. Count the carbons in butanenitrile: $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{C}\equiv\text{N}$ has $4$ carbons total (with $\text{R} = \text{CH}_3\text{CH}_2\text{CH}_2-$).
2. Convert $-\text{C}\equiv\text{N}$ into $-\text{CHO}$ after low-temperature DIBAL-H reduction and $\text{H}_2\text{O}$ hydrolysis:

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{C}\equiv\text{N} \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{DIBAL-H, hexane, }-78^\circ\text{C}} \text{CH}_3\text{CH}_2\text{CH}_2\text{CHO}
$$

3. Name the product: **Butanal** ($\text{CH}_3\text{CH}_2\text{CH}_2\text{CHO}$, $4$ carbons).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Acyl chloride reduction | $\text{RCOCl} \xrightarrow{\text{(i) }\text{LiAlH}(t\text{-BuO})_3\text{ or }\text{DIBAL-H, }-78^\circ\text{C},\text{ (ii) }\text{H}_2\text{O}} \text{RCHO}$ | Converts acyl chloride to aldehyde |
| Ester reduction | $\text{RCOOR}' \xrightarrow{\text{(i) }\text{DIBAL-H, hexane, }-78^\circ\text{C},\text{ (ii) }\text{H}_2\text{O}} \text{RCHO}$ | Converts ester to aldehyde via intermediate hydrolysis |
| Nitrile reduction | $\text{R}-\text{C}\equiv\text{N} \xrightarrow{\text{(i) }\text{DIBAL-H, hexane, }-78^\circ\text{C},\text{ (ii) }\text{H}_2\text{O}} \text{RCHO}$ | Converts nitrile to aldehyde via intermediate hydrolysis |
| Required reaction temperature | $T = -78^\circ\text{C}$ | Low temperature ($^\circ\text{C}$) required to stop at the aldehyde stage |

---

## Common Mistakes and JEE Traps

1. **Forgetting the low temperature ($-78^\circ\text{C}$):**
   - **Wrong:** Treating an ester or nitrile with $\text{DIBAL-H}$ at room temperature or elevated temperature and expecting the reaction to stop cleanly at the aldehyde.
   - **Right:** Reduction with $\text{DIBAL-H}$ must be carried out at low temperature ($-78^\circ\text{C}$) so the intermediate does not break down prematurely and undergo over-reduction.

2. **Losing the nitrile carbon when counting carbons:**
   - **Wrong:** Converting $\text{CH}_3\text{CH}_2\text{CN}$ (propanenitrile, 3 carbons) into ethanal ($\text{CH}_3\text{CHO}$, 2 carbons).
   - **Right:** The $-\text{C}\equiv\text{N}$ carbon becomes the $-\text{CHO}$ carbon, so $\text{CH}_3\text{CH}_2\text{CN}$ gives **propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$, 3 carbons).

3. **Confusing the two parts of an ester ($\text{RCOOR}'$):**
   - **Wrong:** Expecting the $\text{R}'$ alkyl group of an ester $\text{RCOOR}'$ to become the aldehyde $\text{R}'\text{CHO}$.
   - **Right:** The **acyl** group ($\text{R}-\text{C}=\text{O}$) is reduced to the aldehyde ($\text{R}-\text{CHO}$), while $-\text{OR}'$ is displaced during hydrolysis.

4. **Omitting the hydrolysis step $\text{(ii) }\text{H}_2\text{O}$:**
   - **Wrong:** Assuming $\text{DIBAL-H}$ in hexane alone directly isolates the free aldehyde without water.
   - **Right:** Step (i) forms a stabilized intermediate at $-78^\circ\text{C}$; step (ii) $\text{H}_2\text{O}$ hydrolysis is required to liberate the aldehyde.

---

## Quick Check (Try It Yourself)

1. Identify the reagent(s) and temperature needed to convert benzoyl chloride ($\text{C}_6\text{H}_5\text{COCl}$) into benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$) via hydride reduction.

<details>
<summary>Show Answer & Explanation</summary>

Treat benzoyl chloride with **(i) $\text{LiAlH}[\text{OC}(\text{CH}_3)_3]_3$ (lithium tri-*tert*-butoxyaluminium hydride) or $\text{DIBAL-H}$ at $-78^\circ\text{C}$**, followed by **(ii) $\text{H}_2\text{O}$**.

$$
\text{C}_6\text{H}_5\text{COCl} \xrightarrow[\text{(ii) }\text{H}_2\text{O}]{\text{(i) }\text{DIBAL-H or }\text{LiAlH}(t\text{-BuO})_3,\,-78^\circ\text{C}} \text{C}_6\text{H}_5\text{CHO}
$$

</details>

2. Predict the aldehyde formed when ethyl ethanoate ($\text{CH}_3\text{COOCH}_2\text{CH}_3$) is treated with (i) $\text{DIBAL-H}$ in hexane at $-78^\circ\text{C}$, followed by (ii) $\text{H}_2\text{O}$.

<details>
<summary>Show Answer & Explanation</summary>

The major aldehyde product is **ethanal** ($\text{CH}_3\text{CHO}$).

In $\text{CH}_3\text{COOCH}_2\text{CH}_3$, the acyl part is $\text{CH}_3\text{C}(=\text{O})-$ ($\text{R} = \text{CH}_3-$) and the leaving alkoxy group is $-\text{OCH}_2\text{CH}_3$. Low-temperature reduction with $\text{DIBAL-H}$ in hexane at $-78^\circ\text{C}$ followed by $\text{H}_2\text{O}$ hydrolysis converts the acyl part into $\text{CH}_3\text{CHO}$.

</details>

3. Why must $\text{DIBAL-H}$ reductions of esters and nitriles be carried out at $-78^\circ\text{C}$ rather than at room temperature, and what is the role of $\text{H}_2\text{O}$ in step (ii)?

<details>
<summary>Show Answer & Explanation</summary>

Low temperature ($-78^\circ\text{C}$) is required to **stop the reduction at the aldehyde stage** by keeping the intermediate stable so it does not react further. Adding $\text{H}_2\text{O}$ in step (ii) **hydrolyzes the stabilized intermediate** to release the final aldehyde ($\text{RCHO}$).

</details>

