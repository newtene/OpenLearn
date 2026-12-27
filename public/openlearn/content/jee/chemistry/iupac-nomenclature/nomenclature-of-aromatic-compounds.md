# IUPAC Nomenclature of Aromatic Compounds

## Introduction

Have you ever wondered why everyday chemical labels from **oil of mirbane** (nitrobenzene) to **salicylaldehyde** and **anisole** have both a familiar common name and a systematic chemical name? In organic chemistry, aromatic compounds form a massive family of cyclic molecules built around benzene rings. Without a universal naming system, the same molecule could be called by two or three different traditional names depending on where it was discovered or manufactured.

Think of IUPAC nomenclature like a postal address system for molecules. Every house has a street name (the parent ring or chain) and a house number (the locant, such as 1, 2, 3, or 4), so anyone in the world can locate the exact structure from its name alone, and every structure has one unambiguous IUPAC name.

**Prerequisites:** Before starting this lesson, you should be comfortable with the five-part IUPAC naming framework (word root, primary suffix, secondary suffix, primary prefix, and secondary prefix), basic functional group suffixes (such as `-ol`, `-al`, `-one`, `-oic acid`, `-amide`, `-nitrile`, and `-amine`), and numbering rules for aliphatic chains.

## Structure of Benzene

Aromatic compounds are cyclic compounds that contain one or more benzene-type rings. **Benzene** ($\text{C}_6\text{H}_6$) is the simplest hydrocarbon of the aromatic series.

![Two-dimensional structural representations of the planar six-carbon benzene ring](assets/benzene-structure-svg.webp)
*Figure: Structural representations of benzene showing its planar six-carbon ring with alternating double bonds.*

It consists of a **planar cyclic ring of six carbon atoms** ($\text{CH}$ units) with **three double bonds in alternate positions**. The six ring carbons are numbered $1$ through $6$ around the ring.

When a benzene ring acts as a substituent attached to another chain or group, it is called a **phenyl** group ($\text{C}_6\text{H}_5\text{–}$). Closely related aryl and side-chain radicals include:
- **Benzyl** ($\text{C}_6\text{H}_5\text{CH}_2\text{–}$)
- **Benzal** ($\text{C}_6\text{H}_5\text{CH}=$)
- **Benzo** ($\text{C}_6\text{H}_5\text{C}\equiv$)
- **Tolyl** ($\text{CH}_3\text{C}_6\text{H}_4\text{–}$), which comes in three isomers depending on the position of the $-\text{CH}_3$ group relative to the point of attachment: **2-tolyl** ($o$-tolyl), **3-tolyl** ($m$-tolyl), and **4-tolyl** ($p$-tolyl).

## Nuclear-Substituted vs. Side-Chain-Substituted Compounds

Before naming any substituted benzene derivative, you must first check **where** the functional group is attached. Aromatic compounds fall into two structural categories:

```mermaid
flowchart TD
    A["Inspect the Aromatic Compound"] --> B{"Where is the functional group?"}
    B -->|"Directly attached to the benzene ring"| C["Nuclear-Substituted Compound"]
    B -->|"Present in an aliphatic side chain"| D["Side-Chain-Substituted Compound"]
    C --> E["Name as a derivative of benzene (or IUPAC-adopted common name)"]
    D --> F["Name as a phenyl derivative of the aliphatic compound"]
```

### Nuclear-Substituted Compounds

In nuclear-substituted compounds, the functional group is **directly attached to the benzene ring**. In the IUPAC system, these are named as derivatives of benzene, and many of their common names (such as phenol, benzaldehyde, aniline, and benzoic acid) have been officially adopted by IUPAC.

### Ortho, Meta, and Para Prefixes

For **disubstituted benzenes** (rings carrying two substituents), the relative positions of the two groups are indicated either by numbers or by special letter prefixes:

![Benzene ring showing ortho, meta, and para positions relative to substituent X](content/jee/chemistry/aromatic-compounds/assets/benzene-omp.webp)
*Figure: Relative positions on a benzene ring: ortho (1,2), meta (1,3), and para (1,4) with respect to substituent X.*

| Position Numbers | Prefix | Short Form | Meaning |
| :--- | :--- | :--- | :--- |
| $1,2$ | **ortho** | $o\text{–}$ | Substituents are on adjacent carbons |
| $1,3$ | **meta** | $m\text{–}$ | Substituents are separated by one ring carbon |
| $1,4$ | **para** | $p\text{–}$ | Substituents are on opposite carbons of the ring |

For example, in halogen derivatives:
- A single $-\text{Cl}$ on benzene is **chlorobenzene**.
- Two $-\text{Cl}$ groups at positions $1$ and $2$ form **1,2-dichlorobenzene** (or **$o$-dichlorobenzene**).
- Two $-\text{Cl}$ groups at positions $1$ and $4$ form **1,4-dichlorobenzene** (or **$p$-dichlorobenzene**).

### Side-Chain-Substituted Compounds

In side-chain-substituted compounds, the functional group is located **in the side chain** attached to the benzene ring rather than directly on the ring. In the IUPAC system, these are named as **phenyl derivatives of the corresponding aliphatic compounds**. The aliphatic chain containing the functional group becomes the parent chain, and the benzene ring is treated as a `phenyl` substituent.

Notice how the numbering works: if the phenyl ring itself is further substituted, the ring carbon directly attached to the parent chain is numbered $1$ so that the ring substituent gets the lowest possible number.

## Systematic Nomenclature Across Functional Group Classes

Let us now walk through every major class of aromatic compounds, comparing the systematic IUPAC name with the common (or IUPAC-adopted) name.

### Phenols and Dihydric Phenols

Nuclear hydroxy derivatives where $-\text{OH}$ is attached directly to the benzene ring are called **phenols**.

- **Monohydric phenols:**
  - $\text{C}_6\text{H}_5\text{OH}$: **Hydroxybenzene** (IUPAC-adopted common name: **phenol**).
  - $-\text{OH}$ at C1 and $-\text{CH}_3$ at C4: **4-methylphenol** (common name: **$p$-cresol**). Similarly, $1,2$ and $1,3$ isomers are $o$-cresol and $m$-cresol.

- **Dihydric phenols (diols):** When two $-\text{OH}$ groups are attached directly to the benzene ring, they are named as `benzene-x,y-diol`:

| Structure | IUPAC Name | Common Name |
| :--- | :--- | :--- |
| Two $-\text{OH}$ groups at $1,2$ | **Benzene-1,2-diol** | **Catechol** |
| Two $-\text{OH}$ groups at $1,3$ | **Benzene-1,3-diol** | **Resorcinol** |
| Two $-\text{OH}$ groups at $1,4$ | **Benzene-1,4-diol** | **Quinol** |

### Aromatic Alcohols

Side-chain-substituted hydroxy derivatives where $-\text{OH}$ is attached to an aliphatic side chain are called **aromatic alcohols**. They are named as phenyl-substituted alkanols:

- $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$: **Phenylmethanol** (common name: **benzyl alcohol**). Here, the 1-carbon chain (`methanol`) carries a phenyl group.
- $\text{C}_6\text{H}_5\text{CH(OH)CH}_3$: **1-phenylethanol** (common name: **$\alpha$-phenylethyl alcohol**). Numbering the two-carbon chain from the $-\text{OH}$-bearing carbon puts both the $-\text{OH}$ and the phenyl group at C1.

### Aromatic Ethers

In the IUPAC system, ethers ($\text{–OR}$) use the `alkoxy` prefix attached to the parent hydrocarbon. When the $-\text{OR}$ group is attached to benzene:

- $\text{C}_6\text{H}_5\text{–O–CH}_3$: **Methoxybenzene** (common name: **anisole**, also known as methyl phenyl ether).
- $\text{C}_6\text{H}_5\text{–O–C}_6\text{H}_5$: **Phenoxybenzene** (common name: **diphenyl ether**).

### Aldehydes

Aromatic aldehydes can be either nuclear-substituted or side-chain-substituted:

- $\text{C}_6\text{H}_5\text{CHO}$: **Benzaldehyde** (the $-\text{CHO}$ group is directly attached to the ring).
- $2\text{-HO-C}_6\text{H}_4\text{CHO}$: **2-hydroxybenzaldehyde** (common name: **salicylaldehyde**). The $-\text{CHO}$ group takes C1, placing $-\text{OH}$ at C2.
- $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{CHO}$: **3-phenylpropanal** (common name: **$\beta$-phenylpropionaldehyde**). Since $-\text{CHO}$ is on the 3-carbon side chain, the parent is `propanal`, with the phenyl group at C3 (the $\beta$-carbon).

### Ketones

Aromatic ketones contain the carbonyl group ($>\text{C=O}$) bonded to at least one benzene ring and are named as phenyl-substituted alkanones:

- $\text{C}_6\text{H}_5\text{COCH}_3$: **1-phenylethanone** (common name: **acetophenone**). The 2-carbon chain (`ethanone`) has the phenyl ring at C1.
- $\text{C}_6\text{H}_5\text{COC}_6\text{H}_5$: **Diphenylmethanone** (common name: **benzophenone**). The 1-carbon carbonyl (`methanone`) is attached to two phenyl rings.

### Nitro Compounds

The $-\text{NO}_2$ group is always treated as a substituent prefix (`nitro`):

- $\text{C}_6\text{H}_5\text{NO}_2$: **Nitrobenzene** (also known as oil of mirbane).
- $1,3\text{-}(\text{NO}_2)_2\text{C}_6\text{H}_4$: **1,3-dinitrobenzene** (common name: **$m$-dinitrobenzene**).

### Amines

Aromatic amines are divided into **aryl amines** (nuclear-substituted, $-\text{NH}_2$ directly on the ring) and **aryl alkyl amines** (side-chain-substituted, $-\text{NH}_2$ on the side chain):

| Subclass | Formula | IUPAC Name | Common Name |
| :--- | :--- | :--- | :--- |
| Aryl amine | $\text{C}_6\text{H}_5\text{NH}_2$ | **Benzenamine** | **Aniline** |
| Aryl amine | $1,2\text{-}(\text{NH}_2)_2\text{C}_6\text{H}_4$ | **Benzene-1,2-diamine** | **$o$-phenylenediamine** |
| Aryl alkyl amine | $\text{C}_6\text{H}_5\text{CH}_2\text{NH}_2$ | **Phenylmethanamine** | **Benzylamine** |
| Aryl alkyl amine | $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{NH}_2$ | **2-phenylethanamine** | **$\beta$-phenylethylamine** |

### Arenediazonium Salts

Arenediazonium salts contain the $-\text{N}_2^+$ diazonium cation directly attached to the benzene ring, paired with an anion:

- $\text{C}_6\text{H}_5\text{N}_2^+\text{Cl}^-$: **Benzenediazonium chloride**
- $\text{C}_6\text{H}_5\text{N}_2^+\text{HSO}_4^-$: **Benzenediazonium hydrogen sulphate**

### Cyanides and Isocyanides

When $-\text{CN}$ or $-\text{NC}$ is attached directly to the benzene ring:

- $\text{C}_6\text{H}_5\text{CN}$: **Benzonitrile** (common name: **phenyl cyanide**).
- $\text{C}_6\text{H}_5\text{NC}$: **Phenyl isocyanide** (common name: **phenyl carbylamine**).

### Carboxylic Acids, Anhydrides, Esters, and Amides

Carboxylic acids and their derivatives follow clear patterns when attached to a benzene ring:

- **Carboxylic Acids:**
  - $\text{C}_6\text{H}_5\text{COOH}$: **Benzoic acid**.
  - $2\text{-CH}_3\text{-C}_6\text{H}_4\text{COOH}$: **2-methylbenzoic acid** (common name: **$o$-toluic acid**).
  - $1,2\text{-}(\text{COOH})_2\text{C}_6\text{H}_4$: **Benzene-1,2-dicarboxylic acid** (common name: **phthalic acid**).

- **Anhydrides:**
  - $\text{C}_6\text{H}_5\text{–CO–O–CO–C}_6\text{H}_5$: **Benzoic anhydride** (formed conceptually from two molecules of benzoic acid).

- **Esters:**
  - $4\text{-CH}_3\text{-C}_6\text{H}_4\text{–O–CO–CH}_3$: **4-methylphenyl ethanoate**. Here, the group attached to the ester oxygen (`-O-`) is a 4-methylphenyl ring (numbered $1$ at the oxygen attachment, placing $-\text{CH}_3$ at C4), and the acyl part ($\text{CH}_3\text{CO–}$) is `ethanoate`.

- **Amides:**
  - $\text{C}_6\text{H}_5\text{CONH}_2$: **Benzamide**.

---

## Progressive Worked Examples

### Example 1: Naming a Nuclear-Substituted Disubstituted Benzene

Name the compound in which a benzene ring carries a $-\text{COOH}$ group at position $1$ and a $-\text{CH}_3$ group at position $2$.

**Idea / Strategy:** Identify whether the functional group is nuclear or side-chain, choose the parent compound based on the principal functional group, and number the ring to give the lowest locant to the substituent.

**Step 1:** Check the location of the principal functional group ($-\text{COOH}$). It is directly attached to the benzene ring, so this is a **nuclear-substituted** compound.

**Step 2:** A benzene ring with a $-\text{COOH}$ group has the IUPAC-adopted parent name **benzoic acid**, and the carbon bearing $-\text{COOH}$ is assigned position $1$.

**Step 3:** Number around the ring toward the $-\text{CH}_3$ substituent so it receives the lowest locant, which is position $2$ (the **ortho** position).

**Step 4:** Combine the locant, substituent prefix, and parent name: **2-methylbenzoic acid** (common name: **$o$-toluic acid**).

### Example 2: Distinguishing Nuclear vs. Side-Chain Alcohols and Amines

Compare the IUPAC names of $\text{C}_6\text{H}_5\text{OH}$ and $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$, and of $\text{C}_6\text{H}_5\text{NH}_2$ and $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{NH}_2$.

**Idea / Strategy:** Check whether the heteroatom ($-\text{OH}$ or $-\text{NH}_2$) is bonded directly to an $sp^2$ ring carbon (nuclear) or to an aliphatic carbon (side-chain).

**Step 1:** For $\text{C}_6\text{H}_5\text{OH}$, the $-\text{OH}$ group is directly on the ring. It is a **phenol**, named **hydroxybenzene** (phenol).

**Step 2:** For $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$, the $-\text{OH}$ group is on the $-\text{CH}_2\text{–}$ side chain. The 1-carbon aliphatic parent is `methanol`, and the ring is a `phenyl` substituent, giving **phenylmethanol** (common name: **benzyl alcohol**).

**Step 3:** For $\text{C}_6\text{H}_5\text{NH}_2$, the $-\text{NH}_2$ group is directly on the ring. It is an aryl amine named **benzenamine** (common name: **aniline**).

**Step 4:** For $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{NH}_2$, the $-\text{NH}_2$ group is on a 2-carbon side chain (`ethanamine`). Numbering from the carbon attached to $-\text{NH}_2$ (C1) places the phenyl ring at C2, giving **2-phenylethanamine** (common name: **$\beta$-phenylethylamine**).

### Example 3: Naming an Aromatic Ester with a Substituted Ring

Give the systematic IUPAC name for the ester $4\text{-CH}_3\text{-C}_6\text{H}_4\text{–O–CO–CH}_3$.

**Idea / Strategy:** Split the ester at the $\text{C–O}$ single bond into the **alkyl/aryl group attached to oxygen** (named first as a substituent) and the **acyl group** (named second as an `alkanoate`).

**Step 1:** Identify the group attached to the single-bonded oxygen: it is a benzene ring with a methyl group at the para position relative to the oxygen atom.

**Step 2:** Number that ring starting at the carbon attached to the oxygen (C1), which places the methyl group at C4. This substituent is **4-methylphenyl**.

**Step 3:** Identify the acyl part ($\text{CH}_3\text{CO–O–}$). It contains two carbons, so the carboxylate parent is **ethanoate**.

**Step 4:** Put the two parts together: **4-methylphenyl ethanoate**.

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Benzene ring | $\text{C}_6\text{H}_6$ | Planar 6-carbon ring with 3 alternating double bonds |
| Phenyl group | $\text{C}_6\text{H}_5\text{–}$ | Benzene ring acting as a substituent |
| Ortho ($o\text{–}$) | $1,2$-disubstituted | Adjacent positions on the benzene ring |
| Meta ($m\text{–}$) | $1,3$-disubstituted | Positions separated by one ring carbon |
| Para ($p\text{–}$) | $1,4$-disubstituted | Opposite positions on the benzene ring |
| Phenol | $\text{C}_6\text{H}_5\text{OH}$ | Hydroxybenzene (nuclear $-\text{OH}$) |
| Benzyl alcohol | $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$ | Phenylmethanol (side-chain $-\text{OH}$) |
| Anisole | $\text{C}_6\text{H}_5\text{OCH}_3$ | Methoxybenzene (aromatic ether) |
| Aniline | $\text{C}_6\text{H}_5\text{NH}_2$ | Benzenamine (aryl amine) |
| Benzoic acid | $\text{C}_6\text{H}_5\text{COOH}$ | Nuclear carboxylic acid of benzene |

---

## Common Mistakes and JEE Traps

1. **Confusing Phenyl ($\text{C}_6\text{H}_5\text{–}$) with Benzyl ($\text{C}_6\text{H}_5\text{CH}_2\text{–}$):**
   - **Wrong:** Calling $\text{C}_6\text{H}_5\text{CH}_2\text{OH}$ "phenol" or calling $\text{C}_6\text{H}_5\text{NH}_2$ "benzylamine."
   - **Right:** $\text{C}_6\text{H}_5\text{–}$ directly attached to $-\text{OH}$ is **phenol** (hydroxybenzene), whereas $\text{C}_6\text{H}_5\text{CH}_2\text{–}$ attached to $-\text{OH}$ is **benzyl alcohol** (phenylmethanol). Similarly, $\text{C}_6\text{H}_5\text{NH}_2$ is **aniline** (benzenamine), while $\text{C}_6\text{H}_5\text{CH}_2\text{NH}_2$ is **benzylamine** (phenylmethanamine).

2. **Treating Side-Chain Functional Groups as Nuclear Derivatives:**
   - **Wrong:** Naming $\text{C}_6\text{H}_5\text{CH}_2\text{CH}_2\text{CHO}$ as a "benzaldehyde" derivative.
   - **Right:** Because $-\text{CHO}$ is on the aliphatic side chain, the 3-carbon chain is the parent (`propanal`), making it **3-phenylpropanal** ($\beta$-phenylpropionaldehyde).

3. **Mixing Up the Two Parts of an Aromatic Ester:**
   - **Wrong:** Naming $4\text{-CH}_3\text{-C}_6\text{H}_4\text{–O–CO–CH}_3$ as an "ethanoic acid" or "benzoate" ester.
   - **Right:** The group bonded to the single-bonded oxygen is the `4-methylphenyl` substituent, and the $\text{CH}_3\text{CO–}$ acyl portion is `ethanoate`, giving **4-methylphenyl ethanoate**.

4. **Using $\alpha/\beta$ Instead of Locant Numbers in IUPAC Names:**
   - **Wrong:** Writing "$\alpha$-phenylethanol" or "$\beta$-phenylethanamine" as the systematic IUPAC name.
   - **Right:** $\alpha$ and $\beta$ belong to common names ($\alpha$-phenylethyl alcohol, $\beta$-phenylethylamine). In IUPAC nomenclature, always use numbers: **1-phenylethanol** and **2-phenylethanamine**.

---

## Quick Check (Try It Yourself)

1. Write the IUPAC name and common name for the $1,3$-dihydroxy derivative of benzene.

<details>
<summary>Show Answer & Explanation</summary>

The IUPAC name is **benzene-1,3-diol**, and its common name is **resorcinol**. Because both $-\text{OH}$ groups are directly attached to the benzene ring at positions $1$ and $3$ (the meta relationship), the ring is the parent (`benzene`) with the `-1,3-diol` suffix.

</details>

2. Classify $\text{C}_6\text{H}_5\text{COCH}_3$ as nuclear-substituted or side-chain-substituted, and give both its IUPAC name and common name.

<details>
<summary>Show Answer & Explanation</summary>

The carbonyl group ($>\text{C=O}$) is part of a 2-carbon side chain (`ethanone`) attached to the benzene ring, so it is named as a phenyl derivative of the aliphatic ketone: **1-phenylethanone** (common name: **acetophenone**).

</details>

3. What is the difference between **benzonitrile** and **phenyl isocyanide** in terms of the functional group attached to the benzene ring?

<details>
<summary>Show Answer & Explanation</summary>

In **benzonitrile** (phenyl cyanide, $\text{C}_6\text{H}_5\text{CN}$), the carbon atom of the $-\text{CN}$ group is bonded to the benzene ring. In **phenyl isocyanide** (phenyl carbylamine, $\text{C}_6\text{H}_5\text{NC}$), the nitrogen atom of the $-\text{NC}$ group is bonded to the benzene ring.

</details>

