## Introduction

Imagine you are building with molecular LEGO bricks: you have a carbon-based piece you want to attach to an oxygen-containing framework to build a custom alcohol. **Grignard reagents** ($R\text{-MgX}$, where $R$ is an alkyl or aryl group and $X$ is a halogen) are one of the most versatile tools in organic chemistry because they let you form new carbon–carbon bonds and synthesize **primary ($1^\circ$), secondary ($2^\circ$), and tertiary ($3^\circ$) alcohols** in a controlled, predictable way.

Think of a Grignard reagent like a spring-loaded dart: the carbon atom of the $R$ group carries a partial negative charge and acts as an eager **nucleophile** (electron-pair donor), ready to attack the electron-poor carbonyl carbon ($\text{C=O}$) of aldehydes, ketones, or esters. By simply choosing the right carbonyl or ester starting material and varying the $R$ group on $R\text{-MgX}$ you can tailor the exact carbon skeleton of the resulting alcohol.

Before diving in, make sure you are comfortable with:
- Recognizing **carbonyl groups** ($\text{C=O}$) in formaldehyde, aldehydes, ketones, and esters.
- Classifying alcohols as **primary ($1^\circ$)**, **secondary ($2^\circ$)**, or **tertiary ($3^\circ$)** based on how many carbon groups are attached to the carbon bearing the $-\text{OH}$ group.
- Basic **nucleophilic addition** and **acidic hydrolysis** ($\text{H}_2\text{O}/\text{H}^+$).

---

## Nucleophilic Addition of Grignard Reagents to Carbonyl Compounds

To see how any Grignard synthesis works, start with the core two-step pattern. A carbonyl group ($\text{C=O}$) has a polarized double bond: oxygen is more electronegative than carbon, leaving the carbonyl carbon partially positive and open to attack.

![Overview of the nucleophilic addition of a Grignard reagent to carbonyl compounds followed by hydrolysis to form alcohols](assets/grignard-carbonyl.webp)
*Figure: Overview of the reaction of a Grignard reagent with carbonyl compounds.*

In the first step, the Grignard reagent $R\text{-MgX}$ delivers its nucleophilic $R$ group to the carbonyl carbon. The $\pi$-bond of $\text{C=O}$ breaks, pushing electrons onto oxygen and forming an alkoxide-magnesium halide intermediate, $R\text{-C-OMgX}$. In the second step, adding water and acid ($\text{H}^+$) hydrolyzes the $-\text{OMgX}$ group into an $-\text{OH}$ group, yielding the alcohol $R\text{-C-OH}$.

$$
R\text{-MgX} + \text{C=O} \rightarrow R\text{-C-OMgX} \xrightarrow{\text{H}^+ / \text{H}_2\text{O}} R\text{-C-OH}
$$

Because the $R$ group attacks the $\text{C=O}$ carbon as a nucleophile and adds across the double bond, this overall process is a **nucleophilic addition reaction**.

```mermaid
flowchart LR
    A["Grignard Reagent (R-MgX) + Carbonyl (C=O)"] -->|"Step 1: Nucleophilic addition"| B["Alkoxide Intermediate (R-C-OMgX)"]
    B -->|"Step 2: Hydrolysis (H+ / H2O)"| C["Alcohol (R-C-OH)"]
```

---

## Synthesis of Primary ($1^\circ$) Alcohols from Formaldehyde

If your goal is a **primary ($1^\circ$) alcohol** where the carbon attached to $-\text{OH}$ is bonded to only one $R$ group and two hydrogen atoms you need a carbonyl starting material that already has two hydrogens on the $\text{C=O}$ carbon. That starting material is **formaldehyde** ($\text{H-C(=O)-H}$, or $\text{HCHO}$).

When $R\text{-MgX}$ adds to formaldehyde, the resulting intermediate has the $R$ group and two hydrogens on the central carbon: $R\text{-CH}_2\text{-OMgX}$. Acidic hydrolysis then protonates the oxygen to give the $1^\circ$ alcohol $R\text{-CH}_2\text{-OH}$.

$$
R\text{-MgX} + \text{H-CHO} \rightarrow R\text{-CH}_2\text{-OMgX} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} R\text{-CH}_2\text{-OH}
$$

Notice that the carbon chain of $R$ is extended by exactly one $-\text{CH}_2\text{OH}$ unit.

---

## Synthesis of Secondary ($2^\circ$) Alcohols from Ethyl Formate

What if you want a **secondary ($2^\circ$) alcohol** of the form $R\text{-CH(OH)-}R$ directly from a single Grignard reagent? You can use **ethyl formate** ($\text{H-C(=O)-OEt}$), the simplest ester, together with excess (two equivalents of) $R\text{-MgX}$.

Why does an ester react twice instead of stopping after one addition? Look at the leaving group $-\text{OEt}$ attached to the carbonyl carbon of ethyl formate:

### Step 1: First Nucleophilic Addition

The first equivalent of $R\text{-MgX}$ attacks the carbonyl carbon of ethyl formate ($\text{H-C(=O)-OEt}$), forming a tetrahedral intermediate with both $-\text{OEt}$ and $-\text{OMgX}$ attached to the same carbon:

$$
R\text{-MgX} + \text{H-C(=O)-OEt} \rightarrow R\text{-CH(OEt)-OMgX}
$$

### Step 2: Elimination to an Aldehyde

This tetrahedral intermediate is unstable and collapses by eliminating $\text{Mg(OEt)X}$, reforming the $\text{C=O}$ double bond to produce an **aldehyde** ($R\text{-CHO}$):

$$
R\text{-CH(OEt)-OMgX} \xrightarrow{-\text{Mg(OEt)X}} R\text{-C(=O)-H}
$$

### Step 3: Second Addition and Hydrolysis

Aldehydes are reactive toward Grignard reagents, so the second equivalent of $R\text{-MgX}$ immediately attacks $R\text{-CHO}$. Subsequent hydrolysis with $\text{H}_2\text{O}/\text{H}^+$ gives the **secondary ($2^\circ$) alcohol** $R\text{-CH(OH)-}R$:

$$
R\text{-C(=O)-H} \xrightarrow{R\text{-MgX}} R\text{-CH(OMgX)-}R \xrightarrow{\text{H}_2\text{O}/\text{H}^+} R\text{-CH(OH)-}R
$$

Because both $R$ groups in the final product come from $R\text{-MgX}$, this route cleanly produces symmetrical $2^\circ$ alcohols where the two alkyl/aryl groups on the carbinol carbon are identical.

---

## Synthesis of Tertiary ($3^\circ$) Alcohols from Higher Esters

To make a **tertiary ($3^\circ$) alcohol**, you simply replace ethyl formate with an **ester of a higher homologue of formic acid**, written generally as $R'\text{-C(=O)-OEt}$ (or $R\text{-C(=O)-OEt}$ when the ester's acyl group matches $R$), and use **excess Grignard reagent** ($R\text{-MgX}$), followed by hydrolysis.

Just as with ethyl formate, the reaction proceeds in two stages before hydrolysis:

### Step 1: Addition and Elimination to a Ketone

The first equivalent of $R\text{-MgX}$ attacks the ester $R\text{-C(=O)-OEt}$ to form a tetrahedral intermediate, which eliminates $\text{Mg(OEt)X}$ to yield a **ketone** ($R\text{-C(=O)-}R$):

$$
R\text{-MgX} + R\text{-C(=O)-OEt} \rightarrow R\text{-C(}R\text{)(OEt)-OMgX} \xrightarrow{-\text{Mg(OEt)X}} R\text{-C(=O)-}R
$$

### Step 2: Second Addition and Hydrolysis

The ketone intermediate reacts with a second equivalent of $R\text{-MgX}$ from the excess reagent, and hydrolysis ($\text{H}_2\text{O}/\text{H}^+$) converts the alkoxide intermediate into a **tertiary ($3^\circ$) alcohol**:

$$
R\text{-C(=O)-}R \xrightarrow{R\text{-MgX}} R_3\text{C-OMgX} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} R_3\text{C-OH}
$$

```mermaid
flowchart TD
    G["Excess R-MgX"] --> F["Formaldehyde (H-CHO)"]
    G --> EF["Ethyl Formate (H-C(=O)-OEt)"]
    G --> HE["Higher Ester (R-C(=O)-OEt)"]
    F -->|"Addition + H2O/H+"| P1["1° Alcohol: R-CH2-OH"]
    EF -->|"1st RMgX, -Mg(OEt)X"| ALD["Aldehyde: R-CHO"]
    ALD -->|"2nd RMgX + H2O/H+"| P2["2° Alcohol: R-CH(OH)-R"]
    HE -->|"1st RMgX, -Mg(OEt)X"| KET["Ketone: R-C(=O)-R"]
    KET -->|"2nd RMgX + H2O/H+"| P3["3° Alcohol: R3C-OH"]
```

---

## Preparing Various Alcohols by Changing the $R$ Group

A major synthetic strength of Grignard chemistry is modularity: **various alcohols can be prepared simply by changing the $R$ group** in $R\text{-MgX}$ (and/or the acyl $R$ group in the ester).

- Changing $R$ from methyl ($\text{-CH}_3$) to ethyl ($\text{-CH}_2\text{CH}_3$) or phenyl ($\text{-C}_6\text{H}_5$) changes the carbon substituent delivered in every nucleophilic addition step.
- With **formaldehyde**, changing $R$ yields different $1^\circ$ alcohols ($R\text{-CH}_2\text{OH}$).
- With **ethyl formate**, changing $R$ yields different symmetrical $2^\circ$ alcohols ($R_2\text{CH-OH}$).
- With **higher esters**, changing $R$ (and the ester's acyl group) yields a wide variety of $3^\circ$ alcohols.

---

## Worked Examples

### Example 1: Preparing a Primary Alcohol from Formaldehyde

**Idea / Strategy:** Identify the $R$ group of the Grignard reagent, attach it to the carbonyl carbon of formaldehyde ($\text{H-CHO}$), and hydrolyze the $-\text{OMgX}$ intermediate to $-\text{OH}$ to obtain a $1^\circ$ alcohol.

Predict the product when ethylmagnesium bromide ($\text{CH}_3\text{CH}_2\text{-MgBr}$) reacts with formaldehyde ($\text{H-CHO}$), followed by $\text{H}_2\text{O}/\text{H}^+$.

1. **Identify the nucleophile:** Here $R = \text{CH}_3\text{CH}_2\text{-}$ and $X = \text{Br}$.
2. **Nucleophilic addition:** The ethyl group attacks the carbonyl carbon of $\text{H-CHO}$:

$$
\text{CH}_3\text{CH}_2\text{-MgBr} + \text{H-C(=O)-H} \rightarrow \text{CH}_3\text{CH}_2\text{-CH}_2\text{-OMgBr}
$$

3. **Hydrolysis:** Treating the intermediate with $\text{H}_2\text{O}/\text{H}^+$ replaces $-\text{OMgBr}$ with $-\text{OH}$:

$$
\text{CH}_3\text{CH}_2\text{-CH}_2\text{-OMgBr} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} \text{CH}_3\text{CH}_2\text{CH}_2\text{-OH}
$$

**Answer:** Propan-1-ol ($\text{CH}_3\text{CH}_2\text{CH}_2\text{OH}$), a primary ($1^\circ$) alcohol.

---

### Example 2: Preparing a Secondary Alcohol from Ethyl Formate

**Idea / Strategy:** Ethyl formate ($\text{H-C(=O)-OEt}$) reacts with two equivalents of $R\text{-MgX}$: the first equivalent forms an aldehyde via $\text{Mg(OEt)X}$ elimination, and the second adds to that aldehyde before hydrolysis.

What alcohol is formed when excess methylmagnesium iodide ($\text{CH}_3\text{-MgI}$) reacts with ethyl formate ($\text{H-C(=O)-OEt}$), followed by $\text{H}_2\text{O}/\text{H}^+$?

1. **First addition:** $\text{CH}_3\text{-MgI}$ attacks $\text{H-C(=O)-OEt}$:

$$
\text{CH}_3\text{-MgI} + \text{H-C(=O)-OEt} \rightarrow \text{CH}_3\text{-CH(OEt)-OMgI}
$$

2. **Elimination of $\text{Mg(OEt)I}$:** The tetrahedral intermediate collapses to acetaldehyde:

$$
\text{CH}_3\text{-CH(OEt)-OMgI} \xrightarrow{-\text{Mg(OEt)I}} \text{CH}_3\text{-C(=O)-H}
$$

3. **Second addition and hydrolysis:** A second $\text{CH}_3\text{-MgI}$ attacks $\text{CH}_3\text{CHO}$, and acidic hydrolysis gives the alcohol:

$$
\text{CH}_3\text{-C(=O)-H} \xrightarrow{\text{CH}_3\text{-MgI}} (\text{CH}_3)_2\text{CH-OMgI} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} \text{CH}_3\text{-CH(OH)-CH}_3
$$

**Answer:** Propan-2-ol ($\text{CH}_3\text{-CH(OH)-CH}_3$), a secondary ($2^\circ$) alcohol.

---

### Example 3: Preparing a Tertiary Alcohol from an Ester of a Higher Homologue

**Idea / Strategy:** An ester of a higher homologue of formic acid ($R\text{-C(=O)-OEt}$) reacts with excess $R\text{-MgX}$ via a ketone intermediate ($R\text{-C(=O)-}R$) before forming a $3^\circ$ alcohol upon hydrolysis.

Determine the product of reacting ethyl acetate ($\text{CH}_3\text{-C(=O)-OEt}$) with excess $\text{CH}_3\text{-MgBr}$, followed by $\text{H}_2\text{O}/\text{H}^+$.

1. **First addition:** $\text{CH}_3\text{-MgBr}$ attacks ethyl acetate:

$$
\text{CH}_3\text{-MgBr} + \text{CH}_3\text{-C(=O)-OEt} \rightarrow \text{CH}_3\text{-C(CH}_3\text{)(OEt)-OMgBr}
$$

2. **Elimination of $\text{Mg(OEt)Br}$:** The intermediate eliminates $\text{Mg(OEt)Br}$ to form acetone (a ketone):

$$
\text{CH}_3\text{-C(CH}_3\text{)(OEt)-OMgBr} \xrightarrow{-\text{Mg(OEt)Br}} \text{CH}_3\text{-C(=O)-CH}_3
$$

3. **Second addition and hydrolysis:** Excess $\text{CH}_3\text{-MgBr}$ adds to acetone, and hydrolysis yields the tertiary alcohol:

$$
\text{CH}_3\text{-C(=O)-CH}_3 \xrightarrow{\text{CH}_3\text{-MgBr}} (\text{CH}_3)_3\text{C-OMgBr} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} (\text{CH}_3)_3\text{C-OH}
$$

**Answer:** 2-Methylpropan-2-ol (tert-butyl alcohol, $(\text{CH}_3)_3\text{C-OH}$), a tertiary ($3^\circ$) alcohol.

---

### Example 4: Designing a Synthesis by Selecting the $R$ Group

**Idea / Strategy:** Work backward from the target alcohol: inspect the carbon substituents on the $-\text{C-OH}$ carbon to choose both the $R$ group of $R\text{-MgX}$ and the carbonyl or ester partner.

How would you prepare **3-pentanol** ($\text{CH}_3\text{CH}_2\text{-CH(OH)-CH}_2\text{CH}_3$) using ethyl formate ($\text{H-C(=O)-OEt}$) and a Grignard reagent?

1. **Analyze the target:** 3-Pentanol is a symmetrical $2^\circ$ alcohol of the form $R\text{-CH(OH)-}R$, where $R = \text{CH}_3\text{CH}_2\text{-}$ (ethyl).
2. **Select the Grignard reagent:** Choose $R\text{-MgX} = \text{CH}_3\text{CH}_2\text{-MgBr}$ (or $\text{CH}_3\text{CH}_2\text{-MgCl}$) in excess.
3. **Trace the reaction:**
   - First equivalent of $\text{CH}_3\text{CH}_2\text{-MgBr}$ reacts with $\text{H-C(=O)-OEt}$ and eliminates $\text{Mg(OEt)Br}$ to form propanal ($\text{CH}_3\text{CH}_2\text{-CHO}$).
   - Second equivalent of $\text{CH}_3\text{CH}_2\text{-MgBr}$ adds to propanal, and $\text{H}_2\text{O}/\text{H}^+$ hydrolysis yields $\text{CH}_3\text{CH}_2\text{-CH(OH)-CH}_2\text{CH}_3$.

**Answer:** React **excess ethylmagnesium bromide ($\text{CH}_3\text{CH}_2\text{MgBr}$)** with **ethyl formate ($\text{H-C(=O)-OEt}$)**, followed by **$\text{H}_2\text{O}/\text{H}^+$**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| General Carbonyl Addition | $R\text{-MgX} + \text{C=O} \rightarrow R\text{-C-OMgX} \xrightarrow{\text{H}^+} R\text{-C-OH}$ | Nucleophilic addition + hydrolysis to alcohol |
| Primary ($1^\circ$) Alcohol Route | $R\text{-MgX} + \text{H-CHO} \xrightarrow{\text{H}_2\text{O}/\text{H}^+} R\text{-CH}_2\text{-OH}$ | Formaldehyde yields $1^\circ$ alcohol |
| Secondary ($2^\circ$) Alcohol Route | $2\,R\text{-MgX} + \text{H-C(=O)-OEt} \xrightarrow{-\text{Mg(OEt)X},\,\text{H}_2\text{O}/\text{H}^+} R\text{-CH(OH)-}R$ | Ethyl formate via aldehyde ($R\text{-CHO}$) intermediate |
| Tertiary ($3^\circ$) Alcohol Route | $2\,R\text{-MgX} + R\text{-C(=O)-OEt} \xrightarrow{-\text{Mg(OEt)X},\,\text{H}_2\text{O}/\text{H}^+} R_3\text{C-OH}$ | Higher ester via ketone ($R\text{-C(=O)-}R$) intermediate |
| Ester Elimination Byproduct | $\text{-OEt} + \text{-OMgX} \rightarrow \text{Mg(OEt)X}$ | Eliminated to regenerate $\text{C=O}$ (aldehyde or ketone) |

---

## Common Mistakes and JEE Traps

1. **Stopping after one addition with an ester**
   - **Wrong:** Assuming $R\text{-MgX} + \text{H-C(=O)-OEt}$ stops at the aldehyde $R\text{-CHO}$ even when excess Grignard reagent is present.
   - **Right:** The intermediate eliminates $\text{Mg(OEt)X}$ to form $R\text{-CHO}$, which reacts with a second equivalent of $R\text{-MgX}$ and hydrolyzes to the $2^\circ$ alcohol $R\text{-CH(OH)-}R$.

2. **Confusing ethyl formate with higher esters**
   - **Wrong:** Thinking ethyl formate ($\text{H-C(=O)-OEt}$) gives a $3^\circ$ alcohol with excess $R\text{-MgX}$.
   - **Right:** Because ethyl formate has an $\text{H}$ attached to the carbonyl carbon, it forms an aldehyde intermediate and yields a **$2^\circ$ alcohol**. Only esters of higher homologues of formic acid ($R\text{-C(=O)-OEt}$) form a ketone intermediate and yield a **$3^\circ$ alcohol**.

3. **Forgetting the hydrolysis step**
   - **Wrong:** Writing $R\text{-C-OMgX}$ as the final alcohol product without $\text{H}_2\text{O}/\text{H}^+$.
   - **Right:** Nucleophilic addition first gives the magnesium alkoxide salt $R\text{-C-OMgX}$; acidic hydrolysis ($\text{H}^+$ / $\text{H}_2\text{O}$) is required to isolate the free alcohol $R\text{-C-OH}$.

---

## Quick Check (Try It Yourself)

1. What class of alcohol ($1^\circ$, $2^\circ$, or $3^\circ$) is formed when $R\text{-MgX}$ reacts with formaldehyde ($\text{H-CHO}$) followed by $\text{H}_2\text{O}/\text{H}^+$?

<details>
<summary>Show Answer & Explanation</summary>

A **primary ($1^\circ$) alcohol** ($R\text{-CH}_2\text{-OH}$) is formed. Formaldehyde has two hydrogen atoms attached to its carbonyl carbon, so adding one $R$ group from $R\text{-MgX}$ followed by hydrolysis gives $R\text{-CH}_2\text{-OH}$.

</details>

2. Identify the intermediate carbonyl compound and the leaving group eliminated when $R\text{-MgX}$ reacts with ethyl formate ($\text{H-C(=O)-OEt}$) before the second $R\text{-MgX}$ addition.

<details>
<summary>Show Answer & Explanation</summary>

The intermediate carbonyl compound is an **aldehyde** ($R\text{-CHO}$), formed by the elimination of **$\text{Mg(OEt)X}$** from the tetrahedral intermediate $R\text{-CH(OEt)-OMgX}$.

</details>

3. What product is obtained when ethyl propanoate ($\text{CH}_3\text{CH}_2\text{-C(=O)-OEt}$) is treated with excess $\text{CH}_3\text{CH}_2\text{-MgBr}$ followed by $\text{H}_2\text{O}/\text{H}^+$?

<details>
<summary>Show Answer & Explanation</summary>

The product is **3-ethylpentan-3-ol** ($(\text{CH}_3\text{CH}_2)_3\text{C-OH}$), a tertiary ($3^\circ$) alcohol. The first equivalent of $\text{CH}_3\text{CH}_2\text{-MgBr}$ converts the ester into pentan-3-one ($\text{CH}_3\text{CH}_2\text{-C(=O)-CH}_2\text{CH}_3$) via elimination of $\text{Mg(OEt)Br}$, and the second equivalent adds to the ketone before hydrolysis.

</details>

