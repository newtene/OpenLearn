## Introduction

Every living cell carries a complete instruction manual that dictates how it grows, repairs itself, and passes traits to the next generation. That instruction manual is written in the chemical language of **nucleic acids** specifically **DNA** (deoxyribonucleic acid) and **RNA** (ribonucleic acid). Whether you are studying how genetic traits are inherited, how viruses hijack cells, or how your body synthesizes proteins every second, nucleic acids sit at the center of it all.

Think of a nucleic acid like a **zipped-up recipe book**. The entire book is stored safely in the cell's library (the nucleus) as **DNA**, which holds the master blueprints. Whenever the cell needs to build a specific protein, it makes a working photocopy of just one recipe that working copy is **RNA** and sends it out to the kitchen (the ribosomes) to assemble the final dish.

Before diving in, it helps to be comfortable with a few basic chemistry ideas:
- **Polymers and monomers:** Large molecules (polymers) are built by linking many small repeating units (monomers).
- **Functional groups:** Recognizing hydroxyl ($-\text{OH}$), phosphate, and ester linkages.
- **Hydrogen bonding:** Weak electrostatic attractions between partially positive hydrogen atoms and electronegative atoms like nitrogen or oxygen.

---

## Discovery and Polymeric Hierarchy

In **1869**, Swiss biochemist **Friedrich Miescher** first isolated nucleic acids from cell nuclei. Because of their distinctly acidic character, he named the substance **nuclein**. Later chemical analysis of chromosomes revealed that cells contain two types of nucleic acids: **DNA** and **RNA**.

Just as a pearl necklace is made of individual pearls, a nucleic acid is a macromolecule a long **polymer** built from repeating monomeric units called **nucleotides**. Breaking a nucleotide down further reveals a clean, three-tier structural hierarchy:

```mermaid
flowchart TD
    A["Nucleic Acid (Polynucleotide)"] --> B["Many Nucleotides (Monomers)"]
    B --> C["Nucleoside + Phosphate Group"]
    C --> D["Pentose Sugar + Nitrogenous Base"]
```

In equation form, this hierarchy is:

$$
\text{Nucleic acid} = \text{many nucleotides}
$$

$$
\text{Nucleotide} = \text{nucleoside} + \text{phosphate}
$$

$$
\text{Nucleoside} = \text{pentose sugar} + \text{nitrogenous base}
$$

Combining these relationships shows that a single **nucleotide** is a **phosphoric ester of a nucleoside**, made of three parts:

$$
\text{Nucleotide} = \text{phosphate} + \text{pentose sugar} + \text{nitrogenous base}
$$

---

## Building Blocks of Nucleic Acids

Every nucleotide is assembled from three chemical components: phosphoric acid, a five-carbon sugar, and a nitrogenous base.

### Phosphoric Acid and the Phosphodiester Bond

The **acidic nature** of nucleic acids comes directly from **phosphoric acid**. When a nucleoside combines with phosphoric acid, it forms a nucleotide. When many nucleotides link together to form a polynucleotide chain, adjacent nucleotides are joined by a **phosphodiester bond** (a linkage that involves two ester bonds).

Specifically, the phosphodiester bond connects the **$5'$ carbon** of the sugar in one nucleotide to the **$3'$ carbon** of the sugar in the next nucleotide. Because of this directional linkage, a polynucleotide strand has two distinct ends and is often written as **$5'\text{p} \rightarrow 3'\text{OH}$**:
- The **$5'$ end** carries a free phosphate group ($\text{p}$) attached to the $5'$ carbon of the terminal nucleotide.
- The **$3'$ end** carries a free hydroxyl group ($-\text{OH}$) at the $3'$ carbon of the basal nucleotide.

### Pentose Sugars: Ribose vs. 2-Deoxyribose

Nucleic acids always contain a five-carbon (**pentose**) sugar. There are two types, and their difference is a single oxygen atom at the second carbon ($C_2$):
- **D-Ribose** is present in **RNA**. It has an $-\text{OH}$ group at the $2'$ carbon.
- **2-Deoxyribose** is present in **DNA**. It has one oxygen atom less at the second carbon (an $-\text{H}$ instead of an $-\text{OH}$ at $C_2$).

### Nitrogenous Bases: Purines and Pyrimidines

A nitrogenous base attaches to the **$1'$ carbon** of the pentose sugar. Nitrogenous bases fall into two structural categories based on their ring systems:

![Chemical structures of the major nucleotides showing purines, pyrimidines, pentose sugars, and phosphate group](assets/nucleotides-bases-sugars.webp)
*Figure: Chemical structures of the purine and pyrimidine bases alongside ribose, 2-deoxyribose, and the phosphate group.*

- **Pyrimidines** are **single-ring** bases (one six-membered ring containing carbon and nitrogen). They include **Cytosine (C)**, **Thymine (T)**, and **Uracil (U)**.
- **Purines** are **double-ring** bases (two fused rings of carbon and nitrogen). They include **Adenine (A)** and **Guanine (G)**.

Both DNA and RNA use four bases, with one crucial swap:
- **DNA** contains **Adenine (A), Guanine (G), Cytosine (C), and Thymine (T)**.
- **RNA** contains **Adenine (A), Guanine (G), Cytosine (C), and Uracil (U)** here, **uracil** replaces **thymine**.

| Category | Ring Structure | Bases Included | Present In |
| :--- | :--- | :--- | :--- |
| **Purines** | Double ring | Adenine ($\text{A}$), Guanine ($\text{G}$) | Both DNA and RNA |
| **Pyrimidines** | Single ring | Cytosine ($\text{C}$) | Both DNA and RNA |
| **Pyrimidines** | Single ring | Thymine ($\text{T}$) | DNA only |
| **Pyrimidines** | Single ring | Uracil ($\text{U}$) | RNA only |

---

## Double Helical Structure of B-DNA and Chargaff's Rule

In **1953**, **J.D. Watson and F.H.C. Crick** proposed the double-helical structure of DNA, building on the X-ray diffraction work of **M.H.F. Wilkins** and co-workers (all three received the Nobel Prize in **1962**).

![Chemical structure of antiparallel DNA strands showing sugar-phosphate backbones and hydrogen-bonded base pairs](assets/dna-chemical-structure.webp)
*Figure: Antiparallel sugar-phosphate backbones with complementary A-T (two hydrogen bonds) and G-C (three hydrogen bonds) base pairing.*

Think of the DNA double helix like a **twisted rope ladder**:
- The two **side rails** (the long axis) are formed by the alternating **sugar–phosphate backbone**.
- The **rungs** of the ladder are pairs of **nitrogenous bases** projecting inward at right angles to the backbone, held together by **hydrogen bonds**.

### Chargaff's Rule

Before looking at how the two strands twist, we need **Chargaff's rule**, which governs the chemical proportions in natural double-stranded DNA:

1. **Equal purines and pyrimidines:** The total molar amount of purines equals the total molar amount of pyrimidines:

$$
\text{A} + \text{G} = \text{T} + \text{C}
$$

2. **Specific base equality:** The molar amount of adenine always equals thymine, and the molar amount of guanine always equals cytosine:

$$
\frac{\text{A}}{\text{T}} = 1 \quad \text{and} \quad \frac{\text{G}}{\text{C}} = 1
$$

3. **Equimolar sugar and phosphate:** Deoxyribose sugar and phosphate groups occur in equimolar proportions.
4. **Species-specific constant:** The base ratio $\frac{\text{A} + \text{T}}{\text{G} + \text{C}}$ is **constant for a given species**.

### Complementary Base Pairing and Hydrogen Bonds

Chargaff's equalities ($\text{A} = \text{T}$ and $\text{G} = \text{C}$) exist because **A always pairs with T**, and **G always pairs with C**. These are called **complementary base pairs**:
- **Adenine ($\text{A}$) and Thymine ($\text{T}$)** are joined by **2 hydrogen bonds** ($\text{A}=\text{T}$).
- **Guanine ($\text{G}$) and Cytosine ($\text{C}$)** are joined by **3 hydrogen bonds** ($\text{G}\equiv\text{C}$).

Because the two strands are complementary, knowing the base sequence of one strand immediately determines the sequence of the other. For example, if one strand reads `CAT TAG GAC`, the complementary strand must read `GTA ATC CTG`.

### Key Geometric Features of B-DNA

The standard biological form of double-stranded DNA is called **B-DNA**, and it has a very specific three-dimensional geometry:
- **Right-handed helix:** The two polynucleotide chains coil around the same central axis in a right-handed spiral, meaning they can only separate by uncoiling.
- **Antiparallel strands:** The two strands run in **opposite directions** with respect to their sugar-phosphate backbones one runs $5'\text{p} \rightarrow 3'\text{OH}$ while its partner runs $3'\text{OH} \leftarrow 5'\text{p}$.
- **Diameter:** The double-stranded DNA molecule has a uniform diameter of **$20\text{ \AA}$**.
- **Base-pair spacing:** The distance between two neighbouring base pairs is **$3.4\text{ \AA}$**.
- **Turn pitch:** There are **$10$ nucleotides (base pairs) per complete turn** of the helix, giving one full spiral turn a length of $10 \times 3.4\text{ \AA} = 34\text{ \AA}$.

---

## Worked Examples

### Example 1: Complementary Strand Sequence and Hydrogen Bond Counting

A short segment of one strand of a B-DNA molecule has the base sequence `5'-CAT TAG GAC-3'`. Write the sequence of the complementary strand with its polarity, and calculate the total number of hydrogen bonds holding this segment together.

**Idea / Strategy:**
Use complementary base pairing ($\text{A}$ pairs with $\text{T}$ via $2$ H-bonds; $\text{G}$ pairs with $\text{C}$ via $3$ H-bonds) and remember that the two strands of B-DNA are antiparallel.

**Step 1: Determine the complementary base sequence and polarity.**
Since the given strand runs $5' \rightarrow 3'$, the complementary strand runs $3' \rightarrow 5'$. Pairing $\text{C} \leftrightarrow \text{G}$ and $\text{A} \leftrightarrow \text{T}$ base by base:
- `CAT` pairs with `GTA`
- `TAG` pairs with `ATC`
- `GAC` pairs with `CTG`

So the complementary strand is `3'-GTA ATC CTG-5'`.

**Step 2: Count the $\text{A-T}$ and $\text{G-C}$ base pairs.**
In the $9$-base-pair segment:
- $\text{A-T}$ pairs: positions 2 ($\text{A-T}$), 3 ($\text{T-A}$), 4 ($\text{T-A}$), 5 ($\text{A-T}$), 8 ($\text{A-T}$) $\rightarrow$ **$5$ $\text{A-T}$ pairs**.
- $\text{G-C}$ pairs: positions 1 ($\text{C-G}$), 6 ($\text{G-C}$), 7 ($\text{G-C}$), 9 ($\text{C-G}$) $\rightarrow$ **$4$ $\text{G-C}$ pairs**.

**Step 3: Calculate total hydrogen bonds.**

$$
\text{Total H-bonds} = (5 \times 2) + (4 \times 3) = 10 + 12 = 22
$$

The complementary strand is `3'-GTA ATC CTG-5'`, and the segment is stabilized by **$22$ hydrogen bonds**.

---

### Example 2: Applying Chargaff's Rule to Base Percentages

In a sample of double-stranded DNA, cytosine ($\text{C}$) makes up $22\%$ of the total nitrogenous bases. Find the percentages of guanine ($\text{G}$), adenine ($\text{A}$), and thymine ($\text{T}$), as well as the species ratio $\frac{\text{A}+\text{T}}{\text{G}+\text{C}}$.

**Idea / Strategy:**
Apply Chargaff's rule: $\%\text{G} = \%\text{C}$, $\%\text{A} = \%\text{T}$, and the four bases together total $100\%$.

**Step 1: Find $\%\text{G}$ from $\%\text{C}$.**
Since $\text{G} = \text{C}$:

$$
\%\text{G} = \%\text{C} = 22\%
$$

**Step 2: Find the combined percentage of $\text{A}$ and $\text{T}$.**

$$
\%\text{A} + \%\text{T} = 100\% - (\%\text{G} + \%\text{C}) = 100\% - (22\% + 22\%) = 56\%
$$

**Step 3: Find individual percentages of $\text{A}$ and $\text{T}$.**
Since $\text{A} = \text{T}$:

$$
\%\text{A} = \%\text{T} = \frac{56\%}{2} = 28\%
$$

**Step 4: Compute the species ratio.**

$$
\frac{\text{A} + \text{T}}{\text{G} + \text{C}} = \frac{56\%}{44\%} = \frac{14}{11} \approx 1.27
$$

Thus, $\text{G} = 22\%$, $\text{A} = 28\%$, $\text{T} = 28\%$, and $\frac{\text{A}+\text{T}}{\text{G}+\text{C}} \approx 1.27$.

---

### Example 3: Calculating B-DNA Length and Helical Turns

A B-DNA segment contains $200$ base pairs. Calculate the total length of this DNA segment in Angstroms ($\text{\AA}$) and the number of complete helical turns it contains.

**Idea / Strategy:**
In B-DNA, adjacent base pairs are spaced $3.4\text{ \AA}$ apart, and each complete turn of the helix contains $10$ base pairs ($34\text{ \AA}$ per turn).

**Step 1: Calculate the total length.**

$$
\text{Length} = \text{Number of base pairs} \times \text{Spacing per base pair}
$$

$$
\text{Length} = 200 \times 3.4\text{ \AA} = 680\text{ \AA}
$$

**Step 2: Calculate the number of complete turns.**

$$
\text{Number of turns} = \frac{200\text{ base pairs}}{10\text{ base pairs/turn}} = 20\text{ turns}
$$

The DNA segment is **$680\text{ \AA}$** long and makes **$20$ complete helical turns**.

---

## Types of RNA and Their Functions

**RNA** (ribonucleic acid) is synthesized in the nucleus from DNA and is primarily found in the **cytoplasm** of the cell. Unlike DNA, RNA is normally **single-stranded** and exists in three major functional forms:

- **r-RNA (Ribosomal RNA)   about $80\%$ of total RNA:**
  Synthesized in the nucleus by DNA, r-RNA is metabolically stable and associates with proteins to build **ribosomes**. It forms the **site for protein synthesis** and helps **m-RNA bind to the ribosomes** during translation.
- **m-RNA (Messenger RNA)   about $15\%$ of total RNA:**
  Produced by DNA, m-RNA acts as the courier. It **carries the genetic message (code) from DNA in the nucleus to the ribosomes** in the cytoplasm where proteins are synthesized.
- **t-RNA (Transfer RNA)   about $5\%$ of total RNA:**
  Also known as **soluble RNA**, t-RNA is synthesized in the nucleus by DNA and has a very short life. There are **20 different kinds** of t-RNA, each specific for a particular amino acid. Its function is to **transfer amino acids** from different parts of the cytoplasm to the ribosomes during protein synthesis.

| RNA Type | Share of Total RNA | Other Name / Stability | Primary Function |
| :--- | :--- | :--- | :--- |
| **r-RNA** (Ribosomal) | $\sim 80\%$ | Metabolically stable | Forms ribosomes (site of protein synthesis); helps m-RNA bind to ribosomes |
| **m-RNA** (Messenger) | $\sim 15\%$ | Single-stranded | Carries genetic code from DNA to ribosomes |
| **t-RNA** (Transfer) | $\sim 5\%$ | Soluble RNA; very short life ($20$ types) | Transfers specific amino acids from cytoplasm to ribosomes |

---

## DNA vs. RNA: Comparative Summary

Although both DNA and RNA are polynucleotides, they differ sharply in location, structure, stability, and biological role.

![Comparison of single-stranded RNA with uracil and double-stranded DNA with thymine](assets/dna-vs-rna-comparison.webp)
*Figure: Structural comparison of single-stranded RNA (with uracil) and double-stranded DNA (with thymine).*

| Feature | DNA | RNA |
| :--- | :--- | :--- |
| **Primary Location** | Usually inside the nucleus and some cell organelles | Very little inside the nucleus; mostly found in the cytoplasm |
| **Role as Genetic Material** | Always the genetic material | Not the genetic material, except in certain viruses (e.g., **Reovirus**) |
| **Strandedness** | Double-stranded (exception: some viruses like $\phi\times 174$) | Single-stranded (exception: **Reovirus**, where it is double-stranded) |
| **Number of Nucleotides** | Over a million nucleotides | $70$–$1200$ nucleotides, depending on the type |
| **Types** | Two types: intra-nuclear and extra-nuclear | At least three types: m-RNA, r-RNA, and t-RNA |
| **Pentose Sugar** | $2$-Deoxyribose | Ribose |
| **Pyrimidine Bases** | Cytosine ($\text{C}$) and **Thymine ($\text{T}$)** | Cytosine ($\text{C}$) and **Uracil ($\text{U}$)** |
| **Self-Replication** | Replicates to form new DNA molecules | Cannot normally replicate itself |
| **Information Flow** | Transcribes genetic information to RNA | Translates the transcribed message to form polypeptides |
| **Cellular Control** | Controls metabolism and genetics, including variations | Only controls metabolism under instruction from DNA |
| **Purine–Pyrimidine Ratio** | Purines and pyrimidines are in equal number ($\text{A}+\text{G} = \text{T}+\text{C}$) | No proportionality between purines and pyrimidines |

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Nucleotide Composition** | $\text{Nucleotide} = \text{Sugar} + \text{Base} + \text{Phosphate}$ | Monomeric unit (phosphoric ester of nucleoside) |
| **Chargaff's Purine–Pyrimidine Balance** | $\text{A} + \text{G} = \text{T} + \text{C}$ | Equal molar amounts in double-stranded DNA |
| **Chargaff's Complementary Ratios** | $\frac{\text{A}}{\text{T}} = 1, \quad \frac{\text{G}}{\text{C}} = 1$ | $\text{A}$ pairs with $\text{T}$; $\text{G}$ pairs with $\text{C}$ |
| **Species Base Ratio** | $\frac{\text{A} + \text{T}}{\text{G} + \text{C}} = \text{constant}$ | Characteristic constant for a given species |
| **Total Hydrogen Bonds (dsDNA)** | $\text{H-bonds} = 2(\text{A-T pairs}) + 3(\text{G-C pairs})$ | $2$ H-bonds in $\text{A}=\text{T}$; $3$ H-bonds in $\text{G}\equiv\text{C}$ |
| **B-DNA Helix Length** | $L = N_{\text{bp}} \times 3.4\text{ \AA}$ | $3.4\text{ \AA}$ spacing per base pair; $10\text{ bp}$ per turn ($34\text{ \AA}$) |

---

## Common Mistakes and JEE Traps

- **Trap 1: Confusing Nucleoside and Nucleotide**
  - *Wrong:* Thinking a nucleoside contains a phosphate group.
  - *Right:* $\text{Nucleoside} = \text{Sugar} + \text{Base}$ (no phosphate). Adding phosphate gives a **nucleotide** ($\text{Nucleoside} + \text{Phosphate}$).
- **Trap 2: Applying Chargaff's Rule to RNA**
  - *Wrong:* Assuming $\text{A} + \text{G} = \text{U} + \text{C}$ or $\text{A} = \text{U}$ in single-stranded RNA.
  - *Right:* Because RNA is normally single-stranded, there is **no proportionality** between purine and pyrimidine bases.
- **Trap 3: Swapping Thymine and Uracil, or Deoxyribose and Ribose**
  - *Wrong:* Pairing Adenine with Uracil in DNA, or thinking deoxyribose lacks oxygen at $C_3$.
  - *Right:* DNA has **Thymine** and **2-deoxyribose** (missing one oxygen at **$C_2$**); RNA has **Uracil** and **ribose**.
- **Trap 4: Assuming All Viruses Have Single-Stranded RNA or Double-Stranded DNA**
  - *Wrong:* Treating strandedness as absolute with no exceptions.
  - *Right:* **Reovirus** is a double-stranded RNA virus where RNA serves as the genetic material, while $\phi\times 174$ is an exception among DNA viruses with single-stranded DNA.

---

## Quick Check (Try It Yourself)

**Question 1:** Which component is directly responsible for the acidic nature of nucleic acids, and at which carbon positions of the pentose sugar does it form a phosphodiester bond between adjacent nucleotides?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **Phosphoric acid** is responsible for the acidic nature of nucleic acids, and it forms a **$3'$–$5'$ phosphodiester bond** between the $5'$ carbon of the sugar of one nucleotide and the $3'$ carbon of the sugar of the next nucleotide.

</details>

**Question 2:** In a double-stranded B-DNA molecule, $18\%$ of the bases are adenine ($\text{A}$). What percentage of the bases are cytosine ($\text{C}$)?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** **$32\%$**

By Chargaff's rule, $\%\text{T} = \%\text{A} = 18\%$, so $\%\text{A} + \%\text{T} = 36\%$. The remaining $100\% - 36\% = 64\%$ is split equally between $\text{G}$ and $\text{C}$ ($\text{G} = \text{C}$):

$$
\%\text{C} = \frac{64\%}{2} = 32\%
$$

</details>

**Question 3:** Why are there $20$ different kinds of t-RNA in a cell, and roughly what percentage of total cellular RNA do they make up?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** There are **$20$ different kinds of t-RNA** because each type has specificity for carrying a **particular amino acid** from the cytoplasm to the ribosomes during protein synthesis. t-RNA makes up about **$5\%$** of total cellular RNA.

</details>

