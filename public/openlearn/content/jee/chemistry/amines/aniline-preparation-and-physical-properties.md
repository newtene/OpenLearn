## Introduction

Aniline ($C_6H_5NH_2$) is the simplest aromatic primary amine, consisting of an amino group ($-NH_2$) attached directly to a benzene ring. Because the lone pair of electrons on its nitrogen atom interacts with the delocalized $\pi$-orbitals of the benzene ring, aniline behaves differently from ordinary aliphatic amines yet it serves as a foundational building block for dyes, pharmaceuticals, and organic synthesis, including the preparation of benzene diazonium chloride ($C_6H_5N_2Cl$).

![Chemical structural formula of aniline (C6H5NH2)](assets/aniline-structure.webp)
*Figure: Structural formula of aniline showing the amino group (-NH2) attached to a benzene ring.*

Think of making aniline like assembling a custom piece of furniture: you can either modify a part that already has the right frame (like converting nitrobenzene or phenol), or you can trim a longer piece down by one carbon atom (like turning benzamide or benzoic acid into aniline). Before diving into these routes, you should be familiar with basic functional groups (nitro, phenol, amide, carboxylic acid, Grignard reagents, and isocyanides) and the difference between reduction and hydrolysis.

```mermaid
flowchart TD
    A["Nitrobenzene (C6H5NO2)"] -->|"Sn + HCl (Lab) or Fe + HCl (Industrial)"| Z["Aniline (C6H5NH2)"]
    B["Phenol (C6H5OH)"] -->|"NH3, ZnCl2, 300 °C"| Z
    C["Benzamide (C6H5CONH2)"] -->|"Br2 + 4KOH (Hofmann's Bromamide)"| Z
    D["Benzoic Acid (C6H5COOH)"] -->|"N3H, Conc. H2SO4 (Schmidt Reaction)"| Z
    E["Phenylmagnesium Bromide (C6H5MgBr)"] -->|"ClNH2 (Chloramine)"| Z
    F["Phenyl Isocyanide (C6H5NC)"] -->|"2H2O, Mineral Acid"| Z
```

## General Methods of Preparation of Aniline

There are seven key methods to prepare aniline ($C_6H_5NH_2$), each starting from a different aromatic precursor. Notice how they fall into three broad strategies: **reducing** a nitrogen-containing group, **substituting** a group on the benzene ring, or **removing a carbon atom** from a side chain.

### Method 1: Laboratory Reduction of Nitrobenzene

The most direct way to turn a nitro group ($-NO_2$) into an amino group ($-NH_2$) is to replace its oxygen atoms with hydrogen atoms. In the laboratory, nitrobenzene ($C_6H_5NO_2$) is reduced using tin ($Sn$) and hydrochloric acid ($HCl$), which generates nascent hydrogen ($[H]$) in situ.

![Reaction scheme for the reduction of nitrobenzene to aniline using tin and hydrochloric acid](assets/nitrobenzene-lab-reduction.webp)
*Figure: Laboratory reduction of nitrobenzene to aniline using tin (Sn) and hydrochloric acid (HCl).*

$$
C_6H_5NO_2 + 6[H] \xrightarrow{Sn + HCl} C_6H_5NH_2 + 2H_2O
$$

Here, each molecule of nitrobenzene requires six equivalents of nascent hydrogen to remove both oxygen atoms as water and attach two hydrogens to nitrogen.

### Method 2: Industrial Reduction of Nitrobenzene

On an industrial scale, using tin ($Sn$) is too expensive, so iron ($Fe$) and hydrochloric acid ($HCl$) are used instead to carry out the exact same reduction of nitrobenzene to aniline.

![Reaction scheme for the reduction of nitrobenzene to aniline using iron and hydrochloric acid](assets/nitrobenzene-industrial-reduction.webp)
*Figure: Industrial reduction of nitrobenzene to aniline using iron (Fe) and hydrochloric acid (HCl).*

$$
C_6H_5NO_2 + 6[H] \xrightarrow{Fe + HCl} C_6H_5NH_2 + 2H_2O
$$

Both the laboratory ($Sn + HCl$) and industrial ($Fe + HCl$) routes convert nitrobenzene directly into aniline without changing the number of carbon atoms in the molecule.

### Method 3: From Phenol

Can you replace the $-OH$ group of phenol directly with $-NH_2$? Normally the $C-O$ bond in phenol is strong, so this substitution requires forcing conditions: heating phenol ($C_6H_5OH$) with ammonia ($NH_3$) in the presence of anhydrous zinc chloride ($ZnCl_2$) at $300^\circ\text{C}$.

$$
C_6H_5OH + NH_3 \xrightarrow{ZnCl_2,\ 300^\circ\text{C}} C_6H_5NH_2 + H_2O
$$

Under these high-temperature Lewis-acid conditions, water is eliminated and aniline is formed directly.

### Method 4: Hofmann's Bromamide Reaction (From Benzamide)

Sometimes you start with an amide that has one extra carbon atom specifically, the carbonyl carbon ($C=O$) of benzamide ($C_6H_5CONH_2$). Hofmann's bromamide reaction (also called Hofmann's hypobromite reaction) removes that carbonyl carbon as carbonate ($K_2CO_3$) and converts benzamide into aniline, a primary amine with **one less carbon atom**.

![Stepwise mechanism of the Hofmann rearrangement converting an amide to a primary amine](assets/hofmann-bromamide-mechanism.webp)
*Figure: General mechanism of Hofmann's bromamide reaction showing migration of the R group to nitrogen via an isocyanate intermediate.*

$$
C_6H_5CONH_2 + Br_2 + 4KOH \rightarrow C_6H_5NH_2 + K_2CO_3 + 2KBr + 2H_2O
$$

How does the carbonyl carbon get removed while the phenyl ring stays attached to nitrogen? The reaction proceeds step by step:

1. **Deprotonation of the amide:** Hydroxide ion ($OH^-$) abstracts an acidic proton from the $-NH_2$ group of benzamide, forming the amide anion ($C_6H_5CONH^-$) and water.
2. **Formation of $N$-bromoamide:** The amide anion attacks bromine ($Br_2$) to give $N$-bromobenzamide ($C_6H_5CONHBr$) and $Br^-$.
3. **Second deprotonation:** A second $OH^-$ removes the remaining hydrogen from nitrogen, producing the $N$-bromoamide anion ($C_6H_5CON^-Br$).
4. **Migration to isocyanate:** As $Br^-$ leaves, the phenyl group ($C_6H_5-$) migrates from the carbonyl carbon to the nitrogen atom, forming phenyl isocyanate ($O=C=N-C_6H_5$).
5. **Hydrolysis:** In the aqueous alkaline medium, phenyl isocyanate is hydrolyzed to release $CO_2$ (which reacts with $KOH$ to form $K_2CO_3$) and aniline ($C_6H_5NH_2$).

### Method 5: Schmidt Reaction (From Benzoic Acid)

Just as Hofmann's bromamide reaction steps down an amide by one carbon, the **Schmidt reaction** steps down a carboxylic acid by one carbon. When benzoic acid ($C_6H_5COOH$) is treated with hydrazoic acid ($N_3H$) in the presence of concentrated sulfuric acid ($\text{Conc. } H_2SO_4$), it yields aniline along with nitrogen gas and carbon dioxide.

$$
C_6H_5COOH + N_3H \xrightarrow{\text{Conc. } H_2SO_4} C_6H_5NH_2 + N_2 + CO_2
$$

Notice the stoichiometry: one mole of benzoic acid reacts with one mole of hydrazoic acid to release one mole of $N_2$ and one mole of $CO_2$, leaving behind aniline with one fewer carbon atom than benzoic acid.

### Method 6: From a Grignard Reagent

A Grignard reagent carries a strongly nucleophilic aryl group ($C_6H_5^{\delta-}$). When phenylmagnesium bromide ($C_6H_5MgBr$) reacts with chloramine ($ClNH_2$), the phenyl group directly forms a bond with the nitrogen atom of $-NH_2$, displacing chloride.

$$
C_6H_5MgBr + ClNH_2 \rightarrow C_6H_5NH_2 + Mg(Br)Cl
$$

This is a clean, one-step way to attach an $-NH_2$ group onto the phenyl ring of a Grignard reagent.

### Method 7: Hydrolysis of Phenyl Isocyanide

An isocyanide ($R-NC$) contains a nitrogen atom bonded to a terminal carbon atom. When phenyl isocyanide ($C_6H_5NC$) undergoes hydrolysis with water in the presence of a mineral acid (such as $HCl$), the terminal carbon is cleaved off as formic acid ($HCOOH$), leaving behind aniline.

$$
C_6H_5NC + 2H_2O \xrightarrow{HCl} C_6H_5NH_2 + HCOOH
$$

Pay special attention to the byproduct: hydrolysis of phenyl isocyanide gives **aniline and formic acid** ($HCOOH$), not benzoic acid.

## Comparison of Preparation Methods

Before looking at physical properties, it helps to see all seven synthetic routes side by side so you can compare starting materials, reagents, carbon-count changes, and byproducts.

| Method | Starting Material | Reagents and Conditions | Carbon Count Change | Key Byproducts |
| :--- | :--- | :--- | :--- | :--- |
| Lab reduction | Nitrobenzene ($C_6H_5NO_2$) | $Sn + HCl$ | Same ($6 \rightarrow 6$ C) | $H_2O$ |
| Industrial reduction | Nitrobenzene ($C_6H_5NO_2$) | $Fe + HCl$ | Same ($6 \rightarrow 6$ C) | $H_2O$ |
| From phenol | Phenol ($C_6H_5OH$) | $NH_3$, $ZnCl_2$, $300^\circ\text{C}$ | Same ($6 \rightarrow 6$ C) | $H_2O$ |
| Hofmann's bromamide | Benzamide ($C_6H_5CONH_2$) | $Br_2 + 4KOH$ | Decreases by 1 ($7 \rightarrow 6$ C) | $K_2CO_3$, $2KBr$, $2H_2O$ |
| Schmidt reaction | Benzoic acid ($C_6H_5COOH$) | $N_3H$, $\text{Conc. } H_2SO_4$ | Decreases by 1 ($7 \rightarrow 6$ C) | $N_2$, $CO_2$ |
| Grignard route | Phenylmagnesium bromide ($C_6H_5MgBr$) | $ClNH_2$ | Same ($6 \rightarrow 6$ C) | $Mg(Br)Cl$ |
| Isocyanide hydrolysis | Phenyl isocyanide ($C_6H_5NC$) | $2H_2O$, mineral acid ($HCl$) | Decreases by 1 ($7 \rightarrow 6$ C) | $HCOOH$ |

## Physical Properties of Aniline

Once aniline is prepared and isolated, how do you recognize it in the laboratory and handle it safely? Its physical properties are distinct and easy to remember:

- **Appearance and colour change:** Freshly prepared aniline is a **colourless oily liquid**. On standing, its colour turns **dark brown** due to the action of **air and light**.
- **Boiling point:** Its boiling point is **$183^\circ\text{C}$**.
- **Density:** Aniline is **heavier than water**.
- **Odour:** It has a characteristic **unpleasant odour**.
- **Toxicity:** Aniline is **toxic** in nature.

| Physical Property | Observation / Value for Aniline |
| :--- | :--- |
| State and fresh appearance | Colourless oily liquid |
| Effect of standing in air and light | Turns dark brown |
| Boiling point | $183^\circ\text{C}$ |
| Density relative to water | Heavier than water |
| Odour | Characteristic unpleasant odour |
| Toxicity | Toxic in nature |

## Progressive Worked Examples

### Example 1: Choosing Reagents and Balancing Reductions

A student wants to convert $1\text{ mol}$ of nitrobenzene ($C_6H_5NO_2$) into aniline ($C_6H_5NH_2$) in a college laboratory, while a chemical plant wants to run the same conversion on a large industrial scale. Identify the reagents for both settings and determine how many moles of nascent hydrogen ($[H]$) are required per mole of nitrobenzene.

**Idea / Strategy:** Match the laboratory ($Sn + HCl$) and industrial ($Fe + HCl$) reducing agents to the setting, then use the balanced reduction equation to read the molar ratio of $[H]$ to nitrobenzene.

**Step 1:** Identify the reagents.
- For the **laboratory method**, use **$Sn + HCl$**.
- For the **industrial method**, use **$Fe + HCl$**.

**Step 2:** Write the balanced reduction equation.

$$
C_6H_5NO_2 + 6[H] \xrightarrow{Sn + HCl\text{ or }Fe + HCl} C_6H_5NH_2 + 2H_2O
$$

**Step 3:** Read the stoichiometric requirement.
From the balanced equation, **$6\text{ mol}$ of nascent hydrogen ($[H]$)** are required for every $1\text{ mol}$ of nitrobenzene.

### Example 2: Step-Down Synthesis from Seven-Carbon Aromatic Compounds

You are given two seven-carbon aromatic compounds: benzamide ($C_6H_5CONH_2$) and benzoic acid ($C_6H_5COOH$). Show how each can be converted into aniline ($C_6H_5NH_2$) in a single named reaction, and identify the carbon-containing byproduct in each case.

**Idea / Strategy:** Both starting materials have $7$ carbons and must lose $1$ carbon to form $6$-carbon aniline. Use Hofmann's bromamide reaction for the amide and the Schmidt reaction for the carboxylic acid.

**Step 1:** Convert benzamide using **Hofmann's bromamide reaction** ($Br_2 + 4KOH$).

$$
C_6H_5CONH_2 + Br_2 + 4KOH \rightarrow C_6H_5NH_2 + K_2CO_3 + 2KBr + 2H_2O
$$

Here, the lost carbonyl carbon appears in the carbonate salt **$K_2CO_3$**.

**Step 2:** Convert benzoic acid using the **Schmidt reaction** ($N_3H + \text{Conc. } H_2SO_4$).

$$
C_6H_5COOH + N_3H \xrightarrow{\text{Conc. } H_2SO_4} C_6H_5NH_2 + N_2 + CO_2
$$

Here, the lost carboxyl carbon escapes as **$CO_2$** gas (along with **$N_2$** gas).

### Example 3: Multi-Step Conversion and Physical Identification

Suppose a sample of phenyl isocyanide ($C_6H_5NC$) is hydrolyzed with $2H_2O$ in the presence of mineral acid ($HCl$). Name the two products formed. If the aromatic amine product is isolated fresh and then left in a clear glass bottle exposed to air and light for several days, what colour change will be observed, and will it float or sink if mixed with water?

**Idea / Strategy:** Write the acid-catalyzed hydrolysis equation of an isocyanide to identify both products, then apply the physical properties of aniline.

**Step 1:** Write the hydrolysis equation for phenyl isocyanide.

$$
C_6H_5NC + 2H_2O \xrightarrow{HCl} C_6H_5NH_2 + HCOOH
$$

The two products are **aniline** ($C_6H_5NH_2$) and **formic acid** ($HCOOH$).

**Step 2:** Predict the physical observations for aniline.
- Freshly isolated aniline is a **colourless oily liquid**, but on standing in **air and light**, it turns **dark brown**.
- Because aniline is **heavier than water**, it will **sink** below water rather than float.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Aniline | $C_6H_5NH_2$ | Simplest aromatic primary amine |
| Lab reduction of nitrobenzene | $C_6H_5NO_2 + 6[H] \xrightarrow{Sn + HCl} C_6H_5NH_2 + 2H_2O$ | Laboratory synthesis; $6\text{ mol } [H]$ per $\text{mol}$ $C_6H_5NO_2$ |
| Industrial reduction of nitrobenzene | $C_6H_5NO_2 + 6[H] \xrightarrow{Fe + HCl} C_6H_5NH_2 + 2H_2O$ | Industrial synthesis; $6\text{ mol } [H]$ per $\text{mol}$ $C_6H_5NO_2$ |
| Preparation from phenol | $C_6H_5OH + NH_3 \xrightarrow{ZnCl_2,\ 300^\circ\text{C}} C_6H_5NH_2 + H_2O$ | Catalytic ammonolysis at $300^\circ\text{C}$ |
| Hofmann's bromamide reaction | $C_6H_5CONH_2 + Br_2 + 4KOH \rightarrow C_6H_5NH_2 + K_2CO_3 + 2KBr + 2H_2O$ | Step-down ($-1\text{ C}$) from benzamide |
| Schmidt reaction | $C_6H_5COOH + N_3H \xrightarrow{\text{Conc. } H_2SO_4} C_6H_5NH_2 + N_2 + CO_2$ | Step-down ($-1\text{ C}$) from benzoic acid |
| Grignard synthesis | $C_6H_5MgBr + ClNH_2 \rightarrow C_6H_5NH_2 + Mg(Br)Cl$ | Reaction with chloramine |
| Isocyanide hydrolysis | $C_6H_5NC + 2H_2O \xrightarrow{HCl} C_6H_5NH_2 + HCOOH$ | Acid hydrolysis yielding aniline + formic acid |
| Boiling point of aniline | $T_b = 183^\circ\text{C}$ | Normal boiling point in $^\circ\text{C}$ |

## Common Mistakes and JEE Traps

1. **Confusing the laboratory and industrial reducing agents for nitrobenzene:**
   - **Wrong:** Using $Sn + HCl$ as the industrial method and $Fe + HCl$ as the laboratory method.
   - **Right:** **$Sn + HCl$** is the **laboratory method**, whereas **$Fe + HCl$** is the **industrial method**.

2. **Wrong stoichiometry in Hofmann's bromamide reaction:**
   - **Wrong:** Writing $C_6H_5CONH_2 + Br_2 + 2KOH \rightarrow C_6H_5NH_2 + K_2CO_3 + 2KBr$.
   - **Right:** You need **$4KOH$** (not $2KOH$) per mole of benzamide: $C_6H_5CONH_2 + Br_2 + 4KOH \rightarrow C_6H_5NH_2 + K_2CO_3 + 2KBr + 2H_2O$.

3. **Assuming phenyl isocyanide hydrolysis gives benzoic acid:**
   - **Wrong:** Thinking $C_6H_5NC + 2H_2O \rightarrow C_6H_5COOH + NH_3$.
   - **Right:** Isocyanide hydrolysis cleaves the terminal carbon as **formic acid ($HCOOH$)** and leaves the nitrogen attached to the benzene ring as **aniline ($C_6H_5NH_2$)**: $C_6H_5NC + 2H_2O \xrightarrow{HCl} C_6H_5NH_2 + HCOOH$.

4. **Thinking aniline is naturally dark brown when freshly prepared:**
   - **Wrong:** Describing freshly prepared aniline as a dark brown solid or liquid lighter than water.
   - **Right:** Freshly prepared aniline is a **colourless oily liquid** that is **heavier than water** and turns **dark brown** only upon standing in **air and light**.

## Quick Check (Try It Yourself)

1. Write the balanced chemical equation for preparing aniline from phenol, including the catalyst and temperature required.

<details>
<summary>Show Answer & Explanation</summary>

Phenol ($C_6H_5OH$) reacts with ammonia ($NH_3$) in the presence of $ZnCl_2$ at $300^\circ\text{C}$ to give aniline and water:

$$
C_6H_5OH + NH_3 \xrightarrow{ZnCl_2,\ 300^\circ\text{C}} C_6H_5NH_2 + H_2O
$$

</details>

2. Identify the reagent and mineral acid used in the Schmidt reaction to convert benzoic acid ($C_6H_5COOH$) into aniline, and list all products formed.

<details>
<summary>Show Answer & Explanation</summary>

Benzoic acid reacts with **hydrazoic acid ($N_3H$)** in the presence of **concentrated sulfuric acid ($\text{Conc. } H_2SO_4$)** to form **aniline ($C_6H_5NH_2$)**, **nitrogen gas ($N_2$)**, and **carbon dioxide ($CO_2$)**:

$$
C_6H_5COOH + N_3H \xrightarrow{\text{Conc. } H_2SO_4} C_6H_5NH_2 + N_2 + CO_2
$$

</details>

3. What happens when phenylmagnesium bromide ($C_6H_5MgBr$) is treated with chloramine ($ClNH_2$)? State the boiling point and odour of the organic product formed.

<details>
<summary>Show Answer & Explanation</summary>

Phenylmagnesium bromide reacts with chloramine to yield **aniline ($C_6H_5NH_2$)** and **$Mg(Br)Cl$**:

$$
C_6H_5MgBr + ClNH_2 \rightarrow C_6H_5NH_2 + Mg(Br)Cl
$$

Aniline has a boiling point of **$183^\circ\text{C}$** and a characteristic **unpleasant odour** (and is toxic in nature).

</details>

