## Introduction

Why does benzene resist addition reactions that easily break ordinary carbon–carbon double bonds, and why are all three carbon–oxygen bonds in a carbonate ion found to be identical in length? A single Lewis dot structure cannot explain these experimental facts, because electrons in many molecules and ions are not locked between just two atoms.

Think of a **rhinoceros** described to someone who has never seen one before: you might describe it as a cross between a dragon and a unicorn. Neither the dragon nor the unicorn exists in reality the rhinoceros is a single, real animal that combines features of both imaginary descriptions. In the same way, **canonical structures** are imaginary Lewis drawings, while the **resonance hybrid** is the single real molecule whose properties lie between them.

**Prerequisites:** Before starting this lesson, you should be comfortable drawing basic Lewis dot structures, counting valence electrons, checking the octet rule, and computing formal charges.

---

## Concept of Resonance, Canonical Structures, and the Resonance Hybrid

When a molecule cannot be completely represented by a single Lewis structure, its characteristic properties can be described by two or more different structures that have similar energy, the same positions of atomic nuclei, and the same number of bonding and non-bonding pairs of electrons. The true structure of the molecule is then a **resonance hybrid** of these contributing structures.

* **Resonance:** The phenomenon in which two or more Lewis structures are needed to describe the true electronic structure of a molecule or ion.
* **Canonical structures (or resonating structures):** The individual contributing Lewis structures written to represent the molecule. They are separated by a double-headed arrow ($\leftrightarrow$).
* **Resonance hybrid:** The actual, experimentally observed structure of the molecule, formed by blending the canonical structures.

Key properties of resonance:

1. **Lower energy and greater stability:** Resonance stabilizes the molecule because the energy of the resonance hybrid is always **less** than the energy of any single canonical structure.
2. **Averaging of bond characteristics:** Resonance averages the bond characteristics (such as bond length, bond strength, and bond order) across the molecule as a whole.
3. **No real existence of canonical forms:** The canonical forms are purely hypothetical constructions on paper and have **no real existence**; the molecule does not flip back and forth between them. Only the resonance hybrid exists in reality.

---

## Resonance Energy

Not all canonical structures have the same energy, and the real molecule is always more stable (lower in energy) than even the best single Lewis drawing we can make.

**Definition:** **Resonance energy** is the energy difference between the **most stable resonating (canonical) structure** and the **resonance hybrid structure**.

$$
\text{Resonance Energy} = E_{\text{most stable canonical structure}} - E_{\text{resonance hybrid}}
$$

A larger resonance energy means the real molecule is significantly more stable than any single Lewis structure would predict.

---

## Rules for Writing and Comparing Stability of Resonating Structures

When multiple canonical structures can be drawn for a species, they do not always contribute equally to the resonance hybrid. Use the following rules to decide whether structures are valid resonating forms and which ones are more stable (and therefore contribute more).

### Rule 1: Equal Contribution of Similar-Energy Forms

Contributing structures that have **similar energy** contribute **equally** to the resonance hybrid. Canonical forms with **higher energies** are less stable and contribute to a **lesser extent** to the resonance hybrid.

### Rule 2: Identical Atomic Positions

Contributing structures must have the **exact same atomic positions**; they may differ **only in the position of electrons** (pi electrons and lone pairs).

**Non-example   Phosphorous acid ($\text{H}_3\text{PO}_3$):** Consider the two structures of phosphorous acid shown below:

* Structure I: $\text{H}-\text{P}(=\text{O})(\text{OH})_2$ (one hydrogen is bonded directly to phosphorus)
* Structure II: $\text{P}(\text{OH})_3$ (all three hydrogens are bonded to oxygen)

These two structures are **not** resonating structures because the hydrogen atom has changed its position between phosphorus and oxygen.

### Rule 3: Same Number of Unpaired Electrons

All contributing canonical structures of a molecule or ion must have the **same number of unpaired electrons**.

### Rule 4: Comparable Energies

The contributing structures should **not differ much in energy** from one another; a structure with excessively high energy makes a negligible contribution to the resonance hybrid.

### Rule 5: Negative Charge on the More Electronegative Atom

Contributing structures should be written so that any **negative charge resides on the more electronegative element** and any **positive charge resides on the less electronegative element**. Placing a negative charge on a more electronegative atom stabilizes the structure.

### Rule 6: Separate Like Charges and Place Unlike Charges Nearby

In contributing structures, **like charges should not reside on adjacent atoms**. Structures should be written so that **unlike charges reside on neighbouring atoms**, while **like charges are separated as far apart as possible**.

![Canonical resonance structures of nitrous oxide (N2O)](assets/n2o-resonance.webp)
*Figure: Contributing resonance structures of nitrous oxide (N2O), illustrating charge separation and electronegativity effects.*

Consider the three canonical structures of nitrous oxide ($\text{N}_2\text{O}$):

* **Structure I:** $\overset{\oplus}{\text{N}}\equiv\text{N}-\overset{\ominus}{\text{O}}$
* **Structure II:** $\overset{\ominus}{\text{N}}=\overset{\oplus}{\text{N}}=\text{O}$
* **Structure III:** $\overset{2\ominus}{\text{N}}-\overset{\oplus}{\text{N}}\equiv\overset{\oplus}{\text{O}}$

Structure III is **not feasible** (least stable) for two reasons: it places a **positive charge on the electronegative oxygen atom**, and it places **like positive charges on adjacent nitrogen and oxygen atoms**.

### Rule 7: Octet Rule Violations Make a Structure Least Stable

A resonating structure that **violates the octet rule** (leaving an atom with fewer than 8 valence electrons, or exceeding the octet for second-period elements) will be the **least stable**.

Consider vinyl chloride ($\text{CH}_2=\text{CH}-\text{Cl}$):

* **Structure I:** $\text{CH}_2=\text{CH}-\text{Cl}$ (neutral; every atom has a complete octet)
* **Structure II:** $\overset{\ominus}{\text{C}}\text{H}_2-\text{CH}=\overset{\oplus}{\text{Cl}}$ (charge separation, but every atom still has a complete octet)
* **Structure III:** $\overset{\oplus}{\text{C}}\text{H}_2-\text{CH}=\overset{\ominus}{\text{Cl}}$ (the positively charged carbon has only 6 valence electrons, violating the octet rule)

Therefore, the order of stability is:

$$
\text{I} > \text{II} > \text{III}
$$

```mermaid
flowchart TD
    A["Compare two canonical structures"] --> B{"Same atomic positions and same unpaired electrons?"}
    B -- "No" --> C["Not resonating structures (e.g. H3PO3 forms)"]
    B -- "Yes" --> D{"Does either violate the octet rule?"}
    D -- "Yes" --> E["Octet-violating structure is least stable"]
    D -- "No" --> F{"Are like charges on adjacent atoms?"}
    F -- "Yes" --> G["Adjacent like charges are unstable / unfeasible"]
    F -- "No" --> H{"Negative charge on more electronegative atom?"}
    H -- "Yes" --> I["More stable, greater contribution to hybrid"]
    H -- "No" --> J["Less stable, smaller contribution to hybrid"]
```

---

## Bond Order and Resonance Structures of Common Species

**Bond order** is the number of chemical bonds between a pair of atoms. When resonance occurs across equivalent canonical structures, the bond order between two atoms is averaged over all contributing structures:

$$
\text{Bond Order} = \frac{\text{Total number of bonds between two atoms in all canonical structures}}{\text{Total number of canonical structures}}
$$

### Azide Ion ($\text{N}_3^-$)

The azide ion is linear and can be represented by three canonical structures:

* **Structure I:** $\overset{\ominus}{\text{N}}=\overset{\oplus}{\text{N}}=\overset{\ominus}{\text{N}}$
* **Structure II:** $\overset{2\ominus}{\text{N}}-\overset{\oplus}{\text{N}}\equiv\text{N}$
* **Structure III:** $\text{N}\equiv\overset{\oplus}{\text{N}}-\overset{2\ominus}{\text{N}}$

Structures II and III have the same energy and **contribute equally** to the resonance hybrid, while structure I has a much higher energy (due to $-2$ charge vs $-1$ charges? Wait: actually structures II and III contribute equally, and the molecule has **almost double bond character in each $\text{N}-\text{N}$ bond**, giving a bond order close to $2$).

### Carbonate Ion ($\text{CO}_3^{2-}$)

The carbonate ion has three equivalent canonical structures. In each structure, the central carbon forms one $\text{C}=\text{O}$ double bond and two $\text{C}-\text{O}^{\ominus}$ single bonds, with the double bond rotating among the three oxygen atoms.

![Three equivalent canonical structures of the carbonate ion (CO3 2-)](assets/carbonate-resonance.webp)
*Figure: Three equivalent resonance structures of the carbonate ion, giving an average C-O bond order of 1.33.*

Because all three canonical structures have identical energy, they contribute equally to the resonance hybrid. Looking at any single $\text{C}-\text{O}$ bond across the three structures, it is a double bond in one structure (bond order $2$) and a single bond in the other two structures (bond order $1$ each):

$$
\text{Bond Order} = \frac{2 + 1 + 1}{3} = \frac{4}{3} = 1.33
$$

### Benzene ($\text{C}_6\text{H}_6$)

Benzene is represented by two equivalent Kekulé canonical structures with alternating $\text{C}-\text{C}$ single and $\text{C}=\text{C}$ double bonds around the six-membered ring. Each $\text{C}-\text{C}$ bond is a double bond in one structure and a single bond in the other:

![Two equivalent Kekule resonance structures of benzene (C6H6)](assets/benzene-resonance.webp)
*Figure: Two equivalent Kekule canonical structures of benzene, yielding a C-C bond order of 1.5.*

$$
\text{Bond Order} = \frac{2 + 1}{2} = \frac{3}{2} = 1.5
$$

### Carboxylate Ion ($\text{RCOO}^-$)

In a carboxylate ion, the negative charge and the $\pi$ bond are delocalized equally between the two oxygen atoms across two equivalent canonical structures:

![Resonance hybrid structure of a carboxylate ion (RCOO-)](assets/carboxylate-hybrid.webp)
*Figure: Resonance hybrid of the carboxylate ion showing delocalized bonding and a C-O bond order of 1.5.*

* $\text{R}-\text{C}(=\text{O})-\text{O}^{\ominus} \leftrightarrow \text{R}-\text{C}(-\text{O}^{\ominus})=\text{O}$

Each $\text{C}-\text{O}$ bond is a double bond in one canonical structure and a single bond in the other:

$$
\text{Bond Order} = \frac{2 + 1}{2} = \frac{3}{2} = 1.5
$$

---

## Progressive Worked Examples

### Example 1: Identifying True Resonating Structures

**Idea / Strategy:** Check Rule 2 (identical atomic positions) and Rule 3 (same number of unpaired electrons) before comparing stability.

Determine whether the two forms of phosphorous acid, $\text{H}-\text{P}(=\text{O})(\text{OH})_2$ and $\text{P}(\text{OH})_3$, are canonical structures of each other.

**Step 1:** Compare the connectivity (atomic positions) in both structures.
In $\text{H}-\text{P}(=\text{O})(\text{OH})_2$, one hydrogen atom is bonded directly to the phosphorus atom. In $\text{P}(\text{OH})_3$, that hydrogen atom is bonded to an oxygen atom instead.

**Step 2:** Apply Rule 2.
Resonating structures must have identical positions of all atomic nuclei and differ only in the arrangement of electrons. Since an atom ($\text{H}$) has moved, these are **not** resonating structures.

### Example 2: Ranking Canonical Structures of Nitrous Oxide ($\text{N}_2\text{O}$)

**Idea / Strategy:** Compare octet completion, formal charge placement relative to electronegativity (Rule 5), and separation of like charges (Rule 6).

Compare the feasibility and stability of the three canonical structures of $\text{N}_2\text{O}$:
I: $\overset{\oplus}{\text{N}}\equiv\text{N}-\overset{\ominus}{\text{O}}$, II: $\overset{\ominus}{\text{N}}=\overset{\oplus}{\text{N}}=\text{O}$, III: $\overset{2\ominus}{\text{N}}-\overset{\oplus}{\text{N}}\equiv\overset{\oplus}{\text{O}}$.

**Step 1:** Check formal charges on the electronegative oxygen atom (Rule 5).
Oxygen is more electronegative than nitrogen. Structure I places the negative charge on oxygen ($\text{O}^{\ominus}$), which is favorable. Structure II places the negative charge on nitrogen ($\text{N}^{\ominus}$) and leaves oxygen neutral. Structure III places a positive charge on oxygen ($\text{O}^{\oplus}$), which is highly unfavorable.

**Step 2:** Check adjacent like charges (Rule 6).
In Structure III, the central nitrogen ($\text{N}^{\oplus}$) and terminal oxygen ($\text{O}^{\oplus}$) carry adjacent positive charges. By Rule 6, like charges on adjacent atoms make Structure III **not feasible**.

**Conclusion:** Structures I and II are the major contributing structures (with I being more stable due to the negative charge on the more electronegative oxygen), while Structure III is not feasible.

### Example 3: Octet Violation vs. Charge Separation in $\text{CH}_2=\text{CH}-\text{Cl}$

**Idea / Strategy:** First check whether every atom satisfies the octet rule (Rule 7), then compare neutral vs. charge-separated structures.

Arrange the following canonical structures of vinyl chloride ($\text{CH}_2=\text{CH}-\text{Cl}$) in decreasing order of stability:
I: $\text{CH}_2=\text{CH}-\text{Cl}$, II: $\overset{\ominus}{\text{C}}\text{H}_2-\text{CH}=\overset{\oplus}{\text{Cl}}$, III: $\overset{\oplus}{\text{C}}\text{H}_2-\text{CH}=\overset{\ominus}{\text{Cl}}$.

**Step 1:** Check for octet completion in each structure.
In Structure I, both carbons and chlorine have complete octets and zero formal charges.
In Structure II, $\text{C}^-$ has 8 electrons, $\text{CH}$ has 8 electrons, and $\text{Cl}^+$ has 8 electrons (two bonds and two lone pairs). All octets are complete, though there is charge separation.
In Structure III, the terminal carbon ($\text{CH}_2^{\oplus}$) has only 6 electrons around it, violating the octet rule.

**Step 2:** Rank the structures.
Neutral Structure I with complete octets is most stable, followed by charge-separated Structure II with complete octets, and Structure III (which violates the octet rule) is least stable:

$$
\text{I} > \text{II} > \text{III}
$$

### Example 4: Calculating Bond Order in Carbonate Ion ($\text{CO}_3^{2-}$)

**Idea / Strategy:** Count the number of equivalent canonical structures and average the bond order of a single $\text{C}-\text{O}$ linkage across all structures.

**Step 1:** Write the canonical structures.
There are $3$ equivalent canonical structures for $\text{CO}_3^{2-}$, each having one $\text{C}=\text{O}$ double bond and two $\text{C}-\text{O}^{\ominus}$ single bonds.

**Step 2:** Sum the bond orders for one specific $\text{C}-\text{O}$ bond across all $3$ structures.
In one structure it has bond order $2$; in the other two structures it has bond order $1$ each. Total $= 2 + 1 + 1 = 4$.

**Step 3:** Divide by the number of canonical structures ($3$):

$$
\text{Bond Order} = \frac{4}{3} = 1.33
$$

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| **Resonance Energy** | $E_{\text{most stable canonical}} - E_{\text{hybrid}}$ | Stabilization energy gained by delocalization (energy units, e.g., $\text{kJ/mol}$) |
| **Average Bond Order** | $\frac{\text{Total bonds between two atoms across canonical forms}}{\text{Number of equivalent canonical forms}}$ | Effective bond multiplicity in the resonance hybrid (dimensionless) |
| **$\text{CO}_3^{2-}$ Bond Order** | $\frac{2 + 1 + 1}{3} = 1.33$ | Average $\text{C}-\text{O}$ bond order in carbonate ion |
| **$\text{C}_6\text{H}_6$ Bond Order** | $\frac{2 + 1}{2} = 1.5$ | Average $\text{C}-\text{C}$ bond order in benzene |
| **$\text{RCOO}^-$ Bond Order** | $\frac{2 + 1}{2} = 1.5$ | Average $\text{C}-\text{O}$ bond order in carboxylate ion |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Thinking that a molecule rapidly flips back and forth between its canonical structures.
   **Right:** Canonical forms have **no real existence**. The molecule exists solely as the single, static **resonance hybrid**, which has lower energy than any canonical structure.
2. **Wrong:** Treating tautomers or structural isomers with different atom positions (such as the two forms of $\text{H}_3\text{PO}_3$) as resonating structures.
   **Right:** Resonating structures must have **identical atomic positions** and differ only in the placement of electrons.
3. **Wrong:** Defining resonance energy as the energy difference between the *least* stable canonical form and the hybrid.
   **Right:** Resonance energy is always measured relative to the **most stable** canonical structure: $E_{\text{most stable canonical}} - E_{\text{hybrid}}$.
4. **Wrong:** Assuming $\text{N}_2\text{O}$ structure III ($\overset{2\ominus}{\text{N}}-\overset{\oplus}{\text{N}}\equiv\overset{\oplus}{\text{O}}$) contributes significantly because it has a triple bond.
   **Right:** Structure III is **not feasible** because it puts a positive charge on electronegative oxygen and places like positive charges on adjacent atoms.

---

## Quick Check (Try It Yourself)

1. Why are the two structures $\text{H}-\text{P}(=\text{O})(\text{OH})_2$ and $\text{P}(\text{OH})_3$ of phosphorous acid not considered resonating structures?

<details>
<summary>Show Answer & Explanation</summary>

They are **not** resonating structures because the **positions of the atoms** differ in the two structures (a hydrogen atom is bonded to phosphorus in one structure and to oxygen in the other). Resonating structures must have identical atomic positions and differ only in the positions of electrons.

</details>

2. Arrange the canonical structures of vinyl chloride ($\text{CH}_2=\text{CH}-\text{Cl}$) in decreasing order of stability:
   I: $\text{CH}_2=\text{CH}-\text{Cl}$, II: $\overset{\ominus}{\text{C}}\text{H}_2-\text{CH}=\overset{\oplus}{\text{Cl}}$, III: $\overset{\oplus}{\text{C}}\text{H}_2-\text{CH}=\overset{\ominus}{\text{Cl}}$.

<details>
<summary>Show Answer & Explanation</summary>

The decreasing order of stability is:

$$
\text{I} > \text{II} > \text{III}
$$

Structure I is neutral with complete octets on all atoms. Structure II has charge separation but maintains complete octets. Structure III violates the octet rule (the $\text{CH}_2^{\oplus}$ carbon has only 6 electrons), making it the least stable.

</details>

3. Calculate the average $\text{C}-\text{O}$ bond order in the carboxylate ion ($\text{RCOO}^-$) and compare it with that of the carbonate ion ($\text{CO}_3^{2-}$).

<details>
<summary>Show Answer & Explanation</summary>

In the carboxylate ion ($\text{RCOO}^-$), there are $2$ equivalent canonical structures (one $\text{C}=\text{O}$ bond and one $\text{C}-\text{O}^{\ominus}$ bond):

$$
\text{BO}_{\text{RCOO}^-} = \frac{2 + 1}{2} = \frac{3}{2} = 1.5
$$

In the carbonate ion ($\text{CO}_3^{2-}$), there are $3$ equivalent canonical structures:

$$
\text{BO}_{\text{CO}_3^{2-}} = \frac{2 + 1 + 1}{3} = 1.33
$$

Therefore, the $\text{C}-\text{O}$ bond order in $\text{RCOO}^-$ ($1.5$) is greater than that in $\text{CO}_3^{2-}$ ($1.33$).

</details>

