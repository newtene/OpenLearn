## Introduction

Imagine sorting three different types of sealed packages on a conveyor belt that passes through a $300^\circ\mathrm{C}$ heated chamber. Depending on how each package is built, the exact same heat causes one to open neatly into a single-flap box, another into a double-flap box, and the third to shed its outer wrapper entirely. In organic chemistry, passing alcohol vapours over hot copper ($\mathrm{Cu}$) at $300^\circ\mathrm{C}$ works in much the same way: a single metal surface and temperature produce three distinct classes of products depending on whether the starting alcohol is primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$).

This reaction **catalytic dehydrogenation over hot copper** matters for two big reasons. First, it serves as a classic differentiation test to tell $1^\circ$, $2^\circ$, and $3^\circ$ alcohols apart. Second, unlike strong oxidizing agents such as acidified permanganate ($\mathrm{KMnO_4}$) or dichromate ($\mathrm{K_2Cr_2O_7}$) that push primary alcohols all the way to carboxylic acids, hot copper stops cleanly at the aldehyde stage for primary alcohols and gives ketones for secondary alcohols.

Before starting, you should be comfortable with:
- Identifying whether an alcohol is primary ($1^\circ$), secondary ($2^\circ$), or tertiary ($3^\circ$) by looking at the carbon attached to the $-\mathrm{OH}$ group.
- Recognizing the functional groups of an **aldehyde** ($\mathrm{RCHO}$), a **ketone** ($\mathrm{RCOR}$), and an **alkene** ($\mathrm{C=C}$).

## Classifying Alcohols Before Heating

To predict what hot copper will do, first look at the carbon atom bonded directly to the $-\mathrm{OH}$ group (often called the $\alpha$-carbon):

1. **Primary ($1^\circ$) alcohol** ($\mathrm{RCH_2OH}$, such as $\mathrm{CH_3CH_2-OH}$): the carbon bearing $-\mathrm{OH}$ is attached to one alkyl group and **two** hydrogen atoms.
2. **Secondary ($2^\circ$) alcohol** ($\mathrm{RCHOHR}$, such as $\mathrm{(CH_3)_2CH-OH}$): the carbon bearing $-\mathrm{OH}$ is attached to two alkyl groups and **one** hydrogen atom.
3. **Tertiary ($3^\circ$) alcohol** ($\mathrm{R_3COH}$, such as $\mathrm{(CH_3)_3C-OH}$): the carbon bearing $-\mathrm{OH}$ is attached to three alkyl groups and **zero** hydrogen atoms.

Why does counting hydrogens on this carbon matter so much? To oxidize an alcohol into a carbonyl ($\mathrm{C=O}$) compound, two structural requirements must be met:
- The carbon atom bonded to oxygen must also bear at least one hydrogen atom.
- The oxygen atom must be bonded to a hydrogen atom.

Primary and secondary alcohols satisfy both requirements, so they can lose hydrogen to form a $\mathrm{C=O}$ double bond. Tertiary alcohols lack a hydrogen atom on the carbon bonded to oxygen, so they cannot form a carbonyl compound by this route.

## Catalytic Dehydrogenation Over Hot Copper

When vapours of an alcohol are passed over hot copper ($\mathrm{Cu}$) at $300^\circ\mathrm{C}$, the outcome splits cleanly into three pathways based on the class of alcohol:

```mermaid
flowchart TD
    A["Alcohol vapours passed over Cu at 300 °C"] --> B["Primary (1°) alcohol: RCH2OH"]
    A --> C["Secondary (2°) alcohol: RCHOHR"]
    A --> D["Tertiary (3°) alcohol: R2C(OH)-CH3"]
    B --> E["Aldehyde obtained: RCHO (Dehydrogenation)"]
    C --> F["Ketone obtained: RCOR (Dehydrogenation)"]
    D --> G["Alkene obtained: R2C=CH2 (Dehydration)"]
```

### Primary Alcohols: Forming an Aldehyde

In a primary alcohol ($\mathrm{RCH_2OH}$), the carbon carrying the $-\mathrm{OH}$ group has two $\mathrm{C-H}$ bonds. Passing its vapour over hot copper at $300^\circ\mathrm{C}$ removes one hydrogen from the $-\mathrm{OH}$ oxygen and one hydrogen from the $\alpha$-carbon, creating a carbon–oxygen double bond ($\mathrm{C=O}$). Because the carbon still keeps one hydrogen atom, the product is an **aldehyde** ($\mathrm{RCHO}$).

$$
\mathrm{RCH_2OH \xrightarrow[300^\circ\mathrm{C}]{Cu} RCHO}
$$

Notice that the carbon skeleton stays completely intact, and the reaction stops cleanly at the aldehyde without further oxidation to a carboxylic acid.

### Secondary Alcohols: Forming a Ketone

In a secondary alcohol ($\mathrm{RCHOHR}$), the carbon carrying the $-\mathrm{OH}$ group is bonded to two alkyl groups and only one hydrogen atom. Passing its vapour over hot copper at $300^\circ\mathrm{C}$ again removes the $\mathrm{O-H}$ hydrogen and that single $\alpha$-carbon hydrogen, forming a $\mathrm{C=O}$ double bond. Since both remaining bonds on the carbonyl carbon are to alkyl groups, the product is a **ketone** ($\mathrm{RCOR}$).

$$
\mathrm{RCHOHR \xrightarrow[300^\circ\mathrm{C}]{Cu} RCOR}
$$

### Tertiary Alcohols: Dehydration to an Alkene

In a tertiary alcohol such as $\mathrm{R_2C(OH)\text{-}CH_3}$, the carbon bearing the $-\mathrm{OH}$ group has **no** hydrogen atom attached to it. Because catalytic dehydrogenation to a carbonyl requires a hydrogen atom on that carbon, dehydrogenation cannot occur. Instead, at $300^\circ\mathrm{C}$ over hot copper, the tertiary alcohol undergoes **dehydration** (loss of $-\mathrm{OH}$ from the tertiary carbon and $-\mathrm{H}$ from an adjacent $-\mathrm{CH_3}$ group) to form an **alkene** ($\mathrm{R_2C=CH_2}$).

$$
\mathrm{R_2C(OH)\text{-}CH_3 \xrightarrow[300^\circ\mathrm{C}]{Cu} R_2C=CH_2}
$$

This sharp contrast aldehydes from $1^\circ$, ketones from $2^\circ$, and alkenes from $3^\circ$ is what makes hot copper at $300^\circ\mathrm{C}$ both a synthetic tool and a reliable differentiation test.

## Comparing Differentiation Tests for Alcohols

Catalytic dehydrogenation is one of several standard laboratory methods used to distinguish $1^\circ$, $2^\circ$, and $3^\circ$ alcohols. Comparing them side by side highlights why hot copper is unique, especially for tertiary alcohols.

| Test / Reagent | Primary ($1^\circ$) Alcohol | Secondary ($2^\circ$) Alcohol | Tertiary ($3^\circ$) Alcohol |
| :--- | :--- | :--- | :--- |
| Catalytic dehydrogenation ($\mathrm{Cu}$, $300^\circ\mathrm{C}$) | Aldehyde ($\mathrm{RCHO}$) is obtained | Ketone ($\mathrm{RCOR}$) is obtained | Alkene ($\mathrm{R_2C=CH_2}$) is obtained via dehydration |
| Lucas's reagent (conc. $\mathrm{HCl}$ + anhyd. $\mathrm{ZnCl_2}$) | No turbidity at room temperature (turbidity only on heating) | Turbidity formed in 5 to 10 minutes | Turbidity formed immediately |
| Oxidation (acidified $\mathrm{KMnO_4}$ or $\mathrm{K_2Cr_2O_7}$) | $\mathrm{RCH_2OH} \rightarrow \mathrm{RCHO} \rightarrow \mathrm{RCOOH}$ (same carbon count) | $\mathrm{RCHOHR} \rightarrow \mathrm{RCOR} \rightarrow$ Two acids (fewer carbons) | $\mathrm{R_3COH} \rightarrow \mathrm{RCOR} \rightarrow$ Two acids (under drastic conditions; no reaction with mild/standard $\mathrm{KMnO_4}$ or $\mathrm{K_2Cr_2O_7}$) |
| Victor-Meyer test | Nitrolic acid gives red colour | Pseudonitrol gives blue colour | No colour is obtained |

## Worked Examples

### Example 1: Predicting Products of Primary and Secondary Alcohols

Predict the major organic product when vapours of (a) ethanol ($\mathrm{CH_3CH_2OH}$) and (b) propan-2-ol ($\mathrm{CH_3CH(OH)CH_3}$) are passed separately over hot copper at $300^\circ\mathrm{C}$.

**Idea / Strategy:** Classify each alcohol as $1^\circ$, $2^\circ$, or $3^\circ$ by counting the alkyl groups on the carbon attached to $-\mathrm{OH}$, then apply the corresponding $\mathrm{Cu}$ at $300^\circ\mathrm{C}$ transformation.

Step 1: Analyze ethanol ($\mathrm{CH_3CH_2OH}$).
The $-\mathrm{OH}$ group is attached to a $-\mathrm{CH_2}-$ carbon bonded to one $-\mathrm{CH_3}$ group, so ethanol is a **primary ($1^\circ$) alcohol** ($\mathrm{RCH_2OH}$ with $\mathrm{R = CH_3}$).

Step 2: Apply catalytic dehydrogenation to ethanol.
Primary alcohols give an aldehyde ($\mathrm{RCHO}$) over hot copper at $300^\circ\mathrm{C}$:

$$
\mathrm{CH_3CH_2OH \xrightarrow[300^\circ\mathrm{C}]{Cu} CH_3CHO}
$$

The product is ethanal (an aldehyde).

Step 3: Analyze propan-2-ol ($\mathrm{CH_3CH(OH)CH_3}$).
The $-\mathrm{OH}$ group is attached to a $-\mathrm{CH}-$ carbon bonded to two $-\mathrm{CH_3}$ groups, so propan-2-ol is a **secondary ($2^\circ$) alcohol** ($\mathrm{RCHOHR}$ with $\mathrm{R = CH_3}$).

Step 4: Apply catalytic dehydrogenation to propan-2-ol.
Secondary alcohols give a ketone ($\mathrm{RCOR}$) over hot copper at $300^\circ\mathrm{C}$:

$$
\mathrm{CH_3CH(OH)CH_3 \xrightarrow[300^\circ\mathrm{C}]{Cu} CH_3COCH_3}
$$

The product is propanone (acetone, a ketone).

### Example 2: Behaviour of a Tertiary Alcohol Over Hot Copper

What product is obtained when vapours of 2-methylpropan-2-ol, $((\mathrm{CH_3})_3\mathrm{C-OH})$, are passed over hot copper at $300^\circ\mathrm{C}$? Explain why a carbonyl compound is not formed.

**Idea / Strategy:** Check whether the carbon bearing $-\mathrm{OH}$ has an $\alpha$-hydrogen. If it does not, dehydrogenation to a carbonyl is blocked and dehydration to an alkene takes place instead.

Step 1: Classify the alcohol.
In $(\mathrm{CH_3})_3\mathrm{C-OH}$, the carbon attached to $-\mathrm{OH}$ is bonded to three methyl groups and zero hydrogen atoms. Thus, it is a **tertiary ($3^\circ$) alcohol** of the form $\mathrm{R_2C(OH)\text{-}CH_3}$ with $\mathrm{R = CH_3}$.

Step 2: Check the structural requirement for carbonyl formation.
Because the carbon bonded to oxygen carries no hydrogen atom, catalytic dehydrogenation cannot occur.

Step 3: Write the dehydration reaction over hot copper.
At $300^\circ\mathrm{C}$ over $\mathrm{Cu}$, dehydration occurs to give an alkene:

$$
\mathrm{(CH_3)_2C(OH)\text{-}CH_3 \xrightarrow[300^\circ\mathrm{C}]{Cu} (CH_3)_2C=CH_2}
$$

The product is 2-methylpropene (an alkene).

### Example 3: Identifying an Unknown Alcohol Isomer

An unknown alcohol $X$ with molecular formula $\mathrm{C_4H_{10}O}$ is passed as vapour over hot copper at $300^\circ\mathrm{C}$. Product $Y$ is obtained, which turns out to be an alkene rather than an aldehyde or ketone. Identify $X$ and $Y$.

**Idea / Strategy:** Among the alcohols, only a tertiary ($3^\circ$) alcohol yields an alkene over hot copper at $300^\circ\mathrm{C}$. Use the formula $\mathrm{C_4H_{10}O}$ to construct the only possible $3^\circ$ alcohol structure.

Step 1: Match the reaction outcome to the alcohol class.
- $1^\circ$ alcohol $\xrightarrow{\mathrm{Cu}, 300^\circ\mathrm{C}}$ aldehyde
- $2^\circ$ alcohol $\xrightarrow{\mathrm{Cu}, 300^\circ\mathrm{C}}$ ketone
- $3^\circ$ alcohol $\xrightarrow{\mathrm{Cu}, 300^\circ\mathrm{C}}$ alkene

Since $Y$ is an alkene, $X$ must be a **tertiary ($3^\circ$) alcohol**.

Step 2: Determine the structure of $X$ for $\mathrm{C_4H_{10}O}$.
A $3^\circ$ alcohol requires a central carbon bonded to $-\mathrm{OH}$ and three alkyl carbons. With 4 carbons total, the central carbon must be bonded to three $-\mathrm{CH_3}$ groups:

$$
X = \mathrm{(CH_3)_3C\text{-}OH}
$$

Step 3: Determine the alkene $Y$ formed by dehydration.
Passing vapours of $(\mathrm{CH_3)_3C\text{-}OH}$ over hot $\mathrm{Cu}$ at $300^\circ\mathrm{C}$ gives:

$$
\mathrm{(CH_3)_2C(OH)\text{-}CH_3 \xrightarrow[300^\circ\mathrm{C}]{Cu} (CH_3)_2C=CH_2}
$$

Therefore, $X$ is 2-methylpropan-2-ol and $Y$ is 2-methylpropene.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Catalyst and temperature | $\mathrm{Cu}, 300^\circ\mathrm{C}$ | Hot copper metal catalyst at $300^\circ\mathrm{C}$ with alcohol vapours |
| Primary ($1^\circ$) alcohol reaction | $\mathrm{RCH_2OH \xrightarrow[300^\circ\mathrm{C}]{Cu} RCHO}$ | Catalytic dehydrogenation yielding an aldehyde |
| Secondary ($2^\circ$) alcohol reaction | $\mathrm{RCHOHR \xrightarrow[300^\circ\mathrm{C}]{Cu} RCOR}$ | Catalytic dehydrogenation yielding a ketone |
| Tertiary ($3^\circ$) alcohol reaction | $\mathrm{R_2C(OH)\text{-}CH_3 \xrightarrow[300^\circ\mathrm{C}]{Cu} R_2C=CH_2}$ | Dehydration yielding an alkene |
| Carbonyl oxidation requirement | $\alpha\text{-}\mathrm{C}$ must bear $\mathrm{H}$ | Needed on $\mathrm{C}$ bonded to $-\mathrm{OH}$ for dehydrogenation |

## Common Mistakes and JEE Traps

1. **Treating tertiary alcohols with hot $\mathrm{Cu}$ as "No reaction"**
   - **Wrong:** Thinking that because $3^\circ$ alcohols show no reaction with standard oxidizing agents like $\mathrm{KMnO_4}$ or $\mathrm{PCC}$, they also show no reaction over hot copper at $300^\circ\mathrm{C}$.
   - **Right:** Over hot $\mathrm{Cu}$ at $300^\circ\mathrm{C}$, $3^\circ$ alcohols undergo **dehydration** to form an **alkene** ($\mathrm{R_2C=CH_2}$).

2. **Over-oxidizing primary alcohols to carboxylic acids**
   - **Wrong:** Writing $\mathrm{RCH_2OH \xrightarrow[300^\circ\mathrm{C}]{Cu} RCOOH}$.
   - **Right:** Catalytic dehydrogenation over hot copper stops at the **aldehyde** ($\mathrm{RCHO}$); carboxylic acids form with strong aqueous oxidants like acidified $\mathrm{KMnO_4}$ or $\mathrm{K_2Cr_2O_7}$.

3. **Confusing dehydrogenation with dehydration for $1^\circ$ and $2^\circ$ alcohols**
   - **Wrong:** Predicting alkenes from $1^\circ$ or $2^\circ$ alcohols over $\mathrm{Cu}$ at $300^\circ\mathrm{C}$.
   - **Right:** $1^\circ$ and $2^\circ$ alcohols have $\alpha$-hydrogens and undergo **dehydrogenation** to aldehydes and ketones, respectively. Only $3^\circ$ alcohols undergo **dehydration** to alkenes under these conditions.

## Quick Check (Try It Yourself)

1. What class of organic compound is obtained when vapours of a primary alcohol ($\mathrm{RCH_2OH}$) are passed over hot copper at $300^\circ\mathrm{C}$?

<details>
<summary>Show Answer & Explanation</summary>

An **aldehyde** ($\mathrm{RCHO}$) is obtained via catalytic dehydrogenation:

$$
\mathrm{RCH_2OH \xrightarrow[300^\circ\mathrm{C}]{Cu} RCHO}
$$

</details>

2. Write the product formed when vapours of $\mathrm{CH_3CH(OH)CH_2CH_3}$ (a secondary alcohol) are passed over hot $\mathrm{Cu}$ at $300^\circ\mathrm{C}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\mathrm{CH_3CH(OH)CH_2CH_3}$ is a secondary ($2^\circ$) alcohol, catalytic dehydrogenation produces a **ketone**, butan-2-one ($\mathrm{CH_3COCH_2CH_3}$):

$$
\mathrm{CH_3CH(OH)CH_2CH_3 \xrightarrow[300^\circ\mathrm{C}]{Cu} CH_3COCH_2CH_3}
$$

</details>

3. Why does a tertiary alcohol ($\mathrm{R_2C(OH)\text{-}CH_3}$) form an alkene instead of a ketone when passed over hot copper at $300^\circ\mathrm{C}$?

<details>
<summary>Show Answer & Explanation</summary>

For oxidation to a carbonyl product, the carbon atom bonded to oxygen must also bear a hydrogen atom. A tertiary alcohol lacks a hydrogen atom on that carbon, so catalytic dehydrogenation cannot occur; instead, it undergoes dehydration to yield an **alkene** ($\mathrm{R_2C=CH_2}$).

</details>

