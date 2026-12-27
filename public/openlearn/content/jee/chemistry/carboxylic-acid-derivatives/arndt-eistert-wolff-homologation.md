## Introduction

Suppose you have synthesized a carboxylic acid in the laboratory, such as acetic acid ($\text{CH}_3\text{COOH}$), and you need the next member of the homologous series, propanoic acid ($\text{CH}_3\text{CH}_2\text{COOH}$), which has exactly one extra $-\text{CH}_2-$ unit in its carbon chain. Simply adding a carbon atom directly to a carboxylic acid is not straightforward because the carbonyl carbon is already at a high oxidation state and resists direct chain-extension by one methylene group.

Think of the **Arndt-Eistert Synthesis (AES)** like inserting a single new link into a finished metal chain without melting the whole chain down. You first unlock the end of the chain by converting the $-\text{COOH}$ group into a reactive acid chloride, attach a temporary adapter containing a $-\text{CH}-$ unit and a nitrogen leaving group (diazomethane, $\text{CH}_2\text{N}_2$), and then trigger a molecular rearrangement (**Wolff Rearrangement**) that snaps the old $R$ group onto the new carbon while releasing nitrogen gas ($\text{N}_2$). Finally, water opens the rearranged intermediate (a ketene) into the new, one-carbon-longer carboxylic acid.

Before diving into this lesson, it helps to be comfortable with:
- Functional groups of carboxylic acids ($R\text{COOH}$) and acid chlorides ($R\text{COCl}$).
- Resonance structures and formal charges (especially on diazo compounds).
- Basic nucleophilic acyl substitution and 1,2-alkyl/aryl shifts.

---

## Arndt-Eistert Synthesis (AES) Homologation

In the Arndt-Eistert Synthesis, a carboxylic acid $R\text{COOH}$ is converted into its **next higher homologue**, $R\text{CH}_2\text{COOH}$, containing one additional $-\text{CH}_2-$ group between the $R$ group and the $-\text{COOH}$ group.

![Chemical scheme of the Arndt-Eistert synthesis converting a carboxylic acid into its next higher homologue](assets/arndt-eistert-scheme.webp)
*Figure: Overall Arndt-Eistert homologation sequence from carboxylic acid to the one-carbon-extended carboxylic acid.*

Intuitively, the reaction works as a four-step relay:
1. **Activate** the poorly leaving $-\text{OH}$ group of the carboxylic acid into a good leaving group ($-\text{Cl}$).
2. **Couple** the acid chloride with diazomethane ($\text{CH}_2\text{N}_2$) to install the extra carbon bearing a $\text{N}_2$ leaving group, forming an $\alpha$-diazoketone.
3. **Rearrange** the $\alpha$-diazoketone using silver oxide ($\text{Ag}_2\text{O}$) to expel $\text{N}_2$ and form a ketene ($R\text{-CH=C=O}$).
4. **Hydrolyze** the ketene with water ($\text{H}_2\text{O}$) to obtain the homologated carboxylic acid $R\text{CH}_2\text{COOH}$.

```mermaid
flowchart LR
    A["R-COOH (Carboxylic Acid)"] -->|"(i) SOCl2"| B["R-COCl (Acid Chloride)"]
    B -->|"(ii) CH2N2"| C["R-CO-CHN2 (alpha-Diazoketone)"]
    C -->|"(iii) Ag2O"| D["R-CH=C=O (Ketene)"]
    D -->|"(iv) H2O"| E["R-CH2-COOH (Next Higher Homologue)"]
```

### Overall Reaction Equation

For a general carboxylic acid $R\text{COOH}$ (for example, acetic acid, $\text{CH}_3\text{COOH}$, giving propanoic acid, $\text{CH}_3\text{CH}_2\text{COOH}$):

$$
R\text{-COOH} \xrightarrow{\text{(i) SOCl}_2,\;\text{(ii) CH}_2\text{N}_2,\;\text{(iii) Ag}_2\text{O},\;\text{(iv) H}_2\text{O}} R\text{-CH}_2\text{-COOH}
$$

### Step-by-Step Pathway

### Step 1: Conversion to Acid Chloride

Treating the carboxylic acid with thionyl chloride ($\text{SOCl}_2$) replaces the $-\text{OH}$ group with $-\text{Cl}$:

$$
R\text{-COOH} \xrightarrow{\text{SOCl}_2} R\text{-COCl}
$$

### Step 2: Formation of the $\alpha$-Diazoketone

Diazomethane ($\text{CH}_2\text{N}_2$) acts as a carbon nucleophile and attacks the electrophilic carbonyl carbon of $R\text{COCl}$, displacing $\text{Cl}^-$ (and a second equivalent of $\text{CH}_2\text{N}_2$ removes a proton) to give the $\alpha$-diazoketone:

$$
R\text{-COCl} \xrightarrow{\text{CH}_2\text{N}_2} R\text{-CO-CHN}_2
$$

### Step 3: Wolff Rearrangement to Ketene

Treating the $\alpha$-diazoketone with silver oxide ($\text{Ag}_2\text{O}$) triggers the **Wolff Rearrangement**, which expels $\text{N}_2$ gas and migrates the $R$ group to the $\alpha$-carbon to yield a ketene:

$$
R\text{-CO-CHN}_2 \xrightarrow{\text{Ag}_2\text{O}} R\text{-CH=C=O} + \text{N}_2
$$

### Step 4: Hydrolysis of Ketene to Carboxylic Acid

Water ($\text{H}_2\text{O}$) adds across the $\text{C=C}$ double bond of the highly reactive ketene, yielding the homologated carboxylic acid:

$$
R\text{-CH=C=O} \xrightarrow{\text{H}_2\text{O}} R\text{-CH}_2\text{-COOH}
$$

---

## Mechanism of the Wolff Rearrangement

The **Wolff Rearrangement** is the key carbon-skeleton-rebuilding step inside the Arndt-Eistert Synthesis, and it also stands on its own as a general reaction of $\alpha$-diazocarbonyl compounds.

![Step-wise mechanism of the Wolff rearrangement of an alpha-diazoketone to a ketene](assets/wolff-rearrangement-mechanism.webp)
*Figure: Wolff rearrangement showing loss of nitrogen gas and 1,2-migration to form the ketene intermediate.*

In the Wolff rearrangement, an $\alpha$-diazocarbonyl compound is treated **thermally ($\Delta$)**, **photochemically ($h\nu$)**, or **catalytically ($\text{Ag}_2\text{O}$)** so that a **ketene** is obtained with the loss of nitrogen gas ($\text{N}_2$).

$$
R\text{-C(=O)-CHN}_2 \xrightarrow{\Delta \text{ or } h\nu \text{ or } \text{Ag}_2\text{O}} R\text{-CH=C=O} + \text{N}_2
$$

### Resonance and Bond Migration

Why does the $R$ group migrate so readily? Look at the two major resonance contributors of an $\alpha$-diazoketone:

$$
R\text{-C(=O)-CH=N}^+\text{=N}^- \longleftrightarrow R\text{-C(=O)-CH}^-\text{-N}^+\equiv\text{N}
$$

In the second contributor, the $\alpha$-carbon carries a negative charge (a lone pair) directly adjacent to an extraordinarily good leaving group, $-\text{N}^+\equiv\text{N}$ (which leaves as stable $\text{N}_2$ gas).

When heated ($\Delta$), irradiated ($h\nu$), or catalyzed by $\text{Ag}_2\text{O}$:
1. The lone pair on the $\alpha$-carbon (or the migrating $R$ group in a concerted shift) pushes electrons toward the carbonyl carbon to form a $\text{C=C}$ double bond.
2. Simultaneously, the $R$ group migrates with its bonding pair of electrons (a **1,2-shift**) from the carbonyl carbon to the $\alpha$-carbon.
3. Molecular nitrogen ($\text{N}_2$) is expelled, leaving behind a neutral **ketene** ($R\text{-CH=C=O}$).

If the $\alpha$-carbon bears an alkyl substituent instead of a hydrogen for instance, $\text{CH}_3\text{-C(=O)-CH(CH}_3\text{)-N}_2$ the exact same 1,2-shift of the methyl group occurs upon $\Delta$, $h\nu$, or $\text{Ag}_2\text{O}$ treatment to give dimethylketene:

$$
\text{CH}_3\text{-C(=O)-C}^-\text{(CH}_3\text{)-N}^+\equiv\text{N} \xrightarrow{\Delta \text{ or } h\nu \text{ or } \text{Ag}_2\text{O}} (\text{CH}_3)_2\text{C=C=O} + \text{N}_2
$$

Similarly, cyclic $\alpha$-diazoketones undergo **ring contraction** during the Wolff rearrangement: for example, a 6-membered cyclic $\alpha$-diazoketone rearranges to a 5-membered ring bearing an exocyclic ketene ($\text{=C=O}$) group with release of $\text{N}_2$.

---

## Progressive Worked Examples

### Example 1: Arndt-Eistert Synthesis on *p*-Methoxybenzoic Acid

Predict the product and show the intermediates when *p*-methoxybenzoic acid is subjected to the Arndt-Eistert Synthesis sequence: (i) $\text{SOCl}_2$, (ii) $\text{CH}_2\text{N}_2$, (iii) $\text{Ag}_2\text{O}$, (iv) $\text{H}_2\text{O}$.

**Idea / Strategy:** Identify the $R$ group attached to $-\text{COOH}$ as the *p*-methoxyphenyl group ($4\text{-MeO-C}_6\text{H}_4-$). Track this intact $R$ group through acid chloride formation, $\alpha$-diazoketone formation, Wolff rearrangement to the ketene, and hydrolysis to insert one $-\text{CH}_2-$ unit between the aromatic ring and $-\text{COOH}$.

**Step 1   Acid Chloride Formation ($\text{SOCl}_2$):**
Thionyl chloride converts the carboxylic acid group into an acyl chloride while leaving the *p*-methoxy substituent untouched:

$$
4\text{-MeO-C}_6\text{H}_4\text{-COOH} \xrightarrow{\text{SOCl}_2} 4\text{-MeO-C}_6\text{H}_4\text{-COCl}
$$

**Step 2   $\alpha$-Diazoketone Formation ($\text{CH}_2\text{N}_2$):**
Diazomethane reacts with *p*-methoxybenzoyl chloride to form the corresponding $\alpha$-diazoketone:

$$
4\text{-MeO-C}_6\text{H}_4\text{-COCl} \xrightarrow{\text{CH}_2\text{N}_2} 4\text{-MeO-C}_6\text{H}_4\text{-CO-CHN}_2
$$

**Step 3   Wolff Rearrangement ($\text{Ag}_2\text{O}$):**
Silver oxide promotes loss of $\text{N}_2$ and 1,2-migration of the *p*-methoxyphenyl group to form the ketene:

$$
4\text{-MeO-C}_6\text{H}_4\text{-CO-CHN}_2 \xrightarrow{\text{Ag}_2\text{O}} 4\text{-MeO-C}_6\text{H}_4\text{-CH=C=O} + \text{N}_2
$$

**Step 4   Hydrolysis ($\text{H}_2\text{O}$):**
Water adds to the ketene to produce ***p*-methoxyphenylacetic acid**:

$$
4\text{-MeO-C}_6\text{H}_4\text{-CH=C=O} \xrightarrow{\text{H}_2\text{O}} 4\text{-MeO-C}_6\text{H}_4\text{-CH}_2\text{-COOH}
$$

---

### Example 2: Arndt-Eistert Synthesis on 2-Methylpropanoic Acid

Predict the final carboxylic acid and all intermediates when 2-methylpropanoic acid ($\text{Me}_2\text{CH-COOH}$) undergoes Arndt-Eistert Synthesis.

**Idea / Strategy:** Here $R = \text{Me}_2\text{CH}-$ (an isopropyl group). Keep the branched isopropyl skeleton intact as it migrates during the Wolff rearrangement, inserting one $-\text{CH}_2-$ group between $\text{Me}_2\text{CH}-$ and $-\text{COOH}$.

**Step 1   Acid Chloride Formation ($\text{SOCl}_2$):**

$$
\text{Me}_2\text{CH-COOH} \xrightarrow{\text{SOCl}_2} \text{Me}_2\text{CH-COCl}
$$

**Step 2   $\alpha$-Diazoketone Formation ($\text{CH}_2\text{N}_2$):**

$$
\text{Me}_2\text{CH-COCl} \xrightarrow{\text{CH}_2\text{N}_2} \text{Me}_2\text{CH-CO-CHN}_2
$$

**Step 3   Wolff Rearrangement ($\text{Ag}_2\text{O}$):**
The isopropyl group ($\text{Me}_2\text{CH}-$) migrates with loss of $\text{N}_2$ to give the ketene:

$$
\text{Me}_2\text{CH-CO-CHN}_2 \xrightarrow{\text{Ag}_2\text{O}} \text{Me}_2\text{CH-CH=C=O} + \text{N}_2
$$

**Step 4   Hydrolysis ($\text{H}_2\text{O}$):**
Addition of water converts the ketene into **3-methylbutanoic acid**:

$$
\text{Me}_2\text{CH-CH=C=O} \xrightarrow{\text{H}_2\text{O}} \text{Me}_2\text{CH-CH}_2\text{-COOH}
$$

Notice how the carbon count increases from 4 carbons (2-methylpropanoic acid) to 5 carbons (3-methylbutanoic acid).

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Overall AES Homologation | $R\text{COOH} \rightarrow R\text{CH}_2\text{COOH}$ | Net insertion of one $-\text{CH}_2-$ group |
| Step 1 (Activation) | $R\text{COOH} \xrightarrow{\text{SOCl}_2} R\text{COCl}$ | Converts acid to reactive acid chloride |
| Step 2 (Diazo Coupling) | $R\text{COCl} \xrightarrow{\text{CH}_2\text{N}_2} R\text{COCHN}_2$ | Forms $\alpha$-diazoketone intermediate |
| Step 3 (Wolff Rearrangement) | $R\text{COCHN}_2 \xrightarrow{\Delta / h\nu / \text{Ag}_2\text{O}} R\text{CH=C=O} + \text{N}_2$ | 1,2-shift of $R$ with $\text{N}_2$ loss to give ketene |
| Step 4 (Hydrolysis) | $R\text{CH=C=O} \xrightarrow{\text{H}_2\text{O}} R\text{CH}_2\text{COOH}$ | Converts ketene into homologated acid |

---

## Common Mistakes and JEE Traps

1. **Forgetting the extra $-\text{CH}_2-$ in the product (or adding two carbons):**
   - *Wrong:* Treating $R\text{COOH}$ with AES reagents and writing $R\text{COOH}$ (unchanged) or $R\text{CH}_2\text{CH}_2\text{COOH}$ as the product.
   - *Right:* AES always inserts **exactly one** $-\text{CH}_2-$ group between $R$ and $-\text{COOH}$, giving $R\text{CH}_2\text{COOH}$. For instance, $\text{Me}_2\text{CH-COOH}$ (4 carbons) becomes $\text{Me}_2\text{CH-CH}_2\text{-COOH}$ (5 carbons).

2. **Confusing ketene ($R\text{CH=C=O}$) with isocyanate ($R\text{N=C=O}$):**
   - *Wrong:* Writing an isocyanate intermediate ($R\text{N=C=O}$) for the Wolff rearrangement in AES, which would hydrolyze to a $1^\circ$ amine ($R\text{NH}_2$).
   - *Right:* Isocyanates form in the **Hoffmann bromamide** and **Schmidt** reactions (which *decrease* the carbon count by one to give $R\text{NH}_2$). The Wolff rearrangement of an $\alpha$-diazoketone gives a **ketene** ($R\text{CH=C=O}$), which hydrolyzes to $R\text{CH}_2\text{COOH}$.

3. **Attaching the $-\text{CH}_2-$ group at the wrong position on an aromatic ring:**
   - *Wrong:* Converting *p*-methoxybenzoic acid into a ring-methylated benzoic acid instead of a phenylacetic acid.
   - *Right:* The migrating aryl group ($4\text{-MeO-C}_6\text{H}_4-$) shifts as a single unit to the $-\text{CH}-$ carbon, so the $-\text{CH}_2-$ sits directly between the benzene ring and $-\text{COOH}$ to form *p*-methoxyphenylacetic acid ($4\text{-MeO-C}_6\text{H}_4\text{-CH}_2\text{-COOH}$).

---

## Quick Check (Try It Yourself)

1. What is the product of treating acetic acid ($\text{CH}_3\text{COOH}$) sequentially with (i) $\text{SOCl}_2$, (ii) $\text{CH}_2\text{N}_2$, (iii) $\text{Ag}_2\text{O}$, and (iv) $\text{H}_2\text{O}$?

<details>
<summary>Show Answer & Explanation</summary>

The product is **propanoic acid** ($\text{CH}_3\text{CH}_2\text{COOH}$).

$$
\text{CH}_3\text{COOH} \xrightarrow{\text{SOCl}_2} \text{CH}_3\text{COCl} \xrightarrow{\text{CH}_2\text{N}_2} \text{CH}_3\text{COCHN}_2 \xrightarrow{\text{Ag}_2\text{O}} \text{CH}_3\text{CH=C=O} \xrightarrow{\text{H}_2\text{O}} \text{CH}_3\text{CH}_2\text{COOH}
$$

</details>

2. What three types of reaction conditions can trigger a Wolff rearrangement of an $\alpha$-diazocarbonyl compound $R\text{-CO-CHN}_2$ to a ketene $R\text{-CH=C=O}$?

<details>
<summary>Show Answer & Explanation</summary>

A Wolff rearrangement can be triggered **thermally ($\Delta$)**, **photochemically ($h\nu$)**, or **catalytically ($\text{Ag}_2\text{O}$)**.

</details>

3. What ketene is formed when $\text{CH}_3\text{-C(=O)-CH(CH}_3\text{)-N}_2$ undergoes Wolff rearrangement upon heating ($\Delta$)?

<details>
<summary>Show Answer & Explanation</summary>

Upon heating, $\text{N}_2$ is lost and the $-\text{CH}_3$ group attached to the carbonyl carbon undergoes a 1,2-shift to the $\alpha$-carbon, yielding **dimethylketene**:

$$
(\text{CH}_3)_2\text{C=C=O} + \text{N}_2
$$

</details>

