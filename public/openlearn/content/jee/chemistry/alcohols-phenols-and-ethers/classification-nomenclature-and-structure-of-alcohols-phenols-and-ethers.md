# Classification, Nomenclature and Structure of Alcohols, Phenols and Ethers

## Introduction

Oxygen-containing organic compounds shape everyday life from the ethanol in hand sanitizers and the paracetamol or aspirin in a medicine cabinet, to the ethers used as solvents in laboratories. Although **alcohols**, **phenols**, and **ethers** all feature an oxygen atom bonded to carbon, a small change in *what* that oxygen is attached to dramatically changes how the molecule behaves, its shape, and its bond angles.

Think of the oxygen atom like a central hub with two connection ports and two lone pairs of electrons. If one port connects to a regular saturated carbon ($sp^3$) and the other to a hydrogen, you get an **alcohol**. If that carbon is part of an aromatic benzene ring ($sp^2$), you get a **phenol**. If both ports connect to alkyl carbon groups, you get an **ether**.

Before diving in, you only need two basic ideas from general organic chemistry:
- **Hybridization** ($sp^3$ tetrahedral vs. $sp^2$ trigonal planar carbon).
- **Lone pair repulsion** and **resonance** (conjugation of lone pairs with $\pi$ electrons).

---

## Aliphatic vs. Aromatic Hydroxy Derivatives

Organic hydroxy derivatives contain one or more $-\mathrm{OH}$ (hydroxyl) groups. Depending on the hybridization and nature of the carbon atom directly bonded to the $-\mathrm{OH}$ group, they are divided into two main families:

1. **Aliphatic hydroxy derivatives (Alcohols):** Compounds in which the $-\mathrm{OH}$ group is directly attached to an **$sp^3$ hybridized carbon** atom.
2. **Aromatic hydroxy derivatives (Phenols):** Compounds in which the $-\mathrm{OH}$ group is directly attached to an **$sp^2$ hybridized carbon** atom of a benzene ring.

```mermaid
flowchart TD
    A["Hydroxy Derivatives (-OH)"] --> B["Aliphatic: -OH on sp3 C (Alcohols)"]
    A --> C["Aromatic: -OH on sp2 C of Benzene Ring (Phenols)"]
    B --> D["By Number of -OH Groups"]
    B --> E["By Nature of Carbon (1°, 2°, 3°)"]
    D --> D1["Monohydric (1 -OH): Ethanol"]
    D --> D2["Dihydric (2 -OH): Glycol"]
    D --> D3["Trihydric (3 -OH): Glycerol"]
    D --> D4["Polyhydric (n -OH): Sorbitol"]
    E --> E1["Primary (1°): CH3CH2-OH"]
    E --> E2["Secondary (2°): (CH3)2CH-OH"]
    E --> E3["Tertiary (3°): (CH3)3C-OH"]
```

---

## Classification of Alcohols

Alcohols can be classified in two complementary ways: by **how many $-\mathrm{OH}$ groups** they carry, and by **how many carbons are attached** to the carbon bearing the $-\mathrm{OH}$ group.

### Classification by Number of $-\mathrm{OH}$ Groups

Adding more $-\mathrm{OH}$ groups increases a molecule's ability to form hydrogen bonds. Alcohols are grouped by their $-\mathrm{OH}$ count as follows:

| Class | Number of $-\mathrm{OH}$ Groups | Formula | Common Example |
| :--- | :--- | :--- | :--- |
| Monohydric | One $-\mathrm{OH}$ | $\mathrm{CH_3CH_2-OH}$ | Ethanol |
| Dihydric | Two $-\mathrm{OH}$ | $\mathrm{HO-CH_2-CH_2-OH}$ | Glycol |
| Trihydric | Three $-\mathrm{OH}$ | $\mathrm{HO-CH_2-CH(OH)-CH_2-OH}$ | Glycerol |
| Polyhydric | Many ($n$) $-\mathrm{OH}$ | $\mathrm{HO-CH_2-(CHOH)_4-CH_2-OH}$ | Sorbitol |

### Classification by Nature of Carbon ($1^\circ$, $2^\circ$, $3^\circ$)

To classify a monohydric alcohol as primary, secondary, or tertiary, look directly at the **carbon atom attached to the $-\mathrm{OH}$ group** (the $\alpha$-carbon) and count how many other carbon atoms are bonded to it:

![Diagram showing how to identify primary, secondary, and tertiary alcohols](assets/alcohol-classification.webp)
*Figure: Identifying primary (1°), secondary (2°), and tertiary (3°) alcohols by counting the carbon groups attached to the carbon bearing the -OH group.*

- **Primary ($1^\circ$) alcohol:** The carbon bearing $-\mathrm{OH}$ is attached to **one** other carbon atom (or none, in methanol). Example: $\mathrm{CH_3CH_2-OH}$.
- **Secondary ($2^\circ$) alcohol:** The carbon bearing $-\mathrm{OH}$ is attached to **two** other carbon atoms. Example: $\mathrm{(CH_3)_2CH-OH}$.
- **Tertiary ($3^\circ$) alcohol:** The carbon bearing $-\mathrm{OH}$ is attached to **three** other carbon atoms. Example: $\mathrm{(CH_3)_3C-OH}$.

---

## Structure of Alcohols

### Structure of Alcohols

Alcohols are **bent molecules** around the oxygen atom. Both the carbon atom linked to the oxygen of the $-\mathrm{OH}$ group and the central oxygen atom itself are in the **$sp^3$ state of hybridization**.

To understand why the molecule is bent and why the bond angle is slightly compressed, trace the orbitals of the oxygen atom:
- Ground-state valence configuration of oxygen involves $2s^2$, $2p_x^2$, $2p_y^1$, and $2p_z^1$ orbitals, which hybridize to form **four $sp^3$ hybrid orbitals**.
- Out of these four $sp^3$ orbitals, **two contain two electrons each** (non-bonding lone pairs that do not take part in bonding).
- The remaining **two half-filled $sp^3$ orbitals** (containing one electron each) form two $\sigma$ bonds: one overlaps with the $1s$ orbital of the $\mathrm{H}$ atom ($\mathrm{O-H}$ $\sigma$ bond), and the other overlaps with an $sp^3$ hybrid orbital of the $\mathrm{C}$ atom ($\mathrm{O-C}$ $\sigma$ bond).

In an ideal tetrahedron, the bond angle is $109^\circ 28'$ (about $109.5^\circ$). However, because the two non-bonding lone pairs on oxygen repel the bonding electron pairs more strongly than bonding pairs repel each other (the **lone pair effect**), the $\mathrm{C-O-H}$ bond angle in methanol ($\mathrm{CH_3OH}$) is compressed to **$108.5^\circ$**.

---

## Ethers: Classification, Nomenclature, and Structure

### Definition and Classification of Ethers

**Ethers** have the general structure $\mathrm{R-O-R}$ (dialkyl ethers) and share the general molecular formula:

$$
\mathrm{C_nH_{2n+2}O}
$$

You can view an ether in two ways:
- As a **monoalkyl derivative of an alcohol** ($\mathrm{R-OH}$), where the acidic hydrogen is replaced by an alkyl group ($-\mathrm{H} \to +\mathrm{R}$).
- As a **dialkyl derivative of water** ($\mathrm{H-O-H}$), where both hydrogens are replaced by alkyl groups ($-2\mathrm{H} \to +2\mathrm{R}$).

Ethers are classified into two categories based on the two groups attached to oxygen:

1. **Simple or symmetrical ether ($\mathrm{R-O-R}$):** Both alkyl groups attached to the oxygen atom are identical.
2. **Mixed or unsymmetrical ether ($\mathrm{R-O-R'}$):** The two alkyl groups attached to the oxygen atom are different.

### Nomenclature of Ethers

An unsymmetrical ether such as $\mathrm{CH_3-O-CH_2CH_3}$ can be named in three standard ways:
- **IUPAC name (alkoxy alkane):** **Methoxy ethane** (the smaller alkyl group with oxygen forms the *alkoxy* substituent, and the larger chain is the parent *alkane*).
- **Common name (dialkyl ether):** **Ethyl methyl ether** (the two alkyl groups are listed alphabetically, followed by *ether*).
- **Replacement (oxa) name:** **2-oxa butane** (treating the oxygen as a heteroatom replacing carbon-2 in a four-carbon butane chain).

### Structure and Polarity of Ethers

Just like alcohols, the oxygen atom in an ether is **$sp^3$ hybridized** with two $\sigma$ bonds ($\mathrm{C-O}$) and two lone pairs of electrons. Because of lone pair–bond pair repulsion on the oxygen atom, ether molecules have a **bent structure**.

![Diagram illustrating the bent C-O-C bond angle in an ether molecule](assets/ether-bond-angle.webp)
*Figure: Bent geometry around the sp3 oxygen atom in an ether, widened by alkyl group repulsion.*

However, notice a key difference in bond angle:
- In water ($\mathrm{H-O-H}$), the bond angle is **$105^\circ$**.
- In ethers ($\mathrm{R-O-R}$), the $\mathrm{C-O-C}$ bond angle opens up to **$110^\circ$**.

Why is $110^\circ$ larger than $105^\circ$ (and even slightly larger than the $109.5^\circ$ tetrahedral angle)? The two **bulky alkyl groups** ($\mathrm{R}$) repel each other sterically, pushing the two $\mathrm{C-O}$ bonds farther apart.

Because the ether molecule is bent, the two $\mathrm{C-O}$ bond dipoles do not cancel each other out. As a result, ethers possess a **net dipole moment** and are **polar molecules**.

---

## Phenols: Nomenclature, Structure, and Important Derivatives

### Phenols and Their Nomenclature

**Phenols** are aromatic hydroxy compounds in which the $-\mathrm{OH}$ group is bonded directly to an $sp^2$ hybridized carbon of a benzene ring.
- The simplest monohydroxy benzene is called **phenol**, which is also its accepted **IUPAC name**. Historically and commonly, phenol is also known as **carbolic acid**.
- Methyl-substituted phenols are commonly called **cresols**.
- Dihydroxy derivatives of benzene are called **benzene diols**.

Below is the complete reference table of important phenolic compounds with their common and IUPAC names:

| Compound / Substitution on Benzene Ring | Common Name | IUPAC Name |
| :--- | :--- | :--- |
| Monohydroxy benzene ($-\mathrm{OH}$ at C-1) | Phenol | Phenol |
| $-\mathrm{OH}$ at C-1, $-\mathrm{CH_3}$ at C-2 | o-cresol | 2-methyl phenol |
| $-\mathrm{OH}$ at C-1, $-\mathrm{CH_3}$ at C-3 | m-cresol | 3-methyl phenol |
| $-\mathrm{OH}$ at C-1, $-\mathrm{CH_3}$ at C-4 | p-cresol | 4-methyl phenol |
| Two $-\mathrm{OH}$ groups at C-1, C-2 | Catechol | Benzene-1,2-diol |
| Two $-\mathrm{OH}$ groups at C-1, C-3 | Resorcinol | Benzene-1,3-diol |
| Two $-\mathrm{OH}$ groups at C-1, C-4 | Hydroquinol | Benzene-1,4-diol |
| Three $-\mathrm{OH}$ groups at C-1, C-2, C-3 | Pyrogallol | Benzene-1,2,3-triol |
| Three $-\mathrm{OH}$ groups at C-1, C-3, C-5 | Phloroglucinol | Benzene-1,3,5-triol |
| $-\mathrm{OH}$ at C-1, two $-\mathrm{CH_3}$ at C-2, C-6 |   | 2,6-dimethyl phenol |

### Structure of Phenols

In phenols, the $-\mathrm{OH}$ group is attached directly to an **$sp^2$ hybridized carbon** of the aromatic ring. Two structural measurements stand out:
- **$\mathrm{C-O-H}$ bond angle:** **$109^\circ$**.
- **$\mathrm{C-O}$ bond length:** **$136\text{ pm}$**, which is slightly shorter than the $\mathrm{C-O}$ bond in methanol.

Why is the $\mathrm{C-O}$ bond in phenol shorter? The unshared electron pair on oxygen undergoes **conjugation (resonance)** with the $\pi$ electrons of the aromatic benzene ring. This delocalization gives the $\mathrm{C-O}$ bond **partial double bond character**, pulling the carbon and oxygen atoms closer together.

### Structures of Aspirin and Paracetamol

Two widely used pharmaceutical compounds are structurally related to phenolic derivatives:
- **Aspirin (acetyl salicylic acid):** A benzene ring with a carboxylic acid group ($-\mathrm{COOH}$) and an esterified phenolic group ($-\mathrm{OCOCH_3}$) at adjacent (1,2 / ortho) positions.
- **Paracetamol:** A benzene ring with a phenolic $-\mathrm{OH}$ group and an amide group ($-\mathrm{NHCOCH_3}$) at opposite (1,4 / para) positions.

---

## Worked Examples

### Example 1: Classifying Alcohols as Primary ($1^\circ$), Secondary ($2^\circ$), or Tertiary ($3^\circ$)

Classify the following six alcohols as primary, secondary, or tertiary:
1. $\mathrm{CH_3-C(CH_3)_2-CH_2-OH}$
2. $\mathrm{H_2C=CH-CH_2-OH}$
3. $\mathrm{CH_3-CH_2-CH_2-OH}$
4. A cyclic/branched alcohol containing a $-\mathrm{CH(OH)}-$ unit bonded to two carbon groups
5. $\mathrm{-CH_2-CH(OH)-CH_3}$ (an alcohol where the $-\mathrm{OH}$ group is on a $-\mathrm{CH}-$ carbon attached to a $-\mathrm{CH_2}-$ and a $-\mathrm{CH_3}$)
6. $\mathrm{CH_2=CH-C(CH_3)(OH)-CH_3}$

**Idea / Strategy:** Ignore everything far away in the molecule and inspect *only* the carbon atom directly bonded to the $-\mathrm{OH}$ group. Count how many carbon atoms are directly attached to that specific carbon: $1 \to 1^\circ$, $2 \to 2^\circ$, $3 \to 3^\circ$.

**Step-by-step classification:**
1. **$\mathrm{CH_3-C(CH_3)_2-CH_2-OH}$:** The $-\mathrm{OH}$ is attached to the $-\mathrm{CH_2}-$ carbon, which is bonded to only **one** other carbon (the quaternary carbon next to it). Therefore, it is a **primary ($1^\circ$) alcohol**.
2. **$\mathrm{H_2C=CH-CH_2-OH}$:** The $-\mathrm{OH}$ is attached to the $-\mathrm{CH_2}-$ carbon, which is bonded to only **one** carbon (the $=\mathrm{CH}-$ carbon). Therefore, it is a **primary ($1^\circ$) alcohol**.
3. **$\mathrm{CH_3-CH_2-CH_2-OH}$:** The $-\mathrm{OH}$ is attached to the terminal $-\mathrm{CH_2}-$ carbon, which is bonded to **one** carbon. Therefore, it is a **primary ($1^\circ$) alcohol**.
4. **$\mathrm{-CH(OH)-}$ bonded to two carbons:** The carbon bearing $-\mathrm{OH}$ is bonded to **two** other carbon atoms. Therefore, it is a **secondary ($2^\circ$) alcohol**.
5. **$\mathrm{-CH_2-CH(OH)-CH_3}$:** The carbon bearing $-\mathrm{OH}$ is bonded to **two** carbon atoms (the $-\mathrm{CH_2}-$ group and the $-\mathrm{CH_3}$ group). Therefore, it is a **secondary ($2^\circ$) alcohol**.
6. **$\mathrm{CH_2=CH-C(CH_3)(OH)-CH_3}$:** The carbon bearing $-\mathrm{OH}$ is bonded to **three** carbon atoms (one $=\mathrm{CH}-$ carbon and two $-\mathrm{CH_3}$ carbons). Therefore, it is a **tertiary ($3^\circ$) alcohol**.

### Example 2: Classifying and Naming an Ether

Consider the compound $\mathrm{CH_3-O-CH_2CH_3}$. Classify it as symmetrical or unsymmetrical, and give its IUPAC, common, and oxa names.

**Idea / Strategy:** Compare the two alkyl groups on either side of the oxygen atom to classify the ether, then apply alkoxy-alkane, dialkyl-ether, and oxa-alkane naming rules.

**Step-by-step solution:**
1. **Classification:** On the left of $-\mathrm{O}-$ is a methyl group ($-\mathrm{CH_3}$); on the right is an ethyl group ($-\mathrm{CH_2CH_3}$). Since the two alkyl groups are different ($\mathrm{R} \neq \mathrm{R'}$), it is a **mixed (unsymmetrical) ether**.
2. **IUPAC name:** The smaller group ($-\mathrm{CH_3}$) with oxygen forms the **methoxy** group, and the larger two-carbon chain forms **ethane**. Thus, the IUPAC name is **methoxy ethane**.
3. **Common name:** Listing the two alkyl groups alphabetically gives **ethyl methyl ether**.
4. **Oxa name:** Counting the oxygen atom as position 2 in a 4-atom chain ($\mathrm{C_1-O_2-C_3-C_4}$) gives **2-oxa butane**.

### Example 3: Comparing Bond Angles Around Oxygen

Arrange $\mathrm{H_2O}$, $\mathrm{CH_3OH}$, and $\mathrm{R-O-R}$ in order of increasing bond angle around the oxygen atom, and explain why.

**Idea / Strategy:** All three molecules have $sp^3$ hybridized oxygen with two lone pairs, so differences in bond angle come from the competition between lone-pair compression and steric repulsion between the attached groups.

**Step-by-step solution:**
1. In **$\mathrm{H_2O}$**, two small $\mathrm{H}$ atoms are attached to oxygen. Lone pair–lone pair and lone pair–bond pair repulsions compress the $\mathrm{H-O-H}$ angle to **$105^\circ$**.
2. In **$\mathrm{CH_3OH}$**, one $\mathrm{H}$ is replaced by a larger $-\mathrm{CH_3}$ group, reducing compression slightly and giving a $\mathrm{C-O-H}$ angle of **$108.5^\circ$**.
3. In **$\mathrm{R-O-R}$** (ethers), two bulky alkyl groups repel each other sterically, widening the $\mathrm{C-O-C}$ angle to **$110^\circ$**.
4. **Increasing order:** $\mathrm{H_2O}\ (105^\circ) < \mathrm{CH_3OH}\ (108.5^\circ) < \mathrm{R-O-R}\ (110^\circ)$.

---

## Quick Formula Summary

| Quantity / Feature | Formula / Value | Meaning / Units |
| :--- | :--- | :--- |
| General formula of ethers | $\mathrm{C_nH_{2n+2}O}$ | Saturated acyclic dialkyl ethers |
| $\mathrm{C-O-H}$ bond angle in $\mathrm{CH_3OH}$ | $108.5^\circ$ | Compressed from $109^\circ 28'$ by lone pairs on $sp^3$ $\mathrm{O}$ |
| $\mathrm{C-O-C}$ bond angle in ethers | $110^\circ$ | Larger than $105^\circ$ in $\mathrm{H_2O}$ due to bulky alkyl repulsion |
| $\mathrm{C-O-H}$ bond angle in phenol | $109^\circ$ | $-\mathrm{OH}$ attached to $sp^2$ ring carbon |
| $\mathrm{C-O}$ bond length in phenol | $136\text{ pm}$ | Shorter than methanol due to partial double bond character |

---

## Common Mistakes and JEE Traps

1. **Confusing the degree of a substituent carbon with the degree of the alcohol:**
   - *Wrong:* Calling $\mathrm{(CH_3)_3C-CH_2-OH}$ a tertiary alcohol because it contains a $3^\circ$/quaternary carbon.
   - *Right:* Look *only* at the carbon directly bonded to $-\mathrm{OH}$. In $\mathrm{(CH_3)_3C-CH_2-OH}$, that carbon is $-\mathrm{CH_2}-$, bonded to only one carbon, so it is a **primary ($1^\circ$) alcohol**.
2. **Assuming phenols and aromatic-ring-substituted alcohols are the same:**
   - *Wrong:* Calling any hydroxy compound with a benzene ring a phenol.
   - *Right:* Only compounds where $-\mathrm{OH}$ is attached **directly to an $sp^2$ carbon of the benzene ring** are phenols. If $-\mathrm{OH}$ is attached to an $sp^3$ carbon side chain, it is an alcohol.
3. **Mixing up catechol, resorcinol, and hydroquinol:**
   - *Wrong:* Guessing the positions of the two $-\mathrm{OH}$ groups on the benzene ring.
   - *Right:* Remember the 1,2 / 1,3 / 1,4 order: **Catechol** is benzene-1,2-diol, **Resorcinol** is benzene-1,3-diol, and **Hydroquinol** is benzene-1,4-diol.
4. **Thinking ethers are non-polar because oxygen is in the middle:**
   - *Wrong:* Treating $\mathrm{R-O-R}$ as linear ($\mathrm{C-O-C} = 180^\circ$) with zero dipole moment.
   - *Right:* Ethers are **bent** ($110^\circ$) due to two lone pairs on $sp^3$ oxygen, so their bond dipoles do not cancel and ethers are **polar**.

---

## Quick Check (Try It Yourself)

1. Identify the hybridization of the carbon atom directly bonded to the $-\mathrm{OH}$ group in (a) ethanol and (b) phenol, and state which has the shorter $\mathrm{C-O}$ bond.

<details>
<summary>Show Answer & Explanation</summary>

- In **ethanol** ($\mathrm{CH_3CH_2-OH}$), the $-\mathrm{OH}$ group is attached to an **$sp^3$ hybridized** carbon.
- In **phenol** ($\mathrm{C_6H_5-OH}$), the $-\mathrm{OH}$ group is attached to an **$sp^2$ hybridized** carbon of the benzene ring.
- **Phenol** has the shorter $\mathrm{C-O}$ bond ($136\text{ pm}$), because conjugation of the oxygen lone pair with the aromatic ring gives the $\mathrm{C-O}$ bond partial double bond character.

</details>

2. Give the IUPAC names of **cresol** (meta-isomer), **pyrogallol**, and **phloroglucinol**.

<details>
<summary>Show Answer & Explanation</summary>

- **m-cresol:** **3-methyl phenol**
- **Pyrogallol:** **Benzene-1,2,3-triol**
- **Phloroglucinol:** **Benzene-1,3,5-triol**

</details>

3. Why is the $\mathrm{C-O-C}$ bond angle in an ether ($110^\circ$) greater than the $\mathrm{H-O-H}$ bond angle in water ($105^\circ$)?

<details>
<summary>Show Answer & Explanation</summary>

Both water and ethers have $sp^3$ hybridized oxygen with two lone pairs. In ethers, the two **bulky alkyl groups** ($\mathrm{R}$) experience steric repulsion with each other, pushing the $\mathrm{C-O}$ bonds farther apart and widening the bond angle from $105^\circ$ (in water) to **$110^\circ$**.

</details>

