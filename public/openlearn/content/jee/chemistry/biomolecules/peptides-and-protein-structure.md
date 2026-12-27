# Peptides and Protein Structure

## Introduction

Every living cell contains thousands of different proteins that carry out both structural and functional roles essential for life. The word **protein** comes from the Greek word *proteios*, meaning "primary" or "of prime importance." Chemically, all natural proteins are polymers of $\alpha$-(L)-amino acids. When natural proteins undergo partial hydrolysis, they break into **peptides** of varying molecular masses, and complete hydrolysis yields free $\alpha$-amino acids.

Think of $\alpha$-amino acids as individual train cars, each having a front coupler and a rear coupler. When you link two cars together, they form a short unit; when you link dozens or hundreds of cars in a specific order and then coil or fold that long train into a compact 3D machine, you get a functional protein. Understanding how amino acids link together, how chains are named, and how they fold into specific shapes explains everything from how hair holds its strength to why an egg white turns solid when boiled.

**Prerequisites:** Before starting this lesson, you should be familiar with the basic structure of an $\alpha$-amino acid, which contains both an amino group ($-\text{NH}_2$) and a carboxylic acid group ($-\text{COOH}$) attached to the same $\alpha$-carbon atom, along with a variable side chain ($R$).

## Peptide Linkage and Polypeptide Formation

### How a Peptide Bond Forms

Because $\alpha$-amino acids are bifunctional molecules carrying an $-\text{NH}_2$ group at one end and a $-\text{COOH}$ group at the other they can react with one another. The $-\text{COOH}$ group of one amino acid interacts with the $-\text{NH}_2$ group of a second amino acid by eliminating a water molecule ($\text{H}_2\text{O}$) to form an amide-like linkage called a **peptide linkage** (or **peptide bond**), $-\text{CO}-\text{NH}-$.

![Formation of a peptide bond between two amino acids by elimination of water](assets/peptide-bond-formation.webp)
*Figure: Condensation of the -COOH group of one amino acid with the -NH2 group of another amino acid eliminates H2O to form a peptide bond.*

Intuitively, one molecule donates $-\text{OH}$ from its carboxyl group and the other donates $-\text{H}$ from its amino group, leaving behind a covalent $\text{C}-\text{N}$ bond between the two residues:

$$
\text{H}_2\text{N}-\text{CH}(R_1)-\text{COOH} + \text{H}_2\text{N}-\text{CH}(R_2)-\text{COOH} \longrightarrow \text{H}_2\text{N}-\text{CH}(R_1)-\text{CO}-\text{NH}-\text{CH}(R_2)-\text{COOH} + \text{H}_2\text{O}
$$

### N-Terminal and C-Terminal Ends

When two amino acids join to form a dipeptide, the resulting molecule still has one free amino group at one end and one free carboxyl group at the other:

- **N-terminal end:** The amino acid unit having the free $-\text{NH}_2$ group.
- **C-terminal end:** The amino acid unit having the free $-\text{COOH}$ group.

By convention, peptide structures are always written with the **N-terminal end on the left** and the **C-terminal end on the right**. Because both ends remain reactive, further peptide bond formation can occur at either the N-terminal or C-terminal end to build longer chains.

### Dipeptides, Tripeptides, and Polypeptides

Peptides are classified by the number of amino acid units linked together:

| Peptide Type | Number of Amino Acids | Number of Peptide Linkages |
| :--- | :--- | :--- |
| Dipeptide | $2$ | $1$ |
| Tripeptide | $3$ | $2$ |
| Tetrapeptide | $4$ | $3$ |
| Pentapeptide | $5$ | $4$ |
| Polypeptide | $> 10$ | $> 9$ |

When more than $10$ amino acids join together, the resulting linear natural polymer is called a **polypeptide**. Across a polypeptide chain, the repeating backbone unit is:

$$
-\text{NH}-\text{CH}(R)-\text{CO}-
$$

### Counting Possible Peptides

Before jumping to the formula, consider how two different amino acids say, Glycine ($\text{Gly}$) and Alanine ($\text{Ala}$) can combine to form a dipeptide. Because the N-terminal and C-terminal ends are chemically distinct, $\text{Gly}-\text{Ala}$ (where $\text{Gly}$ has the free $-\text{NH}_2$ group) is a different molecule from $\text{Ala}-\text{Gly}$ (where $\text{Ala}$ has the free $-\text{NH}_2$ group). In addition, two molecules of $\text{Gly}$ can join ($\text{Gly}-\text{Gly}$), and two molecules of $\text{Ala}$ can join ($\text{Ala}-\text{Ala}$), giving $4$ possible dipeptides.

In general, when $X$ different types of amino acids are available to form a peptide of length $n$ (where $n$ amino acid molecules interact, and repetition is allowed), each of the $n$ positions in the chain can be filled by any of the $X$ amino acids:

$$
\text{Total number of possible peptides} = X^n
$$

Here, $X$ is the number of different types of amino acids interacting, and $n$ is the number of amino acid molecules in the peptide chain ($n = 2$ for a dipeptide, $n = 3$ for a tripeptide).

## Naming of Polypeptides

To name a polypeptide unambiguously, you always read the chain from the **N-terminal residue (left)** to the **C-terminal residue (right)**. The rule is straightforward:

1. Start at the N-terminal amino acid.
2. Replace the suffix **-ine** of each amino acid name with **-yl** for every residue *except* the final C-terminal residue.
3. Keep the full, unchanged name of the C-terminal amino acid at the end.

For example, the individual amino acid prefixes are:

- Glycine $\rightarrow$ **Glycyl**
- Alanine $\rightarrow$ **Alanyl**
- Lysine $\rightarrow$ **Lysyl**

Using this rule, a tripeptide with Alanine at the N-terminus, Glycine in the middle, and Phenylalanine at the C-terminus is named **Alanylglycylphenylalanine**. In shorthand notation, it is written using three-letter codes as **Ala-Gly-Phe** or one-letter codes as **A-G-F**.

## From Polypeptides to Proteins

A polypeptide containing **more than $100$ amino acid residues** and having a **molecular mass higher than $10{,}000$** is called a **protein**. However, the boundary between a polypeptide and a protein is not rigid: polypeptides with fewer than $100$ amino acids are still called proteins if they possess a well-defined protein conformation. A classic exception is **insulin**, which contains only **$51$ amino acids** yet is classified as a protein.

### Classification of Proteins by Molecular Structure

On the basis of their molecular shape and structure, proteins are divided into two major classes: **fibrous proteins** and **globular proteins**.

| Feature | Fibrous Proteins | Globular Proteins |
| :--- | :--- | :--- |
| Chain arrangement | Polypeptide chains run parallel to form a fibre-like structure | Polypeptide chains fold into a spheroidal (spherical) shape |
| Stabilizing forces | Chains held together by hydrogen bonds and disulphide bonds | Lipophilic (fat-soluble) parts pushed inward; hydrophilic parts pushed outward |
| Solubility in water | Insoluble in water | Soluble in water |
| Sensitivity to environment | Less sensitive to mild physical changes | Sensitive to small changes in temperature and $\text{pH}$ |
| Examples | Keratin (hair, nails, horns), myosin | Albumins in egg, enzymes, some hormones |

```mermaid
flowchart TD
    A[Proteins by Molecular Structure] --> B[Fibrous Proteins]
    A --> C[Globular Proteins]
    B --> B1[Parallel chains, H-bonds & disulphide bonds]
    B1 --> B2[Water-insoluble: Keratin, Myosin]
    C --> C1[Spheroidal folding: lipophilic interior, hydrophilic exterior]
    C1 --> C2[Water-soluble, pH & temperature sensitive: Egg albumin, Enzymes]
```

## Four Levels of Protein Structure

The structure and shape of a protein can be studied at four progressively more complex levels: **primary ($1^\circ$)**, **secondary ($2^\circ$)**, **tertiary ($3^\circ$)**, and **quaternary ($4^\circ$)**.

### Primary Structure

Each polypeptide in a protein has amino acids linked together in a specific linear sequence. This exact sequence of amino acids is called the **primary ($1^\circ$) structure** of the protein.

Any change in this sequence even swapping a single amino acid creates a different protein with altered properties. A well-known biological example is **haemoglobin**:

- **Normal haemoglobin:** $-\text{Val}-\text{His}-\text{Leu}-\text{Thr}-\text{Pro}-\text{Glu}-\text{Lys}-$
- **Sickle cell anemia haemoglobin:** $-\text{Val}-\text{His}-\text{Leu}-\text{Thr}-\text{Pro}-\text{Val}-\text{Lys}-$

Replacing Glutamic acid ($\text{Glu}$) with Valine ($\text{Val}$) at that single position causes sickle cell anemia.

### Secondary Structure

The **secondary ($2^\circ$) structure** refers to the regular local shape in which a long polypeptide chain can exist. Two main types of secondary structure occur: the **$\alpha$-helix** and the **$\beta$-pleated sheet**.

### Alpha-Helix Structure

In an **$\alpha$-helix**, a single polypeptide chain forms all possible **intramolecular hydrogen bonds** by twisting into a **right-handed screw (helix)**. Specifically, the $-\text{NH}$ group of each amino acid residue forms a hydrogen bond with the $\text{C}=\text{O}$ group of an adjacent turn of the helix.

### Beta-Pleated Sheet Structure

In a **$\beta$-pleated sheet** (or $\beta$-structure), all peptide chains are stretched out to nearly maximum extension and laid side by side. These neighbouring chains are held together by **intermolecular hydrogen bonds**. Depending on the direction of the chains from N-terminus to C-terminus, $\beta$-pleated sheets can link together in two arrangements:

- **Parallel $\beta$-sheet:** Adjacent polypeptide chains run in the same N-to-C direction.
- **Anti-parallel $\beta$-sheet:** Adjacent polypeptide chains run in opposite N-to-C directions.

### Tertiary Structure

The **tertiary ($3^\circ$) structure** represents the overall 3D folding of the polypeptide chains that is, the further folding of the secondary structure. This overall folding gives rise to the two major molecular shapes of proteins: **fibrous** and **globular**.

### Quaternary Structure

Some proteins are composed of two or more individual polypeptide chains, which are referred to as **sub-units** or **protomers**. The **quaternary ($4^\circ$) structure** describes the number of these sub-units and their spatial arrangement with respect to one another in the aggregate protein molecule.

## Denaturation of Proteins

When a protein in its native (active) form is subjected to a physical change such as a change in **temperature** or **$\text{pH}$** the hydrogen bonds stabilizing its folded shape are disturbed. As a result, globules unfold and helices uncoil, causing the protein to lose its biological activity. This process is called **denaturation**.

![Unfolding of a folded protein into an unfolded polypeptide chain during denaturation](assets/protein-denaturation.webp)
*Figure: Denaturation disrupts stabilizing weak bonds, unfolding higher-order protein structures while leaving the primary amino acid chain intact.*

During denaturation:

- **Secondary ($2^\circ$) and tertiary ($3^\circ$) structures are destroyed.**
- **Primary ($1^\circ$) structure remains intact** (the covalent peptide bonds linking the amino acid sequence are not broken).

Common everyday examples of denaturation include:

1. **Coagulation of egg white on boiling:** Heat disrupts the hydrogen bonds in egg albumin, unfolding the soluble globular protein into an insoluble solid mass.
2. **Curdling of milk:** Bacteria present in milk produce acid that lowers the $\text{pH}$, denaturing milk proteins and causing them to coagulate.

## Worked Examples

### Example 1: Naming a Tripeptide from Its Amino Acid Sequence

**Idea / Strategy:** Identify the N-terminal residue (leftmost, with free $-\text{NH}_2$) and C-terminal residue (rightmost, with free $-\text{COOH}$), then change the `-ine` ending of every non-C-terminal residue to `-yl`.

Write the full IUPAC-style name and the three-letter and one-letter shorthand for the tripeptide formed when Lysine is at the N-terminus, Alanine is in the middle, and Glycine is at the C-terminus.

**Step 1:** Identify the order from N-terminal to C-terminal:
N-terminal: Lysine $\rightarrow$ Middle: Alanine $\rightarrow$ C-terminal: Glycine.

**Step 2:** Replace `-ine` with `-yl` for all residues except the C-terminal residue:
- Lysine $\rightarrow$ Lysyl
- Alanine $\rightarrow$ Alanyl
- Glycine (C-terminal) $\rightarrow$ Glycine (unchanged)

**Step 3:** Combine into one continuous name and write the shorthand forms:
- Full name: **Lysylalanylglycine**
- Three-letter shorthand: **Lys-Ala-Gly**
- One-letter shorthand: **K-A-G**

### Example 2: Counting Possible Dipeptides and Tripeptides

**Idea / Strategy:** Use the combinatorial formula $X^n$, where $X$ is the number of available amino acid types and $n$ is the number of amino acid residues in the peptide.

Find the total number of possible (a) dipeptides formed from Glycine, Alanine, and Phenylalanine, and (b) tripeptides formed from Glycine and Alanine.

**Step 1:** For part (a), we have $3$ types of amino acids ($X = 3$: Gly, Ala, Phe) and we are forming a dipeptide ($n = 2$):

$$
\text{Number of dipeptides} = X^n = 3^2 = 9
$$

**Step 2:** For part (b), we have $2$ types of amino acids ($X = 2$: Gly, Ala) and we are forming a tripeptide ($n = 3$):

$$
\text{Number of tripeptides} = X^n = 2^3 = 8
$$

### Example 3: Identifying Structural Levels and Denaturation Effects

**Idea / Strategy:** Match each structural change to the bonds involved covalent peptide bonds ($1^\circ$) versus hydrogen bonds ($2^\circ$ and $3^\circ$).

An enzyme (a globular protein) is heated gently until it loses all catalytic activity. Explain which levels of protein structure are destroyed and which remain intact.

**Step 1:** Identify the cause of activity loss: Heating disturbs the hydrogen bonds that hold the enzyme's helices and globules in their native 3D shape.

**Step 2:** Classify the effect on each structural level:
- The **secondary ($2^\circ$)** structure (helices/sheets) uncoils and is destroyed.
- The **tertiary ($3^\circ$)** structure (3D globular folding) unfolds and is destroyed.
- The **primary ($1^\circ$)** structure (the covalent amino acid sequence) **remains intact**, because mild heating does not break peptide bonds.

### Example 4: Comparing Fibrous, Globular, and Mutated Proteins

**Idea / Strategy:** Use the defining criteria of solubility, folding, and sequence sensitivity from the classification and primary structure rules.

State two structural differences between keratin and egg albumin, and explain why a single amino acid change in haemoglobin causes sickle cell anemia.

**Step 1:** Compare keratin (fibrous) and egg albumin (globular):
- **Shape and bonding:** Keratin consists of parallel polypeptide chains held together by hydrogen and disulphide bonds, whereas egg albumin is folded into a spheroidal shape with lipophilic parts pushed inward and hydrophilic parts pushed outward.
- **Water solubility:** Keratin is insoluble in water, whereas egg albumin is soluble in water (and sensitive to small changes in temperature and $\text{pH}$).

**Step 2:** Explain the haemoglobin mutation:
A protein's primary structure is its exact amino acid sequence. In normal haemoglobin, the sequence is $-\text{Val}-\text{His}-\text{Leu}-\text{Thr}-\text{Pro}-\text{Glu}-\text{Lys}-$. Mutating Glutamic acid ($\text{Glu}$) to Valine ($\text{Val}$) alters the primary structure, creating sickle cell anemia haemoglobin ($-\text{Val}-\text{His}-\text{Leu}-\text{Thr}-\text{Pro}-\text{Val}-\text{Lys}-$).

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Repeating polypeptide backbone | $-\text{NH}-\text{CH}(R)-\text{CO}-$ | Repeating unit formed after elimination of $\text{H}_2\text{O}$ |
| Total possible peptides | $X^n$ | $X$ = types of amino acids; $n$ = amino acids in chain |
| Protein residue threshold | $> 100$ residues | Typical minimum amino acid count for a protein (exception: insulin, $51$) |
| Protein molecular mass threshold | $> 10{,}000$ | Typical minimum molecular mass for a protein |

## Common Mistakes and JEE Traps

1. **Wrong:** Naming a peptide from C-terminal to N-terminal, or changing the C-terminal residue suffix to `-yl`.
   **Right:** Always name from **N-terminal (left) to C-terminal (right)**, and change `-ine` to `-yl` for all residues *except* the C-terminal residue (e.g., Ala-Gly-Phe is Alanylglycylphenylalanine, not Alanineglycylphenylalanyl).

2. **Wrong:** Assuming $\alpha$-helices are stabilized by intermolecular hydrogen bonds and $\beta$-sheets by intramolecular hydrogen bonds.
   **Right:** An **$\alpha$-helix** is a right-handed screw stabilized by **intramolecular** hydrogen bonds (within the same chain, between $-\text{NH}$ and $\text{C}=\text{O}$ of an adjacent turn), whereas a **$\beta$-pleated sheet** is stabilized by **intermolecular** hydrogen bonds between side-by-side stretched chains.

3. **Wrong:** Thinking denaturation breaks peptide bonds and destroys the primary structure.
   **Right:** Denaturation (caused by changes in temperature or $\text{pH}$) disrupts hydrogen bonds, destroying **$2^\circ$ and $3^\circ$ structures** while leaving the **$1^\circ$ structure intact**.

4. **Wrong:** Believing every protein must have more than $100$ amino acids.
   **Right:** Although proteins generally have $> 100$ amino acid residues and molecular mass $> 10{,}000$, **insulin** is a notable exception with **$51$ amino acids**.

## Quick Check (Try It Yourself)

1. A tripeptide is represented as $\text{Gly}-\text{Ala}-\text{Lys}$. Which amino acid is at the N-terminal end, which is at the C-terminal end, and what is the full name of this tripeptide?

<details>
<summary>Show Answer & Explanation</summary>

- **N-terminal residue:** Glycine ($\text{Gly}$, written on the left with the free $-\text{NH}_2$ group).
- **C-terminal residue:** Lysine ($\text{Lys}$, written on the right with the free $-\text{COOH}$ group).
- **Full name:** **Glycylalanyllysine** (replace `-ine` with `-yl` for Glycine and Alanine, and keep Lysine unchanged at the C-terminus).

</details>

2. How many different tripeptides can be formed using Glycine, Alanine, and Phenylalanine if any amino acid may be repeated?

<details>
<summary>Show Answer & Explanation</summary>

Using the formula $\text{Total peptides} = X^n$ with $X = 3$ amino acid types and $n = 3$ residues in a tripeptide:

$$
\text{Total tripeptides} = 3^3 = 27
$$

</details>

3. What happens to the hydrogen bonds, biological activity, and primary structure of egg albumin when an egg is boiled?

<details>
<summary>Show Answer & Explanation</summary>

Heating disrupts the hydrogen bonds that maintain the native globular folding of egg albumin. As a result, the $2^\circ$ and $3^\circ$ structures are destroyed (the globules unfold and helices uncoil), the protein coagulates and loses its biological activity, and its **primary ($1^\circ$) structure remains intact**.

</details>

