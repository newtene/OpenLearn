## Introduction

Imagine you are sorting three unlabeled bottles of alcohol in a chemistry lab: one primary ($1^\circ$), one secondary ($2^\circ$), and one tertiary ($3^\circ$). To tell them apart or to convert them into useful products like carboxylic acids and ketones chemists use **strong oxidising agents** such as potassium permanganate ($\text{KMnO}_4$), **Jones reagent** ($\text{CrO}_3 + \text{H}_2\text{SO}_4$), and **acidified potassium dichromate** ($\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$).

Think of strong oxidants like a heavy-duty power sander on wood: they do not stop at a light polish (an aldehyde) for primary alcohols; instead, they push the oxidation all the way to the highest accessible oxidation state (a carboxylic acid). At the same time, they give us a dramatic visual signal such as orange chromium($+6$) turning green chromium($+3$) that makes them classic analytical tests.

**Prerequisites:** Before starting, you should be comfortable identifying **$1^\circ$, $2^\circ$, and $3^\circ$ alcohols** based on the number of alkyl groups attached to the carbon bearing the $-\text{OH}$ group (for example, $\text{CH}_3\text{CH}_2\text{OH}$ is $1^\circ$, $(\text{CH}_3)_2\text{CHOH}$ is $2^\circ$, and $(\text{CH}_3)_3\text{COH}$ is $3^\circ$).

---

## Structural Requirements for Alcohol Oxidation

Before comparing specific reagents, it helps to understand *why* some alcohols oxidize easily while others resist oxidation. Oxidation of an alcohol to a carbonyl compound requires removing two hydrogen atoms: one from the oxygen atom ($-\text{OH}$) and one from the carbon atom bonded to oxygen ($\text{C}-\text{OH}$).

Two structural requirements must be met for oxidation to carbonyl products:

1. **The carbon atom bonded to oxygen must also bear a hydrogen atom.** Because tertiary alcohols ($\text{R}_3\text{C}-\text{OH}$) have no hydrogen atom on the carbon bearing the $-\text{OH}$ group, they cannot be oxidized in this fashion under normal conditions.
2. **The oxygen atom must be bonded to a hydrogen atom** so that a chromate ester intermediate (or other suitable leaving group) may be formed. Because ethers ($\text{R}-\text{O}-\text{R}$) lack an $\text{O}-\text{H}$ bond, they cannot be oxidized in this fashion.

---

## Strong Oxidising Agents: $\text{KMnO}_4$ and Jones Reagent

### Oxidation of Alcohols by $\text{KMnO}_4$

Potassium permanganate ($\text{KMnO}_4$) is a **very strong oxidising agent**. A key property of $\text{KMnO}_4$ is that its oxidising behaviour **never depends upon the type of medium used** (whether acidic, neutral, or basic, it drives the same core transformations under standard conditions).

![Oxidation of a primary alcohol to a carboxylic acid using potassium permanganate](assets/kmno4-oxidation.webp)
*Figure: Oxidation of a primary alcohol to a carboxylic acid using potassium permanganate (KMnO4).*

- **Primary ($1^\circ$) alcohol:** Oxidizes all the way to a carboxylic acid with the same number of carbon atoms.

$$
\text{RCH}_2\text{OH} \xrightarrow{\text{KMnO}_4} \text{RCOOH}
$$

- **Secondary ($2^\circ$) alcohol:** Oxidizes to a ketone.

$$
\text{R}_1-\text{CH(OH)}-\text{R}_2 \xrightarrow{\text{KMnO}_4} \text{R}_1-\text{CO}-\text{R}_2
$$

- **Tertiary ($3^\circ$) alcohol:** Shows no reaction under normal conditions because the carbon attached to $-\text{OH}$ has no hydrogen atom.

$$
\text{R}_1-\text{C(OH)(R}_3)-\text{R}_2 \xrightarrow{\text{KMnO}_4} \text{No reaction}
$$

### Oxidation of Alcohols by Jones Reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$)

A mixture of chromium trioxide ($\text{CrO}_3$) and sulfuric acid ($\text{H}_2\text{SO}_4$) is called **Jones reagent**. Like $\text{KMnO}_4$, it is a **strong oxidising agent**:

![Reaction scheme of the Jones oxidation of alcohols](assets/jones-oxidation-scheme.webp)
*Figure: General reaction scheme for the Jones oxidation using CrO3 and H2SO4.*

- **Primary ($1^\circ$) alcohol:** Oxidizes to a **carboxylic acid**.

$$
\text{RCH}_2\text{OH} \xrightarrow{\text{CrO}_3 + \text{H}_2\text{SO}_4} \text{RCOOH}
$$

- **Secondary ($2^\circ$) alcohol:** Oxidizes to a **ketone**.

$$
\text{R}_1-\text{CH(OH)}-\text{R}_2 \xrightarrow{\text{CrO}_3 + \text{H}_2\text{SO}_4} \text{R}_1-\text{CO}-\text{R}_2
$$

- **Tertiary ($3^\circ$) alcohol:** Gives **no reaction** under normal conditions.

$$
\text{R}_3\text{C}-\text{OH} \xrightarrow{\text{CrO}_3 + \text{H}_2\text{SO}_4} \text{No reaction}
$$

---

## Acidified Permanganate or Dichromate Oxidation Comparison

When alcohols are treated with **acidified permanganate or dichromate solution**, the pathway and final products depend strongly on the class of alcohol and the severity of conditions. Notice how carbon-carbon bond cleavage occurs for $2^\circ$ and $3^\circ$ alcohols when pushed further.

| Alcohol Class | Oxidation Pathway | Carbon Count in Final Products | Reaction Conditions |
| :--- | :--- | :--- | :--- |
| **Primary ($1^\circ$) alcohol** | $\text{RCH}_2\text{OH} \rightarrow \text{RCHO} \rightarrow \text{RCOOH}$ | Same number of carbon atoms in all three compounds | Standard oxidation |
| **Secondary ($2^\circ$) alcohol** | $\text{RCHOHR} \rightarrow \text{RCOR} \rightarrow \text{Two acids}$ | Two acids with fewer carbon atoms than the starting alcohol | Further oxidation of ketone |
| **Tertiary ($3^\circ$) alcohol** | $\text{R}_3\text{COH} \rightarrow \text{RCOR} \rightarrow \text{Two acids}$ | Two acids with fewer carbon atoms than the starting alcohol | Under drastic conditions |

**Intuition:** A primary alcohol has two $\alpha$-hydrogens on the $-\text{CH}_2\text{OH}$ carbon, so it can first lose two hydrogens to form an aldehyde ($\text{RCHO}$) and then gain an oxygen to become a carboxylic acid ($\text{RCOOH}$) without breaking any $\text{C}-\text{C}$ bonds. A secondary alcohol forms a ketone ($\text{RCOR}$) that has no $\alpha$-hydrogen left on the carbonyl carbon; forcing it further requires breaking a $\text{C}-\text{C}$ bond, yielding two carboxylic acids with fewer carbon atoms. A tertiary alcohol has no $\alpha$-hydrogen at all, so it resists oxidation unless subjected to **drastic conditions**, where $\text{C}-\text{C}$ cleavage occurs to give a ketone and then two smaller acids.

---

## The Dichromate Test ($\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$)

In the laboratory, **acidified potassium dichromate** ($\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$) serves as a rapid visual test to distinguish $3^\circ$ alcohols from $1^\circ$ and $2^\circ$ alcohols. The reagent starts out **orange** due to chromium in the $+6$ oxidation state ($\text{Cr}^{+6}$). When an alcohol is oxidized, chromium is reduced to the $+3$ oxidation state ($\text{Cr}^{+3}$), which is **green**.

```mermaid
flowchart TD
    A["Alcohol + H+ / K2Cr2O7 (Orange, Cr+6)"] --> B{"Class of Alcohol?"}
    B -->|"1° Alcohol"| C["Carboxylic Acid + Cr+3 (Green)"]
    B -->|"2° Alcohol"| D["Ketone + Cr+3 (Green)"]
    B -->|"3° Alcohol"| E["No oxidation, No green colour (Remains Orange)"]
```

| Alcohol Tested | Organic Product | Chromium Species & Colour Change |
| :--- | :--- | :--- |
| **$1^\circ$ Alcohol** | Carboxylic acid | $\text{Cr}^{+3}$ (Green) |
| **$2^\circ$ Alcohol** | Ketone | $\text{Cr}^{+3}$ (Green) |
| **$3^\circ$ Alcohol** | No oxidation | Remains $\text{Cr}^{+6}$ (No green colour) |

---

## Worked Examples

### Example 1: Predicting Products with $\text{KMnO}_4$ and Jones Reagent

Predict the major organic product when propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$) and propan-2-ol ($\text{CH}_3\text{CH(OH)CH}_3$) are treated separately with Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$).

**Idea / Strategy:** Classify each alcohol as $1^\circ$, $2^\circ$, or $3^\circ$, then apply the strong oxidant rule (Jones reagent oxidizes $1^\circ$ alcohols to carboxylic acids and $2^\circ$ alcohols to ketones, with no change in carbon count).

1. **Identify propan-1-ol:** The $-\text{OH}$ carbon is attached to one alkyl group ($\text{CH}_3\text{CH}_2-$) and two hydrogens, so it is a **$1^\circ$ alcohol** with $3$ carbon atoms.
2. **Apply Jones reagent to propan-1-ol:** Strong oxidation converts $-\text{CH}_2\text{OH}$ into $-\text{COOH}$, giving **propanoic acid** ($\text{CH}_3\text{CH}_2\text{COOH}$), which still has $3$ carbon atoms.

$$
\text{CH}_3\text{CH}_2\text{CH}_2\text{OH} \xrightarrow{\text{CrO}_3 + \text{H}_2\text{SO}_4} \text{CH}_3\text{CH}_2\text{COOH}
$$

3. **Identify propan-2-ol:** The $-\text{OH}$ carbon is attached to two methyl groups and one hydrogen, so it is a **$2^\circ$ alcohol**.
4. **Apply Jones reagent to propan-2-ol:** Strong oxidation converts the secondary alcohol into a ketone, **propanone** ($\text{CH}_3\text{COCH}_3$).

$$
\text{CH}_3\text{CH(OH)CH}_3 \xrightarrow{\text{CrO}_3 + \text{H}_2\text{SO}_4} \text{CH}_3\text{COCH}_3
$$

### Example 2: Using the Dichromate Test to Distinguish Isomers

A student has two unlabeled bottles containing butan-2-ol and 2-methylpropan-2-ol. Both are treated with $\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$ (orange). Explain what the student observes in each case.

**Idea / Strategy:** Check whether each alcohol meets the structural requirement of having an $\alpha$-hydrogen on the carbon bonded to $-\text{OH}$. Only alcohols that undergo oxidation reduce orange $\text{Cr}^{+6}$ to green $\text{Cr}^{+3}$.

1. **Analyze butan-2-ol ($\text{CH}_3\text{CH(OH)CH}_2\text{CH}_3$):** This is a **$2^\circ$ alcohol**; the carbon bonded to $-\text{OH}$ bears one hydrogen atom.
2. **Predict dichromate test result:** It is oxidized to **butanone** ($\text{CH}_3\text{COCH}_2\text{CH}_3$), and the orange $\text{Cr}^{+6}$ solution turns **green** ($\text{Cr}^{+3}$).
3. **Analyze 2-methylpropan-2-ol ($(\text{CH}_3)_3\text{COH}$):** This is a **$3^\circ$ alcohol**; the carbon bonded to $-\text{OH}$ bears no hydrogen atom.
4. **Predict dichromate test result:** **No oxidation** occurs under test conditions, so there is **no green colour** (the solution stays orange).

### Example 3: Tracking Carbon Count Under Drastic Oxidation

Compare the number of carbon atoms in the final products when pentan-1-ol ($1^\circ$) and pentan-2-ol ($2^\circ$) undergo complete oxidation with acidified permanganate ($\text{H}^+/\text{KMnO}_4$) under vigorous/drastic conditions.

**Idea / Strategy:** Use the acidified permanganate comparison table: $1^\circ$ alcohols retain all carbons in a single acid, whereas $2^\circ$ alcohols oxidize to a ketone and then cleave to give two acids with fewer carbon atoms.

1. **Pentan-1-ol ($\text{C}_5$, $1^\circ$ alcohol):** Oxidizes via pentanal ($\text{C}_5$) to **pentanoic acid** ($\text{C}_5$). All three compounds ($\text{RCH}_2\text{OH}$, $\text{RCHO}$, $\text{RCOOH}$) have the **same number of carbon atoms** ($5$).
2. **Pentan-2-ol ($\text{C}_5$, $2^\circ$ alcohol):** First oxidizes to **pentan-2-one** ($\text{C}_5$). Upon further oxidation with acidified permanganate, $\text{C}-\text{C}$ bond cleavage produces **two carboxylic acids**, each with **fewer than $5$ carbon atoms**.

---

## Quick Formula Summary

| Quantity / Reagent | Formula / Transformation | Meaning / Outcome |
| :--- | :--- | :--- |
| **$\text{KMnO}_4$ ($1^\circ$ alcohol)** | $\text{RCH}_2\text{OH} \xrightarrow{\text{KMnO}_4} \text{RCOOH}$ | Very strong oxidant; independent of medium; forms carboxylic acid |
| **$\text{KMnO}_4$ ($2^\circ$ alcohol)** | $\text{R}_1\text{CH(OH)R}_2 \xrightarrow{\text{KMnO}_4} \text{R}_1\text{COR}_2$ | Forms ketone; independent of medium |
| **$\text{KMnO}_4$ ($3^\circ$ alcohol)** | $\text{R}_3\text{COH} \xrightarrow{\text{KMnO}_4} \text{No reaction}$ | Lacks $\alpha$-hydrogen on carbon bonded to $-\text{OH}$ |
| **Jones reagent** | $\text{CrO}_3 + \text{H}_2\text{SO}_4$ | Strong oxidant: $1^\circ \rightarrow \text{RCOOH}$, $2^\circ \rightarrow \text{ketone}$, $3^\circ \rightarrow \text{no reaction}$ |
| **Dichromate test** | $\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$ ($\text{Cr}^{+6}$ orange $\rightarrow \text{Cr}^{+3}$ green) | Turns green for $1^\circ$ (acid) and $2^\circ$ (ketone); no green colour for $3^\circ$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Stopping $\text{KMnO}_4$ or Jones oxidation of a $1^\circ$ alcohol at the aldehyde.**
   - *Wrong:* $\text{RCH}_2\text{OH} \xrightarrow{\text{Jones reagent}} \text{RCHO}$
   - *Right:* Both $\text{KMnO}_4$ and Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$) are **strong oxidising agents**, so $1^\circ$ alcohols are oxidized all the way to **carboxylic acids** ($\text{RCOOH}$). (Milder reagents like PCC are used to stop at the aldehyde.)

2. **Trap: Assuming $\text{KMnO}_4$ requires a specific acidic or basic medium to oxidize alcohols.**
   - *Wrong:* Thinking $\text{KMnO}_4$ only oxidizes $1^\circ$ alcohols to acids in acidic medium.
   - *Right:* $\text{KMnO}_4$ is a very strong oxidising agent that **never depends upon the type of medium used**.

3. **Trap: Using the dichromate test to distinguish between $1^\circ$ and $2^\circ$ alcohols.**
   - *Wrong:* Claiming that only $1^\circ$ alcohols turn orange $\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$ green.
   - *Right:* **Both $1^\circ$ and $2^\circ$ alcohols** reduce orange $\text{Cr}^{+6}$ to **green $\text{Cr}^{+3}$** (forming an acid and a ketone, respectively). The dichromate test only distinguishes $1^\circ$ and $2^\circ$ alcohols (green) from $3^\circ$ alcohols (no green colour).

4. **Trap: Confusing the carbon count of $1^\circ$ vs. $2^\circ$ complete oxidation products.**
   - *Wrong:* Expecting $2^\circ$ alcohols to form a carboxylic acid with the same number of carbon atoms.
   - *Right:* Only $1^\circ$ alcohols give a carboxylic acid with the **same number of carbon atoms**. Under acidified permanganate or dichromate oxidation, $2^\circ$ alcohols (and $3^\circ$ alcohols under drastic conditions) yield **two acids with fewer carbon atoms**.

---

## Quick Check (Try It Yourself)

1. What is the composition of Jones reagent, and what product does it give when reacted with a primary alcohol ($\text{RCH}_2\text{OH}$)?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Jones reagent is $\text{CrO}_3 + \text{H}_2\text{SO}_4$, and it oxidizes a primary alcohol ($\text{RCH}_2\text{OH}$) to a **carboxylic acid** ($\text{RCOOH}$).

$$
\text{RCH}_2\text{OH} \xrightarrow{\text{CrO}_3 + \text{H}_2\text{SO}_4} \text{RCOOH}
$$

Because Jones reagent is a strong oxidising agent, it does not stop at the aldehyde stage.

</details>

2. Why do both tertiary alcohols ($\text{R}_3\text{C}-\text{OH}$) and ethers ($\text{R}-\text{O}-\text{R}$) fail to undergo standard oxidation to carbonyl products?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** Oxidation to carbonyl products requires two structural features:
1. The carbon atom bonded to oxygen must bear a hydrogen atom **tertiary alcohols** ($\text{R}_3\text{C}-\text{OH}$) lack this $\alpha$-hydrogen.
2. The oxygen atom must be bonded to a hydrogen atom to form a chromate ester intermediate (or suitable leaving group) **ethers** ($\text{R}-\text{O}-\text{R}$) lack an $\text{O}-\text{H}$ bond.

</details>

3. An unknown alcohol turns an orange solution of $\text{H}^+/\text{K}_2\text{Cr}_2\text{O}_7$ green and produces a ketone. What class of alcohol is it, and what is the oxidation state of chromium in the green solution?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** It is a **secondary ($2^\circ$) alcohol**, and the chromium in the green solution is in the **$+3$ oxidation state** ($\text{Cr}^{+3}$).

In the dichromate test, orange $\text{Cr}^{+6}$ is reduced to green $\text{Cr}^{+3}$ while oxidizing a $2^\circ$ alcohol to a ketone.

</details>

