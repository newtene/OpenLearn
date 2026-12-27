## Introduction

Every time you taste sour lemon juice or wash your hands with slippery soap, you are interacting with **acids** and **bases**. In chemistry, understanding how acids and bases behave is essential because they drive everything from digestion in your stomach to industrial chemical manufacturing and environmental water balance.

Think of the three major acid–base theories as three increasingly powerful camera lenses. The **Arrhenius concept** is like a close-up lens that works only inside water, tracking $\text{H}^+$ and $\text{OH}^-$ ions. The **Brønsted–Lowry concept** zooms out to track proton ($\text{H}^+$) transfers in any solvent or gas phase. Finally, the **Lewis concept** gives the widest view of all, looking at electron pairs allowing us to classify reactions that do not even involve hydrogen.

Before diving in, make sure you are comfortable with:

- Writing balanced chemical equations and identifying ionic charges
- The concept of chemical equilibrium and equilibrium constants ($K$)
- Basic base-10 logarithms ($\log_{10} x$)

## Comparing the Three Acid–Base Theories

Each successive theory expands what counts as an acid or a base without invalidating the earlier ones. Every Arrhenius acid or base is also a Brønsted–Lowry acid or base, and every Brønsted–Lowry acid or base fits within the Lewis electronic framework.

```mermaid
flowchart TD
    L["Lewis Concept (Broadest): Electron-pair acceptor (Acid) / donor (Base)"] --> BL["Brønsted–Lowry Concept: Proton donor (Acid) / acceptor (Base)"]
    BL --> A["Arrhenius Concept (Aqueous only): H+ donor (Acid) / OH- donor (Base)"]
```

## The Arrhenius Concept

Proposed for aqueous (water-based) solutions, the Arrhenius concept defines acids and bases by the specific ions they release when dissolved in water.

### Arrhenius Acids and Their Basicity

An **Arrhenius acid** is a substance that gives $\text{H}^+$ ions on dissolving in water ($\text{H}^+$ donor). Common examples include $\text{HNO}_3$, $\text{HClO}_4$, $\text{HCl}$, $\text{HI}$, $\text{HBr}$, $\text{H}_2\text{SO}_4$, and $\text{H}_3\text{PO}_4$.

Depending on how many $\text{H}^+$ ions a single molecule can release in water, Arrhenius acids are classified by their **basicity** (number of ionisable protons):

| Type of Acid | Definition | General Formula | Examples |
| :--- | :--- | :--- | :--- |
| Monoprotic (Monobasic) | Gives a single $\text{H}^+$ per molecule | $\text{HA}$ | $\text{HNO}_3$, $\text{HCl}$ |
| Diprotic (Dibasic) | Gives two $\text{H}^+$ per molecule | $\text{H}_2\text{A}$ | $\text{H}_2\text{SO}_4$, $\text{H}_3\text{PO}_3$ |
| Triprotic (Tribasic) | Gives three $\text{H}^+$ per molecule | $\text{H}_3\text{A}$ | $\text{H}_3\text{PO}_4$ |

Notice that $\text{H}_3\text{PO}_3$ has three hydrogen atoms in its formula, yet it is **diprotic (dibasic)** because only two of its hydrogens are ionisable as $\text{H}^+$ in water.

### Arrhenius Bases and Their Acidity

An **Arrhenius base** is any substance that releases $\text{OH}^-$ (hydroxyl) ions in water ($\text{OH}^-$ ion donor).

Just as acids are classified by the number of $\text{H}^+$ ions they donate, Arrhenius bases are classified by their **acidity** (number of $\text{OH}^-$ ions released per molecule):

| Type of Base | Definition | Examples |
| :--- | :--- | :--- |
| Monohydroxic (Monoacidic) | Gives a single $\text{OH}^-$ per molecule | $\text{CsOH}$, $\text{RbOH}$, $\text{NH}_4\text{OH}$ |
| Dihydroxic (Diacidic) | Gives two $\text{OH}^-$ per molecule | $\text{Ba(OH)}_2$, $\text{Ca(OH)}_2$ |
| Trihydroxic (Triacidic) | Gives three $\text{OH}^-$ per molecule | $\text{Fe(OH)}_3$ |

## Quantitative Strength of Acids and Bases

Not all acids or bases ionise to the same extent in water. Strong acids and bases dissociate completely ($\alpha = 1$), whereas weak acids and bases ionise only partially ($\alpha < 1$). To compare weak acids or bases quantitatively, we use their equilibrium dissociation constants.

### Ionisation Constants ($K_a$ and $K_b$)

For a weak monoprotic acid $\text{HA}$ ionising in water:

$$
\text{HA} \rightleftharpoons \text{H}^+ + \text{A}^-
$$

The **dissociation (or ionisation) constant of the acid**, $K_a$, is given by the law of mass action:

$$
K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}
$$

Similarly, for a weak monoacidic base $\text{BOH}$ ionising in water:

$$
\text{BOH} \rightleftharpoons \text{B}^+ + \text{OH}^-
$$

The **dissociation (or ionisation) constant of the base**, $K_b$, is:

$$
K_b = \frac{[\text{B}^+][\text{OH}^-]}{[\text{BOH}]}
$$

Because $K_a$ and $K_b$ put the dissociated ions in the numerator, a **larger value of $K_a$ or $K_b$ indicates a stronger acid or base**, respectively.

### The $\text{p}K_a$ and $\text{p}K_b$ Scales

Since $K_a$ and $K_b$ values for weak electrolytes are often very small powers of $10$ (such as $10^{-4}$ or $10^{-10}$), chemists convert them into a more convenient logarithmic scale by taking the negative base-10 logarithm:

$$
\text{p}K_a = -\log K_a
$$

$$
\text{p}K_b = -\log K_b
$$

For example, if an acid has $K_a = 10^{-4}$, then $\text{p}K_a = -\log(10^{-4}) = 4$. Because of the minus sign, **a higher $\text{p}K_a$ value means lower acid strength**, and a higher $\text{p}K_b$ value means lower base strength.

### Relative Strength of Equimolar Weak Acids and Bases

How do we compare the actual degree of ionisation (strength) of two weak acids at the same molar concentration $C$? We can derive the ratio directly from Ostwald's dilution law.

For a weak acid $\text{HA}$ at initial concentration $C$ with degree of dissociation $\alpha$:

$$
K_a = \frac{C\alpha^2}{1 - \alpha}
$$

When $\alpha$ is negligible compared to $1$ ($1 - \alpha \approx 1$), this simplifies to:

$$
K_a = C\alpha^2 \implies \alpha = \sqrt{\frac{K_a}{C}}
$$

Now consider two weak acids, Acid (I) with constant $K_{a1}$ and Acid (II) with constant $K_{a2}$, both at the **same (equimolar) concentration** $C$. Their degrees of dissociation are $\alpha_1 = \sqrt{K_{a1}/C}$ and $\alpha_2 = \sqrt{K_{a2}/C}$. Dividing the two equations cancels $C$:

$$
\frac{\text{Strength of acid (I)}}{\text{Strength of acid (II)}} = \frac{\alpha_1}{\alpha_2} = \sqrt{\frac{K_{a1}}{K_{a2}}}
$$

By the exact same reasoning, for two weak bases at equimolar concentrations with ionisation constants $K_{b1}$ and $K_{b2}$:

$$
\frac{\text{Strength of base (I)}}{\text{Strength of base (II)}} = \sqrt{\frac{K_{b1}}{K_{b2}}}
$$

## The Brønsted–Lowry Concept

The Arrhenius definition cannot explain why ammonia ($\text{NH}_3$) acts as a base in non-aqueous solvents or without containing $\text{OH}^-$ directly. The **Brønsted–Lowry concept** (also called the **conjugate acid–base concept**) solves this by focusing purely on proton ($\text{H}^+$) transfer:

- **Brønsted–Lowry Acid:** A substance that donates $\text{H}^+$ ($\text{H}^+$ donor).
- **Brønsted–Lowry Base:** A substance that accepts $\text{H}^+$ ($\text{H}^+$ acceptor).

### Proton Donors, Acceptors, and Conjugate Acid–Base Pairs

Consider a typical reversible acid–base reaction:

![General Bronsted-Lowry proton transfer reaction showing conjugate acid-base pairs](assets/conjugate-base-reaction-svg.webp)
*Figure: Proton transfer between an acid and a base forming a conjugate base and a conjugate acid.*

$$
\text{HX} + \text{B} \rightleftharpoons \text{HB}^+ + \text{X}^-
$$

- In the **forward reaction**, $\text{HX}$ donates a proton (acting as an **acid**) and $\text{B}$ accepts that proton (acting as a **base**).
- In the **backward reaction**, $\text{HB}^+$ donates a proton (acting as the **conjugate acid** of $\text{B}$) and $\text{X}^-$ accepts a proton (acting as the **conjugate base** of $\text{HX}$).

Two species that transform into each other by the gain or loss of **only one proton ($\text{H}^+$)** form a **conjugate acid–base pair** (here, $\text{HX} / \text{X}^-$ and $\text{HB}^+ / \text{B}$).

Here are three concrete examples of Brønsted–Lowry equilibria:

| Acid | Base | Conjugate Acid | Conjugate Base |
| :--- | :--- | :--- | :--- |
| $\text{HCl}$ | $\text{H}_2\text{O}$ | $\text{H}_3\text{O}^+$ | $\text{Cl}^-$ |
| $\text{HSO}_4^-$ | $\text{NH}_3$ | $\text{NH}_4^+$ | $\text{SO}_4^{2-}$ |
| $[\text{Fe(H}_2\text{O)}_6]^{3+}$ | $\text{H}_2\text{O}$ | $\text{H}_3\text{O}^+$ | $[\text{Fe(H}_2\text{O)}_5\text{(OH)}]^{2+}$ |

### Inverse Strength Relationship and Conjugate Pair Table

There is a fundamental inverse rule for conjugate pairs: **a strong acid has a weak conjugate base, and a weak acid has a strong conjugate base** (and vice versa). If an acid eagerly gives up its proton, the resulting conjugate base has very little tendency to take that proton back.

| Acid | Conjugate Base | Base | Conjugate Acid |
| :--- | :--- | :--- | :--- |
| $\text{HCl}$ | $\text{Cl}^-$ | $\text{NH}_3$ | $\text{NH}_4^+$ |
| $\text{H}_2\text{SO}_4$ | $\text{HSO}_4^-$ | $\text{H}_2\text{O}$ | $\text{H}_3\text{O}^+$ |
| $\text{HSO}_4^-$ | $\text{SO}_4^{2-}$ | $\text{RNH}_2$ | $\text{RNH}_3^+$ |
| $\text{H}_2\text{O}$ | $\text{OH}^-$ | | |

### Amphoteric (Amphiprotic) Substances

Substances that can act as **both** a Brønsted–Lowry acid (proton donor) and a Brønsted–Lowry base (proton acceptor) are called **amphoteric** or **amphiprotic** substances. Water ($\text{H}_2\text{O}$) is the classic example:

- With $\text{HCl}$, water accepts a proton and acts as a **base**:

$$
\text{HCl} + \text{H}_2\text{O} \rightleftharpoons \text{H}_3\text{O}^+ + \text{Cl}^-
$$

- With $\text{NH}_3$, water donates a proton and acts as an **acid**:

$$
\text{NH}_3 + \text{H}_2\text{O} \rightleftharpoons \text{NH}_4^+ + \text{OH}^-
$$

### Classification of Brønsted–Lowry Acids and Bases

Brønsted–Lowry acids and bases are not limited to neutral molecules; they can be **molecular**, **cationic**, or **anionic** species:

| Type | Brønsted–Lowry Acid | Brønsted–Lowry Base |
| :--- | :--- | :--- |
| Molecular | $\text{HCl}$, $\text{HNO}_3$, $\text{HClO}_4$, $\text{H}_2\text{SO}_4$, $\text{H}_3\text{PO}_4$, $\text{H}_2\text{O}$ | $\text{NH}_3$, $\text{N}_2\text{H}_4$, Amines, $\text{H}_2\text{O}$, Alcohols, Ethers |
| Cationic | $\text{NH}_4^+$, $\text{N}_2\text{H}_5^+$, $\text{PH}_4^+$, $[\text{Fe(H}_2\text{O)}_6]^{3+}$, $[\text{Al(H}_2\text{O)}_6]^{3+}$ | $[\text{Fe(H}_2\text{O)}_5\text{OH}]^{2+}$, $[\text{Al(H}_2\text{O)}_5\text{OH}]^{2+}$ |
| Anionic | $\text{HS}^-$, $\text{HSO}_3^-$, $\text{H}_2\text{PO}_4^-$, $\text{HSO}_4^-$, $\text{HCO}_3^-$, $\text{HPO}_4^{2-}$ (all amphiprotic anions) | $\text{Cl}^-$, $\text{Br}^-$, $\text{OH}^-$, $\text{HSO}_4^-$, $\text{CN}^-$, $\text{CO}_3^{2-}$, $\text{SO}_4^{2-}$, $\text{NH}_2^-$, $\text{CH}_3\text{COO}^-$ (all amphiprotic anions) |

Notice that amphiprotic anions such as $\text{HSO}_4^-$ appear in both columns because they can either donate a proton (to form $\text{SO}_4^{2-}$) or accept a proton (to form $\text{H}_2\text{SO}_4$).

## The Lewis Concept (Electronic Concept)

Even the Brønsted–Lowry theory cannot explain acid–base reactions where no proton is transferred at all, such as $\text{BF}_3$ reacting with $\text{NH}_3$. The **Lewis concept** (or **electronic concept**) shifts the focus from protons to **electron pairs**.

### Lewis Acids: Electron-Pair Acceptors

A **Lewis acid** is a molecule or ion that can **accept an electron pair** with the formation of a coordinate bond. Three common categories of Lewis acids are:

- **Electron-deficient molecules:** $\text{BF}_3$, $\text{AlCl}_3$ (central atom has an incomplete octet)
- **Cations:** $\text{H}^+$, $\text{Fe}^{2+}$, $\text{Na}^+$
- **Molecules with vacant orbitals:** $\text{SF}_4$, $\text{PF}_3$

### Lewis Bases: Electron-Pair Donors

A **Lewis base** is any molecule or ion that has a **pair of electrons which can be donated** to form a coordinate bond. Common categories include:

![Formation of the NH3-BF3 Lewis acid-base adduct via electron-pair donation](content/jee/chemistry/chemical-bonding-and-molecular-structure/assets/nh3-bf3-adduct.webp)
*Figure: Lewis base NH3 donating an electron pair to the electron-deficient Lewis acid BF3 to form a coordinate bond.*

- **Molecules with lone pairs:** $\text{NH}_3$, $\text{PH}_3$, $\text{H}_2\text{O}$, $\text{CH}_3\text{OH}$
- **Anions:** $\text{OH}^-$, $\text{H}^-$, $\text{NH}_2^-$

## Worked Examples

### Example 1: Identifying Arrhenius Basicity and Acidity

Classify each of the following Arrhenius species by its basicity (for acids) or acidity (for bases): (a) $\text{H}_3\text{PO}_3$, (b) $\text{H}_3\text{PO}_4$, (c) $\text{Ba(OH)}_2$, and (d) $\text{Fe(OH)}_3$.

**Idea / Strategy:** Count the number of ionisable $\text{H}^+$ ions released per acid molecule (basicity) or $\text{OH}^-$ ions released per base formula unit (acidity) in water.

1. For $\text{H}_3\text{PO}_3$, each molecule releases two $\text{H}^+$ ions in water, so it is a **diprotic (dibasic) acid**.
2. For $\text{H}_3\text{PO}_4$, each molecule releases three $\text{H}^+$ ions in water, so it is a **triprotic (tribasic) acid**.
3. For $\text{Ba(OH)}_2$, each formula unit releases two $\text{OH}^-$ ions in water, so it is a **dihydroxic (diacidic) base**.
4. For $\text{Fe(OH)}_3$, each formula unit releases three $\text{OH}^-$ ions in water, so it is a **trihydroxic (triacidic) base**.

### Example 2: Comparing Acid Strength Using $K_a$, $\text{p}K_a$, and Relative Strength

Two weak monoprotic acids, Acid I and Acid II, have dissociation constants $K_{a1} = 10^{-4}$ and $K_{a2} = 10^{-6}$, respectively, at equimolar concentrations. Calculate their $\text{p}K_a$ values, state which acid is stronger, and find how many times stronger Acid I is than Acid II.

**Idea / Strategy:** Compute $\text{p}K_a = -\log K_a$ for each acid, compare magnitudes (lower $\text{p}K_a$ means stronger acid), and apply $\sqrt{K_{a1}/K_{a2}}$ for equimolar weak acids.

1. Calculate $\text{p}K_a$ values:

$$
\text{p}K_{a1} = -\log(10^{-4}) = 4
$$

$$
\text{p}K_{a2} = -\log(10^{-6}) = 6
$$

2. Since $K_{a1} > K_{a2}$ (and $\text{p}K_{a1} < \text{p}K_{a2}$), **Acid I is stronger** than Acid II.
3. Calculate the relative strength at equimolar concentration:

$$
\frac{\text{Strength of Acid I}}{\text{Strength of Acid II}} = \sqrt{\frac{K_{a1}}{K_{a2}}} = \sqrt{\frac{10^{-4}}{10^{-6}}} = \sqrt{10^2} = 10
$$

Acid I is **$10$ times stronger** than Acid II at equimolar concentration.

### Example 3: Identifying Conjugate Acid–Base Pairs and Amphiprotic Behavior

In the reaction $\text{HSO}_4^- + \text{NH}_3 \rightleftharpoons \text{NH}_4^+ + \text{SO}_4^{2-}$, identify the two conjugate acid–base pairs. Then explain why $\text{HSO}_4^-$ is classified as an amphiprotic anion.

**Idea / Strategy:** Pair species that differ by exactly one proton ($\text{H}^+$); the species with the extra $\text{H}^+$ is the acid in that pair. To show amphiprotic behavior, demonstrate that the species can both donate and accept a proton.

1. In the forward reaction, $\text{HSO}_4^-$ donates a proton to become $\text{SO}_4^{2-}$. Thus, **$\text{HSO}_4^-$ (acid) and $\text{SO}_4^{2-}$ (conjugate base)** form the first conjugate pair.
2. Meanwhile, $\text{NH}_3$ accepts a proton to become $\text{NH}_4^+$. Thus, **$\text{NH}_3$ (base) and $\text{NH}_4^+$ (conjugate acid)** form the second conjugate pair.
3. Because $\text{HSO}_4^-$ can donate a proton to form $\text{SO}_4^{2-}$ (acting as a Brønsted–Lowry acid) and can also accept a proton to form $\text{H}_2\text{SO}_4$ (acting as a Brønsted–Lowry base), it is an **amphiprotic anion**.

### Example 4: Classifying Lewis Acids and Bases Across Categories

Classify each species as a Lewis acid or Lewis base and state the structural reason: (a) $\text{AlCl}_3$, (b) $\text{SF}_4$, (c) $\text{Fe}^{2+}$, (d) $\text{CH}_3\text{OH}$, and (e) $\text{NH}_2^-$.

**Idea / Strategy:** Check whether the species can accept an electron pair (electron-deficient molecule, cation, or vacant orbitals $\to$ Lewis acid) or donate an electron pair (lone-pair molecule or anion $\to$ Lewis base).

1. $\text{AlCl}_3$ is an **electron-deficient molecule**, so it is a **Lewis acid**.
2. $\text{SF}_4$ is a **molecule with vacant orbitals**, so it is a **Lewis acid**.
3. $\text{Fe}^{2+}$ is a **cation**, so it is a **Lewis acid**.
4. $\text{CH}_3\text{OH}$ is a **molecule with lone pairs** (on oxygen), so it is a **Lewis base**.
5. $\text{NH}_2^-$ is an **anion** with available electron pairs, so it is a **Lewis base**.

## Quick Formula Summary

| Quantity | Formula | Meaning/Units |
| :--- | :--- | :--- |
| Acid dissociation constant | $K_a = \frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$ | Quantitative measure of acid strength (mol/L for monoprotic $\text{HA}$) |
| Base dissociation constant | $K_b = \frac{[\text{B}^+][\text{OH}^-]}{[\text{BOH}]}$ | Quantitative measure of base strength (mol/L for monoacidic $\text{BOH}$) |
| Logarithmic acid strength | $\text{p}K_a = -\log K_a$ | Dimensionless; higher $\text{p}K_a$ means weaker acid |
| Logarithmic base strength | $\text{p}K_b = -\log K_b$ | Dimensionless; higher $\text{p}K_b$ means weaker base |
| Relative strength (equimolar weak acids) | $\frac{\text{Strength (I)}}{\text{Strength (II)}} = \sqrt{\frac{K_{a1}}{K_{a2}}}$ | Dimensionless ratio of degrees of dissociation ($\alpha_1/\alpha_2$) |
| Relative strength (equimolar weak bases) | $\frac{\text{Strength (I)}}{\text{Strength (II)}} = \sqrt{\frac{K_{b1}}{K_{b2}}}$ | Dimensionless ratio of degrees of dissociation ($\alpha_1/\alpha_2$) |

## Common Mistakes and JEE Traps

- **Wrong:** Assuming a higher $\text{p}K_a$ means a stronger acid.
  **Right:** Because $\text{p}K_a = -\log K_a$, a **higher $\text{p}K_a$ means a lower $K_a$ and therefore a weaker acid**.
- **Wrong:** Taking the ratio of $K_{a1}/K_{a2}$ directly (without a square root) when comparing equimolar weak acids.
  **Right:** Since $\alpha = \sqrt{K_a/C}$ for weak acids, the relative strength at equimolar concentration is $\sqrt{K_{a1}/K_{a2}}$, not $K_{a1}/K_{a2}$.
- **Wrong:** Calling $\text{H}_3\text{PO}_3$ a triprotic (tribasic) acid because it contains three hydrogen atoms.
  **Right:** $\text{H}_3\text{PO}_3$ is a **diprotic (dibasic)** acid, giving two $\text{H}^+$ ions per molecule.
- **Wrong:** Treating species differing by two protons (like $\text{H}_2\text{SO}_4$ and $\text{SO}_4^{2-}$) as a conjugate acid–base pair.
  **Right:** A conjugate acid–base pair must differ by **only one proton ($\text{H}^+$)**, such as $\text{H}_2\text{SO}_4 / \text{HSO}_4^-$ or $\text{HSO}_4^- / \text{SO}_4^{2-}$.

## Quick Check (Try It Yourself)

1. Two weak bases at equimolar concentration have dissociation constants $K_{b1} = 1.6 \times 10^{-5}$ and $K_{b2} = 1.0 \times 10^{-7}$. What is the relative strength of Base I compared to Base II?

<details>
<summary>Show Answer & Explanation</summary>

For equimolar weak bases:

$$\frac{\text{Strength of Base I}}{\text{Strength of Base II}} = \sqrt{\frac{K_{b1}}{K_{b2}}} = \sqrt{\frac{1.6 \times 10^{-5}}{1.0 \times 10^{-7}}} = \sqrt{160} = 4\sqrt{10} \approx 12.65$$

Base I is $4\sqrt{10}$ (approximately $12.65$) times stronger than Base II.

</details>

2. Identify the conjugate acid of $\text{NH}_2^-$ and the conjugate base of $[\text{Fe(H}_2\text{O)}_6]^{3+}$.

<details>
<summary>Show Answer & Explanation</summary>

- Adding one proton ($\text{H}^+$) to $\text{NH}_2^-$ gives its conjugate acid: $\text{NH}_3$.
- Removing one proton ($\text{H}^+$) from $[\text{Fe(H}_2\text{O)}_6]^{3+}$ gives its conjugate base: $[\text{Fe(H}_2\text{O)}_5\text{(OH)}]^{2+}$.

</details>

3. Which of the following acts as a Lewis acid because it has vacant orbitals rather than an incomplete octet: $\text{BF}_3$, $\text{SF}_4$, $\text{NH}_3$, or $\text{H}^-$?

<details>
<summary>Show Answer & Explanation</summary>

$\text{SF}_4$ acts as a Lewis acid because it is a molecule with **vacant orbitals**. By contrast, $\text{BF}_3$ is an electron-deficient molecule, while $\text{NH}_3$ and $\text{H}^-$ are Lewis bases.

</details>

