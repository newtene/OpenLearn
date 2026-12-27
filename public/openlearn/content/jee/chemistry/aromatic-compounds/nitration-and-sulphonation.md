## Introduction

Why do chemists care so much about attaching a nitro group ($-\text{NO}_2$) or a sulphonic acid group ($-\text{SO}_3\text{H}$) to a benzene ring? Aromatic compounds form the structural backbone of countless dyes, pharmaceuticals, detergents, and synthetic intermediates. However, benzene itself is remarkably stable because its six $\pi$-electrons are delocalized over the entire ring. To modify benzene without destroying this aromatic stability, it must undergo **electrophilic aromatic substitution (EAS)**, in which an electron-deficient species (an electrophile, $E^+$) replaces one of the ring's hydrogen atoms while preserving the aromatic sextet in the final product.

Think of the benzene ring's $\pi$-electron cloud like a tightly guarded, circular vault of treasure. A weak passerby cannot break in, so you need a strongly electron-hungry visitor a powerful electrophile to draw the $\pi$-electrons out temporarily. In **nitration**, that visitor is the nitronium ion ($\text{NO}_2^+$). In **sulphonation**, it is sulphur trioxide ($\text{SO}_3$). Even though both reactions follow the same overarching EAS logic, sulphonation breaks the usual rules by being **reversible** and showing a **kinetic isotope effect**.

### Prerequisites

Before diving into nitration and sulphonation, you should be comfortable with:
- The structure of benzene and why its resonance energy makes it favor **substitution** over **addition**.
- The general two-step EAS pathway: slow formation of a resonance-stabilized **arenium ion ($\sigma$-complex)** intermediate, followed by fast proton removal to restore aromaticity.
- Basic Brønsted–Lowry acid–base behavior (proton donors vs. proton acceptors).

---

## Nitration of Benzene

Nitration replaces a hydrogen atom on the benzene ring with a nitro group ($-\text{NO}_2$) to yield nitrobenzene. Because benzene is unreactive toward weak electrophiles, the reaction requires a **nitrating agent** capable of generating the active electrophile: the **nitronium ion ($\text{NO}_2^+$)**.

![Overall chemical equation for the nitration of benzene to nitrobenzene](assets/benzene-nitration-reaction.webp)
*Figure: Overall nitration of benzene using nitric acid and sulphuric acid to form nitrobenzene.*

### Nitrating Agents and When to Use Them

While a mixture of concentrated nitric acid and concentrated sulphuric acid is the classic laboratory nitrating mixture, different synthetic conditions call for specialized nitrating agents:

| Nitrating Agent | Medium / Conditions | Key Use Case |
| :--- | :--- | :--- |
| $\text{conc. HNO}_3 + \text{conc. H}_2\text{SO}_4$ | Strongly acidic | Standard nitration of benzene and many arenes |
| $\text{N}_2\text{O}_5$ in $\text{CCl}_4$ with $\text{P}_2\text{O}_5$ | Anhydrous, non-polar | Used when **anhydrous conditions** are required |
| Ethyl nitrate ($\text{C}_2\text{H}_5\text{ONO}_2$) | Alkaline medium | Used to carry out nitration in **alkaline medium** |
| $\text{N}_2\text{O}_4$ or nitronium salts ($\text{NO}_2^+\text{BF}_4^-$, $\text{NO}_2^+\text{PF}_6^-$, $\text{NO}_2^+\text{SO}_3\text{F}^-$) | Pre-formed $\text{NO}_2^+$ salts / mild | Used for **polycyclic hydrocarbons** |

### Mechanisms of Nitronium Ion ($\text{NO}_2^+$) Generation

To understand how $\text{NO}_2^+$ is produced, let us look at the three key generation pathways depending on the reagent chosen.

#### Pathway 1: Mixed Acid ($\text{conc. HNO}_3 + \text{conc. H}_2\text{SO}_4$)

Even though $\text{HNO}_3$ is a strong acid in water, $\text{H}_2\text{SO}_4$ is a stronger acid. In their concentrated mixture, an acid–base reaction occurs in which **nitric acid acts as the base** and accepts a proton from sulphuric acid:

$$
\text{HO}-\text{NO}_2 + \text{H}_2\text{SO}_4 \rightleftharpoons \text{H}_2\text{O}^+-\text{NO}_2 + \text{HSO}_4^-
$$

The protonated nitric acid ($\text{H}_2\text{O}^+-\text{NO}_2$) has a good leaving group ($\text{H}_2\text{O}$), so it dissociates to release the nitronium ion:

$$
\text{H}_2\text{O}^+-\text{NO}_2 \rightleftharpoons \text{NO}_2^+ + \text{H}_2\text{O}
$$

The water formed is immediately protonated by a second molecule of sulphuric acid, driving the equilibrium forward:

$$
\text{H}_2\text{O} + \text{H}_2\text{SO}_4 \rightleftharpoons \text{H}_3\text{O}^+ + \text{HSO}_4^-
$$

Adding these three steps together gives the overall equation for $\text{NO}_2^+$ generation in mixed acid:

$$
\text{HNO}_3 + 2\text{H}_2\text{SO}_4 \rightleftharpoons \text{NO}_2^+ + \text{H}_3\text{O}^+ + 2\text{HSO}_4^-
$$

#### Pathway 2: Spontaneous Dissociation of $\text{N}_2\text{O}_5$

When dinitrogen pentoxide ($\text{N}_2\text{O}_5$) is used in $\text{CCl}_4$ (with $\text{P}_2\text{O}_5$ to maintain anhydrous conditions), it undergoes spontaneous dissociation directly into nitronium and nitrate ions:

$$
\text{N}_2\text{O}_5 \rightleftharpoons \text{NO}_2^+ + \text{NO}_3^-
$$

#### Pathway 3: Self-Ionization of Concentrated $\text{HNO}_3$ Alone

When concentrated $\text{HNO}_3$ is used by itself, one nitric acid molecule acts as a base while another acts as an acid:

$$
2\text{HNO}_3 \rightleftharpoons \text{NO}_2^+ + \text{NO}_3^- + \text{H}_2\text{O}
$$

However, in this self-ionization, the equilibrium lies heavily on the reactant side, making pure $\text{HNO}_3$ far less effective at generating $\text{NO}_2^+$ than the $\text{HNO}_3 / \text{H}_2\text{SO}_4$ mixture.

### Two-Step EAS Mechanism for Nitration

Once $\text{NO}_2^+$ is formed, nitration follows the classic two-step EAS pathway:

1. **Step I (Slow, Rate-Determining Step):** The $\pi$-electron cloud of benzene attacks $\text{NO}_2^+$ to form a resonance-stabilized arenium ion ($\sigma$-complex). Because aromaticity is temporarily lost, this step is strongly endothermic with a high activation energy barrier ($\Delta G_1^\neq$).
2. **Step II (Fast):** A base present in the medium (such as $\text{HSO}_4^-$) removes the proton from the $sp^3$-hybridized carbon bearing the $-\text{NO}_2$ group. The $\text{C}-\text{H}$ bonding electrons return to the ring, restoring $sp^2$ hybridization and aromaticity in a highly exothermic step ($\Delta G_2^\neq \ll \Delta G_1^\neq$).

```mermaid
flowchart LR
    A["Benzene + NO2+"] -->|"Step I: Slow (rds), High barrier"| B["Sigma-Complex (Arenium Ion)"]
    B -->|"Step II: Fast proton loss, Low barrier"| C["Nitrobenzene + H+"]
```

Because the $\text{C}-\text{H}$ bond breaks in the **fast** second step well after the rate-determining transition state replacing hydrogen with deuterium ($\text{C}_6\text{D}_6$) produces **no significant kinetic isotope effect** ($k_H / k_D \approx 1$) in nitration.

---

## Sulphonation of Benzene

Sulphonation introduces a sulphonic acid group ($-\text{SO}_3\text{H}$) onto the benzene ring to form benzenesulphonic acid. Unlike nitration, sulphonation uses a neutral (though strongly polarized) electrophile and exhibits two famous kinetic and thermodynamic anomalies.

![Overall chemical equation for the sulphonation of benzene to benzenesulphonic acid](assets/benzene-sulfonation.webp)
*Figure: Overall sulphonation of benzene using sulphur trioxide and sulphuric acid to yield benzenesulphonic acid.*

### Sulphonating Reagents and Electrophile Generation

Sulphonation is commonly accomplished using:
- **Concentrated sulphuric acid** ($\text{conc. H}_2\text{SO}_4$)
- **Fuming sulphuric acid / Oleum** ($\text{H}_2\text{S}_2\text{O}_7$, containing excess $\text{SO}_3$)
- **Chlorosulphonic acid** ($\text{HSO}_3\text{Cl}$)

Across these reagents, the active electrophile is **sulphur trioxide ($\text{SO}_3$)**, either as free $\text{SO}_3$ or bound to a carrier (such as $\text{SO}_3 + \text{H}_3\text{O}^+$ in $\text{H}_2\text{SO}_4$, or in $\text{H}_2\text{S}_2\text{O}_7$). In concentrated sulphuric acid, $\text{SO}_3$ is generated via self-ionization:

$$
2\text{H}_2\text{SO}_4 \rightleftharpoons \text{HSO}_4^- + \text{H}_3\text{O}^+ + \text{SO}_3
$$

### Three-Step Mechanism of Sulphonation

Because $\text{SO}_3$ is a neutral electrophile, its addition to benzene creates a zwitterionic $\sigma$-complex, leading to a **three-step mechanism**:

### Step I: Reversible Formation of the $\sigma$-Complex

Benzene attacks $\text{SO}_3$ to form the $\sigma$-complex (benzenium intermediate) carrying both $-\text{H}$ and $-\text{SO}_3^-$ on the $sp^3$ carbon. This step is slow and **reversible** (forward rate constant $k_1$, reverse rate constant $k_{-1}$):

$$
\text{C}_6\text{H}_6 + \text{SO}_3 \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \text{C}_6\text{H}_6^+(\text{SO}_3^-)
$$

### Step II: Slow Proton Abstraction (Rate-Determining Step)

The bisulphate ion ($\text{HSO}_4^-$) removes the proton from the $\sigma$-complex, restoring the aromatic ring and forming the benzenesulphonate anion along with $\text{H}_2\text{SO}_4$. This $\text{C}-\text{H}$ bond-breaking step is **slow** and serves as the **rate-determining step (rds)**:

$$
\text{C}_6\text{H}_6^+(\text{SO}_3^-) + \text{HSO}_4^- \xrightarrow{\text{slow}} \text{C}_6\text{H}_5\text{SO}_3^- + \text{H}_2\text{SO}_4
$$

### Step III: Fast Protonation

The benzenesulphonate anion is protonated by $\text{H}_3\text{O}^+$ in a **fast** step to give benzenesulphonic acid and water:

$$
\text{C}_6\text{H}_5\text{SO}_3^- + \text{H}_3\text{O}^+ \rightleftharpoons \text{C}_6\text{H}_5\text{SO}_3\text{H} + \text{H}_2\text{O}
$$

Note that because aryl sulphonic acids are very strong acids, the equilibrium in Step III actually lies to the left in aqueous acidic media.

### Potential Energy Diagram and the Two Anomalies of Sulphonation

Why is sulphonation so different from nitration, halogenation, and Friedel–Crafts reactions? The answer lies in the **potential energy diagram** of the reaction.

In a typical EAS reaction (like nitration), the energy barrier for Step I ($\Delta G_1^\neq$) is much higher than the barrier for Step II ($\Delta G_2^\neq$). Once the $\sigma$-complex forms, it slides effortlessly forward into products rather than going backward to reactants.

In **sulphonation**, however, the energy barriers on **both sides** of the $\sigma$-complex intermediate are **roughly of the same magnitude**. This single feature explains both anomalies:

1. **Reversibility:** Because the barrier to go back to reactants ($\text{C}_6\text{H}_6 + \text{SO}_3$) is comparable in height to the barrier to go forward to products, the $\sigma$-complex can either cross over to benzenesulphonic acid or revert back to benzene and $\text{SO}_3$.
2. **Kinetic Isotope Effect (KIE):** When benzene is deuterated ($\text{C}_6\text{D}_6$), the Step I barrier remains unchanged because $\text{C}-\text{D}$ is not broken during $\sigma$-complex formation. However, Step II requires cleaving a stronger $\text{C}-\text{D}$ bond, which raises the Step II energy barrier (shown as a higher, dotted peak in the potential energy diagram). Because Step II is now noticeably higher than the reverse barrier of Step I, the deuterated $\sigma$-complex reverts to reactants faster than it crosses over to products. This lowers the overall reaction rate, producing a clear **kinetic isotope effect** ($k_H / k_D > 1$) and making **Step II (proton loss)** the rate-determining step.

```mermaid
flowchart TD
    A["Sigma-Complex Intermediate"] -->|"Reverse barrier (Step -1): Comparable height"| B["Reverts to Benzene + SO3 (Reversibility)"]
    A -->|"Forward barrier (Step II): Comparable for H, HIGHER for D"| C["Crosses over to Product (Slow for C-D -> KIE)"]
```

---

## Progressive Worked Examples

### Example 1: Identifying Roles in the Nitrating Mixture

**Question:** In the nitration of benzene using a mixture of concentrated $\text{HNO}_3$ and concentrated $\text{H}_2\text{SO}_4$, identify which species acts as a Brønsted–Lowry base, write the balanced overall equation for electrophile generation, and state the active electrophile.

**Idea / Strategy:** Compare the relative acid strengths of $\text{HNO}_3$ and $\text{H}_2\text{SO}_4$. The stronger acid protonates the weaker acid, forcing the weaker acid to act as a base and lose water.

**Step 1:** $\text{H}_2\text{SO}_4$ is a stronger acid than $\text{HNO}_3$, so $\text{HNO}_3$ acts as the **base** and accepts a proton:

$$
\text{HO}-\text{NO}_2 + \text{H}_2\text{SO}_4 \rightleftharpoons \text{H}_2\text{O}^+-\text{NO}_2 + \text{HSO}_4^-
$$

**Step 2:** The protonated nitric acid loses water to form the nitronium ion, and the second $\text{H}_2\text{SO}_4$ protonates that water:

$$
\text{H}_2\text{O}^+-\text{NO}_2 \rightleftharpoons \text{NO}_2^+ + \text{H}_2\text{O}
$$

$$
\text{H}_2\text{O} + \text{H}_2\text{SO}_4 \rightleftharpoons \text{H}_3\text{O}^+ + \text{HSO}_4^-
$$

**Step 3:** Sum the equations to get the overall generation equation:

$$
\text{HNO}_3 + 2\text{H}_2\text{SO}_4 \rightleftharpoons \text{NO}_2^+ + \text{H}_3\text{O}^+ + 2\text{HSO}_4^-
$$

**Answer:** Concentrated $\text{HNO}_3$ acts as the base, and the active electrophile is the nitronium ion ($\text{NO}_2^+$).

---

### Example 2: Selecting the Appropriate Nitrating Agent

**Question:** Choose the best nitrating agent from the syllabus for each of the following requirements:
1. Nitration under strictly anhydrous conditions.
2. Nitration in an alkaline medium.
3. Nitration of polycyclic hydrocarbons.

**Idea / Strategy:** Match each reaction environment to the specialized nitrating agent designed to generate $\text{NO}_2^+$ without destroying the substrate or violating medium constraints.

**Step 1 (Anhydrous conditions):** Concentrated $\text{HNO}_3 / \text{H}_2\text{SO}_4$ contains and generates water. To keep conditions strictly anhydrous, use **$\text{N}_2\text{O}_5$ in $\text{CCl}_4$ in the presence of $\text{P}_2\text{O}_5$** (where $\text{N}_2\text{O}_5 \rightleftharpoons \text{NO}_2^+ + \text{NO}_3^-$).

**Step 2 (Alkaline medium):** Strong mineral acids cannot be used in an alkaline medium. Instead, **ethyl nitrate ($\text{C}_2\text{H}_5\text{ONO}_2$)** is used to carry out nitration in alkaline medium.

**Step 3 (Polycyclic hydrocarbons):** For polycyclic hydrocarbons, **$\text{N}_2\text{O}_4$** or pre-formed nitronium salts such as **$\text{NO}_2^+\text{BF}_4^-$**, **$\text{NO}_2^+\text{PF}_6^-$**, or **$\text{NO}_2^+\text{SO}_3\text{F}^-$** are used.

---

### Example 3: Comparing Kinetic Isotope Effects in Nitration vs. Sulphonation

**Question:** When hexadeuterobenzene ($\text{C}_6\text{D}_6$) is subjected separately to nitration and sulphonation, one reaction shows a significant decrease in overall rate while the other shows virtually no rate change. Explain why using the potential energy profiles of both reactions.

**Idea / Strategy:** A kinetic isotope effect ($k_H / k_D > 1$) appears only if the $\text{C}-\text{H}$ (or $\text{C}-\text{D}$) bond cleavage step contributes to or controls the overall rate. Compare the relative heights of Step I and Step II barriers in both reactions.

**Step 1 (Nitration):** In nitration, the activation barrier for Step I ($\sigma$-complex formation, $\Delta G_1^\neq$) is **much greater** than the barrier for Step II (proton loss, $\Delta G_2^\neq$), even when $\text{H}$ is replaced by $\text{D}$. Therefore, Step I remains the rate-determining step, and $\text{C}-\text{D}$ bond cleavage in the fast Step II has no effect on the overall rate (no KIE).

**Step 2 (Sulphonation):** In sulphonation, the barriers on either side of the $\sigma$-complex intermediate are **comparable in magnitude**. Substituting $\text{D}$ for $\text{H}$ raises the Step II barrier (since $\text{C}-\text{D}$ is harder to cleave than $\text{C}-\text{H}$) while leaving Step I unchanged. Consequently, the $\sigma$-complex reverts to reactants ($\text{C}_6\text{D}_6 + \text{SO}_3$) faster than it crosses over to product. This makes Step II the rate-determining step and produces a measurable kinetic isotope effect.

---

## Quick Formula Summary

| Quantity / Process | Formula / Equation | Meaning / Key Detail |
| :--- | :--- | :--- |
| Nitronium ion generation (mixed acid) | $\text{HNO}_3 + 2\text{H}_2\text{SO}_4 \rightleftharpoons \text{NO}_2^+ + \text{H}_3\text{O}^+ + 2\text{HSO}_4^-$ | $\text{HNO}_3$ acts as a base; $\text{NO}_2^+$ is the electrophile |
| Nitronium ion generation (anhydrous) | $\text{N}_2\text{O}_5 \rightleftharpoons \text{NO}_2^+ + \text{NO}_3^-$ | Used in $\text{CCl}_4$ with $\text{P}_2\text{O}_5$ |
| Nitronium ion generation (pure $\text{HNO}_3$) | $2\text{HNO}_3 \rightleftharpoons \text{NO}_2^+ + \text{NO}_3^- + \text{H}_2\text{O}$ | Equilibrium lies on the reactant side |
| $\text{SO}_3$ generation in $\text{H}_2\text{SO}_4$ | $2\text{H}_2\text{SO}_4 \rightleftharpoons \text{HSO}_4^- + \text{H}_3\text{O}^+ + \text{SO}_3$ | Active electrophile is $\text{SO}_3$ (free or with carrier) |
| Kinetic Isotope Effect ratio | $k_H / k_D$ | $\approx 1$ for nitration (Step I rds); $> 1$ for sulphonation (Step II rds) |

---

## Common Mistakes and JEE Traps

1. **Treating $\text{HNO}_3$ as the acid in mixed-acid nitration:**
   - **Wrong:** Assuming $\text{HNO}_3$ donates a proton to $\text{H}_2\text{SO}_4$.
   - **Right:** $\text{H}_2\text{SO}_4$ is the stronger acid, so $\text{HNO}_3$ acts as a **base** and gets protonated to form $\text{H}_2\text{O}^+-\text{NO}_2$, which then loses $\text{H}_2\text{O}$ to give $\text{NO}_2^+$.

2. **Thinking $\text{SO}_3\text{H}^+$ is the only or main electrophile in sulphonation:**
   - **Wrong:** Assuming $\text{SO}_3\text{H}^+$ is always the electrophile in sulphonation.
   - **Right:** The active electrophile is **$\text{SO}_3$**, either free (as in oleum) or along with a carrier (such as $\text{SO}_3 + \text{H}_3\text{O}^+$ in $\text{H}_2\text{SO}_4$, or $\text{H}_2\text{S}_2\text{O}_7$).

3. **Assuming all EAS reactions are irreversible and show no KIE:**
   - **Wrong:** Claiming that $\sigma$-complex formation (Step I) is always the rds and that no EAS reaction shows a kinetic isotope effect.
   - **Right:** **Sulphonation** is an exception it is **reversible** and shows a **kinetic isotope effect** because the barriers on both sides of the $\sigma$-complex are comparable, making **Step II** (proton loss) the rds.

---

## Quick Check (Try It Yourself)

1. Why does concentrated $\text{HNO}_3$ alone nitrate benzene much more slowly than a mixture of concentrated $\text{HNO}_3$ and concentrated $\text{H}_2\text{SO}_4$?

<details>
<summary>Show Answer & Explanation</summary>

In concentrated $\text{HNO}_3$ alone, $\text{NO}_2^+$ is generated by self-ionization:

$$
2\text{HNO}_3 \rightleftharpoons \text{NO}_2^+ + \text{NO}_3^- + \text{H}_2\text{O}
$$

The equilibrium for this self-ionization lies heavily on the reactant side, so the concentration of $\text{NO}_2^+$ is very low. In contrast, concentrated $\text{H}_2\text{SO}_4$ strongly protonates $\text{HNO}_3$ and removes the resulting $\text{H}_2\text{O}$ as $\text{H}_3\text{O}^+$, shifting the equilibrium toward a much higher concentration of $\text{NO}_2^+$.

</details>

2. Which nitrating agent is used when nitration must be carried out in an alkaline medium, and which reagents are used for polycyclic hydrocarbons?

<details>
<summary>Show Answer & Explanation</summary>

- **Alkaline medium:** Ethyl nitrate ($\text{C}_2\text{H}_5\text{ONO}_2$) is used.
- **Polycyclic hydrocarbons:** $\text{N}_2\text{O}_4$ or nitronium salts such as $\text{NO}_2^+\text{BF}_4^-$, $\text{NO}_2^+\text{PF}_6^-$, and $\text{NO}_2^+\text{SO}_3\text{F}^-$ are used.

</details>

3. In the three-step mechanism of benzene sulphonation, which step is the rate-determining step (rds), and why does the equilibrium in Step III lie to the left?

<details>
<summary>Show Answer & Explanation</summary>

**Step II** (proton abstraction from the $\sigma$-complex by $\text{HSO}_4^-$) is the slowest, rate-determining step. The equilibrium in **Step III** ($\text{C}_6\text{H}_5\text{SO}_3^- + \text{H}_3\text{O}^+ \rightleftharpoons \text{C}_6\text{H}_5\text{SO}_3\text{H} + \text{H}_2\text{O}$) lies to the left because aryl sulphonic acids are strong acids.

</details>

