## Introduction

Ketones are among the most versatile building blocks in organic synthesis and industry acetone and ethyl methyl ketone, for instance, serve as common industrial solvents, while aromatic ketones like acetophenone and benzophenone appear in fragrances and synthetic intermediates. While you can often make ketones by oxidizing secondary ($2^\circ$) alcohols, chemists frequently need **specific preparation methods** that construct the carbon-carbon bonds directly onto a carbonyl group or an aromatic ring without over-oxidizing or over-reacting the product.

Think of building a ketone like assembling a custom bridge between two carbon groups ($R$ and $R'$) with a $C=O$ arch in the middle. If your construction tools are too aggressive, they might smash the bridge after building it just as a standard Grignard reagent attacks a newly formed ketone and turns it into a tertiary ($3^\circ$) alcohol. The four specific methods in this lesson show how chemists tame reactivity, choose the right organometallic partner, or use Lewis acid catalysts and thermal decomposition to stop cleanly at the ketone stage.

**Prerequisites:** Before starting, you should be comfortable with the polarity of the carbonyl group ($C^{\delta+}=O^{\delta-}$), the nucleophilic nature of Grignard reagents ($R^{\delta-}-Mg^{\delta+}X$), and basic electrophilic aromatic substitution on benzene rings.

---

## Method 1: From Grignard Reagents and Nitriles (Cyanides)

![Reaction scheme showing benzonitrile reacting with methylmagnesium bromide followed by water to form acetophenone](assets/grignard-nitrile-ketone-svg.webp)
*Figure: Example of Grignard reagent addition to a nitrile followed by hydrolysis to yield a ketone.*

### Why Nitriles Stop at the Ketone Stage

When a Grignard reagent ($RMgX$) reacts with a carbonyl compound like an ester or acid chloride, the intermediate ketone reacts even faster with a second molecule of $RMgX$ to give a tertiary alcohol. **Nitriles** ($R-C\equiv N$, also called cyanides) solve this problem. Because the nucleophilic carbon of $RMgX$ attacks the electrophilic carbon of the $C\equiv N$ triple bond, it forms a negatively charged **imine salt** ($R-C(=N-MgX)-R$). This intermediate is resistant to a second nucleophilic attack by $RMgX$! Only when you add acidic water ($H_2O/H^+$) in a separate step does the imine hydrolyze to release the ketone.

### General Reaction and Step-by-Step Pathway

1. **Nucleophilic Addition:** The alkyl or aryl group of the Grignard reagent attacks the nitrile carbon, converting the $C\equiv N$ triple bond into a $C=N$ double bond coordinated to $-MgX$.
2. **Acidic Hydrolysis:** Treating the intermediate with $H_2O/H^+$ cleaves the carbon-nitrogen double bond, forming the ketone ($R-CO-R$) along with ammonia ($NH_3$) and a basic magnesium halide salt ($Mg(OH)X$).

$$
RMgX + R-C\equiv N \longrightarrow R-C(=N-MgX)-R \xrightarrow{H_2O / H^+} R-\overset{\overset{O}{\parallel}}{C}-R + NH_3 + Mg(OH)X
$$

If you use two different $R$ groups say, $R'MgX$ and $R-C\equiv N$ you cleanly obtain an unsymmetrical ketone ($R-CO-R'$).

---

## Method 2: From Dialkylcadmium ($R_2Cd$) and Acid Chlorides

### Why Dialkylcadmium Is Superior to Grignard Reagents

Acyl chlorides ($R'COCl$) are very reactive carbonyl derivatives. If you treat an acyl chloride with a Grignard reagent ($RMgX$), the reaction does not stop at the ketone: the newly formed ketone immediately reacts further with $RMgX$ to yield a **$3^\circ$ alcohol**.

To stop cleanly at the ketone, chemists replace magnesium with a less electropositive metal: **cadmium**, forming **dialkylcadmium** ($RCdR$, or $R_2Cd$). Because the $C-Cd$ bond is much less polar and less reactive than the $C-Mg$ bond, dialkylcadmium is selective enough to react with the highly reactive acid chloride ($R'COCl$), yet mild enough **not** to react with the resulting ketone ($RCOR'$).

### General Reaction and Example

$$
R'COCl + RCdR \longrightarrow RCOR' + RCdCl
$$

Here, one alkyl group from $R_2Cd$ replaces the $-Cl$ atom on the acyl chloride, producing the ketone $RCOR'$ and alkylcadmium chloride ($RCdCl$) as a byproduct.

For example, reacting **acetyl chloride** ($CH_3COCl$) with **diethylcadmium** ($(C_2H_5)_2Cd$) produces **ethyl methyl ketone** (butan-2-one) without any $3^\circ$ alcohol formation:

$$
CH_3COCl + (C_2H_5)_2Cd \longrightarrow CH_3-\overset{\overset{O}{\parallel}}{C}-C_2H_5 + C_2H_5CdCl
$$

---

## Method 3: Friedel-Crafts Acylation

![General Friedel-Crafts acylation of benzene with an acid chloride and AlCl3 to form an aryl ketone](assets/friedel-crafts-acylation-ketone-svg.webp)
*Figure: General Friedel-Crafts acylation of benzene using an acid chloride and dry AlCl3 catalyst to form a ketone.*

### Building Aromatic Ketones on a Benzene Ring

When you want to attach an acyl group ($-COR$) directly to an aromatic ring, **Friedel-Crafts acylation** is the go-to method. An acid chloride reacts with benzene (or an activated aromatic ring like phenol) in the presence of **anhydrous (dry) aluminium chloride** ($AlCl_3$), which acts as a Lewis acid catalyst to generate a strong electrophile (the acylium ion).

### Key Friedel-Crafts Acylation Reactions

The table below summarizes the four core Friedel-Crafts acylation reactions covered in this chapter:

| Aromatic Substrate | Acylating Reagent & Catalyst | Ketone Product(s) | Byproduct |
| :--- | :--- | :--- | :--- |
| Benzene ($C_6H_6$) | $CH_3COCl$, Dry $AlCl_3$ | Acetophenone ($C_6H_5COCH_3$) | $HCl$ |
| Benzene ($C_6H_6$) | $C_6H_5COCl$, Dry $AlCl_3$ | Benzophenone ($C_6H_5COC_6H_5$) | $HCl$ |
| Benzene ($C_6H_6$, excess) | $COCl_2$ (phosgene), Dry $AlCl_3$ | Benzophenone ($C_6H_5COC_6H_5$) | $HCl$ |
| Phenol ($C_6H_5OH$) | $CH_3COCl$, Anhydrous $AlCl_3$ | *o*-hydroxyacetophenone + *p*-hydroxyacetophenone | $HCl$ |

### Equations for Each Case

1. **Acetophenone synthesis** (using acetyl chloride):

$$
C_6H_6 + CH_3COCl \xrightarrow{\text{Dry } AlCl_3} C_6H_5COCH_3 + HCl
$$

2. **Benzophenone synthesis** (using benzoyl chloride):

$$
C_6H_6 + C_6H_5COCl \xrightarrow{\text{Dry } AlCl_3} C_6H_5COC_6H_5 + HCl
$$

3. **Benzophenone synthesis using phosgene** ($COCl_2$) with **excess benzene** (both $-Cl$ atoms on $COCl_2$ are replaced by phenyl rings):

$$
C_6H_6\text{ (excess)} + COCl_2 \xrightarrow{\text{Dry } AlCl_3} C_6H_5COC_6H_5 + HCl
$$

4. **Acylation of phenol:** Because the $-OH$ group on phenol is *ortho/para*-directing, reacting phenol with $CH_3COCl$ and anhydrous $AlCl_3$ yields a mixture of ***o*-hydroxyacetophenone** and ***p*-hydroxyacetophenone**:

$$
C_6H_5OH + CH_3COCl \xrightarrow{\text{Anhydrous } AlCl_3} o\text{-}HOC_6H_4COCH_3 + p\text{-}HOC_6H_4COCH_3
$$

---

## Method 4: Dry Distillation of Calcium Salts of Carboxylic Acids

### Thermal Decomposition to Carbonyls

Heating (**dry distillation**, $\Delta$) the dry calcium salt of a carboxylic acid breaks the carboxylate units apart, eliminating solid calcium carbonate ($CaCO_3$) and joining the remaining acyl and alkyl fragments into a carbonyl compound.

- **Single calcium salt of formic acid** gives formaldehyde ($HCHO$):

$$
(HCOO)_2Ca \xrightarrow{\Delta} HCHO + CaCO_3
$$

- **Single calcium salt of any other carboxylic acid** gives a symmetrical ketone ($RCOR$):

$$
(RCOO)_2Ca \xrightarrow{\Delta} R-\overset{\overset{O}{\parallel}}{C}-R + CaCO_3
$$

### Mixing Two Different Calcium Salts

When you heat a mixture of **two different calcium salts**, a mixture of carbonyl products forms, and the **cross product is usually the major product**:

1. **Calcium carboxylate + Calcium formate** yields an **aldehyde** ($RCHO$) as the **major product**, along with $HCHO$, the symmetrical ketone $RCOR$, and $2CaCO_3$:

$$
(RCOO)_2Ca + (HCOO)_2Ca \xrightarrow{\Delta} RCHO\text{ (Major)} + HCHO + RCOR + 2CaCO_3
$$

2. **Two calcium salts of acids other than formic acid** yield a **mixed ketone** ($R-CO-R'$) as the major product, alongside both symmetrical ketones ($R-CO-R$ and $R'-CO-R'$):

$$
(RCOO)_2Ca + (R'COO)_2Ca \xrightarrow{\Delta} 2R-\overset{\overset{O}{\parallel}}{C}-R' + 2CaCO_3 + R-\overset{\overset{O}{\parallel}}{C}-R + R'-\overset{\overset{O}{\parallel}}{C}-R'
$$

For example, dry distilling **calcium acetate** and **calcium propionate** together prepares **ethyl methyl ketone** ($CH_3COCH_2CH_3$) as the major cross product along with $2CaCO_3$:

$$
(CH_3COO)_2Ca + (CH_3CH_2COO)_2Ca \xrightarrow{\Delta} CH_3-\overset{\overset{O}{\parallel}}{C}-CH_2CH_3 + 2CaCO_3
$$

```mermaid
flowchart TD
    A["Dry Distillation of Ca-Salts"] --> B{"Is (HCOO)2Ca present?"}
    B -- "Only (HCOO)2Ca" --> C["HCHO + CaCO3"]
    B -- "(RCOO)2Ca + (HCOO)2Ca" --> D["RCHO (Major) + HCHO + RCOR + 2CaCO3"]
    B -- "No (HCOO)2Ca" --> E{"One salt or two?"}
    E -- "Single (RCOO)2Ca" --> F["Symmetrical Ketone RCOR + CaCO3"]
    E -- "(RCOO)2Ca + (R'COO)2Ca" --> G["Mixed Ketone RCOR' (Major) + RCOR + R'COR' + 2CaCO3"]
```

---

## Progressive Worked Examples

### Example 1: Choosing the Right Organometallic Reagent

**Question:** How would you prepare ethyl methyl ketone ($CH_3COCH_2CH_3$) from acetyl chloride ($CH_3COCl$)? Explain why $C_2H_5MgBr$ should not be used.

**Idea / Strategy:** Match the acyl group ($CH_3CO-$) from the acid chloride with the alkyl group ($-C_2H_5$) from a mild organometallic reagent that will not attack the ketone product.

1. Identify the required alkyl group: ethyl ($-C_2H_5$).
2. Choose **diethylcadmium**, $(C_2H_5)_2Cd$, instead of ethylmagnesium bromide ($C_2H_5MgBr$).
3. Write the balanced reaction:

$$
CH_3COCl + (C_2H_5)_2Cd \longrightarrow CH_3COCH_2CH_3 + C_2H_5CdCl
$$

4. **Why not $C_2H_5MgBr$?** If $C_2H_5MgBr$ is used, the ethyl methyl ketone formed reacts further with another equivalent of $C_2H_5MgBr$ to produce a $3^\circ$ alcohol.

### Example 2: Synthesizing Aromatic Ketones via Friedel-Crafts Acylation

**Question:** Write the reactions to convert benzene ($C_6H_6$) into (a) acetophenone and (b) benzophenone using two different acylating reagents.

**Idea / Strategy:** Use Friedel-Crafts acylation with dry $AlCl_3$, selecting an acyl chloride whose $R$ group completes the desired ketone, or using phosgene ($COCl_2$) with excess benzene for a symmetrical diaryl ketone.

1. **For acetophenone ($C_6H_5COCH_3$):** React benzene with acetyl chloride ($CH_3COCl$) and dry $AlCl_3$:

$$
C_6H_6 + CH_3COCl \xrightarrow{\text{Dry } AlCl_3} C_6H_5COCH_3 + HCl
$$

2. **For benzophenone ($C_6H_5COC_6H_5$):**
   - *Route A (benzoyl chloride):*

$$
C_6H_6 + C_6H_5COCl \xrightarrow{\text{Dry } AlCl_3} C_6H_5COC_6H_5 + HCl
$$

   - *Route B (phosgene + excess benzene):*

$$
C_6H_6\text{ (excess)} + COCl_2 \xrightarrow{\text{Dry } AlCl_3} C_6H_5COC_6H_5 + HCl
$$

### Example 3: Predicting Products of Calcium Salt Dry Distillation

**Question:** A student dry-distills an equimolar mixture of calcium acetate ($(CH_3COO)_2Ca$) and calcium formate ($(HCOO)_2Ca$). What are the products, and which organic product is major? How does the major product change if calcium formate is replaced by calcium propionate ($(CH_3CH_2COO)_2Ca$)?

**Idea / Strategy:** Apply the dry distillation rule: when two different calcium salts are heated together, the cross-coupling product is major, while self-coupling products also form alongside $2CaCO_3$.

1. **With calcium acetate + calcium formate:**
   - The cross product combines $CH_3CO-$ with $-H$, giving **acetaldehyde** ($CH_3CHO$) as the **major product**.
   - Self-coupling gives formaldehyde ($HCHO$) and acetone ($CH_3COCH_3$), along with $2CaCO_3$:

$$
(CH_3COO)_2Ca + (HCOO)_2Ca \xrightarrow{\Delta} CH_3CHO\text{ (Major)} + HCHO + CH_3COCH_3 + 2CaCO_3
$$

2. **Replacing calcium formate with calcium propionate:**
   - Now neither salt is formate, so the cross product combines $CH_3CO-$ and $-CH_2CH_3$ to give **ethyl methyl ketone** ($CH_3COCH_2CH_3$) as the major ketone (alongside acetone, diethyl ketone, and $2CaCO_3$).

---

## Quick Formula Summary

| Method / Reaction | General Equation | Key Reagents & Product |
| :--- | :--- | :--- |
| Grignard + Nitrile | $RMgX + R-C\equiv N \rightarrow R-C(=N-MgX)-R \xrightarrow{H_2O/H^+} RCOR + NH_3 + Mg(OH)X$ | $RMgX$, $R-CN$, $H_2O/H^+$ $\rightarrow$ Ketone |
| Dialkylcadmium | $R'COCl + RCdR \rightarrow RCOR' + RCdCl$ | $R_2Cd$, $R'COCl$ $\rightarrow$ Ketone (stops cleanly) |
| Friedel-Crafts Acylation (Benzene) | $C_6H_6 + RCOCl \xrightarrow{\text{Dry } AlCl_3} C_6H_5COR + HCl$ | $CH_3COCl$ $\rightarrow$ Acetophenone; $C_6H_5COCl$ or $COCl_2$ (excess $C_6H_6$) $\rightarrow$ Benzophenone |
| Friedel-Crafts Acylation (Phenol) | $C_6H_5OH + CH_3COCl \xrightarrow{\text{Anhydrous } AlCl_3} o\text{- \& } p\text{-}HOC_6H_4COCH_3$ | Phenol, $CH_3COCl$, Anhydrous $AlCl_3$ $\rightarrow$ *o*- & *p*-hydroxyacetophenone |
| Dry Distillation (with Formate) | $(RCOO)_2Ca + (HCOO)_2Ca \xrightarrow{\Delta} RCHO\text{ (Major)} + HCHO + RCOR + 2CaCO_3$ | $(HCOO)_2Ca$ gives $RCHO$ as major product |
| Dry Distillation (Two Carboxylates) | $(RCOO)_2Ca + (R'COO)_2Ca \xrightarrow{\Delta} 2RCOR' + RCOR + R'COR' + 2CaCO_3$ | Cross product $RCOR'$ is major ketone |

---

## Common Mistakes and JEE Traps

1. **Using Grignard reagents instead of $R_2Cd$ with acid chlorides:**
   - **Wrong:** $CH_3COCl + C_2H_5MgBr \rightarrow CH_3COC_2H_5$ (stopping at the ketone).
   - **Right:** Grignard reagents react further with the ketone formed to give a **$3^\circ$ alcohol**. Use $(C_2H_5)_2Cd$ to isolate the ketone cleanly.

2. **Forgetting the acidic hydrolysis step in Grignard + nitrile reactions:**
   - **Wrong:** Writing $RMgX + R-CN \rightarrow RCOR$ in a single step without water/acid.
   - **Right:** The initial product is the imine salt $R-C(=N-MgX)-R$; **acidic hydrolysis ($H_2O/H^+$)** is essential to liberate the ketone, $NH_3$, and $Mg(OH)X$.

3. **Confusing aldehyde vs. ketone synthesis in dry distillation of calcium salts:**
   - **Wrong:** Assuming $(RCOO)_2Ca + (HCOO)_2Ca$ gives a ketone as the major product.
   - **Right:** Whenever $(HCOO)_2Ca$ is one of the two salts, the major product is an **aldehyde** ($RCHO$), with $RCOR$ and $HCHO$ only as minor byproducts.

4. **Missing the stoichiometry of phosgene ($COCl_2$) in Friedel-Crafts acylation:**
   - **Wrong:** Using equimolar benzene with $COCl_2$ to make benzophenone.
   - **Right:** **Excess benzene** is required with $COCl_2$ and dry $AlCl_3$ so that both $-Cl$ groups are substituted to yield benzophenone ($C_6H_5COC_6H_5$).

---

## Quick Check (Try It Yourself)

1. Identify the final organic and inorganic products when $CH_3MgBr$ reacts with $CH_3-C\equiv N$, followed by treatment with $H_2O/H^+$.

<details>
<summary>Show Answer & Explanation</summary>

Nucleophilic addition of $CH_3MgBr$ to acetonitrile ($CH_3-C\equiv N$) forms the imine salt $CH_3-C(=N-MgBr)-CH_3$. Acidic hydrolysis ($H_2O/H^+$) converts this intermediate into **acetone** ($CH_3COCH_3$), **ammonia** ($NH_3$), and **$Mg(OH)Br$**:

$$
CH_3MgBr + CH_3-C\equiv N \longrightarrow CH_3-C(=N-MgBr)-CH_3 \xrightarrow{H_2O/H^+} CH_3COCH_3 + NH_3 + Mg(OH)Br
$$

</details>

2. What happens if you treat phenol with $CH_3COCl$ in the presence of anhydrous $AlCl_3$? Name the organic products.

<details>
<summary>Show Answer & Explanation</summary>

Phenol undergoes Friedel-Crafts acylation at the *ortho* and *para* positions to yield a mixture of ***o*-hydroxyacetophenone** and ***p*-hydroxyacetophenone** (along with $HCl$).

</details>

3. Which pair of calcium salts should be dry-distilled together to obtain ethyl methyl ketone ($CH_3COCH_2CH_3$) as the major organic product?

<details>
<summary>Show Answer & Explanation</summary>

Dry-distill **calcium acetate** ($(CH_3COO)_2Ca$) and **calcium propionate** ($(CH_3CH_2COO)_2Ca$). Heating them together eliminates $2CaCO_3$ and gives **ethyl methyl ketone** ($CH_3COCH_2CH_3$) as the major cross product:

$$
(CH_3COO)_2Ca + (CH_3CH_2COO)_2Ca \xrightarrow{\Delta} CH_3COCH_2CH_3 + 2CaCO_3
$$

</details>

