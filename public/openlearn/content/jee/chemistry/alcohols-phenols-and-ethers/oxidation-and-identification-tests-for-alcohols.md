# Oxidation and Identification Tests for Alcohols

## Introduction

Imagine you are a quality-control chemist handed three unlabeled bottles of clear, colorless liquids. All three have the same molecular formula, $\text{C}_4\text{H}_{10}\text{O}$, and all three are alcohols one primary ($1^\circ$), one secondary ($2^\circ$), and one tertiary ($3^\circ$). Visually they are indistinguishable, yet in chemical synthesis or industrial manufacturing they behave completely differently. How do you tell them apart, and how do you selectively convert an alcohol into an aldehyde, a ketone, or a carboxylic acid without over-oxidizing it?

Think of oxidizing an alcohol like climbing down a staircase where each step represents a higher oxidation state of carbon. A **strong oxidizing agent** pushes you all the way to the bottom (a carboxylic acid), whereas a **mild oxidizing agent** lets you stop neatly on the first step (an aldehyde). Meanwhile, if a carbon atom has no "handrail" (an $\alpha$-hydrogen atom), you cannot take that step at all under normal conditions.

Before diving in, make sure you are comfortable with:
- Classifying alcohols as **primary ($1^\circ$)**, **secondary ($2^\circ$)**, and **tertiary ($3^\circ$)** based on the number of carbon groups attached to the $-\text{OH}$-bearing carbon.
- Recognizing functional groups such as **aldehydes** ($-\text{CHO}$), **ketones** ($-\text{CO}-$), **carboxylic acids** ($-\text{COOH}$), and **alkenes** ($\text{C}=\text{C}$).
- Basic substitution ($\text{S}_\text{N}1$ and $\text{S}_\text{N}2$) and elimination concepts.

---

## Structural Requirements for Oxidation

Why do primary and secondary alcohols oxidize easily to carbonyl compounds, while tertiary alcohols and ethers refuse to budge under standard conditions?

For an alcohol or related oxygen-containing compound to undergo oxidation to a carbonyl product ($\text{C}=\text{O}$), **two structural requirements** must both be met:

1. **An $\alpha$-hydrogen on carbon:** The carbon atom bonded to the oxygen atom must also carry at least one hydrogen atom ($\text{C}-\text{H}$). Tertiary alcohols ($\text{R}_3\text{C}-\text{OH}$) lack this $\alpha$-hydrogen, so they cannot be oxidized to carbonyl compounds in this fashion.
2. **A hydrogen on oxygen:** The oxygen atom must be bonded to a hydrogen atom ($\text{O}-\text{H}$) so that a chromate ester intermediate (or another suitable leaving group) can form. Ethers ($\text{R}-\text{O}-\text{R}$) have no $\text{O}-\text{H}$ bond and therefore cannot be oxidized in this way.

```mermaid
flowchart TD
    A[Compound with C-O bond] --> B{Does O have an H atom?}
    B -- No --> C[Ether R-O-R: No oxidation]
    B -- Yes --> D{Does alpha-C have an H atom?}
    D -- No --> E[3 degree Alcohol R3C-OH: No normal oxidation]
    D -- Yes --> F[1 degree or 2 degree Alcohol: Oxidizes to C=O]
```

---

## Oxidation with Strong Agents

When you want to push an alcohol to its highest accessible oxidation state without breaking the carbon skeleton (for $1^\circ$ alcohols), you use a **strong oxidizing agent**. Common strong oxidizing agents include:
- **Potassium permanganate ($\text{KMnO}_4$):** A very strong oxidizing agent whose action does not depend on the type of medium used.
- **Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$):** A strong chromium-based oxidizing agent.
- **Acidified permanganate or acidified dichromate ($\text{H}^+ / \text{K}_2\text{Cr}_2\text{O}_7$):** Strong oxidizing solutions where orange $\text{Cr}^{6+}$ is reduced to green $\text{Cr}^{3+}$.

![Oxidation pathway of a primary alcohol to an aldehyde and then to a carboxylic acid](assets/alcohol-strong-oxidation.webp)
*Figure: Stepwise oxidation of a primary alcohol to an aldehyde and then to a carboxylic acid with strong oxidizing agents.*

### Primary ($1^\circ$) Alcohols

A primary alcohol has two $\alpha$-hydrogens on the carbon bearing the $-\text{OH}$ group. Strong oxidizing agents first convert it to an aldehyde, and then rapidly oxidize that aldehyde further to a carboxylic acid. All three species alcohol, aldehyde, and carboxylic acid retain the **same number of carbon atoms**:

$$
\text{R}-\text{CH}_2-\text{OH} \longrightarrow \text{R}-\text{CHO} \longrightarrow \text{R}-\text{COOH}
$$

### Secondary ($2^\circ$) Alcohols

A secondary alcohol has only one $\alpha$-hydrogen. Oxidation removes that $\alpha$-hydrogen and the $-\text{OH}$ hydrogen to form a **ketone** with the same number of carbon atoms. With $\text{KMnO}_4$ or Jones reagent, the reaction stops at the ketone. However, under prolonged or vigorous treatment with acidified permanganate or dichromate, the ketone can undergo $\text{C}-\text{C}$ bond cleavage to give **two carboxylic acids**, each containing **fewer carbon atoms** than the original alcohol:

$$
\text{R}-\text{CH(OH)}-\text{R}' \longrightarrow \text{R}-\text{CO}-\text{R}' \longrightarrow \text{Two carboxylic acids (fewer carbons)}
$$

### Tertiary ($3^\circ$) Alcohols

Because a tertiary alcohol ($\text{R}_3\text{C}-\text{OH}$) has no $\alpha$-hydrogen, $\text{KMnO}_4$ and Jones reagent give **no reaction** under normal conditions. Under **drastic conditions** with acidified permanganate or dichromate, a tertiary alcohol undergoes dehydration/cleavage to form a ketone and subsequently **two carboxylic acids** with **fewer carbon atoms**.

| Alcohol Class | $\text{KMnO}_4$ or Jones Reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$) | Acidified $\text{KMnO}_4$ or $\text{K}_2\text{Cr}_2\text{O}_7$ |
| :--- | :--- | :--- |
| **$1^\circ$ ($\text{RCH}_2\text{OH}$)** | $\text{RCOOH}$ (same carbon count) | $\text{RCH}_2\text{OH} \rightarrow \text{RCHO} \rightarrow \text{RCOOH}$ (same carbon count) |
| **$2^\circ$ ($\text{R}_1\text{CH(OH)R}_2$)** | $\text{R}_1\text{COR}_2$ (ketone) | $\text{RCOR} \rightarrow$ Two acids (fewer carbons) |
| **$3^\circ$ ($\text{R}_3\text{COH}$)** | No reaction | No reaction normally; two acids (fewer carbons) under drastic conditions |

---

## Mild Oxidation with PCC

Suppose you want to convert $1$-propanol into propanal ($\text{CH}_3\text{CH}_2\text{CHO}$) rather than propanoic acid. Strong aqueous oxidants will overshoot the aldehyde and take you straight to the carboxylic acid. To stop cleanly at the aldehyde, you need a **mild oxidizing agent**: **Pyridinium chlorochromate (PCC)**.

PCC is an efficient, selective reagent for converting primary alcohols to aldehydes and secondary alcohols to ketones without over-oxidation:

$$
\text{R}-\text{CH}_2-\text{OH} \xrightarrow{\text{PCC}} \text{R}-\text{CHO}
$$

$$
\text{R}_1-\text{CH(OH)}-\text{R}_2 \xrightarrow{\text{PCC}} \text{R}_1-\text{CO}-\text{R}_2
$$

$$
\text{R}_3\text{C}-\text{OH} \xrightarrow{\text{PCC}} \text{No reaction}
$$

---

## Oppenauer Oxidation

The **Oppenauer oxidation** is a specialized, gentle method used specifically to oxidize **secondary alcohols** to **ketones**. Instead of using toxic chromium or permanganate salts, it uses an excess of a simple ketone (acetone, $\text{CH}_3-\text{CO}-\text{CH}_3$) as the hydrogen acceptor in the presence of an aluminum alkoxide base, $\text{Al(OCMe)}_3$.

Think of it as a hydrogen-swap: the secondary alcohol gives away two hydrogens to become a ketone, while acetone accepts those two hydrogens to become isopropanol ($\text{CH}_3-\text{CH(OH)}-\text{CH}_3$):

$$
\text{R}-\text{CH(OH)}-\text{R} \xrightarrow[\text{CH}_3-\text{CO}-\text{CH}_3]{\text{Al(OCMe)}_3} \text{R}-\text{CO}-\text{R} + \text{CH}_3-\text{CH(OH)}-\text{CH}_3
$$

---

## Oxidation by Periodic Acid ($\text{HIO}_4$)

What happens when a molecule has **two or more $-\text{OH}$ groups on adjacent (vicinal) carbons**? **Periodic acid ($\text{HIO}_4$)** does not merely oxidize the $-\text{OH}$ groups it **cleaves the $\text{C}-\text{C}$ bond** between them, forming aldehydes, ketones, or carboxylic acids depending on the carbon's substituents.

![Periodic acid oxidative cleavage of a vicinal diol to carbonyl products](content/jee/chemistry/oxidation/assets/malaprade-reaction.webp)
*Figure: Oxidative cleavage of a vicinal diol by periodic acid (HIO4) to form aldehyde or ketone products.*

### Condition for $\text{HIO}_4$ Cleavage

For $\text{HIO}_4$ to cleave a $\text{C}-\text{C}$ bond, the two adjacent carbons must carry at least one of the following combinations:
- Two $-\text{OH}$ groups (a vicinal diol),
- Two $\text{C}=\text{O}$ groups (a $1,2$-dicarbonyl), or
- One $-\text{OH}$ group and one $\text{C}=\text{O}$ group ($\alpha$-hydroxy carbonyl).

Each cleaved $\text{C}-\text{C}$ bond adds one $-\text{OH}$ to each carbon, followed by loss of water ($\text{H}_2\text{O}$) to generate carbonyls or acids. This reaction is widely used to **identify the number of adjacent $-\text{OH}$ groups** in a polyol.

### Example: Ethylene Glycol

In ethylene glycol ($\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH}$), there is one $\text{C}-\text{C}$ bond between two vicinal $-\text{OH}$ carbons. Cleaving it with $\text{HIO}_4$ gives two gem-diol intermediates that each lose $\text{H}_2\text{O}$ to form **two molecules of formaldehyde ($\text{HCHO}$)**:

$$
\text{HO}-\text{CH}_2-\text{CH}_2-\text{OH} \xrightarrow{\text{HIO}_4} \text{HO}-\text{CH}_2-\text{OH} + \text{HO}-\text{CH}_2-\text{OH} \xrightarrow{-2\text{H}_2\text{O}} 2\,\text{HCHO}
$$

### Example: Glycerol

In glycerol ($\text{CH}_2(\text{OH})-\text{CH(OH)}-\text{CH}_2(\text{OH})$), there are **two** vicinal $\text{C}-\text{C}$ bonds, so two equivalents of $\text{HIO}_4$ cleave both bonds. The two terminal $-\text{CH}_2\text{OH}$ carbons become **formaldehyde ($\text{HCHO}$)**, while the middle $-\text{CH(OH)}-$ carbon (which is cleaved on both sides) gains two $-\text{OH}$ groups to form an ortho-acid intermediate that loses water to give **formic acid ($\text{HCOOH}$)**:

$$
\text{CH}_2(\text{OH})-\text{CH(OH)}-\text{CH}_2(\text{OH}) \xrightarrow{\text{HIO}_4} 2\,\text{HCHO} + \text{HCOOH}
$$

---

## Catalytic Dehydrogenation over $\text{Cu}$ at $300^\circ\text{C}$

When alcohol vapors are passed over heated copper ($\text{Cu}$) at $300^\circ\text{C}$, primary and secondary alcohols lose $\text{H}_2$ (dehydrogenation) to form aldehydes and ketones, respectively. Tertiary alcohols, lacking an $\alpha$-hydrogen, cannot dehydrogenate; instead, they undergo **dehydration** (loss of $\text{H}_2\text{O}$) to form an **alkene**:

### Primary Alcohol

$$
\text{R}-\text{CH}_2-\text{OH} \xrightarrow[300^\circ\text{C}]{\text{Cu}} \text{R}-\text{CHO}
$$

### Secondary Alcohol

$$
\text{R}-\text{CH(OH)}-\text{R} \xrightarrow[300^\circ\text{C}]{\text{Cu}} \text{R}-\text{CO}-\text{R}
$$

### Tertiary Alcohol

$$
\text{R}_2\text{C(OH)}-\text{CH}_3 \xrightarrow[300^\circ\text{C}]{\text{Cu}} \text{R}_2\text{C}=\text{CH}_2
$$

---

## Differentiation Tests for $1^\circ$, $2^\circ$, and $3^\circ$ Alcohols

To distinguish between primary, secondary, and tertiary alcohols in the laboratory, three classic tests are used: the **Lucas test**, the **Victor Meyer test**, and the **Dichromate test**.

### 1. Lucas Test

**Lucas reagent** is a mixture of **concentrated $\text{HCl}$ and anhydrous $\text{ZnCl}_2$**. Here, $\text{ZnCl}_2$ acts as a Lewis acid, coordinating to the oxygen of the $-\text{OH}$ group to turn it into a better leaving group than $\text{H}_2\text{O}$. The alcohol is converted into an insoluble alkyl chloride ($\text{R}-\text{Cl}$), which appears as cloudiness (**turbidity**).

Because $2^\circ$ and $3^\circ$ alcohols react via an $\text{S}_\text{N}1$ carbocation intermediate, their reactivity follows carbocation stability: $3^\circ > 2^\circ > 1^\circ > \text{CH}_3\text{OH}$.
- **$3^\circ$ alcohol:** Turbidity appears **immediately** (within $1\text{ minute}$).
- **$2^\circ$ alcohol:** Turbidity appears in **$5$ to $10\text{ minutes}$**.
- **$1^\circ$ alcohol:** **No turbidity at room temperature**; turbidity appears only **upon heating** (within $30\text{ minutes}$).

### 2. Victor Meyer Test

The **Victor Meyer test** is a four-step color test that converts alcohols into nitroalkanes and then tests their acidity with nitrous acid ($\text{HNO}_2$) and base ($\text{NaOH}$):

1. Treat the alcohol with $\text{P} + \text{I}_2$ (or $\text{HI}$) to form an alkyl iodide ($\text{R}-\text{I}$).
2. React with $\text{AgNO}_2$ to form a nitro compound ($\text{R}-\text{NO}_2$).
3. Treat with nitrous acid ($\text{HNO}_2$).
4. Add aqueous $\text{NaOH}$ and observe the color:
   - **$1^\circ$ alcohol:** Forms **nitrolic acid** ($\text{R}-\text{C}(=\text{NOH})\text{NO}_2$), which dissolves in $\text{NaOH}$ to give a **red color**.
   - **$2^\circ$ alcohol:** Forms **pseudonitrol** ($\text{R}_2\text{C(NO)NO}_2$), which is insoluble in $\text{NaOH}$ and gives a **blue color**.
   - **$3^\circ$ alcohol:** No reaction with $\text{HNO}_2$; remains **colorless** (no color).

```mermaid
flowchart LR
    A[Alcohol] --> B[P + I2: Alkyl Iodide] --> C[AgNO2: Nitroalkane] --> D[HNO2 then NaOH]
    D --> E[1 degree: Nitrolic acid -> Red]
    D --> F[2 degree: Pseudonitrol -> Blue]
    D --> G[3 degree: No reaction -> Colorless]
```

### 3. Dichromate Test

When an alcohol is treated with acidified potassium dichromate ($\text{H}^+ / \text{K}_2\text{Cr}_2\text{O}_7$, orange $\text{Cr}^{6+}$):
- **$1^\circ$ alcohol:** Oxidizes to carboxylic acid; orange $\text{Cr}^{6+}$ turns **green ($\text{Cr}^{3+}$)**.
- **$2^\circ$ alcohol:** Oxidizes to ketone; orange $\text{Cr}^{6+}$ turns **green ($\text{Cr}^{3+}$)**.
- **$3^\circ$ alcohol:** **No oxidation, no green color** (solution remains orange).

### Summary Comparison of Differentiation Tests

| Test | Primary ($1^\circ$) Alcohol | Secondary ($2^\circ$) Alcohol | Tertiary ($3^\circ$) Alcohol |
| :--- | :--- | :--- | :--- |
| **Lucas Test** ($\text{conc. HCl} + \text{anhyd. ZnCl}_2$) | No turbidity at room temp (only upon heating) | Turbidity in $5$–$10\text{ min}$ | Turbidity immediately (within $1\text{ min}$) |
| **Victor Meyer Test** ($\text{P}+\text{I}_2$, $\text{AgNO}_2$, $\text{HNO}_2$, $\text{NaOH}$) | **Red** color (soluble nitrolic acid salt) | **Blue** color (insoluble pseudonitrol) | **Colorless** / No color (no reaction with $\text{HNO}_2$) |
| **Dichromate Test** ($\text{H}^+ / \text{K}_2\text{Cr}_2\text{O}_7$) | **Green** ($\text{Cr}^{3+}$) + Carboxylic acid | **Green** ($\text{Cr}^{3+}$) + Ketone | **No green** (no oxidation) |
| **Catalytic Dehydrogenation** ($\text{Cu}, 300^\circ\text{C}$) | Aldehyde ($\text{RCHO}$) | Ketone ($\text{RCOR}$) | Alkene ($\text{R}_2\text{C}=\text{CH}_2$) |

*(Note: To confirm the presence of an alcoholic $-\text{OH}$ group generally, **Ceric Ammonium Nitrate** $(\text{NH}_4)_2[\text{Ce(NO}_3)_6]$ gives a wine-red or pink-red precipitate/color.)*

---

## Progressive Worked Examples

### Example 1: Choosing the Right Oxidizing Agent

**Idea / Strategy:** Match the target product's oxidation state (aldehyde vs. carboxylic acid) to the strength of the oxidizing agent.

Suppose you start with ethanol ($\text{CH}_3\text{CH}_2\text{OH}$) and want to prepare (a) ethanal ($\text{CH}_3\text{CHO}$) and (b) ethanoic acid ($\text{CH}_3\text{COOH}$). Which reagent should you use in each case?

**Step 1:** Identify the alcohol class. Ethanol ($\text{CH}_3\text{CH}_2\text{OH}$) is a **primary ($1^\circ$) alcohol** because the $-\text{OH}$-bearing carbon is attached to only one other carbon.

**Step 2:** To stop at the aldehyde ($\text{CH}_3\text{CHO}$), use a **mild oxidizing agent** that does not over-oxidize aldehydes: **PCC (Pyridinium chlorochromate)**.

$$
\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{PCC}} \text{CH}_3\text{CHO}
$$

**Step 3:** To oxidize ethanol all the way to ethanoic acid ($\text{CH}_3\text{COOH}$), use a **strong oxidizing agent** such as $\text{KMnO}_4$, Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$), or acidified $\text{K}_2\text{Cr}_2\text{O}_7$:

$$
\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{\text{KMnO}_4} \text{CH}_3\text{COOH}
$$

### Example 2: Distinguishing Isomeric Alcohols by Lab Tests

**Idea / Strategy:** Use the Lucas test timing and the Victor Meyer color sequence to uniquely identify $1^\circ$, $2^\circ$, and $3^\circ$ isomers.

Three bottles $X$, $Y$, and $Z$ contain $1$-butanol ($1^\circ$), $2$-butanol ($2^\circ$), and $2$-methylpropan-$2$-ol ($3^\circ$).
- Bottle $X$ turns cloudy immediately with Lucas reagent and stays orange with acidified $\text{K}_2\text{Cr}_2\text{O}_7$.
- Bottle $Y$ gives a blue color in the Victor Meyer test.
- Bottle $Z$ gives no turbidity with Lucas reagent at room temperature, and gives a red color in the Victor Meyer test.

Identify $X$, $Y$, and $Z$.

**Step 1:** Analyze Bottle $X$. Immediate turbidity with Lucas reagent and no green color in the dichromate test are characteristic of a **$3^\circ$ alcohol**. Thus, $X$ is **$2$-methylpropan-$2$-ol**.

**Step 2:** Analyze Bottle $Y$. In the Victor Meyer test, a **blue color** comes from pseudonitrol, formed exclusively by **$2^\circ$ alcohols**. Thus, $Y$ is **$2$-butanol**.

**Step 3:** Analyze Bottle $Z$. No turbidity at room temperature with Lucas reagent and a **red color** (nitrolic acid) in the Victor Meyer test identify a **$1^\circ$ alcohol**. Thus, $Z$ is **$1$-butanol**.

### Example 3: Predicting Products of $\text{HIO}_4$ Cleavage

**Idea / Strategy:** Locate every vicinal $\text{C}-\text{C}$ bond between $-\text{OH}$-bearing carbons, cleave each one, and convert terminal $-\text{CH}_2\text{OH}$ carbons to $\text{HCHO}$ and internal $-\text{CH(OH)}-$ carbons to $\text{HCOOH}$.

Predict the products when **glycerol** ($\text{CH}_2(\text{OH})-\text{CH(OH)}-\text{CH}_2(\text{OH})$) is treated with excess periodic acid ($\text{HIO}_4$).

**Step 1:** Check the structural condition. Glycerol has three adjacent carbons, each carrying an $-\text{OH}$ group. Thus, there are **two** vicinal diol linkages ($\text{C}_1-\text{C}_2$ and $\text{C}_2-\text{C}_3$).

**Step 2:** Cleave both $\text{C}_1-\text{C}_2$ and $\text{C}_2-\text{C}_3$ bonds. Each cleavage adds an $-\text{OH}$ to the carbons involved:
- $\text{C}_1$ ($\text{CH}_2\text{OH}$) gains one $-\text{OH}$ $\rightarrow$ $\text{HO}-\text{CH}_2-\text{OH}$, which loses $\text{H}_2\text{O}$ to form **$\text{HCHO}$** (formaldehyde).
- $\text{C}_3$ ($\text{CH}_2\text{OH}$) similarly forms **$\text{HCHO}$**.
- $\text{C}_2$ ($\text{CH(OH)}$) is cleaved on both sides, gaining two $-\text{OH}$ groups $\rightarrow$ $\text{HC(OH)}_3$, which loses $\text{H}_2\text{O}$ to form **$\text{HCOOH}$** (formic acid).

**Step 3:** Write the overall reaction:

$$
\text{CH}_2(\text{OH})-\text{CH(OH)}-\text{CH}_2(\text{OH}) \xrightarrow{\text{HIO}_4} 2\,\text{HCHO} + \text{HCOOH}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Strong Oxidation ($1^\circ$) | $\text{RCH}_2\text{OH} \xrightarrow{\text{KMnO}_4 \text{ or } \text{CrO}_3/\text{H}_2\text{SO}_4} \text{RCOOH}$ | Same carbon count; passes through $\text{RCHO}$ |
| Mild Oxidation (PCC) | $\text{RCH}_2\text{OH} \xrightarrow{\text{PCC}} \text{RCHO}$ | Stops at aldehyde ($1^\circ$) or ketone ($2^\circ$) |
| Oppenauer Oxidation | $\text{R}_2\text{CHOH} \xrightarrow[\text{CH}_3\text{COCH}_3]{\text{Al(OCMe)}_3} \text{R}_2\text{CO} + \text{CH}_3\text{CH(OH)CH}_3$ | Oxidizes $2^\circ$ alcohol to ketone |
| $\text{HIO}_4$ Cleavage (Glycol) | $\text{HOCH}_2\text{CH}_2\text{OH} \xrightarrow{\text{HIO}_4} 2\,\text{HCHO}$ | Cleaves vicinal diol $\text{C}-\text{C}$ bond |
| $\text{HIO}_4$ Cleavage (Glycerol) | $\text{CH}_2(\text{OH})\text{CH(OH)}\text{CH}_2(\text{OH}) \xrightarrow{\text{HIO}_4} 2\,\text{HCHO} + \text{HCOOH}$ | Cleaves 2 vicinal bonds |
| Cu Dehydrogenation ($300^\circ\text{C}$) | $1^\circ \rightarrow \text{RCHO};\; 2^\circ \rightarrow \text{RCOR};\; 3^\circ \rightarrow \text{Alkene}$ | $3^\circ$ dehydrates instead of dehydrogenating |
| Lucas Test | $3^\circ: <1\text{ min};\; 2^\circ: 5\text{–}10\text{ min};\; 1^\circ: \text{heat only}$ | Turbidity time in $\text{conc. HCl} + \text{anhyd. ZnCl}_2$ |
| Victor Meyer Test | $1^\circ: \text{Red};\; 2^\circ: \text{Blue};\; 3^\circ: \text{Colorless}$ | $\text{P}+\text{I}_2 \rightarrow \text{AgNO}_2 \rightarrow \text{HNO}_2 \rightarrow \text{NaOH}$ |

---

## Common Mistakes and JEE Traps

1. **Expecting $3^\circ$ alcohols to form ketones over $\text{Cu}$ at $300^\circ\text{C}$:**
   - **Wrong:** Thinking $3^\circ$ alcohols dehydrogenate to ketones like $2^\circ$ alcohols.
   - **Right:** $3^\circ$ alcohols have no $\alpha$-hydrogen, so passing their vapors over $\text{Cu}$ at $300^\circ\text{C}$ causes **dehydration to an alkene**, not dehydrogenation.

2. **Confusing PCC with Jones reagent ($\text{CrO}_3 + \text{H}_2\text{SO}_4$):**
   - **Wrong:** Using PCC to make a carboxylic acid from a $1^\circ$ alcohol, or Jones reagent to stop at an aldehyde.
   - **Right:** **PCC** is mild and stops at the **aldehyde**; **Jones reagent** and **$\text{KMnO}_4$** are strong and push $1^\circ$ alcohols all the way to **carboxylic acids**.

3. **Assuming ethers oxidize like alcohols:**
   - **Wrong:** Predicting that $\text{R}-\text{O}-\text{R}$ oxidizes to a ketone or ester with $\text{CrO}_3/\text{H}_2\text{SO}_4$ because it has an $\alpha$-hydrogen.
   - **Right:** Oxidation to a carbonyl requires **both** an $\alpha$-H on carbon **and** an H on oxygen ($\text{O}-\text{H}$). Ethers lack an $\text{O}-\text{H}$ bond and do not oxidize in this fashion.

4. **Swapping Victor Meyer colors:**
   - **Wrong:** Mixing up red and blue for $1^\circ$ and $2^\circ$ alcohols.
   - **Right:** Remember **RBC** for **$1^\circ$ Red, $2^\circ$ Blue, $3^\circ$ Colorless** ($1^\circ$ forms soluble nitrolic acid $\rightarrow$ red; $2^\circ$ forms insoluble pseudonitrol $\rightarrow$ blue; $3^\circ$ does not react with $\text{HNO}_2$ $\rightarrow$ colorless).

---

## Quick Check (Try It Yourself)

1. What product is formed when $2$-methylpropan-$2$-ol is passed over heated copper ($\text{Cu}$) at $300^\circ\text{C}$?

<details>
<summary>Show Answer & Explanation</summary>

An alkene, specifically **$2$-methylpropene** ($(\text{CH}_3)_2\text{C}=\text{CH}_2$). Because $2$-methylpropan-$2$-ol is a tertiary ($3^\circ$) alcohol with no $\alpha$-hydrogen on the $-\text{OH}$-bearing carbon, it cannot undergo dehydrogenation. Instead, it undergoes dehydration over $\text{Cu}$ at $300^\circ\text{C}$:

$$
(\text{CH}_3)_3\text{C}-\text{OH} \xrightarrow[300^\circ\text{C}]{\text{Cu}} (\text{CH}_3)_2\text{C}=\text{CH}_2 + \text{H}_2\text{O}
$$

</details>

2. An organic alcohol gives a green color when warmed with acidified $\text{K}_2\text{Cr}_2\text{O}_7$, forms turbidity in $7\text{ minutes}$ with Lucas reagent, and yields a blue color in the Victor Meyer test. Is it a $1^\circ$, $2^\circ$, or $3^\circ$ alcohol?

<details>
<summary>Show Answer & Explanation</summary>

It is a **secondary ($2^\circ$) alcohol**.
- Turning orange $\text{Cr}^{6+}$ to green $\text{Cr}^{3+}$ rules out $3^\circ$ alcohols (which give no oxidation and no green color).
- Forming turbidity in $5$–$10\text{ minutes}$ with Lucas reagent ($\text{conc. HCl} + \text{anhyd. ZnCl}_2$) is characteristic of a $2^\circ$ alcohol.
- Giving a **blue color** (pseudonitrol) in the Victor Meyer test confirms it is a $2^\circ$ alcohol.

</details>

3. Why does diethyl ether ($\text{CH}_3\text{CH}_2-\text{O}-\text{CH}_2\text{CH}_3$) fail to oxidize with chromic acid reagents even though it has $\alpha$-hydrogens on the carbons attached to oxygen?

<details>
<summary>Show Answer & Explanation</summary>

Oxidation to a carbonyl product has **two** structural requirements:
1. The carbon bonded to oxygen must bear a hydrogen atom ($\alpha$-H).
2. The oxygen atom itself must be bonded to a hydrogen atom ($\text{O}-\text{H}$) so that a chromate ester intermediate (or other suitable leaving group) can form.

Diethyl ether satisfies the first condition, but it **lacks an $\text{O}-\text{H}$ bond**, so it cannot form the required intermediate and does not oxidize in this fashion.

</details>

