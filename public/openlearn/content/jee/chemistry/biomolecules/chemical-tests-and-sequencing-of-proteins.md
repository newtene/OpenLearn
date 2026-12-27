## Introduction

Imagine trying to identify an unknown white powder in a chemistry lab without being able to see its individual molecules. Is it a protein, a simple amino acid, or something else entirely? And if it is a protein, how do you figure out which amino acid sits at the very beginning of its chain? Chemical tests for proteins and N-terminal sequencing solve both problems using targeted color reactions and selective chemical tagging.

Think of these tests like a set of specialized detective dyes. One dye lights up only when it spots repeating peptide links, another reacts with free amino groups, and others look for specific side chains such as aromatic rings or guanidine groups that give each protein its unique chemical fingerprint. Meanwhile, Sanger's method acts like putting a bright yellow flag on the first car of a train before uncoupling all the cars, so you can immediately tell which car was the engine.

**Prerequisites:** To follow this lesson comfortably, you should know that proteins are polymers of $\alpha$-amino acids, where each $\alpha$-amino acid contains at least one amino group ($-\text{NH}_2$) and one carboxylic acid group ($-\text{COOH}$) attached to an $\alpha$-carbon bearing a side chain $R$. There are 20 common standard $\alpha$-amino acids, all of which are L-amino acids except glycine ($\text{NH}_2-\text{CH}_2-\text{COOH}$), which is optically inactive.

---

## 1. Biuret Test

Before testing for individual amino acids, chemists often need to know whether a sample contains a **protein or polypeptide** rather than just free amino acids. The Biuret test answers this question by looking for multiple peptide linkages (or closely related nitrogen-containing groups) that can wrap around a copper(II) ion.

![Chemical equation showing copper(II) ion coordinating with peptide-like groups to form the violet biuret complex](assets/biuret-test-complex.webp)
*Figure: Coordination of Cu2+ with amide/peptide nitrogen atoms in the Biuret test.*

### Reagent and Key Clarification

The Biuret reagent consists of **hydrated $\text{CuSO}_4$**, **$\text{KOH}$ solution**, and **sodium potassium tartrate**. 

A crucial detail for exams: **biuret itself is not present in the reagent**. The test is named after the specific compound **biuret**, which gives a positive result with this reagent:

$$
\text{H}_2\text{N}-\text{C}(=\text{O})-\text{NH}-\text{C}(=\text{O})-\text{NH}_2
$$

### Observation and Structural Requirement

When a protein reacts with blue copper(II) sulphate ($\text{Cu}^{2+}$) in alkaline medium, a **violet-colored complex** forms as nitrogen atoms coordinate to the $\text{Cu}^{2+}$ ion.

The Biuret test works for **any compound containing two or more** of the following functional groups:

| Qualifying Group | Structural Formula | Where Commonly Found |
| :--- | :--- | :--- |
| Amide / peptide linkage | $-\text{CONH}-$ | Polypeptides and proteins |
| Primary amide | $-\text{CONH}_2$ | Biuret, amides |
| Aminomethyl group | $-\text{CH}_2\text{NH}_2$ | Diamines and polyamines |
| Guanidine-like / amidine group | $-\text{C}(=\text{NH})\text{NH}_2$ | Guanidine derivatives |
| Thioamide group | $-\text{CSNH}_2$ | Thioamide compounds |

Because a single free amino acid lacks two or more of these groups, free amino acids give a **negative** Biuret test, whereas proteins and biuret give a **positive** (violet) test.

---

## 2. Ninhydrin Test

Once you know you are dealing with amino acids or proteins, how do you detect the presence of a free amino ($-\text{NH}_2$) group? The **Ninhydrin test** is the classic general test for amino acids and proteins containing a free $-\text{NH}_2$ group.

![Reaction of ninhydrin with a primary alpha-amino acid forming the blue/purple complex, carbon dioxide, and aldehyde](assets/ninhydrin-test-reaction.webp)
*Figure: Ninhydrin reaction with a primary alpha-amino acid yielding CO2, RCHO, and the purple-colored complex.*

### Reagent

The reagent is **ninhydrin hydrate**, whose IUPAC name is **2,2-dihydroxyindane-1,3-dione**.

### Reaction with Primary vs. Secondary $\alpha$-Amino Acids

Ninhydrin behaves differently depending on whether the $\alpha$-amino acid has a primary or secondary amino group:

- **Primary $\alpha$-amino acids:** $\alpha$-Amino acids with a primary $-\text{NH}_2$ group react with ninhydrin to produce a **blue or purple solution**, along with carbon dioxide gas ($\text{CO}_2$), an aldehyde ($\text{RCHO}$), and water ($\text{H}_2\text{O}$).

$$
\alpha\text{-Amino acid (primary } -\text{NH}_2\text{)} + \text{Ninhydrin} \longrightarrow \text{Blue/purple complex} + \text{CO}_2(g) + \text{RCHO} + \text{H}_2\text{O}
$$

- **Secondary $\alpha$-amino acid (Proline):** **Proline** has a secondary amino group (its nitrogen is part of a ring). Because it lacks a primary $-\text{NH}_2$ group, it cannot form the same purple complex and instead gives a **yellow solution** (along with $\text{CO}_2$ and $\text{H}_2\text{O}$).

This color difference makes the ninhydrin test a clean way to distinguish **proline** (yellow) from standard primary $\alpha$-amino acids (blue/purple).

---

## 3. Xanthoproteic Test

Some proteins contain amino acids with **aromatic rings** in their side chains. The **Xanthoproteic test** specifically detects aromatic amino acids by nitrating their benzene rings turning the solution yellow, just as concentrated nitric acid stains skin yellow upon contact.

### Reagent and Principle

The reagent is a **nitrating mixture** (concentrated $\text{HNO}_3$, with heating). On heating with concentrated $\text{HNO}_3$, an activated aromatic benzene ring undergoes **nitration** to form **yellow-colored nitro derivatives**.

When **alkali** is subsequently added to these nitro derivative salts, the color deepens from **yellow to orange**.

### Behavior of the Three Aromatic Amino Acids

Not all aromatic rings nitrate with equal ease under normal test conditions:

| Aromatic Amino Acid | Ring Type | Result with Conc. $\text{HNO}_3$ | Color on Adding Alkali |
| :--- | :--- | :--- | :--- |
| **Tyrosine** | Phenolic ($-\text{OH}$ activated ring) | Positive (yellow nitro derivative) | Changes from yellow to orange |
| **Tryptophan** | Indole ring | Positive (yellow nitro derivative) | Changes from yellow to orange |
| **Phenylalanine** | Unsubstituted benzene ring | Negative or weakly positive | Does not respond readily |

Phenylalanine gives a negative or weakly positive reaction even though it contains an aromatic nucleus, because its unsubstituted benzene ring is **difficult to nitrate under normal conditions**.

---

## 4. Sakaguchi Test

To check specifically for the amino acid **L-arginine** in a protein sample, chemists use the **Sakaguchi test**, which targets arginine's unique **guanidine group** in its side chain.

### Reagent and Observation

The **Sakaguchi reagent** consists of **$\alpha$-naphthol** and a drop of **sodium hypobromite ($\text{NaBrO}$)**.

When L-arginine (or a protein containing L-arginine) is treated with Sakaguchi reagent, the **guanidine group** reacts with $\alpha$-naphthol and $\text{NaBrO}$ to form a **red-colored complex** (with $\text{H}_2\text{O}$, $\text{NaBr}$, and $\text{NaOH}$ eliminated in the reaction).

---

## 5. Millon's Test

While the Xanthoproteic test responds to both tyrosine and tryptophan, **Millon's test** specifically detects **tyrosine residues** in **soluble proteins**.

### Reagent and Procedure

**Millon's reagent** contains **$\text{Hg}^{2+}$ / $\text{HNO}_2$** (mercuric ions and nitrous acid). A few drops of Millon's reagent are added to the test solution, and the mixture is **heated gently**.

### Observation

A **reddish-brown coloration or precipitate** indicates the presence of **tyrosine** residues (where $R = -\text{CH}_2\text{CH}(\text{NH}_2)\text{COOH}$), which occur in nearly all proteins.

---

## 6. Sanger's Method of N-Terminal Analysis and Sequencing

Knowing *which* amino acids are in a protein is only half the puzzle you also need to know their **order** in the polypeptide chain. **Sanger's method** identifies the **N-terminal amino acid** (the amino acid at the end of the chain with a free $-\text{NH}_2$ group).

![Sanger's method showing reaction of 1-fluoro-2,4-dinitrobenzene with a peptide N-terminus followed by acid hydrolysis](assets/sanger-nt-analysis.webp)
*Figure: Sanger's method: N-terminal labeling with 1-fluoro-2,4-dinitrobenzene (DNFB) and subsequent hydrolysis.*

### Sanger's Reagent

Sanger's reagent is **1-fluoro-2,4-dinitrobenzene** (also called **2,4-dinitrofluorobenzene**, abbreviated **DNFB**).

### Three-Step Sequencing Workflow

```mermaid
flowchart LR
    A["Step 1: Label N-terminus with DNFB (Sanger's reagent)"] --> B["Step 2: Hydrolyze peptide bonds with H3O+"]
    B --> C["Step 3: Identify yellow DNP-amino acid via chromatography"]
```

Let us trace what happens chemically in each step:

1. **Selective N-terminal labeling:** DNFB reacts selectively with the free $-\text{NH}_2$ group of the N-terminal amino acid in the peptide or protein, displacing $\text{HF}$ and forming a **yellow-colored dinitrophenyl (DNP) peptide** derivative.
2. **Acid hydrolysis:** The labeled polypeptide is hydrolyzed using $\text{H}_3\text{O}^+$. This breaks all the peptide bonds, releasing the **yellow DNP-labeled N-terminal amino acid** along with the remaining free amino acids from the rest of the chain.
3. **Chromatographic identification:** The yellow DNP-amino acid is separated and identified by **chromatography** and comparison with known standards, revealing the exact identity of the N-terminal residue.

---

## Worked Examples

### Example 1: Distinguishing Unknown Samples Using Color Tests

**Idea / Strategy:** Match each reagent's structural target to the observed color change. Check whether the test requires multiple peptide-like groups, a primary vs. secondary amine, an activated aromatic ring, or a guanidine group.

Three unlabeled test tubes $X$, $Y$, and $Z$ contain aqueous solutions of **glycine**, **proline**, and **egg albumin** (a soluble protein).
- Tube $X$ gives a **violet** color with hydrated $\text{CuSO}_4 + \text{KOH} + \text{sodium potassium tartrate}$.
- Tube $Y$ gives a **yellow** solution on heating with 2,2-dihydroxyindane-1,3-dione.
- Tube $Z$ gives a **negative** Biuret test and a **blue/purple** solution with 2,2-dihydroxyindane-1,3-dione.

Identify $X$, $Y$, and $Z$.

**Solution:**
1. **Analyze Tube $X$:** The reagent is Biuret reagent. A violet complex indicates two or more $-\text{CONH}-$ (or related) groups, which are present in proteins like **egg albumin** but absent in single amino acids. Thus, $X$ is **egg albumin**.
2. **Analyze Tube $Y$:** 2,2-Dihydroxyindane-1,3-dione is **ninhydrin**. A **yellow** solution with ninhydrin is characteristic of the secondary $\alpha$-amino acid **proline**. Thus, $Y$ is **proline**.
3. **Analyze Tube $Z$:** A negative Biuret test confirms a single amino acid rather than a protein, and a **blue/purple** solution with ninhydrin confirms a primary $\alpha$-amino acid. Thus, $Z$ is **glycine**.

---

### Example 2: Comparing Aromatic Amino Acids in Xanthoproteic and Millon's Tests

**Idea / Strategy:** Recall which aromatic amino acids undergo nitration readily in the Xanthoproteic test, and which specific residue responds to Millon's reagent.

A student tests separate solutions of **phenylalanine**, **tyrosine**, and **tryptophan** using (a) concentrated $\text{HNO}_3$ followed by alkali, and (b) Millon's reagent with gentle heating. Predict the observations for each amino acid.

**Solution:**
1. **Xanthoproteic test (conc. $\text{HNO}_3$, then alkali):**
   - **Tyrosine** and **tryptophan** both undergo ring nitration to give **yellow** nitro derivatives, which turn **orange** upon adding alkali.
   - **Phenylalanine** gives a **negative or weakly positive** reaction because its unsubstituted benzene ring is difficult to nitrate under normal conditions.
2. **Millon's test ($\text{Hg}^{2+} / \text{HNO}_2$, gentle heating):**
   - **Tyrosine** gives a **reddish-brown coloration or precipitate** because Millon's test specifically detects tyrosine residues.
   - **Phenylalanine** and **tryptophan** do not give this tyrosine-specific reddish-brown complex.

---

### Example 3: Identifying the N-Terminal Residue via Sanger's Method

**Idea / Strategy:** Sanger's reagent (DNFB) tags only the amino acid with the free $\alpha$-amino group (the N-terminus). After hydrolysis, only that residue carries the yellow 2,4-dinitrophenyl (DNP) label.

A tripeptide has the sequence $\text{Ala}-\text{Gly}-\text{Arg}$ (written from N-terminus to C-terminus).
1. Which amino acid is isolated as a yellow DNP-derivative after treatment with Sanger's reagent followed by $\text{H}_3\text{O}^+$ hydrolysis?
2. Would this intact tripeptide give a positive Sakaguchi test?

**Solution:**
1. **Sanger's method:**
   - Step 1: 1-Fluoro-2,4-dinitrobenzene (DNFB) reacts with the free $-\text{NH}_2$ group at the N-terminus, which belongs to **Ala** (alanine), forming $\text{DNP}-\text{Ala}-\text{Gly}-\text{Arg}$ and $\text{HF}$.
   - Step 2: Hydrolysis with $\text{H}_3\text{O}^+$ cleaves the peptide bonds, yielding **yellow DNP-alanine** plus free glycine and free arginine.
   - Step 3: Chromatography identifies **alanine** as the N-terminal amino acid.
2. **Sakaguchi test:** Yes. Because the tripeptide contains **arginine** ($\text{Arg}$), its guanidine group reacts with $\alpha$-naphthol and $\text{NaBrO}$ to give a **red-colored complex**.

---

## Quick Formula Summary

| Test / Method | Reagent | Target Group / Residue | Positive Observation |
| :--- | :--- | :--- | :--- |
| **Biuret Test** | Hydrated $\text{CuSO}_4 + \text{KOH} + \text{Na/K tartrate}$ | $\ge 2$ of $-\text{CONH}-$, $-\text{CONH}_2$, $-\text{CH}_2\text{NH}_2$, $-\text{C}(=\text{NH})\text{NH}_2$, $-\text{CSNH}_2$ | **Violet** complex |
| **Ninhydrin Test** | 2,2-Dihydroxyindane-1,3-dione | Free $-\text{NH}_2$ (primary) or secondary amine (proline) | **Blue/purple** (primary) + $\text{CO}_2 + \text{RCHO}$; **Yellow** (proline) |
| **Xanthoproteic Test** | Conc. $\text{HNO}_3$ (nitrating mixture) + heat, then alkali | Aromatic rings (tyrosine, tryptophan) | **Yellow** nitro derivative $\rightarrow$ **Orange** with alkali |
| **Sakaguchi Test** | $\alpha$-Naphthol + $\text{NaBrO}$ | Guanidine group of L-arginine | **Red-colored** complex |
| **Millon's Test** | $\text{Hg}^{2+} / \text{HNO}_2$ + gentle heating | Tyrosine residues in soluble proteins | **Reddish-brown** coloration or precipitate |
| **Sanger's Method** | 1-Fluoro-2,4-dinitrobenzene (DNFB), then $\text{H}_3\text{O}^+$ | N-terminal free $-\text{NH}_2$ of peptide/protein | **Yellow** DNP-amino acid (identified by chromatography) |

---

## Common Mistakes and JEE Traps

- **Trap 1   Thinking Biuret reagent contains biuret:**
  - *Wrong:* Assuming biuret is added to the test tube as part of the reagent.
  - *Right:* Biuret is **not** present in Biuret reagent; the reagent is hydrated $\text{CuSO}_4 + \text{KOH} + \text{sodium potassium tartrate}$, and the test is simply named after the compound biuret ($\text{H}_2\text{N}-\text{C}(=\text{O})-\text{NH}-\text{C}(=\text{O})-\text{NH}_2$), which gives a positive test.
- **Trap 2   Assuming all aromatic amino acids give a strong Xanthoproteic test:**
  - *Wrong:* Predicting that phenylalanine gives a bright yellow Xanthoproteic test just like tyrosine and tryptophan.
  - *Right:* **Phenylalanine** gives a **negative or weakly positive** reaction because its benzene ring is difficult to nitrate under normal conditions; **tyrosine** and **tryptophan** give positive results.
- **Trap 3   Expecting every $\alpha$-amino acid to give purple with Ninhydrin:**
  - *Wrong:* Saying all 20 standard amino acids give a blue/purple solution with ninhydrin.
  - *Right:* Primary $\alpha$-amino acids give a **blue/purple** solution, whereas the secondary $\alpha$-amino acid **proline** gives a **yellow** solution.
- **Trap 4   Confusing which end Sanger's reagent labels:**
  - *Wrong:* Thinking DNFB labels the C-terminal $-\text{COOH}$ group or every amino acid in the chain.
  - *Right:* DNFB reacts with the free $-\text{NH}_2$ group at the **N-terminus**, producing a yellow DNP-amino acid after $\text{H}_3\text{O}^+$ hydrolysis.

---

## Quick Check (Try It Yourself)

1. A compound contains two $-\text{CSNH}_2$ groups and no peptide bonds. Will it give a positive Biuret test? Explain briefly.

<details>
<summary>Show Answer & Explanation</summary>

Yes, it will give a positive Biuret test (a **violet-colored complex**). The Biuret test works for any compound containing **two or more** of the groups $-\text{CONH}-$, $-\text{CONH}_2$, $-\text{CH}_2\text{NH}_2$, $-\text{C}(=\text{NH})\text{NH}_2$, or $-\text{CSNH}_2$.

</details>

2. An unknown amino acid gives a **yellow** solution when heated with 2,2-dihydroxyindane-1,3-dione, and a **negative** result with $\alpha$-naphthol + $\text{NaBrO}$. Identify the amino acid and name the two tests used.

<details>
<summary>Show Answer & Explanation</summary>

The amino acid is **proline**. The two tests are the **Ninhydrin test** (reagent: 2,2-dihydroxyindane-1,3-dione, which gives a yellow solution with the secondary amino acid proline) and the **Sakaguchi test** (reagent: $\alpha$-naphthol + $\text{NaBrO}$, which is specific for the guanidine group of L-arginine).

</details>

3. List the three sequential steps of Sanger's method to determine the N-terminal amino acid of a polypeptide using 1-fluoro-2,4-dinitrobenzene (DNFB).

<details>
<summary>Show Answer & Explanation</summary>

1. **Label:** React the peptide with Sanger's reagent (1-fluoro-2,4-dinitrobenzene, DNFB), which selectively attaches to the free $-\text{NH}_2$ group of the N-terminal amino acid.
2. **Hydrolyze:** Hydrolyze the labeled protein or peptide with $\text{H}_3\text{O}^+$ to release the yellow-colored dinitrophenyl (DNP) N-terminal amino acid and the other free amino acids.
3. **Identify:** Determine the yellow DNP-amino acid by **chromatography** and comparison with standards.

</details>

