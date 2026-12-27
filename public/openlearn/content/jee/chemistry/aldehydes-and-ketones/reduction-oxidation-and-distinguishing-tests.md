## Introduction

Imagine you are a chemist handed three unlabelled bottles containing colourless liquids: ethanal, propanone, and benzaldehyde. They all smell somewhat sharp or sweet, and they all contain the same polar carbonyl group ($\text{C=O}$), yet they behave very differently in synthesis and quality control. How can you tell them apart in a test tube within minutes, or strip away the oxygen atom altogether to turn a ketone into a simple alkane?

Think of carbonyl reactions like a set of specialized locks and keys. Strong reducing conditions act like a heavy-duty key that completely removes the carbonyl oxygen and replaces it with two hydrogen atoms (deoxygenation). Mild oxidizing reagents, on the other hand, act like delicate diagnostic keys: aldehydes have an exposed $\text{C--H}$ bond attached to the carbonyl carbon that can be oxidized easily, whereas ketones lack this hydrogen and resist mild oxidation.

### Prerequisites

Before diving in, make sure you are comfortable with:
- Recognizing aldehydes ($\text{R--CHO}$) versus ketones ($\text{R--CO--R}'$)
- Identifying $\alpha$-carbons and acidic $\alpha$-hydrogens adjacent to a $\text{C=O}$ group
- Basic acid–base and redox concepts (oxidation as loss of electrons / gain of oxygen, reduction as gain of electrons / gain of hydrogen)

---

## Deoxygenation Reductions: Converting $\text{C=O}$ to $-\text{CH}_2-$

Sometimes in organic synthesis, you need to remove the oxygen atom of an aldehyde or ketone completely and replace the $\text{C=O}$ double bond with two $\text{C--H}$ bonds, forming a methylene group ($-\text{CH}_2-$). Because oxygen is removed from the reactant, this transformation is called **deoxygenation**. Two classic named reactions accomplish this under opposite pH conditions: **Wolff-Kishner reduction** (strongly basic) and **Clemmensen reduction** (strongly acidic).

### Wolff-Kishner Reduction

When an aldehyde or ketone is heated with hydrazine ($\text{NH}_2\text{--NH}_2$) in a strongly basic solution ($\text{OH}^-$) with heat ($\Delta$), the carbonyl group is converted directly into a methylene group ($-\text{CH}_2-$).

![Reaction scheme of the Wolff-Kishner reduction showing conversion of a carbonyl group to a methylene group using hydrazine and base](assets/wolff-kishner-scheme.webp)
*Figure: Overall reaction scheme for the Wolff-Kishner deoxygenation of a carbonyl compound to a methylene group.*

$$
\text{R--C(=O)--R}' \xrightarrow{\text{(i) NH}_2\text{--NH}_2,\text{ (ii) OH}^- / \Delta} \text{R--CH}_2\text{--R}' + \text{N}_2 + \text{H}_2\text{O}
$$

For example, heating acetophenone ($\text{C}_6\text{H}_5\text{COCH}_3$) with hydrazine and base ($\text{OH}^- / \Delta$) deoxygenates the carbonyl group to yield ethylbenzene ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$).

### Clemmensen Reduction

If your molecule needs acidic conditions instead of basic conditions, the **Clemmensen reduction** achieves the same $\text{C=O} \rightarrow -\text{CH}_2-$ transformation using **amalgamated zinc ($\text{Zn--Hg}$)** and **concentrated hydrochloric acid ($\text{conc. HCl}$)**.

$$
\text{R--C(=O)--R}' \xrightarrow{\text{Zn--Hg / conc. HCl}} \text{R--CH}_2\text{--R}' + \text{H}_2\text{O}
$$

Both methods cleanly convert aldehydes and ketones into alkanes (or alkyl-substituted rings) without stopping at the alcohol stage.

---

## The Haloform Reaction

Not every oxidation of a carbonyl compound requires a mild aldehyde-specific reagent. If a carbonyl compound contains a methyl group directly attached to the carbonyl carbon ($\text{CH}_3\text{--C(=O)--}$), it undergoes a rapid cleavage reaction with a halogen ($\text{Cl}_2$, $\text{Br}_2$, or $\text{I}_2$) in the presence of alkali ($\text{NaOH}$), or equivalently with sodium hypohalite ($\text{NaOX}$, where $\text{X} = \text{Cl}, \text{Br}, \text{I}$).

![Generic haloform reaction converting a methyl ketone into a carboxylate salt and haloform CHX3](assets/generic-haloform-reaction-svg.webp)
*Figure: General haloform reaction of a methyl ketone with halogen and base yielding a carboxylate salt and haloform (CHX3).*

### Who Gives the Haloform Test?

- **Acetaldehyde** ($\text{CH}_3\text{CHO}$)
- **Methyl alkyl ketones** ($\text{R--CO--CH}_3$)
- **$\alpha,\beta$-Unsaturated methyl ketones** (such as $\text{R--CH=CH--CO--CH}_3$ or substituted variants like $\text{CH}_3\text{--CH=C(CH}_3\text{)--CO--CH}_3$), which react with $\text{NaOCl}$ to give the corresponding $\alpha,\beta$-unsaturated carboxylate salt and chloroform ($\text{CHCl}_3$) without cleaving the $\text{C=C}$ double bond.

### Why It Happens: Two-Step Mechanism

The $-\text{CH}_3$ group of the $\text{CH}_3\text{--C(=O)--}$ unit has acidic $\alpha$-hydrogen atoms. In the presence of base and halogen, the reaction proceeds in two distinct steps:

### Step 1: Exhaustive Halogenation

All three acidic $\alpha$-hydrogens on the methyl group are replaced by halogen atoms (for example, using $\text{Br}_2$ in base):

$$
\text{R--C(=O)--CH}_3 \xrightarrow{\text{Br}_2\text{ / NaOH}} \text{R--C(=O)--CBr}_3
$$

### Step 2: Alkali Hydrolysis (Cleavage)

The strongly electron-withdrawing $-\text{CX}_3$ group makes the carbonyl carbon susceptible to nucleophilic attack by $\text{OH}^-$, followed by cleavage of the $\text{C--CX}_3$ bond. This yields **haloform** ($\text{CHX}_3$) and the **carboxylate salt** ($\text{R--COONa}$) containing the remaining carbon skeleton:

$$
\text{R--C(=O)--CBr}_3 \xrightarrow{\text{NaOH}} \text{R--C(=O)--ONa} + \text{CHBr}_3
$$

Overall, for any halogen $\text{X} \in \{\text{Cl}, \text{Br}, \text{I}\}$:

$$
\text{R--C(=O)--CH}_3 \xrightarrow{\text{NaOX (or X}_2\text{/NaOH)}} \text{R--C(=O)--ONa} + \text{CHX}_3
$$

When $\text{X} = \text{I}$, the product is **iodoform** ($\text{CHI}_3$); when $\text{X} = \text{Br}$, it is **bromoform** ($\text{CHBr}_3$); and when $\text{X} = \text{Cl}$, it is **chloroform** ($\text{CHCl}_3$).

---

## Mild Oxidation and Distinguishing Tests for Aldehydes and Ketones

Because aldehydes possess a hydrogen atom directly attached to the carbonyl carbon, they are much easier to oxidize than ketones. Weak oxidizing agents oxidize aldehydes to carboxylic acids (or their salts) while leaving ordinary ketones untouched.

```mermaid
flowchart TD
    A["Carbonyl Compound"] --> B{"Tollens' Reagent: Ag(NH3)2OH"}
    B -->|"Silver mirror (Ag)"| C["Aldehyde (Aliphatic or Aromatic) or alpha-Hydroxy Ketone"]
    B -->|"No reaction"| D["Ketone (non-alpha-hydroxy)"]
    C --> E{"Fehling's or Benedict's Solution"}
    E -->|"Red / Brick-red Cu2O ppt"| F["Aliphatic Aldehyde (or alpha-hydroxy ketone / formic acid)"]
    E -->|"No precipitate"| G["Aromatic Aldehyde (e.g., Benzaldehyde) or Glyoxal"]
    D --> H{"Haloform Test: X2 / NaOH"}
    H -->|"CHX3 formed"| I["Methyl Ketone (R-CO-CH3)"]
    H -->|"No CHX3"| J["Non-methyl Ketone"]
```

### Tollens' Reagent (Silver Mirror Test)

**Tollens' reagent** is a colourless solution of **ammoniacal silver nitrate**, containing the complex $\text{Ag(NH}_3)_2\text{OH}$. When warmed with an aldehyde, the aldehyde is oxidized to an ammonium carboxylate salt ($\text{RCOONH}_4$), while $\text{Ag}^+$ ions are reduced to metallic silver ($\text{Ag}$), which deposits on the inner wall of the test tube as a bright **silver mirror**.

$$
\text{RCHO} + 2\text{Ag(NH}_3)_2\text{OH} \longrightarrow 2\text{Ag} \downarrow + \text{RCOONH}_4 + \text{H}_2\text{O} + 3\text{NH}_3
$$

**Key synthetic advantage:**
- Ketones do not undergo oxidation under these mild conditions, so Tollens' reagent cleanly distinguishes aldehydes from ketones.
- Tollens' reagent **does not attack carbon–carbon double bonds ($\text{C=C}$)**. Therefore, it provides a valuable method for synthesizing $\alpha,\beta$-unsaturated carboxylic acids from $\alpha,\beta$-unsaturated aldehydes (which are prepared via aldol condensation followed by dehydration).

### Fehling's Solution

**Fehling's solution** is an alkaline solution of copper(II) sulphate ($\text{CuSO}_4$) containing **sodium potassium tartrate (Rochelle salt)** as the complexing agent to keep $\text{Cu}^{2+}$ dissolved in basic medium. When heated with an aliphatic aldehyde, $\text{Cu}^{2+}$ is reduced to copper(I) oxide ($\text{Cu}_2\text{O}$), forming a **red precipitate**:

$$
\text{R--CHO} + 2\text{Cu(OH)}_2 + \text{NaOH} \longrightarrow \text{RCOONa} + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}
$$

### Benedict's Solution

**Benedict's solution** is an alkaline solution of copper(II) sulphate ($\text{CuSO}_4$) containing **citrate ions** as the complexing agent. Warming an aliphatic aldehyde with Benedict's solution produces a **brick-red precipitate** of $\text{Cu}_2\text{O}$:

$$
\text{RCHO} + \text{Cu}^{2+}\text{ (complex)} \longrightarrow \text{Cu}_2\text{O}\downarrow + \text{RCOOH}
$$

**Crucial Limitation of Fehling's and Benedict's Solutions:**
Both Fehling's solution and Benedict's solution are **very weak oxidizing agents**. They oxidize **only aliphatic aldehydes** and **do not oxidize aromatic aldehydes** (such as benzaldehyde) or **ketones**.

### Comparative Reactivity: Fehling's Solution vs. Tollens' Reagent

While ordinary ketones do not reduce either reagent, certain special structures (such as $\alpha$-hydroxy ketones) do. Furthermore, a few dicarbonyl and aromatic aldehydes react with Tollens' reagent but fail with Fehling's solution. The table below summarizes the exact reactivity patterns:

| Compound | Fehling's Solution | Tollens' Reagent |
| :--- | :---: | :---: |
| Glucose, Fructose | $+$ | $+$ |
| $\alpha$-Hydroxy aldehyde | $+$ | $+$ |
| $\alpha$-Hydroxy ketone | $+$ | $+$ |
| Formic acid ($\text{HCOOH}$) | $+$ | $+$ |
| Succinaldehyde ($\text{OHC--CH}_2\text{--CH}_2\text{--CHO}$) | $+$ | $+$ |
| Pyruvaldehyde ($\text{CH}_3\text{COCHO}$) | $+$ | $+$ |
| Glyoxal ($\text{OHC--CHO}$) | $-$ | $+$ |
| Benzaldehyde and other aromatic aldehydes | $-$ | $+$ |
| Glyoxylic acid ($\text{OHC--COOH}$) | $-$ | $+$ |

### Schiff's Reagent

**Schiff's reagent** is an aqueous solution of magenta- or pink-coloured **rosaniline hydrochloride** that has been **decolourised by passing $\text{SO}_2$ gas** through it.
- When **aldehydes** are treated with decolourised Schiff's reagent, the **pink or magenta colour is restored**.
- **Ketones** do **not** restore the pink colour of Schiff's reagent.

This makes Schiff's reagent another straightforward visual test to distinguish aldehydes from ketones.

### Oxidation by $\text{HgCl}_2$ and $\text{Hg}_2\text{Cl}_2$

Aldehydes can also be oxidized in aqueous medium by mercury(II) chloride ($\text{HgCl}_2$) and mercury(I) chloride ($\text{Hg}_2\text{Cl}_2$, known as **calomel**):
- With $\text{HgCl}_2$ and $\text{H}_2\text{O}$, an aldehyde ($\text{R--CHO}$) is oxidized to the carboxylic acid ($\text{R--COOH}$) while $\text{HgCl}_2$ is reduced to white insoluble calomel ($\text{Hg}_2\text{Cl}_2$).
- With $\text{Hg}_2\text{Cl}_2$ and $\text{H}_2\text{O}$, the aldehyde is oxidized to $\text{R--COOH}$ while calomel is further reduced to metallic mercury ($\text{Hg}$).

---

## Worked Examples

### Example 1: Choosing a Deoxygenation Method

Convert acetophenone ($\text{C}_6\text{H}_5\text{COCH}_3$) to ethylbenzene ($\text{C}_6\text{H}_5\text{CH}_2\text{CH}_3$) using two different deoxygenation reagents.

**Idea / Strategy:** Both the Wolff-Kishner reduction and the Clemmensen reduction remove the carbonyl oxygen and replace $\text{C=O}$ with $-\text{CH}_2-$.

1. **Method 1 (Wolff-Kishner reduction):** Treat acetophenone with hydrazine in basic solution and heat:
   

$$
\text{C}_6\text{H}_5\text{COCH}_3 \xrightarrow{\text{(i) NH}_2\text{--NH}_2,\text{ (ii) OH}^- / \Delta} \text{C}_6\text{H}_5\text{CH}_2\text{CH}_3
$$

2. **Method 2 (Clemmensen reduction):** Treat acetophenone with amalgamated zinc and concentrated hydrochloric acid:
   

$$
\text{C}_6\text{H}_5\text{COCH}_3 \xrightarrow{\text{Zn--Hg / conc. HCl}} \text{C}_6\text{H}_5\text{CH}_2\text{CH}_3
$$

---

### Example 2: Predicting Haloform Products

Predict the organic products formed when pent-3-en-2-one ($\text{CH}_3\text{--CH=CH--CO--CH}_3$) is treated with $\text{NaOCl}$.

**Idea / Strategy:** Identify whether a $\text{CH}_3\text{--C(=O)--}$ group is present. Since pent-3-en-2-one is an $\alpha,\beta$-unsaturated methyl ketone, it undergoes the haloform reaction without affecting the $\text{C=C}$ double bond.

1. **Step 1 (Halogenation):** The three acidic $\alpha$-hydrogens on the terminal $-\text{CH}_3$ group adjacent to $\text{C=O}$ are replaced by chlorine atoms to form $-\text{CCl}_3$.
2. **Step 2 (Alkali hydrolysis):** Hydrolysis cleaves the $\text{C--CCl}_3$ bond, yielding **chloroform** ($\text{CHCl}_3$) and the sodium salt of the $\alpha,\beta$-unsaturated carboxylic acid:
   

$$
\text{CH}_3\text{--CH=CH--CO--CH}_3 \xrightarrow{\text{NaOCl}} \text{CH}_3\text{--CH=CH--COONa} + \text{CHCl}_3
$$

---

### Example 3: Distinguishing Three Carbonyl Compounds

How can you distinguish between **propanal** ($\text{CH}_3\text{CH}_2\text{CHO}$), **benzaldehyde** ($\text{C}_6\text{H}_5\text{CHO}$), and **propanone** ($\text{CH}_3\text{COCH}_3$) using chemical tests?

**Idea / Strategy:** Use Tollens' reagent first to separate ketones from aldehydes, then use Fehling's (or Benedict's) solution to separate aliphatic aldehydes from aromatic aldehydes.

1. **Step 1   Tollens' Reagent ($\text{Ag(NH}_3)_2\text{OH}$):**
   - **Propanal** and **benzaldehyde** both give a **silver mirror** ($\text{Ag}$).
   - **Propanone** gives **no reaction** (it is a ketone). Propanone can also be confirmed by a positive **haloform test** ($\text{I}_2/\text{NaOH}$ gives $\text{CHI}_3$).
2. **Step 2   Fehling's Solution (or Benedict's Solution):**
   - **Propanal** (an aliphatic aldehyde) gives a **red precipitate of $\text{Cu}_2\text{O}$**.
   - **Benzaldehyde** (an aromatic aldehyde) gives **no precipitate**, because Fehling's and Benedict's solutions are too weak to oxidize aromatic aldehydes.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Wolff-Kishner Reduction | $\text{R--CO--R}' \xrightarrow{\text{NH}_2\text{--NH}_2,\text{ OH}^- / \Delta} \text{R--CH}_2\text{--R}'$ | Deoxygenation of $\text{C=O}$ to $-\text{CH}_2-$ in basic medium |
| Clemmensen Reduction | $\text{R--CO--R}' \xrightarrow{\text{Zn--Hg / conc. HCl}} \text{R--CH}_2\text{--R}'$ | Deoxygenation of $\text{C=O}$ to $-\text{CH}_2-$ in acidic medium |
| Haloform Reaction | $\text{R--CO--CH}_3 \xrightarrow{\text{X}_2/\text{NaOH or NaOX}} \text{R--COONa} + \text{CHX}_3$ | Given by $\text{CH}_3\text{CHO}$ and methyl ketones ($\text{X} = \text{Cl, Br, I}$) |
| Tollens' Test | $\text{RCHO} + 2\text{Ag(NH}_3)_2\text{OH} \rightarrow 2\text{Ag}\downarrow + \text{RCOONH}_4 + \text{H}_2\text{O} + 3\text{NH}_3$ | Silver mirror ($\text{Ag}$) with aliphatic & aromatic aldehydes |
| Fehling's Test | $\text{RCHO} + 2\text{Cu(OH)}_2 + \text{NaOH} \rightarrow \text{RCOONa} + \text{Cu}_2\text{O}\downarrow + 3\text{H}_2\text{O}$ | Red $\text{Cu}_2\text{O}$ ppt; Rochelle salt complex; aliphatic aldehydes only |
| Benedict's Test | $\text{RCHO} + \text{Cu}^{2+}\text{ (complex)} \rightarrow \text{Cu}_2\text{O}\downarrow + \text{RCOOH}$ | Brick-red $\text{Cu}_2\text{O}$ ppt; citrate complex; aliphatic aldehydes only |
| Schiff's Test | Rosaniline hydrochloride $+\text{ SO}_2 \text{ (colourless)} \xrightarrow{\text{RCHO}} \text{Pink / Magenta}$ | Colour restored by aldehydes, not by ketones |

---

## Common Mistakes and JEE Traps

1. **Trap 1: Thinking Benzaldehyde Gives Fehling's and Benedict's Tests**
   - **Wrong:** "All aldehydes give a red precipitate with Fehling's solution."
   - **Right:** Fehling's and Benedict's solutions are very weak oxidizing agents and oxidize **only aliphatic aldehydes**. Aromatic aldehydes like benzaldehyde give a **negative** Fehling's/Benedict's test, though they give a **positive** Tollens' test.

2. **Trap 2: Assuming All Ketones Fail Tollens' and Fehling's Tests**
   - **Wrong:** "No ketone can ever reduce Tollens' reagent or Fehling's solution."
   - **Right:** Ordinary ketones do not react, **but $\alpha$-hydroxy ketones** (and fructose, which is a ketohexose) readily reduce both Tollens' reagent and Fehling's solution.

3. **Trap 3: Confusing Glyoxal and Pyruvaldehyde in Fehling's Test**
   - **Wrong:** "Both glyoxal and pyruvaldehyde are aliphatic aldehydes, so both reduce Fehling's solution."
   - **Right:** Pyruvaldehyde ($\text{CH}_3\text{COCHO}$) reduces **both** Fehling's and Tollens', whereas **glyoxal** ($\text{OHC--CHO}$) and **glyoxylic acid** ($\text{OHC--COOH}$) reduce **Tollens' reagent ($+$)** but **not Fehling's solution ($-$)**.

4. **Trap 4: Thinking Tollens' Reagent Attacks $\text{C=C}$ Double Bonds**
   - **Wrong:** "Tollens' reagent oxidizes both the $\text{C=C}$ bond and the $-\text{CHO}$ group in an $\alpha,\beta$-unsaturated aldehyde."
   - **Right:** Tollens' reagent does **not** attack $\text{C=C}$ double bonds, making it ideal for converting $\alpha,\beta$-unsaturated aldehydes into $\alpha,\beta$-unsaturated carboxylic acids.

---

## Quick Check (Try It Yourself)

1. Which reagent converts an aldehyde or ketone to a $-\text{CH}_2-$ group under basic conditions, and which converts it under acidic conditions?

<details>
<summary>Show Answer & Explanation</summary>

- **Basic conditions:** **Wolff-Kishner reduction** using hydrazine ($\text{NH}_2\text{--NH}_2$), base ($\text{OH}^-$), and heat ($\Delta$).
- **Acidic conditions:** **Clemmensen reduction** using amalgamated zinc ($\text{Zn--Hg}$) and concentrated hydrochloric acid ($\text{conc. HCl}$).

</details>

2. What is the difference in complexing agent between Fehling's solution and Benedict's solution, and how do both behave toward benzaldehyde?

<details>
<summary>Show Answer & Explanation</summary>

- **Fehling's solution** uses **sodium potassium tartrate (Rochelle salt)** as the complexing agent for alkaline $\text{CuSO}_4$.
- **Benedict's solution** uses **citrate ions** as the complexing agent for alkaline $\text{CuSO}_4$.
- Neither oxidizes **benzaldehyde** (an aromatic aldehyde); both only oxidize aliphatic aldehydes.

</details>

3. Identify which of the following give a positive Fehling's test: (a) Formic acid, (b) Glyoxal, (c) $\alpha$-Hydroxy ketone, (d) Glyoxylic acid.

<details>
<summary>Show Answer & Explanation</summary>

- **(a) Formic acid ($+$)** and **(c) $\alpha$-Hydroxy ketone ($+$)** give a positive Fehling's test.
- **(b) Glyoxal ($-$)** and **(d) Glyoxylic acid ($-$)** do not reduce Fehling's solution (though both reduce Tollens' reagent).

</details>

