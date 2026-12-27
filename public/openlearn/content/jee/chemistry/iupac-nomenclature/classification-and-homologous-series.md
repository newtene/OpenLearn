## Introduction

Imagine walking into a library with millions of books scattered on the floor. Without a cataloguing system separating fiction from science, and physics from history finding anything would be impossible. Organic chemistry faces the exact same challenge: carbon forms millions of distinct compounds with hydrogen, oxygen, nitrogen, sulfur, and halogens. To make sense of this vast chemical universe, chemists classify organic compounds by the shape of their carbon skeletons and group them into families called homologous series.

If you are learning organic chemistry for the first time, this classification system is your map. Before you can name a molecule using IUPAC rules or predict how it reacts, you need to know whether its carbon atoms form an open chain or a closed ring, whether it contains weaker $\pi$-bonds that make it reactive, and which functional family it belongs to.

**Prerequisites:** You only need a basic idea of covalent single, double, and triple bonds, and how carbon forms four bonds.

---

## Master Classification of Organic Compounds

Every organic compound falls into one of two broad structural categories based on whether its carbon skeleton is open at the ends or looped into a ring:

1. **Open-chain (acyclic or aliphatic) compounds**, where the first and last carbon atoms are not connected to each other.
2. **Closed-chain (cyclic) compounds**, where the first and last carbon atoms are joined together to form one or more rings.

```mermaid
flowchart TD
    A[Organic Compounds] --> B[Open-Chain, Acyclic, or Aliphatic]
    A --> C[Closed-Chain or Cyclic]
    B --> D[Saturated: Alkanes e.g. Propane]
    B --> E[Unsaturated]
    E --> F[Alkenes e.g. Propene]
    E --> G[Alkynes e.g. Ethyne]
    C --> H[Homocyclic]
    C --> I[Heterocyclic]
    H --> J[Alicyclic e.g. Cyclohexane, Cyclobutene]
    H --> K[Aromatic]
    K --> L[Benzenoid e.g. Benzene, Naphthalene]
    K --> M[Non-Benzenoid e.g. 18-Annulene]
    I --> N[Alicyclic e.g. Pentahydropyran]
    I --> O[Aromatic e.g. Pyridine, Furan, Thiophene, Pyrrole]
```

Let us explore each branch of this flowchart in detail, starting with open-chain compounds.

---

## Open-Chain (Acyclic or Aliphatic) Compounds

In **open-chain (aliphatic) compounds**, the first and last carbon atoms are not connected to each other. The carbon skeleton can be a straight, **unbranched** line of atoms, or it can have side chains (**branched**).

For example, consider four- and five-carbon alkanes:

- **Unbranched chain:** $\text{CH}_3-\text{CH}_2-\text{CH}_2-\text{CH}_3$ (all carbons lie in a single continuous chain).
- **Branched chains:** $\text{CH}_3-\text{CH}_2-\text{CH}(\text{CH}_3)-\text{CH}_3$ and $\text{C}(\text{CH}_3)_4$ (carbon branches extend off the main chain).

Open-chain hydrocarbons are further divided into **saturated** and **unsaturated** hydrocarbons depending on the types of carbon-carbon bonds present.

### Saturated Hydrocarbons (Paraffins / Alkanes)

Think of a saturated hydrocarbon like a sponge that cannot hold any more water every carbon atom is already bonded to the maximum possible number of atoms using single ($\sigma$) bonds alone.

- **Bonding:** Adjacent carbon atoms are attached solely by single bonds (for example, propane: $\text{CH}_3-\text{CH}_2-\text{CH}_3$).
- **Why they are called paraffins:** The word *paraffin* comes from *parum + affins*, meaning "little affinity" or **little reactivity**. Because there are no $\pi$-bonds in alkanes only strong $\sigma$-bonds these compounds are relatively unreactive.
- **General molecular formula:** If an alkane has $n$ carbon atoms, it contains $2n + 2$ hydrogen atoms:

$$
C_n H_{2n+2}
$$

### Unsaturated Hydrocarbons (Olefins / Alkenes and Alkynes)

When two carbon atoms share a double or triple bond, the molecule has fewer hydrogen atoms than a saturated alkane and contains at least one $\pi$-bond. A $\pi$-bond is formed by the lateral (sideways) overlapping of two $p$-atomic orbitals; because this overlap is only partial, a $\pi$-bond is weaker than a $\sigma$-bond.

- **Bonding:** There is at least one carbon-carbon double bond ($\text{C}=\text{C}$) or triple bond ($\text{C}\equiv\text{C}$), such as in propene ($\text{CH}_2=\text{CH}-\text{CH}_3$), ethyne ($\text{HC}\equiv\text{CH}$), and propyne ($\text{CH}\equiv\text{C}-\text{CH}_3$).
- **Why they are called olefins:** The term *olefin* comes from *oleum + fines*, meaning "oil forming," because unsaturated hydrocarbons react with halogens to form oily substances.
- **Higher reactivity:** Due to the presence of weaker $\pi$-bonds, unsaturated hydrocarbons are noticeably more reactive than saturated alkanes.
- **General molecular formulas:** Alkenes (one double bond) follow $C_n H_{2n}$, and alkynes (one triple bond) follow $C_n H_{2n-2}$:

$$
C_n H_{2n} \quad \text{(Alkenes)} \qquad \text{and} \qquad C_n H_{2n-2} \quad \text{(Alkynes)}
$$

| Hydrocarbon Class | Carbon-Carbon Bond Type | General Formula | Traditional Name & Origin | Reactivity | Example |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Alkane (Saturated) | Single bonds only ($\sigma$) | $C_n H_{2n+2}$ | Paraffins (*parum + affins*: little reactivity) | Low (absence of $\pi$-bonds) | Propane ($\text{CH}_3-\text{CH}_2-\text{CH}_3$) |
| Alkene (Unsaturated) | At least one double bond ($\text{C}=\text{C}$) | $C_n H_{2n}$ | Olefins (*oleum + fines*: oil forming) | High (presence of $\pi$-bonds) | Propene ($\text{CH}_2=\text{CH}-\text{CH}_3$) |
| Alkyne (Unsaturated) | At least one triple bond ($\text{C}\equiv\text{C}$) | $C_n H_{2n-2}$ | Unsaturated hydrocarbons | High (presence of $\pi$-bonds) | Ethyne ($\text{HC}\equiv\text{CH}$), Propyne ($\text{CH}\equiv\text{C}-\text{CH}_3$) |

---

## Closed-Chain (Cyclic) Compounds

In **closed-chain (cyclic) compounds**, the first and last carbon atoms are attached to each other, forming a closed ring (for example, cyclopropane, where three $-\text{CH}_2-$ groups form a triangle). Depending on what atoms make up the ring itself, cyclic compounds split into **homocyclic** and **heterocyclic** classes.

### Homocyclic Compounds: Alicyclic vs. Aromatic

In **homocyclic compounds**, the complete ring is formed by **carbon atoms only**. They are divided into two types:

![Structural formula of cyclopropane, a three-carbon alicyclic ring](assets/cyclopropane.webp)
*Figure: Cyclopropane is the simplest homocyclic alicyclic compound, with three carbon atoms joined in a closed ring.*

1. **Alicyclic compounds:** These ring compounds behave like aliphatic (open-chain) compounds. Just like open-chain compounds, alicyclic rings may be saturated (such as **cyclopropane** and **cyclohexane**) or unsaturated (such as **cyclopropene** and **cyclobutene**).
2. **Aromatic compounds:** These are special cyclic, planar, conjugated ring systems with extraordinary stability.

### Benzenoid vs. Non-Benzenoid Aromatic Compounds

Aromatic homocyclic compounds are further classified based on whether they contain a benzene ring:

![Chemical structure of -annulene showing alternating single and double bonds in an 18-membered ring](assets/18-annulene.webp)
*Figure: -Annulene (cyclooctadecanonaene) is a non-benzenoid aromatic compound with 18 conjugated carbon atoms.*

- **Benzenoid aromatic compounds:** Compounds that contain one or more benzene-type rings. Examples include **benzene** (a six-carbon planar ring with three alternating double bonds) and **naphthalene** (two fused benzene rings).
- **Non-benzenoid aromatic compounds:** Aromatic compounds that do not contain any benzene ring. A classic example is **$[18]$-annulene** (an 18-carbon conjugated macrocyclic ring).

### Heterocyclic Compounds

In **heterocyclic compounds**, the ring is built up of **more than one kind of atom** meaning at least one ring atom is a heteroatom such as oxygen ($\text{O}$), sulfur ($\text{S}$), or nitrogen ($\text{N}$) alongside carbon. Like homocyclic compounds, heterocycles are divided into:

![Chemical structure of furan, a five-membered aromatic heterocyclic ring with an oxygen atom](assets/furan.webp)
*Figure: Furan is an aromatic heterocyclic compound containing four carbon atoms and one oxygen heteroatom in a five-membered ring.*

- **Alicyclic heterocyclic compounds:** Non-aromatic rings containing a heteroatom, such as **pentahydropyran** (a saturated six-membered ring containing one oxygen atom).
- **Aromatic heterocyclic compounds:** Aromatic rings containing a heteroatom, such as **pyridine** (six-membered ring with one $\text{N}$ atom), **furan** (five-membered ring with one $\text{O}$ atom), **thiophene** (five-membered ring with one $\text{S}$ atom), and **pyrrole** (five-membered ring with one $\text{NH}$ group).

---

## Conditions for Aromaticity and Hückel's Rule

Not every ring with alternating double bonds is aromatic. To be classified as **aromatic**, a compound must satisfy all four of the following conditions simultaneously:

1. **Cyclic:** The molecule must form a closed ring.
2. **Planar:** All atoms in the ring must lie in the same plane. In carbocyclic aromatic rings, every ring carbon is $sp^2$ hybridised (for example, benzene has a flat hexagonal structure with $120^\circ$ bond angles due to $sp^2$ hybridised carbon atoms).
3. **Hückel's Rule:** The ring must contain $(4n + 2)\ \pi$ electrons, where $n$ is a non-negative integer ($n = 0, 1, 2, 3, \dots$). Notice that dividing $(4n + 2)$ by $2$ gives $(2n + 1)$ meaning an aromatic ring always has an **odd number of $\pi$-electron pairs**.
4. **Cyclic resonance:** There must be continuous cyclic resonance (delocalization of $\pi$ electrons) around the entire ring.

Let us derive the allowed $\pi$-electron counts from Hückel's formula $(4n + 2)$ for the first four values of $n$:

$$
\text{Number of } \pi \text{ electrons} = 4n + 2 \qquad (n = 0, 1, 2, 3, \dots)
$$

- For $n = 0$: $4(0) + 2 = 2\ \pi$ electrons, which equals $1$ pair.
- For $n = 1$: $4(1) + 2 = 6\ \pi$ electrons, which equals $3$ pairs (as in benzene).
- For $n = 2$: $4(2) + 2 = 10\ \pi$ electrons, which equals $5$ pairs (as in naphthalene).
- For $n = 3$: $4(3) + 2 = 14\ \pi$ electrons, which equals $7$ pairs.

| Hückel Integer ($n$) | Total $\pi$ Electrons ($4n + 2$) | Number of $\pi$-Electron Pairs ($2n + 1$) |
| :--- | :--- | :--- |
| $0$ | $2\pi$ electrons | $1$ pair |
| $1$ | $6\pi$ electrons | $3$ pairs |
| $2$ | $10\pi$ electrons | $5$ pairs |
| $3$ | $14\pi$ electrons | $7$ pairs |

---

## Homologous Series and Polyfunctional Compounds

Imagine climbing a staircase where every step has the exact same height. A **homologous series** is the chemical equivalent of that staircase: it is a group or series of organic compounds, each containing the same characteristic **functional group**.

- **Homologues:** The individual members of a homologous series are called homologues.
- **General molecular formula:** All members of a given homologous series can be represented by a single general molecular formula (such as $C_n H_{2n+2}$ for alkanes).
- **The $-\text{CH}_2$ step:** Successive members of a homologous series differ from each other in molecular formula by a single **$-\text{CH}_2$ unit**.

Common homologous series include **alkanes**, **alkenes**, **alkynes**, **haloalkanes**, **alkanols** (alcohols), **alkanals** (aldehydes), **alkanones** (ketones), **alkanoic acids** (carboxylic acids), and **amines**.

It is also possible for a single organic molecule to contain **two or more identical or different functional groups**. Such molecules are called **polyfunctional compounds** (for example, a molecule containing two carboxylic acid groups or both a nitrile and a carboxylic acid group).

---

## Worked Examples

### Example 1: Classifying Open-Chain Hydrocarbons and Checking Saturation

**Idea / Strategy:** Check whether the carbon chain is open or closed, determine if all carbon-carbon bonds are single ($\sigma$) or if multiple bonds ($\pi$) are present, and verify the general molecular formula.

Classify each of the following compounds as saturated or unsaturated, and identify its class (alkane, alkene, or alkyne) and general formula:
1. $\text{CH}_3-\text{CH}_2-\text{CH}_3$
2. $\text{CH}_2=\text{CH}-\text{CH}_3$
3. $\text{CH}\equiv\text{C}-\text{CH}_3$

**Step 1:** Inspect $\text{CH}_3-\text{CH}_2-\text{CH}_3$ (propane). All carbon-carbon bonds are single bonds, so there are no $\pi$-bonds. With $n = 3$ carbons and $8$ hydrogens, it matches $C_n H_{2n+2}$ ($2(3) + 2 = 8$). Therefore, it is a **saturated hydrocarbon (alkane / paraffin)**.

**Step 2:** Inspect $\text{CH}_2=\text{CH}-\text{CH}_3$ (propene). It contains one $\text{C}=\text{C}$ double bond (one $\sigma$-bond and one $\pi$-bond). With $n = 3$ carbons and $6$ hydrogens, it matches $C_n H_{2n}$ ($2(3) = 6$). Therefore, it is an **unsaturated hydrocarbon (alkene / olefin)**.

**Step 3:** Inspect $\text{CH}\equiv\text{C}-\text{CH}_3$ (propyne). It contains one $\text{C}\equiv\text{C}$ triple bond (one $\sigma$-bond and two $\pi$-bonds). With $n = 3$ carbons and $4$ hydrogens, it matches $C_n H_{2n-2}$ ($2(3) - 2 = 4$). Therefore, it is an **unsaturated hydrocarbon (alkyne)**.

---

### Example 2: Classifying Cyclic Compounds (Homocyclic vs. Heterocyclic, Alicyclic vs. Aromatic)

**Idea / Strategy:** First check the atoms forming the ring (only carbon = homocyclic; at least one non-carbon atom = heterocyclic). Then check whether the ring is alicyclic or aromatic.

Classify **cyclohexane**, **pentahydropyran**, **naphthalene**, and **thiophene** using the master classification scheme.

**Step 1:** **Cyclohexane** has a six-membered ring made purely of carbon atoms with only single bonds. Thus, it is **closed-chain $\rightarrow$ homocyclic $\rightarrow$ alicyclic**.

**Step 2:** **Pentahydropyran** has a six-membered ring containing five carbons and one oxygen atom, with only single bonds. Because the ring includes a heteroatom ($\text{O}$) and behaves like an aliphatic ring, it is **closed-chain $\rightarrow$ heterocyclic $\rightarrow$ alicyclic**.

**Step 3:** **Naphthalene** has two fused six-membered carbon rings containing benzene-type aromatic rings. Thus, it is **closed-chain $\rightarrow$ homocyclic $\rightarrow$ aromatic $\rightarrow$ benzenoid**.

**Step 4:** **Thiophene** has a five-membered aromatic ring containing four carbons and one sulfur ($\text{S}$) atom. Thus, it is **closed-chain $\rightarrow$ heterocyclic $\rightarrow$ aromatic**.

---

### Example 3: Applying Hückel's Rule to Check Aromaticity

**Idea / Strategy:** Verify all four conditions for aromaticity cyclic, planar ($sp^2$ ring atoms), $(4n + 2)\ \pi$ electrons (odd number of $\pi$-electron pairs), and cyclic resonance.

Check whether **$[18]$-annulene** (which has $9$ alternating double bonds in a planar, cyclic, conjugated 18-carbon ring) satisfies Hückel's Rule.

**Step 1:** Count the total number of $\pi$ electrons. Each double bond contributes $2\ \pi$ electrons, so $9$ double bonds contribute:

$$
9 \times 2 = 18\ \pi \text{ electrons}
$$

**Step 2:** Notice that $18\ \pi$ electrons equals $9$ pairs of $\pi$ electrons, which is an **odd number** of $\pi$-electron pairs.

**Step 3:** Set $4n + 2 = 18$ and solve for $n$:

$$
4n + 2 = 18 \implies 4n = 16 \implies n = 4
$$

Since $n = 4$ is a non-negative integer and the ring is cyclic, planar, and has cyclic resonance, $[18]$-annulene obeys Hückel's Rule and is classified as a **non-benzenoid aromatic compound**.

---

### Example 4: Identifying Homologues and the $-\text{CH}_2$ Difference

**Idea / Strategy:** Compare the molecular formulas of consecutive members of a series to verify that they share the same functional group and differ by exactly one $\text{C}$ atom and two $\text{H}$ atoms (one $-\text{CH}_2$ unit).

Verify that **ethane** ($\text{C}_2\text{H}_6$), **propane** ($\text{C}_3\text{H}_8$), and **butane** ($\text{C}_4\text{H}_{10}$) are homologues, and find the molecular formula of the next homologue in the series.

**Step 1:** Check the general formula $C_n H_{2n+2}$:
- For $n = 2$: $C_2 H_{2(2)+2} = \text{C}_2\text{H}_6$ (ethane).
- For $n = 3$: $C_3 H_{2(3)+2} = \text{C}_3\text{H}_8$ (propane).
- For $n = 4$: $C_4 H_{2(4)+2} = \text{C}_4\text{H}_{10}$ (butane).

**Step 2:** Subtract successive molecular formulas:
- $\text{C}_3\text{H}_8 - \text{C}_2\text{H}_6 = \text{CH}_2$.
- $\text{C}_4\text{H}_{10} - \text{C}_3\text{H}_8 = \text{CH}_2$.

**Step 3:** Add one $-\text{CH}_2$ unit to butane ($\text{C}_4\text{H}_{10}$) to get the next homologue ($n = 5$):

$$
\text{C}_4\text{H}_{10} + \text{CH}_2 = \text{C}_5\text{H}_{12}
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Alkane general formula | $C_n H_{2n+2}$ | Saturated open-chain hydrocarbons ($n \ge 1$ carbon atoms) |
| Alkene general formula | $C_n H_{2n}$ | Open-chain hydrocarbons with one $\text{C}=\text{C}$ double bond ($n \ge 2$) |
| Alkyne general formula | $C_n H_{2n-2}$ | Open-chain hydrocarbons with one $\text{C}\equiv\text{C}$ triple bond ($n \ge 2$) |
| Hückel's aromaticity rule | $4n + 2$ | Required $\pi$ electrons ($n = 0, 1, 2, 3, \dots$; gives $2n + 1$ pairs) |
| Homologous step difference | $-\text{CH}_2$ | Constant unit difference between consecutive homologues |

---

## Common Mistakes and JEE Traps

1. **Confusing "alicyclic" with "aromatic" simply because a compound has a ring and a double bond:**
   - **Wrong:** Assuming **cyclobutene** or **cyclopropene** is aromatic because it is a closed ring containing a double bond.
   - **Right:** Cyclopropene and cyclobutene are **alicyclic** homocyclic compounds; they lack cyclic resonance across all ring atoms and do not have all ring carbons $sp^2$ hybridised.

2. **Thinking "aromatic" always means "contains a benzene ring":**
   - **Wrong:** Classifying every aromatic compound as benzenoid.
   - **Right:** Aromatic compounds split into **benzenoid** (benzene, naphthalene) and **non-benzenoid** ($[18]$-annulene, as well as heterocyclic aromatics like pyridine, furan, thiophene, and pyrrole).

3. **Reversing the reactivity of paraffins and olefins:**
   - **Wrong:** Thinking alkanes are more reactive because they have more hydrogen atoms.
   - **Right:** Alkanes (paraffins) have **low reactivity** due to the absence of $\pi$-bonds, whereas alkenes and alkynes (olefins / unsaturated hydrocarbons) have **higher reactivity** due to the presence of weaker $\pi$-bonds.

4. **Using an even number of $\pi$-electron pairs in Hückel's Rule:**
   - **Wrong:** Thinking $4\ \pi$ electrons ($2$ pairs) or $8\ \pi$ electrons ($4$ pairs) satisfies Hückel's Rule.
   - **Right:** $(4n + 2)\ \pi$ electrons always corresponds to an **odd number of $\pi$-electron pairs** ($1, 3, 5, 7, \dots$ pairs for $n = 0, 1, 2, 3, \dots$).

---

## Quick Check (Try It Yourself)

1. A cyclic compound has a six-membered ring made of five carbon atoms and one nitrogen atom, with alternating double bonds, planar geometry, and $6\ \pi$ electrons. Classify it completely (open vs. closed, homo vs. hetero, alicyclic vs. aromatic) and identify the compound.

<details>
<summary>Show Answer & Explanation</summary>

It is a **closed-chain (cyclic) $\rightarrow$ heterocyclic $\rightarrow$ aromatic** compound, specifically **pyridine**. It is heterocyclic because the ring contains nitrogen alongside carbon, and aromatic because it is cyclic, planar, has cyclic resonance, and has $6\ \pi$ electrons ($4n + 2$ with $n = 1$, i.e., $3$ pairs).

</details>

2. Does a planar, cyclic, conjugated ring with $10\ \pi$ electrons obey Hückel's Rule? Find the value of $n$ and the number of $\pi$-electron pairs.

<details>
<summary>Show Answer & Explanation</summary>

Yes, it obeys Hückel's Rule. Setting $4n + 2 = 10$ gives:

$$
4n = 8 \implies n = 2
$$

This corresponds to $\frac{10}{2} = 5$ pairs of $\pi$ electrons, which is an odd number of $\pi$-electron pairs.

</details>

3. Two successive members of the alkanol (alcohol) homologous series have formulas $\text{CH}_3\text{OH}$ and $\text{C}_2\text{H}_5\text{OH}$. What unit separates them, and what is the molecular formula of the third member in this series?

<details>
<summary>Show Answer & Explanation</summary>

Successive members of any homologous series differ by a **$-\text{CH}_2$ unit**. Adding one $-\text{CH}_2$ unit to $\text{C}_2\text{H}_5\text{OH}$ gives the third member: $\text{C}_3\text{H}_7\text{OH}$.

</details>

