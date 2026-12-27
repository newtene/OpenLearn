## Introduction

Every protein in your body is built from $\alpha$-amino acids molecules that carry both an acidic carboxylic acid group ($-\text{COOH}$) and a basic amino group ($-\text{NH}_2$) on the same $\alpha$-carbon atom. Because an acid and a base sit side by side inside the very same molecule, amino acids do not behave like ordinary neutral organic compounds. Instead, they undergo an internal proton transfer that turns them into charged, salt-like species even in pure water.

Think of an amino acid like a bar magnet or a rechargeable battery that has a positive pole at one end and a negative pole at the other, yet carries zero net charge overall. Depending on how acidic or basic the surrounding solution is, this internal balance shifts causing the molecule to carry a net positive charge, a net negative charge, or zero net charge. The exact pH where the positive and negative charges balance out is called the **isoelectric point ($\text{pI}$)**, a property chemists use to separate amino acids by electrophoresis and to predict when they are least soluble in water.

**Prerequisites:** Basic familiarity with Brønsted–Lowry acids and bases (proton donors and acceptors), pH, acid dissociation constants ($\text{p}K_a$), and the general structure of $\alpha$-amino acids ($\text{H}_2\text{N}-\text{CH}(R)-\text{COOH}$).

## Zwitterion Formation and Amphoteric Behavior

Before writing any equilibrium equations, notice the tension built into every $\alpha$-amino acid: the $-\text{COOH}$ group wants to donate a proton ($\text{H}^+$), while the $-\text{NH}_2$ group wants to accept a proton. In a neutral aqueous solution, they resolve this directly with each other.

![Structural comparison of an amino acid in its un-ionized form and its zwitterionic form](assets/amino-acid-zwitterion.webp)
*Figure: An amino acid in its un-ionized form (left) and zwitterionic form (right) after intramolecular proton transfer from the carboxylic acid group to the amino group.*

The $-\text{COOH}$ group loses a proton, and the $-\text{NH}_2$ group of the same molecule picks it up via intramolecular proton transfer. The resulting ion is **dipolar** it carries both a positive charge ($-\text{NH}_3^+$) and a negative charge ($-\text{COO}^-$) but is **overall electrically neutral**. This dipolar ion is called a **zwitterion** (from the German word meaning "two ions").

$$
\text{H}_2\text{N}-\text{CH}(R)-\text{COOH} \rightleftharpoons \text{H}_3\text{N}^+-\text{CH}(R)-\text{COO}^-
$$

Because a zwitterion contains both a proton-accepting carboxylate group ($-\text{COO}^-$) and a proton-donating ammonium group ($-\text{NH}_3^+$), amino acids are **amphoteric** they can react as a base in acidic solutions and as an acid in basic solutions:

- **In strongly acidic medium (low pH):** Excess $\text{H}^+$ ions protonate the $-\text{COO}^-$ group, converting the zwitterion into a **positively charged cation**. When placed in an electric field, this cation migrates toward the **cathode** (negative electrode).

$$
\text{H}_3\text{N}^+-\text{CH}(R)-\text{COO}^- + \text{H}^+(aq) \longrightarrow \text{H}_3\text{N}^+-\text{CH}(R)-\text{COOH}
$$

- **In strongly basic medium (high pH):** Hydroxide ions ($\text{OH}^-$) remove a proton from the $-\text{NH}_3^+$ group, converting the zwitterion into a **negatively charged anion**. In an electric field, this anion migrates toward the **anode** (positive electrode).

$$
\text{H}_3\text{N}^+-\text{CH}(R)-\text{COO}^- + \text{OH}^-(aq) \longrightarrow \text{H}_2\text{N}-\text{CH}(R)-\text{COO}^- + \text{H}_2\text{O}
$$

```mermaid
flowchart LR
    A["Acidic Medium (Low pH): Cation H3N+-CH(R)-COOH (Migrates to Cathode)"] -->|"+ OH- / Increase pH"| B["Intermediate pH (pI): Zwitterion H3N+-CH(R)-COO- (No Migration)"]
    B -->|"+ H+ / Decrease pH"| A
    B -->|"+ OH- / Increase pH"| C["Basic Medium (High pH): Anion H2N-CH(R)-COO- (Migrates to Anode)"]
    C -->|"+ H+ / Decrease pH"| B
```

## Isoelectric Point (pI) of Neutral Amino Acids

If an amino acid migrates toward the cathode at low pH and toward the anode at high pH, there must be an intermediate pH where the two tendencies cancel out. At this specific pH, the amino acid exists predominantly as the neutral dipolar ion (zwitterion), the concentrations of cations and anions are equal, and the amino acid shows **no net tendency to migrate** in an electric field. This pH is defined as the **isoelectric point ($\text{pI}$)**.

![Glycine speciation diagram showing cation, zwitterion, and anion fractions across pH and the isoelectric point](assets/glycine-pi.webp)
*Figure: Speciation of glycine as a function of pH, illustrating the predominance of the zwitterion at the isoelectric point.*

Two important experimental consequences follow from the isoelectric point:
1. **Minimum solubility:** Amino acids have their **minimum aqueous solubility** at their isoelectric points because the neutral zwitterions attract each other strongly and aggregate rather than dissolving.
2. **Electrophoresis separation:** Electrophoresis separates mixtures of amino acids based on their $\text{pI}$ values:
   - If solution $\text{pH} < \text{pI}$, the amino acid is positively charged and moves toward the **cathode**.
   - If solution $\text{pH} > \text{pI}$, the amino acid is negatively charged and moves toward the **anode**.

### Calculating pI for Neutral Amino Acids

A **neutral amino acid** has an equal number of amino and carboxylic acid groups (one $-\text{NH}_2$ and one $-\text{COOH}$, with a non-ionizable side chain $R$). It has two acid dissociation constants: $\text{p}K_{a1}$ (for the $-\text{COOH}$ group) and $\text{p}K_{a2}$ (for the $-\text{NH}_3^+$ group). Since the neutral zwitterion sits directly between the cationic form (controlled by $\text{p}K_{a1}$) and the anionic form (controlled by $\text{p}K_{a2}$), the isoelectric point is the arithmetic mean of the two $\text{p}K_a$ values:

![Titration curve of glycine showing pH versus equivalents of base added](assets/glycine-titration-curve.webp)
*Figure: Acid-base titration curve of glycine illustrating the buffering regions around pKa1 and pKa2 and the inflection at the isoelectric point.*

$$
\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}
$$

For neutral amino acids, the $\text{pI}$ typically ranges between $5.1$ and $6.5$. The table below lists examples of neutral amino acids and their isoelectric points:

| Amino Acid | Three-Letter Symbol | One-Letter Symbol | Isoelectric Point ($\text{pI}$) |
| :--- | :--- | :--- | :--- |
| Glycine | Gly | G | $5.97$ (often rounded to $6.0$) |
| Alanine | Ala | A | $6.0$ |
| Valine | Val | V | $5.96$ |
| Leucine | Leu | L | $5.98$ |

## Isoelectric Point of Acidic Amino Acids

An **acidic amino acid** contains more carboxylic acid groups than amino groups (two $-\text{COOH}$ groups and one $-\text{NH}_2$ group), such as **aspartic acid** and **glutamic acid**. Because of the extra acidic $-\text{COOH}$ group on the side chain, it takes a much more acidic solution (more $\text{H}^+$ ions) to suppress ionization and reach electrical neutrality. Therefore, for acidic amino acids, $\text{pI} < 7$ (typically around $\text{pH } 3$).

To see why, trace the stepwise deprotonation of **aspartic acid** starting from its fully protonated form (conjugate acid of the zwitterion) at very low pH:

### Stepwise Equilibria of Aspartic Acid

1. **Conjugate acid of zwitterion (net charge $+1$):** Both $-\text{COOH}$ groups are protonated, and the amino group is $-\text{NH}_3^+$:
   

$$
\text{HO}_2\text{C}-\text{CH}_2-\text{CH}(\text{NH}_3^+)-\text{CO}_2\text{H}
$$

2. **First deprotonation ($\text{p}K_{a1} = 1.88$):** The $\alpha$-carboxylic acid loses a proton to form the neutral **zwitterion (net charge $0$)**:
   

$$
\text{HO}_2\text{C}-\text{CH}_2-\text{CH}(\text{NH}_3^+)-\text{CO}_2^-
$$

3. **Second deprotonation ($\text{p}K_{a2}\text{ side chain} = 3.65$):** The side-chain $-\text{COOH}$ group loses a proton to form the **monoanion (net charge $-1$)**:
   

$$
^-\text{O}_2\text{C}-\text{CH}_2-\text{CH}(\text{NH}_3^+)-\text{CO}_2^-
$$

4. **Third deprotonation ($\text{p}K_{a3} = 9.60$):** The $-\text{NH}_3^+$ group loses a proton to form the **dianion (net charge $-2$)**:
   

$$
^-\text{O}_2\text{C}-\text{CH}_2-\text{CH}(\text{NH}_2)-\text{CO}_2^-
$$

Notice which two $\text{p}K_a$ values bracket the neutral zwitterion (net charge $0$): $\text{p}K_{a1} = 1.88$ and $\text{p}K_{a2}\text{ (side chain)} = 3.65$. Averaging these two gives the isoelectric point of aspartic acid:

$$
\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2} = \frac{1.88 + 3.65}{2} = \frac{5.53}{2} = 2.765 \approx 2.77
$$

This matches the general rule that acidic amino acids have $\text{pI}$ values around $3$.

## Isoelectric Point of Basic Amino Acids

A **basic amino acid** contains more basic groups than carboxylic acid groups, such as **lysine**, **arginine**, and **histidine**. Because of the extra basic group on the side chain, the molecule retains a positive charge even at neutral pH. You must make the solution basic (increase the pH) to remove enough protons to reach electrical neutrality. Consequently, for basic amino acids, $\text{pI} > 7$.

Let us trace **lysine** to see which two $\text{p}K_a$ values bracket its neutral zwitterion:
1. At very low pH, lysine exists as the **conjugate acid of the zwitterion (net charge $+2$)**:
   

$$
\text{H}_3\text{N}^+(\text{CH}_2)_4\text{CH}(\text{NH}_3^+)\text{CO}_2\text{H}
$$

2. At $\text{p}K_{a1} = 2.18$, the $-\text{COOH}$ group deprotonates to give a species with **net charge $+1$**:
   

$$
\text{H}_3\text{N}^+(\text{CH}_2)_4\text{CH}(\text{NH}_3^+)\text{CO}_2^-
$$

3. At $\text{p}K_{a2} = 8.95$, the $\alpha$-ammonium group deprotonates to form the neutral **zwitterion (net charge $0$)**.
4. At $\text{p}K_{a3}\text{ (side chain)} = 10.53$, the side-chain ammonium group deprotonates to form the **anion (net charge $-1$)**:
   

$$
\text{H}_2\text{N}(\text{CH}_2)_4\text{CH}(\text{NH}_2)\text{CO}_2^-
$$

Because the neutral zwitterion lies between the second and third deprotonation steps ($\text{p}K_{a2}$ and $\text{p}K_{a3}$), the isoelectric point formula for a basic amino acid is:

$$
\text{pI} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}
$$

For lysine, this gives:

$$
\text{pI} = \frac{8.95 + 10.53}{2} = \frac{19.48}{2} = 9.74
$$

## Worked Examples

### Example 1: Finding the Charge and Migration Direction of Alanine

**Idea / Strategy:** Compare the given solution pH with the isoelectric point of alanine ($\text{pI} = 6.0$). Recall that if $\text{pH} < \text{pI}$, the amino acid is positively charged (moves toward the cathode); if $\text{pH} > \text{pI}$, it is negatively charged (moves toward the anode); and if $\text{pH} = \text{pI}$, it exists as the neutral zwitterion.

Predict the predominant structure and direction of migration of alanine ($\text{pI} = 6.0$) in an electric field at (a) $\text{pH } 2.5$, (b) $\text{pH } 6.0$, and (c) $\text{pH } 10.5$.

- **(a) At $\text{pH } 2.5$:** Since $2.5 < 6.0$ ($\text{pH} < \text{pI}$), the solution is strongly acidic relative to $\text{pI}$. The carboxylate group is protonated to $-\text{COOH}$, giving the **cation** $\text{H}_3\text{N}^+-\text{CH}(\text{CH}_3)-\text{COOH}$. It carries a $+1$ charge and migrates toward the **cathode**.
- **(b) At $\text{pH } 6.0$:** Since $\text{pH} = \text{pI}$, alanine exists predominantly as the neutral **zwitterion** $\text{H}_3\text{N}^+-\text{CH}(\text{CH}_3)-\text{COO}^-$. It has zero net charge and shows **no migration**.
- **(c) At $\text{pH } 10.5$:** Since $10.5 > 6.0$ ($\text{pH} > \text{pI}$), the solution is strongly basic relative to $\text{pI}$. The ammonium group loses a proton, giving the **anion** $\text{H}_2\text{N}-\text{CH}(\text{CH}_3)-\text{COO}^-$. It carries a $-1$ charge and migrates toward the **anode**.

### Example 2: Calculating the Isoelectric Point of an Acidic Amino Acid

**Idea / Strategy:** Identify the amino acid as acidic (two $-\text{COOH}$ groups, one $-\text{NH}_2$ group). The neutral zwitterion sits between the two lowest $\text{p}K_a$ values ($\text{p}K_{a1}$ and $\text{p}K_{a2}$), so average $\text{p}K_{a1}$ and $\text{p}K_{a2}$ and ignore $\text{p}K_{a3}$.

Calculate the isoelectric point of aspartic acid given $\text{p}K_{a1} = 1.88$, $\text{p}K_{a2}\text{ (side chain)} = 3.65$, and $\text{p}K_{a3} = 9.60$.

1. Identify the species at each step: the $+1$ cation loses a proton at $\text{p}K_{a1} = 1.88$ to form the neutral zwitterion ($0$ charge).
2. The zwitterion loses a proton from its side-chain $-\text{COOH}$ at $\text{p}K_{a2} = 3.65$ to form the $-1$ anion.
3. Average the two $\text{p}K_a$ values that bracket the zwitterion:

$$
\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2} = \frac{1.88 + 3.65}{2} = \frac{5.53}{2} = 2.765 \approx 2.77
$$

### Example 3: Separating a Mixture of Amino Acids by Electrophoresis

**Idea / Strategy:** Compare the $\text{pI}$ of each amino acid with the buffer pH. An amino acid with $\text{pI} > \text{pH}$ is positively charged (moves to the cathode), an amino acid with $\text{pI} < \text{pH}$ is negatively charged (moves to the anode), and one with $\text{pI} \approx \text{pH}$ remains near the origin.

A mixture of **arginine** (basic, $\text{pI} > 7$), **alanine** (neutral, $\text{pI} = 6.0$), and **aspartic acid** (acidic, $\text{pI} \approx 2.77$) is placed at the center of a filter paper strip buffered at $\text{pH } 6.0$, and an electric field is applied. Predict where each amino acid moves.

1. **Alanine ($\text{pI} = 6.0$):** Since $\text{pH} = \text{pI}$, alanine exists as a neutral zwitterion and **stays at the center** (no net migration).
2. **Arginine ($\text{pI} > 7$):** Since $\text{pH } (6.0) < \text{pI}$, arginine is positively charged and migrates toward the **cathode**.
3. **Aspartic acid ($\text{pI} \approx 2.77$):** Since $\text{pH } (6.0) > \text{pI}$, aspartic acid is negatively charged and migrates toward the **anode**.

## Quick Formula Summary

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| $\text{pI}$ for neutral amino acid | $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$ | Dimensionless pH value (typically $5.1$ to $6.5$) |
| $\text{pI}$ for acidic amino acid | $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$ | Average of the two acidic $-\text{COOH}$ $\text{p}K_a$ values ($\text{pI} < 7$, around $3$) |
| $\text{pI}$ for basic amino acid | $\text{pI} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$ | Average of the two basic $-\text{NH}_3^+$ $\text{p}K_a$ values ($\text{pI} > 7$) |
| Electrophoresis migration rule | $\text{pH} < \text{pI} \implies \text{cation}$ | Moves to cathode if $\text{pH} < \text{pI}$; moves to anode if $\text{pH} > \text{pI}$ |

## Common Mistakes and JEE Traps

- **Trap 1: Averaging all three $\text{p}K_a$ values for acidic or basic amino acids.**
  - *Wrong:* Computing $\text{pI} = \frac{\text{p}K_{a1} + \text{p}K_{a2} + \text{p}K_{a3}}{3}$ for aspartic acid or lysine.
  - *Right:* Always average **only the two $\text{p}K_a$ values that bracket the neutral zwitterion**: $\frac{\text{p}K_{a1} + \text{p}K_{a2}}{2}$ for acidic amino acids, and $\frac{\text{p}K_{a2} + \text{p}K_{a3}}{2}$ for basic amino acids.
- **Trap 2: Confusing cathode and anode migration directions.**
  - *Wrong:* Assuming cations move to the anode because "cation" and "anode" sound similar in charge, or forgetting that $\text{pH} < \text{pI}$ means excess $\text{H}^+$ is present.
  - *Right:* When $\text{pH} < \text{pI}$, the amino acid is protonated to a **positively charged cation** and migrates to the **cathode** (negative electrode). When $\text{pH} > \text{pI}$, it is deprotonated to a **negatively charged anion** and migrates to the **anode** (positive electrode).
- **Trap 3: Assuming amino acids have maximum solubility at their isoelectric point.**
  - *Wrong:* Thinking that because a zwitterion is "ionic," it must be most soluble in water at $\text{pH} = \text{pI}$.
  - *Right:* Amino acids have **minimum aqueous solubility** at their isoelectric point because they carry zero net charge and attract one another strongly.

## Quick Check (Try It Yourself)

**Question 1:** Explain why an $\alpha$-amino acid exists as a zwitterion in neutral aqueous solution and why this makes it amphoteric.

<details>
<summary>Show Answer & Explanation</summary>

In a neutral solution, the acidic $-\text{COOH}$ group donates a proton to the basic $-\text{NH}_2$ group of the same molecule via intramolecular proton transfer, forming the dipolar ion $\text{H}_3\text{N}^+-\text{CH}(R)-\text{COO}^-$ (zwitterion). Because it possesses both a basic carboxylate group ($-\text{COO}^-$, which can accept $\text{H}^+$ in acid) and an acidic ammonium group ($-\text{NH}_3^+$, which can donate $\text{H}^+$ to $\text{OH}^-$ in base), it behaves as both an acid and a base (amphoteric).

</details>

**Question 2:** Calculate the isoelectric point of lysine given $\text{p}K_{a1} = 2.18$, $\text{p}K_{a2} = 8.95$, and $\text{p}K_{a3}\text{ (side chain)} = 10.53$.

<details>
<summary>Show Answer & Explanation</summary>

Lysine is a basic amino acid, so its neutral zwitterion sits between $\text{p}K_{a2}$ and $\text{p}K_{a3}$:

$$
\text{pI} = \frac{\text{p}K_{a2} + \text{p}K_{a3}}{2} = \frac{8.95 + 10.53}{2} = \frac{19.48}{2} = 9.74
$$

</details>

**Question 3:** At $\text{pH } 4.0$, in which direction will glycine ($\text{pI} = 6.0$) and aspartic acid ($\text{pI} = 2.77$) migrate during electrophoresis?

<details>
<summary>Show Answer & Explanation</summary>

- **Glycine ($\text{pI} = 6.0$):** Since $\text{pH } (4.0) < \text{pI } (6.0)$, glycine exists predominantly as a positively charged cation and migrates toward the **cathode**.
- **Aspartic acid ($\text{pI} = 2.77$):** Since $\text{pH } (4.0) > \text{pI } (2.77)$, aspartic acid exists predominantly as a negatively charged anion and migrates toward the **anode**.

</details>

