## Introduction

Imagine you are a pharmaceutical chemist trying to synthesize a specific primary amine say, ethylamine for a life-saving drug. If you simply mix an alkyl halide with ammonia, you might expect a clean reaction, only to end up with a messy mixture of primary, secondary, tertiary amines, and even quaternary ammonium salts. How do chemists control which amine is formed, and how do they adjust the carbon chain length when starting from alcohols, amides, nitriles, or carboxylic acids?

Think of preparing aliphatic amines like assembling a custom train on a railway track. Sometimes you keep the exact same number of train cars (carbon atoms) by swapping a functional group directly; other times you add an extra car to the front (a step-up reaction), or you detach the end car altogether (a step-down reaction). Mastering the general methods of preparation of aliphatic amines means knowing which tool performs each specific transformation cleanly and predictably.

Before diving in, make sure you are comfortable with basic IUPAC nomenclature of organic compounds, the classification of amines into primary ($1^\circ$), secondary ($2^\circ$), and tertiary ($3^\circ$) based on the number of alkyl groups attached to nitrogen, and fundamental reaction mechanisms such as nucleophilic substitution and E2 elimination. Amines are derivatives of ammonia ($NH_3$) in which one or more hydrogen atoms are replaced by alkyl groups ($R$), giving $RNH_2$ ($1^\circ$), $R_2NH$ ($2^\circ$), and $R_3N$ ($3^\circ$), with the general formula $C_nH_{2n+3}N$.

## Overview of Synthetic Pathways by Carbon Chain Change

When choosing a method to prepare an aliphatic amine, the first question to ask is: *How does the number of carbon atoms in the starting material compare to the target amine?* Grouping the reactions by whether they preserve, increase, or decrease the carbon chain length makes them much easier to remember and apply in multi-step synthesis.

```mermaid
flowchart TD
    A[Target: Aliphatic Amine] --> B[Same Carbon Count]
    A --> C[Step-Up: +1 Carbon]
    A --> D[Step-Down: -1 Carbon]
    B --> B1[Ammonolysis of RX or ROH]
    B --> B2[Gabriel Phthalimide Synthesis]
    B --> B3[Grignard + Chloramine]
    B --> B4[Reduction of RNO2, Amides, Oximes]
    C --> C1[Mendius Reaction: RCN + Na/EtOH]
    D --> D1[Hofmann Bromamide Reaction]
    D --> D2[Curtius & Schmidt Reactions]
```

## Ammonolysis of Alkyl Halides and Alcohols

The most direct conceptual way to make an amine is to replace a leaving group (such as a halide or a hydroxyl group) with an amino group using ammonia ($NH_3$). However, because the newly formed primary amine is itself a good nucleophile, the reaction can keep going unless we carefully control the conditions.

### Hofmann's Ammonolysis of Alkyl Halides

When an aqueous solution of ammonia is heated with an alkyl halide ($R-X$), nucleophilic substitution occurs sequentially. Ammonia attacks $R-X$ to form a primary ($1^\circ$) amine ($R-NH_2$), which then attacks another molecule of $R-X$ to form a secondary ($2^\circ$) amine ($R_2NH$), then a tertiary ($3^\circ$) amine ($R_3N$), and finally a quaternary ammonium salt ($R_4N^+X^-$), losing $HX$ at each substitution step.

$$
R-X \xrightarrow[-HX]{NH_3} R-NH_2 \xrightarrow[-HX]{R-X} R_2NH \xrightarrow[-HX]{R-X} R_3N \xrightarrow{R-X} R_4N^+X^-
$$

Because all four nitrogen-containing species are formed in the same pot, this method gives a mixture rather than a pure amine. However, if ammonia is taken in **excess**, the probability of $R-X$ colliding with $NH_3$ instead of $R-NH_2$ becomes very high, making the **$1^\circ$ amine the main product**.

### Ammonolysis of Alcohols

Alcohols ($R-OH$) can also react with ammonia, but the hydroxyl group ($-OH$) is a poor leaving group compared to a halide. To overcome this, the vaporized mixture of alcohol and ammonia is passed over a dehydrating metal oxide catalyst specifically alumina ($Al_2O_3$) or thoria ($ThO_2$) at $350^\circ\text{C}$ (or $400^\circ\text{C}$ over $Al_2O_3$).

$$
R-OH \xrightarrow[Al_2O_3 / 400^\circ\text{C}]{NH_3} R-NH_2 \xrightarrow[Al_2O_3]{R-OH} R_2NH \xrightarrow[Al_2O_3]{R-OH} R_3N
$$

Just like with alkyl halides, all three types of amines ($1^\circ$, $2^\circ$, and $3^\circ$) are formed, and using an **excess of ammonia** makes the primary amine the main product. A crucial difference, however, is that **quaternary ammonium hydroxide is not formed** in the ammonolysis of alcohols.

| Feature | Ammonolysis of Alkyl Halides | Ammonolysis of Alcohols |
| :--- | :--- | :--- |
| Reactants | $R-X + \text{aq. } NH_3$ ($\Delta$) | $R-OH + NH_3$ |
| Catalyst / Temp | None required (heating) | $Al_2O_3$ or $ThO_2$ at $350^\circ\text{C}$–$400^\circ\text{C}$ |
| Products Formed | $1^\circ$, $2^\circ$, $3^\circ$ amines + $R_4N^+X^-$ | $1^\circ$, $2^\circ$, $3^\circ$ amines only |
| Quaternary Salt / Hydroxide | Forms $R_4N^+X^-$ | Quaternary ammonium hydroxide is **not** formed |
| Effect of Excess $NH_3$ | $1^\circ$ amine is main product | $1^\circ$ amine is main product |

## Hofmann Elimination of Quaternary Ammonium Salts

While quaternary ammonium salts ($R_4N^+X^-$) are the end product of exhaustive alkylation, they can be converted into tertiary amines and alkenes through **Hofmann elimination**. First, treating the quaternary ammonium halide with moist silver oxide ($Ag_2O + H_2O$, which acts like $AgOH$) exchanges the halide ion for a hydroxide ion, precipitating silver halide ($AgX$).

![Example of Hofmann elimination of a quaternary ammonium salt with moist silver oxide and heat](assets/hofmann-elimination.webp)
*Figure: Hofmann elimination of a quaternary ammonium salt using moist silver oxide and heat, favoring the less substituted alkene.*

$$
2R_4N^+X^- + Ag_2O + H_2O \longrightarrow 2R_4N^+OH^- + 2AgX\downarrow
$$

Next, heating ($\Delta$) the quaternary ammonium hydroxide triggers an **E2 elimination** in which the $OH^-$ ion abstracts a $\beta$-hydrogen, releasing a tertiary amine and water along with an alkene. For example, heating sec-butyltrimethylammonium hydroxide yields trimethylamine and 1-butene:

$$
[(CH_3)_3NCH(CH_3)CH_2CH_3]^+ OH^- \xrightarrow{\Delta} (CH_3)_3N + H_2C=CHCH_2CH_3 + H_2O
$$

Notice the regioselectivity here: instead of forming the more substituted 2-butene (the Saytzeff product), this E2 elimination gives the **less substituted alkene (the Hofmann product)**. When different alkyl ($R$) groups are attached to the nitrogen atom, **the alkyl group having the maximum number of $\beta$-hydrogens gives the major alkene** (for instance, in the sec-butyl group above, the terminal $-CH_3$ has $3$ $\beta$-hydrogens whereas the internal $-CH_2-$ has only $2$ $\beta$-hydrogens, so elimination occurs predominantly from the methyl side to give 1-butene).

## Reduction Methods

Reduction is one of the cleanest ways to prepare specific $1^\circ$ or $2^\circ$ amines without forming quaternary ammonium mixtures. By choosing the right nitrogen-containing functional group amides, nitriles, isocyanides, oximes, or nitroalkanes you can precisely control the degree of substitution and the carbon chain length.

### Reduction of Amides

Amides ($RCONH_2$) are reduced to primary amines containing the **same number of carbon atoms** using either lithium aluminium hydride ($LiAlH_4$) or sodium in ethanol ($Na/C_2H_5OH$). Here, the carbonyl oxygen ($C=O$) is replaced by two hydrogen atoms ($-CH_2-$).

$$
RCONH_2 \xrightarrow{LiAlH_4 \text{ or } Na/C_2H_5OH} RCH_2NH_2
$$

### Reduction of Nitriles (Mendius Reaction)

When alkyl cyanides (nitriles, $R-C\equiv N$) are reduced with sodium and ethanol ($Na/C_2H_5OH$), they add four hydrogen atoms across the triple bond to yield a primary amine. This is called the **Mendius reaction**, and it is a classic **step-up** method relative to the alkyl group $R$ because the nitrile carbon becomes a $-CH_2-$ group attached to $-NH_2$.

$$
R-CN + 4[H] \xrightarrow{Na/C_2H_5OH} RCH_2NH_2
$$

### Reduction of Alkyl Isocyanides

In contrast to nitriles, where nitrogen is at the end of the chain, alkyl isocyanides ($R-NC$) have the nitrogen atom bonded directly to the alkyl group $R$ and a terminal carbon atom. Reducing an alkyl isocyanide with $Na/C_2H_5OH$ converts that terminal carbon into a methyl group ($-CH_3$), exclusively yielding a **secondary ($2^\circ$) amine**.

$$
R-NC + 4[H] \xrightarrow{C_2H_5OH / Na} RNHCH_3
$$

### Reduction of Oximes

Oximes ($R-CH=N-OH$), formed from aldehydes, are reduced by $LiAlH_4$ or $Na/C_2H_5OH$ to give primary amines with water as a byproduct.

$$
R-CH=N-OH + 4[H] \xrightarrow{LiAlH_4 \text{ or } Na/C_2H_5OH} RCH_2-NH_2 + H_2O
$$

### Reduction of Nitroalkanes

Nitroalkanes ($RNO_2$) are reduced to primary amines using an active metal and hydrochloric acid, such as $Sn/HCl$ or $Fe + HCl$. In the laboratory, **$Sn/HCl$ is the preferred laboratory preparation method**.

$$
RNO_2 + 6[H] \xrightarrow{Sn/HCl \text{ or } Fe+HCl} RNH_2 + 2H_2O
$$

## Hydrolysis of Isocyanides and Isocyanates

Instead of reducing nitrogen compounds, we can also cleave carbon–nitrogen bonds using water in the presence of acid or base.

### Hydrolysis of Alkyl Isocyanides

Alkyl isocyanides ($R-NC$) undergo hydrolysis with a mineral acid such as $HCl$ to form a primary alkyl amine and formic acid ($HCOOH$).

$$
R-NC + 2H_2O \xrightarrow{HCl} RNH_2 + HCOOH
$$

### Hydrolysis of Alkyl Isocyanates

Alkyl isocyanates ($RNCO$) undergo hydrolysis on heating with potassium hydroxide ($KOH$) to form a primary alkyl amine and potassium carbonate ($K_2CO_3$).

$$
RNCO + 2KOH \longrightarrow RNH_2 + K_2CO_3
$$

## Hofmann's Bromamide / Hypobromite Reaction

Suppose you want to convert an amide ($RCONH_2$) into a primary amine that has **one fewer carbon atom** (a step-down reaction). **Hofmann's bromamide reaction** (also called **Hofmann's hypobromite reaction**) accomplishes this cleanly using bromine ($Br_2$) and excess potassium hydroxide ($KOH$).

$$
R-\overset{\underset{\parallel}{O}}{C}-NH_2 + Br_2 + 4KOH \longrightarrow R-NH_2 + K_2CO_3 + 2KBr + 2H_2O
$$

The overall stoichiometry requires $1\text{ mol}$ of $Br_2$ and $4\text{ mol}$ of $KOH$ per mole of amide, and the carbonyl carbon is lost as carbonate ($K_2CO_3$).

### Step-by-Step Mechanism of Hofmann's Bromamide Reaction

1. **Deprotonation of the amide:** Hydroxide ion ($OH^-$) abstracts an acidic proton from the $-NH_2$ group of the amide to form an amide anion and water.

![Mechanism of Hofmann bromamide rearrangement via N-bromoamide and isocyanate intermediate](assets/hofmann-bromamide-mechanism.webp)
*Figure: Mechanism of Hofmann's bromamide reaction showing N-bromoamide formation, alkyl migration to the isocyanate intermediate, and hydrolysis to the primary amine.*

$$
R-\overset{\underset{\parallel}{O}}{C}-NH_2 + OH^- \longrightarrow R-\overset{\underset{\parallel}{O}}{C}-\ddot{N}H^- + H_2O
$$

2. **Formation of N-bromoamide:** The nucleophilic nitrogen of the amide anion attacks $Br_2$ to form the **N-bromoamide** intermediate ($RCONHBr$) and a bromide ion ($Br^-$).

$$
R-\overset{\underset{\parallel}{O}}{C}-\ddot{N}H^- + Br-Br \longrightarrow R-\overset{\underset{\parallel}{O}}{C}-NH-Br + Br^-
$$

3. **Second deprotonation:** Another $OH^-$ ion removes the remaining proton from the nitrogen of the N-bromoamide to generate a resonance-stabilized bromoamide anion.

$$
R-\overset{\underset{\parallel}{O}}{C}-NH-Br + OH^- \longrightarrow R-\overset{\underset{\parallel}{O}}{C}-\ddot{N}^--Br + H_2O
$$

4. **Rearrangement to the isocyanate intermediate:** As $Br^-$ leaves, the alkyl group $R$ migrates from the carbonyl carbon to the nitrogen atom, forming an **alkyl isocyanate** ($O=C=N-R$) intermediate.

$$
R-\overset{\underset{\parallel}{O}}{C}-\ddot{N}^--Br \longrightarrow O=C=N-R + Br^-
$$

5. **Hydrolysis of the isocyanate:** Water/hydroxide attacks the isocyanate intermediate, releasing $CO_2$ (which reacts with $KOH$ to form $K_2CO_3$) and yielding the primary amine $RNH_2$.

$$
O=C=N-R + H_2O \xrightarrow{OH^-} RNH_2 + CO_2
$$

## Grignard Reagent with Chloramine

Alkyl magnesium iodide ($R-Mg-I$, a Grignard reagent) reacts directly with chloramine ($Cl-NH_2$) to yield a primary alkyl amine ($R-NH_2$) along with a mixed magnesium halide ($Mg(I)Cl$). Because the carbon atom in a Grignard reagent carries partial negative character ($\delta^-$), it attacks the nitrogen atom of chloramine and displaces chloride.

$$
R-Mg-I + Cl-NH_2 \longrightarrow R-NH_2 + Mg(I)Cl
$$

## Gabriel Phthalimide Synthesis

If you need a **pure aliphatic primary amine** completely free of secondary or tertiary amine impurities, **Gabriel phthalimide synthesis** is the gold-standard method. It uses phthalimide as a protected nitrogen source that can only be alkylated once.

![Reaction scheme for Gabriel phthalimide synthesis of primary aliphatic amines](assets/gabriel-phthalimide-synthesis.webp)
*Figure: Gabriel phthalimide synthesis converting phthalimide and an alkyl halide into a pure primary aliphatic amine.*

1. **Salt formation:** Phthalimide is first treated with $KOH$ to remove its acidic $N-H$ proton, forming potassium phthalimide.
2. **Alkylation:** Potassium phthalimide is treated with an alkyl iodide ($RI$) to form an N-alkyl phthalimide (via nucleophilic attack on $RI$).
3. **Hydrolysis:** The N-alkyl phthalimide undergoes hydrolysis (with $2H_2O$) to yield the pure primary aliphatic amine ($R-NH_2$) and phthalic acid.

$$
\text{Phthalimide} \xrightarrow[-H_2O]{KOH} \text{Potassium phthalimide} \xrightarrow{RI} \text{N-alkyl phthalimide} \xrightarrow{2H_2O} R-NH_2 + \text{Phthalic acid}
$$

An important limitation to remember: **aniline ($C_6H_5NH_2$) is not formed by this reaction** because aryl halides do not undergo nucleophilic substitution easily with potassium phthalimide.

## Curtius and Schmidt Reactions

Both the Curtius reaction and the Schmidt reaction are **step-down** syntheses (losing one carbon as $CO_2$) that proceed through an acyl azide or nitrene-like rearrangement to an isocyanate intermediate ($R-N=C=O$), followed by hydrolysis to a primary amine closely paralleling the Hofmann bromamide mechanism.

### Curtius Reaction

In the **Curtius reaction**, an acid chloride ($R-COCl$) reacts with sodium azide ($NaN_3$) to form an acyl azide ($RCON_3$) with loss of $NaCl$. Upon heating ($\Delta$), the acyl azide loses nitrogen gas ($N_2$) to form an acyl nitrene intermediate, which rearranges to an alkyl isocyanate ($R-N=C=O$). Hydrolysis with water ($H_2O$) then gives the primary amine and $CO_2$.

![Mechanism of the Curtius rearrangement from acyl azide to isocyanate and primary amine](assets/curtius-rearrangement-mechanism.webp)
*Figure: Curtius rearrangement of an acyl azide with loss of nitrogen gas to form an isocyanate intermediate, followed by hydrolysis to a primary amine.*

$$
R-COCl + NaN_3 \xrightarrow{-NaCl} RCON_3 \xrightarrow[-N_2]{\Delta} [R-\overset{\underset{\parallel}{O}}{C}-\ddot{N}:] \xrightarrow{\text{Rearrangement}} R-N=C=O \xrightarrow{H_2O} R-NH_2 + CO_2
$$

### Schmidt Reaction

In the **Schmidt reaction**, an alkanoic (carboxylic) acid ($R-COOH$) reacts directly with hydrazoic acid ($N_3H$) in the presence of concentrated sulfuric acid ($H_2SO_4$), followed by hydrolysis, to yield a primary alkyl amine along with $N_2$ and $CO_2$.

$$
R-COOH + N_3H \xrightarrow[(2) H_2O]{(1) N_3H, H_2SO_4} R-NH_2 + N_2 + CO_2
$$

---

## Worked Examples

### Example 1: Controlling Product Selectivity in Ammonolysis
**Problem:** You are given ethyl bromide ($CH_3CH_2Br$) and asked to prepare ethylamine ($CH_3CH_2NH_2$) as the major product via Hofmann's ammonolysis. What happens if you use excess ethyl bromide instead of excess ammonia?

**Idea / Strategy:** Compare the two limiting reagent scenarios in Hofmann's ammonolysis of alkyl halides: excess $NH_3$ vs. excess $R-X$.

**Step 1:** Write the general ammonolysis sequence for ethyl bromide:

$$
CH_3CH_2Br \xrightarrow[-HBr]{NH_3} CH_3CH_2NH_2 \xrightarrow[-HBr]{CH_3CH_2Br} (CH_3CH_2)_2NH \xrightarrow[-HBr]{CH_3CH_2Br} (CH_3CH_2)_3N \xrightarrow{CH_3CH_2Br} (CH_3CH_2)_4N^+Br^-
$$

**Step 2:** Analyze the effect of excess $NH_3$:
When ammonia is taken in **excess**, $CH_3CH_2Br$ molecules collide almost exclusively with $NH_3$ rather than with newly formed $CH_3CH_2NH_2$, so **$CH_3CH_2NH_2$ ($1^\circ$ amine) is the main product**.

**Step 3:** Analyze the effect of excess $CH_3CH_2Br$:
If $CH_3CH_2Br$ is in excess, the $1^\circ$, $2^\circ$, and $3^\circ$ amines continue reacting with $CH_3CH_2Br$ until the nitrogen lone pair is completely alkylated, leading predominantly to the **quaternary ammonium salt**, tetraethylammonium bromide, $(CH_3CH_2)_4N^+Br^-$.

---

### Example 2: Choosing Between Nitrile Reduction and Isocyanide Reduction
**Problem:** Predict the major organic product when (a) propanenitrile ($CH_3CH_2CN$) and (b) ethyl isocyanide ($CH_3CH_2NC$) are each reduced with $Na/C_2H_5OH$.

**Idea / Strategy:** Check whether the carbon or the nitrogen atom of the $-CN$ / $-NC$ group is bonded to the ethyl group. Nitriles give $1^\circ$ amines (Mendius reaction), while isocyanides give $2^\circ$ amines.

**Step 1 (Part a   Nitrile Reduction / Mendius Reaction):**
In $CH_3CH_2CN$, the carbon of $-C\equiv N$ is attached to the ethyl group. Adding $4[H]$ converts $-C\equiv N$ to $-CH_2NH_2$:

$$
CH_3CH_2CN + 4[H] \xrightarrow{Na/C_2H_5OH} CH_3CH_2CH_2NH_2
$$

The product is **propan-1-amine** (a $1^\circ$ amine).

**Step 2 (Part b   Isocyanide Reduction):**
In $CH_3CH_2NC$, the nitrogen atom is attached to the ethyl group, and the terminal carbon becomes a methyl group upon adding $4[H]$:

$$
CH_3CH_2NC + 4[H] \xrightarrow{C_2H_5OH/Na} CH_3CH_2NHCH_3
$$

The product is **N-methylethanamine** (a $2^\circ$ amine).

---

### Example 3: Predicting the Major Alkene in Hofmann Elimination
**Problem:** What is the major alkene formed when $[(CH_3)_3NCH(CH_3)CH_2CH_3]^+I^-$ is heated with moist $Ag_2O$?

**Idea / Strategy:** First convert the quaternary ammonium iodide to the quaternary ammonium hydroxide using moist $Ag_2O$, then apply the Hofmann elimination rule: the major alkene comes from the $\beta$-carbon with the maximum number of $\beta$-hydrogens (giving the less substituted alkene).

**Step 1:** Ion exchange with moist silver oxide ($Ag_2O + H_2O$):

$$
2[(CH_3)_3NCH(CH_3)CH_2CH_3]^+I^- + Ag_2O + H_2O \longrightarrow 2[(CH_3)_3NCH(CH_3)CH_2CH_3]^+OH^- + 2AgI\downarrow
$$

**Step 2:** Count the $\beta$-hydrogens on the sec-butyl group $-CH(CH_3)CH_2CH_3$ (note that the three $-CH_3$ groups directly on nitrogen have no $\beta$-hydrogens):
- On the terminal $\beta$-methyl group ($-CH_3$): **$3$ $\beta$-hydrogens**.
- On the internal $\beta$-methylene group ($-CH_2-$): **$2$ $\beta$-hydrogens**.

**Step 3:** Perform E2 elimination from the $\beta$-carbon with the maximum $\beta$-hydrogens ($3 > 2$):

$$
[(CH_3)_3NCH(CH_3)CH_2CH_3]^+OH^- \xrightarrow{\Delta} (CH_3)_3N + H_2C=CHCH_2CH_3 + H_2O
$$

The major alkene is **1-butene** (the less substituted Hofmann product), along with trimethylamine and water.

---

### Example 4: Designing a Step-Down Synthesis via Three Routes
**Problem:** Starting from propanoic acid ($CH_3CH_2COOH$), show how you can prepare ethylamine ($CH_3CH_2NH_2$) using (a) the Schmidt reaction, (b) the Curtius reaction (via propanoyl chloride), and (c) Hofmann's bromamide reaction (via propanamide).

**Idea / Strategy:** All three reactions remove the carbonyl carbon as $CO_2$ (or $K_2CO_3$) and attach $-NH_2$ directly to the $CH_3CH_2-$ group, reducing the carbon count from $3$ to $2$.

**Step 1 (Schmidt Reaction):**
React propanoic acid directly with hydrazoic acid ($N_3H$) in concentrated $H_2SO_4$, followed by hydrolysis:

$$
CH_3CH_2COOH + N_3H \xrightarrow[(2) H_2O]{(1) N_3H, H_2SO_4} CH_3CH_2NH_2 + N_2 + CO_2
$$

**Step 2 (Curtius Reaction):**
Start from propanoyl chloride ($CH_3CH_2COCl$) and treat with $NaN_3$, heat to rearrange via the isocyanate, and hydrolyze:

$$
CH_3CH_2COCl + NaN_3 \xrightarrow{-NaCl} CH_3CH_2CON_3 \xrightarrow[-N_2]{\Delta} CH_3CH_2-N=C=O \xrightarrow{H_2O} CH_3CH_2NH_2 + CO_2
$$

**Step 3 (Hofmann's Bromamide Reaction):**
Start from propanamide ($CH_3CH_2CONH_2$) and treat with $Br_2$ and $4KOH$:

$$
CH_3CH_2CONH_2 + Br_2 + 4KOH \longrightarrow CH_3CH_2NH_2 + K_2CO_3 + 2KBr + 2H_2O
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Hofmann's Ammonolysis | $RX \xrightarrow{NH_3} RNH_2 \rightarrow R_2NH \rightarrow R_3N \rightarrow R_4N^+X^-$ | Excess $NH_3$ gives $1^\circ$ amine as main product |
| Ammonolysis of Alcohols | $ROH + NH_3 \xrightarrow{Al_2O_3 / 350^\circ\text{C}-400^\circ\text{C}} RNH_2, R_2NH, R_3N$ | Catalyst $Al_2O_3$ or $ThO_2$; no $R_4N^+OH^-$ formed |
| Hofmann Elimination | $R_4N^+OH^- \xrightarrow{\Delta} R_3N + \text{Alkene} + H_2O$ | E2; major alkene from max $\beta$-H (less substituted) |
| Reduction of Amides | $RCONH_2 \xrightarrow{LiAlH_4 \text{ or } Na/C_2H_5OH} RCH_2NH_2$ | Same carbon count; $1^\circ$ amine |
| Mendius Reaction | $RCN + 4[H] \xrightarrow{Na/C_2H_5OH} RCH_2NH_2$ | Step-up from $R$; $1^\circ$ amine |
| Reduction of Isocyanides | $RNC + 4[H] \xrightarrow{Na/C_2H_5OH} RNHCH_3$ | Gives $2^\circ$ amine ($N$-methylalkylamine) |
| Reduction of Oximes | $RCH=NOH + 4[H] \xrightarrow{LiAlH_4 \text{ or } Na/C_2H_5OH} RCH_2NH_2 + H_2O$ | Same carbon count; $1^\circ$ amine |
| Reduction of Nitroalkanes | $RNO_2 + 6[H] \xrightarrow{Sn/HCl \text{ or } Fe+HCl} RNH_2 + 2H_2O$ | $Sn/HCl$ is the laboratory preparation method |
| Hydrolysis of $RNC$ | $RNC + 2H_2O \xrightarrow{HCl} RNH_2 + HCOOH$ | Acid hydrolysis gives $1^\circ$ amine + formic acid |
| Hydrolysis of $RNCO$ | $RNCO + 2KOH \longrightarrow RNH_2 + K_2CO_3$ | Base hydrolysis gives $1^\circ$ amine + $K_2CO_3$ |
| Hofmann's Bromamide | $RCONH_2 + Br_2 + 4KOH \longrightarrow RNH_2 + K_2CO_3 + 2KBr + 2H_2O$ | Step-down ($-1$ C); via $RCONHBr$ and $RNCO$ |
| Grignard + Chloramine | $RMgI + ClNH_2 \longrightarrow RNH_2 + Mg(I)Cl$ | Direct $1^\circ$ amine synthesis |
| Gabriel Phthalimide | $\text{Phthalimide} \xrightarrow{KOH} \xrightarrow{RI} \xrightarrow{2H_2O} RNH_2 + \text{Phthalic acid}$ | Pure aliphatic $1^\circ$ amines only; no aniline |
| Curtius Reaction | $RCOCl + NaN_3 \rightarrow RCON_3 \xrightarrow{\Delta} RNCO \xrightarrow{H_2O} RNH_2 + CO_2$ | Step-down ($-1$ C) from acid chloride |
| Schmidt Reaction | $RCOOH + N_3H \xrightarrow[(2)H_2O]{(1)H_2SO_4} RNH_2 + N_2 + CO_2$ | Step-down ($-1$ C) from carboxylic acid |

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming ammonolysis of alcohols forms a quaternary ammonium hydroxide ($R_4N^+OH^-$) just like alkyl halides form $R_4N^+X^-$.
   **Right:** Passing $ROH$ and $NH_3$ over $Al_2O_3$ or $ThO_2$ at $350^\circ\text{C}$–$400^\circ\text{C}$ produces $1^\circ$, $2^\circ$, and $3^\circ$ amines only; **quaternary ammonium hydroxide is not formed**.

2. **Wrong:** Writing $RCH_2NH_2$ as the product of reducing an alkyl isocyanide ($R-NC$) with $Na/C_2H_5OH$.
   **Right:** Reduction of a **nitrile** ($R-CN$, Mendius reaction) gives a $1^\circ$ amine ($RCH_2NH_2$), whereas reduction of an **isocyanide** ($R-NC$) gives a **$2^\circ$ amine** ($RNHCH_3$).

3. **Wrong:** Using Gabriel phthalimide synthesis to prepare aniline ($C_6H_5NH_2$) from iodobenzene.
   **Right:** Gabriel phthalimide synthesis works only for **pure aliphatic primary amines**; **aniline is not formed** by this reaction.

4. **Wrong:** Applying Saytzeff's rule (more substituted alkene) to Hofmann elimination of quaternary ammonium hydroxides.
   **Right:** Heating $R_4N^+OH^-$ with moist $Ag_2O$ proceeds via E2 elimination to give the **less substituted Hofmann alkene** from the alkyl group with the **maximum number of $\beta$-hydrogens**.

## Quick Check (Try It Yourself)

1. Which reagent converts an alkyl isocyanide ($R-NC$) into a $1^\circ$ amine ($RNH_2$) instead of a $2^\circ$ amine ($RNHCH_3$), and what is the byproduct?

<details>
<summary>Show Answer & Explanation</summary>

Mineral acid hydrolysis ($HCl$, $2H_2O$) converts $R-NC$ into a $1^\circ$ amine ($RNH_2$), with formic acid ($HCOOH$) as the byproduct:

$$R-NC + 2H_2O \xrightarrow{HCl} RNH_2 + HCOOH$$

By contrast, reduction with $Na/C_2H_5OH$ gives the $2^\circ$ amine $RNHCH_3$.

</details>

2. Starting from $CH_3CONH_2$, how many moles of $KOH$ are required per mole of amide in Hofmann's bromamide reaction, and what are the two key nitrogen-containing intermediates?

<details>
<summary>Show Answer & Explanation</summary>

$4\text{ mol}$ of $KOH$ are required per mole of amide:

$$CH_3CONH_2 + Br_2 + 4KOH \longrightarrow CH_3NH_2 + K_2CO_3 + 2KBr + 2H_2O$$

The two key intermediates are **N-bromoamide** ($CH_3CONHBr$) and **methyl isocyanate** ($CH_3N=C=O$).

</details>

3. A student wants to synthesize pure $1^\circ$ propylamine ($CH_3CH_2CH_2NH_2$) without any $2^\circ$ or $3^\circ$ amine contamination, starting from 1-iodopropane ($CH_3CH_2CH_2I$). Which method from this lesson should they choose, and why?

<details>
<summary>Show Answer & Explanation</summary>

They should choose **Gabriel phthalimide synthesis**:

1. Treat phthalimide with $KOH$ to form potassium phthalimide.
2. React potassium phthalimide with $CH_3CH_2CH_2I$ to form N-propyl phthalimide.
3. Hydrolyze with $2H_2O$ to obtain pure $CH_3CH_2CH_2NH_2$ and phthalic acid.

Unlike Hofmann's ammonolysis of alkyl halides, Gabriel phthalimide synthesis prevents over-alkylation and gives pure aliphatic $1^\circ$ amines.

</details>

