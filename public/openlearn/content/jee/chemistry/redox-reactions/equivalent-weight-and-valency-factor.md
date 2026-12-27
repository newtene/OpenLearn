## Introduction

Imagine you are baking and a recipe calls for "one cup of sweetness." Sugar, honey, and maple syrup all deliver sweetness, yet one cup of each does not taste equally sweet. In chemistry, molecules behave the same way when they react. One mole of $\text{HCl}$ donates one $\text{H}^+$ ion, whereas one mole of $\text{H}_2\text{SO}_4$ donates two $\text{H}^+$ ions. Similarly, one mole of $\text{KMnO}_4$ accepts five electrons in an acidic solution, three electrons in a neutral solution, and only one electron in an alkaline solution.

To compare substances on a level playing field especially during acid–base neutralizations and redox titrations chemists use **equivalent weight** and the **valency factor** (also called the **$n$-factor**). Instead of tracking how many *molecules* react, we track how many *active units* (such as $\text{H}^+$ ions, $\text{OH}^-$ ions, charges, or electrons) are exchanged.

**Prerequisites:** Before starting this lesson, you should be comfortable with molar mass (molecular weight), basic chemical formulas, and calculating oxidation numbers in compounds and ions.

---

## Equivalent Weight and the Valency Factor ($n$-Factor)

Before writing any formula, think about what "equivalent" means. If one molecule of substance A can do twice as much chemical work (donate twice as many $\text{H}^+$ ions or accept twice as many electrons) as one molecule of substance B, then you only need *half* a mole of A to match one mole of B. The mass of a substance that delivers or accepts exactly **one mole of active chemical units** is its equivalent weight.

The **valency factor** (abbreviated **v.f.**) or **$n$-factor** is the number of active units exchanged per mole of the substance in a given reaction. Dividing the molecular weight by this factor gives the equivalent weight:

$$
E = \frac{\text{Molecular weight (}M\text{)}}{\text{Valency factor (v.f.)}} = \frac{\text{Mol. wt.}}{n\text{-factor}}
$$

Once you know the equivalent weight $E$ of a species, you can find how many **equivalents** are present in any given sample mass:

$$
\text{Number of equivalents} = \frac{\text{Mass of sample}}{E}
$$

**Gram equivalent mass:** Equivalent mass is a pure number; when expressed in grams, it is called **gram equivalent mass**. Importantly, the equivalent mass of a substance is not always fixed it can have different values under different reaction conditions because the $n$-factor depends on how the substance actually reacts.

### How Equivalents Simplify Reactions: $N_1V_1 = N_2V_2$ and Molar Ratios

In any acid–base (neutralization) reaction or redox reaction, the **law of equivalence** states that reactants always combine in equal numbers of equivalents:

$$
\text{Equivalents of Substance 1} = \text{Equivalents of Substance 2}
$$

Because normality ($N$) is defined as equivalents per litre of solution, the product $N \times V$ gives the number of equivalents in volume $V$. Therefore, for any acid–base or redox reaction:

$$
N_1 V_1 = N_2 V_2 \quad \text{(always true)}
$$

By contrast, molarity ($M$) only counts moles, not active units per mole, so:

$$
M_1 V_1 = M_2 V_2 \quad \text{(may or may not be true)}
$$

However, since $N = M \times n$ (where $n$ is the $n$-factor), substituting $N_1 = M_1 n_1$ and $N_2 = M_2 n_2$ gives a universal molarity-based equation:

$$
M_1 \times n_1 \times V_1 = M_2 \times n_2 \times V_2 \quad \text{(always true)}
$$

From this relation, if two substances react completely, their moles ($M_1 V_1$ and $M_2 V_2$) are inversely proportional to their $n$-factors. That is, if the ratio of their $n$-factors is:

$$
\frac{n_1}{n_2} = \frac{x}{y}
$$

then the **molar reacting ratio** is the inverse of the equivalent ($n$-factor) ratio:

$$
\text{Molar ratio} = \frac{\text{Moles of 1}}{\text{Moles of 2}} = \frac{y}{x}
$$

```mermaid
flowchart TD
    A["Identify Reaction Type"] --> B["Acid or Base (isolated)"]
    A --> C["Acid-Base Reaction"]
    A --> D["Salt (non-redox)"]
    A --> E["Redox Reaction (OA / RA)"]
    B --> B1["Count total replaceable H+ or OH-"]
    C --> C1["Count H+ or OH- actually replaced"]
    D --> D1["Count total +ve or -ve charge"]
    E --> E1["Count electrons gained or lost per mole"]
```

---

## Valency Factor Calculations for Acids, Bases, and Salts

To apply $E = M / \text{v.f.}$, you first need to determine the valency factor for non-redox species: acids, bases, acid–base reactions, and salts.

### Acids: Counting Replaceable Hydrogen Ions

For an acid (assuming $100\%$ dissociation), the valency factor equals the number of **replaceable $\text{H}^+$ ions** per molecule. Not every hydrogen atom in a formula is acidic only hydrogens bonded to electronegative atoms like oxygen (or halogens) can leave as $\text{H}^+$.

![Structural formula of phosphorous acid (H3PO3) showing two OH groups and one P-H bond](assets/phosphorous-acid.webp)
*Figure: Phosphorous acid (H3PO3) has only two replaceable -OH hydrogens (plus one non-replaceable P-H bond), so its valency factor is 2.*

![Structural formula of phosphoric acid (H3PO4) showing three OH groups attached to phosphorus](assets/phosphoric-acid.webp)
*Figure: Phosphoric acid (H3PO4) has three replaceable -OH hydrogens, giving it a valency factor of 3.*

A classic example is phosphorous acid, $\text{H}_3\text{PO}_3$. Looking at its structure, $\text{H}_3\text{PO}_3$ has a central phosphorus atom double-bonded to one oxygen ($\text{P=O}$), single-bonded to two $-\text{OH}$ groups, and single-bonded directly to one hydrogen atom ($\text{P}-\text{H}$). Because only the two hydrogens on the $-\text{OH}$ groups are replaceable as $\text{H}^+$, its valency factor is $2$, not $3$.

| Acid | Replaceable $\text{H}^+$ Ions (v.f.) | Equivalent Weight ($E$) | Notes |
| :--- | :---: | :---: | :--- |
| $\text{HCl}$ | $1$ | $M / 1$ | Monoprotic acid |
| $\text{H}_2\text{SO}_4$ | $2$ | $M / 2$ | Two replaceable $\text{H}^+$ ions |
| $\text{H}_3\text{PO}_4$ | $3$ | $M / 3$ | Three $-\text{OH}$ groups attached to $\text{P}$ |
| $\text{H}_3\text{PO}_3$ | $2$ | $M / 2$ | Only two replaceable $\text{H}^+$ ions; one $\text{H}$ is directly bonded to $\text{P}$ |
| $\text{CH}_3\text{COOH}$ | $1$ | $M / 1$ | Only the carboxylic $-\text{COOH}$ hydrogen is replaceable |
| $\text{NaH}_2\text{PO}_4$ | $2$ | $M / 2$ | Acidic salt with two replaceable $\text{H}^+$ ions |
| $\text{H}_3\text{BO}_3$ | $1$ | $M / 1$ | Monobasic acid |

### Bases: Counting Replaceable Hydroxide Ions

For a base, the valency factor equals the number of **replaceable $\text{OH}^-$ ions** per formula unit.

| Base | Replaceable $\text{OH}^-$ Ions (v.f.) | Equivalent Weight ($E$) |
| :--- | :---: | :---: |
| $\text{NaOH}$ | $1$ | $M / 1$ |
| $\text{KOH}$ | $1$ | $M / 1$ |
| $\text{Ca(OH)}_2$ | $2$ | $M / 2$ |
| $\text{CsOH}$ | $1$ | $M / 1$ |
| $\text{Al(OH)}_3$ | $3$ | $M / 3$ |

### Acid–Base Reactions: Actual Ions Replaced

An acid or base may contain more replaceable $\text{H}^+$ or $\text{OH}^-$ ions than are actually replaced in a specific reaction. In an acid–base reaction, the valency factor is the **actual number of $\text{H}^+$ or $\text{OH}^-$ ions replaced** per molecule in that reaction:

- For a **base**, v.f. is the number of $\text{H}^+$ ions from the acid replaced per molecule of the base.
- For an **acid**, v.f. is the number of $\text{OH}^-$ ions from the base replaced per molecule of the acid.

Consider these four reactions:

1. $2\text{NaOH} + \text{H}_2\text{SO}_4 \rightarrow \text{Na}_2\text{SO}_4 + 2\text{H}_2\text{O}$
   Here, two molecules of $\text{NaOH}$ replace $2\text{H}^+$ ions from $\text{H}_2\text{SO}_4$. Therefore, each molecule of $\text{NaOH}$ replaces $1\text{H}^+$ ion ($\text{v.f. of NaOH} = 1$), while one molecule of $\text{H}_2\text{SO}_4$ replaces $2\text{OH}^-$ ions ($\text{v.f. of H}_2\text{SO}_4 = 2$).

2. $\text{NaOH} + \text{H}_3\text{PO}_4 \rightarrow \text{NaH}_2\text{PO}_4 + \text{H}_2\text{O}$
   One molecule of $\text{H}_3\text{PO}_4$ replaces only one $\text{OH}^-$ from $\text{NaOH}$. Thus, $\text{v.f. of H}_3\text{PO}_4 = 1$ and $E = \frac{\text{Mol. wt. of H}_3\text{PO}_4}{1}$.

3. $2\text{NaOH} + \text{H}_3\text{PO}_4 \rightarrow \text{Na}_2\text{HPO}_4 + 2\text{H}_2\text{O}$
   One molecule of $\text{H}_3\text{PO}_4$ replaces two $\text{OH}^-$ ions from $\text{NaOH}$. Thus, $\text{v.f. of H}_3\text{PO}_4 = 2$ and $E = \frac{\text{Mol. wt. of H}_3\text{PO}_4}{2}$.

4. $\text{Al(OH)}_3 + \text{HCl} \rightarrow \text{Al(OH)}_2\text{Cl} + \text{H}_2\text{O}$
   One molecule of $\text{Al(OH)}_3$ replaces only one $\text{H}^+$ ion from $\text{HCl}$. Thus, $\text{v.f. of Al(OH)}_3 = 1$ and $E = \frac{\text{Mol. wt. of Al(OH)}_3}{1}$.

### Salts: Total Positive or Negative Charge

For a salt in a non-redox process, the valency factor equals the **total number of positive charges or negative charges** present in one formula unit of the compound. Because a salt is electrically neutral, the total positive charge always equals the magnitude of the total negative charge.

| Salt | Dissociation / Ion Charges | Valency Factor (v.f.) | Equivalent Weight ($E$) |
| :--- | :--- | :---: | :---: |
| $\text{Na}_2\text{CO}_3$ | $2\text{Na}^+$ (total $+2$) and $\text{CO}_3^{2-}$ (total $-2$) | $2$ | $M / 2$ |
| $\text{Fe}_2(\text{SO}_4)_3$ | $2\text{Fe}^{3+}$ (total $2 \times 3 = +6$) and $3\text{SO}_4^{2-}$ (total $-6$) | $6$ | $M / 6$ |
| $\text{FeSO}_4 \cdot 7\text{H}_2\text{O}$ | $\text{Fe}^{2+}$ (total $+2$) and $\text{SO}_4^{2-}$ (total $-2$) | $2$ | $M / 2$ |

---

## Equivalent Weight of Oxidising and Reducing Agents

In a redox reaction, the active unit exchanged is the **electron**.

- An **oxidising agent (oxidant)** oxidises others and reduces itself by **gaining electrons** (its oxidation number decreases). The equivalent weight of an oxidising agent is the weight that accepts one mole of electrons in a chemical reaction:

$$
E_{\text{oxidant}} = \frac{\text{Mol. wt.}}{\text{No. of electrons gained by one mole}}
$$

- A **reducing agent (reductant)** reduces others and oxidises itself by **losing electrons** (its oxidation number increases):

$$
E_{\text{reductant}} = \frac{\text{Mol. wt.}}{\text{No. of electrons lost by one mole}}
$$

### Key Examples of Oxidants and Reductants

**1. Potassium dichromate ($\text{K}_2\text{Cr}_2\text{O}_7$) in acidic medium:**

![Structural formula of potassium dichromate (K2Cr2O7)](assets/potassium-dichromate.webp)
*Figure: Potassium dichromate (K2Cr2O7), containing two Cr(+6) atoms that gain a total of 6 electrons in acidic medium.*

$$
6\text{e}^- + \text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ \rightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}
$$

Here, $1$ mole of $\text{Cr}_2\text{O}_7^{2-}$ gains $6$ moles of electrons (each $\text{Cr}$ changes from $+6$ to $+3$, and there are $2$ Cr atoms). Therefore:

$$
E_{\text{K}_2\text{Cr}_2\text{O}_7} = \frac{\text{Mol. wt. of K}_2\text{Cr}_2\text{O}_7}{6} = \frac{M}{6}
$$

**2. Oxalate ion ($\text{C}_2\text{O}_4^{2-}$) in acidic medium:**

$$
\text{C}_2\text{O}_4^{2-} \rightarrow 2\text{CO}_2 + 2\text{e}^-
$$

Total electrons lost per mole of $\text{C}_2\text{O}_4^{2-}$ is $2$ (two carbon atoms go from $+3$ to $+4$). Therefore:

$$
E_{\text{C}_2\text{O}_4^{2-}} = \frac{M}{2}
$$

**3. Thiosulphate ion ($\text{S}_2\text{O}_3^{2-}$) as a reducing agent:**

$$
2\text{S}_2\text{O}_3^{2-} \rightarrow \text{S}_4\text{O}_6^{2-} + 2\text{e}^-
$$

Notice carefully: $2$ moles of $\text{S}_2\text{O}_3^{2-}$ lose $2$ moles of electrons, which means $1$ mole of $\text{S}_2\text{O}_3^{2-}$ loses $1$ mole of electrons. Therefore, the equivalent weight of $\text{S}_2\text{O}_3^{2-}$ is:

$$
E_{\text{S}_2\text{O}_3^{2-}} = \frac{2M}{2} = \frac{M}{1} = M
$$

### Case Study: Potassium Permanganate Across Three Media

A single compound can have different equivalent weights under different conditions because the number of electrons gained or lost depends on the reaction medium. Potassium permanganate ($\text{KMnO}_4$, molar mass $= 158\text{ g/mol}$) is the classic example, acting as an oxidant in every medium with different strengths:

![Structural formula of the permanganate ion (MnO4-)](assets/permanganate-ion.webp)
*Figure: The permanganate ion (MnO4-), where manganese is in the +7 oxidation state before gaining 5, 3, or 1 electron depending on the medium.*

- **Acidic medium ($\text{H}^+$):** $\text{MnO}_4^-$ is reduced to $\text{Mn}^{2+}$ (oxidation state changes from $+7$ to $+2$). Since $5$ electrons are gained per mole:

$$
E = \frac{158}{5} = 31.6
$$

- **Neutral medium ($\text{H}_2\text{O}$):** $\text{MnO}_4^-$ is reduced to $\text{Mn}^{4+}$ as $\text{MnO}_2$ (oxidation state changes from $+7$ to $+4$). Since $3$ electrons are gained per mole:

$$
E = \frac{158}{3} = 52.7
$$

- **Alkaline medium ($\text{OH}^-$):** $\text{MnO}_4^-$ is reduced to $\text{MnO}_4^{2-}$ (oxidation state changes from $+7$ to $+6$). Since $1$ electron is gained per mole:

$$
E = \frac{158}{1} = 158
$$

Because $\text{KMnO}_4$ accepts the most electrons per mole in acidic medium and the fewest in alkaline medium, its **oxidant strength order** is:

$$
\text{Acidic medium} > \text{Neutral medium} > \text{Alkaline medium}
$$

---

## Summary Table of 11 Common Oxidising and Reducing Agents

The table below collects the 11 most common oxidising agents (O.A.) and reducing agents (R.A.), their balanced half-reactions, electron counts, and equivalent weights.

| Species (Role) | Changed To | Half-Reaction / Change | Electrons | Equivalent Weight ($E$) |
| :--- | :--- | :--- | :---: | :---: |
| $\text{MnO}_4^-$ (O.A.) | $\text{Mn}^{2+}$ in acidic medium | $\text{MnO}_4^- + 8\text{H}^+ + 5\text{e}^- \rightarrow \text{Mn}^{2+} + 4\text{H}_2\text{O}$ | $5$ | $M / 5$ |
| $\text{MnO}_4^-$ (O.A.) | $\text{MnO}_2$ in neutral medium | $\text{MnO}_4^- + 3\text{e}^- + 2\text{H}_2\text{O} \rightarrow \text{MnO}_2 + 4\text{OH}^-$ | $3$ | $M / 3$ |
| $\text{MnO}_4^-$ (O.A.) | $\text{MnO}_4^{2-}$ in basic medium | $\text{MnO}_4^- + \text{e}^- \rightarrow \text{MnO}_4^{2-}$ | $1$ | $M / 1$ |
| $\text{Cr}_2\text{O}_7^{2-}$ (O.A.) | $\text{Cr}^{3+}$ in acidic medium | $\text{Cr}_2\text{O}_7^{2-} + 14\text{H}^+ + 6\text{e}^- \rightarrow 2\text{Cr}^{3+} + 7\text{H}_2\text{O}$ | $6$ | $M / 6$ |
| $\text{MnO}_2$ (O.A.) | $\text{Mn}^{2+}$ in acidic medium | $\text{MnO}_2 + 4\text{H}^+ + 2\text{e}^- \rightarrow \text{Mn}^{2+} + 2\text{H}_2\text{O}$ | $2$ | $M / 2$ |
| $\text{Cl}_2$ (O.A.) in bleaching powder | $\text{Cl}^-$ | $\text{Cl}_2 + 2\text{e}^- \rightarrow 2\text{Cl}^-$ | $2$ | $M / 2$ |
| $\text{CuSO}_4$ (O.A.) in iodometric titration | $\text{Cu}^+$ | $\text{Cu}^{2+} + \text{e}^- \rightarrow \text{Cu}^+$ | $1$ | $M / 1$ |
| $\text{S}_2\text{O}_3^{2-}$ (R.A.) | $\text{S}_4\text{O}_6^{2-}$ | $2\text{S}_2\text{O}_3^{2-} \rightarrow \text{S}_4\text{O}_6^{2-} + 2\text{e}^-$ (for two ions) | $2$ (for 2 ions) | $M / 1$ per mole ($2M / 2$) |
| $\text{H}_2\text{O}_2$ (O.A.) | $\text{H}_2\text{O}$ | $\text{H}_2\text{O}_2 + 2\text{H}^+ + 2\text{e}^- \rightarrow 2\text{H}_2\text{O}$ | $2$ | $M / 2$ |
| $\text{H}_2\text{O}_2$ (R.A.) | $\text{O}_2$ | $\text{H}_2\text{O}_2 \rightarrow \text{O}_2 + 2\text{H}^+ + 2\text{e}^-$ ($\text{O}$ is $-1$ per atom) | $2$ | $M / 2$ |
| $\text{Fe}^{2+}$ (R.A.) | $\text{Fe}^{3+}$ | $\text{Fe}^{2+} \rightarrow \text{Fe}^{3+} + \text{e}^-$ | $1$ | $M / 1$ |

---

## Worked Examples

### Example 1: Molecular Weight of $\text{KMnO}_4$ in Acidic vs. Neutral Medium (MCQ)

**Problem:** Molecular weight of $\text{KMnO}_4$ in acidic medium and neutral medium will be respectively:
(A) $7 \times \text{equivalent wt.}$ and $2 \times \text{equivalent wt.}$
(B) $5 \times \text{equivalent wt.}$ and $3 \times \text{equivalent wt.}$
(C) $4 \times \text{equivalent wt.}$ and $5 \times \text{equivalent wt.}$
(D) $2 \times \text{equivalent wt.}$ and $4 \times \text{equivalent wt.}$

**Idea / Strategy:** Rearrange $E = M / n$ to $M = n \times E$, and find the $n$-factor from the oxidation state change of $\text{Mn}$ in each medium.

**Step 1 (Acidic medium):** Manganese reduces from $\text{Mn}^{7+}$ to $\text{Mn}^{2+}$. The change in oxidation number is $|+7 - (+2)| = 5$, so $n = 5$. Thus:

$$
\text{Molecular weight} = 5 \times \text{equivalent wt.}
$$

**Step 2 (Neutral medium):** Manganese reduces from $\text{Mn}^{7+}$ to $\text{Mn}^{4+}$. The change in oxidation number is $|+7 - (+4)| = 3$, so $n = 3$. Thus:

$$
\text{Molecular weight} = 3 \times \text{equivalent wt.}
$$

**Answer:** **(B)** $5 \times \text{equivalent wt.}$ and $3 \times \text{equivalent wt.}$

---

### Example 2: Equivalent Weight of $\text{K}_2\text{Cr}_2\text{O}_7$ in Acidic Medium (MCQ)

**Problem:** In acidic medium, the equivalent weight of $\text{K}_2\text{Cr}_2\text{O}_7$ (Mol. wt. $= M$) is:
(A) $M/3$
(B) $M/4$
(C) $M/6$
(D) $M/2$

**Idea / Strategy:** Track the oxidation state change for *all* chromium atoms present in one formula unit of $\text{K}_2\text{Cr}_2\text{O}_7$.

**Step 1:** In acidic medium, $\text{K}_2\text{Cr}_2\text{O}_7$ is reduced to $\text{Cr}^{3+}$.

**Step 2:** Each $\text{Cr}$ atom goes from $+6$ to $+3$ (a change of $3$). Since there are $2$ chromium atoms in $\text{K}_2\text{Cr}_2\text{O}_7$, the valency factor is $2 \times 3 = 6$.

**Step 3:** Substitute into $E = M / \text{v.f.}$:

$$
E = \frac{M}{6}
$$

**Answer:** **(C)** $M/6$

---

### Example 3: Seven-Part $n$-Factor Calculation

**Problem:** Find the $n$-factor in the following chemical changes:
(i) $\text{KMnO}_4 \xrightarrow{\text{H}^+} \text{Mn}^{2+}$
(ii) $\text{KMnO}_4 \xrightarrow{\text{H}_2\text{O}} \text{Mn}^{4+}$
(iii) $\text{KMnO}_4 \xrightarrow{\text{OH}^-} \text{Mn}^{6+}$
(iv) $\text{K}_2\text{Cr}_2\text{O}_7 \xrightarrow{\text{H}^+} \text{Cr}^{3+}$
(v) $\text{C}_2\text{O}_4^{2-} \rightarrow \text{CO}_2$
(vi) $\text{FeSO}_4 \rightarrow \text{Fe}_2\text{O}_3$
(vii) $\text{Fe}_2\text{O}_3 \rightarrow \text{FeSO}_4$

**Idea / Strategy:** For any redox change, calculate $n = |(\text{number of atoms in reactant formula}) \times (\text{initial O.N.}) - (\text{same number of atoms}) \times (\text{final O.N.})|$.

**(i) $\text{KMnO}_4 \xrightarrow{\text{H}^+} \text{Mn}^{2+}$:** Under acidic conditions, $\text{Mn}$ goes from $+7$ to $+2$. With $1$ $\text{Mn}$ atom per formula unit:

$$
n = |1 \times (+7) - 1 \times (+2)| = 5
$$

**(ii) $\text{KMnO}_4 \xrightarrow{\text{H}_2\text{O}} \text{Mn}^{4+}$:** Under neutral or weakly basic conditions, $\text{Mn}$ goes from $+7$ to $+4$:

$$
n = |1 \times (+7) - 1 \times (+4)| = 3
$$

**(iii) $\text{KMnO}_4 \xrightarrow{\text{OH}^-} \text{Mn}^{6+}$:** Under basic conditions, $\text{Mn}$ goes from $+7$ to $+6$:

$$
n = |1 \times (+7) - 1 \times (+6)| = 1
$$

**(iv) $\text{K}_2\text{Cr}_2\text{O}_7 \xrightarrow{\text{H}^+} \text{Cr}^{3+}$:** Under acidic conditions, $2$ $\text{Cr}$ atoms go from $+6$ to $+3$ (note that $\text{K}_2\text{Cr}_2\text{O}_7$ does not react this way under basic conditions):

$$
n = |2 \times (+6) - 2 \times (+3)| = 6
$$

**(v) $\text{C}_2\text{O}_4^{2-} \rightarrow \text{CO}_2$:** Oxalate ion is oxidised to $\text{CO}_2$; $2$ $\text{C}$ atoms go from $+3$ to $+4$:

$$
n = |2 \times (+3) - 2 \times (+4)| = 2
$$

**(vi) $\text{FeSO}_4 \rightarrow \text{Fe}_2\text{O}_3$:** Ferrous ions ($\text{Fe}^{2+}$) are oxidised to ferric ions ($\text{Fe}^{3+}$). There is $1$ $\text{Fe}$ atom in $\text{FeSO}_4$:

$$
n = |1 \times (+2) - 1 \times (+3)| = 1
$$

**(vii) $\text{Fe}_2\text{O}_3 \rightarrow \text{FeSO}_4$:** Ferric ions ($\text{Fe}^{3+}$) are reduced to ferrous ions ($\text{Fe}^{2+}$). Because $\text{Fe}_2\text{O}_3$ has $2$ $\text{Fe}$ atoms per formula unit:

$$
n = |2 \times (+3) - 2 \times (+2)| = 2
$$

---

### Example 4: Molar Reacting Ratio of $\text{Ba}_3(\text{PO}_4)_2$ and $\text{AlCl}_3$

**Problem:** Calculate the molar ratio in which $\text{Ba}_3(\text{PO}_4)_2$ and $\text{AlCl}_3$ would react.

**Idea / Strategy:** Find the $n$-factor (total positive or negative charge) for each salt, then take the inverse of the $n$-factor ratio.

**Step 1:** Find the $n$-factor of $\text{Ba}_3(\text{PO}_4)_2$. Each $\text{Ba}^{2+}$ ion carries $+2$, and there are $3$ $\text{Ba}^{2+}$ ions:

$$
n_1 = 3 \times (+2) = 6
$$

**Step 2:** Find the $n$-factor of $\text{AlCl}_3$. Each $\text{Al}^{3+}$ ion carries $+3$, and there is $1$ $\text{Al}^{3+}$ ion:

$$
n_2 = 1 \times (+3) = 3
$$

**Step 3:** Take the ratio of $n$-factors and invert it to get the molar ratio:

$$
\frac{n_1}{n_2} = \frac{6}{3} \implies \text{Molar ratio} = \frac{3}{6} = \frac{1}{2}
$$

**Answer:** $\text{Ba}_3(\text{PO}_4)_2$ and $\text{AlCl}_3$ react in a **$1 : 2$** molar ratio.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Equivalent Weight ($E$) | $E = \dfrac{M}{\text{v.f.}}$ | Molar mass $M$ divided by valency factor ($n$-factor); expressed in grams as gram equivalent mass |
| Number of Equivalents | $\text{Eq.} = \dfrac{\text{Mass}}{E}$ | Number of active chemical units (moles $\times$ $n$-factor) in a sample |
| Law of Equivalence (Normality) | $N_1 V_1 = N_2 V_2$ | Always true for complete acid–base or redox reactions; $N$ in $\text{eq/L}$, $V$ in $\text{L}$ or $\text{mL}$ |
| Law of Equivalence (Molarity) | $M_1 n_1 V_1 = M_2 n_2 V_2$ | Always true; links molarity $M$, $n$-factor $n$, and volume $V$ |
| Molar Reacting Ratio | $\dfrac{\text{Moles}_1}{\text{Moles}_2} = \dfrac{n_2}{n_1}$ | Inverse of the $n$-factor (equivalent) ratio |

---

## Common Mistakes and JEE Traps

1. **Counting all hydrogens in an acid instead of replaceable $\text{H}^+$ ions:**
   - *Wrong:* Assuming $\text{H}_3\text{PO}_3$ has $\text{v.f.} = 3$ and $\text{CH}_3\text{COOH}$ has $\text{v.f.} = 4$.
   - *Right:* Only $\text{H}$ atoms bonded to oxygen are ionizable here, so $\text{H}_3\text{PO}_3$ has $\text{v.f.} = 2$ and $\text{CH}_3\text{COOH}$ has $\text{v.f.} = 1$.

2. **Using the maximum possible $n$-factor in a partial acid–base reaction:**
   - *Wrong:* Always using $\text{v.f.} = 3$ for $\text{H}_3\text{PO}_4$ regardless of the equation.
   - *Right:* Check how many $\text{H}^+$ or $\text{OH}^-$ ions are actually replaced in the balanced reaction (for $\text{H}_3\text{PO}_4 + 2\text{NaOH} \rightarrow \text{Na}_2\text{HPO}_4 + 2\text{H}_2\text{O}$, $\text{v.f.} = 2$, not $3$).

3. **Forgetting to multiply by the number of atoms in the reactant formula:**
   - *Wrong:* Writing $n = 3$ for $\text{K}_2\text{Cr}_2\text{O}_7 \rightarrow \text{Cr}^{3+}$ or $n = 1$ for $\text{Fe}_2\text{O}_3 \rightarrow \text{FeSO}_4$.
   - *Right:* $\text{K}_2\text{Cr}_2\text{O}_7$ has $2$ Cr atoms ($n = 2 \times 3 = 6$) and $\text{Fe}_2\text{O}_3$ has $2$ Fe atoms ($n = 2 \times 1 = 2$).

4. **Assuming $M_1 V_1 = M_2 V_2$ always holds:**
   - *Wrong:* Equating $M_1 V_1 = M_2 V_2$ in titrations when $n_1 \neq n_2$.
   - *Right:* Always include the $n$-factors: $M_1 n_1 V_1 = M_2 n_2 V_2$ (or $N_1 V_1 = N_2 V_2$).

---

## Quick Check (Try It Yourself)

**Question 1:** What is the equivalent weight of $\text{Fe}_2(\text{SO}_4)_3$ (molar mass $= M$) as a salt?

<details>
<summary>Show Answer & Explanation</summary>

The valency factor of a salt is the total positive or negative charge per formula unit. $\text{Fe}_2(\text{SO}_4)_3$ contains two $\text{Fe}^{3+}$ ions, giving a total positive charge of $2 \times 3 = 6$. Therefore:

$$E = \frac{M}{6}$$

</details>

**Question 2:** In the reaction $\text{Al(OH)}_3 + \text{HCl} \rightarrow \text{Al(OH)}_2\text{Cl} + \text{H}_2\text{O}$, what is the valency factor of $\text{Al(OH)}_3$?

<details>
<summary>Show Answer & Explanation</summary>

Although $\text{Al(OH)}_3$ has three $\text{OH}^-$ groups, only one $\text{OH}^-$ ion is replaced by $\text{H}^+$ from $\text{HCl}$ in this reaction. Therefore, $\text{v.f.} = 1$ and $E = M / 1$.

</details>

**Question 3:** How many moles of $\text{C}_2\text{O}_4^{2-}$ (oxalate ions) are oxidised by $1$ mole of $\text{MnO}_4^-$ in acidic medium?

<details>
<summary>Show Answer & Explanation</summary>

By the law of equivalence, equivalents of $\text{C}_2\text{O}_4^{2-}$ equal equivalents of $\text{MnO}_4^-$. In acidic medium, $n(\text{MnO}_4^-) = 5$ and $n(\text{C}_2\text{O}_4^{2-}) = 2$. Letting $x$ be the moles of $\text{C}_2\text{O}_4^{2-}$:

$$x \times 2 = 1 \times 5 \implies x = \frac{5}{2} = 2.5\text{ moles}$$

</details>

