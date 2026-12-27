## Introduction

Why does carbon monoxide ($\text{CO}$) bind so strongly to iron in hemoglobin, and how do chemists build catalysts that turn simple alkenes into everyday plastics? The answers lie in how **ligands** attach to a central metal atom and how metal-carbon bonds form in **organometallic compounds**.

Think of a central metal ion as a person at the center of a circle holding hands with friends around them. Some friends reach out with one hand (unidentate ligands), some grab with two hands at once (bidentate ligands), and some not only give a handshake but also accept a return grip to stabilize the connection (synergic $\pi$-back bonding). When a ligand links to a metal directly through a carbon atom, we enter the world of organometallic chemistry.

Before starting, you should be familiar with:
- Basic **Lewis acid-base** ideas (electron-pair acceptors vs. electron-pair donors)
- **Oxidation states** and simple covalent vs. ionic bonding
- The idea of **coordinate (dative) bonds** and $\sigma$ vs. $\pi$ molecular orbitals

---

## Classification of Ligands by Charge

In a coordination entity, ligands act as electron-pair donors (Lewis bases) that surround the central metal atom or ion. The simplest way to sort ligands is by their overall electric charge, because ligand charges directly determine the oxidation state of the central metal and the net charge of the complex ion.

| Charge Category | Definition | Examples from Coordination Chemistry |
| :--- | :--- | :--- |
| **Negative (Anionic)** | Ligands carrying a net negative charge | $\text{H}^-$, $\text{OH}^-$, $\text{O}_2^{2-}$, $\text{O}_2^-$ |
| **Positive (Cationic)** | Ligands carrying a net positive charge | $\text{NO}^+$, $\text{N}_2\text{H}_5^+$ |
| **Neutral** | Ligands with zero net charge | $\text{H}_2\text{O}$, $\text{NH}_3$, $\text{NO}$, $\text{O}_2$ |

Notice that $\text{NO}$ appears as a neutral ligand, whereas $\text{NO}^+$ (nitrosonium) is a positive ligand. Always check the charge on the ligand carefully when calculating the oxidation number of the central metal.

---

## Classification of Ligands by Denticity

**Denticity** is the number of electron pairs donated to the central metal atom or ion by a single ligand molecule or ion. Depending on how many donor sites it uses to bind to the metal, a ligand is classified as unidentate, bidentate, tridentate, or higher.

```mermaid
flowchart TD
    A["Ligands (by Denticity)"] --> B["Unidentate / Monodentate (1 donor pair)"]
    A --> C["Bidentate (2 donor pairs)"]
    A --> D["Tridentate (3 donor pairs)"]
    B --> B1["X-, CN-, NO2-, NH3, pyridine, OH-, NO3-, H2O, SO3^2-, CO, NO, O2-, (C6H5)3P"]
    C --> C1["en, ox, o-phen, DMG, dipy, gly"]
    D --> D1["Dien, Terpy"]
```

### Unidentate (Monodentate) Ligands

A **unidentate** (or **monodentate**) ligand donates **one pair of electrons** to the central metal atom or ion through a single donor atom.

Common examples include:
- Anionic unidentate ligands: $\text{X}^-$ (halides), $\text{CN}^-$, $\text{NO}_2^-$, $\text{OH}^-$, $\text{NO}_3^-$, $\text{SO}_3^{2-}$, $\text{O}_2^-$
- Neutral unidentate ligands: $\text{NH}_3$, pyridine ($\text{C}_5\text{H}_5\text{N}$), $\text{H}_2\text{O}$, $\text{CO}$, $\text{NO}$, $(\text{C}_6\text{H}_5)_3\text{P}$ (triphenylphosphine)

### Bidentate Ligands

A **bidentate** ligand has **two donor atoms** and can link with the central metal ion at **two positions** simultaneously, forming a ring-like attachment (chelate).

![Ethylenediamine ligand chelating a central metal ion](assets/en-chelate.webp)
*Figure: Ethylenediamine (en) acting as a bidentate ligand, coordinating to a central metal ion through both nitrogen donor atoms.*

| Ligand Name | Abbreviation | Donor Atoms / Key Structural Feature |
| :--- | :--- | :--- |
| **Ethylenediamine** | $\text{en}$ | Two $\text{N}$ atoms in $\text{H}_2\text{N}-\text{CH}_2-\text{CH}_2-\text{NH}_2$ |
| **Oxalate** | $\text{ox}$ | Two negatively charged $\text{O}$ atoms in $\text{C}_2\text{O}_4^{2-}$ |
| **1,10-Phenanthroline** | $\text{o-phen}$ | Two $\text{N}$ atoms in a fused three-ring aromatic system |
| **Dimethylglyoximion** | $\text{DMG}$ | Two donor sites from the $-\text{C}=\text{N}-$ / oxime framework ($\text{CH}_3-\text{C}(=\text{NO}^-)-\text{C}(=\text{NOH})-\text{CH}_3$) |
| **2,2'-Dipyridyl** | $\text{dipy}$ | Two $\text{N}$ atoms from two linked pyridine rings |
| **Glycinato** | $\text{gly}$ | One $\text{N}$ atom ($\text{NH}_2$) and one $\text{O}^-$ atom ($\text{COO}^-$) in $\text{H}_2\text{N}-\text{CH}_2-\text{COO}^-$ |

### Tridentate Ligands

A **tridentate** ligand donates **three pairs of electrons** to the central metal ion through three donor atoms.

Key examples are:
- **Diethylene triamine ($\text{Dien}$)**: $\text{H}_2\text{N}-\text{CH}_2-\text{CH}_2-\text{NH}-\text{CH}_2-\text{CH}_2-\text{NH}_2$, which binds through three nitrogen atoms.
- **$2,2',2''$-Terpyridine ($\text{Terpy}$)**: a three-ring nitrogen heterocycle that coordinates through all three pyridine nitrogen atoms.

---

## Classification by Bonding Nature: Classical vs. Non-Classical Ligands

Not all coordinate bonds are one-way streets. Based on the nature of bonding between the central metal atom and the ligand, ligands are divided into **normal (classical)** ligands and **non-classical ($\pi$-acid / $\pi$-acceptor)** ligands.

### Normal (Classical) Ligands

**Normal** or **classical ligands** only **donate** an electron pair to the central metal ion to form a coordinate $\sigma$-bond. They do not accept electron density back from the metal.

- **Examples**: $\text{OH}^-$, $\text{NH}_2^-$, $\text{Cl}^-$, $\text{N}_3^-$, $\text{O}^{2-}$

### Non-Classical ($\pi$-Acid / $\pi$-Acceptor) Ligands and Synergic Bonding

**Non-classical** (also called **$\pi$-acid** or **$\pi$-acceptor**) ligands donate an electron pair to the central metal ion to form a coordinate $\sigma$-bond, **and simultaneously accept an electron pair from the central metal ion** through **back bonding** (or **synergic bonding**).

![Synergic sigma donation and pi back-bonding in metal carbonyls](assets/synergic-bonding.webp)
*Figure: Synergic bonding between a transition metal and CO: sigma donation from CO to the metal paired with pi back-bonding from filled metal d-orbitals to empty pi* orbitals of CO.*

- **Examples**: $\text{CO}$, $\text{NO}^+$, $\text{CN}^-$, $\text{R}_3\text{P}$, $\text{R}_3\text{As}$

Let us trace **synergic bonding** step by step in **metal carbonyls** ($\text{M}-\text{CO}$):

1. **$\sigma$-Donation ($\text{M} \leftarrow \text{CO}$)**: The carbon atom of $\text{CO}$ has a lone pair of electrons and donates it into a vacant orbital of the transition metal atom $\text{M}$, forming an $\text{OC} \rightarrow \text{M}$ coordinate $\sigma$-bond.
2. **Charge buildup on the metal**: In metal carbonyls, the metal atom is typically in the **zero oxidation state**. Forming the $\text{M} \leftarrow \text{CO}$ $\sigma$-bond accumulates negative charge on the metal atom.
3. **$\pi$-Back Bonding ($\text{M} \rightarrow \text{CO}$)**: To counterbalance this negative charge buildup, the metal transfers electron density from a **filled $d$-orbital** of $\text{M}$ into an **empty $\pi^*$ antibonding molecular orbital** of $\text{CO}$, forming an $\text{M} \rightarrow \text{CO}$ $\pi$-bond.

Because the $\sigma$-donation and $\pi$-acceptance reinforce each other, this mutual interaction is called **synergic bonding**. It produces two critical, opposite effects on the $\text{M}-\text{C}$ and $\text{C}-\text{O}$ bonds:

$$
\text{M}-\text{C bond strength increases} \implies \text{M}-\text{C bond length decreases (more double-bond character)}
$$

$$
\text{C}-\text{O bond strength decreases} \implies \text{C}-\text{O bond length increases (bond order decreases)}
$$

Why does the $\text{C}-\text{O}$ bond weaken? Because the $\text{CO}$ ligand accepts electrons into its **antibonding** ($\pi^*$) molecular orbital, which lowers the $\text{C}-\text{O}$ bond order.

---

## $\pi$-Donor and $\pi$-Acceptor Ligands

### Hapticity ($\eta$) and Common $\pi$-Ligands

Some organic ligands bind to a metal not through a single atom, but through an **uninterrupted and contiguous series of atoms**. This mode of coordination is called **hapticity**, denoted by the Greek letter $\eta$ ("eta") with a superscript showing how many contiguous atoms are bonded to the metal.

**$\pi$-donor and $\pi$-acceptor ligands** donate $\pi$-electron pairs to the central metal ion and also accept electron pairs from the metal via synergic bonding:

| Ligand | Formula / Mode | Hapticity | Electrons Donated |
| :--- | :--- | :--- | :--- |
| **$\eta^2$-Ethylene** | $\text{H}_2\text{C}=\text{CH}_2$ | $\eta^2$ (2 contiguous carbons) | $2\pi$ electron donor ($2\text{e}^-$) |
| **$\eta^6$-Benzene** | $\text{C}_6\text{H}_6$ | $\eta^6$ (6 ring carbons) | $6\pi$ electron donor ($6\text{e}^-$) |
| **$\eta^5$-Cyclopentadienyl** | $[\text{C}_5\text{H}_5]^-$ | $\eta^5$ (5 ring carbons) | $6\pi$ electron donor ($6\text{e}^-$) |
| **$\sigma$-Cyclopentadienyl** | $\sigma\text{-C}_5\text{H}_5^-$ | $\eta^1$ (1 carbon) | $2\text{e}^-$ donor |

Notice the contrast for the cyclopentadienyl anion $[\text{C}_5\text{H}_5]^-$: when it bonds through a single carbon ($\sigma\text{-C}_5\text{H}_5^-$), it donates only $2\text{e}^-$, whereas when it coordinates through all five ring carbons ($\eta^5\text{-C}_5\text{H}_5^-$), it acts as a $6\pi$ electron donor.

### Sandwich Complexes and Zeise's Salt

Using $\pi$-donor/$\pi$-acceptor ligands, transition metals form iconic structures:

![Structure of Zeise's salt K(PtCl3(eta2-C2H4))](assets/zeise-salt.webp)
*Figure: Zeise's salt, K[PtCl3(eta2-C2H4)], showing eta2-coordination of ethylene to platinum(II).*

![Sandwich structure of ferrocene (Fe(eta5-C5H5)2)](assets/ferrocene-sandwich.webp)
*Figure: Sandwich structure of ferrocene, [Fe(eta5-C5H5)2], with iron coordinated between two parallel cyclopentadienyl rings.*

- **Dibenzenechromium**, $[\text{Cr}(\eta^6\text{-C}_6\text{H}_6)_2]$: A **sandwich complex** in which a central chromium atom is positioned between two parallel $\eta^6$-benzene rings.
- **Ferrocene**, $[\text{Fe}(\eta^5\text{-C}_5\text{H}_5)_2]$: A **sandwich complex** in which an iron atom is sandwiched between two parallel $\eta^5$-cyclopentadienyl rings.
- **Zeise's salt**, $\text{K}[\text{PtCl}_3(\eta^2\text{-C}_2\text{H}_4)]$: Named potassium trichlorido$\eta^2$-etheneplatinate(II), this classic complex features an $\eta^2$-ethylene ligand coordinated to platinum(II) alongside three chloride ligands.

---

## Organometallic Compounds (OMCs)

### What Counts as an Organometallic Compound?

An **organometallic compound (OMC)** is a compound in which the **carbon atom** of a hydrocarbon or a ligand is **directly bonded** to a metal, metalloid, or non-metal.

**True OMC Examples:**
- **Frankland reagent**: $\text{R}-\text{Zn}-\text{R}$ (dialkyl zinc)   direct $\text{Zn}-\text{C}$ bond
- **Grignard reagent**: $\text{R}-\text{Mg}-\text{X}$ (alkyl magnesium halide)   direct $\text{Mg}-\text{C}$ bond
- **$\text{B}(\text{OCH}_3)_2\text{CH}_3$**: contains one direct $\text{B}-\text{C}$ bond to the $-\text{CH}_3$ group, so it **is** an OMC

**Non-OMC Counterexamples (Watch Out!):**
- **Sodium acetate** ($\text{CH}_3-\text{C}(=\text{O})-\text{ONa}$), **sodium ethoxide** ($\text{C}_2\text{H}_5-\text{O}-\text{Na}$), and **sodium mercaptide** ($\text{H}_3\text{C}-\text{SNa}$): **Not OMCs**, because $\text{Na}$ is attached to $\text{O}$ or $\text{S}$, not directly to carbon.
- **$\text{B}(\text{OCH}_3)_3$**: **Not an OMC**, because boron is bonded only to oxygen atoms, with no direct $\text{B}-\text{C}$ bond.
- **Ionic carbides and carbonates**: **Not considered OMCs**, because the metal-carbon interaction in these compounds has an **ionic nature**.

### Classification of Organometallic Compounds

Organometallic compounds are classified into three main categories based on the type of metal-carbon bonding:

| Category | Typical Elements | Bonding Nature | Key Examples & Uses |
| :--- | :--- | :--- | :--- |
| **$\sigma$-bonded OMC** | Mostly non-transition and metalloid elements | Direct $\text{M}-\text{C}$ $\sigma$-bond | Grignard reagent ($\text{R}-\text{Mg}-\text{X}$), dimethyl zinc / Frankland's reagent ($(\text{CH}_3)_2\text{Zn}$), dialkyl cadmium ($\text{R}_2\text{Cd}$), tetraethyl lead ($(\text{C}_2\text{H}_5)_4\text{Pb}$, antiknocking agent in petrol), Ziegler-Natta catalyst ($(\text{C}_2\text{H}_5)_3\text{Al} + \text{TiCl}_4$, heterogeneous catalyst for alkene polymerisation) |
| **$\pi$-bonded OMC** | Usually transition metals | Metal bonded to $\pi$-electron cloud of unsaturated ligand | Ferrocene $[\text{Fe}(\eta^5\text{-C}_5\text{H}_5)_2]$, Zeise's salt $\text{K}[\text{PtCl}_3(\eta^2\text{-C}_2\text{H}_4)]$, chromocene $[\text{Cr}(\eta^5\text{-C}_5\text{H}_5)_2]$ |
| **$\sigma$- and $\pi$-bonded OMC** | Transition metals of groups 6, 7, 8, 9, and 10 in zero oxidation state | Both $\sigma$-donation and $\pi$-back bonding (synergic bonding) | Metal carbonyls: $[\text{Ni}(\text{CO})_4]$, $[\text{Fe}(\text{CO})_5]$, $[\text{Mn}_2(\text{CO})_{10}]$ |

---

## Worked Examples

### Example 1: Classifying Ligands by Charge, Denticity, and Bonding Nature

Classify each of the following ligands by (a) charge, (b) denticity, and (c) bonding nature (classical vs. non-classical): $\text{OH}^-$, $\text{CO}$, $\text{en}$, and $\text{NO}^+$.

**Idea / Strategy:** Check the net charge on the species first, then count how many electron pairs it donates to a single metal center, and finally check whether it can accept $\pi$-electron density via back bonding.

1. **$\text{OH}^-$ (Hydroxo)**:
   - Charge: **Negative** ($-1$)
   - Denticity: **Unidentate** (donates 1 electron pair through $\text{O}$)
   - Bonding nature: **Normal / classical** ($\sigma$-donor only)
2. **$\text{CO}$ (Carbonyl)**:
   - Charge: **Neutral** ($0$)
   - Denticity: **Unidentate** (donates 1 electron pair through $\text{C}$)
   - Bonding nature: **Non-classical / $\pi$-acid** ($\sigma$-donor with $\pi$-back bonding)
3. **$\text{en}$ (Ethylenediamine)**:
   - Charge: **Neutral** ($0$)
   - Denticity: **Bidentate** (donates 2 electron pairs through two $\text{N}$ atoms)
   - Bonding nature: **Normal / classical** ($\sigma$-donor)
4. **$\text{NO}^+$ (Nitrosonium)**:
   - Charge: **Positive** ($+1$)
   - Denticity: **Unidentate** (donates 1 electron pair)
   - Bonding nature: **Non-classical / $\pi$-acid** ($\sigma$-donor with $\pi$-back bonding)

---

### Example 2: Identifying True Organometallic Compounds

Which of the following are organometallic compounds: (i) $\text{B}(\text{OCH}_3)_3$, (ii) $\text{B}(\text{OCH}_3)_2\text{CH}_3$, (iii) $\text{C}_2\text{H}_5\text{ONa}$, and (iv) $(\text{C}_2\text{H}_5)_4\text{Pb}$?

**Idea / Strategy:** An OMC must have at least one direct covalent-type bond between a carbon atom and a metal, metalloid, or non-metal. Ionic carbides/carbonates and compounds where the metal/metalloid is linked only through $\text{O}$ or $\text{S}$ do not qualify.

1. **$\text{B}(\text{OCH}_3)_3$**: Boron is bonded to three $-\text{OCH}_3$ groups via $\text{B}-\text{O}$ bonds. There is no $\text{B}-\text{C}$ bond, so it is **not** an OMC.
2. **$\text{B}(\text{OCH}_3)_2\text{CH}_3$**: Boron is directly bonded to the carbon of the $-\text{CH}_3$ group ($\text{B}-\text{C}$ bond). Therefore, it **is** an OMC.
3. **$\text{C}_2\text{H}_5\text{ONa}$ (Sodium ethoxide)**: Sodium is bonded to oxygen ($\text{O}-\text{Na}$), not directly to carbon. Therefore, it is **not** an OMC.
4. **$(\text{C}_2\text{H}_5)_4\text{Pb}$ (Tetraethyl lead)**: Lead is directly bonded to four ethyl carbon atoms via $\text{Pb}-\text{C}$ $\sigma$-bonds. Therefore, it **is** a $\sigma$-bonded OMC.

---

### Example 3: Synergic Bonding and Bond Length Trends in Metal Carbonyls

Explain why the $\text{C}-\text{O}$ bond length in $[\text{Ni}(\text{CO})_4]$ is longer than in free $\text{CO}$ gas, while the $\text{Ni}-\text{C}$ bond is shorter than a typical $\text{Ni}-\text{C}$ single bond.

**Idea / Strategy:** Apply the two-step synergic bonding mechanism between a zero-valent transition metal and $\text{CO}$.

1. In $[\text{Ni}(\text{CO})_4]$, nickel is in the $0$ oxidation state. Each $\text{CO}$ donates a carbon lone pair to $\text{Ni}$ to form a $\text{Ni} \leftarrow \text{CO}$ $\sigma$-bond.
2. To relieve the resulting negative charge accumulation on $\text{Ni}$, filled $d$-orbitals of $\text{Ni}$ donate electron density back into the empty $\pi^*$ antibonding orbitals of $\text{CO}$ ($\text{Ni} \rightarrow \text{CO}$ $\pi$-back bond).
3. Adding electron density into the $\pi^*$ antibonding orbital of $\text{CO}$ reduces the $\text{C}-\text{O}$ bond order, weakening the $\text{C}-\text{O}$ bond and **increasing the $\text{C}-\text{O}$ bond length** relative to free $\text{CO}$.
4. Simultaneously, the $\text{Ni}-\text{C}$ bond gains partial double-bond character, increasing its bond strength and **decreasing the $\text{Ni}-\text{C}$ bond length**.

---

### Example 4: Electron Donation and Hapticity in $\pi$-Bonded Complexes

Compare the number of electrons donated by the organic ligand in $\text{K}[\text{PtCl}_3(\eta^2\text{-C}_2\text{H}_4)]$ and $[\text{Fe}(\eta^5\text{-C}_5\text{H}_5)_2]$, and state the OMC class of both complexes.

**Idea / Strategy:** Use the hapticity ($\eta^n$) and ligand type to identify the $\pi$-electron donation, then classify each complex by its metal-carbon bonding type.

1. In **Zeise's salt**, $\text{K}[\text{PtCl}_3(\eta^2\text{-C}_2\text{H}_4)]$, the $\eta^2$-ethylene ligand binds through $2$ contiguous carbons and acts as a **$2\pi$ electron donor** ($2\text{e}^-$).
2. In **ferrocene**, $[\text{Fe}(\eta^5\text{-C}_5\text{H}_5)_2]$, each $\eta^5$-cyclopentadienyl ligand binds through all $5$ ring carbons and acts as a **$6\pi$ electron donor** ($6\text{e}^-$ per ring).
3. Because both complexes involve transition metals coordinated to the $\pi$-electron systems of unsaturated organic ligands, both belong to **$\pi$-bonded organometallic compounds**.

---

## Quick Formula Summary

| Quantity / Concept | Formula / Representation | Meaning / Key Value |
| :--- | :--- | :--- |
| **$\sigma$-donation in carbonyls** | $\text{M} \leftarrow \text{CO}$ | Lone pair donated from $\text{C}$ of $\text{CO}$ to vacant metal orbital |
| **$\pi$-back bonding in carbonyls** | $\text{M} \rightarrow \text{CO}$ | Filled metal $d$-orbital to empty $\pi^*$ orbital of $\text{CO}$ |
| **Hapticity** | $\eta^n$ | Coordination via $n$ uninterrupted, contiguous ligand atoms |
| **$\eta^2$-ethylene donation** | $\eta^2\text{-C}_2\text{H}_4$ | $2\pi$ electron donor ($2\text{e}^-$) |
| **$\eta^5$-cyclopentadienyl donation** | $\eta^5\text{-C}_5\text{H}_5^-$ | $6\pi$ electron donor ($6\text{e}^-$) vs. $2\text{e}^-$ for $\sigma\text{-C}_5\text{H}_5^-$ |
| **$\eta^6$-benzene donation** | $\eta^6\text{-C}_6\text{H}_6$ | $6\pi$ electron donor ($6\text{e}^-$) |

---

## Common Mistakes and JEE Traps

1. **Treating any metal + carbon compound as an OMC**:
   - *Wrong*: Calling sodium acetate ($\text{CH}_3\text{COONa}$), sodium ethoxide ($\text{C}_2\text{H}_5\text{ONa}$), or $\text{B}(\text{OCH}_3)_3$ organometallic compounds because they contain carbon.
   - *Right*: Only compounds with a **direct** bond between carbon and a metal, metalloid, or non-metal (such as $\text{R}-\text{Mg}-\text{X}$ or $\text{B}(\text{OCH}_3)_2\text{CH}_3$) are OMCs; ionic carbides and carbonates are also excluded.
2. **Confusing $\text{NO}$ and $\text{NO}^+$ charges**:
   - *Wrong*: Assuming $\text{NO}$ always carries a $+1$ charge or is always neutral.
   - *Right*: $\text{NO}$ is a **neutral** ligand, while $\text{NO}^+$ (nitrosonium) is a **positive** ligand and a $\pi$-acid ligand.
3. **Reversing the $\text{C}-\text{O}$ bond trend in synergic bonding**:
   - *Wrong*: Thinking back bonding strengthens both $\text{M}-\text{C}$ and $\text{C}-\text{O}$ bonds.
   - *Right*: Back bonding strengthens and shortens $\text{M}-\text{C}$, but **weakens and lengthens $\text{C}-\text{O}$** because electrons enter the $\pi^*$ antibonding orbital of $\text{CO}$.
4. **Mixing up $\sigma\text{-C}_5\text{H}_5^-$ and $\eta^5\text{-C}_5\text{H}_5^-$**:
   - *Wrong*: Counting $\sigma\text{-C}_5\text{H}_5^-$ as a $6\text{e}^-$ donor.
   - *Right*: $\sigma\text{-C}_5\text{H}_5^-$ is a $2\text{e}^-$ donor, whereas $\eta^5\text{-C}_5\text{H}_5^-$ is a $6\pi$ electron donor.

---

## Quick Check (Try It Yourself)

**Question 1:** Which of the following is NOT an organometallic compound: $\text{R}-\text{Zn}-\text{R}$, $\text{B}(\text{OCH}_3)_2\text{CH}_3$, $\text{CH}_3\text{SNa}$, or $(\text{C}_2\text{H}_5)_4\text{Pb}$?

<details>
<summary>Show Answer & Explanation</summary>

**$\text{CH}_3\text{SNa}$ (sodium mercaptide)** is not an organometallic compound because the sodium atom is bonded to sulfur ($\text{S}-\text{Na}$), not directly to carbon. In contrast, $\text{R}-\text{Zn}-\text{R}$, $\text{B}(\text{OCH}_3)_2\text{CH}_3$, and $(\text{C}_2\text{H}_5)_4\text{Pb}$ all have direct $\text{Zn}-\text{C}$, $\text{B}-\text{C}$, or $\text{Pb}-\text{C}$ bonds.

</details>

**Question 2:** Identify the denticity of (a) glycinato ($\text{gly}$) and (b) $2,2',2''$-terpyridine ($\text{Terpy}$).

<details>
<summary>Show Answer & Explanation</summary>

(a) **Glycinato ($\text{gly}$)** is a **bidentate** ligand, coordinating through one nitrogen atom ($-\text{NH}_2$) and one negatively charged oxygen atom ($-\text{COO}^-$).
(b) **$2,2',2''$-Terpyridine ($\text{Terpy}$)** is a **tridentate** ligand, donating three electron pairs through its three pyridine nitrogen atoms.

</details>

**Question 3:** Why do group 6–10 transition metals in zero oxidation state form carbonyls like $[\text{Ni}(\text{CO})_4]$ and $[\text{Fe}(\text{CO})_5]$ that are classified as both $\sigma$- and $\pi$-bonded OMCs?

<details>
<summary>Show Answer & Explanation</summary>

In these zero-valent metal carbonyls, $\text{CO}$ donates a lone pair from carbon to form an $\text{M} \leftarrow \text{CO}$ $\sigma$-bond, and the metal simultaneously transfers electron density from a filled $d$-orbital into the empty $\pi^*$ orbital of $\text{CO}$ to form an $\text{M} \rightarrow \text{CO}$ $\pi$-back bond. Because both $\sigma$ and $\pi$ bonds are present between the metal and carbon, they are classified as $\sigma$- and $\pi$-bonded OMCs.

</details>

