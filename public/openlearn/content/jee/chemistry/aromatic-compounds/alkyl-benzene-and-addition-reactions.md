# Alkyl Benzene Reactions, Benzene Additions, and Worked Examples

## Introduction

When an alkyl group is attached to a benzene ring as in toluene or ethylbenzene the molecule has two distinct personalities: an aromatic ring that resists addition and prefers substitution, and an aliphatic side chain that behaves much like an alkane. Understanding which part of the molecule reacts under a given set of conditions is the key to predicting organic synthesis pathways.

Think of an alkyl benzene like a fortified castle with a wooden drawbridge. Mild attackers or radical reagents under light target the exposed wooden drawbridge (the alkyl side chain), leaving the stone walls of the castle (the aromatic ring) untouched. Only under vigorous conditions such as high-pressure hydrogenation, excess ozone, or intense light with chlorine do the stone walls themselves break open to undergo addition.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Basic free-radical substitution in alkanes
- The concept of resonance and aromaticity in benzene
- Functional groups such as alcohols, aldehydes, and carboxylic acids

---

## Reactions of Alkyl Benzenes: Side-Chain Halogenation

Although benzene rings typically undergo electrophilic aromatic substitution (EAS) in the presence of a Lewis acid catalyst like $\text{FeBr}_3$ or $\text{AlCl}_3$, switching the conditions to **light ($h\nu$) or high temperature** redirects the reaction to the alkyl side chain via a **free-radical mechanism**.

### Side-Chain Bromination with NBS

N-Bromosuccinimide ($\text{NBS}$) in $\text{CCl}_4$ under light ($h\nu$) is a selective reagent used for **benzylic substitution** (and allylic bromination). When toluene reacts with $\text{NBS}$ in $\text{CCl}_4$ in the presence of light, a hydrogen atom on the methyl group is replaced by bromine to give **benzyl bromide** and succinimide.

![Reaction scheme showing the synthesis of benzyl bromide from toluene](assets/toluene-to-benzyl-bromide.webp)
*Figure: Side-chain bromination of toluene to form benzyl bromide.*

$$
\text{C}_6\text{H}_5\text{CH}_3 + \text{NBS} \xrightarrow{h\nu,\ \text{CCl}_4} \text{C}_6\text{H}_5\text{CH}_2\text{Br} + \text{Succinimide}
$$

### Free-Radical Selectivity in Longer Side Chains

When an alkyl benzene has a side chain longer than a methyl group such as **ethylbenzene** there are two different types of $\text{C}-\text{H}$ bonds on the side chain: the **benzylic** carbon (attached directly to the ring) and the terminal **primary ($1^\circ$)** carbon. Treating ethylbenzene with $\text{Br}_2$ (or $\text{Cl}_2$) in the presence of heat and light could, in principle, form two products:
1. **1-Haloethylbenzene** (substitution at the benzylic position)
2. **2-Haloethylbenzene** (substitution at the terminal primary position)

In practice, **1-haloethylbenzene is formed exclusively** as the major product. Why? Let us compare the free-radical intermediates formed when a bromine radical ($\text{Br}^\bullet$) abstracts a hydrogen atom:

- **Pathway 1** forms a **benzylic free radical** ($\text{C}_6\text{H}_5\dot{\text{C}}\text{HCH}_3$), which is stabilized by resonance with the benzene ring.
- **Pathway 2** forms a **primary ($1^\circ$) free radical** ($\text{C}_6\text{H}_5\text{CH}_2\dot{\text{C}}\text{H}_2$), which has no resonance stabilization.

From bond dissociation energy data, the benzyl free radical is more stable than a primary free radical because its $\text{C}-\text{H}$ bond dissociation energy is **$19\text{ kcal/mol}$ less** than that of a primary free radical. The overall order of stability of free radicals is:

$$
\text{Benzyl} > \text{Allyl} > 3^\circ > 2^\circ > 1^\circ > \text{CH}_3 > \text{Vinyl}
$$

Because the benzylic radical is much lower in energy, hydrogen abstraction occurs selectively at the benzylic carbon, yielding 1-bromoethylbenzene (with $\text{Br}_2$) or 1-chloroethylbenzene (with $\text{Cl}_2$) as the main product.

$$
\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3 + \text{Cl}_2 \xrightarrow{\text{Light}} \text{C}_6\text{H}_5\text{CH(Cl)CH}_3 + \text{HCl}
$$

### Successive Chlorination of Toluene and Hydrolysis

When toluene is treated with chlorine ($\text{Cl}_2$) in the presence of light ($h\nu$) and heat, all three benzylic hydrogens can be replaced step by step. Following each chlorinated intermediate with **aqueous $\text{NaOH}$ hydrolysis** converts the halogen-substituted side chain into oxygen-containing functional groups:

```mermaid
flowchart TD
    A["Toluene: C6H5CH3"] -->|"Cl2, hv"| B["Benzyl chloride: C6H5CH2Cl"]
    B -->|"Cl2, hv"| C["Benzal chloride: C6H5CHCl2"]
    C -->|"Cl2, hv"| D["Benzotrichloride: C6H5CCl3"]
    B -->|"aq. NaOH"| E["Benzyl alcohol: C6H5CH2OH"]
    C -->|"aq. NaOH"| F["Benzaldehyde: C6H5CHO"]
    D -->|"aq. NaOH"| G["Benzoic acid: C6H5COOH"]
```

| Chlorination Stage | Intermediate Formula & Name | Hydrolysis Product ($\text{aq. NaOH}$) |
| :--- | :--- | :--- |
| Monochlorination | $\text{C}_6\text{H}_5\text{CH}_2\text{Cl}$ (Benzyl chloride) | $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$ (Benzyl alcohol) |
| Dichlorination | $\text{C}_6\text{H}_5\text{CHCl}_2$ (Benzal chloride) | $\text{C}_6\text{H}_5\text{CHO}$ (Benzaldehyde) |
| Trichlorination | $\text{C}_6\text{H}_5\text{CCl}_3$ (Benzotrichloride) | $\text{C}_6\text{H}_5\text{COOH}$ (Benzoic acid) |

---

## Side-Chain Oxidation with Potassium Permanganate

Although the benzene ring itself is not susceptible to oxidation, an **alkyl side chain** attached to the benzene ring undergoes oxidation when heated for a long time with potassium permanganate ($\text{KMnO}_4$), converting the entire side chain into a **carboxylic acid group ($-\text{COOH}$)**.

![Reaction scheme showing oxidation of toluene with potassium permanganate to benzoic acid](assets/toluene-kmno4-oxidation.webp)
*Figure: Side-chain oxidation of toluene with KMnO4 to produce benzoic acid.*

$$
\text{C}_6\text{H}_5\text{R} \xrightarrow{\text{KMnO}_4,\ \Delta} \text{C}_6\text{H}_5\text{COOH}
$$

### Identifying Substitution Patterns

This reaction is a powerful diagnostic tool for identifying the substitution pattern on an aromatic ring. If an unknown disubstituted benzene gives **phthalic acid** (benzene-1,2-dicarboxylic acid) upon prolonged heating with $\text{KMnO}_4$, we can infer that the starting compound is an **ortho-disubstituted benzene**.

### The Benzylic Hydrogen Requirement

For $\text{KMnO}_4$ side-chain oxidation to occur, the benzylic carbon **must have at least one benzylic hydrogen atom**.
- **Toluene ($\text{C}_6\text{H}_5\text{CH}_3$)** has 3 benzylic hydrogens $\rightarrow$ oxidizes to benzoic acid.
- **Ethylbenzene ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$)** has 2 benzylic hydrogens $\rightarrow$ oxidizes to benzoic acid.
- ***tert*-Butylbenzene ($\text{C}_6\text{H}_5\text{C(CH}_3)_3$)** has **zero benzylic hydrogens** $\rightarrow$ **no reaction** with $\text{KMnO}_4$.

---

## Addition and Related Reactions of Benzene

Benzene undergoes substitution reactions much more easily than addition reactions because of **resonance**. In benzene, the $\pi$ electrons are delocalized over the entire ring, making them less available for simple addition; furthermore, substitution preserves this stable aromatic resonance.

However, under vigorous conditions, benzene *does* undergo addition reactions. The formation of these addition products confirms the **unsaturation character** of benzene (the presence of three $\text{C}=\text{C}$ double bonds).

### Ozonolysis to Glyoxal

Under vigorous conditions, benzene adds three molecules of ozone ($\text{O}_3$) to form an unstable **benzene triozonide** ($\text{C}_6\text{H}_6\text{O}_9$). On decomposition with water ($\text{H}_2\text{O}$), benzene triozonide cleaves into **three molecules of glyoxal** ($\text{OHC}-\text{CHO}$):

$$
\text{C}_6\text{H}_6 + 3\text{O}_3 \longrightarrow \text{C}_6\text{H}_6\text{O}_9 \xrightarrow{+\text{H}_2\text{O}} 3\ \text{OHC}-\text{CHO}
$$

### Catalytic Hydrogenation to Cyclohexane

When benzene is treated with hydrogen ($\text{H}_2$) in the presence of a nickel ($\text{Ni}$) catalyst, three molecules of $\text{H}_2$ add across the ring to form **cyclohexane** ($\text{C}_6\text{H}_{12}$):

$$
\text{C}_6\text{H}_6 + 3\text{H}_2 \xrightarrow{\text{Ni}} \text{C}_6\text{H}_{12}
$$

### Chlorination to BHC (Gammexane / Lindane)

Benzene also undergoes addition with chlorine to form **benzene hexachloride (BHC)**, also known as **Gammexane** ($\text{C}_6\text{H}_6\text{Cl}_6$). Specifically, the **$\gamma$-isomer of BHC** is known as **lindane**.

Together, the formation of **cyclohexane**, **Gammexane**, and **benzene triozonide** all result from addition reactions and experimentally confirm the unsaturated nature of benzene.

---

## Worked Examples

### Example 1: Applying Hückel's $(4n+2)\pi$ Rule for Aromaticity

**Idea / Strategy:** A cyclic, planar, conjugated system is aromatic if it contains a closed ring of $(4n + 2)\pi$ electrons, where $n$ is a non-negative integer ($n = 0, 1, 2, \dots$). Any rule written as $(2n+4)\pi$ is incorrect.

Let us check benzene ($\text{C}_6\text{H}_6$):
1. Benzene is a closed, planar ring with complete conjugation across all six $sp^2$ carbons.
2. Count the $\pi$ electrons: benzene has $3$ double bonds, contributing $3 \times 2 = 6\pi$ electrons.
3. Set $4n + 2 = 6 \implies 4n = 4 \implies n = 1$.

Since $n = 1$ is a valid integer, benzene satisfies Hückel's $(4n+2)\pi$ rule and is aromatic.

---

### Example 2: Preparation of Benzene via Grignard Hydrolysis and Decarboxylation

**Idea / Strategy:** Benzene can be prepared either by protonating an aryl Grignard reagent (hydrolysis of phenylmagnesium iodide) or by oxidizing toluene to benzoic acid and removing the $-\text{COOH}$ group via soda lime decarboxylation.

**Method A: Hydrolysis of Phenylmagnesium Iodide**
Treating phenylmagnesium iodide ($\text{C}_6\text{H}_5\text{MgI}$) with water replaces the $-\text{MgI}$ group with hydrogen, directly yielding benzene:

$$
\text{C}_6\text{H}_5\text{MgI} + \text{H}_2\text{O} \longrightarrow \text{C}_6\text{H}_6 + \text{Mg(OH)I}
$$

**Method B: Toluene to Benzene via Oxidation and Decarboxylation**
1. **Step 1 (Oxidation):** Heat toluene ($\text{C}_6\text{H}_5\text{CH}_3$) with $\text{KMnO}_4$ to oxidize the methyl side chain to **benzoic acid** ($\text{C}_6\text{H}_5\text{COOH}$).
2. **Step 2 (Soda Lime Decarboxylation):** Heat benzoic acid (as its sodium salt) with **soda lime** ($\text{NaOH} + \text{CaO}$). Decarboxylation replaces the $-\text{COOH}$ group with $-\text{H}$ and eliminates $\text{Na}_2\text{CO}_3$, giving **benzene**:

$$
\text{C}_6\text{H}_5\text{CH}_3 \xrightarrow{\text{KMnO}_4,\ \Delta} \text{C}_6\text{H}_5\text{COOH} \xrightarrow{\text{Soda lime},\ \Delta} \text{C}_6\text{H}_6
$$

---

### Example 3: Preparation of Toluene from Aromatic Precursors

**Idea / Strategy:** Toluene ($\text{C}_6\text{H}_5\text{CH}_3$) can be prepared from substituted aromatic compounds by removing the extra functional group ($-\text{COOH}$, $-\text{OH}$, or $-\text{SO}_3\text{H}$).

Each of the following three precursors yields toluene:
1. **Toluic acid ($\text{CH}_3\text{C}_6\text{H}_4\text{COOH}$):** Heating with soda lime removes the $-\text{COOH}$ group by decarboxylation to give toluene.
2. **Cresol ($\text{CH}_3\text{C}_6\text{H}_4\text{OH}$):** Reduction (removal of the phenolic $-\text{OH}$ group) yields toluene.
3. **Toluene sulphonic acid ($\text{CH}_3\text{C}_6\text{H}_4\text{SO}_3\text{H}$):** Desulphonation (removal of the $-\text{SO}_3\text{H}$ group) yields toluene.

---

### Example 4: Cyclic Polymerization of Propyne to Mesitylene

**Idea / Strategy:** Passing three molecules of a terminal alkyne through a red-hot iron tube induces cyclic trimerization into a symmetrical aromatic ring.

1. When ethyne ($\text{HC}\equiv\text{CH}$) is passed through a red-hot iron tube, $3$ molecules trimerize to form **benzene**.
2. Similarly, when **propyne** ($\text{CH}_3-\text{C}\equiv\text{CH}$) is passed through a red-hot iron tube, $3$ molecules undergo cyclic polymerization:

$$
3\ \text{CH}_3-\text{C}\equiv\text{CH} \xrightarrow{\text{Red hot iron tube}} \text{1,3,5-Trimethylbenzene (Mesitylene)}
$$

Because each propyne carries one methyl group, the three methyl groups end up symmetrically arranged at positions $1$, $3$, and $5$ on the newly formed benzene ring, producing **mesitylene**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Hückel Aromaticity Rule | $(4n + 2)\pi$ | Closed planar conjugated ring with $n = 0, 1, 2, \dots$ $\pi$-electron count |
| Benzylic vs. $1^\circ$ Radical Stability | $\Delta(\text{BDE}) = 19\text{ kcal/mol}$ | Benzylic radical is $19\text{ kcal/mol}$ more stable than $1^\circ$ radical |
| Benzene Ozonolysis | $\text{C}_6\text{H}_6 + 3\text{O}_3 \rightarrow \text{C}_6\text{H}_6\text{O}_9 \xrightarrow{\text{H}_2\text{O}} 3(\text{CHO})_2$ | Forms benzene triozonide, then $3$ molecules of glyoxal |
| Benzene Hydrogenation | $\text{C}_6\text{H}_6 + 3\text{H}_2 \xrightarrow{\text{Ni}} \text{C}_6\text{H}_{12}$ | Confirms $3$ $\text{C}=\text{C}$ bonds via cyclohexane formation |
| Side-Chain Oxidation | $\text{Ar}-\text{CHR}_2 \xrightarrow{\text{KMnO}_4,\ \Delta} \text{Ar}-\text{COOH}$ | Requires at least one benzylic $\text{H}$ atom |
| Propyne Trimerization | $3\text{CH}_3\text{C}\equiv\text{CH} \rightarrow \text{C}_9\text{H}_{12}$ | Cyclic polymerization to mesitylene ($1,3,5$-trimethylbenzene) |

---

## Common Mistakes and JEE Traps

1. **Confusing ring halogenation with side-chain halogenation:**
   - **Wrong:** Treating ethylbenzene with $\text{Cl}_2$ in light and expecting *o*- and *p*-chloroethylbenzene.
   - **Right:** Light ($h\nu$) or heat triggers free-radical substitution on the side chain, giving **1-chloroethylbenzene** selectively. Ring substitution requires a Lewis acid catalyst (e.g., $\text{AlCl}_3$ or $\text{FeCl}_3$) in the dark.

2. **Assuming all alkyl benzenes oxidize with $\text{KMnO}_4$:**
   - **Wrong:** Predicting that *tert*-butylbenzene ($\text{C}_6\text{H}_5\text{C(CH}_3)_3$) oxidizes to benzoic acid with $\text{KMnO}_4$.
   - **Right:** *tert*-Butylbenzene gives **no reaction** with $\text{KMnO}_4$ because the benzylic carbon has no hydrogen atom.

3. **Misreading Hückel's rule:**
   - **Wrong:** Checking aromaticity with $(2n + 4)\pi$ electrons.
   - **Right:** Hückel's rule requires a closed ring of **$(4n + 2)\pi$** electrons.

4. **Stopping toluene chlorination too early before hydrolysis:**
   - **Wrong:** Assuming $\text{C}_6\text{H}_5\text{CH}_3 \xrightarrow{\text{Cl}_2, h\nu} \xrightarrow{\text{aq. NaOH}}$ always gives benzyl alcohol.
   - **Right:** Excess $\text{Cl}_2$ in light/heat gives benzotrichloride ($\text{C}_6\text{H}_5\text{CCl}_3$), whose hydrolysis with aqueous $\text{NaOH}$ yields **benzoic acid** ($\text{C}_6\text{H}_5\text{COOH}$).

---

## Quick Check (Try It Yourself)

1. Ethylbenzene is treated with $\text{Br}_2$ in the presence of heat and light. Write the major product and explain why the terminal methyl hydrogens are not substituted.

<details>
<summary>Show Answer & Explanation</summary>

The major product is **1-bromoethylbenzene** ($\text{C}_6\text{H}_5\text{CH(Br)CH}_3$).

Substitution at the benzylic position proceeds through a **benzylic free radical** ($\text{C}_6\text{H}_5\dot{\text{C}}\text{HCH}_3$), whereas substitution at the terminal methyl group would proceed through a **primary ($1^\circ$) free radical** ($\text{C}_6\text{H}_5\text{CH}_2\dot{\text{C}}\text{H}_2$). Because the benzylic radical has a bond dissociation energy $19\text{ kcal/mol}$ lower than that of a primary radical, it forms exclusively.

</details>

2. An unknown aromatic hydrocarbon $\text{C}_8\text{H}_{10}$ gives phthalic acid upon prolonged heating with $\text{KMnO}_4$. What is the substitution pattern of the two methyl groups on the benzene ring?

<details>
<summary>Show Answer & Explanation</summary>

The compound is an **ortho-disubstituted benzene** (*o*-xylene, $1,2$-dimethylbenzene).

Prolonged heating with $\text{KMnO}_4$ oxidizes each methyl group (since both have benzylic hydrogens) to a $-\text{COOH}$ group. Forming phthalic acid (benzene-$1,2$-dicarboxylic acid) confirms that the two side chains are adjacent (*ortho*) to each other.

</details>

3. What happens when *tert*-butylbenzene is heated with $\text{KMnO}_4$?

<details>
<summary>Show Answer & Explanation</summary>

**No reaction** occurs.

Side-chain oxidation with $\text{KMnO}_4$ requires at least one hydrogen atom on the benzylic carbon. In *tert*-butylbenzene ($\text{C}_6\text{H}_5\text{C(CH}_3)_3$), the benzylic carbon is bonded to three methyl groups and the benzene ring, so it has zero benzylic hydrogens.

</details>

