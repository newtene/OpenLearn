## Introduction

Alcohols are among the most versatile building blocks in organic chemistry, serving as intermediates for fuels, pharmaceuticals, solvents, and polymers. Knowing how to synthesize them cleanly and control whether you get a primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$) alcohol is essential for designing multi-step organic syntheses.

Think of carbonyl reduction like lowering a bucket down a well: a carbonyl carbon ($\text{C}=\text{O}$) is in a higher oxidation state, and a reducing agent delivers hydrogen (often as a hydride ion, $\text{H}^-$) to bring it down to the alcohol ($\text{CH}-\text{OH}$) level. Meanwhile, reactions using Grignard reagents or primary amines let us convert organometallic reagents or nitrogen-containing compounds directly into alcohols.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Identifying $1^\circ$, $2^\circ$, and $3^\circ$ carbons and alcohols
- Basic functional groups (aldehydes, ketones, carboxylic acids, acid chlorides, esters, anhydrides, amides, and amines)
- Fundamental reaction concepts such as nucleophiles, electrophiles, and carbocation rearrangements

---

## Reduction of Carbonyl Compounds to Alcohols

Carbonyl compounds ($\text{C}=\text{O}$) can be converted into alcohols ($\text{CH}-\text{OH}$) using reducing agents. The choice of reagent determines both the reaction conditions and which functional groups in a molecule get reduced.

### Aldehydes and Ketones: Hydride and Catalytic Reduction

To reduce an aldehyde or ketone to an alcohol, we add hydrogen across the $\text{C}=\text{O}$ double bond. Aldehydes ($\text{R}-\text{CHO}$) yield primary ($1^\circ$) alcohols, whereas ketones ($\text{R}-\text{CO}-\text{R}'$) yield secondary ($2^\circ$) alcohols.

![Reaction outline showing reduction of an aldehyde with LiAlH4 to a primary alcohol](assets/aldehyde-lialh4-reduction.webp)
*Figure: Overall scheme for the reduction of an aldehyde to a primary alcohol using lithium aluminum hydride.*

Common reducing agents for this transformation include:
1. $\text{LiAlH}_4$ in a protic solvent (workup)
2. $\text{NaBH}_4$ in a protic solvent
3. $\text{Na} + \text{EtOH}$ (Bouveault-Blanc reduction)
4. $\text{Ni}/\text{H}_2$ (catalytic hydrogenation)

For a general aldehyde:

$$
\text{R}-\text{CHO} \xrightarrow{\text{LiAlH}_4 / \text{protic solvent}} \text{R}-\text{CH}_2-\text{OH}
$$

For a general ketone, such as acetone reduced by sodium borohydride:

$$
\text{CH}_3-\text{CO}-\text{CH}_3 \xrightarrow{\text{NaBH}_4 / \text{protic solvent}} \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

| Reducing Agent | Substrate | Product Type | Special Name / Note |
| :--- | :--- | :--- | :--- |
| $\text{LiAlH}_4$ / protic solvent | Aldehyde or Ketone | $1^\circ$ or $2^\circ$ alcohol | Strong hydride donor |
| $\text{NaBH}_4$ / protic solvent | Aldehyde or Ketone | $1^\circ$ or $2^\circ$ alcohol | Milder hydride donor |
| $\text{Na} + \text{EtOH}$ | Aldehyde or Ketone | $1^\circ$ or $2^\circ$ alcohol | Bouveault-Blanc reduction |
| $\text{Ni}/\text{H}_2$ | Aldehyde or Ketone | $1^\circ$ or $2^\circ$ alcohol | Catalytic hydrogenation |

---

### Hydride Transfer Mechanism of $\text{LiAlH}_4$

Why does $\text{LiAlH}_4$ reduce a polar $\text{C}=\text{O}$ bond so effectively? In $\text{LiAlH}_4$, the aluminum-hydrogen bonds are polarized toward hydrogen, allowing the tetrahydroaluminate ion ($\text{AlH}_4^-$) to act as a source of nucleophilic hydride ($\text{H}^-$).

**Step 1: Dissociation and Hydride Generation**
Lithium aluminum hydride dissociates into $\text{Li}^+$ and $\text{AlH}_4^-$, and $\text{AlH}_4^-$ releases a hydride ion ($\text{H}^-$):

$$
\text{LiAlH}_4 \rightarrow \text{Li}^+ + \text{AlH}_4^-
$$

$$
\text{AlH}_4^- \rightarrow \text{AlH}_3 + \text{H}^-
$$

**Step 2: Nucleophilic Attack on the Carbonyl Carbon**
The nucleophilic hydride ($\text{H}^-$) attacks the electrophilic carbonyl carbon of the ketone (or aldehyde), pushing the $\pi$-electrons onto oxygen to form an alkoxide intermediate:

$$
\text{CH}_3-\text{CO}-\text{CH}_3 \xrightarrow{\text{H}^-} \text{CH}_3-\text{CH}(\text{O}^-)-\text{CH}_3
$$

**Step 3: Protonation from the Protic Solvent**
Finally, the negatively charged oxygen abstracts a proton ($\text{H}^+$) from water (or another protic solvent) to yield the neutral alcohol:

$$
\text{CH}_3-\text{CH}(\text{O}^-)-\text{CH}_3 \xrightarrow{\text{H}^+ \text{ (from } \text{H}_2\text{O)}} \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

```mermaid
flowchart LR
    A["LiAlH4 -> Li+ + AlH4-"] --> B["AlH4- -> AlH3 + H-"]
    B --> C["H- attacks C=O carbon -> Alkoxide (C-O-)"]
    C --> D["H+ from H2O protonates O- -> Alcohol (CH-OH)"]
```

---

### Deuterium-Labeling Experiments ($\text{LiAlH}_4/\text{D}^+$ vs. $\text{NaBD}_4/\text{H}^+$)

Isotopic labeling with deuterium ($\text{D}$) proves which atom comes from the reducing agent and which comes from the solvent. Because the reducing agent supplies the hydride/deuteride to the **carbon** and the protic workup supplies the proton/deuteron to the **oxygen**, swapping the isotope position changes where $\text{D}$ ends up in the final alcohol.

**Case 1: $\text{LiAlH}_4$ followed by $\text{D}^+$**
- $\text{LiAlH}_4$ delivers $\text{H}^-$ to the carbonyl carbon.
- $\text{D}^+$ protonates (deuterates) the alkoxide oxygen, forming an $-\text{OD}$ group:

$$
\text{R}_2\text{C}=\text{O} \xrightarrow{\text{LiAlH}_4 / \text{D}^+} \text{R}_2\text{CH}-\text{OD}
$$

**Case 2: $\text{NaBD}_4$ followed by $\text{H}^+$**
- $\text{NaBD}_4$ delivers $\text{D}^-$ to the carbonyl carbon.
- $\text{H}^+$ protonates the alkoxide oxygen, forming an $-\text{OH}$ group with $\text{D}$ bonded to carbon:

$$
\text{R}_2\text{C}=\text{O} \xrightarrow{\text{NaBD}_4 / \text{H}^+} \text{R}_2\text{CD}-\text{OH}
$$

---

### Selective Reduction: Crotonaldehyde vs. Cinnamaldehyde

When an $\alpha,\beta$-unsaturated aldehyde reacts with $\text{LiAlH}_4/\text{H}^+$, you might expect only the $\text{C}=\text{O}$ group to be reduced. However, the outcome depends on the structure of the conjugated system:

**Crotonaldehyde ($\text{CH}_3-\text{CH}=\text{CH}-\text{CHO}$):**
With $\text{LiAlH}_4/\text{H}^+$, only the aldehyde group ($-\text{CHO}$) is reduced, leaving the $\text{C}=\text{C}$ double bond intact:

$$
\text{CH}_3-\text{CH}=\text{CH}-\text{CHO} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{CH}_3-\text{CH}=\text{CH}-\text{CH}_2-\text{OH}
$$

**Cinnamaldehyde ($\text{Ph}-\text{CH}=\text{CH}-\text{CHO}$):**
With $\text{LiAlH}_4/\text{H}^+$, both the conjugated $\text{C}=\text{C}$ double bond and the aldehyde group ($-\text{CHO}$) are reduced to give the saturated primary alcohol:

$$
\text{Ph}-\text{CH}=\text{CH}-\text{CHO} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{Ph}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}
$$

---

## Reduction of Carboxylic Acids and Derivatives with $\text{LiAlH}_4/\text{H}^+$

Unlike milder reagents such as $\text{NaBH}_4$, $\text{LiAlH}_4$ is strong enough to reduce carboxylic acids and their derivatives all the way to primary alcohols ($\text{R}-\text{CH}_2-\text{OH}$) with one major exception: **amides**.

Let us look at each carboxylic acid derivative with $\text{LiAlH}_4/\text{H}^+$:

| Starting Material | Formula | Products with $\text{LiAlH}_4/\text{H}^+$ | Alcohol Formed? |
| :--- | :--- | :--- | :--- |
| Carboxylic acid | $\text{R}-\text{COOH}$ | $\text{R}-\text{CH}_2-\text{OH} + \text{H}_2\text{O}$ | Yes ($1^\circ$ alcohol) |
| Acid chloride | $\text{R}-\text{COCl}$ | $\text{R}-\text{CH}_2-\text{OH} + \text{HCl}$ | Yes ($1^\circ$ alcohol) |
| Ester | $\text{R}-\text{COOR}'$ | $\text{R}-\text{CH}_2-\text{OH} + \text{R}'-\text{OH}$ | Yes (two alcohols) |
| Acid anhydride | $\text{R}-\text{CO}-\text{O}-\text{CO}-\text{R}$ | $2\,\text{R}-\text{CH}_2-\text{OH}$ | Yes ($1^\circ$ alcohol) |
| Amide | $\text{R}-\text{CONH}_2$ | $\text{R}-\text{CH}_2-\text{NH}_2 + \text{H}_2\text{O}$ | **No** (gives amine) |

Notice the key equations:

$$
\text{R}-\text{COOH} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{R}-\text{CH}_2-\text{OH} + \text{H}_2\text{O}
$$

$$
\text{R}-\text{COCl} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{R}-\text{CH}_2-\text{OH} + \text{HCl}
$$

$$
\text{R}-\text{COOR} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{R}-\text{CH}_2-\text{OH} + \text{R}-\text{OH}
$$

$$
\text{R}-\text{CO}-\text{O}-\text{CO}-\text{R} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{R}-\text{CH}_2-\text{OH} + \text{R}-\text{CH}_2-\text{OH}
$$

$$
\text{R}-\text{CONH}_2 \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{R}-\text{CH}_2-\text{NH}_2 + \text{H}_2\text{O}
$$

---

## Synthesis of Alcohols from Grignard Reagents and Oxygen

Grignard reagents ($\text{R}-\text{MgX}$) are well known for nucleophilic addition to carbonyl compounds and epoxides, but they also react directly with molecular oxygen ($\text{O}_2$) to form alcohols. This method can produce $1^\circ$, $2^\circ$, or $3^\circ$ alcohols depending on the alkyl group $\text{R}$ in $\text{R}-\text{MgX}$.

![General Grignard reagent nucleophilic addition mechanism forming an alcohol after workup](assets/grignard-mechanism.webp)
*Figure: Nucleophilic addition of a Grignard reagent (R-MgX) followed by acidic workup to yield an alcohol.*

**Step 1: Reaction with $\text{O}_2$ to form a peroxy intermediate**

$$
\text{R}-\text{MgX} + \text{O}=\text{O} \rightarrow \text{R}-\text{O}-\text{O}-\text{MgX}
$$

**Step 2: Reaction with a second equivalent of $\text{R}-\text{MgX}$**

$$
\text{R}-\text{O}-\text{O}-\text{MgX} + \text{R}-\text{MgX} \rightarrow 2\,\text{R}-\text{O}-\text{MgX}
$$

**Step 3: Hydrolysis with water ($\text{HOH}$)**

$$
\text{R}-\text{O}-\text{MgX} + \text{HOH} \rightarrow \text{R}-\text{O}-\text{H} + \text{Mg}(\text{OH})\text{X}
$$

Because the $-\text{OH}$ group replaces $-\text{MgX}$ on the same carbon, a $1^\circ$ Grignard reagent gives a $1^\circ$ alcohol, a $2^\circ$ Grignard reagent gives a $2^\circ$ alcohol, and a $3^\circ$ Grignard reagent gives a $3^\circ$ alcohol.

---

## Preparation from Aliphatic Primary Amines

Aliphatic primary amines ($\text{R}-\text{NH}_2$) react with nitrous acid ($\text{HNO}_2$, typically generated in situ from $\text{NaNO}_2 + \text{conc. HCl}$) to form alcohols and nitrogen gas ($\text{N}_2$):

$$
\text{R}-\text{NH}_2 \xrightarrow{\text{HNO}_2 \text{ (or } \text{NaNO}_2 + \text{conc. HCl)}} \text{R}-\text{OH} + \text{N}_2
$$

### Examples for $1^\circ$, $2^\circ$, and $3^\circ$ Alcohols

The class of alcohol formed generally matches the degree of substitution of the carbon attached to the $-\text{NH}_2$ group:

1. **Primary ($1^\circ$) alcohol from ethylamine:**

$$
\text{CH}_3-\text{CH}_2-\text{NH}_2 \xrightarrow{\text{HNO}_2 \text{ or } \text{NaNO}_2 + \text{conc. HCl}} \text{CH}_3-\text{CH}_2-\text{OH} + \text{N}_2
$$

2. **Secondary ($2^\circ$) alcohol from isopropylamine:**

$$
\text{CH}_3-\text{CH}(\text{NH}_2)-\text{CH}_3 \xrightarrow{\text{HNO}_2 \text{ or } \text{NaNO}_2 + \text{conc. HCl}} \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3 + \text{N}_2
$$

3. **Tertiary ($3^\circ$) alcohol from tert-butylamine:**

$$
(\text{CH}_3)_3\text{C}-\text{NH}_2 \xrightarrow{\text{HNO}_2 \text{ or } \text{NaNO}_2 + \text{conc. HCl}} (\text{CH}_3)_3\text{C}-\text{OH} + \text{N}_2
$$

### Important Mechanistic Notes and By-products

Because this reaction proceeds through a **carbocation intermediate**, several important behaviors occur:

1. **Carbocation Rearrangement:** When a primary amine like $n$-propylamine reacts with $\text{NaNO}_2 + \text{conc. HCl}$, the initial $1^\circ$ carbocation can rearrange to a more stable $2^\circ$ carbocation, giving a mixture of the normal and rearranged alcohols:

$$
\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{NH}_2 \xrightarrow{\text{NaNO}_2 + \text{conc. HCl}} \text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH} + \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

2. **Special Case of Methylamine:** Methylamine ($\text{CH}_3-\text{NH}_2$) with $\text{NaNO}_2 + \text{conc. HCl}$ gives a mixture of four compounds:

$$
\text{CH}_3-\text{NH}_2 \xrightarrow{\text{NaNO}_2 + \text{conc. HCl}} \text{CH}_3\text{OCH}_3 + \text{CH}_3\text{Cl} + \text{CH}_3\text{ONO} + \text{CH}_3\text{OH}
$$

3. **Minor By-products:** Other primary amines also form alkenes, alkyl chlorides, and alkyl nitrites as minor by-products alongside the alcohol.

---

## Progressive Worked Examples

### Example 1: Predicting Isotopic Labeling in Carbonyl Reduction

**Idea / Strategy:** Identify which reagent supplies the nucleophilic atom ($\text{H}^-$ or $\text{D}^-$) to the carbonyl carbon and which reagent supplies the proton/deuteron ($\text{H}^+$ or $\text{D}^+$) to the oxygen atom.

**Problem:** Predict the products when acetone ($\text{CH}_3-\text{CO}-\text{CH}_3$) is treated with:
(a) $\text{LiAlH}_4$ followed by $\text{D}^+$
(b) $\text{NaBD}_4$ followed by $\text{H}^+$

**Solution:**
- **Part (a):**
  1. $\text{LiAlH}_4$ generates $\text{H}^-$, which attacks the carbonyl carbon to give $\text{CH}_3-\text{CH}(\text{O}^-)-\text{CH}_3$.
  2. Workup with $\text{D}^+$ attaches deuterium to the oxygen atom.
  3. **Product:** $\text{CH}_3-\text{CH}(\text{OD})-\text{CH}_3$.

- **Part (b):**
  1. $\text{NaBD}_4$ generates $\text{D}^-$, which attacks the carbonyl carbon to give $\text{CH}_3-\text{CD}(\text{O}^-)-\text{CH}_3$.
  2. Workup with $\text{H}^+$ attaches hydrogen to the oxygen atom.
  3. **Product:** $\text{CH}_3-\text{CD}(\text{OH})-\text{CH}_3$.

---

### Example 2: Selective Reduction and Carboxylic Acid Derivatives

**Idea / Strategy:** Check whether the substrate is an $\alpha,\beta$-unsaturated aldehyde (crotonaldehyde vs. cinnamaldehyde) or a carboxylic acid derivative, and remember that amides reduce to amines rather than alcohols.

**Problem:** Write the major organic product(s) when each compound reacts with $\text{LiAlH}_4/\text{H}^+$:
(a) $\text{CH}_3-\text{CH}=\text{CH}-\text{CHO}$ (crotonaldehyde)
(b) $\text{Ph}-\text{CH}=\text{CH}-\text{CHO}$ (cinnamaldehyde)
(c) $\text{CH}_3-\text{CO}-\text{NH}_2$ (acetamide)

**Solution:**
- **Part (a):** In crotonaldehyde, $\text{LiAlH}_4/\text{H}^+$ reduces only the $-\text{CHO}$ group and leaves the $\text{C}=\text{C}$ bond untouched:

$$
\text{CH}_3-\text{CH}=\text{CH}-\text{CHO} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{CH}_3-\text{CH}=\text{CH}-\text{CH}_2-\text{OH}
$$

- **Part (b):** In cinnamaldehyde, $\text{LiAlH}_4/\text{H}^+$ reduces both the $\text{C}=\text{C}$ bond and the $-\text{CHO}$ group:

$$
\text{Ph}-\text{CH}=\text{CH}-\text{CHO} \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{Ph}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}
$$

- **Part (c):** Acetamide is an amide, so $\text{LiAlH}_4/\text{H}^+$ reduces it to an amine (not an alcohol):

$$
\text{CH}_3-\text{CO}-\text{NH}_2 \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{CH}_3-\text{CH}_2-\text{NH}_2 + \text{H}_2\text{O}
$$

---

### Example 3: Alcohols from Grignard + $\text{O}_2$ and from Primary Amines

**Idea / Strategy:** For Grignard + $\text{O}_2$, trace the three-step oxidation and hydrolysis keeping the carbon skeleton unchanged. For primary amines + $\text{NaNO}_2 / \text{conc. HCl}$, check for carbocation rearrangement.

**Problem:**
(a) How can $2$-propanol be prepared from isopropyl magnesium bromide using $\text{O}_2$?
(b) What alcohol products are obtained when $1$-propanamine ($\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{NH}_2$) reacts with $\text{NaNO}_2 + \text{conc. HCl}$?

**Solution:**
- **Part (a):**
  1. Isopropyl magnesium bromide reacts with $\text{O}_2$:

$$
(\text{CH}_3)_2\text{CH}-\text{MgBr} + \text{O}_2 \rightarrow (\text{CH}_3)_2\text{CH}-\text{O}-\text{O}-\text{MgBr}
$$

  2. Reaction with a second equivalent of $(\text{CH}_3)_2\text{CH}-\text{MgBr}$ gives the alkoxide:

$$
(\text{CH}_3)_2\text{CH}-\text{O}-\text{O}-\text{MgBr} + (\text{CH}_3)_2\text{CH}-\text{MgBr} \rightarrow 2\,(\text{CH}_3)_2\text{CH}-\text{O}-\text{MgBr}
$$

  3. Hydrolysis yields $2$-propanol:

$$
(\text{CH}_3)_2\text{CH}-\text{O}-\text{MgBr} + \text{HOH} \rightarrow (\text{CH}_3)_2\text{CH}-\text{OH} + \text{Mg}(\text{OH})\text{Br}
$$

- **Part (b):**
  The reaction proceeds through a carbocation intermediate, so rearrangement occurs, giving a mixture of $1$-propanol and $2$-propanol:

$$
\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{NH}_2 \xrightarrow{\text{NaNO}_2 + \text{conc. HCl}} \text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH} + \text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3
$$

---

## Quick Formula Summary

| Quantity / Transformation | Formula / Equation | Meaning / Context |
| :--- | :--- | :--- |
| $\text{LiAlH}_4$ Hydride Generation | $\text{LiAlH}_4 \rightarrow \text{Li}^+ + \text{AlH}_4^- \rightarrow \text{AlH}_3 + \text{H}^-$ | Generates nucleophilic $\text{H}^-$ for carbonyl attack |
| Aldehyde Reduction | $\text{R}-\text{CHO} \xrightarrow{\text{LiAlH}_4/\text{H}^+} \text{R}-\text{CH}_2-\text{OH}$ | Converts aldehyde to $1^\circ$ alcohol |
| Acid Reduction | $\text{R}-\text{COOH} \xrightarrow{\text{LiAlH}_4/\text{H}^+} \text{R}-\text{CH}_2-\text{OH} + \text{H}_2\text{O}$ | Converts carboxylic acid to $1^\circ$ alcohol |
| Amide Reduction | $\text{R}-\text{CONH}_2 \xrightarrow{\text{LiAlH}_4/\text{H}^+} \text{R}-\text{CH}_2-\text{NH}_2 + \text{H}_2\text{O}$ | Exception: gives amine, not alcohol |
| Grignard + $\text{O}_2$ | $\text{R}-\text{MgX} \xrightarrow{\text{O}_2} \text{R}-\text{O}-\text{O}-\text{MgX} \xrightarrow{\text{R}-\text{MgX}} 2\,\text{R}-\text{O}-\text{MgX} \xrightarrow{\text{HOH}} \text{R}-\text{OH}$ | Yields $1^\circ$, $2^\circ$, or $3^\circ$ alcohol |
| Primary Amine + $\text{HNO}_2$ | $\text{R}-\text{NH}_2 \xrightarrow{\text{HNO}_2 \text{ or } \text{NaNO}_2 + \text{HCl}} \text{R}-\text{OH} + \text{N}_2$ | Carbocation intermediate; rearrangement possible |

---

## Common Mistakes and JEE Traps

1. **Trap 1: Assuming amides give alcohols with $\text{LiAlH}_4$**
   - **Wrong:** $\text{R}-\text{CONH}_2 \xrightarrow{\text{LiAlH}_4/\text{H}^+} \text{R}-\text{CH}_2-\text{OH}$
   - **Right:** $\text{R}-\text{CONH}_2 \xrightarrow{\text{LiAlH}_4/\text{H}^+} \text{R}-\text{CH}_2-\text{NH}_2 + \text{H}_2\text{O}$ (gives an amine, not an alcohol).

2. **Trap 2: Treating crotonaldehyde and cinnamaldehyde identically with $\text{LiAlH}_4/\text{H}^+$**
   - **Wrong:** Assuming $\text{LiAlH}_4/\text{H}^+$ reduces the $\text{C}=\text{C}$ bond in crotonaldehyde too, or leaves it untouched in cinnamaldehyde.
   - **Right:** Crotonaldehyde gives $\text{CH}_3-\text{CH}=\text{CH}-\text{CH}_2-\text{OH}$ ($\text{C}=\text{C}$ untouched), whereas cinnamaldehyde gives $\text{Ph}-\text{CH}_2-\text{CH}_2-\text{CH}_2-\text{OH}$ (both $\text{C}=\text{C}$ and $-\text{CHO}$ reduced).

3. **Trap 3: Putting $\text{D}$ on the wrong atom in $\text{LiAlH}_4/\text{D}^+$ vs. $\text{NaBD}_4/\text{H}^+$**
   - **Wrong:** Thinking $\text{LiAlH}_4/\text{D}^+$ puts $\text{D}$ on carbon.
   - **Right:** The hydride/deuteride reagent ($\text{LiAlH}_4$ or $\text{NaBD}_4$) always adds to the carbonyl **carbon**, while the protic workup ($\text{D}^+$ or $\text{H}^+$) always adds to the **oxygen**.

4. **Trap 4: Forgetting carbocation rearrangement in $\text{R}-\text{NH}_2 + \text{NaNO}_2/\text{HCl}$**
   - **Wrong:** Expecting $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{NH}_2$ to give only $1$-propanol.
   - **Right:** Because a carbocation forms, rearrangement gives a mixture of $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{OH}$ and $\text{CH}_3-\text{CH}(\text{OH})-\text{CH}_3$. Also remember that $\text{CH}_3-\text{NH}_2$ uniquely gives four products: $\text{CH}_3\text{OCH}_3$, $\text{CH}_3\text{Cl}$, $\text{CH}_3\text{ONO}$, and $\text{CH}_3\text{OH}$.

---

## Quick Check (Try It Yourself)

1. What is the product when benzaldehyde ($\text{Ph}-\text{CHO}$) is treated with $\text{NaBD}_4$ followed by $\text{H}^+$?

<details>
<summary>Show Answer & Explanation</summary>

$\text{NaBD}_4$ delivers a deuteride ion ($\text{D}^-$) to the carbonyl carbon, and $\text{H}^+$ protonates the alkoxide oxygen.

$$
\text{Ph}-\text{CHO} \xrightarrow{\text{NaBD}_4 / \text{H}^+} \text{Ph}-\text{CHD}-\text{OH}
$$

</details>

2. What products are formed when an ester $\text{R}-\text{COOR}'$ is reduced with $\text{LiAlH}_4/\text{H}^+$?

<details>
<summary>Show Answer & Explanation</summary>

Reduction of an ester with $\text{LiAlH}_4/\text{H}^+$ cleaves the acyl-oxygen bond and reduces the carbonyl to a $-\text{CH}_2-\text{OH}$ group, yielding two alcohol molecules:

$$
\text{R}-\text{COOR}' \xrightarrow{\text{LiAlH}_4 / \text{H}^+} \text{R}-\text{CH}_2-\text{OH} + \text{R}'-\text{OH}
$$

</details>

3. Name the four compounds formed when methylamine ($\text{CH}_3-\text{NH}_2$) reacts with $\text{NaNO}_2 + \text{conc. HCl}$.

<details>
<summary>Show Answer & Explanation</summary>

Methylamine reacts with $\text{NaNO}_2 + \text{conc. HCl}$ to give a mixture of four compounds: dimethyl ether ($\text{CH}_3\text{OCH}_3$), chloromethane ($\text{CH}_3\text{Cl}$), methyl nitrite ($\text{CH}_3\text{ONO}$), and methanol ($\text{CH}_3\text{OH}$).

</details>

